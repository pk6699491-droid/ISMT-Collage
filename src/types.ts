/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: 'student' | 'admin';
  createdAt: string;
}

export interface Student {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  address: string;
  program: string;
  academicQualification: string;
  documentUrl: string;
  admissionStatus: 'pending' | 'interview_scheduled' | 'approved' | 'rejected';
  enrollmentDate: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  duration: string;
  level: string;
  description: string;
  modules: string[];
  careerOpportunities: string[];
  imageUrl: string;
}

export interface Faculty {
  id: string;
  name: string;
  position: string;
  qualification: string;
  department: string;
  email: string;
  linkedin: string;
  photoUrl: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  venue: string;
  description: string;
  category: 'seminar' | 'hackathon' | 'graduation' | 'sports';
  type: 'upcoming' | 'past';
  imageUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'campus_life' | 'labs' | 'events' | 'sports' | 'activities';
  type: 'photo' | 'video';
  url: string;
}

export interface Blog {
  id: string;
  title: string;
  author: string;
  category: 'technology' | 'business' | 'research' | 'success';
  content: string;
  imageUrl: string;
  date: string;
  views: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read';
  createdAt: string;
}

export interface Admission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  program: string;
  academicQualification: string;
  documentUrl: string;
  status: 'pending' | 'interview_scheduled' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Newsletter {
  id: string;
  email: string;
  createdAt: string;
}
