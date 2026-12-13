export type ServiceTier = 'primary' | 'technology';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  tier: ServiceTier;
  tierLabel: string;
  tagline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1: string;
  overview: string[];
  problemsAddressed: string[];
  deliverables: string[];
  benefits: {
    title: string;
    detail: string;
  }[];
  process: ProcessStep[];
  faqs: FAQItem[];
  relatedSlugs: string[];
  ctaHeadline: string;
  ctaSubtext: string;
}

export type VentureStatus = 'In Development' | 'Coming Soon' | 'Concept Architecture';

export interface VentureItem {
  id: string;
  index: string;
  name: string;
  workingNameNote?: string;
  category: string;
  status: VentureStatus;
  tagline: string;
  purpose: string;
  mission: string;
  keyFeatures: string[];
  audience: string;
  markKey: 'media' | 'plate' | 'heritage' | 'sawari' | 'clothing';
  image: string;
  imageAlt: string;
}

export type WorkCategory =
  | 'All'
  | 'Social Media'
  | 'Content Creation'
  | 'Branding'
  | 'Digital Marketing'
  | 'Websites'
  | 'Software & AI';

export interface WorkShowcaseItem {
  id: string;
  index: string;
  title: string;
  label: 'Venture Showcase' | 'Concept Showcase' | 'Internal Prototype';
  category: Exclude<WorkCategory, 'All'>;
  secondaryCategories: Exclude<WorkCategory, 'All'>[];
  sector: string;
  challenge: string;
  strategy: string;
  execution: string;
  deliverables: string[];
  relatedServiceSlug: string;
  relatedVentureId?: string;
  image: string;
  imageAlt: string;
}

export type InsightCategory =
  | 'All'
  | 'Digital Marketing'
  | 'Social Media'
  | 'Branding'
  | 'Content Strategy'
  | 'AI & Automation'
  | 'Digital Transformation';

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<InsightCategory, 'All'>;
  readingTime: string;
  publishedDate: string;
  authorLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  takeaways: string[];
  sections: InsightSection[];
  relatedServiceSlugs: string[];
  image: string;
  imageAlt: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface TeamPlaceholder {
  index: string;
  roleTitle: string;
  department: 'Creative & Growth' | 'Brand & Content' | 'Technology & AI' | 'Ventures & Strategy';
  focus: string;
}

export interface JsonLdObject {
  '@context': 'https://schema.org';
  '@type': string;
  [key: string]: unknown;
}
