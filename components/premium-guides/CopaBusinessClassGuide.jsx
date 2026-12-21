import GuideSplit from '@/components/GuideSplit';
import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { pageImages } from '@/data/pageImages';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const metaDescription =
  'Find Copa Airlines Business Class, Dream Cabin seating, and premium travel options. Get assistance with international reservations and corporate bookings.';

const facilities = [
  'Priority check-in and boarding.',
  'Access to Copa Club lounges for eligible passengers.',
  'Upgraded meals and beverages.',
  'Additional baggage allowance.',
  'Personalised cabin service.',
  'Premium seating with fully flat beds on selected aircraft.',
];

const airportBenefits = [
  ['Priority Check-in', 'there are priority check-in counters to help you with your departure formalities.'],
  ['Priority Boarding', 'Business Class passengers have priority boarding.'],
  ['Copa Club Access', 'eligible passengers can use selected Copa Club lounges prior to departure.'],
  ['Baggage allowance', 'Business Class fares will have a higher checked baggage allowance than a number of the Economy fares.'],
];

const aircraft = [
  ['Boeing 737 MAX 9', 'Dreams cabin with fully flat seats on equipped aircraft'],
  ['Boeing 737-800', 'Traditional reclining Business Class seats'],
  ['Boeing 737-700', 'Traditional Business Class seating'],
];

const bookingChecks = [
  ['Aircraft Type', 'Confirm whether the flight operates with a Boeing 737 MAX 9 or another aircraft.'],
  ['Seat Configuration', 'Check if the flight offers Dreams seating or traditional reclining seats.'],
  ['Connection time', 'Check the connection time available at Tocumen International Airport, Panama City.'],
  ['Baggage', 'Compare checked baggage allowance and fare conditions.'],
  ['Ticket flexibility', 'check the rules around changes, cancellations and refunds.'],
  ['Cabin Services', 'Confirm the dining, entertainment and lounge facilities are included.'],
];

const faqs = [
  ['1. Does Copa Airlines have fully flat Business Class seats?', 'Yes. On selected Boeing 737 MAX 9 aircraft, the Dreams Business Class has fully flat seats. On other aircraft the seats are reclining.'],
  ['2. Does Copa Airlines Business Class include lounge access?', 'Eligible passengers can access certain Copa Club lounges. Access is subject to the ticket and applicable conditions.'],
  ['3. Can I upgrade my economy ticket to Copa Airlines Business Class?', 'Yes. Eligible passengers can request an upgrade through several options, including an upgrade offer or an instant upgrade. Availability is subject to flight.'],
  ['4. Does Copa offer extra baggage in Business Class?', 'Yes. Business Class generally includes two checked bags (up to 32kg each) and a carry-on. Check the fare conditions of the fare you’ve purchased.'],
  ['5. How do I go about arranging a Copa Airlines corporate booking?', 'Get in touch with Travelogroup with your passenger numbers, routes and travel dates. Their team can then go on to discuss the fares and booking options available.'],
];

const LabelList = ({ items }) => (
  <ul className="mt-4">
    {items.map(([title, text]) => (
      <li key={title}>
        <strong>{title}:</strong> {text}
      </li>
    ))}
  </ul>
);

export default function CopaBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>Copa Airlines Business Class for a Better Journey</h2>
              <p className="mt-6">
                Flying through Panama City or flying between various destinations across the Americas? Copa Airline has
                Business Class with priority airport access, upgraded dining and dedicated cabin service. Some of the
                Boeing 737 MAX 9 aircraft operated have Dreams Business Class with fully flat beds. The aircraft matter.
                Travelogroup enables you to compare fares by route/date/needs.
              </p>
              <img
                {...pageImages['copa-airlines-business-class']}
                loading="lazy"
                decoding="async"
                className="mt-10 h-auto w-full rounded-2xl shadow-card"
              />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Business Class Travel: What does Copa Airlines offer?</h2>
              <p className="mt-6">
                Copa operates through their hub at Tocumen International Airport in Panama City. Their Business Class
                product is for passengers who are connecting or on the longer regional routes.
              </p>
              <p>The main facilities include:</p>
              <ul className="mt-4">
                {facilities.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-4">
                For any journey which involves a connection in Panama you should check the cabin and services available on
                each flight segment.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Understanding the Copa Airlines Business Class Experience</h2>
              <p className="mt-6">
                One of the key differences between the Copa aircraft is the type of business class seat.
              </p>
              <p>
                Its Dreams cabin is available on selected 737 MAX 9s. The seats are fully flat and the cabin has USB
                ports, power outlets, quite generous tray tables and individual entertainment screens.
              </p>
              <p>
                On other aircraft (e.g. the Boeing 737-800) the Business Class has the traditional reclining seat. These
                are wider than the Economy seats and of course provide more space, but again no fully flat sleeping
                surface.
              </p>
              <p>This is of course vital when selecting a flight for an overnight journey.</p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Airport Benefits Before Departure</h2>
              <p className="mt-6">Copa provides dedicated airport services for their Business Class passengers.</p>
              <LabelList items={airportBenefits} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Expect Inside the Cabin</h2>
              <p className="mt-6">The on board facilities will be dependent on the aircraft you’re flying.</p>
              <p>
                Entertainment with 16-inch screens, power, Dreams seating, dining and an amenity kit on flights of 6 hours
                or more. The kit includes toiletries and bottled water.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Copa Airlines Business Class Seats: Aircraft Makes a Difference</h2>
              <p className="mt-6">Before you pick your flight, check the aircraft type and the cabin layout.</p>
              <div className="mt-4 max-w-[760px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Aircraft</th>
                      <th scope="col" className={CELL}>Business Class experience</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aircraft.map(([k, v]) => (
                      <tr key={k}>
                        <td className={CELL}>{k}</td>
                        <td className={CELL}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4">
                Not all 737 MAX 9s have the same cabin configuration and aircraft can be reassigned for operational
                reasons. It’s therefore essential to check the seat map for your particular flight.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Upgrade Options for Existing Reservations</h2>
              <p className="mt-6">
                Passengers already holding an Economy ticket may be able to upgrade to Business Class through Copa’s
                upgrade programme. Either way it will be subject to eligibility and availability. Copa can either make an
                upgrade offer or you can go ahead and purchase an instant upgrade.
              </p>
              <p>
                Passengers can also use their Connect Miles for eligible upgrades. Of course confirmation is subject to
                seat and flight segment availability. The original ticket terms for changes, cancellations and refunds
                will generally remain the same following an upgrade. You should check those terms prior to accepting the
                offer.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Check Before Booking Copa Airlines Flight Deals</h2>
              <p className="mt-6">
                A lower fare does not always mean the same cabin experience. Check these details before confirming your
                reservation:
              </p>
              <LabelList items={bookingChecks} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Copa Airlines Corporate Business Class &amp; Group Travel</h2>
              <p className="mt-6">
                Companies that are arranging employee travel will often be looking for multiple seats on the same route,
                coordinated departure times and clear ticketing conditions. Travelogroup helps companies organise
                international meetings, conferences and client visits via Copa Airlines.
              </p>
              <p>
                Businesses can enquire about the Copa Airlines Group Business Class Deals for teams travelling together.
                Group discounts may also be worth looking at in the case of multiple tickets being booked. Share your
                passenger count, departure cities and travel dates to discuss suitable arrangements.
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
            <h2 className={H2}>Plan Your Next Copa Airlines Business Class Journey</h2>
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

// the intro image is placed inside the guide, under the first paragraph
CopaBusinessClassGuide.hideIntro = true;
CopaBusinessClassGuide.metaDescription = metaDescription;
