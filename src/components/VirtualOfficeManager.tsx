import React from 'react';
import { 
  Plus, 
  Briefcase, 
  Check, 
  Star, 
  Trash2, 
  Edit3, 
  Building2, 
  Sparkles, 
  X,
  PlusCircle,
  Award
} from 'lucide-react';
import { VirtualOfficePackage } from '../types';

interface VirtualOfficeManagerProps {
  packages: VirtualOfficePackage[];
  onOpenAddModal: () => void;
  onOpenEditModal: (pkg: VirtualOfficePackage) => void;
  onDeletePackage: (id: string, name: string) => void;
  onTogglePopular: (id: string) => void;
}

export const VirtualOfficeManager: React.FC<VirtualOfficeManagerProps> = ({
  packages,
  onOpenAddModal,
  onOpenEditModal,
  onDeletePackage,
  onTogglePopular,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
              <Briefcase className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">إدارة باقات المكتب الافتراضي (Virtual Office)</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            تأسييس وتعديل باقات العنوان التجاري، السجل الضريبي، وتزود وتحديث المميزات في شيت VirtualOffices.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-200 active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة باقة جديدة</span>
        </button>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div 
            key={pkg.id}
            className={`relative bg-white border rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-md ${
              pkg.isPopular
                ? 'border-blue-300 ring-2 ring-blue-100'
                : 'border-slate-200'
            }`}
          >
            {/* Top Badge for Popular Package */}
            {pkg.badge && (
              <div className="absolute -top-3.5 right-6 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                <Award className="w-3 h-3" />
                <span>{pkg.badge}</span>
              </div>
            )}

            <div>
              {/* Package Title & ID */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-[10px] font-mono text-slate-400">#{pkg.id}</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">{pkg.name}</h3>
                </div>

                <button
                  onClick={() => onTogglePopular(pkg.id)}
                  className={`p-2 rounded-xl transition-all border ${
                    pkg.isPopular
                      ? 'bg-amber-50 text-amber-600 border-amber-200'
                      : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-amber-500'
                  }`}
                  title="تمييز كباقة الأكثر طلباً"
                >
                  <Star className={`w-4 h-4 ${pkg.isPopular ? 'fill-amber-400 text-amber-500' : ''}`} />
                </button>
              </div>

              {/* Price Display */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-blue-600">{pkg.monthlyPrice.toLocaleString()}</span>
                  <span className="text-xs text-slate-500">EGP / شهرياً</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  أو <span className="text-emerald-700 font-bold">{pkg.yearlyPrice.toLocaleString()} EGP</span> سنوياً (وفر أسبوعين مجاناً)
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-6">
                <p className="text-xs font-bold text-slate-700 flex items-center justify-between">
                  <span>المميزات والخدمات المضمنة:</span>
                  <span className="text-[10px] text-slate-400 font-mono">({pkg.features.length})</span>
                </p>
                <ul className="space-y-2">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-snug">
                      <div className="p-1 bg-emerald-50 text-emerald-600 rounded-full shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => onOpenEditModal(pkg)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-all shadow-2xs"
              >
                <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                <span>تعديل الباقة والتفاصيل</span>
              </button>

              <button
                onClick={() => onDeletePackage(pkg.id, pkg.name)}
                className="p-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl transition-all"
                title="مسح الباقة"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
