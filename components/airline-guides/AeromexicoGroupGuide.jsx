import AirlineGuideLayout from './AirlineGuideLayout';

// Phrases shown in bold wherever they appear in the body text.
const BOLD = /\b(Aeromexico Airlines group booking|Aeromexico Group Travel)\b/gi;

// This page's own title and paragraph; shown under "Group travel guide" (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'Aeromexico Airlines Group Flights',
  body: 'Aeromexico serves destinations throughout Mexico and internationally. Families, businesses and tour operators can all use the Aeromexico Airlines Group Booking enquiry to compare routes, dates and group fare conditions.',
};

const whyParagraphs = [
  'Before you book your Aeromexico group flights, confirm the times of travel. Find out whether Special group fares apply to the party and get the details of the airfare booking, the deposit and the ticketing. Keep your Aeromexico Airlines flight tickets and passenger names all in one organiser’s record. For any schedule updates, check the airline’s flight status. If you want to contact airlines, use the contact page.',
  'Travelogroup can assist with group travel bookings, helping the organiser to compare schedules, gather the passenger details and understand the booking deadlines.',
];

const bookingAreas = [
  ['Group fares', 'Ask about Special Aeromexico group fares; availability varies.'],
  ['Passenger details', 'Keep names and itinerary information organised.'],
  ['Travel support', 'Review schedules, deadlines and booking conditions.'],
  ['Changes and payments', 'Confirm airline rules before proceeding.'],
];

const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const bookingTable = (
  <div className="max-w-[760px] overflow-x-auto">
    <table className="w-full border-collapse text-[15px]">
      <thead className="bg-paper text-navy">
        <tr>
          <th scope="col" className={CELL}>Booking area</th>
          <th scope="col" className={CELL}>What to expect</th>
        </tr>
      </thead>
      <tbody>
        {bookingAreas.map(([k, v]) => (
          <tr key={k}>
            <td className={CELL}>{k}</td>
            <td className={CELL}>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const audiences = [
  ['Family & Friends', 'Planning a reunion, a holiday or a celebration? We can help you to compare flights, coordinate your travel dates and look at your seating requests. Book your Aeromexico group flights with passenger details all ready.'],
  ['Corporates & Businesses', 'For meetings, conferences and employee travel we can help with the alignment of itineraries via our Aeromexico corporate group travel service. We can assist with your Aeromexico bulk flight ticket booking enquiries and will look at the options in relation to your business schedules.'],
  ['Sports Teams & Athletic Groups', 'Teams travel with players, coaches and support staff. We’ll be looking at Aeroméxico airline tickets, schedules and baggage for the tournaments. Ticket comparison.'],
  ['Student & Educational Groups', 'Schools and universities can enquire about academic visits, exchange programmes and educational tours. Just let us know the dates, destination and number of passengers required for a flight quote.'],
  ['Wedding Groups', 'For guests coming from various cities, we can look at the schedules, connections and airport preferences around the wedding dates.'],
  ['Religious & Community Groups', 'For any get-togethers or pilgrimages, we can help with Aeroméxico group travel bookings and passenger co-ordination.'],
  ['Tour Groups & Organisers', 'Tour operators can compare normal flight fares with Special Aeroméxico group fares. Our specialists can assist with booking the airfares and with itinerary planning.'],
  ['Cruise & Vacation Groups', 'For cruise and holiday groups we can look at Aeromexico Airlines flights, times of arrival, baggage restrictions and airline tickets. Book your Aeromexico group flights as early as possible.'],
];

const faqs = [
  ['1. How do I make an Aeromexico Airlines Group booking via Travelogroup?', 'Just let us know your route, dates and number of passengers. A specialist will then be able to look at your group travel bookings and the options available.'],
  ['2. Can I have Special Aeromexico group fares?', 'Yes. Ask for a flight quote on your itinerary. Fares are dependent on availability, route and booking conditions; no guarantees on savings.'],
  ['3. How do I check the status of an Aeromexico Airlines flight?', 'Check the Aeromexico website or app for the latest flight information and any changes to the schedule.'],
  ['4. Can businesses arrange Aeromexico bulk flight bookings?', 'Businesses can put in the dates, the destinations and the number of passengers. Corporate group travel availability is subject to airline terms. Check Airlines flight fares and flight status via the official website.'],
];

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        A deposit or payment schedule may be applicable. The amount and the timing will be dependent on the itinerary
        and the airline’s terms. Payment method and conditions will be detailed in your quote.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        Passenger names must match their travel documents. Any corrections or substitutions will be at the airline’s
        discretion, subject to their rules, deadlines and potential charges. Get in touch with the group specialist
        first.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Changes and cancellations are subject to fare rules and airline approval. Refunds are subject to ticket
        conditions and are not guaranteed. Please inquire about charges prior to confirming your group booking.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage allowances will vary by route, cabin and fare. Check the allowance for each passenger and for any
        special items. For the latest information, check flight status via the official site. To contact Aeromexico
        Airlines, use the contact details of the carrier. You can also call the Airlines for booking assistance.
      </p>
    </div>
  </>
);

export default function AeromexicoGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      boldPattern={BOLD}
      guideLabel="Aeromexico Airlines Group Travel"
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why choose Travelogroup for your Aeromexico Airlines group booking?',
        paragraphs: whyParagraphs,
        benefits: [],
      }}
      afterProcess={bookingTable}
      audienceHeading="Who do we arrange Aeromexico Group Travel for?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Aeromexico Group Flight Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions About Aeromexico Airlines Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly Aeromexico',
      }}
    />
  );
}

AeromexicoGroupGuide.hero = hero;
AeromexicoGroupGuide.metaDescription =
  'Find out about Aeromexico Group Booking & Reservations for business, family and group travel. Compare fares, routes and booking support by airline with Travelogroup.';
