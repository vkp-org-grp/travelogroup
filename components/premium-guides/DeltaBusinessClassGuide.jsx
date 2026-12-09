import GuideSplit from '@/components/GuideSplit';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const deltaOne = [
  ['Lie-Flat Seats', 'For an uninterrupted rest, enjoy a wide 180-degree flat-bed seat, an oversized duvet and a large sleeping pillow, with suite-style seats and privacy doors available on selected aircraft.'],
  ['Premium Dining', 'Passengers can enjoy exceptional dining on Delta Business Class flights, featuring exquisite meals prepared by acclaimed chefs using regionally sourced ingredients. Pair your meal with an extensive range of premium wines, designed to elevate every bite of your journey.'],
  ['Entertainment', 'Stay entertained throughout your journey with free Delta Sync Wi-Fi on your personal devices, or choose from 1,000+ hours of entertainment along with a noise-cancelling headset.'],
];

const deltaFirst = [
  'Wider reclining seats with additional legroom.',
  'Complimentary meals and beverages on eligible flights.',
  'Sky Priority airport services.',
  'Access to onboard entertainment and Wi-Fi on equipped aircraft.',
];

const baggage = [
  ['Checked baggage', '2 complimentary bags'],
  ['Maximum checked-bag weight', '70 lb (32 kg) per bag'],
  ['Carry-on baggage', '1 carry-on bag'],
  ['Personal item', '1 personal item, such as a handbag or laptop bag'],
];

const travellers = [
  ['Corporate Travellers', 'Travelling for meetings, conferences or business engagements and want a comfortable space to rest or prepare during the journey.'],
  ['Long-Haul Travellers', 'Passengers covering long distances who can benefit from Delta One’s lie-flat seating, enhanced dining and premium onboard services.'],
  ['Families and Couples', 'Passengers looking for a more spacious and comfortable travel experience, particularly on longer journeys.'],
  ['Special Occasion Travellers', 'Those celebrating a honeymoon, anniversary or milestone who want to make their flight experience more memorable.'],
];

const faqs = [
  ['Which routes are flown with Delta One cabins?', `You can book Delta Business Class seats on select long-haul international and domestic routes from key Delta hubs. To book your Delta Airlines business class tickets, you can reach out to our team at ${site.phone}.`],
  ['What is the best way to find Delta One business class flight deals?', 'Travelogroup allows travellers to explore different flight options as per their destination and cabin preferences before finalising the booking. We are committed to offering you the most exclusive fares for Delta flights when you book directly with us.'],
  ['What is the onboard dining experience like in Delta One?', 'Delta One treats you to chef-curated meals along with a fine selection of drinks, making your air travel an experience worth remembering.'],
  ['What is the sleep experience like in Delta One?', 'Delta Airlines focuses on providing its passengers with utmost comfort. On selected aircraft, the seats can transform into a 180-degree flat bed, giving you the space to stretch out and enjoy a more restful journey.'],
  ['Does Delta Business Class always offer a lie-flat seat?', 'No. Not all Delta premium-cabin seats are lie-flat. Delta One offers fully flat-bed seats on equipped aircraft, while Delta First offers spacious reclining seats with extra legroom.'],
];

