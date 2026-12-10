import Link from 'next/link';
import { Phone } from 'lucide-react';
import { site } from '@/data/site';
import { Reveal } from '@/components/Motion';

// Shared layout for airlines that have their own guide copy.
// The copy itself lives in <Airline>GroupGuide.jsx.

const steps = [
  [
    'Submit Your Enquiry',
    <>
      Fill out the form with your basic travel details, or you may also contact us at{' '}
      <a href={site.phoneHref}>{site.phone}</a>.
    </>,
  ],
  ['Receive a Call', 'Our group travel agents will contact you within 24 hours to discuss your requirements.'],
  ['Review Your Travel Proposal', 'Receive a proposal outlining the available flight options, fares and other necessary details.'],
  ['Finalize the Booking', 'Review the proposal and select the option that best matches your travel schedule and budget.'],
];

const H2 = 'h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy';
const BODY =
  'text-[16px] leading-relaxed text-navy/70 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-navy [&_h3]:mb-2 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-4';

// Wraps every match of `pattern` (a global regex with one capture group) in <strong>.
function emphasize(text, pattern) {
  if (!pattern || typeof text !== 'string') return text;
  return text.split(pattern).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

export default function AirlineGuideLayout({
  boldPattern,
  title,
  intro,
  facts,
  why,
  processHeading,
  audienceHeading,
  audiences,
  termsHeading,
  terms,
  faqHeading,
  faqs,
  closing,
  termsFirst = false,
  processAfterAudience = false,
  processAfterTerms = false,
  audienceIntro,
  beforeProcess,
  afterProcess,
  guideLabel = false,
  guideIntro,
  lead,
  sidebar,
}) {
  const b = (text) => emphasize(text, boldPattern);

  const processBlock = (
    <Reveal>
      <h2 className={H2}>{processHeading}</h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {steps.map(([title, text], i) => (
          <div key={title}>
            <h3>
              {i + 1}. {title}
            </h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );

  const audienceSection = (
    <section className={`${termsFirst ? 'bg-white' : 'bg-paper'} py-20`}>
      <div className="wrap">
        <Reveal>
          <h2 className={H2}>{audienceHeading}</h2>
          {audienceIntro && <p className={`mt-6 max-w-[860px] ${BODY}`}>{audienceIntro}</p>}
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 3) * 0.06}>
              <div className="card h-full p-6">
                <h3 className="font-display text-base font-bold">{title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-navy/60">{b(text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );

  const termsSection = (
    <section className={`${termsFirst || processAfterAudience ? 'bg-paper' : 'bg-white'} py-20`}>
      <div className={`wrap ${BODY}`}>
        <Reveal>
          <h2 className={H2}>{termsHeading}</h2>
          <div className="mt-8 space-y-10">{terms}</div>
        </Reveal>
      </div>
    </section>
  );

  const closingSection = (
    <section className={`${processAfterAudience || processAfterTerms ? 'bg-paper' : 'bg-white'} py-20`}>
        <div className="wrap max-w-[700px] text-center">
          <Reveal>
            <h2 className={H2}>{closing.heading}</h2>
            {closing.paragraphs.map((text, i) => (
              <p key={text} className={`${i ? 'mt-4' : 'mt-5'} text-[16px] leading-relaxed text-navy/70`}>
                {b(text)}
              </p>
            ))}
            {closing.actions && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/contact/" className="btn-gold py-4 text-base">
                  Submit an Enquiry
                </Link>
                <a href={site.phoneHref} className="btn-navy py-4 text-base">
                  <Phone size={17} strokeWidth={2.5} />
                  Call {site.phone}
                </a>
              </div>
            )}
          </Reveal>
        </div>
      </section>
  );

  const audienceBlock = (
    <Reveal>
      <h2 className={H2}>{audienceHeading}</h2>
      {audienceIntro && <p className="mt-6">{b(audienceIntro)}</p>}
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {audiences.map(([t, text]) => (
          <div key={t} className="card h-full p-6">
            <h3 className="font-display text-base font-bold">{t}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-navy/60">{b(text)}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );

  const termsBlock = (
    <Reveal>
      <h2 className={H2}>{termsHeading}</h2>
      <div className="mt-8 space-y-10">{terms}</div>
    </Reveal>
  );

  if (sidebar) {
    // Two-column layout: all guide blocks on the left, a sticky form on the right.
    return (
      <>
        <section className="bg-white py-20">
          <div className="wrap grid gap-14 lg:grid-cols-[1.265fr_0.765fr] lg:gap-20">
            <div className={`${BODY} min-w-0`}>
              {lead && (
                <Reveal>
                  <div className="[&_ul]:!list-none [&_ul]:!pl-0 [&_li]:!mb-0">{lead}</div>
                </Reveal>
              )}

              <Reveal className={lead ? 'mt-10' : undefined}>
                {guideLabel && <p className="eyebrow">Group travel guide</p>}
                {guideIntro && (
                  <div className="mb-10">
                    <h2 className={`${H2} mt-4`}>{guideIntro.heading}</h2>
                    <p className="mt-6">{b(guideIntro.body)}</p>
                    {guideIntro.image && (
                      // same 40px gap above and below (the wrapper's mb-10)
                      <img {...guideIntro.image} loading="lazy" decoding="async" className="mt-10 h-auto w-full rounded-2xl shadow-card" />
                    )}
                  </div>
                )}
                <h2 className={guideLabel && !guideIntro ? `${H2} mt-4` : H2}>{why.heading}</h2>
                {why.intro && <p className="mt-6">{b(why.intro)}</p>}
                {why.paragraphs?.map((text) => (
                  <p key={text} className="mt-4">
                    {b(text)}
                  </p>
                ))}
                <ul className={why.checklist ? 'mt-4 !list-none !pl-0' : 'mt-4'}>
                  {(why.benefits ?? []).map(([t, text]) => (
                    <li key={text}>
                      {why.checklist && <span aria-hidden="true">{why.checklist === true ? '✅' : why.checklist} </span>}
                      {t && (
                        <>
                          <strong>{t}:</strong>{' '}
                        </>
                      )}
                      {b(text)}
                    </li>
                  ))}
                </ul>
              </Reveal>

              {beforeProcess && <Reveal className="mt-10">{beforeProcess}</Reveal>}
              {!processAfterAudience && !processAfterTerms && <div className="mt-10">{processBlock}</div>}
              {afterProcess && <Reveal className="mt-10">{afterProcess}</Reveal>}

              {termsFirst ? (
                <>
                  <div className="mt-10">{termsBlock}</div>
                  <div className="mt-10">{audienceBlock}</div>
                </>
              ) : (
                <>
                  <div className="mt-10">{audienceBlock}</div>
                  {processAfterAudience && <div className="mt-10">{processBlock}</div>}
                  <div className="mt-10">{termsBlock}</div>
                  {processAfterTerms && <div className="mt-10">{processBlock}</div>}
                </>
              )}
            </div>

            <div><div className="lg:sticky lg:top-24">{sidebar}</div></div>
          </div>
        </section>

        <section className="bg-paper py-20">
          <div className={`wrap ${BODY}`}>
            <Reveal>
              <h2 className={H2}>{faqHeading}</h2>
              <div className="mt-8 space-y-6">
                {faqs.map(([q, a]) => (
                  <div key={q}>
                    <h3>{q}</h3>
                    <p>{b(a)}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {closingSection}
      </>
    );
  }

  return (
    <>
      <section className="bg-white py-20">
        <div className={`wrap ${BODY}`}>
          {title && (
            <Reveal>
              <p className="eyebrow">Group travel guide</p>
              <h2 className={`${H2} mt-4`}>{title}</h2>
              <p className="mt-6">{b(intro)}</p>
              <ul className="mt-4">
                {facts.map(([label, value]) => (
                  <li key={label}>
                    <strong>{label}:</strong> {value}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal className={title ? 'mt-10' : undefined}>
            {!title && guideLabel && <p className="eyebrow">Group travel guide</p>}
            <h2 className={guideLabel && !title ? `${H2} mt-4` : H2}>{why.heading}</h2>
            {why.intro && <p className="mt-6">{b(why.intro)}</p>}
            {why.paragraphs?.map((text) => (
              <p key={text} className="mt-4">
                {b(text)}
              </p>
            ))}
            <ul className={why.checklist ? 'mt-4 !list-none !pl-0' : 'mt-4'}>
              {(why.benefits ?? []).map(([title, text]) => (
                <li key={text}>
                  {why.checklist && <span aria-hidden="true">{why.checklist === true ? '✅' : why.checklist} </span>}
                  {title && (
                    <>
                      <strong>{title}:</strong>{' '}
                    </>
                  )}
                  {b(text)}
                </li>
              ))}
            </ul>
          </Reveal>

          {beforeProcess && <Reveal className="mt-10">{beforeProcess}</Reveal>}

          {!processAfterAudience && !processAfterTerms && <div className="mt-10">{processBlock}</div>}

          {afterProcess && <Reveal className="mt-10">{afterProcess}</Reveal>}
        </div>
      </section>

      {termsFirst ? (
        <>
          {termsSection}
          {audienceSection}
        </>
      ) : (
        <>
          {audienceSection}
          {processAfterAudience && (
            <section className="bg-white py-20">
              <div className={`wrap ${BODY}`}>{processBlock}</div>
            </section>
          )}
          {termsSection}
          {processAfterTerms && (
            <section className="bg-paper py-20">
              <div className={`wrap ${BODY}`}>{processBlock}</div>
            </section>
          )}
        </>
      )}

      <section className={`${processAfterAudience || processAfterTerms ? 'bg-white' : 'bg-paper'} py-20`}>
        <div className={`wrap ${BODY}`}>
          <Reveal>
            <h2 className={H2}>{faqHeading}</h2>
            <div className="mt-8 space-y-6">
              {faqs.map(([q, a]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{b(a)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {closingSection}
    </>
  );
}
