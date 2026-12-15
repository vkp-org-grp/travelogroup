import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Thanksgiving Holiday Travel',
  title: 'Thanksgiving Day Travel: Book Your Group Flight Effortlessly With Travelogroup',
  body: 'Plan holiday flights for families, friends and colleagues. Travelogroup can help you to compare routes, schedules and booking conditions.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Thanksgiving Group Travel',
  heading: 'Why is Thanksgiving such a popular time to travel?',
  imageAfter: 0, // page image (data/pageImages.js) goes below the first paragraph
  links: [['Bulk air ticket booking', '/']],
  paragraphs: [
    'Thanksgiving is all about the family and friends getting together, eating a meal and spending some time together. Some people will be arranging a very short visit; others will be planning a longer holiday. Planning in advance makes it far easier to co-ordinate.',
    'When you’re flying for Thanksgiving, check out different departure days, nearby airports and Bulk air ticket booking prices. The days around the holiday are going to be very busy, and fares will likely vary with demand. Check baggage, seats, connections and change rules. A low fare may well exclude the services that your group requires.',
  ],
};

const metaDescription =
  'Look at Thanksgiving Day flights and Thanksgiving group travel. Compare routes, fares and group bookings with Travelogroup.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const destinations = [
  ['New York City', 'Family visits and city attractions', 'Check parade arrangements and airport transfers'],
  ['Orlando, Florida', 'Theme parks and family holidays', 'Compare park tickets and hotel locations'],
  ['Chicago, Illinois', 'Food, museums and family gatherings', 'Prepare for colder weather'],
  ['Washington, DC', 'Museums and sightseeing', 'Check attraction hours and local transport'],
  ['Las Vegas, Nevada', 'Group celebrations and entertainment', 'Review event dates and resort fees'],
  ['Denver, Colorado', 'Outdoor activities and mountain scenery', 'Check weather and ground transport'],
];

const tips = [
  'Set a realistic budget and confirm each traveller’s dates.',
  'Compare direct flights, connections and baggage allowances.',
  'Check payment deadlines and passenger name requirements.',
  'Review cancellation, refund and missed connection policies.',
  'Allow sufficient time between arrival and the holiday plans.',
  'Share the booking references with everyone.',
  'Keep a Thanksgiving travel checklist for documents and essentials.',
];

const faqs = [
  ['1. When should I book my Thanksgiving Day group flights?', 'Start comparing options once you know your dates and number of passengers. You can get an early look at fares and conditions, but that doesn’t necessarily mean you’ll get the best price.'],
  ['2. Are there any cheap Thanksgiving flights available for groups?', 'They may be available on certain routes and dates. See the group fares for the Thanksgiving Group Trips (including baggage), payment deadlines and change rules.'],
  ['3. Can I make a Thanksgiving bulk flight booking for my family or team?', 'Yes, you can enquire about a group booking. Just provide the route, dates and number of passengers and a specialist will look at the options.'],
  ['4. Do the Thanksgiving group bookings include the tours and hotels?', 'Not automatically. You need to check whether the quoted group trip/package includes accommodation, transfers and activities. Confirm all inclusions and terms before you pay.'],
];

export default function ThanksgivingGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-paper py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>Thanksgiving Group Trips: Plan Your Holiday Journey Together</h2>
              <p className="mt-6">
                Whether you’re visiting family, arranging a family holiday or going out with your colleagues, group
                planning all starts with the dates, the destination and the number of passengers. Travelogroup can help you
                look at Thanksgiving Day group flights and Thanksgiving Day group travel &amp; Tours options to suit your
                requirements.
              </p>
              <a href={site.phoneHref} className="btn-gold mt-6 py-3 text-base">
                <Phone size={17} strokeWidth={2.5} />
                Call {site.phone}
              </a>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Thanksgiving Group Package</p>
              <h2 className={`${H2} mt-4`}>Where can you go for Thanksgiving?</h2>
              <p className="mt-6">
                Choose your destination based on your point of departure, how much time you have and what your group is
                interested in. Some ideas when planning a group trip/package:
              </p>
              <div className="mt-6 max-w-[860px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Destination idea</th>
                      <th scope="col" className={CELL}>Suitable for</th>
                      <th scope="col" className={CELL}>What to consider</th>
                    </tr>
                  </thead>
                  <tbody>
                    {destinations.map(([place, suits, consider]) => (
                      <tr key={place}>
                        <td className={CELL}>{place}</td>
                        <td className={CELL}>{suits}</td>
                        <td className={CELL}>{consider}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6">
                These are destination ideas, not necessarily the low-fare options. You should definitely compare flight
                prices for your dates around Thanksgiving. Ultimately the choice will be down to your group’s interests and
                budget.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>How to Find Thanksgiving Flight Offers</h3>
              <p>
                Airlines may well have Holiday Flight Deals on offer, but not every route and date will be part of that.
                You’ll need to check the airline websites and booking options and then read the fare rules. Cheap
                Thanksgiving flights may have very limited availability or restrictions, so be sure to check the final
                checkout amount.
              </p>
              <p>
                Look at direct services, connecting flights, alternative airports and flexible return dates. When you’re
                looking at flights for Thanksgiving Day, be sure to check the baggage allowance, seat selection and change
                conditions. Flight prices for Thanksgiving will vary by departure city, by time of booking and by demand.
                An earlier departure may give you more options.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Planning Thanksgiving Group Reservations</h3>
              <p>
                Travelling with relatives, friends or colleagues requires coordination. For Thanksgiving group flights
                you’ll need to confirm the number of passengers, departure airport, destination and dates. Thanksgiving
                group bookings may have specific payment deadlines, name requirements and change conditions.
              </p>
              <p>
                For the bulk flight booking for Thanksgiving, share your preferred schedules and cabin requirements.
                Appoint one organiser to collect the names, confirm the preferences and pass on any updates should the
                itinerary or booking conditions change for the travellers. Find out whether the group can travel on one
                itinerary and how long the quoted fare is going to be available. Group flight discounts are not guaranteed,
                and group fares may not necessarily be cheaper than individual tickets. Always compare the full price prior
                to accepting an offer.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Full Cost Before Booking</h3>
              <p>
                A headline fare is only one element of your overall budget. You need to factor in baggage, seats,
                transfers and accommodation. That’s crucial when looking at cheap Thanksgiving flights or when planning a
                Thanksgiving group trip/tours. You need to check whether the Group flight deals include the hotels, meals
                and activities or whether you’ll need to book those separately.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Thanksgiving travel tips for Groups</h3>
              <ul>
                {tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Frequently Asked Questions</h2>
            <div className="mt-8 space-y-6">
              {faqs.map(([q, a]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap max-w-[700px] text-center">
          <Reveal>
            <p className="eyebrow">Get started</p>
            <h2 className={`${H2} mt-4`}>Plan Your Thanksgiving Group Trip</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              A smooth holiday starts with realistic dates and organised passenger details. Explore Thanksgiving Day group
              flights, compare Thanksgiving Group Trips and ask about Thanksgiving Day group travel &amp; Tours options
              before making a commitment. Travelogroup can help you review available flight choices for your group.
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

ThanksgivingGuide.hero = hero;
ThanksgivingGuide.whoWeHelp = whoWeHelp;
ThanksgivingGuide.metaDescription = metaDescription;
