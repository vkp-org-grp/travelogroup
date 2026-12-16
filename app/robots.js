import { site } from '@/data/site';

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      // Ahrefs crawls fast enough to be rate-limited by the host (429): ask it to wait between pages
      { userAgent: ['AhrefsBot', 'AhrefsSiteAudit'], allow: '/', disallow: '/api/', crawlDelay: 5 },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
