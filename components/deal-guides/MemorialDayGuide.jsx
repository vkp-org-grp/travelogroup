import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Memorial Day Travel',
  title: 'Memorial Day Flight Deals: Plan Your Group Journey with Travelogroup',
  body: 'Memorial Day weekend is a good opportunity for a lot of people to take a break, visit the family or go to an event. Memorial Day Flight Deals through Travelogroup can help you look at what’s available. Whether you’re putting on a family reunion, a wedding, a sports tournament or just a get-together for friends, share your travel details as early as possible.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Why book group flights for Memorial Day',
  heading: 'Memorial Day Group Travel at a Glance',
  facts: [
    ['Travel purpose', 'Family holidays, reunions, weddings and sports events'],
    ['Travel period', 'Memorial Day weekend in May'],
    ['Departure options', 'Multiple cities, depending on flight availability'],
    ['Travel arrangements', 'Group airfare enquiries and booking assistance'],
    ['Popular trips', 'Weekend getaways, family visits and vacation destinations'],
    ['Group size', 'Group enquiries generally start at 10 passengers, subject to airline eligibility and conditions'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to plan your Memorial Day group trip?',
  body: `Get in touch with Travelogroup to talk about group flights for Memorial Day and compare the best fare options before you make any decision. Call ${site.phone} or visit https://travelogroup.com/ to request a group travel quote. All fares and seats are subject to airline availability and confirmation.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  ['Compare your departure days.', 'Friday and Sunday are going to be busy travel days. If you can, check out a Saturday or an earlier departure.'],
  ['Confirm baggage requirements:', 'sports teams in particular should check the rules around equipment and oversized baggage before selecting a fare.'],
  ['Coordinate the passenger details:', 'make sure names and travel details are correct and get them in by the deadline set in the group offer.'],
  ['Review the full price:', 'include baggage, seat selection and any other charges when you’re comparing airfare deals.'],
  ['Check the return arrangements:', 'make sure people have sufficient time to get to the airport and do their check-in.'],
];

const compareRows = [
  ['Travel dates and times', 'Busy periods may have fewer seats'],
  ['Baggage allowance', 'Equipment and family luggage affect cost'],
  ['Connections', 'Longer journeys can complicate group coordination'],
  ['Payment deadlines', 'Groups may have separate payment terms'],
  ['Changes and cancellations', 'Rules vary by fare and airline'],
];

const audiences = [
  ['Family Reunions', 'Coordinate flights for relatives travelling from different cities to celebrate together.'],
  ['Wedding Groups', 'Arrange group flight enquiries for guests attending wedding celebrations over the long weekend.'],
  ['Sports Teams', 'Explore group travel arrangements for players, coaches and supporters attending tournaments or sporting events.'],
  ['Friends and Holiday Groups', 'Plan a weekend getaway with friends and review suitable flight options for your group.'],
  ['Corporate and Event Groups', 'Coordinate travel for colleagues and attendees participating in Memorial Day events.'],
];

const faqs = [
  ['1. When should I be asking for the Memorial Day group flights?', 'Start as soon as your dates and passenger numbers are known. Early enquiries give you more time to compare the options (though of course availability and fares are subject to change).'],
  ['2. Can I get a group booking for 10 or more passengers?', 'Yes, you can have a group flight booked for 10 or more passengers by simply providing us with your route, dates and number of passengers. Group eligibility and conditions will be subject to the airline’s group rules.'],
  ['3. Are Memorial Day fares always discounted?', 'No. Memorial Day flight deals will vary from route to route, from day to day and from airline to airline. You should always check the full fare and restrictions rather than expecting a discount.'],
  ['4. What information is required in order to put together a group quotation?', 'Give us the departure and arrival cities, travel dates, number of passengers, type of trip and baggage requirements. Names and payment details may be required at a later stage under the offer’s deadlines.'],
];

export default function MemorialDayGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Memorial Day travel guide</p>
            <h2 className={`${H2} mt-4`}>The Details: Memorial Day Group Travel</h2>
            <p className="mt-6">
              Memorial Day is on the last Monday in May. It’s generally regarded as the unofficial start of summer and as
              such can see demand for flights to various destinations spike. Memorial Day weekend flight deals will vary
              from route to route, depending on the dates you’re travelling, the number of seats remaining and the fare
              rules. There is no one single discount that will apply to all journeys.
            </p>
            <p>Travelogroup can assist by reviewing requests for group flights for Memorial Day.</p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>How It Works</h2>
            <p className="mt-6">
              Start off by telling us about your trip. Where are you going and where are you coming from? What dates would
              you like to travel? How many passengers? Is it a one-way or return journey? Do you have any children? Any
              special baggage requirements?
            </p>
            <p>
              A specialist can look at the appropriate flights and explain the fare, the payment cut-off and the terms of
              the ticket. Quotes are subject to airline availability and confirmation.
            </p>
            <p>
              Before you accept an offer, find out whether the fare quoted is for every passenger and whether the group
              has to be on the same flights. Some airlines will require a deposit or full payment by a certain date. Find
              out how long the quote is valid for, whether you can change passenger names and what happens if the group
              size changes. Keep a copy of the written terms and the payment receipts. This is particularly useful when
              you’re having several households pay or when you’re putting together a team with different baggage
              requirements. Always keep a written copy of the fare and the booking conditions.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Booking Tips for the Holiday Weekend</h2>
            <p className="mt-6">Consider these points before you book:</p>
            <ul className="mt-4">
              {tips.map(([k, v]) => (
                <li key={k}>
                  <strong className="text-navy">{k}</strong> {v}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              These steps will help you evaluate group flight deals without necessarily just going for the lowest
              advertised price.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Additional Travel Services for Your Journey</h2>
          </Reveal>

          <Reveal className="mt-8">
            <h3>Check Memorial Day Flight Options for Your Route</h3>
            <p>
              Fare availability varies by destination and date. Travelogroup can help you compare Memorial Day airline
              deals, flight schedules and the relevant booking conditions.
            </p>
            <div className="mt-6 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-paper text-navy">
                  <tr>
                    <th scope="col" className={CELL}>What to compare</th>
                    <th scope="col" className={CELL}>Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map(([what, why]) => (
                    <tr key={what}>
                      <td className={CELL}>{what}</td>
                      <td className={CELL}>{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6">
              If you’re looking at a family break, ask whether family group flight discounts or any other appropriate
              fares are available. There’s no guarantee of any discount, and it will depend on the airline’s offer and
              the specifics of your group itinerary.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Special Occasion Group Travel: Plan and Book with Ease</h3>
            <p>Weddings, reunions, graduations and sports events can all involve people coming in from various cities.</p>
            <p>
              For a group flight booking (10 or more), you’ll need to provide the expected headcount and route as far in
              advance as possible. Group terms will be different to individual ticket terms. The offer will need to state
              for how long the fare is held, when payment is due, when the passenger names are required and whether
              changes are allowed.
            </p>
            <p>
              If you’re looking to book group airline tickets for Memorial Day weekend, compare the group rate against
              individual fares (including baggage).
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Plan a Memorial Day Vacation</h3>
            <p>
              When you’re looking at Memorial Day package deals, check what’s included. The flights, hotel, transfers and
              activities may be priced separately depending on the supplier.
            </p>
            <p>
              Travelogroup can help you with your vacation flights. For vacation tours you can check the itinerary and
              the cancellation terms. You can compare the cost of family vacation airfare with the total cost of the trip
              and the available travel deals, holiday travel deals and airfare discounts.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
            <h2 className={`${H2} mt-4`}>Group Travel for Different Memorial Day Occasions</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
            <h2 className={`${H2} mt-4`}>Make Your Group Journey Easier</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Working with a group travel specialist will make it far easier to look at the flights that are available
              and to understand the booking process.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Travelogroup can have a look at your route, your dates and your passenger requirements. Inquire about
              Memorial Day weekend flight deals for your route of choice.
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

MemorialDayGuide.hero = hero;
MemorialDayGuide.whoWeHelp = whoWeHelp;
MemorialDayGuide.cta = cta;
MemorialDayGuide.metaDescription =
  'Find Memorial Day weekend flight deals with Travelogroup. Compare group fares, plan your holiday travel and request flight options for your group.';
