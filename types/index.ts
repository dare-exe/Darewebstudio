/* Core Types */
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
}

export interface Portfolio {
  id: string;
  title: string;
  description: string;
  slug: string;
  image_url: string;
  category: 'hotel' | 'restaurant' | 'luxury-brand';
  client_name: string;
  client_logo?: string;
  url?: string;
  technologies: string[];
  metrics?: {
    conversion_increase?: string;
    traffic_increase?: string;
    engagement_increase?: string;
  };
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon: string;
  features: string[];
  price_starting?: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Pricing {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billing_period: 'monthly' | 'yearly' | 'once';
  features: string[];
  popular: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  author: string;
  category: string;
  tags: string[];
  published: boolean;
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  position: string;
  image_url?: string;
  message: string;
  rating: number;
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  service_interested?: string;
  budget?: string;
  status: 'new' | 'read' | 'replied';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Newsletter {
  id: string;
  email: string;
  subscribed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Analytics {
  id: string;
  metric: string;
  value: number;
  date: string;
  created_at: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  source: 'contact_form' | 'email' | 'whatsapp' | 'direct';
  status: 'new' | 'contacted' | 'qualified' | 'lost' | 'converted';
  project_value?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

/* Form Types */
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_interested?: string;
  message: string;
}

export interface NewsletterFormData {
  email: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

/* API Response Types */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
