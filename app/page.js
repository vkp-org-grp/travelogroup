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
