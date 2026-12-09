import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Group Travel to Japan',
  title: 'Tokyo Group Deals: Plan Your Group Flights to Japan',
  body: 'Arrange group airfare to Tokyo Narita and Haneda from the major US gateways. Whether it’s a school visit, a corporate trip, a family holiday or an organised tour, Travelogroup can help you to compare flight options and coordinate your travel.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Tokyo Group travels',
  heading: 'How It Works',
  paragraphs: [
    'Tokyo is a city that draws in school groups, business delegations, families and tour parties. International visitors will generally arrive via Narita or Haneda. Your point of departure, dates and group size will all be factors in determining the appropriate route and fare.',
    'With Tokyo Group Deals you can look at the flight options from the major US gateways (direct or with connections where available). A specialist can look at your requirements. Prices and terms will vary by airline and date. A quote is not a booking; tickets are issued only after confirmation by the airline and payment has been received.',
  ],
};

const metaDescription =
  'Tokyo Group Deals for group flights, group tickets and group travel packages. Compare Narita and Haneda routes with Travelogroup. Call us today.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const tips = [
  ['Book early:', 'spring cherry blossom season and the autumn are popular travel periods. Request group options well ahead.'],
  ['Check your airport:', 'confirm whether your flight arrives at Narita or Haneda before arranging transfers.'],
  ['Compare dates:', 'flexible departures and returns may provide more schedule and fare choices.'],
  ['Review inclusions:', 'check baggage, connections, cabin class and ticket conditions before choosing.'],
];

const compareRows = [
  ['Arrival airport', 'Narita or Haneda and onward transfer'],
  ['Flight schedule', 'Departure, arrival and connection times'],
  ['Ticket conditions', 'Baggage, changes and cancellation rules'],
  ['Group booking', 'Passenger names, payment dates and fare validity'],
];

const faqs = [
  ['1. Which airports do group flights use to get to Tokyo?', 'International groups normally arrive at Narita or Haneda. Check the airport on your ticket before you book any onward transport.'],
  ['2. When should we be asking for the Tokyo Group tickets?', 'Start early (especially if you’re travelling in spring or autumn). Early booking gives you more time to compare the options, though doesn’t necessarily lock you in to a particular fare.'],
  ['3. Can Travelogroup arrange Tokyo Group Travel Packages?', 'The team can go over your travel requirements and the various flight options available. You’ll need to confirm separately whether hotels, transfers and/or tours are included in any particular package.'],
  ['4. Are the Tokyo multi-day tour packages included with the group airfare?', 'Not necessarily. Always ask for a clear list of inclusions, exclusions, providers and terms before booking any additional services.'],
];

export default function TokyoGroupGuide({ lead, sidebar }) {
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
              <h2 className={H2}>Booking Tips</h2>
              <ul className="mt-6">
                {tips.map(([k, v]) => (
                  <li key={k}>
                    <strong className="text-navy">{k}</strong> {v}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Check This Deal for Your Route</h2>
              <p className="mt-6">
                Tokyo Group Deals are dependent on your departure city, dates, number of passengers and the availability of
                airline inventory. Please provide us with your details so that we can check the options available for your
                itinerary.
              </p>
              <a href={site.phoneHref} className="btn-gold mt-6 py-3 text-base">
                <Phone size={17} strokeWidth={2.5} />
                Call {site.phone}
              </a>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Special offer guide</p>
              <h2 className={`${H2} mt-4`}>Group Travel to Tokyo: Plan Your Flights and Explore Japan Together</h2>
              <p className="mt-6">
                Tokyo brings the class together for cultural visits, business meetings and holidays. Group flights involve
                the co-ordination of schedules, budgets and passenger details.
              </p>
              <p>
                Travelogroup can help with Tokyo Group flight bookings by comparing the routes and arranging the booking
                details. For Tokyo Group travel packages, just let us know your wider plans. Flights and land services can
                be with separate providers and will have separate costs, so be sure to check what is included in each quote.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Plan Your Group Reservation Early</h3>
              <p>
                Popular times of year and events can see demand go up. It’s worth enquiring early to compare airlines,
                schedules, connections and cabins as well as to gather all your passenger details prior to the payment
                cut-off dates.
              </p>
              <p>
                For Tokyo Group tickets, you need to provide a passenger estimate and confirm that everyone is travelling on
                the same dates. You also need to know how long the fare is held for and when the names are due. Group fares
                are not necessarily cheaper than individual tickets.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Consider Flexible Travel Dates</h3>
              <p>
                If possible, compare the departure and return dates. Flying out earlier and/or returning later may give you
                more options. Another US gateway may also be worth looking at.
              </p>
              <p>
                For a Tokyo Group Trip you’ll need to bear in mind arrival times as well as airfare. A late arrival can
                impact check-in and/or the activities. For Group Tours in Tokyo, you’ll want to match your flights to the
                meeting time and allow time for immigration, baggage and the city transfer.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Complete Travel Package</h3>
              <p>
                The lowest fare may not be for everyone. Check baggage, connections, airport changes, cabin class, seating
                and ticket conditions. Look out for any additional charges.
              </p>
              <div className="mt-6 max-w-[860px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Travel detail</th>
                      <th scope="col" className={CELL}>What your group should confirm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compareRows.map(([what, check]) => (
                      <tr key={what}>
                        <td className={CELL}>{what}</td>
                        <td className={CELL}>{check}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6">
                When looking at Tokyo trip packages, check whether the hotels, transfers, meals and sightseeing are
                included. The Tokyo multi-day tour packages will vary in terms of length and activities. Always check the
                inclusions and the cancellation terms. Airfare quotes will not necessarily include the tour and/or hotel.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Make Your Group Journey Easier</h2>
              <p className="mt-6">
                Group planning takes time. Travelogroup can assist school groups, companies, families and tour parties with
                flights. Just share your dates, departure city, arrival airport and number of passengers.
              </p>
              <p>
                For a Tokyo Group Trip you’ll need to arrange your Tokyo Group Flights and Tokyo Group tickets well in
                advance. If you’re looking at Group Tours in Tokyo then you should compare Tokyo Trip Packages with the
                flight schedule. Pick one organiser to collate the passenger names, dates, departure airports and budget and
                then share your timing constraints prior to requesting a quote.
              </p>
              <p>
                For Tokyo Group Deals, Tokyo Group Flights Booking or Tokyo Group Travel Packages, always go through the
                itinerary first before confirming. Ask for the written fare conditions and check the passenger names. Any
                local arrangements for your Group Tours in Tokyo must be confirmed separately.
              </p>
              <p>
                Planning a Tokyo group trip? Get a quote on the available flights. You can also look at Tokyo trip packages
                and Tokyo multi-day tour packages to see what’s included.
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
            <h2 className={`${H2} mt-4`}>Ready to book Tokyo group deals?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Speak to a group specialist to check the flight options and get a quote on your itinerary. Fares and
              availability are subject to airline confirmation.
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

TokyoGroupGuide.hero = hero;
TokyoGroupGuide.whoWeHelp = whoWeHelp;
TokyoGroupGuide.metaDescription = metaDescription;
