import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { DashboardOverview } from './components/DashboardOverview';
import { RoomsManager } from './components/RoomsManager';
import { CoursesManager } from './components/CoursesManager';
import { ServicesManager } from './components/ServicesManager';
import { VirtualOfficeManager } from './components/VirtualOfficeManager';
import { VirtualServicesManager } from './components/VirtualServicesManager';
import { GoogleSheetsStudio } from './components/GoogleSheetsStudio';
import { EmployeesManager } from './components/EmployeesManager';
import { EventsManager } from './components/EventsManager';
import { ReviewsManager } from './components/ReviewsManager';
import { ThemeSettingsManager } from './components/ThemeSettingsManager';
import { ClientPreviewModal } from './components/ClientPreviewModal';
import { ImageConverterModal } from './components/modals/ImageConverterModal';
import { LoginScreen } from './components/LoginScreen';

import { RoomModal } from './components/modals/RoomModal';
import { CourseModal } from './components/modals/CourseModal';
import { ServiceModal } from './components/modals/ServiceModal';
import { PackageModal } from './components/modals/PackageModal';
import { VirtualServiceModal } from './components/modals/VirtualServiceModal';
import { DeleteConfirmModal } from './components/modals/DeleteConfirmModal';

import { 
  SpintoData, 
  Room, 
  Course,
  Service, 
  VirtualOfficePackage, 
  VirtualService,
  PastEvent,
  ReviewsData,
  RoomStatus,
  UserAccount,
  UserRole,
  EmployeePermissions,
  AccountStatus,
  BrandingConfig
} from './types';
import { loadSpintoData, saveSpintoData, addSyncLog, pushDataToGoogleSheet, pullDataFromGoogleSheet, fetchServerData, saveServerData, registerStaffOnServer } from './lib/storage';
import { INITIAL_SPINTO_DATA } from './data/initialData';

