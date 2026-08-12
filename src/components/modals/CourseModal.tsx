import React, { useState, useEffect } from 'react';
import { X, GraduationCap, Check, Plus, Trash2 } from 'lucide-react';
import { Course, CourseCategory } from '../../types';

interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (course: Course) => void;
  initialCourse?: Course | null;
}

export const CourseModal: React.FC<CourseModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialCourse
}) => {
  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');
  const [category, setCategory] = useState<CourseCategory>('business');
  const [price, setPrice] = useState<number>(1500);
  const [duration, setDuration] = useState('12 ساعة (3 ورش)');
  const [startDate, setStartDate] = useState('2026-09-01');
  const [maxSeats, setMaxSeats] = useState<number>(15);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [features, setFeatures] = useState<string[]>(['']);
  const [status, setStatus] = useState<'upcoming' | 'active' | 'completed'>('upcoming');

  useEffect(() => {
    if (initialCourse) {
      setTitle(initialCourse.title);
      setInstructor(initialCourse.instructor);
      setCategory(initialCourse.category);
      setPrice(initialCourse.price);
      setDuration(initialCourse.duration);
      setStartDate(initialCourse.startDate);
      setMaxSeats(initialCourse.maxSeats);
      setDescription(initialCourse.description);
      setImage(initialCourse.image || '');
      setFeatures(initialCourse.features.length ? initialCourse.features : ['']);
      setStatus(initialCourse.status);
    } else {
      setTitle('');
      setInstructor('');
      setCategory('business');
      setPrice(1500);
      setDuration('12 ساعة (3 ورش)');
      setStartDate(new Date().toISOString().split('T')[0]);
      setMaxSeats(15);
      setDescription('');
      setImage('https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800');
      setFeatures(['تطبيق عملي 100%', 'شهادة معتمدة من SprintO']);
      setStatus('upcoming');
    }
  }, [initialCourse, isOpen]);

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
    if (!title.trim() || !instructor.trim()) return;

    const courseData: Course = {
      id: initialCourse ? initialCourse.id : `CRS-${Date.now().toString().slice(-4)}`,
      title: title.trim(),
      instructor: instructor.trim(),
      category,
      price: Number(price),
      duration,
      startDate,
      maxSeats: Number(maxSeats),
      features: features.filter(f => f.trim() !== ''),
      description: description.trim(),
      image: image.trim() || 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
      status,
      updatedAt: new Date().toISOString()
    };

    onSave(courseData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full shadow-2xl my-8 overflow-hidden animate-scaleIn">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-purple-950 to-indigo-950 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-400 text-purple-950 rounded-xl">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-lg text-white">
                {initialCourse ? 'تعديل بيانات الكورس' : 'إضافة كورس / ورشة تدريبية جديدة'}
              </h3>
              <p className="text-xs text-purple-200">متاحة لحجز وتصفح عملاء SprintO CoWorking</p>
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
          
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">اسم الكورس أو الورشة *</label>
            <input
              type="text"
              required
              placeholder="مثال: ورشة التسويق الرقمي وإعلانات Meta"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
            />
          </div>

          {/* Instructor & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">اسم المحاضر / الجهة المنظمة *</label>
              <input
                type="text"
                required
                placeholder="مثال: أ. مروان شريف - خبير التسويق"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">التصنيف *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CourseCategory)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              >
                <option value="business">إدارة وتطوير الأعمال</option>
                <option value="marketing">التسويق الرقمي</option>
                <option value="tech">البرمجة والتقنية</option>
                <option value="design">التصميم والهوية البصرية</option>
                <option value="soft_skills">المهارات الشخصية والقيادة</option>
              </select>
            </div>
          </div>

          {/* Price, Duration, StartDate */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              <label className="block text-xs font-bold text-slate-700 mb-1">المدة الزمانية *</label>
              <input
                type="text"
                required
                placeholder="مثال: 12 ساعة (3 ورش)"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">تاريخ البداية *</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              />
            </div>
          </div>

          {/* Image & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">رابط الصورة المعبرة (URL)</label>
              <input
                type="url"
                placeholder="https://..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">حالة الكورس *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
              >
                <option value="upcoming">قادم قريباً ⏳</option>
                <option value="active">جاري حالياً 🟢</option>
                <option value="completed">مكتمل 🏁</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">الوصف المختصر *</label>
            <textarea
              required
              rows={2}
              placeholder="اكتب نبذة عن محتوى الورشة والقيمة المضافة..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
            ></textarea>
          </div>

          {/* Features */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-slate-700">مميزات ومحتويات الورشة</label>
              <button
                type="button"
                onClick={handleAddFeature}
                className="text-xs font-bold text-purple-700 flex items-center gap-1 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> إضافة ميزة
              </button>
            </div>
            
            <div className="space-y-2">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={`ميزة رقم ${idx + 1}`}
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
              {initialCourse ? 'حفظ التعديلات' : 'إضافة الكورس فوراً'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
