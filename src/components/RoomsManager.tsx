import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  DoorOpen, 
  Users, 
  Clock, 
  Calendar, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  Eye,
  Building,
  Sparkles,
  DollarSign
} from 'lucide-react';
import { Room, RoomType, RoomStatus } from '../types';

interface RoomsManagerProps {
  rooms: Room[];
  onOpenAddModal: () => void;
  onOpenEditModal: (room: Room) => void;
  onDeleteRoom: (id: string, name: string) => void;
  onToggleRoomStatus: (id: string, newStatus: RoomStatus) => void;
}

export const RoomsManager: React.FC<RoomsManagerProps> = ({
  rooms,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteRoom,
  onToggleRoomStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const roomTypeLabels: Record<RoomType, string> = {
    meeting_room: 'قاعة اجتماعات',
    private_office: 'مكتب خاص VIP',
    shared_desk: 'مساحة عمل مشتركة',
    podcast_studio: 'استوديو بودكاست وصوت',
    event_space: 'قاعة فعاليات ومؤتمرات',
    training_hall: 'قاعة تدريب وندوات',
    executive_suite: 'جناح تنفيذي كبار المشتركين',
    quiet_booth: 'كابينة اتصال عازلة للصوت',
    creative_lounge: 'صالة عصف ذهني وإبداع',
    gaming_relax_room: 'غرفة ترفيه واستراحة',
    green_screen_studio: 'استوديو تصوير كروما وفيديو',
    outdoor_terrace_workspace: 'مساحة عمل بالتراس والرووف'
  };

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          room.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          room.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || room.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
              <DoorOpen className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">إدارة غرف الاجتماعات والمساحات</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            إضافة شكل غرفة جديد، تعديل الأسعار والسعة، وإدارة صلاحية التوفر والمسح مباشرة في جوجل شيت.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-200 active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة شكل غرفة جديد</span>
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="بحث باسم الغرفة أو الميزة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-9 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Type Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              selectedType === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            الكل ({rooms.length})
          </button>
          
          {Object.entries(roomTypeLabels).map(([type, label]) => {
            const count = rooms.filter(r => r.type === type).length;
            return (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedType === type
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

      </div>

      {/* Rooms Grid */}
      {filteredRooms.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl p-8 shadow-xs">
          <DoorOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">لا توجد غرف تطابق البحث</h3>
          <p className="text-xs text-slate-500 mt-1">جرب تغيير كلمة البحث أو اضغط على إضافة غرفة جديدة.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <div 
              key={room.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between group shadow-xs"
            >
              <div>
                {/* Image Header with Status Overlay */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img 
                    src={room.image} 
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  
                  {/* Type Badge */}
                  <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-md text-blue-700 text-[11px] font-bold rounded-full border border-blue-200 shadow-xs">
                    {roomTypeLabels[room.type] || room.type}
                  </span>

                  {/* Status Toggle Switch */}
                  <button
                    onClick={() => {
                      const nextStatus: RoomStatus = room.status === 'available' ? 'busy' : room.status === 'busy' ? 'maintenance' : 'available';
                      onToggleRoomStatus(room.id, nextStatus);
                    }}
                    className={`absolute bottom-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md flex items-center gap-1.5 transition-all border ${
                      room.status === 'available'
                        ? 'bg-emerald-500/90 text-white border-emerald-400 hover:bg-emerald-600'
                        : room.status === 'busy'
                        ? 'bg-rose-500/90 text-white border-rose-400 hover:bg-rose-600'
                        : 'bg-amber-500/90 text-white border-amber-400 hover:bg-amber-600'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${
                      room.status === 'available' ? 'bg-white animate-pulse' : 'bg-white'
                    }`}></span>
                    <span>
                      {room.status === 'available' ? 'متاح الآن' : room.status === 'busy' ? 'مشغول' : 'صيانة'}
                    </span>
                  </button>

                  {/* Room ID Badge */}
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono font-bold text-white bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-xs">
                    {room.id}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">{room.name}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {room.description}
                    </p>
                  </div>

                  {/* Capacity & Pricing Row */}
                  <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Users className="w-4 h-4 text-blue-600 shrink-0" />
                      <div>
                        <p className="text-[10px] text-slate-500">السعة الاستيعابية</p>
                        <p className="font-bold text-slate-900">{room.capacity} أفراد</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-slate-700 border-r border-slate-200 pr-2">
                      <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-[10px] text-slate-500">سعر الساعة</p>
                        <p className="font-bold text-blue-600">{room.hourlyPrice} EGP</p>
                      </div>
                    </div>
                  </div>

                  {/* Features Badges */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-slate-500">مميزات الغرفة:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {room.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-medium rounded-md border border-slate-200"
                        >
                          ✓ {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-slate-50/80 border-t border-slate-200 flex items-center justify-between gap-2">
                <button
                  onClick={() => onOpenEditModal(room)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 transition-all shadow-2xs"
                >
                  <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                  <span>تعديل التفاصيل</span>
                </button>

                <button
                  onClick={() => onDeleteRoom(room.id, room.name)}
                  className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg transition-all"
                  title="مسح الغرفة"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
