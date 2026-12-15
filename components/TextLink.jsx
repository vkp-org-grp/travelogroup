import Link from '@/components/SlashLink';

// Internal link inside body text. Carries its own styles because not every content block styles links.
export default function TextLink({ href, children }) {
  return (
    <Link href={href} className="font-semibold text-navy underline">
      {children}
    </Link>
  );
}

// For copy kept as plain strings: links the first occurrence of each anchor. `links` is [[anchor, href], ...].
export function linkText(text, links = []) {
  return links.reduce(
    (parts, [anchor, href]) => {
      const i = parts.findIndex((p) => typeof p === 'string' && p.includes(anchor));
      if (i === -1) return parts;
      const [before, ...rest] = parts[i].split(anchor);
      const link = (
        <TextLink key={anchor} href={href}>
          {anchor}
        </TextLink>
      );
      return [...parts.slice(0, i), before, link, rest.join(anchor), ...parts.slice(i + 1)];
    },
    [text],
  );
}
