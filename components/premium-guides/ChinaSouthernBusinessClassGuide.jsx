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
  'Explore China Southern Airlines Business Class flights, cabin facilities and A350 seating. Get help comparing premium flight options with Travelogroup.';

const cabinFeatures = [
  'Lie flat seating on selected aircraft.',
  'Personal entertainment screens.',
  'Adjustable reading lights.',
  'Dedicated storage and beverage areas on certain aircraft.',
  'Business class meal and beverage service.',
  'Additional airport services for qualifying passengers.',
];

const a350Specs = [
  ['Business class seats', '28'],
  ['Seat pitch', '43 inches'],
  ['Seat width', '23 inches'],
  ['Seat recline', '180 degrees'],
  ['Individual TV screen', '18.5 inches'],
  ['Power outlet', 'Available'],
  ['USB port', 'Available'],
];

const airportServices = [
  ['Dedicated check-in', 'Use the designated business class counters (where available).'],
  ['Priority boarding', 'Board via the relevant priority boarding arrangements.'],
  ['Lounge access', 'Relax in an eligible airport lounge prior to departure.'],
  ['Baggage', 'You’ll receive the allowance attached to the selected business class fare.'],
];

const upgradeChecks = [
  'Whether your ticket qualifies.',
  'The additional amount payable.',
  'Available business class seats.',
  'Applicable changes to fare conditions.',
];

const considerations = [
  ['Aircraft', 'Compare the cabin layouts of the A350, B787 and A330.'],
  ['Seat position', 'Check the seat position and access to the aisle.'],
  ['Travel schedule', 'look at the overnight flights and connection times.'],
  ['Fare conditions', 'Review the cancellation, refund and date change rules.'],
  ['Connecting sectors', 'check that the same cabin class is applicable for the whole of the journey.'],
  ['Total fare', 'See the full itinerary and full range of services included.'],
];

const assistance = [
  'Available flights and routes.',
  'Preferred travel dates.',
  'Aircraft and cabin information.',
  'Fare and baggage conditions.',
  'Individual and corporate travel requirements.',
];

const steps = [
  ['Step 1: Submit Your Travel Details', 'Just let us know your point of departure, point of arrival, travel dates and number of passengers.'],
  ['Step 2: Review Flight Options', 'We’ll help you find the right China Southern flights to suit your requirements.'],
  ['Step 3: Compare the Available Fares', 'Check the departure times, connections, cabin options and ticket terms.'],
  ['Step 4: Confirm Your Selection', 'Choose the itinerary that fits your travel plans and then go ahead and check the booking details.'],
  ['Step 5: Complete the Reservation', 'Proceed with the booking arrangements and receive your confirmation details.'],
];

const faqs = [
  ['1. How do I book China Southern Airlines Business Class?', 'Get in touch with Travelogroup with your destination and travel dates and our team will be able to help you look at the premium flight options available.'],
  ['2. Does China Southern Business Class have flat beds?', 'Yes. The selected Boeing 787 and Airbus A350 aircraft do have seats that recline all the way to a fully flat bed.'],
  ['3. What is the seating configuration in China Southern A350 Business Class?', 'The published A350-900 configuration has 28 business class seats (43" seat pitch, 23" seat width).'],
  ['4. How much checked baggage can business class passengers take?', 'The allowance is route and fare dependent. The published domestic allowance is 30kg, general international business fares allow two checked pieces of up to 32kg each.'],
];

