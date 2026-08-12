import React, { useState, useRef } from 'react';
import { X, Upload, Copy, Check, Image as ImageIcon, Sparkles, RefreshCw, Trash2, ExternalLink } from 'lucide-react';

interface ImageConverterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImageConverterModal: React.FC<ImageConverterModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('يرجى اختيار ملف صورة صالح (JPG, PNG, WEBP, GIF, SVG)');
      return;
    }

    setFileName(file.name);
    setFileSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setSelectedImage(dataUrl);
      setCopied(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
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

  const handleCopyLink = () => {
    if (!selectedImage) return;
    navigator.clipboard.writeText(selectedImage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 text-blue-600 rounded-2xl">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">محول الصور إلى روابط (Image to Link)</h3>
              <p className="text-xs text-slate-500">ارفع أي صورة من جهازك وسيتم تحويلها فوراً لرابط مباشر</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 text-xs">
          
          {/* Dropzone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
              dragActive 
                ? 'border-blue-500 bg-blue-50' 
                : selectedImage 
                  ? 'border-emerald-300 bg-emerald-50/30' 
                  : 'border-slate-300 bg-slate-50 hover:bg-slate-100'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {!selectedImage ? (
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border border-blue-100">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">اضغط هنا لرفع صورة من جهازك</h4>
                  <p className="text-slate-500 text-xs mt-1">أو اسحب الصورة وأفلتها في هذا المربع</p>
                </div>
                <span className="inline-block px-3 py-1 bg-white border border-slate-200 rounded-full text-[11px] text-slate-600 font-medium">
                  يدعم PNG, JPG, WEBP, SVG, GIF
                </span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative max-h-48 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 inline-block mx-auto shadow-md">
                  <img src={selectedImage} alt="Uploaded" className="max-h-48 object-contain" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-slate-800 text-sm">{fileName}</p>
                  <p className="text-slate-500 text-xs">{fileSize}</p>
                </div>
              </div>
            )}
          </div>

          {/* Generated Link Field */}
          {selectedImage && (
            <div className="space-y-2 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>الرابط المستخرج للنزول في الشيت والموقع:</span>
                </span>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  جاهز للاستخدام ✓
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={selectedImage}
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-xs font-mono overflow-hidden text-ellipsis focus:outline-none"
                />
                <button
                  onClick={handleCopyLink}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                    copied 
                      ? 'bg-emerald-600 text-white shadow-sm' 
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>تم النسخ!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>نسخ الرابط</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                💡 <strong>طريقة الاستخدام:</strong> يمكنك الآن نسخ هذا الرابط ولصقه مباشرة في أي خانة صورة بالغرف أو الخدمات أو شيت جوجل!
              </p>
            </div>
          )}

          {/* Modal Actions */}
          <div className="pt-2 flex items-center justify-between">
            {selectedImage ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedImage('');
                  setFileName('');
                  setFileSize('');
                }}
                className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 font-bold rounded-xl flex items-center gap-1.5 text-xs transition-all"
              >
                <Trash2 className="w-4 h-4" />
                <span>رفع صورة أخرى</span>
              </button>
            ) : (
              <div></div>
            )}

            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-slate-900 text-white hover:bg-slate-800 font-bold rounded-xl transition-all"
            >
              إغلاق
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
