import AirlineGuideLayout from './AirlineGuideLayout';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Swiss International Airlines Group Flights',
  body: 'Established in 2002 and widely known for connecting Switzerland with destinations all over the globe, SWISS International Air Lines is the country’s leading airline. Combining Swiss heritage with modern aviation services and a thoughtfully designed onboard experience, Swiss Airlines focuses on refining the travel experience with its continued investments in aircraft improvement.',
  meta: [
    ['Main Hubs', 'Zurich and Geneva'],
    ['Alliance', 'Star Alliance'],
    ['Fleet', 'Operates Airbus A220, A320 along with Boeing 777-300ER aircraft.'],
  ],
};

const benefits = [
  [null, 'Scroll through multiple domestic & international flight options at competitive fares for your Swiss Airlines group travel.'],
  [null, 'Enjoy flexibility in terms of seating reservation and passenger name changes depending on the route, aircraft and other airline conditions.'],
  [null, 'Get professional guidance on your group travel bookings. From initial enquiry to your departure, our team ensures your journey stays uninterrupted by providing end to end coordination.'],
];

const audiences = [
  ['Corporates & Businesses', 'Having meetings, conferences, exhibitions and other corporate events coming soon? Businesses organizing group travel for employees, executives or business partners can book Swiss Airlines group travel with Travelogroup to get full coordination in flight arrangements, making their travel hassle-free.'],
  ['Sports Teams & Athletic Clubs', 'Be it a sports tournament, championship or any international competition, our team provides end to end guidance for your Swiss Airlines group flight bookings. From arranging flights for players and coaches to last-minute queries, we make sure your team journey stays well planned and seamless.'],
  ['Religious & Community Tour', 'We assist organizers with Swiss Airlines group booking for pilgrimages, religious conferences, retreats and community gatherings. Explore flight options based on the group’s destination and travel dates, and we will provide booking support for your travel journey, whether it is domestic or international.'],
  ['Family & Friends', 'Thinking of planning a family reunion, holiday or celebration? Keep it well-planned and organized with Travelogroup. We ease the process by simplifying your Swiss Airlines flight booking and seating arrangements, and providing full airport assistance.'],
  ['Student & Educational Groups', 'Keep your academic tours and educational travel journey well executed and smooth through to departure. We assist schools, universities and other education organizations in managing the booking process to make their group travel well-planned.'],
  ['Wedding Groups', 'Destination weddings are fun, but coordinating flights of guests travelling from different locations needs considerable time and planning. From the initial enquiry to booking confirmation, we take all of that load, keeping travel arrangements organized around the wedding dates.'],
  ['Tour & Vacation Deals for Swiss Airlines', 'Planning a cruise holiday or resort getaway with a group? Tour organizers arranging either a domestic tour or an international group travel, let our team take the hassle and streamline the process, giving you flight options that fit the entire planned itinerary. From providing negotiated Swiss Airlines vacation deals to assisting you throughout the booking process, we keep your journey aligned with your holiday plans.'],
];

const faqs = [
  ['1. Are Swiss Airlines group fares cheaper than individual flight tickets?', 'Group fares have different pricing and booking conditions compared with individual tickets. With Travelogroup, you can get access to the most competitive group fares based on your destination and travel dates.'],
  ['2. Can I cancel my Swiss Airlines group booking made through Travelogroup?', 'Yes, you can request cancellation of your Swiss Airlines group booking through Travelogroup. Our team will coordinate with the airline to update you regarding the refund, if applicable.'],
  ['3. Can I request a name change on a Swiss Airlines group booking?', 'Yes. Travelogroup allows passenger name change requests for group travellers. You just need to contact our travel agent for Swiss Airlines on +1-888-608-7453 with the details to get assistance with the process.'],
  ['4. Is the deposit for a Swiss Airlines group booking refundable?', 'The deposit received to confirm your Swiss Air group booking online through Travelogroup is non-refundable and is subject to the booking terms and conditions.'],
  ['5. How can I make a Swiss Air group booking through Travelogroup?', 'For a Swiss Air group booking online, you can fill out our form or give a call on +1-888-608-7453.'],
];

const terms = (
  <>
    <div>
      <h3>Payment Deadlines</h3>
      <p>
        In order to confirm your Swiss Airlines group booking online, a deposit is mandatory to be paid, which stays
        non-refundable. We accept payments through:
      </p>
      <ul className="mt-4">
        <li>Credit card</li>
        <li>Debit card</li>
        <li>Wire transfer</li>
      </ul>
      <p className="mt-4">
        The payment amounts and deadlines depend on the airline, itinerary, and group booking terms, which will be
        shared by our team before the confirmation.
      </p>
    </div>

    <div>
      <h3>Name Changes</h3>
      <p>
        Contact our group travel agent to request a Swiss Airlines name change for passengers. Please note that name
        changes requested more than 60 days before departure may be permitted without any fee. However, changes
        requested within 60 days of departure may involve a nominal fee, subject to approval.
      </p>
    </div>

    <div>
      <h3>Flight Cancellations</h3>
      <p>
        We understand the uncertainties that a group travel plan brings. In case of any cancellation, our team will
        align with the airline to check the available options and refund eligibility.
      </p>
      <p>
        However, refunds will only be considered where permitted, provided the cancellation falls within the
        applicable 10% group limit and other airline conditions are met.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage allowances for Swiss Airlines group bookings might vary as per the route, fare type and airline
        policies. Please check the baggage allowance associated with your Swiss Air group booking online with our team
        before the departure.
      </p>
    </div>
  </>
);

export default function SwissGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro}
      why={{
        heading: 'Make Your Swiss Group Travel Plans Take Off!',
        intro:
          'Swiss Airlines offers various travel features to make group travel more convenient across its short-haul and long-haul network. Make your Swiss Airlines group booking through Travelogroup to enjoy additional benefits like:',
        checklist: true,
        benefits,
      }}
      processHeading="Swiss Airlines Group Flights Booking Process"
      termsFirst
      termsHeading="Guidelines for Swiss Airlines Group Travel"
      terms={terms}
      audienceHeading="Who Can Benefit from Travelogroup?"
      audiences={audiences}
      faqHeading="Frequently Asked Questions for Swiss Airlines Group Bookings"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Let’s Get Your Swiss Airlines Group Travel Started!',
        paragraphs: [
          'Planning flights for a group doesn’t have to be complicated. Be it a family holiday, a corporate trip or an international group tour, let Travelogroup bring you closer to your destination.',
          'Submit your group travel enquiry today and let our team help coordinate your group’s journey from quote to departure.',
        ],
      }}
    />
  );
}

SwissGroupGuide.hero = hero;
SwissGroupGuide.metaDescription =
  'Looking for Swiss Airlines group booking? Get professional guidance and competitive fare options for Swiss Airlines group travel booking with Travelogroup.';
