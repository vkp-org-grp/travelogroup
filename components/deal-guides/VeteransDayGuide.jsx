import Link from '@/components/SlashLink';
import { Phone } from 'lucide-react';
import GuideSplit from '@/components/GuideSplit';
import { Reveal } from '@/components/Motion';
import { site } from '@/data/site';

// Banner (page header) text: replaces the deal-data text for this page.
const hero = {
  label: 'Premium flights',
  title: 'Veterans Day Group Flights: Book Effortlessly With Travelogroup',
  body: 'Explore Veterans Day Group Flights with Travelogroup. Compare group fares, flexible routes and the ease of booking.',
};

// Replaces the "The details / How it works" block under the banner.
const whoWeHelp = {
  label: 'Veterans Day Group Flights',
  heading: 'Group travel features',
  list: [
    'Group itinerary options for organised parties',
    'Route and schedule comparisons',
    'Help reviewing baggage rules, payment deadlines and ticket conditions',
    'Enquiries for group airfare deals around Veterans Day',
    'Support for eligible Military group flights, subject to airline rules',
  ],
};

const metaDescription =
  'Look at Veterans Day flights and group airfare deals around Veterans Day. Compare routes, schedules and group booking options with Travelogroup.';

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-3 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';
const CELL = 'border border-navy/10 px-4 py-3 text-left align-top';

const compareRows = [
  ['Dates and route', 'Departure, return and airport options'],
  ['Baggage', 'Carry-on, checked bags and extra charges'],
  ['Group conditions', 'Deposits, name deadlines and payment dates'],
  ['Ticket rules', 'Changes, cancellations and refund eligibility'],
];

const faqs = [
  ['1. When is Veterans Day?', 'Veterans Day is on November 11 every year in the US. Check the calendar for the year and plan your dates.'],
  ['2. Are there Veterans Day Flight Deals?', 'Airlines may offer selected promotions, but availability varies by route, date and fare type. Compare the final price and conditions.'],
  ['3. Can I book Veterans Day group flights for a large party?', 'Submit a group enquiry with your route, dates and number of passengers. Airline minimums and terms of booking will vary, so please request a quote.'],
  ['4. Are military group flights discounted?', 'Some airlines will have eligible military fares or benefits (though again these are not universal). You need to check eligibility, the required documentation and the conditions before you book.'],
];

