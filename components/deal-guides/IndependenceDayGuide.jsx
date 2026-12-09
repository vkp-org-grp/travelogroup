import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Group booking',
  title: 'Independence Day Flight Deals: Travel Together This July 4',
  body: `Flying with family, friends or colleagues on the 4th of July? Travelogroup is here to assist with group airfare enquiries for group holidays, reunions and summer trips. Call ${site.phone} to talk through your route, dates and number of passengers.`,
  meta: [
    ['Holiday', 'United States Independence Day'],
    ['Travel date', 'July 4, 2027'],
    ['Travel type', 'Domestic and international group flights'],
    ['Group size', '10 or more passengers'],
  ],
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Why book group flights for Independence Day',
  heading: 'Independence Day Group Travel at a Glance',
  facts: [
    ['2027 date', 'Sunday, July 4'],
    ['Federal observance', 'Monday, July 5'],
    ['Routes', 'US domestic and international'],
    ['Group booking', 'Generally 10 or more passengers'],
    ['Support', 'Group fare enquiries and booking coordination'],
  ],
  note: 'In 2027 the holiday falls on a Sunday with the federal holiday on the Monday thereafter. People can of course plan their departure and return around the long weekend depending on their work pattern and the length of the trip.',
};

// Text of the closing call-to-action band.
const cta = {
  heading: `Call ${site.phone} to Request Your Independence Day Group Flight Quote`,
  body: 'Planning a July 4 trip with 10 or more passengers? Contact Travelogroup to discuss your group airfare requirements.',
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const destinations = [
  ['Washington, DC', 'A choice for groups visiting national monuments, museums and historic sites. Check local event schedules if your trip includes Independence Day celebrations.'],
  ['New York City', 'Ideal for family get-togethers and city sightseeing. Plan your airport transfers around your accommodation and your activities.'],
  ['Boston', 'Works well for history-oriented visits, walking tours and a short summer break.'],
  ['Orlando', 'Families can easily plan a theme park break around the 4th of July weekend. Confirm how many days the group needs before finalising return flights.'],
  ['Los Angeles', 'You can combine your beach and entertainment with some sightseeing. See which airport is best for your planned locations.'],
];

const compareRows = [
  ['Flight tickets', 'Departure, arrival and connection times'],
  ['Baggage', 'Allowance included in the fare'],
  ['Payment', 'Deposit and final payment deadlines'],
  ['Passenger details', 'Name submission deadline'],
  ['Cancellation', 'Applicable charges and refund conditions'],
];

const steps = [
  ['Share your itinerary:', 'departure city, destination, travel dates and number of passengers.'],
  ['Review the quote:', 'check out the proposed schedule, fare and booking conditions.'],
  ['Confirm the terms:', 'check the payment deadlines, baggage rules and cancellation terms.'],
  ['Submit passenger details:', 'provide the required information by the stated deadline.'],
  ['Complete the booking:', 'follow the payment and ticketing instructions for your booking.'],
];

const audiences = [
  ['Family Reunions', 'Flights for relatives meeting at one destination for the holiday.'],
  ['Friends and Leisure Groups', 'Airfare for a shared summer trip or city break.'],
  ['Corporate Groups', 'Travel for company functions and team get-togethers.'],
  ['Students and Community Groups', 'Flights for summer tours and organised visits.'],
];

const faqs = [
  ['1. When is Independence Day in 2027?', 'July 4 falls on Sunday. The federal holiday is observed on Monday, July 5.'],
  ['2. How many passengers are needed to qualify for a group booking?', 'Travelogroup handles group airfare queries for 10 or more passengers.'],
  ['3. Can I get 4th of July group flight deals?', 'Yes. Send us your route and dates and we’ll put together a quote.'],
  ['4. Can passengers depart from different cities?', 'Provide each departure city so we can review the itinerary requirements.'],
  ['5. Can group tickets be cancelled?', 'Cancellation and refund terms will of course vary from airline to airline and from booking to booking.'],
];

export default function IndependenceDayGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Group travel guide</p>
            <h2 className={`${H2} mt-4`}>Independence Day Group Flights for Your July 4 Plans</h2>
            <p className="mt-6">
              A July 4 group trip could be family from various states coming together, friends on a city break or
              colleagues on a company trip. The organiser has to put together a viable itinerary with appropriate times
              of arrival and clear payment deadlines.
            </p>
            <p>
              Travelogroup specialises in group airfares (10 or more). Just let us know your departure city, destination,
              dates and number of passengers and we’ll give you a quote for your group.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Destinations for the 4th of July</h2>
            <ul className="mt-6">
              {destinations.map(([k, v]) => (
                <li key={k}>
                  <strong className="text-navy">{k}:</strong> {v}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Comparing Group Airfare</h2>
            <p className="mt-6">
              Group fares are not necessarily cheaper than individual bookings. It depends on the airline, route, dates
              and seat availability.
            </p>
            <div className="mt-6 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-white text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Before confirming</th>
                    <th scope="col" className={CELL}>Check these details</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map(([what, detail]) => (
                    <tr key={what}>
                      <td className={CELL}>{what}</td>
                      <td className={CELL}>{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6">
              If your dates are flexible you can always ask about leaving or returning on a different day. The timetable
              and fare will of course be different depending on the dates you choose.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Group Flight Booking for Independence Day</h2>
            <ol className="mt-6">
              {steps.map(([k, v]) => (
                <li key={k}>
                  <strong className="text-navy">{k}</strong> {v}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Independence Day Airfare Discounts and Travel Offers</h2>
            <p className="mt-6">
              Holiday fares are subject to change as seats are booked. Independence Day airfare discounts aren’t
              guaranteed on all routes, so it’s advisable to look at the full itinerary rather than just the price that’s
              shown.
            </p>
            <p>
              When looking at airfares, you need to bear in mind the baggage charges, connection times and arrival times.
              Travelogroup can help your group out with enquiries as to what flight offers and airline discounts are
              available for your route and dates.
            </p>
            <p>
              Further arrangements (e.g. accommodation, airport transfers) can of course be discussed should your group
              require them.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Cancellation and Refund Support</h2>
            <p className="mt-6">
              If your travel plans do change, Travelogroup can assist with submitting your airline cancellation or refund
              request. The charges, eligibility and amount of refund will all be dependent on the conditions of your
              ticket and the group booking terms. Refunds are at the airline’s discretion.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
            <h2 className={`${H2} mt-4`}>Group Travel for Different Independence Day Plans</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map(([title, text], i) => (
              <Reveal key={title} delay={(i % 4) * 0.06}>
                <div className="card h-full p-6">
                  <h3 className="font-display text-base font-bold">{title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-navy/60">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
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
            <h2 className={`${H2} mt-4`}>Request Your Independence Day Group Flight Quote</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Just provide Travelogroup with your departure city, destination, preferred dates and number of passengers.
              If your group is arriving from multiple cities or has specific arrival times, include those in your query.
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

IndependenceDayGuide.hero = hero;
IndependenceDayGuide.whoWeHelp = whoWeHelp;
IndependenceDayGuide.cta = cta;
IndependenceDayGuide.metaDescription =
  'Planning a July 4 trip with 10 or more? Get group airfare quotes from Travelogroup for your 4th of July travel.';
