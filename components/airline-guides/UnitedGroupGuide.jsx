import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';
import TextLink from '@/components/TextLink';

// Phrases shown in bold wherever they appear in the body text.
const BOLD = /\b(United Airlines (?:group (?:flights|flight|reservation|fares|travel|bookings)|flight bookings))\b/gi;

const facts = [
  ['Main Hubs', 'Chicago O’Hare, Denver, Houston, Newark and San Francisco'],
  ['Alliance', 'Star Alliance'],
  ['Fleet', 'Boeing 737 aircraft for domestic routes and 787 Dreamliners for longer routes.'],
];

const benefits = [
  ['Priority Check-in', 'United Airlines offer dedicated group check-in facilities at selected airports, making your airport experience more organised.'],
  ['Comfortable Seats', 'Relax in Economy seats designed for everyday travel comfort along with onboard entertainment offering a selection of movies, TV shows and other forms of content of equipped aircrafts.'],
  ['Other Amenities', 'The airline also features power outlets, USB ports and complimentary beverages for added convenience.'],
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
  ['Sports Teams & Athletic Groups', 'Our team will provide assistance for tournaments, championships and sports events, taking group schedules and seating requests into consideration.'],
  ['Student & Educational Groups', 'We help schools, universities and educational institutions in coordinating their group arrangements required for their academic tours and educational visits.'],
  ['Wedding Groups', 'Destination weddings and large wedding celebrations often come along with multiple booking challenges. We arrange group flight bookings for guests travelling from different cities or countries, making it easier to plan travel around the celebration.'],
  ['Religious & Community Groups', 'We help in coordinating flight bookings for group travelling for religious gatherings, pilgrimages and community programmes.'],
  ['Tour Groups & Organizers', 'We work with tour operators and travel agencies in managing flight arrangements, while providing assistance throughout the process.'],
  ['Cruise & Vacation Groups', 'From flight bookings to airport assistance, we help vacation planners and cruise groups coordinate flights, seating arrangements and last minute changes making their group travel a well-coordinated experience for their customers.'],
];

const faqs = [
  ['Is United considered a high-end airline?', 'United Airlines comes in a mainstream carrier category, though it offers higher cabin options like Polaris business class and Polaris lounges.'],
  ['What rank is United Airlines?', 'United Airlines lands in the upper-middle to top tier in terms of scale and loyalty.'],
  ['How big are United Airlines economy seats?', 'The standard economy seats are around 16–18.4 inches in width and 30–32 inches in pitch, though exact measurements vary as per the aircraft.'],
  ['Can I upgrade my seat on United Airlines?', 'Yes United Airlines allow cabin upgrades through MileagePlus miles, or by paying cash.'],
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
    </div>

    <div>
      <h3>Passenger Name Changes</h3>
      <p>
        We provide flexibility in passenger name changes. Just contact our group travel agent before requesting a
        change to confirm any applicable rules.
      </p>
    </div>

    <div>
      <h3>Flight Changes and Cancellations</h3>
      <p>
        Sometimes due to uncertainties even a well-coordinated group trip needs to be cancelled. In such cases, our
        team will align with the airline to check the available options and refund eligibility.
      </p>
    </div>

    <div>
      <h3>Baggage Allowances</h3>
      <p>
        Baggage allowance for <TextLink href="/premium-class/united-airlines-business-class/">United Airlines Business Class</TextLink> flights is more than the passengers travelling in economy. Usually in economy 1 checked-in, 1 carry on and 1 personal item is allowed. You are advised to check the baggage allowance associated with your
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
      guideIntro={guideIntro && { ...guideIntro, facts }}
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
      }}
    />
  );
}

UnitedGroupGuide.hero = hero;
UnitedGroupGuide.metaDescription =
  'Planning to book United Airlines group travel? Travelogroup helps you explore flight options, compare fares and coordinate your group’s travel arrangements.';
