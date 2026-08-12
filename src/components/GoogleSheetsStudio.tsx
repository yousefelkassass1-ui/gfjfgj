import React, { useState } from 'react';
import { 
  FileCode, 
  Copy, 
  Check, 
  Download, 
  Send, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  Layers, 
  Code,
  ListFilter,
  Info,
  Terminal,
  ShieldCheck
} from 'lucide-react';
import { GoogleSheetConfig, SyncLog, UserAccount } from '../types';
import { generateSpintoAppsScriptCode } from '../lib/googleAppsScript';

interface GoogleSheetsStudioProps {
  config: GoogleSheetConfig;
  onUpdateConfig: (newConfig: Partial<GoogleSheetConfig>) => void;
  logs: SyncLog[];
  onSyncNow: () => void;
  onPullFromSheet?: () => void;
  isSyncing: boolean;
  currentUser?: UserAccount | null;
}

export const GoogleSheetsStudio: React.FC<GoogleSheetsStudioProps> = ({
  config,
  onUpdateConfig,
  logs,
  onSyncNow,
  onPullFromSheet,
  isSyncing,
  currentUser
}) => {
  const [copied, setCopied] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  // Is Main Owner Check (email: yousefelkassass1@gmail.com or super_admin)
  const isMainOwner = currentUser?.email === 'yousefelkassass1@gmail.com' || currentUser?.role === 'super_admin';

  const appsScriptCode = generateSpintoAppsScriptCode(config.spreadsheetId);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(appsScriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCode = () => {
    const element = document.createElement("a");
    const file = new Blob([appsScriptCode], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "SPINTO_GoogleSheet_Code.gs";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleTestConnection = async () => {
    if (!config.webhookUrl) {
      setTestResult({ success: false, message: 'برجاء إدخال رابط Webhook أولاً.' });
      return;
    }

    setTestingConnection(true);
    setTestResult(null);

    // Try Express backend first
    try {
      const res = await fetch('/api/sync/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ webhookUrl: config.webhookUrl })
      });
      if (res.ok) {
        const data = await res.json();
        setTestResult(data);
        if (data.success) {
          onUpdateConfig({ status: 'connected' });
        }
        setTestingConnection(false);
        return;
      }
    } catch (err) {
      // Fallback to direct client fetch below
    }

    // Direct fetch test for static environments (e.g. GitHub Pages)
    try {
      const directRes = await fetch(config.webhookUrl, { method: 'GET', mode: 'cors' });
      if (directRes.ok) {
        setTestResult({ success: true, message: 'تم الاتصال بنجاح بـ Google Sheets Webhook! 🟢' });
        onUpdateConfig({ status: 'connected' });
      } else {
        setTestResult({ success: false, message: 'تعذر الاتصال بـ Webhook. تأكد من ضبط الأذونات على (Anyone).' });
      }
    } catch (err: any) {
      setTestResult({ success: false, message: 'تأكد من اختيار (Anyone) عند عمل Deploy كـ Web App في محرر سكريبت جوجل.' });
    } finally {
      setTestingConnection(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
              <FileCode className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">مركز كود وتنسيق Google Sheets (Apps Script Studio)</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            الكود الشامل لجميع أقسام الموقع الـ 10 (الغرف، الكورسات، الخدمات، المكتب الافتراضي، الفعاليات، تقييمات الواتساب، التقييمات المباشرة، الموظفين، والسجلات).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://docs.google.com/spreadsheets/u/0/create"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-emerald-200 active:scale-95 shrink-0"
          >
            <ExternalLink className="w-4 h-4" />
            <span>فتح وإنشاء شيت جديد بأمر الملكية (Make a Copy) 📄</span>
          </a>

          <button
            onClick={handleCopyCode}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-200 active:scale-95 shrink-0"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'تم نسخ الكود!' : 'نسخ كود Apps Script'}</span>
          </button>

          <button
            onClick={handleDownloadCode}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 transition-all shrink-0"
          >
            <Download className="w-4 h-4 text-blue-600" />
            <span>تنزيل Code.gs</span>
          </button>
        </div>
      </div>

      {/* Special Main Owner Direct Google Sheet Access Box */}
      {isMainOwner && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500 via-purple-900 to-slate-950 text-white shadow-xl border-2 border-amber-400/80 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-amber-400 text-purple-950 text-xs font-black rounded-full flex items-center gap-1 shadow-md">
                  👑 المالك الرئيسي (Owner Account)
                </span>
                <span className="text-xs text-amber-200 font-mono">yousefelkassass1@gmail.com</span>
              </div>
              <h3 className="text-base font-black text-white mt-2">
                انتقال مباشر إلى ملف Google Sheet الرئيسي لمراجعة الجداول والأرقام
              </h3>
              <p className="text-xs text-amber-100/90 leading-relaxed max-w-2xl">
                بصفتك المالك الرئيسي لـ SprintO، اضغط على الزر الذهبي أدناه للفتح المباشر لجدول البيانات على حسابك في Google Sheets واستعراض كافة بيانات الحجوزات والموظفين والخدمات.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={
                  config.spreadsheetId && config.spreadsheetId.length > 10
                    ? `https://docs.google.com/spreadsheets/d/${config.spreadsheetId}/edit`
                    : "https://docs.google.com/spreadsheets"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-purple-950 font-black text-xs rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>الانتقال لجدول Google Sheet الرئيسي 📊</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="pt-3 border-t border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-amber-200">
              <span className="font-bold text-white">معرف الشيت (Spreadsheet ID):</span>
              <input 
                type="text"
                value={config.spreadsheetId}
                onChange={(e) => onUpdateConfig({ spreadsheetId: e.target.value })}
                placeholder="ضع ID الشيت هنا إذا لزم الأمر..."
                className="px-3 py-1 bg-purple-950/80 border border-amber-400/40 rounded-lg text-amber-300 font-mono text-xs w-64 focus:outline-none focus:border-amber-400"
              />
            </div>
            <span className="text-[11px] text-amber-200/80">
              * متاح حصرياً للمالك الرئيسي {currentUser?.email || 'yousefelkassass1@gmail.com'}
            </span>
          </div>
        </div>
      )}

      {/* Direct Google Sheet Template Box */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white shadow-md border border-emerald-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <h3 className="text-sm font-black text-white">رابط إنشاء ملف Google Sheet بملكية كاملة لك (Take Full Ownership)</h3>
          </div>
          <p className="text-xs text-emerald-100 leading-relaxed max-w-2xl">
            لتملك ملف الشيت بالكامل على حسابك الخاص في Google Drive، اضغط على الزر للبدء بشيت جديد، ثم افتح <span className="font-bold underline">Extensions &rarr; Apps Script</span> والصق كود SPINTO الجاهز بالأسفل ليتم إنشاء وتنسيق كافة الجداول فوراً.
          </p>
        </div>

        <a
          href="https://sheets.new"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-xs rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2 shrink-0"
        >
          <span>افتح Google Sheet جديد الآن 🚀</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Webhook Settings & Connection Box */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Send className="w-4 h-4 text-emerald-600" />
          <span>إعدادات رابط الـ Webhook الخاص بـ Google Sheet</span>
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              رابط Web App (Google Apps Script Webhook URL):
            </label>
            <input
              type="text"
              placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
              value={config.webhookUrl}
              onChange={(e) => onUpdateConfig({ webhookUrl: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-blue-700 font-mono placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500"
            />
            <p className="text-[11px] text-slate-500">
              ضع هنا الرابط الناتج بعد عمل (Deploy as Web App) من داخل محرر سكريبت جوجل شيت.
            </p>
          </div>

          <div className="flex flex-col justify-end gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleTestConnection}
                disabled={testingConnection}
                className="flex-1 min-w-[110px] flex items-center justify-center gap-1.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-blue-600 ${testingConnection ? 'animate-spin' : ''}`} />
                <span>{testingConnection ? 'اختبار...' : 'اختبار الاتصال'}</span>
              </button>

              {onPullFromSheet && (
                <button
                  onClick={onPullFromSheet}
                  disabled={isSyncing}
                  className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 py-2.5 bg-purple-900 hover:bg-purple-950 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-purple-200 active:scale-95 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>سحب وتحديث التعديلات 📥</span>
                </button>
              )}

              <button
                onClick={onSyncNow}
                disabled={isSyncing}
                className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-emerald-100 active:scale-95 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>رفع وتأكيد الداتا 📤</span>
              </button>
            </div>
          </div>
        </div>

        {/* Test Connection Output Alert */}
        {testResult && (
          <div className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
            testResult.success
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}>
            {testResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />}
            <span>{testResult.message}</span>
          </div>
        )}
      </div>

      {/* Visual Step-by-Step Guide */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-600" />
          <span>خطوات تفعيل وتنسيق جوجل شيت في 3 دقائق</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-xs">1</div>
            <p className="font-bold text-slate-900">افتح ملف Google Sheets</p>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              افتح جدول جوجل شيت الخالي الخاص بك، واضغط من القائمة العلوية على <span className="text-blue-700 font-semibold">التوسعات (Extensions) &rarr; Apps Script</span>.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-xs">2</div>
            <p className="font-bold text-slate-900">الصق الكود ونفذ التنسيق</p>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              انسخ كود Apps Script المتاح بالأسفل والمصقه بالكامل. اختر دالة <span className="text-blue-700 font-semibold">setupSpintoSheets</span> واضغط Run لتنسيق الجداول وتلوينها.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-xs">3</div>
            <p className="font-bold text-slate-900">انشر كـ Web App واجلب الرابط</p>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              اضغط على <span className="text-blue-700 font-semibold">Deploy &rarr; New Deployment &rarr; Web App</span>. اجعل Access: Anyone وقم بنسخ الرابط ولصقه أعلاه.
            </p>
          </div>
        </div>
      </div>

      {/* Code Editor Preview Box */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-indigo-600" />
            <span>معاينة كود Google Apps Script (Code.gs)</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded-lg border border-slate-200">
            SPINTO_Sheets_Formatter.gs
          </span>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 max-h-96 overflow-y-auto p-4 text-xs font-mono text-emerald-400/90 leading-relaxed dir-ltr text-left shadow-inner">
          <pre>{appsScriptCode}</pre>
        </div>
      </div>

      {/* Sync Logs */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <ListFilter className="w-4 h-4 text-blue-600" />
          <span>سجل عمليات المزامنة والتنسيق (Sync Logs)</span>
        </h3>

        <div className="space-y-2 max-h-60 overflow-y-auto">
          {logs.map((log) => (
            <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                <span className="font-mono text-slate-400">{log.id}</span>
                <span className="text-slate-800 font-medium">{log.message}</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 shrink-0">
                {new Date(log.timestamp).toLocaleTimeString('ar-EG')}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
