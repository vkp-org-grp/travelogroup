import { site } from '@/data/site';

export const whyUs = [
  {
    title: 'Clearer Coordination',
    body: 'Keep your group’s flight arrangements organised and tracked with a central booking reference and a single dedicated PNR.',
  },
  {
    title: 'Flexible Reservations',
    body: 'Reserve your group’s flight arrangements with an initial deposit, where permitted by the airline, and manage passenger details within the applicable booking deadlines.',
  },
  {
    title: 'Effortless Booking',
    body: `Booking a group flight for your next journey is just one step away. Call ${site.phone} to discuss your requirements directly with our team.`,
  },
  {
    title: 'Special Group Fares',
    body: 'Get access to exclusive group flight fares across multiple flight options.',
  },
  {
    title: '24*7 Support',
    body: 'Get assistance with booking queries, itinerary updates and requests throughout the travel process, subject to the airline’s terms and conditions.',
  },
];

export const stats = [
  { value: site.minGroupSize, suffix: '+', label: 'Minimum group size' },
  { text: 'Access', label: 'To major Airlines' },
  { value: 24, suffix: '/7', label: 'Phone desk hours' },
  { value: 96, suffix: '%', label: 'Groups seated together' },
];

export const testimonials = [
  {
    quote:
      'We had around 12 people travelling together for a family wedding, and the team managed everything very well. Glad we got it all arranged without too much hassle. Made the whole trip easier.',
  },
  {
    quote:
      'Had to arrange flights for our team at the last minute. There were quite a few things to coordinate, but they handled everything smoothly. Would definitely book through them again.',
  },
  {
    quote:
      'First time booking group flights, and it was a pretty straightforward experience. Will keep them in mind for our next trip.',
  },
  {
    quote:
      'We needed multiple seats for a business trip and wanted to keep everyone’s travel arrangements together. The team saved us a lot of time, money and effort. Managed everything seamlessly.',
  },
  {
    quote:
      'The team guided us through the process and helped keep everything on track. Great experience overall.',
  },
];

export const homeFaqs = [
  {
    q: 'How many passengers count as a group?',
    a: 'Usually, a group of 10 or more passengers is required to be eligible for a group booking. However, the threshold is subject to airlines and destinations.',
  },
  {
    q: 'Do we need to give all passengers names and details to get a proposal?',
    a: 'No, to get a proposal, only basic travel details are required. Passenger names and details are typically needed closer to departure dates.',
  },
  {
    q: 'Is there a deposit to hold the booking?',
    a: 'Yes, to confirm the booking you are required to pay a non-refundable deposit. The exact amount depends on the destination, total amount and other booking conditions.',
  },
  {
    q: 'What happens in case of flight rescheduling?',
    a: 'Our team will be informed directly by the airlines, which later would assist you throughout the rescheduling process.',
  },
  {
    q: 'Can we cancel our group booking?',
    a: 'We allow cancellations, however the refund is subject to the booking and airlines’ terms and conditions.',
  },
];
