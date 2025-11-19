
export type Language = 'es' | 'ca' | 'en';

export interface LocalizedContent {
  es: string;
  ca: string;
  en: string;
}

export interface Project {
  id: string;
  name: string;
  role: LocalizedContent;
  period: LocalizedContent;
  description: LocalizedContent;
  technologies?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: LocalizedContent;
  period: LocalizedContent;
  location: string;
  description: LocalizedContent; 
  technologies?: string[];
  logoUrl?: string;
  projects?: Project[];
}

export interface Education {
  id: string;
  institution: string;
  degree: LocalizedContent;
  period: string;
  grade?: string;
  awards?: LocalizedContent;
}

export type CertificationCategory = 'angular' | 'react' | 'web' | 'backend' | 'language';

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills?: string[];
  category: CertificationCategory;
}

// Updated categories: merged student into colleague/academic logic
export type TestimonialCategory = 'manager' | 'colleague' | 'teacher' | 'classmate' | 'student';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: LocalizedContent;
  date: string;
  status: 'VISIBLE' | 'HIDDEN';
  category: TestimonialCategory;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'soft';
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  title: LocalizedContent;
  headline: LocalizedContent;
  location: string;
  email: string;
  summary: LocalizedContent;
  languages: { 
    name: LocalizedContent; 
    level: LocalizedContent; 
    proficiency: number; // 0-100
  }[];
}

export interface FilterQuestion {
  id: string;
  text: string;
  requiredAnswer: boolean; // true for YES, false for NO
  failMessage: string;
}

export interface UIStrings {
  nav: {
    about: string;
    experience: string;
    skills: string;
    certifications: string;
    testimonials: string;
    contact: string;
  };
  hero: {
    badge: string;
    viewWork: string;
  };
  about: {
    title: string;
    education: string;
    languages: string;
    grade: string;
    readMore: string;
    readLess: string;
    showMore: string;
    showLess: string;
  };
  experience: {
    title: string;
    download: string;
  };
  skills: {
    title: string;
    categories: {
      frontend: string;
      backend: string;
      tools: string;
      soft: string;
    };
  };
  certifications: { 
    title: string;
    issued: string;
    credential: string;
    showMore: string;
    showLess: string;
    empty: string;
    filters: {
      all: string;
      angular: string;
      react: string;
      web: string;
      backend: string;
      language: string;
    };
  };
  testimonials: { 
    title: string;
    showMore: string;
    readMore: string;
    readLess: string;
    empty: string;
    filters: {
      all: string;
      manager: string;
      colleague: string;
      academic: string;
    }
  };
  contact: {
    title: string;
    text: string;
    rights: string;
    built: string;
  };
  recruiterFilter: {
    title: string;
    intro: string;
    startButton: string;
    successMessage: string;
    successButton: string;
    rejectTitle: string;
    rejectButton: string;
    yes: string;
    no: string;
    questions: FilterQuestion[];
  }
}
