import GuideSplit from '@/components/GuideSplit';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const metaDescription =
  'Looking for Lufthansa Business Class Flights? Explore its premium services, seating options, airport services and baggage allowance through Travelogroup';

const special = [
  ['Comfortable Seating', 'Enjoy spacious seating arrangements, additional personal space and fully flat beds on equipped long-haul aircraft.'],
  ['Premium Dining', 'Experience multi-course meals featuring international and regional dishes, accompanied by a selection of wines and complimentary beverages.'],
  ['Airport Lounge Access', 'Relax before departure in eligible Lufthansa Business Lounges, with refreshments, comfortable seating and work facilities.'],
  ['Priority Airport Services', 'Benefit from dedicated check-in counters, priority boarding and priority baggage handling at eligible airports.'],
  ['Onboard Entertainment', 'Access a wide selection of movies, programmes, music and other entertainment options on selected aircraft.'],
  ['Baggage Allowance', 'Travel with a more generous baggage allowance compared with standard Economy Class fares.'],
];

const seats = [
  ['Business Class Suite', 'Offers additional privacy with higher walls, a closable door, additional storage and a personal wardrobe.'],
  ['Privacy Seat', 'For passengers who prefer a more private seating and additional distance from the aisle.'],
  ['Extra Space Seat', 'Provides extra personal space, making it suitable for passengers who appreciate room to work or relax.'],
  ['Extra Long Bed Seat', 'Features a fully flat bed, offering additional room for taller passengers to relax.'],
  ['Classic Seat', 'Provides a wide seating with direct aisle access.'],
];

const allegris = [
  ['Snack Bar', 'A dedicated area where passengers can enjoy snacks, fresh fruit and cold drinks between meal services.'],
  ['Improved Technology', 'Selected seats feature wireless charging and Bluetooth audio connectivity.'],
  ['Personalised Comfort', 'Different seating configurations allow passengers to choose according to their sleeping, working and privacy preferences.'],
  ['Double Suite', 'Two adjoining Business Class Suites can be combined to create a shared space for travelling companions.'],
];

const airport = [
  'Priority check-in counters.',
  'Fast onboarding.',
  'Access to Lufthansa Business Lounges.',
  'Access to eligible Star Alliance partner Business Lounges.',
  'Priority baggage handling.',
];

const connected = [
  'Movies and television programmes.',
  'Music and podcasts.',
  'Personal entertainment screens.',
  'Work-friendly seating and charging facilities on selected aircraft.',
];

const baggage = [
  ['Checked baggage', '2 bags'],
  ['Maximum weight per checked bag', '32 kg (70 lb)'],
  ['Carry-on baggage', '2 bags'],
  ['Maximum weight per carry-on', '8 kg'],
  ['Personal item', '1 small personal item'],
];

const beforeBooking = [
  ['Seat availability', 'Check whether enough Business Class seats are available on the same flight for the whole group.'],
  ['Aircraft configuration', 'Confirm whether the flight has Allegris or an older Business Class cabin.'],
  ['Connecting flights', 'Check the cabin class on every flight, particularly when partner airlines are involved.'],
  ['Baggage restrictions', 'Compare standard Business Class and Business Light for baggage allowances.'],
  ['Fare conditions', 'Check cancellation, changes, upgrade eligibility and other terms & conditions before making payment.'],
];

const faqs = [
  ['Is business class in Lufthansa worth it?', 'For those who value comfort and privacy while travelling, Lufthansa Business class is totally worth it, especially the Allegris cabin.'],
  ['Does Lufthansa have flatbeds in business class?', 'Yes, Lufthansa Business Class does offer fully flat beds on its long-haul routes, though seat layout and privacy vary by aircraft and cabin.'],
  ['What kind of food is served in Lufthansa Airlines business class?', 'Lufthansa Business Class provides multi-course dining with a selection of international and regional dishes, desserts and breakfast on selected flights and routes.'],
  ['Are meals and drinks included in Business Class?', 'Yes. Lufthansa offers a wide selection of alcoholic and non-alcoholic beverages which may include champagne, wine, soft drinks, tea and coffee. Moreover, Lufthansa also offers a Pre-Select service on eligible flights.'],
  ['Which seats are best in Lufthansa Business Class?', 'The best seats in Lufthansa Business Class depend on which aircraft you are flying. Usually, Allegris cabin offers the most comfortable seats and diverse seating options.'],
];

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

