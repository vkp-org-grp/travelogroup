import AirlineGuideLayout from './AirlineGuideLayout';
import TextLink from '@/components/TextLink';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'China Southern Airlines Group Flights',
  body: 'Established in 1988, China Southern Airlines has become China’s major carriers, serving a wide range of domestic destinations and growing international presence. After exiting the SkyTeam alliance in 2020, China Southern now relies on codeshares, frequent flyer ties, and individual partnerships. Through its network and large fleet, the airline connects passengers to cities across Asia, Europe, North America, the Middle East and Africa. Additionally, the Airlines places emphasis on passenger comfort and service across its domestic and international operations, making it an ideal choice for group travel.',
};

// Shown as a list under the intro paragraph.
const facts = [
  ['Main Hubs', 'Guangzhou, Beijing'],
  ['Alliance', 'None'],
  ['Fleet', 'Boeing 737 and Airbus A320 for short-haul routes, and Boeing 777, 787 and Airbus A350 for long-haul flights.'],
];

const benefits = [
  ['Cabin Choices', 'From Economy to Business and First Class, the airline offers cabin options to suit different budgets and comfort preferences, including big groups having different travel requirements.'],
  ['Meal Options', 'Passengers can enjoy in-flight meal services, with menus and dining options as per the destination, flight duration and cabin class.'],
  ['In-Flight Entertainment', 'Selected aircraft feature personal entertainment systems, giving passengers access to movies, television programmes and other content during their journey.'],
  ['Lounge Access', 'Eligible passengers can use China Southern’s airport lounges to relax, enjoy refreshments and spend time comfortably before boarding.'],
];

const steps = [
  ['1. Submit Your Enquiry', 'Fill out the form with your basic travel details, or you may also contact our travel agent to book China Southern Airlines on contact no. '],
  ['2. Receive a Call', 'Our group travel agent will contact you within 24 hours to discuss your requirements.'],
  ['3. Review Your Travel Proposal', 'Receive a proposal outlining the available flight options, fares and other necessary details.'],
  ['4. Finalize the Booking', 'Review the proposal and select the option that best matches your travel schedule and budget.'],
];

const audiences = [
  ['Corporates & Businesses', 'Planning a group trip for meetings, conferences, exhibitions and other corporate events soon? Businesses organizing group travel for team executives, employees or business partners can book China Southern Airlines group travel through Travelogroup to get professional guidance in flight arrangements, making their travel hustle-free.'],
  ['Sports Teams & Athletic Clubs', 'Whether it’s a sports tournament, championship or any competition. Travelogroup provides end to end support for your flight bookings; from arranging flights for players and coaches, to last-minute queries, ensuring your a well-planned and seamless team journey.'],
  ['Religious & Community Tour', 'We assist organizers planning group tours for pilgrimages, religious conferences and community gatherings. Explore flight options and special fares based on the group’s destination and travel dates, and get dedicated booking support for your travel journey, whether it is domestic or international.'],
  ['Family & Friends', 'Having a well-planned family reunion, holiday or celebration, makes the journey more memorable. Travelogroup eases the process by simplifying your China Southern Airlines ticket booking, seating arrangements and providing full airport assistance.'],
  ['Student & Educational Groups', 'Travelogroup helps schools, universities and other education organizations in managing the booking process to make their group travel well-planned. Access exclusive group fares and keep your academic tours and educational travel well executed throughout the departure.'],
  ['Wedding Groups', 'The idea of destination weddings sounds fun until the flight coordination and guests flight booking consumes most of the time. From the initial enquiry to booking confirmation, our team takes all of that load keeping travel arrangements organized around the wedding dates.'],
  ['Tour Groups & Organizers', 'Arranging flights for a tour requires attention to departure schedules, destination connections and the overall group itinerary. We work with tour operators and agencies to book China Southern Airlines group flight options at negotiated fares while providing professional assistance throughout the process.'],
  ['Cruise & Vacation Groups', 'We help vacation planners and cruise groups coordinate flights, seating arrangements and any last-minute changes, making their group travel a well-coordinated experience for their customers.'],
];

const faqs = [
  ['Is it better to book flights as a group or individually?', 'If the group has 10 or more passengers, it is better to make a group booking to manage your travel efficiently and get special airfares. For a short group, individual booking is an ideal option.'],
  ['Is China Southern Airlines a good airline?', 'Yes, China Southern Airline is considered a solid, budget-friendly full-service airline. For those who care about affordable airfares and global connections then the airline is a good choice.'],
  ['What kind of seats are there in China Southern Airlines?', 'Economy cabins are equipped with standard slimline or cushioned reclining seats while for higher cabins seats differ as per the aircraft and route.'],
  ['How can I track my booking?', 'Travelogroup provides a single PNR to track your whole group booking and keep it organized.'],
  ['What is the deposit amount needed to pay to confirm booking through Travelogroup?', 'The deposit amount and total payment depends on the destination, airlines, cabin and other booking conditions. Our team will convey all the details before confirming the booking.'],
];

// "How to book" steps, shown between the benefits and the audience cards
const howToBook = (
  <>
    <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">How to Book China Southern Group Travel Flights</h2>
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
    <ul>
      <li>To confirm your booking, you need to pay a non-refundable deposit amount.</li>
      <li>
        The accepted payment methods by Travelogroup for China Southern group flight booking are credit card, debit card
        and wire transfer.
      </li>
      <li>Total amounts and deadlines depend on the flight fares, destination and other booking conditions.</li>
      <li>
        We allow flexibility in passengers name updation. To change the name of any passenger you can request our team.
      </li>
      <li>Name changes requested within 60 days of departure might involve a nominal charge, subject to airline approval.</li>
      <li>
        In case of any flight cancellation from your side, our team will provide full assistance. Where permitted we will
        inform you of the available refund options, subject to the airline’s group-fare terms.
      </li>
    </ul>

    <div>
      <h3>Baggage Allowance &amp; Restrictions</h3>
      <p>
        The exact baggage allowance depends on the aircraft, destination and cabin class and is printed on each
        passenger’s ticket or group itinerary. Usually for economy group travellers 1 check-in baggage and 1 carry-on
        baggage is permitted.
      </p>
      <p>
        Also, passengers travelling in{' '}
        <TextLink href="/premium-class/china-southern-airlines-business-class/">China Southern Airlines Business Class</TextLink>{' '}
        get a more generous baggage allowance than economy travellers. Travelers are advised to connect with our travel in
        case of any confusion or assistance regarding baggage restrictions.
      </p>
    </div>
  </>
);

export default function ChinaSouthernGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, facts, imageAfterFirst: true }}
      why={{
        heading: 'What Makes China Southern Airlines Worth Considering?',
        benefits,
      }}
      beforeProcess={howToBook}
      audienceHeading="Who can Benefit from Travelogroup?"
      audiences={audiences}
      termsHeading="What to Know Before Confirming Your Group Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions for China Southern Airlines"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Bring Your Group Together with China Southern Airlines',
      }}
    />
  );
}

ChinaSouthernGroupGuide.hero = hero;
ChinaSouthernGroupGuide.metaDescription =
  'Make China Southern group flight booking with ease through Travelogroup. Explore flight options, group booking details and travel arrangements for your next group journey.';
