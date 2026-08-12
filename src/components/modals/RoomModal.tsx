import React, { useState, useEffect } from 'react';
import { X, DoorOpen, Plus, Trash2, Image, Sparkles } from 'lucide-react';
import { Room, RoomType, RoomStatus } from '../../types';
import { ImageUploader } from '../ImageUploader';

interface RoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (room: Room) => void;
  initialRoom?: Room | null;
}

export const RoomModal: React.FC<RoomModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialRoom
}) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<RoomType>('meeting_room');
  const [image, setImage] = useState('');
  const [capacity, setCapacity] = useState(8);
  const [hourlyPrice, setHourlyPrice] = useState(350);
  const [dailyPrice, setDailyPrice] = useState(2400);
  const [features, setFeatures] = useState<string[]>(['شاشة عرض 4K', 'عزل صوتي كامل']);
  const [newFeature, setNewFeature] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<RoomStatus>('available');

  useEffect(() => {
    if (initialRoom) {
      setName(initialRoom.name);
      setType(initialRoom.type);
      setImage(initialRoom.image);
      setCapacity(initialRoom.capacity);
      setHourlyPrice(initialRoom.hourlyPrice);
      setDailyPrice(initialRoom.dailyPrice);
      setFeatures(initialRoom.features || []);
      setDescription(initialRoom.description);
      setStatus(initialRoom.status);
    } else {
      setName('');
      setType('meeting_room');
      setImage('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80');
      setCapacity(8);
      setHourlyPrice(350);
      setDailyPrice(2400);
      setFeatures(['شاشة عرض Smart', 'خدمة ضيافة مجانية', 'تكييف مستقل']);
      setDescription('');
      setStatus('available');
    }
  }, [initialRoom, isOpen]);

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

    const savedRoom: Room = {
      id: initialRoom ? initialRoom.id : `ROOM-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      type,
      image: image.trim() || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      capacity: Number(capacity),
      hourlyPrice: Number(hourlyPrice),
      dailyPrice: Number(dailyPrice),
      features,
      description: description.trim(),
      status,
      updatedAt: new Date().toISOString()
    };

    onSave(savedRoom);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
              <DoorOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {initialRoom ? 'تعديل بيانات القاعة / الغرفة' : 'إضافة شكل غرفة جديد لمساحة SPINTO'}
              </h3>
              <p className="text-xs text-slate-500">ستتم إضافة الغرفة تلقائياً لشيت Rooms في Google Sheets</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs">
          
          {/* Room Name */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">اسم الغرفة أو القاعة *</label>
            <input
              type="text"
              required
              placeholder="مثال: قاعة الاجتماعات الذهبية - SPINTO Gold"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Type & Status Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">نوع الغرفة / المساحة</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as RoomType)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs outline-none focus:bg-white focus:border-blue-500"
              >
                <option value="meeting_room">قاعة اجتماعات (Meeting Room)</option>
                <option value="private_office">مكتب خاص VIP (Private Office)</option>
                <option value="shared_desk">مساحة عمل مشتركة (Shared Desk)</option>
                <option value="podcast_studio">استوديو بودكاست وصوت (Podcast Studio)</option>
                <option value="event_space">قاعة فعاليات ومؤتمرات (Event Space)</option>
                <option value="training_hall">قاعة تدريب وندوات (Training Hall)</option>
                <option value="executive_suite">جناح تنفيذي كبار المشتركين (Executive Suite)</option>
                <option value="quiet_booth">كابينة اتصال فردية عازلة للصوت (Soundproof Booth)</option>
                <option value="creative_lounge">صالة عصف ذهني وإبداع (Creative Lounge)</option>
                <option value="gaming_relax_room">غرفة ترفيه واستراحة (Gaming & Breakout Lounge)</option>
                <option value="green_screen_studio">استوديو تصوير كروما وفيديو (Chroma Studio)</option>
                <option value="outdoor_terrace_workspace">مساحة عمل مفتوحة بالتراس والرووف (Outdoor Terrace)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">حالة الغرفة الحالية</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as RoomStatus)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs outline-none focus:bg-white focus:border-blue-500"
              >
                <option value="available">متاحة للحجز (Available)</option>
                <option value="busy">مشغولة حالياً (Busy)</option>
                <option value="maintenance">تحت الصيانة (Maintenance)</option>
              </select>
            </div>
          </div>

          {/* Capacity & Prices */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">السعة (عدد الأفراد)</label>
              <input
                type="number"
                min="1"
                required
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">سعر الساعة (EGP)</label>
              <input
                type="number"
                min="0"
                required
                value={hourlyPrice}
                onChange={(e) => setHourlyPrice(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-blue-600 font-bold text-xs focus:bg-white focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">سعر اليوم بالكامل (EGP)</label>
              <input
                type="number"
                min="0"
                required
                value={dailyPrice}
                onChange={(e) => setDailyPrice(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-emerald-700 font-bold text-xs focus:bg-white focus:border-blue-500"
              />
            </div>
          </div>

          {/* Image Uploader */}
          <ImageUploader
            value={image}
            onChange={setImage}
            label="صورة القاعة / الغرفة (رفع صورة وتحويلها لرابط)"
          />

          {/* Features Builder */}
          <div className="space-y-2">
            <label className="font-bold text-slate-700">مميزات وتجهيزات الغرفة</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="أضف ميزة جديدة (مثال: عزل صوتي، بروجيكتور)..."
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddFeature(); } }}
                className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-blue-600 font-bold rounded-xl border border-slate-200"
              >
                + إضافة
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {features.map((feat, index) => (
                <span key={index} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg flex items-center gap-2 border border-slate-200 font-medium">
                  <span>{feat}</span>
                  <button type="button" onClick={() => handleRemoveFeature(index)} className="text-rose-500 hover:text-rose-700">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">الوصف التفصيلي للغرفة</label>
            <textarea
              rows={3}
              placeholder="اكتب وصفاً جذاباً يتناول التجهيزات والإغراض المناسبة..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs leading-relaxed focus:bg-white focus:border-blue-500"
            />
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-200 transition-all"
            >
              {initialRoom ? 'حفظ التعديلات' : 'إضافة الغرفة لشيت جوجل'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
