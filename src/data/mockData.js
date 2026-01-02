export const hotels = [
  { 
    id: "rove-dubai-marina",
    name: "Rove Dubai Marina", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "$2,382.73", 
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600",
    available: true,
    location: "Dubai Marina",
    rooms: [
      {
        type: "Superior View",
        beds: "1 Bed",
        bedrooms: 1,
        id: "5290004",
        maxGuests: "2 Adults, 1 Children, 1 Infants",
        availableRooms: 3,
        plans: [
          {
            name: "FLEX WITH BREAKFAST",
            price: "US$ 412.64",
            cancellationPolicy: true,
            facilities: ["Air conditioning", "Bathrobe", "Bathtub", "Heating", "+13 more"]
          },
          {
            name: "SPECIAL DEAL RO",
            price: "US$ 348.46",
            cancellationPolicy: true,
            facilities: ["Air conditioning", "Bathrobe", "Bathtub", "Heating", "+13 more"]
          }
        ]
      },
      {
        type: "Junior Suite",
        beds: "1 Bed",
        bedrooms: 1,
        id: "1406055",
        maxGuests: "2 Adults, 1 Children, 1 Infants",
        availableRooms: 5,
        plans: [
          {
            name: "FLEX WITH BREAKFAST",
            price: "US$ 593.08",
            cancellationPolicy: true,
            facilities: ["Air conditioning", "Bathrobe", "Bathtub", "Heating", "+13 more"]
          }
        ]
      }
    ]
  },
  { 
    id: "rove-city-centre",
    name: "Rove City Centre", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "$889.74", 
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=600",
    available: true,
    location: "City Centre",
    rooms: [
      {
        type: "Standard Room",
        beds: "1 Double Bed",
        bedrooms: 1,
        id: "111222",
        maxGuests: "2 Adults",
        availableRooms: 10,
        plans: [
          {
            name: "ROOM ONLY",
            price: "US$ 89.00",
            cancellationPolicy: true,
            facilities: ["Air conditioning", "Free Wifi", "TV"]
          }
        ]
      }
    ]
  },
  { 
    id: "nh-collection-ny-madison",
    name: "NH Collection New York Madison Avenue", 
    rating: "Very Good", 
    ratingScore: 4, 
    stars: 5, 
    price: "$318.39", 
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600",
    available: true,
    location: "New York",
    tags: ["Couple Friendly"],
    rooms: [
      {
        type: "Superior View",
        beds: "1 Bed",
        bedrooms: 1,
        id: "5290004",
        maxGuests: "2 Adults, 1 Children, 1 Infants",
        availableRooms: 3,
        plans: [
          {
            name: "FLEX WITH BREAKFAST",
            price: "US$ 412.64",
            cancellationPolicy: true,
            facilities: ["Air conditioning", "Bathrobe", "Bathtub", "Heating", "+13 more"]
          }
        ]
      }
    ]
  },
  { id: "h1", name: "The Plaza", rating: "Excellent", ratingScore: 5, stars: 5, price: "$1,200.00", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600", available: true, location: "New York" },
  { id: "h2", name: "Burj Al Arab", rating: "Excellent", ratingScore: 5, stars: 5, price: "$2,500.00", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600", available: true, location: "Dubai" },
  { id: "h3", name: "Marina Bay Sands", rating: "Exceptional", ratingScore: 5, stars: 5, price: "$850.00", image: "https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&q=80&w=600", available: true, location: "Singapore" },
  { id: "h4", name: "The Ritz-Carlton", rating: "Very Good", ratingScore: 4, stars: 5, price: "$650.00", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600", available: true, location: "Paris" },
  { id: "h5", name: "Hotel Danieli", rating: "Good", ratingScore: 3.5, stars: 5, price: "$920.00", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600", available: true, location: "Venice" },
  { id: "h6", name: "Four Seasons Hotel George V", rating: "Excellent", ratingScore: 5, stars: 5, price: "$1,500.00", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=600", available: true, location: "Paris" },
  { id: "h7", name: "The Savoy", rating: "Very Good", ratingScore: 4.5, stars: 5, price: "$780.00", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=600", available: true, location: "London" },
  { id: "h8", name: "Aman Tokyo", rating: "Excellent", ratingScore: 5, stars: 5, price: "$1,100.00", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=600", available: true, location: "Tokyo" },
  { id: "h9", name: "Belmond Hotel Caruso", rating: "Excellent", ratingScore: 5, stars: 5, price: "$1,350.00", image: "https://images.unsplash.com/photo-1564501025351-b1d851419527?auto=format&fit=crop&q=80&w=600", available: true, location: "Ravello" },
  { id: "h10", name: "The Langham", rating: "Very Good", ratingScore: 4.2, stars: 5, price: "$520.00", image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=600", available: true, location: "Melbourne" },
  { id: "h11", name: "Hotel Astoria", rating: "Good", ratingScore: 3.8, stars: 5, price: "$450.00", image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f261?auto=format&fit=crop&q=80&w=600", available: true, location: "Saint Petersburg" },
  { id: "h12", name: "Claridge's", rating: "Excellent", ratingScore: 4.9, stars: 5, price: "$950.00", image: "https://images.unsplash.com/photo-1551270273-0498a4da4d5c?auto=format&fit=crop&q=80&w=600", available: true, location: "London" },
  { id: "h13", name: "Park Hyatt", rating: "Very Good", ratingScore: 4.4, stars: 5, price: "$600.00", image: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&q=80&w=600", available: true, location: "Sydney" },
  { id: "h14", name: "Atlantis The Palm", rating: "Exceptional", ratingScore: 5, stars: 5, price: "$1,800.00", image: "https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&q=80&w=600", available: true, location: "Dubai" },
  { id: "h15", name: "The Peninsula", rating: "Excellent", ratingScore: 4.8, stars: 5, price: "$750.00", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600", available: true, location: "Hong Kong" },
  { id: "h16", name: "Badrutt's Palace", rating: "Very Good", ratingScore: 4.3, stars: 5, price: "$1,300.00", image: "https://images.unsplash.com/photo-1615460541112-921829020942?auto=format&fit=crop&q=80&w=600", available: true, location: "St. Moritz" },
  { id: "h17", name: "Fairmont Banff Springs", rating: "Good", ratingScore: 3.9, stars: 4, price: "$480.00", image: "https://images.unsplash.com/photo-1520250422272-132d73f1d86d?auto=format&fit=crop&q=80&w=600", available: true, location: "Banff" },
  { id: "h18", name: "The Dorchester", rating: "Excellent", ratingScore: 4.7, stars: 5, price: "$890.00", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600", available: true, location: "London" },
  { id: "h19", name: "Shangri-La Hotel", rating: "Very Good", ratingScore: 4.6, stars: 5, price: "$720.00", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600", available: true, location: "Shangai" },
  { id: "h20", name: "Waldorf Astoria", rating: "Excellent", ratingScore: 5, stars: 5, price: "$1,100.00", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600", available: true, location: "Beverly Hills" },
];

export const activities = [
  {
    id: "private-day-trip-landmannalaugar-fro",
    name: "Private Day Trip in Landmannalaugar fro...",
    description: "private jeep tour to Landmannalaugar geothermal pool and extra stops at a fe...",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$1,634",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "private-day-trip-landmannalaugar-sou",
    name: "Private Day Trip in Landmannalaugar Sou...",
    description: "private jeep tour to Landmannalaugar geothermal pool and extra stops at a fe...",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$1,517",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "reykjavik-keflavik-airport-transfer",
    name: "From Reykjavik to Keflavik Airport Iceland",
    description: "From Reykjavik to Keflavik Airport Iceland",
    subtitle: "HOTEL TO AIRPORT TRANSFER",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$179",
    image: "https://images.unsplash.com/photo-1488646015482-bc12845347be?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "westman-islands-vestmannaeyjar",
    name: "Westman Islands (Vestmannaeyjar)...",
    description: "Visit to Westman Islands (Vestmannaeyjar) (Vestmannaeyjar)",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$1,637",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "private-glamping-copenhagen",
    name: "Private Glamping in Copenhagen",
    description: "Glamping Experience in Copenhagen 2020",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$708",
    image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "golden-circle-guided-tour",
    name: "Golden Circle Guided Tour",
    description: "Full day tour covering Gullfoss, Geysir and Þingvellir national park.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$120",
    image: "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "blue-lagoon-luxury-spa",
    name: "Blue Lagoon Luxury Spa Entry",
    description: "Relax in the mineral-rich geothermal waters of the Blue Lagoon.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$95",
    image: "https://images.unsplash.com/photo-1520175480921-4edfa0683001?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "whale-watching-reykjavik",
    name: "Whale Watching from Reykjavik",
    description: "Boat tour to see humpback whales and dolphins in Faxaflói Bay.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$110",
    image: "https://images.unsplash.com/photo-1516139008210-92e4fef2a30e?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "northern-lights-night-hunt",
    name: "Northern Lights Night Hunt",
    description: "Guided bus tour to find the elusive Aurora Borealis.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$85",
    image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "snaefellsnes-peninsula-day-trip",
    name: "Snæfellsnes Peninsula Day Trip",
    description: "Explore volcanic landscapes, sea cliffs, and the iconic Kirkjufell.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$155",
    image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "silfra-fissure-snorkeling",
    name: "Silfra Fissure Snorkeling",
    description: "Snorkel between Eurasian and North American tectonic plates.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$180",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "south-coast-waterfalls-jokulsarlon",
    name: "South Coast Waterfalls & Jökulsárlón",
    description: "Visit Skógafoss, Seljalandsfoss and the stunning Diamond Beach.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$210",
    image: "https://images.unsplash.com/photo-1508215885820-4585e56135c8?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "vatnajokull-glacier-hike",
    name: "Vatnajökull Glacier Hike",
    description: "Step onto Europe's largest glacier with a certified guide.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$140",
    image: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "reykjavik-food-culture-walk",
    name: "Reykjavik Food & Culture Walk",
    description: "Sample traditional Icelandic dishes while learning local history.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$75",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "horse-riding-lava-fields",
    name: "Horse Riding Tour in Lava Fields",
    description: "Ride the unique Icelandic horse through lunar-like landscapes.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$90",
    image: "https://images.unsplash.com/photo-1534073133331-c4b62a557083?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "ice-cave-katla",
    name: "Ice Cave Exploration in Katla",
    description: "Explore natural blue ice caves inside the Katla volcano.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$220",
    image: "https://images.unsplash.com/photo-1516592209192-3837943c2c48?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "helicopter-tour-reykjavik",
    name: "Helicopter Tour over Reykjavik",
    description: "Breathtaking aerial views of the city and nearby mountains.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$350",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "inside-the-volcano",
    name: "Inside the Volcano Tour",
    description: "Descend into the dormant Thrihnukagigur volcano's magma chamber.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$299",
    image: "https://images.unsplash.com/photo-1463725876303-ff840e2aaade?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "buggy-adventure-west-iceland",
    name: "Buggy Adventure in West Iceland",
    description: "Off-road adventure through rivers and mountain trails.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$165",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "lake-myvatn-sightseeing",
    name: "Lake Mývatn Sightseeing",
    description: "Discover pseudocraters, lava fields, and geothermal areas.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$135",
    image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "kayaking-mirror-waters",
    name: "Kayaking in the Mirror Waters",
    description: "Paddling through calm fjords surrounded by towering mountains.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$85",
    image: "https://images.unsplash.com/photo-1540206395-6880f94933af?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "puffin-watching-boat",
    name: "Puffin Watching Boat Tour",
    description: "See thousands of puffins on the islands near Reykjavik.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$65",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "arctic-coast-way",
    name: "Arctic Coast Way Drive",
    description: "Guided drive along the wild and remote northern coast.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$195",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "reykjanes-peninsula-hot-springs",
    name: "Reykjanes Peninsula & Hot Springs",
    description: "Visit the bridge between continents and bubbling mud pools.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$115",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  {
    id: "lava-tunnel-exploration",
    name: "Lava Tunnel Exploration",
    description: "Walk through the spectacular Raufarhólshellir lava tube.",
    ratingScore: 0,
    rating: "No Rating",
    stars: 0,
    price: "$105",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600",
    available: true
  }
];
