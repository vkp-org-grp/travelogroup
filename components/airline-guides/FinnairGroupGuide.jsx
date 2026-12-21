import AirlineGuideLayout from './AirlineGuideLayout';

// This page's own title and paragraphs; shown under the guide label (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'Finnair Airlines Group Travel: Book or Reserve Group Tickets Easily with Travelogroup',
  body: [
    'Finnair connects the traveller through Helsinki to various destinations in Europe, Asia and other markets. With Finnair Airlines Group flight Booking, groups can request co-ordinated arrangements for itineraries (subject to schedules and availability).',
    'For Finnair group ticket bookings, please provide your route, dates and number of passengers. Group reservations are subject to the airline’s offer and itineraries.',
  ],
};

const benefits = [
  ['Group fare enquiries', 'Request the applicable group fare options, and we can compare the available flight rates for your dates and destination. We can also look at any ticket deals that may be available.'],
  ['Organised reservations', 'We’ll be looking after the Finnair group ticket booking details and keeping the group itinerary all sorted.'],
  ['Dedicated assistance', 'We’ll be with you throughout your Finnair group travel reservations to deal with any enquiries, booking requirements and updates.'],
  ['Business travel support', 'We can assist with Finnair corporate group travel requirements (company trips, meetings, events, etc.).'],
  ['Travel planning', 'enquire about Finnair holiday packages when appropriate in conjunction with flight bookings where such options are available.'],
];

const audiences = [
  ['Family & Friends Tours', 'For reunions and holidays we can help to organise the Finnair group travel bookings and look at the available ticket deals.'],
  ['Corporates & Businesses', 'For meetings, conferences and employee trips, please request corporate group travel options to suit your schedule.'],
  ['Sports Teams & Athletic Groups', 'We can assist with group booking enquiries for teams, tournaments and the like, taking into account the schedules and connections.'],
  ['Student & Educational Groups', 'Schools and universities can request group arrangements to book Finnair group flights for study tours and academic visits. We look at the routes and rates.'],
  ['Wedding Groups', 'We help wedding guests with their Finnair group ticket bookings and passenger co-ordination.'],
  ['Religious & Community Groups', 'We help the organisers to arrange the flights for the pilgrimages and the various community events.'],
  ['Tour Groups & Organisers', 'Tour operators can enquire about cheap Finnair group flights and suitable connections.'],
  ['Cruise & Vacation Groups', 'Enquire about flight options and Finnair holidays. Check availability and what’s included prior to buying.'],
];

const payments = [
  ['Credit card', 'Subject to payment conditions'],
  ['Debit card', 'Subject to payment conditions'],
  ['Wire transfer', 'Follow the provided payment instructions'],
];

const faqs = [
  ['Can I have both domestic and international Finnair group flights?', 'Yes, you can enquire about eligible domestic connections and international itineraries operated by Finnair and its partners. Just let us know your route, dates and group size and our team will look at the options and be able to assist you with your group flights.'],
  ['Are cheap Finnair group flights always available?', 'No. Cheap group flights, fare offers and ticket deals are all subject to route, dates, demand and airline approval. We can check the available flight rates for your proposed itinerary.'],
  ['How do I check Finnair Airlines flight status?', 'For booking details, eligible passengers can also manage to book online. Check Finnair’s flight status once more prior to heading to the airport.'],
  ['Can I have Finnair corporate group travel for a company event?', 'Yes. Please send us your passenger numbers, destination, dates and schedule. We can then check corporate group travel requirements and provide you with a quote.'],
];

const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        A deposit or staged payment may be applicable. The amount, deadline and conditions for a refund will be as per
        the group offer. Payment options may be:
      </p>
      <div className="mt-4 max-w-[760px] overflow-x-auto">
        <table className="w-full border-collapse text-[15px]">
          <thead className="bg-paper text-navy">
            <tr>
              <th scope="col" className={CELL}>Payment method</th>
              <th scope="col" className={CELL}>Details</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(([k, v]) => (
              <tr key={k}>
                <td className={CELL}>{k}</td>
                <td className={CELL}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4">
        We can assist you with booking your Finnair group flights once we’ve had a look at your itinerary and the
        available group conditions. Always check out the offers and current prices prior to making a selection. Bulk
        ticket booking price is not necessarily going to be cheaper than individual fares, so you’ll need to compare the
        options on offer.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        Name deadlines and corrections are subject to group agreement. Get in touch with our agent first as there may be
        fees or restrictions applicable.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Changes and cancellations are subject to the confirmed fare rules and require airline approval. Refundability,
        charges and refund deadlines are all governed by the booking conditions.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage is dependent on route, cabin and fare. Check your itinerary. Our agent can go into the details of your
        Finnair Manage booking online and provide you with online support.
      </p>
    </div>
  </>
);

export default function FinnairGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      guideLabel="Finnair Airlines Group Travel"
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why Choose Travelogroup for your Finnair Airlines Group Bookings?',
        intro:
          'Group arrangements are all about the schedule, the fares, the passenger details and the payments. Travelogroup will take care of all that for you prior to you confirming your Finnair Airlines Group Booking.',
        benefits,
      }}
      audienceHeading="Who do we arrange Finnair Group Travel for?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Finnair Group Flight Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions About Finnair Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly Finnair Airlines',
      }}
    />
  );
}

FinnairGroupGuide.hero = hero;
FinnairGroupGuide.metaDescription =
  'Plan group trips via Finnair Group Flights Booking. Co-ordinated bookings, clear fare options and dedicated support for 10 or more.';
