import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  ShieldAlert, 
  ShieldCheck, 
  CheckCircle, 
  XCircle, 
  Sliders, 
  Plus, 
  Mail, 
  Phone, 
  Briefcase, 
  Trash2, 
  Search, 
  Filter, 
  Crown, 
  Lock, 
  Check, 
  AlertCircle 
} from 'lucide-react';
import { UserAccount, EmployeePermissions, AccountStatus } from '../types';

interface EmployeesManagerProps {
  users: UserAccount[];
  currentUser: UserAccount | null;
  onApproveEmployee: (userId: string, permissions: EmployeePermissions) => void;
  onRejectEmployee: (userId: string) => void;
  onToggleStatus: (userId: string, status: AccountStatus) => void;
  onUpdatePermissions: (userId: string, permissions: EmployeePermissions) => void;
  onAddEmployee: (user: Omit<UserAccount, 'id' | 'createdAt'>) => void;
  onDeleteUser: (userId: string) => void;
}

export const EmployeesManager: React.FC<EmployeesManagerProps> = ({
  users,
  currentUser,
  onApproveEmployee,
  onRejectEmployee,
  onToggleStatus,
  onUpdatePermissions,
  onAddEmployee,
  onDeleteUser
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'approved' | 'disabled'>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Permission Edit Modal State
  const [selectedUserForPermissions, setSelectedUserForPermissions] = useState<UserAccount | null>(null);
  const [editingPermissions, setEditingPermissions] = useState<EmployeePermissions>({
    manageRooms: true,
    manageCourses: true,
    manageServices: true,
    manageVirtualOffices: false,
    manageVirtualServices: false,
    manageGoogleSheets: false,
    viewClientCatalog: true
  });

  // Add Employee Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpEmail, setNewEmpEmail] = useState('');
  const [newEmpPhone, setNewEmpPhone] = useState('');
  const [newEmpJob, setNewEmpJob] = useState('');
  const [newEmpUsername, setNewEmpUsername] = useState('');
  const [newEmpPassword, setNewEmpPassword] = useState('');
  const [addError, setAddError] = useState('');

  const isOwner = currentUser?.email === 'yousefelkassass1@gmail.com' || currentUser?.role === 'super_admin';

  // Stats
  const pendingUsers = users.filter(u => u.status === 'pending_approval' && u.role !== 'super_admin');
  const approvedUsers = users.filter(u => u.status === 'approved' && u.role !== 'super_admin');
  const disabledUsers = users.filter(u => (u.status === 'disabled' || u.status === 'rejected') && u.role !== 'super_admin');
  const superAdmin = users.find(u => u.role === 'super_admin');

  // Filtered List
  const filteredUsers = users.filter(u => {
    if (u.role === 'super_admin') return false; // Show Super Admin separately in top hero card
    
    const matchesSearch = 
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.jobTitle && u.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;

    if (activeFilter === 'pending') return u.status === 'pending_approval';
    if (activeFilter === 'approved') return u.status === 'approved';
    if (activeFilter === 'disabled') return u.status === 'disabled' || u.status === 'rejected';
    return true;
  });

  const handleOpenApproveModal = (user: UserAccount) => {
    setSelectedUserForPermissions(user);
    setEditingPermissions({ ...user.permissions });
  };

  const handleSavePermissions = () => {
    if (!selectedUserForPermissions) return;
    
    if (selectedUserForPermissions.status === 'pending_approval') {
      onApproveEmployee(selectedUserForPermissions.id, editingPermissions);
    } else {
      onUpdatePermissions(selectedUserForPermissions.id, editingPermissions);
    }
    
    setSelectedUserForPermissions(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError('');

    if (!newEmpName || !newEmpEmail || !newEmpPassword) {
      setAddError('يرجى ملء كافة الحقول الأساسية.');
      return;
    }

    if (users.some(u => u.email.toLowerCase().trim() === newEmpEmail.toLowerCase().trim())) {
      setAddError('هذا البريد الإلكتروني مستخدم بالفعل.');
      return;
    }

    onAddEmployee({
      name: newEmpName,
      email: newEmpEmail,
      username: newEmpUsername || newEmpEmail.split('@')[0],
      phone: newEmpPhone,
      jobTitle: newEmpJob || 'موظف استقبال وتنسيق',
      role: 'employee',
      status: 'approved',
      password: newEmpPassword,
      approvedBy: currentUser?.email || 'yousefelkassass1@gmail.com',
      approvedAt: new Date().toISOString(),
      permissions: {
        manageRooms: true,
        manageCourses: true,
        manageServices: true,
        manageVirtualOffices: false,
        manageVirtualServices: false,
        manageGoogleSheets: false,
        viewClientCatalog: true
      }
    });

    setIsAddModalOpen(false);
    setNewEmpName('');
    setNewEmpEmail('');
    setNewEmpPhone('');
    setNewEmpJob('');
    setNewEmpUsername('');
    setNewEmpPassword('');
  };

  return (
    <div dir="rtl" className="space-y-6 font-sans">
      
      {/* Top Banner: Master Admin Privileges Notice */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white shadow-lg border border-purple-800/80 relative overflow-hidden space-y-4">
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-400 text-purple-950 flex items-center justify-center font-black shadow-lg shrink-0">
              <Crown className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-white">إدارة فريق العمل والموظفين (Staff Management)</h2>
                <span className="px-3 py-0.5 text-xs font-bold bg-amber-400 text-purple-950 rounded-full">
                  المالك والأدمن الرئيسي
                </span>
              </div>
              <p className="text-xs text-purple-200 mt-1 max-w-2xl leading-relaxed">
                حساب الأدمن الرئيسي والمالك هو الحساب المخول الوحيد بالموافقة على طلبات الموظفين وتخصيص صلاحياتهم قبل السماح لهم بالدخول للوحة التحكم.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-3 bg-amber-400 hover:bg-amber-300 text-purple-950 font-black text-xs rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة موظف جديد مباشرة ➕</span>
          </button>
        </div>

        {/* Password Management Direct Note */}
        <div className="p-3.5 bg-amber-400/15 border border-amber-400/30 rounded-2xl text-xs text-amber-200 flex items-start gap-2.5 leading-relaxed">
          <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-amber-300 block mb-0.5">🔐 نظام إدارة كلمات السر عبر Google Sheets:</span>
            كلمة السر لكل مستخدم أو مالك مسجلة بجانب اسمه في شيت "Employees" على Google Sheets. إذا رغب المالك بتغيير كلمة السر لنفسه أو لأي موظف، يتم التعديل مباشرة داخل عمود كلمة السر في جوجل شيت بدون استخدام الويب، ثم الضغط على "سحب ومزامنة البيانات" ليتم اعتماد كلمة السر الجديدة فوراً.
          </div>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Owner Card */}
        <div className="p-4 bg-white border border-purple-200 rounded-2xl shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center font-bold">
            <Crown className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500">المالك والأدمن الرئيسي</span>
            <p className="text-xs font-black text-purple-950 text-right">
              المالك الرئيسي (SprintO)
            </p>
          </div>
        </div>

        {/* Pending Requests Stats */}
        <button
          onClick={() => setActiveFilter('pending')}
          className={`p-4 rounded-2xl border transition-all text-right flex items-center justify-between ${
            activeFilter === 'pending'
              ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-400/30'
              : 'bg-white border-slate-200 hover:border-amber-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500">طلبات الموافقة المعلقة</span>
              <p className="text-lg font-black text-amber-900">{pendingUsers.length} طلبات</p>
            </div>
          </div>
          {pendingUsers.length > 0 && (
            <span className="w-3 h-3 bg-amber-500 rounded-full animate-ping"></span>
          )}
        </button>

        {/* Approved Employees Stats */}
        <button
          onClick={() => setActiveFilter('approved')}
          className={`p-4 rounded-2xl border transition-all text-right flex items-center justify-between ${
            activeFilter === 'approved'
              ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400/30'
              : 'bg-white border-slate-200 hover:border-emerald-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500">الموظفين المفعلين</span>
              <p className="text-lg font-black text-emerald-900">{approvedUsers.length} موظفاً</p>
            </div>
          </div>
        </button>

        {/* Disabled/Rejected Stats */}
        <button
          onClick={() => setActiveFilter('disabled')}
          className={`p-4 rounded-2xl border transition-all text-right flex items-center justify-between ${
            activeFilter === 'disabled'
              ? 'bg-rose-50 border-rose-300 ring-2 ring-rose-400/30'
              : 'bg-white border-slate-200 hover:border-rose-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center font-bold">
              <UserX className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500">حسابات معطلة / مرفوضة</span>
              <p className="text-lg font-black text-rose-900">{disabledUsers.length} حسابات</p>
            </div>
          </div>
        </button>

      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Status Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setActiveFilter('pending')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeFilter === 'pending'
                ? 'bg-amber-400 text-purple-950 shadow-md font-black'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>طلبات موافقة معلقة ({pendingUsers.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('approved')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeFilter === 'approved'
                ? 'bg-purple-900 text-white shadow-md font-black'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>الموظفون المعتمدون ({approvedUsers.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('disabled')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
              activeFilter === 'disabled'
                ? 'bg-rose-900 text-white shadow-md font-black'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <UserX className="w-3.5 h-3.5" />
            <span>معطلين أو مرفوضين ({disabledUsers.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeFilter === 'all'
                ? 'bg-slate-900 text-white shadow-md font-black'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            عرض الكل
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="absolute right-3.5 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="بحث باسم الموظف أو الإيميل..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-purple-600"
          />
        </div>

      </div>

      {/* Employees Grid List */}
      {filteredUsers.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-3xl space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Users className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-700">لا يوجد موظفين في هذا القسم حالياً</h4>
          <p className="text-xs text-slate-500">
            {activeFilter === 'pending'
              ? 'ممتاز! لا يوجد أي طلبات تسجيل معلقة بانتظار الموافقة حالياً.'
              : 'يمكنك إضافة موظف جديد بالضغط على زر "إضافة موظف جديد مباشرة".'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className={`p-5 rounded-3xl border transition-all shadow-sm space-y-4 relative ${
                user.status === 'pending_approval'
                  ? 'bg-amber-50/80 border-amber-300 ring-1 ring-amber-400/20'
                  : user.status === 'approved'
                  ? 'bg-white border-slate-200 hover:border-purple-300'
                  : 'bg-slate-50 border-slate-300 opacity-85'
              }`}
            >
              {/* Employee Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 shadow-sm ${
                    user.status === 'pending_approval'
                      ? 'bg-amber-400 text-purple-950'
                      : user.status === 'approved'
                      ? 'bg-purple-900 text-amber-400'
                      : 'bg-slate-300 text-slate-700'
                  }`}>
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">{user.name}</h3>
                    <p className="text-xs font-bold text-purple-700">{user.jobTitle || 'موظف بـ SprintO'}</p>
                    <span className="text-[11px] text-slate-500 font-mono dir-ltr inline-block mt-0.5">{user.email}</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div>
                  {user.status === 'pending_approval' && (
                    <span className="px-3 py-1 bg-amber-400 text-purple-950 font-black text-[10px] rounded-full flex items-center gap-1 shadow-xs animate-pulse">
                      <Clock className="w-3 h-3" />
                      بانتظار موافقة الأدمن
                    </span>
                  )}
                  {user.status === 'approved' && (
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      مفعل ومُعتمد
                    </span>
                  )}
                  {(user.status === 'disabled' || user.status === 'rejected') && (
                    <span className="px-3 py-1 bg-rose-100 text-rose-800 font-bold text-[10px] rounded-full flex items-center gap-1">
                      <XCircle className="w-3 h-3 text-rose-600" />
                      حساب معطل
                    </span>
                  )}
                </div>
              </div>

              {/* Contact Info & Metadata */}
              <div className="p-3 bg-slate-100/70 rounded-2xl text-xs space-y-1.5 text-slate-600">
                {user.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>الهاتف: <strong className="text-slate-800">{user.phone}</strong></span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>تاريخ الطلب: <strong className="text-slate-800">{new Date(user.createdAt).toLocaleDateString('ar-EG')}</strong></span>
                </div>
                {user.approvedBy && (
                  <div className="flex items-center gap-2 text-[11px] text-emerald-700 pt-1 border-t border-slate-200">
                    <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>تمت الموافقة من قِبل: <strong>{user.approvedBy}</strong></span>
                  </div>
                )}
              </div>

              {/* Permissions Preview Badges */}
              <div>
                <span className="text-[10px] font-bold text-slate-500 block mb-1.5">صلاحيات الوصول الممنوحة:</span>
                <div className="flex flex-wrap gap-1.5">
                  {user.permissions?.manageRooms && (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-900 rounded-lg text-[10px] font-bold">
                      غرف القاعات
                    </span>
                  )}
                  {user.permissions?.manageCourses && (
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-900 rounded-lg text-[10px] font-bold">
                      الكورسات والتدريب
                    </span>
                  )}
                  {user.permissions?.manageServices && (
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-900 rounded-lg text-[10px] font-bold">
                      الخدمات والضيافة
                    </span>
                  )}
                  {user.permissions?.manageVirtualOffices && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-900 rounded-lg text-[10px] font-bold">
                      المكاتب الافتراضية
                    </span>
                  )}
                  {user.permissions?.manageGoogleSheets && (
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-lg text-[10px] font-bold">
                      استوديو جوجل شيت
                    </span>
                  )}
                  {!Object.values(user.permissions || {}).some(Boolean) && (
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded-lg text-[10px]">
                      لا توجد صلاحيات مخصصة بعد
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons for Super Admin */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                
                {user.status === 'pending_approval' ? (
                  <div className="flex items-center gap-2 w-full">
                    <button
                      onClick={() => handleOpenApproveModal(user)}
                      className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>قبول وتحديد الصلاحيات 🟢</span>
                    </button>
                    <button
                      onClick={() => onRejectEmployee(user.id)}
                      className="px-3 py-2 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs rounded-xl transition-all"
                    >
                      رفض 🔴
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full">
                    <button
                      onClick={() => handleOpenApproveModal(user)}
                      className="px-3 py-1.5 bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold text-xs rounded-xl flex items-center gap-1"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>تعديل الصلاحيات</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {user.status === 'approved' ? (
                        <button
                          onClick={() => onToggleStatus(user.id, 'disabled')}
                          className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs rounded-xl"
                        >
                          إيقاف مؤقت ⏸
                        </button>
                      ) : (
                        <button
                          onClick={() => onToggleStatus(user.id, 'approved')}
                          className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-xs rounded-xl"
                        >
                          إعادة تفعيل ▶
                        </button>
                      )}

                      <button
                        onClick={() => onDeleteUser(user.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="حذف الحساب نهائياً"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

              </div>

            </div>
          ))}
        </div>
      )}

      {/* Permissions Modal */}
      {selectedUserForPermissions && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-6 dir-rtl">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-black text-white">
                  {selectedUserForPermissions.status === 'pending_approval' ? 'قبول الموظف وتحديد الصلاحيات' : 'تعديل صلاحيات الموظف'}
                </h3>
                <p className="text-xs text-slate-400">
                  الموظف: <strong className="text-amber-400">{selectedUserForPermissions.name}</strong> ({selectedUserForPermissions.email})
                </p>
              </div>
              <button
                onClick={() => setSelectedUserForPermissions(null)}
                className="text-slate-500 hover:text-white text-xs px-2.5 py-1 bg-slate-800 rounded-lg"
              >
                إغلاق ✖
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              
              <label className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer hover:border-purple-600 transition-all">
                <div>
                  <span className="text-xs font-bold text-white block">إدارة القاعات وغرف الاجتماعات</span>
                  <span className="text-[11px] text-slate-400">السماح بإضافة وتعديل وحذف القاعات والغرف</span>
                </div>
                <input
                  type="checkbox"
                  checked={editingPermissions.manageRooms}
                  onChange={(e) => setEditingPermissions({ ...editingPermissions, manageRooms: e.target.checked })}
                  className="w-5 h-5 accent-amber-400 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer hover:border-purple-600 transition-all">
                <div>
                  <span className="text-xs font-bold text-white block">إدارة الكورسات والورش التدريبية</span>
                  <span className="text-[11px] text-slate-400">السماح بإضافة دورات جديدة وتحديد المحاضرين والأسعار</span>
                </div>
                <input
                  type="checkbox"
                  checked={editingPermissions.manageCourses}
                  onChange={(e) => setEditingPermissions({ ...editingPermissions, manageCourses: e.target.checked })}
                  className="w-5 h-5 accent-amber-400 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer hover:border-purple-600 transition-all">
                <div>
                  <span className="text-xs font-bold text-white block">إدارة الخدمات المرفقية والضيافة</span>
                  <span className="text-[11px] text-slate-400">السماح بتعديل قوائم المشروبات والإنترنت والطباعة</span>
                </div>
                <input
                  type="checkbox"
                  checked={editingPermissions.manageServices}
                  onChange={(e) => setEditingPermissions({ ...editingPermissions, manageServices: e.target.checked })}
                  className="w-5 h-5 accent-amber-400 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer hover:border-purple-600 transition-all">
                <div>
                  <span className="text-xs font-bold text-white block">إدارة المكاتب الافتراضية والخدمات الرقمية</span>
                  <span className="text-[11px] text-slate-400">السماح بإدارة باقات التأسيس والعناوين التجارية</span>
                </div>
                <input
                  type="checkbox"
                  checked={editingPermissions.manageVirtualOffices}
                  onChange={(e) => setEditingPermissions({ ...editingPermissions, manageVirtualOffices: e.target.checked })}
                  className="w-5 h-5 accent-amber-400 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer hover:border-purple-600 transition-all">
                <div>
                  <span className="text-xs font-bold text-white block">الوصول لربط Google Sheets والمزامنة</span>
                  <span className="text-[11px] text-slate-400">السماح بإعادة مزامنة وسحب/نشر البيانات مع الشيت</span>
                </div>
                <input
                  type="checkbox"
                  checked={editingPermissions.manageGoogleSheets}
                  onChange={(e) => setEditingPermissions({ ...editingPermissions, manageGoogleSheets: e.target.checked })}
                  className="w-5 h-5 accent-amber-400 rounded cursor-pointer"
                />
              </label>

            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedUserForPermissions(null)}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleSavePermissions}
                className="px-6 py-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl shadow-lg"
              >
                حفظ وتفعيل الصلاحيات 💾
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add Employee Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl text-slate-100 space-y-6 dir-rtl">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-base font-black text-white">إضافة موظف جديد مباشرة إلى SprintO</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-500 hover:text-white text-xs px-2.5 py-1 bg-slate-800 rounded-lg"
              >
                إغلاق ✖
              </button>
            </div>

            {addError && (
              <div className="p-3 bg-rose-500/15 border border-rose-500/30 text-rose-300 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{addError}</span>
              </div>
            )}

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">الاسم الكامل للموظف</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: أحمد مصطفى"
                  value={newEmpName}
                  onChange={(e) => setNewEmpName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">البريد الإلكتروني (Email)</label>
                <input
                  type="email"
                  required
                  placeholder="مثال: ahmed@sprinto.eg"
                  value={newEmpEmail}
                  onChange={(e) => setNewEmpEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">الوظيفة / القسم</label>
                  <input
                    type="text"
                    placeholder="مثال: منسق فعاليات"
                    value={newEmpJob}
                    onChange={(e) => setNewEmpJob(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">رقم الهاتف</label>
                  <input
                    type="text"
                    placeholder="010..."
                    value={newEmpPhone}
                    onChange={(e) => setNewEmpPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">كلمة المرور للوظف</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={newEmpPassword}
                  onChange={(e) => setNewEmpPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl shadow-lg"
                >
                  إضافة الموظف وتفعيله ➕
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
