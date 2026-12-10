import AirlineGuideLayout from './AirlineGuideLayout';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Copa Airlines Group Flights',
  body: 'Founded in 1947, Copa Airlines has established its name as the most punctual airline in Latin America. From a small domestic carrier in Panama to one of the leading airlines in Latin America, Copa Airlines has expanded its connectivity network across North, Central and South America and the Caribbean. The airline uses its strategic location to provide coordinated flight schedules and a wide network of regional and international routes.',
  meta: [
    ['Main Hub', 'Tocumen International Airport, Panama City, Panama'],
    ['Alliance', 'Star Alliance'],
    ['Fleet', 'Operates an all-Boeing 737 fleet, including 737-700, 737-800, 737 MAX 8 and 737 MAX 9 aircraft.'],
  ],
};

const benefits = [
  ['In-flight Entertainment', 'Copa Airlines aims to make your journey more enjoyable and relaxing by providing access to movies, television shows and music on several equipped aircraft.'],
  ['Seating Options', 'Passengers have cabin options to choose from regular, convenient and economy extra seats, which may vary as per the aircraft and applicable charges.'],
  ['Airline Punctuality', 'The airline holds a reputation for its on-time performance, making it an ideal option especially for group travellers.'],
];

const audiences = [
  ['Business Groups', 'Corporates and business owners who want to book Copa Airlines flights for their employees, partners and corporate teams attending business meetings, trade shows, exhibitions and events.'],
  ['Schools & Educational Institutions', 'Universities, schools and educational organizations planning to arrange group travel for students, teachers and faculty members participating in educational tours, academic exchange programmes, and international competitions.'],
  ['Sports Teams & Clubs', 'Plan flight arrangements for athletes, coaches and support staff travelling to tournaments, championship events, training camps and sporting competitions across different destinations.'],
  ['Family & Friends Group', 'We coordinate Copa Airlines flight booking for families travelling for reunions, group holidays or vacations, whether domestic or international.'],
  ['Wedding Groups', 'Groups planning a celebration or a wedding can book their Copa Airlines group travel for their guests to get professional assistance throughout the booking process.'],
  ['Religious & Community Groups', 'Make your group arrangements for religious gatherings, pilgrimages, spiritual retreats, and cultural programmes across different destinations more manageable.'],
  ['Tour & Travel Operators', 'Tour organizers searching to book Copa Airlines flights online for escorted tours, holiday packages, and multi-destination itineraries can get access to multiple flight options at negotiated fares.'],
  ['Cruise & Vacation Groups', 'Arranging Copa Airlines vacation packages around cruise departure dates, hotel reservations and itinerary, helping groups align their flights with planned vacation activities.'],
];

const faqs = [
  ['1. How can I make a Copa Airlines group booking through Travelogroup?', 'To book Copa Airlines group flights online, you can fill out the enquiry form or give a call to our travel agent for Copa Airlines on +1-888-608-7453. One of our agents will connect with you to discuss further details.'],
  ['2. Can I cancel my Copa Airlines group booking and seek a refund?', 'Travellers may place cancellation requests for their Copa Airlines group flights. However, cancellation and refunds rely on the terms and conditions offered to the group while booking.'],
  ['3. How can I check and track my Copa Airlines group booking?', 'Travelogroup keeps your group travel organized through a single PNR, which allows you to track your booking.'],
  ['4. Is Copa a budget airline?', 'No, Copa is not a low-cost airline. It’s a full-fledged airline based in Panama which offers different travel classes, including Economy and Business Class.'],
  ['5. How big is Copa Airlines?', 'Copa Airlines is a mid-sized airline with a fleet of around 119 aircraft, having Tocumen International Airport in Panama City as its main hub.'],
];

const terms = (
  <>
    <div>
      <h3>Payment Deadlines</h3>
      <p>
        To secure your Copa Airlines group booking with Travelogroup, a deposit amount is needed to be paid, which
        shall remain non-refundable and is subject to the applicable terms and conditions. The deposit amount can be
        paid through:
      </p>
      <ul className="mt-4">
        <li>Credit card</li>
        <li>Debit card</li>
        <li>Wire transfer</li>
      </ul>
      <p className="mt-4">
        The deposit, final payment amount and deadlines may differ depending on the airline and group booking terms,
        which will be conveyed through our agent before the confirmation.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>Need to modify a passenger name or details? Just contact our team to make a request.</p>
      <p>
        Usually, name changes requested more than 60 days before departure are permitted without any fee. However,
        name changes requested within 60 days of departure may involve a nominal charge, subject to airline approval.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Plans change, which is why we make sure the cancellation process stays uncomplicated. Our team will coordinate
        with the airline on the applicable terms and conditions in case of any cancellations.
      </p>
      <p>
        However, refunds may only be considered where permitted, provided the cancellation falls within the applicable
        10% group limit and other airline conditions are complied with.
      </p>
    </div>

    <div>
      <h3>Baggage Rules</h3>
      <p>
        The permitted baggage allowances for Copa Airlines group bookings vary as per the route, fare type, cabin, and
        airline policies. For a smooth onboarding, you can check the baggage allowance associated with your specific
        itinerary with our team beforehand.
      </p>
    </div>
  </>
);

export default function CopaGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro}
      why={{
        heading: 'Why Book Copa Airlines Group Travel from Travelogroup?',
        benefits,
      }}
      processHeading="How to Book Copa Airlines Group Flights"
      audienceHeading="Explore Copa Airlines Group Travel Options"
      audiences={audiences}
      termsHeading="Copa Airlines Group Flights Booking Terms and Conditions"
      terms={terms}
      faqHeading="Frequently Asked Questions for Copa Airlines Group Bookings"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Ready to Plan Your Copa Airlines Group Journey?',
        paragraphs: [
          'Planning flights for a group doesn’t have to be complicated. Be it a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your destination.',
          'Submit your group travel enquiry today and let our team help coordinate your group’s journey from quote to departure.',
        ],
      }}
    />
  );
}

CopaGroupGuide.hero = hero;
CopaGroupGuide.metaDescription =
  'Ready to book your Copa Airlines travel with Travelogroup? Enjoy competitive fares, multiple flight options and professional booking guidance throughout.';
