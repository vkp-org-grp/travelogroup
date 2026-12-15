import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import PremiumClassGuide from '@/components/PremiumClassGuide';
import UnitedBusinessClassGuide from '@/components/premium-guides/UnitedBusinessClassGuide';
import AmericanBusinessClassGuide from '@/components/premium-guides/AmericanBusinessClassGuide';
import LufthansaBusinessClassGuide from '@/components/premium-guides/LufthansaBusinessClassGuide';
import AlaskaBusinessClassGuide from '@/components/premium-guides/AlaskaBusinessClassGuide';
import DeltaBusinessClassGuide from '@/components/premium-guides/DeltaBusinessClassGuide';
import AeromexicoBusinessClassGuide from '@/components/premium-guides/AeromexicoBusinessClassGuide';
import BritishAirwaysBusinessClassGuide from '@/components/premium-guides/BritishAirwaysBusinessClassGuide';
import EmiratesBusinessClassGuide from '@/components/premium-guides/EmiratesBusinessClassGuide';
import KlmBusinessClassGuide from '@/components/premium-guides/KlmBusinessClassGuide';
import AirFranceBusinessClassGuide from '@/components/premium-guides/AirFranceBusinessClassGuide';
import TurkishBusinessClassGuide from '@/components/premium-guides/TurkishBusinessClassGuide';
import SearchWidget from '@/components/SearchWidget';
import { Reveal } from '@/components/Motion';
import { businessClass, getBusinessClass } from '@/data/businessClass';
import { getAirline } from '@/data/airlines';
import { getSeoMeta } from '@/data/seoMeta';
import MovedIntro from '@/components/MovedIntro';
import { getBreadcrumb } from '@/components/Breadcrumbs';
import { bannerHeadings } from '@/data/bannerHeadings';
import { pageImages } from '@/data/pageImages';
import PageSchema from '@/components/PageSchema';

// Premium pages with their own guide copy; the rest use the shared PremiumClassGuide.
const customGuides = {
  'united-airlines-business-class': UnitedBusinessClassGuide,
  'delta-airlines-business-class': DeltaBusinessClassGuide,
  'american-airlines-business-class': AmericanBusinessClassGuide,
  'alaska-airlines-business-class': AlaskaBusinessClassGuide,
  'lufthansa-airlines-business-class': LufthansaBusinessClassGuide,
  'aeromexico-business-class': AeromexicoBusinessClassGuide,
  'british-airways-business-class': BritishAirwaysBusinessClassGuide,
  'emirates-business-class': EmiratesBusinessClassGuide,
  'klm-airlines-business-class': KlmBusinessClassGuide,
  'air-france-business-class': AirFranceBusinessClassGuide,
  'turkish-airlines-business-class': TurkishBusinessClassGuide,
};

export function generateStaticParams() {
  return businessClass.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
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

export default async function PremiumClassPage(props) {
  const params = await props.params;
  const b = getBusinessClass(params.slug);
  if (!b) notFound();
  const airline = b.airlineSlug ? getAirline(b.airlineSlug) : null;
  const CustomGuide = customGuides[b.slug];

  const pageTitle = `${b.name} — ${b.cabin}`;
  const heading = bannerHeadings[b.slug];
  const breadcrumb = heading && getBreadcrumb('Premium Class', '/premium-class/', heading);

  // A guide may set its own banner label, title and text, the features label, heading and note,
  // the form title, content above the features, and the intro under them (or hide it).
  const hero = CustomGuide?.hero;

  const path = `/premium-class/${b.slug}/`;

  const leadBlock = (
    <>
            {CustomGuide?.topContent?.(pageImages[b.slug])}
            <p className="eyebrow">{CustomGuide?.featuresLabel ?? 'What’s included'}</p>
            <h2 className="h-display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">{CustomGuide?.featuresHeading ?? 'Cabin features'}</h2>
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
            {CustomGuide?.featuresNote && (
              <p className="mt-8 max-w-[64ch] text-[16px] leading-relaxed text-navy/70">{CustomGuide.featuresNote}</p>
            )}
            {airline && (
              <p className="mt-8 text-sm text-navy/55">
                Looking for standard group Economy on {b.name} instead?{' '}
                <a href={`/group-booking/${airline.slug}/`} className="font-semibold text-sky underline">
                  See {b.name} group booking
                </a>
                .
              </p>
            )}
            {heading && !CustomGuide?.hideIntro && <MovedIntro heading={CustomGuide?.introHeading ?? pageTitle} body={b.highlight} image={pageImages[b.slug]} />}
    </>
  );
  const formBlock = <SearchWidget compact title={CustomGuide?.formTitle ?? `Get ${/^(?!uni)[aeiou]/i.test(b.cabin) ? 'an' : 'a'} ${b.cabin} group quote`} />;

  return (
    <>
      <PageSchema path={path} />
      <PageHero
        eyebrow={hero?.eyebrow ?? 'Premium flights'}
        title={hero?.title ?? heading ?? pageTitle}
        breadcrumb={breadcrumb}
        body={hero?.body ?? (heading ? '' : b.highlight)}
      />

      {CustomGuide ? <CustomGuide lead={leadBlock} sidebar={formBlock} /> : <PremiumClassGuide lead={leadBlock} sidebar={formBlock} />}

    </>
  );
}
