export function img(id: string, w = 1600, q = 80) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export type MapPin = { label: string; x: number; y: number };

export type Destination = {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  hero: string;
  gallery: string[];
  description: string;
  highlights: string[];
  countries: string[];
  itineraries: { title: string; days: number; summary: string; stops: string[] }[];
  travelTips: string[];
  seasons: { season: string; months: string; tempC: string; note: string }[];
  pins: MapPin[];
};

export const destinations: Destination[] = [
  {
    slug: "europe",
    name: "Europe",
    region: "Old World, Reimagined",
    tagline: "Sun-bleached villages, Michelin tables, and coastlines written into legend.",
    hero: img("1533105079780-92b9be482077"),
    gallery: [img("1502602898657-3e91760cbb34"), img("1523906834658-6e24ef2386f9"), img("1552832230-c0197dd311b5")],
    description:
      "From whitewashed clifftops in the Cyclades to candlelit palazzos on the Grand Canal, Europe remains the benchmark for romance and refinement. Our private itineraries move at a slower, more considered pace — chauffeured transfers between hidden hill towns, reservations at tables that don't take reservations, and villas with staff who remember how you take your coffee.",
    highlights: [
      "Private wine tastings in Tuscany's oldest cellars",
      "Sunset sailing through the Cycladic islands",
      "Off-hours access to the Louvre and Vatican Museums",
      "Michelin-starred dining curated by our local hosts",
    ],
    countries: ["France", "Italy", "Greece", "Switzerland", "Portugal", "Croatia"],
    itineraries: [
      {
        title: "Amalfi & the Aegean",
        days: 12,
        summary: "A coastal traverse from Positano's cliffs to Santorini's caldera, by private car and chartered yacht.",
        stops: ["Positano", "Capri", "Athens", "Santorini", "Mykonos"],
      },
      {
        title: "Grand Tour of Italy",
        days: 10,
        summary: "Rome, Florence, and Venice at an unhurried pace, with private curators and rooftop dinners.",
        stops: ["Rome", "Florence", "Siena", "Venice"],
      },
    ],
    travelTips: [
      "Book Cinque Terre and Santorini stays 9+ months ahead for peak summer (Jun–Sep).",
      "Shoulder season (Apr–May, Sep–Oct) offers the same light with a third of the crowds.",
      "Many hill towns restrict vehicle access — we arrange porters and electric transfers.",
      "Dress codes apply at cathedrals and select restaurants; we brief every guest in advance.",
    ],
    seasons: [
      { season: "Spring", months: "Mar – May", tempC: "12–20°C", note: "Wildflowers in Provence, mild seas." },
      { season: "Summer", months: "Jun – Aug", tempC: "22–30°C", note: "Peak season, warm Mediterranean waters." },
      { season: "Autumn", months: "Sep – Nov", tempC: "14–22°C", note: "Harvest season, ideal for wine regions." },
      { season: "Winter", months: "Dec – Feb", tempC: "2–10°C", note: "Alpine season, quiet historic cities." },
    ],
    pins: [
      { label: "Paris", x: 47, y: 22 },
      { label: "Santorini", x: 66, y: 62 },
      { label: "Venice", x: 55, y: 38 },
      { label: "Amalfi Coast", x: 53, y: 52 },
      { label: "Zermatt", x: 49, y: 34 },
    ],
  },
  {
    slug: "asia",
    name: "Asia",
    region: "Ancient Rhythms, Modern Wonder",
    tagline: "Temple bells at dawn, night markets at dusk, and landscapes that feel painted.",
    hero: img("1493976040374-85c8e12f0c0e"),
    gallery: [img("1548013146-72479768bada"), img("1571896349842-33c89424de2d")],
    description:
      "Asia rewards travelers who arrive with curiosity. We open doors that stay closed to most — a tea ceremony with a fifth-generation master, a private dawn visit to Angkor before the gates open to the public, a ryokan with exactly six rooms. Every itinerary blends heritage with the continent's extraordinary contemporary energy.",
    highlights: [
      "Private tea ceremony with a Kyoto tea master",
      "Sunrise over Angkor Wat before the crowds arrive",
      "Overwater villa stays in the Maldives",
      "Street food trails guided by James Beard-nominated chefs",
    ],
    countries: ["Japan", "Thailand", "Indonesia", "Vietnam", "Maldives", "Sri Lanka"],
    itineraries: [
      {
        title: "Kyoto to Tokyo, Slowly",
        days: 11,
        summary: "Temples, ryokans, and bullet trains — Japan's old capital to its electric present.",
        stops: ["Kyoto", "Nara", "Hakone", "Tokyo"],
      },
      {
        title: "Bali & the Maldives",
        days: 9,
        summary: "Rice-terrace serenity followed by overwater seclusion in the Indian Ocean.",
        stops: ["Ubud", "Uluwatu", "Malé Atoll"],
      },
    ],
    travelTips: [
      "Cherry blossom season (late Mar–early Apr) books out a year in advance.",
      "Monsoon timing varies widely by country — our concierge maps the driest windows for you.",
      "Modest dress is expected at temples; we provide a discreet wrap for every guest.",
      "Domestic flights between islands are best booked as a single private itinerary to avoid delays.",
    ],
    seasons: [
      { season: "Spring", months: "Mar – May", tempC: "18–26°C", note: "Cherry blossoms in Japan, dry in SE Asia." },
      { season: "Summer", months: "Jun – Aug", tempC: "26–33°C", note: "Monsoon in parts of South Asia." },
      { season: "Autumn", months: "Sep – Nov", tempC: "20–28°C", note: "Clear skies, ideal trekking window." },
      { season: "Winter", months: "Dec – Feb", tempC: "15–24°C", note: "Dry, cool season across most of the region." },
    ],
    pins: [
      { label: "Kyoto", x: 84, y: 30 },
      { label: "Bali", x: 76, y: 62 },
      { label: "Maldives", x: 62, y: 58 },
      { label: "Angkor", x: 73, y: 52 },
      { label: "Hanoi", x: 74, y: 44 },
    ],
  },
  {
    slug: "middle-east",
    name: "Middle East",
    region: "Desert Light, Modern Luxury",
    tagline: "Sweeping dunes, ancient trade routes, and skylines that redefine ambition.",
    hero: img("1512453979798-5ea266f8880c"),
    gallery: [img("1518684079-3c830dcef090")],
    description:
      "The Middle East holds two stories at once — a desert civilization thousands of years old, and cities racing toward the future faster than anywhere on earth. We stitch both together: dawn falconry in the dunes outside Dubai, a private dusk arrival at Petra's Treasury, a suite overlooking the world's tallest building.",
    highlights: [
      "Private candlelit dinner in the Wadi Rum desert",
      "After-hours access to Petra's Treasury",
      "Falconry and dune driving with Bedouin guides",
      "Rooftop suites above the Dubai skyline",
    ],
    countries: ["United Arab Emirates", "Jordan", "Oman", "Qatar", "Saudi Arabia"],
    itineraries: [
      {
        title: "Dubai & the Empty Quarter",
        days: 7,
        summary: "Skyscraper luxury balanced with a private overnight camp deep in the dunes.",
        stops: ["Dubai", "Abu Dhabi", "Liwa Desert"],
      },
      {
        title: "Jordan: Petra to the Red Sea",
        days: 8,
        summary: "Ancient wonders, Wadi Rum's Martian landscapes, and Aqaba's coral reefs.",
        stops: ["Amman", "Petra", "Wadi Rum", "Aqaba"],
      },
    ],
    travelTips: [
      "Peak comfort runs Nov–Mar; summer daytime heat exceeds 40°C in the Gulf.",
      "Modest dress is appreciated at heritage and religious sites across the region.",
      "Desert camps require advance permits — we handle all logistics and permits directly.",
      "Friday is the primary day of rest in much of the region; we plan itineraries around it.",
    ],
    seasons: [
      { season: "Spring", months: "Mar – May", tempC: "20–32°C", note: "Warm days, blooming desert after rare rain." },
      { season: "Summer", months: "Jun – Aug", tempC: "32–44°C", note: "Best reserved for coastal or indoor luxury." },
      { season: "Autumn", months: "Sep – Nov", tempC: "24–34°C", note: "Cooling evenings, ideal for desert camps." },
      { season: "Winter", months: "Dec – Feb", tempC: "14–24°C", note: "The region's most temperate travel window." },
    ],
    pins: [
      { label: "Dubai", x: 68, y: 46 },
      { label: "Petra", x: 58, y: 40 },
      { label: "Muscat", x: 71, y: 50 },
      { label: "Doha", x: 66, y: 44 },
    ],
  },
  {
    slug: "africa",
    name: "Africa",
    region: "The Original Wilderness",
    tagline: "Endless savannah, star-scattered skies, and the last great migrations on earth.",
    hero: img("1547471080-7cc2caa01a7e"),
    gallery: [img("1516426122078-c23e76319801"), img("1546182990-dffeafbe841d")],
    description:
      "There is a stillness to the African bush that no photograph fully captures — the low light, the sound of the plains at dusk, a herd moving across land that has held them for millennia. Our safaris are built around exceptional guiding, low-density camps, and access to private conservancies most travelers never reach.",
    highlights: [
      "Private conservancy access with off-road game drives",
      "Front-row seats to the Great Migration river crossings",
      "Gorilla trekking permits in Rwanda's Volcanoes National Park",
      "Star-bed nights under some of the darkest skies on earth",
    ],
    countries: ["Kenya", "Tanzania", "South Africa", "Botswana", "Rwanda", "Morocco"],
    itineraries: [
      {
        title: "The Great Migration",
        days: 10,
        summary: "Follow the herds across the Serengeti-Mara ecosystem from a handful of exclusive camps.",
        stops: ["Nairobi", "Maasai Mara", "Serengeti", "Ngorongoro Crater"],
      },
      {
        title: "Cape to Camp",
        days: 9,
        summary: "Cape Town's coastline and vineyards, followed by a private Botswana safari.",
        stops: ["Cape Town", "Winelands", "Okavango Delta"],
      },
    ],
    travelTips: [
      "The Mara river crossings peak Jul–Oct; the Serengeti's calving season runs Jan–Mar.",
      "Light aircraft transfers between camps have strict luggage limits — we brief you on packing.",
      "Yellow fever vaccination is required for entry to several East African countries.",
      "Malaria prophylaxis is recommended; our concierge coordinates with your physician.",
    ],
    seasons: [
      { season: "Dry Season", months: "Jun – Oct", tempC: "18–28°C", note: "Best game viewing, wildlife at waterholes." },
      { season: "Short Rains", months: "Nov – Dec", tempC: "20–29°C", note: "Lush landscapes, fewer travelers." },
      { season: "Calving Season", months: "Jan – Mar", tempC: "19–28°C", note: "Newborn wildlife across the southern plains." },
      { season: "Long Rains", months: "Apr – May", tempC: "17–26°C", note: "Quiet season, dramatic skies, lower rates." },
    ],
    pins: [
      { label: "Maasai Mara", x: 58, y: 52 },
      { label: "Serengeti", x: 56, y: 55 },
      { label: "Okavango Delta", x: 52, y: 68 },
      { label: "Cape Town", x: 50, y: 84 },
      { label: "Marrakech", x: 38, y: 26 },
    ],
  },
  {
    slug: "north-america",
    name: "North America",
    region: "Big Skies, Bold Landscapes",
    tagline: "Glacial peaks, red-rock deserts, and coastlines that stretch past the horizon.",
    hero: img("1501594907352-04cda38ebc29"),
    gallery: [img("1509316785289-025f5b846b35"), img("1518391846015-55a9cc003b25"), img("1568605114967-8130f3a36994")],
    description:
      "North America's scale is its own kind of luxury — private lodges hours from the nearest road, heli-transfers over glaciers, and national parks that feel, at the right hour, entirely your own. We favor small operators and family-run lodges over big-brand resorts, wherever it means a better journey.",
    highlights: [
      "Heli-hiking above the Canadian Rockies",
      "Private chef dinners in Napa Valley's hidden vineyards",
      "Sunrise hot-air balloon flights over Sedona",
      "Small-ship exploration of Alaska's Inside Passage",
    ],
    countries: ["United States", "Canada", "Mexico"],
    itineraries: [
      {
        title: "Canadian Rockies by Rail & Heli",
        days: 8,
        summary: "Banff and Jasper's glacial peaks via luxury rail and private helicopter transfers.",
        stops: ["Banff", "Lake Louise", "Jasper"],
      },
      {
        title: "Desert Southwest",
        days: 7,
        summary: "Sedona's red rock, the Grand Canyon's rim, and Santa Fe's adobe skyline.",
        stops: ["Sedona", "Grand Canyon", "Santa Fe"],
      },
    ],
    travelTips: [
      "National park lodges book 12+ months out for summer; shoulder season offers better access.",
      "Distances are vast — we build in private air or rail transfers to protect your time.",
      "Alaska's cruising season runs May–Sep; book Inside Passage voyages early.",
      "ESTA/visa requirements vary by nationality — our concierge confirms entry requirements.",
    ],
    seasons: [
      { season: "Spring", months: "Mar – May", tempC: "8–20°C", note: "Desert blooms, shoulder-season parks." },
      { season: "Summer", months: "Jun – Aug", tempC: "18–30°C", note: "Peak national park and Alaska season." },
      { season: "Autumn", months: "Sep – Nov", tempC: "10–22°C", note: "Fall foliage, wine harvest in Napa." },
      { season: "Winter", months: "Dec – Feb", tempC: "-8–10°C", note: "Ski season in the Rockies and Sierra." },
    ],
    pins: [
      { label: "Banff", x: 22, y: 30 },
      { label: "Napa Valley", x: 12, y: 42 },
      { label: "Grand Canyon", x: 20, y: 48 },
      { label: "New York", x: 34, y: 36 },
    ],
  },
  {
    slug: "south-america",
    name: "South America",
    region: "Andes to Amazon",
    tagline: "Lost cities, endless glaciers, and rainforest canopy alive with sound.",
    hero: img("1526392060635-9d6019884377"),
    gallery: [img("1544198365-f5d60b6d8190")],
    description:
      "South America moves between extremes — cloud forest to glacier, colonial plaza to Andean summit — often within a single day's travel. Our itineraries are built around exceptional local guides: Peruvian archaeologists, Patagonian mountaineers, Amazonian conservationists who've spent lifetimes in these landscapes.",
    highlights: [
      "Private sunrise access to Machu Picchu ahead of the gates",
      "Trekking among Patagonia's granite towers in Torres del Paine",
      "Amazon canopy stays with resident conservation biologists",
      "Wine estate tastings in Argentina's Uco Valley",
    ],
    countries: ["Peru", "Argentina", "Chile", "Brazil", "Ecuador"],
    itineraries: [
      {
        title: "Sacred Valley to Machu Picchu",
        days: 8,
        summary: "Cusco's cobbled streets, the Sacred Valley, and a private dawn arrival at the citadel.",
        stops: ["Cusco", "Sacred Valley", "Machu Picchu"],
      },
      {
        title: "Patagonian Expedition",
        days: 10,
        summary: "Glacier trekking and granite towers across the Chile-Argentina border region.",
        stops: ["El Calafate", "Torres del Paine", "Ushuaia"],
      },
    ],
    travelTips: [
      "Altitude in Cusco (3,400m) merits a two-day acclimatization stop before trekking.",
      "Patagonia's wind peaks Nov–Feb; layered technical clothing is provided by our outfitters.",
      "Machu Picchu daily visitor permits sell out — we secure yours at time of booking.",
      "The Amazon's high-water season (Dec–May) allows canopy-level canoe exploration.",
    ],
    seasons: [
      { season: "Dry Season", months: "May – Sep", tempC: "8–22°C", note: "Best trekking in the Andes and Patagonia." },
      { season: "Shoulder", months: "Oct – Nov", tempC: "10–24°C", note: "Fewer crowds, stable weather." },
      { season: "Wet Season", months: "Dec – Mar", tempC: "12–26°C", note: "Lush Amazon, high-water canoe access." },
      { season: "Shoulder", months: "Apr", tempC: "9–21°C", note: "Quiet season across most regions." },
    ],
    pins: [
      { label: "Machu Picchu", x: 30, y: 46 },
      { label: "Torres del Paine", x: 32, y: 84 },
      { label: "Rio de Janeiro", x: 54, y: 58 },
      { label: "Uco Valley", x: 32, y: 76 },
    ],
  },
  {
    slug: "australia",
    name: "Australia & Pacific",
    region: "Reef, Outback & Island Time",
    tagline: "Coral cathedrals, red desert horizons, and islands scaled for seclusion.",
    hero: img("1523482580672-f109ba8cb9be"),
    gallery: [img("1506973035872-a4ec16b8e8d9"), img("1512100356356-de1b84283e18")],
    description:
      "Australia and the wider Pacific offer a rare combination — genuine wilderness paired with effortless five-star comfort. We split time between the reef and the red centre, then hand you off to a private island in Fiji or the Whitsundays where the only agenda is the tide.",
    highlights: [
      "Private catamaran days on the Great Barrier Reef",
      "Sunrise at Uluru with a Traditional Owner-led walk",
      "Seaplane transfers to the Whitsunday Islands",
      "Overwater bure stays in Fiji's outer islands",
    ],
    countries: ["Australia", "New Zealand", "Fiji"],
    itineraries: [
      {
        title: "Reef & Red Centre",
        days: 9,
        summary: "Cairns' coral reefs paired with the ochre landscapes of the Australian outback.",
        stops: ["Cairns", "Great Barrier Reef", "Uluru"],
      },
      {
        title: "Fiji Island Escape",
        days: 6,
        summary: "A private-island finale of overwater villas, reef diving, and total seclusion.",
        stops: ["Nadi", "Mamanuca Islands"],
      },
    ],
    travelTips: [
      "Reef visibility peaks Jun–Oct during Australia's dry season.",
      "The Red Centre's daytime heat is extreme Dec–Feb; shoulder months are more comfortable.",
      "Fiji's outer-island resorts require seaplane or boat transfers — we book these directly.",
      "Reef-safe sunscreen is required at most marine park operators.",
    ],
    seasons: [
      { season: "Dry Season", months: "May – Oct", tempC: "18–28°C", note: "Best reef visibility and outback comfort." },
      { season: "Wet Season", months: "Nov – Apr", tempC: "24–33°C", note: "Lush tropics, occasional cyclones in the north." },
    ],
    pins: [
      { label: "Great Barrier Reef", x: 78, y: 52 },
      { label: "Uluru", x: 66, y: 62 },
      { label: "Sydney", x: 84, y: 78 },
      { label: "Fiji", x: 94, y: 48 },
    ],
  },
];

