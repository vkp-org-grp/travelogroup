import GuideSplit from '@/components/GuideSplit';
import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const metaDescription =
  'Explore KLM Royal Dutch Airlines Business Class and compare premium cabin options, fares and flight schedule information with Travelogroup.';

const hero = {
  title: 'Book KLM Royal Dutch Airlines Business Class With Travelogroup',
  body: '',
};

const passengerPerks = [
  'Priority airport services.',
  'Lounge access where eligible.',
  'Premium meals and entertainment.',
];

const beforeDeparture = [
  'Priority check-in and priority boarding on eligible flights.',
  'Lounge access (subject to airport and ticket eligibility).',
  'Priority baggage handling where available.',
  'Convenient airport facilities for eligible passengers.',
];

const inFlight = [
  'Wider seats and more personal space on eligible aircraft.',
  'Lie-flat beds on many of the long-haul services.',
  'Meals and drinks selected for the route.',
  'Entertainment and on-board amenities (which will vary from aircraft to aircraft).',
  'Baggage allowances according to ticket and route conditions.',
];

const baggage = [
  ['Cabin baggage', 'Item count, dimensions and weight'],
  ['Checked baggage', 'Piece allowance and maximum weight'],
  ['Special items', 'Approval, packing and extra charges'],
];

const checks = [
  ['Aircraft and seat configuration', 'Check whether lie-flat seating is offered.'],
  ['Schedule and connections', 'Compare the flight schedule and transfer time.'],
  ['Lounge services', 'Confirm eligibility at each airport.'],
  ['Baggage', 'Review cabin and checked limits.'],
  ['Fare rules', 'Check changes, cancellations, refunds and charges.'],
  ['Onboard services', 'Meals, entertainment and Wi-Fi.'],
  ['Overall value', 'Compare luxury travel features, total fare and inclusions.'],
];

const faqs = [
  ['1. How do I book KLM Royal Dutch Airlines Business Class with Travelogroup?', 'Share your route, dates and number of passengers or call +1-888-608-7453. A specialist can look at your KLM Business Class booking and flight options.'],
  ['2. Do all KLM airline business class seats convert to fully flat beds?', 'No. Lie-flat seating is available on many of the long-haul aircraft, though the configuration will vary. Check your aircraft.'],
  ['3. Where can I check KLM Royal Dutch Airlines tickets and flight status?', 'Use the KLM website or app for KLM Royal Dutch Airlines tickets, flight status, updates and booking info.'],
  ['4. Are KLM business class tickets and deals available at a lower price?', 'Fares vary by route and by date. You can compare special offers, cheap tickets and conditions.'],
];

const List = ({ items }) => (
  <ul className="mt-4">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export default function KlmBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">KLM Business Class Travel</p>
              <h2 className={`${H2} mt-4`}>KLM Business Class Travel: Everything You Need to Know Before Booking</h2>
              <p className="mt-6">
                KLM Royal Dutch Airlines Business Class adds comfort, space and convenience to eligible journeys. The specific features will vary by
                aircraft, route and fare. On many of the long-haul routes you’ll have lie-flat seats, upgraded dining
                and priority airport services. On shorter routes the offering may be different, so it’s worth checking
                the aircraft prior to confirming.
              </p>
              <p>
                When looking at KLM business class seats, check out the layout, the level of privacy, the storage and
                whether the seat can convert to a bed. KLM international services will vary from aircraft to aircraft,
                so you need to compare the KLM international amenities.
              </p>
              <p>Passengers choosing the KLM premium cabin may also receive:</p>
              <List items={passengerPerks} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Understanding the KLM Royal Dutch Airlines Business Class Experience</h2>
              <p className="mt-6">
                KLM Royal Dutch Airlines Business Class is all about comfort on the long haul. That could include priority services, in-flight dining
                and extra personal space. Travelogroup can help you compare KLM Business Class tickets &amp; deals for
                your route, dates and cabin.
              </p>
              <p>
                For KLM Business Class bookings and flights, just supply your point of departure, point of arrival, dates
                and number of passengers. A specialist will then look at the reservations and be able to advise you on
                the options available for your group. It’s worth checking the flight schedule prior to selecting a
                connection if you’re flying to a number of airports as part of your itinerary.
              </p>
              <h3 className="mt-8">Benefits before departure</h3>
              <List items={beforeDeparture} />
              <h3 className="mt-8">In-flight advantages</h3>
              <List items={inFlight} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>KLM Royal Dutch Airlines Business Class Baggage: What Can You Carry?</h2>
              <p className="mt-6">
                Baggage allowances vary according to route, ticket type, loyalty status and airline rules. The number,
                size and weight of the cabin and checked bags you’re allowed are all going to be on your ticket. Sports
                equipment and oversized luggage will often have their own rules.
              </p>
              <p>Use this quick guide when reviewing your itinerary:</p>
              <div className="mt-4 max-w-[760px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Baggage type</th>
                      <th scope="col" className={CELL}>What to check</th>
                    </tr>
                  </thead>
                  <tbody>
                    {baggage.map(([k, v]) => (
                      <tr key={k}>
                        <td className={CELL}>{k}</td>
                        <td className={CELL}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4">
                Check out KLM Airlines business class seats and baggage benefits via your specialist.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Can You Find Cheap KLM Business Class Tickets?</h2>
              <p className="mt-6">
                Cheap tickets aren’t available on every route. You can compare KLM Business Class tickets &amp; deals and
                special offers across flexible dates.
              </p>
              <p>
                Check KLM Royal Dutch Airlines tickets and flight status via the official channels for the
                latest updates. Travelogroup can assist with KLM Business Class bookings and flight queries, but it’s the
                airline itself that will have the operational flight status and final ticket confirmation.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Check Before Booking KLM Business Class</h2>
              <p className="mt-6">Before confirming a bulk group ticket booking, review a few things:</p>
              <ul className="mt-4">
                {checks.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                For KLM international flights and KLM Airways Business Class, please check each segment as the aircraft,
                seating and services can vary. When comparing KLM Airways Business Class with the other cabins, remember
                that the KLM Airways Business Class fares are route dependent. Check out the cheap fares, special offers
                and reservations and of course check with the airline.
              </p>
            </Reveal>
          </div>
        </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <p className="eyebrow">FAQs</p>
            <h2 className={`${H2} mt-4`}>Frequently Asked Questions About KLM Business Class</h2>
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
            <p className="eyebrow">Get started</p>
            <h2 className={`${H2} mt-4`}>Ready to Fly KLM Royal Dutch Airlines Business Class?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Choose KLM Royal Dutch Airlines Business Class for luxury travel. For family, corporate and luxury travel, you can compare the KLM premium
              cabin options and make your reservations.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Submit your enquiry with your route, dates and passenger details. We can have a look at KLM business class
              tickets and deals, advise on any special offers and help you to get your booking sorted. Just check your
              flight schedule and ticket conditions first.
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

KlmBusinessClassGuide.hero = hero;
KlmBusinessClassGuide.introHeading = 'KLM Business Class';
KlmBusinessClassGuide.metaDescription = metaDescription;
