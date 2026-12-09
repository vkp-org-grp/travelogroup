import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Seasonal Flight Offers',
  title: 'Black Friday Flight Deals: Book Your Group Airfare with Travelogroup',
  body: 'Look at the group airfare options during the Black Friday sale period. Travelogroup can help you compare the routes, schedules and fares.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Black Friday travel',
  heading: 'How It Works',
  paragraphs: [
    'Airlines may be releasing promotional fares around Black Friday and Cyber Monday. The eligible routes, dates and seat inventory will of course vary. Prices are subject to change and can sell out.',
    'With Black Friday Flight Deals you can check the options for your destination and dates. If you’re wondering “Are there black friday deals on flights?” the answer is yes, but the offers will vary depending on the airline, route, booking period and fare rules.',
  ],
};

const metaDescription =
  'Explore Black Friday Flight Deals for group travel. Compare seasonal fares, routes and booking conditions with Travelogroup. Call today.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  'Just decide where you’re going and when you’re going to go before the sale starts.',
  'Can a group fare be combined with a promotion? Discounts aren’t necessarily additive.',
  'Compare baggage, connections, payment deadlines and cancellation terms.',
  'Check alternative dates if your schedule permits.',
];

const compareRows = [
  ['Promotional fare', 'Eligible route, dates and booking window'],
  ['Flight schedule', 'Departure, arrival and connections'],
  ['Baggage', 'Included allowance and extra fees'],
  ['Ticket conditions', 'Changes, cancellations and refunds'],
  ['Group booking', 'Passenger details and payment deadlines'],
];

const faqs = [
  ['1. Any black friday deals on flights?', 'Some airlines do run limited time promotions but these will vary from route to route, date to date and will of course be subject to availability. Always check fare conditions prior to booking.'],
  ['2. Do the Delta Black Friday flight deals apply to every route?', 'Not necessarily. Destinations, dates, booking periods and fare classes are all subject to restriction. Please confirm the offer against your itinerary.'],
  ['3. Can I find any Black Friday flight deals on American Airlines for group travel?', 'Some promotions may be available but the group terms can be different. Get a quote and compare the final terms.'],
  ['4. Is the Black Friday flight sale always the cheapest time to book?', 'No. Prices vary with demand and inventory. It’s better to compare total cost and ticket rules rather than assume that a sale will give you the best fare.'],
];

export default function BlackFridayGuide({ lead, sidebar }) {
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
                Black Friday flight deals will vary from route to route, date to date, by passenger numbers and of course by
                airline inventory. Just let us know your departure city, destination and number of passengers and a
                specialist will check the current options and explain the terms.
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
              <h2 className={`${H2} mt-4`}>Special Occasion Group Travel: Plan and Book Your Group Flights with Ease</h2>
              <p className="mt-6">
                Special occasions are far better when you’re sharing them with family, friends and colleagues. If you’re
                planning your travel around the Black Friday Flight Sale, then obviously you’re going to be arranging
                flights for a number of people, and that requires coordination. Schedules, budgets and passenger details all
                come into it.
              </p>
              <p>
                Travelogroup can help with flight enquiries, group bookings and itinerary comparisons. Just let us know your
                destination, dates and number of passengers and a specialist will look at the options available for your
                group. For larger groups you can ask whether it’s a requirement that everyone travels on the same flight and
                whether the airline will hold seats in the meantime. That will in turn affect how quickly your organiser
                needs to make a decision.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Plan Your Group Reservation Early</h3>
              <p>
                Popular times of travel are obviously busy. If you start early, you give the group plenty of time to compare
                airlines, routes, schedules and fares.
              </p>
              <p>
                Travellers looking at Delta Black Friday flight deals should check the eligible routes, dates and fare
                conditions. A promotional fare may be subject to restrictions and may not be applicable to all passengers.
                The same applies to Black Friday flight deals found via American Airlines searches (i.e. they may only show
                selected fares and not a discount on every route). Always check the final price prior to payment. Be sure to
                read the written quote thoroughly and keep a copy of the confirmed itinerary for each traveller prior to
                payment.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Consider Flexible Travel Dates</h3>
              <p>Compare departure and return dates. Nearby airports could also be a viable alternative.</p>
              <p>
                When you ask “Are there black friday deals on flights?” just remember that those deals are time-limited and
                will vary from airline to airline. You need to check whether the offer is applicable to your route and dates.
                If you haven’t got your passenger details in place, then find out about name submission and payment
                deadlines.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Complete Travel Package</h3>
              <p>
                Review your baggage, your schedules, your connections, your cabin class, your seat availability and your
                ticket conditions. Check the additional charges.
              </p>
              <div className="mt-6 max-w-[860px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>What to compare</th>
                      <th scope="col" className={CELL}>What to check</th>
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
                When you’re comparing Delta Black Friday flight deals or Black Friday flight deals for American Airlines,
                look at the full itinerary rather than just the headline price. The airline offers and group terms will be
                different. Group fares aren’t necessarily cheaper than individual tickets and promotional discounts won’t
                necessarily stack.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Make Your Group Journey Easier</h2>
              <p className="mt-6">
                A specialist can look at the schedules and explain the reservation requirements. Select one organiser to
                collect the names and dates.
              </p>
              <p>
                Black Friday flight sales can be a good time to look at future travel but you need to check the fare rules
                and total cost first. If you’re asking “Are there black friday deals on flights?” then get in touch with the
                team with your route and dates. Availability of Delta Black Friday flight deals and Black Friday flight
                deals from American Airlines will vary from airline to airline and will be dependent on what they have in
                inventory.
              </p>
              <p>
                If you’re planning a group trip during the Black Friday Flight Deals, just request a quote with your
                destination, dates and number of passengers. You can then compare the options and go ahead and confirm when
                the terms are right for your group.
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
            <h2 className={`${H2} mt-4`}>Experience easy booking with Travelogroup</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Share your route, your dates and your passenger count to compare the group options and booking conditions.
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

BlackFridayGuide.hero = hero;
BlackFridayGuide.whoWeHelp = whoWeHelp;
BlackFridayGuide.metaDescription = metaDescription;