export default function DeltaBusinessClassGuide({ lead, sidebar }) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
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
            <h2 className={`${H2} mt-4`}>Delta Airlines Business Class: A Guide to Premium Cabin Travel</h2>
            <p className="mt-6">
              Delta Airlines aims to redefine your air experience by bringing different levels of premium travel to its
              network. From lie-flat suites and elevated onboard service to world-class dining, the enhanced amenities
              take your flight journey to another level of convenience.
            </p>
            <p>
              While Delta One serves as the airline’s flagship Business Class offering on long-haul international and
              select domestic routes, Delta First is primarily available on domestic services and select shorter
              international routes. Each cabin has its own benefits in terms of seating, dining and airport service
              features, making the route and aircraft important factors when selecting your flight.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Delta One or Delta First: Understanding Your Cabin Options</h2>
            <h3 className="mt-8">Delta One</h3>
            <p>
              Delta One is Delta’s premium Business Class cabin, available primarily on long-haul international flights
              and select long-distance domestic routes.
            </p>
            <ul className="mt-4">
              {deltaOne.map(([title, text]) => (
                <li key={title}>
                  <strong>{title}:</strong> {text}
                </li>
              ))}
            </ul>
            <h3 className="mt-8">Delta First</h3>
            <p>
              Delta First business class travel is generally available on domestic US flights and certain nearby
              international destinations. Although this cabin offers a more spacious experience than Delta Main, its
              seats are not fully lie-flat beds.
            </p>
            <ul className="mt-4">
              {deltaFirst.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Onboard Experience in Delta Business Class Seats</h2>
            <p className="mt-6">
              With Delta Airlines Business Class flights, your premium experience begins well before departure and stays
              with you throughout the flight. The exact services depend on your ticket and the aircraft.
            </p>
            <ul className="mt-4">
              <li>
                <strong>Before departure:</strong> Passengers flying Delta One business class receive dedicated Delta
                One check-in and security for a smooth departure. Passengers can also access the Delta One Lounges, with
                a fine dining experience and exclusive nap pods, which are now open at major hubs like JFK, LAX, BOS and
                SEA. Please note that Delta First tickets alone do not automatically include Sky Club access.
              </li>
              <li>
                <strong>Once onboard:</strong> The overall experience may differ depending on the cabin and aircraft.
                Delta Airlines Business Class flights focus on enhancing your journey with lie-flat seating, enhanced
                dining, premium bedding, Wi-Fi, entertainment and additional amenities on eligible flights.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Packing for Your Delta Business Class Flights</h2>
            <p className="mt-6">
              Delta One and Delta First passengers receive a generous baggage allowance compared with Delta Airlines
              group bookings in economy class, making it easier to travel with additional luggage.
            </p>
            <div className="mt-6 max-w-[760px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-white text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Baggage type</th>
                    <th scope="col" className={CELL}>General allowance</th>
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
            <p className="mt-6">
              Baggage allowances may vary on certain routes and aircraft. It is advisable to speak to our travel agent
              for Delta Airlines bookings on <a href={site.phoneHref}>{site.phone}</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap">
          <Reveal>
            <h2 className={H2}>Who Should Consider Booking Delta Business Class?</h2>
            <p className="mt-6 max-w-[860px] text-[16px] leading-relaxed text-navy/70">
              The exceptional range of facilities that Delta Business Class offers makes it an ideal option for those
              who seek comfort and luxury in their journey.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {travellers.map(([title, text], i) => (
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

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Already Booked a Delta Flight? Explore Your Upgrade Options</h2>
            <p className="mt-6">
              Passengers who have purchased an economy ticket and are now looking for an upgrade may still have an
              opportunity to move to a premium cabin. Delta Airlines offers different upgrade routes, depending on your
              ticket and SkyMiles membership.
            </p>
            <ul className="mt-4">
              <li>
                Eligible passengers may be offered the option to directly purchase an upgrade after booking through
                Delta’s website or the Fly Delta app. The upgrade price depends on the availability, flight and
                remaining seats.
              </li>
              <li>
                Delta Airlines allows SkyMiles members to redeem miles for an upgrade on selected flights, either during
                booking or after purchasing a ticket.
              </li>
              <li>
                Complimentary upgrades may be permitted to eligible Medallion members on qualifying flights within the
                United States and on select Delta One services.
              </li>
            </ul>
            <p className="mt-4">
              An upgrade is not guaranteed. Always review the eligibility requirements before making travel plans around
              an upgrade.
            </p>
          </Reveal>
        </div>
      </section>

      </GuideSplit>
      <section className="bg-white py-20">
        <div className="wrap max-w-[700px] text-center">
          <Reveal>
            <h2 className={H2}>Travel Better with Delta Airlines Business Class</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with Delta Airlines Business Class. Be it a
              family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your
              destination.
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
    </>
  );
}

DeltaBusinessClassGuide.metaDescription =
  'Planning to book Delta Airlines Business Class flights? Explore seating, baggage allowance, upgrade options and booking tips with Travelogroup.';
