import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'ITA Airways Group Booking: Travel to Italy Together',
  body: `Planning a family holiday? If you have any questions about your flight needs, please call ${site.phone}.`,
  meta: [
    ['Alliance', 'Star Alliance'],
    ['Main hub', 'Rome Fiumicino Airport (FCO)'],
  ],
};

// Replaces the generic "Why book … as a group" block that sits under the banner.
const quickFacts = {
  heading: 'ITA Airways at a Glance',
  items: [
    ['Airline', 'ITA Airways'],
    ['Established', '2021'],
    ['Other key airport', 'Milan Linate Airport (LIN)'],
    ['Cabins', 'Economy, Premium Economy and Business Class on selected routes'],
    ['Network', 'Domestic Italian, European and international destinations'],
    ['Group size', 'Generally 10 or more passengers on an eligible flight segment'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book ITA Airways?',
  body: `Call ${site.phone} to request your ITA Airways group flight quote.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-2 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const fareRows = [
  ['Generally available for eligible groups of 10 or more', 'Purchased separately for each traveller'],
  ['Quotation based on travel dates, route and group size', 'Prices depend on individual seat availability'],
  ['Group payment and passenger name deadlines may apply', 'Individual fare rules and ticket deadlines apply'],
  ['Group conditions are provided for the reservation', 'Separate reservations may require additional coordination'],
];

const steps = [
  ['Share your travel details', 'Provide departure airport, destination, travel dates, return journey and passenger count.'],
  ['Review flight options', 'Check proposed schedules, routes, quotations and available arrangements.'],
  ['Confirm group conditions', 'Review payment deadlines, passenger name submission, cancellation rules and ticket issuance.'],
  ['Complete the booking', 'Submit the passenger details and payment within the agreed timeframe.'],
];

const audiences = [
  ['Corporate trips', 'Flights for teams attending exhibitions, trade fairs, business meetings and conferences in Rome or Milan.'],
  ['Educational travel', 'University visits, academic programmes, student tours and cultural exchanges involving students and accompanying staff.'],
  ['Family celebrations', 'Coordinated travel for weddings, reunions and holidays with relatives travelling together.'],
  ['Sightseeing tours', 'Air travel for groups visiting Italy’s historic cities, museums, architecture and cultural attractions.'],
];

const faqs = [
  ['1. How many passengers are required for an ITA Airways group booking?', 'Generally, at least 10 passengers must travel together on an eligible ITA Airways-operated flight segment.'],
  ['2. Can ITA Airways group travel include connecting flights?', 'Connecting itineraries depend on group eligibility, route requirements and the operating airline’s conditions.'],
  ['3. Are group fares cheaper than individual tickets?', 'Not always. Prices depend on dates, route, availability and the group booking conditions.'],
  ['4. When do passenger names need to be submitted?', 'The passenger name deadline is specified in the group offer and may vary by itinerary and contract.'],
  ['5. Can ITA Airways group tickets be cancelled?', 'Cancellation requests can be submitted. Refund approval and charges depend on the airline’s rules and group contract.'],
];

export default function ItaGroupGuide({ lead, sidebar }) {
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
            <h2 className={`${H2} mt-4`}>ITA Airways Group Booking: Travel to Italy Together</h2>
            <p className="mt-6">
              Italy is a place to visit for business trips, school trips, family getaways and cultural experiences. When
              travelling in a group, you might need to arrange passengers, times and onward travel between the business
              areas of Milan and the historic streets of Rome. The network of ITA Airways serves Italy’s domestic,
              European and international destinations with Rome Fiumicino as its main hub.
            </p>
            <p>
              ITA Airways group booking provides a specialised solution to manage the needs of group passengers if they
              belong to a specific category. Travelogroup can help with flight enquiries, quotations and itinerary
              booking coordination, helping groups plan their travels around their travel dates and destination.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Rome Connections and the Italian Travel Experience</h2>
            <p className="mt-6">
              ITA Airways started operations in October 2021 and has structured its network around the needs of domestic
              connectivity and international travel in Italy. In addition to Rome Fiumicino, another important airport
              is Milan Linate, which links travellers to the airline’s network. ITA Airways has been part of the Star
              Alliance since 1st April 2026, providing access to Star Alliance connections and travel benefits as per
              the applicable conditions.
            </p>
            <p>
              Rome is more than just an airport for travellers who have time to spare. If you have a long layover, you
              have time to visit the Colosseum, explore the historic parts of Rome, relax over Italian coffee and admire
              the architecture before you board the next flight. It is important to plan well for a city visit,
              depending on the duration of the layover, permission to enter the city, immigration formalities and the
              onward departure schedule.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Finding the Right Fare for Your Group</h2>
            <p className="mt-6">
              The conditions for booking together may not be the same as those for booking individual tickets. This
              depends on you and your group’s needs, your itinerary and how much the total is.
            </p>
            <div className="mt-6 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-paper text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Group Fare</th>
                    <th scope="col" className={CELL}>Individual Tickets</th>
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
            <h2 className={H2}>Italian Cuisine That Travels with You</h2>
            <p className="mt-6">
              ITA Airways reflects Italy’s food culture through its onboard dining. On selected intercontinental
              Business Class flights departing Italy, the airline has featured menus created by renowned Italian chefs,
              including Michelin-starred chefs such as Giancarlo Morelli and Norbert Niederkofler.
            </p>
            <p>
              The menu may feature Italian recipes, seasonal ingredients, regional influences and carefully prepared
              dishes. Depending on the flight and cabin, passengers may also have options involving pasta, desserts,
              wines and other Italian-inspired flavours. Menus change with the season, route and service, so the exact
              meal offering varies.
            </p>
            <p>
              This Italian culinary approach gives passengers a taste of the country before they arrive, particularly on
              longer journeys.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>How to Arrange ITA Airways Group Flights</h2>
            <p className="mt-6">
              Start with your itinerary and the number of passengers travelling. Then review flight options and the
              applicable group quotation before confirming.
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {steps.map(([title, text], i) => (
                <div key={title}>
                  <h3>
                    {i + 1}. {title}
                  </h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Additional Travel Services for Your Journey</h2>
            <div className="mt-8 space-y-8">
              <div>
                <h3>ITA Airways Flight Status</h3>
                <p>
                  The ITA Airways Flight Status service lets passengers check departure and arrival updates using their
                  flight number on the airline’s official website or mobile app. Group organisers can use this
                  information to plan airport pickups, hotel check-ins and onward transportation.
                </p>
                <p>
                  For connecting journeys, tracking each flight and sharing schedule changes with the group helps
                  everyone stay updated.
                </p>
              </div>
              <div>
                <h3>ITA Airways Packages &amp; Deals</h3>
                <p>
                  A group trip may require accommodation, sightseeing, airport transfers, local transportation and other
                  travel arrangements in addition to flights. Travellers searching for ITA Airways vacation packages or
                  ITA Airways Packages &amp; Deals can contact Travelogroup to discuss their additional requirements.
                </p>
                <p>
                  Package pricing, availability and inclusions depend on the destination and services selected. These
                  arrangements are separate from ITA Airways group airfare.
                </p>
              </div>
              <div>
                <h3>Cancellation and Refund Support</h3>
                <p>
                  We understand that plans can change, especially when several passengers are travelling together.
                  Travelogroup assists with cancellation requests and the refund process, including reviewing the
                  applicable fare conditions and submitting requests to the airline.
                </p>
                <p>
                  Refund approval, cancellation charges, and the refundable amount depend on the airline’s rules, ticket
                  status, and group contract. Refunds are subject to airline approval and cannot be guaranteed.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
            <h2 className={`${H2} mt-4`}>Group Travel for Different Occasions</h2>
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
            <h2 className={`${H2} mt-4`}>Plan Your ITA Airways Group Travel</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Whether your group is travelling to Rome for sightseeing, Milan for a business event or Italy for a family
              celebration, Travelogroup can help with your group flight enquiry. Share your departure city, destination,
              dates and passenger count to get started with your travel arrangements.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

ItaGroupGuide.hero = hero;
ItaGroupGuide.quickFacts = quickFacts;
ItaGroupGuide.cta = cta;
ItaGroupGuide.metaTitle = 'ITA Airways Group Booking | Group Flights & Tickets';
ItaGroupGuide.metaDescription =
  'Plan ITA Airways group travel for 10 or more passengers. Explore Italian destinations, Rome connections, onboard dining, group fares and booking assistance.';
