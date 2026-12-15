import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import TextLink from '@/components/TextLink';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Corporate and Event Travel',
  title: 'Large Exhibitions Deals: Book Corporate Travel With Travelogroup',
  body: 'Arrange group fares for exhibitors, staff and attendees attending trade shows and exhibitions. Travelogroup can help your delegation to compare flights, co-ordinate schedules and review booking requirements.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Exhibition Group Flight Travel',
  heading: 'How It Works',
  imageAfter: 0, // page image (data/pageImages.js) goes below the first paragraph
  paragraphs: [
    'Large shows bring the exhibitors, the booth teams, the company people and the attendees all into one city, often within a very tight travel window. It can be an extra on the organiser’s part to arrange flights individually for each of them and can make the arrival planning a bit of a right old nightmare.',
    'With Exhibition Group Flight Deals you can view a range of potential routes and schedules for a number of people. Exhibition Group Travel can be approached on behalf of staff, clients and business partners. A specialist will go through your route, your dates and your number of passengers. Fares, availability and airline terms will vary. A quote is not a booking.',
  ],
};

const metaDescription =
  'Find Exhibition Group Flight Deals for exhibitors, staff and attendees. Compare group flight options for trade shows with Travelogroup.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  'Confirm the exhibition move-in and move-out dates prior to selecting your flights.',
  'Request options as soon as the event dates and size of the delegation are known.',
  'Compare arrival times, connections and baggage allowances.',
  'Keep passenger names and payment due dates all sorted.',
];

const compareRows = [
  ['Event schedule', 'Move-in, show and move-out dates'],
  ['Flight itinerary', 'Airports, arrival times and connections'],
  ['Baggage', 'Allowance and charges for extra items'],
  ['Ticket conditions', 'Name deadlines, changes and cancellations'],
];

const faqs = [
  ['1. When should we book our flights for the large exhibition?', 'Start as soon as the event dates and move-in schedule are confirmed. Getting in touch early gives you more time to compare flights, though it doesn’t necessarily secure you a particular fare.'],
  ['2. Can staff travel on different dates?', 'This will depend on the airline’s group booking terms and your itinerary. We’ll need to see each traveller’s individual schedule so we can look at the options available.'],
  ['3. What should we check prior to confirming the corporate trade show flights?', 'Compare corporate trade show flights carefully. Look at the baggage allowance, connections, arrival times, payment deadlines, name submission rules and the ticket change/cancellation conditions.'],
  ['4. Does the quote confirm our group reservation?', 'No, a quote is an offer to review, not a booking. Fares and seats are subject to airline confirmation and applicable payment terms.'],
];

export default function LargeExhibitionsGuide({ lead, sidebar }) {
  return (
    <>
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
                <TextLink href="/">Group Flight Deals</TextLink> are route, date, passenger count and airline availability dependent. If you send us
                your itinerary, a specialist will be able to advise you on what options may be available.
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
                Corporate Exhibition Travel: Plan and Book Your Group Flights with Ease
              </h2>
              <p className="mt-6">
                Attending an exhibition doesn’t necessarily mean you have to be there on opening day. You may have to get
                there early to set up your own stand, and the sales team and the company people will all be arriving on
                different days. Corporate Exhibition Travel is all about getting the flights and the schedules right.
              </p>
              <p>
                Travelogroup can help with group flight enquiries, itinerary comparisons and the coordination of bookings.
                For Trade Show Group Bookings, simply provide the event location, travel dates and number of passengers and
                our specialists will look at the options available for your organisation.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Plan Your Group Reservation Early</h3>
              <p>
                Major trade shows can see a big demand for flights to the host city. It’s absolutely vital to start early
                in order to get a proper comparison of the airlines, departure times, routes and cabin options. Collect the
                passenger details.
              </p>
              <p>
                Event Group flight deals can vary from one departure airport to another and will of course vary by travel
                date. It’s worth asking whether the fare quoted is applicable to all travellers, how long it’s valid for
                and when names need to be submitted. With corporate trade show flights you’ll want to ensure that the
                flights you’re looking at are in line with the event schedule (particularly where there may be booth build
                and rehearsals prior to the public opening).
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Consider Flexible Travel Dates</h3>
              <p>
                If the exhibition schedule permits, it’s worth considering arriving a day early or leaving a day later.
                There may be other airports in the vicinity which would be an option if you’re able to get ground
                transport.
              </p>
              <p>
                Corporate exhibition travel is all about planning around registration, booth install, the meetings and the
                dismantling. People may have different return dates. You’ll need to know who has to be there first. Event
                Group Flight Deals are subject to availability, so you’ll need to have acceptable alternatives in place.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Complete Travel Package</h3>
              <p>
                The lowest advertised fare may not be the right fare for a business delegation. You need to check baggage
                allowances, connections, flight times, cabin class, ticket changes and cancellations. You’ll also need to
                check whether equipment, display material and any additional baggage require separate arrangements. Airline
                rules and charges can vary.
              </p>
              <div className="mt-6 max-w-[860px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Booking detail</th>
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
                When you’re arranging a Trade Show Group Booking, check whether all the travellers have to be on the same
                itinerary. Some of the staff will be arriving early for setup. For corporate trade show flights you want to
                compare the total cost and the suitability of the flight, not just the headline price.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Make Your Group Journey Easier</h2>
              <p className="mt-6">
                Managing a number of bookings can be time-consuming, especially when you have different departments with
                different schedules. The organiser can gather all the names, departure preferences and approval details
                prior to requesting a quote. That makes Exhibition Group Travel a lot easier to manage.
              </p>
              <p>
                Whether you’re looking for Exhibition Group Flight Deals for a small group or a larger group, Travelogroup
                can help you to look at the available flights. Just give us your route and number of passengers, and we’ll
                check the fare conditions.
              </p>
              <p>
                If you’re planning your next exhibition visit, then why not request a quote for Exhibition Group Travel and
                discuss your Trade Show Group Booking requirements with a specialist? Event Group Flight deals and
                corporate trade show flights are subject to airline confirmation and availability.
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
            <h2 className={`${H2} mt-4`}>Ready to book large exhibition deals?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              <TextLink href="/contact/">Speak to a group specialist</TextLink> to check the flight options and get a quote on your itinerary. Fares and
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

LargeExhibitionsGuide.hero = hero;
LargeExhibitionsGuide.whoWeHelp = whoWeHelp;
LargeExhibitionsGuide.metaDescription = metaDescription;
