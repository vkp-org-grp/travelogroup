import Image from 'next/image';
import PageHero from '@/components/PageHero';
import Testimonials from '@/components/Testimonials';
import { Reveal, CountUp } from '@/components/Motion';
import { stats } from '@/data/content';
import PageSchema from '@/components/PageSchema';

export const metadata = {
  title: { absolute: 'About Us - Travelogroup | Call 1-888-608-7453' },
  description: 'Learn about Travelogroup, a reputed travel agency. Explore our flight booking services and group travel solutions to make your group travel easier.',
  keywords: 'travelogroup, about travelogroup, travelogroup group flight booking, travel agency flight reservation',
};

export default function About() {
  return (
    <>
      <PageSchema path="/about/" />
      <PageHero
        eyebrow="About us"
        title="Group flights, handled by specialists"
        body="We are a dedicated group flight agency, not a general booking site — every itinerary on this site is built around one thing: getting 10 or more people on the same flight, seated together, at a negotiated rate."
      />

      <section className="bg-white py-20">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/1436491865332-7a61a109cc05.jpg"
                alt="Aircraft above the clouds"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Who we are</p>
              <h2 className="h-display mt-4 text-[clamp(2rem,4.4vw,3rem)]">Group Flights, Made Simple by the Experts</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-7 space-y-5 text-[16px] leading-relaxed text-navy/65">
                <p>
                  We believe planning a group trip doesn&apos;t have to be complicated and overwhelming. That&apos;s why
                  we use a more hands-on approach, providing you the best available airfares, various flight options and
                  dedicated booking assistance under one roof. From the first enquiry to the departure, our team makes
                  sure every journey is planned efficiently.
                </p>
              </div>
              <h3 className="mt-10 font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-extrabold leading-tight">
                Group Travel Plans, Thoughtfully Taken Care Of
              </h3>
              <div className="mt-5 space-y-5 text-[16px] leading-relaxed text-navy/65">
                <p>
                  We understand that every group has its specific plans, priorities, and special requests. Whether
                  you&apos;re bringing colleagues together for a corporate event, arranging travel for students,
                  travelling for a destination wedding, we take pride in understanding your journey requirements
                  thoroughly. Our team works closely with you to keep the details organised, the communication clear,
                  and the entire experience running smoothly.
                </p>
                <p>
                  With a single group booking reference (PNR), you have one central point of contact for any changes and
                  tracking, and a team to turn to, for any last-minute changes – a simpler way to elevate your group
                  travel, keeping it well-organized and uninterrupted.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-navy/10 pt-10 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dd>
                      <span className="block font-display text-3xl font-extrabold tracking-tight">
                        {s.text ? s.text : <CountUp to={s.value} suffix={s.suffix} />}
                      </span>
                      <span className="mt-2 block font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-navy/40">
                        {s.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