export default function App() {
  const [data, setData] = useState<SpintoData>(loadSpintoData);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isClientPreviewOpen, setIsClientPreviewOpen] = useState(false);
  const [imageConverterOpen, setImageConverterOpen] = useState(false);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Auth & Current User state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('sprinto_admin_auth') === 'true';
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const savedUser = localStorage.getItem('sprinto_current_user');
      if (savedUser) {
        return JSON.parse(savedUser);
      }
    } catch (e) {
      console.error(e);
    }
    // Default to Super Admin
    return data.users?.find(u => u.role === 'super_admin') || null;
  });

  const handleLoginSuccessWithUser = (user: UserAccount) => {
    localStorage.setItem('sprinto_admin_auth', 'true');
    localStorage.setItem('sprinto_current_user', JSON.stringify(user));
    setCurrentUser(user);
    setIsAuthenticated(true);
    showToast(`مرحباً بك يا ${user.name}! تم تسجيل الدخول بنجاح`);
  };

  const handleLogout = () => {
    localStorage.removeItem('sprinto_admin_auth');
    localStorage.removeItem('sprinto_current_user');
    setIsAuthenticated(false);
    setCurrentUser(null);
    showToast('تم تسجيل الخروج بنجاح');
  };

  // Sync server data on mount and poll periodically
  useEffect(() => {
    const syncWithServer = async () => {
      const serverData = await fetchServerData();
      if (serverData) {
        setData((prev) => {
          // Use server users if present to ensure deletions are respected across sessions
          const serverUsers = serverData.users || [];
          const updatedUsers = serverUsers.length > 0 ? serverUsers : prev.users;

          const updated = {
            ...prev,
            ...serverData,
            users: updatedUsers,
            config: { ...prev.config, ...(serverData.config || {}) }
          };
          saveSpintoData(updated);
          return updated;
        });
      }
    };

    syncWithServer();
    const timer = setInterval(syncWithServer, 8000); // Poll for staff requests and updates
    return () => clearInterval(timer);
  }, []);

  // Check active user validity (auto logout if account was deleted or disabled)
  useEffect(() => {
    if (isAuthenticated && currentUser && currentUser.role !== 'super_admin') {
      const liveUser = (data.users || []).find(u => u.id === currentUser.id || u.email === currentUser.email);
      if (!liveUser) {
        // User was deleted
        handleLogout();
        showToast('❌ تم حذف حسابك من قِبل الأدمن الرئيسي.');
      } else if (liveUser.status === 'disabled' || liveUser.status === 'rejected') {
        // User was disabled
        handleLogout();
        showToast('❌ تم إيقاف حسابك من قِبل الأدمن الرئيسي.');
      } else if (liveUser.status === 'pending_approval') {
        handleLogout();
        showToast('⚠️ حسابك حالياً بانتظار موافقة الأدمن الرئيسي.');
      }
    }
  }, [data.users, isAuthenticated, currentUser]);

  // Modals state
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [packageModalOpen, setPackageModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<VirtualOfficePackage | null>(null);

  const [virtualServiceModalOpen, setVirtualServiceModalOpen] = useState(false);
  const [editingVirtualService, setEditingVirtualService] = useState<VirtualService | null>(null);

  // Delete Modal state
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    title: string;
    itemName: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    itemName: '',
    onConfirm: () => {}
  });

  const updateAndSaveData = (newData: SpintoData) => {
    setData(newData);
    saveSpintoData(newData);
    saveServerData(newData);
  };

  // STAFF & USER MANAGEMENT HANDLERS
  const handleApproveEmployee = (userId: string, permissions: EmployeePermissions) => {
    const updatedUsers = (data.users || []).map((u) => {
      if (u.id === userId) {
        return {
          ...u,
          status: 'approved' as AccountStatus,
          permissions,
          approvedBy: currentUser?.name || 'المالك الرئيسي',
          approvedAt: new Date().toISOString()
        };
      }
      return u;
    });

    updateAndSaveData({ ...data, users: updatedUsers });
    showToast('تم اعتماد حساب الموظف وتحديث صلاحياته بنجاح! 🎉');
  };

  const handleRejectEmployee = (userId: string) => {
    const updatedUsers = (data.users || []).map((u) => {
      if (u.id === userId) {
        return { ...u, status: 'rejected' as AccountStatus };
      }
      return u;
    });

    updateAndSaveData({ ...data, users: updatedUsers });
    showToast('تم رفض طلب الانضمام.');
  };

  const handleToggleUserStatus = (userId: string, status: AccountStatus) => {
    const updatedUsers = (data.users || []).map((u) => {
      if (u.id === userId) {
        return { ...u, status };
      }
      return u;
    });

    updateAndSaveData({ ...data, users: updatedUsers });
    showToast(`تم تغيير حالة الحساب إلى ${status === 'approved' ? 'مفعل' : 'معطل'}`);
  };

  const handleUpdateUserPermissions = (userId: string, permissions: EmployeePermissions) => {
    const updatedUsers = (data.users || []).map((u) => {
      if (u.id === userId) {
        return { ...u, permissions };
      }
      return u;
    });

    updateAndSaveData({ ...data, users: updatedUsers });
    showToast('تم تحديث صلاحيات الموظف بنجاح 💾');
  };

  const handleAddEmployeeDirectly = (newUser: Omit<UserAccount, 'id' | 'createdAt'>) => {
    const created: UserAccount = {
      ...newUser,
      id: `USR-EMP-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [created, ...(data.users || [])];
    updateAndSaveData({ ...data, users: updatedUsers });
    showToast(`تم إضافة الموظف "${created.name}" وتفعيله بنجاح`);
  };

  const handleDeleteUser = (userId: string) => {
    const targetUser = (data.users || []).find(u => u.id === userId);
    setDeleteModal({
      isOpen: true,
      title: 'حذف حساب موظف',
      itemName: targetUser?.name || 'هذا الحساب',
      onConfirm: () => {
        const updatedUsers = (data.users || []).filter(u => u.id !== userId);
        updateAndSaveData({ ...data, users: updatedUsers });
        setDeleteModal(prev => ({ ...prev, isOpen: false }));
        showToast('تم حذف حساب الموظف بنجاح');
      }
    });
  };

  const handlePasswordResetSuccess = (email: string, newPassword: string) => {
    const updatedUsers = (data.users || []).map((u) => {
      if (u.email.toLowerCase().trim() === email.toLowerCase().trim() || u.username === email) {
        return { ...u, password: newPassword };
      }
      return u;
    });

    updateAndSaveData({ ...data, users: updatedUsers });
    showToast('تم تحديث كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول بها.');
  };

  const handleRegisterStaffRequest = async (newUser: Omit<UserAccount, 'id' | 'createdAt'>) => {
    const created: UserAccount = {
      ...newUser,
      id: `USR-EMP-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [created, ...(data.users || [])];
    updateAndSaveData({ ...data, users: updatedUsers });

    // Send request to server backend
    await registerStaffOnServer({
      name: newUser.name,
      username: newUser.username,
      email: newUser.email,
      password: newUser.password,
      jobTitle: newUser.jobTitle,
      phone: newUser.phone
    }, data.config.webhookUrl);

    showToast('تم إرسال طلب التوظيف بنجاح! بانتظار موافقة الأدمن الرئيسي.');
  };

  // Sync to Google Sheet
  const handleSyncNow = async () => {
    setIsSyncing(true);
    const result = await pushDataToGoogleSheet(data);
    setIsSyncing(false);

    const updatedData = addSyncLog(data, {
      action: 'push',
      status: result.success ? 'success' : 'error',
      message: result.message,
      itemsCount: data.rooms.length + (data.courses?.length || 0) + data.services.length + data.virtualOffices.length + (data.virtualServices?.length || 0)
    });

    const finalData = {
      ...updatedData,
      config: {
        ...updatedData.config,
        lastSynced: new Date().toISOString(),
        status: result.success ? ('connected' as const) : ('error' as const)
      }
    };

    updateAndSaveData(finalData);
    showToast(result.message);
  };

  // Pull updates & passwords directly from Google Sheets
  const handlePullFromGoogleSheet = async () => {
    if (!data.config.webhookUrl) {
      showToast('⚠️ يرجى إدخال رابط Webhook أولاً من قسم استوديو جوجل شيت.');
      return;
    }

    setIsSyncing(true);
    const result = await pullDataFromGoogleSheet(data.config.webhookUrl);
    setIsSyncing(false);

    if (result.success && result.data) {
      const pulled = result.data;

      // Map users if returned from Google Sheet to ensure password changes are applied
      let updatedUsers = data.users;
      if (Array.isArray(pulled.users) && pulled.users.length > 0) {
        const parsedUsers: UserAccount[] = pulled.users.map((row: any) => {
          const email = row['البريد الإلكتروني'] || row.email || row.Email || '';
          const username = row['اسم المستخدم'] || row.username || row.Username || (email ? email.split('@')[0] : '');
          const password = row['كلمة السر (Password)'] || row['كلمة السر'] || row.password || row.Password || '';
          const name = row['اسم الموظف'] || row.name || row.Name || username;
          const id = row['الكود (ID)'] || row.id || row.ID || `USR-${Date.now()}`;
          const phone = row['رقم الهاتف'] || row.phone || '';
          const jobTitle = row['المسمى الوظيفي'] || row.jobTitle || '';
          const roleRaw = String(row['الدور (Role)'] || row.role || '');
          const isSuper = roleRaw.includes('المالك') || roleRaw.includes('super_admin') || email.toLowerCase().trim() === 'yousefelkassass1@gmail.com' || username === 'admin';
          const statusRaw = row['الحالة (Status)'] || row.status || 'approved';

          return {
            id,
            name,
            email,
            username,
            password: password || (isSuper ? 'sigma333' : '123456'),
            phone,
            jobTitle,
            role: (isSuper ? 'super_admin' : 'employee') as UserRole,
            status: statusRaw as AccountStatus,
            createdAt: row['تاريخ التسجيل'] || row.createdAt || new Date().toISOString(),
            approvedBy: row['معتمد بواسطة'] || row.approvedBy || 'المالك',
            permissions: {
              manageRooms: true,
              manageCourses: true,
              manageServices: true,
              manageVirtualOffices: isSuper,
              manageVirtualServices: isSuper,
              manageEvents: true,
              manageReviews: true,
              manageGoogleSheets: isSuper,
              viewClientCatalog: true
            }
          };
        }).filter(u => u.email || u.username);

        if (parsedUsers.length > 0) {
          updatedUsers = parsedUsers;
        }
      }

      const mergedData: SpintoData = {
        ...data,
        rooms: Array.isArray(pulled.rooms) && pulled.rooms.length > 0 ? pulled.rooms : data.rooms,
        courses: Array.isArray(pulled.courses) && pulled.courses.length > 0 ? pulled.courses : data.courses,
        services: Array.isArray(pulled.services) && pulled.services.length > 0 ? pulled.services : data.services,
        virtualOffices: Array.isArray(pulled.virtualOffices) && pulled.virtualOffices.length > 0 ? pulled.virtualOffices : data.virtualOffices,
        virtualServices: Array.isArray(pulled.virtualServices) && pulled.virtualServices.length > 0 ? pulled.virtualServices : data.virtualServices,
        events: Array.isArray(pulled.events) && pulled.events.length > 0 ? pulled.events : data.events,
        users: updatedUsers,
        config: {
          ...data.config,
          lastSynced: new Date().toISOString(),
          status: 'connected'
        }
      };

      const withLog = addSyncLog(mergedData, {
        action: 'pull',
        status: 'success',
        message: 'تم سحب البيانات وكلمات السر المحدثة من جوجل شيت بنجاح',
        itemsCount: updatedUsers.length
      });

      updateAndSaveData(withLog);
      showToast('تم سحب وتحديث كلمات السر والبيانات من Google Sheets بنجاح! 🎉');
    } else {
      showToast(result.message);
    }
  };

  // ROOMS Handlers
  const handleSaveRoom = (room: Room) => {
    const exists = data.rooms.some(r => r.id === room.id);
    let updatedRooms: Room[];
    if (exists) {
      updatedRooms = data.rooms.map(r => r.id === room.id ? room : r);
      showToast(`تم تعديل بيانات الغرفة "${room.name}" بنجاح`);
    } else {
      updatedRooms = [room, ...data.rooms];
      showToast(`تم إضافة الغرفة الجديدة "${room.name}" إلى القائمة`);
    }

    updateAndSaveData({ ...data, rooms: updatedRooms });
  };

  const handleDeleteRoom = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح غرفة أو مساحة من SprintO',
      itemName: name,
      onConfirm: () => {
        const updatedRooms = data.rooms.filter(r => r.id !== id);
        updateAndSaveData({ ...data, rooms: updatedRooms });
        showToast(`تم مسح الغرفة "${name}" بنجاح`);
      }
    });
  };

  const handleToggleRoomStatus = (id: string, newStatus: RoomStatus) => {
    const updatedRooms = data.rooms.map(r => r.id === id ? { ...r, status: newStatus } : r);
    updateAndSaveData({ ...data, rooms: updatedRooms });
    showToast(`تم تغيير حالة الغرفة إلى ${newStatus}`);
  };

  // COURSES Handlers
  const handleSaveCourse = (course: Course) => {
    const courses = data.courses || [];
    const exists = courses.some(c => c.id === course.id);
    let updatedCourses: Course[];
    if (exists) {
      updatedCourses = courses.map(c => c.id === course.id ? course : c);
      showToast(`تم تعديل الكورس "${course.title}" بنجاح`);
    } else {
      updatedCourses = [course, ...courses];
      showToast(`تم إضافة الكورس الجديد "${course.title}"`);
    }

    updateAndSaveData({ ...data, courses: updatedCourses });
  };

  const handleDeleteCourse = (id: string, title: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح كورس أو ورشة عمل',
      itemName: title,
      onConfirm: () => {
        const updatedCourses = (data.courses || []).filter(c => c.id !== id);
        updateAndSaveData({ ...data, courses: updatedCourses });
        showToast(`تم مسح الكورس "${title}" بنجاح`);
      }
    });
  };

  const handleToggleCourseStatus = (id: string) => {
    const updatedCourses = (data.courses || []).map(c => {
      if (c.id === id) {
        const nextStatus: Course['status'] = c.status === 'active' ? 'completed' : c.status === 'upcoming' ? 'active' : 'active';
        return { ...c, status: nextStatus };
      }
      return c;
    });
    updateAndSaveData({ ...data, courses: updatedCourses });
  };

  // SERVICES Handlers
  const handleSaveService = (service: Service) => {
    const exists = data.services.some(s => s.id === service.id);
    let updatedServices: Service[];
    if (exists) {
      updatedServices = data.services.map(s => s.id === service.id ? service : s);
      showToast(`تم تعديل الخدمة "${service.name}"`);
    } else {
      updatedServices = [...data.services, service];
      showToast(`تم إضافة الخدمة الجديدة "${service.name}"`);
    }

    updateAndSaveData({ ...data, services: updatedServices });
  };

  const handleDeleteService = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح خدمة من SprintO',
      itemName: name,
      onConfirm: () => {
        const updatedServices = data.services.filter(s => s.id !== id);
        updateAndSaveData({ ...data, services: updatedServices });
        showToast(`تم مسح الخدمة "${name}"`);
      }
    });
  };

  const handleToggleServiceStatus = (id: string) => {
    const updatedServices = data.services.map(s => 
      s.id === id ? { ...s, status: (s.status === 'active' ? 'inactive' : 'active') as 'active' | 'inactive' } : s
    );
    updateAndSaveData({ ...data, services: updatedServices });
  };

  // PACKAGES Handlers
  const handleSavePackage = (pkg: VirtualOfficePackage) => {
    const exists = data.virtualOffices.some(v => v.id === pkg.id);
    let updatedPackages: VirtualOfficePackage[];
    if (exists) {
      updatedPackages = data.virtualOffices.map(v => v.id === pkg.id ? pkg : v);
      showToast(`تم تعديل باقة "${pkg.name}"`);
    } else {
      updatedPackages = [...data.virtualOffices, pkg];
      showToast(`تم إضافة الباقة الجديدة "${pkg.name}"`);
    }

    updateAndSaveData({ ...data, virtualOffices: updatedPackages });
  };

  const handleDeletePackage = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح باقة مكتب افتراضي',
      itemName: name,
      onConfirm: () => {
        const updatedPackages = data.virtualOffices.filter(v => v.id !== id);
        updateAndSaveData({ ...data, virtualOffices: updatedPackages });
        showToast(`تم مسح الباقة "${name}"`);
      }
    });
  };

  const handleTogglePopularPackage = (id: string) => {
    const updatedPackages = data.virtualOffices.map(v => 
      v.id === id ? { ...v, isPopular: !v.isPopular } : v
    );
    updateAndSaveData({ ...data, virtualOffices: updatedPackages });
  };

  // VIRTUAL SERVICES Handlers
  const handleSaveVirtualService = (service: VirtualService) => {
    const virtualServices = data.virtualServices || [];
    const exists = virtualServices.some(vs => vs.id === service.id);
    let updatedVs: VirtualService[];
    if (exists) {
      updatedVs = virtualServices.map(vs => vs.id === service.id ? service : vs);
      showToast(`تم تعديل الخدمة الافتراضية "${service.name}"`);
    } else {
      updatedVs = [service, ...virtualServices];
      showToast(`تم إضافة الخدمة الافتراضية الجديدة "${service.name}"`);
    }

    updateAndSaveData({ ...data, virtualServices: updatedVs });
  };

  const handleDeleteVirtualService = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح خدمة افتراضية',
      itemName: name,
      onConfirm: () => {
        const updatedVs = (data.virtualServices || []).filter(vs => vs.id !== id);
        updateAndSaveData({ ...data, virtualServices: updatedVs });
        showToast(`تم مسح الخدمة الافتراضية "${name}"`);
      }
    });
  };

  const handleToggleVirtualServiceStatus = (id: string) => {
    const updatedVs = (data.virtualServices || []).map(vs => 
      vs.id === id ? { ...vs, status: (vs.status === 'active' ? 'inactive' : 'active') as 'active' | 'inactive' } : vs
    );
    updateAndSaveData({ ...data, virtualServices: updatedVs });
  };

  // EVENTS Handlers
  const handleAddEvent = (newEvent: Omit<PastEvent, 'id' | 'updatedAt'>) => {
    const created: PastEvent = {
      ...newEvent,
      id: `EVT-${Date.now().toString().slice(-4)}`,
      updatedAt: new Date().toISOString()
    };
    const updatedEvents = [created, ...(data.events || [])];
    updateAndSaveData({ ...data, events: updatedEvents });
    showToast(`تم إضافة الفعالية والألبوم "${created.title}" بنجاح 📸`);
  };

  const handleUpdateEvent = (updatedEvt: PastEvent) => {
    const eventsList = data.events || [];
    const updatedEvents = eventsList.map(e => e.id === updatedEvt.id ? updatedEvt : e);
    updateAndSaveData({ ...data, events: updatedEvents });
    showToast(`تم تحديث بيانات فعالية "${updatedEvt.title}" بنجاح 💾`);
  };

  const handleDeleteEvent = (id: string) => {
    const updatedEvents = (data.events || []).filter(e => e.id !== id);
    updateAndSaveData({ ...data, events: updatedEvents });
    showToast('تم حذف الفعالية من المعرض بنجاح');
  };

  // REVIEWS Handler
  const handleUpdateReviews = (newReviews: ReviewsData) => {
    updateAndSaveData({ ...data, reviews: newReviews });
    showToast('تم تحديث آراء وتقييمات العملاء بنجاح ⭐');
  };

  // BRANDING & THEME Handlers (Per-User Appearance Settings)
  const activeBranding: BrandingConfig = React.useMemo(() => {
    if (currentUser) {
      const liveUser = (data.users || []).find(u => u.id === currentUser.id || u.email === currentUser.email || u.username === currentUser.username);
      const userBranding = liveUser?.branding || currentUser.branding || data.userThemes?.[currentUser.id] || data.userThemes?.[currentUser.username];
      if (userBranding) {
        return {
          ...(data.branding || INITIAL_SPINTO_DATA.branding!),
          ...userBranding
        };
      }
    }
    return data.branding || INITIAL_SPINTO_DATA.branding!;
  }, [currentUser, data.users, data.branding, data.userThemes]);

  const handleSaveBranding = (updatedBranding: BrandingConfig) => {
    const stampedBranding: BrandingConfig = {
      ...updatedBranding,
      updatedAt: new Date().toISOString()
    };

    let updatedUsers = data.users || [];
    let updatedUserThemes = { ...(data.userThemes || {}) };

    if (currentUser) {
      const updatedUser = { ...currentUser, branding: stampedBranding };
      setCurrentUser(updatedUser);
      localStorage.setItem('sprinto_current_user', JSON.stringify(updatedUser));

      updatedUsers = updatedUsers.map(u => 
        (u.id === currentUser.id || u.email === currentUser.email || u.username === currentUser.username)
          ? { ...u, branding: stampedBranding }
          : u
      );

      updatedUserThemes[currentUser.id] = stampedBranding;
      if (currentUser.username) {
        updatedUserThemes[currentUser.username] = stampedBranding;
      }
    }

    const finalData: SpintoData = {
      ...data,
      branding: stampedBranding,
      users: updatedUsers,
      userThemes: updatedUserThemes
    };

    updateAndSaveData(finalData);
    showToast('تم حفظ وتطبيق المظهر وإعدادات الشكل الخاصة بك وتدوينها في جوجل شيت! 🎨');

    // Immediate push to Google Sheets
    pushDataToGoogleSheet(finalData);
  };

  const handleResetBranding = () => {
    const defaultBranding = INITIAL_SPINTO_DATA.branding;
    if (defaultBranding) {
      let updatedUsers = data.users || [];
      let updatedUserThemes = { ...(data.userThemes || {}) };

      if (currentUser) {
        const updatedUser = { ...currentUser, branding: defaultBranding };
        setCurrentUser(updatedUser);
        localStorage.setItem('sprinto_current_user', JSON.stringify(updatedUser));

        updatedUsers = updatedUsers.map(u => 
          (u.id === currentUser.id || u.email === currentUser.email || u.username === currentUser.username)
            ? { ...u, branding: defaultBranding }
            : u
        );

        updatedUserThemes[currentUser.id] = defaultBranding;
        if (currentUser.username) {
          updatedUserThemes[currentUser.username] = defaultBranding;
        }
      }

      const finalData: SpintoData = {
        ...data,
        branding: defaultBranding,
        users: updatedUsers,
        userThemes: updatedUserThemes
      };

      updateAndSaveData(finalData);
      showToast('تم إعادة ضبط المظهر إلى لوجو وألوان SprintO الأصلية 🏁');
      pushDataToGoogleSheet(finalData);
    }
  };

  // Calculate pending employee approval requests
  const pendingUsersCount = (data.users || []).filter(u => u.status === 'pending_approval' && u.role !== 'super_admin').length;

  // Font and theme helper functions
  const getFontFamilyCss = (fontFamily?: string) => {
    switch (fontFamily) {
      case 'cairo':
        return "'Cairo', sans-serif";
      case 'alexandria':
        return "'Alexandria', sans-serif";
      case 'tajawal':
        return "'Tajawal', sans-serif";
      case 'system':
        return "system-ui, -apple-system, sans-serif";
      default:
        return "'Cairo', 'Alexandria', sans-serif";
    }
  };

  const getSurfaceBgClass = (surfaceTone?: string) => {
    switch (surfaceTone) {
      case 'light':
        return "bg-slate-50 text-slate-800";
      case 'warm':
        return "bg-amber-50/50 text-stone-900";
      case 'slate':
        return "bg-slate-100 text-slate-900";
      case 'dark':
        return "bg-slate-950 text-slate-100";
      case 'purple_luxury':
        return "bg-purple-950 text-purple-100";
      default:
        return "bg-slate-50 text-slate-800";
    }
  };

  // If user is not authenticated
  if (!isAuthenticated) {
    return (
      <div style={{ fontFamily: getFontFamilyCss(activeBranding.fontFamily) }}>
        <LoginScreen
          users={data.users || []}
          onLoginSuccessWithUser={handleLoginSuccessWithUser}
          onOpenClientPreview={() => setIsClientPreviewOpen(true)}
          onRequestStaffRegister={handleRegisterStaffRequest}
          logoUrl={activeBranding.logoUrl}
          branding={activeBranding}
        />
        <ClientPreviewModal
          data={data}
          isOpen={isClientPreviewOpen}
          onClose={() => setIsClientPreviewOpen(false)}
        />
      </div>
    );
  }

  return (
    <div 
      dir="rtl" 
      style={{ fontFamily: getFontFamilyCss(activeBranding.fontFamily) }}
      className={`min-h-screen ${getSurfaceBgClass(activeBranding.surfaceTone)} antialiased flex flex-col selection:bg-purple-600 selection:text-white transition-colors duration-300`}
    >
      
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-white border border-purple-200 text-purple-950 px-5 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
          <span>✨ {toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        config={data.config}
        currentUser={currentUser}
        branding={activeBranding}
        onSyncNow={handleSyncNow}
        isSyncing={isSyncing}
        onOpenClientPreview={() => setIsClientPreviewOpen(true)}
        onOpenSheetsStudio={() => setActiveTab('sheets_studio')}
        onOpenImageConverter={() => setImageConverterOpen(true)}
        onLogout={handleLogout}
      />

      {/* Workspace Body */}
      <div className="flex-1 flex flex-col lg:flex-row">
        
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          branding={activeBranding}
          counts={{
            rooms: data.rooms.length,
            courses: (data.courses || []).length,
            services: data.services.length,
            virtualOffices: data.virtualOffices.length,
            virtualServices: (data.virtualServices || []).length,
            events: (data.events || []).length,
            reviews: ((data.reviews?.whatsapp.length || 0) + (data.reviews?.direct.length || 0)),
            pendingUsers: pendingUsersCount
          }}
          onOpenClientPreview={() => setIsClientPreviewOpen(true)}
        />

        {/* Dynamic View Content */}
        <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              data={data}
              onNavigate={setActiveTab}
              onOpenAddRoom={() => { setEditingRoom(null); setRoomModalOpen(true); }}
              onOpenAddCourse={() => { setEditingCourse(null); setCourseModalOpen(true); }}
              onOpenAddService={() => { setEditingService(null); setServiceModalOpen(true); }}
              onOpenAddPackage={() => { setEditingPackage(null); setPackageModalOpen(true); }}
              onOpenAddVirtualService={() => { setEditingVirtualService(null); setVirtualServiceModalOpen(true); }}
              onSyncNow={handleSyncNow}
              isSyncing={isSyncing}
            />
          )}

          {activeTab === 'employees' && (
            <EmployeesManager
              users={data.users || []}
              currentUser={currentUser}
              onApproveEmployee={handleApproveEmployee}
              onRejectEmployee={handleRejectEmployee}
              onToggleStatus={handleToggleUserStatus}
              onUpdatePermissions={handleUpdateUserPermissions}
              onAddEmployee={handleAddEmployeeDirectly}
              onDeleteUser={handleDeleteUser}
            />
          )}

          {activeTab === 'rooms' && (
            <RoomsManager
              rooms={data.rooms}
              onOpenAddModal={() => { setEditingRoom(null); setRoomModalOpen(true); }}
              onOpenEditModal={(room) => { setEditingRoom(room); setRoomModalOpen(true); }}
              onDeleteRoom={handleDeleteRoom}
              onToggleRoomStatus={handleToggleRoomStatus}
            />
          )}

          {activeTab === 'courses' && (
            <CoursesManager
              courses={data.courses || []}
              onOpenAddModal={() => { setEditingCourse(null); setCourseModalOpen(true); }}
              onOpenEditModal={(course) => { setEditingCourse(course); setCourseModalOpen(true); }}
              onDeleteCourse={handleDeleteCourse}
              onToggleStatus={handleToggleCourseStatus}
            />
          )}

          {activeTab === 'services' && (
            <ServicesManager
              services={data.services}
              onOpenAddModal={() => { setEditingService(null); setServiceModalOpen(true); }}
              onOpenEditModal={(service) => { setEditingService(service); setServiceModalOpen(true); }}
              onDeleteService={handleDeleteService}
              onToggleStatus={handleToggleServiceStatus}
            />
          )}

          {activeTab === 'virtual_office' && (
            <VirtualOfficeManager
              packages={data.virtualOffices}
              onOpenAddModal={() => { setEditingPackage(null); setPackageModalOpen(true); }}
              onOpenEditModal={(pkg) => { setEditingPackage(pkg); setPackageModalOpen(true); }}
              onDeletePackage={handleDeletePackage}
              onTogglePopular={handleTogglePopularPackage}
            />
          )}

          {activeTab === 'virtual_services' && (
            <VirtualServicesManager
              virtualServices={data.virtualServices || []}
              onOpenAddModal={() => { setEditingVirtualService(null); setVirtualServiceModalOpen(true); }}
              onOpenEditModal={(vs) => { setEditingVirtualService(vs); setVirtualServiceModalOpen(true); }}
              onDeleteService={handleDeleteVirtualService}
              onToggleStatus={handleToggleVirtualServiceStatus}
            />
          )}

          {activeTab === 'events' && (
            <EventsManager
              events={data.events || []}
              onAddEvent={handleAddEvent}
              onUpdateEvent={handleUpdateEvent}
              onDeleteEvent={handleDeleteEvent}
              canEdit={currentUser?.role === 'super_admin' || currentUser?.permissions?.manageEvents !== false}
            />
          )}

          {activeTab === 'reviews' && (
            <ReviewsManager
              reviews={data.reviews || { whatsapp: [], direct: [] }}
              onUpdateReviews={handleUpdateReviews}
              canEdit={currentUser?.role === 'super_admin' || currentUser?.permissions?.manageReviews !== false}
            />
          )}

          {activeTab === 'theme_branding' && (
            <ThemeSettingsManager
              branding={activeBranding}
              onSaveBranding={handleSaveBranding}
              onResetBranding={handleResetBranding}
              onOpenClientPreview={() => setIsClientPreviewOpen(true)}
            />
          )}

          {activeTab === 'sheets_studio' && (
            <GoogleSheetsStudio
              config={data.config}
              onUpdateConfig={(newCfg) => updateAndSaveData({ ...data, config: { ...data.config, ...newCfg } })}
              logs={data.logs}
              onSyncNow={handleSyncNow}
              onPullFromSheet={handlePullFromGoogleSheet}
              isSyncing={isSyncing}
              currentUser={currentUser}
            />
          )}
        </main>

      </div>

      {/* Modals */}
      <RoomModal
        isOpen={roomModalOpen}
        onClose={() => setRoomModalOpen(false)}
        onSave={handleSaveRoom}
        initialRoom={editingRoom}
      />

      <CourseModal
        isOpen={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        onSave={handleSaveCourse}
        initialCourse={editingCourse}
      />

      <ServiceModal
        isOpen={serviceModalOpen}
        onClose={() => setServiceModalOpen(false)}
        onSave={handleSaveService}
        initialService={editingService}
      />

      <PackageModal
        isOpen={packageModalOpen}
        onClose={() => setPackageModalOpen(false)}
        onSave={handleSavePackage}
        initialPackage={editingPackage}
      />

      <VirtualServiceModal
        isOpen={virtualServiceModalOpen}
        onClose={() => setVirtualServiceModalOpen(false)}
        onSave={handleSaveVirtualService}
        initialService={editingVirtualService}
      />

      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal(prev => ({ ...prev, isOpen: false }))}
        onConfirm={deleteModal.onConfirm}
        title={deleteModal.title}
        itemName={deleteModal.itemName}
      />

      <ClientPreviewModal
        data={data}
        isOpen={isClientPreviewOpen}
        onClose={() => setIsClientPreviewOpen(false)}
      />

      <ImageConverterModal
        isOpen={imageConverterOpen}
        onClose={() => setImageConverterOpen(false)}
      />

    </div>
  );
}

