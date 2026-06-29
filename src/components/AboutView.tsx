import React from 'react';
import { History, Award, Heart, CheckCircle, ShieldCheck, Database, Compass } from 'lucide-react';

export default function AboutView() {
  const coreValues = [
    { title: 'Quality Assurance', desc: 'Committed to delivering academic resources that adhere strictly to international education quality guidelines.' },
    { title: 'Student-First Culture', desc: 'Prioritizing student welfare, technical skill growth, leadership pathways, and career mentorship.' },
    { title: 'Innovation & Research', desc: 'Facilitating continuous learning loops with tech hackathons, startup bootcamps, and business summits.' },
    { title: 'Collaboration & Diversity', desc: 'Fostering an inclusive campus community built upon mutual trust, teamwork, and localized learning relevance.' }
  ];

  const facilities = [
    { title: 'Modern Labs', desc: 'High-speed internet workstations, Cisco routing hardware switches, and custom software simulation sandbox servers.', image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=600' },
    { title: 'Interactive Library', desc: 'Thousands of print books, academic journals, along with global database access codes for British university portal systems.', image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=600' },
    { title: 'Sports & Recreational Areas', desc: 'Full outdoor and indoor basketball and futsal court matches supporting collaborative health and regular sports tournaments.', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=600' },
    { title: 'Culinary Cafeteria', desc: 'A clean, modern food court offering hygienic organic snacks, hot and cold beverages, and standard nutritional diets for students.', image: 'https://images.unsplash.com/photo-1567521464027-f127ff1443cd?q=80&w=600' },
    { title: 'Comfortable Hostels', desc: 'Secure, safe residency for out-of-valley students with clean rooms, healthy dining plans, and regular tutor sessions.', image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=600' },
    { title: 'Safety Transportation', desc: 'Dedicated fleet of shuttle buses spanning major routes across Kathmandu, Lalitpur, and Bhaktapur for hassle-free commute.', image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=600' }
  ];

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Banner Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">About ISMT College</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display leading-tight">
            Our Legacy, Mission, and Academic Vision
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Leading international education in Nepal. Helping ambitious youth construct viable technology and business management pathways with British degrees.
          </p>
        </div>

        {/* History section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary-100 dark:bg-slate-900 rounded-xl text-primary-500">
                <History className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white font-display">Our Milestone History</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              Established in 2011, ISMT College has been delivering premium quality British degrees in partnership with accredited UK institutions. Over the past decade, we have grown from a small campus to a leading education hub in Kathmandu, expanding into major regional centers including Biratnagar, Pokhara, Butwal, and Chitwan.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              With a commitment to preparing students for career success, ISMT integrates regular final year hackathons, entrepreneurial incubation, and certified technical training loops to make sure graduates match the speed of global businesses.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="border-l-4 border-accent-500 pl-4 space-y-1">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-display">12+ Years</span>
                <p className="text-xs text-slate-500 dark:text-slate-400">Of Academic Legacy</p>
              </div>
              <div className="border-l-4 border-primary-500 pl-4 space-y-1">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-display">5,000+</span>
                <p className="text-xs text-slate-500 dark:text-slate-400">Successful Alumni</p>
              </div>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800" 
              alt="Students graduated" 
              className="w-full aspect-video lg:aspect-square object-cover"
            />
          </div>
        </section>

        {/* Mission Vision Values Grid */}
        <section className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-100 dark:border-slate-800/60 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Philosophy</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-display">Our Strategic Vision</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              To be the most trusted international academic center in South Asia, cultivating a dynamic ecosystem where youth transition smoothly from lecture rooms into competitive global careers.
            </p>
          </div>
          <div className="space-y-3">
            <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Action Plan</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-display">Our Pure Mission</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We empower students with certified soft-skills training, industry internships, and practical lab curricula that elevate their logic, confidence, and capabilities.
            </p>
          </div>
          <div className="space-y-3">
            <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Achievements</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-display">Proven Milestones</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Officially recognized by the Ministry of Education, Nepal. Over 95% placement rates, multiple first-class honours classes, and remote developer career wins.
            </p>
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">Our Institutional Values</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">The behavioral pillars driving every educational transaction at ISMT.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800/50 shadow-sm flex flex-col gap-3">
                <div className="w-10 h-10 bg-primary-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-primary-500 dark:text-accent-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">{val.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Facilities Section */}
        <section className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">State of the Art</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">Our Campus Facilities</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Explore our premium campus resources supporting your academic growth.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800/60 shadow-sm flex flex-col group">
                <div className="h-44 relative bg-slate-100 overflow-hidden shrink-0">
                  <img 
                    src={fac.image} 
                    alt={fac.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">{fac.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">{fac.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