export default function ChinaSouthernBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>China Southern Airlines Business Class for International Travel</h2>
              <p className="mt-6">
                A long international flight obviously calls for a bit more room to get yourself settled in. China Southern
                has business class cabins with upgraded seating, dedicated dining and all the facilities you’d expect for
                a longer journey.
              </p>
              <p>
                Passengers can select from a range of aircraft and routes with the cabin configuration differing across
                the fleet. The A350 and the 787 are both worth looking at if you’re after a seat that can be converted
                into a flat bed.
              </p>
              <p>
                Planning a business trip or a personal trip? Travelogroup can help you look at the available premium fares
                and book your flight.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What’s included in China Southern Business Class?</h2>
              <h3 className="mt-6">Cabin Features</h3>
              <ul>
                {cabinFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <p className="eyebrow">China Southern Airlines Business Class</p>
              <h2 className={`${H2} mt-4`}>A closer look at the airline’s premium cabin</h2>
              <p className="mt-6">
                China Southern operates a number of aircraft with business class. The experience will of course vary
                depending on the aircraft you’re on.
              </p>
              <p>
                Its Boeing 787 cabin features fully reclining seats, personal screens and built-in reading lights. The
                A330 offers convertible sleeping seats, while the A350-900 has a separate cabin layout with its own
                seating specifications.
              </p>
              <p>
                This makes the aircraft a significant factor when comparing flights. Two tickets with the same cabin
                class may in fact be very different in terms of the seating available.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <p className="eyebrow">Premium Class Guide</p>
              <h2 className={`${H2} mt-4`}>Business Class Travel: What makes the difference?</h2>
              <p className="mt-6">
                For the passenger travelling across the world, the value of business class is often all about how you can
                use your time in the air.
              </p>
              <p>
                Some passengers just want to get to their destination and go to sleep. Others will want a comfortable
                place to work, to read or to simply eat. China Southern’s premium cabin is designed to meet the different
                needs of these passengers through the provision of seating and on board facilities.
              </p>
              <p>
                The experience also goes beyond the aircraft in that eligible tickets can provide access to other airport
                amenities, making the departure process a bit easier.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>China Southern Airlines A350 Business Class</h2>
              <p className="mt-6">
                The A350-900 is the one that really deserves a look when you’re considering the airline’s long haul
                options. China Southern’s published A350-900 cabin configuration has 28 business class seats.
              </p>
              <p>The listed specifications include:</p>
              <div className="mt-4 max-w-[760px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Feature</th>
                      <th scope="col" className={CELL}>Published specification</th>
                    </tr>
                  </thead>
                  <tbody>
                    {a350Specs.map(([k, v]) => (
                      <tr key={k}>
                        <td className={CELL}>{k}</td>
                        <td className={CELL}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4">
                These are the details for the published A350-900 configuration. The aircraft assigned to a particular
                flight could well have a different cabin layout.
              </p>
              <p>
                China Southern is also in the process of developing a next generation A350 with enclosed premium suites.
                The new cabins will of course be differentiated from the current aircraft configuration.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Airport Services Before Departure</h2>
              <p className="mt-6">
                The benefits of a premium ticket can actually start before you even get on the aircraft. It will depend on
                the airport and the fare conditions, but business class passengers may be entitled to:
              </p>
              <ul className="mt-4">
                {airportServices.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Baggage Allowance for Business Class Passengers</h2>
              <p className="mt-6">
                Baggage rules will vary depending on the type of journey and the fare you’ve purchased.
              </p>
              <p>
                For domestic China Southern flights the published Business class checked baggage allowance is 30kg. For
                international and regional routes the published allowance (for Business Full Flex, Business Flex and
                Business Standard) is two checked pieces at 32kg each.
              </p>
              <p>
                Passengers should also bear in mind baggage allowances and any restrictions on special items. For
                connecting flights, be sure to check the conditions relating to the full itinerary.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Can you upgrade an existing ticket to Business Class?</h2>
              <p className="mt-6">
                Passengers with an economy reservation can ask about upgrading to a higher cabin on eligible flights. The
                upgrade options will be dependent upon the airline’s upgrade conditions, the original type of ticket and
                the availability of seats.
              </p>
              <p>If you are considering an upgrade, first check:</p>
              <ul className="mt-4">
                {upgradeChecks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-4">
                If you already have a confirmed booking you can of course talk to the airline or your booking agent about
                the options available.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Consider When Choosing Your Flight</h2>
              <p className="mt-6">
                The most suitable premium ticket depends on more than the destination. Before confirming your
                reservation, pay attention to these details:
              </p>
              <ul className="mt-4">
                {considerations.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>China Southern Business Class Online Booking with Travelogroup</h2>
              <p className="mt-6">
                Arranging an international premium flight can involve a number of decisions particularly, if your
                preferred dates have several routing options.
              </p>
              <p>
                Travelogroup assists passengers in working out what itineraries are suitable for them and in
                understanding the details of the fares they have selected.
              </p>
              <p>
                For individual journeys we can help with flight comparisons and booking queries. For corporate travel
                customers we can also look at arrangements for staff going overseas to attend meetings, exhibitions or
                conferences.
              </p>
              <p>Our assistance can cover:</p>
              <ul className="mt-4">
                {assistance.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-4">
                Call <a href={site.phoneHref}>{site.phone}</a> to talk about your requirements.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>How to Complete Your Booking</h2>
              <div className="mt-8 space-y-6">
                {steps.map(([title, text]) => (
                  <div key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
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
            <h2 className={H2}>Plan Your Next Journey with Travelogroup</h2>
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

// no intro image
ChinaSouthernBusinessClassGuide.hideIntro = true;
ChinaSouthernBusinessClassGuide.metaDescription = metaDescription;
