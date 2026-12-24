import AirlineGuideLayout from './AirlineGuideLayout';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Air New Zealand Group Flights',
  body: 'Air New Zealand operates the links across NZ, Australia, the Pacific and internationally with Auckland as the hub. If you’re arranging a group trip to or from NZ the journey may involve a number of different departure points and connecting flights. Travelogroup will assist with the group flight enquiries, providing the organiser with a forum in which to discuss the number of passengers, the dates of travel and the requirements of the itinerary prior to finalising the arrangements.',
};

const benefits = [
  ['Group Fare Enquiries', 'Request Air New Zealand group flight deals based on your destination, travel dates and number of passengers.'],
  ['Coordinated Reservations', 'Arrangements for passengers travelling on the same itinerary.'],
  ['Booking Assistance', 'Get help understanding the reservation process, payment deadlines and required passenger details.'],
  ['Travel arrangements', 'Review the connecting flights, departure times and all other elements of the itinerary.'],
  ['Dedicated Support', 'Speak with a booking specialist during the enquiry and reservation process.'],
];

const audiences = [
  ['Family & Friends Tour', 'Planning a family reunion or holiday in NZ? We can arrange flight enquiries for relatives and friends coming together (from different departure cities etc).'],
  ['Corporates & Businesses', 'Companies who are arranging overseas meetings, incentive trips or employee visits can enquire about corporate flight bookings. We can assist with the review of the team’s travel dates and routing requirements.'],
  ['Sports Teams & Athletic Groups', 'Teams going for international competitions can have players, coaches and support staff all on the same itinerary. We can help with flight enquiries where team schedules and baggage requirements are taken into account.'],
  ['Student & Educational Groups', 'University visits, school visits and overseas academic programmes invariably involve a number of students travelling with staff. We can help the organisers to go through their flight requirements together.'],
  ['Wedding Groups', 'Guests to a destination wedding are likely to be coming in from all over the place. We’ll coordinate the group flight enquiries around the wedding location and the dates of the celebration.'],
  ['Religious & Community Groups', 'Pilgrimages, religious events and community events will invariably involve a mix of age groups. We can help the organisers with the flights required for such trips.'],
  ['Tour Groups & Organizers', 'Travel agents and tour operators can get in touch with us to discuss international group flights, connecting flights and passenger requirements.'],
  ['Cruise & Vacation Groups', 'Cruise holidays will often start or finish at a port which is a long way from the traveller’s home city. We help the cruise operators to look at flights that suit their cruise departure and return itineraries.'],
];

const faqs = [
  ['Can I book both domestic and international Air New Zealand group flights via Travelogroup?', 'Yes, you can enquire about both domestic and international group trips. Just let us know your route and dates and our team will look at the requirements.'],
  ['What’s the deposit required for an Air New Zealand group booking?', 'The deposit will be dependent on the itinerary and the airline’s conditions. The booking team will be able to advise you on the amount and the payment deadline prior to confirmation.'],
  ['How far in advance should I book group flights?', 'It’s worth enquiring early, especially in the case of peak travel periods and larger groups. Availability and booking deadlines will of course vary depending on the journey you have selected.'],
  ['Can I look at various flight options prior to booking?', 'Yes. You can discuss available schedules, routes and fare options with our booking team before proceeding with your reservation.'],
];

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        Air New Zealand group reservations may require an initial deposit to secure the seats you require. The amount
        and the deadline for payment will vary depending on the route, cabin and booking conditions.
      </p>
      <p>Travelogroup can explain the applicable payment schedule before you confirm the reservation.</p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        Air NZ will allow group organisers to book seats prior to the finalisation of all passenger details. Names need
        to be submitted in accordance with Air NZ’s timeframes. For international and long haul flights, passenger names
        and passport details will generally need to be confirmed at least 5 days prior to departure.
      </p>
      <p>Any replacement or correction request remains subject to airline rules.</p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Changes to travel dates, passenger numbers or itineraries will impact the group reservation. Cancellation
        charges and the eligibility for a refund will be governed by the fare conditions and the applicable group
        booking rules. Please get in touch with us to discuss the options available.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage entitlements are dependent on the fare you have selected, the route and the cabin. Groups travelling on
        different fare types will have different baggage allowances. Our booking team can of course assist you with the
        relevant allowance for your itinerary.
      </p>
    </div>
  </>
);

export default function AirNewZealandGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      why={{
        heading: 'Why choose Travelogroup for Air New Zealand group bookings?',
        paragraphs: [
          'Arranging flights for a big group is more than just working out the departure and arrival dates. You also have to keep a close eye on passenger details, payment schedules and any changes that may arise prior to travel.',
          'Travelogroup provides assistance with:',
        ],
        benefits,
      }}
      audienceHeading="Who Do We Arrange Air New Zealand Group Travel For?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Air New Zealand Group Flights Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions About Air New Zealand Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly Air New Zealand',
      }}
    />
  );
}

AirNewZealandGroupGuide.hero = hero;
AirNewZealandGroupGuide.metaDescription =
  'Arrange Air New Zealand group flights for business teams, families and international trips. Get group booking assistance and flight quotes from Travelogroup.';
