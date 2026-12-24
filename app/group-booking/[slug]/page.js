import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import GroupTravelGuide from '@/components/GroupTravelGuide';
import DeltaGroupGuide from '@/components/airline-guides/DeltaGroupGuide';
import UnitedGroupGuide from '@/components/airline-guides/UnitedGroupGuide';
import AmericanGroupGuide from '@/components/airline-guides/AmericanGroupGuide';
import JetBlueGroupGuide from '@/components/airline-guides/JetBlueGroupGuide';
import AlaskaGroupGuide from '@/components/airline-guides/AlaskaGroupGuide';
import SouthwestGroupGuide from '@/components/airline-guides/SouthwestGroupGuide';
import FrontierGroupGuide from '@/components/airline-guides/FrontierGroupGuide';
import ElAlGroupGuide from '@/components/airline-guides/ElAlGroupGuide';
import SwissGroupGuide from '@/components/airline-guides/SwissGroupGuide';
import CopaGroupGuide from '@/components/airline-guides/CopaGroupGuide';
import EmiratesGroupGuide from '@/components/airline-guides/EmiratesGroupGuide';
import LufthansaGroupGuide from '@/components/airline-guides/LufthansaGroupGuide';
import ItaGroupGuide from '@/components/airline-guides/ItaGroupGuide';
import AirFranceGroupGuide from '@/components/airline-guides/AirFranceGroupGuide';
import BritishAirwaysGroupGuide from '@/components/airline-guides/BritishAirwaysGroupGuide';
import AeromexicoGroupGuide from '@/components/airline-guides/AeromexicoGroupGuide';
import AviancaGroupGuide from '@/components/airline-guides/AviancaGroupGuide';
import AllegiantGroupGuide from '@/components/airline-guides/AllegiantGroupGuide';
import AirChinaGroupGuide from '@/components/airline-guides/AirChinaGroupGuide';
import BrusselsGroupGuide from '@/components/airline-guides/BrusselsGroupGuide';
import QantasGroupGuide from '@/components/airline-guides/QantasGroupGuide';
import ChinaSouthernGroupGuide from '@/components/airline-guides/ChinaSouthernGroupGuide';
import LatamGroupGuide from '@/components/airline-guides/LatamGroupGuide';
import WestJetGroupGuide from '@/components/airline-guides/WestJetGroupGuide';
import AirCanadaGroupGuide from '@/components/airline-guides/AirCanadaGroupGuide';
import KlmGroupGuide from '@/components/airline-guides/KlmGroupGuide';
import AnaGroupGuide from '@/components/airline-guides/AnaGroupGuide';
import AirNewZealandGroupGuide from '@/components/airline-guides/AirNewZealandGroupGuide';
import RyanairGroupGuide from '@/components/airline-guides/RyanairGroupGuide';
import FinnairGroupGuide from '@/components/airline-guides/FinnairGroupGuide';
import JapanGroupGuide from '@/components/airline-guides/JapanGroupGuide';
import SearchWidget from '@/components/SearchWidget';
import { Reveal } from '@/components/Motion';
import { airlines, getAirline } from '@/data/airlines';
import { site } from '@/data/site';
import { getSeoMeta } from '@/data/seoMeta';
import { getBreadcrumb } from '@/components/Breadcrumbs';
import { bannerHeadings } from '@/data/bannerHeadings';
import { pageImages } from '@/data/pageImages';
import PageSchema from '@/components/PageSchema';

