import GuideSplit from '@/components/GuideSplit';
import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

const metaDescription =
  'Explore Turkish Airlines Business Class and compare premium cabin options, fares, flight schedules and available deals with Travelogroup.';

// Banner: no paragraph, heading only (the H1 comes from data/bannerHeadings.js).
const hero = {
  body: '',
};

// Shown above the features list, with the page image (data/pageImages.js) after the first paragraph.
const TopContent = (image) => (
  <div className="mb-16">
    <h2 className={H2}>Turkish Airlines Business Class Flights for a More Comfortable Journey</h2>
    <div className={`mt-6 max-w-[64ch] ${BODY}`}>
      <p>
        Long flights can take up a huge proportion of your day so having the right seat and the right in-flight
        facilities can make a real difference.
      </p>
      {image && <img {...image} loading="lazy" decoding="async" className="!mt-10 mb-10 h-auto w-full rounded-2xl shadow-card" />}
      <p>
        Turkish Airlines Business Class is a far more comfortable way to travel, with plenty of space, good food,
        personal space, and a host of passenger-focused services. It’s definitely an option to consider if you’re flying
        long haul, on a business trip or you’ve got a specific itinerary in mind.
      </p>
      <p>
        At Travelogroup we help our customers explore Turkish Airlines premium flight tickets and the available booking
        options. If you’re looking at an international trip we can assist you with your flight options, your dates and
        your fare queries.
      </p>
    </div>
  </div>
);

const details = [
  'Departure and arrival cities',
  'Preferred travel dates',
  'Number of passengers',
  'One way or return travel requirements',
  'Preferred cabin and seating preferences',
  'Passenger names and required travel details',
];

const whoWeHelp = [
  ['Business Travellers', 'Professionals looking for a comfortable cabin, suitable departure times and convenient connections for work related travel.'],
  ['Families and Leisure Travellers', 'Passengers planning holidays, family visits and international trips who want a bit more comfort on their flight.'],
  ['International Travellers', 'Passengers travelling internationally looking to explore the Turkish Airlines Business Class options and connecting routes.'],
];

const faqs = [
  ['1. What is included in Turkish Airlines Business Class?', 'It includes premium dining, comfortable seating, lounge access and priority services.'],
  ['2. Does Turkish Airlines offer Business Class on A350 aircraft?', 'Yes, selected Turkish Airlines A350 aircraft feature Business Class cabins.'],
  ['3. How can I book Turkish Airlines Business Class flights?', 'You may contact a professional at Travelogroup who can help you with booking a flight.'],
  ['4. Are Turkish Airlines Business Class seats suitable for long-haul flights?', 'Yes, they offer extra comfort and lie-flat seating on selected aircraft.'],
  ['5. How can I find Turkish Airlines Business Class deals?', 'Compare travel dates and contact Travelogroup for available fares.'],
];

