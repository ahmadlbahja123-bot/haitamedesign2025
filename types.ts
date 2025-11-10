
export enum Page {
  Home = 'Home',
  Portfolio = 'Portfolio',
  Services = 'Services',
  About = 'About',
  Testimonials = 'Testimonials',
  Blog = 'Blog',
  Contact = 'Contact',
}

export type PortfolioCategory = 'Wedding' | 'Evening Glam' | 'Editorial' | 'Bridal Trials';

export interface PortfolioItem {
  id: number;
  imageUrl: string;
  category: PortfolioCategory;
  title: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  price: string;
  details: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  event: string;
  imageUrl: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  content: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}
