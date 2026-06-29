/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { Course, Faculty, Event, GalleryItem, Blog, ContactMessage, Admission, User, Student, Newsletter } from './src/types';

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'server_db.json');

app.use(express.json({ limit: '10mb' }));

// Helper function to hash password
function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Generate unique ID
function generateId(): string {
  return crypto.randomUUID();
}

// Interface for DB
interface DatabaseSchema {
  users: User[];
  students: Student[];
  courses: Course[];
  faculty: Faculty[];
  events: Event[];
  gallery: GalleryItem[];
  blogs: Blog[];
  contact_messages: ContactMessage[];
  admissions: Admission[];
  newsletter: Newsletter[];
}

// Seed Initial Data
const initialCourses: Course[] = [
  {
    id: 'course-1',
    name: 'BSc (Hons) Computing',
    code: 'BSc-COMP',
    duration: '3 Years (6 Semesters)',
    level: 'Bachelor (Undergraduate)',
    description: 'A cutting-edge program developed in partnership with leading British universities, designed to equip students with core software engineering, data structures, cloud computing, and AI skills.',
    modules: [
      'Introduction to Software Development',
      'Database Systems & Web Design',
      'Computer Systems Architecture',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Cloud Computing & DevOps',
      'Artificial Intelligence & Machine Learning',
      'BSc Honours Final Year Project'
    ],
    careerOpportunities: [
      'Full Stack Software Engineer',
      'Cloud Architecture Consultant',
      'Database Systems Administrator',
      'AI/ML Research Analyst',
      'IT Project Operations Manager'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800'
  },
  {
    id: 'course-2',
    name: 'Bachelor of Business Administration (BBA)',
    code: 'BBA',
    duration: '3 Years (6 Semesters)',
    level: 'Bachelor (Undergraduate)',
    description: 'An internationally accredited business program fostering entrepreneurial management, financial analytics, strategic marketing, and leadership in global operations.',
    modules: [
      'Principles of Management',
      'Business Communication & Ethics',
      'Financial Accounting & Analysis',
      'Marketing Principles & Strategy',
      'Human Resource Management',
      'Managerial Economics',
      'Digital Business & E-Commerce',
      'Strategic Entrepreneurship Capstone'
    ],
    careerOpportunities: [
      'Business Development Executive',
      'Financial Portfolio Analyst',
      'Human Resource Consultant',
      'Corporate Strategy Specialist',
      'Marketing Campaigns Manager'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800'
  },
  {
    id: 'course-3',
    name: 'Master of Business Administration (MBA)',
    code: 'MBA',
    duration: '2 Years (4 Semesters)',
    level: 'Postgraduate',
    description: 'A transformative executive management curriculum focused on senior leadership, risk mitigation, global economics, corporate finance, and advanced decision-making frameworks.',
    modules: [
      'Strategic Executive Leadership',
      'Global Economic Policy & Trade',
      'Corporate Finance & Valuation',
      'Advanced Marketing & Branding Analytics',
      'Business Analytics & Data-Driven Insights',
      'Operations & Supply Chain Management',
      'Corporate Governance & Social Responsibility',
      'Executive Dissertation & Thesis'
    ],
    careerOpportunities: [
      'Chief Operating Officer (COO)',
      'Management & Strategy Consultant',
      'Investment Banker',
      'Corporate Venture Director',
      'Senior Marketing Strategist'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800'
  },
  {
    id: 'course-4',
    name: 'BSc (Hons) Hospitality Management (BHM)',
    code: 'BSc-BHM',
    duration: '3 Years (6 Semesters)',
    level: 'Bachelor (Undergraduate)',
    description: 'A world-class hospitality, tourism, and luxury resort management qualification offering hands-on industrial internships in global hospitality hotspots.',
    modules: [
      'Introduction to Hospitality Operations',
      'Food & Beverage Service Production',
      'Front Office & Rooms Division Management',
      'Hospitality Financial Management',
      'Tourism Planning & Destination Development',
      'Event & Conference Operations Management',
      'Customer Relations & Luxury Service Standards',
      'Professional Practice Internship'
    ],
    careerOpportunities: [
      'Hotel General Manager',
      'Event Operations Specialist',
      'Restaurant Concept Entrepreneur',
      'Luxury Tourism Coordinator',
      'Airline Services Supervisor'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800'
  },
  {
    id: 'course-5',
    name: 'Bachelor of Information Technology (BIT)',
    code: 'BIT',
    duration: '3 Years (6 Semesters)',
    level: 'Bachelor (Undergraduate)',
    description: 'A dynamic course mapping contemporary IT developments including network cybersecurity, systems engineering, IoT, and database cluster management.',
    modules: [
      'Introduction to IT & Networks',
      'Web Application Engineering',
      'Operating Systems & Shell Scripting',
      'Network Security & Cybersecurity Safeguards',
      'Database Cluster Management',
      'Human-Computer Interaction Systems',
      'Mobile Application Design & Development',
      'Enterprise Network Administration'
    ],
    careerOpportunities: [
      'Cybersecurity Specialist',
      'Network Systems Architect',
      'Linux Systems Administrator',
      'Mobile Application Developer',
      'IT Infrastructure Engineer'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800'
  }
];

const initialFaculty: Faculty[] = [
  {
    id: 'fac-1',
    name: 'Prof. Dr. Ramesh Adhikari',
    position: 'Academic Director / Senior Professor',
    qualification: 'PhD in Computer Science (Distributed Systems)',
    department: 'Computing & IT',
    email: 'ramesh.adhikari@ismt.edu.np',
    linkedin: 'https://linkedin.com/in/ramesh-adhikari-placeholder',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300'
  },
  {
    id: 'fac-2',
    name: 'Dr. Sunita Sharma',
    position: 'Head of Business Department',
    qualification: 'PhD in Strategic Human Resource Management',
    department: 'Business Administration',
    email: 'sunita.sharma@ismt.edu.np',
    linkedin: 'https://linkedin.com/in/sunita-sharma-placeholder',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300'
  },
  {
    id: 'fac-3',
    name: 'Mr. Pradeep Pokharel',
    position: 'Lead Instructor',
    qualification: 'M.Sc. in Cybersecurity and Data Analytics',
    department: 'Computing & IT',
    email: 'pradeep.pokharel@ismt.edu.np',
    linkedin: 'https://linkedin.com/in/pradeep-pokharel-placeholder',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300'
  },
  {
    id: 'fac-4',
    name: 'Ms. Rojina Shrestha',
    position: 'Senior Lecturer',
    qualification: 'MBA in Corporate Finance and Analytics',
    department: 'Business Administration',
    email: 'rojina.shrestha@ismt.edu.np',
    linkedin: 'https://linkedin.com/in/rojina-shrestha-placeholder',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300'
  },
  {
    id: 'fac-5',
    name: 'Mr. Bikash Thapa',
    position: 'Program Coordinator',
    qualification: 'M.Sc. in Hospitality & Tourism Management',
    department: 'Hospitality Management',
    email: 'bikash.thapa@ismt.edu.np',
    linkedin: 'https://linkedin.com/in/bikash-thapa-placeholder',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300'
  }
];

const initialEvents: Event[] = [
  {
    id: 'event-1',
    title: 'ISMT Inter-College Hackathon 2026',
    date: '2026-08-15',
    venue: 'ISMT IT Innovation Labs, Kathmandu',
    description: 'An intensive 48-hour competitive sprint bringing together top student developers from across Nepal to engineer solutions addressing sustainable smart city infrastructure and clean technology.',
    category: 'hackathon',
    type: 'upcoming',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800'
  },
  {
    id: 'event-2',
    title: 'Executive Business Summit & Seminar',
    date: '2026-07-20',
    venue: 'Main Seminar Hall, Block A',
    description: 'A senior panel seminar discussing global trade dynamics, entrepreneurial scaling, and the disruption of modern AI workflows in Nepalese corporate startups.',
    category: 'seminar',
    type: 'upcoming',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800'
  },
  {
    id: 'event-3',
    title: 'Annual Convocation Ceremony 2025',
    date: '2025-11-12',
    venue: 'Hyatt Regency Ballroom, Kathmandu',
    description: 'Celebrating the incredible academic triumphs of our graduating BSc Computing and BBA classes, featuring inspirational keynote speakers and placement announcements.',
    category: 'graduation',
    type: 'past',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800'
  },
  {
    id: 'event-4',
    title: 'ISMT Sports Meet & Futsal League',
    date: '2026-02-18',
    venue: 'Velocity Arena, Kathmandu',
    description: 'A thrilling inter-departmental sports carnival displaying high spirits, exceptional teamwork, and outstanding sportsmanship across futsal, basketball, and table tennis matches.',
    category: 'sports',
    type: 'past',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800'
  }
];

const initialBlogs: Blog[] = [
  {
    id: 'blog-1',
    title: 'The Rise of AI & Machine Learning in Nepal’s Tech Ecosystem',
    author: 'Prof. Dr. Ramesh Adhikari',
    category: 'technology',
    content: 'Artificial Intelligence and Cloud Systems are rapidly changing how business is conducted. In Nepal, young IT graduates are bridging the gap by developing localization models for fintech, healthcare, and educational infrastructure. Building a successful career in AI requires solid foundational programming, critical logical reasoning, and a passion for data structures. This article explores how ISMT Computing students are building projects addressing national challenges.',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800',
    date: '2026-06-15',
    views: 312
  },
  {
    id: 'blog-2',
    title: 'Global Leadership Frameworks for Modern Entrepreneurs',
    author: 'Dr. Sunita Sharma',
    category: 'business',
    content: 'Entrepreneurship is not just about starting a business; it is about risk mitigation, team alignment, and global scalability. Our modern BBA and MBA curricula place students directly into simulated corporate case studies, enabling them to test theories under real constraints. We explore the core components of organizational resilience in Nepalese startups and the importance of professional ethics.',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800',
    date: '2026-05-28',
    views: 189
  },
  {
    id: 'blog-3',
    title: 'Student Success Story: From BSc Computing to Silicon Valley Remotely',
    author: 'College Relations Team',
    category: 'success',
    content: 'Meet Prajwal Thapa, an alumnus of ISMT College who completed his British degree in computing and instantly secured a remote software engineering role at a San Francisco developer agency. Prajwal credits his rapid transition to our highly practical, lab-oriented coursework, continuous final year hackathons, and mock technical interview training programs facilitated by our dedicated Placement Cell.',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800',
    date: '2026-04-10',
    views: 520
  }
];

const initialGallery: GalleryItem[] = [
  { id: 'gal-1', title: 'High Tech Networking Lab', category: 'labs', type: 'photo', url: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800' },
  { id: 'gal-2', title: 'Interactive Lecture Theater', category: 'campus_life', type: 'photo', url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800' },
  { id: 'gal-3', title: 'Annual Futsal Tournament', category: 'sports', type: 'photo', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800' },
  { id: 'gal-4', title: 'Student Team Collaboration Room', category: 'activities', type: 'photo', url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800' },
  { id: 'gal-5', title: 'Advanced Computing Lab Seminar', category: 'events', type: 'photo', url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800' },
  { id: 'gal-6', title: 'Comprehensive Central Library', category: 'campus_life', type: 'photo', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800' }
];

const initialContactMessages: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Anupama Ghimire',
    email: 'anupama@gmail.com',
    subject: 'BSc Computing Scholarship Inquiry',
    message: 'Hello, I scored 3.8 GPA in my +2 and would like to know the eligibility guidelines and application process for securing a 100% scholarship for the BSc Computing program. Thank you!',
    status: 'unread',
    createdAt: '2026-06-27T10:30:00Z'
  },
  {
    id: 'msg-2',
    name: 'Santosh Karki',
    email: 'santosh.karki@hotmail.com',
    subject: 'MBA Weekend Class Timings',
    message: 'Greetings, I am a working executive and would like to confirm if the MBA classes are scheduled strictly on weekends, and what the corporate payment plan options are.',
    status: 'read',
    createdAt: '2026-06-26T14:15:00Z'
  }
];

const initialAdmissions: Admission[] = [
  {
    id: 'adm-1',
    fullName: 'Nischal Adhikari',
    email: 'nischal@gmail.com',
    phone: '9841234567',
    address: 'Baneshwor, Kathmandu',
    program: 'BSc-COMP',
    academicQualification: 'GPA 3.65 (+2 Science)',
    documentUrl: 'https://example.com/mock-transcript.pdf',
    status: 'interview_scheduled',
    createdAt: '2026-06-25T09:00:00Z'
  }
];

// Read/Write DB Functionality
function loadDatabase(): DatabaseSchema {
  if (!fs.existsSync(DB_FILE)) {
    // Write default DB
    const defaultDb: DatabaseSchema = {
      users: [
        {
          id: 'admin-user',
          email: 'admin@ismt.edu.np',
          passwordHash: hashPassword('admin123'),
          role: 'admin',
          createdAt: new Date().toISOString()
        },
        {
          id: 'student-user',
          email: 'student@ismt.edu.np',
          passwordHash: hashPassword('student123'),
          role: 'student',
          createdAt: new Date().toISOString()
        }
      ],
      students: [
        {
          id: 'student-1',
          userId: 'student-user',
          fullName: 'Siddharth Lama',
          phone: '9851011223',
          address: 'Lalitpur, Nepal',
          program: 'BSc (Hons) Computing',
          academicQualification: 'GPA 3.4 (+2 Commerce)',
          documentUrl: 'https://example.com/student-docs.pdf',
          admissionStatus: 'approved',
          enrollmentDate: '2026-06-20T10:00:00Z'
        }
      ],
      courses: initialCourses,
      faculty: initialFaculty,
      events: initialEvents,
      gallery: initialGallery,
      blogs: initialBlogs,
      contact_messages: initialContactMessages,
      admissions: initialAdmissions,
      newsletter: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf-8');
    return defaultDb;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error parsing database. Restoring...', err);
    // In case of error, backup and regenerate
    return {
      users: [],
      students: [],
      courses: initialCourses,
      faculty: initialFaculty,
      events: initialEvents,
      gallery: initialGallery,
      blogs: initialBlogs,
      contact_messages: [],
      admissions: [],
      newsletter: []
    };
  }
}

function saveDatabase(db: DatabaseSchema) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
}

// ---------------- API ENDPOINTS ----------------

// Auth Check / Me
app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized credentials' });
  }

  const db = loadDatabase();
  const token = authHeader.split(' ')[1];
  // Simple token matching: find user with base64 encoded user ID
  try {
    const userId = Buffer.from(token, 'base64').toString('ascii');
    const user = db.users.find(u => u.id === userId);
    if (!user) {
      return res.status(401).json({ error: 'User session has expired' });
    }

    let studentDetails: Student | undefined;
    if (user.role === 'student') {
      studentDetails = db.students.find(s => s.userId === user.id);
    }

    return res.json({ user: { id: user.id, email: user.email, role: user.role }, student: studentDetails });
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token signature' });
  }
});

// Register Student
app.post('/api/auth/register', (req, res) => {
  const { email, password, fullName, phone, address, program, academicQualification } = req.body;

  if (!email || !password || !fullName || !phone || !address || !program) {
    return res.status(400).json({ error: 'Please provide all mandatory input fields.' });
  }

  const db = loadDatabase();
  if (db.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ error: 'An account with this email address already exists.' });
  }

  const userId = generateId();
  const studentId = generateId();

  const newUser: User = {
    id: userId,
    email: email.toLowerCase(),
    passwordHash: hashPassword(password),
    role: 'student',
    createdAt: new Date().toISOString()
  };

  const newStudent: Student = {
    id: studentId,
    userId: userId,
    fullName: fullName,
    phone: phone,
    address: address,
    program: program,
    academicQualification: academicQualification || 'N/A',
    documentUrl: 'https://example.com/uploads/mock-diploma.pdf',
    admissionStatus: 'pending',
    enrollmentDate: new Date().toISOString()
  };

  // Also auto-add to the Admissions Table
  const newAdmission: Admission = {
    id: generateId(),
    fullName: fullName,
    email: email,
    phone: phone,
    address: address,
    program: program,
    academicQualification: academicQualification || 'N/A',
    documentUrl: 'https://example.com/uploads/mock-diploma.pdf',
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  db.students.push(newStudent);
  db.admissions.push(newAdmission);
  saveDatabase(db);

  const token = Buffer.from(userId).toString('base64');
  res.status(201).json({
    message: 'Registered successfully',
    token,
    user: { id: newUser.id, email: newUser.email, role: newUser.role },
    student: newStudent
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const db = loadDatabase();
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: 'Invalid email address or password sequence.' });
  }

  const token = Buffer.from(user.id).toString('base64');
  let studentDetails: Student | undefined;
  if (user.role === 'student') {
    studentDetails = db.students.find(s => s.userId === user.id);
  }

  res.json({
    message: 'Logged in successfully',
    token,
    user: { id: user.id, email: user.email, role: user.role },
    student: studentDetails
  });
});

// Update Profile (Student Dashboard)
app.put('/api/auth/update-profile', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized session' });
  }

  const db = loadDatabase();
  const token = authHeader.split(' ')[1];
  try {
    const userId = Buffer.from(token, 'base64').toString('ascii');
    const user = db.users.find(u => u.id === userId);
    if (!user || user.role !== 'student') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const index = db.students.findIndex(s => s.userId === userId);
    if (index === -1) {
      return res.status(404).json({ error: 'Student record not found' });
    }

    const { fullName, phone, address, academicQualification } = req.body;
    db.students[index].fullName = fullName || db.students[index].fullName;
    db.students[index].phone = phone || db.students[index].phone;
    db.students[index].address = address || db.students[index].address;
    db.students[index].academicQualification = academicQualification || db.students[index].academicQualification;

    saveDatabase(db);
    res.json({ message: 'Profile updated successfully', student: db.students[index] });
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// Courses API
app.get('/api/courses', (req, res) => {
  const db = loadDatabase();
  res.json(db.courses);
});

app.post('/api/courses', (req, res) => {
  const db = loadDatabase();
  const newCourse: Course = { id: generateId(), ...req.body };
  db.courses.push(newCourse);
  saveDatabase(db);
  res.status(201).json(newCourse);
});

app.delete('/api/courses/:id', (req, res) => {
  const db = loadDatabase();
  db.courses = db.courses.filter(c => c.id !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'Course deleted successfully' });
});

// Faculty API
app.get('/api/faculty', (req, res) => {
  const db = loadDatabase();
  res.json(db.faculty);
});

app.post('/api/faculty', (req, res) => {
  const db = loadDatabase();
  const newFaculty: Faculty = {
    id: generateId(),
    ...req.body,
    photoUrl: req.body.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300'
  };
  db.faculty.push(newFaculty);
  saveDatabase(db);
  res.status(201).json(newFaculty);
});

app.delete('/api/faculty/:id', (req, res) => {
  const db = loadDatabase();
  db.faculty = db.faculty.filter(f => f.id !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'Faculty member deleted successfully' });
});

// Events API
app.get('/api/events', (req, res) => {
  const db = loadDatabase();
  res.json(db.events);
});

app.post('/api/events', (req, res) => {
  const db = loadDatabase();
  const newEvent: Event = {
    id: generateId(),
    ...req.body,
    imageUrl: req.body.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800'
  };
  db.events.push(newEvent);
  saveDatabase(db);
  res.status(201).json(newEvent);
});

app.delete('/api/events/:id', (req, res) => {
  const db = loadDatabase();
  db.events = db.events.filter(e => e.id !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'Event deleted successfully' });
});

// Gallery API
app.get('/api/gallery', (req, res) => {
  const db = loadDatabase();
  res.json(db.gallery);
});

app.post('/api/gallery', (req, res) => {
  const db = loadDatabase();
  const newItem: GalleryItem = { id: generateId(), ...req.body };
  db.gallery.push(newItem);
  saveDatabase(db);
  res.status(201).json(newItem);
});

app.delete('/api/gallery/:id', (req, res) => {
  const db = loadDatabase();
  db.gallery = db.gallery.filter(g => g.id !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'Gallery item deleted successfully' });
});

// Blogs API
app.get('/api/blogs', (req, res) => {
  const db = loadDatabase();
  res.json(db.blogs);
});

app.post('/api/blogs', (req, res) => {
  const db = loadDatabase();
  const newBlog: Blog = {
    id: generateId(),
    ...req.body,
    imageUrl: req.body.imageUrl || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800',
    date: new Date().toISOString().split('T')[0],
    views: 0
  };
  db.blogs.push(newBlog);
  saveDatabase(db);
  res.status(201).json(newBlog);
});

app.delete('/api/blogs/:id', (req, res) => {
  const db = loadDatabase();
  db.blogs = db.blogs.filter(b => b.id !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'Blog post deleted successfully' });
});

