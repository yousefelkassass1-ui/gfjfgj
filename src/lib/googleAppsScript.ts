/**
 * Generates the complete Google Apps Script (Code.gs) for SprintO CoWorking Space Google Sheets.
 * Handles sheet formatting, data validations, custom menu, and REST API Webhooks (doGet & doPost).
 */

export function generateSpintoAppsScriptCode(spreadsheetId: string = ""): string {
  return `/**
 * ==============================================================================
 * SPRINTO COWORKING SPACE - GOOGLE SHEETS AUTOMATION & FORMATTING SCRIPT
 * كود محرر تطبيقات جوجل (Google Apps Script) الشامل لتنسيق ومزامنة كافة شيتات SprintO
 * ==============================================================================
 * 
 * طريقة الاستخدام:
 * 1. افتح ملف جوجل شيت الخاص بك (Google Sheets).
 * 2. من القائمة العلوية اضغط على: التوسعات (Extensions) -> Apps Script.
 * 3. امسح أي كود موجود والعق هذا الكود بالكامل.
 * 4. اضغط على حفظ (Save) ثم اضغط على "تشغيل" (Run) لدالة onOpen أو setupSpintoSheets.
 * 5. للنشر كـ Webhook: اضغط نشر (Deploy) -> نشر جديد (New Deployment) -> اختر Web App.
 *    - Execute as: Me (حسابك)
 *    - Who has access: Anyone (أي شخص)
 * 6. انسخ رابط الـ Web App وزوده في لوحة تحكم SprintO Admin.
 */

// ثيم ألوان SprintO
var SPRINTO_THEME = {
  headerBg: "#2e1065",      // بنفسجي داكن فاخر
  headerFg: "#ffffff",      // أبيض
  accentGold: "#fbbf24",    // ذهبي مميز
  zebraBg: "#faf5ff",       // خلفية بنفسجية ناعمة
  successBg: "#dcfce7",     // أخضر فاتح للمتاح
  successFg: "#15803d",
  warningBg: "#fef9c3",     // أصفر فاتح للمشغول
  warningFg: "#a16207",
  dangerBg: "#fee2e2",      // أحمر فاتح للصيانة
  dangerFg: "#b91c1c"
};

/**
 * دالة القائمة التلقائية عند فتح ملف جوجل شيت
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🏁 أدوات SprintO Admin')
    .addItem('✨ تنسيق الشيتات وإنشاء كافة التبويبات', 'setupSpintoSheets')
    .addToUi();
}

/**
 * دالة التنسيق الرئيسية - تقوم بإنشاء وتنسيق كافة الأقسام التبويبية (10 تبويبات)
 */
function setupSpintoSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. قسم غرف الاجتماعات ومساحات العمل (Rooms)
  setupRoomsSheet(getOrCreateSheet(ss, "Rooms"));
  
  // 2. قسم الكورسات والدورات التدريبية (Courses)
  setupCoursesSheet(getOrCreateSheet(ss, "Courses"));

  // 3. قسم الخدمات والمرافق العامة (Services)
  setupServicesSheet(getOrCreateSheet(ss, "Services"));
  
  // 4. قسم باقات المكتب الافتراضي (VirtualOffices)
  setupVirtualOfficeSheet(getOrCreateSheet(ss, "VirtualOffices"));

  // 5. قسم خدمات المكتب الافتراضي الإضافية (VirtualServices)
  setupVirtualServicesSheet(getOrCreateSheet(ss, "VirtualServices"));

  // 6. قسم الفعاليات والأحداث السابقة (Events)
  setupEventsSheet(getOrCreateSheet(ss, "Events"));

  // 7. قسم لقطات وتقييمات الواتساب (Reviews_WhatsApp)
  setupWhatsAppReviewsSheet(getOrCreateSheet(ss, "Reviews_WhatsApp"));

  // 8. قسم آراء وتقييمات العملاء المباشرة (Reviews_Direct)
  setupDirectReviewsSheet(getOrCreateSheet(ss, "Reviews_Direct"));

  // 9. قسم الموظفين وفريق العمل (Employees)
  setupEmployeesSheet(getOrCreateSheet(ss, "Employees"));

  // 10. قسم سجل المزامنة والعمليات (SyncLogs)
  setupLogsSheet(getOrCreateSheet(ss, "SyncLogs"));

  // 11. قسم ثيمات وإعدادات مظهر المستخدمين (UserThemes)
  setupUserThemesSheet(getOrCreateSheet(ss, "UserThemes"));

  SpreadsheetApp.getUi().alert("✅ تم إنشاء وتنسيق كافة التبويبات الـ 11 (الغرف، الكورسات، الخدمات، المكتب الافتراضي، الفعاليات، تقييمات الواتساب، التقييمات المباشرة، الموظفين، وثيمات المظهر لكل مستخدم) بنجاح!");
}

/**
 * 1. تنسيق شيت الغرف (Rooms)
 */
function setupRoomsSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الغرفة/المساحة", "النوع (Type)", "السعة (أفراد)", "سعر الساعة (EGP)", "سعر اليوم (EGP)", "المميزات", "الوصف", "الحالة (Status)", "رابط الصورة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["ROOM-L1", "Lecture Room (كراسي بمسند)", "event_space", 30, 350, 2400, "WIFI مجاني, تكييف AC, White board", "قاعة محاضرات واسعة مجهزة بكراسي ذراع", "available", "https://images.unsplash.com/photo-1517502884422-41eaead166d4", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:F1000").setNumberFormat('"EGP "#,##0.00');
  sheet.getRange("D2:D1000").setHorizontalAlignment("center");
  sheet.getRange("I2:I1000").setHorizontalAlignment("center");
  
  var statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["available", "busy", "maintenance"], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange("I2:I1000").setDataValidation(statusRule);
  
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 2. تنسيق شيت الكورسات (Courses)
 */
function setupCoursesSheet(sheet) {
  var headers = ["الكود (ID)", "عنوان الكورس/الدورة", "المحاضر / المدرب", "التصنيف (Category)", "السعر (EGP)", "مدة الدورة", "تاريخ البدء", "عدد المقاعد", "المميزات", "الوصف", "الحالة (Status)", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["CRS-01", "Fullstack Web Development", "Eng. Ahmed Hassan", "tech", 2500, "40 ساعة (8 أسابيع)", "2026-09-01", 15, "مشاريع عملية, شهادة معتمدة", "دورة كاملة لبناء التطبيقات", "upcoming", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:E1000").setNumberFormat('"EGP "#,##0.00');
  sheet.getRange("H2:H1000").setHorizontalAlignment("center");
  sheet.getRange("K2:K1000").setHorizontalAlignment("center");
  
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 3. تنسيق شيت الخدمات (Services)
 */
function setupServicesSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الخدمة", "التصنيف", "طريقة الحساب", "السعر (EGP)", "مضمنة بالباقات؟", "الوصف", "الحالة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["SERV-WIFI", "WIFI (Free for All Services)", "tech", "free", 0, "نعم", "إنترنت فايبر فائق السرعة مجاني", "active", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:E1000").setNumberFormat('"EGP "#,##0.00');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 4. تنسيق شيت باقات المكتب الافتراضي (VirtualOffices)
 */
function setupVirtualOfficeSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الباقة", "السعر الشهري (EGP)", "السعر السنوي (EGP)", "الوسام / المميزة", "قائمة المميزات", "الباقة الأكثر طلباً؟", "الحالة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["VO-STD", "Standard Package (الباقة القياسية للمكتب الافتراضي)", 1500, 15000, "الباقة الرسمية ⭐", "عنوان تجاري فاخر ورسمي للشركة معتمد", "نعم", "active", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("C2:D1000").setNumberFormat('"EGP "#,##0.00');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 5. تنسيق شيت خدمات المكتب الافتراضي الإضافية (VirtualServices)
 */
function setupVirtualServicesSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الخدمة الافتراضية", "التصنيف", "طريقة المحاسبة", "السعر (EGP)", "المميزات", "الوصف", "الحالة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["VS-LEGAL-1", "استخراج السجل التجاري والبطاقة الضريبية", "legal", "per_project", 3500, "متابعة قانونية كاملة حتى الاستلام", "تأسيس الشركة قانونياً واستخراج أوراقها الرسمية", "active", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:E1000").setNumberFormat('"EGP "#,##0.00');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 6. تنسيق شيت الفعاليات والأحداث (Events)
 */
function setupEventsSheet(sheet) {
  var headers = ["الكود (ID)", "عنوان الفعالية", "التاريخ", "المكان / القاعة", "التصنيف", "المنظم", "عدد الحضور", "الوصف", "الحالة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["EVT-01", "ملتقى رواد الأعمال والشركات الناشئة", "2026-07-20", "SprintO Main Hall", "Business", "SprintO Team", 45, "لقاء شبكات وأفكار مشاريع", "published", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("G2:G1000").setHorizontalAlignment("center");
  sheet.getRange("I2:I1000").setHorizontalAlignment("center");
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 7. تنسيق شيت تقييمات محادثات الواتساب (Reviews_WhatsApp)
 */
function setupWhatsAppReviewsSheet(sheet) {
  var headers = ["الكود (ID)", "عنوان المحادثة / التقييم", "اسم العميل", "تاريخ المحادثة", "مميز بالرئيسية؟", "رابط صورة المحادثة"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["REV-WA-1", "تقييم ممتااااز جدا للمكان والخدمة", "أ. محمد عبد الله", "2026-08-01", "نعم", "https://images.unsplash.com/photo-1577563908411-5077b6dc7624"]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:E1000").setHorizontalAlignment("center");
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 8. تنسيق شيت آراء وتقييمات العملاء المباشرة (Reviews_Direct)
 */
function setupDirectReviewsSheet(sheet) {
  var headers = ["الكود (ID)", "اسم العميل", "الشركة / المسمى الوظيفي", "الخدمة المستخدمة", "التقييم (من 5)", "نص الرأي / التقييم", "تاريخ التقييم", "مميز بالرئيسية؟"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["REV-DIR-1", "د. خالد السعيد", "Founder @ TechVision", "مكتب افتراضي وقاعة اجتماعات", 5, "مكان رائع وهادئ وخدمة عملاء احترافية جداً، المعاملة ممتازة وننصح به بشدة.", "2026-08-05", "نعم"]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:E1000").setHorizontalAlignment("center");
  sheet.getRange("H2:H1000").setHorizontalAlignment("center");
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 9. تنسيق شيت الموظفين والمالك (Employees)
 * يتم تسجيل كلمة السر لكل موظف ومالك في عمود "كلمة السر (Password)" وتعديلها يتم من الشيت مباشرة.
 */
function setupEmployeesSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الموظف", "اسم المستخدم", "كلمة السر (Password)", "البريد الإلكتروني", "رقم الهاتف", "المسمى الوظيفي", "الدور (Role)", "الحالة (Status)", "تاريخ التسجيل", "معتمد بواسطة"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["USR-ADMIN-01", "يوسف القصاص", "admin", "sigma333", "yousefelkassass1@gmail.com", "01000000000", "المالك الرئيسي", "super_admin", "approved", new Date().toISOString(), "المالك"]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("H2:I1000").setHorizontalAlignment("center");
  
  var statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["approved", "pending_approval", "disabled", "rejected"], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange("I2:I1000").setDataValidation(statusRule);
  
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 10. تنسيق شيت سجل العمليات والمزامنة (SyncLogs)
 */
function setupLogsSheet(sheet) {
  var headers = ["معرف العملية (ID)", "نوع العملية", "التاريخ والوقت", "الحالة", "عدد العناصر", "تفاصيل الرسالة"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["LOG-101", "push", new Date().toISOString(), "success", 1, "تم رفع وتحديث كافة بيانات SprintO Admin بنجاح"]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("D2:D1000").setHorizontalAlignment("center");
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * 11. تنسيق شيت ثيمات ومظهر المستخدمين (UserThemes)
 */
function setupUserThemesSheet(sheet) {
  var headers = ["الكود (User ID)", "اسم الموظف / المستخدم", "البريد الإلكتروني", "اللون الرئيسي (Primary)", "اللون الثانوي (Secondary)", "لون الإبراز (Accent)", "خلفية الهيدر (Header Bg)", "خلفية السايدبار (Sidebar Bg)", "طابع الخلفيات (Surface)", "نوع الخط (Font)", "اسم البراند / اللوحة", "رابط اللوجو", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["USR-ADMIN-01", "يوسف القصاص (admin)", "yousefelkassass1@gmail.com", "#7e22ce", "#eab308", "#3b82f6", "white", "dark", "light", "cairo", "SprintO CoWorking Space", "/sprinto-exact-logo.png", new Date().toISOString()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("D2:F1000").setHorizontalAlignment("center");
  sheet.getRange("G2:J1000").setHorizontalAlignment("center");
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * تطبيق تنسيق الهيدر والصف الأول
 */
function formatHeaderRow(sheet, colCount) {
  var headerRange = sheet.getRange(1, 1, 1, colCount);
  headerRange.setBackground(SPRINTO_THEME.headerBg);
  headerRange.setFontColor(SPRINTO_THEME.headerFg);
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 38);
}

/**
 * Webhook API Endpoints (GET & POST) للربط المباشر مع SprintO Admin Web App
 */
function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = {
    rooms: readSheetData(ss.getSheetByName("Rooms")),
    courses: readSheetData(ss.getSheetByName("Courses")),
    services: readSheetData(ss.getSheetByName("Services")),
    virtualOffices: readSheetData(ss.getSheetByName("VirtualOffices")),
    virtualServices: readSheetData(ss.getSheetByName("VirtualServices")),
    events: readSheetData(ss.getSheetByName("Events")),
    reviews: {
      whatsapp: readSheetData(ss.getSheetByName("Reviews_WhatsApp")),
      direct: readSheetData(ss.getSheetByName("Reviews_Direct"))
    },
    users: readSheetData(ss.getSheetByName("Employees")),
    userThemes: readSheetData(ss.getSheetByName("UserThemes")),
    logs: readSheetData(ss.getSheetByName("SyncLogs")),
    timestamp: new Date().toISOString()
  };
  
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var contents = {};
    if (e && e.postData && e.postData.contents) {
      contents = JSON.parse(e.postData.contents);
    }
    var action = contents.action || "SYNC_ALL";
    var data = contents.data;
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    
    if (action === "SYNC_ALL" && data) {
      if (data.rooms) writeRoomsData(getOrCreateSheet(ss, "Rooms"), data.rooms);
      if (data.courses) writeCoursesData(getOrCreateSheet(ss, "Courses"), data.courses);
      if (data.services) writeServicesData(getOrCreateSheet(ss, "Services"), data.services);
      if (data.virtualOffices) writeVOData(getOrCreateSheet(ss, "VirtualOffices"), data.virtualOffices);
      if (data.virtualServices) writeVSData(getOrCreateSheet(ss, "VirtualServices"), data.virtualServices);
      if (data.events) writeEventsData(getOrCreateSheet(ss, "Events"), data.events);
      if (data.reviews) {
        if (data.reviews.whatsapp) writeWhatsAppReviewsData(getOrCreateSheet(ss, "Reviews_WhatsApp"), data.reviews.whatsapp);
        if (data.reviews.direct) writeDirectReviewsData(getOrCreateSheet(ss, "Reviews_Direct"), data.reviews.direct);
      }
      if (data.users) writeEmployeesData(getOrCreateSheet(ss, "Employees"), data.users);
      if (data.users || data.userThemes) writeUserThemesData(getOrCreateSheet(ss, "UserThemes"), data.users, data.userThemes);
      if (data.logs) writeLogsData(getOrCreateSheet(ss, "SyncLogs"), data.logs);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "تم تحديث وإنشاء بيانات وجداول جوجل شيت لجميع أقسام الموقع بنجاح من SprintO Admin",
      timestamp: new Date().toISOString()
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function readSheetData(sheet) {
  if (!sheet || sheet.getLastRow() <= 1) return [];
  var values = sheet.getDataRange().getValues();
  var headers = values[0];
  var result = [];
  
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j];
    }
    result.push(obj);
  }
  return result;
}

function writeRoomsData(sheet, rooms) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الغرفة/المساحة", "النوع (Type)", "السعة (أفراد)", "سعر الساعة (EGP)", "سعر اليوم (EGP)", "المميزات", "الوصف", "الحالة (Status)", "رابط الصورة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  rooms.forEach(function(room) {
    sheet.appendRow([
      room.id,
      room.name,
      room.type,
      room.capacity,
      room.hourlyPrice,
      room.dailyPrice,
      Array.isArray(room.features) ? room.features.join(", ") : room.features,
      room.description,
      room.status,
      room.image,
      room.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeCoursesData(sheet, courses) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "عنوان الكورس/الدورة", "المحاضر / المدرب", "التصنيف (Category)", "السعر (EGP)", "مدة الدورة", "تاريخ البدء", "عدد المقاعد", "المميزات", "الوصف", "الحالة (Status)", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  courses.forEach(function(c) {
    sheet.appendRow([
      c.id,
      c.title,
      c.instructor,
      c.category,
      c.price,
      c.duration,
      c.startDate,
      c.maxSeats,
      Array.isArray(c.features) ? c.features.join(", ") : c.features,
      c.description,
      c.status,
      c.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeServicesData(sheet, services) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الخدمة", "التصنيف", "طريقة الحساب", "السعر (EGP)", "مضمنة بالباقات؟", "الوصف", "الحالة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  services.forEach(function(s) {
    sheet.appendRow([
      s.id,
      s.name,
      s.category,
      s.billingType,
      s.price,
      s.includedInPackages ? "نعم" : "لا",
      s.description,
      s.status,
      s.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeVOData(sheet, packages) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الباقة", "السعر الشهري (EGP)", "السعر السنوي (EGP)", "الوسام / المميزة", "قائمة المميزات", "الباقة الأكثر طلباً؟", "الحالة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  packages.forEach(function(vo) {
    sheet.appendRow([
      vo.id,
      vo.name,
      vo.monthlyPrice,
      vo.yearlyPrice,
      vo.badge || "",
      Array.isArray(vo.features) ? vo.features.join(", ") : vo.features,
      vo.isPopular ? "نعم" : "لا",
      vo.status,
      vo.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeVSData(sheet, vservices) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الخدمة الافتراضية", "التصنيف", "طريقة المحاسبة", "السعر (EGP)", "المميزات", "الوصف", "الحالة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  vservices.forEach(function(vs) {
    sheet.appendRow([
      vs.id,
      vs.name,
      vs.category,
      vs.billingType,
      vs.price,
      Array.isArray(vs.features) ? vs.features.join(", ") : vs.features,
      vs.description,
      vs.status,
      vs.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeEventsData(sheet, events) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "عنوان الفعالية", "التاريخ", "المكان / القاعة", "التصنيف", "المنظم", "عدد الحضور", "الوصف", "الحالة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  events.forEach(function(evt) {
    sheet.appendRow([
      evt.id,
      evt.title,
      evt.date,
      evt.location || "SprintO Space",
      evt.category,
      evt.organizer || "SprintO Team",
      evt.attendeesCount || 0,
      evt.description,
      evt.status,
      evt.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeWhatsAppReviewsData(sheet, reviews) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "عنوان المحادثة / التقييم", "اسم العميل", "تاريخ المحادثة", "مميز بالرئيسية؟", "رابط صورة المحادثة"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  reviews.forEach(function(r) {
    sheet.appendRow([
      r.id,
      r.title,
      r.clientName || "عميل واتساب",
      r.date,
      r.featured ? "نعم" : "لا",
      r.image
    ]);
  });
}

function writeDirectReviewsData(sheet, reviews) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم العميل", "الشركة / المسمى الوظيفي", "الخدمة المستخدمة", "التقييم (من 5)", "نص الرأي / التقييم", "تاريخ التقييم", "مميز بالرئيسية؟"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  reviews.forEach(function(r) {
    sheet.appendRow([
      r.id,
      r.clientName,
      r.clientRoleOrCompany || "-",
      r.serviceUsed || "-",
      r.rating,
      r.text,
      r.date,
      r.featured ? "نعم" : "لا"
    ]);
  });
}

function writeEmployeesData(sheet, users) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الموظف", "اسم المستخدم", "كلمة السر (Password)", "البريد الإلكتروني", "رقم الهاتف", "المسمى الوظيفي", "الدور (Role)", "الحالة (Status)", "تاريخ التسجيل", "معتمد بواسطة"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  users.forEach(function(u) {
    var userPassword = u.password || (u.role === "super_admin" || u.username === "admin" ? "sigma333" : "123456");
    sheet.appendRow([
      u.id,
      u.name,
      u.username,
      userPassword,
      u.email,
      u.phone || "-",
      u.jobTitle || "-",
      u.role === "super_admin" ? "المالك (Super Admin)" : "موظف (Employee)",
      u.status,
      u.createdAt || new Date().toISOString(),
      u.approvedBy || "المالك"
    ]);
  });
}

function writeLogsData(sheet, logs) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["معرف العملية (ID)", "نوع العملية", "التاريخ والوقت", "الحالة", "عدد العناصر", "تفاصيل الرسالة"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  logs.forEach(function(l) {
    sheet.appendRow([
      l.id,
      l.action,
      l.timestamp,
      l.status,
      l.itemsCount,
      l.message
    ]);
  });
}

function writeUserThemesData(sheet, users, userThemes) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (User ID)", "اسم الموظف / المستخدم", "البريد الإلكتروني", "اللون الرئيسي (Primary)", "اللون الثانوي (Secondary)", "لون الإبراز (Accent)", "خلفية الهيدر (Header Bg)", "خلفية السايدبار (Sidebar Bg)", "طابع الخلفيات (Surface)", "نوع الخط (Font)", "اسم البراند / اللوحة", "رابط اللوجو", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  users = users || [];
  userThemes = userThemes || {};
  
  users.forEach(function(u) {
    var theme = u.branding || userThemes[u.id] || userThemes[u.username] || {};
    sheet.appendRow([
      u.id,
      u.name + " (" + u.username + ")",
      u.email,
      theme.primaryColor || "#7e22ce",
      theme.secondaryColor || "#eab308",
      theme.accentColor || "#3b82f6",
      theme.headerBg || "white",
      theme.sidebarBg || "dark",
      theme.surfaceTone || "light",
      theme.fontFamily || "cairo",
      theme.brandName || "SprintO CoWorking Space",
      theme.logoUrl || "/sprinto-exact-logo.png",
      theme.updatedAt || u.createdAt || new Date().toISOString()
    ]);
  });
}
`;
}

