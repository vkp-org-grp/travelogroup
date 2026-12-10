// Powers /premium-class/[slug]. References the matching airline in
// data/airlines.js by airlineSlug for hub/alliance facts.

export const businessClass = [
  {
    slug: 'united-airlines-business-class',
    airlineSlug: 'united-airlines-group-booking',
    name: 'United Airlines',
    cabin: 'United Polaris',
    highlight: 'Lie-flat direct-aisle-access seating on long-haul widebody aircraft',
    features: [
      'Polaris lounge access at major hub airports before departure',
      'Multi-course dining designed with West Coast chefs',
      'Saks Fifth Avenue-curated bedding on long-haul flights',
      'Group Polaris fares available on select transatlantic and transpacific routes',
    ],
    img: '/images/1517479149777-5f3b1511d5ad.jpg',
  },
  {
    slug: 'delta-airlines-business-class',
    airlineSlug: 'delta-airlines-group-booking',
    name: 'Delta Airlines',
    cabin: 'Delta One',
    highlight: 'Suite-style seating with a closing door on select widebody aircraft',
    features: [
      'Delta One Lounge access at flagship hub airports',
      'Curated in-flight dining with seasonal, chef-driven menus',
      'Premium bedding and amenity kits on long-haul group fares',
      'Priority boarding and baggage handling for the whole group',
    ],
    img: '/images/1474302770737-173ee21bab63.jpg',
  },
  {
    slug: 'american-airlines-business-class',
    airlineSlug: 'american-airlines-group-booking',
    name: 'American Airlines',
    cabin: 'American Flagship Business',
    highlight: 'Flagship Suite seating on widebody aircraft with direct aisle access',
    features: [
      'Flagship Lounge and Flagship First Dining access at key hubs',
      'Casper-designed bedding on long-haul Flagship Business routes',
      'Group Business rates available on transatlantic and Latin America routes',
      'Dedicated check-in lanes at major hub airports',
    ],
    img: '/images/1569154941061-e231b4725ef1.jpg',
  },
  {
    slug: 'alaska-airlines-business-class',
    airlineSlug: 'alaska-airlines-group-booking',
    name: 'Alaska Airlines',
    cabin: 'Alaska First Class',
    highlight: 'Wide recliner seating with extra legroom on mainline aircraft',
    features: [
      'Complimentary premium beverages and elevated meal service',
      'Priority boarding and security lane access',
      'Group First Class rates on premium West Coast and transcon routes',
      'Lounge access available at select hub airports',
    ],
    img: '/images/1503437313881-503a91226402.jpg',
  },
  {
    slug: 'lufthansa-airlines-business-class',
    airlineSlug: 'lufthansa-group-booking',
    name: 'Lufthansa',
    cabin: 'Lufthansa Business Class',
    highlight: 'Fully lie-flat seating on long-haul aircraft with direct aisle access',
    features: [
      'Business Lounge access at Frankfurt and Munich hubs',
      'Multi-course dining with a rotating chef partnership program',
      'Group Business fares available on major European and transatlantic routes',
      'Priority boarding and dedicated group check-in',
    ],
    img: '/images/1540339832862-474599807836.jpg',
  },
];

export function getBusinessClass(slug) {
  return businessClass.find((b) => b.slug === slug);
}
