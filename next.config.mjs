/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // middleware.js adds the trailing slash itself, so a missing page answers 404 without a redirect first
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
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
      // www -> non-www, same path
      {
        source: '/',
        has: [{ type: 'host', value: 'www.travelogroup.com' }],
        destination: 'https://travelogroup.com/',
        permanent: true,
      },
      // files (sitemap.xml, robots.txt, images…) keep no trailing slash
      {
        source: '/:file(.+\\.[a-zA-Z0-9]+)',
        has: [{ type: 'host', value: 'www.travelogroup.com' }],
        destination: 'https://travelogroup.com/:file',
        permanent: true,
      },
      {
        source: '/:path+',
        has: [{ type: 'host', value: 'www.travelogroup.com' }],
        destination: 'https://travelogroup.com/:path+/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
