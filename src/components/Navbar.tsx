import React from 'react';
import { Sun, Moon, GraduationCap, Menu, X, User } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  user: any;
  onLogout: () => void;
}

export default function Navbar({
  currentView,
  onNavigate,
  isDarkMode,
  onToggleDarkMode,
  user,
  onLogout
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'courses', label: 'Courses' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'faculty', label: 'Faculty' },
    { id: 'events', label: 'Events' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shadow-primary-500/10">
              I
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-primary-500 dark:text-white font-extrabold text-lg tracking-tight font-display">ISMT COLLEGE</span>
              <span className="text-[10px] text-accent-500 font-bold uppercase tracking-widest leading-none">Nepal</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  currentView === link.id
                    ? 'text-primary-500 dark:text-accent-500 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-accent-500'
                }`}
              >
                {link.label}
                {currentView === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Actions & Utilities */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Portal Actions */}
            {user ? (
              <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full px-3 py-1.5">
                <button
                  onClick={() => onNavigate(user.role === 'admin' ? 'admin' : 'dashboard')}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-500"
                >
                  <User className="w-4 h-4 text-primary-500" />
                  <span>{user.role === 'admin' ? 'Admin Portal' : 'My Dashboard'}</span>
                </button>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <button
                  onClick={onLogout}
                  className="text-xs font-semibold text-rose-500 hover:text-rose-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="px-4 py-1.5 text-sm font-semibold text-primary-500 dark:text-slate-200 bg-primary-50 dark:bg-slate-900 border border-primary-100/50 dark:border-slate-800 rounded-full hover:bg-primary-100/80 transition-colors"
              >
                Student Portal
              </button>
            )}

            <button
              onClick={() => onNavigate('admissions')}
              className="px-5 py-2 text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-full shadow-md shadow-accent-500/10 hover:shadow-lg hover:shadow-accent-500/20 transition-all transform hover:-translate-y-0.5"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-3 animate-fade-in">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setIsOpen(false);
                }}
                className={`px-3 py-2 text-sm font-medium rounded-lg text-left transition-colors ${
                  currentView === link.id
                    ? 'bg-primary-50 dark:bg-slate-900 text-primary-500 dark:text-accent-500'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="border-t border-slate-100 dark:border-slate-900 pt-3 flex flex-col gap-2">
            {user ? (
              <div className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-900 rounded-xl">
                <button
                  onClick={() => {
                    onNavigate(user.role === 'admin' ? 'admin' : 'dashboard');
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"
                >
                  <User className="w-4 h-4 text-primary-500" />
                  <span>{user.role === 'admin' ? 'Admin Portal' : 'My Dashboard'}</span>
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="text-xs font-bold text-rose-500"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onNavigate('login');
                  setIsOpen(false);
                }}
                className="w-full text-center px-4 py-2.5 text-sm font-semibold text-primary-500 dark:text-slate-200 bg-primary-50 dark:bg-slate-900 rounded-xl"
              >
                Student Portal
              </button>
            )}

            <button
              onClick={() => {
                onNavigate('admissions');
                setIsOpen(false);
              }}
              className="w-full text-center px-5 py-2.5 text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-xl shadow-lg"
            >
              Apply Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
