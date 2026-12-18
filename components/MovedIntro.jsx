// The page's earlier banner heading and paragraph, shown in the content column.
// Heading and body are optional; with only an image it renders just the image.
export default function MovedIntro({ heading, body, image }) {
  return (
    <div className={heading || body ? 'mt-10' : undefined}>
      {heading && <h2 className="h-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-navy">{heading}</h2>}
      {body && <p className="mt-6 max-w-[64ch] text-[16px] leading-relaxed text-navy/70">{body}</p>}
      {image && <img {...image} loading="lazy" decoding="async" className={`${heading || body ? 'mt-10 ' : ''}h-auto w-full rounded-2xl shadow-card`} />}
    </div>
  );
}