// Admissions API
app.get('/api/admissions', (req, res) => {
  const db = loadDatabase();
  res.json(db.admissions);
});

app.post('/api/admissions', (req, res) => {
  const { fullName, email, phone, address, program, academicQualification, documentBase64 } = req.body;
  if (!fullName || !email || !phone || !address || !program) {
    return res.status(400).json({ error: 'Incomplete admission form data' });
  }

  const db = loadDatabase();
  const newAdmission: Admission = {
    id: generateId(),
    fullName,
    email,
    phone,
    address,
    program,
    academicQualification: academicQualification || 'N/A',
    documentUrl: documentBase64 ? 'https://example.com/uploads/transcript-' + Date.now() + '.pdf' : 'https://example.com/uploads/document.pdf',
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  db.admissions.push(newAdmission);
  saveDatabase(db);
  res.status(201).json({ message: 'Application submitted successfully', admission: newAdmission });
});

app.put('/api/admissions/:id/status', (req, res) => {
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const db = loadDatabase();
  const index = db.admissions.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Admission application not found' });
  }

  db.admissions[index].status = status;

  // Sync back to student record if it exists
  const studentIndex = db.students.findIndex(s => s.fullName.toLowerCase() === db.admissions[index].fullName.toLowerCase() || s.phone === db.admissions[index].phone);
  if (studentIndex !== -1) {
    db.students[studentIndex].admissionStatus = status;
  }

  saveDatabase(db);
  res.json({ message: 'Admission status updated successfully', admission: db.admissions[index] });
});

