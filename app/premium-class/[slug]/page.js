import { notFound } from 'next/navigation';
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
import ElAlBusinessClassGuide from '@/components/premium-guides/ElAlBusinessClassGuide';
import ChinaSouthernBusinessClassGuide from '@/components/premium-guides/ChinaSouthernBusinessClassGuide';
import AirCanadaBusinessClassGuide from '@/components/premium-guides/AirCanadaBusinessClassGuide';
import CopaBusinessClassGuide from '@/components/premium-guides/CopaBusinessClassGuide';
import SearchWidget from '@/components/SearchWidget';
import { Reveal } from '@/components/Motion';
import { businessClass, getBusinessClass } from '@/data/businessClass';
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
  'copa-airlines-business-class': CopaBusinessClassGuide,
  'air-canada-business-class': AirCanadaBusinessClassGuide,
  'china-southern-airlines-business-class': ChinaSouthernBusinessClassGuide,
  'el-al-airlines-business-class': ElAlBusinessClassGuide,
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
  const CustomGuide = customGuides[b.slug];

  const pageTitle = `${b.name} — ${b.cabin}`;
  const heading = bannerHeadings[b.slug];
  const breadcrumb = heading && getBreadcrumb('Premium Class', '/premium-class/', heading);

  // A guide may set its own banner label, title and text, the form title, content above the image,
  // and hide the image.
  const hero = CustomGuide?.hero;

  const path = `/premium-class/${b.slug}/`;

  const leadBlock = (
    <>
            {CustomGuide?.topContent?.(pageImages[b.slug])}
            {heading && !CustomGuide?.hideIntro && pageImages[b.slug] && <MovedIntro image={pageImages[b.slug]} />}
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
