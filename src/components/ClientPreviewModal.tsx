import React, { useState } from 'react';
import { 
  X, 
  DoorOpen, 
  Sparkles, 
  Briefcase, 
  GraduationCap,
  Globe,
  Camera,
  Calendar,
  Users,
  Image as ImageIcon,
  MapPin, 
  Phone, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  Info,
  ChevronRight,
  Star,
  MessageSquareHeart,
  Eye,
  User,
  Building2
} from 'lucide-react';
import { SpintoData, PastEvent } from '../types';
import { SprintOLogo } from './SprintOLogo';

interface ClientPreviewModalProps {
  data: SpintoData;
  isOpen: boolean;
  onClose: () => void;
}

export const ClientPreviewModal: React.FC<ClientPreviewModalProps> = ({
  data,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'rooms' | 'courses' | 'virtual' | 'virtual_services' | 'services' | 'events' | 'reviews' | 'contact'>('rooms');
  const [serviceCategory, setServiceCategory] = useState<string>('all');
  const [previewGalleryEvent, setPreviewGalleryEvent] = useState<PastEvent | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const [previewReviewImage, setPreviewReviewImage] = useState<string | null>(null);
  const [reviewCategory, setReviewCategory] = useState<'all' | 'whatsapp' | 'direct'>('all');

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'كل الخدمات' },
    { id: 'tech', label: 'تكنولوجيا وضيافة' },
    { id: 'admin', label: 'طباعة ودعاية' },
    { id: 'perks', label: 'المميزات والمرافق' },
  ];

  const filteredServices = serviceCategory === 'all' 
    ? data.services 
    : data.services.filter(s => s.category === serviceCategory);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-slate-50 border border-slate-200 rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Top Preview Banner */}
        <div className="bg-purple-950 text-white p-3.5 px-6 flex items-center justify-between gap-4 shrink-0 border-b border-purple-900">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">معاينة دليل العميل وموقع SprintO الرسمي (Live Catalog Preview)</span>
                <span className="px-2 py-0.5 text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full font-mono">
                  SprintO Branding
                </span>
              </div>
              <p className="text-[11px] text-purple-200">
                كتالوج تعريفي شامِل للعملاء يستعرض القاعات، الكورسات، الباقات، والخدمات الافتراضية.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-purple-900 hover:bg-purple-800 text-purple-200 hover:text-white rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Client Website Hero & Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 text-slate-800">
          
          {/* Header & Brand Banner with Official SprintO Logo */}
          <header className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white shadow-md border border-purple-800">
            <div className="flex items-center gap-4">
              <SprintOLogo size="xl" logoUrl={data.branding?.logoUrl} />
            </div>

            {/* Client Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-purple-900/60 p-1.5 rounded-2xl border border-purple-700/50 w-full md:w-auto justify-center">
              <button
                onClick={() => setActiveTab('rooms')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'rooms' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                القاعات ({data.rooms.length})
              </button>
              <button
                onClick={() => setActiveTab('courses')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'courses' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                الكورسات ({(data.courses || []).length})
              </button>
              <button
                onClick={() => setActiveTab('virtual')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'virtual' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                المكتب الافتراضي ({data.virtualOffices.length})
              </button>
              <button
                onClick={() => setActiveTab('virtual_services')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'virtual_services' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                الخدمات الافتراضية ({(data.virtualServices || []).length})
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'services' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                الخدمات والمرافق ({data.services.length})
              </button>
              <button
                onClick={() => setActiveTab('events')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'events' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                الفعاليات والأحداث ({(data.events || []).length})
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'reviews' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                آراء العملاء ⭐
              </button>
              <button
                onClick={() => setActiveTab('contact')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'contact' ? 'bg-amber-400 text-purple-950 shadow-sm' : 'text-purple-200 hover:text-white'
                }`}
              >
                التواصل 📍
              </button>
            </div>
          </header>

          {/* Notice Banner */}
          <div className="p-4 bg-purple-50 border border-purple-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-purple-950">
            <div className="flex items-center gap-2.5">
              <Info className="w-5 h-5 text-purple-700 shrink-0" />
              <span>
                <strong>تنويه للعملاء:</strong> الأسعار والكورسات والخدمات الافتراضية الموضحة محدثة تلقائياً. للزيارة أو الحجز يرجى التوجه لمقر SprintO أو التواصل عبر الواتساب.
              </span>
            </div>
            <a
              href="https://wa.me/201098765432"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 text-xs transition-all shrink-0 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>تواصل عبر الواتساب</span>
            </a>
          </div>

          {/* TAB 1: ROOMS CATALOG */}
          {activeTab === 'rooms' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <DoorOpen className="w-5 h-5 text-purple-700" />
                  <span>دليل القاعات والمساحات المتوفرة بمقرات SprintO</span>
                </h2>
                <span className="text-xs text-slate-500">إجمالي {data.rooms.length} قاعة ومساحة</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.rooms.map((room) => (
                  <div key={room.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                        <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-all duration-500" />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <span className="bg-purple-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-amber-300 border border-purple-700">
                            تسع {room.capacity} شخص
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <h3 className="text-base font-bold text-slate-900">{room.name}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{room.description}</p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {room.features.map((feat, idx) => (
                            <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-[11px] font-medium border border-slate-200/60">
                              ✓ {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs text-slate-500 block">سعر الإيجار:</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg font-black text-purple-950">{room.hourlyPrice} EGP</span>
                          <span className="text-xs text-slate-500 font-semibold">/ ساعة</span>
                          <span className="text-xs text-slate-400 mx-1">|</span>
                          <span className="text-xs font-bold text-emerald-700">{room.dailyPrice} EGP / يوم</span>
                        </div>
                      </div>

                      <a
                        href="https://wa.me/201098765432"
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl transition-all shadow-sm flex items-center gap-1.5"
                      >
                        <span>استفسر الآن</span>
                        <ChevronRight className="w-4 h-4 rotate-180" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: COURSES & WORKSHOPS */}
          {activeTab === 'courses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-amber-600" />
                  <span>الكورسات والورش التدريبية المقامة بمقر SprintO</span>
                </h2>
                <span className="text-xs text-slate-500">{(data.courses || []).length} دورة تدريبية</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(data.courses || []).map((crs) => (
                  <div key={crs.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                        <img src={crs.image} alt={crs.title} className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3">
                          <span className="bg-purple-950/90 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-purple-800">
                            {crs.duration}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded">
                            {crs.instructor}
                          </span>
                          <span className="font-bold text-emerald-700">{crs.startDate}</span>
                        </div>

                        <h3 className="font-bold text-slate-900 text-sm leading-snug">{crs.title}</h3>
                        <p className="text-xs text-slate-600 line-clamp-2">{crs.description}</p>

                        <div className="space-y-1 pt-1">
                          {crs.features.map((f, i) => (
                            <p key={i} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{f}</span>
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block">رسوم الاشتراك:</span>
                        <span className="text-base font-black text-purple-950">{crs.price.toLocaleString()} EGP</span>
                      </div>
                      <a
                        href="https://wa.me/201098765432"
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl shadow-xs"
                      >
                        احجز مقعدك الآن 🏁
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: VIRTUAL OFFICES CATALOG */}
          {activeTab === 'virtual' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-emerald-600" />
                  <span>باقات المكتب الافتراضي والعنوان التجاري الرسمي</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.virtualOffices.map((pkg) => (
                  <div key={pkg.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-extrabold text-slate-900">{pkg.name}</h3>
                          <p className="text-xs text-slate-500 mt-1">عنوان تجاري مرخص ومعتمد للشركات والأعمال</p>
                        </div>
                        {pkg.badge && (
                          <span className="px-3 py-1 bg-amber-100 text-amber-800 border border-amber-200 rounded-full text-xs font-bold shrink-0">
                            {pkg.badge}
                          </span>
                        )}
                      </div>

                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                        <div>
                          <span className="text-xs text-slate-500 block font-medium">الاشتراك الشهري</span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-black text-purple-950">{pkg.monthlyPrice}</span>
                            <span className="text-xs text-slate-600 font-bold">EGP / شهر</span>
                          </div>
                        </div>
                        <div className="text-left border-r border-slate-200 pr-4 dir-ltr">
                          <span className="text-xs text-slate-500 block font-medium">السعر السنوي</span>
                          <span className="text-sm font-bold text-emerald-700">{pkg.yearlyPrice} EGP</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-700 block">المميزات المضمنة في الباقة:</span>
                        <ul className="space-y-2 text-xs text-slate-600">
                          {pkg.features.map((f, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/201098765432"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl text-center shadow-sm transition-all block"
                    >
                      تواصل للتعاقد واشتراك المكتب الافتراضي &larr;
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: VIRTUAL SERVICES (الخدمات الافتراضية والبرمجية) */}
          {activeTab === 'virtual_services' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-teal-600" />
                  <span>الخدمات الافتراضية والعن بُعد لخدمة الشركات الناشئة</span>
                </h2>
                <span className="text-xs text-slate-500">{(data.virtualServices || []).length} خدمة أونلاين</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(data.virtualServices || []).map((vs) => (
                  <div key={vs.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-bold rounded-lg">
                          خدمة افتراضية عن بُعد
                        </span>
                        <span className="text-sm font-black text-purple-950">
                          {vs.price.toLocaleString()} EGP
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900">{vs.name}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{vs.description}</p>

                      <div className="space-y-1.5 pt-2 border-t border-slate-100">
                        {vs.features.map((f, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href="https://wa.me/201098765432"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 bg-purple-950 hover:bg-purple-900 text-amber-300 font-bold text-xs rounded-xl text-center shadow-xs transition-all block"
                    >
                      طلب الخدمة الافتراضية &larr;
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SERVICES CATALOG */}
          {activeTab === 'services' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <span>الخدمات المرفقية والضيافة</span>
                </h2>

                <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setServiceCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        serviceCategory === cat.id ? 'bg-white text-purple-950 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filteredServices.map((s) => (
                  <div key={s.id} className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-bold rounded-md border border-purple-100">
                          {s.category}
                        </span>
                        {s.includedInPackages && (
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-100">
                            مجاني بالباقات
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-bold text-slate-900">{s.name}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{s.description}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-400">التكلفة:</span>
                      <span className="text-sm font-black text-purple-950">
                        {s.price === 0 ? 'مجاناً 🎁' : `${s.price} EGP`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: EVENTS & ACTIVITIES GALLERY */}
          {activeTab === 'events' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-purple-700" />
                  <span>معرض الأحداث والفعاليات السابقة بمقر SprintO</span>
                </h2>
                <span className="text-xs text-slate-500">إجمالي {(data.events || []).length} فعالية وأحداث</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(data.events || []).map((evt) => (
                  <div key={evt.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="relative h-52 w-full bg-slate-900 overflow-hidden group">
                        <img 
                          src={evt.images && evt.images.length > 0 ? evt.images[0] : ''} 
                          alt={evt.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                        />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <span className="bg-purple-950/90 text-amber-300 font-bold px-3 py-1 rounded-full text-[11px] border border-purple-700">
                            {evt.category}
                          </span>
                        </div>
                        <div className="absolute top-3 left-3">
                          <span className="bg-slate-950/80 text-white font-bold px-2.5 py-1 rounded-full text-[11px] border border-slate-700 flex items-center gap-1">
                            <Camera className="w-3.5 h-3.5 text-amber-400" />
                            <span>{evt.images ? evt.images.length : 0} صور</span>
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between text-xs text-purple-900 font-bold bg-purple-50 px-3 py-1 rounded-xl">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-purple-700" />
                            <span>التاريخ: {evt.date}</span>
                          </div>
                          {evt.attendeesCount && (
                            <span className="text-emerald-700 font-bold">👥 {evt.attendeesCount} حاضراً</span>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-slate-900 leading-snug">{evt.title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{evt.description}</p>

                        {/* Photos thumbnails */}
                        {evt.images && evt.images.length > 0 && (
                          <div className="pt-2">
                            <p className="text-[11px] font-bold text-slate-500 mb-1">ألبوم الصور:</p>
                            <div className="flex items-center gap-2 overflow-x-auto pb-1">
                              {evt.images.map((img, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    setPreviewGalleryEvent(evt);
                                    setActiveGalleryIndex(idx);
                                  }}
                                  className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0 hover:ring-2 hover:ring-purple-600 transition-all"
                                >
                                  <img src={img} alt={`صورة ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">المنظم: {evt.organizer || 'SprintO CoWorking'}</span>
                      <button
                        onClick={() => {
                          setPreviewGalleryEvent(evt);
                          setActiveGalleryIndex(0);
                        }}
                        className="px-4 py-2 bg-purple-950 text-amber-300 font-bold text-xs rounded-xl shadow-xs"
                      >
                        تكبير الألبوم 🔍
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: REVIEWS & TESTIMONIALS */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Header Banner */}
              <div className="p-6 bg-gradient-to-r from-purple-950 via-indigo-900 to-slate-900 rounded-3xl text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-purple-800/40">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>تجارب حقيقية ورسائل العملاء</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">ماذا يقول عملاؤنا عن SprintO CoWorking؟</h2>
                  <p className="text-xs text-purple-200 mt-1 max-w-xl leading-relaxed">
                    استعرض آراء وتقييمات أصحاب الشركات والمستقلين، ولحظات الثقة والمحادثات المباشرة عبر الواتساب.
                  </p>
                </div>

                {/* Subcategory Toggle */}
                <div className="flex items-center gap-1.5 p-1.5 bg-purple-900/60 border border-purple-700/50 rounded-2xl shrink-0">
                  <button
                    onClick={() => setReviewCategory('all')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      reviewCategory === 'all' ? 'bg-amber-400 text-purple-950 shadow-md' : 'text-purple-200 hover:text-white'
                    }`}
                  >
                    الكل
                  </button>
                  <button
                    onClick={() => setReviewCategory('whatsapp')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      reviewCategory === 'whatsapp' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-purple-200 hover:text-white'
                    }`}
                  >
                    محادثات الواتساب 💬
                  </button>
                  <button
                    onClick={() => setReviewCategory('direct')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      reviewCategory === 'direct' ? 'bg-purple-600 text-white shadow-md' : 'text-purple-200 hover:text-white'
                    }`}
                  >
                    آراء مكتوبة ✍️
                  </button>
                </div>
              </div>

              {/* WHATSAPP SCREENSHOTS SECTION */}
              {(reviewCategory === 'all' || reviewCategory === 'whatsapp') && (data.reviews?.whatsapp || []).length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-r-4 border-emerald-500 pr-3">
                    <h3 className="text-base font-bold text-slate-900">لقطات محادثات وتقييمات الواتساب (WhatsApp Proofs)</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {(data.reviews?.whatsapp || []).map((item) => (
                      <div 
                        key={item.id}
                        className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group cursor-pointer"
                        onClick={() => setPreviewReviewImage(item.image)}
                      >
                        <div className="relative h-64 bg-slate-950 overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                          />
                          <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="px-3.5 py-2 bg-white text-slate-900 text-xs font-bold rounded-xl shadow-lg flex items-center gap-2">
                              <Eye className="w-4 h-4 text-emerald-600" />
                              <span>تكبير المحادثة</span>
                            </span>
                          </div>
                          <span className="absolute top-3 right-3 px-2.5 py-1 bg-emerald-600 text-white text-[10px] font-black rounded-lg shadow-sm">
                            WhatsApp 💬
                          </span>
                        </div>

                        <div className="p-4 space-y-1">
                          <h4 className="font-bold text-slate-900 text-xs leading-snug">{item.title}</h4>
                          {item.clientName && (
                            <p className="text-[11px] text-slate-500">{item.clientName}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DIRECT WRITTEN REVIEWS SECTION */}
              {(reviewCategory === 'all' || reviewCategory === 'direct') && (data.reviews?.direct || []).length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-r-4 border-purple-600 pr-3">
                    <h3 className="text-base font-bold text-slate-900">تجارب وآراء العملاء المباشرة</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {(data.reviews?.direct || []).map((item) => (
                      <div 
                        key={item.id}
                        className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                  key={star} 
                                  className={`w-4 h-4 ${
                                    star <= item.rating 
                                      ? 'fill-amber-400 text-amber-400' 
                                      : 'text-slate-200'
                                  }`} 
                                />
                              ))}
                            </div>
                            {item.serviceUsed && (
                              <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 text-[11px] font-bold rounded-full">
                                {item.serviceUsed}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-slate-700 leading-relaxed italic bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                            "{item.text}"
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                          {item.avatarUrl ? (
                            <img 
                              src={item.avatarUrl} 
                              alt={item.clientName} 
                              className="w-10 h-10 rounded-full object-cover border border-purple-200" 
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-800 font-black text-xs flex items-center justify-center border border-purple-200">
                              {item.clientName.charAt(0)}
                            </div>
                          )}
                          <div>
                            <h5 className="font-bold text-slate-900 text-xs">{item.clientName}</h5>
                            {item.clientRoleOrCompany && (
                              <p className="text-[11px] text-slate-400">{item.clientRoleOrCompany}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 8: CONTACT & LOCATION */}
          {activeTab === 'contact' && (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-purple-700" />
                  <span>زيارة مقر SprintO CoWorking والتعرف علينا</span>
                </h2>
                <p className="text-xs text-slate-500">يسعدنا استقبالكم في مقرنا لمعاينة القاعات والمساحات في أي وقت</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">العنوان والموقع</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    القاهرة - مصر. متوفر بموقع حيوي وسهل الوصول قريب من كافة الخدمات.
                  </p>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">ساعات العمل</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    مفتوح يومياً من الساعة 09:00 صباحاً وحتى 11:00 مساءً لاستقبال الطلاب والمستقلين والشركات.
                  </p>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">الهاتف والواتساب</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    01098765432 - 01234567890<br />
                    info@sprinto.eg
                  </p>
                </div>
              </div>

              <div className="p-6 bg-purple-950 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-amber-400">هل ترغب بزيارة المقر أو الاستفسار؟</h3>
                  <p className="text-xs text-purple-200 mt-1">فريق الاستقبال متواجد لمساعدتك واختيار القاعة أو الدورة الأنسب لك</p>
                </div>
                <a
                  href="https://wa.me/201098765432"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl shadow-md transition-all shrink-0"
                >
                  تحدث معنا عبر الواتساب الآن 💬
                </a>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Lightbox / Full Photo Viewer Modal */}
      {previewGalleryEvent && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-amber-300 text-sm">{previewGalleryEvent.title}</h3>
                <p className="text-xs text-slate-400">صورة {activeGalleryIndex + 1} من {previewGalleryEvent.images.length}</p>
              </div>
              <button
                onClick={() => setPreviewGalleryEvent(null)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] p-2">
              <img
                src={previewGalleryEvent.images[activeGalleryIndex]}
                alt="صورة الفعالية"
                className="max-h-[60vh] object-contain rounded-xl"
              />
            </div>

            <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-center gap-2 overflow-x-auto">
              {previewGalleryEvent.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveGalleryIndex(idx)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeGalleryIndex === idx ? 'border-amber-400 scale-105' : 'border-slate-800 opacity-60'
                  }`}
                >
                  <img src={img} alt="مصغر" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Review Screenshot Lightbox Modal */}
      {previewReviewImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-2xl w-full bg-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-emerald-600 text-white font-bold text-xs rounded-lg">
                  لقطة محادثة الواتساب 💬
                </span>
              </div>
              <button
                onClick={() => setPreviewReviewImage(null)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-black flex items-center justify-center min-h-[300px] overflow-auto">
              <img
                src={previewReviewImage}
                alt="لقطة محادثة الواتساب"
                className="max-h-[75vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

