import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  GraduationCap, 
  Calendar, 
  Clock, 
  Users, 
  Trash2, 
  Edit3, 
  Check, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { Course, CourseCategory } from '../types';

interface CoursesManagerProps {
  courses: Course[];
  onOpenAddModal: () => void;
  onOpenEditModal: (course: Course) => void;
  onDeleteCourse: (id: string, title: string) => void;
  onToggleStatus: (id: string) => void;
}

export const CoursesManager: React.FC<CoursesManagerProps> = ({
  courses,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteCourse,
  onToggleStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categoryLabels: Record<CourseCategory, string> = {
    tech: 'البرمجة والتقنية',
    business: 'إدارة وتطوير الأعمال',
    marketing: 'التسويق الرقمي',
    design: 'التصميم والهوية البصرية',
    soft_skills: 'المهارات الشخصية والقيادة'
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-50 text-purple-700 rounded-xl border border-purple-100">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">إدارة الكورسات والورش التدريبية</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            إضافة دورات جديدة، تعديل المحاضرين، الأسعار والمواعيد لمساحة العمل SprintO ومزامنتها فوراً.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-purple-950 hover:bg-purple-900 text-white font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>إضافة كورس / ورشة جديدة</span>
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="بحث باسم الكورس أو المحاضر..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-9 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-purple-600"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-purple-950 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            الكل ({courses.length})
          </button>
          
          {Object.entries(categoryLabels).map(([catKey, label]) => {
            const count = courses.filter(c => c.category === catKey).length;
            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === catKey
                    ? 'bg-purple-950 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Courses Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-white border border-slate-200 rounded-2xl p-6">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-600">لا توجد كورسات مطابقة للبحث</p>
            <p className="text-xs text-slate-400 mt-1">قم بإضافة كورس جديد أو تغيير خيارات البحث</p>
          </div>
        ) : (
          filteredCourses.map((course) => (
            <div 
              key={course.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Course Image Header */}
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img 
                    src={course.image || 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800'} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-purple-950/90 text-amber-300 backdrop-blur-md text-[10px] font-bold rounded-lg border border-purple-800">
                      {categoryLabels[course.category] || course.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border backdrop-blur-md ${
                      course.status === 'active'
                        ? 'bg-emerald-900/90 text-emerald-200 border-emerald-700'
                        : course.status === 'upcoming'
                        ? 'bg-amber-900/90 text-amber-200 border-amber-700'
                        : 'bg-slate-900/90 text-slate-300 border-slate-700'
                    }`}>
                      {course.status === 'active' ? 'جاري حالياً 🟢' : course.status === 'upcoming' ? 'قادم قريباً ⏳' : 'مكتمل 🏁'}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono text-[10px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100">
                      #{course.id}
                    </span>
                    <span className="font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                      {course.price.toLocaleString()} EGP
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-purple-700 shrink-0" />
                      <span className="font-medium text-slate-900">{course.instructor}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-purple-900">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        بداية: {course.startDate}
                      </span>
                    </div>
                  </div>

                  {/* Features list preview */}
                  {course.features && course.features.length > 0 && (
                    <div className="space-y-1 pt-1">
                      {course.features.slice(0, 2).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Actions Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onToggleStatus(course.id)}
                  className="text-[11px] font-bold text-slate-600 hover:text-purple-900 transition-colors"
                >
                  تغيير الحالة ↺
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenEditModal(course)}
                    className="p-2 bg-white hover:bg-slate-100 text-purple-900 border border-slate-200 rounded-lg transition-all shadow-2xs"
                    title="تعديل الكورس"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteCourse(course.id, course.title)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg transition-all"
                    title="حذف الكورس"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};
