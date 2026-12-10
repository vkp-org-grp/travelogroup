import pageSchema from '@/data/pageSchema.json';

// Server-only: prints the JSON-LD block for one page. `data` overrides what is stored in data/pageSchema.json.
export default function PageSchema({ path, data = pageSchema[path] }) {
  if (!data) return null;
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const hasPageSchema = (path) => path in pageSchema;
