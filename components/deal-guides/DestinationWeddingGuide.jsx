import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Wedding travel',
  title: 'Destination Wedding Deals: Bring Your Guests Together',
  body: 'Your wedding destination is now chosen. Let’s now look at getting your guests there. A destination wedding will, of course, bring guests from all over. Some will arrive early for the celebrations and family time. Travelogroup helps to organise group flight enquiries for wedding parties. Just let us know your destination, travel dates, and passenger requirements.',
};

// Replaces the "The details / How it works / Booking tips" block under the banner.
const whoWeHelp = {
  label: 'Why book group flights for your wedding',
  heading: 'Destination Wedding Travel at a Glance',
  facts: [
    ['Travel purpose', 'Weddings, family celebrations, and guest gatherings'],
    ['Departure options', 'Multiple cities, depending on flight availability'],
    ['Travel arrangements', 'Group airfare enquiries and booking assistance'],
    ['Popular destinations', 'Beach resorts, island venues, and historic cities'],
    ['Additional services', 'Accommodation, transfers, and other travel requests'],
    ['Group size', 'Group enquiries normally start at 10. Airline eligibility and conditions will vary.'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book your wedding group flights?',
  body: `Call ${site.phone} for your wedding group flight quote. Just let us know your wedding destination and preferred travel dates and we’ll sort the flights for your guests.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const fareRows = [
  ['Bought separately by each passenger.', 'Enquiry based on number of passengers and itinerary.'],
  ['Fares are subject to availability and conditions.', 'Quotes are subject to dates, routes and availability.'],
];

const audiences = [
  ['Wedding Couples', 'Flight arrangements for guests attending destination ceremonies.'],
  ['Family Celebrations', 'Co-ordinated travel for relatives joining in for the wedding festivities.'],
  ['Bridal and Groom Parties', 'Group flight enquiries for wedding party members.'],
  ['Wedding Guests', 'Travel assistance for friends arriving from different cities.'],
  ['International Wedding Groups', 'Flight enquiries for guests travelling across countries.'],
];

const faqs = [
  ['1. How many passengers qualify for wedding group flights?', 'Group enquiries typically start at 10 passengers. Airline requirements will vary depending on the itinerary.'],
  ['2. Can guests travel from different departure cities?', 'Yes, different departure cities could be considered. The right arrangement would depend on the available flight options.'],
  ['3. Are group flight discounts for weddings guaranteed?', 'No, the discounts depend on availability and airline conditions. The quote will vary depending on the route and dates.'],
  ['4. Can guests have different return dates?', 'Different return dates may be possible. This depends on the itinerary and booking conditions.'],
  ['5. Can we request all inclusive destination wedding packages?', 'Travelogroup can look at further travel arrangements. The package inclusions will be dependent on the services you have selected.'],
  ['6. When should we request wedding group flight quotations?', 'Start as soon as your destination and dates are confirmed. Early planning gives you more time.'],
];

export default function DestinationWeddingGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Wedding travel guide</p>
            <h2 className={`${H2} mt-4`}>Group Flights for Destination Weddings</h2>
            <p className="mt-6">
              A destination wedding brings everyone together in one place. Getting guests there requires a little extra
              planning.
            </p>
            <p>
              Your family is likely to be coming in from a number of different cities. Friends may well be on connecting
              flights or have quite different return dates.
            </p>
            <p>
              Travelogroup helps coordinate group flight enquiries for weddings. We review your dates, routes, and
              passenger numbers.
            </p>
            <p>
              Whether you’re planning a beach ceremony or a city celebration, we can help you explore flight options.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Coordinating Guest Arrivals and Wedding Events</h2>
            <p className="mt-6">
              Weddings generally get off to a running start with the welcome dinner or the pre-wedding function.
            </p>
            <p>
              Consider the ceremony date when you’re looking at your arrival flights. Allow plenty of time for airport
              transfers and hotel check-ins.
            </p>
            <p>
              A delayed arrival could affect the wedding plans. Planning appropriate arrival windows is a key way to
              minimise last-minute confusion.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Finding the Right Fare for Your Wedding Group</h2>
            <p className="mt-6">
              Booking everyone individually can make coordination difficult. You’ll end up with different people having
              different payment due dates.
            </p>
            <p>
              A group enquiry brings your requirements into one discussion and enables organisers to review the
              available flight options.
            </p>
            <div className="mt-6 max-w-[860px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-paper text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Individual Tickets</th>
                    <th scope="col" className={CELL}>Group Booking</th>
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map(([individual, group]) => (
                    <tr key={individual}>
                      <td className={CELL}>{individual}</td>
                      <td className={CELL}>{group}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6">
              With a group booking, the applicable terms and conditions are all provided prior to confirmation.
            </p>
            <p>
              Group flight discounts for weddings aren’t necessarily available. The actual quote will be subject to
              airline availability and booking terms.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Choosing Flights Around Your Wedding Schedule</h2>
            <p className="mt-6">
              Your wedding itinerary should be the guide to flight selection. Guests may have different requirements in
              terms of arrival and departure arrangements.
            </p>
            <p>
              Some relatives may stay on a bit after the celebrations, others may be back home straight after the
              wedding.
            </p>
            <p>
              Discuss these with your group flight enquiry. Suitable arrangements will vary from airline to airline and
              will depend on the circumstances of your itinerary.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Wedding Travel Beyond the Airfare</h2>
            <p className="mt-6">
              Wedding guests may need more than just the flight tickets. Accommodation, transfers and local transport
              can all be an issue.
            </p>
            <p>
              Wedding holiday packages can include additional travel services. The package will depend on your selected
              destination and requirements.
            </p>
            <p>
              Travelogroup can look at these arrangements in conjunction with the flight enquiries. Prices and
              inclusions will vary according to the services selected.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Additional Travel Services for Your Journey</h2>
            <div className="mt-8 space-y-8">
              <div>
                <h3>Wedding Travel Flight Deals</h3>
                <p>
                  Wedding travel flight deals depend on your route. Dates, passenger numbers, and availability affect
                  quotations.
                </p>
                <p>
                  Just let us know where your wedding is and where you’re departing from and we can look at appropriate
                  group airfare options.
                </p>
              </div>
              <div>
                <h3>Destination Wedding Flight Offer</h3>
                <p>
                  A destination wedding flight offer may vary by itinerary. The offer is subject to airline conditions
                  and availability. Airline conditions and available seats determine the quotation.
                </p>
                <p>
                  Get in touch with Travelogroup to discuss your travel requirements, as they can advise you on the
                  available booking options.
                </p>
              </div>
              <div>
                <h3>Cancellation and Refund Support</h3>
                <p>
                  Wedding plans can change for a multitude of reasons, and we fully appreciate the difficulties of group
                  travel. We understand the need for careful management of group travel.
                </p>
                <p>
                  Travelogroup can help with cancellation queries and refund requests. Approval of any refund remains
                  subject to the airline’s own refund rules.
                </p>
                <p>
                  Cancellation charges and refundable amounts may also differ. The airline’s conditions and group
                  contract will apply.
                </p>
                <p>
                  Refunds cannot be guaranteed prior to airline approval. We can assist you in understanding the
                  relevant process.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Who we help</p>
            <h2 className={`${H2} mt-4`}>Group Travel for Different Wedding Occasions</h2>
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
            <h2 className={`${H2} mt-4`}>Plan Your Destination Wedding Travel</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Your wedding will be a day when family and friends come together. Their journey too deserves some
              thoughtful planning.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Just let us know where you’re going, your travel dates and departure cities. How many passengers are you
              expecting? Do you have a return requirement?
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Travelogroup can help you to look at suitable group flight options. We’ll be with you right through your
              wedding travel enquiry.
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

DestinationWeddingGuide.hero = hero;
DestinationWeddingGuide.whoWeHelp = whoWeHelp;
DestinationWeddingGuide.cta = cta;
DestinationWeddingGuide.metaDescription =
  'Explore all inclusive destination wedding packages, group flight discounts, and wedding travel deals. Coordinate guest flights and request your quotation.';
