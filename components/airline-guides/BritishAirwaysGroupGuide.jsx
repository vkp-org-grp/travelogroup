import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'British Airways Group Flights',
  body: 'With a long-standing history in global aviation, British Airways has grown into the flag carrier airline of the United Kingdom. The airline operates primarily from London Heathrow, connecting travellers to around 200 destinations across Europe, North America, Asia, Africa and beyond. With its extensive route network, international partnerships and range of onboard services, British Airways offers convenient travel options for groups planning domestic and international journeys.',
  meta: [
    ['Main Hub', 'London Heathrow Airport, London Gatwick'],
    ['Alliance', 'Oneworld (Founding Member)'],
    ['Fleet', 'Operates Airbus A320 family, A350 and A380 aircraft, alongside Boeing 777 and 787 Dreamliners.'],
  ],
};

const paragraphs = [
  'Booking British Airways group flights provides an added benefit of a generous baggage allowance, including one cabin bag and one personal bag, depending on the route and fare type. Through Travelogroup, travelling groups can review applicable baggage conditions while comparing flight options.',
  'Groups travelling on long-haul British Airways flights can enjoy complimentary meals and drinks across all cabins. The meal service features a vast menu, with vegetarian, vegan and halal options subject to availability, adding more convenience for groups having longer journeys.',
  'With London Heathrow as its primary hub, British Airways offers connected flight options for travellers heading to different destinations across the globe. This extensive network makes it a practical choice for groups having international or multi-destination itineraries.',
];

const audienceIntro =
  'No matter what the travel occasion is, a group journey begins long before the actual departure. From selecting suitable flight options to managing passenger information and keeping reservations organised, group travel demands multi-tasking and coordination throughout the journey. As a dedicated travel agent, Travelogroup takes the hassle out of group flight booking by providing guidance, attractive flight fares and coordination right from the initial enquiry to your departure.';

const audiences = [
  ['Business & Corporate Travel', 'For conferences, company events, incentive trips, overseas meetings and employee travel.'],
  ['Sports Teams & Clubs', 'Arrangements for athletes, coaches and management staff travelling to tournaments, competitions and international sporting events.'],
  ['Family & Friends', 'Going for holidays, reunions, milestone celebrations and overseas getaways.'],
  ['Educational Institutions', 'Including school excursions, university visits, academic programmes, student exchange programmes and study tours.'],
  ['Wedding & Celebration Groups', 'Coordinating travel for guests attending destination weddings, anniversaries and other special occasions.'],
  ['Religious & Community Groups', 'Going for pilgrimages, faith-based events, community gatherings and international programmes.'],
  ['Tour Operators & Organizers', 'Organizing tours, scheduled departures and multi-destination travel packages.'],
  ['Cruise & Vacation Groups', 'Planning cruise vacations, resort destinations and international holidays.'],
];

const faqs = [
  ['1. Can I make changes to my British Airways group reservation?', 'Yes, you can place modifications or special requests with our team. However, the confirmation of any change is subject to the airline’s terms and conditions.'],
  ['2. Does British Airways offer special fares for group bookings?', 'For group bookings, flight fares are generally different from individual flight fares. With Travelogroup you can get access to special group flight fares for multiple airlines.'],
  ['3. Can we get a student discount on British Airways group registration?', 'Schools, colleges and educational institutions planning group travel can get access to cost-effective British Airways group booking fares through Travelogroup.'],
  ['4. Is British Airways a good option for larger group travel?', 'Yes, its widespread route network, meal options and range of cabin options offer flexibility, making it a suitable option for larger group travel.'],
  ['5. How far in advance should I book British Airways group flights?', 'We advise group travellers to start planning their British Airways group journey at least 3–6 months before departure, especially if you are travelling during peak seasons.'],
];

const terms = (
  <>
    <div>
      <h3>Deposit and Payment</h3>
      <p>
        A deposit is mandatory to confirm the British Airways group booking. It is a non-refundable amount and subject
        to the applicable booking terms. Payment methods include credit card, debit card and wire transfer. The amount
        and payment deadlines will be shared by our team before the booking confirmation of your British Airways flight
        reservations.
      </p>
    </div>

    <div>
      <h3>Passenger Details</h3>
      <p>
        Travelogroup provides flexibility in updating passenger names and details. To request a correction or
        modification in passenger details, speak to our travel agent for British Airways on{' '}
        <a href={site.phoneHref}>{site.phone}</a>. However, change requests are subject to airline approval and
        conditions. Changes requested more than 60 days before departure may be permitted without a fee; on the other
        hand, requests within 60 days may involve a nominal charge.
      </p>
    </div>

    <div>
      <h3>Seats and Baggage</h3>
      <p>
        The flexibility in seat selection and baggage allowance depends on availability, fare conditions and airline
        rules. Contact our team to review the baggage allowance and restrictions prior to your British Airways group
        flight departure.
      </p>
    </div>

    <div>
      <h3>Cancellations and Refunds</h3>
      <p>
        Our team at Travelogroup understands that sometimes uncertainties may result in a change of plans. That is the
        reason we handle your cancellation requests by coordinating with the airline and bringing you the best
        available refund options. In most cases, refunds may be available for cancellations within the applicable 10%
        group limit, provided the airline’s conditions are met.
      </p>
    </div>
  </>
);

export default function BritishAirwaysGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro}
      why={{
        heading: 'What Makes British Airways Group Travel Stand Out',
        paragraphs,
      }}
      audienceHeading="Group Journeys We Arrange"
      audienceIntro={audienceIntro}
      audiences={audiences}
      termsHeading="What to Know Before Confirming Your British Airways Group Reservations"
      terms={terms}
      processAfterTerms
      processHeading="Steps to Book British Airways Group Travel Flights"
      faqHeading="Frequently Asked Questions for British Airways Flight Reservations"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Bring Your Group Together with British Airways',
        paragraphs: [
          'Planning flights for a group doesn’t have to be complicated. Be it a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your destination.',
          'Submit your group travel enquiry today and let our team help coordinate your group’s journey from quote to departure.',
        ],
      }}
    />
  );
}

BritishAirwaysGroupGuide.hero = hero;
