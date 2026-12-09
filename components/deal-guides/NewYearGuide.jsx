import Link from 'next/link';
import { Phone } from 'lucide-react';
import { site } from '@/data/site';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  title: 'New Year Group Flight Deals for Your Celebration',
  body: 'New Year plans always begin with the question of where we are going to be celebrating. A few friends may be keen to watch the countdown. A family may be on the move to spend the holidays with their relatives. Some of the staff may be planning a break after a very busy year. Getting everyone on the same flight can be a bit of a job. Travelogroup can help groups out with their flight options for their New Year getaways. Whether you are flying across the country or flying abroad, we can help you to book.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'The details',
  heading: 'How New Year Group Bookings Work',
  paragraphs: [
    'Group travel generally involves more than just picking a destination. You’re likely to have people coming from all over the place with all sorts of bags and all sorts of return dates.',
    'With a New Year group flight booking for 10 people, you can discuss your travel requirements in one place. Our team can look at the airline options and can advise you on the booking process.',
    'For 10 or more passengers, a group booking request can be of use. It gives you the opportunity to review the journey as a group before making individual bookings.',
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to Book Cheap Group Flights for New Year?',
  body: 'Get in touch with Travelogroup to discuss your New Year group flight request.',
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

const checklist = [
  'Decide who is travelling and from which city.',
  'Choose your preferred departure and return dates.',
  'Keep a little bit of flexibility with the times of flight.',
  'Check the baggage requirements and passenger details.',
  'Discuss any special requests prior to confirming.',
];

const faqs = [
  ['1. How many passengers are required for a New Year group flight booking?', 'Travelogroup accepts group flight booking enquiries for 10 or more passengers.'],
  ['2. When should I book flights for New Year celebrations?', 'It’s best to enquire early as December and January are busy travel periods and flight availability may be limited.'],
  ['3. Can I book group flights for December 31 and January 1?', 'Yes. You can share your preferred travel dates, destination and group size to explore available flight options.'],
  ['4. Are last-minute New Year group flight deals available?', 'You can still enquire about last-minute bookings, but fares and availability may vary depending on the route and travel date.'],
];

export default function NewYearGuide({ lead, sidebar }) {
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
            <h2 className={H2}>A Few Things to Sort Before Booking</h2>
            <p className="mt-6">
              December and January are busy travel periods, so it’s useful to sort the details in advance before going for
              the fares.
            </p>
            <ul className="mt-4">
              {checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4">
              These little steps can prevent all sorts of confusion down the track, particularly if there are a number of
              people involved.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Check Flight Options for Your Route</h2>
            <p className="mt-6">
              A flight that’s OK for one person may not be quite right for the group as a whole. Some people will want to
              leave early and some will want to get there before the evening festivities.
            </p>
            <p>
              Just let us know your route, number of passengers and travel dates and we’ll be able to look at the options
              available for you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <p className="eyebrow">Special offer guide</p>
            <h2 className={`${H2} mt-4`}>Planning Your New Year Group Trip</h2>
          </Reveal>

          <Reveal className="mt-8">
            <h3>December 31 Flight Deals for Your Celebration</h3>
            <p>
              Lots of people want to get to their destination before the countdown actually starts. If you’re planning on
              attending a dinner, a party or a family event, then getting there early gives you the opportunity to settle
              in.
            </p>
            <p>
              December 31 flight deals could be ideal for people wanting to kick off their celebrations on the final
              evening of the year. Just think about your arrival time in relation to the rest of your itinerary.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>January 1 Flight Deals for a Fresh Start</h3>
            <p>
              Not everyone wants to be travelling before midnight. Some groups would prefer a quiet celebration and to
              head out the following morning.
            </p>
            <p>
              January 1st flight deals are worth a look if your holiday plans allow for a morning or an afternoon flight.
              You might also look at dates in the vicinity when comparing the fares available.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Make Room for Different Travel Plans</h3>
            <p>
              A group will rarely have the same plans. One person may be keen to get home as quickly as possible, another
              may be hoping to stay a bit longer.
            </p>
            <p>
              Before you book, discuss the dates that are important to all. That’s particularly useful when it comes to
              New Year family group flights or corporate group flights.
            </p>
            <p>
              If you’re travelling in the week of New Year, request your options as early as possible. Don’t wait until
              the very last day, as that may well leave you with fewer options if you’re a larger party.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Group Travel Services for the Holiday Season</h2>
          </Reveal>

          <Reveal className="mt-8">
            <h3>Family Trips and Friends’ Getaways</h3>
            <p>
              A New Year trip can bring together relatives who live in different parts of the country. It can also be the
              first holiday that a group of friends have ever planned together.
            </p>
            <p>
              Travelogroup can help with group flight bookings (10 people or more). Just send over your passenger details
              and preferred route and we’ll look at your request.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Corporate Group Travel</h3>
            <p>Companies can also arrange year-end get-togethers, team breaks or travel for staff attending the event.</p>
            <p>
              Corporate group flights in the new year can have different departure points and different return schedules.
              It’s all down to keeping that information in order so the booking process can go as smoothly as possible.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>When Plans Come Together Late</h3>
            <p>
              Sometimes a New Year group trip only comes up a few weeks before you actually go. You can still enquire about
              last-minute New Year group airline tickets (although of course availability will be very limited on busy
              dates).
            </p>
            <p>
              The sooner you get in touch with the team, the more time you’ll have to look at the various options that are
              suitable.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>New Year’s Vacation Package Deals</h3>
            <p>
              Some people will want more than just a flight. They may also be looking for accommodation or assistance in
              arranging the rest of their holiday.
            </p>
            <p>
              If you’re planning a longer break, then ask about the New Year’s vacation package deals. Your requirements
              will of course be down to where you’re going, how many people you’re taking and for how long.
            </p>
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
            <h2 className={`${H2} mt-4`}>Ready to Book Cheap Group Flights for New Year?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              A good New Year trip starts with a plan that works for all. You don’t need to have every single detail all
              sorted before you make an enquiry.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Share your route, travel dates and group size with Travelogroup. Our team can help you review available
              flights and understand the next steps.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Whether you’re looking for cheap flights for New Year or arranging group travel flights for the New Year
              celebrations, start with your group’s actual travel requirements.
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

NewYearGuide.hero = hero;
NewYearGuide.whoWeHelp = whoWeHelp;
NewYearGuide.cta = cta;
NewYearGuide.metaDescription =
  'New Year flight deals for family holidays, the festive break and group travel. Plan your December and January flights with Travelogroup.';
