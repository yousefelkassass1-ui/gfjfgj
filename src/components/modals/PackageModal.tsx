import React, { useState, useEffect } from 'react';
import { X, Briefcase, Plus, Trash2 } from 'lucide-react';
import { VirtualOfficePackage } from '../../types';

interface PackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (pkg: VirtualOfficePackage) => void;
  initialPackage?: VirtualOfficePackage | null;
}

export const PackageModal: React.FC<PackageModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialPackage
}) => {
  const [name, setName] = useState('');
  const [monthlyPrice, setMonthlyPrice] = useState(2000);
  const [yearlyPrice, setYearlyPrice] = useState(20000);
  const [badge, setBadge] = useState('الأكثر طلباً ⭐');
  const [isPopular, setIsPopular] = useState(false);
  const [features, setFeatures] = useState<string[]>(['عنوان تجاري ترخيص رسمي', 'استلام المراسلات والطرود']);
  const [newFeature, setNewFeature] = useState('');

  useEffect(() => {
    if (initialPackage) {
      setName(initialPackage.name);
      setMonthlyPrice(initialPackage.monthlyPrice);
      setYearlyPrice(initialPackage.yearlyPrice);
      setBadge(initialPackage.badge || '');
      setIsPopular(initialPackage.isPopular || false);
      setFeatures(initialPackage.features || []);
    } else {
      setName('');
      setMonthlyPrice(2400);
      setYearlyPrice(24000);
      setBadge('الأكثر طلباً ⭐');
      setIsPopular(true);
      setFeatures([
        'عنوان تجاري معتمد في SPINTO',
        'ترخيص سجل تجاري وبطاقة ضريبية',
        '8 ساعات مجانية لغرف الاجتماعات',
        'استلام وحفظ المراسلات البريدية'
      ]);
    }
  }, [initialPackage, isOpen]);

  if (!isOpen) return null;

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const savedPackage: VirtualOfficePackage = {
      id: initialPackage ? initialPackage.id : `VO-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      monthlyPrice: Number(monthlyPrice),
      yearlyPrice: Number(yearlyPrice),
      badge: badge.trim(),
      isPopular,
      features,
      status: 'active',
      updatedAt: new Date().toISOString()
    };

    onSave(savedPackage);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {initialPackage ? 'تعديل باقة المكتب الافتراضي' : 'إضافة باقة مكتب افتراضي جديدة'}
              </h3>
              <p className="text-xs text-slate-500">تحديث شيت VirtualOffices في Google Sheets</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">اسم الباقة *</label>
            <input
              type="text"
              required
              placeholder="مثال: باقة الأعمال المتقدمة - Business Pro"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">السعر الشهري (EGP)</label>
              <input
                type="number"
                min="0"
                required
                value={monthlyPrice}
                onChange={(e) => setMonthlyPrice(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-blue-600 font-bold text-xs focus:bg-white focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">السعر السنوي (EGP)</label>
              <input
                type="number"
                min="0"
                required
                value={yearlyPrice}
                onChange={(e) => setYearlyPrice(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-emerald-700 font-bold text-xs focus:bg-white focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">الوسام أو الشارة (Badge)</label>
            <input
              type="text"
              placeholder="مثال: الأكثر طلباً ⭐ أو VIP"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <input
              type="checkbox"
              id="isPop"
              checked={isPopular}
              onChange={(e) => setIsPopular(e.target.checked)}
              className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
            />
            <label htmlFor="isPop" className="text-slate-700 font-medium cursor-pointer">
              تمييز كباقة رئيسية وأكثر طلباً؟
            </label>
          </div>

          {/* Features builder */}
          <div className="space-y-2">
            <label className="font-bold text-slate-700">مميزات وبنود الباقة</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="أضف بنداً للمميزات..."
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddFeature(); } }}
                className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-emerald-700 font-bold rounded-xl border border-slate-200"
              >
                + إضافة
              </button>
            </div>

            <ul className="space-y-1.5 pt-1">
              {features.map((feat, idx) => (
                <li key={idx} className="p-2 bg-slate-50 rounded-lg flex items-center justify-between text-slate-700 border border-slate-200 font-medium">
                  <span>✓ {feat}</span>
                  <button type="button" onClick={() => handleRemoveFeature(idx)} className="text-rose-500 hover:text-rose-700">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="px-5 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all">
              إلغاء
            </button>
            <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-200 transition-all">
              حفظ الباقة
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
