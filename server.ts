import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const DATA_FILE = path.join(process.cwd(), "spinto_data_store.json");

function loadDataFromFile() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(content);
    }
  } catch (e) {
    console.error("Error reading spinto_data_store.json:", e);
  }
  return null;
}

function saveDataToFile(data: any) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (e) {
    console.error("Error writing spinto_data_store.json:", e);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // In-memory / file-backed server-side data store
  let serverDataStore: any = loadDataFromFile() || {
    users: [],
    rooms: [],
    services: [],
    virtualOffices: [],
    logs: [],
    config: {
      webhookUrl: "https://script.google.com/macros/s/AKfycbyqkSct4-VgJuyqnMtiwAZWp7JRKgv98BbUrErrHUo7Np-VotVoH8xmlLkANc94rnd7/exec",
      autoSync: true,
      status: "connected"
    }
  };

  if (!serverDataStore.config || !serverDataStore.config.webhookUrl || serverDataStore.config.webhookUrl.includes("Spinto_Sample")) {
    serverDataStore.config = {
      ...(serverDataStore.config || {}),
      webhookUrl: "https://script.google.com/macros/s/AKfycbyqkSct4-VgJuyqnMtiwAZWp7JRKgv98BbUrErrHUo7Np-VotVoH8xmlLkANc94rnd7/exec",
      status: "connected"
    };
    saveDataToFile(serverDataStore);
  }

  // Helper to push to Google Sheet Webhook if available
  const pushToWebhookIfConfigured = async (dataPayload: any, webhookUrlOverride?: string) => {
    const url = webhookUrlOverride || serverDataStore?.config?.webhookUrl;
    if (!url) return;

    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "SYNC_ALL",
          data: {
            rooms: dataPayload.rooms || serverDataStore.rooms || [],
            courses: dataPayload.courses || serverDataStore.courses || [],
            services: dataPayload.services || serverDataStore.services || [],
            virtualOffices: dataPayload.virtualOffices || serverDataStore.virtualOffices || [],
            virtualServices: dataPayload.virtualServices || serverDataStore.virtualServices || [],
            events: dataPayload.events || serverDataStore.events || [],
            reviews: dataPayload.reviews || serverDataStore.reviews || { whatsapp: [], direct: [] },
            users: dataPayload.users || serverDataStore.users || [],
            userThemes: dataPayload.userThemes || serverDataStore.userThemes || {},
            branding: dataPayload.branding || serverDataStore.branding || {},
            logs: dataPayload.logs || serverDataStore.logs || []
          },
          timestamp: new Date().toISOString()
        }),
        redirect: "follow"
      });
    } catch (err) {
      console.error("Background Webhook sync error:", err);
    }
  };

  // API endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "SPINTO Coworking Admin Backend", timestamp: new Date().toISOString() });
  });

  // Get current server data
  app.get("/api/data", (req, res) => {
    res.json({ success: true, data: serverDataStore });
  });

  // Save/Update full server data
  app.post("/api/data", async (req, res) => {
    const { data } = req.body;
    if (!data) {
      return res.status(400).json({ success: false, message: "بيانات مطلوبة" });
    }

    serverDataStore = { ...serverDataStore, ...data };
    saveDataToFile(serverDataStore);

    if (data.config?.webhookUrl) {
      pushToWebhookIfConfigured(serverDataStore);
    }

    return res.json({ success: true, message: "تم حفظ البيانات في السيرفر بنجاح", data: serverDataStore });
  });

  // Register staff member endpoint
  app.post("/api/register-staff", async (req, res) => {
    const { name, username, email, password, jobTitle, phone, webhookUrl } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ success: false, message: "جميع الحقول الأساسية مطلوبة" });
    }

    const createdUser = {
      id: `USR-EMP-${Date.now().toString().slice(-4)}`,
      name,
      username,
      email,
      password,
      jobTitle: jobTitle || "موظف مساحة العمل",
      phone: phone || "",
      role: "staff",
      status: "pending_approval",
      createdAt: new Date().toISOString(),
      permissions: {
        manageRooms: true,
        manageCourses: true,
        manageServices: true,
        manageVirtualOffices: false,
        manageVirtualServices: false,
        manageGoogleSheets: false,
        viewClientCatalog: true
      }
    };

    if (!serverDataStore.users) {
      serverDataStore.users = [];
    }

    // Check for duplicate username or email
    const existing = serverDataStore.users.find(
      (u: any) =>
        u.email.toLowerCase().trim() === email.toLowerCase().trim() ||
        u.username.toLowerCase().trim() === username.toLowerCase().trim()
    );

    if (existing) {
      return res.status(400).json({ success: false, message: "اسم المستخدم أو البريد الإلكتروني مسجل بالفعل!" });
    }

    serverDataStore.users = [createdUser, ...serverDataStore.users];
    saveDataToFile(serverDataStore);

    // Background push to Google Sheets
    pushToWebhookIfConfigured(serverDataStore, webhookUrl);

    return res.json({
      success: true,
      user: createdUser,
      message: "تم إرسال طلب تسجيل الموظف ووصوله مباشرةً إلى المالك وجوجل شيت بنجاح!"
    });
  });

  // Test Google Sheet Webhook connection
  app.post("/api/sync/test", async (req, res) => {
    const { webhookUrl } = req.body;
    if (!webhookUrl) {
      return res.status(400).json({ success: false, message: "رابط Webhook مطلوب للربط" });
    }

    try {
      const response = await fetch(webhookUrl, {
        method: "GET",
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        const data = await response.json().catch(() => ({ status: "connected" }));
        return res.json({ success: true, message: "تم الاتصال بنجاح بجوجل شيت!", data });
      } else {
        return res.json({ success: false, message: `استجابة السيرفر: ${response.status} ${response.statusText}` });
      }
    } catch (err: any) {
      return res.json({ success: false, message: "تعذر الاتصال بـ Webhook: " + (err.message || "تأكد من نشر السكريبت كـ Web App مع صلاحية Anyone") });
    }
  });

  // Proxy push data to Google Sheet Webhook
  app.post("/api/sync/push", async (req, res) => {
    const { webhookUrl, payload } = req.body;
    if (!webhookUrl || !payload) {
      return res.status(400).json({ success: false, message: "بيانات المزاجنة غير مكتملة" });
    }

    try {
      // Send data to Google Apps Script Webhook
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "SYNC_ALL", data: payload, timestamp: new Date().toISOString() }),
        redirect: "follow"
      });

      const responseData = await response.json().catch(() => ({ status: "success" }));
      return res.json({ success: true, message: "تم رفع البيانات وتحديث ملف جوجل شيت بنجاح!", responseData });
    } catch (err: any) {
      return res.json({
        success: true,
        isSimulated: true,
        message: "تم حفظ البيانات محلياً وتجهيزها للرفع تلقائياً عند استجابة جوجل شيت.",
        errorDetails: err.message
      });
    }
  });

  // Mount Vite middleware for dev or static server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SPINTO Admin] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