export type Experience = {
  slug: string;
  name: string;
  tagline: string;
  hero: string;
  gallery: string[];
  description: string;
  highlights: string[];
  idealFor: string;
};

export const experiences: Experience[] = [
  {
    slug: "safari",
    name: "Safari",
    tagline: "Front-row seats to the wild, guided by those who know it best.",
    hero: img("1516426122078-c23e76319801"),
    gallery: [img("1547471080-7cc2caa01a7e"), img("1546182990-dffeafbe841d")],
    description:
      "Low-density camps, exceptional guiding, and private conservancy access — our safaris are built for travelers who want the wild on its own terms, not a bus route through it.",
    highlights: ["Private open-vehicle game drives", "Off-road tracking with master guides", "Star-bed and fly-camp nights"],
    idealFor: "Wildlife lovers, honeymooners, multi-generational families",
  },
  {
    slug: "ski",
    name: "Ski",
    tagline: "First tracks on untouched powder, then a fire and a long lunch.",
    hero: img("1551524559-8af4e6624178"),
    gallery: [],
    description:
      "From heli-skiing above the Canadian Rockies to ski-in chalets in the Swiss Alps, our winter itineraries pair serious terrain with equally serious comfort.",
    highlights: ["Private ski instruction and heli-access", "Ski-in, ski-out chalet stays", "Alpine spa and fondue evenings"],
    idealFor: "Powder hounds, families, groups seeking alpine luxury",
  },
  {
    slug: "luxury-resorts",
    name: "Luxury Resorts",
    tagline: "Where the destination and the address are equally the point.",
    hero: img("1520250497591-112f2f40a3f4"),
    gallery: [img("1571896349842-33c89424de2d"), img("1544984243-ec57ea16fe25")],
    description:
      "We work with a short list of resorts we'd stay at ourselves — private-pool villas, generational service standards, and settings that don't need a filter.",
    highlights: ["Private villa and suite categories", "Complimentary upgrades via our partner status", "Signature spa and dining reservations"],
    idealFor: "Honeymooners, milestone celebrations, slow travelers",
  },
  {
    slug: "beach",
    name: "Beach",
    tagline: "Overwater villas, reef-lined shallows, and nowhere to be.",
    hero: img("1602002418082-a4443e081dd1"),
    gallery: [img("1573843981267-be1999ff37cd"), img("1519046904884-53103b34b206")],
    description:
      "From the Maldives to the Amalfi Coast, our beach itineraries are chosen for water clarity, privacy, and the kind of quiet that's increasingly rare.",
    highlights: ["Overwater and beachfront villas", "Private snorkeling and diving excursions", "Sunset sailing and seaplane transfers"],
    idealFor: "Honeymooners, families, anyone in need of true rest",
  },
  {
    slug: "city-breaks",
    name: "City Breaks",
    tagline: "The world's great cities, unlocked after-hours.",
    hero: img("1518391846015-55a9cc003b25"),
    gallery: [img("1512453979798-5ea266f8880c"), img("1523906834658-6e24ef2386f9")],
    description:
      "Private museum access, tables that don't take walk-ins, and a local host who knows the city better than any guidebook — our city breaks move at your pace.",
    highlights: ["After-hours museum and gallery access", "Reservations at tables with year-long waitlists", "Private walking tours with local historians"],
    idealFor: "Culture seekers, food lovers, weekend escapes",
  },
  {
    slug: "cruises",
    name: "Cruises",
    tagline: "Small ships, big horizons — from the fjords to the Aegean.",
    hero: img("1414609245224-afa02bfb3fda"),
    gallery: [img("1567899378494-47b22a2ae96a")],
    description:
      "We favor small-ship and expedition voyages over mega-liners — vessels that can reach the coves, fjords, and remote islands the larger ships simply can't.",
    highlights: ["Expedition voyages to Antarctica and the Arctic", "Private charter yacht cruising the Aegean", "All-suite small-ship itineraries"],
    idealFor: "Explorers, couples, milestone anniversaries",
  },
  {
    slug: "private-jets",
    name: "Private Jets",
    tagline: "Multi-country itineraries without a single layover.",
    hero: img("1436491865332-7a61a109cc05"),
    gallery: [],
    description:
      "For journeys spanning continents in a single trip, we charter private aircraft — turning a three-flight itinerary into a single, seamless day.",
    highlights: ["Point-to-point private jet charter", "Multi-city itineraries in a single journey", "Ground transfers synchronized to the minute"],
    idealFor: "Multi-country itineraries, groups, time-conscious travelers",
  },
  {
    slug: "yachts",
    name: "Yachts",
    tagline: "Your own coastline, redrawn daily.",
    hero: img("1567899378494-47b22a2ae96a"),
    gallery: [],
    description:
      "A private crewed yacht turns a fixed itinerary into a fluid one — waking up in a new cove each morning, with a chef, crew, and captain entirely at your disposal.",
    highlights: ["Crewed motor and sailing yacht charters", "Onboard chef and water-sports equipment", "Flexible, weather-led itineraries"],
    idealFor: "Groups, families, anyone who wants the sea as their route",
  },
  {
    slug: "adventure",
    name: "Adventure",
    tagline: "For travelers who measure a trip by how far they went.",
    hero: img("1469474968028-56623f02e42e"),
    gallery: [img("1476514525535-07fb3b4ae5f1"), img("1506905925346-21bda4d32df4"), img("1544198365-f5d60b6d8190")],
    description:
      "Glacier treks, high-altitude summits, and multi-day expeditions — led by mountain guides who've made these routes their life's work, with proper comfort waiting at the end of each day.",
    highlights: ["Guided high-altitude trekking and mountaineering", "Glacier hiking and heli-access terrain", "Expedition-grade logistics and gear"],
    idealFor: "Active travelers, groups, milestone challenges",
  },
];

