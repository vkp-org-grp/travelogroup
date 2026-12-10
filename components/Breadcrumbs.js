import { site } from '@/data/site';

// Breadcrumb trail for a detail page: the list PageHero renders, plus the matching structured data.
export function getBreadcrumb(section, sectionHref, title) {
  return [['Home', '/'], [section, sectionHref], [title]];
}

export function BreadcrumbJsonLd({ trail, path }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, href], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${site.url}${href ?? path}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
