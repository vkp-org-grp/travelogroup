import GuideSplit from '@/components/GuideSplit';
import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';
import { pageImages } from '@/data/pageImages';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

const metaDescription =
  'Travel with EL AL Business Class and enjoy comfortable seating, premium dining, lounge access and priority airport services on your next journey.';

const expect = [
  ['Preferential Check-In', 'Business Class passengers can save their plenty of time and skip long check-in queues through dedicated EL AL check-in counters at the airport.'],
  ['Premium Culinary Experience', 'Dining experience is a major part of any business class air travel. Created by their special culinary team El Al Airlines business class menu offers an array of express meal service inspired by Israeli cuisine alongside international dishes. Passengers can choose their preferred drink from the best Israeli wineries and an extensive beverage list to pair with their gourmet meals.'],
  ['Entertainment on the Way', 'Even a long journey feels like a short enjoyable ride when you have enough to keep you occupied. The airline’s Boeing 787 Dreamliners offer personal high-quality HD screens and interactive headsets with a wide selection of films, series, music, audiobooks and games. Workaholics, who do want to leave their work behind can utilize the Wi-Fi, power outlets and USB connections available on the aircraft throughout the flight.'],
];

const upgrades = [
  ['Cash Bid', 'Passengers can submit, change, or cancel their bid amount up to 6 hours before departure, and are charged only in case of acceptance.'],
  ['Points or Points + Cash', 'Matmid members can submit upgrades requests up to 6 hours before takeoff using points or points plus a cash copay.'],
  ['Elite Extras', 'Matmid elite members might get complimentary upgrade or priority review if seats are available.'],
];

const faqs = [
  ['What is business class like on El Al?', 'El Al business class ranges from lie-flat seats on Boeing 787 Dreamliners for long-haul flights to wide reclining seats for shorter routes, paired with exquisite dining luxury amenities and premium services onboard.'],
  ['What’s the difference between premium and business class on El Al?', 'El Al Business Class offers lie-flat seats and airport lounge access, while Premium Class offers wider reclining seats with extra legroom.'],
  ['Does EL AL business class lie flat?', 'Seating depends on the aircraft—El Al has fully lie-flat seats on its Boeing 787 Dreamliners and retrofitted Boeing 777s, while narrow-body aircrafts usually have recliner seats.'],
  ['Is El Al considered a good airline?', 'El Al is widely known for its unmatched security and connectivity to Israel and modern long-haul jets, making it a great option for flyers.'],
  ['Can I bid for an upgrade on El Al?', 'Yes, El Al Airlines allows upgrades by placing a bid up to 6 hours before your scheduled departure time.'],
];

export default function ElAlBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Premium class guide</p>
              <h2 className={`${H2} mt-4`}>Elevate Your Air Travel with El AL Business Class</h2>
              <p className="mt-6">
                A great air travel comprises maximum comfort and privacy, especially when you’re spending several hours
                in the air. From the seating arrangements to the dining service, EL AL brings its own character to
                international travel. As Israel’s national airline, EL AL operates flights connecting Tel Aviv with
                destinations across Europe, North America, Asia and other regions, where passengers can enjoy individual
                suites, lie-flat beds and personal entertainment screens. The airline has also upgraded several of its
                Boeing 777 aircraft, bringing their cabins closer to the standard of its Dreamliner fleet.
              </p>
              <img
                {...pageImages['el-al-airlines-business-class']}
                loading="lazy"
                decoding="async"
                className="my-10 h-auto w-full rounded-2xl shadow-card"
              />
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Relax Before Departure at the EL AL King David Lounge</h2>
              <p className="mt-6">
                Before a long journey, some extra time to unwind at the airport makes the overall experience more
                premium. Passengers travelling in EL AL Business Class can access the airline’s King David Lounge at Ben
                Gurion Airport in Tel Aviv, offering comfortable seating areas, dining facilities and spaces to work &amp;
                relax before departure.
              </p>
              <p>Travellers can enjoy a selection of food and refreshments, along with coffee and other beverages.</p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Discover the EL AL Airlines Business Class Seats</h2>
              <p className="mt-6">
                The seats are designed keeping maximum comfort for passengers in mind. El Al offers different business
                class seating arrangements across its fleet, with the Boeing 787 Dreamliner providing one of its more
                modern cabin experiences.
              </p>
              <p>
                On the Boeing 787-8 and 787-9, Business Class features a 1-2-1 seating layout, giving each passenger
                direct access to the aisle. The seats convert into fully flat beds, making it easier to rest during
                overnight journeys. On top of that, passengers are also given amenity kits by TUMI filled with luxurious
                products from Rituals Cosmetics to add to their comfort.
              </p>
              <p>
                Passengers can also make use of personal entertainment screens, USB ports, electric outlets, a dining
                table and convenient storage features. The individual seating arrangement offers more privacy, whether
                you want to watch a film, catch up on work or simply relax during the flight.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Expect from El Al Business Class?</h2>
              <ul className="mt-6">
                {expect.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>How Many Bags Can You Carry?</h2>
              <p className="mt-6">
                The baggage allowance depends primarily on the destination country. Passengers can find the number and
                weight of the checked bags included on the flight tickets.
              </p>
              <p>
                Typically, for El Al Business Class group flights, 2 checked bags up to 32 kg each, plus 1 personal item
                and 1 carry-on bag are allowed.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>How to Upgrade to Business Class?</h2>
              <p className="mt-6">
                Passengers who have purchased a El Al Airlines group travel ticket in economy or premium class can
                upgrade to business class through the following methods.
              </p>
              <ul className="mt-4">
                {upgrades.map(([title, text]) => (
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
            <h2 className={H2}>Let’s Take Off with EL AL Airlines Business Class</h2>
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
ElAlBusinessClassGuide.hideIntro = true;
ElAlBusinessClassGuide.metaDescription = metaDescription;
