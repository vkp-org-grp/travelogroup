import Hero from '@/components/Hero';
import AirlineGrid from '@/components/AirlineGrid';
import WhyUs from '@/components/WhyUs';
import DealsGrid from '@/components/DealsGrid';
import DestinationsGrid from '@/components/DestinationsGrid';
import BlogPreview from '@/components/BlogPreview';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import { homeFaqs } from '@/data/content';
import PageSchema from '@/components/PageSchema';
import pageSchema from '@/data/pageSchema.json';

// Bing site verification, home page only. A page's `verification` replaces the layout's,
// so the Google code from app/layout.js is repeated here.
export const metadata = {
  verification: {
    google: 'eI5w84KxJ3jc1cq46ONo-d6TJd8NEkDRYBOXPXuqhTY',
    other: { 'msvalidate.01': 'CE5A481DBEF3FD80BAD9EF19A3E58088' },
  },
};

// The FAQ entry is built from the questions shown on the page, so the two cannot drift apart.
const schema = {
  ...pageSchema['/'],
  '@graph': pageSchema['/']['@graph'].map((node) =>
    node['@type'] === 'FAQPage'
      ? {
          ...node,
          mainEntity: homeFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : node,
  ),
};

export default function Home() {
  return (
    <>
      <PageSchema data={schema} />
      <Hero />
      <AirlineGrid />
      <WhyUs />
      <DealsGrid />
      <DestinationsGrid />
      <BlogPreview />
      <Testimonials />
      <Faq items={homeFaqs} eyebrow="Questions" heading="Let’s Clear the Air!" />
    </>
  );
}
