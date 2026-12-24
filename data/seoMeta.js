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

  'aeromexico-airlines-group-booking': {
    title: 'Aeromexico Group Booking & Travel Deals - Travelogroup',
    keywords: 'Aeromexico Airlines Group Booking, Aeromexico group travel reservations, Aeromexico corporate group travel, Aeromexico bulk flight booking',
  },

  'finnair-group-travel-booking': {
    title: 'Finnair Group Booking & Flight Status',
    keywords: 'Finnair Airlines Group Booking, Finnair group ticket booking, Finnair group travel reservations, Finnair corporate group travel, Finnair vacation packages',
  },

  'avianca-airlines-group-booking': {
    title: 'Avianca Airlines Group Booking - Flight Status - Travelogroup',
    keywords: 'Avianca Airlines Group Booking, Avianca international group travel, Avianca corporate group flights, Avianca Airlines vacation packages, Avianca flights for business groups',
  },

  'allegiant-airlines-group-travel': {
    title: 'Allegiant Airlines Group Flights Booking - Travelogroup',
    keywords: 'Allegiant Airlines Group Booking, Allegiant Group Flight Deals, Allegiant flight booking for group vacations, Allegiant flights for large groups',
  },

  'air-china-group-travel': {
    title: 'Air China Group Flight Booking - Travelogroup',
    keywords: 'Air China Group Flight Booking, Air China corporate group flight deals, Air China business group travel, Air China group booking for business meetings',
  },

  'brussels-airlines-group-travel': {
    title: 'Brussels Airlines Group Booking - Online Ticket Booking',
    keywords: 'Brussels Airlines group booking, brussels airlines group flights & deals, Brussels Airlines corporate flight reservations, Brussels Airlines business travel groups',
  },

  'qantas-group-travel': {
    title: 'Qantas Group Bookings & Travel Reservation - Travelogroup',
    keywords: 'Qantas group booking, Qantas Group Travel Booking, Qantas corporate travel arrangements, Qantas business group travel, qantas airlines flight status',
  },

  'china-southern-group-travel': {
    title: 'China Southern Airlines Group Booking - Travelogroup',
    keywords: 'china southern airlines group booking, china southern airlines flight status & deals, China Southern corporate group booking, China Southern business group travel',
  },

  'latam-airlines-group-booking': {
    title: 'Latam Airlines Group Booking - Travelogroup',
    keywords: 'Latam Airlines Group Booking, Latam Business Group Travel, Latam Airlines Corporate Group Booking, Latam Corporate Bulk Flight Tickets',
  },

  'westjet-group-travel': {
    title: 'Westjet Airlines Group Booking Flight Deals - Travelogroup',
    keywords: 'Westjet Airlines Group Booking, Westjet Corporate Group Booking, Westjet Business Group Travel, Westjet Airlines Flight Deals, Westjet Airlines Flight Status',
  },

  'air-canada-group-booking': {
    title: 'Air Canada Group Booking & Flight Status - Travelogroup',
    keywords: 'Air Canada group booking, Air Canada group travel booking, Air Canada corporate group booking, Air Canada business group travel, air canada airlines reservations',
  },

  'klm-group-booking': {
    title: 'KLM Group Booking & Travel – 10 or More Travelers',
    keywords: 'KLM Royal Dutch Airlines Group Booking, KLM Airlines Group Travel, KLM Airlines Group flights, klm dutch airlines flight status',
  },

  'all-nippon-airways-group-booking': {
    title: 'All Nippon Airways Group Booking & Flight Deals - Travelogroup',
    keywords: 'All Nippon Airways Group Booking, all nippon airways flights deals, All Nippon corporate flight reservations, All Nippon Airways bulk ticket booking',
  },

  'air-new-zealand-group-booking': {
    title: 'Air New Zealand Group Flight Booking - Travel Offers',
    keywords: 'Air New Zealand group flight booking, Air New Zealand Group Travel, Air New Zealand corporate flight reservations, Air New Zealand business group reservations',
  },

  'ryanair-airlines-group-travel': {
    title: 'Ryanair Group Booking & Flight Status - Travelogroup',
    keywords: 'Ryanair Group Booking, Ryanair Group Travel & Deals, Ryanair corporate group booking, Ryanair business group flights, ryanair airlines flight status',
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
    keywords: 'Aeromexico Business Class Flights Booking & Tickets, Aeromexico Business Class Reservations, Aeromexico Business Class Flight Offers, Aeromexico Business Class Deals, Aeromexico Business Class Seats',
  },
  'british-airways-business-class': {
    title: 'British Airways Business Class Flights | 777 & A380',
    keywords: 'British Airways Business Class Flights, British Airways business class tickets & Deals, British Airways Corporate Flight Booking, british airways 777 business class, british airways a380 business class',
  },
  'emirates-business-class': {
    title: 'Flight Emirates Business Class - Booking Process',
    keywords: 'Emirates business Class Flights, Emirates corporate business class, Emirates business class group fares, Emirates business class group ticket reservations',
  },
  'klm-airlines-business-class': {
    title: 'KLM Royal Dutch Airlines Business Class - Tickets & Deals',
    keywords: 'KLM Royal Dutch Airlines Business Class, klm airlines business class seats, klm business class tickets & Deals, KLM Business Class booking & Flights, klm airways business class',
  },
  'air-france-business-class': {
    title: 'Air France A350 Business Class Flights - Support & Offers',
    keywords: 'Air France Business Class Flights Booking & Deals, air france airlines business class, air france business class seats, air france a350 business class, Air France corporate business class booking',
  },
  'turkish-airlines-business-class': {
    title: 'Turkish Airlines Business Class Flights - Review & Offers',
    keywords: 'turkish airlines business class, Turkish Airlines Business Class Flights & Deals, Turkish Airlines premium flight tickets, Turkish Airlines A350 Business Class, turkish airlines business class booking',
  },
  'el-al-airlines-business-class': {
    title: 'El Al Israel Airlines Business Class - First Class Tickets',
    keywords: 'el al israel airlines business class, EL AL Business Class Group Flights, EL AL business class flight deals & tickets, EL AL premium class flights',
  },
  'china-southern-airlines-business-class': {
    title: 'China Southern Airlines Business Class - Travelogroup',
  },
  'air-canada-business-class': {
    title: 'Air Canada Airlines Business Class - Travelogroup',
    keywords: 'air canada airlines business class, Air Canada premium cabin, air canada international business class, air canada business class flights, Air Canada Corporate Business Travel',
  },
  'copa-airlines-business-class': {
    title: 'Copa Airlines Business Class - Travelogroup',
    keywords: 'copa airlines business class, copa airlines business class seats, Copa Airlines Group Business Class Deals, Copa Airlines corporate business class',
  },
  'delta-airlines-business-class': {
    title: 'Delta Air Lines Business Class Flights & Tickets',
    keywords: 'Delta Airlines Business Class Flights, Delta Business Class seats, Delta One Business Class Seats, Delta Airlines Business Class Deals, Delta Corporate Flight Booking & Deals, Business Class booking for corporate travel, Delta Business Class Group Booking, Delta Business Class Tickets for Groups',
  },
  'alaska-airlines-business-class': {
    title: 'Alaska Airlines Business Class Flights & First Class Seats',
    keywords: 'Alaska Airlines Business Class Flights, alaska airlines first class seats, Alaska Airlines Business Class Booking, Alaska Airlines Business Class group flight discounts, Alaska Airlines Corporate Flight Booking',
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
    keywords: 'Tokyo Group Deals, Tokyo Group Trip, Tokyo Group Flights Booking, Tokyo Group Travel Packages, Group Tours in Tokyo',
  },
  'independence-day-flight-deals': {
    title: 'Independence Day Flight Deals - Ticket & Offers',
    keywords: 'Independence Day Flight deals, Independence day group flights, 4th of July group flight deals, Independence Day group travel, Independence Day airfare discounts, Group flight booking for Independence Day, Independence Day airline tickets',
  },
  'labour-day-flight-deals': {
    title: 'Cheap Flights Labor Day Weekend - Flights & Group Trips',
    keywords: 'labor day weekend travel, Labour Day group flights, Labor Day weekend flight deals, Labour Day Vacation Packages, Labor Day airfare discounts',
  },
  'columbus-day-flight-deals': {
    title: 'Columbus Day Group Flight Deals - Booking & Packages',
    keywords: 'Columbus Day group flight deals, Cheap Columbus Day Flights, Columbus Day airfare deals, Columbus Day Vacations Tours, Group airline tickets for Columbus Day',
  },
  'large-exhibitions-deals': {
    title: 'Exhibition Group Flight Booking - Trade Show Travel Deals',
    keywords: 'Exhibition Group Flight Deals, Exhibition Group Travel, Trade Show Group Booking, Corporate Exhibition Travel, Exhibitor group flight booking',
  },
  'sports-group-deals': {
    title: 'Sports Team Group Flight Booking - Airfare Tickets',
    keywords: 'Sports Team Group Flight Booking, Sports Event Travel Deals, Special sports travel flight offers, Sports Group Flight Deals, Group Flights for Sports Clubs',
  },
  'upgraded-cabin-deals': {
    title: 'Group Cabin Upgrade Deals - Travelogroup',
    keywords: 'Group Cabin Upgrade Deals, Group flight upgrade offers, Group premium cabin fares, Premium cabin group travel deals, Group Cabin Fare Discounts',
  },
  'veterans-day-flight-deals': {
    title: 'Veterans Day Group Flights Deals & Discount Offers',
    keywords: 'Veterans Day group flights, Veterans Day Flight Deals, Cheap Flights for Veterans Day, Veterans Day group travel deals, Veterans Day Group Airfare',
  },
  'thanksgiving-day-flights': {
    title: 'Thanksgiving Day Group Flights - Tours Packages',
    keywords: 'thanksgiving day group flights, thanksgiving day group travel & Tours, Thanksgiving Group Trips, Thanksgiving bulk flight booking, Cheap Thanksgiving Flights',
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
