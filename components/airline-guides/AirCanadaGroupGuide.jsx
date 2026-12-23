import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Air Canada Group Flights',
  body: [
    'Air Canada, being Canada’s largest airline and its flag carrier, and serving more than 180 airports across six continents is also a founding member of Star Alliance. Founded in 1937, Air Canada provides dedicated booking arrangements and access to an extensive global network through its airline partners.',
    'The airline operates a mixed fleet of Airbus and Boeing aircraft offering varied onboard experience to its passengers. Its network coverage and connections to major global destinations make it a relevant choice for groups travelling for business, leisure, education and any special events.',
  ],
};

// Shown as a list under the intro paragraphs.
const facts = [
  ['Main Hubs', 'Toronto, Montréal, Vancouver'],
  ['Alliance', 'Star Alliance (Founding Member)'],
  ['Fleet', 'A mixed fleet of Airbus and Boeing aircraft, including the Airbus A220-300, A320, A321, A330-300, and 787 Dreamliner family.'],
];

const benefits = [
  [null, 'Air Canada offers reduced fares for eligible groups, which can be arranged up to 11 months prior to the departure date, allowing travelers to plan their journeys well in advance.'],
  [null, 'For eligible group bookings, Canada allows the passengers to reserve a block of seats, making the journey more convenient. This feature is especially useful for families and friends wanting to sit together.'],
  [null, 'Passengers can enjoy the enRoute inflight entertainment system, offering a wide selection of latest movies, shows, music, and audiobooks on equipped aircrafts. The available content and entertainment system might vary depending on the aircraft and route.'],
  [null, 'International economy groups travelling on applicable routes can enjoy complimentary meals, including a hot entrée, salad, bread and dessert on flights departing to or from Canada.'],
];

const steps = [
  ['1. Submit Your Enquiry', 'Fill out the form with your basic travel details, or you may also contact our travel agent to book Air Canada Airlines on contact no. '],
  ['2. Receive a Call', 'Our group travel agents will contact you within 24 hours to discuss your requirements.'],
  ['3. Review Your Travel Proposal', 'Receive a proposal outlining the available flight options, fares and other necessary details.'],
  ['4. Finalize the Booking', 'Review the proposal and select the option that best matches your travel schedule and budget.'],
];

const audiences = [
  ['Businesses & Corporates', 'Organizing team meetings, conferences, exhibitions and corporate events.'],
  ['Schools, Universities', 'Planning academic tours, student exchange programmes and educational competitions.'],
  ['Sports & Athletic Tours', 'Travelling for a tournament, championship or international sports competition with players, coaches and support staff.'],
  ['Tour & Travel Operators', 'Tour agents searching to book Air Canada Airline tickets for escorted tours, holiday packages, and multi-destination itineraries.'],
  ['Cruise & Vacation Groups', 'Arranging vacation packages or cruise travel for a large group.'],
  ['Family & Friends', 'Traveling domestic or internationally for any celebration, get together and reunions.'],
  ['Wedding Groups', 'Going to celebrate destination weddings and arranging flights for different guests.'],
  ['Religious & Community Groups', 'Travelling for religious conferences, pilgrimages, retreats and community gatherings.'],
];

const faqs = [
  ['Does Air Canada do group bookings?', 'Yes, Air Canada have group booking option for 10 or more passengers flying together on the same date, flight, and destination.'],
  ['What travel group is Air Canada part of?', 'Air Canada is the founding member of Star Alliance which was established in 1997.'],
  ['Is Air Canada a good or bad airline?', 'Air Canada is generally considered a solid option given its global connectivity. It has also been named a top North American carrier several times.'],
  ['What are the top 3 airlines in Canada?', 'Usually Air Canada, WestJet and Porter Airlines are considered the top 3 airlines in Canada.'],
  ['How can I check and track my Air Canada group booking?', 'Travelogroup keeps your group travel organized through a single PNR which allows you to track your booking.'],
];

// "How to book" steps, shown after the reservation conditions
const howToBook = (
  <>
    <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">Steps For Air Canada Airlines Group Travel Booking</h2>
    <div className="mt-8 space-y-6">
      {steps.map(([title, text], i) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>
            {text}
            {i === 0 && <a href={site.phoneHref}>{site.phone}</a>}
            {i === 0 && '.'}
          </p>
        </div>
      ))}
    </div>
  </>
);

const terms = (
  <ul>
    <li>
      <strong>Initial Deposit:</strong> An initial deposit or booking fee is required to be paid and the deposit amount
      remains non-refundable.
    </li>
    <li>
      <strong>Final Payment:</strong> The remaining balance must be paid by the deadline specified in the group
      agreement.
    </li>
    <li>
      <strong>Passenger Information:</strong> Travelers must submit the group passenger name list which can later be
      modified by requesting our travel agent for Air Canada through contact no.{' '}
      <a href={site.phoneHref}>{site.phone}</a>. Change requests are subject to airline approval and conditions.
    </li>
    <li>
      <strong>Cancellations:</strong> Travelogroup provides full assistance in case of any cancellation and refund
      process for Air Canada group travel by coordinating with the airlines. In most cases, refunds may be available, for
      cancellations within the applicable 10% group limit, provided the airline’s conditions are met.
    </li>
    <li>
      <strong>Baggage Restrictions:</strong> Usually Canada allows one checked bag per passenger, one standard carry-on
      bag and one personal item, subject to fare and route restrictions. However, passengers traveling in Air Canada
      Business Class enjoy a significant baggage allowance as compared to economy ones. Travelogroup provides airport
      assistance including baggage allowance guidance to ensure a smooth departure.
    </li>
  </ul>
);

export default function AirCanadaGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, facts, imageAfterFirst: true }}
      why={{
        heading: 'Why Travel with Air Canada for Your Group Journey?',
        benefits,
      }}
      termsFirst
      termsHeading="Air Canada Airline Reservation Conditions You Should Know"
      terms={terms}
      afterTerms={howToBook}
      audienceHeading="Air Canada Group Booking for Every Type of Traveller"
      audiences={audiences}
      faqHeading="Frequently Asked Questions for Air Canada Airlines"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Take Your Group Further With Air Canada',
      }}
    />
  );
}

AirCanadaGroupGuide.hero = hero;
AirCanadaGroupGuide.metaDescription =
  'Travelling with a large group? Plan Air Canada group booking through Travelogroup to get professional guidance and special airfares';
