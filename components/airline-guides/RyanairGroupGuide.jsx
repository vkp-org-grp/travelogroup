import AirlineGuideLayout from './AirlineGuideLayout';
import { site } from '@/data/site';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';

// Banner (page header) text: replaces the airline-data text for this page.
const hero = {
  title: 'Make Your Next Group Journey with Ryanair',
  body: 'Getting everyone on the same flight can be a real problem when you’ve got a group of people with different travel requirements, different travel needs and different schedules. A school trip might require space for both the students and the staff, a business trip might be for a number of employees all going to the same event. Travelogroup helps the organisers to bring all of that together and to plan the flight booking process for the group.',
};

const benefits = [
  ['Route selection', 'compare the available routes against your group’s destination and preferred dates of departure.'],
  ['Passenger details', 'get the passenger information sorted before you go any further with the reservation.'],
  ['Additional Requirements', 'Review baggage requirements, seating preferences and any other travel extras.'],
  ['Booking Support', 'Assistance with understanding the booking process and the relevant airline conditions.'],
];

const audiences = [
  ['Family Celebrations and Reunion Trips', 'Family members may be coming from all over to attend the same event. An organised itinerary is the way to go if you’re trying to manage arrival times, particularly when you have elderly family members or young children in the mix.'],
  ['Corporate Teams', 'For companies that are sending people out to trade fairs, conferences or client meetings etc the travel dates will almost always have to be in line with the event dates. We can talk you through the Ryanair corporate group booking requirements (number of passengers, preferred routes etc).'],
  ['Sports Clubs and Competition Teams', 'A sports trip will of course involve the players, the trainers, the coaches and the supporting staff. You’ll need to take into account the travel schedules and any extra baggage required for the kit etc when you’re looking at flights.'],
  ['Schools and Universities', 'Educational travel can involve students, teachers and supervisors all travelling on the same itinerary. Schools and universities can of course ask about appropriate routes for exchange schemes, academic visits and overseas competitions.'],
  ['Wedding Guests', 'When the wedding is attracting guests from a number of cities and countries, the logistics of getting them to the wedding become an important part of the schedule. The group organisers will naturally go through the options of flights for the relatives and friends attending.'],
  ['Religious and Community Organisations', 'Pilgrimage trips, conferences and community events will invariably involve passengers with a common destination but with very different personal needs. We can help with group travel enquires for our clients.'],
  ['Tour Operators', 'Agencies arranging European holidays can look at the Ryanair business group flights as part of their planned itineraries. Route availability, dates of travel and passenger requirements can all be discussed prior to any action being taken.'],
];

const faqs = [
  ['Can I book Ryanair flights for a group?', 'Yes. Travelogroup will take group enquiries for groups of 10 or more. Ryanair’s own group service kicks in at 15.'],
  ['How do I go about finding group booking Ryanair flights?', 'Give us your route, your travel dates and the number of passengers. Our team can then go over the various booking options and deals that are available for your trip.'],
  ['Can companies arrange a Ryanair corporate group booking?', 'Yes. Companies can ask about group bookings for conferences, exhibitions, client visits and staff travel.'],
  ['Where can I check Ryanair Airlines flight status?', 'The official Ryanair website and mobile app will provide you with flight information, including departure and arrival times. You can use these to check the status of your flight.'],
  ['When do I need to provide passenger names?', 'For the Ryanair group service, passenger names must be provided at least 7 days prior to the outbound departure date.'],
];

// Shown right after the intro, before "Why choose Travelogroup…"
const flightsForGroups = (
  <>
    <h2 className={H2}>Ryanair Flights for Group Journeys</h2>
    <p className="mt-6">
      Ryanair is a low cost airline and Ryanair travellers can certainly consider it for their journeys across its
      European network and a number of destinations beyond. The range of routes available makes it well worth looking at
      for groups travelling between European cities.
    </p>
    <p>
      The airport you choose can actually make a difference to the journey as a whole. Some places have more than one
      airport so you’ll need to bear ground transport, arrival points and departure times in mind as well as the
      airfare. Baggage and seating preferences will also need to be considered prior to finalising your booking.
    </p>
  </>
);

const terms = (
  <>
    <div>
      <h3>Passenger Numbers and Advance Planning</h3>
      <p>
        Travelogroup take group travel enquiries for 10 or more. Ryanair’s own group service has a minimum of 15
        passengers and can take up to 189 or 197 (depending on the aircraft). All group bookings must be made at least
        14 days prior to departure.
      </p>
    </div>

    <div>
      <h3>Payment and Quotation Validity</h3>
      <p>
        Ryanair require full payment at the time of confirming a dedicated group. The quote is valid for 5 days and is
        subject to availability of fares, seats and flights. Organisers should review the offer within that 5 day
        period.
      </p>
    </div>

    <div>
      <h3>Passenger Name Submission</h3>
      <p>
        For group bookings the name of each passenger must be provided at least 7 days prior to the outbound departure.
        Any name changes after the list has been submitted could be subject to a charge. The relevant Ryanair conditions
        should be checked prior to the final list being sent.
      </p>
    </div>

    <div>
      <h3>Changes and Cancellations</h3>
      <p>
        A change to the route or date of departure may impact the total fare. Any cancellation, amendment or refund
        request will be subject to the relevant fare and airline conditions.
      </p>
    </div>

    <div>
      <h3>Baggage and Travel Extras</h3>
      <p>
        Groups should establish their baggage requirements prior to confirming the booking. There may be different
        allowances or additional charges for cabin bags, checked baggage and special equipment.
      </p>
    </div>
  </>
);

// Quote request: shown after the terms
const quoteBlock = (
  <>
    <h2 className={H2}>Request a Ryanair Group Travel Quote</h2>
    <p className="mt-6">
      To discuss your requirements please let me know your departure and arrival airports, preferred dates and number of
      passengers. Any baggage or seating requirements you may have would also be useful.
    </p>
    <p>Our team can look at your enquiry and walk you through the various next steps.</p>
    <p>
      Call: <a href={site.phoneHref}>{site.phone}</a>
    </p>
  </>
);

export default function RyanairGroupGuide({ lead, sidebar, guideIntro }) {
  return (
    <AirlineGuideLayout
      lead={lead}
      sidebar={sidebar}
      guideLabel
      guideIntro={guideIntro && { ...guideIntro, imageAfterFirst: true }}
      afterIntro={flightsForGroups}
      why={{
        heading: 'Why choose Travelogroup for your Ryanair group booking?',
        intro:
          'A group organiser is invariably going to be gathering details from a number of travellers at the same time as they’re running the itinerary. Travelogroup helps with the reservation enquiry so that you don’t miss the key bits.',
        benefits,
      }}
      audienceHeading="Group Travel Arrangements for Different Passengers"
      audiences={audiences}
      termsHeading="Flight Booking Requirements and Airline Conditions"
      terms={terms}
      afterTerms={quoteBlock}
      faqHeading="Frequently Asked Questions"
      faqs={faqs}
      closing={{
        actions: true,
        heading: 'Discuss Your Group Travel Plans',
      }}
    />
  );
}

RyanairGroupGuide.hero = hero;
RyanairGroupGuide.metaDescription =
  'Plan Ryanair group flights for business teams, students and families. Discuss routes, passenger requirements and reservations with Travelogroup.';