export default function VeteransDayGuide({ lead, sidebar }) {
  return (
    <>
      <GuideSplit lead={lead} sidebar={sidebar}>
        <section className="bg-paper py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>Veterans Day group travel</h2>
              <p className="mt-6">
                Plan your Veterans Day group travel with convenient flight options for families, friends, colleagues and
                military groups. Whether you are attending a commemorative event, visiting loved ones or planning a
                holiday, Travelogroup can help you explore suitable group airfare options based on your travel dates,
                destination and passenger count.
              </p>
              <p>
                Compare Bulk ticket booking fare options for Veterans Day, review available routes and schedules, and
                understand booking conditions before confirming. Our specialists can help coordinate your group’s flight
                requirements and make travel planning simpler.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <p className="eyebrow">Premium travel guide</p>
              <h2 className={`${H2} mt-4`}>Veterans Day Group Travel: Everything to Know Before Booking</h2>
              <p className="mt-6">
                Veterans Day is on the 11th of November in the US. It can be a good day to visit the family, go to a
                commemorative event or just plan a short holiday. Veterans Day group flights can be a useful way for
                organisers to go through the options for a number of people and Veterans Day flight deals are of course
                subject to route, demand and airline availability.
              </p>
              <p>
                Whether you’re looking at group airfare deals around Veterans Day or just comparing Cheap Flights for
                Veterans Day, look beyond the advertised price. Check the baggage allowance, the connections, the seat
                selection and the ticket flexibility. Veterans Day holiday travel deals can have restrictions and
                promotional fares aren’t necessarily available to all travellers.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Understanding Veterans Day Group Airfare</h3>
              <p>
                A group enquiry begins with the number of passengers, departure city, destination and dates. The airline
                may have conditions for group bookings (name deadline, deposit, payment schedule, etc.). Group airfares
                on Veterans Day can be different to the individual ticket price, so be sure to look at the full quote.
              </p>
              <p>
                Travelogroup can assist with the review of Veterans Day group travel deals and group airfare options
                available. You can compare Veterans Day group travel deals for your route. In the case of Military group
                flights, it’s important to check whether there are any airline-specific eligibility or documentation
                requirements. Don’t assume that a military benefit is automatically available.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>Planning Your Veterans Day Journey</h3>
              <p>
                Compare the Veterans Day weekend flights once you know your dates. Look at Veterans Day weekend flights
                on the adjacent dates. Consider travelling either before or after the peak days. You may have more flight
                options with flexible dates, though prices will of course vary. Inquire about discounted group fares and
                check that the quote is applicable to all.
              </p>
              <p>
                When you’re arranging group flights for Veterans Day, make sure you have the number of passengers
                confirmed and that they all require the same itinerary. Flight bookings may have different rules with
                regard to changes, cancellations and refunds. Always check the terms before you pay and make sure your
                flight bookings are confirmed.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h3>What to Check Before Booking Group Airfare</h3>
              <p>
                Before you go ahead and take the Veterans Day flight deals, you need to look at the full journey. The low
                fares may well exclude bags, seats and/or flexibility. Compare the Cheap Flights for Veterans Day on the
                total price. For connections you’ll need to check the transfer time and the baggage options.
              </p>
              <p>Use this comparison when reviewing Veterans Day Group Airfare:</p>
              <div className="mt-6 max-w-[860px] overflow-x-auto">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="bg-paper text-navy">
                    <tr>
                      <th scope="col" className={CELL}>Travel detail</th>
                      <th scope="col" className={CELL}>What to confirm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compareRows.map(([what, check]) => (
                      <tr key={what}>
                        <td className={CELL}>{what}</td>
                        <td className={CELL}>{check}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6">
                Ask whether the group airfare deals around Veterans Day are the same for each passenger. The Veterans Day
                holiday travel deals will vary from airline to airline and fare class to fare class. If the group has to
                get to a ceremony or event, then you’ll need to allow for ground transport and potential delays. Always
                check the operating airline on each flight segment.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Are Military and Group Discounts Available?</h2>
              <p className="mt-6">
                Some airlines will have group arrangements or military fares, though the rules are different in each
                case. Military group fares aren’t a universal category, and your eligibility may be dependent on the
                airline and your status. You’ll need to check what documentation is required.
              </p>
              <p>
                Compare discounted group flights to standard airline tickets for the same dates. When looking at Veterans
                Day group travel deals, you need to look at price and flexibility. Veterans Day weekend flights are
                likely to be very busy, so you should have alternatives in mind. Compare the airline tickets and confirm
                your flights before you pay.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className={H2}>Get a Veterans Day Group Quote</h2>
              <p className="mt-6">
                Share your route, dates and number of passengers. Travelogroup can look at Veterans Day group flights,
                group airfare deals around Veterans Day and Veterans Day flight deals. You can ask about Veterans Day
                holiday travel deals, Veterans Day group airfare and cheap flights for Veterans Day prior to making your
                selection. You can compare group airfare and discounted group flights against standard airline tickets.
              </p>
              <Link href="/contact/" className="btn-gold mt-6 py-3 text-base">
                Get a free group quote
              </Link>
            </Reveal>
          </div>
        </section>
      </GuideSplit>

      <section className="bg-paper py-20">
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>Frequently Asked Questions About Veterans Day Flights</h2>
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
            <h2 className={`${H2} mt-4`}>Ready to get your Veterans Day group flights?</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-navy/70">
              Make your journey far easier to coordinate with a quote based on your group’s requirements. Whether you’re
              planning a family visit, a commemorative trip or travelling with your colleagues, Travelogroup can help you
              to compare the available options.
            </p>
            <h3 className="mt-6 font-display text-xl font-extrabold text-navy">Book Your Flight Now!</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-navy/70">
              Submit your group travel enquiry with the departure and arrival cities, dates and number of passengers.
              Please review the quote, the airline rules and the payment deadlines prior to confirming.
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

VeteransDayGuide.hero = hero;
VeteransDayGuide.whoWeHelp = whoWeHelp;
VeteransDayGuide.metaDescription = metaDescription;
