import { notFound } from 'next/navigation';
import { Check, Phone } from 'lucide-react';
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
import CorporateFlightGuide from '@/components/deal-guides/CorporateFlightGuide';
import { Reveal } from '@/components/Motion';
import { deals, getDeal } from '@/data/deals';
import { site } from '@/data/site';

// Deals with their own page copy. A guide can export `hero`, `whoWeHelp` and `cta` to replace the default text.
const customGuides = {
  'christmas-flights-deals': ChristmasFlightsGuide,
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
};

export function generateStaticParams() {
  return deals.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }) {
  const d = getDeal(params.slug);
  if (!d) return {};
  return {
    title: `${d.name} — Group Fare Deals`,
    // a guide can set its own meta description (exported as `metaDescription`)
    description: customGuides[d.slug]?.metaDescription ?? d.summary,
  };
}

export default function DealPage({ params }) {
  const d = getDeal(params.slug);
  if (!d) notFound();
  const CustomGuide = customGuides[d.slug];
  const hero = CustomGuide?.hero;
  const intro = CustomGuide?.whoWeHelp;
  const cta = CustomGuide?.cta;

  return (
    <>
      <PageHero eyebrow={hero?.label ?? d.tag} title={hero?.title ?? d.name} body={hero?.body ?? d.summary} meta={hero?.meta} />

      <section className="bg-white py-20">
        <div className="wrap grid gap-14 lg:grid-cols-[1.265fr_0.765fr] lg:gap-20">
          <Reveal>
            {intro ? (
              <>
                <p className="eyebrow">{intro.label}</p>
                <h2 className="h-display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">{intro.heading}</h2>
                <div className="mt-6 max-w-[64ch] space-y-4 text-[16px] leading-relaxed text-navy/70">
                  {intro.paragraphs?.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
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
            ) : (
              <>
                <p className="eyebrow">The details</p>
                <h2 className="h-display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">How it works</h2>
                <p className="mt-6 max-w-[60ch] text-[16px] leading-relaxed text-navy/70">{d.body}</p>
              </>
            )}

            {!intro && (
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
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-7">
              <h3 className="font-display text-xl font-bold">Check this deal for your route</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/55">
                Deal windows and price points vary by route and travel date. Call with your details and a specialist
                will confirm honestly what applies.
              </p>
              <a href={site.phoneHref} className="btn-gold mt-6 w-full py-4 text-base">
                <Phone size={17} strokeWidth={2.5} />
                Call {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {CustomGuide ? <CustomGuide /> : <SpecialOfferGuide eventName={d.name} />}

    </>
  );
}
