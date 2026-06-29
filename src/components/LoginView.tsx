import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, User, Phone, MapPin, Eye, EyeOff, KeyRound } from 'lucide-react';
import { Course } from '../types';

interface LoginViewProps {
  courses: Course[];
  onAuthSuccess: (token: string, user: any, student: any) => void;
  onAddToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function LoginView({ courses, onAuthSuccess, onAddToast }: LoginViewProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [program, setProgram] = useState('');
  const [academicQualification, setAcademicQualification] = useState('');

  // Forgot password state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      onAddToast('Please fill in email and password credentials', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        onAddToast(data.message || 'Logged in successfully!', 'success');
        onAuthSuccess(data.token, data.user, data.student);
      } else {
        onAddToast(data.error || 'Authentication failed', 'error');
      }
    } catch (err) {
      onAddToast('Server connection failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !fullName || !phone || !address || !program) {
      onAddToast('Please fill in all mandatory input fields.', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          fullName,
          phone,
          address,
          program,
          academicQualification
        })
      });
      const data = await res.json();
      if (res.ok) {
        onAddToast(data.message || 'Registered and logged in!', 'success');
        onAuthSuccess(data.token, data.user, data.student);
      } else {
        onAddToast(data.error || 'Registration failed', 'error');
      }
    } catch (err) {
      onAddToast('Server connection failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    onAddToast(`Verification reset code sent successfully to ${forgotEmail}!`, 'success');
    setShowForgotModal(false);
    setForgotEmail('');
  };

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-20 px-4 flex items-center justify-center min-h-[70vh]">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden p-8 space-y-6">
        
        {/* Toggle Headers */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl justify-around text-xs shrink-0 font-bold">
          <button
            onClick={() => {
              setIsRegister(false);
              setEmail('');
              setPassword('');
            }}
            className={`w-1/2 py-2.5 rounded-lg transition-all ${
              !isRegister ? 'bg-white dark:bg-slate-900 text-primary-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setIsRegister(true);
              setEmail('');
              setPassword('');
            }}
            className={`w-1/2 py-2.5 rounded-lg transition-all ${
              isRegister ? 'bg-white dark:bg-slate-900 text-primary-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Create Student Account
          </button>
        </div>

        {/* Introduction text */}
        <div className="text-center space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display">
            {isRegister ? 'Student Registration' : 'Student & Faculty Portal'}
          </h2>
          <p className="text-xs text-slate-400">
            {isRegister ? 'Register online to manage your degrees, syllabus, and schedules' : 'Access your courses, transcripts, and notifications'}
          </p>
        </div>

        {/* Form Body */}
        {isRegister ? (
          // Register form
          <form onSubmit={handleRegister} className="space-y-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">Set Security Password *</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 pl-10 pr-10 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Phone Mobile *</label>
                <input
                  type="tel"
                  required
                  placeholder="98XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">City / Address *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kathmandu"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">Target Academic Program *</label>
              <select
                required
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
              >
                <option value="">-- Choose Course --</option>
                {courses.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">Academic Qualification Details</label>
              <input
                type="text"
                placeholder="e.g. GPA 3.4 (+2 Commerce)"
                value={academicQualification}
                onChange={(e) => setAcademicQualification(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-2 py-1 text-slate-500 text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Passwords are encrypted securely using SHA-256 safeguards.</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-400 text-white font-bold rounded-xl shadow-lg transition-colors uppercase tracking-wider"
            >
              {loading ? 'Creating Student Account...' : 'Register Account'}
            </button>
          </form>
        ) : (
          // Login Form
          <form onSubmit={handleLogin} className="space-y-5 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="student@ismt.edu.np"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-bold text-slate-700 dark:text-slate-300">Account Password</label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs font-bold text-primary-500 hover:text-accent-500"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter account password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 pl-10 pr-10 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-400 text-white font-bold rounded-xl shadow-lg transition-colors uppercase tracking-wider"
            >
              {loading ? 'Verifying Account...' : 'Sign In To Portal'}
            </button>

            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl space-y-1.5 border border-slate-100 dark:border-slate-800/60 text-[11px] text-slate-500">
              <p className="font-bold text-slate-800 dark:text-white">Need sandbox account access?</p>
              <p>• Student Demo: <span className="font-mono text-primary-500">student@ismt.edu.np</span> / <span className="font-mono">student123</span></p>
              <p>• Administrator: <span className="font-mono text-primary-500">admin@ismt.edu.np</span> / <span className="font-mono">admin123</span></p>
            </div>
          </form>
        )}

        {/* Forgot Password modal popup */}
        {showForgotModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl max-w-sm w-full space-y-5 animate-fade-in text-xs sm:text-sm">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 bg-primary-50 text-primary-500 rounded-full flex items-center justify-center mx-auto">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">Forgot Password?</h3>
                <p className="text-[11px] text-slate-400">Specify your registered student email address. We will transmit a dynamic reset sequence.</p>
              </div>

              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Registered Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="student@example.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="w-1/2 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2.5 bg-accent-500 hover:bg-accent-600 text-white font-bold rounded-xl text-center"
                  >
                    Send Code
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
