import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Link as LinkIcon, CheckCircle2, Trash2, RefreshCw } from 'lucide-react';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label = "صورة الغرفة أو الخدمة"
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('يرجى اختيار ملف صورة صالح (JPG, PNG, WEBP, SVG)');
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onChange(dataUrl);
      }
      setUploading(false);
    };
    reader.onerror = () => {
      alert('حدث خطأ أثناء قراءة ملف الصورة');
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleClear = () => {
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const safeValue = value || '';
  const isDataUrl = safeValue.startsWith('data:image/');

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="font-bold text-slate-700">{label}</label>
        <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all flex items-center gap-1 ${
              activeTab === 'upload' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>رفع ملف</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all flex items-center gap-1 ${
              activeTab === 'url' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <LinkIcon className="w-3 h-3" />
            <span>رابط مباشر</span>
          </button>
        </div>
      </div>

      {activeTab === 'upload' ? (
        <div className="space-y-2">
          {/* Upload Dropzone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
              dragActive 
                ? 'border-blue-500 bg-blue-50' 
                : value 
                  ? 'border-emerald-300 bg-emerald-50/40 hover:border-emerald-400' 
                  : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-slate-400'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {uploading ? (
              <div className="py-3 flex flex-col items-center justify-center gap-2 text-blue-600">
                <RefreshCw className="w-6 h-6 animate-spin" />
                <span className="text-xs font-bold">جاري تحويل الصورة إلى رابط Data URL...</span>
              </div>
            ) : value ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-1">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-slate-200 shrink-0">
                    <img src={value} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>تم تحويل الصورة لرابط بنجاح!</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate max-w-[220px]">
                      {isDataUrl ? 'تم إنشاؤه تلقائياً بصيغة Base64 Image' : value}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-lg transition-all"
                  >
                    تغيير
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClear();
                    }}
                    className="p-1.5 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-600 rounded-lg transition-all"
                    title="حذف الصورة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-4 space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    اضغط هنا لاختيار صورة من جهازك أو قم بسحبها وإسقاطها
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    سيتم تحويل الصورة تلقائياً إلى رابط صور متوافق مع جوجل شيت والموقع
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="relative">
            <input
              type="url"
              placeholder="ضع رابط الصورة المباشر هنا (https://...)"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs font-mono focus:bg-white focus:outline-none focus:border-blue-500"
            />
            <ImageIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          </div>

          {value && (
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-200">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 bg-slate-200 shrink-0">
                <img src={value} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] text-slate-600 truncate flex-1 font-mono">{value}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