export type Tour = {
  slug: string;
  name: string;
  region: string;
  duration: string;
  groupSize: string;
  priceFrom: string;
  hero: string;
  summary: string;
  highlights: string[];
};

export const tours: Tour[] = [
  {
    slug: "grand-safari",
    name: "The Grand Safari",
    region: "Kenya & Tanzania",
    duration: "10 days",
    groupSize: "Private, up to 8 guests",
    priceFrom: "$18,500 per person",
    hero: img("1516426122078-c23e76319801"),
    summary: "An exclusive-use journey through the Maasai Mara and Serengeti, timed to the Great Migration.",
    highlights: ["Private conservancy camps", "Hot-air balloon safari at dawn", "Maasai cultural exchange"],
  },
  {
    slug: "aegean-odyssey",
    name: "Aegean Odyssey",
    region: "Greece & Italy",
    duration: "8 days",
    groupSize: "Private, up to 10 guests",
    priceFrom: "$14,200 per person",
    hero: img("1533105079780-92b9be482077"),
    summary: "Island-hop by private crewed yacht from the Amalfi Coast to the Cyclades.",
    highlights: ["Crewed yacht charter", "Private island beach clubs", "Sunset dinner in Oia"],
  },
  {
    slug: "silk-road-expedition",
    name: "Silk Road Private Jet Expedition",
    region: "Asia & the Middle East",
    duration: "14 days",
    groupSize: "Private, up to 12 guests",
    priceFrom: "$47,000 per person",
    hero: img("1512453979798-5ea266f8880c"),
    summary: "A single seamless journey across five countries by chartered aircraft.",
    highlights: ["Private jet between every city", "Petra after dark", "Kyoto tea ceremony"],
  },
  {
    slug: "patagonian-wilderness",
    name: "Patagonian Wilderness",
    region: "Chile & Argentina",
    duration: "9 days",
    groupSize: "Private, up to 6 guests",
    priceFrom: "$16,800 per person",
    hero: img("1544198365-f5d60b6d8190"),
    summary: "Glacier trekking and granite spires with mountaineer-led guiding throughout.",
    highlights: ["Torres del Paine trekking", "Glacier boat excursion", "Estancia horseback riding"],
  },
  {
    slug: "alpine-winter-escape",
    name: "Alpine Winter Escape",
    region: "Switzerland & Austria",
    duration: "7 days",
    groupSize: "Private, up to 8 guests",
    priceFrom: "$21,400 per person",
    hero: img("1551524559-8af4e6624178"),
    summary: "Ski-in chalets, heli-skiing, and long alpine lunches across two countries.",
    highlights: ["Heli-skiing day in the Alps", "Private ski instruction", "Chalet chef & spa evenings"],
  },
  {
    slug: "arabian-nights",
    name: "Arabian Nights",
    region: "UAE, Oman & Jordan",
    duration: "8 days",
    groupSize: "Private, up to 10 guests",
    priceFrom: "$19,900 per person",
    hero: img("1518684079-3c830dcef090"),
    summary: "Skyline luxury, mountain fjords, and a candlelit desert camp beneath the stars.",
    highlights: ["Private desert camp", "Petra Treasury by night", "Musandam fjord cruise"],
  },
];

