export type SceneKey =
  | "amalfi"
  | "kyoto"
  | "marrakech"
  | "patagonia"
  | "stMoritz"
  | "zanzibar"
  | "yacht"
  | "architecture"
  | "astronomy"
  | "wellness";

export const navigation = [
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "Residences", href: "#residences" },
  { label: "About", href: "#about" },
  { label: "Journal", href: "#journal" },
] as const;

export const heroHighlights = [
  "Private itineraries across 40+ countries",
  "Residences, charter, and rare local access",
  "One planning desk before and during travel",
] as const;

export const destinations = [
  {
    name: "Amalfi Coast",
    region: "Southern Italy",
    descriptor:
      "Terraced villas, candlelit decks, and hidden coves reached best by water.",
    scene: "amalfi",
    layoutClassName: "xl:col-span-5 xl:row-span-2",
    heightClassName: "min-h-[460px] sm:min-h-[520px] xl:min-h-[680px]",
  },
  {
    name: "Kyoto",
    region: "Japan",
    descriptor:
      "Ritual, gardens, and ryokans where every gesture feels composed.",
    scene: "kyoto",
    layoutClassName: "xl:col-span-4",
    heightClassName: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    name: "Marrakech",
    region: "Morocco",
    descriptor:
      "Ochre courtyards, discreet riads, and evenings perfumed with orange blossom.",
    scene: "marrakech",
    layoutClassName: "xl:col-span-3",
    heightClassName: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    name: "Patagonia",
    region: "Chile & Argentina",
    descriptor:
      "Glacial light, private lodges, and great silence at the edge of the map.",
    scene: "patagonia",
    layoutClassName: "xl:col-span-3",
    heightClassName: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    name: "St. Moritz",
    region: "Switzerland",
    descriptor:
      "Winter sun, grand hotels, and alpine ease with old-world polish.",
    scene: "stMoritz",
    layoutClassName: "xl:col-span-4",
    heightClassName: "min-h-[320px] sm:min-h-[360px]",
  },
  {
    name: "Zanzibar",
    region: "Tanzania",
    descriptor:
      "Tide-washed sands, dhow horizons, and spice-scented Indian Ocean nights.",
    scene: "zanzibar",
    layoutClassName: "xl:col-span-5",
    heightClassName: "min-h-[360px] sm:min-h-[420px]",
  },
] as const;

export const experiences = [
  {
    kicker: "By Sea",
    title: "Private yacht charters",
    description:
      "Cruise coastlines at your own pace aboard a discreetly staffed yacht, with anchorages chosen for atmosphere rather than spectacle.",
    detail:
      "From the Cyclades to the Andaman Sea, we pair vessels with chefs, marine guides, and quiet harbours the large itineraries miss entirely.",
    scene: "yacht",
  },
  {
    kicker: "By Design",
    title: "Architectural retreats",
    description:
      "Residences with point of view: modernist compounds, sculptural desert houses, and storied estates opened for private stays.",
    detail:
      "Each retreat is framed with the right dinners, studio visits, and local voices so the journey feels collected rather than simply booked.",
    scene: "architecture",
  },
  {
    kicker: "After Dark",
    title: "Desert astronomy journeys",
    description:
      "A slower kind of wilderness travel, where candlelit camps, private observatories, and extraordinary night skies set the rhythm.",
    detail:
      "We layer conservation access, naturalist hosts, and deeply comfortable camp design to make remoteness feel generous rather than austere.",
    scene: "astronomy",
  },
  {
    kicker: "At Altitude",
    title: "Alpine wellness escapes",
    description:
      "Quiet mountain residences, restorative spa rituals, and alpine movement designed around how you prefer to feel rather than how much you do.",
    detail:
      "Think thermal circuits, private instructors, snow-season logistics, and a residence waiting warm after the day has softened.",
    scene: "wellness",
  },
] as const;

export const whyAurelia = [
  {
    title: "24/7 concierge continuity",
    description:
      "You work with a single planning desk that remains available from first brief to final homecoming, with live adjustments handled quietly in the background.",
    icon: "concierge",
  },
  {
    title: "Invitation-only partner network",
    description:
      "Our best moments come through trust: residence stewards, hoteliers, gallery hosts, captains, and guides who work by introduction rather than advertisement.",
    icon: "network",
  },
  {
    title: "Tailor-made itineraries",
    description:
      "Every journey is built from mood, pace, and preference. Nothing is assembled from fixed packages or recycled templates.",
    icon: "itinerary",
  },
  {
    title: "Rare private access",
    description:
      "From after-hours cultural openings to hosted table reservations and private shoreline arrivals, we specialise in moments that feel difficult to replicate.",
    icon: "access",
  },
  {
    title: "Seamless global logistics",
    description:
      "Flights, helicopter transfers, luggage forwarding, dietary briefing, villa staffing, and cross-border timing are handled as one continuous composition.",
    icon: "logistics",
  },
] as const;

export const residences = [
  {
    location: "Ravello, Italy",
    title: "Villa Solaro",
    description:
      "A terraced limestone estate above the water with chef-led suppers, sea-facing suites, and a private mooring below the gardens.",
    scene: "amalfi",
    tags: ["Private Chef", "Sea View", "Garden Terrace"],
  },
  {
    location: "Kyoto, Japan",
    title: "House Kiyora",
    description:
      "A cedar-lined machiya residence with hidden bathing garden, tea-room calm, and access to temple precincts before public hours.",
    scene: "kyoto",
    tags: ["Cedar Bath", "Tea Ritual", "Garden Court"],
  },
  {
    location: "Engadin, Switzerland",
    title: "Maison Alpenglow",
    description:
      "A modern alpine residence where mountain spa rituals, private ski logistics, and fireplace dinners replace any need for a grand hotel.",
    scene: "wellness",
    tags: ["Mountain Spa", "Chalet Service", "Snow Transfer"],
  },
] as const;

export const journalStories = [
  {
    category: "On the Coast",
    title: "Arrivals by sea and the return of the unhurried coast",
    excerpt:
      "Why the most memorable Mediterranean journeys now begin on the water, with less theatre and more atmosphere.",
    scene: "yacht",
  },
  {
    category: "Cultural Rhythm",
    title: "Kyoto at a quieter pace: gardens, ritual, and room to linger",
    excerpt:
      "A case for fewer addresses, better timing, and stays designed around stillness rather than checklists.",
    scene: "kyoto",
  },
  {
    category: "Residences",
    title: "Houses with a point of view change the way a place is felt",
    excerpt:
      "From coastal estates to alpine homes, the right residence becomes the emotional centre of the journey.",
    scene: "architecture",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Aurelia arranged six weeks across Japan and the Mediterranean with an ease that felt almost invisible. Every arrival carried the same calm intelligence.",
    attribution: "Aurelia Client, London",
  },
  {
    quote:
      "What stood out was the editing. Nothing felt excessive, yet every detail felt considered, private, and unexpectedly beautiful.",
    attribution: "Aurelia Client, New York",
  },
  {
    quote:
      "We have travelled widely; this was the first time logistics, hospitality, and atmosphere felt fully in conversation with one another.",
    attribution: "Aurelia Client, Singapore",
  },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Vimeo", href: "https://vimeo.com/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
] as const;

export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;
