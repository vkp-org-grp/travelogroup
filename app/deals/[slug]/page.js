import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SpecialOfferGuide from '@/components/SpecialOfferGuide';
import ChristmasFlightsGuide from '@/components/deal-guides/ChristmasFlightsGuide';
import PresidentsDayGuide from '@/components/deal-guides/PresidentsDayGuide';
import DestinationWeddingGuide from '@/components/deal-guides/DestinationWeddingGuide';
import ReligiousGroupsGuide from '@/components/deal-guides/ReligiousGroupsGuide';
import MemorialDayGuide from '@/components/deal-guides/MemorialDayGuide';
import ColumbusDayGuide from '@/components/deal-guides/ColumbusDayGuide';
import IndependenceDayGuide from '@/components/deal-guides/IndependenceDayGuide';
import EasterGuide from '@/components/deal-guides/EasterGuide';
import LabourDayGuide from '@/components/deal-guides/LabourDayGuide';
import NewYearGuide from '@/components/deal-guides/NewYearGuide';
import MartinLutherKingGuide from '@/components/deal-guides/MartinLutherKingGuide';
import BlackFridayGuide from '@/components/deal-guides/BlackFridayGuide';
import TokyoGroupGuide from '@/components/deal-guides/TokyoGroupGuide';
import CorporateFlightGuide from '@/components/deal-guides/CorporateFlightGuide';
import LargeExhibitionsGuide from '@/components/deal-guides/LargeExhibitionsGuide';
import SportsGroupGuide from '@/components/deal-guides/SportsGroupGuide';
import ThanksgivingGuide from '@/components/deal-guides/ThanksgivingGuide';
import CabinUpgradeGuide from '@/components/deal-guides/CabinUpgradeGuide';
import VeteransDayGuide from '@/components/deal-guides/VeteransDayGuide';
import SearchWidget from '@/components/SearchWidget';
import { Reveal } from '@/components/Motion';
import { deals, getDeal } from '@/data/deals';
import { getSeoMeta } from '@/data/seoMeta';
import MovedIntro from '@/components/MovedIntro';
import { linkText } from '@/components/TextLink';
import { getBreadcrumb } from '@/components/Breadcrumbs';
import { bannerHeadings } from '@/data/bannerHeadings';
import { pageImages } from '@/data/pageImages';
import PageSchema from '@/components/PageSchema';

// Deals with their own page copy. A guide can export `hero`, `whoWeHelp` and `cta` to replace the default text.
const customGuides = {
  'christmas-flights-deals': ChristmasFlightsGuide,
  'tokyo-group-deals': TokyoGroupGuide,
  'black-friday-flight-deals': BlackFridayGuide,
  'martin-luther-king-weekend-travel-deals': MartinLutherKingGuide,
  'president-day-weekend-deals': PresidentsDayGuide,
  'destination-wedding-deals': DestinationWeddingGuide,
  'religious-groups-deals': ReligiousGroupsGuide,
  'memorial-day-flight-deals': MemorialDayGuide,
  'columbus-day-flight-deals': ColumbusDayGuide,
  'independence-day-flight-deals': IndependenceDayGuide,
  'easter-flight-deals': EasterGuide,
  'labour-day-flight-deals': LabourDayGuide,
  'new-year-flight-deals': NewYearGuide,
  'corporate-flight-booking-deals': CorporateFlightGuide,
  'large-exhibitions-deals': LargeExhibitionsGuide,
  'sports-group-deals': SportsGroupGuide,
  'thanksgiving-day-flights': ThanksgivingGuide,
  'upgraded-cabin-deals': CabinUpgradeGuide,
  'veterans-day-flight-deals': VeteransDayGuide,
};

export function generateStaticParams() {
  return deals.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const d = getDeal(params.slug);
  if (!d) return {};
  const seo = getSeoMeta(d.slug);
  return {
    title: seo.title ?? `${d.name} — Group Fare Deals`,
    keywords: seo.keywords,
    // a guide can set its own meta description (exported as `metaDescription`)
    description: customGuides[d.slug]?.metaDescription ?? d.summary,
  };
}

