import React, { useState } from 'react';
import { 
  Palette, 
  Image as ImageIcon, 
  Type, 
  Sliders, 
  RotateCcw, 
  Save, 
  Check, 
  Sparkles, 
  Megaphone, 
  Phone, 
  MessageSquare, 
  CheckCircle2,
  ExternalLink,
  Eye,
  Brush,
  Layout,
  Layers,
  X,
  ShieldCheck,
  Crown
} from 'lucide-react';
import { BrandingConfig } from '../types';
import { SprintOLogo } from './SprintOLogo';
import { ImageUploader } from './ImageUploader';

interface ThemeSettingsManagerProps {
  branding: BrandingConfig;
  onSaveBranding: (updated: BrandingConfig) => void;
  onResetBranding: () => void;
  onOpenClientPreview: () => void;
}

// Preset Theme Palettes
const THEME_PRESETS = [
  {
    id: 'sprinto_official',
    name: '🏁 SprintO الرسمي (البنفسجي والذهبي)',
    primaryColor: '#7e22ce',
    secondaryColor: '#eab308',
    accentColor: '#3b82f6',
    surfaceTone: 'light' as const,
    headerBg: 'white' as const,
    sidebarBg: 'dark' as const,
    description: 'ألوان SprintO الرسمية الجريئة للسباقات والإنجاز (Start To Achieve)'
  },
  {
    id: 'midnight_luxury',
    name: '🌙 Midnight Luxury (الداكن والبنفسجي الملكي)',
    primaryColor: '#581c87',
    secondaryColor: '#c084fc',
    accentColor: '#a855f7',
    surfaceTone: 'dark' as const,
    headerBg: 'dark' as const,
    sidebarBg: 'dark' as const,
    description: 'أسلوب مريح للعين وراقي مناسب لأوقات العمل الممتدة'
  },
  {
    id: 'corporate_blue',
    name: '🌊 Corporate Ocean (الأزرق والسيان المؤسسي)',
    primaryColor: '#1d4ed8',
    secondaryColor: '#06b6d4',
    accentColor: '#3b82f6',
    surfaceTone: 'slate' as const,
    headerBg: 'white' as const,
    sidebarBg: 'light' as const,
    description: 'طابع عملي ورسمي جذاب للشركات والاجتماعات الكبيرة'
  },
  {
    id: 'emerald_growth',
    name: '🌿 Emerald Oasis (الزمردي والأخضر الطبيعي)',
    primaryColor: '#047857',
    secondaryColor: '#10b981',
    accentColor: '#34d399',
    surfaceTone: 'light' as const,
    headerBg: 'white' as const,
    sidebarBg: 'light' as const,
    description: 'طابع بيئي وهادئ يوحي بالنمو والتركيز والإنتاجية'
  },
  {
    id: 'sunset_gold',
    name: '🌅 Sunset Gold (الذهبي والعنبري الدافئ)',
    primaryColor: '#b45309',
    secondaryColor: '#f59e0b',
    accentColor: '#fbbf24',
    surfaceTone: 'warm' as const,
    headerBg: 'brand' as const,
    sidebarBg: 'brand' as const,
    description: 'ألوان دافئة مريحة وودودة تعطي شعوراً بالترحاب'
  }
];

// Preset Logos available
const LOGO_PRESETS = [
  {
    id: 'sprinto_track_official',
    name: 'لوجو SprintO الرسمي الأصلي (شعار المضمار - Start To Achieve)',
    url: '/sprinto-exact-logo.png',
    badge: 'الرسمي المعتمد'
  },
  {
    id: 'sprinto_official_full',
    name: 'لوجو SprintO بخلفية بيضاء إضافية',
    url: '/sprinto-official-logo.jpg',
    badge: 'صورة رسمية'
  },
  {
    id: 'sprinto_svg',
    name: 'رمز SprintO الناصع الفيكتور',
    url: '/logo.svg',
    badge: 'رمز سريع'
  }
];

