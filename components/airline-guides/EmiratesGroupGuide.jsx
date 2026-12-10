import AirlineGuideLayout from './AirlineGuideLayout';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Emirates Group Flights',
  body: 'From a Dubai-based airline to one of the world’s leading international carriers, Emirates has grown significantly since its foundation in 1985. Its stable executive team and dedication to driving innovation have led to its growth and overall presence. Started with just two aircraft and now having an extensive global route network through Dubai, Emirates offers convenient travel options for any international group journey.',
  meta: [
    ['Main Hub', 'Dubai International Airport (DXB), Dubai'],
    ['Alliance', 'None'],
    ['Fleet', 'Operates a wide-body fleet comprising Airbus A380, Airbus A350 and Boeing 777 aircraft.'],
  ],
};

const benefits = [
  ['In-flight Entertainment', 'Emirates offers an ice entertainment system which features up to 6,500 channels of movies, TV shows, music and games, making long-haul group journeys more entertaining.'],
  ['Flexible Seating Options', 'Emirates gives an array of seating choices, including Regular and twin seats in Economy Class. Through Travelogroup, groups can explore available seat options while getting full guidance throughout the process.'],
  ['Global Connectivity', 'Having Dubai as its main hub, Emirates connects travellers to more than 150 destinations across multiple continents. This makes it a suitable option for groups planning to book Emirates group travel flights.'],
  ['Multiple Travel Choices', 'At Emirates, you can access Economy, Premium Economy, Business and First Class options, subject to cabin availability. With Travelogroup you can explore various flights at negotiated fares for Emirates group registration.'],
];

const audiences = [
  ['Businesses & Corporates', 'Travelling for meetings, conferences, exhibitions and corporate events.'],
  ['Schools, Universities & Educational Groups', 'Planning academic tours, student exchange programmes and educational competitions.'],
  ['Sports & Athletic Tours', 'Going for a tournament, championship or sporting competition with players, coaches and support staff.'],
  ['Family & Friends', 'Travelling domestically or internationally for any celebration, getaway or reunion.'],
  ['Wedding Groups', 'Having families and guests travelling from different cities for a destination wedding.'],
  ['Religious & Community Groups', 'Travelling for pilgrimages, religious conferences, retreats and community gatherings.'],
  ['Book Emirates Vacation Packages', 'Tour operators and vacation groups travelling with 10 or more passengers can book their Emirates vacation packages through Travelogroup at exclusive flight fares. Scroll through the multiple flight options and select the one that matches your tour destination and itinerary.'],
];

const faqs = [
  ['1. Can I check the Emirates group flight availability and fares without making the booking?', 'Yes, you don’t need to confirm the booking to explore flight availability and fares. Just share your basic details with our agent.'],
  ['2. Can we get corporate discounts on Emirates group registration?', 'Corporates and businesses planning group travel can get access to exclusive Emirates Airlines group fares through Travelogroup.'],
  ['3. Is Emirates a good option for group travel?', 'Yes, Emirates has an extensive global route network which makes it a great option for group travel, especially for international destinations.'],
  ['4. What deposit is required to confirm an Emirates group booking?', 'The deposit amount required for an Emirates Airlines group booking depends on the destination, fares and applicable booking terms. Before confirming your booking, our team will share the exact amount, payment deadlines and schedule with you.'],
  ['5. How far in advance should I book Emirates group flights?', 'We advise travellers to book in advance so that they have grace days for any last-minute changes.'],
];

const terms = (
  <ul>
    <li>
      The accepted payment methods by Travelogroup for an Emirates Airlines group booking are credit card, debit card
      and wire transfer.
    </li>
    <li>
      You are required to pay a deposit amount to confirm your booking. Please note that the deposit amount is
      non-refundable.
    </li>
    <li>Total amounts and deadlines depend on the flight fares, destination and other booking conditions.</li>
    <li>You can change passenger names and details by placing a request with our team.</li>
    <li>Name changes requested within 60 days of departure may involve a nominal charge, subject to airline approval.</li>
    <li>
      In case of any flight cancellation from your side, our team will coordinate with the airline. Where permitted,
      we can provide you the available refund options, subject to the airline’s group-fare terms.
    </li>
    <li>For baggage allowance and restriction details, please check with your group travel agent.</li>
  </ul>
);

export default function EmiratesGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro}
      why={{
        heading: 'Simplifying Emirates Group Registration with Travelogroup',
        checklist: true,
        benefits,
      }}
      processHeading="How to Book Emirates Group Travel Flights"
      audienceHeading="Groups We Cater for Emirates Group Travel"
      audiences={audiences}
      termsHeading="What to Know Before Emirates Airlines Group Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions for Emirates Group Bookings"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Let’s Fly Together with Emirates!',
        paragraphs: [
          'Planning flights for a group doesn’t have to be complicated. Be it a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your destination.',
          'Submit your group travel enquiry today and let our team help coordinate your group’s journey from quote to departure.',
        ],
      }}
    />
  );
}

EmiratesGroupGuide.hero = hero;
EmiratesGroupGuide.metaDescription =
  'Choose Travelogroup for your next Emirates group travel booking. Explore connected routes, competitive fares and booking assistance throughout the process.';