export default async function DealPage(props) {
  const params = await props.params;
  const d = getDeal(params.slug);
  if (!d) notFound();
  const CustomGuide = customGuides[d.slug];
  const hero = CustomGuide?.hero;
  const intro = CustomGuide?.whoWeHelp;
  const cta = CustomGuide?.cta;
  // a guide can drop the details block entirely (instead of falling back to the default "How it works" text)
  const hideDetails = CustomGuide?.hideDetails;

  const pageTitle = hero?.title ?? d.name;
  const pageBody = hero?.body ?? d.summary;
  const heading = bannerHeadings[d.slug];
  const breadcrumb = heading && getBreadcrumb('Special Offer', '/deals/', heading);

  const path = `/deals/${d.slug}/`;

  // the page image sits inside the intro paragraphs when the guide says where, otherwise below the moved intro
  const image = pageImages[d.slug];
  const inlineImage = intro?.imageAfter === undefined ? undefined : image;

  const leadBlock = (
    <>
            {intro ? (
              <>
                <p className="eyebrow">{intro.label}</p>
                <h2 className="h-display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">{intro.heading}</h2>
                <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-navy/70">
                  {intro.paragraphs?.map((t, i) => (
                    <Fragment key={t}>
                      <p className={`max-w-[64ch] ${inlineImage && i === intro.imageAfter + 1 ? '!mt-10' : ''}`}>{linkText(t, intro.links)}</p>
                      {inlineImage && i === intro.imageAfter && (
                        <img {...inlineImage} loading="lazy" decoding="async" className="!mt-10 h-auto w-full rounded-2xl shadow-card" />
                      )}
                    </Fragment>
                  ))}
                </div>
                {intro.list && (
                  <ul className="mt-8 space-y-4">
                    {intro.list.map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky/10 text-sky">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        <span className="text-[15px] leading-relaxed text-navy/70">{t}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {intro.facts && (
                  <dl className="mt-8 space-y-3">
                    {intro.facts.map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-navy/8 bg-paper px-5 py-3 text-[15px] leading-relaxed">
                        <dt className="inline font-bold text-navy">{k}: </dt>
                        <dd className="inline text-navy/70">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {intro.note && <p className="mt-6 max-w-[64ch] text-[16px] leading-relaxed text-navy/70">{intro.note}</p>}
              </>
            ) : hideDetails ? null : (
              <>
                <p className="eyebrow">The details</p>
                <h2 className="h-display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">How it works</h2>
                <p className="mt-6 max-w-[60ch] text-[16px] leading-relaxed text-navy/70">{d.body}</p>
              </>
            )}

            {!intro && !hideDetails && (
              <>
                <h3 className="mt-10 font-display text-lg font-bold">Booking tips</h3>
                <ul className="mt-5 space-y-4">
                  {d.tips.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky/10 text-sky">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span className="text-[15px] leading-relaxed text-navy/70">{t}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {heading && !CustomGuide?.hasTitleHeading && <div className={hideDetails ? '[&>div]:!mt-0' : undefined}><MovedIntro heading={linkText(pageTitle, hero?.titleLinks)} body={linkText(pageBody, hero?.links)} image={inlineImage ? undefined : image} /></div>}
    </>
  );
  const formBlock = <SearchWidget compact title={`Get ${/^[aeiou]/i.test(d.name) ? 'an' : 'a'} ${d.name} group quote`} />;

  return (
    <>
      <PageSchema path={path} />
      <PageHero
        eyebrow={hero?.label ?? d.tag}
        title={heading ?? pageTitle}
        breadcrumb={breadcrumb}
        body={heading ? '' : pageBody}
      />

      {CustomGuide ? <CustomGuide lead={leadBlock} sidebar={formBlock} guideIntro={CustomGuide.hasTitleHeading && heading ? { body: pageBody } : undefined} /> : <SpecialOfferGuide eventName={d.name} lead={leadBlock} sidebar={formBlock} />}

    </>
  );
}
