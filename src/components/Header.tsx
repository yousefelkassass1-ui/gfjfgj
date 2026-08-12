import React from 'react';
import { RefreshCw, CheckCircle2, AlertCircle, ExternalLink, ShieldCheck, Database, Layers, Image as ImageIcon, LogOut, User, Crown, Megaphone } from 'lucide-react';
import { GoogleSheetConfig, UserAccount, BrandingConfig } from '../types';
import { SprintOLogo } from './SprintOLogo';

interface HeaderProps {
  config: GoogleSheetConfig;
  currentUser?: UserAccount | null;
  branding?: BrandingConfig;
  onSyncNow: () => void;
  isSyncing: boolean;
  onOpenClientPreview: () => void;
  onOpenSheetsStudio: () => void;
  onOpenImageConverter: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  currentUser,
  branding,
  onSyncNow,
  isSyncing,
  onOpenClientPreview,
  onOpenSheetsStudio,
  onOpenImageConverter,
  onLogout,
}) => {
  const headerBgClass = {
    white: 'bg-white border-b border-purple-100 text-slate-800',
    dark: 'bg-slate-900 border-b border-slate-800 text-white',
    brand: 'bg-purple-950 border-b border-purple-800 text-amber-300'
  }[branding?.headerBg || 'white'];

  return (
    <header className={`sticky top-0 z-30 shadow-xs px-4 lg:px-8 py-3 transition-colors duration-300 ${headerBgClass}`}>
      
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand with Official SprintO Logo ONLY */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <SprintOLogo size="md" logoUrl={branding?.logoUrl} altText={branding?.brandName || 'SprintO CoWorking Space'} />

          {/* Active Logged-In User Badge */}
          {currentUser && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-bold">
              {currentUser.role === 'super_admin' ? (
                <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              ) : (
                <User className="w-3.5 h-3.5 text-purple-600 shrink-0" />
              )}
              <span className="truncate max-w-[180px]">{currentUser.name}</span>
              <span className="px-1.5 py-0.2 text-[9px] bg-purple-900 text-amber-300 rounded-full font-mono">
                {currentUser.role === 'super_admin' ? 'المالك' : 'موظف'}
              </span>
            </div>
          )}
        </div>

        {/* Sync Status & Quick Actions */}
        <div className="flex items-center flex-wrap gap-2.5 w-full sm:w-auto justify-end">
          
          {/* Google Sheets Status Badge */}
          <button
            onClick={onOpenSheetsStudio}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              config.status === 'connected'
                ? 'bg-emerald-500/10 text-emerald-700 border-emerald-300 hover:bg-emerald-500/20'
                : 'bg-rose-500/10 text-rose-700 border-rose-300 hover:bg-rose-500/20'
            }`}
            title="انقر لفتح إعدادات وسكريبت جوجل شيت"
          >
            <Database className="w-3.5 h-3.5" />
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                config.status === 'connected' ? 'bg-emerald-400' : 'bg-rose-400'
              }`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${
                config.status === 'connected' ? 'bg-emerald-600' : 'bg-rose-600'
              }`}></span>
            </span>
            <span>
              {config.status === 'connected' ? 'ربط جوجل شيت نشط' : 'جوجل شيت غير متصل'}
            </span>
          </button>

          {/* Image Converter Tool Button */}
          <button
            onClick={onOpenImageConverter}
            className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-bold rounded-lg transition-all active:scale-95"
            title="رفع صورة وتحويلها إلى رابط"
          >
            <ImageIcon className="w-3.5 h-3.5 text-purple-700" />
            <span>رفع وتحويل صورة لرابط 🖼️</span>
          </button>

          {/* Sync Button */}
          <button
            onClick={onSyncNow}
            disabled={isSyncing}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-white hover:bg-purple-50 text-purple-950 border border-purple-200 text-xs font-bold rounded-lg transition-all active:scale-95 shadow-xs disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-purple-700 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'جاري المزامنة...' : 'رفع الداتا لـ Google Sheet'}</span>
          </button>

          {/* Client Web App Live Preview Button */}
          <button
            onClick={onOpenClientPreview}
            className="flex items-center gap-2 px-4 py-1.5 bg-amber-400 hover:bg-amber-500 text-purple-950 text-xs font-black rounded-lg shadow-sm transition-all active:scale-95"
          >
            <ExternalLink className="w-3.5 h-3.5 text-purple-950" />
            <span>معاينة موقع العميل</span>
          </button>

          {/* Logout Button */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold rounded-lg transition-all active:scale-95"
              title="تسجيل الخروج من لوحة الإدارة"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-600" />
              <span>خروج</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};

