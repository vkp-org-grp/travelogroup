import Link from 'next/link';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  title: 'Christmas Flights 2026: Plan Your Holiday Journey with Travelogroup',
  body: `Planning to travel this Christmas? Need some cheap Christmas flights? Give us a ring on ${site.phone} and we’ll talk you through your journey and your travel needs.`,
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Who we help',
  links: [['group flight deals', '/deals/martin-luther-king-weekend-travel-deals/']],
  heading: 'Christmas Group Flight Deals for Families and Groups',
  imageAfter: 1, // the page image (data/pageImages.js) goes below this paragraph (0 = first)
  paragraphs: [
    'A group holiday will generally involve far more planning than an individual booking. You’ll need to get the names of the passengers, the times they’re all departing, their baggage requirements and the payment arrangements all sorted.',
    'We take group flight enquiries (10 or more passengers). That’s useful for family groups, friends travelling together, student groups, company trips, wedding parties and the like.',
    'For a Christmas group flight booking you’ll need to provide the number of passengers, the departure city, the destination and your preferred travel dates. If your group is coming from different cities then please let us know at the outset so we can plan the itinerary accordingly. Just ask about Christmas group flight deals and the group fare options available for your dates.',
    'Booking as a group will allow you to look at a rate prior to the holiday rush and book on the same flights (subject to airline rules and seat availability). Group fares and seats available will vary according to route and dates so you’ll need to confirm the final option for your itinerary.',
  ],
};

