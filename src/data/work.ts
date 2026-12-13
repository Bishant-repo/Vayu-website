import type { WorkShowcaseItem } from '../types';

/**
 * ZERO FABRICATION POLICY:
 * Every entry below is explicitly labeled as an internal Venture Showcase,
 * Internal Prototype, or Concept Showcase demonstrating VAYU's methodology
 * and capabilities. Zero fabricated client names, fake logos, or invented metrics.
 */
export const WORK_SHOWCASES: WorkShowcaseItem[] = [
  {
    id: 'showcase-vayu-media-system',
    index: '01',
    title: 'VAYU Media Network — Editorial Format & Distribution System',
    label: 'Venture Showcase',
    category: 'Content Creation',
    secondaryCategories: ['Social Media', 'Branding'],
    sector: 'Digital Media & Original Programming (Owned Venture)',
    challenge:
      'Digital audiences in Nepal are saturated with repetitive trend-chasing clips that lack editorial voice or repeatable visual recognition across Instagram, YouTube, and TikTok.',
    strategy:
      'Architect a modular multi-format content system anchored on crisp 3-second visual hooks, recurring series identity frames, and bilingual storytelling scripts designed for native vertical distribution.',
    execution:
      'Developed the editorial brand architecture, motion title guidelines, script templates, and platform-specific publishing workflows powering VAYU Media Network’s upcoming launch slate.',
    deliverables: [
      'Multi-Channel Content Architecture',
      'Short-Form Video Hook & Script System',
      'Editorial Motion Graphics Kit',
      'Cross-Platform Distribution Playbook',
    ],
    relatedServiceSlug: 'content-creation',
    relatedVentureId: 'vayu-media-network',
    image: '/images/venture-media.svg',
    imageAlt: 'VAYU Media Network editorial format and content distribution visual',
  },
  {
    id: 'showcase-nepal-on-a-plate',
    index: '02',
    title: 'Nepal on a Plate — Culinary Brand & Discovery Experience',
    label: 'Venture Showcase',
    category: 'Branding',
    secondaryCategories: ['Social Media', 'Websites'],
    sector: 'Food, Culture & Culinary Discovery (Owned Venture)',
    challenge:
      'Nepal’s regional cuisines and neighborhood kitchens are rich in history yet fragmented across informal reviews and inconsistent food-vlogging formats without structured discovery.',
    strategy:
      'Position Nepal on a Plate as an editorial culinary archive—combining warm visual storytelling, structured dish taxonomy, and mobile-first discovery for both Kathmandu locals and international travelers.',
    execution:
      'Crafted the venture positioning, typographic editorial layout language, regional dish content pillars, and structured web discovery prototype engineered for high-intent food search queries.',
    deliverables: [
      'Venture Brand Positioning & Identity System',
      'Editorial Visual & Photography Direction',
      'Social Storytelling Pillars',
      'SEO-Structured Discovery Architecture',
    ],
    relatedServiceSlug: 'branding-creative-design',
    relatedVentureId: 'nepal-on-a-plate',
    image: '/images/venture-plate.svg',
    imageAlt: 'Nepal on a Plate culinary brand identity and visual discovery illustration',
  },
  {
    id: 'showcase-nepali-sawari-platform',
    index: '03',
    title: 'Nepali Sawari — EV & Automotive Information Architecture',
    label: 'Venture Showcase',
    category: 'Websites',
    secondaryCategories: ['Digital Marketing', 'Software & AI'],
    sector: 'Automotive & Electric Mobility in Nepal (Owned Venture)',
    challenge:
      'Prospective EV and vehicle buyers in Nepal struggle to compare real-world specs—ground clearance, hilly range, battery warranty, and variant pricing—across scattered dealership PDFs and social posts.',
    strategy:
      'Build a clean, structured comparison platform centered around high-intent Nepali buyer search queries, transparent spec normalization, and rapid mobile browsing.',
    execution:
      'Designed the structured vehicle data schema, comparison UX wireframes, SEO landing taxonomy, and modular web architecture for Nepal’s automotive & EV research journey.',
    deliverables: [
      'Structured Comparison UX & Wireframes',
      'Technical SEO & Search Taxonomy',
      'Modular Web Platform Architecture',
      'Editorial Review & Spec Standards',
    ],
    relatedServiceSlug: 'website-development',
    relatedVentureId: 'nepali-sawari',
    image: '/images/venture-sawari.svg',
    imageAlt: 'Nepali Sawari electric vehicle comparison platform visual',
  },
  {
    id: 'showcase-nepali-heritage-map',
    index: '04',
    title: 'Nepali Heritage (Working Name) — Spatial Cultural Discovery Prototype',
    label: 'Internal Prototype',
    category: 'Software & AI',
    secondaryCategories: ['Websites', 'Content Creation'],
    sector: 'Cultural & Historical Mapping (Owned Venture)',
    challenge:
      'Architectural heritage sites, courtyards, and living festival histories across Nepal are rarely presented in an interactive, mobile-friendly spatial guide accessible to modern explorers.',
    strategy:
      'Pair clean geospatial exploration with curated editorial heritage records so visitors can explore sites by era, architectural style, or walking trail without visual clutter.',
    execution:
      'Prototyped the interactive map data model, heritage card hierarchy, mobile field-discovery layout, and editorial documentation workflow.',
    deliverables: [
      'Interactive Map Interface Prototype',
      'Cultural Record Content Schema',
      'Curated Walking Trail Framework',
      'Mobile-First UI Architecture',
    ],
    relatedServiceSlug: 'custom-software-development',
    relatedVentureId: 'nepali-heritage',
    image: '/images/venture-heritage.svg',
    imageAlt: 'Nepali Heritage interactive cultural map prototype illustration',
  },
  {
    id: 'showcase-growth-funnel-blueprint',
    index: '05',
    title: 'Hospitality & Retail Growth Funnel — Integrated Social + Lead System',
    label: 'Concept Showcase',
    category: 'Digital Marketing',
    secondaryCategories: ['Social Media', 'Content Creation'],
    sector: 'Service & Consumer Brands Capability Blueprint',
    challenge:
      'Many consumer and hospitality businesses in Kathmandu run disconnected social posts and boosted ads without clear attribution, consistent visual hierarchy, or structured inquiry follow-up.',
    strategy:
      'Unify organic short-form storytelling, Meta & Google campaign architecture, focused mobile landing pages, and WhatsApp lead qualification into a single closed-loop growth system.',
    execution:
      'Built VAYU’s repeatable client campaign architecture: creative testing matrices, GA4 & pixel event templates, landing page wireframes, and automated CRM lead-routing blueprints ready for client deployment.',
    deliverables: [
      'Full-Funnel Meta & Google Campaign Blueprint',
      'Creative Hook Testing Matrix',
      'Conversion Landing Page Framework',
      'WhatsApp & CRM Lead Qualification Flow',
    ],
    relatedServiceSlug: 'digital-marketing',
    image: '/images/digital-growth.svg',
    imageAlt: 'Hospitality and retail growth funnel elevation analytics visual',
  },
  {
    id: 'showcase-vayu-clothing-drop',
    index: '06',
    title: 'VAYU Clothing — Minimal Apparel Brand & Social Drop Architecture',
    label: 'Venture Showcase',
    category: 'Social Media',
    secondaryCategories: ['Branding', 'Content Creation'],
    sector: 'Direct-to-Consumer Apparel & Merch (Owned Venture)',
    challenge:
      'Launching an independent minimalist apparel label in Nepal requires building genuine cultural anticipation and editorial desirability long before a single product listing goes live.',
    strategy:
      'Design a drop-focused social launch architecture pairing tactile behind-the-scenes production reels, typographic lookbook visuals, and community waitlist capture.',
    execution:
      'Created the capsule brand language, drop countdown social narrative, lookbook visual layout standards, and D2C storefront specification.',
    deliverables: [
      'Apparel Identity & Minimal Graphic System',
      'Pre-Launch Social Narrative & Teaser Plan',
      'Editorial Lookbook Direction',
      'D2C Drop Waitlist Architecture',
    ],
    relatedServiceSlug: 'social-media-management',
    relatedVentureId: 'vayu-clothing',
    image: '/images/venture-clothing.svg',
    imageAlt: 'VAYU Clothing minimalist alpine apparel launch visual',
  },
];
