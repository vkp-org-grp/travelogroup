import AirlineGuideLayout from './AirlineGuideLayout';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'El Al Airlines Group Flights',
  body: 'Based at Ben Gurion International Airport in Tel Aviv, EL AL Airlines operates flights across Europe, North America and Asia. The airline has a long history of connecting Israel with the rest of the world across different cabin options. Its expertise in long-haul routes and modernized aircraft such as the Boeing 787 Dreamliner makes it an ideal option for a business trip, a group holiday or any special occasion.',
  meta: [
    ['Main Hub', 'Ben Gurion, Tel Aviv'],
    ['Alliance', 'None'],
    ['Fleet', 'EL AL operates an all-Boeing fleet, with Boeing 737 family serving short- and medium-haul routes and Boeing 787 Dreamliners for longer routes.'],
  ],
};

const benefits = [
  ['International Route Network', 'Explore EL AL group flight options with Travelogroup at competitive fares, connecting Tel Aviv with destinations across several international markets.'],
  ['Cabin Choices', 'Depending on the route and availability, you can compare Economy, Premium and Business Class options for your group.'],
  ['Coordinated Booking', 'Keep passenger information and itinerary details organised through a single point of contact at Travelogroup.'],
  ['Booking Guidance', 'Get support with reviewing flight options, coordinating passenger details and understanding the applicable booking conditions.'],
];

const audiences = [
  ['Corporate & Business Travel', 'Working professionals, corporate teams and companies travelling for exhibitions, conferences or events.'],
  ['Educational Groups', 'Schools, colleges and educational groups planning group travel for academic trips or student exchange programmes.'],
  ['Sports Groups', 'Sports teams, coaches and associations travelling for tournaments, matches and championships.'],
  ['Vacation & Cruise Groups', 'Passengers going for cruise getaways and vacations can review and book EL AL vacation deals at special fares.'],
  ['Family & Friends', 'Families, friends and social groups planning holidays or special occasions together.'],
  ['Religious Communities', 'Pilgrimage groups, faith-based communities and spiritual organisations travelling together.'],
  ['Wedding Travel', 'Wedding planners, families and guests travelling for destination weddings.'],
  ['Tour Groups', 'Tour operators and organised groups planning sightseeing trips and multi-city itineraries.'],
];

const faqs = [
  ['Can I review multiple flight options before confirming EL AL Airlines group travel?', 'Yes, you can explore multiple flight options as per your route, destination and fare preferences by submitting your basic travel details.'],
  ['How can I book an EL AL Airlines group flight booking through Travelogroup?', 'To book an EL AL Airlines group flight, visit our website and fill the form with your travel requirements, or you can also call our travel agent to book EL AL Airlines on +1-888-608-7453.'],
  ['Can I make changes to the passenger names after booking EL AL Airlines group flights?', 'Passenger name changes can be done depending on the airline’s rules and departure dates. Speak to our agent to know the available options for your booking.'],
  ['What is the deposit amount needed to pay to confirm an EL AL group flight booking through Travelogroup?', 'The deposit amount for any group flight booking depends on the destination, route and fare. Our agent will inform you of all the necessary details before confirmation.'],
  ['Can I request special assistance for passengers travelling in an EL AL group?', 'Yes. Special assistance requests can be communicated during the booking process. Their availability and confirmation are subject to EL AL’s policies and operational arrangements.'],
];

const terms = (
  <>
    <div>
      <h3>1. Payment Guidelines</h3>
      <p>A non-refundable deposit is required to be paid in order to secure your EL AL Airlines flight booking.</p>
      <p>The accepted payment methods by Travelogroup are credit card, debit card and wire transfer.</p>
      <p>Total amounts and deadlines depend on the flight fares, destination and other booking conditions.</p>
    </div>

    <div>
      <h3>2. Passenger Name Changes</h3>
      <p>Travelogroup lets you change passenger names and details on the following conditions.</p>
      <ul className="mt-4">
        <li>Name updates are subject to the applicable airline conditions.</li>
        <li>Contact your travel agent to request modifications.</li>
        <li>
          Name changes requested more than 60 days before departure may be permitted without any fee. On the other
          hand, changes requested within 60 days of departure might involve a nominal charge, subject to approval.
        </li>
      </ul>
    </div>

    <div>
      <h3>3. Baggage Allowance</h3>
      <p>Our team provides assistance on baggage restrictions and allowances to ensure smooth flight onboarding.</p>
      <p>Baggage inclusions and restrictions depend on the route, fare and airline policy.</p>
    </div>

    <div>
      <h3>4. Cancellation Request</h3>
      <p>
        Travellers can place a cancellation request through our team members; however, requests are subject to airline
        terms and conditions.
      </p>
      <p>Our team will help in coordinating such requests with the airline.</p>
      <p>
        Refunds may be available for cancellations within the permitted 10% group limit, subject to airline
        conditions.
      </p>
    </div>
  </>
);

export default function ElAlGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro}
      why={{
        heading: 'Group Travel with EL AL Airlines, Made Easier',
        benefits,
      }}
      processHeading="EL AL Airlines Group Booking Process"
      termsFirst
      termsHeading="Terms & Conditions for EL AL Airlines Group Reservations"
      terms={terms}
      audienceHeading="EL AL Airlines Group Flight Booking For Every Occasion"
      audiences={audiences}
      faqHeading="Frequently Asked Questions About EL AL Airlines Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Planning Group Travel Soon? Let’s Fly EL AL Airlines',
        paragraphs: [
          'Planning flights for a group doesn’t have to be complicated. Be it a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your destination.',
          'Submit your group travel enquiry today and let our team help coordinate your group’s journey from quote to departure.',
        ],
      }}
    />
  );
}

ElAlGroupGuide.hero = hero;
ElAlGroupGuide.metaDescription =
  'Plan your EL AL Airlines group booking with Travelogroup. Explore available flight options, compare fares and get personalized booking assistance for your group’s journey.';