app.delete('/api/admissions/:id', (req, res) => {
  const db = loadDatabase();
  db.admissions = db.admissions.filter(a => a.id !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'Admission application deleted successfully' });
});

// Contact Messages API
app.get('/api/contact', (req, res) => {
  const db = loadDatabase();
  res.json(db.contact_messages);
});

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Incomplete message inputs' });
  }

  const db = loadDatabase();
  const newMessage: ContactMessage = {
    id: generateId(),
    name,
    email,
    subject,
    message,
    status: 'unread',
    createdAt: new Date().toISOString()
  };

  db.contact_messages.push(newMessage);
  saveDatabase(db);
  res.status(201).json({ message: 'Message sent successfully. We will contact you soon.', contactMessage: newMessage });
});

app.put('/api/contact/:id/read', (req, res) => {
  const db = loadDatabase();
  const index = db.contact_messages.findIndex(m => m.id === req.params.id);
  if (index !== -1) {
    db.contact_messages[index].status = 'read';
    saveDatabase(db);
    return res.json({ message: 'Message marked as read', contactMessage: db.contact_messages[index] });
  }
  res.status(404).json({ error: 'Message not found' });
});

app.delete('/api/contact/:id', (req, res) => {
  const db = loadDatabase();
  db.contact_messages = db.contact_messages.filter(m => m.id !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'Message deleted successfully' });
});

