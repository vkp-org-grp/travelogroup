import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Japan Airlines Group Flights',
  body: 'With more than seven decades of aviation experience and its wide-reaching global network, Japan Airlines connects passengers to destinations across Asia, Europe, North America and other international regions. The airline’s approach to passenger service reflects the Japanese concept of omotenashi, which focuses on thoughtful and attentive hospitality. With its main hubs at Tokyo Haneda and Narita airports, the airline also offers a choice of cabin classes, making itself an option worth considering for groups travelling together.',
  meta: [
    ['Main Hub', 'Tokyo (Haneda and Narita), Osaka, Fukuoka, Sapporo, and Okinawa.'],
    ['Alliance', 'Oneworld'],
    ['Fleet', 'Airbus A350-900 and A350-1000, along with Boeing 737-800, 767-300ER and 787 aircraft.'],
  ],
};

const benefits = [
  ['Multiple Cabin Classes', 'On selected international routes, passengers can choose from First Class, Business Class, Premium Economy and Economy Class, depending on the aircraft and route.'],
  ['Exclusive Fares', 'Get access to multiple flight options and competitive fares to book Japan Airlines group travel through Travelogroup.'],
  ['Baggage Assistance', 'Our team guides you through all the baggage formalities to ensure a smooth check-in experience.'],
  ['Seat Selection', 'Japan Airlines allows eligible passengers to select seats before departure, subject to fare conditions, seat availability and applicable restrictions.'],
];

const payment = (
  <>
    <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">
      Payment Guidelines for Japan Airlines Group Travel
    </h2>
    <p className="mt-6">
      To secure your Japan Airlines group travel booking through Travelogroup, you are required to pay a deposit
      amount. Please note that this deposit is non-refundable. We accept payments through credit cards, debit cards and
      wire transfers.
    </p>
    <p>The deposit amount and applicable deadlines for remaining payment will be shared with you before the booking is confirmed.</p>
  </>
);

const terms = (
  <ul>
    <li>
      Flight cancellation requests are subject to the terms and conditions of the confirmed group reservation. Contact
      your Travelogroup consultant to submit a cancellation request.
    </li>
    <li>Refund eligibility, applicable charges and cancellation deadlines depend on the confirmed booking conditions.</li>
    <li>
      Passengers can request name changes; however, they are subject to the applicable airline conditions. Usually name
      changes requested over 60 days before departure may be free, while later changes may incur a nominal fee, subject
      to approval.
    </li>
    <li>
      Japan Airlines check-in baggage allowances and restrictions vary depending on the route, cabin class, and
      applicable airline policies. Confirm all the details with our team before departure. For additional details, you
      can call our travel agent for Japan Airlines on <a href={site.phoneHref}>{site.phone}</a>.
    </li>
  </ul>
);

const audiences = [
  ['Corporate & Business Groups', 'Schedule Japan Airlines group flights for employees, business delegates and corporate teams attending meetings, conferences, exhibitions and international events.'],
  ['Schools & Colleges', 'Students and faculty travelling for educational tours, university visits, exchange programmes and academic competitions can book their Japan Airlines group flights and get end to end assistance from our team.'],
  ['Sports Teams & Clubs', 'Arrange flight options for players, coaches and staff travelling for sports tournaments, training camps and competitions.'],
  ['Family & Friends Vacation', 'Bring your whole family together for group holidays, celebrations and vacations across Japan or international destinations.'],
  ['Celebration Groups', 'Coordinate guest travel for destination weddings, anniversaries and special occasions, helping bring together guests travelling from different cities and countries.'],
  ['Religious & Community Groups', 'Plan group journeys for pilgrimages, religious gatherings, cultural events, conventions and community trips.'],
  ['Tour Operators & Travel Organizers', 'Explore Japan Airlines flight options for escorted tours, holiday packages, sightseeing groups and multi-city travel itineraries.'],
  ['Cruise & Vacation Deals', 'Arrange flight options around cruise departures, resort stays and holiday schedules to help keep your group’s travel plans aligned.'],
];

const faqs = [
  ['Can I book domestic and international Japan Airlines group flights through Travelogroup?', 'Yes, just share your Japan Airlines travel dates, destination and basic details; our team will share a proposal with all the available options.'],
  ['How much deposit is required for a Japan Airlines group booking?', 'The deposit amount depends on the itinerary and applicable booking conditions. Our team will share the deposit requirement, payment schedule and other details before you confirm your booking.'],
  ['Can passenger names be changed after booking?', 'Yes, name changes can be done but they are subject to the applicable airline conditions. Contact your Travelogroup consultant to confirm the available options and request a modification.'],
  ['How early should I enquire about Japan Airlines group flights?', 'It is advisable to enquire well in advance, particularly during busy seasons, so that you get more time to review available flight options and coordinate everyone’s travel details.'],
  ['Can I compare flight options before confirming my group booking?', 'Yes. You can review the available flight options and fares given in your travel proposal before deciding which itinerary works best for your group.'],
];

export default function JapanGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro}
      why={{
        heading: 'Make Your Japan Airlines Group Travel Easier!',
        intro:
          'Whether your group is travelling within Japan or heading overseas, you can explore Japan Airlines group flight options with booking assistance from Travelogroup.',
        benefits,
      }}
      beforeProcess={payment}
      processHeading="Step-by-Step Guide to Book Japan Airlines Group Flights"
      termsFirst
      termsHeading="Terms and Conditions for Japan Airlines Group Travel"
      terms={terms}
      audienceHeading="Who Do We Arrange Japan Airlines Group Travel for?"
      audiences={audiences}
      faqHeading="Frequently Asked Questions for Japan Airlines Group Bookings"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Your Japan Airlines Group Travel Starts Here!',
        paragraphs: [
          'Planning flights for a group doesn’t have to be complicated. Be it a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your destination.',
          'Submit your group travel enquiry today and let our team help coordinate your group’s journey from quote to departure.',
        ],
      }}
    />
  );
}

JapanGroupGuide.hero = hero;
JapanGroupGuide.metaDescription =
  'Book Japan Airlines group travel with Travelogroup. Explore multiple flight options and get personalized assistance for your group booking.';
