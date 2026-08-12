import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Globe, 
  Building2, 
  ShieldCheck, 
  PhoneCall, 
  Calculator, 
  Laptop, 
  Palette, 
  Trash2, 
  Edit3, 
  Check, 
  Sparkles 
} from 'lucide-react';
import { VirtualService, VirtualServiceCategory } from '../types';

interface VirtualServicesManagerProps {
  virtualServices: VirtualService[];
  onOpenAddModal: () => void;
  onOpenEditModal: (service: VirtualService) => void;
  onDeleteService: (id: string, name: string) => void;
  onToggleStatus: (id: string) => void;
}

export const VirtualServicesManager: React.FC<VirtualServicesManagerProps> = ({
  virtualServices,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteService,
  onToggleStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categoryLabels: Record<VirtualServiceCategory, string> = {
    legal: 'تأسيس وقانوني',
    accounting: 'محاسبة وضراءب',
    digital_address: 'العنوان الرقمي',
    it_support: 'دعم تقني وسحابي',
    design_marketing: 'هوية وتسويق',
    call_center: 'رد هاتفي واستقبال'
  };

  const billingLabels: Record<string, string> = {
    monthly: 'اشتراك شهري',
    yearly: 'اشتراك سنوي',
    per_project: 'لكل مشروع / خدمة',
    per_use: 'حسب الاستخدام'
  };

  const filteredServices = virtualServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">إدارة الخدمات الافتراضية (Virtual Services)</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            إدارة كافة الخدمات عن بُعد: تأسيس السجل، المساعد الافتراضي، المحاسبة، والحلول السحابية.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-purple-950 hover:bg-purple-900 text-white font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>إضافة خدمة افتراضية جديدة</span>
        </button>
      </div>

      {/* Search & Category filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="بحث باسم الخدمة أو الوصف..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-9 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-purple-600"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-purple-950 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            الكل ({virtualServices.length})
          </button>
          
          {Object.entries(categoryLabels).map(([catKey, label]) => {
            const count = virtualServices.filter(vs => vs.category === catKey).length;
            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === catKey
                    ? 'bg-purple-950 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredServices.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-white border border-slate-200 rounded-2xl p-6">
            <Globe className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-600">لا توجد خدمات افتراضية مطابقة للبحث</p>
          </div>
        ) : (
          filteredServices.map((service) => (
            <div 
              key={service.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold rounded-lg">
                    {categoryLabels[service.category] || service.category}
                  </span>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                    service.status === 'active'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    {service.status === 'active' ? 'نشطة ✅' : 'معطلة ❌'}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-bold text-slate-900 text-base">{service.name}</h3>
                    <span className="text-xs font-mono text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100 shrink-0">
                      #{service.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>
                </div>

                <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-xl flex items-center justify-between">
                  <span className="text-xs text-purple-900 font-medium">سعر الخدمة:</span>
                  <div className="text-left">
                    <span className="text-base font-black text-purple-950">{service.price.toLocaleString()} EGP</span>
                    <p className="text-[10px] text-purple-700">{billingLabels[service.billingType] || service.billingType}</p>
                  </div>
                </div>

                {service.features && service.features.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onToggleStatus(service.id)}
                  className="text-xs font-bold text-slate-600 hover:text-purple-900 transition-colors"
                >
                  تغيير حالة التفعيل ↺
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenEditModal(service)}
                    className="p-2 bg-white hover:bg-slate-50 text-purple-900 border border-slate-200 rounded-lg transition-all"
                    title="تعديل الخدمة"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onDeleteService(service.id, service.name)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg transition-all"
                    title="مسح الخدمة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};
