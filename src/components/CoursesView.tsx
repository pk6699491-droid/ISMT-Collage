import React, { useState } from 'react';
import { Search, Filter, BookOpen, Clock, Briefcase, HelpCircle, ArrowRight, BookOpenCheck, ChevronRight } from 'lucide-react';
import { Course } from '../types';

interface CoursesViewProps {
  courses: Course[];
  onNavigate: (view: string) => void;
}

export default function CoursesView({ courses, onNavigate }: CoursesViewProps) {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Filter courses
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(search.toLowerCase()) || 
                          course.code.toLowerCase().includes(search.toLowerCase()) ||
                          course.description.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = levelFilter === 'all' || 
                         (levelFilter === 'undergraduate' && course.level.toLowerCase().includes('bachelor')) ||
                         (levelFilter === 'postgraduate' && course.level.toLowerCase().includes('postgraduate'));

    return matchesSearch && matchesLevel;
  });

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Our Academic Catalog</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display">
            Find the Perfect Career Path
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            British business and tech qualifications engineered to address current operational demands. Combine concepts with active labs.
          </p>
        </div>

        {/* Filter bar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, modules, codes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
            <button
              onClick={() => setLevelFilter('all')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                levelFilter === 'all'
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              All Levels
            </button>
            <button
              onClick={() => setLevelFilter('undergraduate')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                levelFilter === 'undergraduate'
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              Undergraduate (Bachelors)
            </button>
            <button
              onClick={() => setLevelFilter('postgraduate')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                levelFilter === 'postgraduate'
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              Postgraduate (MBA)
            </button>
          </div>
        </div>

        {/* Main courses grid / detail layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Courses List */}
          <div className={`${selectedCourse ? 'lg:col-span-6' : 'lg:col-span-12'} grid grid-cols-1 md:grid-cols-2 gap-8`}>
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className={`bg-white dark:bg-slate-900 rounded-2xl border overflow-hidden shadow-sm hover:shadow-md hover:border-accent-500/20 transition-all flex flex-col group cursor-pointer ${
                    selectedCourse?.id === course.id ? 'ring-2 ring-accent-500' : 'border-slate-100 dark:border-slate-800/60'
                  }`}
                >
                  <div className="h-44 relative bg-slate-100 overflow-hidden shrink-0">
                    <img
                      src={course.imageUrl}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 bg-primary-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {course.level}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1 gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-primary-50 dark:bg-slate-800 text-primary-500 dark:text-accent-500 px-2 py-0.5 rounded uppercase">
                        {course.code}
                      </span>
                      <span className="text-[11px] text-slate-400 font-semibold">{course.duration}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug font-display">
                      {course.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                      {course.description.substring(0, 110)}...
                    </p>
                    <div className="pt-3 border-t border-slate-50 dark:border-slate-800/40 mt-1 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400">Click to view details</span>
                      <ChevronRight className="w-4 h-4 text-primary-500" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 col-span-2">
                <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-500">No courses match your search criteria.</p>
              </div>
            )}
          </div>

          {/* Course Details Overlay Pane */}
          {selectedCourse && (
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-lg space-y-6 sticky top-24 animate-fade-in">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-accent-500 uppercase tracking-widest block font-display">
                    {selectedCourse.code} • {selectedCourse.level}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display leading-snug">
                    {selectedCourse.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="p-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedCourse.description}
              </p>

              {/* Core Modules List */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <BookOpenCheck className="w-4 h-4 text-primary-500" />
                  Key Modules Included
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                  {selectedCourse.modules.map((mod, i) => (
                    <div key={i} className="flex items-start gap-2 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-slate-100/30">
                      <span className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 shrink-0" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Opportunities */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-accent-500" />
                  Career Opportunities
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCourse.careerOpportunities.map((op, i) => (
                    <span
                      key={i}
                      className="bg-primary-50 dark:bg-slate-800 text-primary-500 dark:text-accent-500 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg"
                    >
                      {op}
                    </span>
                  ))}
                </div>
              </div>

              {/* Apply/Actions Call to Action */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-3.5">
                <button
                  onClick={() => onNavigate('admissions')}
                  className="w-full sm:w-auto px-6 py-3 bg-accent-500 hover:bg-accent-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5"
                >
                  Apply Online for This Program
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-[11px] text-slate-400">Duration: {selectedCourse.duration}</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
