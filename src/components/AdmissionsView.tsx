import React, { useState } from 'react';
import { Calendar, FileText, Landmark, ShieldCheck, UploadCloud, GraduationCap, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Course } from '../types';

interface AdmissionsViewProps {
  courses: Course[];
  onAddToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function AdmissionsView({ courses, onAddToast }: AdmissionsViewProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    program: '',
    academicQualification: ''
  });
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docName, setDocName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDocFile(e.target.files[0]);
      setDocName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.program) {
      onAddToast('Please fill in all mandatory inputs', 'error');
      return;
    }

    setLoading(true);
    try {
      // Simulate base64 document attachment
      const payload = {
        ...formData,
        documentBase64: docFile ? 'data:application/pdf;base64,...' : null
      };

      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        onAddToast(data.message || 'Admission application submitted successfully!', 'success');
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          address: '',
          program: '',
          academicQualification: ''
        });
        setDocFile(null);
        setDocName('');
      } else {
        onAddToast(data.error || 'Submission failed', 'error');
      }
    } catch (err) {
      onAddToast('Network connection failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const importantDates = [
    { event: 'Autumn intake starts', date: 'July 15, 2026', desc: 'Registrations are open for computer science and business modules.' },
    { event: 'Scholarship exams Phase 1', date: 'August 10, 2026', desc: 'Merit-based assessments conducted across central Kathmandu.' },
    { event: 'Orientation seminars class', date: 'September 01, 2026', desc: 'Induction lectures mapping British education protocols.' },
    { event: 'Formal class commencement', date: 'September 15, 2026', desc: 'Full-time courses commence across technology modules.' }
  ];

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Banner Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Join ISMT College</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display">
            Admission Guidelines & Open Intake Form
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Everything you need to complete your academic registration. Secure your British degree today.
          </p>
        </div>

        {/* Requirements & Guidelines Tabs/Information block */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/60 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-500" />
                Admission Requirements & Eligibility
              </h2>
              
              <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1">
                  <h4 className="font-bold text-slate-800 dark:text-white">Bachelors (BSc Computing, BIT, BBA, BHM)</h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-500 dark:text-slate-400">
                    <li>Completion of +2, A-Levels, or equivalent national high-school credentials.</li>
                    <li>Minimum GPA of 2.0 (or equivalent secondary grade markers).</li>
                    <li>IELTS score of 5.5 or equivalent English capability checks.</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1">
                  <h4 className="font-bold text-slate-800 dark:text-white">Masters (MBA)</h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-500 dark:text-slate-400">
                    <li>Completion of undergraduate (Bachelors) degree from a recognized institution.</li>
                    <li>Letter of reference from recent academic supervisor or company employer.</li>
                  </ul>
                </div>
              </div>

              {/* Documents Required */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mandatory Supporting Documents</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>SLC / SEE Marksheet</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>+2 Transcript Certificate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Character & Migration Certificates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Citizenship or Passport Proof</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Scholarships & Fees */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/60 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Landmark className="w-5 h-5 text-accent-500" />
                Fee Structures & Merit Scholarships
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                ISMT College provides a competitive payment schedule with installment plans spanning three years. Our scholarships reward academic talent and ensure access for all qualified candidates:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-2xl border border-emerald-100/40 text-center">
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-lg block font-display">Up to 100%</span>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-1">Toppers Scholarship</p>
                </div>
                <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-2xl border border-amber-100/40 text-center">
                  <span className="text-amber-600 dark:text-amber-400 font-extrabold text-lg block font-display">Up to 50%</span>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-1">Merit Academic (GPA 3.6+)</p>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-950/20 p-4 rounded-2xl border border-indigo-100/40 text-center">
                  <span className="text-indigo-600 dark:text-indigo-400 font-extrabold text-lg block font-display">Up to 25%</span>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-1">Special Talent & Women Aid</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Form Box */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-lg space-y-6">
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Online Registration Form</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Apply for admission directly. Our academic placement council will contact you with fee guidelines and entrance details.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Email Address *</label>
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
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 dark:text-slate-300">Mobile Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="98XXXXXXXX"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Home Address *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="e.g. Tinkune, Kathmandu"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Academic Program *</label>
                  <select
                    name="program"
                    required
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                  >
                    <option value="">-- Choose Course --</option>
                    {courses.map(c => (
                      <option key={c.id} value={c.code}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Recent Academic Qualification</label>
                  <input
                    type="text"
                    name="academicQualification"
                    placeholder="e.g. GPA 3.4 (+2 Science)"
                    value={formData.academicQualification}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                  />
                </div>

                {/* Upload Section */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Upload Transcript / Document</label>
                  <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-accent-500 dark:hover:border-accent-500 transition-colors p-6 rounded-2xl text-center cursor-pointer relative bg-slate-50 dark:bg-slate-800/40">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {docName ? docName : 'Click or Drag files to upload'}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">PDF, JPG or PNG (Max size: 5MB)</p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-400 font-bold rounded-xl text-white shadow-lg shadow-accent-500/10 transition-all text-xs uppercase tracking-wider"
                >
                  {loading ? 'Submitting Application...' : 'Submit Application'}
                </button>
              </form>
            </div>

            {/* Important dates sidebar list */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent-500" />
                Admission Intake Dates
              </h4>
              <div className="space-y-4">
                {importantDates.map((item, idx) => (
                  <div key={idx} className="flex gap-3 text-xs border-b border-slate-50 dark:border-slate-800/40 pb-3 last:border-none last:pb-0">
                    <span className="font-bold text-primary-500 dark:text-accent-500 shrink-0 whitespace-nowrap">{item.date}</span>
                    <div className="space-y-0.5">
                      <h5 className="font-bold text-slate-800 dark:text-white">{item.event}</h5>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </section>

      </div>
    </div>
  );
}