export type Guide = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  hero: string;
  author: string;
  date: string;
  content: string[];
};

export const guides: Guide[] = [
  {
    slug: "packing-light-for-luxury-travel",
    title: "The Art of Packing Light for Luxury Travel",
    category: "Travel Tips",
    excerpt: "Our concierge team's method for a single carry-on that still covers a black-tie dinner and a desert sunrise.",
    readTime: "6 min read",
    hero: img("1506905925346-21bda4d32df4"),
    author: "Atlas Voyage Concierge Desk",
    date: "2026-04-02",
    content: [
      "The travelers who move most easily through an itinerary are rarely the ones with the most luggage — they're the ones who packed with intention. After two decades of building multi-country journeys, our concierge team has a working method that we hand every guest before departure.",
      "Start with a capsule of neutral, layerable pieces in natural fibers that resist wrinkling and odor. Merino wool and technical linen do double duty across climates, from an air-conditioned lounge to a warm evening terrace.",
      "Pack for activities, not days. A single versatile evening piece can serve three dinners; a well-chosen pair of shoes can carry you from a museum floor to a beach boardwalk.",
      "Leave room — literally. A packing cube of empty space accounts for the inevitable market find or the coat you didn't know you'd need in the mountains.",
      "Finally, let your itinerary do the heavy lifting. We coordinate laundry service at every property on multi-week journeys, which alone can cut your luggage in half.",
    ],
  },
  {
    slug: "when-to-visit-the-serengeti",
    title: "When to Visit the Serengeti: A Season-by-Season Guide",
    category: "Destination Guides",
    excerpt: "The Great Migration doesn't follow a calendar — but it does follow a pattern. Here's how we time it.",
    readTime: "8 min read",
    hero: img("1547471080-7cc2caa01a7e"),
    author: "Atlas Voyage Safari Team",
    date: "2026-03-18",
    content: [
      "No two migration seasons are identical, but two decades of guiding gives us a reliable rhythm to plan around. The short answer: there is no wrong time to visit the Serengeti-Mara ecosystem, only a different chapter of the same extraordinary story.",
      "January through March brings the calving season to the southern Serengeti plains — over 8,000 wildebeest calves are born daily at the peak, drawing predators close behind.",
      "By June, the herds begin their push north, crossing into the central and western corridors. This is prime time for dramatic river crossings once the herds reach the Grumeti.",
      "July through October is peak Mara River crossing season, when the herds funnel across crocodile-filled waters into Kenya's Maasai Mara — the scene most travelers picture when they imagine the migration.",
      "By November, the short rains draw the herds back south, and the cycle begins again. We build every safari itinerary around this movement, positioning you in the camp best placed for that month's chapter.",
    ],
  },
  {
    slug: "first-time-private-jet-charter",
    title: "First-Time Guide to Private Jet Charter",
    category: "Travel Tips",
    excerpt: "What to expect, what it costs, and when a charter actually saves you time — not just money.",
    readTime: "5 min read",
    hero: img("1436491865332-7a61a109cc05"),
    author: "Atlas Voyage Concierge Desk",
    date: "2026-02-27",
    content: [
      "Private aviation earns its reputation on multi-city itineraries, where the alternative is three commercial connections and a lost afternoon at each layover. It's less about luxury for its own sake and more about protecting the one resource no itinerary can buy back: time.",
      "For most journeys, we charter mid-size or super-midsize aircraft — enough range for continental hops with six to nine passengers in real comfort.",
      "Expect to depart from private terminals, arriving as little as fifteen minutes before wheels-up, with ground transfers synchronized to meet you planeside.",
      "Cost scales with distance and aircraft category, but on a five-city itinerary, the time saved often outweighs the premium — particularly when connecting between destinations with limited commercial routes.",
      "Our team handles permits, customs pre-clearance, and catering preferences in advance, so the charter itself becomes the smoothest part of your journey.",
    ],
  },
  {
    slug: "santorini-beyond-the-postcard",
    title: "Santorini Beyond the Postcard: Where Locals Go",
    category: "Destination Guides",
    excerpt: "Past the blue domes of Oia, a quieter island of vineyards, fishing villages, and volcanic beaches.",
    readTime: "7 min read",
    hero: img("1533105079780-92b9be482077"),
    author: "Atlas Voyage Europe Team",
    date: "2026-01-14",
    content: [
      "Every visitor to Santorini sees Oia at sunset — and for good reason. But the island's quieter half rewards travelers willing to look past the postcard.",
      "In Pyrgos, the island's former capital, narrow stone lanes climb to a Venetian-era castle with views that rival Oia's, without the crowds.",
      "The Santo Wines and Venetsanos wineries, both perched on the caldera's edge, pour Assyrtiko grown in centuries-old basket-trained vines — a technique unique to the island's volcanic soil.",
      "On the island's south coast, Vlychada's black-sand beach and its otherworldly, wind-carved cliffs feel closer to another planet than the Greek islands.",
      "We build a day into every Santorini itinerary that stays entirely off the caldera's rim — vineyard lunches, a private boat to the volcanic hot springs, and a fishing-village dinner in Ammoudi Bay.",
    ],
  },
  {
    slug: "planning-the-perfect-honeymoon",
    title: "Planning the Perfect Honeymoon Itinerary",
    category: "Travel Tips",
    excerpt: "How we balance two destinations, two paces, and one unforgettable first trip as a married couple.",
    readTime: "6 min read",
    hero: img("1602002418082-a4443e081dd1"),
    author: "Atlas Voyage Concierge Desk",
    date: "2025-12-05",
    content: [
      "The honeymoons that stay with couples longest are rarely the busiest. Our approach starts with a single question: what does rest actually look like for the two of you?",
      "We often pair two destinations with different rhythms — a few days of culture and movement, followed by a longer stretch of true seclusion, usually overwater or beachfront.",
      "Build in at least one splurge that would feel indulgent to book on your own: a private chef's table, a sunset sail, a spa day built entirely around the two of you.",
      "Timing matters as much as location — we cross-reference weather, shoulder seasons, and each property's quietest weeks to avoid both crowds and rate spikes.",
      "And we always leave one full day unplanned. The best honeymoon memories are rarely the ones on the itinerary.",
    ],
  },
  {
    slug: "concierge-guide-to-sustainable-luxury",
    title: "A Concierge's Guide to Sustainable Luxury Travel",
    category: "Travel Tips",
    excerpt: "Low-impact doesn't mean low-comfort. Here's how our itineraries support the places they visit.",
    readTime: "7 min read",
    hero: img("1546182990-dffeafbe841d"),
    author: "Atlas Voyage Concierge Desk",
    date: "2025-11-19",
    content: [
      "Luxury and sustainability are often framed as opposites. In practice, the two align more often than not — the camps and lodges doing the most for conservation also tend to offer the most exceptional guest experience.",
      "We prioritize partners with direct, transparent conservation funding — safari camps that fund anti-poaching units, dive operators that support reef restoration, family-run properties that keep tourism revenue local.",
      "Low-density travel is itself a sustainability principle. Six-room lodges and small-ship voyages place far less pressure on fragile ecosystems than high-volume resorts.",
      "We ask every guest about carbon-conscious routing preferences, and where it doesn't compromise the journey, we favor rail over air and consolidated regional stays over frequent short hops.",
      "None of this requires guests to compromise on comfort — it simply requires choosing partners who've already done the work of building it in.",
    ],
  },
];

