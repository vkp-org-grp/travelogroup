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
  'Air France Business Class flights booking & deals, premium seats and corporate travel with Travelogroup.';

const hero = {
  body: 'Compare premium cabin comfort, services and group booking options for your next international trip.',
};

const beforeDeparture = [
  'Priority check-in may be available at certain airports.',
  'Eligible passengers can make use of the designated lounges.',
  'Priority boarding and baggage are dependent on your ticket and the airport.',
  'Confirm lounge access and service eligibility prior to departure.',
  'Review Air France business class for each segment.',
  'Compare Air France business class fares.',
];

const inFlight = [
  'Air France business class seats can offer more space, more privacy and more storage.',
  'Meals and drinks vary by route and length of flight.',
  'Entertainment, amenity kits and bedding are aircraft- and service-dependent.',
];

const baggage = [
  ['Cabin baggage', 'Number of items, dimensions and weight'],
  ['Checked baggage', 'Piece allowance and maximum weight'],
  ['Special items', 'Approval, packing rules and extra charges'],
];

const checks = [
  ['Aircraft and seat configuration', 'Check that the Air France A350 Business Class aircraft is operating your route and what the seat configuration is.'],
  ['Seating and privacy', 'Air France Business Class seats and cabin configuration.'],
  ['Lounge and priority services', 'Check eligibility at each airport.'],
  ['Baggage entitlements', 'Check cabin and checked baggage limits for all passengers.'],
  ['Fare rules', 'Review changes, cancellations, refunds and charges.'],
  ['Connections', 'Confirm cabin, baggage and transfer on each segment.'],
  ['Overall fare', 'Compare Air France Business Class discounted fares and inclusions for your dates.'],
];

const faqs = [
  ['1. How do I book/arrange Air France Business Class flights with Travelogroup?', 'Share your route, dates and number of passengers or call +1-888-608-7453. A specialist will be able to look at the options and advise you on the terms of the booking.'],
  ['2. Are all Air France Business Class seats lie-flat?', 'No. Seat types will vary by aircraft and by route. Check the aircraft configuration prior to confirming.'],
  ['3. Is Air France A350 business class available on all routes?', 'No. Aircraft assignments are subject to change. You’ll need to confirm the aircraft that will be operating on your travel dates.'],
  ['4. Can companies organise Air France business class corporate travel for large groups?', 'Yes, you can submit a group enquiry. Just send us your itinerary and number of passengers. Availability and terms are subject to airline approval.'],
];

const List = ({ items }) => (
  <ul className="mt-4">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export default function AirFranceBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Air France Business Class Travel</p>
              <h2 className={`${H2} mt-4`}>Business Class Travel: Everything You Need to Know Before Booking</h2>
              <p className="mt-6">
                Business Class can provide more legroom, improved dining and additional airport amenities. On longer
                routes the cabin may have lie-flat seats which make for a far more comfortable flight. Before you go and
                choose Air France Business Class seats, be sure to check the aircraft layout and the services included
                with your fare.
              </p>
              <p>
                The Air France A350 business class cabin is all about long-haul travel with the seat features and
                configuration varying from aircraft to aircraft. Passengers may also be entitled to lounge access,
                priority services and an improved meal service where applicable.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Understanding the Air France Business Class Experience</h2>
              <p className="mt-6">
                Air France Business Class is all about cabin comfort plus the services you get at the airport and on the
                flight. You can use Travelogroup to find Air France Business Class flights and group booking deals based
                on your route, your dates and your passenger requirements. If you’re looking at Air France business
                class for corporate passengers, then a group enquiry can be used to coordinate your schedules and
                booking details.
              </p>
              <p>
                Air France Business Class is ideal for corporate travel for teams attending meetings, conferences or
                international events. For a booking of 10 people you’ll need to supply one organiser’s contact details
                and let us know if all 10 would like the same itinerary.
              </p>
              <h3 className="mt-8">Benefits before departure</h3>
              <List items={beforeDeparture} />
              <h3 className="mt-8">In-flight advantages</h3>
              <List items={inFlight} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Air France Business Class Baggage: What Can You Carry?</h2>
              <p className="mt-6">
                Baggage allowance is dependent on ticket, route and Flying Blue status. The number, dimensions and weight
                of both cabin and checked bags allowed will be specified on your ticket. There may be separate rules for
                special items, oversized luggage and sports equipment. For large groups it is worth checking that each
                individual has the same allowance (especially where the tickets are issued under different fare
                conditions).
              </p>
              <div className="mt-4 max-w-[760px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Baggage type</th>
                      <th scope="col" className={CELL}>What to confirm</th>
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
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Can You Find Air France Business Class Discounted Fares?</h2>
              <p className="mt-6">
                Air France Business Class discounted fares may be available on certain routes and dates (prices and
                availability are subject to change). You can compare Air France Business Class flight bookings &amp;
                deals across flexible dates and see the total fare. Don’t assume that every passenger in a group will be
                offered the same price or upgrade.
              </p>
              <p>
                For Air France corporate business class bookings you need to enquire about payment deadlines, name
                submission rules, ticketing times and change conditions. Your Air France business class corporate travel
                will also need to take into account arrival times, connections and meeting times. When booking for 10
                people, you should check whether the airline can actually get the whole party into the same cabin. Large
                groups should definitely request their options as early as possible.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Check Before Booking a Business Class Deal</h2>
              <p className="mt-6">Before confirming Air France business class, review these details:</p>
              <ul className="mt-4">
                {checks.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                For larger groups, ask whether the quote is for all passengers and whether any deposits or staged
                payments are involved.
              </p>
            </Reveal>
          </div>
        </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <p className="eyebrow">FAQs</p>
            <h2 className={`${H2} mt-4`}>Frequently Asked Questions About Air France Business Class</h2>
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
            <h2 className={`${H2} mt-4`}>Ready to fly Air France Business Class?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make your group journey a bit more comfortable with Air France Business Class. Whether you’re arranging a
              corporate visit, a family holiday or an international event, Travelogroup can help you look at the options
              available.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Submit your Air France corporate business class booking enquiry with your route, dates and passenger
              details. Enquire about Air France Business Class flight bookings &amp; deals, Air France business class
              discounted fares and arrangements for booking for 10 passengers. Large groups should check all the
              conditions prior to ticketing.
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

AirFranceBusinessClassGuide.hero = hero;
AirFranceBusinessClassGuide.featuresLabel = 'Premium Travel';
AirFranceBusinessClassGuide.introHeading = 'Air France — Business Class';
AirFranceBusinessClassGuide.metaDescription = metaDescription;
