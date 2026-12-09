import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Faith-based group travel',
  title: 'Religious Group Flight Deals for Your Next Gathering',
  body: 'A shared journey can bring your congregation much closer. It makes a difference whether you’re going to a holy place or to a conference; getting everyone there is the key. Travelogroup assists churches and faith-based groups with their flight bookings. Let us know about your trip and number of passengers.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Why book group flights for religious travel',
  heading: 'Religious Group Travel at a Glance',
  facts: [
    ['Travel purpose', 'Pilgrimages, church visits, retreats, and faith conferences'],
    ['Group type', 'Congregations, prayer groups, and religious organisations'],
    ['Travel needs', 'Coordinated flights and shared booking arrangements'],
    ['Popular journeys', 'Domestic gatherings and international visits to sacred sites'],
    ['Group size', 'Enquiries generally begin with ten passengers'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book your religious group flights?',
  body: `Call ${site.phone} for your religious group flight deal quote. Tell us about your church trip or pilgrimage and we’ll help you with the group airfare options.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const fareRows = [
  ['Each traveller books in their own right.', 'Flight requirements are discussed as a group.'],
  ['Fare rules apply to each booking.', 'Terms are subject to the airline’s offer.'],
  ['Members may get different timetables.', 'Organisers can use the group enquiry to confirm common travel preferences.'],
];

const steps = [
  'Send us your details (departure city and return date).',
  'Discuss the flights: find out the routes and arrival times.',
  'Confirm the booking terms: check payment and name deadlines.',
  'Complete the booking: enter the passenger details as requested.',
];

const audiences = [
  ['Church Congregations', 'Flights for members attending worship services and church events.'],
  ['Pilgrimage Organisers', 'Travel enquiries relating to visits to sacred places.'],
  ['Faith Conference Groups', 'Flights for delegates attending religious conferences.'],
  ['Prayer and Retreat Groups', 'Travel arrangements for spiritual retreats and prayer meetings.'],
  ['Mission and Community Teams', 'Group flight enquiries for outreach and service trips.'],
];

const faqs = [
  ['1. How many people can book religious group flights?', 'Group enquiries usually start at 10. The airline’s requirements will vary.'],
  ['2. Can we get a group flight sorted for the church members?', 'Yes, Travelogroup will assist with flight enquiries for church groups.'],
  ['3. Are religious group flight discounts guaranteed?', 'No. Fares are dependent on the dates and airline availability.'],
  ['4. Can members travel from different cities?', 'Different departure cities could be an option. Options depend on the available routes.'],
  ['5. Can we ask for help for older passengers?', 'Yes. Please let us know if you have any assistance requirements during the enquiry. Airline services and availability are subject to change.'],
  ['6. Can our group book flights for a pilgrimage?', 'Yes. Let us know where you’re going and when your trip is, and we can then look at group flight options.'],
];

export default function ReligiousGroupsGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Religious travel guide</p>
            <h2 className={`${H2} mt-4`}>Religious Groups Travelling Together</h2>
            <p className="mt-6">
              A religious trip usually starts with a shared belief. Some groups go to places of faith. Others go to
              annual get-togethers or church events.
            </p>
            <p>
              Travel plans can involve people of all ages. The organiser will have to factor in walking time and airport
              assistance.
            </p>
            <p>Travelogroup can assist with group flight enquiries for these trips.</p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Pilgrimages and Visits to Sacred Places</h2>
            <p className="mt-6">
              A pilgrimage will usually follow a set route, and you can quite frequently visit several sites in one trip.
            </p>
            <p>For example, a Christian group might go to Jerusalem, and another church to Rome or Lourdes.</p>
            <p>
              These trips will invariably involve scheduled worship and guided visits. Flight arrival times will need to
              allow for the programme.
            </p>
            <p>
              Share your itinerary before you ask for a group quote, as that will establish the key travel requirements.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Finding the Right Fare for Your Congregation</h2>
            <p className="mt-6">
              A church group may have different requirements in terms of travel. Some members will prefer a direct flight
              if one is available.
            </p>
            <p>
              Others might be perfectly happy to make a connection to reach the destination. The organiser must bear in
              mind comfort and arrival time.
            </p>
            <p>
              A group enquiry can be used to establish these requirements. The final fare will be subject to airline
              availability and conditions.
            </p>
            <div className="mt-6 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-paper text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Individual Tickets</th>
                    <th scope="col" className={CELL}>Group Enquiry</th>
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map(([individual, group]) => (
                    <tr key={individual}>
                      <td className={CELL}>{individual}</td>
                      <td className={CELL}>{group}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>How to Arrange a Group Flight for Church</h2>
            <p className="mt-6">Start with the event date and the destination. Then work out how many are going.</p>
            <ol className="mt-4">
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="mt-4">
              Keep your church travel co-ordinator involved right the way through, as they can then pass the information
              on to all the members.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Travel Considerations for Older Members</h2>
            <p className="mt-6">
              Some congregations will have elderly or less mobile members. Their airport experience will be a key
              consideration.
            </p>
            <p>
              Allow plenty of time for airport arrival, and check with the airline in advance about what assistance they
              can provide.
            </p>
            <p>
              Keep the connecting flights as practical as possible for the group. Short layovers can be a bit of a
              problem for a few people.
            </p>
            <p>
              If you mention any special requirements in your flight enquiry, the airline will confirm the services and
              conditions available.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Additional Travel Services for Your Journey</h2>
            <div className="mt-8 space-y-8">
              <div>
                <h3>Group Travel for Faith Conferences</h3>
                <p>
                  Faith conferences can pull in congregations from several cities. People will typically need to be there
                  prior to registration.
                </p>
                <p>
                  Travelogroup can help with group flight enquiries. Just give us the conference venue and the expected
                  arrival date.
                </p>
              </div>
              <div>
                <h3>Religious Retreats and Community Visits</h3>
                <p>
                  Retreats are frequently held outside of the busy city centre, so your group will require transport after
                  arrival.
                </p>
                <p>The distance between the airport and the venue will be a factor in your choice of flight times.</p>
              </div>
              <div>
                <h3>Cancellation and Refund Support</h3>
                <p>Religious travel can be subject to sudden change. A member may find themselves unable to go.</p>
                <p>
                  Travelogroup can assist with cancellation requests and refund queries. The decision as to what refund
                  you actually get is down to the airline’s own rules.
                </p>
                <p>Charges may be subject to the booking conditions. No refunds are guaranteed prior to airline approval.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
            <h2 className={`${H2} mt-4`}>Religious Groups We Assist</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(([title, text], i) => (
              <Reveal key={title} delay={(i % 3) * 0.06}>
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
            <h2 className={`${H2} mt-4`}>Arrange Flights for Your Religious Group</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Your congregation has a reason for travelling. Flight arrangements should align with that purpose.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Just let us know where you are going and when the event is. Travelogroup can assist with your group flight
              enquiry. We’ll go through the available booking options.
            </p>
            <p className="mt-6 text-sm font-semibold text-navy">
              Travelogroup | Group Flight Assistance for Religious Travel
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

ReligiousGroupsGuide.hero = hero;
ReligiousGroupsGuide.whoWeHelp = whoWeHelp;
ReligiousGroupsGuide.cta = cta;
ReligiousGroupsGuide.metaDescription =
  'Find Religious Group Flight Deals for church trips, pilgrimages and faith gatherings. Get your group airfare arranged with Travelogroup.';
