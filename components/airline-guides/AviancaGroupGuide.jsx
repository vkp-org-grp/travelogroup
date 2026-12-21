import AirlineGuideLayout from './AirlineGuideLayout';

// This page's own title and paragraph; shown under the guide label (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'Avianca Airlines Group Travel: Book and Reserve Group Tickets Easily with Travelogroup',
  body:
    'Avianca connects the Americas and beyond via regional hubs. An early enquiry is very useful to enable groups to put their schedules, passenger details and connections together. When you send in your enquiry please include your preferred departure times and any connection requirements so that we can look at the options in conjunction with you. With Avianca Airlines Group Booking you can request options based on your route, dates and group size.',
};

const benefits = [
  ['Group Fare Enquiries', 'Enquire about fare offers and ticket discounts for your route. The prices will of course depend on availability and airline conditions.'],
  ['Coordinated Reservations', 'We arrange the passenger information and itineraries when you book Avianca group flights.'],
  ['Dedicated Travel Support', 'You’ll be able to get help with your queries, the booking process and any updates relating to your Avianca Airlines Group booking.'],
  ['Business travel arrangements', 'Review Avianca corporate group flights on the company schedule.'],
  ['Holiday planning', 'Enquire about Avianca Airlines holiday packages where there are appropriate options available.'],
];

const audiences = [
  ['Family & Friends Tours', 'Planning a reunion or holiday? We can assist with the co-ordination of passenger details and flight plans for Avianca international group travel.'],
  ['Corporates & Businesses', 'For meetings and conferences, check about corporate group flights. We can look at Avianca flights for business groups.'],
  ['Sports Teams & Athletic Groups', 'We can assist with Avianca Airlines Group Booking enquiries for tournaments and sporting events (routes, dates and group requirements, etc.).'],
  ['Student & Educational Groups', 'Schools and universities can put together a group itinerary for school tours and educational visits. We can help with the planning of group travel and student group flight enquiries. Just ask us to book Avianca group flights for your dates.'],
  ['Wedding Groups', 'We help the wedding guests to sort out the passenger details and flight options.'],
  ['Religious & Community Groups', 'For pilgrimages we help the organisers to plan their Avianca international group travel.'],
  ['Tour Groups & Organisers', 'Tour operators can of course ask for group options and enquire about fare offers and ticket discounts. That said, availability is of course route- and date-dependent.'],
  ['Cruise & Vacation Groups', 'Arrange flights around cruise departures and holidays. Check out the Avianca Airlines package holidays and the appropriate connections.'],
];

const payments = [
  ['Credit card', 'Subject to payment conditions'],
  ['Debit card', 'Subject to payment conditions'],
  ['Wire transfer', 'Follow provided instructions'],
];

const faqs = [
  ['Can I have domestic and international group flights?', 'Yes. Enquire about eligible domestic and international itineraries. Provide us with your route, dates and number of passengers for a group booking proposal and Avianca international group travel options.'],
  ['Are fare offers or ticket discounts guaranteed?', 'No. Offers and discounts are subject to availability, route, dates and airline approval. Ask our team to look at the current options.'],
  ['How do I check Avianca Airlines flight status?', 'Use the airline’s official channels for updates. The booking details may be available via Avianca Airlines’ Manage Booking. Re-check before you head to the airport.'],
  ['Can I arrange Avianca for business groups?', 'Yes. Let us know where you’re going, your dates, number of passengers and the company requirements. We can look at the corporate group flights.'],
];

const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        A deposit or staged payment may be required. The amount, due dates and refund terms will be dependent on the
        itinerary and airline terms. Payment options may include:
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
        Before you choose your group flights booking, our team can go through the payment schedule. The offers and
        discounts are subject to availability and confirmation.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        Name deadlines and correction rules are governed by the group agreement. Please contact our agent prior to
        requesting any changes. Fees or restrictions may apply.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Changes and cancellations are subject to the confirmed fare rules and require airline approval. Refunds are
        subject to eligibility, time limits and applicable charges. We can check what options are available.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage will vary by route, class and fare. Please check your confirmed itinerary. You can use Avianca Airlines
        Manage Booking for your booking details and check flight status via the airline’s official channels. Our team
        can advise you on where to find and manage your booking and can check Avianca Airlines flight status prior to
        departure.
      </p>
    </div>
  </>
);

export default function AviancaGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      guideLabel="Airlines Group Travel booking"
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why choose Travelogroup for Avianca Airlines Group bookings?',
        intro:
          'Travelogroup deals with the enquiries and will explain the requirements for Avianca international group travel.',
        benefits,
      }}
      audienceHeading="Who Do We Arrange Avianca Group Travel For?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Avianca Group Flight Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions About Avianca Airlines Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly Avianca',
      }}
    />
  );
}

AviancaGroupGuide.hero = hero;
AviancaGroupGuide.metaDescription =
  'Plan group trips with Avianca Airlines Group Travel, with coordinated flight options and booking support available for 10 or more passengers.';
