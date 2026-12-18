import AirlineGuideLayout from './AirlineGuideLayout';
import TextLink from '@/components/TextLink';
import { site } from '@/data/site';

// Phrases shown in bold wherever they appear in the body text.
const BOLD = /\b(American Airlines group (?:travel|booking|flight bookings))\b/gi;

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'American Airlines Group Flights',
  body: 'American Airlines offers a broad range of domestic and international flight networks, connecting major cities across the United States with destinations around the world. Its well-connected network brings routing options convenient for group travel.',
};

// Shown as a list under the intro paragraph.
const facts = [
  ['Main Hubs', 'Charlotte, Chicago, Dallas/Fort Worth, Los Angeles, Miami, New York and Phoenix'],
  ['Alliance', 'Oneworld'],
  ['Fleet', 'Airbus A320 and Boeing 737 aircraft for domestic routes, along with Boeing 787 Dreamliners for long-haul flights.'],
];

const benefits = [
  [null, 'Get access to competitive fare options for your group travel tailored to your travel dates, destination and itinerary.'],
  [null, 'Passengers travelling on long-haul international routes can enjoy complimentary meals and beverages, with additional meal services depending on the flight.'],
  [null, 'Keep your electronic devices charged and connected to the internet through free Wi-Fi power outlets or USB ports on selected aircrafts.'],
];

const steps = [
  ['1. Submit Your Enquiry', 'Fill out the form with your basic travel details, or you may also contact us at '],
  ['2. Receive a Call', 'Our group travel agents will contact you within 24 hours to discuss your requirements.'],
  ['3. Review Your Travel Proposal', 'Receive a proposal outlining the available flight options, fares and other necessary details.'],
  ['4. Finalize the Booking', 'Review the proposal and select the option that best matches your travel schedule and budget.'],
];

const audiences = [
  ['Corporate Travel', 'Companies, corporate teams and professionals travelling for meetings, exhibitions, conferences or events.'],
  ['Academic Groups', 'Schools, universities and educational groups planning academic trips or student exchange programmes.'],
  ['Sports Events', 'Sports teams, coaches and associations travelling for tournaments, matches and championships.'],
  ['Wedding Groups', 'Wedding planners, families and guests travelling for destination weddings.'],
  ['Tour Groups', 'Tour operators and organised groups planning sightseeing trips and multi-city itineraries.'],
  ['Cruise & Vacation Groups', 'Cruise passengers and holiday groups arranging flights to their cruise departure destinations.'],
  ['Family & Friends', 'Families and social groups planning holidays, reunions and special occasions together.'],
  ['Religious Communities', 'Pilgrimage groups, faith-based communities and spiritual organisations travelling together.'],
];

const faqs = [
  ['Are group fares cheaper than individual flight tickets?', 'Group fares may have different pricing and booking conditions compared with individual tickets. Travelogroup lets you explore the most competitive group fare options based on your passenger count, destination and travel dates.'],
  ['How can I request a name change on group booking?', 'Contact our travel agent for American Airlines on +1-888-608-7453 with the details to get assistance with the process.'],
  ['How many people can I book in one reservation?', 'For a group booking 10 or more passengers are required to be traveling on the same dates, destination and aircraft.'],
  ['Is American Airlines a good airline?', 'American Airlines is considered a decent airline, for direct quotes and competitive fares.'],
  ['Can I include connecting flights in my group itinerary?', 'Yes. You can share your route preferences while submitting your enquiry. Our team will find suitable itinerary options based on flight availability and your group’s travel requirements.'],
];

// "Booking process" steps, shown between the benefits and the audience cards
const howToBook = (
  <>
    <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">Booking Process for American Airlines</h2>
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

const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const terms = (
  <>
    <div>
      <h3>1. Deposits and Payment Deadlines</h3>
      <p>
        To confirm your <strong>American Airlines group booking</strong>, a non-refundable deposit is required to be paid. For your
        convenience, we accept payments through credit card, debit card and wire transfer.
      </p>
      <p>Deposit amounts may vary depending on the itinerary and group booking conditions.</p>
      <p>Payment deadlines are communicated during the booking process.</p>
    </div>

    <div>
      <h3>2. Passenger Name Changes</h3>
      <p>
        Travelogroup allows passenger name changes, subject to the conditions mentioned below.
      </p>
      <div className="mt-4 max-w-[760px] overflow-x-auto">
        <table className="w-full border-collapse text-[15px]">
          <thead className="bg-paper text-navy">
            <tr>
              <th scope="col" className={CELL}>Request Period</th>
              <th scope="col" className={CELL}>Applicable Condition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={CELL}>More than 60 days before departure</td>
              <td className={CELL}>May be permitted without a fee, subject to approval.</td>
            </tr>
            <tr>
              <td className={CELL}>Within 60 days of departure</td>
              <td className={CELL}>A nominal charge may apply, subject to approval.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div>
      <h3>3. Flight Changes and Cancellations</h3>
      <p>
        Not every travel journey goes ahead as planned, and we understand that and help you proceed with the
        cancellation requests. Our team coordinates with airlines to check available options and refund
        eligibility.
      </p>
    </div>

    <div>
      <h3>4. Baggage Allowances</h3>
      <p>
        Baggage allowance may depend on the route and airline policies. Passengers traveling in <TextLink href="/premium-class/american-airlines-business-class/">American Airlines Business Class</TextLink> Flights are offered a generous allowance in terms of baggage. For a
        smooth check-in experience, check the baggage restrictions with the group travel agent beforehand.
      </p>
    </div>
  </>
);

export default function AmericanGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      boldPattern={BOLD}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, facts }}
      why={{
        heading: 'Simplify Your American Airlines Group Travel',
        benefits,
      }}
      beforeProcess={howToBook}
      audienceHeading="Who Benefits from Travelogroup?"
      audiences={audiences}
      termsHeading="American Airlines Group Reservation Booking Guidelines"
      terms={terms}
      faqHeading="Frequently Asked Questions"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Your American Airlines Group Journey Awaits!',
      }}
    />
  );
}

AmericanGroupGuide.hero = hero;
AmericanGroupGuide.metaDescription =
  'Make your American Airlines group booking hassle-free. Explore multiple flight options, negotiated fares and dedicated booking assistance from Travelogroup.';
