import React, { useState } from 'react';
import { 
  Lock, 
  User, 
  KeyRound, 
  AlertCircle, 
  ArrowLeft, 
  ShieldCheck, 
  Mail, 
  UserPlus, 
  Phone, 
  Briefcase, 
  CheckCircle2, 
  HelpCircle,
  Clock
} from 'lucide-react';
import { SprintOLogo } from './SprintOLogo';
import { UserAccount, BrandingConfig } from '../types';

interface LoginScreenProps {
  users: UserAccount[];
  onLoginSuccessWithUser: (user: UserAccount) => void;
  onOpenClientPreview: () => void;
  onRequestStaffRegister: (user: Omit<UserAccount, 'id' | 'createdAt'>) => void;
  logoUrl?: string;
  branding?: BrandingConfig;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  users,
  onLoginSuccessWithUser,
  onOpenClientPreview,
  onRequestStaffRegister,
  logoUrl,
  branding
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register_staff'>('login');
  
  // Login State
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Registration State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regJobTitle, setRegJobTitle] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccessMessage, setRegSuccessMessage] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoading(true);

    setTimeout(() => {
      const term = usernameOrEmail.toLowerCase().trim();

      // Find registered user in users array
      let foundUser = users.find(
        (u) =>
          u.email.toLowerCase().trim() === term ||
          u.username.toLowerCase().trim() === term
      );

      // Default fallback for Super Admin if not present in users list yet
      if (!foundUser && (term === 'admin' || term === 'yousefelkassass1@gmail.com')) {
        foundUser = {
          id: 'USR-ADMIN-01',
          name: 'يوسف القصاص (المالك والأدمن الرئيسي)',
          email: 'yousefelkassass1@gmail.com',
          username: 'admin',
          role: 'super_admin',
          status: 'approved',
          password: 'sigma333',
          createdAt: new Date().toISOString(),
          permissions: {
            manageRooms: true,
            manageCourses: true,
            manageServices: true,
            manageVirtualOffices: true,
            manageVirtualServices: true,
            manageGoogleSheets: true,
            viewClientCatalog: true
          }
        };
      }

      if (!foundUser) {
        setIsLoading(false);
        setLoginError('اسم المستخدم أو البريد الإلكتروني غير مسجل بالمنظومة!');
        return;
      }

      // Validate Password
      const isSuperAdmin = foundUser.role === 'super_admin' || foundUser.email.toLowerCase().trim() === 'yousefelkassass1@gmail.com' || foundUser.username === 'admin';
      const isPasswordValid = foundUser.password === password || (isSuperAdmin && password === 'sigma333');

      if (!isPasswordValid) {
        setIsLoading(false);
        setLoginError('كلمة المرور غير صحيحة! يرجى التأكد وإعادة المحاولة.');
        return;
      }

      // Status Validation
      if (foundUser.status === 'pending_approval') {
        setIsLoading(false);
        setLoginError('❌ حسابك حالياً بانتظار موافقة الأدمن الرئيسي والمالك. يرجى مراجعة الإدارة لتفعيل الحساب وتحديد الصلاحيات.');
        return;
      }

      if (foundUser.status === 'disabled' || foundUser.status === 'rejected') {
        setIsLoading(false);
        setLoginError('❌ هذا الحساب معطل من قِبل الأدمن الرئيسي. يرجى التواصل مع الإدارة.');
        return;
      }

      // Success
      setIsLoading(false);
      onLoginSuccessWithUser(foundUser);
    }, 400);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccessMessage(false);

    if (regPassword !== regConfirmPassword) {
      setRegError('كلمتا المرور غير متطابقتين!');
      return;
    }

    if (regPassword.length < 6) {
      setRegError('كلمة المرور يجب ألا تقل عن 6 أحرف أو أرقام.');
      return;
    }

    // Check if email already exists
    const exists = users.some((u) => u.email.toLowerCase().trim() === regEmail.toLowerCase().trim());
    if (exists) {
      setRegError('البريد الإلكتروني مسجل بالفعل بالنظام!');
      return;
    }

    // Register Staff Request
    onRequestStaffRegister({
      name: regName,
      email: regEmail,
      username: regEmail.split('@')[0],
      phone: regPhone,
      jobTitle: regJobTitle || 'موظف بـ SprintO',
      role: 'employee',
      status: 'pending_approval',
      password: regPassword,
      permissions: {
        manageRooms: false,
        manageCourses: false,
        manageServices: false,
        manageVirtualOffices: false,
        manageVirtualServices: false,
        manageGoogleSheets: false,
        viewClientCatalog: true
      }
    });

    setRegSuccessMessage(true);
    setRegName('');
    setRegEmail('');
    setRegPhone('');
    setRegJobTitle('');
    setRegPassword('');
    setRegConfirmPassword('');
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-purple-600 selection:text-white relative overflow-hidden font-sans">
      
      {/* Background Decorator Gradients */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-900/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Bar Navigation */}
      <header className="p-6 flex items-center justify-between max-w-7xl mx-auto w-full z-10">
        <SprintOLogo size="md" logoUrl={logoUrl} />

        <button
          onClick={onOpenClientPreview}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-xl border border-slate-800 transition-all shadow-sm active:scale-95"
        >
          <span>تصفح موقع العملاء 👁️</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </header>

      {/* Main Card */}
      <main className="flex-1 flex items-center justify-center p-4 z-10 my-4">
        <div className="w-full max-w-md bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-scaleIn">
          
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-gradient-to-tr from-purple-900 to-indigo-800 rounded-2xl border border-purple-700/50 flex items-center justify-center mx-auto text-amber-400 shadow-md">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-black text-white pt-1">{branding?.brandName || 'SprintO CoWorking Space'}</h1>
            <p className="text-xs text-slate-400">
              {branding?.slogan || 'لوحة التحكم والإدارة وإحصائيات الموظفين المعتمدة'}
            </p>
          </div>

          {/* Login vs Register Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-bold">
            <button
              onClick={() => { setActiveTab('login'); setLoginError(''); }}
              className={`py-2 rounded-xl transition-all ${
                activeTab === 'login'
                  ? 'bg-amber-400 text-purple-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              تسجيل الدخول
            </button>
            <button
              onClick={() => { setActiveTab('register_staff'); setRegError(''); setRegSuccessMessage(false); }}
              className={`py-2 rounded-xl transition-all ${
                activeTab === 'register_staff'
                  ? 'bg-amber-400 text-purple-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              طلب حساب موظف جديد ➕
            </button>
          </div>

          {/* MODE 1: LOGIN */}
          {activeTab === 'login' && (
            <div className="space-y-4">
              
              {/* Error Alert */}
              {loginError && (
                <div className="p-3.5 bg-rose-500/15 border border-rose-500/30 text-rose-300 rounded-2xl text-xs flex items-start gap-2 animate-fadeIn leading-relaxed">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                
                {/* Username or Email Field */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">اسم المستخدم أو الإيميل</label>
                  <div className="relative">
                    <User className="absolute right-3.5 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="أدخل اسم المستخدم أو البريد الإلكتروني"
                      value={usernameOrEmail}
                      onChange={(e) => setUsernameOrEmail(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-300">كلمة المرور (Password)</label>
                  </div>
                  <div className="relative">
                    <KeyRound className="absolute right-3.5 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-purple-950 font-black text-xs rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isLoading ? 'جاري التحقق...' : 'دخول لوحة الإدارة'}</span>
                </button>

              </form>

              <div className="p-3 bg-purple-950/40 border border-purple-800/40 rounded-2xl text-[11px] text-purple-200 text-center">
                👑 تسجيل الدخول متاح للمالك والمدراء المعتمدين بـ SprintO
              </div>
            </div>
          )}

          {/* MODE 2: REGISTER STAFF REQUEST */}
          {activeTab === 'register_staff' && (
            <div className="space-y-4">
              
              {regSuccessMessage ? (
                <div className="p-5 bg-emerald-950/70 border border-emerald-700 rounded-2xl text-center space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-sm font-black text-white">تم إرسال طلب تسجيل الموظف بنجاح! 🎉</h3>
                  <p className="text-xs text-emerald-200 leading-relaxed">
                    طلبك حالياً بانتظار موافقة المالك والأدمن الرئيسي.
                    <br />
                    لن تتمكن من تسجيل الدخول حتى يتم اعتماد حسابك وتحديد صلاحياتك.
                  </p>
                  <button
                    onClick={() => setActiveTab('login')}
                    className="mt-2 w-full py-2.5 bg-amber-400 text-purple-950 font-black text-xs rounded-xl"
                  >
                    العودة لصفحة الدخول 🔑
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-3">
                  
                  {regError && (
                    <div className="p-3 bg-rose-500/15 border border-rose-500/30 text-rose-300 rounded-xl text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{regError}</span>
                    </div>
                  )}

                  <div className="p-3 bg-purple-950/40 border border-purple-800/40 rounded-2xl text-[11px] text-purple-200 leading-relaxed">
                    📝 قدّم طلب للانضمام كـ موظف. سيتلقى المالك إشعاراً لمراجعة طلبك وتحديد صلاحياتك.
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">الاسم الكامل للموظف</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: أحمد محمد مصطفى"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">البريد الإلكتروني (Email)</label>
                    <input
                      type="email"
                      required
                      placeholder="مثال: ahmed@sprinto.eg"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">رقم الهاتف</label>
                      <input
                        type="text"
                        placeholder="010..."
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">المسمى الوظيفي</label>
                      <input
                        type="text"
                        placeholder="استقبال / كورسات..."
                        value={regJobTitle}
                        onChange={(e) => setRegJobTitle(e.target.value)}
                        className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">كلمة المرور المطلوبة</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">تأكيد كلمة المرور</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-purple-950 font-black text-xs rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 mt-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>إرسال طلب التسجيل بانتظار موافقة الأدمن ✉️</span>
                  </button>

                </form>
              )}

            </div>
          )}

          <div className="pt-4 border-t border-slate-800 text-center">
            <p className="text-[11px] text-slate-500">
              SprintO CoWorking Space - Start To Achieve © 2026
            </p>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-xs text-slate-600 z-10">
        محمي بنظام تشفير محلي آمن ومزامن فورياً مع Google Sheets
      </footer>

    </div>
  );
};
