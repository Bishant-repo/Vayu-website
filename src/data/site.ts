import type { JsonLdObject, PillarItem, ProcessStep } from '../types';

export const SITE_CONFIG = {
  brandName: 'VAYU Technology Labs',
  shortName: 'VAYU',
  tagline: 'Intelligence in Motion.',
  positioning: 'Helping Businesses Build Their Digital Presence.',
  baseUrl: 'https://vayutechlabs.com',
  primaryMarket: 'Nepal',
  secondaryMarket: 'International',
  contactPlaceholders: {
    email: '[Placeholder: Official Email — e.g., hello@vayutechlabs.com]',
    phone: '[Placeholder: Official Phone / Direct Line — Kathmandu, Nepal]',
    whatsapp: '[Placeholder: Official WhatsApp Business Number]',
    address: '[Placeholder: Kathmandu Office Address, Nepal]',
    hours: 'Sunday – Friday · 10:00 – 18:00 NPT (UTC+05:45)',
  },
  socialPlaceholders: [
    { label: 'Instagram', handle: '[Placeholder: @vayutechlabs]', url: '#social-instagram' },
    { label: 'LinkedIn', handle: '[Placeholder: VAYU Technology Labs]', url: '#social-linkedin' },
    { label: 'Facebook', handle: '[Placeholder: VAYU Technology Labs]', url: '#social-facebook' },
    { label: 'YouTube', handle: '[Placeholder: VAYU Media Network]', url: '#social-youtube' },
    { label: 'X / Twitter', handle: '[Placeholder: @vayutechlabs]', url: '#social-x' },
  ],
} as const;

export const WHY_VAYU_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Creative-First Thinking',
    description:
      'Every engagement starts with narrative clarity, visual distinction, and cultural fluency—never generic templates or disposable social posts.',
  },
  {
    index: '02',
    title: 'Strategic Execution',
    description:
      'Content calendars, paid campaigns, and brand systems are anchored to clear commercial goals rather than vanity activity.',
  },
  {
    index: '03',
    title: 'Technology-Enabled Solutions',
    description:
      'When your growth calls for custom web architecture, AI automation, or analytics dashboards, our engineering team builds directly alongside our creatives.',
  },
  {
    index: '04',
    title: 'Integrated Digital Marketing',
    description:
      'Social media, short-form video, search visibility, paid media, and conversion landing pages operate as one connected system.',
  },
  {
    index: '05',
    title: 'Client Collaboration',
    description:
      'Structured communication, transparent deliverables, and honest reporting keep leadership teams in Nepal and abroad aligned at every milestone.',
  },
  {
    index: '06',
    title: 'Performance-Driven Decisions',
    description:
      'We evaluate creative resonance, funnel behavior, and campaign attribution continuously so budgets flow toward what genuinely compounds.',
  },
];

export const VAYU_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Audit your current digital presence, audience behavior, market positioning in Nepal or target international regions, and immediate growth bottlenecks.',
  },
  {
    number: '02',
    title: 'Strategize',
    description:
      'Define messaging architecture, channel priorities, creative direction, campaign funnels, and the exact technical stack needed to support them.',
  },
  {
    number: '03',
    title: 'Create',
    description:
      'Produce scroll-stopping short-form video, editorial brand visuals, conversion copy, and clean digital interfaces tailored to your brand voice.',
  },
  {
    number: '04',
    title: 'Execute',
    description:
      'Deploy multi-channel social management, targeted Meta & Google campaigns, web experiences, and workflow automations with disciplined cadence.',
  },
  {
    number: '05',
    title: 'Optimize',
    description:
      'Measure audience retention, lead quality, and conversion signals every cycle—refining creative hooks, targeting, and technical workflows continuously.',
  },
];

export function buildOrganizationSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.baseUrl,
    slogan: SITE_CONFIG.tagline,
    description:
      'VAYU Technology Labs is a creative technology agency and digital ventures studio based in Nepal, helping businesses build their digital presence through creative strategy, social media, content, branding, digital marketing, and intelligent technology.',
    areaServed: ['Nepal', 'Worldwide'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kathmandu',
      addressCountry: 'NP',
    },
  };
}

export function buildWebSiteSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.baseUrl,
    description: SITE_CONFIG.positioning,
  };
}

export function buildProfessionalServiceSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.baseUrl,
    description:
      'Creative technology agency in Nepal specializing in social media management, content creation, digital marketing, branding, lead generation, web development, and AI automation.',
    areaServed: [
      { '@type': 'Country', name: 'Nepal' },
      { '@type': 'Place', name: 'International' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kathmandu',
      addressCountry: 'NP',
    },
    serviceType: [
      'Social Media Management',
      'Content Creation & Management',
      'Digital Marketing & Advertising',
      'Branding & Creative Design',
      'Lead Generation & Conversion',
      'Website Design & Development',
      'AI Integration & Automation',
    ],
  };
}
