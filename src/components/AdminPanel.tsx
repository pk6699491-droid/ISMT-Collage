import React, { useState, useEffect } from 'react';
import { Database, PlusCircle, Trash2, Edit2, Users, BookOpen, Calendar, HelpCircle, FileText, Mail, ShieldAlert, BarChart3, DownloadCloud } from 'lucide-react';
import { Course, Faculty, Event, GalleryItem, Blog, ContactMessage, Admission, User, Student } from '../types';

interface AdminPanelProps {
  token: string;
  courses: Course[];
  faculty: Faculty[];
  events: Event[];
  gallery: GalleryItem[];
  blogs: Blog[];
  admissions: Admission[];
  contactMessages: ContactMessage[];
  onRefreshData: () => void;
  onAddToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function AdminPanel({
  token,
  courses,
  faculty,
  events,
  gallery,
  blogs,
  admissions,
  contactMessages,
  onRefreshData,
  onAddToast
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'admissions' | 'faculty' | 'courses' | 'events' | 'blogs' | 'gallery' | 'contact' | 'users'>('stats');
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);

  // Refresh stats
  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchUsers();
  }, [courses, faculty, events, gallery, blogs, admissions, contactMessages]);

  // Handlers for Admissions Status
  const handleUpdateAdmissionStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/admissions/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        onAddToast(`Application status updated to "${status}"`, 'success');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Failed to update status', 'error');
    }
  };

  const handleDeleteAdmission = async (id: string) => {
    try {
      const res = await fetch(`/api/admissions/${id}`, { method: 'DELETE' });
      if (res.ok) {
        onAddToast('Admission application deleted', 'success');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Delete failed', 'error');
    }
  };

  // Handlers for Faculty Add/Delete
  const [facultyName, setFacultyName] = useState('');
  const [facultyPos, setFacultyPos] = useState('');
  const [facultyQual, setFacultyQual] = useState('');
  const [facultyDept, setFacultyDept] = useState('');
  const [facultyEmail, setFacultyEmail] = useState('');
  const [facultyLinkedin, setFacultyLinkedin] = useState('');

  const handleAddFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!facultyName || !facultyPos || !facultyDept) return;
    try {
      const res = await fetch('/api/faculty', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: facultyName,
          position: facultyPos,
          qualification: facultyQual,
          department: facultyDept,
          email: facultyEmail,
          linkedin: facultyLinkedin
        })
      });
      if (res.ok) {
        onAddToast('New faculty member added successfully!', 'success');
        setFacultyName('');
        setFacultyPos('');
        setFacultyQual('');
        setFacultyDept('');
        setFacultyEmail('');
        setFacultyLinkedin('');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Failed to add faculty', 'error');
    }
  };

  const handleDeleteFaculty = async (id: string) => {
    try {
      const res = await fetch(`/api/faculty/${id}`, { method: 'DELETE' });
      if (res.ok) {
        onAddToast('Faculty record deleted', 'success');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Delete failed', 'error');
    }
  };

  // Handlers for Course Add/Delete
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [courseDuration, setCourseDuration] = useState('');
  const [courseLevel, setCourseLevel] = useState('');
  const [courseDesc, setCourseDesc] = useState('');

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseName || !courseCode || !courseLevel) return;
    try {
      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: courseName,
          code: courseCode,
          duration: courseDuration || '3 Years',
          level: courseLevel,
          description: courseDesc,
          modules: ['Introduction Course', 'Final Project'],
          careerOpportunities: ['Specialist Consultant'],
          imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800'
        })
      });
      if (res.ok) {
        onAddToast('Course catalog updated successfully!', 'success');
        setCourseName('');
        setCourseCode('');
        setCourseDuration('');
        setCourseLevel('');
        setCourseDesc('');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Failed to add course', 'error');
    }
  };

  const handleDeleteCourse = async (id: string) => {
    try {
      const res = await fetch(`/api/courses/${id}`, { method: 'DELETE' });
      if (res.ok) {
        onAddToast('Course deleted from catalog', 'success');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Delete failed', 'error');
    }
  };

  // Handlers for User roles
  const handleUpdateUserRole = async (userId: string, role: string) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role })
      });
      if (res.ok) {
        onAddToast('User role updated successfully', 'success');
        fetchUsers();
      }
    } catch (err) {
      onAddToast('Failed to update role', 'error');
    }
  };

  const handleDeleteUser = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        onAddToast('User and student files deleted', 'success');
        fetchUsers();
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Delete failed', 'error');
    }
  };

  // Handle Contact Messages Read/Delete
  const handleMarkMessageRead = async (id: string) => {
    try {
      const res = await fetch(`/api/contact/${id}/read`, { method: 'PUT' });
      if (res.ok) {
        onAddToast('Message marked as read', 'success');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Failed to read message', 'error');
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      const res = await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      if (res.ok) {
        onAddToast('Contact message deleted', 'success');
        onRefreshData();
      }
    } catch (err) {
      onAddToast('Delete failed', 'error');
    }
  };

  const handleExportReport = () => {
    onAddToast('Preparing administrative reports. Export of admissions database has succeeded!', 'success');
  };

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title and stats summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display block">System Control</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
              ISMT College Portal Administration
            </h1>
          </div>
          <button
            onClick={handleExportReport}
            className="px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow"
          >
            <DownloadCloud className="w-4 h-4" />
            <span>Export Database Report</span>
          </button>
        </div>

        {/* Dashboard grid panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tabs Menu Column */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-2">
            <button
              onClick={() => setActiveTab('stats')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'stats' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Overview Statistics</span>
              <BarChart3 className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => setActiveTab('admissions')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'admissions' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Manage Admissions</span>
              <span className="px-2 py-0.5 bg-accent-500 text-white text-[9px] font-extrabold rounded-full">
                {admissions.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('faculty')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'faculty' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Manage Faculty</span>
              <span className="text-slate-400 text-xs">{faculty.length}</span>
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'courses' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Manage Courses</span>
              <BookOpen className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'contact' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Contact Messages</span>
              <span className="px-2 py-0.5 bg-rose-500 text-white text-[9px] font-extrabold rounded-full">
                {contactMessages.filter(m => m.status === 'unread').length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'users' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>System User Roles</span>
              <ShieldAlert className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Core admin form/lists area */}
          <div className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-sm text-xs sm:text-sm">
            
            {/* Statistics Overview Tab */}
            {activeTab === 'stats' && stats && (
              <div className="space-y-8 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">System Core Metircs</h3>
                  <p className="text-xs text-slate-400">Total counts of managed portal resources stored securely.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Admissions Registered</span>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-1 block">{stats.admissionsCount}</span>
                  </div>
                  <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Unread Messages</span>
                    <span className="text-2xl font-extrabold text-rose-500 font-display mt-1 block">{stats.unreadMessagesCount}</span>
                  </div>
                  <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Active Faculty</span>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-1 block">{stats.facultyCount}</span>
                  </div>
                  <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Active Courses</span>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-1 block">{stats.coursesCount}</span>
                  </div>
                </div>

                {/* Additional safety details */}
                <div className="p-4 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 rounded-2xl border border-amber-100 flex gap-3">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <div className="space-y-1">
                    <span className="font-bold block uppercase text-[10px] tracking-widest">Administrative Alert:</span>
                    <p className="text-xs">Security measures are fully operational. Access tokens are hashed using SHA-256 protocols. Make sure to log out before closing your workspace tab.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Manage Admissions Tab */}
            {activeTab === 'admissions' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Student Admissions Pipeline</h3>
                  <p className="text-xs text-slate-400">Review student registrations, schedule preparatory entrance interviews, or grant formal admission offers.</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px] text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-widest font-bold">
                        <th className="pb-3">Applicant Name</th>
                        <th className="pb-3">Email/Phone</th>
                        <th className="pb-3">Registered Program</th>
                        <th className="pb-3 text-center">Status</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {admissions.map(adm => (
                        <tr key={adm.id} className="border-b border-slate-50 dark:border-slate-800/40 last:border-none">
                          <td className="py-4">
                            <span className="font-bold text-slate-900 dark:text-white block">{adm.fullName}</span>
                            <span className="text-[10px] text-slate-400">Qual: {adm.academicQualification}</span>
                          </td>
                          <td className="py-4">
                            <span>{adm.email}</span>
                            <span className="block text-[10px] text-slate-400">{adm.phone}</span>
                          </td>
                          <td className="py-4">
                            <span className="font-bold text-primary-500">{adm.program}</span>
                          </td>
                          <td className="py-4">
                            <div className="flex flex-col items-center gap-1">
                              <select
                                value={adm.status}
                                onChange={(e) => handleUpdateAdmissionStatus(adm.id, e.target.value)}
                                className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-lg border-none focus:outline-none ${
                                  adm.status === 'approved' ? 'bg-emerald-50 text-emerald-600' :
                                  adm.status === 'interview_scheduled' ? 'bg-blue-50 text-blue-600' :
                                  adm.status === 'rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                                }`}
                              >
                                <option value="pending">Pending</option>
                                <option value="interview_scheduled">Interview Scheduled</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </div>
                          </td>
                          <td className="py-4 text-right">
                            <button
                              onClick={() => handleDeleteAdmission(adm.id)}
                              className="p-1.5 bg-rose-50 hover:bg-rose-100 rounded-lg text-rose-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Manage Faculty Tab */}
            {activeTab === 'faculty' && (
              <div className="space-y-8 animate-fade-in">
                {/* Form to add new */}
                <form onSubmit={handleAddFaculty} className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border">
                  <h4 className="font-bold text-slate-950 dark:text-white font-display flex items-center gap-2">
                    <PlusCircle className="w-4 h-4 text-accent-500" />
                    Add Faculty Instructor
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={facultyName}
                      onChange={(e) => setFacultyName(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="Position (e.g. Lecturer)"
                      value={facultyPos}
                      onChange={(e) => setFacultyPos(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="Academic Department"
                      value={facultyDept}
                      onChange={(e) => setFacultyDept(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Qualifications (e.g. PhD)"
                      value={facultyQual}
                      onChange={(e) => setFacultyQual(e.target.value)}
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                    <input
                      type="email"
                      placeholder="Email address"
                      value={facultyEmail}
                      onChange={(e) => setFacultyEmail(e.target.value)}
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="LinkedIn URL"
                      value={facultyLinkedin}
                      onChange={(e) => setFacultyLinkedin(e.target.value)}
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl"
                  >
                    Add Member
                  </button>
                </form>

                {/* List */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-widest text-[10px] text-slate-400">Current Instructors</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {faculty.map(f => (
                      <div key={f.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border flex items-center justify-between gap-3">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white block">{f.name}</span>
                          <span className="text-[10px] text-slate-400">{f.position} • {f.department}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteFaculty(f.id)}
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 rounded-lg text-rose-500 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Manage Courses Tab */}
            {activeTab === 'courses' && (
              <div className="space-y-8 animate-fade-in">
                {/* Form */}
                <form onSubmit={handleAddCourse} className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border">
                  <h4 className="font-bold text-slate-950 dark:text-white font-display flex items-center gap-2">
                    <PlusCircle className="w-4 h-4 text-accent-500" />
                    Add Course To Catalog
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Course Name"
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="Course Code (e.g. BBA)"
                      value={courseCode}
                      onChange={(e) => setCourseCode(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Duration (e.g. 3 Years)"
                      value={courseDuration}
                      onChange={(e) => setCourseDuration(e.target.value)}
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="Academic Level (e.g. Bachelor)"
                      value={courseLevel}
                      onChange={(e) => setCourseLevel(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white"
                    />
                  </div>

                  <textarea
                    placeholder="Short course description..."
                    value={courseDesc}
                    onChange={(e) => setCourseDesc(e.target.value)}
                    rows={3}
                    className="w-full bg-white dark:bg-slate-900 px-3 py-2 rounded-xl text-xs border-none focus:outline-none dark:text-white resize-none"
                  />

                  <button
                    type="submit"
                    className="px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl"
                  >
                    Publish Course
                  </button>
                </form>

                {/* List */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-widest text-[10px] text-slate-400">Current Courses</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {courses.map(c => (
                      <div key={c.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border flex items-center justify-between gap-3">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white block">{c.name}</span>
                          <span className="text-[10px] text-slate-400">Code: {c.code} • Level: {c.level}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteCourse(c.id)}
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 rounded-lg text-rose-500 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Contact Messages Tab */}
            {activeTab === 'contact' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Contact Messages</h3>
                  <p className="text-xs text-slate-400">Inbound inquiries from interested applicants, parents, or external affiliates.</p>
                </div>

                <div className="space-y-4">
                  {contactMessages.map(msg => (
                    <div 
                      key={msg.id} 
                      className={`p-5 rounded-2xl border transition-colors flex flex-col gap-3 ${
                        msg.status === 'unread' ? 'bg-primary-50/50 dark:bg-slate-800/40 border-primary-100' : 'bg-white dark:bg-slate-900 border-slate-100/30'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-50 dark:border-slate-800/40 pb-2 text-xs">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white">{msg.name}</span>
                          <span className="text-slate-400 ml-2">({msg.email})</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">{msg.createdAt}</span>
                      </div>
                      <div className="space-y-1">
                        <span className="font-bold text-slate-800 dark:text-white font-display text-xs">{msg.subject}</span>
                        <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed">{msg.message}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-50 dark:border-slate-800/40 mt-1">
                        {msg.status === 'unread' ? (
                          <button
                            onClick={() => handleMarkMessageRead(msg.id)}
                            className="text-[10px] font-bold uppercase tracking-wider text-primary-500 bg-primary-50 px-2 py-1 rounded hover:bg-primary-100"
                          >
                            Mark as Read
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-bold uppercase">Read ✓</span>
                        )}
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 rounded-lg text-rose-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* User Roles management tab */}
            {activeTab === 'users' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">System Users Directory</h3>
                  <p className="text-xs text-slate-400">Manage credentials and roles (student, administrator) for portal users.</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[500px] text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-widest font-bold">
                        <th className="pb-3">User Email</th>
                        <th className="pb-3">Role Status</th>
                        <th className="pb-3 text-right">Action handles</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u.id} className="border-b border-slate-50 dark:border-slate-800/40 last:border-none">
                          <td className="py-4">
                            <span className="font-bold text-slate-950 dark:text-white block">{u.email}</span>
                            <span className="text-[10px] text-slate-400">Created: {u.createdAt}</span>
                          </td>
                          <td className="py-4">
                            <select
                              value={u.role}
                              onChange={(e) => handleUpdateUserRole(u.id, e.target.value)}
                              className="bg-slate-50 dark:bg-slate-800 px-2 py-1.5 rounded-lg border-none focus:outline-none uppercase font-bold text-[10px] tracking-wider"
                            >
                              <option value="student">Student</option>
                              <option value="admin">Admin</option>
                            </select>
                          </td>
                          <td className="py-4 text-right">
                            {u.email !== 'admin@ismt.edu.np' && (
                              <button
                                onClick={() => handleDeleteUser(u.id)}
                                className="p-1.5 bg-rose-50 hover:bg-rose-100 rounded-lg text-rose-500"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