// Text of the closing call-to-action band.
const cta = {
  heading: 'Ready to book Christmas flights?',
  body: `Call ${site.phone} to request your Christmas flight quote.`,
};

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_h4]:font-display [&_h4]:text-base [&_h4]:font-extrabold [&_h4]:text-navy [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-4';

const destinations = [
  ['New York', 'ideal for the traveller who wants to get a taste of the seasonal displays, the holiday markets and the winter activities.'],
  ['Orlando', 'families can plan their trip around the theme parks and entertainment (particularly around school holidays).'],
  ['Miami', 'Christmas break in Miami with beach trips, outdoor dining and the benefit of a warmer climate.'],
  ['Las Vegas', 'excellent for a holiday with friends or an adult group if you’re looking to do shows, restaurants and the general city entertainment.'],
  ['Chicago', 'there are winter things to do, there are winter events and the city is very much in the winter atmosphere.'],
];

const checks = [
  ['Arrival time', 'if you’re going to a Christmas dinner or family get together, don’t arrive so close to the event that you’re left with no time at all to deal with delays or airport transfers.'],
  ['Return date', 'Check your return dates prior to confirming your outward journey as popular return dates can restrict your flight options. If your group is planning to return between 26th December and early January in particular, enquire about flexible return dates at the point of booking.'],
  ['Baggage', 'If you’re a family with gifts, winter clothing or a bit of extra luggage then do check the airline’s baggage allowance prior to booking. It’s worth confirming the baggage details as early as possible if you’re travelling as a family with Christmas gifts.'],
  ['Connections', 'Connecting flights may be the way to go if you’re looking to save money, but long layovers and/or very tight connections can be a real pain when you’re on holiday.'],
];

const steps = [
  'Send your itinerary (departure and arrival cities, dates and number of passengers).',
  'Look at the flight options. Go through the available schedules and fares with the team.',
  'Check the booking conditions: confirm the baggage rules, the payment terms and the cancellation/change conditions.',
  'Complete your booking: finalise your reservation in accordance with the airline’s applicable terms.',
];

export default function ChristmasFlightsGuide({ lead, sidebar, guideIntro }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <p className="eyebrow">Group travel guide</p>
            <h2 className={`${H2} mt-4`}>Christmas Flights 2026: Plan Your Holiday Journey with Travelogroup</h2>
            {guideIntro && <p className="mt-6">{guideIntro.body}</p>}
            <p className="mt-6">
              Christmas travel is all about juggling school holidays, family itineraries and short days off. Some people
              have to be home before Christmas Eve, others are looking forward to a Christmas holiday away with friends
              or family.
            </p>
            <p>
              Travelogroup assists tourists with researching flight options for Christmas 2026 travel (both in and out
              of the US). If you’re coming from a number of different cities or need to get there at the same time then
              it’s useful to share the full itinerary at the enquiry stage to make the booking as easy as possible.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Choose a Christmas Destination That Fits Your Plans</h3>
            <p>
              Sometimes the most popular holiday site is actually the worst place to be at this time of year. You need
              to think about who you’re going with, how much time you’ve got and what you’re going to do once you
              actually get there.
            </p>
            <h4 className="mt-6">Christmas destinations in the USA</h4>
            <ul className="mt-3">
              {destinations.map(([place, text]) => (
                <li key={place}>
                  <strong>{place}:</strong> {text}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              For the 2026 Christmas flights, consider the airport closest to your actual destination rather than just
              the city name that appears in your flight search. A cheaper arrival airport could end up being a long way
              from your actual destination and may involve a long drive or additional transport which could well end up
              making your overall trip more expensive.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h3>What to Check Before Booking Christmas Flights</h3>
            <p>
              Christmas is a busy time to travel and your preferred flight may not necessarily suit your holiday plans.
              Before you go for a fare, consider the following details.
            </p>
            <ul className="mt-4">
              {checks.map(([title, text]) => (
                <li key={title}>
                  <strong>{title}:</strong> {text}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              When you’re looking at the cheapest plane tickets, look at the full fare and travel terms. A low starting
              price may well exclude the baggage and seat options you actually need for your journey.
            </p>
            <p>
              Christmas week flight availability can be tighter than at any other time of year. It’s worth booking 6-8
              weeks in advance to give yourself plenty of time to check your options prior to the holiday rush.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>International Christmas Travel</h3>
            <p>
              For anyone travelling over Christmas outside the US the journey may well involve longer flight times,
              potential stopovers and additional paperwork. International Christmas flight deals are certainly worth
              looking at across different routes but of course the final choice will also be down to your arrival plans.
            </p>
            <p>
              If you’re visiting relatives abroad then do check the address and transport arrangements before you pick
              your airport. If you’re on a holiday that involves more than one city then plan your flight schedule around
              how long you’re going to be in each city.
            </p>
            <p>
              We can help you enquire about the availability of flights on your preferred international route. Deal
              windows and price points will of course vary from route to route and date to date so once you’ve provided
              your itinerary we can check what’s available for your journey.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h3>How to Arrange Your Christmas Flight Booking</h3>
            <ol className="mt-4">
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="mt-4">
              If you’re looking to book Christmas flights for your family or group then call{' '}
              <a href={site.phoneHref}>{site.phone}</a> to talk through your requirements.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3>Christmas Vacation Packages and Return Travel</h3>
            <p>
              Some people will plan their Christmas holiday around a longer winter break, others will be combining family
              visits with some sightseeing. You may well want to look at Christmas holiday packages if your holiday
              involves flights and other travel.
            </p>
            <p>
              For family trip flights you need to check that the times work for everyone in the family. If you’re booking
              flights for Christmas week you need to allow plenty of time for airport transfers and for the holiday
              activities (especially if you have a fixed event in the schedule).
            </p>
            <p>
              Travellers looking at last minute airline deals should keep their dates and route as flexible as possible.
              The problem with waiting until the very last minute is that you’ll be quite limited in the options
              available to you in the build up to Christmas.
            </p>
          </Reveal>
        </div>
      </section>
      </GuideSplit>

      <section className="bg-white py-20">
        <div className="wrap max-w-[700px] text-center">
          <Reveal>
            <p className="eyebrow">Get started</p>
            <h2 className={`${H2} mt-4`}>Make Your Christmas Travel Plans with Travelogroup</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Whether you’re flying to a family gathering, planning a festive break, or arranging travel for a larger
              group, start with your destination, dates, and passenger details. Travelogroup can help you explore
              Christmas 2026 flight options based on your enquiry.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact/" className="btn-gold py-4 text-base">
                Submit an Enquiry
              </Link>
              <a href={site.phoneHref} className="btn-navy py-4 text-base">
                <Phone size={17} strokeWidth={2.5} />
                Call {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

ChristmasFlightsGuide.hero = hero;
ChristmasFlightsGuide.whoWeHelp = whoWeHelp;
ChristmasFlightsGuide.cta = cta;
// The guide already has the page title as an H2, so only the banner paragraph is added under it.
ChristmasFlightsGuide.hasTitleHeading = true;
