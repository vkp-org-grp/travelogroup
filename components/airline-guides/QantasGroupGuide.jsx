import AirlineGuideLayout from './AirlineGuideLayout';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';

// This page's own title and paragraphs; shown under the guide label (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'Qantas Group Booking for Your Next Journey',
  body: [
    'When you’ve got several people wanting to go to the same place, finding the right flights for everyone can be time-consuming. You need to consider departure dates, available routes, and individual passenger requirements before you can book the trip.',
    'Travelogroup helps organise Qantas group travel for companies, educational institutions, families and organised groups. Whether you are planning an overseas business meeting or a holiday with friends, our team can help explore suitable flight options.',
    'Qantas has a very extensive network linking the Australian cities with destinations all over the world in Asia, Europe, North America and the Pacific. Its network of domestic flights can also be a useful route for groups travelling between the various Australian cities prior to heading overseas.',
    'For a group booking the itinerary has to take into account more than just the destination. Some people in the group may require connecting flights, some may have a preference as to when they want to leave. Travelogroup will look at all of those factors and the options available before making the booking.',
  ],
};

const benefits = [
  ['Route Planning', 'Discuss appropriate departure cities, destinations and connecting flights.'],
  ['Group Fare Enquiries', 'Check the available pricing based on your dates and number of passengers.'],
  ['Passenger Info', 'Arrange the details required for your group booking.'],
  ['Booking Assistance', 'Get advice on payment deadlines, ticketing and the relevant conditions.'],
];

const audiences = [
  ['Qantas Corporate Travel Arrangements', 'Companies who are sending their staff out on overseas business meetings, trade shows and client visits can have their flights coordinated through our team. We’ll look at the schedules to ensure they’re compatible with the team’s working commitments and travel dates.'],
  ['Qantas Business Group Travel', 'Business delegations, management teams and the like often have a need to be at a destination at the same time. We do a lot of flight planning for meetings, conferences and international corporate events.'],
  ['Educational Group Travel', 'Schools, colleges and universities who are arranging overseas study tours, student exchanges or academic visits can enquire about an Educational Group booking. We’ll be able to look at the options available based on passenger numbers, travel dates and destination.'],
  ['Friends Group Travel', 'Planning a holiday with friends is all about getting everyone’s preferences and schedules sorted. We’ll be arranging travel enquiries for a group of friends going to the same destination whether that be an Aussie holiday or an international trip.'],
  ['Family and Special Occasion Groups', 'Family get-togethers, celebrations and destination events invariably involve guests coming from a range of different places. Share your group’s travel details to see what Qantas flights are available.'],
];

const cabins = [
  ['Economy', 'A practical choice for groups looking to manage their airfare expenses.'],
  ['Premium Economy', 'Available on selected international aircraft, with additional space and upgraded seating.'],
  ['Business Class', 'Offers lie-flat seating on selected long-haul aircraft, along with premium dining and airport services.'],
];

const conditions = [
  ['Payment Deadlines', 'Deposits and final payment dates depend on the group fare and booking terms.'],
  ['Passenger Names', 'Submit passenger names within the required timeframes. Amendments are subject to airline conditions.'],
  ['Changes and cancellations', 'Fees and eligibility for refund will be in accordance with the terms of the confirmed reservation.'],
  ['Baggage', 'Allowances will vary depending on route, cabin and ticket conditions.'],
];

const steps = [
  'Just give us your point of departure and point of arrival.',
  'Just give us your travel dates and return requirements.',
  'Mention the number of passengers.',
  'Specify your preferred cabin and any requirements you have in relation to a connecting flight.',
  'Look at the options available and the relevant booking conditions.',
];

const faqs = [
  ['Can I make a Qantas group booking for 10 or more passengers?', 'Yes. Contact Travelogroup to enquire about group fares and available reservation options.'],
  ['Can Qantas group travel be arranged for business meetings?', 'Yes. Corporate teams can enquire about coordinated flights for meetings, conferences and business visits.'],
  ['How can I check Qantas flight status?', 'You can check flight status via flight number or route details through the Qantas flight status service.'],
  ['Can an educational group request Qantas group fares?', 'Yes. Schools and universities can ask about appropriate arrangements for educational visits and overseas programmes.'],
  ['What details do we need in order to do passenger bookings?', 'You will generally need passenger names, travel dates, destination and other required booking information.'],
];

// Cabin options and flight status: shown after the audience cards
const cabinAndStatus = (
  <>
    <h2 className={H2}>Qantas Cabin Options for Group Travellers</h2>
    <p className="mt-6">
      The right cabin is going to be down to your route, how long you’re travelling and your budget. Qantas has
      different cabin options on its aircraft.
    </p>
    <ul className="mt-4">
      {cabins.map(([t, text]) => (
        <li key={t}>
          <strong>{t}:</strong> {text}
        </li>
      ))}
    </ul>
    <p className="mt-4">
      Cabin availability and facilities vary by aircraft and route. Our team can help you review the options for your
      itinerary.
    </p>

    <h2 className={`${H2} mt-10`}>Qantas Flight Status and Travel Updates</h2>
    <p className="mt-6">
      Once your reservation is confirmed, keeping track of flight information becomes important, particularly when
      several passengers are travelling together.
    </p>
    <p>
      The Qantas airlines flight status facility helps travellers check information such as departure times, arrival
      details and possible schedule changes. You can also track flight qantas airlines information using your flight
      number or route details.
    </p>
    <p>
      For groups it’s useful to keep all passengers up to date with any changes to the schedule and any information
      regarding connecting flights. Always check the latest information before you head to the airport.
    </p>
  </>
);

const terms = (
  <ul>
    {conditions.map(([t, text]) => (
      <li key={t}>
        <strong>{t}:</strong> {text}
      </li>
    ))}
  </ul>
);

// "How to arrange" steps: shown after the conditions
const howToArrange = (
  <>
    <h2 className={H2}>How to Arrange Qantas Flight Reservations?</h2>
    <p className="mt-6">Start your group enquiry with Travelogroup and it’s dead easy.</p>
    <ol className="mt-4 list-decimal pl-5">
      {steps.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ol>
    <p className="mt-4">Our team will take care of the next steps once you’ve picked a suitable arrangement.</p>
  </>
);

export default function QantasGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why Arrange Qantas Group Reservations with Travelogroup?',
        intro:
          'A group itinerary can involve a number of passenger bookings and a range of different travel requirements. We’ll help keep it all organised.',
        benefits,
      }}
      audienceHeading="Who Can Benefit from Qantas Group Travel?"
      audiences={audiences}
      afterAudience={cabinAndStatus}
      termsHeading="Important Conditions for Group Reservations"
      terms={terms}
      afterTerms={howToArrange}
      faqHeading="Frequently Asked Questions"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Arrange Your Qantas Group Travel with Travelogroup',
      }}
    />
  );
}

QantasGroupGuide.hero = hero;
// Hero label differs from the default "Group booking".
QantasGroupGuide.heroLabel = 'Qantas Group Flight Reservations';
QantasGroupGuide.metaDescription =
  'Arrange Qantas group bookings for business meetings, educational trips and family travel. Get help with your group bookings via Travelogroup.';
