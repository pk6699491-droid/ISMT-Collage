import React, { useState } from 'react';
import { User, BookOpen, Clock, Bell, Download, FileCheck, ArrowRight, Save, KeyRound } from 'lucide-react';
import { Student } from '../types';

interface StudentDashboardProps {
  student: Student | null;
  token: string;
  onUpdateStudent: (newStudent: Student) => void;
  onAddToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function StudentDashboard({ student, token, onUpdateStudent, onAddToast }: StudentDashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'courses' | 'status' | 'downloads' | 'assignments'>('status');

  // Profile update form state
  const [fullName, setFullName] = useState(student?.fullName || '');
  const [phone, setPhone] = useState(student?.phone || '');
  const [address, setAddress] = useState(student?.address || '');
  const [academicQualification, setAcademicQualification] = useState(student?.academicQualification || '');
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ fullName, phone, address, academicQualification })
      });
      const data = await res.json();
      if (res.ok) {
        onAddToast('Profile details updated successfully!', 'success');
        onUpdateStudent(data.student);
      } else {
        onAddToast(data.error || 'Update failed', 'error');
      }
    } catch (err) {
      onAddToast('Server connection failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const myCoursesMock = [
    { code: 'BSc-COMP-101', name: 'Software Engineering & Design Principles', instructor: 'Prof. Dr. Ramesh Adhikari', credit: 15 },
    { code: 'BSc-COMP-102', name: 'Advanced Distributed Database Engineering', instructor: 'Ms. Rojina Shrestha', credit: 15 },
    { code: 'BSc-COMP-103', name: 'Cloud Infrastructure & Serverless Sandbox', instructor: 'Mr. Pradeep Pokharel', credit: 15 }
  ];

  const assignmentsMock = [
    { title: 'Database Normalization Phase 1 Project', course: 'Advanced Distributed Database Engineering', due: 'July 10, 2026', status: 'pending' },
    { title: 'Static Web Portfolio deployment assignment', course: 'Software Engineering & Design Principles', due: 'June 25, 2026', status: 'submitted' }
  ];

  const downloadsMock = [
    { title: 'ISMT College Prospectus 2026', type: 'Prospectus (PDF)', size: '4.8 MB' },
    { title: 'Computing Course Syllabus & Semester Modules', type: 'Curriculum Guideline (PDF)', size: '2.5 MB' },
    { title: 'Academic Calendar - Autumn Term', type: 'Schedules (PDF)', size: '1.2 MB' }
  ];

  const notificationsMock = [
    { text: 'Your exploratory admission interview is scheduled for tomorrow at 11:30 AM in block A main seminar room.', date: 'Today' },
    { text: 'Scholarship Phase 1 guidelines have been finalized. Check download links for syllabus metrics.', date: 'Yesterday' }
  ];

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome Dashboard banner */}
        <div className="bg-primary-500 text-white rounded-3xl p-8 sm:p-12 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left relative z-10">
            <span className="inline-block bg-accent-500/90 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">
              Student Account Active
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
              Welcome Back, {student?.fullName || 'Academic Scholar'}!
            </h1>
            <p className="text-slate-200 text-xs sm:text-sm">
              Keep track of your admission guidelines, class modules, grades, and calendar alerts.
            </p>
          </div>
          <div className="shrink-0 relative z-10 bg-white/10 px-6 py-4 rounded-2xl border border-white/10 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-200 tracking-wider">Registered Program</span>
            <p className="font-extrabold text-sm sm:text-base text-accent-500 font-display mt-0.5">{student?.program || 'Computing'}</p>
          </div>
        </div>

        {/* Outer Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Dashboard Menu Buttons */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-2">
            <button
              onClick={() => setActiveTab('status')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'status' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Admission Status</span>
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-ping" />
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'profile' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Update Profile</span>
              <User className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'courses' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>My Courses</span>
              <BookOpen className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => setActiveTab('downloads')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'downloads' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Downloads / Sylabbus</span>
              <Download className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeTab === 'assignments' ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span>Assignments</span>
              <FileCheck className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Dynamic Content Pane based on active tab */}
          <div className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-sm text-xs sm:text-sm">
            
            {/* Admission Status tab */}
            {activeTab === 'status' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Admissions Verification Status</h3>
                  <p className="text-xs text-slate-400">Track where your college enrollment stands at present.</p>
                </div>

                {/* Simulated Visual Pipeline progress bar */}
                <div className="grid grid-cols-4 gap-2 relative py-4">
                  <div className="absolute top-1/2 left-4 right-4 h-1 bg-slate-100 dark:bg-slate-800 -z-0" />
                  
                  <div className="text-center z-10 flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">✓</div>
                    <span className="font-bold text-emerald-500 text-[10px] uppercase">Registered</span>
                  </div>

                  <div className="text-center z-10 flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">✓</div>
                    <span className="font-bold text-emerald-500 text-[10px] uppercase">Submitted</span>
                  </div>

                  <div className="text-center z-10 flex flex-col items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      student?.admissionStatus === 'approved' || student?.admissionStatus === 'interview_scheduled'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-500 text-white'
                    }`}>
                      {student?.admissionStatus === 'approved' || student?.admissionStatus === 'interview_scheduled' ? '✓' : '●'}
                    </div>
                    <span className="font-bold text-amber-500 text-[10px] uppercase">Interview</span>
                  </div>

                  <div className="text-center z-10 flex flex-col items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      student?.admissionStatus === 'approved' ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                    }`}>
                      {student?.admissionStatus === 'approved' ? '✓' : '●'}
                    </div>
                    <span className="font-bold text-slate-400 text-[10px] uppercase">Admission Offer</span>
                  </div>
                </div>

                <div className="p-4 bg-primary-50 dark:bg-slate-800 rounded-xl flex items-start gap-3 border border-primary-100/50">
                  <Bell className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-slate-800 dark:text-white block uppercase text-[10px] tracking-wider">Admissions Council Note:</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {student?.admissionStatus === 'pending' && 'We are currently analyzing your transcript credentials and high school GPA markers. Expect exploratory schedules soon.'}
                      {student?.admissionStatus === 'interview_scheduled' && 'Your interview session is scheduled. Come prepared to discuss software logic, computing algorithms or business leadership.'}
                      {student?.admissionStatus === 'approved' && 'Congratulations! Your admissions credentials have been approved. Welcome to the official class of ISMT College.'}
                      {student?.admissionStatus === 'rejected' && 'Review criteria is not fulfilled. Please connect with student welfare support.'}
                    </p>
                  </div>
                </div>

                {/* Simulated notifications list */}
                <div className="space-y-3.5 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Recent Notifications</h4>
                  <div className="space-y-3">
                    {notificationsMock.map((not, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100/20 text-xs text-slate-600 dark:text-slate-300 flex justify-between items-center">
                        <span>{not.text}</span>
                        <span className="text-[10px] text-slate-400 font-bold ml-4 shrink-0">{not.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Profile Update Tab */}
            {activeTab === 'profile' && (
              <form onSubmit={handleUpdateProfile} className="space-y-5 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Manage Profile Details</h3>
                  <p className="text-xs text-slate-400">Keep your address and contact coordinates updated for academic mailing loops.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Student Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Contact Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Home Mailing Address</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Academic Qualification Credentials</label>
                    <input
                      type="text"
                      required
                      value={academicQualification}
                      onChange={(e) => setAcademicQualification(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-400 font-bold rounded-xl text-white shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  {loading ? 'Saving details...' : 'Update Student Profile'}
                </button>
              </form>
            )}

            {/* My Courses tab */}
            {activeTab === 'courses' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">My Registered Course Modules</h3>
                  <p className="text-xs text-slate-400">Overview of current term modules assigned by the registrar.</p>
                </div>

                <div className="space-y-4">
                  {myCoursesMock.map((course, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-accent-500 bg-white dark:bg-slate-900 border px-2 py-0.5 rounded uppercase">
                          {course.code}
                        </span>
                        <h4 className="font-bold text-slate-900 dark:text-white">{course.name}</h4>
                        <p className="text-[11px] text-slate-400">Instructor: {course.instructor}</p>
                      </div>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg">
                        {course.credit} Credits
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Downloads Tab */}
            {activeTab === 'downloads' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Syllabus & Material Downloads</h3>
                  <p className="text-xs text-slate-400">Download critical academic guides, prospectus structures, and term calendars.</p>
                </div>

                <div className="space-y-4">
                  {downloadsMock.map((dl, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100/30 flex items-center justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white">{dl.title}</h4>
                        <span className="text-[10px] text-slate-400 font-semibold">{dl.type} • {dl.size}</span>
                      </div>
                      <button
                        onClick={() => onAddToast(`Download sequence initiated for "${dl.title}"!`, 'success')}
                        className="p-2 bg-white dark:bg-slate-900 hover:bg-accent-500 hover:text-white rounded-lg transition-all text-primary-500 border border-slate-100"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Assignments tab */}
            {activeTab === 'assignments' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Continuous Academic Assessments</h3>
                  <p className="text-xs text-slate-400">Upload and monitor project milestones for the current semester.</p>
                </div>

                <div className="space-y-4">
                  {assignmentsMock.map((as, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-900 dark:text-white leading-snug">{as.title}</h4>
                        <p className="text-[11px] text-slate-400">{as.course}</p>
                        <p className="text-[10px] text-rose-500 font-semibold">Due Date: {as.due}</p>
                      </div>

                      {as.status === 'submitted' ? (
                        <span className="px-3 py-1.5 bg-emerald-50 text-emerald-600 font-extrabold text-xs uppercase rounded-lg">
                          Submitted ✓
                        </span>
                      ) : (
                        <button
                          onClick={() => onAddToast(`Assignment submitted successfully for review!`, 'success')}
                          className="px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white text-xs font-bold rounded-lg shadow-sm"
                        >
                          Submit Now
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
