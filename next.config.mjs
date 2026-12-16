/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // proxy.js adds the trailing slash itself, so a missing page answers 404 without a redirect first
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // HSTS: tells browsers to always use https (covers www too, including its redirect)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }],
      },
    ];
  },
  async redirects() {
    return [
      // renamed blog articles: keep the old addresses working
      {
        source: '/blog/find-affordable-flights-for-your-entire-group-with-bulk-group-booking',
        destination: '/blog/bulk-group-booking/',
        permanent: true,
      },
      {
        source: '/blog/what-makes-united-polaris-business-class-seats-stand-out',
        destination: '/blog/united-business-class-worth-it/',
        permanent: true,
      },
      {
        source: '/blog/how-united-group-reservations-save-money-on-business-team-travel',
        destination: '/blog/group-reservations-business-travel/',
        permanent: true,
      },
      // www -> non-www for files (sitemap.xml, robots.txt, images...); pages are handled in proxy.js,
      // because a redirect made here does not get the HSTS header
      {
        source: '/:file(.+\\.[a-zA-Z0-9]+)',
        has: [{ type: 'host', value: 'www.travelogroup.com' }],
        destination: 'https://travelogroup.com/:file',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