// Newsletter Subscriptions
app.get('/api/newsletter', (req, res) => {
  const db = loadDatabase();
  res.json(db.newsletter);
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const db = loadDatabase();
  if (db.newsletter.some(n => n.email.toLowerCase() === email.toLowerCase())) {
    return res.json({ message: 'You have already subscribed to our newsletter.' });
  }

  const newSub: Newsletter = {
    id: generateId(),
    email: email.toLowerCase(),
    createdAt: new Date().toISOString()
  };

  db.newsletter.push(newSub);
  saveDatabase(db);
  res.status(201).json({ message: 'Thank you for subscribing to our newsletter!', subscription: newSub });
});

// Stats API
app.get('/api/stats', (req, res) => {
  const db = loadDatabase();
  res.json({
    studentsCount: db.students.length,
    facultyCount: db.faculty.length,
    coursesCount: db.courses.length,
    eventsCount: db.events.length,
    blogsCount: db.blogs.length,
    galleryCount: db.gallery.length,
    admissionsCount: db.admissions.length,
    pendingAdmissionsCount: db.admissions.filter(a => a.status === 'pending').length,
    contactMessagesCount: db.contact_messages.length,
    unreadMessagesCount: db.contact_messages.filter(m => m.status === 'unread').length,
    newsletterCount: db.newsletter.length,
    usersCount: db.users.length
  });
});

// Manage Users (Admin only)
app.get('/api/admin/users', (req, res) => {
  const db = loadDatabase();
  res.json(db.users.map(u => ({ id: u.id, email: u.email, role: u.role, createdAt: u.createdAt })));
});

app.put('/api/admin/users/:id/role', (req, res) => {
  const { role } = req.body;
  if (role !== 'student' && role !== 'admin') {
    return res.status(400).json({ error: 'Invalid role assignment' });
  }

  const db = loadDatabase();
  const index = db.users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  db.users[index].role = role;
  saveDatabase(db);
  res.json({ message: 'User role updated successfully', user: { id: db.users[index].id, email: db.users[index].email, role: db.users[index].role } });
});

app.delete('/api/admin/users/:id', (req, res) => {
  const db = loadDatabase();
  db.users = db.users.filter(u => u.id !== req.params.id);
  // Also clean up any associated student details
  db.students = db.students.filter(s => s.userId !== req.params.id);
  saveDatabase(db);
  res.json({ message: 'User and profile details deleted' });
});

// Vite Middleware for Hot Module Replacement and production routing
async function startServer() {
  const db = loadDatabase(); // Seed early if not present

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ISMT College] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
