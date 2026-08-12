import React, { useState, useEffect } from 'react';
import { X, Globe, Plus, Trash2 } from 'lucide-react';
import { VirtualService, VirtualServiceCategory } from '../../types';

interface VirtualServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (service: VirtualService) => void;
  initialService?: VirtualService | null;
}

export const VirtualServiceModal: React.FC<VirtualServiceModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialService
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<VirtualServiceCategory>('legal');
  const [price, setPrice] = useState<number>(1000);
  const [billingType, setBillingType] = useState<'monthly' | 'yearly' | 'per_project' | 'per_use'>('monthly');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState<string[]>(['']);
  const [status, setStatus] = useState<'active' | 'inactive'>('active');

  useEffect(() => {
    if (initialService) {
      setName(initialService.name);
      setCategory(initialService.category);
      setPrice(initialService.price);
      setBillingType(initialService.billingType);
      setDescription(initialService.description);
      setFeatures(initialService.features.length ? initialService.features : ['']);
      setStatus(initialService.status);
    } else {
      setName('');
      setCategory('legal');
      setPrice(1500);
      setBillingType('monthly');
      setDescription('');
      setFeatures(['متابعة مستمرة ومستشار مخصص', 'تقارير دورية وإشعارات فورية']);
      setStatus('active');
    }
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const handleAddFeature = () => setFeatures([...features, '']);
  const handleRemoveFeature = (index: number) => setFeatures(features.filter((_, i) => i !== index));
  const handleFeatureChange = (index: number, val: string) => {
    const updated = [...features];
    updated[index] = val;
    setFeatures(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const serviceData: VirtualService = {
      id: initialService ? initialService.id : `VS-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      category,
      price: Number(price),
      billingType,
      features: features.filter(f => f.trim() !== ''),
      description: description.trim(),
      status,
      updatedAt: new Date().toISOString()
    };

    onSave(serviceData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full shadow-2xl my-8 overflow-hidden animate-scaleIn">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-purple-950 to-indigo-950 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-400 text-purple-950 rounded-xl">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-lg text-white">
                {initialService ? 'تعديل الخدمة الافتراضية' : 'إضافة خدمة افتراضية جديدة'}
              </h3>
              <p className="text-xs text-purple-200">الخدمات الرقمية والعن بُعد الخاصة بـ SprintO</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-purple-200 hover:text-white hover:bg-purple-800/50 rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">اسم الخدمة الافتراضية *</label>
            <input
              type="text"
              required
              placeholder="مثال: المساعد الافتراضي والرد الهاتفي باسم الشركة"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">التصنيف *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as VirtualServiceCategory)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              >
                <option value="legal">تأسيس وقانوني</option>
                <option value="accounting">محاسبة وإقرارات ضريبية</option>
                <option value="call_center">مساعد افتراضي ورد هاتفي</option>
                <option value="it_support">دعم تقني وسحابي</option>
                <option value="digital_address">العنوان الرقمي</option>
                <option value="design_marketing">تصميم وهوية تجارية</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نظام الحساب والرسوم *</label>
              <select
                value={billingType}
                onChange={(e) => setBillingType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              >
                <option value="monthly">اشتراك شهري</option>
                <option value="yearly">اشتراك سنوي</option>
                <option value="per_project">لكل مشروع / لمرة واحدة</option>
                <option value="per_use">حسب الاستخدام</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">السعر (EGP) *</label>
              <input
                type="number"
                required
                min={0}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">حالة الخدمة *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              >
                <option value="active">نشطة ومتاحة للطلب ✅</option>
                <option value="inactive">معطلة مؤقتاً ❌</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">الوصف التفصيلي *</label>
            <textarea
              required
              rows={2}
              placeholder="اكتب تفاصيل القيمة المضافة من هذه الخدمة..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
            ></textarea>
          </div>

          {/* Features */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-slate-700">بنود ومزايا الخدمة</label>
              <button
                type="button"
                onClick={handleAddFeature}
                className="text-xs font-bold text-purple-700 flex items-center gap-1 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> إضافة بند
              </button>
            </div>
            
            <div className="space-y-2">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={`بند رقم ${idx + 1}`}
                    value={feat}
                    onChange={(e) => handleFeatureChange(idx, e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none"
                  />
                  {features.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(idx)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl transition-all shadow-md"
            >
              {initialService ? 'حفظ التعديلات' : 'إضافة الخدمة فوراً'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
