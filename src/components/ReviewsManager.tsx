import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Edit3, 
  Image as ImageIcon, 
  MessageSquareHeart, 
  Eye, 
  User, 
  Sparkles, 
  Upload, 
  CheckCircle2, 
  X,
  Building2,
  Calendar
} from 'lucide-react';
import { ReviewsData, WhatsAppReview, DirectReview } from '../types';

interface ReviewsManagerProps {
  reviews: ReviewsData;
  onUpdateReviews: (newReviews: ReviewsData) => void;
  canEdit: boolean;
}

export const ReviewsManager: React.FC<ReviewsManagerProps> = ({
  reviews,
  onUpdateReviews,
  canEdit
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'whatsapp' | 'direct'>('whatsapp');

  // Modals state
  const [isWaModalOpen, setIsWaModalOpen] = useState(false);
  const [editingWa, setEditingWa] = useState<WhatsAppReview | null>(null);
  const [waTitle, setWaTitle] = useState('');
  const [waClientName, setWaClientName] = useState('');
  const [waImage, setWaImage] = useState('');
  const [waDate, setWaDate] = useState(new Date().toISOString().split('T')[0]);

  const [isDirectModalOpen, setIsDirectModalOpen] = useState(false);
  const [editingDirect, setEditingDirect] = useState<DirectReview | null>(null);
  const [directClientName, setDirectClientName] = useState('');
  const [directRole, setDirectRole] = useState('');
  const [directService, setDirectService] = useState('');
  const [directRating, setDirectRating] = useState(5);
  const [directText, setDirectText] = useState('');
  const [directAvatar, setDirectAvatar] = useState('');
  const [directDate, setDirectDate] = useState(new Date().toISOString().split('T')[0]);

  // Preview Lightbox
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const whatsappList = reviews?.whatsapp || [];
  const directList = reviews?.direct || [];

  // WhatsApp Handlers
  const openWaModal = (wa?: WhatsAppReview) => {
    if (wa) {
      setEditingWa(wa);
      setWaTitle(wa.title);
      setWaClientName(wa.clientName || '');
      setWaImage(wa.image);
      setWaDate(wa.date || new Date().toISOString().split('T')[0]);
    } else {
      setEditingWa(null);
      setWaTitle('');
      setWaClientName('');
      setWaImage('');
      setWaDate(new Date().toISOString().split('T')[0]);
    }
    setIsWaModalOpen(true);
  };

  const handleWaImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setWaImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveWa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waTitle || !waImage) return;

    if (editingWa) {
      const updated = whatsappList.map(item => item.id === editingWa.id ? {
        ...item,
        title: waTitle,
        clientName: waClientName,
        image: waImage,
        date: waDate
      } : item);
      onUpdateReviews({ ...reviews, whatsapp: updated });
    } else {
      const newItem: WhatsAppReview = {
        id: `REV-WA-${Date.now().toString().slice(-4)}`,
        title: waTitle,
        clientName: waClientName,
        image: waImage,
        date: waDate,
        featured: true
      };
      onUpdateReviews({ ...reviews, whatsapp: [newItem, ...whatsappList] });
    }
    setIsWaModalOpen(false);
  };

  const handleDeleteWa = (id: string) => {
    if (confirm('هل أنت تأكد من حذف سكرين شوت هذا التقييم؟')) {
      const updated = whatsappList.filter(item => item.id !== id);
      onUpdateReviews({ ...reviews, whatsapp: updated });
    }
  };

  // Direct Reviews Handlers
  const openDirectModal = (dir?: DirectReview) => {
    if (dir) {
      setEditingDirect(dir);
      setDirectClientName(dir.clientName);
      setDirectRole(dir.clientRoleOrCompany || '');
      setDirectService(dir.serviceUsed || '');
      setDirectRating(dir.rating || 5);
      setDirectText(dir.text);
      setDirectAvatar(dir.avatarUrl || '');
      setDirectDate(dir.date || new Date().toISOString().split('T')[0]);
    } else {
      setEditingDirect(null);
      setDirectClientName('');
      setDirectRole('');
      setDirectService('');
      setDirectRating(5);
      setDirectText('');
      setDirectAvatar('');
      setDirectDate(new Date().toISOString().split('T')[0]);
    }
    setIsDirectModalOpen(true);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setDirectAvatar(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directClientName || !directText) return;

    if (editingDirect) {
      const updated = directList.map(item => item.id === editingDirect.id ? {
        ...item,
        clientName: directClientName,
        clientRoleOrCompany: directRole,
        serviceUsed: directService,
        rating: directRating,
        text: directText,
        avatarUrl: directAvatar,
        date: directDate
      } : item);
      onUpdateReviews({ ...reviews, direct: updated });
    } else {
      const newItem: DirectReview = {
        id: `REV-DIR-${Date.now().toString().slice(-4)}`,
        clientName: directClientName,
        clientRoleOrCompany: directRole,
        serviceUsed: directService,
        rating: directRating,
        text: directText,
        avatarUrl: directAvatar,
        date: directDate,
        featured: true
      };
      onUpdateReviews({ ...reviews, direct: [newItem, ...directList] });
    }
    setIsDirectModalOpen(false);
  };

  const handleDeleteDirect = (id: string) => {
    if (confirm('هل أنت تأكد من حذف هذا التقييم المباشر؟')) {
      const updated = directList.filter(item => item.id !== id);
      onUpdateReviews({ ...reviews, direct: updated });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 bg-gradient-to-r from-purple-950 via-indigo-900 to-slate-900 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-purple-800/40">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>آراء وتجارب العملاء Real Feedback</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">إدارة تقييمات وآراء العملاء</h2>
          <p className="text-xs text-purple-200 mt-1 max-w-xl leading-relaxed">
            قسم مخصص لعرض سكرينات محادثات الواتساب وتقييمات العملاء المباشرة لإبراز موثوقية مساحة العمل وجذب مشتركي الجدد.
          </p>
        </div>

        {canEdit && (
          <div className="flex items-center gap-2 shrink-0">
            {activeSubTab === 'whatsapp' ? (
              <button
                onClick={() => openWaModal()}
                className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة سكرين شوت واتساب 📸</span>
              </button>
            ) : (
              <button
                onClick={() => openDirectModal()}
                className="px-4 py-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة رأي عميل مباشر ✍️</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Sub Tabs Toggle */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
        <button
          onClick={() => setActiveSubTab('whatsapp')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'whatsapp'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:bg-white/50'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>تقييمات سكرينات الواتساب ({whatsappList.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('direct')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'direct'
              ? 'bg-purple-700 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:bg-white/50'
          }`}
        >
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span>الآراء والتجارب المباشرة ({directList.length})</span>
        </button>
      </div>

      {/* SUB-TAB 1: WHATSAPP SCREENSHOTS */}
      {activeSubTab === 'whatsapp' && (
        <div className="space-y-4">
          {whatsappList.length === 0 ? (
            <div className="p-12 text-center bg-white border border-dashed border-slate-300 rounded-3xl space-y-3">
              <MessageSquare className="w-12 h-12 mx-auto text-emerald-500/60" />
              <h3 className="text-base font-bold text-slate-800">لا يوجد سكرينات واتساب مضافة بعد</h3>
              <p className="text-xs text-slate-500">قم بإضافة لقطات الشاشة لمحادثات الواتساب مع العملاء لإبراز تجاربهم الفعالية.</p>
              {canEdit && (
                <button
                  onClick={() => openWaModal()}
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-xs hover:bg-emerald-700 transition-all inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة أول سكرين شوت</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whatsappList.map((item) => (
                <div 
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group"
                >
                  <div className="relative h-64 bg-slate-900 overflow-hidden cursor-pointer" onClick={() => setPreviewImage(item.image)}>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 bg-white/90 text-slate-900 text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-emerald-600" />
                        <span>تكبير الصورة</span>
                      </span>
                    </div>
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-black rounded-lg">
                      واتساب WhatsApp
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm leading-snug">{item.title}</h4>
                      {item.clientName && (
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          <span>{item.clientName}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                      </span>

                      {canEdit && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openWaModal(item)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="تعديل"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteWa(item.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="حذف"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: DIRECT MANUAL REVIEWS */}
      {activeSubTab === 'direct' && (
        <div className="space-y-4">
          {directList.length === 0 ? (
            <div className="p-12 text-center bg-white border border-dashed border-slate-300 rounded-3xl space-y-3">
              <MessageSquareHeart className="w-12 h-12 mx-auto text-amber-500/60" />
              <h3 className="text-base font-bold text-slate-800">لا يوجد آراء مباشرة مضافة بعد</h3>
              <p className="text-xs text-slate-500">أضف تقييمات العملاء المباشرة التي أثنوا فيها على القاعات والخدمات.</p>
              {canEdit && (
                <button
                  onClick={() => openDirectModal()}
                  className="px-4 py-2 bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs hover:bg-purple-800 transition-all inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة رأي عميل جديد</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {directList.map((item) => (
                <div 
                  key={item.id}
                  className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Rating Stars */}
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

                    {/* Review Text */}
                    <p className="text-xs text-slate-700 leading-relaxed italic bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100">
                      "{item.text}"
                    </p>
                  </div>

                  {/* Client Info & Actions */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {item.avatarUrl ? (
                        <img 
                          src={item.avatarUrl} 
                          alt={item.clientName} 
                          className="w-9 h-9 rounded-full object-cover border border-purple-200" 
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-800 font-black text-xs flex items-center justify-center border border-purple-200">
                          {item.clientName.charAt(0)}
                        </div>
                      )}
                      <div>
                        <h5 className="font-bold text-slate-900 text-xs">{item.clientName}</h5>
                        {item.clientRoleOrCompany && (
                          <p className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Building2 className="w-3 h-3 text-slate-300" />
                            <span>{item.clientRoleOrCompany}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {canEdit && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => openDirectModal(item)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="تعديل"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteDirect(item.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="حذف"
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
        </div>
      )}

      {/* MODAL 1: Add/Edit WhatsApp Review */}
      {isWaModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {editingWa ? 'تعديل سكرين شوت الواتساب' : 'إضافة سكرين شوت تقييم واتساب جديد'}
                </h3>
              </div>
              <button 
                onClick={() => setIsWaModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveWa} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  عنوان السكرين شوت أو ملخص التجربة <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: شكر خاص للتعامل الراقي في حجز قاعة المهرجان"
                  value={waTitle}
                  onChange={(e) => setWaTitle(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  اسم العميل أو الجهة (اختياري)
                </label>
                <input
                  type="text"
                  placeholder="مثال: م. أحمد صالح"
                  value={waClientName}
                  onChange={(e) => setWaClientName(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  صورة / لقطة الشاشة (WhatsApp Screenshot) <span className="text-rose-500">*</span>
                </label>

                {waImage ? (
                  <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-200 mb-2 group">
                    <img src={waImage} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setWaImage('')}
                      className="absolute top-2 right-2 p-1.5 bg-rose-600 text-white rounded-lg opacity-90 hover:opacity-100 shadow-md"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-emerald-300 bg-emerald-50/50 hover:bg-emerald-50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all">
                    <Upload className="w-8 h-8 text-emerald-600 mb-2" />
                    <span className="text-xs font-bold text-emerald-900">اضغط لرفع لقطة المحادثة (WhatsApp Image)</span>
                    <span className="text-[10px] text-emerald-600 mt-1">PNG, JPG أو WEBP</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleWaImageUpload} 
                      className="hidden" 
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  تاريخ التقييم
                </label>
                <input
                  type="date"
                  value={waDate}
                  onChange={(e) => setWaDate(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsWaModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-200"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={!waTitle || !waImage}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>حفظ التقييم</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Add/Edit Direct Review */}
      {isDirectModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h3 className="text-base font-bold text-slate-900">
                  {editingDirect ? 'تعديل رأي العميل المباشر' : 'إضافة رأي عميل مباشر جديد'}
                </h3>
              </div>
              <button 
                onClick={() => setIsDirectModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDirect} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    اسم العميل <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: د. هبة العلي"
                    value={directClientName}
                    onChange={(e) => setDirectClientName(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    الجهة / المسمى الوظيفي
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: مدربة استشارات وتطوير"
                    value={directRole}
                    onChange={(e) => setDirectRole(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    الخدمة أو القاعة التي استخدمها
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: قاعة تدريب / مكتب خاص VIP"
                    value={directService}
                    onChange={(e) => setDirectService(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    التقييم (عدد النجوم)
                  </label>
                  <div className="flex items-center gap-1.5 p-2 bg-slate-50 border border-slate-200 rounded-xl">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setDirectRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star 
                          className={`w-5 h-5 ${
                            star <= directRating 
                              ? 'fill-amber-400 text-amber-400' 
                              : 'text-slate-300'
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  نص رأي وتجربة العميل <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="اكتب انطباع العميل ورأيه بالتفصيل..."
                  value={directText}
                  onChange={(e) => setDirectText(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-purple-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  صورة العميل الشخصية (اختياري)
                </label>
                <div className="flex items-center gap-3">
                  {directAvatar && (
                    <img src={directAvatar} alt="Avatar" className="w-10 h-10 rounded-full object-cover border" />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-purple-100 file:text-purple-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  تاريخ الرأي
                </label>
                <input
                  type="date"
                  value={directDate}
                  onChange={(e) => setDirectDate(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-purple-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsDirectModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-200"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={!directClientName || !directText}
                  className="px-5 py-2 bg-purple-700 hover:bg-purple-800 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>حفظ التقييم</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Preview Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl">
            <img src={previewImage} alt="Preview" className="w-full h-full object-contain" />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-3 right-3 p-2 bg-slate-900/80 text-white rounded-full hover:bg-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
