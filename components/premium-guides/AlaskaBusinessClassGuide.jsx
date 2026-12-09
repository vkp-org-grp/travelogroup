import GuideSplit from '@/components/GuideSplit';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const metaDescription =
  'Learn about Alaska Airlines Business Class flights – airport lounge access, priority services and upgrade options through Travelogroup.';

const special = [
  ['Lie-flat Suites', 'International Business Class passengers on Boeing 787-9 aircraft have seats that convert into private fully flat beds with privacy doors and direct aisle access.'],
  ['Elevated Dining', 'Savour a multi-course culinary experience as part of the onboard service.'],
  ['Entertainment', 'Personal HD screens, a wide selection of 1500 movies and TV shows, and noise-reducing headsets.'],
  ['Better Connectivity', 'Wireless charging and personal power options to keep your devices working throughout the flight.'],
  ['Lounge access', 'Eligible Business Class passengers can access Alaska Lounges and select partner lounges.'],
];

const suites = [
  'Fully lie-flat seats that convert into comfortable beds',
  'Privacy doors for a more personal space',
  'Direct aisle access from every suite',
  '18-inch HD entertainment screens',
  'Wireless charging and personal power outlets',
  'Noise-reducing headsets',
  'Premium bedding and onboard amenities',
];

const upgrades = [
  ['During booking', 'Visit the Alaska Airlines website, search for your flight and select the Business cabin if it is offered on your chosen route.'],
  ['After booking', 'Sign in to your Alaska Airlines account, open your trip details and check whether an upgrade to Business Class is available.'],
  ['Through the app', 'Open the Alaska Airlines app, go to the Trips section and review the available seat or cabin options.'],
  ['At check-in', 'Passengers can check for available paid upgrades when checking in or at the airport.'],
];

const aurora = [
  'Fully lie-flat beds for long-haul journeys',
  'Privacy doors on Boeing 787 aircraft',
  'Direct aisle access and convenient storage',
  '19-inch 4K entertainment screens',
  'Bluetooth connectivity and wireless charging',
  'USB-C charging and AC power',
];

const faqs = [
  ['Is Alaska Airlines business class good?', 'Yes, especially Alaska Airlines Business Class Suites Boeing 787-9 Dreamliners are generally good and competitive with other U.S. carriers for long-haul flights.'],
  ['Is business class the same as first class on Alaska Airlines?', 'No, both are different. Alaska Airlines First Class is available for domestic and short-haul flights featuring recliner seats. While business class offers fully lie-flat seats in private suites with direct aisle access on long-haul aircrafts like Boeing 787.'],
  ['What is Premium Class on Alaska Airlines?', 'On Alaska Airlines, premium class is an extra-legroom economy seating section located near the cabin, offering complimentary beer, wine, and cocktails on most flights over 350 miles.'],
  ['Does Alaska Airlines offer lie-flat seats?', 'Yes, Alaska Airlines does offer lie-flat business class seats on its Boeing 787-9 Dreamliners for long-haul international flights.'],
  ['Are meals and drinks included in Business Class?', 'Yes. In Alaska Airlines International Business Class meals and drinks are included. Passengers can enjoy multi-course meals, a selection of alcoholic and non-alcoholic beverages, and dessert options.'],
];

function Items({ items }) {
  return (
    <ul className="mt-4">
      {items.map(([title, text]) => (
        <li key={title}>
          <strong>{title}:</strong> {text}
        </li>
      ))}
    </ul>
  );
}

