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
    name: 'Ethan Miller',
    role: 'Group traveler',
    quote:
      'Booking group flights used to be stressful. This team handled the fare, the seating, and the coordination without back-and-forth.',
  },
  {
    name: 'Sophia Bennett',
    role: 'Family reunion organizer',
    quote:
      'We booked for a family reunion and the process was fast and clear. Every option was explained before we committed.',
  },
  {
    name: 'Daniel Ruiz',
    role: 'School trip coordinator',
    quote:
      'I manage school trips every year. This was the easiest one yet — 42 seats held together, names finalized later.',
  },
  {
    name: 'Jackson Reid',
    role: 'Corporate travel lead',
    quote:
      'A schedule change came up last minute and they handled the rebooking for the whole team without us losing a seat.',
  },
  {
    name: 'Madison Parker',
    role: 'Sports team manager',
    quote:
      'Our team had overlapping schedules to coordinate. They matched everything and kept us within budget.',
  },
];

export const homeFaqs = [
  {
    q: 'How many passengers count as a group?',
    a: `Most airlines set the group threshold at ${site.minGroupSize} or more passengers traveling on the same itinerary. Below that, standard individual fares usually work out cheaper.`,
  },
  {
    q: 'Do we need all passenger names to get a quote?',
    a: 'No. A quote only needs the route, dates, and headcount. Names are typically needed closer to departure once the fare is confirmed and a deposit holds the seat block.',
  },
  {
    q: 'Can the group be seated together?',
    a: 'Seating together across the full group is the standard request on every group booking we handle, including on connecting flights where possible.',
  },
  {
    q: 'What happens if the airline changes the schedule?',
    a: 'Our group desk is notified directly by the airline and handles rebooking for the whole party, so individual passengers are not left to sort it out on their own.',
  },
  {
    q: 'Is there a deposit required to hold group seats?',
    a: 'Most group fares are held with a deposit while the final passenger count and names are confirmed. The exact amount depends on the airline and route.',
  },
];
