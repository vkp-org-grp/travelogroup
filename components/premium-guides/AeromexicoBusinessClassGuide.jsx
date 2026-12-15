import GuideSplit from '@/components/GuideSplit';
import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

const metaDescription =
  'Know more about Aeroméxico Business Class Flight Booking. Book through Travelogroup and enjoy reclining seats, chef-curated meals and lounge access.';

const airport = [
  'Dedicated check-in counters.',
  'Fast onboarding.',
  'Priority baggage handling.',
];

const baggage = [
  ['Checked baggage', 'Typically includes 2 checked bags, up to 32 kg (70 lbs) each.'],
  ['Carry-on baggage', 'Passengers can carry one bag and one personal item with combined weight up to 15kg.'],
];

const upgrades = [
  ['Through Manage My Trip', 'Passengers can visit Aeroméxico’s website and enter their booking details to check whether a paid upgrade to Clase Premier is available.'],
  ['Bidding Option', 'Aeroméxico also offers an upgrade bidding option. Passengers can submit a bid stating the amount they are willing to pay to move to Clase Premier upgrade. After that, they will receive confirmation by email upon bidding acceptance.'],
  ['Aeroméxico Rewards Points', 'Members of Aeroméxico Rewards can also use their accumulated points to avail an upgrade. Please note that upgrade availability depends on factors such as the route, seat availability and ticket conditions.'],
];

const faqs = [
  ['Is the Aeroméxico class Premier worth it?', 'It is generally worth it on long-haul Boeing 787 Dreamliner flights given the premium air travel experience it offers in terms of seating, amenities and meal services.'],
  ['Does Aeroméxico Business Class include lounge access?', 'Aeroméxico includes lounge access on international flights, however it does not include lounge access on domestic flights.'],
  ['Is Aeroméxico a decent airline?', 'Given its wide connectivity, Aeroméxico is generally considered a decent flight especially for long-haul journeys.'],
  ['What is included in Aeroméxico business class?', 'Aeroméxico business class typically includes priority airport services, lounge access, wide seating, meals and drinks, entertainment, and Wi-Fi.'],
  ['Is it safe to fly with Aeroméxico?', 'Yes, Aeroméxico is generally considered safe to fly given its modern fleet and regular aviation maintenance.'],
];

export default function AeromexicoBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Premium class guide</p>
              <h2 className={`${H2} mt-4`}>Aeroméxico Clase Premier – Redefining Business Class Experience</h2>
              <p className="mt-6">
                A flight journey can be boring and tedious, especially when you have several hours to reach your
                destination. Having a comfortable seat, great food and a little extra inflight pampering can make the
                journey a memorable experience.
              </p>
              <p>
                This calls for Aeroméxico Business Class cabin i.e. Clase Premier, which offers passengers an extensive
                range of benefits, from priority airport services to premium meals and more comfortable seating. Being
                Mexico’s flag carrier and having partnership with SkyTeam alliance, Aeroméxico connects travellers to more
                than 100 destinations across Mexico, the Americas, Europe and Asia, making it easier for passengers to
                connect to destinations across the world.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What Makes Aeroméxico Business Class Seats Worth Considering?</h2>

              <h3 className="mt-8">1. Maximum Comfort</h3>
              <p>
                Nobody wants to spend their air journey feeling cramped. Aeroméxico business class have wider seats and
                more personal space to stretch out.
              </p>
              <p>
                Selected long-haul flights also offer seats that can recline fully into flat beds, beneficial for
                overnight or long-haul journeys to get some sleep before landing. On some aircrafts, passengers may also
                have direct access to the aisle without having to climb over another seat.
              </p>

              <h3 className="mt-8">2. Elevated Dining Experience</h3>
              <p>
                Menu created by renowned chefs is another premium part of the Clase Premier experience. Passengers are
                also served exclusive snacks and beverages during the flight; the idea is to give passengers a more
                immersive dining experience than a standard Economy class.
              </p>

              <h3 className="mt-8">3. Priority Airport Services</h3>
              <p>
                A luxury flying experience isn’t limited to inflight services. With Aeroméxico Business Class
                reservations, passengers can also benefit from additional services at the airport. This includes:
              </p>
              <ul className="mt-4">
                {airport.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-4">Eligible passengers may also receive priority deplaning.</p>
              <p>
                These services are helpful while travelling through busy airports and for passengers who value time and
                convenience.
              </p>

              <h3 className="mt-8">4. Access to Salon Premier Lounges</h3>
              <p>
                Arriving at the airport early doesn’t necessarily mean spending all your time waiting for an onboarding
                call. Aeroméxico aims to enhance the airport experience with their Salon Premier lounges in Mexico City,
                Monterrey, Guadalajara, and Merida.
              </p>
              <p>
                The lounges offer a relaxed seating along with an à la carte menu, snacks, coffee, and a full bar.
                Passengers traveling for work can also access the business center, the designated area to work and hold
                meetings without interruptions.
              </p>

              <h3 className="mt-8">5. Entertainment Sources</h3>
              <p>
                Aeroméxico ensures that your journey doesn’t turn out boring and mentally tiring. Passengers can access
                in-flight entertainment with personal screens and a selection of movies, television programmes and music.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>What to Pack for Aeroméxico Business Class Journey</h2>
              <p className="mt-6">
                When flying in Aeroméxico’s Clase Premier, passengers are entitled to a higher baggage allowance, making
                it easier to travel with everything they need.
              </p>
              <ul className="mt-4">
                {baggage.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Upgrade Options to Aeroméxico Business Class Flights</h2>
              <p className="mt-6">
                Willing to upgrade your Aeroméxico Airlines group travel tickets to business class? Aeroméxico offers
                different ways to access an upgrade, depending on your booking and flight eligibility.
              </p>
              {upgrades.map(([title, text], i) => (
                <div key={title} className="mt-8">
                  <h3>
                    {i + 1}. {title}
                  </h3>
                  <p>{text}</p>
                </div>
              ))}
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
            <h2 className={H2}>Let’s Plan Your Journey with Aeroméxico Business Class</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make every part of your group travel journey more comfortable with Aeroméxico Airlines Business Class Deals.
              Be it a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer
              to your destination.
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

AeromexicoBusinessClassGuide.metaDescription = metaDescription;
