export const PROPERTY = {
  name: "Mall of America",
  tagline: "Where Retail Meets the World Stage",
  location: "Bloomington, Minnesota",
  region: "Greater Minneapolis–Saint Paul",
  stats: {
    sqft: "5.6M",
    visitors: "40M+",
    stores: "520+",
    annualSpend: "$2B+",
    countriesRepresented: "40+",
    outOfStateVisitors: "49%",
  },
  hero: {
    headline: "America's Most Visited Destination",
    subhead:
      "Not a mall. A city-scale platform for retail, entertainment, and global brand moments.",
    videoId: "bQhGkO2sD4k",
    poster:
      "https://images.unsplash.com/photo-1555529907-5261c5451fb0?w=1920&q=80",
  },
  why: {
    videoId: "_RGQKrtLe9k",
    bullets: [
      {
        label: "Annual Visitors",
        value: "40M+",
        detail: "More than most U.S. theme parks — year-round, weather-proof traffic.",
      },
      {
        label: "Trade Area Reach",
        value: "4.3M",
        detail: "Metro population with $78K+ median household income.",
      },
      {
        label: "Out-of-Market Draw",
        value: "49%",
        detail: "Nearly half of visitors travel from outside Minnesota.",
      },
      {
        label: "Direct Access",
        value: "MSP",
        detail: "12 minutes to Minneapolis–Saint Paul International Airport.",
      },
    ],
    narrative:
      "Mall of America sits at the intersection of America's retail heartland and a global travel corridor. Prospects don't evaluate square footage — they evaluate audience density, spend velocity, and the impossibility of replicating this footfall anywhere else.",
  },
  retail: {
    videoId: "-C8Yzyp2Tv4",
    headline: "520+ Stores. One Unmatched Ecosystem.",
    tenants: [
      "Nike",
      "Apple",
      "Zara",
      "H&M",
      "Sephora",
      "LEGO",
      "Microsoft",
      "Lululemon",
    ],
    growth: [
      { year: "2019", index: 72 },
      { year: "2021", index: 68 },
      { year: "2022", index: 88 },
      { year: "2023", index: 94 },
      { year: "2024", index: 100 },
    ],
    pitch:
      "From flagship formats to high-velocity specialty — MOA delivers the foot traffic that makes every square foot work harder.",
  },
  luxury: {
    headline: "The Luxury Wing",
    subhead: "Elevated retail in a destination context",
    brands: ["Tiffany & Co.", "Coach", "Michael Kors", "Swarovski", "Rituals"],
    positioning:
      "Luxury at MOA isn't isolated — it's embedded in America's most visited retail environment. Your clientele arrives already in a spending mindset.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
  },
  dining: {
    headline: "Dining as Destination",
    subhead: "50+ restaurants. A reason to stay — and return.",
    categories: [
      { name: "Fine Dining", count: 8 },
      { name: "Chef-Driven Casual", count: 22 },
      { name: "Fast-Casual & Trends", count: 20 },
    ],
    videoId: "_ajU4IeemJc",
    pitch:
      "Food isn't an amenity here — it's programming. Culinary anchors drive dwell time, repeat visits, and cross-category spend.",
  },
  attractions: {
    headline: "Entertainment at Scale",
    subhead: "What separates a mega-destination from a shopping center",
    venues: [
      {
        name: "Nickelodeon Universe",
        detail: "7-acre indoor theme park — 27 rides & attractions",
        icon: "🎢",
      },
      {
        name: "SEA LIFE Minnesota",
        detail: "1.3M-gallon aquarium — 10,000+ sea creatures",
        icon: "🐠",
      },
      {
        name: "Crayola Experience",
        detail: "60,000 sq ft of immersive family entertainment",
        icon: "🎨",
      },
      {
        name: "A.C.E.S. Flight Simulation",
        detail: "Premium experiential retail & entertainment",
        icon: "✈️",
      },
    ],
    videoId: "_ajU4IeemJc",
  },
  events: {
    headline: "A Global Platform for Live Moments",
    subhead: "Concerts, activations, conventions, and celebrity moments",
    capabilities: [
      "Rotunda performances & brand takeovers (100K+ sq ft common area)",
      "Seasonal festivals — MOA Music Fest, holiday spectaculars",
      "Corporate product launches & influencer activations",
      "Celebrity appearances & media-ready environments",
    ],
    highlights: [
      { title: "MOA Music Fest", year: "2024", attendance: "25K+" },
      { title: "Holiday Spectacular", year: "Annual", attendance: "2M+ impressions" },
      { title: "Brand Launch Activations", year: "2023–24", attendance: "50+ partners" },
    ],
    videoId: "bQhGkO2sD4k",
  },
  venues: {
    performingArts: {
      name: "MOA Event Center",
      capacity: "Up to 5,000",
      useCases: ["Concerts", "Corporate galas", "Fashion shows", "Product reveals"],
    },
    exposition: {
      name: "Exhibition & Convention Spaces",
      capacity: "Flexible — 10K–50K sq ft modules",
      useCases: ["Trade shows", "Auto expos", "Fan conventions", "B2B summits"],
    },
  },
  ctas: {
    lease: { label: "Explore Leasing", email: "leasing@mallofamerica.com" },
    sponsor: { label: "Partnership Inquiry", email: "partnerships@mallofamerica.com" },
    events: { label: "Book an Event", email: "events@mallofamerica.com" },
  },
} as const;

export type SectionId =
  | "hero"
  | "why"
  | "retail"
  | "luxury"
  | "dining"
  | "attractions"
  | "events"
  | "action";

export const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: "hero", label: "Intro" },
  { id: "why", label: "Why MOA" },
  { id: "retail", label: "Retail" },
  { id: "luxury", label: "Luxury" },
  { id: "dining", label: "Dining" },
  { id: "attractions", label: "Attractions" },
  { id: "events", label: "Events" },
  { id: "action", label: "Partner" },
];
