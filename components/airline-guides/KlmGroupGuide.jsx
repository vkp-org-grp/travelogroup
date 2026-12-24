import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'KLM Group Flights for Your Next Journey',
  body: [
    'Travelling together can be a lot easier if your flight options are all in one place. Travelogroup helps you to explore the KLM group booking options for business trips, educational trips, family holidays and all sorts of other journeys.',
    'Just let us know your travel dates, your destinations and the number of passengers and we’ll be able to put together a suitable flight quotation. We can then go on to assist with the booking and advise you on the booking terms.',
  ],
};

const whyParagraphs = [
  'KLM Royal Dutch Airlines operates a network of routes to various destinations throughout Europe and internationally. Its principal hub is at Amsterdam Airport Schiphol where it provides connections to a number of destinations.',
  'For travellers travelling together KLM may be able to offer group booking arrangements on certain routes. The exact conditions available will vary depending on the itinerary, the operating airline and the departure market.',
  'Some features of its group travel service may include:',
];

const benefits = [
  ['Group fare quotes', 'Ask for a fare quote based on your route and dates of travel.'],
  ['Booking flexibility', 'Eligible bookings may include an option period to review the offer before confirmation.'],
  ['Passenger information', 'passenger names can normally be submitted in accordance with the agreed booking timescale.'],
  ['Name changes', 'possible prior to ticket issue subject to the relevant conditions.'],
  [null, 'Seatings will vary depending on availability and the terms of the booking.'],
];

const audiences = [
  ['Corporate and Business Teams', 'Companies attending conferences, client meetings, exhibitions or training courses can have flights arranged for their staff. A shared itinerary can also be of great assistance in terms of planning arrivals for the team.'],
  ['Schools and Educational Institutions', 'Schools, colleges and universities can enquire about flights for academic visits, exchange programmes, competitions and overseas study tours.'],
  ['Families and Friends', 'Planning an international holiday with relatives or friends? A group booking can be used to collate all the travel details rather than dealing with each passenger individually.'],
  ['Sports Teams', 'Any sports clubs or teams that are travelling out for tournaments, fixtures or training camps can query us regarding suitable flights for the players and staff.'],
  ['Wedding and Event Groups', 'Guests attending a destination wedding, a family celebration, or another special event can request help with flights to the event location.'],
];

const steps = [
  ['1. Share Your Journey Details', 'Give us the cities of departure and arrival, preferred dates, number of passengers and any other relevant travel requirements.'],
  ['2. Review the Available Quote', 'Once you’ve established a list of suitable options, you’ll need to go through the proposed fare, the itinerary and the relevant booking conditions prior to booking.'],
  ['3. Confirm the Reservation', 'Once you’ve accepted the offer, just follow the confirmation and payment instructions that were sent over in relation to the booking.'],
  ['4. Submit Passenger Details', 'Provide the passenger details as required within the agreed timeframe and ensure that the names and other details match up with the relevant travel documents.'],
  ['5. Prepare for Departure', 'Check your ticket details, baggage allowance and flight schedule prior to travel. Ensure the booking details are all to hand for all passengers.'],
];

const conditions = [
  ['Passenger eligibility', 'for the group service is generally 10 or more passengers travelling together on at least one flight. Eligibility is of course dependent on the itinerary and the operating carrier.'],
  ['Fare and payment', 'The quotation will set out the relevant fare, the payment schedule and the deadlines. These should all be checked prior to confirmation.'],
  ['Passenger names', 'name submission and name correction rules will vary depending on the booking conditions. Some changes may be permitted prior to ticket issue.'],
  ['Baggage and seating', 'allowances and seat options will vary according to the ticket conditions and the itinerary selected.'],
  ['Flight changes and cancellations', 'any change or cancellation is subject to the terms agreed for the reservation.'],
];

const faqs = [
  ['1. What’s the number of passengers required for a KLM group booking?', 'KLM’s group travel service is generally for 10 or more passengers travelling together on at least one flight. Eligibility is subject to route and operating carrier.'],
  ['2. How can I request a KLM group flight quotation?', 'Just let Travelogroup have your departure city, destination, travel dates and number of passengers and they’ll be able to look at the options and provide you with a quote.'],
  ['3. Can passenger names be changed after a KLM group booking?', 'Name changes may be allowed prior to the issue of the ticket under certain conditions. The relevant rules should be checked against the booking agreement.'],
  ['4. Are KLM group fares available on all routes?', 'Not in any way necessarily. It will depend on the route, the operating airline and the relevant group booking conditions.'],
  ['5. How do I check the status of my KLM Dutch Airlines flight?', 'You can check the most up to date flight information via KLM’s official flight status service using your flight number or route. Check again shortly before you head to the airport as schedules are subject to change.'],
];

// "How to arrange" steps, shown after the audience cards
const howToArrange = (
  <>
    <h2 className={H2}>How to Arrange a KLM Royal Dutch Airlines Group Booking</h2>
    <p className="mt-6">
      The booking process kicks off with your travel details. The more accurate the information you provide the better
      the team can check up suitable options.
    </p>
    <div className="mt-8 space-y-6">
      {steps.map(([title, text]) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  </>
);

const terms = (
  <>
    <p>
      Group bookings may be subject to different conditions from individual ticket bookings. The actual terms will
      depend on the route, the fare offer and the booking agreement.
    </p>
    <ul>
      {conditions.map(([t, text]) => (
        <li key={t}>
          <strong>{t}:</strong> {text}
        </li>
      ))}
    </ul>
  </>
);

// Quote request: shown after the terms
const quoteBlock = (
  <>
    <h2 className={H2}>Request a KLM Group Flight Quote</h2>
    <p className="mt-6">
      Planning a trip with colleagues, students, family or teammates? Drop us your travel details and we’ll look at the
      KLM Airlines Group flights available.
    </p>
    <p>
      Travelogroup can handle enquiries and the booking process, including providing information on the proposed
      itinerary and booking conditions.
    </p>
    <p>
      Call: <a href={site.phoneHref}>{site.phone}</a>
    </p>
  </>
);

export default function KlmGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      why={{
        heading: 'Why choose KLM for group travel?',
        paragraphs: whyParagraphs,
        benefits,
      }}
      audienceHeading="KLM Airlines Group Travel for Different Occasions"
      audienceIntro="KLM Airlines Group Travel can be used for a number of types of journey. The type of journey and the passenger details will determine which of the booking options is most appropriate."
      audiences={audiences}
      afterAudience={howToArrange}
      termsHeading="KLM Group Booking Terms and Conditions"
      terms={terms}
      afterTerms={quoteBlock}
      faqHeading="Frequently Asked Questions"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Plan Your Journey with Travelogroup',
      }}
    />
  );
}

KlmGroupGuide.hero = hero;
KlmGroupGuide.metaDescription =
  'Arrange KLM group flights for corporate teams, students, families and sports groups. Get assistance with group fares and reservations through Travelogroup.';
