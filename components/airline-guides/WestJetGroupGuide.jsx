import AirlineGuideLayout from './AirlineGuideLayout';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Westjet Airlines Group Flights',
  body: [
    'WestJet is a Canadian airline that began operations in 1996 with just 200 employees and three aircraft flying across Western Canada. Initially, the airline was to offer affordable air travel. Later it expanded its operations to over 100 destinations across Canada and into the United States, Central America, the Caribbean, Europe and Asia as well.',
    'WestJet expanded its leisure travel operations by acquiring Sunwing Airlines in 2023. From December 2026, Sunwing Aircrafts have been updated to carry the WestJet name, strengthening its presence in Canada’s leisure travel market.',
    'WestJet also works with international airline partners through codeshare and interline agreements, giving passengers access to additional destinations. With its strong domestic network and international routes, the airline is ideal for groups planning business trips, and international holidays.',
  ],
};

// Shown as a list under the intro paragraphs.
const facts = [
  ['Main Hubs', 'Calgary, Toronto and Vancouver.'],
  ['Alliance', 'None'],
  ['Fleet', 'Boeing 737-700, Boeing 737-800, Boeing 737 MAX 8, Boeing 787-9 Dreamliner and De Havilland Dash 8-400'],
];

const benefits = [
  ['Complimentary Group Tickets', 'WestJet may also provide complimentary flight tickets based on the total number of passengers in a group, given that applicable taxes still need to be paid on these tickets.'],
  ['Name Changes Flexibility', 'The airline offers complimentary passenger name changes up to 24 hours before departure which can be useful for Westjet business group travel, sports teams and event organizers whose passenger lists may change at the last moment.'],
  ['Cabin Experiences', 'Passengers can choose from multiple cabin options like Economy, Premium and Business cabins on its Boeing 787-9 Dreamliner as per their comfort level and budget preferences.'],
  ['Inflight Dining Service', 'The airline provides complimentary meals and beverages on long-haul international flights. Additionally, passengers can also place special meal requests 24 hours prior to their departure.'],
];

const baggage = [
  ['Checked Baggage', 'One checked bag per guest. Standard checked baggage limits are generally 23 kg (50 lb) per bag, with maximum total dimensions of 157 cm.'],
  ['Carry-on Baggage', 'Usually one carry-on bag measuring up to 56 × 23 × 36 cm is allowed.'],
  ['Personal Item', 'One personal item, such as a laptop bag, purse or small backpack, measuring up to 41 × 15 × 33 cm.'],
];

const audiences = [
  ['Corporates & Businesses', 'Planning to make a WestJet corporate group booking? Businesses organizing group travel for team executives, employees or business partners can book group flights at competitive fares through Travelogroup.'],
  ['Sports Teams & Athletic Clubs', 'Whether it’s a sports tournament, championship or any competition, organizers can select from multiple flight options and get professional guidance in flight arrangement for well-planned and seamless team journeys.'],
  ['Religious & Community Tour', 'Groups and committees travelling for pilgrimages, religious conferences and community gatherings can access various flight options, special fares and end to end booking assistance based on the destination and travel dates.'],
  ['Family & Friends', 'Travelogroup aims to streamline your booking process by bringing the most suitable flight options as per your comfort level and budget, making your family group travel more enjoyable.'],
  ['Student & Educational Groups', 'Schools, universities and other education organizations planning an educational tour or student exchange programme can access exclusive group fares and dedicated travel support to keep their journey well-executed throughout the departure.'],
  ['Wedding Groups', 'Planning a destination wedding becomes overwhelming when it comes to booking flights for different guests, consuming most of the time. Travelogroup takes all that hassle, from the initial enquiry to booking confirmation so that you get more time to celebrate.'],
  ['Tour Groups & Organizers', 'Planning a big group trip requires a lot of time and multi-tasking. We assist tour organizers in Westjet Airlines group booking while providing professional assistance from check-in to departure.'],
  ['Cruise & Vacation Groups', 'We aid vacation planners and tour groups in coordinating flight bookings, managing seating requirements and last-minute updates. From initial reservations to departure arrangements, our team ensures to keep every aspect of group travel organized for a smooth and hassle-free journey.'],
];

const faqs = [
  ['Does WestJet do group bookings?', 'Yes, WestJet allows group bookings for 10 or more passengers travelling together on the same flight, destination and dates.'],
  ['Does WestJet offer free drinks on flights?', 'Generally non-alcoholic drinks are complimentary on WestJet flights, while alcohol is included in higher cabins or long-haul international routes.'],
  ['Does WestJet have free Wi-Fi on their flights?', 'Yes, WestJet provides free high-speed Wi-Fi, but only on select flights and cabins.'],
  ['Do WestJet planes have TV screens?', 'Most other WestJet aircraft do not have seatback screens. However, WestJet’s Boeing 787-9 Dreamliner planes have built-in seatback TV screens across all cabins.'],
  ['Does WestJet Premium Economy give you lounge access?', 'No, a WestJet Premium Economy ticket does not automatically include airport lounge access.'],
];

const terms = (
  <ul>
    <li>
      Flight cancellation requests are subject to the Westjet Airlines Flight Status and applicable rules. Contact your
      Travelogroup consultant to submit a cancellation request.
    </li>
    <li>Refund eligibility and applicable charges depend on the booking conditions.</li>
    <li>
      Passenger name change requests are subject to the applicable airline conditions. You must contact your travel
      agent to request modifications.
    </li>
    <li>
      A deposit must be paid to confirm your group booking. The deposit amount is non-refundable and the exact amount
      and deadline will be discussed by our agent before the booking.
    </li>
  </ul>
);

// Baggage allowance: shown right after the terms
const baggageBlock = (
  <>
    <h2 className={H2}>WestJet Baggage Allowance for Group Travellers</h2>
    <p className="mt-6">
      The baggage allowance for WestJet are as follows, however the exact allowance depends on the cabin, route, and
      destination. Typically, the WestJet Airlines business class offers a generous baggage allowance, beneficial for
      passengers carrying extra luggage. For any baggage related assistance, you can reach out to travelogroup.
    </p>
    <div className="mt-6 max-w-[760px] overflow-x-auto">
      <table className="w-full border-collapse text-[15px]">
        <thead className="bg-paper text-navy">
          <tr>
            <th scope="col" className={CELL}>Category</th>
            <th scope="col" className={CELL}>Allowance</th>
          </tr>
        </thead>
        <tbody>
          {baggage.map(([k, v]) => (
            <tr key={k}>
              <td className={CELL}>{k}</td>
              <td className={CELL}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
);

export default function WestJetGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, facts, imageAfterFirst: true }}
      why={{
        heading: 'Why Choose WestJet for Group Travel?',
        benefits,
      }}
      termsFirst
      termsHeading="Terms and Conditions for WestJet Airlines Group Booking."
      terms={terms}
      afterTerms={baggageBlock}
      audienceHeading="Who can Benefit from Travelogroup?"
      audiences={audiences}
      faqHeading="Frequently Asked Questions for WestJet Airlines Group Flights"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Plan a Seamless Group Journey with WestJet',
      }}
    />
  );
}

WestJetGroupGuide.hero = hero;
WestJetGroupGuide.metaDescription =
  'Plan your WestJet Airlines group booking with Travelogroup. Explore flight options, special group fares and booking assistance for your next trip.';
