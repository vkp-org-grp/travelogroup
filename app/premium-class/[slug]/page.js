import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import PremiumClassGuide from '@/components/PremiumClassGuide';
import UnitedBusinessClassGuide from '@/components/premium-guides/UnitedBusinessClassGuide';
import AmericanBusinessClassGuide from '@/components/premium-guides/AmericanBusinessClassGuide';
import LufthansaBusinessClassGuide from '@/components/premium-guides/LufthansaBusinessClassGuide';
import AlaskaBusinessClassGuide from '@/components/premium-guides/AlaskaBusinessClassGuide';
import DeltaBusinessClassGuide from '@/components/premium-guides/DeltaBusinessClassGuide';
import SearchWidget from '@/components/SearchWidget';
import { Reveal } from '@/components/Motion';
import { businessClass, getBusinessClass } from '@/data/businessClass';
import { getAirline } from '@/data/airlines';
import { getSeoMeta } from '@/data/seoMeta';
import MovedIntro from '@/components/MovedIntro';
import { getBreadcrumb, BreadcrumbJsonLd } from '@/components/Breadcrumbs';
import { bannerHeadings } from '@/data/bannerHeadings';
import { pageImages } from '@/data/pageImages';
import PageSchema, { hasPageSchema } from '@/components/PageSchema';

// Premium pages with their own guide copy; the rest use the shared PremiumClassGuide.
const customGuides = {
  'united-airlines-business-class': UnitedBusinessClassGuide,
  'delta-airlines-business-class': DeltaBusinessClassGuide,
  'american-airlines-business-class': AmericanBusinessClassGuide,
  'alaska-airlines-business-class': AlaskaBusinessClassGuide,
  'lufthansa-airlines-business-class': LufthansaBusinessClassGuide,
};

export function generateStaticParams() {
  return businessClass.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }) {
  const b = getBusinessClass(params.slug);
  if (!b) return {};
  const seo = getSeoMeta(b.slug);
  return {
    title: seo.title ?? `${b.name} Premium Class Group Booking | ${b.cabin}`,
    keywords: seo.keywords,
    description:
      customGuides[b.slug]?.metaDescription ??
      `Group rates on ${b.name} ${b.cabin}. ${b.highlight}. Get a free group quote by phone.`,
  };
}

export default function PremiumClassPage({ params }) {
  const b = getBusinessClass(params.slug);
  if (!b) notFound();
  const airline = b.airlineSlug ? getAirline(b.airlineSlug) : null;
  const CustomGuide = customGuides[b.slug];

  const pageTitle = `${b.name} — ${b.cabin}`;
  const heading = bannerHeadings[b.slug];
  const breadcrumb = heading && getBreadcrumb('Premium Class', '/premium-class/', heading);

  const path = `/premium-class/${b.slug}/`;

  const leadBlock = (
    <>
            <p className="eyebrow">What&apos;s included</p>
            <h2 className="h-display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">Cabin features</h2>
            <ul className="mt-8 space-y-4">
              {b.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="text-[15px] leading-relaxed text-navy/70">{f}</span>
                </li>
              ))}
            </ul>
            {airline && (
              <p className="mt-8 text-sm text-navy/55">
                Looking for standard group Economy on {b.name} instead?{' '}
                <a href={`/group-booking/${airline.slug}/`} className="font-semibold text-sky underline">
                  See {b.name} group booking
                </a>
                .
              </p>
            )}
            {heading && <MovedIntro heading={pageTitle} body={b.highlight} image={pageImages[b.slug]} />}
    </>
  );
  const formBlock = <SearchWidget compact title={`Get ${/^(?!uni)[aeiou]/i.test(b.cabin) ? 'an' : 'a'} ${b.cabin} group quote`} />;

  return (
    <>
      <PageSchema path={path} />
      {breadcrumb && !hasPageSchema(path) && <BreadcrumbJsonLd trail={breadcrumb} path={path} />}
      <PageHero
        eyebrow="Premium flights"
        title={heading ?? pageTitle}
        breadcrumb={breadcrumb}
        body={heading ? '' : b.highlight}
        img={b.img}
      />

      {CustomGuide ? <CustomGuide lead={leadBlock} sidebar={formBlock} /> : <PremiumClassGuide lead={leadBlock} sidebar={formBlock} />}

    </>
  );
}
