import Link from 'next/link';
import { Phone } from 'lucide-react';
import { site } from '@/data/site';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Corporate group travel',
  title: 'Corporate Flight Booking Deals That Fit Your Business Schedule',
  body: 'When a company sends a group on a trip, the booking has to be carefully coordinated, as everyone is likely to have a meeting to attend, a client to visit, or an event to get to. The travel co-ordinator will be dealing with the back end of all this: flight times, passenger names, baggage, return dates and so on. Travelogroup assists businesses with arranging group air travel for groups of 10 or more. Whether it’s for a conference or for a visit to another office, we can help you look at the flight options for that trip.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Why book group flights for corporate travel',
  heading: 'Corporate Group Travel at a Glance',
  facts: [
    ['Purpose of travel', 'Business trips, client visits, conferences and corporate events'],
    ['Travelling period', 'All year round (as per business travel and event dates)'],
    ['Departure options', 'The various cities the team is departing from, based on their travel plans, availability of flights and so on'],
    ['Travel arrangements', 'Support and assistance for group booking enquiries for business travel'],
    ['Popular trips', 'Office visits, trade shows, training programmes and corporate conferences'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book',
  body: 'Get in touch with Travelogroup to request a corporate group flight quote.',
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

const brief = [
  'Number of employees travelling',
  'Departure and arrival cities',
  'Preferred travel dates and timings',
  'Baggage requirements',
  'Return journey details',
  'Any specific company travel instructions',
];

const audiences = [
  ['Employee Travel and Team Visits', 'When a number of colleagues are travelling together, it can be a real timesaver to do all their flights via a single booking request.'],
  ['Conferences, Trade Shows and Business Events', 'Event travel is usually on a fixed date. People will need to be there prior to the opening session and will likely be leaving shortly after the final day.'],
  ['International Corporate Travel', 'Overseas trips can be longer and involve connecting flights. Staff may also be subject to different baggage and travel document requirements.'],
];

const faqs = [
  ['1. What is corporate flight booking?', 'It’s booking flights for employees travelling for meetings, conferences, office visits or company events, all in one place.'],
  ['2. How many passengers do we need for a group booking?', 'You can send us a group enquiry for 10 or more passengers. Just share your travel dates, cities and passenger count, and we’ll get you a quote.'],
  ['3. What details do you need for a quote?', 'Tell us how many people are travelling, where they’re flying from and to, your dates, return details and baggage needs. If employees are leaving from different cities, share those too.'],
  ['4. Can we make changes after the booking is confirmed?', 'Possibly, but it depends on the airline’s fare rules. Name changes, cancellations and date changes can each have different conditions, so check them before you confirm.'],
];

export default function CorporateFlightGuide({ lead, sidebar }) {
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
      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <p className="eyebrow">Corporate travel guide</p>
            <h2 className={`${H2} mt-4`}>How Corporate Flight Bookings Are Arranged</h2>
            <p className="mt-6">
              Every business trip is going to have a different set of requirements. A sales team going out to clients might
              only need a very short itinerary. People going to an international conference are likely to need a lot more
              time and planning.
            </p>
            <p>
              If you’re enquiring about corporate flight booking deals, then just let us know your destination, your dates
              and your group size. Our team will then look at the available airline options.
            </p>
            <p>
              You can go ahead and discuss the itinerary prior to making the reservation. That gives your company the
              opportunity to look at the schedule and the booking terms.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>What to Prepare Before Requesting a Booking</h2>
            <p className="mt-6">
              A clear travel brief will make the booking discussion a lot easier and will also help to avoid having to make
              any changes during the booking process.
            </p>
            <p>Keep these details ready:</p>
            <ul className="mt-4">
              {brief.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4">If any staff are travelling from various locations, then that should be stated at the outset.</p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Discuss Flights for Your Business Route</h2>
            <p className="mt-6">
              The best flight for a business trip is going to be more than just the flight to the destination. Your team may
              well require an early arrival, a convenient connection and/or sufficient time between landing and the event.
            </p>
            <p>
              Share your itinerary with Travelogroup and we can then help you to check what’s available and get the details
              before you go ahead and confirm.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Book Around Meetings and Event Timings</h2>
            <p className="mt-6">
              A missed connection or late arrival can have a knock-on effect on a very tight business schedule. When you’re
              looking at flights, you have to bear in mind what your people need to do once they’ve arrived.
            </p>
            <p>
              For an exhibition or conference you may well need to be at the venue before registration. For a client meeting
              you’d want to get there with sufficient time to prepare so the day isn’t completely rushed.
            </p>
            <p>Book the corporate flights with the full itinerary in mind. The departure time is only one element of the decision.</p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Keep Employee Travel Details in One Place</h2>
            <p className="mt-6">
              Managing a number of tickets can be a bit of a nightmare when the information is all over the place in emails
              and messages.
            </p>
            <p>
              A single passenger list enables the travel co-ordinator to track names, routes and dates and makes it far
              easier to spot any missing information prior to confirmation of the booking.
            </p>
            <p>
              For corporate airline flights, check the passenger details very carefully. The airline rules regarding changes
              and corrections will vary, so it’s important to go over these with the airline prior to finalising the booking.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Compare the Complete Fare</h2>
            <p className="mt-6">
              A fare doesn’t necessarily tell the whole story. Baggage allowance, connection time and cancellation terms all
              have an impact on the value of the flight.
            </p>
            <p>
              Your company may also have a travel policy to adhere to. Check the fare details against your team’s
              requirements and budget prior to making up your mind.
            </p>
            <p>A practical itinerary will save staff from unnecessary waiting and get them to work in a much better position.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Additional Travel Services for Your Journey</h2>
          </Reveal>

          <Reveal className="mt-8">
            <h3>Employee Travel and Team Visits</h3>
            <p>
              When a number of colleagues are travelling together, it can be a real timesaver to do all their flights via a
              single booking request.
            </p>
            <p>
              Travelogroup can deal with group travel enquiries for office visits, training programmes, company meetings and
              more. Just give us the number of passengers and the itinerary and we’ll get on with it.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Conferences, Trade Shows and Business Events</h3>
            <p>
              Event travel is usually on a fixed date. People will need to be there prior to the opening session and will
              likely be leaving shortly after the final day.
            </p>
            <p>
              If your company is sending a group to an event, then initiate the flight enquiry as soon as the dates are
              confirmed. That gives you time to go through the schedules and discuss the booking requirements.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>International Corporate Travel</h3>
            <p>
              Overseas trips can be longer and involve connecting flights. Staff may also be subject to different baggage
              and travel document requirements.
            </p>
            <p>
              When you’re arranging group international travel, be very clear about the destination and the schedule. The
              group can then look at the flights that are available for that route.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Bookings Made at Short Notice</h3>
            <p>
              Occasionally a business opportunity will just present itself. A client may want to meet face to face, or
              additional staff may be required to attend an event.
            </p>
            <p>
              You can still enquire about flights even if the schedule is tight. Of course availability and fares will vary
              significantly in the run-up to departure.
            </p>
            <p>Get in touch with the team with your travel details so they can look at the options available.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(([title, text], i) => (
              <Reveal key={title} delay={(i % 3) * 0.06}>
                <div className="card h-full p-6">
                  <h3 className="font-display text-base font-bold">{title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-navy/60">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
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
            <h2 className={`${H2} mt-4`}>Ready to Book Cheap Flights for Corporate Travel?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">A well-thought-through business trip starts with the booking.</p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Travelogroup can assist with the review of flight options for employee travel, corporate meetings and business
              events. Just share your route, dates and number of passengers and you’re on your way.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Whether you’re booking flights for one department or for a number of teams, book cheap flights for corporate
              travel by talking your requirements through with our booking team.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Get in touch with Travelogroup to request a corporate group flight quote.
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

CorporateFlightGuide.hero = hero;
CorporateFlightGuide.whoWeHelp = whoWeHelp;
CorporateFlightGuide.cta = cta;
CorporateFlightGuide.metaDescription =
  'Find Corporate Flight Booking options for employee travel, meetings and business events. Request a group flight quote from Travelogroup.';
