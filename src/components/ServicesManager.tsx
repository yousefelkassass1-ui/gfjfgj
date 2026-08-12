import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Sparkles, 
  Wifi, 
  Coffee, 
  Printer, 
  PhoneCall, 
  UserCheck, 
  Lock, 
  Trash2, 
  Edit3, 
  Check, 
  X,
  Tag
} from 'lucide-react';
import { Service, ServiceCategory, ServiceBilling } from '../types';

interface ServicesManagerProps {
  services: Service[];
  onOpenAddModal: () => void;
  onOpenEditModal: (service: Service) => void;
  onDeleteService: (id: string, name: string) => void;
  onToggleStatus: (id: string) => void;
}

export const ServicesManager: React.FC<ServicesManagerProps> = ({
  services,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteService,
  onToggleStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categoryLabels: Record<ServiceCategory, string> = {
    hospitality: 'الضيافة والمشروبات',
    tech: 'التكنولوجيا والإنترنت',
    admin: 'الخدمات الإدارية والاستقبال',
    events: 'الفعاليات والتصوير',
    perks: 'المميزات الإضافية'
  };

  const billingTypeLabels: Record<ServiceBilling, string> = {
    free: 'مجاني للجميع',
    hourly: 'بالساعة',
    daily: 'باليوم',
    monthly: 'شهرياً',
    per_use: 'لكل استخدام'
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'wifi': return Wifi;
      case 'coffee': return Coffee;
      case 'printer': return Printer;
      case 'phonecall': return PhoneCall;
      case 'usercheck': return UserCheck;
      case 'lock': return Lock;
      default: return Sparkles;
    }
  };

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">إدارة الخدمات والمرافق</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            إضافة خدمات جديدة، تعديل خيارات الحساب والأسعار، وإدارتها مباشرة لتحديث موقع العميل وشيت جوجل.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-200 active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة خدمة جديدة</span>
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="بحث باسم الخدمة أو الوصف..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-9 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            الكل ({services.length})
          </button>
          
          {Object.entries(categoryLabels).map(([catKey, label]) => {
            const count = services.filter(s => s.category === catKey).length;
            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === catKey
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

      </div>

      {/* Services List / Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 uppercase text-[11px] font-bold border-b border-slate-200">
              <tr>
                <th className="p-4">الخدمة والرمز</th>
                <th className="p-4">التصنيف</th>
                <th className="p-4">السعر ونوع الحساب</th>
                <th className="p-4">مضمنة بالباقات؟</th>
                <th className="p-4">الحالة</th>
                <th className="p-4 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400">
                    لا توجد خدمات مطابقة للبحث
                  </td>
                </tr>
              ) : (
                filteredServices.map((service) => {
                  const IconComp = getIconComponent(service.icon);
                  return (
                    <tr key={service.id} className="hover:bg-slate-50/80 transition-colors">
                      
                      {/* Name & Icon */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100 shrink-0">
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{service.name}</p>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{service.description}</p>
                            <span className="text-[10px] font-mono text-slate-400">#{service.id}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="p-4">
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-[11px] border border-slate-200 font-medium">
                          {categoryLabels[service.category] || service.category}
                        </span>
                      </td>

                      {/* Price & Billing */}
                      <td className="p-4">
                        <div className="space-y-0.5">
                          <p className="font-bold text-blue-600 text-sm">
                            {service.price === 0 ? 'مجاني (0 EGP)' : `${service.price} EGP`}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {billingTypeLabels[service.billingType] || service.billingType}
                          </p>
                        </div>
                      </td>

                      {/* Included in Packages */}
                      <td className="p-4">
                        {service.includedInPackages ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 text-[11px]">
                            <Check className="w-3 h-3 text-emerald-600" /> نعم
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">لا</span>
                        )}
                      </td>

                      {/* Status Toggle */}
                      <td className="p-4">
                        <button
                          onClick={() => onToggleStatus(service.id)}
                          className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${
                            service.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}
                        >
                          {service.status === 'active' ? 'نشطة ✅' : 'معطلة ❌'}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => onOpenEditModal(service)}
                            className="p-2 bg-white hover:bg-slate-50 text-blue-600 border border-slate-200 rounded-lg transition-all shadow-2xs"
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
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
