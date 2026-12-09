// Two-column wrapper for guide pages: the guide sections go on the left,
// the quote form sits on the right and sticks while scrolling.
// Without a `sidebar` it renders the children as they are.
export default function GuideSplit({ lead, sidebar, children }) {
  if (!sidebar) return <>{children}</>;
  return (
    <section className="bg-white py-20">
      <div className="wrap grid gap-14 lg:grid-cols-[1.265fr_0.765fr] lg:gap-20">
        <div className="guide-split min-w-0">
          {lead && <div>{lead}</div>}
          {children}
        </div>
        <div>
          <div className="lg:sticky lg:top-24">{sidebar}</div>
        </div>
      </div>
    </section>
  );
}
