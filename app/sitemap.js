import { site } from '@/data/site';
import { airlines } from '@/data/airlines';
import { businessClass } from '@/data/businessClass';
import { deals } from '@/data/deals';
import { destinations } from '@/data/destinations';
import { getAllPosts } from '@/lib/blog';

// Follows Google's sitemap guidelines: absolute canonical URLs with an accurate <lastmod>.
// Google ignores <priority> and <changefreq>, so they are left out.
//
// Google only trusts <lastmod> while it is true: change a date here when that page's text, links or
// structured data change (not for styling). Blog posts use `modified` from data/blogPosts.js.
const CONTENT_UPDATED = '2026-12-10'; // home, about, contact, group booking, premium class, deals
const DESTINATIONS_UPDATED = '2026-09-06';
const LEGAL_UPDATED = '2026-11-26';

export default function sitemap() {
  const page = (path, lastModified) => ({ url: `${site.url}${path}`, lastModified });
  const posts = getAllPosts();
  const latestPost = posts.map((p) => p.modified).sort().at(-1);

  return [
    page('/', CONTENT_UPDATED),
    page('/about/', CONTENT_UPDATED),
    page('/contact/', CONTENT_UPDATED),

    page('/group-booking/', CONTENT_UPDATED),
    ...airlines.map((a) => page(`/group-booking/${a.slug}/`, CONTENT_UPDATED)),

    page('/premium-class/', CONTENT_UPDATED),
    ...businessClass.map((b) => page(`/premium-class/${b.slug}/`, CONTENT_UPDATED)),

    page('/deals/', CONTENT_UPDATED),
    ...deals.map((d) => page(`/deals/${d.slug}/`, CONTENT_UPDATED)),

    page('/destinations/', DESTINATIONS_UPDATED),
    ...destinations.map((d) => page(`/destinations/${d.slug}/`, DESTINATIONS_UPDATED)),

    page('/blog/', latestPost),
    ...posts.map((p) => page(`/blog/${p.slug}/`, p.modified)),

    page('/privacy-policy/', LEGAL_UPDATED),
    page('/refund-policy/', LEGAL_UPDATED),
    page('/terms-condition/', LEGAL_UPDATED),
  ];
}
