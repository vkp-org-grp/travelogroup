import { Reveal } from '@/components/Motion';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  title: 'Presidents’ Day 2027 Travel Deals: Plan a Long Weekend Away',
  body: 'A long weekend is the time to either visit the family or go somewhere new. Presidents’ Day is being observed on Monday 15th February 2027 (a three-day holiday). If you’re looking at the best Presidents Day 2027 travel deals, then you’ll want to look at the dates of your trip, the destination and your budget. Fares will vary with demand, and not every airline will be running a holiday sale. Travelogroup can assist you with reviewing your flight options and will then arrange the enquiry on your behalf.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Long weekend',
  heading: 'What makes a Presidents Day weekend a good time to travel?',
  paragraphs: [
    'The holiday enables you to take a short break without using up a whole lot of leave days. A Presidents Day weekend getaway could be a family visit, a city break, a beach trip or an outdoor adventure.',
    'Flights and hotels can get very busy. It’s worth looking at flight deals in February early and checking out the other airports in the vicinity. Be flexible. A low fare may well exclude baggage, seat selection and changes, so be sure to check the full price.',
  ],
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_p+p]:mt-4';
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
  ['1. What’s Presidents Day in 2027?', 'It’s celebrated on Monday 15th February 2027. Washington’s Birthday is the official federal holiday.'],
  ['2. Do airlines run any Presidents Day sales?', 'Some airlines or booking sites may be running promotions, but that in no way guarantees a sale. The offers will almost certainly be subject to route, date and fare conditions.'],
  ['3. Are group bookings cheaper for the holiday weekend?', 'Not necessarily. Request a group rate and then compare the individual rates (including change and payment deadlines as well as baggage).'],
  ['4. How do I go about finding a last minute flight at a reasonable price?', 'Check out the local airports and dates, the service charges and all the various departure times. Have a good look at the baggage and cancellation policies prior to booking.'],
];

export default function PresidentsDayGuide() {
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

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <p className="eyebrow">Group travel guide</p>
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

          <Reveal className="mt-14">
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

          <Reveal className="mt-14">
            <h2 className={H2}>Compare the Full Cost Before Booking</h2>
            <p className="mt-6">
              A headline fare is only one element of your overall budget. You’ve got to add on baggage, seat selection,
              airport parking, transfers and accommodation before you can really judge whether an offer is worth it.
              That’s why it’s so important when you’re comparing Presidents Day weekend trip deals or planning your
              Presidents Day weekend getaways.
            </p>
            <p>
              If you’re after last-minute Presidents Day travel deals, then check the nearby airports and alternative
              times, but don’t assume that the Presidents Day flights will be on offer at a discount. For group flights
              for the Presidents Day weekend, make sure that everyone in the group can go on the same flight before you
              pay.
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
              higher fare or even a split itinerary. If you’ve got your dates locked in, then booking as early as
              possible will generally give you the most options.
            </p>
            <p>
              Flexible travellers can of course compare dates and airports in the vicinity. You can include hotel rates
              and ground transport in your search (a cheap flight may well require a very expensive transfer).
            </p>
          </Reveal>

          <Reveal className="mt-14">
            <h2 className={H2}>Tips for Booking Holiday Travel</h2>
            <p className="mt-6">
              Set a budget and work out what’s most important to you: are you going to prioritise direct flights, the
              cost of your bags, your arrival time, or are you going to be happy with a flexible ticket? Fare alerts can
              be useful in this regard, but you need to check the actual offer on the seller’s booking page. Always read
              the refund, change and missed connection rules.
            </p>
            <p>
              To book a weekend tour you’ll need to schedule your time in between arrival and the various activities.
              Some itineraries may be affected by winter weather conditions. If you’re doing MLK weekend trips in
              January, it’s best to check each date individually if you want to compare them.
            </p>
            <p>
              Ask whether the fare is refundable, whether there are any changes and when the payments will be due prior
              to booking. Keep the confirmation numbers together, pass on the itinerary to each traveller and save the
              airline’s contact details for travel day in advance.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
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

      <section className="bg-paper py-20">
        <div className="wrap max-w-[700px] text-center">
          <Reveal>
            <h2 className={H2}>Plan Your Presidents Day Weekend Trip</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              A good break starts with realistic dates and a budget. Look at the various Presidents Day weekend break
              packages and check the prices before you commit. For a city break or a family break, Travelogroup can help
              you to look at your flight options.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Share your departure city, point of arrival, dates and number of passengers. Cross-check the quote and the
              terms before you sign. Choose the flight that works for your group, your schedule and your budget.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

PresidentsDayGuide.hero = hero;
PresidentsDayGuide.whoWeHelp = whoWeHelp;
PresidentsDayGuide.metaDescription =
  'Presidents Day 2027 travel deals, group flights and weekend break ideas. Compare the best fares, book hassle-free and get your holiday organised.';
