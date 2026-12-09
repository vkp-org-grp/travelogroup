import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Lufthansa Group Booking for 10 or More Passengers',
  body: `Call ${site.phone} for Lufthansa group flight enquiries.`,
  meta: [
    ['Alliance', 'Star Alliance'],
    ['Main hubs', 'Frankfurt and Munich, Germany'],
  ],
};

// Replaces the generic "Why book … as a group" block that sits under the banner.
const quickFacts = {
  heading: 'Lufthansa Group Flights: Quick Facts',
  items: [
    ['Airline', 'Lufthansa'],
    ['Cabins', 'Economy, Premium Economy and Business Class, depending on route'],
    ['Destinations', 'European and international destinations'],
    ['Booking', 'Group fare request, subject to airline approval'],
    ['Group size', 'Generally 10 or more passengers'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book Lufthansa?',
  body: `Call ${site.phone} to request your Lufthansa group flight quote.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-2 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const steps = [
  ['Step 1: Send your itinerary', 'Share the departure airport, destination, travel dates, return date, and total number of passengers.'],
  ['Step 2: Review the quote', 'Compare available flights, connections, cabins, and fare details.'],
  ['Step 3: Confirm the booking requirements', 'Review the payment deadline, passenger name submission, cancellation terms, and other conditions.'],
  ['Step 4: Proceed with confirmation', 'Complete the required payment and booking steps for the selected itinerary.'],
];

const fareRows = [
  ['Generally intended for groups of 10 or more', 'Usually booked separately for individual passengers'],
  ['Quoted according to group size, route and dates', 'Price depends on the available fare at the time of booking'],
  ['Booking and payment conditions may differ from individual tickets', 'Each booking follows its selected fare rules'],
  ['Can help organizers manage group travel in one arrangement', 'Managing multiple reservations may require additional coordination'],
];

const audiences = [
  ['Business and conference groups', 'Teams travelling to trade fairs, corporate meetings, training programmes or industry events can request flight arrangements around their event dates.'],
  ['Student and academic groups', 'Universities, colleges and schools organising educational visits, exchange programmes or campus tours can explore flight options for students and accompanying faculty.'],
  ['Families and wedding guests', 'When relatives are travelling from different places for a wedding or family celebration, organisers can enquire about group flights for those travelling on the same route.'],
  ['Sports and event groups', 'Teams, participants and supporters travelling for competitions or international events can request fares based on passenger numbers and travel dates.'],
];

const faqs = [
  ['1. How many passengers qualify for Lufthansa group booking?', 'Group travel generally starts at 10 passengers travelling together on the same itinerary, subject to applicable conditions.'],
  ['2. Can Lufthansa group flights connect through Frankfurt or Munich?', 'Yes. Connecting flights through Frankfurt or Munich may be available depending on your destination, dates, and flight schedule.'],
  ['3. Are group fares cheaper than booking individual tickets?', 'Not always. Group fares are calculated separately and may be higher than individual fares available online.'],
  ['4. Can we request Economy, Premium Economy or Business Class?', 'Cabin options depend on the route and available seats. The preferred cabin can be included in your group fare enquiry.'],
  ['5. Can passenger names be submitted after the group booking?', 'Name submission deadlines depend on the booking conditions. Confirm the deadline when accepting the group fare.'],
];

export default function LufthansaGroupGuide({ lead, sidebar }) {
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
            <h2 className={`${H2} mt-4`}>Lufthansa Group Booking for 10 or More Passengers</h2>
            <p className="mt-6">
              Planning flights for 10 or more passengers on Lufthansa involves more than selecting a departure date and
              destination. Group organisers need to consider available group fares, flight schedules, connecting routes
              through Frankfurt and Munich, cabin preferences and booking conditions. Lufthansa offers connections to
              major European cities and international destinations, with Economy, Premium Economy and Business Class
              available on selected routes.
            </p>
            <p>
              Lufthansa group travel is suitable for corporate teams, student groups, families, wedding guests and
              sports or event travellers. The booking process includes requesting a group quote, reviewing flight
              options, confirming passenger details and understanding payment deadlines, cancellation terms and name
              submission requirements. Travelogroup helps organisers enquire about Lufthansa group flights and arrange
              suitable itineraries for their travel plans.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Planning a European Group Journey with Lufthansa</h2>
            <p className="mt-6">
              Lufthansa passengers cross Europe via important connecting points in Frankfurt and Munich. The type of
              connection is as important for group organisers as the flight they are travelling on.
            </p>
            <p>
              A group attending a conference in Germany might have to register before the formalities start. Students
              who plan to visit multiple universities in Europe may have a schedule with a limited amount of time
              between universities. Families travelling for a wedding may opt for a flight that can get everyone to the
              destination ahead of the wedding.
            </p>
            <p>
              For Lufthansa group flights, specify the final destination, arrival time, and any onward travel. This will
              help the team get a clearer understanding of the trip you require rather than just finding the lowest fare
              to depart.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Group Fare vs Individual Fare</h2>
            <div className="mt-8 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-paper text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Group Fare</th>
                    <th scope="col" className={CELL}>Individual Fare</th>
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map(([group, individual]) => (
                    <tr key={group}>
                      <td className={CELL}>{group}</td>
                      <td className={CELL}>{individual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Cabin Choices and Connecting Flights</h2>
            <p className="mt-6">
              Lufthansa group flight requests may include Economy, Premium Economy and Business Class, depending on the
              route and availability.
            </p>
            <p>
              For groups travelling on longer international journeys, cabin selection can be an important part of
              planning. Economy may suit groups prioritising their budget, while Premium Economy or Business Class may
              be considered for passengers looking for different comfort levels.
            </p>
            <p>
              If the journey includes a connection through Frankfurt or Munich, review the cabin details for each flight
              segment rather than assuming the same cabin will be available throughout.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Lufthansa Group Booking Reservations: How to Arrange Your Flights</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {steps.map(([title, text]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>What to Confirm Before Paying</h2>
            <p className="mt-6">
              Before confirming a group booking, review the baggage allowance, connection times, payment deadline, and
              cancellation terms. Ask when passenger names are required and whether any changes are permitted after
              confirmation.
            </p>
            <p>
              Group booking rules may differ from individual ticket conditions. Name changes, cancellations and other
              adjustments depend on the applicable terms and are subject to airline approval. Fares are subject to
              availability until confirmed.
            </p>
            <p>
              Call <a href={site.phoneHref}>{site.phone}</a> for assistance with your booking terms.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap">
          <Reveal>
            <h2 className={H2}>Who Uses Lufthansa Group Travel?</h2>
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
          <Reveal>
            <p className={`mt-10 max-w-[860px] ${BODY}`}>
              Travellers searching for Lufthansa Airlines vacation packages can also enquire about holiday
              arrangements. Flight, accommodation and other package inclusions depend on the destination and available
              services.
            </p>
          </Reveal>
        </div>
      </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Frequently Asked Questions About Lufthansa Group Booking</h2>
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
            <h2 className={H2}>Request a Lufthansa Group Flight Quote</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              If your group is travelling for a conference, university visit, family occasion, or holiday, Travelogroup
              can help you request Lufthansa flight options for 10 or more passengers.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Share your travel dates, route, and passenger count to get started. Your itinerary and fare will depend on
              the available flights and booking conditions.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

LufthansaGroupGuide.hero = hero;
LufthansaGroupGuide.quickFacts = quickFacts;
LufthansaGroupGuide.cta = cta;
LufthansaGroupGuide.metaDescription =
  'Request Lufthansa group flights for 10+ travelers. Explore European connections, group fare options, cabin availability, and booking assistance.';