export const testimonials = [
  {
    name: "Eleanor R.",
    location: "London",
    trip: "Grand Safari, Kenya & Tanzania",
    quote:
      "Every detail had been considered before we thought to ask. The camps, the guides, the timing of the migration — it felt less like a booking and more like being handed someone else's decades of expertise.",
    rating: 5,
  },
  {
    name: "James & Priya M.",
    location: "Singapore",
    trip: "Aegean Odyssey, Greece & Italy",
    quote:
      "Our yacht captain knew coves that weren't on any map we could find. This was our honeymoon, and it set a standard every trip since has had to live up to.",
    rating: 5,
  },
  {
    name: "Marcus T.",
    location: "New York",
    trip: "Silk Road Private Jet Expedition",
    quote:
      "Five countries, zero friction. The kind of trip that reminds you what travel planning is supposed to feel like when someone else has actually done it before.",
    rating: 5,
  },
  {
    name: "Sofia D.",
    location: "Milan",
    trip: "Patagonian Wilderness",
    quote:
      "Our guide had summited half the peaks we could see from camp. That depth of knowledge — paired with the comfort waiting for us each evening — is a rare combination.",
    rating: 5,
  },
  {
    name: "The Whitfield Family",
    location: "Sydney",
    trip: "Reef & Red Centre",
    quote:
      "Traveling with three generations is never simple, but Atlas Voyage built an itinerary that genuinely worked for an eight-year-old and her grandparents alike.",
    rating: 5,
  },
  {
    name: "Daniel K.",
    location: "Dubai",
    trip: "Arabian Nights",
    quote:
      "I've traveled this region my whole life and still saw Petra in a way I never had — after dark, in near silence, with a single guide. That access is what you're paying for.",
    rating: 5,
  },
];

