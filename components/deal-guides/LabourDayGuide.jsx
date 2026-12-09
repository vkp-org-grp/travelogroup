import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Labour Day Travel',
  title: 'Make the Most of Labour Day Weekend with Group Flight Options',
  body: 'Labour Day weekend is the perfect time to either visit family or to travel with your colleagues and friends. If you’re planning Labour Day weekend travel, you’ll need to work out where everyone is going and when. Travelogroup can help you with the review of flight options and the booking of those flights. A Labour Day weekend break is perfect for family getaways, company trips and short holidays.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'The details',
  heading: 'The Details: Labour Day Group Travel',
  paragraphs: [
    'Labour Day in the US is the first Monday in September, and it’s a long weekend all about domestic travel and family get-togethers. There can be a spike in demand on certain routes which will then see the fares and seat availability change.',
    'Labour Day group flights could be perfect for families, friends, any kind of group and corporate teams. Of course it all depends on the airline, the route, the number of people and the market.',
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to plan your Labour Day trip?',
  body: `For long weekend travel, family visits or company outings, share your route, dates and number of passengers with Travelogroup to discuss group airfares for Labour Day. Call ${site.phone} or visit https://travelogroup.com/ to request a quote. All fares and seats are subject to airline availability, fare rules and confirmation.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  ['Start early:', 'get the options once the dates and number of passengers are known.'],
  ['Compare travel days:', 'Friday and Monday can be very busy. Check Saturday departures or Tuesday returns if your schedule permits.'],
  ['Confirm baggage:', 'sports equipment, musical instruments and any additional luggage will be subject to separate charges.'],
  ['Keep the details together:', 'use one organiser to collate the passenger names and share the booking updates.'],
  ['Read the terms:', 'check payment deadlines, name changes, cancellation and refund rules before you pay.'],
];

const compareRows = [
  ['Departure and return dates', 'Demand can differ across the weekend'],
  ['Flight timings', 'Helps the group arrive together'],
  ['Baggage allowance', 'Extra items may add to the cost'],
  ['Connections', 'Longer transfers affect the schedule'],
  ['Payment deadlines', 'Group offers may have specific due dates'],
  ['Change and cancellation rules', 'Conditions differ by fare and airline'],
];

const faqs = [
  ['1. When is Labour Day in the US?', 'It’s the first Monday in September. The date varies from year to year, so you’ll need to check the calendar if you’re planning a trip.'],
  ['2. Can I get group flights for Labour Day?', 'Yes. Send over the route, dates and number of passengers. The airline’s rules will dictate the minimum group size and the various booking options available.'],
  ['3. Are Labour Day fares guaranteed?', 'No. Fares are dependent on demand, route and seat availability. Always compare the full fare quotation and check the terms and conditions before you book.'],
  ['4. What information do we need to provide to get group airline tickets for Labour Day?', 'Give departure and arrival cities, travel dates, number of passengers, type of trip and baggage. Names and payment will be required by the deadlines set in the offer.'],
];

export default function LabourDayGuide({ lead, sidebar }) {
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
            <h2 className={H2}>How It Works</h2>
            <p className="mt-6">
              Just let us know your point of departure, point of arrival, dates and number of passengers. Also tell us your
              type of travel, preferred times, cabin and any baggage requirements.
            </p>
            <p>
              A Travelogroup specialist can look at the request. The quote will have the fare details, the payment
              deadlines, the name rules and the change and cancellation rules. A request won’t hold seats until it’s
              confirmed.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Booking Tips for the Holiday Weekend</h2>
            <p className="mt-6">A few checks can make planning easier:</p>
            <ul className="mt-4">
              {tips.map(([k, v]) => (
                <li key={k}>
                  <strong className="text-navy">{k}</strong> {v}
                </li>
              ))}
            </ul>
            <p className="mt-4">Use these steps to compare Labour Day weekend flight deals and other weekend flight deals.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Check This Deal for Your Route</h2>
            <p className="mt-6">
              Prices will vary by route, airline and date. Get a quote for your itinerary, and you can compare the total
              (including baggage, seat selection and service charges).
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
              If dates are flexible, then compare the cost of flying into the various nearby airports and the cost of
              ground transport.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Special Occasion Group Travel: Plan and Book with Ease</h2>
            <p className="mt-6">
              A holiday weekend is ideal for family reunions, weddings, sporting events and company functions. Labour Day
              group trips can bring in people from a number of cities, so a shared itinerary can be of benefit.
            </p>
            <p>
              For group airfare on Labour Day, provide the number of passengers and state whether all of them have to share
              flights. The offers may contain minimums, deposits, ticketing deadlines and name change rules. All of these
              must be in writing.
            </p>
            <p>
              If you’re looking at booking group flights for Labour Day, compare the group quote against individual
              tickets. A group fare is not necessarily the cheaper option; you need to compare the full price and the full
              terms.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Consider Labour Day Vacation Packages</h2>
            <p className="mt-6">
              Some people will prefer to go with a package that includes flights and accommodation or flights and
              activities. Labour Day vacation packages will vary from provider to provider. You’ll need to check whether
              the hotels, transfers, meals and sightseeing are included or are to be purchased separately.
            </p>
            <p>
              When you’re booking flights for families, be mindful of arrival times, baggage and the location of the hotel.
              If you’re booking for a group of 10 or more, then make sure that compatible dates are available.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Before You Confirm the Booking</h2>
            <p className="mt-6">
              Ask the specialist if the fare is guaranteed for groups or is subject to a Labour Day fare review. Find out
              how long the quote is open for and whether the deposit is refundable. If one traveller drops out, the price
              for the remainder may be different under the airline’s rules. Keep the organiser’s contact details and
              booking reference in one place. When looking at group airline tickets for Labour Day, be sure to check that
              all passengers are on the same flight and that separate tickets don’t result in different check-in or
              baggage arrangements. Check all the details before you pay.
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
            <h2 className={`${H2} mt-4`}>Make Your Group Journey Easier</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Group planning takes a long time when you’ve got different budgets and different schedules. Travelogroup can
              look at the vacation flights and the booking options. You can compare the weekend airfare and the Labour Day
              airfare discounts against the full itinerary.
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

LabourDayGuide.hero = hero;
LabourDayGuide.whoWeHelp = whoWeHelp;
LabourDayGuide.cta = cta;
LabourDayGuide.metaDescription =
  'Labour Day group flights with Travelogroup. Compare group fares, plan your long weekend travel and request flight options for your Labour Day trip.';
