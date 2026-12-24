import AirlineGuideLayout from './AirlineGuideLayout';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'All Nippon Airways Business Class Group Flights',
  body: [
    'Travelling internationally with a group is more complicated if you all want to fly in Business Class. You must be mindful of departure times and cabin availability on different aircraft.',
    'Travelogroup assists with All Nippon Airways group bookings for corporate teams, business delegations, and private groups. Provide your route, travel dates, and number of passengers to see available flight options.',
  ],
};

const benefits = [
  ['Group Fare Enquiries', 'Check out the group fares available for your route, dates and number of passengers.'],
  ['Flight Coordination', 'Review suitable departure times and connections for your group.'],
  ['Booking Assistance', 'Get help with passenger details, payment deadlines and applicable airline conditions.'],
  ['Travel Support', 'Receive assistance during the enquiry and reservation process.'],
];

const audiences = [
  ['Corporates & Business Delegations', 'Companies arranging overseas meetings, exhibitions and client visits can enquire about all nippon Airlines business class travel. That’s useful for management teams and staff who are going to the same business destination.'],
  ['Business Class Passengers', 'Colleagues, business partners and senior executives travelling together can request co-ordinated flight options. We assist Business Class passengers in looking at the available flight times and cabin options.'],
  ['Family & Friends Groups', 'Families looking at international holidays or special occasions can look at the premium cabin options for their trip.'],
  ['Student & Educational Groups', 'Universities and the various educational institutions can request flights for academic visits, exchange schemes and for overseas events.'],
  ['Wedding & Tour Groups', 'Guests attending a destination wedding and organised tour groups can enter their travel dates and destinations to enable us to look at suitable group flight options.'],
];

const cabinItems = [
  'Priority check-in at applicable airports.',
  'Business Class lounge facilities.',
  'International Dining and Beverage Services',
  'Personal entertainment systems.',
  'Comfortable seating for long distance journeys.',
];

const conditions = [
  ['Deposits and payment', 'Deposit amounts and payment dates will be in accordance with the itinerary and group booking terms.'],
  ['Passenger details', 'Enter names and travel details carefully. Any amendments or changes are at the discretion of the airline.'],
  ['Changes and Cancellations', 'Applicable fees and refund conditions will be in accordance with the confirmed booking terms.'],
  ['Baggage allowance', 'Will vary by route and fare conditions. Please check the details for your selected flight prior to departure.'],
];

const enquiryItems = [
  'Departure city and destination.',
  'Preferred travel dates.',
  'Total number of passengers.',
  'Business Class cabin preference.',
];

const faqs = [
  ['Can I get ANA Business Class for 10 or more?', 'Yes. Contact Travelogroup to enquire about group availability and appropriate fares.'],
  ['Does ANA offer Business Class on the Boeing 787?', 'Yes. Selected 787s have Business Class with cabin facilities varying by configuration.'],
  ['What affects All Nippon Airways Business Class flight deals?', 'Route, travel dates, group size and availability of Business Class will all impact the fare.'],
  ['How much is the Business Class Cost for a group?', 'There is no fixed price. The final fare depends on your itinerary and available seats.'],
  ['Can our group request seats together?', 'You can share your seating preferences, but final assignments depend on availability and airline conditions.'],
];

// Shown right after the intro, before "Why choose Travelogroup…"
const businessClassTravel = (
  <>
    <h2 className={H2}>All Nippon Airways Business Class Group Travel</h2>
    <p className="mt-6">
      ANA operates Japan connections via its Tokyo Haneda and Narita hubs. For groups flying between Japan and
      destinations in Asia, North America, and Europe, these connections can be a useful part of your itinerary.
    </p>
    <p>
      Business Class is ideal for groups travelling overnight or arriving directly for meetings and events. It includes
      lie-flat seating on relevant aircraft, onboard dining, and access to airport facilities.
    </p>
    <p>
      When arranging your Nippon Airways business class travel, check which aircraft you’re on. ANA operates a range of
      cabin configurations, so your experience will vary from one flight to the next.
    </p>
  </>
);

// Seat and cabin details: shown after the audience cards
const seatAndCabin = (
  <>
    <h2 className={H2}>787 Business Class: ANA’s New Seat Experience</h2>
    <p className="mt-6">
      ANA’s new THE Room FX is for the 787-9 long-range aircraft. It’s a full flat seat with an individual privacy door
      and alternating forward and rear-facing seats.
    </p>
    <p>
      The proposed 206 seat configuration has 48 Business Class seats. Other features are a large entertainment monitor,
      USB and wireless charging.
    </p>
    <p>
      The new configuration is being introduced progressively. Check specific aircraft and route availability before
      booking.
    </p>

    <h2 className={`${H2} mt-10`}>All Nippon Airways Premium Cabin</h2>
    <p className="mt-6">
      ANA Business Class offers more than an upgraded seat. Depending on the aircraft and airport, passengers can
      access:
    </p>
    <ul className="mt-4">
      {cabinItems.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
    <p className="mt-4">
      These services make the cabin appropriate for passengers who wish to have some time to rest, work or get ready for
      their arrival.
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

// How to start an enquiry: shown after the terms
const enquiryBlock = (
  <>
    <h2 className={H2}>Booking Online for All Nippon Airways Business Class</h2>
    <p className="mt-6">To start your group enquiry, share these details with Travelogroup:</p>
    <ul className="mt-4">
      {enquiryItems.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
    <p className="mt-4">
      Our team can review the available options and guide you through the next steps for confirmation.
    </p>
  </>
);

export default function AnaGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      afterIntro={businessClassTravel}
      why={{
        heading: 'Why choose Travelogroup for your ANA Group bookings?',
        intro:
          'Booking premium travel for multiple passengers isn’t just about finding the flights that are available. Travelogroup will assist you with the main booking requirements.',
        benefits,
      }}
      audienceHeading="Who can book ANA Business Class group flights?"
      audiences={audiences}
      afterAudience={seatAndCabin}
      termsHeading="Terms and Conditions for ANA Group Bookings"
      terms={terms}
      afterTerms={enquiryBlock}
      faqHeading="Frequently Asked Questions"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Plan Your ANA Business Class Group Trip',
      }}
    />
  );
}

AnaGroupGuide.hero = hero;
AnaGroupGuide.metaDescription =
  'All Nippon Airways Business Class group bookings for your company or for international business travellers. Compare fares with Travelogroup.';
