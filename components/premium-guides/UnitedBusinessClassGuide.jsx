import GuideSplit from '@/components/GuideSplit';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

const amenities = ['Airport lounges', 'Premium entertainment', 'In-flight Wi-Fi'];

const beforeDeparture = [
  'Priority check-in counters.',
  'Priority boarding, allowing passengers to board ahead of United Airlines Economy travellers.',
  'Access to designated airport lounges.',
  'Priority baggage handling at airports.',
];

const inFlight = [
  'Wider seats with additional personal space and legroom.',
  'Recliner seats with fully convertible flat beds are available on many long-haul aircraft and selected premium routes.',
  'Elevated dining experience featuring thoughtfully prepared meals, a wide range of gourmet dishes and premium beverages.',
  'Added in-flight comforts including larger entertainment screens with extended options, amenity kits, soft bedding and carefully selected travel essentials on eligible routes.',
  'Generous check-in and cabin baggage allowances add more convenience.',
];

const checks = [
  ['Aircraft and Seat Configuration', 'Business Class seating can range from wide reclining seats to fully lie-flat beds, particularly on long-haul routes. Check the aircraft and the seats being offered.'],
  ['Seating Arrangement and Privacy', 'Review the cabin layout to understand how much personal space you will have and the level of privacy it provides.'],
  ['Airport Lounge and Priority Services', 'Review whether your ticket includes lounge access, priority check-in and priority boarding during your departure.'],
  ['Baggage Entitlements', 'Compare the checked and cabin baggage allowances, including the permitted number of bags, weight limits and size restrictions.'],
  ['Fare Rules and Flexibility', 'Review the terms & conditions for flight changes, cancellations, refunds and any associated charges.'],
  ['Connecting Flight Arrangements', 'If your journey includes multiple connecting flights, confirm the cabin class, seat type, baggage allowance and airport privileges available on each departure.'],
  ['Onboard Dining and Entertainment', 'Explore the available meal & beverage selection, entertainment options, Wi-Fi availability and other amenities offered on your aircraft.'],
  ['Overall Fare and Included Benefits', 'Explore the multiple flight options and negotiate United Airlines business class prices through Travelogroup, as per your destination and itinerary.'],
];

const faqs = [
  ['1. How to book a United Airlines Business Class with Travelogroup?', `To make a booking, please fill out the form with your basic travel details or contact our team at ${site.phone}. Our team will reach out to you with a proposal matching your travel dates, route preferences and destination.`],
  ['2. Does Business Class always offer a lie-flat seat?', 'No. Fully flat beds are common on many long-haul aircraft like United Airlines Polaris, but some short-haul route aircraft offer reclining seats instead. Check the aircraft and seat configuration beforehand.'],
  ['3. Can United Airlines Business Class passengers check in extra baggage?', 'Business Class often includes a higher baggage allowance than Economy. However, the permitted number of bags and maximum weight depend on the airline, route and ticket conditions.'],
  ['4. Are meals and drinks included in Business Class?', 'Yes, United Airlines Business Class services include meals and beverages, particularly on long-haul flights.'],
  ['5. Can I use frequent-flyer miles to upgrade to Business Class?', 'Yes, with United Airlines eligible passengers can use miles or points for upgrades, subject to availability.'],
];

