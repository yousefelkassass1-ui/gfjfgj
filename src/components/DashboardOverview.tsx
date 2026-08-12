import React from 'react';
import { 
  DoorOpen, 
  Sparkles, 
  Briefcase, 
  GraduationCap,
  Globe,
  Camera,
  Plus, 
  Database, 
  RefreshCw, 
  CheckCircle2, 
  ArrowUpRight,
  Building2,
  Palette
} from 'lucide-react';
import { SpintoData } from '../types';
import { ActiveTab } from './Sidebar';

interface DashboardOverviewProps {
  data: SpintoData;
  onNavigate: (tab: ActiveTab) => void;
  onOpenAddRoom: () => void;
  onOpenAddCourse: () => void;
  onOpenAddService: () => void;
  onOpenAddPackage: () => void;
  onOpenAddVirtualService: () => void;
  onSyncNow: () => void;
  isSyncing: boolean;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  data,
  onNavigate,
  onOpenAddRoom,
  onOpenAddCourse,
  onOpenAddService,
  onOpenAddPackage,
  onOpenAddVirtualService,
  onSyncNow,
  isSyncing
}) => {
  const pendingEmployees = (data.users || []).filter(u => u.status === 'pending_approval' && u.role !== 'super_admin');
  const availableRoomsCount = data.rooms.filter(r => r.status === 'available').length;
  const activeCoursesCount = (data.courses || []).filter(c => c.status === 'upcoming' || c.status === 'active').length;
  const activeServicesCount = data.services.filter(s => s.status === 'active').length;
  const activePackagesCount = data.virtualOffices.filter(p => p.status === 'active').length;
  const activeVirtualServicesCount = (data.virtualServices || []).filter(vs => vs.status === 'active').length;

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Pending Employees Request Banner */}
      {pendingEmployees.length > 0 && (
        <div className="p-4 bg-amber-500/10 border-2 border-amber-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm animate-pulse">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500 text-purple-950 font-black rounded-xl text-lg shrink-0">
              🔔
            </div>
            <div>
              <h4 className="text-sm font-black text-amber-950">
                لديك {pendingEmployees.length} {pendingEmployees.length === 1 ? 'طلب موظف جديد' : 'طلبات موظفين جديدة'} بانتظار الاعتماد!
              </h4>
              <p className="text-xs text-amber-800 mt-0.5">
                قدم الموظفون طلبات انضمام جديدة. يمكنك مراجعتها وتحديد صلاحياتهم من قسم إدارة الموظفين.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('employees')}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-purple-950 font-black text-xs rounded-xl shadow-md transition-all active:scale-95 shrink-0"
          >
            مراجعة الطلبات الآن ({pendingEmployees.length}) &larr;
          </button>
        </div>
      )}
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 border border-purple-800 p-6 lg:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-amber-400 text-purple-950 text-xs font-black rounded-full shadow-xs">
                SprintO CoWorking Admin Center
              </span>
              <span className="text-xs text-amber-300 font-medium">| Start To Achieve 🏁</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-black text-white tracking-tight">
              مرحباً بك في لوحة تحكم SprintO 👋
            </h2>
            <p className="text-sm text-purple-200 max-w-2xl mt-2 leading-relaxed">
              إدارة كافة القاعات، الكورسات التدريبية، الخدمات المرفقية، باقات المكتب الافتراضي والخدمات الرقمية مع المزامنة الفورية المباشرة مع Google Sheets وموقع العميل.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onSyncNow}
              disabled={isSyncing}
              className="flex items-center gap-2 px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 text-purple-950 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'جاري المزامنة...' : 'مزامنة مع Google Sheets'}</span>
            </button>
            <button
              onClick={() => onNavigate('sheets_studio')}
              className="flex items-center gap-2 px-4 py-2.5 bg-purple-900/80 hover:bg-purple-800 text-purple-100 border border-purple-700/60 text-xs font-semibold rounded-xl transition-all"
            >
              <Database className="w-4 h-4 text-amber-400" />
              <span>كود وتنسيق الشيت</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid (5 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Metric 1: Rooms */}
        <div 
          onClick={() => onNavigate('rooms')}
          className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-purple-300 transition-all cursor-pointer group shadow-xs hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-purple-50 text-purple-700 rounded-xl group-hover:scale-110 transition-transform">
              <DoorOpen className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              {availableRoomsCount} متاح
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">غرف الاجتماعات والقاعات</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl font-black text-slate-900">{data.rooms.length} قاعات ومكاتب</h3>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-700 transition-colors" />
          </div>
        </div>

        {/* Metric 2: Courses */}
        <div 
          onClick={() => onNavigate('courses')}
          className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-amber-300 transition-all cursor-pointer group shadow-xs hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-amber-50 text-amber-700 rounded-xl group-hover:scale-110 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-purple-900 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200">
              {activeCoursesCount} نشطة وقادمة
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">الكورسات والورش التدريبية</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl font-black text-slate-900">{(data.courses || []).length} دورة معتمدة</h3>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 transition-colors" />
          </div>
        </div>

        {/* Metric 3: Services */}
        <div 
          onClick={() => onNavigate('services')}
          className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-indigo-300 transition-all cursor-pointer group shadow-xs hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200">
              {activeServicesCount} نشطة
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">الخدمات والمرافق والضيافة</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl font-black text-slate-900">{data.services.length} خدمة ومرفق</h3>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
          </div>
        </div>

        {/* Metric 4: Virtual Office */}
        <div 
          onClick={() => onNavigate('virtual_office')}
          className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-emerald-300 transition-all cursor-pointer group shadow-xs hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:scale-110 transition-transform">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              {activePackagesCount} معتمدة
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">باقات المكتب الافتراضي</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl font-black text-slate-900">{data.virtualOffices.length} باقة رسمية</h3>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
          </div>
        </div>

        {/* Metric 5: Virtual Services */}
        <div 
          onClick={() => onNavigate('virtual_services')}
          className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-teal-300 transition-all cursor-pointer group shadow-xs hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-teal-50 text-teal-700 rounded-xl group-hover:scale-110 transition-transform">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
              {activeVirtualServicesCount} متاحة أونلاين
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">الخدمات الافتراضية والبرمجية</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl font-black text-slate-900">{(data.virtualServices || []).length} خدمة رقمية</h3>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 transition-colors" />
          </div>
        </div>

        {/* Metric 6: Events */}
        <div 
          onClick={() => onNavigate('events')}
          className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-purple-400 transition-all cursor-pointer group shadow-xs hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-purple-100 text-purple-800 rounded-xl group-hover:scale-110 transition-transform">
              <Camera className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-purple-900 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
              {(data.events || []).length} فعالية وأحداث
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">الأحداث والفعاليات السابقة</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl font-black text-slate-900">معرض الألبومات</h3>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-700 transition-colors" />
          </div>
        </div>

        {/* Metric 7: Theme & Branding */}
        <div 
          onClick={() => onNavigate('theme_branding')}
          className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-amber-400 transition-all cursor-pointer group shadow-xs hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-amber-100 text-amber-900 rounded-xl group-hover:scale-110 transition-transform">
              <Palette className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-purple-900 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              مظهر الموقع
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">الألوان واللوجو والهوية</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl font-black text-slate-900">تخصيص الـ Branding</h3>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 transition-colors" />
          </div>
        </div>

      </div>

      {/* Quick Add Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-purple-700" />
          <span>إجراءات إضافة سريعة إلى SprintO Database</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          <button
            onClick={onOpenAddRoom}
            className="flex flex-col items-center justify-center p-3 bg-purple-50 hover:bg-purple-100 text-purple-950 text-xs font-bold rounded-xl border border-purple-200 transition-all active:scale-95 text-center gap-1.5"
          >
            <DoorOpen className="w-4 h-4 text-purple-700" />
            <span>غرفة / مساحة</span>
          </button>

          <button
            onClick={onOpenAddCourse}
            className="flex flex-col items-center justify-center p-3 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold rounded-xl border border-amber-200 transition-all active:scale-95 text-center gap-1.5"
          >
            <GraduationCap className="w-4 h-4 text-amber-700" />
            <span>كورس / ورشة</span>
          </button>

          <button
            onClick={onOpenAddService}
            className="flex flex-col items-center justify-center p-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-950 text-xs font-bold rounded-xl border border-indigo-200 transition-all active:scale-95 text-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>خدمة ومرفق</span>
          </button>

          <button
            onClick={onOpenAddPackage}
            className="flex flex-col items-center justify-center p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 text-xs font-bold rounded-xl border border-emerald-200 transition-all active:scale-95 text-center gap-1.5"
          >
            <Briefcase className="w-4 h-4 text-emerald-600" />
            <span>باقة مكتب</span>
          </button>

          <button
            onClick={onOpenAddVirtualService}
            className="flex flex-col items-center justify-center p-3 bg-teal-50 hover:bg-teal-100 text-teal-950 text-xs font-bold rounded-xl border border-teal-200 transition-all active:scale-95 text-center gap-1.5 col-span-2 sm:col-span-1"
          >
            <Globe className="w-4 h-4 text-teal-700" />
            <span>خدمة افتراضية</span>
          </button>
        </div>
      </div>

      {/* Main Bottom Section: Google Sheets & Space Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Space Overview Summary (2 cols) */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-purple-700" />
                <span>ملخص كافة خدمات وأقسام SprintO CoWorking</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">كتالوج كامل وجاهز للعرض على العميل والمزامنة</p>
            </div>
            <span className="px-3 py-1 text-xs font-bold bg-amber-100 text-purple-950 border border-amber-200 rounded-full">
              جاهزة للعرض
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <h4 className="font-bold text-purple-950 flex items-center justify-between">
                <span>🚪 المساحات:</span>
                <span className="text-sm font-black text-purple-700">{data.rooms.length}</span>
              </h4>
              <p className="text-[11px] text-slate-600">
                قاعات اجتماعات، محاضرة، بودكاست، ومكاتب خاصة.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <h4 className="font-bold text-purple-950 flex items-center justify-between">
                <span>🎓 الكورسات:</span>
                <span className="text-sm font-black text-amber-700">{(data.courses || []).length}</span>
              </h4>
              <p className="text-[11px] text-slate-600">
                دورات ريادة الأعمال، التسويق والبودكاست.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <h4 className="font-bold text-purple-950 flex items-center justify-between">
                <span>🌐 الافتراضية:</span>
                <span className="text-sm font-black text-teal-700">{(data.virtualServices || []).length}</span>
              </h4>
              <p className="text-[11px] text-slate-600">
                التأسيس، الرد الهاتفي، المحاسبة أونلاين.
              </p>
            </div>
          </div>

          <div className="p-4 bg-purple-950 text-white rounded-2xl flex items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-amber-400 text-sm">🏁 Start To Achieve</h4>
              <p className="text-xs text-purple-200 mt-0.5">
                يمكنك معاينة شكل دليل العميل والكتالوج الرقمي كما يراه العميل تماماً.
              </p>
            </div>
            <button
              onClick={() => onNavigate('rooms')}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black rounded-xl shrink-0 text-xs transition-all"
            >
              استعراض الكل &larr;
            </button>
          </div>
        </div>

        {/* Google Sheets Sync Card (1 col) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-600" />
                <span>حالة مزامنة Google Sheets</span>
              </h3>
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
            </div>

            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">حالة الاتصال:</span>
                  <span className="font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>متصل وبحالة جيدة</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">آخر مزامنة ناجحة:</span>
                  <span className="text-slate-700 font-mono text-[11px]">
                    {data.config.lastSynced ? new Date(data.config.lastSynced).toLocaleTimeString('ar-EG') : 'منذ قليل'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">الشيت المربوط:</span>
                  <span className="text-purple-700 font-mono text-[11px] truncate max-w-[140px]">
                    {data.config.spreadsheetId || 'SprintO_Sheet_Master'}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-purple-50 border border-purple-100 rounded-xl text-xs text-purple-950 leading-relaxed">
                📌 البيانات التي تضيفها أو تعدلها هنا تتم مزامنتها تلقائياً مع شيتات Google Sheets (Rooms, Courses, Services, VirtualOffices, VirtualServices).
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('sheets_studio')}
            className="w-full mt-6 py-2.5 bg-purple-950 hover:bg-purple-900 text-white font-bold text-xs rounded-xl transition-all text-center"
          >
            فتح سكريبت وتنسيق Google Sheets &larr;
          </button>
        </div>

      </div>

    </div>
  );
};