function Plain({ items }) {
  return (
    <ul className="mt-4">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function LufthansaBusinessClassGuide({ lead, sidebar }) {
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
              <h2 className={`${H2} mt-4`}>Lufthansa Business Class: A Complete Guide to Premium Air Travel</h2>
              <p className="mt-6">
                A comfortable flight is all about having the freedom to work, relax, eat good food and arrive at your
                destination feeling refreshed.
              </p>
              <p>
                Through its international cabin services, airport facilities and evolving onboard experience, Lufthansa
                Business Class brings these elements together. Lufthansa brings premium onboarding and inflight services to
                make air travel an unforgettable experience for their passengers. From spacious seating and refined dining
                to exclusive airport lounge access, Lufthansa Business Class offers an enhanced flying experience for
                passengers travelling on short-haul, medium-haul and long-haul routes.
              </p>
              <p>
                One of Lufthansa’s biggest developments is its Allegris concept. The airlines introduced Allegris as part of
                a major investment to improve its premium travel experience and modernize its long-haul aircraft cabins.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What Makes Lufthansa Business Class Special?</h2>
              <p className="mt-6">
                When it comes to providing comfort, Lufthansa Business Class flights go beyond just wider and comfortable
                seats. From the moment passengers arrive at the airport to their onboard dining and entertainment
                experience, the whole journey will be filled with thoughtful features.
              </p>
              <Items items={special} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Discover Lufthansa Allegris: The Next Generation of Business Class</h2>
              <p className="mt-6">
                Lufthansa Allegris introduces a new chapter in the airline’s premium travel experience, bringing new seating
                designs, improved privacy and greater personalisation to selected long-haul flights.
              </p>
              <h3 className="mt-8">Five Seating Options in Lufthansa Allegris Business Class</h3>
              <ol className="mt-4 list-decimal pl-5">
                {seats.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ol>
              <h3 className="mt-8">Additional Features of Allegris</h3>
              <Items items={allegris} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Access to Lounges, Check-In and Priority Services</h2>
              <p className="mt-6">
                Lufthansa Business Class emphasizes increasing convenience for their passengers right from airport check-in
                to departure.
              </p>
              <p>Lufthansa Business Class airport benefits includes:</p>
              <Plain items={airport} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Staying Connected with Wi-Fi, Entertainment and Work Facilities</h2>
              <p className="mt-6">
                For passengers who want to stay productive during a flight, Lufthansa offers onboard entertainment and
                internet connectivity through its FlyNet service on selected aircrafts:
              </p>
              <Plain items={connected} />
              <p className="mt-4">
                The newer Allegris seats also feature additional technology, wireless charging and Bluetooth connectivity
                for personal devices.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Lufthansa Business Class Baggage: What Can You Take?</h2>
              <p className="mt-6">
                While travelling, baggage allowance brings a significant difference especially during a long haul journey.
                Lufthansa’s standard Business Class seats provides generous allowance including:
              </p>
              <div className="mt-4 max-w-[760px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Baggage category</th>
                      <th scope="col" className={CELL}>Business Class allowance</th>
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
              <h2 className={H2}>What to Know Before Booking a Lufthansa Business Class Flight</h2>
              <p className="mt-6">
                Whether you are travelling for a corporate meeting or for a family reunion, booking a business class for
                group travel involves careful consideration including:
              </p>
              <Items items={beforeBooking} />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Already Booked a Lufthansa Ticket? Check Your Upgrade Possibilities</h2>
              <p className="mt-6">
                Passengers who have already booked a Lufthansa airlines group travel may have an opportunity to move to
                Business Class, depending on their booking class and flight availability. The possible upgrade methods
                available are cash payment, Miles &amp; More programme, ongoing special offers.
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
            <h2 className={H2}>Elevate Your Journey with Lufthansa Business Class</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with Lufthansa Airlines Business Class. Be it a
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

LufthansaBusinessClassGuide.metaDescription = metaDescription;
