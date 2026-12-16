---
name: seo-meta-architect
description: Comprehensive SEO engineering, JSON-LD structured data (Schema.org), dynamic OpenGraph social cards, canonical hierarchy, and technical sitemaps.
---

# 🌐 SEO & Technical Metadata Architecture

This skill enforces enterprise-grade search engine optimization, semantic markup, and viral social sharing cards across all pages.

## 1. Single H1 & Heading Hierarchy Law
- Every page must have exactly **one** `<h1>` element representing the primary topic.
- Follow strict hierarchy: `<h1>` -> `<h2>` -> `<h3>`. Never skip heading levels for visual styling (use Tailwind typography classes instead).
- Use semantic HTML tags: `<main>`, `<section>`, `<header>`, `<footer>`, `<nav>`, `<article>`, `<aside>`.

## 2. Next.js Dynamic Metadata Standards
Every route must export typed metadata:
```typescript
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Title | ZenVQ Agency',
  description: 'Compelling 150-160 character description optimized for click-through rate.',
  alternates: {
    canonical: 'https://agency.zenvq.com/target-path',
  },
  openGraph: {
    title: 'Page Title | ZenVQ Agency',
    description: 'Bespoke high-performance digital engineering and growth architecture.',
    url: 'https://agency.zenvq.com/target-path',
    siteName: 'ZenVQ',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ZenVQ Executive Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Page Title | ZenVQ Agency',
    description: 'High-ticket engineering and creative studio.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

## 3. Schema.org JSON-LD Structured Data
Inject structured data inside layout or page via `<script type="application/ld+json">`:
- **Agency / Business:** `Organization` or `ProfessionalService` with name, url, logo, sameAs social links, and aggregateRating.
- **SaaS / Products:** `SoftwareApplication` with applicationCategory, operatingSystem, and pricing offers.
- **FAQ Sections:** `FAQPage` schema mapping all questions and answers for Google Rich Snippets.

## 4. Technical Files: Sitemap & Robots
- Generate automated dynamic sitemaps at `app/sitemap.ts` returning `MetadataRoute.Sitemap`.
- Provide crawl rules at `app/robots.ts` returning `MetadataRoute.Robots`.
