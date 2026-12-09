import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Presidents Day Travel',
  title: 'Presidents’ Day 2027 Travel Deals: Plan a Long Weekend Away',
  body: `A long weekend is the time to either visit the family or go somewhere new. Presidents’ Day is being observed on Monday 15th February 2027 (it’s a three-day holiday weekend). If you’re looking at the best Presidents Day 2027 travel deals, then you’ll want to look at the dates of your trip, the destination and your budget. Travelogroup can help you to look at your flight options and will then go ahead and arrange the enquiry. Call: ${site.phone}`,
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'The details: Presidents Day travel',
  heading: 'What makes a Presidents Day weekend a good time to travel?',
  paragraphs: [
    'The holiday enables you to take a short break without using up a whole lot of leave days. A Presidents Day weekend getaway could be a family visit, a city break, a beach trip or an outdoor adventure.',
    'Flights and hotels can get very busy. It’s worth looking at flight deals in February early and checking out the other airports in the vicinity. Be flexible. A low fare may well exclude baggage, seat selection and changes, so be sure to check the full price.',
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book!',
  body: `Call ${site.phone} for your Presidents Day group flight quote. Visit https://travelogroup.com/ to discuss your travel requirements and request a group travel quotation.`,
};

const tips = [
  'Set a realistic budget and prioritise your group’s travel needs.',
  'Compare direct flights, baggage allowances, arrival times and ticket flexibility.',
  'Check fare alerts and verify offers before booking.',
  'Review refund, cancellation and missed connection policies.',
  'Allow enough time between arrival and planned activities.',
  'Check winter weather and local travel conditions.',
  'Confirm payment deadlines and ticket change rules.',
  'Share booking references, itineraries and airline contact details with all travellers.',
];

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_p+p]:mt-4 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const ideas = [
  ['Washington, DC', 'History and museums', 'Check attraction hours and winter weather'],
  ['New York City', 'Shows, food and city visits', 'Allow time for airport transfers'],
  ['Orlando, Florida', 'Theme parks and family breaks', 'Compare park tickets and hotel location'],
  ['Chicago, Illinois', 'Food, architecture and museums', 'Pack for cold February conditions'],
  ['Las Vegas, Nevada', 'Shows and group celebrations', 'Check resort fees and event dates'],
  ['Denver, Colorado', 'Mountain scenery and outdoor plans', 'Check road and weather conditions'],
];

const faqs = [
  ['1. When is Presidents’ Day in 2027?', 'It’s celebrated on Monday 15th February 2027. Washington’s Birthday is the official federal holiday.'],
  ['2. Do airlines run any Presidents Day sales?', 'Some airlines or booking sites may be running promotions, but that in no way guarantees a sale. The offers will almost certainly be subject to route, date and fare conditions.'],
  ['3. Are group bookings cheaper for the holiday weekend?', 'Not necessarily. Get a group rate and then compare the individual rates (including the change and payment deadlines as well as baggage).'],
  ['4. How do I go about finding a last minute flight at a reasonable price?', 'Have a good look at the local airports and dates, the service charges and all the various departure times. Take a close look at the baggage and cancellation policies before you book.'],
];

export default function PresidentsDayGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Presidents Day travel guide</p>
            <h2 className={`${H2} mt-4`}>Where can you go for Presidents Day weekend?</h2>
            <p className="mt-6">
              Choose your destination based on where you’re starting from, how much time you have and what you’re
              interested in. The following are a few Presidents Day trip ideas:
            </p>
            <div className="mt-6 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-white text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Destination idea</th>
                    <th scope="col" className={CELL}>Suitable for</th>
                    <th scope="col" className={CELL}>What to consider</th>
                  </tr>
                </thead>
                <tbody>
                  {ideas.map(([place, fit, note]) => (
                    <tr key={place}>
                      <td className={CELL}>{place}</td>
                      <td className={CELL}>{fit}</td>
                      <td className={CELL}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6">
              These are just ideas, not necessarily the low-fare destinations. You’ll need to compare the available
              travel deals for your dates before you commit to any particular place.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>How to Find Presidents Day Flight Offers</h2>
            <p className="mt-6">
              Airlines don’t always have a Presidents Day sale. Promos may be restricted to certain routes, dates or
              fare types. When looking for airfare deals, it’s a good idea to check the airline websites as well as the
              various booking sites and to read the fare rules very carefully.
            </p>
            <p>
              Before making any decision, it’s a smart choice to compare prices and check out departure times. Nearby
              airports, connecting flights or a Tuesday return may give you more options. Doing these checks could well
              lead you to some useful weekend flight deals.
            </p>
            <p>
              For the discounted Presidents Day flights, check whether the fare includes carry-on bags, checked baggage
              and seat selection. Always look at the total checkout price, not just the advertised price.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Planning Presidents Day Group Weekend Deals</h2>
            <p className="mt-6">
              Travelling with friends, family or colleagues requires coordination. For the Presidents Day group weekend
              deals, you’ll need to confirm the number of passengers, the dates and the departure airport. When you’re
              arranging group flights for the Presidents Day weekend, you need to make sure that everyone can travel
              together.
            </p>
            <p>
              When you’re booking group flights for Presidents Day, please provide the route, preferred times and cabin
              requirements. Group fares may have separate payment deadlines, name rules and change conditions. They are
              not necessarily more affordable than individual tickets, so you need to look at the total cost before you
              accept any offer.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Compare the Full Cost Before Booking</h2>
            <p className="mt-6">
              A headline fare is only one element of your overall budget. You’ve got to add on baggage, seat selection,
              airport parking, transfers and accommodation before you can really judge whether an offer is worth it.
              That’s why it’s so important when you’re comparing Presidents Day weekend trip deals or planning your
              Presidents Day weekend getaways.
            </p>
            <p>
              If you’re after last-minute Presidents Day travel deals, then check the nearby airports and alternative
              times, but don’t assume that the Presidents Day flights will be on offer at a discount.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Are last-minute deals still possible?</h2>
            <p className="mt-6">
              Last-minute Presidents Day travel deals can pop up as the airlines are adjusting their prices and
              releasing seats, but the availability is all over the place. You could end up with fewer flight times, a
              higher fare or even a split itinerary.
            </p>
            <p>
              If you’ve got your dates locked in, then booking as early as possible will generally give you the most
              options. Flexible travellers can of course compare dates and airports in the vicinity.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Tips for Booking Holiday Travel</h2>
            <ul className="mt-6">
              {tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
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
            <h2 className={`${H2} mt-4`}>Plan Your Presidents Day Weekend Trip</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              A good break starts with realistic dates and a budget. Have a look at the various Presidents Day weekend
              break packages and check the prices out before you make any commitment. For a city break or a family break,
              Travelogroup can help you to look at your flight options.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Just give us your point of departure, point of arrival, dates and number of passengers. Check the quote and
              the terms out before you sign. Select the flight that is right for your group, your schedule and your
              budget.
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

PresidentsDayGuide.hero = hero;
PresidentsDayGuide.whoWeHelp = whoWeHelp;
PresidentsDayGuide.cta = cta;
PresidentsDayGuide.metaDescription =
  'Presidents Day 2027 travel deals, group flights and weekend break ideas. Compare the best fares, book hassle-free and get your holiday organised.';