export default function UnitedBusinessClassGuide({ lead, sidebar }) {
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
      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <p className="eyebrow">Premium class guide</p>
            <h2 className={`${H2} mt-4`}>Business Class Travel: Everything You Need to Know Before Booking</h2>
            <p className="mt-6">
              Business Class is a specialised cabin designed to provide travellers with increased comfort, personal
              space and convenience throughout their flight. While the experience differs as per the airlines, routes
              and aircraft, this upgraded cabin offers several benefits such as wider seats, additional legroom,
              priority check-in and higher baggage allowance. The premium experience makes a significant difference,
              especially for long-haul flights.
            </p>
            <p>
              Unlike economy class, some airlines provide recliner seats that convert into fully flat beds, making it
              much easier and more comfortable to rest during the journey.
            </p>
            <p>Groups travelling in business class seats on United Airlines may also get other amenities like:</p>
            <ul className="mt-4">
              {amenities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Understanding the United Airlines Business Class Experience</h2>
            <p className="mt-6">
              Business Class is far more than just an upgraded cabin. It transforms your journey and the way you
              experience air travel. The benefits extend beyond the aircraft cabin, adding comfort, convenience and
              personalised services throughout your journey, from airport arrival to final landing.
            </p>
            <p>
              United Airlines offers two premium travel experiences: United Polaris Business Class, designed for
              long-haul international journeys, and United First / other Business Class for domestic or shorter routes.
              The benefits and amenities may differ in both experiences. With Travelogroup, you can get access to
              various United Airlines Business Class flights at special prices.
            </p>
            <h3 className="mt-8">Benefits of United Airlines first class seats prior to departure</h3>
            <ul>
              {beforeDeparture.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="mt-8">In-flight Advantages</h3>
            <ul>
              {inFlight.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>United Airlines Business Class Baggage: What Can You Carry?</h2>
            <p className="mt-6">
              Booking United Airlines business class flights typically comes with added baggage allowance, giving
              passengers a lot of flexibility while packing their luggage. However, the permitted number of bags and
              weight limits vary as per the aircraft and route.
            </p>
            <ul className="mt-4">
              <li>
                <strong>Checked baggage:</strong> This is the luggage handed over at check-in. For United Airlines
                business class flights, up to 2 bags are complimentary with the maximum allowed weight of 70 pounds (32
                kilograms).
              </li>
              <li>
                <strong>Cabin baggage:</strong> This is the luggage passengers carry into the aircraft cabin. Usually,
                United Airlines allows passengers to carry 1 carry-on bag and 1 personal item such as a purse, laptop
                bag, or small backpack.
              </li>
            </ul>
            <p className="mt-4">
              Sports equipment, musical instruments, oversized luggage and other special items may have separate
              conditions. Confirm the applicable rules and regulations with our travel agent to book United Airlines on{' '}
              <a href={site.phoneHref}>{site.phone}</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Is It Possible to Move from Economy to Business Class?</h2>
            <p className="mt-6">
              Yes, United Airlines, including United Polaris, allows economy passengers to upgrade to business class,
              primarily on long-haul international flights on available routes.
            </p>
            <p>
              Passengers having eligible tickets can purchase available cabin upgrades through United’s website or
              mobile app by paying an additional fee. The upgrade price and availability depend on the aircraft and
              route.
            </p>
            <p>
              United Airlines allows eligible MileagePlus members to redeem miles to request a cabin upgrade on
              qualifying United flights. Some requests may also require a cash co-payment, depending on the route, fare
              and membership status.
            </p>
            <p>
              MileagePlus Premier Platinum and Premier 1K members can use PlusPoints to request upgrades for themselves
              or other eligible travellers. Requests are subject to upgrade availability and may be waitlisted.
            </p>
            <p>
              Eligible MileagePlus Premier members may receive complimentary, single-cabin upgrades on selected United
              and United Express domestic and regional international routes. However, these upgrades do not apply to
              long-haul international Polaris flights.
            </p>
            <p>
              Please note that not every Economy ticket qualifies for an upgrade, especially certain restricted or
              discounted tickets. In case you plan to purchase an Economy ticket with the intention of upgrading later,
              check the airline’s upgrade rules.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>What to Check Before Booking a Business Class Deal</h2>
            <p className="mt-6">
              Before choosing a business class seat with United Airlines, check for the following features to avoid any
              last-minute unexpected limitations:
            </p>
            <ul className="mt-4">
              {checks.map(([title, text]) => (
                <li key={title}>
                  <strong>{title}:</strong> {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Frequently Asked Questions About Business Class</h2>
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
            <h2 className={H2}>Ready to Fly United Airlines Business Class?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with United Airlines Business Class. Be it
              a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to
              your destination.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Submit your Business Class travel enquiry today and let our team help coordinate your group’s journey from
              quote to departure.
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

UnitedBusinessClassGuide.metaDescription =
  'Discover United Airlines Business Class flights benefits, fares, baggage allowance, and upgrades. Book through Travelogroup to get professional guidance.';
