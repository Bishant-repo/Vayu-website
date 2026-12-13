import { useEffect } from 'react';
import { SITE_CONFIG } from '../../data/site';
import type { JsonLdObject } from '../../types';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
  ogImage?: string;
  schemas?: JsonLdObject[];
  noIndex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SEOHead({
  title,
  description,
  canonicalPath,
  keywords,
  ogType = 'website',
  ogImage = '/og-default.svg',
  schemas = [],
  noIndex = false,
}: SEOHeadProps) {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_CONFIG.baseUrl}${normalizedPath === '/' ? '' : normalizedPath}`;
    const absoluteImage = ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.baseUrl}${ogImage}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    if (keywords && keywords.length > 0) {
      upsertMeta('name', 'keywords', keywords.join(', '));
    }
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);

    // Twitter Cards
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    // JSON-LD Structured Data
    const existingScripts = document.head.querySelectorAll('script[data-vayu-jsonld="true"]');
    existingScripts.forEach((script) => script.remove());

    const createdScripts: HTMLScriptElement[] = schemas.map((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.vayuJsonld = 'true';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      return script;
    });

    return () => {
      createdScripts.forEach((script) => script.remove());
    };
  }, [title, description, canonicalPath, keywords, ogType, ogImage, schemas, noIndex]);

  return null;
}
