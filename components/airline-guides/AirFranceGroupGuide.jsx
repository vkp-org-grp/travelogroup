import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Air France Group Booking – Plan Your Group Journey with Travelogroup',
  meta: [
    ['Alliance', 'SkyTeam'],
    ['Main hub', 'Paris-Charles de Gaulle Airport'],
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book Air France?',
  body: `Call ${site.phone} to submit your Air France group travel enquiry.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-2 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const requirements = [
  ['Group size', 'Expected number of passengers'],
  ['Departure city', 'Starting airport or location'],
  ['Destination', 'Final destination'],
  ['Travel dates', 'Departure and return dates'],
  ['Passenger details', 'Number of adults and children'],
  ['Cabin preference', 'Economy, Premium or Business'],
  ['Journey type', 'One-way, return or multi-city'],
];

const features = [
  ['International network', 'Its Paris hub connects passengers with destinations across several continents.'],
  ['Cabin options', 'Economy, Premium, Business and La Première are available on selected aircraft and routes.'],
  ['French hospitality', 'The airline brings elements of French culture into its onboard services.'],
  ['Long-haul connections', 'Its international network supports journeys between major global destinations.'],
  ['Partner airlines', 'Selected itineraries include connections with airlines such as KLM and Delta Airlines.'],
];

const steps = [
  ['Step 1: Submit your enquiry', 'Share your departure city, destination, preferred dates and total passenger count.'],
  ['Step 2: Explain your requirements', 'Mention preferred flight timings, cabin class, connecting flights and any special requirements.'],
  ['Step 3: Review the quotation', 'Compare the proposed fares, flight schedules, baggage conditions and payment deadlines.'],
  ['Step 4: Submit passenger information', 'Provide the required passenger details within the deadline mentioned in your booking offer.'],
  ['Step 5: Complete the payment', 'Follow the agreed payment schedule and obtain your booking confirmation and itinerary.'],
];

const faqs = [
  ['1. How many passengers are required for Air France group travel?', 'Air France generally accepts group requests for ten or more passengers travelling together. Requirements may vary depending on the departure market and itinerary.'],
  ['2. Can I request a quotation without providing passenger names?', 'Yes. You can generally begin with your route, travel dates and passenger count. Final names must be submitted within the deadline mentioned in the offer.'],
  ['3. Are Air France group fares cheaper than individual tickets?', 'Not necessarily. Group fares depend on availability, travel dates and booking conditions. Compare the complete quotation with individual fares before deciding.'],
  ['4. Can I cancel an Air France group reservation?', 'Cancellation depends on the confirmed fare conditions. Refunds require airline approval, and applicable cancellation charges may apply.'],
];

export default function AirFranceGroupGuide({ lead, sidebar }) {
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
            <p className="eyebrow">Group travel guide</p>
            <h2 className={`${H2} mt-4`}>Air France Group Booking – Plan Your Group Journey with Travelogroup</h2>
            <p className="mt-6">
              Organising flights for a large group takes more than finding seats on the same route. You need to
              coordinate travel dates, passenger details, budgets and payment deadlines while making sure everyone has a
              clear itinerary. An Air France group booking gives eligible groups an opportunity to request a group
              quotation instead of arranging every ticket separately.
            </p>
            <p>
              Whether you are planning a corporate event, student tour, family celebration or international holiday,
              Travelogroup can help you explore suitable flight arrangements and understand the booking conditions
              before confirming your journey.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Air France Group Reservations: Booking Requirements</h2>
            <p className="mt-6">
              Before requesting an Air France group reservations quotation, prepare the following information:
            </p>
            <div className="mt-6 max-w-[760px] overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead className="bg-white text-navy">
                  <tr>
                    <th scope="col" className={CELL}>Booking requirement</th>
                    <th scope="col" className={CELL}>Details to provide</th>
                  </tr>
                </thead>
                <tbody>
                  {requirements.map(([k, v]) => (
                    <tr key={k}>
                      <td className={CELL}>{k}</td>
                      <td className={CELL}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6">
              Air France group fares depend on the route, travel dates, passenger numbers, seat availability and
              applicable fare conditions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Explore Air France Group Travel Options</h2>
            <p className="mt-6">
              Air France operates from its main hub at Paris-Charles de Gaulle Airport, connecting travellers to
              destinations worldwide. With Air France group travel, families, businesses and tour organisers can explore
              shared flight arrangements. Group requests generally start at ten passengers, subject to market-specific
              conditions. Travelogroup helps you submit your requirements and review available flight options.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Why Consider Air France for Your Group?</h2>
            <p className="mt-6">Here are some features that make Air France worth considering:</p>
            <ul className="mt-4">
              {features.map(([title, text]) => (
                <li key={title}>
                  <strong>{title}:</strong> {text}
                </li>
              ))}
            </ul>
            <p className="mt-4">These features can help groups find an itinerary that matches their travel requirements.</p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Enjoy French Cuisine on Air France Flights</h2>
            <p className="mt-6">
              Air France brings French culinary traditions to its onboard dining experience. Depending on the route and
              cabin, passengers can enjoy chef-inspired meals prepared with seasonal ingredients. Business Class offers
              an enhanced dining experience, while meals are served on many long-haul flights. Special meal options may
              also be available on selected routes with advance requests.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Connecting Through Paris-Charles de Gaulle</h2>
            <p className="mt-6">
              Paris-Charles de Gaulle is Air France’s main hub, connecting travellers to destinations worldwide. When
              booking Air France group flights, check connection times, terminal details and baggage arrangements,
              especially when partner airlines are involved. Groups can also consider a longer Paris stopover to explore
              its attractions, cafés and culture. However, accommodation and sightseeing require separate arrangements.
              Always check visa and transit requirements before confirming your travel plans.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>How to Request Air France Group Flights Through Travelogroup</h2>
            <p className="mt-6">The booking process becomes easier when you have your travel information ready.</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {steps.map(([title, text]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8">Travelogroup can assist with your enquiry and explain the available options.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Air France Group Booking Cancellation and Refund Policy</h2>
            <p className="mt-6">
              Travel plans can change due to unexpected situations. At Travelogroup, we understand your concerns about
              cancellations and refunds. If you need to cancel an Air France group booking, our team can help you
              understand the cancellation process and submit eligible refund requests. We always try our best to help
              customers receive their refunds. However, all refunds are subject to airline approval, applicable fare
              rules and booking conditions. Cancellation charges may apply depending on your ticket type.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className={H2}>Air France Vacation Packages Deals for Group Holidays</h2>
            <p className="mt-6">
              A group holiday may require more than flight tickets. Accommodation, airport transfers and sightseeing
              arrangements also need attention. If you are exploring Air France vacation packages deals, ask about
              suitable flight and holiday options for your preferred destination.
            </p>
            <p>
              Package availability depends on the destination, travel dates and market. These arrangements are not
              automatically included in a group flight quotation. Share your passenger count and preferred travel dates
              when making an enquiry.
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
            <h2 className={H2}>Arrange Your Air France Group Journey with Travelogroup</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              From corporate events and educational tours to family celebrations and international holidays, arranging
              flights for several passengers requires proper planning.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Travelogroup helps customers explore group flight arrangements and understand the conditions attached to
              their quotations. For an Air France group booking, share your route, travel dates and passenger count so
              the team can review your requirements.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-navy/70">
              Call{' '}
              <a href={site.phoneHref} className="font-semibold text-navy underline">
                {site.phone}
              </a>{' '}
              or visit{' '}
              <a href="/" className="font-semibold text-navy underline">
                travelogroup.com
              </a>{' '}
              to submit your group travel enquiry.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

AirFranceGroupGuide.hero = hero;
AirFranceGroupGuide.cta = cta;
AirFranceGroupGuide.metaDescription =
  'Arrange an Air France group booking with Travelogroup. Explore group flight options, fare conditions, booking requirements and international travel arrangements.';
