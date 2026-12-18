import { NextResponse } from 'next/server';
import { airlines } from '@/data/airlines';
import { businessClass } from '@/data/businessClass';
import { deals } from '@/data/deals';
import { blogPosts } from '@/data/blogPosts';

// Every address that exists on the site, with its trailing slash.
const validPaths = new Set([
  '/',
  '/about/',
  '/blog/',
  '/contact/',
  '/deals/',
  '/group-booking/',
  '/premium-class/',
  '/privacy-policy/',
  '/refund-policy/',
  '/terms-condition/',
  '/sitemap/',
  ...airlines.map((a) => `/group-booking/${a.slug}/`),
  ...businessClass.map((b) => `/premium-class/${b.slug}/`),
  ...deals.map((d) => `/deals/${d.slug}/`),
  ...blogPosts.map((p) => `/blog/${p.slug}/`),
]);

// next.config.mjs turns off Next's own "add a trailing slash" redirect (skipTrailingSlashRedirect).
// Without this, an address that does not exist (/tags/anything) was first redirected (308) to
// /tags/anything/ and only then answered 404, which Google reports as a broken redirect.
// Now a real page without the slash is redirected, and anything else gets the 404 straight away.
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;

  // www -> non-www, same path
  if (request.headers.get('host') === 'www.travelogroup.com') {
    return NextResponse.redirect(new URL(`https://travelogroup.com${withSlash}${request.nextUrl.search}`), 308);
  }
  if (!validPaths.has(withSlash)) {
    // renders app/not-found.js with a real 404 status, no redirect first
    return NextResponse.rewrite(new URL('/not-found-404/', request.url));
  }
  if (withSlash !== pathname) {
    // plain URL on purpose: request.nextUrl drops the trailing slash when it is printed
    return NextResponse.redirect(new URL(`${withSlash}${request.nextUrl.search}`, request.url), 308);
  }
  return NextResponse.next();
}

// Pages only: skip Next's own files, API routes and anything with a file extension
// (sitemap.xml, robots.txt, llms.txt, images...).
export const config = {
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
};
