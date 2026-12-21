import GuideSplit from '@/components/GuideSplit';
import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { pageImages } from '@/data/pageImages';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

const metaDescription =
  'Explore Air Canada Business Class flights, Signature Class seating and premium cabin facilities. Get assistance with international and corporate bookings.';

const cabinIncludes = [
  'Dedicated check-in and priority boarding.',
  'Access to selected airport lounges.',
  'Premium meals and beverages.',
  'Lie flat seating on supported aircraft.',
  'Priority baggage handling.',
  'Personal entertainment facilities.',
];

const beforeDeparture = [
  ['Priority Check-in', 'There are priority counters for eligible premium passengers, allowing them to complete check-in separately from the regular Economy queues.'],
  ['Priority Boarding', 'Signature Class passengers get priority boarding which gives them more time to get settled in.'],
  ['Lounge access', 'Eligible travellers can use selected Air Canada lounges prior to departure. Facilities will vary by airport.'],
  ['Priority Baggage', 'Checked luggage is given priority handling which can be useful for those with connecting flights.'],
];

const inFlight = [
  ['Executive Suites', 'The fully flat beds on the supported international aircraft make overnight flights much more conducive to resting.'],
  ['Bedding', 'Passengers are provided with a pillow, duvet and mattress pad for sleeping.'],
  ['Dining', 'Premium meal and beverage options are available throughout the journey.'],
  ['Entertainment', 'Personal screens provide access to onboard entertainment.'],
  ['Personal Space', 'A premium cabin offers considerably more room than economy.'],
];

const baggageChecks = [
  ['Checked baggage', 'Confirm the number of bags allowed and the weight limit.'],
  ['Carry-on baggage', 'Check cabin bag dimensions and personal item rules.'],
  ['Special items', 'Oversized luggage and sports equipment will have their own conditions.'],
  ['Connecting flights', 'Check the baggage rules if another airline is operating part of your journey.'],
];

const bookingChecks = [
  ['Aircraft', 'Check whether your journey is on an A330, a Boeing 777 or a Boeing 787.'],
  ['Seat Layout', 'Review the seat map and available sleeping arrangements.'],
  ['Lounge access', 'confirm eligibility at your departure airport.'],
  ['Baggage', 'Check the allowance for your complete itinerary.'],
  ['Fare Rules', 'Review the conditions for cancellation, refund and ticket change.'],
  ['Connections', 'Check the cabin offered on connecting flights.'],
  ['Travel Schedule', 'Compare departure and arrival times with your plans at the destination.'],
];

const faqs = [
  ['1. Does Air Canada Business Class have flat beds?', 'Yes. Signature Class offers fully flat Executive Suites on a number of the international aircraft (A330, 777 and 787).'],
  ['2. Does Air Canada Business Class include lounge access?', 'Eligible passengers have access to selected Air Canada lounges (depending on their ticket and departure airport).'],
  ['3. Can I upgrade my economy ticket?', 'Eligible passengers can apply via AC Bid Upgrade. Some fare types and group bookings are excluded.'],
  ['4. What is the checked baggage allowance?', 'General Business Class has three checked bags at 32kg each. Route conditions apply.'],
  ['5. How do I go about booking Air Canada Business Class?', 'Contact Travelogroup on +1-888-608-7453 or simply email them with your preferred travel dates and destination.'],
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

export default function AirCanadaBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>Air Canada Airlines Business Class for Premium Travel</h2>
              <p className="mt-6">
                Air Canada’s Business Class is varied across its domestic and international network. On a number of long
                haul routes there is the option of Signature Class which features fully flat Executive Suites, premium
                dining and dedicated airport services.
              </p>
              <img
                {...pageImages['air-canada-business-class']}
                loading="lazy"
                decoding="async"
                className="my-10 h-auto w-full rounded-2xl shadow-card"
              />
              <p>
                The cabin experience is very much dependent on the aircraft and the route. For an overnight flight or one
                which is a connecting flight through a major international airport, the cabin configuration and the
                departure facilities can be a factor in the choice of flight. Travelogroup will help the passenger to look
                at the fares available and book according to their travel plans.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Business Class Travel: Everything You Need to Know Before Booking</h2>
              <p className="mt-6">
                Air Canada’s International Business Class is all about its Signature Class service. On eligible aircraft
                passengers will be allocated an Executive Suite which can be converted into a fully flat bed. That gives
                you a place to sleep on longer flights.
              </p>
              <p>The Air Canada premium cabin experience can include:</p>
              <ul className="mt-4">
                {cabinIncludes.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-4">
                Passengers should also check that their ticket provides the same services for the whole of a connecting
                journey. A partner airline may be operating one leg of the journey with a different cabin.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Understanding the Air Canada Business Class Experience</h2>
              <p className="mt-6">
                Air Canada operates Signature Class on a number of its international routes. The A330, 777 and 787 aircraft
                all have Executive Suites with fully flat beds.
              </p>
              <p>
                The A330 business class cabin offers a private cabin for longer hauls with a seat that converts into a bed
                and has bedding for overnight travel. Layouts and facilities will vary from aircraft to aircraft.
              </p>
              <p>
                North American Business Class may have different seating arrangements, so they shouldn’t be automatically
                compared to the international Signature Class experience. It’s worth checking the aircraft and seat map
                prior to booking to get a clear understanding of what your particular flight has to offer.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Benefits Before Departure</h2>
              <p className="mt-6">
                Air Canada’s airport services will assist passengers with a number of departure formalities.
              </p>
              <LabelList items={beforeDeparture} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>In-Flight Advantages</h2>
              <p className="mt-6">The on board experience includes a number of features aimed at long distance travel.</p>
              <LabelList items={inFlight} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Air Canada Business Class Baggage</h2>
              <p className="mt-6">
                Air Canada Business Class is generally 3 checked bags (up to 32kg per bag). Again, the actual allowance
                will be subject to route and ticket conditions.
              </p>
              <p>Before departure, check the following:</p>
              <LabelList items={baggageChecks} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Can You Upgrade to Air Canada Business Class?</h2>
              <p className="mt-6">
                Air Canada offers an AC Bid Upgrade on eligible bookings. You can submit an offer using cash or Aeroplan
                points for an available upgrade.
              </p>
              <p>
                The process is to check if the ticket is eligible, submit the offer and then wait for Air Canada to
                confirm. An offer does not in any way guarantee an upgrade.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Check Before Booking an Air Canada Business Class Deal</h2>
              <p className="mt-6">Compare these details before confirming your flight:</p>
              <LabelList items={bookingChecks} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Air Canada Corporate Business Travel</h2>
              <p className="mt-6">
                Companies putting together international trips will invariably have to coordinate employee schedules,
                departure cities and cabin preferences. A team going to a conference may well need to be at the
                destination prior to registration, whereas employees going out to visit clients will often have flights
                that are dictated by the client meeting schedule.
              </p>
              <p>
                Travelogroup helps business travellers plan itineraries and book business-class corporate fares.
                Companies can provide their passenger numbers, travel dates and routes to discuss the best way of booking.
                It’s very useful when you have a number of staff all travelling on the same itinerary.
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
            <h2 className={H2}>Book Your Air Canada Business Class Flight</h2>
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
AirCanadaBusinessClassGuide.hideIntro = true;
AirCanadaBusinessClassGuide.metaDescription = metaDescription;
