export type ProjectCategory = 'all' | 'web-design' | 'graphic-design' | 'digital-marketing';

export interface CaseStudyDetails {
  clientBackground: string;
  challenge: string;
  solution: string;
  keyDeliverables: string[];
  toolsUsed: string[];
  results: {
    metric: string;
    label: string;
  }[];
  testimonialQuote?: {
    quote: string;
    author: string;
    title: string;
  };
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  categoryLabel: string;
  image: string;
  shortDescription: string;
  tags: string[];
  metricsBadge: string;
  year: string;
  featured: boolean;
  caseStudy: CaseStudyDetails;
}

export interface ServicePackage {
  id: string;
  title: string;
  category: ProjectCategory;
  iconName: string;
  tagline: string;
  description: string;
  features: string[];
  popularAddOns: string[];
  deliverables: string[];
  deliverableTime: string;
  startingPrice: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  highlightMetric: string;
  serviceCategory: string;
}

export interface AuditResult {
  websiteScore: number;
  designQuality: string;
  conversionOptimization: string;
  marketingStrategy: string[];
  designTips: string[];
  estimatedGrowth: string;
}

export interface EstimatorState {
  category: ProjectCategory;
  selectedServices: string[];
  selectedAddons: string[];
  timeline: string; // 'rush' | 'standard' | 'flexible'
  projectGoal: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceInterest: string;
  budgetRange: string;
  timeline: string;
  message: string;
}
