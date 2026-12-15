import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Premium Group Travel',
  title: 'Group Cabin Upgrade Deals: Book Premium Cabins With Travelogroup',
  body: 'Compare premium cabins, schedules and booking conditions for your group with Travelogroup.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Group Cabin Travel Deals',
  heading: 'When is a group cabin upgrade worth it?',
  imageAfter: 0, // page image (data/pageImages.js) goes below the first paragraph
  paragraphs: [
    'Extra cabin space and the range of services available can go a long way to making long journeys more comfortable. Groups will no doubt look at the various options to strike a balance between comfort and cost.',
    'With Group Cabin Upgrade Deals, enquire about the premium cabins. Eligibility is dependent on the airline, route, fare type and number of passengers. Upgrades are at the airline’s discretion.',
  ],
};

const metaDescription =
  'Flight cabin upgrade deals for group travel. Compare premium cabin options, fares and upgrade conditions with Travelogroup.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const cabinRows = [
  ['Premium economy', 'Travellers seeking extra comfort', 'Seat space, baggage and meals'],
  ['Business class', 'Business travellers and longer journeys', 'Flat-bed availability, lounge access and fare rules'],
  ['First class', 'Travellers seeking a premium experience', 'Limited availability and upgrade eligibility'],
  ['Mixed cabin itinerary', 'Groups with different budgets', 'Separate cabin assignments and coordination'],
];

const confirmRows = [
  ['Cabin and aircraft', 'Confirm cabin, seat type and operating aircraft'],
  ['Upgrade eligibility', 'Check original fare rules and airline restrictions'],
  ['Included services', 'Review baggage, meals, lounge access and seat selection'],
  ['Payment and changes', 'Confirm deadlines, fees and refund conditions'],
];

const tips = [
  'Decide which passengers you’re going to upgrade first, then ask for the prices.',
  'Share the route, the dates and the number of passengers.',
  'Compare the premium economy, business and first class options.',
  'Ask if upgrades can be confirmed for the whole group.',
  'Check your baggage, lounge and change conditions.',
  'Keep each passenger’s ticket and their upgrade confirmation to hand.',
];

const faqs = [
  ['1. Can an entire group get a cabin upgrade?', 'Possibly, subject to airline inventory, route and fare rules. The airline will need to confirm the inventory prior to the upgrade being final.'],
  ['2. Are Group Cabin Fare Discounts always available?', 'No. Group cabin fare discounts and group premium cabin fares will vary depending on the airline, route, dates and availability. You’ll need to compare the full quote against the other options.'],
  ['3. Can passengers on one booking have different cabins?', 'Some carriers will allow you to assign different cabins, but the conditions will vary. Please let us know your preferences and confirm how each traveller will be ticketed.'],
  ['4. When should we be asking for the Group Cabin Upgrade Deals?', 'Enquire once your dates and passenger count are known. Getting in touch early gives you more time to compare options but doesn’t necessarily guarantee availability or a better fare.'],
];

const Table = ({ columns, rows }) => (
  <div className="mt-6 max-w-[860px] overflow-x-auto">
    <table className="w-full border-collapse text-[15px]">
      <thead className="bg-paper text-navy">
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col" className={CELL}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell) => (
              <td key={cell} className={CELL}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function CabinUpgradeGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-paper py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>Group Cabin Upgrade Deals: Plan a More Comfortable Group Journey</h2>
              <p className="mt-6">
                Whether you’re arranging travel for colleagues or for family and friends, you need to work out who’s going
                to be entitled to an upgraded cabin and what the budget is. Travelogroup can help you look at the options
                for your itinerary.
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
              <p className="eyebrow">Group premium cabin fares</p>
              <h2 className={`${H2} mt-4`}>What cabin options are available for groups?</h2>
              <p className="mt-6">
                Cabin names and the associated services vary from airline to airline and from aircraft to aircraft. Use
                this guide to compare the options prior to requesting a quote.
              </p>
              <Table columns={['Cabin option', 'Suitable for', 'What to consider']} rows={cabinRows} />
              <p className="mt-6">
                These are general categories, not assured upgrade options. You’ll need to check the aircraft and the
                services available on your route.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>How to Find Flight Cabin Upgrade Deals</h3>
              <p>
                Airlines will offer upgrades at booking or later depending on the original ticket, your loyalty status,
                your bid and availability. Always check the rules prior to payment.
              </p>
              <p>
                When looking at Group flight deals, be sure to look at the total cost per traveller. Check whether the
                upgraded fare includes baggage, seat selection, meals, lounge access and flexible changes. Don’t assume
                that all of these are included.
              </p>
              <p>
                Group premium cabin fares can be different to individual tickets. You need to check whether all of them
                have to be in the same cabin and whether there are sufficient seats. Compare the Business Cabin flight
                offers, the schedules and the connections.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Planning Premium Cabin Group Travel Deals</h3>
              <p>
                Start with your passenger count, route, dates and preferred cabin. Do you want everyone to upgrade or are
                some happy to stay in economy? This enables a specialist to then check what options are available.
              </p>
              <p>
                Premium cabin group travel deals are subject to inventory and airline rules. Always ask how long a quote
                is valid for, when payment is due and when passenger names are required. Group Cabin Fare Discounts are
                not guaranteed, and group rates may in fact be higher than the price of individual tickets.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Consider Flexible Travel Dates</h3>
              <p>
                If your schedule permits, check out other departure dates and times as there may be another service or
                connection with more premium cabin seats. For international trips in particular, you need to think about
                how long your connection time will be.
              </p>
              <p>
                When you’re looking at upgraded cabin deals for groups, work out what your priorities are. Some people
                will be after extra legroom; others will be after a lie-flat seat for the night. Make sure you’ve got the
                cabin and seat product you’re after before you take the deal.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Compare the Full Cost Before Booking</h3>
              <p>
                Compare the base fare, the upgrade amount, baggage, transfers and any additional fees. Check the
                cancellation, refund and change policies for both tickets.
              </p>
              <h3 className="mt-8">Group Cabin Upgrade Deals: What to confirm</h3>
              <Table columns={['Booking detail', 'What to confirm']} rows={confirmRows} />
              <p className="mt-6">
                Bulk air ticket booking can be very different to standard tickets. Always get the full terms in writing.
                Find out whether the upgraded cabin deals for groups are the same on each flight segment (particularly
                where the connections involve a different airline). With Business Cabin flight offers, check that the
                service is available on every flight segment.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Tips for Booking Group Cabin Upgrades</h2>
              <ul className="mt-6">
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
            <h2 className={`${H2} mt-4`}>Plan Your Group Cabin Upgrade</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Set your priorities before you go comparing Group Cabin Upgrade Deals, Group flight upgrade offers and
              Premium cabin group travel deals. Travelogroup can check the route options.
            </p>
            <h3 className="mt-6 font-display text-xl font-extrabold text-navy">Start Booking Today!</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-navy/70">
              Share your route, dates, number of passengers and preferred cabin. Enquire about upgraded cabin options for
              groups (Group Premium Cabin Fares), Group Cabin Fare Discounts and Business Cabin Flight Offers. Check
              eligibility and terms.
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

CabinUpgradeGuide.hero = hero;
CabinUpgradeGuide.whoWeHelp = whoWeHelp;
CabinUpgradeGuide.metaDescription = metaDescription;
