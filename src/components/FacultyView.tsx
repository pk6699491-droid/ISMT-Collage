import React, { useState } from 'react';
import { Search, Mail, Linkedin, GraduationCap, Building } from 'lucide-react';
import { Faculty } from '../types';

interface FacultyViewProps {
  faculty: Faculty[];
}

export default function FacultyView({ faculty }: FacultyViewProps) {
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const filteredFaculty = faculty.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                          f.qualification.toLowerCase().includes(search.toLowerCase()) ||
                          f.position.toLowerCase().includes(search.toLowerCase());
    const matchesDept = departmentFilter === 'all' || 
                        f.department.toLowerCase() === departmentFilter.toLowerCase();
    return matchesSearch && matchesDept;
  });

  // Extract unique departments
  const departments = ['all', ...Array.from(new Set(faculty.map(f => f.department)))];

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Academic Leadership</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display">
            Meet Our World-Class Faculty
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Highly experienced corporate mentors, researchers, and technical program managers helping you master current technology and management standards.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search faculty by name, qualification, role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setDepartmentFilter(dept)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap uppercase tracking-wider transition-all ${
                  departmentFilter.toLowerCase() === dept.toLowerCase()
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {dept === 'all' ? 'All Departments' : dept}
              </button>
            ))}
          </div>
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFaculty.length > 0 ? (
            filteredFaculty.map((member) => (
              <div 
                key={member.id} 
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/60 overflow-hidden shadow-sm flex flex-col group"
              >
                {/* Photo Header */}
                <div className="h-64 bg-slate-100 relative overflow-hidden shrink-0">
                  <img 
                    src={member.photoUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 bg-accent-500 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-sm">
                    {member.department}
                  </span>
                </div>

                {/* Body details */}
                <div className="p-6 flex flex-col flex-1 gap-3 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-primary-500 dark:text-accent-500 font-bold text-xs">{member.position}</p>
                  </div>

                  <div className="space-y-2 border-t border-slate-50 dark:border-slate-800/40 pt-3 flex-1">
                    <div className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
                      <GraduationCap className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>{member.qualification}</span>
                    </div>
                  </div>

                  {/* Action/Contact handles */}
                  <div className="pt-3 border-t border-slate-50 dark:border-slate-800/40 flex items-center justify-between">
                    <a 
                      href={`mailto:${member.email}`}
                      className="text-slate-400 hover:text-primary-500 flex items-center gap-1.5 transition-colors font-medium text-xs"
                    >
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span>Email</span>
                    </a>
                    {member.linkedin && (
                      <a 
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-accent-500 flex items-center gap-1.5 transition-colors font-medium text-xs"
                      >
                        <Linkedin className="w-4 h-4 text-slate-400" />
                        <span>LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500 text-center col-span-3 py-12">No faculty members found matching your search filters.</p>
          )}
        </div>

      </div>
    </div>
  );
}
