import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Columbus Day Travel',
  title: 'Your Columbus Day Travel Plans Start with the Right Group Flights',
  body: 'Columbus Day weekend is the ideal time to visit the family, take a short break or put together a trip with your colleagues. It’s a good time to look at the options for flying a group of people and to get a good understanding of the terms and conditions before you go ahead and book. With Travelogroup you can look at the flight options and the terms and conditions of the booking. Whether you’re putting together a family reunion, a company outing or a weekend break, booking group flights for Columbus Day can go a long way to keeping everyone’s travel sorted.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Why book group flights for Columbus Day',
  heading: 'Columbus Day Group Travel at a Glance',
  facts: [
    ['Travel purpose', 'Family visits, reunions, company outings and weekend holidays'],
    ['Travel period', 'Second Monday in October and the surrounding holiday weekend'],
    ['Departure options', 'Multiple cities, depending on flight availability'],
    ['Travel arrangements', 'Group airfare enquiries and booking assistance'],
    ['Popular trips', 'Domestic getaways, family visits and October vacations'],
    ['Group size', 'Group booking eligibility depends on airline requirements and itinerary conditions'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to plan your Columbus Day group trip?',
  body: `Whether you are organizing a family visit, company outing or short holiday, Travelogroup can help you explore suitable flight arrangements. Call ${site.phone} or visit https://travelogroup.com/ to discuss your travel requirements and request a group flight quotation.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  ['Start early:', 'get your quotations in as soon as you’ve got your travel dates and your passenger numbers locked in.'],
  ['Compare travel days:', 'look at the Friday, Saturday and Monday departures to find a suitable timetable.'],
  ['Check the baggage rules:', 'make sure you know the allowances for each passenger (particularly if you’re traveling with kids or have extra baggage).'],
  ['Have passenger details to hand:', 'collect the names and other details required before the airline’s cut-off date.'],
  ['Review the fare conditions:', 'make sure you understand the payment, cancellation and name change rules prior to confirming.'],
];

const compareRows = [
  ['Departure dates', 'Different days may have different fares'],
  ['Flight timings', 'Helps coordinate everyone’s arrival'],
  ['Baggage allowance', 'Extra luggage may involve charges'],
  ['Connections', 'Longer transfers affect journey time'],
  ['Payment deadlines', 'Group bookings may have separate schedules'],
  ['Cancellation rules', 'Refund conditions vary by fare'],
];

const audiences = [
  ['Family Reunions', 'Coordinate flights for relatives travelling from different cities to spend the holiday together.'],
  ['Company Outings', 'Explore group travel arrangements for colleagues attending company events or planned getaways.'],
  ['Wedding Groups', 'Organise flight enquiries for family members and friends attending wedding celebrations over the holiday weekend.'],
  ['Friends and Holiday Groups', 'Plan a short October getaway with friends and review suitable group airfare options.'],
  ['Corporate and Event Groups', 'Coordinate travel for employees and attendees participating in conferences, gatherings and other events.'],
];

const faqs = [
  ['1. When is Columbus Day in the US?', 'Columbus Day is on the second Monday in October each year and is a federal holiday in the US.'],
  ['2. Can I organize group flights for Columbus Day?', 'Yes, you can submit your route, travel dates and number of passengers to request available group flight options. Eligibility is subject to airline conditions.'],
  ['3. Are the discounted Columbus Day flights guaranteed?', 'No. Fares are dependent on airline availability, route and dates of travel. Always compare the full price prior to booking.'],
  ['4. What information is required to provide a group flight quotation?', 'You need to provide the departure and arrival cities, preferred dates, number of passengers, type of journey and baggage requirements.'],
];

export default function ColumbusDayGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Columbus Day travel guide</p>
            <h2 className={`${H2} mt-4`}>The Details: Columbus Day Group Travel</h2>
            <p className="mt-6">
              Columbus Day is on the second Monday in October (in the US). It’s the reason for the October long weekend
              and provides a good opportunity for people to go on short domestic trips.
            </p>
            <p>
              Flight demand can go up around the holidays, particularly on the popular routes. Columbus Day group flight
              deals will vary depending on the dates of travel, the destination, the availability of the airline and the
              number of passengers.
            </p>
            <p>Travelogroup helps people out with group booking options for families, friends and organizations.</p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>How It Works</h2>
            <p className="mt-6">
              Start off by giving us your point of departure, point of arrival, preferred dates and number of passengers.
              Let us know whether you require a one-way or return journey. You can also let us know your preferred times
              of departure, cabin class and any baggage requirements you may have.
            </p>
            <p>
              A specialist can look at your inquiry and advise you on the fares available, the payment deadlines and the
              booking conditions. Be aware that a quotation in no way guarantees seats until the airline has actually
              confirmed the booking.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Booking Tips for the Holiday Weekend</h2>
            <p className="mt-6">A few simple checks can make your travel arrangements easier:</p>
            <ul className="mt-4">
              {tips.map(([k, v]) => (
                <li key={k}>
                  <strong className="text-navy">{k}</strong> {v}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              These steps will help you compare cheap Columbus Day flights with other flight options available.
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
            <h3>Check Columbus Day Flight Options for Your Route</h3>
            <p>
              Prices and availability will vary depending on the route you select and the dates you travel. When looking
              at Columbus Day airfare deals, it’s important to look beyond the advertised price of the ticket as baggage,
              seat selection and connecting flights will all have an effect on the actual cost.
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
              Ask about group airfare discounts and compare the full quotation against individual ticket prices prior to
              making up your mind.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Special Occasion Group Travel: Plan and Book with Ease</h3>
            <p>
              Columbus Day weekend is a handy time for family get-togethers, reunions, weddings and the like. It’s a lot
              easier to get everyone together on the move.
            </p>
            <p>
              When you’re booking group airline tickets for Columbus Day, you’ll need to provide the number of passengers
              and your preferred itinerary. Group bookings can have specific requirements relating to deposits, passenger
              names and the ticketing deadline.
            </p>
            <p>
              If you’re looking to book group flights for the Columbus Day weekend, be sure to review the full offer
              before you accept it. Group fares aren’t necessarily cheaper than individual tickets, so you need to look
              at the total cost and the applicable terms.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Explore Columbus Day Vacation Options</h3>
            <p>
              A long weekend doesn’t necessarily entail a full-blown holiday plan. Some people will just want to visit
              their family, and others will be looking for a change of scene.
            </p>
            <p>
              With Columbus Day vacation tours you can look at various holiday package options depending on your own
              interests and budget. They’ll be able to advise you on suitable flights and any other travel arrangements
              you may require.
            </p>
            <p>
              Families looking at family travel deals should also bear in mind the cost of hotel location, airport
              transfers and baggage. All of those can have a significant impact on the total cost of the holiday.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Compare Fares Before Confirming</h3>
            <p>
              Before you go ahead and take the discounted Columbus Day fares, be very careful to check the fare
              conditions. Some of the fares may be subject to date restrictions or route restrictions. Some may have
              restrictions on changes and cancellations.
            </p>
            <p>
              Also compare the Columbus Day airfare deals with the Columbus Day group flight deals to see which one works
              best for your group size. If your group has flexible dates, then you may be able to find some additional
              options at nearby airports.
            </p>
            <p>Remember to confirm in writing the final fare, the payment deadline and the passenger information requirements.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
            <h2 className={`${H2} mt-4`}>Group Travel for Different Columbus Day Occasions</h2>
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
              Travelogroup can help with queries relating to airfares for the Columbus Day weekend and will of course be
              able to provide you with a comparison of the various schedules available. If you’re traveling with family
              or with work colleagues, please provide us with the correct details so that the quotation we issue is in
              accordance with your actual requirements.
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

ColumbusDayGuide.hero = hero;
ColumbusDayGuide.whoWeHelp = whoWeHelp;
ColumbusDayGuide.cta = cta;
ColumbusDayGuide.metaDescription =
  'Check out Columbus Day group flight deals with Travelogroup. Compare group fares, find the right flight for you and plan your October holidays over the weekend.';
