import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Long Weekend Travel',
  title: 'MLK Weekend Travel Deals: Book Group Flights',
  body: 'Check out the group flight options for the Martin Luther King Jr. holiday weekend. Travelogroup can assist families, school groups, churches and teams with comparing routes, schedules and group fares.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Martin Luther King Weekend',
  heading: 'How It Works',
  paragraphs: [
    'Martin Luther King Jr. Day creates a three-day weekend for short breaks and group visits. Families, school groups and church groups can all go together, of course, but getting the passengers all coordinated is a bit of a job, particularly when you’ve got to get everyone to the same place on time.',
    'Martin Luther King Weekend Deals will help you to look at your flight options for your route and dates. Fares and conditions will vary by airline, number of passengers and availability. A quote is not a booking, and seats and prices are subject to airline confirmation. Group requests may also have a separate payment deadline or a separate passenger name submission process, so please ask for these details prior to accepting the itinerary.',
  ],
};

const metaDescription =
  'Martin Luther King Weekend deals with group flight options for families, schools and teams. Call Travelogroup to check the routes and fares.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  ['Book early:', 'check your flights a month in advance to compare routes, schedules and group fares.'],
  ['Prepare for January weather:', 'allow connection time because winter weather can disrupt routes.'],
  ['Keep dates flexible:', 'compare earlier departures or later returns for more options.'],
  ['Compare total costs:', 'when you’re searching for Cheap Flights MLK weekend, be sure to check the baggage allowance, connections and the full ticket terms.'],
];

const compareRows = [
  ['Flight schedule', 'Departure, arrival and connection times'],
  ['Baggage', 'Included allowance and extra charges'],
  ['Ticket conditions', 'Changes, cancellations and refund rules'],
  ['Group details', 'Passenger names, payment deadlines and seating requests'],
];

const faqs = [
  ['1. When should I book my flights for MLK weekend?', 'Enquire a month in advance, if at all possible. That gives you the opportunity to compare schedules and fares (though of course the prices aren’t guaranteed).'],
  ['2. Can I find any cheap flights for the MLK weekend for a group?', 'Options will vary according to route, dates, inventory and passenger numbers. You’ll need to compare group and individual fares and check the ticket conditions.'],
  ['3. Are last-minute MLK weekend travel deals available?', 'Some options may still be available but can be quite limited, and fares are liable to change. It’s worth asking a specialist to look at the flexible dates and routes.'],
  ['4. Will asking for a quote confirm our group booking?', 'No, a quote is not a booking. Confirmation comes only after the airline has accepted it, payment has been received, and the ticket has been issued.'],
];

export default function MartinLutherKingGuide({ lead, sidebar }) {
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
                {tips.map(([k, v]) => (
                  <li key={k}>
                    <strong className="text-navy">{k}</strong> {v}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Check This Deal for Your Route</h2>
              <p className="mt-6">
                Martin Luther King Weekend deals are very much route-, date-, group size- and airline inventory dependent.
                Please let us know your departure city, destination and number of passengers and a specialist will check up
                the available options.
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
              <h2 className={`${H2} mt-4`}>
                Group Travel for Martin Luther King Jr. Holiday: Make Your Flight Plans with Confidence
              </h2>
              <p className="mt-6">
                The holiday weekend is the time when you can get families, school groups and various community
                organisations together. If you’re booking for several people, then you’re going to have to coordinate their
                schedules, their passenger details and their budgets.
              </p>
              <p>
                Travelogroup can help with group flight enquiries, itinerary comparisons and the coordination of bookings.
                Just let us know your destination, dates, number of passengers and preferred cabin class, and we’ll go
                through the options. Before you get in touch with the team, we would need you to agree a preferred budget
                and arrival window as this will help to focus the search and make it far more practical to compare
                itineraries.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Plan Your Group Reservation Early</h3>
              <p>
                Demand will be up around the January holiday, and seats on some of the popular flights may be tight. It’s
                always worth starting early so you can compare airlines, times and connections.
              </p>
              <p>
                For Cheap Flights on the MLK weekend, compare the full itinerary, not just the first price. Check the
                schedules and fare conditions. Group pricing isn’t always going to be cheaper than individual tickets. Find
                out whether the fare quoted applies to all passengers and whether all passengers have to be on the same
                itinerary. All of that is important if you’re going to properly compare the total cost.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Consider Flexible Travel Dates</h3>
              <p>
                If at all possible, let’s compare the departure and return dates. Travelling before the weekend or after
                Monday might give you a different set of options. Consider the proximity of other airports if the ground
                travel is feasible.
              </p>
              <p>
                Flex is useful when checking out the Last Minute MLK Weekend travel deals. By the time you’re at the point
                of departure, you may have very few options and prices can of course vary. Share with us any acceptable
                alternatives so that a specialist can then check availability. Fares and seats are not guaranteed until you
                receive your booking confirmation.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Complete Travel Package</h3>
              <p>
                Check your baggage, connection times, cabin class, airport changes and ticket conditions. Confirm name
                deadlines, payment dates and change rules. Cancellation charges and refunds are subject to airline rules and
                ticket terms.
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
                For kids and the older set, think about journey length and connection times. Compatible times are obviously
                a lot easier to manage, but you can’t be certain of seats together unless you specifically confirm them.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Make Your Group Journey Easier</h2>
              <p className="mt-6">
                Planning a family reunion, school visit or church trip? Travelogroup can look at the flight options. For
                last-minute MLK weekend travel deals, just drop us your route and number of passengers as soon as possible.
                Availability is likely to be very limited right up to departure.
              </p>
              <p>
                To compare the Last Minute MLK Weekend travel deals, simply request a quote with your dates, destination and
                group size and then review the options.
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
            <h2 className={`${H2} mt-4`}>Plan Your Martin Luther King Weekend Trip</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Group travel enquiries are normally for 10 or more passengers, though of course the airline minimums and
              group conditions will vary. If your party is smaller than that, you can still get in touch to find out what
              options may be suitable for you.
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

MartinLutherKingGuide.hero = hero;
MartinLutherKingGuide.whoWeHelp = whoWeHelp;
MartinLutherKingGuide.metaDescription = metaDescription;