// Airlines with their own guide copy; the others use the shared GroupTravelGuide.
const customGuides = {
  'united-airlines-group-booking': UnitedGroupGuide,
  'delta-airlines-group-booking': DeltaGroupGuide,
  'american-airlines-group-booking': AmericanGroupGuide,
  'jetblue-group-booking': JetBlueGroupGuide,
  'alaska-airlines-group-booking': AlaskaGroupGuide,
  'southwest-airlines-group-travel': SouthwestGroupGuide,
  'frontier-airlines-group-booking': FrontierGroupGuide,
  'el-al-airlines-group-booking': ElAlGroupGuide,
  'swiss-airlines-group-booking': SwissGroupGuide,
  'copa-airlines-group-travel': CopaGroupGuide,
  'aeromexico-airlines-group-booking': AeromexicoGroupGuide,
  'finnair-group-travel-booking': FinnairGroupGuide,
  'ryanair-airlines-group-travel': RyanairGroupGuide,
  'air-new-zealand-group-booking': AirNewZealandGroupGuide,
  'all-nippon-airways-group-booking': AnaGroupGuide,
  'klm-group-booking': KlmGroupGuide,
  'air-canada-group-booking': AirCanadaGroupGuide,
  'westjet-group-travel': WestJetGroupGuide,
  'latam-airlines-group-booking': LatamGroupGuide,
  'china-southern-group-travel': ChinaSouthernGroupGuide,
  'qantas-group-travel': QantasGroupGuide,
  'brussels-airlines-group-travel': BrusselsGroupGuide,
  'air-china-group-travel': AirChinaGroupGuide,
  'allegiant-airlines-group-travel': AllegiantGroupGuide,
  'avianca-airlines-group-booking': AviancaGroupGuide,
  'emirates-group-travel-booking': EmiratesGroupGuide,
  'british-airways-group-travel': BritishAirwaysGroupGuide,
  'japan-airlines-group-booking': JapanGroupGuide,
  'lufthansa-group-booking': LufthansaGroupGuide,
  'ita-airways-group-booking': ItaGroupGuide,
  'air-france-group-booking': AirFranceGroupGuide,
};

export function generateStaticParams() {
  return airlines.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const a = getAirline(params.slug);
  if (!a) return {};
  const seo = getSeoMeta(a.slug);
  return {
    // a guide can set its own full page title (exported as `metaTitle`); it skips the site title suffix
    title: seo.title ?? (customGuides[a.slug]?.metaTitle
      ? { absolute: customGuides[a.slug].metaTitle }
      : `${a.name} Group Booking — Fares for ${site.minGroupSize}+ Passengers`),
    keywords: seo.keywords,
    // a guide can set its own meta description (exported as `metaDescription`)
    description:
      customGuides[a.slug]?.metaDescription ??
      `Book ${a.name} group tickets for ${site.minGroupSize} or more passengers. ${a.bestFor}. Get a free group quote by phone.`,
  };
}

export default async function AirlinePage(props) {
  const params = await props.params;
  const a = getAirline(params.slug);
  if (!a) notFound();
  const CustomGuide = customGuides[a.slug];
  // A guide can bring its own banner text (exported as `hero`); otherwise use the airline data.
  const hero = CustomGuide?.hero;
  // A guide can also replace the "Why book" facts block and the closing call-to-action text.
  const quickFacts = CustomGuide?.quickFacts;
  const cta = CustomGuide?.cta;

  // Guides with a facts block show it first; the others start straight with the guide.
  const leadBlock = quickFacts ? (
    <>
      <p className="eyebrow">Why book {a.short} as a group</p>
      <h2 className="h-display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">{quickFacts.heading}</h2>
      <dl className="mt-8 space-y-3">
        {quickFacts.items.map(([k, v]) => (
          <div key={k} className="rounded-xl border border-navy/8 bg-paper px-5 py-3 text-[15px] leading-relaxed">
            <dt className="inline font-bold text-navy">{k}: </dt>
            <dd className="inline text-navy/70">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  ) : null;
  const formBlock = <SearchWidget compact title={`Get ${/^(?!uni)[aeiou]/i.test(a.short) ? 'an' : 'a'} ${a.short} group quote`} />

  const pageTitle = hero?.title ?? `${a.name} group flights`;
  const pageBody = hero?.body ?? a.bestFor;
  const heading = bannerHeadings[a.slug];
  const breadcrumb = heading && getBreadcrumb('Group Bookings', '/group-booking/', heading);
  // With a banner heading, the guide shows the page's own title and text under "Group travel guide".
  const guideIntro = heading ? { heading: pageTitle, body: pageBody, image: pageImages[a.slug] } : undefined;

  return (
    <>
      <PageSchema path={`/group-booking/${a.slug}/`} />
      <PageHero
        eyebrow={CustomGuide?.heroLabel ?? "Group booking"}
        title={heading ?? pageTitle}
        breadcrumb={breadcrumb}
        body={heading ? '' : pageBody}
      />

      {CustomGuide ? (
        <CustomGuide lead={leadBlock} sidebar={formBlock} guideIntro={guideIntro} />
      ) : (
        <GroupTravelGuide airlineName={a.name} lead={leadBlock} sidebar={formBlock} />
      )}

    </>
  );
}
