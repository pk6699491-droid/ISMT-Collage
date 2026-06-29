import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ToastContainer } from './components/Toast';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import CoursesView from './components/CoursesView';
import AdmissionsView from './components/AdmissionsView';
import FacultyView from './components/FacultyView';
import EventsView from './components/EventsView';
import GalleryView from './components/GalleryView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import LoginView from './components/LoginView';
import StudentDashboard from './components/StudentDashboard';
import AdminPanel from './components/AdminPanel';

import { Course, Faculty, Event, GalleryItem, Blog, Admission, ContactMessage, Student } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Array<{ id: string; text: string; type: 'success' | 'error' | 'info' }>>([]);

  // Auth States
  const [token, setToken] = useState<string | null>(localStorage.getItem('ismt_token'));
  const [user, setUser] = useState<any>(localStorage.getItem('ismt_user') ? JSON.parse(localStorage.getItem('ismt_user')!) : null);
  const [student, setStudent] = useState<Student | null>(localStorage.getItem('ismt_student') ? JSON.parse(localStorage.getItem('ismt_student')!) : null);

  // Database States
  const [courses, setCourses] = useState<Course[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);

  // Add toast helper
  const addToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  // Remove toast helper
  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle Dark Mode
  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Apply Dark Mode class to html root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Fetch initial db collections from Express API
  const fetchAllData = async () => {
    try {
      const [resCourses, resFaculty, resEvents, resGallery, resBlogs, resAdmissions, resContact] = await Promise.all([
        fetch('/api/courses'),
        fetch('/api/faculty'),
        fetch('/api/events'),
        fetch('/api/gallery'),
        fetch('/api/blogs'),
        fetch('/api/admissions'),
        fetch('/api/contact')
      ]);

      if (resCourses.ok) setCourses(await resCourses.json());
      if (resFaculty.ok) setFaculty(await resFaculty.json());
      if (resEvents.ok) setEvents(await resEvents.json());
      if (resGallery.ok) setGallery(await resGallery.json());
      if (resBlogs.ok) setBlogs(await resBlogs.json());
      if (resAdmissions.ok) setAdmissions(await resAdmissions.json());
      if (resContact.ok) setContactMessages(await resContact.json());
    } catch (err) {
      console.error('Data loading error:', err);
      addToast('Failed to connect to full-stack API server', 'error');
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Handle successful login or registration
  const handleAuthSuccess = (newToken: string, newUser: any, newStudent: any) => {
    setToken(newToken);
    setUser(newUser);
    setStudent(newStudent);
    localStorage.setItem('ismt_token', newToken);
    localStorage.setItem('ismt_user', JSON.stringify(newUser));
    if (newStudent) {
      localStorage.setItem('ismt_student', JSON.stringify(newStudent));
    }

    // Direct user to correct panel
    if (newUser.role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('dashboard');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setToken(null);
    setUser(null);
    setStudent(null);
    localStorage.removeItem('ismt_token');
    localStorage.removeItem('ismt_user');
    localStorage.removeItem('ismt_student');
    addToast('Logged out of student portal successfully', 'success');
    setCurrentView('home');
  };

  // Navigation controller
  const handleNavigate = (view: string) => {
    // If accessing dashboard/admin without active credentials, route to login first
    if (view === 'dashboard' && (!token || user?.role !== 'student')) {
      setCurrentView('login');
      addToast('Please login to access student workspace', 'info');
      return;
    }
    if (view === 'admin' && (!token || user?.role !== 'admin')) {
      setCurrentView('login');
      addToast('Please sign in with administrator credentials', 'info');
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Dynamic Toast Container */}
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* Reusable Responsive Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        isDarkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Viewport Content Router */}
      <main className="flex-grow pt-16">
        {currentView === 'home' && (
          <HomeView
            courses={courses}
            events={events}
            onNavigate={handleNavigate}
          />
        )}
        {currentView === 'about' && <AboutView />}
        {currentView === 'courses' && (
          <CoursesView
            courses={courses}
            onNavigate={handleNavigate}
          />
        )}
        {currentView === 'admissions' && (
          <AdmissionsView
            courses={courses}
            onAddToast={addToast}
          />
        )}
        {currentView === 'faculty' && <FacultyView faculty={faculty} />}
        {currentView === 'events' && <EventsView events={events} />}
        {currentView === 'gallery' && <GalleryView gallery={gallery} />}
        {currentView === 'blog' && <BlogView blogs={blogs} />}
        {currentView === 'contact' && <ContactView onAddToast={addToast} />}
        {currentView === 'login' && (
          <LoginView
            courses={courses}
            onAuthSuccess={handleAuthSuccess}
            onAddToast={addToast}
          />
        )}
        {currentView === 'dashboard' && (
          <StudentDashboard
            student={student}
            token={token || ''}
            onUpdateStudent={(updated) => {
              setStudent(updated);
              localStorage.setItem('ismt_student', JSON.stringify(updated));
            }}
            onAddToast={addToast}
          />
        )}
        {currentView === 'admin' && (
          <AdminPanel
            token={token || ''}
            courses={courses}
            faculty={faculty}
            events={events}
            gallery={gallery}
            blogs={blogs}
            admissions={admissions}
            contactMessages={contactMessages}
            onRefreshData={fetchAllData}
            onAddToast={addToast}
          />
        )}
      </main>

      {/* Footers */}
      <Footer onNavigate={handleNavigate} onAddToast={addToast} />

    </div>
  );
}