const DEFAULT_BRANDING: BrandingConfig = {
  logoUrl: "/sprinto-exact-logo.png",
  brandName: "SprintO CoWorking Space",
  slogan: "Start To Achieve - مساحة العمل والمجتمع المبتكر",
  primaryColor: "#7e22ce",
  secondaryColor: "#eab308",
  accentColor: "#3b82f6",
  surfaceTone: "light",
  fontFamily: "cairo",
  borderRadius: "xl",
  headerBg: "white",
  sidebarBg: "dark",
  showAnnouncementBanner: false,
  announcementText: "",
  phoneNumber: "01000000000",
  whatsappNumber: "201000000000",
  locationAddress: "القاهرة / الجيزة - مساحة SprintO الرئيسية"
};

export const ThemeSettingsManager: React.FC<ThemeSettingsManagerProps> = ({
  branding,
  onSaveBranding,
  onResetBranding,
  onOpenClientPreview
}) => {
  const [form, setForm] = useState<BrandingConfig>(() => ({
    ...DEFAULT_BRANDING,
    ...(branding || {})
  }));
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isSavedNotice, setIsSavedNotice] = useState(false);
  const [activeTab, setActiveTab] = useState<'logo' | 'colors' | 'style' | 'contacts'>('logo');

  React.useEffect(() => {
    if (branding) {
      setForm({ ...DEFAULT_BRANDING, ...branding });
    }
  }, [branding]);

  const handleApplyPreset = (preset: typeof THEME_PRESETS[0]) => {
    setForm(prev => ({
      ...prev,
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      accentColor: preset.accentColor,
      surfaceTone: preset.surfaceTone,
      headerBg: preset.headerBg,
      sidebarBg: preset.sidebarBg
    }));
  };

  const handleSelectLogoPreset = (url: string) => {
    setForm(prev => ({ ...prev, logoUrl: url }));
  };

  // Perform final save & show modal
  const handleConfirmChanges = () => {
    onSaveBranding(form);
    setShowConfirmModal(true);
    setIsSavedNotice(true);
    setTimeout(() => setIsSavedNotice(false), 4000);
  };

  const handleReset = () => {
    if (window.confirm('هل أنت تأكد من إعادة ضبط مظهر لوحة الإدارة إلى ألوان وشعار SprintO الاصلي؟')) {
      onResetBranding();
      setIsSavedNotice(true);
      setTimeout(() => setIsSavedNotice(false), 3000);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Confirmation Modal when clicking "تأكيد التعديلات" */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl border border-purple-200 shadow-2xl max-w-md w-full p-6 text-slate-800 space-y-5 text-right relative">
            <button 
              onClick={() => setShowConfirmModal(false)}
              className="absolute top-4 left-4 p-2 text-slate-400 hover:text-slate-600 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 bg-gradient-to-tr from-emerald-500 to-teal-600 text-white rounded-2xl flex items-center justify-center shadow-lg mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-xl font-black text-slate-900">تم تأكيد وتطبيق التعديلات بنجاح!</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                تم تحديث مظهر وشكل لوحة الإدارة والـ Web Admin بالكامل وفق خياراتك المخصصة.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">اسم اللوحة:</span>
                <span className="font-bold text-slate-900">{form.brandName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">الخط العربي:</span>
                <span className="font-bold text-purple-700 uppercase">{form.fontFamily}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">لون الهيدر والسايدبار:</span>
                <span className="font-bold text-slate-900">{form.headerBg} / {form.sidebarBg}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="w-full py-3 bg-purple-900 hover:bg-purple-950 text-amber-300 font-black text-xs rounded-xl shadow-md transition-all text-center"
              >
                ممتاز، العودة للوحة الإدارة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-purple-800/50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400/15 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-400/20 text-amber-300 rounded-full text-xs font-bold border border-amber-400/30 backdrop-blur-xs">
              <Brush className="w-3.5 h-3.5 text-amber-300" />
              <span>تخصيص لوحة التحكم والـ Web Admin فقط</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              إعدادات مظهر لوحة الإدارة والـ Web Admin
            </h1>
            <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed">
              تحكم مباشر في ألوان السيستم، الشعار (اللوجو)، خلفية الهيدر، الشريط الجانبي (Sidebar)، والخطوط الخاصة بلوحة إدارة الموقع.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Primary Action Button explicitly named "تأكيد التعديلات" */}
            <button
              onClick={handleConfirmChanges}
              className="flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-purple-950 font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-95 border border-amber-200"
            >
              <Check className="w-5 h-5 text-purple-950 stroke-[3]" />
              <span>تأكيد التعديلات وحفظ المظهر</span>
            </button>

            <button
              onClick={onOpenClientPreview}
              className="flex items-center gap-2 px-4 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-2xl backdrop-blur-md transition-all border border-white/10"
            >
              <Eye className="w-4 h-4 text-amber-300" />
              <span>معاينة موقع العميل</span>
            </button>
          </div>
        </div>

        {isSavedNotice && (
          <div className="mt-4 p-3.5 bg-emerald-500/20 border border-emerald-400/40 rounded-2xl text-emerald-200 text-xs font-bold flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>تم تأكيد وحفظ جميع التعديلات الخاصة بلوحة التحكم والـ Web Admin بنجاح!</span>
          </div>
        )}
      </div>

      {/* Main Grid: Controls vs Live Interactive Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Controls Tabs (8 Columns) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          
          {/* Section Navigation Tabs */}
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('logo')}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'logo'
                  ? 'bg-purple-950 text-amber-300 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="w-4 h-4 shrink-0" />
              <span>اللوجو والهوية</span>
            </button>

            <button
              onClick={() => setActiveTab('colors')}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'colors'
                  ? 'bg-purple-950 text-amber-300 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Palette className="w-4 h-4 shrink-0" />
              <span>لوحة الألوان</span>
            </button>

            <button
              onClick={() => setActiveTab('style')}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'style'
                  ? 'bg-purple-950 text-amber-300 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Layout className="w-4 h-4 shrink-0" />
              <span>الهيدر والسايدبار والخطوط</span>
            </button>

            <button
              onClick={() => setActiveTab('contacts')}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'contacts'
                  ? 'bg-purple-950 text-amber-300 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Megaphone className="w-4 h-4 shrink-0" />
              <span>النصوص والإعلانات</span>
            </button>
          </div>

          {/* TAB 1: LOGO & IDENTITY */}
          {activeTab === 'logo' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-purple-700" />
                  <span>تغيير لوجو الإدارة والشعار الأصلي</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  اختر بين اللوجو الأصلي لـ SprintO أو قم برفع / كتابة رابط لوجو جديد مخصص لمساحتك.
                </p>
              </div>

              {/* Current Active Logo Display Card */}
              <div className="p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-24 h-16 bg-slate-950 rounded-xl p-2 flex items-center justify-center border border-slate-700/60 shrink-0">
                    <img 
                      src={form.logoUrl || '/sprinto-exact-logo.png'} 
                      alt="SprintO Current Logo" 
                      className="max-h-12 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <span className="px-2 py-0.5 bg-amber-400 text-purple-950 font-black text-[10px] rounded-full">
                      اللوجو الحالي المفعل
                    </span>
                    <h3 className="text-sm font-bold mt-1 text-white">{form.brandName}</h3>
                    <p className="text-xs text-slate-400 truncate max-w-xs">{form.slogan}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleSelectLogoPreset('/sprinto-exact-logo.png')}
                  className="text-xs text-amber-300 hover:text-amber-200 underline font-medium shrink-0"
                >
                  استعادة لوجو SprintO الأصلي
                </button>
              </div>

              {/* Preset Logos Selector */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700 block">
                  خيارات اللوجو الجاهزة في النظام:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {LOGO_PRESETS.map((lp) => {
                    const isSelected = form.logoUrl === lp.url;
                    return (
                      <button
                        key={lp.id}
                        type="button"
                        onClick={() => handleSelectLogoPreset(lp.url)}
                        className={`p-3 rounded-2xl border text-right transition-all flex flex-col items-center justify-between gap-3 ${
                          isSelected
                            ? 'border-purple-600 bg-purple-50/60 ring-2 ring-purple-600/20 shadow-xs'
                            : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/80 hover:border-slate-300'
                        }`}
                      >
                        <div className="w-full h-16 bg-slate-900 rounded-xl p-2 flex items-center justify-center border border-slate-800">
                          <img src={lp.url} alt={lp.name} className="max-h-12 w-auto object-contain" />
                        </div>
                        <div className="w-full text-center">
                          <p className="text-[11px] font-bold text-slate-800 leading-tight">{lp.name}</p>
                          <span className="mt-1 inline-block text-[9px] font-semibold px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full">
                            {lp.badge}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Logo Upload / URL */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-800 block">
                  أو رفع صورة لوجو جديدة مخصصة:
                </label>
                <ImageUploader 
                  value={form.logoUrl || ''}
                  onChange={(url) => setForm(prev => ({ ...prev, logoUrl: url }))}
                  label="اختر ملف صورة من جهازك للوجو (PNG, SVG, JPG)"
                />
                <div className="mt-2">
                  <label className="text-[11px] text-slate-500 font-medium block mb-1">
                    أو ادخل رابط صورة اللوجو مباشرة (Image URL):
                  </label>
                  <input
                    type="url"
                    value={form.logoUrl}
                    onChange={(e) => setForm(prev => ({ ...prev, logoUrl: e.target.value }))}
                    placeholder="https://example.com/my-logo.png"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-mono focus:outline-none focus:border-purple-600"
                  />
                </div>
              </div>

              {/* Brand Name & Tagline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    اسم مساحة العمل / السيستم (Brand Name):
                  </label>
                  <input
                    type="text"
                    value={form.brandName}
                    onChange={(e) => setForm(prev => ({ ...prev, brandName: e.target.value }))}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-purple-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    الشعار اللفظي (Slogan / Tagline):
                  </label>
                  <input
                    type="text"
                    value={form.slogan}
                    onChange={(e) => setForm(prev => ({ ...prev, slogan: e.target.value }))}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-purple-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COLOR PALETTE */}
          {activeTab === 'colors' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-700" />
                  <span>لوحة ألوان لوحة التحكم المخصصة (Theme Palette)</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  اختر ثيم مجهز بضغطة واحدة أو حدد ألوانك المفضلة بالأكواد للتحكم التام في ألوان لوحة الإدارة.
                </p>
              </div>

              {/* Theme Presets */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700 block">
                  ثيمات وألوان مجهزة بضغطة زر:
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {THEME_PRESETS.map((preset) => {
                    const isCurrent = form.primaryColor === preset.primaryColor && form.secondaryColor === preset.secondaryColor;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleApplyPreset(preset)}
                        className={`p-3.5 rounded-2xl border text-right transition-all flex items-center justify-between gap-4 ${
                          isCurrent
                            ? 'border-purple-600 bg-purple-50/80 ring-2 ring-purple-600/20 shadow-xs'
                            : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-1 space-x-reverse shrink-0">
                            <span className="w-6 h-6 rounded-full border border-white shadow-xs" style={{ backgroundColor: preset.primaryColor }}></span>
                            <span className="w-6 h-6 rounded-full border border-white shadow-xs" style={{ backgroundColor: preset.secondaryColor }}></span>
                            <span className="w-6 h-6 rounded-full border border-white shadow-xs" style={{ backgroundColor: preset.accentColor }}></span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900">{preset.name}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{preset.description}</p>
                          </div>
                        </div>

                        {isCurrent ? (
                          <span className="px-2.5 py-1 bg-purple-700 text-amber-300 font-bold text-[10px] rounded-full shrink-0 flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            <span>المفعل حالياً</span>
                          </span>
                        ) : (
                          <span className="text-xs text-purple-700 font-bold hover:underline shrink-0">
                            تطبيق الثيم
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Color Pickers */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-800 block">
                  تعديل الألوان يدوياً (Custom Hex Pickers):
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Primary Color */}
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                    <label className="text-[11px] font-bold text-slate-700 block mb-2">
                      اللون الرئيسي (Primary):
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form.primaryColor}
                        onChange={(e) => setForm(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={form.primaryColor}
                        onChange={(e) => setForm(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs font-mono text-slate-800 uppercase focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Secondary Color */}
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                    <label className="text-[11px] font-bold text-slate-700 block mb-2">
                      اللون الثانوي (Secondary):
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form.secondaryColor}
                        onChange={(e) => setForm(prev => ({ ...prev, secondaryColor: e.target.value }))}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={form.secondaryColor}
                        onChange={(e) => setForm(prev => ({ ...prev, secondaryColor: e.target.value }))}
                        className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs font-mono text-slate-800 uppercase focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Accent Color */}
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                    <label className="text-[11px] font-bold text-slate-700 block mb-2">
                      لون الإبراز (Accent):
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form.accentColor}
                        onChange={(e) => setForm(prev => ({ ...prev, accentColor: e.target.value }))}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={form.accentColor}
                        onChange={(e) => setForm(prev => ({ ...prev, accentColor: e.target.value }))}
                        className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs font-mono text-slate-800 uppercase focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Surface Tone / Background Mode */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-800 block">
                  طابع الخلفية الرئيسية للوحة الإدارة (Admin Background Surface):
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'light', label: 'أبيض ناصع', bg: 'bg-white text-slate-900 border-slate-200' },
                    { id: 'warm', label: 'دافئ ناعم', bg: 'bg-amber-50/80 text-amber-950 border-amber-200' },
                    { id: 'slate', label: 'رمادي تقني', bg: 'bg-slate-100 text-slate-900 border-slate-300' },
                    { id: 'dark', label: 'داكن فاخر', bg: 'bg-slate-900 text-white border-slate-700' }
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, surfaceTone: st.id as any }))}
                      className={`p-3 rounded-2xl border text-center transition-all ${st.bg} ${
                        form.surfaceTone === st.id ? 'ring-2 ring-purple-600 font-extrabold shadow-sm' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <p className="text-xs font-bold">{st.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HEADER, SIDEBAR, SHAPES & FONTS */}
          {activeTab === 'style' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Layout className="w-5 h-5 text-purple-700" />
                  <span>تنسيق الهيدر العلوي والشريط الجانبي للـ Web Admin</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  تحديد خلفية الهيدر، لون القائمة الجانبية (Sidebar)، زوايا الكروت، ونوع الخط العربي.
                </p>
              </div>

              {/* Admin Header Theme Selection */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-800 block">
                  خلفية الشريط العلوي للوحة الإدارة (Admin Header Theme):
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'white', label: 'أبيض فاتح (Clean White)', sample: 'bg-white text-slate-900 border-slate-200' },
                    { id: 'dark', label: 'داكن أسود (Dark Slate)', sample: 'bg-slate-900 text-white border-slate-800' },
                    { id: 'brand', label: 'بنفسجي ملكي (Royal Purple)', sample: 'bg-purple-950 text-amber-300 border-purple-800' }
                  ].map((hb) => (
                    <button
                      key={hb.id}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, headerBg: hb.id as any }))}
                      className={`p-3 border rounded-2xl text-center transition-all ${hb.sample} ${
                        form.headerBg === hb.id ? 'ring-2 ring-amber-400 font-extrabold shadow-md' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <p className="text-xs font-bold">{hb.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Admin Sidebar Theme Selection */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-800 block">
                  خلفية الشريط الجانبي (Admin Sidebar Theme):
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'light', label: 'فاتح ناصع (Light White)', sample: 'bg-white text-slate-900 border-slate-200' },
                    { id: 'dark', label: 'داكن ليلي (Dark Slate)', sample: 'bg-slate-900 text-slate-200 border-slate-800' },
                    { id: 'brand', label: 'بنفسجي فخم (Purple Luxury)', sample: 'bg-purple-950 text-purple-100 border-purple-900' }
                  ].map((sb) => (
                    <button
                      key={sb.id}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, sidebarBg: sb.id as any }))}
                      className={`p-3 border rounded-2xl text-center transition-all ${sb.sample} ${
                        form.sidebarBg === sb.id ? 'ring-2 ring-amber-400 font-extrabold shadow-md' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <p className="text-xs font-bold">{sb.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Border Radius Style */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-800 block">
                  حواف العناصر والكروت (Border Radius):
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'none', label: 'حادة (Straight)', shape: 'rounded-none' },
                    { id: 'md', label: 'ناعمة (Medium)', shape: 'rounded-md' },
                    { id: 'xl', label: 'متناسقة (Rounded)', shape: 'rounded-xl' },
                    { id: '2xl', label: 'منحنية جداً (Curved)', shape: 'rounded-2xl' }
                  ].map((br) => (
                    <button
                      key={br.id}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, borderRadius: br.id as any }))}
                      className={`p-3 border rounded-2xl text-center transition-all ${
                        form.borderRadius === br.id
                          ? 'border-purple-600 bg-purple-50 text-purple-950 font-bold ring-2 ring-purple-600/20'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className={`w-8 h-8 bg-purple-600 text-white text-[10px] flex items-center justify-center mx-auto mb-2 ${br.shape}`}>
                        Abc
                      </div>
                      <p className="text-xs font-bold">{br.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Family Selection */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-800 block">
                  نوع الخط العربي بالنظام (Arabic Typography):
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'cairo', name: 'خط Cairo (كايرو الحديث العريض)', sample: 'SprintO للتطوير والعمل الحر' },
                    { id: 'alexandria', name: 'خط Alexandria (الإسكندرية الأنيق)', sample: 'SprintO للتطوير والعمل الحر' },
                    { id: 'tajawal', name: 'خط Tajawal (تجوال العصري)', sample: 'SprintO للتطوير والعمل الحر' },
                    { id: 'system', name: 'خط النظام المباشر (System Font)', sample: 'SprintO للتطوير والعمل الحر' }
                  ].map((fn) => (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, fontFamily: fn.id as any }))}
                      className={`p-3.5 border rounded-2xl text-right transition-all ${
                        form.fontFamily === fn.id
                          ? 'border-purple-600 bg-purple-50 text-purple-950 font-bold ring-2 ring-purple-600/20'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{fn.name}</p>
                      <p className="text-sm font-semibold text-purple-800 mt-1">{fn.sample}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BANNER & CONTACTS */}
          {activeTab === 'contacts' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-purple-700" />
                  <span>شريط الإعلانات العلوية وبيانات التواصل</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  تفعيل شريط التنبيهات وإضافة أرقام الهاتف والواتساب الرسمية لخدمة العملاء.
                </p>
              </div>

              {/* Announcement Banner */}
              <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-amber-700" />
                    <span className="text-xs font-bold text-amber-950">شريط الإعلانات العلوي بالرئيسية</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.showAnnouncementBanner}
                      onChange={(e) => setForm(prev => ({ ...prev, showAnnouncementBanner: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-700"></div>
                  </label>
                </div>

                {form.showAnnouncementBanner && (
                  <div>
                    <label className="text-[11px] font-bold text-amber-900 block mb-1">
                      نص الشريط الإعلاني:
                    </label>
                    <input
                      type="text"
                      value={form.announcementText || ''}
                      onChange={(e) => setForm(prev => ({ ...prev, announcementText: e.target.value }))}
                      placeholder="خصم 15% على حجز القاعات والمكاتب الافتراضية هذا الشهر!"
                      className="w-full p-2.5 bg-white border border-amber-300 rounded-xl text-xs text-amber-950 font-bold focus:outline-none focus:border-purple-600"
                    />
                  </div>
                )}
              </div>

              {/* Phone & WhatsApp Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                    <Phone className="w-3.5 h-3.5 text-purple-700" />
                    <span>رقم الهاتف المباشر (Phone):</span>
                  </label>
                  <input
                    type="text"
                    value={form.phoneNumber || ''}
                    onChange={(e) => setForm(prev => ({ ...prev, phoneNumber: e.target.value }))}
                    placeholder="01000000000"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:outline-none focus:border-purple-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>رقم الواتساب الرسمي مع الكود الدولي:</span>
                  </label>
                  <input
                    type="text"
                    value={form.whatsappNumber || ''}
                    onChange={(e) => setForm(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                    placeholder="201000000000"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:outline-none focus:border-purple-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-100 rounded-2xl border border-slate-200">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-xs font-bold text-rose-700 hover:text-rose-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة ضبط المظهر إلى لوجو وألوان SprintO الأصلية</span>
            </button>

            <button
              onClick={handleConfirmChanges}
              className="flex items-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-purple-950 font-black text-xs sm:text-sm rounded-xl shadow-md transition-all border border-amber-300"
            >
              <Check className="w-4 h-4 text-purple-950 stroke-[3]" />
              <span>تأكيد التعديلات</span>
            </button>
          </div>

        </div>

        {/* Right Side: Real-time Live Preview Box (4 Columns) */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-4">
          <div className="sticky top-6">
            <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-xl space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-extrabold text-white">معاينة حية لشكل لوحة الإدارة</span>
                </div>
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
              </div>

              {/* Simulated Header */}
              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                
                {/* Announcement Banner if enabled */}
                {form.showAnnouncementBanner && (
                  <div className="p-2 bg-amber-400/20 border border-amber-400/30 rounded-xl text-[10px] text-amber-300 font-bold text-center">
                    📢 {form.announcementText || 'خصم خاص على الحجوزات'}
                  </div>
                )}

                {/* Header Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <img 
                      src={form.logoUrl || '/sprinto-exact-logo.png'} 
                      alt="Logo Preview" 
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: form.primaryColor, color: '#ffffff' }}>
                    Web Admin Dashboard
                  </span>
                </div>

                {/* Simulated Hero / Card */}
                <div className="p-4 rounded-xl border space-y-2" style={{ backgroundColor: form.surfaceTone === 'dark' ? '#1e293b' : '#ffffff', color: form.surfaceTone === 'dark' ? '#ffffff' : '#0f172a' }}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md" style={{ backgroundColor: form.secondaryColor, color: '#0f172a' }}>
                      إحصائيات النظام
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">ADMIN-V2</span>
                  </div>
                  <h4 className="text-xs font-black">{form.brandName}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{form.slogan}</p>
                  
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-extrabold" style={{ color: form.primaryColor }}>
                      اللوحة جاهزة
                    </span>
                    <button 
                      className="px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-xs transition-transform active:scale-95"
                      style={{ backgroundColor: form.primaryColor, color: '#ffffff' }}
                    >
                      حفظ إعدادات
                    </button>
                  </div>
                </div>

                {/* Palette Summary Badges */}
                <div className="pt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800">
                  <span>اللون الرئيسي:</span>
                  <span className="font-mono font-bold text-amber-300">{form.primaryColor}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>خلفية الهيدر والسايدبار:</span>
                  <span className="font-mono font-bold text-amber-300">{form.headerBg} / {form.sidebarBg}</span>
                </div>
              </div>

              {/* Big Confirm Button inside side column */}
              <button
                onClick={handleConfirmChanges}
                className="w-full flex items-center justify-center gap-2 p-3.5 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-purple-950 font-black text-xs rounded-2xl transition-all shadow-md border border-amber-200"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>تأكيد التعديلات</span>
              </button>

            </div>
          </div>
        </div>

      </div>

      {/* Floating Bottom Sticky Bar on Mobile & Small Screens */}
      <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
        <button
          onClick={handleConfirmChanges}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-gradient-to-r from-amber-400 to-amber-300 text-purple-950 font-black text-sm rounded-2xl shadow-2xl border-2 border-amber-200"
        >
          <Check className="w-5 h-5 stroke-[3]" />
          <span>تأكيد التعديلات وحفظ المظهر</span>
        </button>
      </div>

    </div>
  );
};

