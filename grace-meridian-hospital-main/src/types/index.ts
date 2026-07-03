export interface Department {
  id: string;
  slug: string;
  name: string;
  icon: string;
  shortDescription: string;
  overview: string[];
  conditionsTreated: string[];
  services: string[];
  doctorIds: string[];
  faqs: { question: string; answer: string }[];
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  title: string;
  departmentId: string;
  photo: string;
  bio: string;
  education: string[];
  certifications: string[];
  languages: string[];
  yearsExperience: number;
  areasOfExpertise: string[];
  availability: string;
  reviews: { author: string; rating: number; comment: string }[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Wellness' | 'Nutrition' | 'Chronic Disease' | 'Maternal Health' | 'Preventive Care';
  author: string;
  authorBio: string;
  publishDate: string;
  readTime: number;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  condition: string;
  quote: string;
  department: string;
  rating: number;
}

export interface AppointmentFormData {
  departmentId: string;
  doctorId: string;
  date: Date | undefined;
  timeSlot: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  dateOfBirth: string;
  reason: string;
  patientType: 'new' | 'returning';
}
