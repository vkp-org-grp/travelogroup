import NextLink from 'next/link';

// next.config.mjs sets skipTrailingSlashRedirect, which also stops next/link from adding the
// trailing slash itself, so it is added here: /deals -> /deals/, /blog/x?y=1 -> /blog/x/?y=1.
export function withSlash(href) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  const [, path, rest] = href.match(/^([^?#]*)(.*)$/);
  if (path.endsWith('/') || /\.[a-z0-9]+$/i.test(path)) return href;
  return `${path}/${rest}`;
}

export default function Link({ href, ...props }) {
  return <NextLink href={withSlash(href)} {...props} />;
}
