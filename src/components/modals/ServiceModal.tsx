import React, { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { Service, ServiceCategory, ServiceBilling } from '../../types';

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (service: Service) => void;
  initialService?: Service | null;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialService
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('tech');
  const [icon, setIcon] = useState('Sparkles');
  const [price, setPrice] = useState(0);
  const [billingType, setBillingType] = useState<ServiceBilling>('free');
  const [description, setDescription] = useState('');
  const [includedInPackages, setIncludedInPackages] = useState(true);
  const [status, setStatus] = useState<'active' | 'inactive'>('active');

  useEffect(() => {
    if (initialService) {
      setName(initialService.name);
      setCategory(initialService.category);
      setIcon(initialService.icon);
      setPrice(initialService.price);
      setBillingType(initialService.billingType);
      setDescription(initialService.description);
      setIncludedInPackages(initialService.includedInPackages);
      setStatus(initialService.status);
    } else {
      setName('');
      setCategory('tech');
      setIcon('Sparkles');
      setPrice(0);
      setBillingType('free');
      setDescription('');
      setIncludedInPackages(true);
      setStatus('active');
    }
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const savedService: Service = {
      id: initialService ? initialService.id : `SERV-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      category,
      icon,
      price: Number(price),
      billingType,
      description: description.trim(),
      includedInPackages,
      status,
      updatedAt: new Date().toISOString()
    };

    onSave(savedService);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {initialService ? 'تعديل الخدمة والمرفق' : 'إضافة خدمة أو مرفق جديد لمساحة SPINTO'}
              </h3>
              <p className="text-xs text-slate-500">ستتم إضافة الخدمة لشيت Services في Google Sheets</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">اسم الخدمة أو المرفق *</label>
            <input
              type="text"
              required
              placeholder="مثال: خدمة الضيافة والقهوة الاختصاصية"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">تصنيف الخدمة</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs outline-none focus:bg-white focus:border-blue-500"
              >
                <option value="tech">تكنولوجيا وإنترنت</option>
                <option value="hospitality">ضيافة ومشروبات</option>
                <option value="admin">إدارية واستقبال</option>
                <option value="events">فعاليات وتصوير</option>
                <option value="perks">مميزات إضافية</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">الرمز / الأيقونة</label>
              <select
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs outline-none focus:bg-white focus:border-blue-500"
              >
                <option value="Wifi">Wifi (إنترنت)</option>
                <option value="Coffee">Coffee (قهوة وضيافة)</option>
                <option value="Printer">Printer (طباعة)</option>
                <option value="PhoneCall">PhoneCall (كبائن صوت)</option>
                <option value="UserCheck">UserCheck (استقبال)</option>
                <option value="Lock">Lock (خزائن آمنة)</option>
                <option value="Sparkles">Sparkles (خدمة مميزة)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">السعر (EGP)</label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-blue-600 font-bold text-xs focus:bg-white focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">طريقة الحساب</label>
              <select
                value={billingType}
                onChange={(e) => setBillingType(e.target.value as ServiceBilling)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs outline-none focus:bg-white focus:border-blue-500"
              >
                <option value="free">مجاني (Free)</option>
                <option value="per_use">لكل استخدام (Per Use)</option>
                <option value="hourly">بالساعة (Hourly)</option>
                <option value="monthly">شهرياً (Monthly)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <input
              type="checkbox"
              id="includedPkg"
              checked={includedInPackages}
              onChange={(e) => setIncludedInPackages(e.target.checked)}
              className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
            />
            <label htmlFor="includedPkg" className="text-slate-700 font-medium cursor-pointer">
              مضمنة مجاناً داخل باقات المكتب الافتراضي؟
            </label>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">وصف الخدمة والمميزات</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs leading-relaxed focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="px-5 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all">
              إلغاء
            </button>
            <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-200 transition-all">
              حفظ وتحديث الخدمة
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