export const galleryImages = [
  { src: img("1469474968028-56623f02e42e"), alt: "Hiker standing on a misty mountain ridge at sunrise", category: "Adventure" },
  { src: img("1533105079780-92b9be482077"), alt: "Whitewashed stairway overlooking the Santorini caldera", category: "Cities" },
  { src: img("1547471080-7cc2caa01a7e"), alt: "Solitary acacia tree on the savannah at sunset", category: "Safari" },
  { src: img("1602002418082-a4443e081dd1"), alt: "Overwater villa interior facing a turquoise lagoon", category: "Beach" },
  { src: img("1567899378494-47b22a2ae96a"), alt: "Luxury motor yacht cruising along the coast", category: "Yachts" },
  { src: img("1493976040374-85c8e12f0c0e"), alt: "Lantern-lit street beneath a Kyoto pagoda at dusk", category: "Cities" },
  { src: img("1526392060635-9d6019884377"), alt: "Machu Picchu citadel among Andean peaks", category: "Adventure" },
  { src: img("1512453979798-5ea266f8880c"), alt: "Dubai skyline at golden hour", category: "Cities" },
  { src: img("1516426122078-c23e76319801"), alt: "Safari vehicle crossing the Serengeti at sunset", category: "Safari" },
  { src: img("1551524559-8af4e6624178"), alt: "Skier mid-air above a sunlit alpine slope", category: "Mountains" },
  { src: img("1519046904884-53103b34b206"), alt: "Palm-shaded tropical beach with a sailboat", category: "Beach" },
  { src: img("1544198365-f5d60b6d8190"), alt: "Granite towers of Torres del Paine at dawn", category: "Mountains" },
  { src: img("1552832230-c0197dd311b5"), alt: "The Colosseum illuminated at dusk, Rome", category: "Cities" },
  { src: img("1523906834658-6e24ef2386f9"), alt: "Gondola passing beneath the Rialto Bridge, Venice", category: "Cities" },
  { src: img("1546182990-dffeafbe841d"), alt: "Lion walking through golden savannah grass", category: "Safari" },
  { src: img("1518391846015-55a9cc003b25"), alt: "New York City skyline at dusk", category: "Cities" },
  { src: img("1506905925346-21bda4d32df4"), alt: "Snow-capped peaks rising above a sea of clouds", category: "Mountains" },
  { src: img("1573843981267-be1999ff37cd"), alt: "Overwater bungalows in a turquoise lagoon, Maldives", category: "Beach" },
];

