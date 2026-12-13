# VAYU Technology Labs — Official Public Website

> **Intelligence in Motion.**  
> Creative technology agency and digital ventures studio based in Nepal.

## Overview

Multi-page, SEO-engineered public website for **VAYU Technology Labs**, built around an **Architectural Minimalism** design system and a **70/30 strategic balance** prioritizing creative strategy, social media management, content creation, branding, digital marketing, and lead generation—backed by web engineering, custom software, AI automation, and data analytics.

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode) + Vite
- **Routing:** React Router v7 with route-level `React.lazy` code splitting
- **Styling:** Tailwind CSS v4 (`src/index.css`)
- **Motion & Graphics:** Framer Motion + custom 60fps HTML5 Canvas (`WindCanvas`)
- **Icons:** Lucide React

## Site Structure

- `/` — 10-section architectural Homepage
- `/about` — Brand philosophy, official logo showcase, 70/30 approach, values, and studio roster placeholders
- `/services` — Services Hub + 10 dedicated SEO service landing pages (`/services/social-media-management` through `/services/technology-consulting`) with `Service`, `FAQPage`, and `BreadcrumbList` JSON-LD schemas
- `/work` — Filterable Venture & Concept capability showcase (zero fabricated client claims)
- `/ventures` — Owned digital ventures ecosystem (*VAYU Media Network*, *Nepal on a Plate*, *Nepali Heritage [Working Name]*, *Nepali Sawari*, *VAYU Clothing*)
- `/insights` & `/insights/:slug` — Editorial journal with category filtering, real-time search, and `Article` JSON-LD
- `/contact` & `/get-a-quote` — Validated multi-service inquiry form with honeypot spam guard and NPR/USD budget toggle
- `/careers`, `/privacy-policy`, `/terms-and-conditions`, `/404`

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # Run oxlint checks
npm run build    # Type-check (tsc -b) and build production bundle
npm run preview  # Preview production build
```

## Pre-Launch Configuration Checklist

1. Replace placeholder contact details and social handles in `src/data/site.ts`.
2. Connect `src/components/ui/InquiryForm.tsx` to your preferred form backend or CRM webhook.
3. Update `SITE_CONFIG.baseUrl` in `src/data/site.ts`, `public/robots.txt`, and `public/sitemap.xml` if your production domain differs from `https://vayutechlabs.com`.
