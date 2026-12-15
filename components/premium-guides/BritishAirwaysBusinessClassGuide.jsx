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
  'Explore British Airways Business Class: Club World and Club Suite seats, lounges, dining and baggage allowance. Plan group travel with Travelogroup.';

const standOut = [
  ['Airport services', 'Dedicated check-in desks, priority boarding and access to fast security checks.'],
  ['Business class lounges', 'Relax your way in British Airways lounges before departure, with great food and exclusive drinks.'],
  ['Premium Seating', 'Long-haul Club World seats convert into fully flat beds, allowing passengers to rest during the flight.'],
  ['Inflight Dining', 'Enjoy a selection of exquisite meals, refreshments and beverages, with menus featuring British favourites and international flavours.'],
  ['In-flight entertainment', 'Passengers can binge watch the latest movies and series on their personal screens along with noise-cancelling headphones.'],
];

const clubSuite = [
  'Direct aisle access from every seat.',
  'A fully flat bed measuring approximately 198 cm.',
  'A closing suite door for additional privacy.',
  'An additional storage space for personal belongings.',
  'A 17-inch high-resolution entertainment screen.',
  'Digital seat controls for adjusting the seating position.',
];

const baggage = [
  ['Checked Baggage', '2 bags, each weighing up to 32 kg. Each bag must also comply with the airline’s size restrictions.'],
  ['Cabin Baggage', '1 cabin bag measuring up to 56 × 45 × 25 cm, including handles and wheels.'],
  ['Personal Item', '1 additional small bag, such as a handbag, laptop bag or briefcase.'],
];

const faqs = [
  ['Is business class worth it with British Airways?', 'It depends on the cabin you are traveling in. The Club Suite offers premium services in terms of meals, entertainment and lounge access, making it worth considering.'],
  ['What is included in business class with British Airways?', 'British Airways Business Class Seats include lie-flat seats on long-haul flights, priority airport services, lounge access, multi-course meals and extra baggage allowances.'],
  ['Does British Airways business class have flat beds?', 'Yes, for long-haul flights, British Airways always offers flat beds. However, on short flights, there are usually wide reclining seats for extra space.'],
  ['What kind of food is served in British Airways business class?', 'British Airways business class provides multi-course dining focusing on seasonal British ingredients and destination-inspired dishes, served along premium drinks & beverages.'],
  ['Does British Airways business class provide slippers?', 'No, British Airways usually does not provide slippers, however for long-haul flights, passengers get amenities like socks, eye mask, a dental kit, and skincare products.'],
];

export default function BritishAirwaysBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Premium class guide</p>
              <h2 className={`${H2} mt-4`}>British Airways Business Class: Fly with Comfort</h2>
              <p className="mt-6">
                British Airways combines premium hospitality with comfortable seating and a range of onboard services
                through its business class, Club World on long-haul flights.
              </p>
              <p>
                As the UK’s flag carrier, British Airways connects passengers to destinations across Europe, North
                America, Asia, and other parts of the world. Its London Heathrow and London Gatwick hubs also make it
                convenient to connect to international destinations. With dedicated airport services, multi-course dining
                and lie-flat seats for a restful journey, British Airways Business Class offers a more convenient way to
                travel.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What Makes British Airways Business Class Stand Out?</h2>
              <p className="mt-6">
                Imagine dedicated check-in facilities to onboard dining and relaxing in the business class lounge, the
                moment you arrive at the airport. That’s exactly how British Airways Business Class Seats elevates your
                whole travel experience.
              </p>
              <ul className="mt-4">
                {standOut.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Club World and Club Suite: Know the Difference</h2>
              <p className="mt-6">
                British Airways have business class on both long-haul and short-haul flights, divided between Club World
                for long-haul routes and Club Europe for UK and European flights. The long-haul business cabins comes in
                two distinct styles which are:
              </p>
              <h3 className="mt-8">Club World</h3>
              <p>
                The Club World cabin is designed to offer comfortable personal space to unwind and get deep rest during
                long-haul flights. The seats recline into fully flat beds, adjustable headrests, lumbar support and a
                personal 12-inch entertainment screen to make the journey more experiential.
              </p>
              <h3 className="mt-8">Club Suite</h3>
              <p>
                Club Suite is British Airways’ latest business class seat, designed for added privacy. Each suite comes
                with its own closing door, allowing passengers to enjoy a more private environment throughout the journey.
              </p>
              <ul className="mt-4">
                {clubSuite.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Baggage Allowance on British Airways Business Class Flights</h2>
              <p className="mt-6">
                Standard British Airways offers a generous baggage allowance for passengers travelling in Club World and
                Club Europe.
              </p>
              <div className="mt-4 max-w-[760px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Baggage Type</th>
                      <th scope="col" className={CELL}>British Airways Business Class Allowance</th>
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
              <p className="mt-4">
                It is advised to check the exact baggage allowance prior to your departure to avoid last-minute onboarding
                issues.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>The Added Benefits on your Way</h2>

              <h3 className="mt-8">AirPortr Pick-up &amp; Check-in</h3>
              <p>
                Imagine, travelling to the airport baggage-free and heading straight to security when you arrive. For
                business class passengers departing from London Heathrow, Gatwick, Geneva, Zurich and Vienna, the airport
                allows baggage pickup from your doorstep to transport it to the airport and check it in to your flight on
                your behalf.
              </p>

              <h3 className="mt-8">Club World Goodnight Service</h3>
              <p>
                Club World Goodnight Service – a very thoughtful service by British Airways for passengers travelling on
                flights departing after 9 PM. Introduced for those who want to spend more time sleeping than indulging in a
                lengthy meal. Passengers can opt for a quick nightcap or express dining before settling into their fully
                flat bed.
              </p>

              <h3 className="mt-8">British Airways x Grind Coffee</h3>
              <p>
                British Airways has collaborated with London-based coffee brand, Grind to bring specialty coffee blends to
                its premium cabins and lounges. Available for Club World and Club Europe passengers, this exclusive roast
                has been created to deliver a balanced dose of flavour, choosing from Grind’s speciality House Blend or
                Decaf Blend.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Looking to Upgrade your Cabin?</h2>
              <p className="mt-6">
                On long haul flights, passengers willing to upgrade their group travel booking to a higher cabin, can pay
                through Manage My Booking, using Avios, an upgrade offer bid, or a Gold upgrade voucher depending on the
                ticket and seat availability.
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
            <h2 className={H2}>Experience the Difference with British Airways</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with British Airways Business Class. Be it a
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

BritishAirwaysBusinessClassGuide.metaDescription = metaDescription;
