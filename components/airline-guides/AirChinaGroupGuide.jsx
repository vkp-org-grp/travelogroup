import AirlineGuideLayout from './AirlineGuideLayout';

// This page's own title and paragraph; shown under the guide label (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'Bring Your Group Together with Seamless Air China Travel',
  body:
    'Air China provides connections to a wide range of destinations both within China and internationally via its own network and through partner connections. If you’re planning a group journey, then it’s always worth planning ahead to bring the passenger details, departure dates and connecting flights together. Just let us know your preferred route, travel dates and group size, and we’ll look at the options available. Availability, schedules and fares are all dependent upon the itinerary and airline confirmation.',
};

const benefits = [
  ['Group Fare Enquiries', 'Enquire about Air China corporate group fare deals for your proposed route and dates. The prices will be dependent on availability, group conditions and airline approval.'],
  ['Coordinated Reservations', 'We’ll deal with the flight bookings and passenger information so the main point of contact can keep a clear overview of the itinerary.'],
  ['Dedicated Travel Support', 'Receive assistance during the enquiry and booking stages, including help understanding schedules, connections and required passenger details.'],
  ['Business travel planning', 'Arrange Air China business group travel for your colleagues attending events, conferences or company visits.'],
  ['Meeting travel support', 'We can look at Air China group bookings for business meetings, depending on the destination, dates and group requirements.'],
];

const audiences = [
  ['Family & Friends Tours', 'Planning a reunion, a celebration or a shared holiday? We can help you to coordinate dates, routes and passenger details. Planning well in advance makes it far easier to compare the various possible schedules and to discuss seating requirements (where these are available).'],
  ['Corporates & Businesses', 'Companies attending conferences, on client visits or for team events can enquire about group arrangements. Please let us know the purpose of the trip, preferred times and number of passengers so we can look at the itinerary.'],
  ['Sports Teams & Athletic Groups', 'Sports travel is typically the movement of players, coaches and support staff. We can assist with the review of departure times and connections for tournaments, competitions and training events where there are suitable routes available.'],
  ['Student & Educational Groups', 'Schools, colleges and universities can of course enquire about group travel for study visits, academic visits and exchange schemes. The organiser will of course need to provide the passenger details and dates prior to requesting a proposal.'],
  ['Wedding Groups', 'Guests coming in from various cities may need some assistance in getting their arrival dates to work around the celebration. We can look at the group options and advise on the relevant booking conditions.'],
  ['Religious & Community Groups', 'For pilgrimages, gatherings and community programmes, we can pass on the destination, dates and number of passengers. Our team can then help to source appropriate travel options.'],
  ['Tour Groups & Organisers', 'Tour operators and travel planners can of course ask for itinerary options in the case of organised departures. You’ll need to discuss connection times, travel dates and group size prior to finalising the arrangements.'],
  ['Cruise & Vacation Groups', 'If you’re joining a cruise or going on a shared holiday, then you need to coordinate your flight times with the rest of the itinerary. You need to check what holiday flights are available and what the appropriate arrival times would be.'],
];

const payments = [
  ['Credit card', 'Subject to payment conditions'],
  ['Debit card', 'Subject to payment conditions'],
  ['Wire transfer', 'Follow the instructions provided'],
];

const faqs = [
  ['Can I get both domestic and international group flights?', 'Yes. Let us know your point of departure, point of arrival, dates and number of passengers and our team will look at the routes available and put together a proposal for your group.'],
  ['What do you need to know in order to take group travel enquiries?', 'Give us the travel dates, route, number of passengers and a contact email or telephone number. If the dates are flexible, then please provide some alternatives so that we can compare the various schedules.'],
  ['Can I organise group travel for company events?', 'Yes. Businesses can share event details, destinations and preferred times. We can look at options for colleagues travelling together, subject to route availability and airline terms.'],
  ['Can I have a look at the itinerary prior to us confirming it?', 'Yes, you can have a look at the proposed timetable, fare conditions, payment deadlines and passenger requirements prior to making your decision as to whether or not to go ahead. You must confirm all the details in writing.'],
];

const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        A deposit or staged payment may be required depending on the itinerary and group offer. The amount, due dates
        and refund conditions will be provided prior to confirmation. The available methods of payment will also be
        detailed at that stage.
      </p>
      <div className="mt-4 max-w-[760px] overflow-x-auto">
        <table className="w-full border-collapse text-[15px]">
          <thead className="bg-paper text-navy">
            <tr>
              <th scope="col" className={CELL}>Payment method</th>
              <th scope="col" className={CELL}>Details</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(([k, v]) => (
              <tr key={k}>
                <td className={CELL}>{k}</td>
                <td className={CELL}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4">
        Review the full booking process and payment schedule prior to proceeding. A quote is not a booking in any sense
        of the word. Fares and seats are subject to airline availability and acceptance.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        Name submission deadlines and the rules around amendments will be dictated by the confirmed group conditions.
        You need to contact the travel agent prior to requesting any changes. There may be a fee or restriction in
        place, so be sure to check the terms before you pass on your final passenger details.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Changes and cancellations are subject to the confirmed fare rules and airline conditions. Refund eligibility,
        refund deadlines and refund charges are all subject to variation. We can of course assist you in checking what
        options are available for your booking, but we can’t guarantee a refund or a waiver.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage allowances are route, cabin and fare-type dependent. Check the allowance stated for your confirmed
        itinerary (including any additional baggage charges). Those considering Air China Business Class should check
        the cabin benefits and baggage conditions attached to their fare. Always check the official airline website for
        the latest schedule and Air China flight status.
      </p>
    </div>
  </>
);

export default function AirChinaGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      guideLabel="Air China group travel"
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why Choose Travelogroup for Air China Group Bookings?',
        intro:
          'Arranging group travel tickets is more than just picking flights. You may well have to deal with passenger names, payment due dates, itineraries and special requests. Travelogroup will take the enquiries and let you know what comes next prior to you confirming your booking.',
        benefits,
      }}
      audienceHeading="Who Do We Arrange Air China Group Travel For?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Air China Group Flight Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions About Air China Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly Air China',
      }}
    />
  );
}

AirChinaGroupGuide.hero = hero;
AirChinaGroupGuide.metaDescription =
  'Book group travel with Air China Group flight booking support and find out about Air China Airlines business class options.';
