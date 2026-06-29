import React, { useEffect, useState } from 'react';
import { BookOpen, Award, Users, GraduationCap, Briefcase, ChevronRight, Star, ArrowRight, ShieldCheck, Cpu, MessageSquare } from 'lucide-react';
import { Course, Event } from '../types';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  courses: Course[];
  events: Event[];
}

export default function HomeView({ onNavigate, courses, events }: HomeViewProps) {
  const [stats, setStats] = useState({
    students: 0,
    faculty: 0,
    courses: 0,
    rate: 0
  });

  // Animated Counters effect
  useEffect(() => {
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        students: Math.min(Math.floor((5000 / steps) * step), 5000),
        faculty: Math.min(Math.floor((150 / steps) * step), 150),
        courses: Math.min(Math.floor((20 / steps) * step), 20),
        rate: Math.min(Math.floor((95 / steps) * step), 95)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const topCourses = courses.slice(0, 3);
  const upcomingEvents = events.filter(e => e.type === 'upcoming').slice(0, 3);

  const whyChooseUs = [
    { title: 'Experienced Faculty', icon: <Users className="w-6 h-6 text-primary-500" />, desc: 'Mentored by corporate leaders, PhD holders, and certified industry instructors.' },
    { title: 'International Curriculum', icon: <Award className="w-6 h-6 text-accent-500" />, desc: 'Accredited by UK universities, providing global credit transfer opportunities.' },
    { title: 'Modern Labs & Tech', icon: <Cpu className="w-6 h-6 text-teal-500" />, desc: 'High-speed networking systems, computing server stacks, and culinary facilities.' },
    { title: 'Industry Partnerships', icon: <Briefcase className="w-6 h-6 text-indigo-500" />, desc: 'Direct placement alliances with tech agencies and global corporate houses.' },
    { title: 'Career & Placement Support', icon: <GraduationCap className="w-6 h-6 text-purple-500" />, desc: 'Mock interviews, resume guidance, and professional development seminars.' },
    { title: 'Merit Scholarships', icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />, desc: 'Generous financial aid for outstanding academic scores and extracurricular achievements.' }
  ];

  const testimonials = [
    { name: 'Prajwal Thapa', program: 'BSc (Hons) Computing', rating: 5, text: 'The hands-on technical curriculum at ISMT prepared me beautifully for my global career. I secured a remote US tech role immediately after graduation.', photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200' },
    { name: 'Arati Gurung', program: 'Bachelor of Business Administration', rating: 5, text: 'ISMT provides more than just a college degree. The industry networks, leadership workshops, and focus on presentation skills changed my perspective.', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200' },
    { name: 'Manish Shrestha', program: 'MBA graduate', rating: 5, text: 'The flexible weekend scheduling and high-caliber case studies allowed me to implement modern business management theories in my startup in real time.', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200' }
  ];

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary-700 text-white min-h-[580px] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0 opacity-25">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600" 
            alt="Students on campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-600/60" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block bg-accent-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
              British Degrees in Nepal
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight font-display tracking-tight text-white">
              Empowering Students <br/>Through <span className="text-accent-500">Quality Education</span>
            </h1>
            <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
              Unlock your potential with premium international degrees recognized worldwide. ISMT College offers world-class computer science, IT, and business qualifications in Nepal with guaranteed placement connections.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => onNavigate('admissions')}
                className="px-6 py-3.5 bg-accent-500 hover:bg-accent-600 font-bold rounded-xl shadow-lg shadow-accent-500/20 transform hover:-translate-y-0.5 transition-all text-sm flex items-center gap-2"
              >
                Apply Online Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => onNavigate('courses')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 font-bold rounded-xl transform hover:-translate-y-0.5 transition-all text-sm"
              >
                Explore Courses
              </button>
            </div>
          </div>

          {/* Quick Stats Overlay Panel */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="w-full h-96 rounded-3xl overflow-hidden shadow-2xl relative border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800" 
                alt="Collaborating students" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-700 via-transparent to-transparent" />
              <div className="absolute top-6 left-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-white flex items-center gap-3">
                <div className="w-10 h-10 bg-accent-500 text-white rounded-full flex items-center justify-center font-bold font-display text-sm">
                  {stats.rate}%
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Employment Rate</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Graduate Success statistics</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Counters Section */}
      <section className="bg-primary-600 dark:bg-slate-900 text-white py-12 border-y border-white/5 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-accent-500 font-display">
              {stats.students.toLocaleString()}+
            </div>
            <div className="text-xs sm:text-sm text-slate-200 font-medium uppercase tracking-widest">Students Enrolled</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
              {stats.faculty}+
            </div>
            <div className="text-xs sm:text-sm text-slate-200 font-medium uppercase tracking-widest">Expert Faculty</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-accent-500 font-display">
              {stats.courses}+
            </div>
            <div className="text-xs sm:text-sm text-slate-200 font-medium uppercase tracking-widest">Academic Degrees</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
              {stats.rate}%
            </div>
            <div className="text-xs sm:text-sm text-slate-200 font-medium uppercase tracking-widest">Corporate Placements</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-4/3 border border-slate-100 dark:border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800" 
                alt="Modern Lecture Hall" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Mission Bubble overlay */}
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 max-w-xs hidden sm:block">
              <h4 className="text-xs font-extrabold text-primary-500 uppercase tracking-widest mb-1 font-display">Our Mission</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                To create industry-relevant leaders with professional skills, entrepreneurial resilience, and academic integrity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-accent-500 uppercase tracking-widest block font-display">Who We Are</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight font-display">
                Dedicated to Academic Excellence, Innovation, and Entrepreneurship
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              ISMT College was established to provide premium British qualifications that deliver excellent return on investment. Our goal is simple: to align education with technology advancements and management standards so every single student is prepared to compete on the global stage.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 shadow-sm">
                <span className="text-primary-500 dark:text-accent-500 font-extrabold text-lg block mb-1">Vision</span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">To be the leading academic center for career success in South Asia.</p>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 shadow-sm">
                <span className="text-primary-500 dark:text-accent-500 font-extrabold text-lg block mb-1">Values</span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Integrity, continuous innovation, mutual trust, and local relevance.</p>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 shadow-sm">
                <span className="text-primary-500 dark:text-accent-500 font-extrabold text-lg block mb-1">Objectives</span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Ensure hands-on industrial projects, soft-skills training, and placement.</p>
              </div>
            </div>

            <button 
              onClick={() => onNavigate('about')}
              className="text-primary-500 dark:text-accent-500 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
            >
              Read More About Our Achievements
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="bg-white dark:bg-slate-900/40 py-20 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Academic Degrees</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display leading-snug">
              Internationally Accredited Degree Programs
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Select an educational path curated in strategic partnership with global universities. Combine academic modules with technical certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topCourses.map((course) => (
              <div 
                key={course.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/65 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group"
              >
                <div className="h-48 relative overflow-hidden bg-slate-100 shrink-0">
                  <img 
                    src={course.imageUrl} 
                    alt={course.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 bg-primary-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {course.level}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug font-display">{course.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                    {course.description.substring(0, 140)}...
                  </p>
                  <div className="pt-2 flex items-center justify-between border-t border-slate-50 dark:border-slate-800/40 mt-2">
                    <span className="text-[11px] text-slate-400 font-semibold">{course.duration}</span>
                    <button 
                      onClick={() => onNavigate('courses')}
                      className="text-xs font-bold text-primary-500 dark:text-accent-500 flex items-center gap-1 hover:text-accent-500 transition-colors"
                    >
                      Details
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => onNavigate('courses')}
              className="px-6 py-3 border-2 border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl transition-colors"
            >
              View All Degree Programs
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose ISMT? */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Why Choose ISMT?</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display leading-snug">
            We Connect Education With Global Career Milestones
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Discover the resources, academic benefits, and state-of-the-art facilities that make ISMT College Nepal’s preferred educational hub.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800/50 shadow-sm hover:border-accent-500/30 transition-all flex flex-col gap-4 group"
            >
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800/40 rounded-xl flex items-center justify-center transition-colors group-hover:bg-primary-500 group-hover:text-white">
                {item.icon}
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">{item.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admission Process Horizontal Timeline */}
      <section className="bg-primary-50 dark:bg-slate-900/60 py-20 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Easy Enrollment</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display leading-snug">
              Our Straightforward Admission Process
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Step into your academic future in four easy phases. Our dedicated admissions council guides you through each detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative mt-12">
            <div className="hidden md:block absolute top-1/4 left-10 right-10 h-0.5 bg-slate-200 dark:bg-slate-800 -z-0" />
            
            <div className="relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform z-10">
              <div className="w-10 h-10 bg-accent-500 text-white rounded-full flex items-center justify-center font-bold text-sm font-display shadow-md shadow-accent-500/15">
                1
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Apply Online</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Complete our quick admission registration form online.</p>
              </div>
            </div>

            <div className="relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform z-10">
              <div className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm font-display shadow-md shadow-primary-500/15">
                2
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Submit Docs</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Upload required +2/A level certificates and transcript credentials.</p>
              </div>
            </div>

            <div className="relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform z-10">
              <div className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm font-display shadow-md">
                3
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Interview</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Engage in an exploratory meeting with our academic counselors.</p>
              </div>
            </div>

            <div className="relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform z-10">
              <div className="w-10 h-10 bg-accent-500 text-white rounded-full flex items-center justify-center font-bold text-sm font-display shadow-md shadow-accent-500/15">
                4
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-display">Confirmation</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Secure your offer letter and formalize scholarship options.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Student Stories</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display leading-snug">
            What Our Students & Alumni Say
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Real stories, achievements, and technical growth feedback from graduates working across international systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800/60 shadow-sm flex flex-col gap-6"
            >
              <div className="flex gap-1">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-500 text-accent-500" />
                ))}
              </div>
              <p className="text-slate-600 dark:text-slate-300 italic text-xs leading-relaxed flex-1">
                "{test.text}"
              </p>
              <div className="flex items-center gap-3.5 border-t border-slate-50 dark:border-slate-800/40 pt-4">
                <img 
                  src={test.photo} 
                  alt={test.name} 
                  className="w-10 h-10 rounded-full object-cover shadow"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">{test.name}</h4>
                  <p className="text-[11px] text-slate-400">{test.program}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Events & Seminars Section */}
      <section className="bg-white dark:bg-slate-900/40 py-20 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <span className="text-xs font-bold text-accent-500 uppercase tracking-widest block font-display">Get Involved</span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">Upcoming Events & Hackathons</h2>
            </div>
            <button 
              onClick={() => onNavigate('events')}
              className="px-5 py-2.5 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100 dark:border-slate-700/60"
            >
              See All Campus Events
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((evt) => (
                <div 
                  key={evt.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/60 overflow-hidden shadow-sm flex flex-col hover:-translate-y-1 transition-transform"
                >
                  <div className="h-44 relative overflow-hidden bg-slate-100 shrink-0">
                    <img 
                      src={evt.imageUrl} 
                      alt={evt.title} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-4 left-4 bg-accent-500 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md">
                      {evt.category}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1 gap-2.5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{evt.date}</span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white font-display leading-snug">{evt.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                      {evt.description.substring(0, 100)}...
                    </p>
                    <span className="text-[10px] text-slate-400 italic">Venue: {evt.venue}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center col-span-3">No upcoming events listed at this time.</p>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
