import React, { useState } from 'react';
import { 
  Calendar, 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  Camera, 
  Users, 
  MapPin, 
  X, 
  Check, 
  Image as ImageIcon, 
  ChevronRight, 
  ChevronLeft,
  Upload,
  Tag,
  Eye,
  Sparkles
} from 'lucide-react';
import { PastEvent } from '../types';

interface EventsManagerProps {
  events: PastEvent[];
  onAddEvent: (event: Omit<PastEvent, 'id' | 'updatedAt'>) => void;
  onUpdateEvent: (event: PastEvent) => void;
  onDeleteEvent: (id: string) => void;
  canEdit: boolean;
}

const PRESET_EVENT_PHOTOS = [
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200"
];

export const EventsManager: React.FC<EventsManagerProps> = ({
  events = [],
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent,
  canEdit
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<PastEvent | null>(null);

  // Gallery viewer state (lightbox)
  const [activeGalleryEvent, setActiveGalleryEvent] = useState<PastEvent | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Form state
  const [formData, setFormData] = useState<{
    title: string;
    date: string;
    location: string;
    category: string;
    description: string;
    attendeesCount: number;
    organizer: string;
    images: string[];
    status: 'published' | 'archived';
  }>({
    title: '',
    date: new Date().toISOString().split('T')[0],
    location: 'قاعة المحاضرات الرئيسية',
    category: 'شبكات وتواصل',
    description: '',
    attendeesCount: 30,
    organizer: 'إدارة SprintO',
    images: [PRESET_EVENT_PHOTOS[0], PRESET_EVENT_PHOTOS[1]],
    status: 'published'
  });

  const [newImageUrl, setNewImageUrl] = useState('');

  const categories = ['all', 'شبكات وتواصل', 'ورش عمل وتقنية', 'احتفاليات وصناعة محتوى', 'ترفيه وNetworking'];

  const filteredEvents = events.filter(evt => {
    const matchesSearch = evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          evt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (evt.location && evt.location.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || evt.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenAddModal = () => {
    setEditingEvent(null);
    setFormData({
      title: '',
      date: new Date().toISOString().split('T')[0],
      location: 'قاعة المحاضرات الرئيسية (Lecture Room L1)',
      category: 'شبكات وتواصل',
      description: '',
      attendeesCount: 40,
      organizer: 'فريق SprintO CoWorking',
      images: [PRESET_EVENT_PHOTOS[0], PRESET_EVENT_PHOTOS[1]],
      status: 'published'
    });
    setNewImageUrl('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (evt: PastEvent) => {
    setEditingEvent(evt);
    setFormData({
      title: evt.title,
      date: evt.date,
      location: evt.location || '',
      category: evt.category || 'عام',
      description: evt.description,
      attendeesCount: evt.attendeesCount || 0,
      organizer: evt.organizer || '',
      images: evt.images && evt.images.length > 0 ? [...evt.images] : [PRESET_EVENT_PHOTOS[0]],
      status: evt.status
    });
    setNewImageUrl('');
    setIsModalOpen(true);
  };

  const handleAddImage = (url: string) => {
    if (!url.trim()) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, url.trim()]
    }));
    setNewImageUrl('');
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file) continue;
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultStr = event.target.result as string;
          setFormData(prev => ({
            ...prev,
            images: [...prev.images, resultStr]
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || formData.images.length === 0) {
      alert('يرجى كتابة عنوان الفعالية وإضافة صورة واحدة على الأقل');
      return;
    }

    if (editingEvent) {
      onUpdateEvent({
        ...editingEvent,
        ...formData,
        updatedAt: new Date().toISOString()
      });
    } else {
      onAddEvent({
        ...formData
      });
    }

    setIsModalOpen(false);
  };

  const openLightbox = (evt: PastEvent, initialIdx: number = 0) => {
    setActiveGalleryEvent(evt);
    setActiveImageIndex(initialIdx);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 bg-purple-100 text-purple-800 rounded-xl">
              <Calendar className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-black text-slate-900">سجل الأحداث والفعاليات السابقة (Past Events & Gallery)</h1>
          </div>
          <p className="text-xs text-slate-500 mr-9">
            معرض الأنشطة والفعاليات التي أقيمت بـ SprintO مع تواريخها وألبومات الصور المتعددة.
          </p>
        </div>

        {canEdit && (
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-5 py-3 bg-purple-950 hover:bg-purple-900 text-amber-300 font-bold text-xs rounded-2xl shadow-md transition-all active:scale-95 shrink-0"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>إضافة فعالية وصور جديدة</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-100/80 p-3 rounded-2xl border border-slate-200">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="بحث عن فعالية أو مكان..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 bg-white text-slate-800 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat 
                  ? 'bg-purple-950 text-amber-300 shadow-xs' 
                  : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
              }`}
            >
              {cat === 'all' ? 'جميع الفعاليات' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
          <Camera className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">لا توجد فعاليات مطابقة لمحددات البحث</h3>
          <p className="text-xs text-slate-400">يمكنك إضافة فعالية جديدة وصورها للظهور في هذا القسم.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map((evt) => (
            <div 
              key={evt.id} 
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Event Cover Photo with Badge */}
                <div className="relative h-56 w-full bg-slate-900 overflow-hidden">
                  <img 
                    src={evt.images && evt.images.length > 0 ? evt.images[0] : PRESET_EVENT_PHOTOS[0]} 
                    alt={evt.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" 
                  />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between pointer-events-none">
                    <span className="bg-purple-950/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-black text-amber-300 border border-purple-700/80 shadow-xs flex items-center gap-1.5">
                      <Tag className="w-3 h-3 text-amber-400" />
                      <span>{evt.category}</span>
                    </span>

                    <span className="bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white border border-slate-700 flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-amber-400" />
                      <span>{evt.images ? evt.images.length : 0} صور</span>
                    </span>
                  </div>

                  {/* Quick Overlay Button to view full album */}
                  <button
                    onClick={() => openLightbox(evt, 0)}
                    className="absolute inset-0 bg-purple-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-xs"
                  >
                    <Eye className="w-5 h-5 text-amber-400" />
                    <span>استعراض ألبوم الصور الكامل</span>
                  </button>
                </div>

                {/* Event Details */}
                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-semibold border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-1.5 text-purple-900 font-bold bg-purple-50 px-2.5 py-1 rounded-lg">
                      <Calendar className="w-3.5 h-3.5 text-purple-700" />
                      <span>تاريخ: {evt.date}</span>
                    </div>

                    {evt.attendeesCount && (
                      <div className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg font-bold">
                        <Users className="w-3.5 h-3.5" />
                        <span>{evt.attendeesCount} حاضراً</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-base font-black text-slate-900 leading-snug">{evt.title}</h3>

                  {evt.location && (
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-purple-700 shrink-0" />
                      <span>{evt.location}</span>
                    </p>
                  )}

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{evt.description}</p>

                  {/* Photo Thumbnails Gallery Strip */}
                  {evt.images && evt.images.length > 0 && (
                    <div className="pt-2">
                      <p className="text-[11px] font-bold text-slate-500 mb-1.5 flex items-center justify-between">
                        <span>ألبوم صور الفعالية (اضغط للتكبير):</span>
                        <button 
                          onClick={() => openLightbox(evt, 0)} 
                          className="text-purple-700 hover:text-purple-900 font-bold underline"
                        >
                          عرض الكل
                        </button>
                      </p>
                      <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        {evt.images.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => openLightbox(evt, idx)}
                            className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-200 shrink-0 hover:ring-2 hover:ring-purple-600 transition-all"
                          >
                            <img src={img} alt={`صورة ${idx + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Actions Bar */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 font-medium">
                  منظم: {evt.organizer || 'SprintO CoWorking'}
                </span>

                {canEdit && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEditModal(evt)}
                      className="p-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl transition-all shadow-2xs"
                      title="تعديل الفعالية والصور"
                    >
                      <Edit3 className="w-4 h-4 text-purple-700" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`هل أنت تأكد من حذف فعالية "${evt.title}"؟`)) {
                          onDeleteEvent(evt.id);
                        }
                      }}
                      className="p-2 bg-white hover:bg-red-50 text-red-600 border border-slate-200 rounded-xl transition-all shadow-2xs"
                      title="حذف الفعالية"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EDIT / ADD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-purple-700" />
                <h3 className="text-lg font-black text-slate-900">
                  {editingEvent ? 'تعديل بيانات الفعالية وصورها' : 'إضافة فعالية وأحداث جديدة'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">عنوان الفعالية *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: ورشة عمل التسويق الإلكتروني والذكاء الاصطناعي"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">تاريخ الفعالية *</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">التصنيف *</label>
                  <input
                    type="text"
                    required
                    placeholder="شبكات وتواصل / ورش عمل وتقنية"
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">مكان الإقامة / القاعة</label>
                  <input
                    type="text"
                    placeholder="قاعة المحاضرات الرئيسية (L1)"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">عدد الحضور التقديري</label>
                  <input
                    type="number"
                    value={formData.attendeesCount}
                    onChange={(e) => setFormData(prev => ({ ...prev, attendeesCount: parseInt(e.target.value) || 0 }))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">المنظم أو المحاضر</label>
                <input
                  type="text"
                  placeholder="فريق SprintO CoWorking"
                  value={formData.organizer}
                  onChange={(e) => setFormData(prev => ({ ...prev, organizer: e.target.value }))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">وصف الفعالية والتفاصيل</label>
                <textarea
                  rows={3}
                  placeholder="اكتب ملخصاً وتفاصيل عن الفعالية ومخرجاتها..."
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                ></textarea>
              </div>

              {/* Photos Uploader Section (Multiple Images) */}
              <div className="p-4 bg-purple-50/60 border border-purple-100 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <label className="font-extrabold text-purple-950 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-purple-700" />
                    <span>ألبوم صور الفعالية (كزا صورة) *</span>
                  </label>
                  <span className="text-[11px] font-bold text-purple-700">
                    تم اختيار {formData.images.length} صور
                  </span>
                </div>

                {/* Display Current Added Images */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="relative group rounded-xl overflow-hidden border border-purple-200 h-24 bg-slate-200">
                      <img src={img} alt={`صورة ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-lg shadow-sm hover:bg-red-700"
                        title="حذف هذه الصورة"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      {idx === 0 && (
                        <span className="absolute bottom-1 right-1 bg-purple-950 text-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                          الغلاف الرئيسية
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Input method 1: Add image URL */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="url"
                    placeholder="ضع رابط صورة خاريجية (URL)..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="flex-1 p-2 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddImage(newImageUrl)}
                    className="px-3 py-2 bg-purple-800 text-white font-bold rounded-xl hover:bg-purple-900"
                  >
                    إضافة الرابط
                  </button>
                </div>

                {/* Input method 2: Upload local images */}
                <div className="flex items-center gap-3 pt-1">
                  <label className="flex-1 flex items-center justify-center gap-2 p-2 bg-white border border-dashed border-purple-300 rounded-xl cursor-pointer hover:bg-purple-100/50 transition-all text-purple-900 font-bold">
                    <Upload className="w-4 h-4 text-purple-700" />
                    <span>تحميل صور من جهازك (اختر صورة أو أكثر)</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      multiple 
                      onChange={handleFileUpload} 
                      className="hidden" 
                    />
                  </label>
                </div>

                {/* Input method 3: Quick Preset Gallery */}
                <div>
                  <p className="text-[10px] text-slate-500 font-bold mb-1">أو اختر من صور معتمدة لفعاليات SprintO:</p>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {PRESET_EVENT_PHOTOS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAddImage(preset)}
                        className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 hover:ring-2 hover:ring-amber-400 shrink-0 opacity-80 hover:opacity-100"
                      >
                        <img src={preset} alt="نموذج" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-purple-950 hover:bg-purple-900 text-amber-300 font-black rounded-xl shadow-md"
                >
                  {editingEvent ? 'حفظ التعديلات' : 'إضافة الفعالية والألبوم 🚀'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LIGHTBOX / FULL GALLERY MODAL */}
      {activeGalleryEvent && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-5xl w-full bg-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col max-h-[95vh]">
            
            {/* Header */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-amber-300 text-sm sm:text-base">
                  {activeGalleryEvent.title}
                </h3>
                <p className="text-xs text-slate-400">
                  صورة {activeImageIndex + 1} من {activeGalleryEvent.images.length} | {activeGalleryEvent.date}
                </p>
              </div>
              <button
                onClick={() => setActiveGalleryEvent(null)}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Big Main Image Stage */}
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[350px] max-h-[65vh] p-2 overflow-hidden">
              <img
                src={activeGalleryEvent.images[activeImageIndex]}
                alt="معاينة الصورة"
                className="max-h-full max-w-full object-contain rounded-xl"
              />

              {/* Prev / Next Arrows */}
              {activeGalleryEvent.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : activeGalleryEvent.images.length - 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-slate-900/80 hover:bg-amber-400 hover:text-purple-950 text-white rounded-2xl backdrop-blur-md transition-all shadow-lg"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev < activeGalleryEvent.images.length - 1 ? prev + 1 : 0))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-slate-900/80 hover:bg-amber-400 hover:text-purple-950 text-white rounded-2xl backdrop-blur-md transition-all shadow-lg"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Thumbnails Strip */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-center gap-2 overflow-x-auto">
              {activeGalleryEvent.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx ? 'border-amber-400 scale-105' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`مصغر ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
