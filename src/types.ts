export type RoomType = 
  | 'meeting_room' 
  | 'private_office' 
  | 'shared_desk' 
  | 'podcast_studio' 
  | 'event_space'
  | 'training_hall'
  | 'executive_suite'
  | 'quiet_booth'
  | 'creative_lounge'
  | 'gaming_relax_room'
  | 'green_screen_studio'
  | 'outdoor_terrace_workspace';
export type RoomStatus = 'available' | 'busy' | 'maintenance';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  image: string;
  capacity: number;
  hourlyPrice: number;
  dailyPrice: number;
  features: string[];
  description: string;
  status: RoomStatus;
  updatedAt: string;
}

export type ServiceCategory = 'hospitality' | 'tech' | 'admin' | 'events' | 'perks';
export type ServiceBilling = 'free' | 'hourly' | 'daily' | 'monthly' | 'per_use';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  icon: string;
  price: number;
  billingType: ServiceBilling;
  description: string;
  includedInPackages: boolean;
  status: 'active' | 'inactive';
  updatedAt: string;
}

export interface VirtualOfficePackage {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  badge?: string;
  features: string[];
  status: 'active' | 'archived';
  isPopular?: boolean;
  updatedAt: string;
}

export type CourseCategory = 'tech' | 'business' | 'marketing' | 'design' | 'soft_skills';

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  price: number;
  duration: string;
  startDate: string;
  maxSeats: number;
  features: string[];
  description: string;
  image?: string;
  status: 'upcoming' | 'active' | 'completed';
  updatedAt: string;
}

export type VirtualServiceCategory = 'legal' | 'accounting' | 'digital_address' | 'it_support' | 'design_marketing' | 'call_center';

export interface VirtualService {
  id: string;
  name: string;
  category: VirtualServiceCategory;
  price: number;
  billingType: 'monthly' | 'yearly' | 'per_project' | 'per_use';
  features: string[];
  description: string;
  status: 'active' | 'inactive';
  updatedAt: string;
}

export interface GoogleSheetConfig {
  spreadsheetId: string;
  webhookUrl: string;
  lastSynced: string | null;
  autoSync: boolean;
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
  apiKey?: string;
}

export interface SyncLog {
  id: string;
  timestamp: string;
  action: 'push' | 'pull' | 'auto_sync' | 'format';
  status: 'success' | 'error' | 'info';
  message: string;
  itemsCount: number;
}

export type UserRole = 'super_admin' | 'employee';
export type AccountStatus = 'approved' | 'pending_approval' | 'rejected' | 'disabled';

export interface EmployeePermissions {
  manageRooms: boolean;
  manageCourses: boolean;
  manageServices: boolean;
  manageVirtualOffices: boolean;
  manageVirtualServices: boolean;
  manageEvents: boolean;
  manageReviews?: boolean;
  manageGoogleSheets: boolean;
  viewClientCatalog: boolean;
}

export interface WhatsAppReview {
  id: string;
  clientName?: string;
  title: string;
  image: string;
  date: string;
  featured?: boolean;
}

export interface DirectReview {
  id: string;
  clientName: string;
  clientRoleOrCompany?: string;
  serviceUsed?: string;
  rating: number; // 1 to 5
  text: string;
  avatarUrl?: string;
  date: string;
  featured?: boolean;
}

export interface ReviewsData {
  whatsapp: WhatsAppReview[];
  direct: DirectReview[];
}

export interface PastEvent {
  id: string;
  title: string;
  date: string;
  location?: string;
  category: string;
  description: string;
  attendeesCount?: number;
  images: string[];
  organizer?: string;
  status: 'published' | 'archived';
  updatedAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  username: string;
  phone?: string;
  jobTitle?: string;
  role: UserRole;
  status: AccountStatus;
  password: string;
  createdAt: string;
  lastLogin?: string;
  approvedBy?: string;
  approvedAt?: string;
  permissions: EmployeePermissions;
  branding?: BrandingConfig;
}

export interface PasswordResetOTP {
  id: string;
  email: string;
  code: string;
  createdAt: string;
  expiresAt: string;
  isUsed: boolean;
}

export interface BrandingConfig {
  logoUrl: string;
  brandName: string;
  slogan: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  surfaceTone: 'light' | 'warm' | 'slate' | 'dark' | 'purple_luxury';
  fontFamily: 'cairo' | 'alexandria' | 'tajawal' | 'system';
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  headerBg: 'white' | 'dark' | 'brand';
  sidebarBg: 'dark' | 'brand' | 'light';
  showAnnouncementBanner: boolean;
  announcementText?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  locationAddress?: string;
  updatedAt?: string;
}

export interface SpintoData {
  rooms: Room[];
  courses: Course[];
  services: Service[];
  virtualOffices: VirtualOfficePackage[];
  virtualServices: VirtualService[];
  events: PastEvent[];
  reviews?: ReviewsData;
  users: UserAccount[];
  passwordResetOTPs: PasswordResetOTP[];
  config: GoogleSheetConfig;
  logs: SyncLog[];
  branding?: BrandingConfig;
  userThemes?: Record<string, BrandingConfig>;
}

