import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Easter Travel',
  title: 'Easter Flight Deals 2027: Plan Your Group Journey with Travelogroup',
  body: 'Easter weekend is all about the family, the church communities and more. It’s also a good time for a spring break. If you’re looking at Easter flight deals 2027, then you’ll want to start with your dates, number of passengers and destination. Western Easter Sunday is 28th March 2027 with Good Friday on the 26th. Travelogroup can help you with group flight options.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Why book group flights for Easter',
  heading: 'Easter Group Travel at a Glance',
  facts: [
    ['Travel purpose', 'Family gatherings, church trips and spring break holidays'],
    ['Travel period', 'Easter weekend, March 2027'],
    ['Departure options', 'Multiple cities, depending on flight availability'],
    ['Travel arrangements', 'Group airfare enquiries and booking assistance'],
    ['Popular trips', 'Family visits, religious gatherings and holiday destinations'],
    ['Additional requirements', 'Seating preferences, baggage and mobility assistance'],
    ['Group size', 'Group booking eligibility depends on airline requirements and itinerary conditions'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to plan your Easter group trip?',
  body: `Just let Travelogroup know your route, your dates and number of passengers and a specialist will look at the options for you. Call ${site.phone} or visit https://travelogroup.com/ to enquire about your group journey.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  ['Start early:', 'compare the dates before the school breaks and the church schedules are finalised.'],
  ['Check both ways:', 'look at the outbound and return flights individually.'],
  ['Ask about seating:', 'mention your seating requirements as early as possible, as requests depend very much on availability.'],
  ['List your baggage requirements:', 'instruments, pushchairs and sports equipment may be subject to different rules.'],
  ['Read the fare conditions:', 'payment, name, change and cancellation.'],
];

const compareRows = [
  ['Travel dates', 'Holiday demand differs by day'],
  ['Flight times', 'Helps everyone arrive when needed'],
  ['Baggage allowance', 'Extra items may cost more'],
  ['Connections', 'Longer transfers can affect group plans'],
  ['Payment terms', 'Group bookings may have set deadlines'],
  ['Cancellation rules', 'Refunds depend on fare conditions'],
];

const audiences = [
  ['Family Gatherings', 'Coordinate flights for relatives travelling from different cities to celebrate Easter together.'],
  ['Church Communities', 'Explore group flight arrangements for religious gatherings, church events and Easter celebrations.'],
  ['Spring Break Groups', 'Plan a holiday with friends or family and review suitable group airfare options.'],
  ['Friends and Holiday Groups', 'Organise a group getaway and compare available flights for your preferred destination.'],
  ['Family and Community Tours', 'Coordinate travel for larger groups attending Easter events, gatherings and holiday tours.'],
];

const faqs = [
  ['1. When is Easter in 2027?', 'Western Easter Sunday is 28th March 2027. Good Friday is the 26th and Easter Monday is the 29th. Some of the Orthodox churches will be celebrating Easter on a different day.'],
  ['2. When should I book my Easter group flights?', 'Once your date and passenger numbers are clear, you can start. Early enquiries, of course, give you more time to compare (the fares and seats will be different).'],
  ['3. Can a group ask to sit together?', 'You can request adjacent seats. Availability depends on aircraft configuration, fare conditions and when you make the request.'],
  ['4. Are group fares always a cheaper option than individual tickets?', 'No. Compare the full group quote with the individual fares (including baggage, payment deadlines, changes and cancellation conditions).'],
];

export default function EasterGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Easter travel guide</p>
            <h2 className={`${H2} mt-4`}>The Details: Easter Group Travel</h2>
            <p className="mt-6">
              Easter is all about the family get-togethers, the religious events and the school holidays. There can be a
              significant spike in demand on the routes to the major cities and the various holiday destinations. Easter
              holiday flight deals will of course vary depending on the route, the dates of travel, the airline’s
              inventory and the fare conditions. A deal on one route may well be totally inapplicable to another.
            </p>
            <p>Groups should look at it early if they’re all going to be coming together.</p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>How It Works</h2>
            <p className="mt-6">
              Just let us know your departure and arrival cities, preferred dates, number of passengers and whether you
              require a one-way or return. Let us know about any children, any mobility requirements, cabin preferences
              and any special baggage. A specialist will then be able to go into the quotation and booking terms.
            </p>
            <p>
              A request won’t confirm seat booking unless the airline or the booking provider actually confirms it. Check
              how long the quote is valid for and when to submit the passenger names and pay the amount.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Booking Tips for Easter Travel</h2>
            <p className="mt-6">Prepare for the journey by following a few practical steps:</p>
            <ul className="mt-4">
              {tips.map(([k, v]) => (
                <li key={k}>
                  <strong className="text-navy">{k}</strong> {v}
                </li>
              ))}
            </ul>
            <p className="mt-4">These steps will help you compare Easter airfares on their final cost.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Additional Travel Services for Your Journey</h2>
          </Reveal>

          <Reveal className="mt-8">
            <h3>Check This Deal for Your Route</h3>
            <p>
              Compare Easter group flight deals by route and date to see what each offer contains. A low fare could well
              be devoid of baggage, seat selection and flexible changes.
            </p>
            <p>
              Call with your route and dates so that a specialist can look at the options. Prices are liable to change,
              and no saving is guaranteed prior to final review. You must obtain the final price and terms in writing
              before you pay.
            </p>
            <div className="mt-6 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-paper text-navy">
                  <tr>
                    <th scope="col" className={CELL}>What to check</th>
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
              If dates are flexible, then it’s worth comparing across a range of nearby days and airports (allowing for
              ground transport).
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Special Occasion Group Travel: Plan and Book with Ease</h3>
            <p>Easter trips can be family get-togethers, church trips or spring breaks. One itinerary will cover all of that.</p>
            <p>
              For group airfare on Easter, we need the exact number of passengers and whether each one of them is willing
              to travel on the same flight or not. The offer may contain passenger minimums, name deadlines, deposit
              requirements and ticketing dates. Please request the written terms.
            </p>
            <p>
              If you’re looking at booking group airline tickets for the Easter weekend, then compare the group quote
              against individual fares. Compare the total (including baggage and service charges).
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>A Closer Look at Group Fare Options</h3>
            <p>
              Easter group weekend flight deals can be useful for relatives or friends travelling together. Group rates
              won’t necessarily be more affordable than individual tickets. You need to check whether the quote is for all
              passengers, which flights are included and for how long the price can be held.
            </p>
            <p>
              When you’re looking at Easter holiday flight deals, don’t just look at the price that’s advertised. Look at
              the full details of the fare to see whether it allows changes, whether you’re covered for a missed
              connection and whether baggage is included. That’s absolutely vital if you’ve got children in the group,
              older travellers or people coming in from different cities. A quote is essential for the organiser to be
              able to give you the full picture of the costs and the timescales.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Consider Flexible Dates and Destinations</h3>
            <p>
              If you can manage it, go ahead and check the dates of departure and the airports in the vicinity (including
              any associated transfer costs).
            </p>
            <p>
              For discounted Easter flights you can compare airfare offers, flight offers and airline deals. Be aware that
              airfare discounts may be subject to restrictions (i.e. only apply to certain dates or fare types). Choose
              the fare that is right for your group. Once you’ve checked the schedules and all the charges, you can then
              go on to compare the various flight options and low-cost airfares.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
            <h2 className={`${H2} mt-4`}>Group Travel for Different Easter Occasions</h2>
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
            <h2 className={`${H2} mt-4`}>Make Your Easter Group Journey Easier</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Organising a proper tour takes time. Travelogroup can assist you with your Easter weekend tours and flights.
              With vacation tours, you can check whether the hotels, transfers and activities are included.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Compare Easter weekend travel deals on the basis of total cost, timing and what the group actually needs.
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

EasterGuide.hero = hero;
EasterGuide.whoWeHelp = whoWeHelp;
EasterGuide.cta = cta;
EasterGuide.metaDescription =
  'Easter Weekend flight deals with Travelogroup. Compare group fares, check out the flight options and plan your family, church or spring break travel.';
