import AirlineGuideLayout from './AirlineGuideLayout';

// This page's own title and paragraphs; shown under the guide label (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'Allegiant Airlines Group Flights Made Simple for Every Journey',
  body: [
    'Allegiant serves a number of select leisure destinations. Group options are subject to route schedules and availability. Please provide your dates, airports and number of passengers so our team can look at your itinerary.',
    'When putting together an enquiry, gather all the information that the group have. Departure airport, preferred arrival airport, travel dates and number of adults and children. Do you all intend to travel on the same itinerary or is it possible that some of the passengers may need different dates? If your plans are flexible then let the agent know which dates/airports would be acceptable. This will enable the team to compare the available schedules without necessarily having to assume that every route runs every day.',
    'Groups should also agree on a point of contact that can pass on updates to the other travellers. Passenger names must be consistent with those on the travel documents, and spelling should be checked prior to submission. You should ask for written confirmation of the quoted itinerary, the payment deadline, the baggage conditions and any restrictions that apply.',
    'A quote is not a confirmed booking in any circumstances; seats and prices are still subject to airline availability and acceptance. Doing these checks will go a long way to making things easier for families, organisers and colleagues travelling together.',
  ],
};

const benefits = [
  ['Group Fare Enquiries', 'Inquiries about Allegiant Group Flight Deals. Fares are subject to availability and airline conditions.'],
  ['Coordinated Planning', 'We arrange passenger details for Allegiant flights on a large group basis.'],
  ['Dedicated Support', 'Assistance with your group booking enquiry.'],
  ['Business Travel', 'In relation to corporate and business groups (subject to appropriate routes). For corporate and business groups, Allegiant flights will require schedule checks.'],
  ['Holiday planning', 'Discuss the flight booking for group holidays and holiday routes.'],
];

const audiences = [
  ['Family & Friends Tours', 'Planning a reunion or holiday? We can arrange your holidays and your flights. Check out the Allegiant Group flight deals.'],
  ['Corporates & Businesses', 'For meetings and employee travel a business group can query Allegiant for their corporate and business Bulk ticket booking.'],
  ['Sports Teams & Athletic Groups', 'We can assist with an Allegiant Airlines Group Booking enquiry for tournaments and events.'],
  ['Student & Educational Groups', 'Schools can ask us about school trips and academic visits. We’ll look at Allegiant routes for large groups where they’re available.'],
  ['Wedding Groups', 'We assist wedding organisers with the co-ordination of passenger details, dates and group enquiries.'],
  ['Religious & Community Groups', 'Community organisers can share itineraries and passenger numbers for review.'],
  ['Tour Groups & Organisers', 'Tour operators can of course ask about the Group Flight Deals for their holiday and vacation trips. The options will obviously vary according to the schedules.'],
  ['Cruise & Vacation Groups', 'Inquire about flight booking for group getaways and the Caribbean (subject to route availability).'],
];

const payments = [
  ['Credit card', 'Subject to payment conditions'],
  ['Debit card', 'Subject to payment conditions'],
  ['Wire transfer', 'Follow the payment instructions provided'],
];

const faqs = [
  ['Can I get Allegiant group flights for our holiday trips?', 'Enquire about holiday and holiday package trips on routes operated by Allegiant. Just give us your dates and number of passengers for a group booking.'],
  ['Are Allegiant Group flight deals guaranteed?', 'No. Group flight deals are subject to route, dates and availability.'],
  ['How do I check Allegiant Air flight status?', 'Use official channels for updates. Always check flight status prior to travelling.'],
  ['Can schools or companies organise group travel?', 'Schools can enquire about school trips, a business group can enquire about business travel etc. The options available will of course depend on route availability.'],
];

const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        A deposit may apply. Amounts and deadlines depend on the itinerary and airline terms. Payment methods may
        include:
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
        Check payment deadlines and terms before you confirm. Allegiant Group Flight Deals are subject to availability
        and may not be cheaper than the individual fares.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        Name changes are subject to the conditions of a confirmed booking. Please contact us via our agent first as
        there may be fees or restrictions.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Changes, cancellations and refunds are subject to airline rules, fare conditions, time limits and applicable
        charges. We can look at the options for you.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage allowance will vary by route and fare. Check your allowance and check Allegiant Air’s flight status via
        official channels prior to departure. Check flight status again on the day of travel.
      </p>
    </div>
  </>
);

export default function AllegiantGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      guideLabel="Allegiant Airlines Group Travel Booking"
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why choose Travelogroup for your Allegiant Airlines group bookings?',
        intro:
          'A group booking involves co-ordinating the dates, passenger details and payments. Travelogroup will assist you with your enquiry and let you know what comes next.',
        benefits,
      }}
      audienceHeading="Who Do We Arrange Allegiant Group Travel For?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Allegiant Airlines Group Flight Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions About Allegiant Airlines Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly Allegiant',
      }}
    />
  );
}

AllegiantGroupGuide.hero = hero;
AllegiantGroupGuide.metaDescription =
  'Plan group trips via Allegiant Airlines Group Booking, with coordinated travel support and flight options available for holidays, business trips and more.';