function Plain({ items }) {
  return (
    <ul className="mt-4">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function AlaskaBusinessClassGuide({ lead, sidebar }) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Premium class guide</p>
              <h2 className={`${H2} mt-4`}>Alaska Airlines Business Class: A Comfortable Way to Travel</h2>
              <p className="mt-6">
                Alaska Airlines brings a touch of premium comfort and service for their passengers, especially on long-haul
                routes.
              </p>
              <p>
                On its Boeing 787-9 Dreamliners, Alaska takes the experience further with 34 private Business Class suites,
                having a fully lie-flat seat, a privacy door and direct aisle access. The airline is known for its Pacific
                Northwest roots, which reflects in their regionally inspired menu and west coast beverage selection.
              </p>
              <p>
                One of the highlights of flying in Alaska Airlines Business Class is every passenger gets direct
                Filson-designed bedding, Salt &amp; Stone skincare products, and access to eligible airport lounges. As a
                member of the oneworld alliance, Alaska also connects passengers to a much wider network of international
                destinations through its partner airlines.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What Makes Alaska Airlines Business Class Flight Special?</h2>
              <p className="mt-6">
                Alaska Airlines Business Class booking combines evolved cabin features with its signature West Coast
                hospitality including:
              </p>
              <Items items={special} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Discover Alaska Airlines International Business Class Suites</h2>
              <p className="mt-6">
                Available on its Boeing 787-9 Dreamliners, Alaska Airlines introduced its international Business Class
                suites as part of its expansion into long-haul travel, to make longer journeys more relaxing.
              </p>
              <Plain items={suites} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Baggage Allowance: What to Carry?</h2>
              <p className="mt-6">
                Business Class baggage allowances depend on the destination and applicable fare conditions. On international
                787 journeys, the airline’s published comparison lists two checked bags of up to 70 pounds each for travel
                to and from Rome and London, and two checked bags of up to 70 pounds each for Japan and Korea.
              </p>
              <p>
                Passengers should check the baggage allowance shown on their ticket before travelling, as rules can vary by
                route.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Exquisite Inflight Dining Experience</h2>
              <p className="mt-6">
                Alaska Airlines Business Class flights put considerable attention into its inflight dining service. The
                service begins with a warm welcome featuring a cheese and charcuterie board, followed by an appetizer and a
                choice of main courses. Passengers are given a choice to choose up to six entrées, depending on the route,
                and can pre-order their meal through the airline’s app.
              </p>
              <p>
                One of the most thoughtful touches is their dessert service, which includes a customizable Salt &amp; Straw
                ice cream sundae along with other artisanal dessert options. Prior to arrival, passengers will be treated
                with a refreshing pre-arrival drink, paired with a destination-inspired meal.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Airport Services and Lounge Access</h2>
              <p className="mt-6">
                The opulent experience of business class begins way before the passengers board the aircraft. Apart from
                priority onboarding, travellers can access Alaska Lounges designed for comfort, seasonal dishes, a premium
                bar program and a full barista bar.
              </p>
              <p>
                Moreover, International Business Class guests also enjoy access to oneworld partner lounges worldwide.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>How to Upgrade from Economy to Business Class on Alaska Airlines</h2>
              <p className="mt-6">
                Passengers who have already booked Alaska Airlines group travel in economy class and are willing to upgrade
                to a higher cabin have the following options, subject to airline conditions and availability of seats.
              </p>
              <Items items={upgrades} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Alaska Airlines Aurora: Upcoming Premium Travel</h2>
              <p className="mt-6">
                Rolling out in 2028, Alaska Airlines is planning to introduce a new premium travel experience called Aurora.
                Designed to improve the journey from the airport to the aircraft, Aurora will feature upgraded suites,
                dedicated airport services and a more personalised onboard experience.
              </p>
              <p>
                The main feature is the Aurora Suites, which will be available on Alaska’s Boeing 787 fleet offering:
              </p>
              <Plain items={aurora} />
            </Reveal>
          </div>
        </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Frequently Asked Questions About Business Class</h2>
            <div className="mt-8 space-y-6">
              {faqs.map(([q, a]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap max-w-[700px] text-center">
          <Reveal>
            <h2 className={H2}>Choose Your Way to Travel with Alaska Airlines</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with Alaska Airlines Business Class. Be it a
              family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your
              destination.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Submit your Business Class travel enquiry today and let our team help coordinate your group’s journey from
              quote to departure.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact/" className="btn-gold py-4 text-base">
                Submit an Enquiry
              </Link>
              <a href={site.phoneHref} className="btn-navy py-4 text-base">
                <Phone size={17} strokeWidth={2.5} />
                Call {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

AlaskaBusinessClassGuide.metaDescription = metaDescription;
