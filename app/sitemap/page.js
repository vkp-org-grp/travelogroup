import Link from '@/components/SlashLink';
import PageHero from '@/components/PageHero';
import { airlines } from '@/data/airlines';
import { businessClass } from '@/data/businessClass';
import { deals } from '@/data/deals';
import { blogPosts } from '@/data/blogPosts';
import { footerLinks } from '@/data/site';
import { bannerHeadings } from '@/data/bannerHeadings';
import KlmBusinessClassGuide from '@/components/premium-guides/KlmBusinessClassGuide';

export const metadata = {
  title: { absolute: 'Sitemap | Travelogroup' },
  description: 'Browse every page of Travelogroup in one place: group bookings, premium class flights, special deals, blog articles and company pages.',
};

// Each link shows the page's own H1 (the banner heading), or the plain name if a page has none.
// KLM's guide sets its own H1, which wins over the banner heading on that page.
const guideTitles = { 'klm-airlines-business-class': KlmBusinessClassGuide.hero?.title };
const label = (slug, fallback) => guideTitles[slug] || bannerHeadings[slug] || fallback;

const sections = [
  {
    title: 'Main pages',
    links: [
      { label: 'Home', href: '/' },
      ...footerLinks.company.map((l) => ({ label: l.label, href: l.href })),
    ],
  },
  {
    title: 'Group bookings',
    href: '/group-booking',
    links: [
      ...airlines.map((a) => ({ label: label(a.slug, `${a.name} Group Booking`), href: `/group-booking/${a.slug}` })),
    ],
  },
  {
    title: 'Premium class',
    href: '/premium-class',
    links: [
      ...businessClass.map((b) => ({ label: label(b.slug, `${b.name} Business Class`), href: `/premium-class/${b.slug}` })),
    ],
  },
  {
    title: 'Special deals',
    href: '/deals',
    links: [
      ...deals.map((d) => ({ label: label(d.slug, d.name), href: `/deals/${d.slug}` })),
    ],
  },
  {
    title: 'Blog',
    href: '/blog',
    links: [
      ...blogPosts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
    ],
  },
  {
    title: 'Legal',
    links: footerLinks.legal.map((l) => ({ label: l.label, href: l.href })),
  },
];

// Three even columns on desktop (two on tablet, one on phone)
const byTitle = (title) => sections.find((s) => s.title === title);
const columns = [
  [byTitle('Main pages'), byTitle('Group bookings')],
  [byTitle('Premium class'), byTitle('Blog'), byTitle('Legal')],
  [byTitle('Special deals')],
];

export default function SitemapPage() {
  return (
    <>
      <PageHero
        eyebrow="Sitemap"
        title="All Travelogroup pages in one place"
        breadcrumb={[['Home', '/'], ['Sitemap']]}
      />
      <section className="bg-white py-14 sm:py-16">
        <div className="wrap grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-20">
          {columns.map((col, i) => (
            <div key={i} className="space-y-10">
              {col.map((s) => (
                <div key={s.title}>
                  <h2 className="border-b-2 border-navy/15 bg-navy/[0.03] px-4 py-3 font-display text-2xl font-bold text-navy">
                    {s.href ? (
                      <Link href={s.href} className="transition-colors hover:text-sky hover:underline">
                        {s.title}
                      </Link>
                    ) : (
                      s.title
                    )}
                  </h2>
                  <ul className="mt-6 list-disc space-y-2 pl-6 marker:text-gold">
                    {s.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-[16px] leading-relaxed text-navy/70 transition-colors hover:text-sky hover:underline">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
