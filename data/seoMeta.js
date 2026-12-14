// Meta title and meta keywords per page, keyed by page slug.
// The title is used as the full <title> (no site suffix added).
// Keywords are written as one comma-separated string and converted to a list in getSeoMeta().

const seo = {
  // ---- Group booking ----
  'united-airlines-group-booking': {
    title: 'United Airlines Group Booking & Group Travel Deals',
    keywords: 'united airlines group booking, United Airlines Group Travel, United Airlines Group Flights, united airlines group reservations',
  },
  'american-airlines-group-booking': {
    title: 'American Airlines Group Booking & Reservations Support',
    keywords: 'American Airlines Group Booking, American Airlines Group Travel, American Airlines Group flights, American Airlines Group reservations',
  },
  'alaska-airlines-group-booking': {
    title: 'Alaska Airlines Group Travel, Group Booking Flights',
    keywords: 'Alaska Airlines Group Travel, Alaska Airlines Group Booking, Alaska Airlines Group Flights, Alaska Airlines Group reservations',
  },
  'british-airways-group-travel': {
    title: 'British Airways Group Bookings & Flight Reservations',
    keywords: 'british airways group bookings, british airways group Travel, british airways group flights',
  },
  'jetblue-group-booking': {
    title: 'JetBlue Airlines Group Travel - Deals for Groups of 10+',
    keywords: 'jetblue airlines group travel, JetBlue Airlines Group Booking, JetBlue Airlines Group flights, JetBlue Airlines Group reservations',
  },
  'emirates-group-travel-booking': {
    title: 'Emirates Airline Group Booking, Travel & Flight Deals',
    keywords: 'Emirates Airlines Group Booking, Emirates Group Travel flights, Emirates Group booking discount, Emirates Group registration',
  },
  'swiss-airlines-group-booking': {
    title: 'Swiss Air Group Booking - Reservations for 10+ Passengers',
    keywords: 'Swiss Air Group Booking, Swiss Airlines Group Travel, Swiss air group booking online, Swiss air group booking contact, Swiss International Air Lines group flights',
  },
  'frontier-airlines-group-booking': {
    title: 'Frontier Airlines Group Travel - Flights & Booking Deals',
    keywords: 'frontier airlines group travel, frontier airlines group booking, frontier airlines group reservations, frontier group flights',
  },
  'delta-airlines-group-booking': {
    title: 'Delta Airlines Group Travel Discounts & Group Booking',
    keywords: 'delta airlines group bookings, delta airlines group reservations, delta group fares, delta airlines group travel, delta airlines group flights, Delta Airline booking process, delta group booking',
  },
  'southwest-airlines-group-travel': {
    title: 'Southwest Airlines Group Booking & Group Travel Flights',
    keywords: 'southwest airlines group travel, southwest airlines group booking, southwest airlines group reservations, southwest airlines group Flights',
  },
  'lufthansa-group-booking': {
    title: 'Lufthansa Group Booking - Group Flights for 10+ People',
    keywords: 'Lufthansa Group Booking, Lufthansa Group travel, lufthansa group flights, lufthansa group booking reservations',
  },
  'el-al-airlines-group-booking': {
    title: 'EL AL Airlines Group Booking - 10 or More People',
    keywords: 'el al airlines group booking, el al airlines group travel, elal airlines reservations, el al group Flights Tickets',
  },
  'copa-airlines-group-travel': {
    title: 'Copa Airlines Group Booking, Flights & Travel Deals',
    keywords: 'Copa Airlines group travel, Copa Airlines group booking, Copa Airlines group flights, Copa Airlines group reservations',
  },
  'ita-airways-group-booking': {
    title: 'ITA Airways Group Booking | Group Flights & Tickets',
    keywords: 'ITA Airways Group Flights, ITA Airways Group travel, ITA Airways Group booking, ITA Airways Group Tickets',
  },
  'air-france-group-booking': {
    title: 'Air France Group Booking & Travel - Fares for 10+ Passengers',
    keywords: 'air france Group booking, air france Group travel, air france Group flights, air france Group reservations',
  },
  'japan-airlines-group-booking': {
    title: 'Japan Airlines Group Booking & Flights Deals',
    keywords: 'Japan Airlines Group Travel, Japan Airlines Group Flights, Japan Airlines Group reservations',
  },

  // ---- Premium class ----
  'united-airlines-business-class': {
    title: 'United Airlines Business Class International Flights | Travelogroup',
    keywords: 'United Airlines Business Class Flights, united airlines first class price, united business class international flights, united airlines business class price, cheap united business class tickets, united airlines first class seats, business class seats in united airlines',
  },
  'american-airlines-business-class': {
    title: 'American Airlines Business Class Flights - Tickets & Deals',
    keywords: 'american airline business class seats, american airlines business class flights, american airlines flagship business class, american airlines Corporate Flight Booking, american airlines business class vs first class, can i book urgent business class with american airlines, American Airlines Business Class for Groups, American Airlines Business Travel Booking',
  },
  'lufthansa-airlines-business-class': {
    title: 'Lufthansa Airlines Business Class Flights - Review & Support',
    keywords: 'Lufthansa Airlines Business Class Flights, lufthansa airlines business class seats, Lufthansa Corporate Flight Booking, Lufthansa Business Class Tickets for Groups',
  },
  'aeromexico-business-class': {
    title: 'Aeromexico Business Class Flights & Deals - Travelogroup',
  },
  'british-airways-business-class': {
    title: 'British Airways Business Class Flights | 777 & A380',
  },
  'emirates-business-class': {
    title: 'Flight Emirates Business Class - Booking Process',
  },
  'klm-airlines-business-class': {
    title: 'KLM Royal Dutch Airlines Business Class - Tickets & Deals',
  },
  'air-france-business-class': {
    title: 'Air France A350 Business Class Flights - Support & Offers',
  },
  'turkish-airlines-business-class': {
    title: 'Turkish Airlines Business Class Flights - Review & Offers',
  },
  'delta-airlines-business-class': {
    title: 'Delta Air Lines Business Class Flights & Tickets',
    keywords: 'Delta Airlines Business Class Flights, Delta Business Class seats, Delta One Business Class Seats, Delta Airlines Business Class Deals, Delta Corporate Flight Booking & Deals, Business Class booking for corporate travel, Delta Business Class Group Booking, Delta Business Class Tickets for Groups',
  },
  'alaska-airlines-business-class': {
    title: 'Alaska Airlines Business Class Flights & First Class Seats',
    keywords: 'Alaska Airlines Business Class Flights, alaska airlines first class seats, Alaska Airlines Business Class Booking, Alaska Airlines Business Class group flight discounts, Alaska Airlines Corporate Flight Booking, Alaska Airlines Business Class booking for corporate travel',
  },

  // ---- Special offers (deals) ----
  'christmas-flights-deals': {
    title: 'Christmas Day Group Flight Deals - Vacation Packages',
    keywords: 'Cheap Christmas Flights, cheap flights during christmas, Christmas flights for 2026, International christmas flights deals, Cheap places to fly for Christmas in USA, cheapest christmas flights, christmas flight booking, christmas vacation packages, Christmas flights Deals, Corporate Christmas Flights',
  },
  'martin-luther-king-weekend-travel-deals': {
    title: 'MLK Weekend Group Flight Bookings & Ticket Discounts',
    keywords: 'Martin Luther King Weekend Deals, MLK Weekend Flight Bookings, MLK Weekend Corporate Flights, Corporate Travel Packages, MLK Weekend Corporate Flight Deals, MLK Holiday Corporate Travel, MLK Weekend Airfare Deals',
  },
  'new-year-flight-deals': {
    title: 'New Year Group Flight Deals & Cheap Airline Tickets',
    keywords: "New Year Flight Deals, New Year airline ticket, December 31 flight deals, January 1 flight deals, New Year flight bookings, Book Cheap Flights for New Year, cheap flights for new years, New Year's Vacation Packages Deals, Travel Flights for new year, New Year Group Flight Deals, New Year Group airline ticket, New Year group flight bookings, Book Cheap Group Flights for New Year, Group Travel Flights for new year",
  },
  'corporate-flight-booking-deals': {
    title: 'Corporate Group Travel Flights & Booking Services',
    keywords: 'Corporate Flight Booking Services & Deals, Book corporate flights, Corporate Airline Flights, Corporate Business Travel, Corporate Flight Booking, Corporate Flight Booking for Businesses, Travel Flights For Corporate Events, Corporate Group Flight Booking, group flight booking agents, Group Travel Flights For Corporate Events',
  },
  'memorial-day-flight-deals': {
    title: 'Memorial Day Weekend Flight Deals - Vacation Tours',
    keywords: 'Memorial Day Group Flight Deals, memorial day weekend flight deals, flights for Memorial Day, group flights for Memorial Day, Book group airline tickets for Memorial Day weekend, Group flight booking for 10 or more passengers, Memorial Day Flight Deals, Memorial Day airline deals',
  },
  'destination-wedding-deals': {
    title: 'Destination Wedding Group Flights Deals - Booking & Packages',
    keywords: 'flight discounts for weddings, flights for destination weddings, flights for a destination wedding, Wedding Vacation Packages, Wedding Travel Flight Deals, Destination Wedding Flight Offer, Airline Discounts for a Destination Wedding, group flight discounts for weddings, group flights for destination weddings',
  },
  'president-day-weekend-deals': {
    title: 'Group Cheap Flights for Presidents Day Weekend - Travelogroup',
    keywords: 'Presidents Day 2027 Travel Deals, Presidents Day Group Weekend deals, last minute Presidents Day Travel Deals, group flights for Presidents Day weekend, discounted Presidents Day flights, Presidents Day weekend getaways, presidents day weekend trip deals',
  },
  'easter-flight-deals': {
    title: 'Easter Flight Deals & Cheap Group Holiday Airfare',
    keywords: 'Easter Flight Deals 2027, Easter Weekend Flight Deals, Easter Holiday Flight Deals, Easter holiday flight offers, Easter Weekend Tours, Easter Group Flight Booking & Deals, Easter weekend travel deals, Discount Easter Flights, Easter airfare deals, Easter group flight deals, group airfare for Easter',
  },
  'black-friday-flight-deals': {
    title: 'Black Friday Flight Deals - Booking Discount',
    keywords: 'Black Friday Flight Deals, delta black friday flight deals, are there black friday deals on flights, Black Friday Flight Sale, Black friday flight deals american airlines',
  },
  'religious-groups-deals': {
    title: 'Religious Group Flight Deals - Travelogroup',
    keywords: 'Religious Groups Flights Deals, Religious groups traveling, group flight for church',
  },
  'tokyo-group-deals': {
    title: 'Tokyo Group Flights Booking & Tours Packages',
    keywords: 'Tokyo Group Deals, Tokyo Group Trip, Tokyo Group Flights Booking, Tokyo Group Travel Packages, Tokyo Group tickets, Group Tours in Tokyo, Tokyo Trip Packages, Tokyo Multi-Day Tour Packages',
  },
  'independence-day-flight-deals': {
    title: 'Independence Day Flight Deals - Ticket & Offers',
    keywords: 'Independence Day Flight deals, Independence day group flights, 4th of July group flight deals, Independence Day group travel, Independence Day airfare discounts, Group flight booking for Independence Day, Independence Day airline tickets',
  },
  'labour-day-flight-deals': {
    title: 'Cheap Flights Labor Day Weekend - Flights & Group Trips',
  },
  'columbus-day-flight-deals': {
    title: 'Columbus Day Group Flight Deals - Booking & Packages',
  },
  'large-exhibitions-deals': {
    title: 'Exhibition Group Flight Booking - Trade Show Travel Deals',
  },
  'sports-group-deals': {
    title: 'Sports Team Group Flight Booking - Airfare Tickets',
    keywords: 'Sports Team Group Flight Booking, Sports Event Travel Deals, Special sports travel flight offers, Sports Group Flight Deals, Group Flights for Sports Clubs, Group flights for Sport events',
  },
  'upgraded-cabin-deals': {
    title: 'Group Cabin Upgrade Deals - Travelogroup',
  },
  'veterans-day-flight-deals': {
    title: 'Veterans Day Group Flights Deals & Discount Offers',
  },
  'thanksgiving-day-flights': {
    title: 'Thanksgiving Day Group Flights - Tours Packages',
  },
};

// Returns { title, keywords } for a slug, or {} when the page has no entry.
// `title` is a Next.js title object that skips the site suffix.
export function getSeoMeta(slug) {
  const m = seo[slug];
  if (!m) return {};
  return {
    title: { absolute: m.title },
    keywords: m.keywords?.split(',').map((k) => k.trim()).filter(Boolean),
  };
}
