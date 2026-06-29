import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

interface ContactViewProps {
  onAddToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function ContactView({ onAddToast }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      onAddToast('Please complete all contact inputs', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        onAddToast(data.message || 'Message sent successfully!', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        onAddToast(data.error || 'Failed to submit message', 'error');
      }
    } catch (err) {
      onAddToast('Network connection failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Get In Touch</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display">
            Contact Our Admissions & Support Team
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Have questions about fee structures, course transfers, or online admissions? Submit your message and get a prompt response within 24 working hours.
          </p>
        </div>

        {/* Contact info grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">College Directory</h2>

              <div className="space-y-6 text-xs sm:text-sm">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 text-primary-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Campus Location</h4>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">Tinkune, Gairigaon, Kathmandu, Nepal</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 text-accent-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Phone Helpline</h4>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">+977-1-4488223, 4488224</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 text-teal-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Academic Inquiries</h4>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">info@ismt.edu.np</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 text-purple-500">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Working Hours</h4>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">Sunday – Friday: 7:00 AM – 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded maps widget */}
            <div className="w-full h-72 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.123456789!2d85.3444!3d27.6852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199a5c68fddb%3A0x6b1db9d4610196bb!2sISMT+College!5e0!3m2!1sen!2snp!4v1624860000000!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="ISMT College Map Representation"
              />
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-lg space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">Send a Direct Message</h2>
              <p className="text-xs text-slate-400 leading-relaxed">Fill out our secured online contact portal. We handle all inquiries with high priority.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Your Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Your Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="e.g. Credit transfer guidelines"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Detailed Message *</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Specify details here..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3.5 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-400 font-bold rounded-xl text-white shadow-lg shadow-accent-500/10 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 w-full sm:w-auto"
              >
                {loading ? 'Sending Message...' : 'Send Message'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