export const faqCategories = [
  {
    category: "Booking",
    items: [
      {
        q: "How far in advance should I book?",
        a: "For peak-season travel (major safaris, summer in Europe, holiday periods), we recommend booking 9–12 months ahead. Our concierge team can often accommodate shorter timelines, particularly in shoulder seasons.",
      },
      {
        q: "Do you require a deposit?",
        a: "Yes, a 25% deposit secures your itinerary and locks in accommodation and guiding availability. The balance is due 60 days before departure for most journeys.",
      },
      {
        q: "Can you build a fully custom itinerary?",
        a: "Every Atlas Voyage itinerary is custom by default. The tours and destinations on our site are starting points — our team refines each detail around your dates, pace, and interests.",
      },
      {
        q: "What is your cancellation policy?",
        a: "Cancellation terms vary by itinerary and supplier, and are detailed in your booking confirmation. We strongly recommend comprehensive travel insurance for all journeys.",
      },
    ],
  },
  {
    category: "Travel Planning",
    items: [
      {
        q: "Do you handle visas and entry requirements?",
        a: "Yes. Our concierge team confirms visa, passport validity, and vaccination requirements for every traveler on your itinerary and provides documentation support.",
      },
      {
        q: "Can you accommodate dietary restrictions or accessibility needs?",
        a: "Absolutely — we brief every property and guide in advance on dietary requirements, mobility considerations, and any other accommodations your party needs.",
      },
      {
        q: "How many destinations can one trip include?",
        a: "As many as make sense for your timeline. Our Silk Road itinerary spans five countries in fourteen days using private jet transfers; other journeys focus on a single destination for two weeks of unhurried immersion.",
      },
      {
        q: "Do you arrange travel insurance?",
        a: "We partner with several specialist providers and can recommend coverage suited to your itinerary, though insurance is arranged and held directly by the traveler.",
      },
    ],
  },
  {
    category: "During Your Trip",
    items: [
      {
        q: "Is support available while I'm traveling?",
        a: "Yes — every guest has access to our 24/7 concierge line throughout their journey, staffed by team members familiar with your specific itinerary.",
      },
      {
        q: "What happens if my flight is delayed or cancelled?",
        a: "Our concierge desk monitors your flights in real time and coordinates directly with ground teams and properties to adjust transfers and reservations as needed.",
      },
      {
        q: "Can my itinerary change once I've departed?",
        a: "Within reason, yes. Many guests adjust pacing or add excursions mid-trip, and our on-the-ground partners can typically accommodate changes with a few days' notice.",
      },
    ],
  },
  {
    category: "Payments",
    items: [
      {
        q: "What currencies and payment methods do you accept?",
        a: "We invoice in USD, GBP, or EUR and accept bank transfer or major credit cards. A processing fee may apply to card payments on larger itineraries.",
      },
      {
        q: "Are there any hidden fees?",
        a: "No. Your itinerary quote includes all accommodation, guiding, and transfers specified. Optional extras (spa treatments, additional excursions) are always presented as add-ons, never bundled silently.",
      },
      {
        q: "Do prices include flights?",
        a: "International flights are typically quoted separately, as routing varies by traveler origin. Private jet and light-aircraft transfers within your itinerary are included where specified.",
      },
    ],
  },
];
