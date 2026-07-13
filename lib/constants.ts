/**
 * Constants used throughout the application
 */

export const SITE_CONFIG = {
  name: 'Dare Web Studio',
  description: 'Premium web design agency specializing in hospitality websites',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://darewebstudio.com',
  email: 'hello@darewebstudio.com',
  phone: '+977-1-XXXXXXX',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '',
  address: 'Kathmandu, Nepal',
  socials: {
    instagram: 'https://instagram.com/codingwithdare',
    youtube: 'https://youtube.com/@dareadventure',
    twitter: 'https://twitter.com/codingwithdare',
    linkedin: 'https://linkedin.com/company/darewebstudio',
  },
};

export const SERVICES = [
  {
    id: 'hotel-websites',
    title: 'Hotel Websites',
    description: 'Custom websites for luxury hotels with booking integration',
  },
  {
    id: 'restaurant-sites',
    title: 'Restaurant Websites',
    description: 'Modern restaurant sites with menu management and reservations',
  },
  {
    id: 'luxury-brands',
    title: 'Luxury Brands',
    description: 'Premium web experiences for luxury hospitality brands',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    description: 'Full-featured online stores for hospitality products',
  },
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'hotel', label: 'Hotels' },
  { id: 'restaurant', label: 'Restaurants' },
  { id: 'luxury-brand', label: 'Luxury Brands' },
];

export const PRICING_TIERS = [
  {
    name: 'Starter',
    price: 1999,
    description: 'Perfect for small hospitality businesses',
  },
  {
    name: 'Professional',
    price: 4999,
    description: 'Ideal for growing hotels and restaurants',
  },
  {
    name: 'Enterprise',
    price: null,
    description: 'Custom solutions for large organizations',
  },
];

export const LEAD_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'lost', label: 'Lost' },
  { value: 'converted', label: 'Converted' },
];

export const CONTACT_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'read', label: 'Read' },
  { value: 'replied', label: 'Replied' },
];
