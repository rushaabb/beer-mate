/**
 * Beer Mate — Mock Data
 * Bars & pubs in Mumbai with real beer brands sold in the city, prices in INR
 */

export const PUBS = [
  {
    id: "pub-001",
    name: "The Harbour Bar",
    address: "Taj Mahal Palace Hotel, Apollo Bunder, Colaba, Mumbai 400001",
    area: "Colaba",
    phone: "+91 22 6665 3366",
    website: "https://www.tajhotels.com",
    openHours: "Mon–Sun 11:00–01:00",
    isOpenNow: true,
    emoji: "⚓",
    rating: 4.6,
    reviewCount: 312,
    tags: ["iconic", "heritage", "sea-view", "premium"],
    coordinates: { lat: 18.9220, lng: 72.8332 },
    pints: [
      {
        id: "pint-001",
        name: "Kingfisher Premium",
        type: "Lager",
        price: 420,
        volume: "650ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-007",
        verifiedCount: 18
      },
      {
        id: "pint-002",
        name: "Heineken",
        type: "Lager",
        price: 550,
        volume: "650ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-003",
        verifiedCount: 9
      },
      {
        id: "pint-003",
        name: "Budweiser",
        type: "Lager",
        price: 480,
        volume: "650ml",
        lastUpdated: "2026-03-30",
        updatedBy: "user-012",
        verifiedCount: 7
      }
    ],
    reviews: [
      {
        id: "rev-001",
        userId: "user-007",
        userName: "Rohan S.",
        rating: 5,
        text: "Legendary bar with incredible views of the Gateway. Pricey but the atmosphere is unmatched.",
        date: "2026-03-28"
      },
      {
        id: "rev-002",
        userId: "user-003",
        userName: "Priya M.",
        rating: 4,
        text: "Perfect for a special evening. The beer selection is solid and service is impeccable.",
        date: "2026-03-25"
      }
    ]
  },
  {
    id: "pub-002",
    name: "The Bandra Bar",
    address: "14 Hill Road, Bandra West, Mumbai 400050",
    area: "Bandra West",
    phone: "+91 98201 12345",
    website: "",
    openHours: "Mon–Thu 17:00–01:00 | Fri–Sun 13:00–02:00",
    isOpenNow: true,
    emoji: "🍻",
    rating: 4.5,
    reviewCount: 198,
    tags: ["hipster", "craft-beer", "live-music", "Bandra"],
    coordinates: { lat: 19.0596, lng: 72.8295 },
    pints: [
      {
        id: "pint-004",
        name: "Bira 91 White",
        type: "Wheat Beer",
        price: 280,
        volume: "500ml",
        lastUpdated: "2026-04-02",
        updatedBy: "user-021",
        verifiedCount: 22
      },
      {
        id: "pint-005",
        name: "Kingfisher Strong",
        type: "Strong Lager",
        price: 230,
        volume: "650ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-015",
        verifiedCount: 14
      },
      {
        id: "pint-006",
        name: "Hoegaarden",
        type: "Belgian Wheat",
        price: 420,
        volume: "330ml",
        lastUpdated: "2026-03-31",
        updatedBy: "user-009",
        verifiedCount: 8
      }
    ],
    reviews: [
      {
        id: "rev-003",
        userId: "user-021",
        userName: "Arjun K.",
        rating: 5,
        text: "Best Bira 91 on tap in Mumbai! Great vibe on weekends. Very reasonable prices for Bandra.",
        date: "2026-04-01"
      }
    ]
  },
  {
    id: "pub-003",
    name: "Bonobo",
    address: "Ground Floor, Kenilworth Mall, 33 Dr AB Road, Worli, Mumbai 400018",
    area: "Worli",
    phone: "+91 22 4343 1111",
    website: "https://bonobo.in",
    openHours: "Mon–Sun 13:00–01:30",
    isOpenNow: true,
    emoji: "🦍",
    rating: 4.3,
    reviewCount: 145,
    tags: ["rooftop", "craft-beer", "DJ", "cocktails"],
    coordinates: { lat: 19.0151, lng: 72.8199 },
    pints: [
      {
        id: "pint-007",
        name: "White Owl Spark",
        type: "Craft Lager",
        price: 320,
        volume: "330ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-009",
        verifiedCount: 11
      },
      {
        id: "pint-008",
        name: "Bira 91 Blonde",
        type: "Lager",
        price: 290,
        volume: "500ml",
        lastUpdated: "2026-03-30",
        updatedBy: "user-005",
        verifiedCount: 6
      },
      {
        id: "pint-009",
        name: "Stella Artois",
        type: "Lager",
        price: 480,
        volume: "330ml",
        lastUpdated: "2026-03-28",
        updatedBy: "user-011",
        verifiedCount: 4
      }
    ],
    reviews: []
  },
  {
    id: "pub-004",
    name: "Leopold Cafe",
    address: "Shahid Bhagat Singh Road, Colaba Causeway, Mumbai 400001",
    area: "Colaba",
    phone: "+91 22 2282 8185",
    website: "",
    openHours: "Daily 07:30–00:30",
    isOpenNow: true,
    emoji: "🏛️",
    rating: 4.7,
    reviewCount: 589,
    tags: ["iconic", "backpacker", "heritage", "casual"],
    coordinates: { lat: 18.9237, lng: 72.8319 },
    pints: [
      {
        id: "pint-010",
        name: "Kingfisher Premium",
        type: "Lager",
        price: 260,
        volume: "650ml",
        lastUpdated: "2026-04-02",
        updatedBy: "user-002",
        verifiedCount: 41
      },
      {
        id: "pint-011",
        name: "Carlsberg",
        type: "Lager",
        price: 300,
        volume: "650ml",
        lastUpdated: "2026-04-02",
        updatedBy: "user-002",
        verifiedCount: 28
      }
    ],
    reviews: [
      {
        id: "rev-004",
        userId: "user-002",
        userName: "Ananya P.",
        rating: 5,
        text: "An institution! Best value cold Kingfisher in Colaba. The history of this place gives you chills.",
        date: "2026-04-02"
      }
    ]
  },
  {
    id: "pub-005",
    name: "Woodside Inn",
    address: "Ropewalk Lane, Near Regal Cinema, Colaba, Mumbai 400039",
    area: "Colaba",
    phone: "+91 22 2202 5525",
    website: "https://woodsideinn.in",
    openHours: "Mon–Sun 11:30–01:30",
    isOpenNow: true,
    emoji: "🪵",
    rating: 4.4,
    reviewCount: 234,
    tags: ["gastropub", "sports-bar", "casual", "comfort-food"],
    coordinates: { lat: 18.9241, lng: 72.8325 },
    pints: [
      {
        id: "pint-012",
        name: "Kingfisher Premium",
        type: "Lager",
        price: 270,
        volume: "650ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-011",
        verifiedCount: 19
      },
      {
        id: "pint-013",
        name: "Bira 91 White",
        type: "Wheat Beer",
        price: 310,
        volume: "500ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-011",
        verifiedCount: 12
      },
      {
        id: "pint-014",
        name: "Tuborg Strong",
        type: "Strong Lager",
        price: 240,
        volume: "650ml",
        lastUpdated: "2026-03-29",
        updatedBy: "user-006",
        verifiedCount: 8
      }
    ],
    reviews: [
      {
        id: "rev-005",
        userId: "user-011",
        userName: "Sameer V.",
        rating: 4,
        text: "Great mid-range option in Colaba. Tuborg Strong is incredible value. Perfect spot to watch the match.",
        date: "2026-04-01"
      }
    ]
  },
  {
    id: "pub-006",
    name: "The Irish House",
    address: "Phoenix Marketcity, Lower Parel, Mumbai 400013",
    area: "Lower Parel",
    phone: "+91 22 6135 2222",
    website: "https://theirishhouse.in",
    openHours: "Mon–Thu 12:00–01:00 | Fri–Sun 12:00–02:00",
    isOpenNow: false,
    emoji: "🍀",
    rating: 4.2,
    reviewCount: 411,
    tags: ["sports-bar", "pub-grub", "quiz-night", "corporate"],
    coordinates: { lat: 18.9930, lng: 72.8275 },
    pints: [
      {
        id: "pint-015",
        name: "Guinness",
        type: "Stout",
        price: 520,
        volume: "568ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-001",
        verifiedCount: 16
      },
      {
        id: "pint-016",
        name: "Heineken",
        type: "Lager",
        price: 420,
        volume: "330ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-006",
        verifiedCount: 13
      },
      {
        id: "pint-017",
        name: "Kingfisher Premium",
        type: "Lager",
        price: 350,
        volume: "650ml",
        lastUpdated: "2026-03-31",
        updatedBy: "user-008",
        verifiedCount: 20
      }
    ],
    reviews: [
      {
        id: "rev-006",
        userId: "user-001",
        userName: "Vikram D.",
        rating: 4,
        text: "Solid pub experience. Guinness on tap is rare in Mumbai — worth every rupee. Great for quiz nights!",
        date: "2026-04-01"
      }
    ]
  },
  {
    id: "pub-007",
    name: "Khar Social",
    address: "12th Road, Khar West, Mumbai 400052",
    area: "Khar",
    phone: "+91 98190 44444",
    website: "https://socialoffline.in",
    openHours: "Mon–Sun 09:00–01:30",
    isOpenNow: true,
    emoji: "👾",
    rating: 4.4,
    reviewCount: 276,
    tags: ["co-working", "craft-beer", "young-crowd", "buzzy"],
    coordinates: { lat: 19.0706, lng: 72.8359 },
    pints: [
      {
        id: "pint-018",
        name: "Bira 91 IPA",
        type: "IPA",
        price: 310,
        volume: "500ml",
        lastUpdated: "2026-04-02",
        updatedBy: "user-014",
        verifiedCount: 17
      },
      {
        id: "pint-019",
        name: "White Owl Torpedo",
        type: "Craft IPA",
        price: 340,
        volume: "330ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-014",
        verifiedCount: 10
      },
      {
        id: "pint-020",
        name: "Kingfisher Premium",
        type: "Lager",
        price: 220,
        volume: "650ml",
        lastUpdated: "2026-04-02",
        updatedBy: "user-019",
        verifiedCount: 31
      }
    ],
    reviews: [
      {
        id: "rev-007",
        userId: "user-014",
        userName: "Nisha R.",
        rating: 5,
        text: "Cheapest Kingfisher I've found in all of North Mumbai! Great vibe, fantastic craft options too.",
        date: "2026-04-02"
      }
    ]
  },
  {
    id: "pub-008",
    name: "Toit Brewpub",
    address: "Ground Floor, Olive Bar & Kitchen, Mahalaxmi, Mumbai 400034",
    area: "Mahalaxmi",
    phone: "+91 22 2353 9999",
    website: "https://toitbrewpub.com",
    openHours: "Mon–Sun 12:00–01:00",
    isOpenNow: false,
    emoji: "🍶",
    rating: 4.8,
    reviewCount: 187,
    tags: ["craft-beer", "microbrewery", "premium", "beer-geeks"],
    coordinates: { lat: 18.9819, lng: 72.8214 },
    pints: [
      {
        id: "pint-021",
        name: "Toit Brut IPA",
        type: "Craft IPA",
        price: 390,
        volume: "500ml",
        lastUpdated: "2026-04-02",
        updatedBy: "user-022",
        verifiedCount: 14
      },
      {
        id: "pint-022",
        name: "Toit Hefeweizen",
        type: "Wheat Beer",
        price: 370,
        volume: "500ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-022",
        verifiedCount: 11
      },
      {
        id: "pint-023",
        name: "Toit Stout",
        type: "Stout",
        price: 380,
        volume: "500ml",
        lastUpdated: "2026-04-01",
        updatedBy: "user-022",
        verifiedCount: 9
      }
    ],
    reviews: [
      {
        id: "rev-008",
        userId: "user-022",
        userName: "Dev M.",
        rating: 5,
        text: "The best microbrewery in Mumbai, bar none. The Brut IPA is mind-blowing. Perfect for craft beer lovers.",
        date: "2026-04-02"
      }
    ]
  }
];

/**
 * Get globally cheapest pints across all pubs, sorted ascending by price.
 * @returns {Array<{pub, pint}>}
 */
export function getCheapestPints() {
  const results = [];
  for (const pub of PUBS) {
    for (const pint of pub.pints) {
      results.push({ pub, pint });
    }
  }
  return results.sort((a, b) => a.pint.price - b.pint.price);
}

export default PUBS;
