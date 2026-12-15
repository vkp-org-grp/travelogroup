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
  'Explore Emirates Business Class flights and discover the comfort of fully flat beds, gourmet dining and award-winning inflight entertainment.';

const seating = [
  ['Emirates A380 Business Class', 'Enjoy up to 6,500 channels of entertainment on fully flat seats, along with luxury amenity kits to keep you refreshed throughout your journey.'],
  ['Boeing 777 Business Class', 'Unlock a new level of comfort with redesigned 777 flat seats as you watch your favourite box set on the 23-inch HD TV.'],
  ['Emirates A350 Business Class', 'Next-generation Business Class lie-flat seats offering a personal minibar and an immersive entertainment experience on 4K HD screens.'],
];

const baggage = [
  ['Checked Baggage', 'For most routes, any number of bags with a 40 kg total weight allowance, with no single bag weighing more than 32 kg.'],
  ['Cabin Baggage', 'One handbag or briefcase up to 7 kg, along with a second briefcase, handbag or folded garment bag weighing up to 7 kg.'],
];

const faqs = [
  ['What does Emirates give you in Business Class?', 'Emirates offers comfortable seating, gourmet dining, lounge access, priority airport services, inflight entertainment and complimentary chauffeur-drive service to its Business Class passengers.'],
  ['Which are the best seats in Emirates Business Class?', 'The best seats depend on the passenger’s preference. For instance, on the A380, window seats offer more privacy, however some passengers might prefer seats with direct aisle access.'],
  ['Is smoking allowed on Emirates business class flights?', 'All Emirates aircraft prohibit inflight smoking, including the use of e-cigarettes.'],
  ['What is the Ice Inflight Entertainment system?', 'Ice stands for information, connectivity and entertainment. It is an award-winning personal inflight entertainment system, available in every cabin class.'],
  ['Does Emirates business class have flat beds?', 'Yes. All Emirates Business Class seats convert into fully flat beds, allowing passengers to stretch out and rest during long-haul flights.'],
];

export default function EmiratesBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Premium class guide</p>
              <h2 className={`${H2} mt-4`}>Redefine your Travel with Emirates Business Class</h2>
              <p className="mt-6">
                A premium business class goes beyond wider seats and priority check-ins. It should level up your whole
                air travel, turning it into a memorable experience. Emirates Business Class understands the assignment,
                giving an opulent air experience through spacious seating, gourmet food options, airport lounge access
                and complimentary chauffeur-drive service as well.
              </p>
              <p>
                Operating an extensive network from its Dubai hub, Emirates connects passengers to destinations across
                Europe, Asia, Africa, the Americas and beyond, making it ideal for long-haul flights.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Seating Comfort in Emirates Business Class</h2>
              <p className="mt-6">
                Emirates Business Class seats are designed to make long-haul journeys more comfortable, whether
                passengers want to work, relax or get some sleep.
              </p>
              <ul className="mt-4">
                {seating.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Gourmet Dining Experience in Emirates Business Class</h2>
              <p className="mt-6">
                Emirates Business Class puts extra thought into providing an inflight dining experience. A complimentary
                glass of champagne is served as soon as passengers arrive on board, followed by a wide selection of
                drinks to choose from. Passengers are served multi-course meals featuring a mix of regional and
                international dishes, presented on Royal Doulton fine bone china, with cutlery designed by Robert Welch.
              </p>
              <p>
                Emirates also allows Business Class passengers to pre-order their main course before departure, giving
                them the opportunity to select their preferred dish in advance rather than relying entirely on the
                onboard selection.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Relax in Emirates Business Class Lounges</h2>
              <p className="mt-6">
                Emirates offers a one-of-a-kind lounge experience with its guilt-free menu, which includes hummus and
                grilled Mediterranean vegetable wrap, smoked salmon and blanched broccoli. The lounges also feature
                coffee bars, premium champagnes and facilities such as Wi-Fi, showers and business workspaces at
                selected locations for added convenience.
              </p>
              <p>
                Passengers can also enjoy some well-deserved me-time at the Timeless Spa in the Business Class lounge at
                reasonable rates for that extra mind recharge.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Book Emirates Chauffeur-drive</h2>
              <p className="mt-6">
                How about a BMW 5 Series with a private chauffeur driving you to and from the airport? That’s how
                Emirates spoils its business class passengers. Settle into your comfortable seat, lay back in the
                spacious interior and let the chauffeur take charge. Passengers can add the chauffeur service 10 hours
                prior to the journey, either by adding it to the itinerary or later through Manage Your Booking.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>How to Pack for Emirates Business Class Flight?</h2>
              <div className="mt-6 max-w-[760px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Baggage Type</th>
                      <th scope="col" className={CELL}>Emirates Business Class Allowance</th>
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
                Passengers with Emirates Skywards Gold and Platinum membership can get additional baggage allowance on
                eligible routes.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Upgrade Options for Emirates Business Class</h2>
              <p className="mt-6">
                Passengers who have already made an Emirates group booking, and are now willing to get themselves
                upgraded, have the following options:
              </p>
              <ul className="mt-4">
                <li>
                  <strong>Cash or Skywards Miles online:</strong> Go to manage your trip and look for the paid or miles
                  upgrade availability.
                </li>
                <li>
                  <strong>Airport check-in or onboard:</strong> Passengers can request an upgrade at the airport or
                  onboard, subject to availability and other airline conditions.
                </li>
              </ul>
              <p className="mt-4">
                <strong>Let’s Plan Your Journey with Emirates Business Class</strong>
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
            <h2 className={H2}>Discover a Better Way to Fly with Emirates Business Class</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with Emirates Business Class Flights. Be it a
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

EmiratesBusinessClassGuide.metaDescription = metaDescription;
