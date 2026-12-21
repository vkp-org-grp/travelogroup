import AirlineGuideLayout from './AirlineGuideLayout';

// This page's own title and paragraphs; shown under the guide label (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'Make Every Group Journey Memorable with Brussels Airlines',
  body: [
    'Brussels Airlines operates a network of connections to destinations throughout Europe, Africa and a number of other international destinations from Brussels. Groups can look at the various routes and connections available by entering their point of departure, point of arrival, dates and number of passengers to enjoy various bulk ticket booking deals. Early planning will allow the organisers to better co-ordinate the passengers’ timetable, the information to be provided to the passengers and the payment requirements.',
    'Whether you’re putting together a family holiday, a company event or an educational tour, our team can look at your itinerary and advise you on the options available. Each proposal will be subject to airline schedules, fare availability and the relevant booking conditions.',
  ],
};

const benefits = [
  ['Group Fare Enquiries', 'Look at Brussels Airlines group flights and deals based on your dates of travel, destination and group requirements. Fares are subject to availability and airline approval.'],
  ['Coordinated Reservations', 'We’ll deal with the Brussels Airlines online booking and reservation requirements as well as passenger information so that your planning is a whole lot easier.'],
  ['Dedicated travel support', 'We’ll be with you throughout your enquiry, from helping you to compare schedules right through to explaining the conditions that are attached to your proposed itinerary.'],
  ['Business Travel Planning', 'Brussels Airlines corporate flight bookings for company events, conferences and employee trips.'],
  ['Flexible Arrangements', 'Enquire about the Brussels Airlines business travel groups and the various arrangements available for colleagues travelling together.'],
];

const audiences = [
  ['Family & Friends Tours', 'Planning a reunion, a celebration or a holiday? We can help with the coordination of travel dates, passenger details and suitable flight options. Just let us know your preferred schedule, and we’ll look at the available options.'],
  ['Corporates & Businesses', 'Companies running conferences, meetings or employee getaways can ask for itinerary assistance. Just let us know where you’re going, when and how many passengers you have and we’ll discuss the best Group travel deals for you.'],
  ['Sports Teams & Athletic Groups', 'Sporting teams will invariably be travelling with players, coaches and support staff. We can help the organisers to look at flight times and connections for tournaments, competitions and training.'],
  ['Student & Educational Groups', 'Schools, colleges and universities can enquire about group arrangements for study tours, exchange programmes and educational visits. Early enquiries enable us to plan around the academic calendar.'],
  ['Wedding Groups', 'Guests coming in from various cities may require co-ordinated arrival dates. We assist the wedding planner with reviewing the group options and the relevant booking conditions.'],
  ['Religious & Community Groups', 'For pilgrimages, gatherings and community programmes the organisers can provide their route, travel dates and passenger requirements to enable assistance.'],
  ['Tour Groups & Organisers', 'Tour operators can request itineraries for departures that are already planned. You need to discuss connection times, number of passengers and destination requirements prior to finalising the arrangements.'],
  ['Cruise & Vacation Groups', 'If you’re planning a cruise or a holiday with a group then coordinate your arrival times with your wider itinerary and find out about the various connections that are available for your group.'],
];

const payments = [
  ['Credit card', 'Subject to payment conditions'],
  ['Debit card', 'Subject to payment conditions'],
  ['Wire transfer', 'Follow the instructions provided'],
];

const faqs = [
  ['Can I just ask about group flights both domestic and international?', 'Yes. Let us know your point of departure, point of arrival, dates and number of passengers and our team will look at the routes available and put together a proposal.'],
  ['How do I go about booking tickets for a large group?', 'Just let us know your itinerary and number of passengers and our team will be able to go through the ticketing requirements and what comes next.'],
  ['Can I book Brussels Airlines for a company event?', 'Yes. Businesses can discuss Brussels Airlines options for meetings, conferences and for employee travel (subject to availability).'],
  ['Where can I get some help with my itinerary?', 'Get in touch with our team for travel reservations and booking assistance. You’ll be able to review the proposed itinerary and terms prior to confirmation.'],
];

const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        A deposit or staged payment may be required depending on the itinerary and airline conditions. The exact amount,
        due date and refund policy should be confirmed prior to payment.
      </p>
      <p className="mt-4">Available payment methods may include:</p>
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
        Ask about Group Booking Discounts where applicable. Any offer is subject to the confirmed itinerary and airline
        terms.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        Name submission deadlines and the rules around amendments are all down to group agreement. You must contact our
        travel agent prior to making any changes as there may be fees or restrictions in place.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Changes and cancellations are subject to the confirmed fare rules and airline conditions. Refund eligibility,
        refund deadlines and refund charges will vary. Our team can advise you on the options available for your
        booking.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage is dependent on route, cabin and fare type. Anyone considering Brussels Airlines Business Class should
        check the baggage allowance and cabin benefits associated with their fare. Always check via the official airline
        channels for flight updates and to view the Brussels Airlines flight status prior to departure. Always confirm
        all airline flight details prior to travelling.
      </p>
    </div>
  </>
);

export default function BrusselsGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      guideLabel="Brussels group travel"
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why choose Travelogroup for your Brussels Airlines group bookings?',
        intro:
          'Arranging a group tour deal is more than just picking an itinerary. You’ve also got to check in passenger details, payment due dates, connections and changes. Travelogroup helps with all of that via a dedicated enquiries function.',
        benefits,
      }}
      audienceHeading="Who do we arrange Brussels Airlines Group travel for?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Brussels Airlines Group Flight Booking"
      terms={terms}
      faqHeading="Frequently Asked Questions About Brussels Airlines Group Travel"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly Brussels Airlines',
      }}
    />
  );
}

BrusselsGroupGuide.hero = hero;
// Hero label differs from the default "Group booking".
BrusselsGroupGuide.heroLabel = 'Brussels Airlines Group Travel';
BrusselsGroupGuide.metaDescription =
  'Book Brussels Airlines flights as a group with group booking arrangements, some useful booking advice and, of course, the option to book business class.';
