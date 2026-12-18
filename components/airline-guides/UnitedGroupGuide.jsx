import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';
import TextLink from '@/components/TextLink';

// Phrases shown in bold wherever they appear in the body text.
const BOLD = /\b(United Airlines (?:group (?:flights|flight|reservation|fares|travel|bookings)|flight bookings))\b/gi;

const benefits = [
  ['Exclusive Fares', 'Get access to multiple aircraft options and exclusive airfares based on your destination, budget and travel dates.'],
  ['Coordinated Group Bookings', 'Keep your reservations organized under a single group PNR which allows you to track your whole group booking.'],
  ['Dedicated Travel Support', 'Receive guidance from a dedicated travel agent at every stage of your booking, from initial enquiry to seat arrangements and airport assistance.'],
];

const steps = [
  ['1. Submit Your Enquiry', 'Fill out the form with your basic travel details, or you may also contact us at '],
  ['2. Receive a Call', 'Our group travel agents will contact you within 24 hours to discuss your requirements.'],
  ['3. Review Your Travel Proposal', 'Receive a proposal outlining the available flight options, fares and other necessary details.'],
  ['4. Finalize the Booking', 'Review the proposal and select the option that best matches your travel schedule and budget.'],
];

const audiences = [
  ['Family & Friends Tour', 'Having a family reunion, holiday or celebration in mind? Let our team coordinate between flight bookings, seating arrangements and airport assistance, easing your whole travel experience.'],
  ['Corporates & Businesses', 'Whether it’s business meetings, company conferences, employee travel or corporate events, we aim to simplify your booking, making your journey much more manageable.'],
  ['Sports Teams & Athletic Groups', 'Travelling for a sports event involves more than getting players from one city to another. Teams often travel with coaches, trainers and management, making flight coordination important. Our team will provide assistance for tournaments, championships and sports events, taking group schedules and seating requests into consideration.'],
  ['Student & Educational Groups', 'We help schools, universities and educational institutions in coordinating their group arrangements required for their academic tours and educational visits.'],
  ['Wedding Groups', 'Destination weddings and large wedding celebrations often come along with multiple booking challenges. We arrange group flight bookings for guests travelling from different cities or countries, making it easier to plan travel around the celebration.'],
  ['Religious & Community Groups', 'Group travel for religious gatherings, pilgrimages and community programmes demands well-planned flight arrangements. We help religious institutions and organizations in coordinating flight bookings and passenger requirements throughout the process.'],
  ['Tour Groups & Organizers', 'Managing flight arrangements for an organized tour requires attention to departure schedules, destination connections and the overall group itinerary. We work with tour operators and travel agencies to book group flight options at exclusive fares while providing assistance throughout the process.'],
  ['Cruise & Vacation Groups', 'From flight bookings to airport assistance, we help vacation planners and cruise groups coordinate flights, seating arrangements and last minute changes making their group travel a well-coordinated experience for their customers.'],
];

const faqs = [
  ['Can I book domestic and international group flights through Travelogroup?', 'Yes. Travelogroup accepts enquiries for both domestic and international group flight bookings for United Airlines. Submit your details such as destination, travel dates and group requirements with our team to receive a group flight booking proposal.'],
  ['What deposit is required to confirm a group booking?', 'The deposit amount required for a booking depends on the itinerary and applicable booking terms. Before confirming your booking, our agent will provide the exact deposit amount, payment deadlines and schedule.'],
  ['How far in advance should I book group flights?', 'The advance booking period depends on your travel dates, destination, flight availability and other group booking conditions.'],
  ['Can I review different flight options before confirming my group booking?', 'Yes. Once you share your travel requirements, our team will share a proposal where you can review the available options and finalize the one as per your travel plans.'],
];

const terms = (
  <>
    <div>
      <h3>Deposits and Payment Deadlines</h3>
      <p>
        To confirm your booking for <strong>United Airlines group booking</strong>, a deposit is required to be paid which remains
        non-refundable and is subject to the applicable terms and conditions.
      </p>
      <p>We offer the following payment methods for your convenience :</p>
      <ul className="mt-4">
        <li>Credit card</li>
        <li>Debit card</li>
        <li>Wire transfer</li>
      </ul>
      <p className="mt-4">
        The payment amounts and deadlines may differ depending on the airline, itinerary, and group booking terms.
      </p>
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        We provide flexibility in passenger name changes. Just contact our group travel agent before requesting a
        change to confirm any applicable rules.
      </p>
      <p>
        Name changes requested more than 60 days before departure may be permitted without any fee. However, changes
        requested within 60 days of departure might involve a nominal charge, subject to approval.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Sometimes due to uncertainties even a well-coordinated group trip needs to be cancelled. In such cases, our
        team will align with the airline to check the available options and refund eligibility.
      </p>
      <p>
        However, refunds will only be considered where permitted, provided the cancellation falls within the
        applicable 10% group limit and other airline conditions are met.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage restrictions and allowances may differ as per the route, fare
        type, cabin, and airline policies. For instance, baggage allowance for <TextLink href="/premium-class/united-airlines-business-class/">United Airlines Business Class</TextLink> flights is more than the passengers travelling in economy. You are advised to check the baggage allowance associated with your
        itinerary by contacting our travel agent for United Airlines on <a href={site.phoneHref}>{site.phone}</a>.
      </p>
    </div>
  </>
);

// This page's own title and paragraph; shown under "Group travel guide" (banner heading is in data/bannerHeadings.js).
const hero = {
  title: 'United Airlines Group Flights',
  body: 'United Airlines is a popular choice offering an extensive range of flight connections across the United States and beyond. Its wide network is supported by major US hubs, offering multiple routing options for domestic and international group travel.',
};

// "How to book" steps, shown between the benefits and the audience cards
const howToBook = (
  <>
    <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">How to Book United Airlines Group Flights</h2>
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

export default function UnitedGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      boldPattern={BOLD}
      guideLabel
      guideIntro={guideIntro}
      lead={lead}
      sidebar={sidebar}
      why={{
        heading: 'Why Choose Travelogroup for United Airlines Group Bookings?',
        benefits,
      }}
      beforeProcess={howToBook}
      audienceHeading="Who Do We Arrange United Airlines Group Travel For?"
      audiences={audiences}
      termsHeading="Terms and Conditions for Booking Process"
      terms={terms}
      faqHeading="Frequently Asked Questions"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Group Travel? Let’s Fly United Airlines',
        paragraphs: [
          'Planning flights for a group doesn’t have to be complicated. Let Travelogroup bring you closer to your destination.',
          'Submit your group travel enquiry today and let our team help coordinate your group’s journey from quote to departure.',
        ],
      }}
    />
  );
}

UnitedGroupGuide.hero = hero;
UnitedGroupGuide.metaDescription =
  'Planning to book United Airlines group travel? Travelogroup helps you explore flight options, compare fares and coordinate your group’s travel arrangements.';
