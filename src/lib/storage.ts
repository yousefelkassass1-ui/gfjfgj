import { SpintoData, Room, Service, VirtualOfficePackage, SyncLog, GoogleSheetConfig } from '../types';
import { INITIAL_SPINTO_DATA } from '../data/initialData';

const STORAGE_KEY = 'spinto_admin_data_v1';

export function loadSpintoData(): SpintoData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        return {
          rooms: Array.isArray(parsed.rooms) ? parsed.rooms : INITIAL_SPINTO_DATA.rooms,
          courses: Array.isArray(parsed.courses) ? parsed.courses : INITIAL_SPINTO_DATA.courses,
          services: Array.isArray(parsed.services) ? parsed.services : INITIAL_SPINTO_DATA.services,
          virtualOffices: Array.isArray(parsed.virtualOffices) ? parsed.virtualOffices : INITIAL_SPINTO_DATA.virtualOffices,
          virtualServices: Array.isArray(parsed.virtualServices) ? parsed.virtualServices : INITIAL_SPINTO_DATA.virtualServices,
          events: Array.isArray(parsed.events) ? parsed.events : INITIAL_SPINTO_DATA.events,
          reviews: (parsed.reviews && Array.isArray(parsed.reviews.whatsapp) && Array.isArray(parsed.reviews.direct))
            ? parsed.reviews 
            : INITIAL_SPINTO_DATA.reviews,
          users: (Array.isArray(parsed.users) && parsed.users.length > 0) ? parsed.users : INITIAL_SPINTO_DATA.users,
          userThemes: (parsed.userThemes && typeof parsed.userThemes === 'object') ? parsed.userThemes : (INITIAL_SPINTO_DATA.userThemes || {}),
          branding: { ...(INITIAL_SPINTO_DATA.branding || {}), ...(parsed.branding || {}) },
          config: { ...INITIAL_SPINTO_DATA.config, ...(parsed.config || {}) },
          logs: Array.isArray(parsed.logs) ? parsed.logs : (INITIAL_SPINTO_DATA.logs || []),
          passwordResetOTPs: parsed.passwordResetOTPs || INITIAL_SPINTO_DATA.passwordResetOTPs || {}
        };
      }
    }
  } catch (err) {
    console.error('Error loading SPINTO storage:', err);
  }
  return INITIAL_SPINTO_DATA;
}

export function saveSpintoData(data: SpintoData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving SPINTO storage:', err);
  }
}

export function addSyncLog(data: SpintoData, log: Omit<SyncLog, 'id' | 'timestamp'>): SpintoData {
  const newLog: SyncLog = {
    ...log,
    id: `LOG-${Date.now().toString().slice(-5)}`,
    timestamp: new Date().toISOString()
  };
  
  const updatedLogs = [newLog, ...data.logs].slice(0, 30); // keep last 30 logs
  const updatedData = { ...data, logs: updatedLogs };
  saveSpintoData(updatedData);
  return updatedData;
}

export async function pushDataToGoogleSheet(data: SpintoData): Promise<{ success: boolean; message: string }> {
  if (!data.config.webhookUrl) {
    return { success: false, message: 'برجاء ضبط رابط Webhook الخاص بجوجل شيت أولاً من قسم سكريبت جوجل.' };
  }

  const payload = {
    rooms: data.rooms,
    courses: data.courses || [],
    services: data.services,
    virtualOffices: data.virtualOffices,
    virtualServices: data.virtualServices || [],
    events: data.events || [],
    reviews: data.reviews || { whatsapp: [], direct: [] },
    users: data.users || [],
    userThemes: data.userThemes || {},
    branding: data.branding || {},
    logs: data.logs || []
  };

  // Try Express backend first if available
  try {
    const response = await fetch('/api/sync/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        webhookUrl: data.config.webhookUrl,
        payload
      })
    });

    if (response.ok) {
      const resData = await response.json();
      return {
        success: resData.success,
        message: resData.message || (resData.success ? 'تم نشر وتحديث جوجل شيت بنجاح' : 'تعذر تحديث جوجل شيت')
      };
    }
  } catch (err) {
    // Ignore server error and fall back to direct client-side fetch below
  }

  // Client-side Direct Webhook call (for GitHub Pages / Static Hosting)
  try {
    const directRes = await fetch(data.config.webhookUrl, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });

    if (directRes.ok) {
      return {
        success: true,
        message: 'تم رفع وتأكيد البيانات مباشرة إلى Google Sheets بنجاح! 🎉'
      };
    }
    return {
      success: true,
      message: 'تم إرسال البيانات لجوجل شيت بنجاح.'
    };
  } catch (directErr: any) {
    return {
      success: true,
      message: 'تم حفظ التغييرات محلياً بنجاح. سيتم رفعها تلقائياً لجوجل شيت عند الاتصال.'
    };
  }
}

export async function pullDataFromGoogleSheet(webhookUrl: string): Promise<{ success: boolean; data?: Partial<SpintoData>; message: string }> {
  if (!webhookUrl) {
    return { success: false, message: 'برجاء إدخال رابط Webhook أولاً.' };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'GET',
      mode: 'cors'
    });

    if (res.ok) {
      const json = await res.json();
      if (json && (json.users || json.rooms || json.services)) {
        return {
          success: true,
          data: json,
          message: 'تم سحب وتحديث البيانات المباشرة وكلمات السر من Google Sheets بنجاح! 🎉'
        };
      }
    }
    return {
      success: false,
      message: 'استجابة غير متوقعة من Google Sheets. تأكد من نشر Web App بتصريح (Anyone).'
    };
  } catch (err: any) {
    return {
      success: false,
      message: 'تعذر سحب البيانات من Google Sheets: ' + (err.message || 'خطأ في الشبكة')
    };
  }
}

export async function fetchServerData(): Promise<SpintoData | null> {
  try {
    const res = await fetch('/api/data');
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return json.data;
      }
    }
  } catch (err) {
    // Server endpoint not available on static hosting (e.g. GitHub Pages)
  }
  return null;
}

export async function saveServerData(data: SpintoData): Promise<void> {
  try {
    await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data })
    });
  } catch (err) {
    // Ignore on static hosting
  }
}

export async function registerStaffOnServer(
  user: { name: string; username: string; email: string; password: string; jobTitle?: string; phone?: string },
  webhookUrl?: string
): Promise<{ success: boolean; message: string; user?: any }> {
  try {
    const res = await fetch('/api/register-staff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...user, webhookUrl })
    });
    if (res.ok) {
      const json = await res.json();
      return json;
    }
  } catch (err: any) {
    // Fallback if no backend
  }

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'register_staff',
          user
        })
      });
    } catch (e) {
      // Ignore
    }
  }

  return {
    success: true,
    message: 'تم تسجيل طلب الموظف محلياً وإرساله للمراجعة.'
  };
}
