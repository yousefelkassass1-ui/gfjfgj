import React from 'react';
import { 
  LayoutDashboard, 
  DoorOpen, 
  Sparkles, 
  Briefcase, 
  GraduationCap,
  Globe,
  Camera,
  MessageSquareHeart,
  FileCode, 
  ExternalLink,
  Users,
  Palette
} from 'lucide-react';
import { SprintOLogo } from './SprintOLogo';
import { BrandingConfig } from '../types';

export type ActiveTab = 'dashboard' | 'rooms' | 'courses' | 'services' | 'virtual_office' | 'virtual_services' | 'events' | 'reviews' | 'sheets_studio' | 'employees' | 'theme_branding';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  counts: {
    rooms: number;
    courses: number;
    services: number;
    virtualOffices: number;
    virtualServices: number;
    events: number;
    reviews?: number;
    pendingUsers?: number;
  };
  branding?: BrandingConfig;
  onOpenClientPreview: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  counts,
  branding,
  onOpenClientPreview
}) => {
  const sidebarThemeClass = {
    dark: 'bg-slate-900 border-slate-800 text-slate-200',
    brand: 'bg-purple-950 border-purple-900 text-purple-100',
    light: 'bg-white border-slate-200 text-slate-700'
  }[branding?.sidebarBg || 'light'];

  const isLightSidebar = (branding?.sidebarBg || 'light') === 'light';

  const menuItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: 'نظرة عامة والملخص',
      icon: LayoutDashboard,
      badge: null,
      description: 'إحصائيات وحالة المزامنة'
    },
    {
      id: 'employees' as ActiveTab,
      label: 'إدارة الموظفين والصلاحيات',
      icon: Users,
      badge: counts.pendingUsers && counts.pendingUsers > 0 ? `${counts.pendingUsers} جديد` : null,
      isNotice: counts.pendingUsers && counts.pendingUsers > 0,
      description: 'اعتماد الموظفين وتحديد الصلاحيات'
    },
    {
      id: 'rooms' as ActiveTab,
      label: 'غرف الاجتماعات والمساحات',
      icon: DoorOpen,
      badge: counts.rooms,
      description: 'إضافة وتعديل القاعات والغرف'
    },
    {
      id: 'courses' as ActiveTab,
      label: 'الكورسات والورش التدريبية',
      icon: GraduationCap,
      badge: counts.courses,
      description: 'دورات تطوير الأعمال والمهارات'
    },
    {
      id: 'services' as ActiveTab,
      label: 'الخدمات المرفقية والضيافة',
      icon: Sparkles,
      badge: counts.services,
      description: 'الإنترنت، الضيافة، والطباعة'
    },
    {
      id: 'virtual_office' as ActiveTab,
      label: 'باقات المكتب الافتراضي',
      icon: Briefcase,
      badge: counts.virtualOffices,
      description: 'العنوان التجاري والسجل الرسمي'
    },
    {
      id: 'virtual_services' as ActiveTab,
      label: 'الخدمات الافتراضية والبرمجية',
      icon: Globe,
      badge: counts.virtualServices,
      description: 'المحاسبة، القانون، والرد الهاتفي'
    },
    {
      id: 'events' as ActiveTab,
      label: 'الفعاليات والأحداث السابقة',
      icon: Camera,
      badge: counts.events,
      description: 'معرض صور وألبومات الأحداث'
    },
    {
      id: 'reviews' as ActiveTab,
      label: 'آراء وتقييمات العملاء',
      icon: MessageSquareHeart,
      badge: counts.reviews,
      description: 'سكرينات الواتساب والآراء المباشرة'
    },
    {
      id: 'theme_branding' as ActiveTab,
      label: 'مظهر الويب إدمن والـ Branding',
      icon: Palette,
      badge: 'Theme',
      description: 'تعديل اللوجو، الألوان، الخط والشكل'
    },
    {
      id: 'sheets_studio' as ActiveTab,
      label: 'كود وسكريبت Google Sheets',
      icon: FileCode,
      badge: 'Code.gs',
      description: 'تنسيق الشيت ورابط Webhook'
    }
  ];

  return (
    <aside className={`w-full lg:w-72 border-b lg:border-b-0 lg:border-l p-5 flex flex-col justify-between shrink-0 transition-colors duration-300 ${sidebarThemeClass}`}>
      
      <div className="space-y-6">
        {/* Workspace Brand Card with Official SprintO Logo */}
        <div className="p-3 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-950 text-white rounded-2xl flex items-center justify-between shadow-sm border border-purple-800/40">
          <SprintOLogo size="md" logoUrl={branding?.logoUrl} altText={branding?.brandName} />
          <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" title="لوحة التحكم جاهزة"></span>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          <p className={`px-3 text-[11px] font-bold uppercase tracking-wider mb-2 ${isLightSidebar ? 'text-purple-900/60' : 'text-amber-400/80'}`}>
            أقسام لوحة التحكم
          </p>
          
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-amber-400 text-purple-950 font-black shadow-xs'
                    : isLightSidebar
                    ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive
                      ? 'text-purple-950'
                      : isLightSidebar
                      ? 'text-slate-400 group-hover:text-purple-700'
                      : 'text-slate-400 group-hover:text-amber-400'
                  }`} />
                  <div className="text-right truncate">
                    <p className="truncate leading-tight">{item.label}</p>
                    <p className={`text-[10px] font-normal truncate mt-0.5 ${
                      isActive
                        ? 'text-purple-900'
                        : isLightSidebar
                        ? 'text-slate-400'
                        : 'text-slate-400'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.badge !== null && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    item.isNotice
                      ? 'bg-amber-400 text-purple-950 animate-pulse font-black'
                      : isActive
                      ? 'bg-purple-900 text-amber-300'
                      : isLightSidebar
                      ? 'bg-slate-100 text-slate-600 group-hover:bg-slate-200 group-hover:text-slate-900'
                      : 'bg-slate-800 text-slate-300 group-hover:bg-slate-700 group-hover:text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Banner */}
      <div className={`mt-8 pt-4 border-t space-y-3 ${isLightSidebar ? 'border-slate-200' : 'border-slate-800'}`}>
        <div className="p-4 bg-purple-950 text-white rounded-2xl border border-purple-900 shadow-md">
          <p className="text-xs text-amber-400 font-bold mb-1">
            💡 مزامنة SprintO المباشرة:
          </p>
          <p className="text-[11px] text-purple-200 leading-relaxed">
            عند تعديل أي خدمات أو غرف، اضغط "رفع الداتا" لتحديث شيت Google Sheets وموقع العميل تلقائياً.
          </p>
        </div>

        <button
          onClick={onOpenClientPreview}
          className="w-full flex items-center justify-center gap-2 p-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl transition-all shadow-xs"
        >
          <ExternalLink className="w-3.5 h-3.5 text-purple-950" />
          <span>كتالوج العميل والموقع العام</span>
        </button>
      </div>

    </aside>
  );
};
