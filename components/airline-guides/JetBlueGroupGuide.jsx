import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';

// Phrases shown in bold wherever they appear in the body text.
const BOLD = /\b(JetBlue Airlines (?:group travel|group flights|flight booking)|JetBlue group flight arrangements)\b/gi;

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Jet Blue Airways Group Flights',
  body: 'With a wide network, Jet Blue Airways connects key destinations across the United States with several cities across Caribbean, Latin America and Europe. With a strong presence in major domestic cities and growing international connectivity, the airline offers travellers various options for planning group journeys across the world.',
};

// Shown as a list under the intro paragraph.
const facts = [
  ['Main Hubs & Focus Cities', 'New York (JFK), Boston, Fort Lauderdale, Orlando, Los Angeles and San Juan.'],
  ['Alliance', 'Not a member of any major global airline alliance.'],
  ['Fleet', 'Airbus A320 and A321 aircraft, including A321neo and A321LR variants for selected longer-haul routes.'],
];

const benefits = [
  [null, 'Enjoy comfortable seating along with inflight entertainments across various cabin options, to keep yourself occupied throughout the journey.'],
  [null, 'Passengers can stay connected through free-wifi available on selected airlines.'],
  [null, 'Usually, JetBlue Airways also provides complimentary snacks & beverages even during domestic flights.'],
  [null, 'JetBlue also assigns a block of seats together for family friends travelling together.'],
];

const steps = [
  ['1. Submit Your Enquiry', 'Fill out the form with your basic travel details, or you may also contact our travel agent to book Jetblue Airlines on '],
  ['2. Receive a Call', 'Our group travel agents will contact you within 24 hours to discuss your requirements.'],
  ['3. Review Your Travel Proposal', 'Receive a proposal outlining the available flight options, fares and other necessary details.'],
  ['4. Finalize the Booking', 'Review the proposal and select the option that best matches your travel schedule and budget.'],
];

const audiences = [
  ['Corporate & Business', 'Planning a conference, business meeting or company retreat? Explore JetBlue group flight arrangements to keep your team’s travel organised.'],
  ['Schools & Educational Institutions', 'From school and college tours to academic events and student exchange programmes, make travel planning easier for students and faculty.'],
  ['Sports Teams & Clubs', 'Whether travelling for tournaments, championships or training events, coordinate flight arrangements for players, coaches and support staff.'],
  ['Family & Friends Getaways', 'Bringing everyone together for a holiday, reunion or trip?'],
  ['Wedding & Celebration Groups', 'From destination weddings to milestone celebrations, help guests travelling from different places come together for the occasion.'],
  ['Religious & Community Groups', 'Planning a pilgrimage, spiritual retreat, community gathering or faith-based event? Explore multiple flight options and get dedicated assistance in coordinating bookings and passenger details.'],
  ['Tour Operators & Travel Organisers', 'Organising a group tour, be it an international holiday or multi-destination itinerary, involves a lot of planning. Let our travel specialists guide you throughout the process for a hassle-free journey.'],
  ['Cruise & Vacation Groups', 'Getting everyone to the port or holiday destination on time? Get a track of your whole booking under one organized system to make your entire journey more manageable.'],
];

const faqs = [
  ['Can I book domestic and international group flights through Travelogroup?', 'Yes. You can book both domestic and international group flights. Just share your destinations, dates, and travel requirements to explore available flight options.'],
  ['How early should I enquire about group flights?', 'Usually early planning is advised to give you more time to compare fares, and explore flight options. The ideal timeline depends on your destination and travel dates.'],
  ['Can I compare flight options before confirming?', 'Yes. You can explore multiple flight options and fare proposals before selecting the itinerary that suits your group.'],
  ['Does my JetBlue flight include a meal?', 'Meal inclusions depend on the route and cabin class. Usually on standard economy and short-haul flights meals are not provided.'],
  ['Is JetBlue a good airline?', 'JetBlue is generally considered a good air travel experience for the money, especially in economy and business class.'],
];

// "How to book" steps, shown between the benefits and the policies
const howToBook = (
  <>
    <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">How to Book Group Flights</h2>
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
  <>
    <div>
      <h3>Deposit Guidelines</h3>
      <p>
        A deposit is mandatory to secure your <strong>JetBlue Airlines flight booking</strong>, given that the deposit amount remains
        non-refundable. The accepted payment methods by Travelogroup are credit card, debit card and wire transfer.
      </p>
      <p>Payment amounts and deadlines may vary depending on the flight fares, destination and other booking conditions.</p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>Travelogroup allows changing passenger names and details on the following conditions.</p>
      <ul className="mt-4">
        <li>Name updates are subject to the applicable airline conditions.</li>
        <li>You must contact your travel agent to request modifications.</li>
        <li>
          Changes requested more than 60 days before departure may be permitted without any fee, while changes
          requested within 60 days of departure might involve a nominal charge, subject to approval.
        </li>
      </ul>
    </div>

    <div>
      <h3>Flight Cancellations</h3>
      <p>
        Cancellation requests can be made through our team members, however requests are subject to airline terms and
        conditions. Refunds may be available for cancellations within the permitted 10% group limit, subject to airline
        conditions.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Usually 1 cabin baggage, 1 checked baggage (50lbs) and 1 personal item is complimentary. Baggage allowance is one
        of the key differences, with JetBlue Airways Business Class flights offering passengers more baggage capacity than
        Economy Class.
      </p>
      <p>Exact check-in baggage and carry-on allowances depend on the fare, route and airline policies.</p>
    </div>
  </>
);

export default function JetBlueGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      boldPattern={BOLD}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, facts }}
      why={{
        heading: 'JetBlue Airlines Group Reservations, Made Easier with Travelogroup',
        benefits,
      }}
      beforeProcess={howToBook}
      termsFirst
      termsHeading="Group Travel: Booking Policies"
      terms={terms}
      audienceHeading="Group Travel for Business, Leisure & Everything Between"
      audiences={audiences}
      faqHeading="Frequently Asked Questions About Group Booking"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Your JetBlue Group Travel Starts Here',
      }}
    />
  );
}

JetBlueGroupGuide.hero = hero;
JetBlueGroupGuide.metaDescription =
  'Explore multiple flights options, exclusive fares and end to end professional support for Jet Blue Airways group booking through Travelogroup.';
