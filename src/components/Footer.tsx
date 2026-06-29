import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram, ArrowUp, Send } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
  onAddToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function Footer({ onNavigate, onAddToast }: FooterProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        onAddToast(data.message || 'Subscribed successfully!', 'success');
        setEmail('');
      } else {
        onAddToast(data.error || 'Subscription failed', 'error');
      }
    } catch (err) {
      onAddToast('Server connection failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-700 text-white relative pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-12">
        {/* About Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white text-primary-500 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg">
              I
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-extrabold text-lg tracking-tight font-display text-white">ISMT COLLEGE</span>
              <span className="text-[10px] text-accent-500 font-bold uppercase tracking-widest leading-none">Nepal</span>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed max-w-sm mt-2">
            Empowering students in Nepal through globally recognized British business and technology undergraduate and postgraduate programs. Partnered with prestige UK university ecosystems.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-accent-500 hover:text-white flex items-center justify-center text-slate-300 transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-accent-500 hover:text-white flex items-center justify-center text-slate-300 transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-accent-500 hover:text-white flex items-center justify-center text-slate-300 transition-all">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-bold uppercase tracking-widest text-accent-500 mb-6 font-display">Quick Links</h3>
          <ul className="space-y-3.5 text-sm">
            <li><button onClick={() => onNavigate('home')} className="text-slate-300 hover:text-white transition-colors">Home Portal</button></li>
            <li><button onClick={() => onNavigate('about')} className="text-slate-300 hover:text-white transition-colors">About History & Mission</button></li>
            <li><button onClick={() => onNavigate('courses')} className="text-slate-300 hover:text-white transition-colors">Browse Degree Courses</button></li>
            <li><button onClick={() => onNavigate('admissions')} className="text-slate-300 hover:text-white transition-colors">Eligibility & Admissions</button></li>
            <li><button onClick={() => onNavigate('faculty')} className="text-slate-300 hover:text-white transition-colors">Meet Our Faculty</button></li>
            <li><button onClick={() => onNavigate('events')} className="text-slate-300 hover:text-white transition-colors">Events & Hackathons</button></li>
            <li><button onClick={() => onNavigate('blog')} className="text-slate-300 hover:text-white transition-colors">Campus Academic Blog</button></li>
          </ul>
        </div>

        {/* Contact Information & Map */}
        <div className="flex flex-col gap-4">
          <h3 className="text-md font-bold uppercase tracking-widest text-accent-500 mb-2 font-display">Contact Us</h3>
          <div className="flex items-start gap-3 text-sm text-slate-300">
            <MapPin className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
            <span>Tinkune, Gairigaon, Kathmandu, Nepal</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <Phone className="w-5 h-5 text-accent-500 shrink-0" />
            <span>+977-1-4488223, 4488224</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <Mail className="w-5 h-5 text-accent-500 shrink-0" />
            <span>info@ismt.edu.np</span>
          </div>
          <div className="w-full h-24 rounded-xl overflow-hidden mt-2 border border-white/10 opacity-85 hover:opacity-100 transition-opacity">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.123456789!2d85.3444!3d27.6852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199a5c68fddb%3A0x6b1db9d4610196bb!2sISMT+College!5e0!3m2!1sen!2snp!4v1624860000000!5m2!1sen!2snp"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              title="ISMT College Location Map"
            />
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div>
          <h3 className="text-md font-bold uppercase tracking-widest text-accent-500 mb-6 font-display">Newsletter</h3>
          <p className="text-sm text-slate-300 mb-4 leading-relaxed">
            Subscribe to our newsletter for latest admissions alerts, campus hackathons, events, and success stories.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/10 text-white placeholder-slate-400 text-sm py-3 pl-4 pr-12 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-500 border border-white/5"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-600 px-3.5 rounded-lg flex items-center justify-center transition-colors text-white"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400">We respect your privacy. Opt out anytime.</p>
          </form>
        </div>
      </div>

      {/* Copyright Footer Sub-section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div>
          <span>© {new Date().getFullYear()} ISMT COLLEGE NEPAL. All rights reserved.</span>
        </div>
        <div className="flex gap-6">
          <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">Privacy Policy</button>
          <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Terms of Service</button>
          <button onClick={() => onNavigate('login')} className="hover:text-white transition-colors">Web Portal Admin</button>
        </div>
        <button
          onClick={scrollToTop}
          className="p-2.5 bg-white/5 hover:bg-accent-500 hover:text-white rounded-full transition-all flex items-center justify-center border border-white/10"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
