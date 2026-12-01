import type { Metadata } from 'next';
import pages from '@/content/seo-pages.json';
import { siteConfig } from '@/content/site';

export function getPageContent(path: string) {
  const page = pages.find((item) => item.path === path);
  if (!page) throw new Error(`Missing SEO content for ${path}`);
  return page;
}

/** Shared social preview (public/og-image.png, 1200×630). */
export const ogImage = { url: '/og-image.png', width: 1200, height: 630, alt: 'DataNest BD: WhatsApp API, web development and AI automation in Bangladesh' };

export function getPageMetadata(path: string): Metadata {
  const page = getPageContent(path);
  const url = new URL(path, siteConfig.canonicalOrigin).toString();
  return {
    // Each editorial title includes the brand once; bypass the root template.
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    robots: { index: page.index, follow: true },
    openGraph: {
      type: 'website', title: page.title, description: page.description,
      url, siteName: siteConfig.name, locale: 'en_US', images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images: [ogImage.url] },
  };
}
