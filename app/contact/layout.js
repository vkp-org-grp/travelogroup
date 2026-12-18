import PageSchema from '@/components/PageSchema';

export const metadata = {
  title: { absolute: 'Contact US Today - 1-888-608-7453 | Travelogroup' },
  description: 'Get in touch with Travelogroup at +1-888-608-7453 for flight booking enquiries, group reservations, travel assistance, and customer support.',
  keywords: 'contact travelogroup, travelogroup customer support, travelogroup phone number, travelogroup flight booking support',
};

export default function ContactLayout({ children }) {
  return (
    <>
      <PageSchema path="/contact/" />
      {children}
    </>
  );
}