export default function TurkishBusinessClassGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Premium travel guide</p>
              <h2 className={`${H2} mt-4`}>How Turkish Airlines Business Class Booking Works</h2>
              <p className="mt-6">
                Booking a premium flight is not simply about where you’re going. The aircraft, the time of departure, the
                seating and the fare conditions all have an impact on your flight.
              </p>
              <p>
                You can of course go ahead and discuss your preferred itinerary prior to confirming the booking. That
                gives you the opportunity to compare the various options and pick out the one that suits you best.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>What to Prepare Before Booking Your Flight</h3>
              <p>
                Having your travel details to hand makes the whole booking process a lot easier and is very useful when
                you’re looking at various flight times and fares.
              </p>
              <p>Keep these details handy:</p>
              <ul className="mt-4">
                {details.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-4">
                If you’re travelling with family or colleagues, then just state the number of passengers at the outset of
                your enquiry.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Explore Turkish Airlines A350 Business Class</h3>
              <p>
                The plane you are on will affect your Business Class experience. If your route is operated on the Airbus
                A350-900 then the Turkish Airlines A350 Business Class cabin is definitely worth a look.
              </p>
              <p>
                The A350 has a very modern cabin with comfortable seating, personal storage and a contemporary
                entertainment experience. On some A350s aircraft, Business Class seats are in a 1-2-1 configuration,
                giving you aisle access.
              </p>
              <p>
                However aircraft configurations can vary. Check the aircraft that’s been assigned to your route and the
                available seat map prior to selecting your preferred seat.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Choose a One-Way Fare or Round Trip Journey</h3>
              <p>Your travel plans will determine the best ticket option.</p>
              <p>
                A one way fare can be quite suitable if you are going to a destination with no return date confirmed. It
                can also be appropriate for those who intend to carry on their journey via another city.
              </p>
              <p>For people with fixed departure and return dates a round trip is by far the easiest way to go.</p>
              <p>
                Compare the timetables and fare conditions that are available prior to booking your journey. The cheapest
                fare doesn’t necessarily give you the most flexibility or the same level of additional services.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Understand the Onboard Experience</h3>
              <p>
                Business Class is all about enjoying the time in the air as comfortably as possible. You get premium
                dining, entertainment and seating which gives you considerably more personal space.
              </p>
              <p>
                Depending on the aircraft and route, you can have comfortable seating, power, and individual
                entertainment screens. On some of the flights you can also have your seat converted to a lie-back
                position for the longer hauls.
              </p>
              <p>
                These facilities can make all the difference if you’ve got a long flight ahead of you or indeed if you
                just need a little rest before you get to your destination.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Complete Flight Fare</h3>
              <p>Before making a reservation, take some time to understand what your selected fare includes.</p>
              <p>
                Look at the baggage allowance, seat selection conditions, cancellation rules and date-change policies.
                These details can be important if your travel plans are likely to change.
              </p>
              <p>
                Also compare departure times, connecting flights and total journey duration. A suitable flight should fit
                your schedule as well as your budget.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Additional Travel Services for Your Journey</h2>
              <h3 className="mt-8">Business and Professional Travel</h3>
              <p>
                Business travellers often have fixed schedules and limited time at their destination. A comfortable cabin
                and a suitable flight schedule can help make the journey easier.
              </p>
              <p>
                Whether you’re travelling for a meeting, client visit or business event, share your itinerary with
                Travelogroup to explore suitable Turkish Airlines Business Class options.
              </p>
              <h3 className="mt-8">Family and Leisure Travel</h3>
              <p>
                Premium travel can also be a good choice for family holidays and personal trips. Extra comfort, onboard
                dining and airport facilities can make longer journeys more pleasant.
              </p>
              <p>
                If your family is travelling together, discuss the seating requirements and available flight options
                before completing the reservation.
              </p>
              <h3 className="mt-8">International Business Class Travel</h3>
              <p>
                Turkish Airlines connects passengers to destinations across its international network, with Istanbul
                serving as an important connecting hub.
              </p>
              <p>
                For overseas journeys, you may have different connecting options depending on your destination. When
                comparing flights, check the total journey time, layover duration, and arrival schedule.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Who we help</h2>
              {whoWeHelp.map(([title, text]) => (
                <div key={title} className="mt-8">
                  <h3>{title}</h3>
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
            <p className="eyebrow">Get started</p>
            <h2 className={`${H2} mt-4`}>Ready to explore Turkish Airlines Business Class flights and deals?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              A comfortable journey begins with finding the right flight for your requirements.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Travelogroup can help you to explore the various Turkish Airlines Business Class options available on
              different routes and dates. Just give them your departure city, destination and preferred dates and they’ll
              get you started.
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

TurkishBusinessClassGuide.hero = hero;
TurkishBusinessClassGuide.topContent = TopContent;
TurkishBusinessClassGuide.featuresLabel = 'Why choose Turkish Airlines Business Class';
TurkishBusinessClassGuide.featuresHeading = 'Turkish Airlines Business Class at a Glance';
TurkishBusinessClassGuide.featuresNote =
  'Booking is available on one way fares or on round trip itineraries (whichever is most appropriate to your requirements).';
TurkishBusinessClassGuide.formTitle = 'Request a Turkish Airlines Business Class Quote';
TurkishBusinessClassGuide.hideIntro = true;
TurkishBusinessClassGuide.metaDescription = metaDescription;
