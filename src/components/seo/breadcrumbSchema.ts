import { SITE_CONFIG } from '../../data/site';
import type { BreadcrumbItem, JsonLdObject } from '../../types';

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.path
        ? {
            item: `${SITE_CONFIG.baseUrl}${item.path === '/' ? '' : item.path}`,
          }
        : {}),
    })),
  };
}
