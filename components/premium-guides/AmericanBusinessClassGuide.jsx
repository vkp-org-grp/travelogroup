import GuideSplit from '@/components/GuideSplit';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const cabins = [
  ['Domestic First Class', 'Featuring spacious recliner-style seats, extra legroom, upgraded meals, and priority airport services, available for domestic routes.'],
  ['Flagship Business', 'For selected international, transcontinental, and Hawaii routes, offering lie-flat seating, premium dining, priority services, and Flagship® Lounge access on eligible flights.'],
  ['Flagship Suites', 'A next-gen business class experience featuring lie-flat beds, privacy doors, and additional personal space for more privacy.'],
  ['Standard Business Class', 'Designed for shorter international routes, offering elevated seating, complimentary meals, and priority airport services.'],
  ['Flagship First', 'Premium International First Class experience features lie-flat suites, exclusive inflight meals, and airport services.'],
];

const onboard = [
  ['Maximum Comfort', 'Passengers travelling in Flagship Business can enjoy fully lie-flat seats with privacy doors on selected aircraft. However, Standard Business Class and Domestic First offer wider, more spacious reclining seats instead of lie-flat beds.'],
  ['Premium inflight Dining', 'From a wide range of meal options to accompanied by a range of wines and beverages, Flagship Business offers a more elevated dining experience on qualifying long-haul flights, while Flagship Lounges also feature chef-inspired food and drinks.'],
  ['Vast Entertainment', 'American Airlines offers complimentary inflight entertainment, including seatback screens and wireless streaming on select aircraft.'],
  ['Extra Amenities', 'Passengers travelling in business class can enjoy additional amenities such as pillows and blankets for added comfort.'],
];

const airport = [
  ['Priority Services', 'Eligible passengers receive priority check-in, security check, and baggage handling.'],
  ['Flagship Lounges', 'Passengers travelling on qualifying Flagship Business and Flagship First tickets can access Flagship Lounges at select airports. Facilities include chef-inspired meals, premium beverages, comfortable seating, and shower suites at selected locations.'],
  ['Admirals Club', 'Access may be available depending on the ticket, membership, route, and other eligibility conditions.'],
];

const checked = [
  ['Free checked bags', '2 bags'],
  ['Weight limit', '32 kg (70 lb) per bag'],
  ['Elite status benefit', 'Up to 3 free checked bags on eligible American-operated flights'],
];

const carryOn = [
  ['Carry-on bag', '1 bag'],
  ['Maximum dimensions', '56 × 36 × 23 cm (22 × 14 × 9 in)'],
  ['Personal item', '1 item'],
  ['Personal item examples', 'Purse, laptop bag or small backpack'],
];

const upgrades = [
  ['Paid Upgrades', 'American Airlines offers paid cabin upgrades on selected flights subject to availability.'],
  ['Complimentary Upgrades', 'Eligible Advantage status members may receive complimentary upgrades on qualifying flights within North America, subject to availability and upgrade priority.'],
  ['Systemwide Upgrades', 'Eligible Advantage members can use systemwide upgrade benefits earned through qualifying Loyalty Point Rewards to move to the next cabin on eligible flights.'],
];

const faqs = [
  ['What is included with business class on American Airlines?', 'American Airlines Business travel booking typically includes wide recliner seats with lie-flat beds on international routes, priority check-in and boarding, extra baggage allowance, lounge access on eligible routes.'],
  ['What kind of food is served in American Airlines business class?', 'American Airlines Business Class offers rotating, chef-curated menus with complimentary alcoholic and non-alcoholic drinks which may vary as per route and aircraft.'],
  ['Can I book an urgent business class with American Airlines?', 'Yes! You can book American Airlines Business Class at short notice, however the confirmation is subject to seat availability.'],
  ['What is the best way to find American Airlines Business Class flight deals?', 'Travelogroup allows the travellers to explore different flight options and cabin preferences before the confirmation. We aim to bring you the most negotiated fares for American Airlines when you book directly from us.'],
];

function BagTable({ rows, caption }) {
  return (
    <div className="mt-4 max-w-[760px] overflow-x-auto">
      <table className="w-full border-collapse text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-white text-navy">
          <tr>
            <th scope="col" className={CELL}>Feature</th>
            <th scope="col" className={CELL}>Allowance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <td className={CELL}>{k}</td>
              <td className={CELL}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Items({ items }) {
  return (
    <ul className="mt-4">
      {items.map(([title, text]) => (
        <li key={title}>
          <strong>{title}:</strong> {text}
        </li>
      ))}
    </ul>
  );
}

export default function AmericanBusinessClassGuide({ lead, sidebar }) {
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
              <h2 className={`${H2} mt-4`}>American Airlines Business Class: What to Expect Before You Fly</h2>
              <p className="mt-6">
                Long-haul travel asks for more than just simply reaching the destination, it requires great comfort,
                privacy and convenience throughout the journey. American Airlines addresses the needs of their passengers by
                offering a range of benefits, including lie-flat seating, elevated dining, priority airport services, and
                access to premium lounges on qualifying routes.
              </p>
              <p>
                Designed for travellers who value extra space and want to have an enhanced airport experience, the airline
                offers different premium cabin experiences depending on the route and aircraft:
              </p>
              <h3 className="mt-8">American Airlines Business Class vs First Class</h3>
              <Items items={cabins} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Onboard Experience in American Airlines Business Class Flights</h2>
              <p className="mt-6">
                American Airlines Business Class seats focus on making your air travel worth remembering, with comfortable
                seating to premium meals and vast entertainment.
              </p>
              <Items items={onboard} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Airport Services and Lounge Access</h2>
              <p className="mt-6">
                American Airlines Business Class flights extend its premium services beyond the aircraft with its priority
                airport assistance.
              </p>
              <Items items={airport} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Packing for Your American Airlines Flagship Business Class</h2>
              <h3 className="mt-6">Checked Baggage</h3>
              <BagTable rows={checked} caption="Checked baggage allowance" />
              <h3 className="mt-8">Carry-On Baggage</h3>
              <BagTable rows={carryOn} caption="Carry-on baggage allowance" />
              <p className="mt-6">Baggage allowances may vary by route, ticket type and frequent-flyer status.</p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Looking to Upgrade Your Cabin?</h2>
              <p className="mt-6">
                Passengers who have already purchased an economy American Airlines ticket and are willing to move to a
                higher cabin may have the following options:
              </p>
              <Items items={upgrades} />
              <p className="mt-4">
                Please note that all upgrades are subject to availability, fares, and applicable programme rules.
              </p>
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
            <h2 className={H2}>Travel Better with American Airlines Business Class</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with American Airlines Business Class. Be it a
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
    </>
  );
}

AmericanBusinessClassGuide.metaDescription =
  'Book your American Airlines business class flights with Travelogroup. Learn about seating options, baggage allowance, upgrades and benefits.';
