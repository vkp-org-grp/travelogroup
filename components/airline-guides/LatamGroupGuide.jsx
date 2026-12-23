import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'LATAM Airlines Group Flights',
  body: 'Formed in 2012, LATAM is a Chilean-Brazilian multinational airline group created from the merger of Chile’s LAN Airlines and Brazil’s TAM Airlines. Since its establishment, LATAM has developed its strong presence across several Latin American markets, flying to both domestic and international destinations. After leaving Oneworld in May 2020, the airlines formed a strategic partnership with Delta Air Lines offering codeshares, and shared airport terminals at major hubs. The airline group plays an important role in connecting South America with the rest of the world, making it a great option for groups planning regional trips, international holidays and business travel.',
};

// Shown as a list under the intro paragraph.
const facts = [
  ['Main Hubs', 'Santiago, São Paulo, Lima, Bogotá.'],
  ['Alliance', 'None'],
  ['Fleet', 'Airbus A320 family aircraft for short and medium-haul routes, and Boeing 767, 777 and 787 aircraft for longer journeys.'],
];

const benefits = [
  [null, 'Passengers can choose from Economy, Premium Economy and Premium Business, as per their preference. The options allow group travelers to balance their travel budgets and onboard comfort.'],
  [null, 'LATAM’s inflight dining includes both regional and international flavors. However the meal options may vary by cabin, route and flight duration, with more exquisite dining services available on selected international or business class flights.'],
  [null, 'Passengers can stay entertained throughout their journey with a wide range of inflight entertainment streaming the latest content on their screens.'],
  [null, 'Eligible passengers can access LATAM Lounges at selected airports, including Santiago, Lima, São Paulo, Bogotá and Buenos Aires offering great food & beverages, Wi-Fi, workspaces and relaxation areas.'],
];

const steps = [
  ['1. Submit Your Enquiry', 'Fill out the form with your basic travel details, or you may also contact our travel agent to book LATAM Airlines on contact no. '],
  ['2. Receive a Call', 'Our group travel agent will contact you within 24 hours to discuss your requirements.'],
  ['3. Review Your Travel Proposal', 'Receive a proposal outlining the available flight options, fares and other necessary details.'],
  ['4. Finalize the Booking', 'Review the proposal and select the option that best matches your travel schedule and budget.'],
];

// Each card: the group type as the title, followed by who they are and what they travel for.
const audiences = [
  ['Businesses & Corporate', 'Traveling for meetings, conferences, exhibitions and corporate events with their teams and clients.'],
  ['Schools, Universities & Educational Institutions', 'Planning academic tours, student exchange programmes and educational competitions.'],
  ['Sports & Athletic Tours', 'Travelling for a tournament, championship or sporting competition with players, coaches and management staff.'],
  ['Family & Friends', 'Traveling either domestic or internationally for any celebration, getaways or reunions.'],
  ['Wedding Groups', 'Having families and guests travelling from different cities for a destination wedding.'],
  ['Religious & Community Groups', 'Going for pilgrimages, religious conferences, retreats and community gatherings.'],
];

const faqs = [
  ['Is the LATAM Airlines economy good?', 'Yes, LATAM economy class has a reputation of being solid, practical, and one of the more reliable options in South America.'],
  ['Does LATAM give food on international flights?', 'Yes, LATAM Airlines provides complimentary food and drinks on international flights, however, the exact menu and service depends on flight duration, aircraft, and your cabin.'],
  ['How safe are LATAM flights?', 'LATAM flights are generally considered safe as they follow international aviation safety standards and maintain IATA Operational Safety Audit registration.'],
  ['How early should I enquire about LATAM Airlines group flights?', 'We advise travelers to enquire well in advance at least 6 months prior, particularly during busy seasons so that you get more time to review available flight options.'],
  ['Can I compare flight options before confirming my group booking?', 'Yes. You can review the available flight options and fares given in your travel proposal before deciding which option works best for your group.'],
];

// "How to make a booking" steps, shown after the audience cards
const howToBook = (
  <>
    <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">How to Make LATAM Airlines Group Booking</h2>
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
      <h3>Payments and deadlines</h3>
      <p>
        To confirm your reservation for LATAM group flight booking, deposit is mandatory to pay. The deposit is
        non-refundable and subject to the applicable booking terms. For your convenience, we accept payments through
        credit card, debit card and wire transfer. The exact amount and payment deadlines will be shared by our team
        before the booking confirmation.
      </p>
    </div>

    <div>
      <h3>Passenger Details</h3>
      <p>
        To request a correction or change in passenger details, you can speak to our travel agent for LATAM Airlines
        through contact no. <a href={site.phoneHref}>{site.phone}</a>. However, change requests are subject to airline
        approval and conditions. Changes requested more than 60 days before departure may be permitted without a fee,
        while requests within 60 days may involve a nominal charge.
      </p>
    </div>

    <div>
      <h3>Baggage Allowance</h3>
      <p>
        The exact baggage allowance depends on the destination, cabin fare conditions and airline rules. For travellers
        wanting to carry extra luggage, the higher baggage allowance available with LATAM Airlines Business Class flights
        can be beneficial. For any support relating to baggage you may contact our team to have a smooth departure.
      </p>
    </div>

    <div>
      <h3>Cancellations</h3>
      <p>
        We understand that change of plans happens because of uncertainties. That is the reason, our team handles your
        cancellation requests by coordinating with airlines and offering you the best available refund options.
      </p>
    </div>
  </>
);

export default function LatamGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, facts, imageAfterFirst: true }}
      why={{
        heading: 'What Sets LATAM Airlines Apart?',
        benefits,
      }}
      termsFirst
      termsHeading="What to Know for LATAM Airlines Travels & Deals"
      terms={terms}
      audienceHeading="Who Do We Cater To For LATAM Airlines Group Flight Booking?"
      audiences={audiences}
      afterAudience={howToBook}
      faqHeading="Frequently Asked Questions for LATAM Airlines Reservations"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Travel as One with LATAM Airlines',
      }}
    />
  );
}

LatamGroupGuide.hero = hero;
LatamGroupGuide.metaDescription =
  'Plan LATAM group flight booking with Travelogroup. Explore booking options, group travel benefits and professional guidance for a smooth journey together.';
