import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Team and Tournament Travel',
  title: 'Sports Group Deals: Book Your Team Flights with Travelogroup',
  body: 'Arrange group fares for teams, coaches and fans attending tournaments, competitions and training camps. Travelogroup can help you to compare flight options. Keep the booking confirmations available to the Group Leader at all times whilst on the trip.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Sports Group Travel',
  heading: 'How It Works',
  paragraphs: [
    'Sports travel is more than just getting the players to the game. Coaches, staff and families are often part of the travel equation as well. You then have equipment and baggage to take into account.',
    'With Sports Group Travel Deals you can view the routes, the schedules and the group fares. Sports Travel Group Booking will assist the organiser in gathering together the passenger details and in checking the airline requirements. Fares and conditions will of course vary from airline to airline, route to route and group size to group size. A quote is not a reservation.',
  ],
};

const metaDescription =
  'Sports Group Travel deals for teams, coaches and fans. Compare group flight options, equipment rules and routes with Travelogroup.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  'Confirm the sports equipment and baggage rules before you select a fare.',
  'Get the group options as soon as the tournament dates are in.',
  'Passenger numbers (including coaches and staff).',
  'Compare arrival times and allow for delays prior to competition day.',
];

const compareRows = [
  ['Sports equipment', 'Size, weight, approval and extra fees'],
  ['Flight schedule', 'Arrival time and connection duration'],
  ['Passenger details', 'Names and submission deadlines'],
  ['Ticket conditions', 'Changes, cancellations and refund rules'],
];

const faqs = [
  ['1. Who can use the Sports Group Travel Deals?', 'Teams, coaches, support staff, families and travelling fans can all get in touch. Group eligibility and minimum passenger numbers, of course, will be airline dependent.'],
  ['2. When should a team book their flights?', 'Contact a specialist once the competition schedule is in place. It does give you more time to compare the various options, but won’t in any way guarantee you a particular fare.'],
  ['3. Can the sports kit travel with the team?', 'Airline rules will vary depending on the type of aircraft, the size/weight of the aircraft and the route. You MUST confirm approval, packing requirements and any additional charges prior to booking.'],
  ['4. Are the best sports group flight deals always the cheapest?', 'Not necessarily. You’ve got to look at the baggage, the connections, the times of arrival and the ticket conditions. The best option is the one that ticks all the boxes for the team’s travel.'],
];

export default function SportsGroupGuide({ lead, sidebar }) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q.replace(/^\d+\.\s*/, ''),
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-paper py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>Booking Tips</h2>
              <ul className="mt-6">
                {tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Check This Deal for Your Route</h2>
              <p className="mt-6">
                Sports Group Travel Deals are dependent upon your route, your dates and your group size. Please supply your
                destination and purpose of travel so that a specialist can check up the options and the terms.
              </p>
              <a href={site.phoneHref} className="btn-gold mt-6 py-3 text-base">
                <Phone size={17} strokeWidth={2.5} />
                Call {site.phone}
              </a>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Special offer guide</p>
              <h2 className={`${H2} mt-4`}>Sports Group Travel: Plan and Book Your Team Flights with Ease</h2>
              <p className="mt-6">
                Travelling together helps with the scheduling of things, but getting the flights all sorted for the
                players, coaches, staff and fans is all about co-ordination. You’ve got to think about baggage, budgets and
                when people want to leave.
              </p>
              <p>
                Travelogroup can assist with flight enquiries, group bookings and passenger co-ordination. For Sports Travel
                Group bookings you just need to provide your dates, destination and number of passengers. The best Sports
                Group flight travel deals will be based on availability and booking conditions rather than simply the fare
                that’s shown.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Plan Your Group Reservation Early</h3>
              <p>
                Tournaments can have extremely busy travel periods as a result of their schedules. It’s all to do with
                starting early so you can compare airlines, routes and connections, get the passenger lists and know your
                payment deadlines.
              </p>
              <p>
                For Sports Group Travel Deals, give a passenger an estimate and let them know if they’re all on the same
                flights. Check out the fare validity, name deadline and deposit. The Sports Travel Group booking conditions
                are different, so you must get those in writing.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Consider Flexible Travel Dates</h3>
              <p>
                If at all possible, compare arriving a day early and then leaving the following day. If ground transport is
                an option, there may be possibilities via the local airports.
              </p>
              <p>
                Flexibility can go a long way to helping you find the best sports group flight deals. Avoid any tight
                connections prior to a match and allow plenty of time for your baggage, equipment and travel to the venue.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Complete Travel Package</h3>
              <p>
                The lowest fare won’t necessarily get you there either. You’ll need to check out baggage, equipment,
                connections, cabin class, seat availability and ticket conditions. Some of the equipment will require prior
                approval and/or will incur additional charges. Check the airline’s policy.
              </p>
              <div className="mt-6 max-w-[860px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Travel detail</th>
                      <th scope="col" className={CELL}>What to confirm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compareRows.map(([what, check]) => (
                      <tr key={what}>
                        <td className={CELL}>{what}</td>
                        <td className={CELL}>{check}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6">
                For teams travelling with uniforms, medical supplies or specialist kit, it’s worth making a list prior to
                requesting a quote. It’s important to separate out your personal kit from the shared kit and to check
                whether any of the kit has any unusual dimensions. Airlines will have different rules for sporting goods,
                and those rules may be different for the outbound and return flights. You need to find out whether the kit
                has to be declared in advance and how it should be packed.
              </p>
              <p>
                When looking at Sports Group Travel Deals, be sure to factor in transport to the venue and any additional
                baggage charges. Compatible schedules can be a real timesaver, but you won’t necessarily be guaranteed to
                have seats together or to have any special equipment arranged unless that’s specifically confirmed.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Make Your Group Journey Easier</h2>
              <p className="mt-6">
                Getting the team travel sorted takes time. A group specialist will obviously be able to compare the flights
                and will be able to tell you what the booking requirements are. Pick one point of contact and keep the
                passenger details very well organised.
              </p>
              <p>
                For Sports Travel Group Bookings: give us the tournament location, dates, departure airport and number of
                passengers. Ask about name corrections and change charges. The best sports group flight travel deals will be
                the ones that fit in with your schedule, your baggage and your budget.
              </p>
              <p>
                Planning a competition trip? Get Sports Group Travel Deals and check the written terms before you book.
              </p>
            </Reveal>
          </div>
        </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Frequently Asked Questions</h2>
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
            <h2 className={`${H2} mt-4`}>Ready to book your Sports Group Deals?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Speak to a group specialist to check the current flight options and get a quote on your itinerary. Fares and
              availability are subject to airline confirmation.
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

SportsGroupGuide.hero = hero;
SportsGroupGuide.whoWeHelp = whoWeHelp;
SportsGroupGuide.metaDescription = metaDescription;
