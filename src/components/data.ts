
export type Stay = {
  id: string;
  name: string;
  place: string;
  state: string;
  altitude: string;
  priceFrom: number;
  sleeps: number;
  sleepsLabel: string;
  bestSeason: string;
  blurb: string;
  access: string;
  nearby: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
};

export const stays: Stay[] = [
  {
    id: "river-room",
    name: "The River Room",
    place: "Majuli",
    state: "Assam",
    altitude: "84 m",
    priceFrom: 6500,
    sleeps: 4,
    sleepsLabel: "2 – 4",
    bestSeason: "Oct – Mar",
    blurb:
      "A riverside home on the great river island of Majuli, where life moves with the Brahmaputra.",
    access:
      "Nearest airport and railhead: Jorhat. From there it is a short road run to Nimati Ghat, then the ferry across to Majuli — allow half a day from Jorhat, and a full travel day from Guwahati.",
    nearby: "Nearby: the satras of Kamalabari and Auniati, mask-making at Samaguri.",
    image: "/images/stay-river-room.webp",
    imageAlt:
      "Stilted bamboo guest house above green floodplain fields on Majuli at dawn, river mist and a small boat behind",
    imagePosition: "50% 55%",
  },
  {
    id: "cloud-cottage",
    name: "Cloud Cottage",
    place: "Sohra foothills",
    state: "Meghalaya",
    altitude: "1,280 m",
    priceFrom: 7500,
    sleeps: 3,
    sleepsLabel: "2 – 3",
    bestSeason: "Oct – Apr",
    blurb:
      "A cosy hills cottage just below Sohra, for misty mornings, living root bridges, and long, unhurried days.",
    access:
      "Nearest airport and railhead: Guwahati. The road climbs via Shillong to Sohra — roughly five to six hours in total depending on traffic, so we plan it as a slow hill day, not a transfer.",
    nearby: "Nearby: Nohkalikai Falls, Mawsmai Cave, the living root bridges of Nongriat.",
    image: "/images/stay-cloud-cottage.webp",
    imageAlt:
      "Bamboo cottage with a tin roof above a misty green Meghalaya gorge, orchids on the stone path and a waterfall in the distance",
    imagePosition: "50% 45%",
  },
  {
    id: "tea-garden-suite",
    name: "Tea Garden Suite",
    place: "Jorhat",
    state: "Assam",
    altitude: "116 m",
    priceFrom: 8000,
    sleeps: 4,
    sleepsLabel: "2 – 4",
    bestSeason: "Nov – Mar",
    blurb:
      "A garden-facing suite on a heritage tea estate, with colonial charm and the rhythm of the gardens.",
    access:
      "Nearest airport and railhead: Jorhat, a short drive from the tea rows. From Guwahati the road east takes roughly five to six hours; many guests pair it with the Majuli ferry.",
    nearby: "Nearby: working tea estates, Hollongapar Gibbon Sanctuary, Tocklai's tea country.",
    image: "/images/stay-tea-garden.webp",
    imageAlt:
      "Planter's bungalow verandah with cane chairs and a brass teapot overlooking manicured tea garden rows in morning mist",
    imagePosition: "55% 50%",
  },
];

export type Journey = {
  id: string;
  name: string;
  days: string;
  route: string;
  stops: string[];
  season: string;
  travelNote: string;
  highlights: string[];
  description: string;
  nights: string;
  thumb: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
};

export const journeys: Journey[] = [
  {
    id: "river-island",
    name: "The River Island",
    days: "3 days",
    nights: "3 days / 2 nights",
    route: "Guwahati → Majuli → Guwahati",
    stops: ["Guwahati", "Majuli", "Guwahati"],
    description: "A slow journey into the river life of Majuli — its people, crafts, monasteries and changing riverbanks.",
    thumb: "/images/journey-sunset.webp",
    season: "Nov – Feb",
    travelNote:
      "Road east to Jorhat, then the Brahmaputra ferry from Nimati Ghat. Ferry timings shift with the river, so the first day is kept deliberately loose.",
    highlights: [
      "Ferry onto Majuli at first light",
      "Mask-making and satra culture with a local host",
      "Cycle the embankment roads between rice fields",
    ],
    image: "/images/journey-sunset.webp",
    imageAlt:
      "A fisherman silhouette in a wooden boat on the Brahmaputra at golden sunset, misty hills behind",
    imagePosition: "50% 40%",
  },
  {
    id: "cloud-country",
    name: "Cloud Country",
    days: "4 days",
    nights: "4 days / 3 nights",
    route: "Guwahati → Shillong → Sohra",
    stops: ["Guwahati", "Shillong", "Sohra"],
    description: "Up through pine hills into cloud country — waterfalls, living root bridges and Khasi village kitchens.",
    thumb: "/images/journey-gorge.webp",
    season: "Oct – Apr",
    travelNote:
      "A climbing hill road via Shillong; roughly five to six hours from Guwahati to Sohra depending on traffic. Root-bridge days are on foot, with a Khasi guide.",
    highlights: [
      "Descend to a living root bridge with a Khasi guide",
      "Waterfall pools before the day crowds arrive",
      "Khasi kitchen supper in a village home",
    ],
    image: "/images/journey-gorge.webp",
    imageAlt:
      "A waterfall dropping into an emerald pool, a living root bridge crossing the stream",
    imagePosition: "50% 45%",
  },
  {
    id: "tea-and-table",
    name: "Tea & Table",
    days: "3 days",
    nights: "3 days / 2 nights",
    route: "Jorhat → Tea Estates → Local Kitchens",
    stops: ["Jorhat", "Tea Estates", "Local Kitchens"],
    description: "Dawn plucking, first-flush tastings and a brass thali cooked with the host family in tea country.",
    thumb: "/images/stay-tea-garden.webp",
    season: "Mar – May",
    travelNote:
      "Based in Jorhat's tea rows, with short drives between estates and village kitchens. Pair it with the Majuli ferry for a longer Assam arc.",
    highlights: [
      "Dawn plucking and a working tea factory",
      "Assamese thali cooked with the host family",
      "One slow morning with nothing scheduled at all",
    ],
    image: "/images/stay-tea-garden.webp",
    imageAlt:
      "Bungalow verandah with cane chairs overlooking tea garden rows in morning light",
    imagePosition: "60% 45%",
  },
  {
    id: "eastern-hills",
    name: "The Eastern Hills",
    days: "6 days",
    nights: "6 days / 5 nights",
    route: "Itanagar → Ziro → Daporijo",
    stops: ["Itanagar", "Ziro", "Daporijo"],
    description: "The long climb into Arunachal Pradesh — pine valleys, Apatani villages and family-run hill homes.",
    thumb: "/images/room-interior.webp",
    season: "Apr – May, Sep – Oct",
    travelNote:
      "Hill roads between Itanagar, Ziro and Daporijo are slow and weather-led. Inner Line / Protected Area permits are arranged before you travel; never plan tight connections.",
    highlights: [
      "Pine valleys and Apatani village walks in Ziro",
      "Hosted nights in family-run hill homes",
      "Permit paperwork handled before you land",
    ],
    image: "/images/room-interior.webp",
    imageAlt:
      "A cane-and-bamboo room opening onto misty hills through a wide window",
    imagePosition: "78% 40%",
  },
];

export type Host = {
  id: string;
  name: string;
  image?: string;
  imageAlt?: string;
  home: string;
  place: string;
  role: string;
  special: string;
  promise: string;
};

/* Illustrative host profiles for this concept piece, named as in Homson's
   reference mockup. Portraits are AI-generated and the page labels the
   profiles and images as illustrative concept material; no reviews. */
export const hosts: Host[] = [
  {
    id: "host-river-room",
    name: "Bhaben & Rina",
    image: "/images/host-couple.webp",
    imageAlt: "Illustrative portrait of an Assamese host couple in traditional dress outside their bamboo home in Majuli",
    home: "The River Room family",
    place: "Majuli, Assam",
    role: "Ferry-side hosts & satra neighbours",
    special:
      "A river island couple who love good food, long conversations and curious travellers.",
    promise:
      "They meet you off the ferry, cook what the garden and river give, and walk you to the mask-makers themselves.",
  },
  {
    id: "host-cloud-cottage",
    name: "The Cloud Cottage family",
    image: "/images/host-tea.webp",
    imageAlt: "Illustrative image of a host pouring amber Assam tea at a family table in a bamboo kitchen",
    home: "The Cloud Cottage family",
    place: "Sohra foothills, Meghalaya",
    role: "Garden hosts & gorge guides",
    special:
      "A bamboo cottage on the gorge edge, orchids on the stone path and cloud that drifts through the garden most afternoons.",
    promise:
      "They read the weather for you — which falls are clear, which paths are safe — and supper is a Khasi kitchen, not a menu.",
  },
  {
    id: "host-tea-garden",
    name: "Arup",
    image: "/images/host-arup.webp",
    imageAlt: "Illustrative portrait of a tea garden host in a straw hat standing among tea bushes in Jorhat",
    home: "The Tea Garden household",
    place: "Jorhat, Assam",
    role: "Bungalow hosts & tea people",
    special:
      "A tea planter and home cook who's always happy to show you around the gardens.",
    promise:
      "They take you plucking at dawn, pour the garden's own tea, and keep one slow morning completely unscheduled.",
  },
];

export type SeasonView = {
  id: string;
  name: string;
  months: string;
  headline: string;
  summary: string;
  goFor: { place: string; note: string }[];
  caution: string;
  image: string;
  imageAlt: string;
  cardCopy: string;
};

export const seasonViews: SeasonView[] = [
  {
    id: "winter",
    name: "Winter",
    months: "Nov – Feb",
    image: "/images/journey-sunset.webp",
    imageAlt: "Golden sunset over a wide river with a fisherman in a wooden boat",
    cardCopy: "Clear skies, pleasant days, perfect for river and tea country.",
    headline: "River light and clear hills",
    summary:
      "The calmest, clearest months across most of the region: cold dawns on Majuli, dry roads in the hills, and the year's softest light on the Brahmaputra.",
    goFor: [
      { place: "Majuli", note: "Festival season on the island, misty ferry crossings, satra culture at its liveliest." },
      { place: "Sohra & Shillong", note: "Clear gorge views and dry root-bridge paths; pack real layers for hill evenings." },
      { place: "Kaziranga edge", note: "Grassland season in the valley — pair it with the road east to Jorhat." },
    ],
    caution:
      "Hill nights are properly cold and high Arunachal passes can close with snow; the Eastern Hills route rests in deep winter.",
  },
  {
    id: "spring",
    name: "Spring",
    months: "Mar – Apr",
    image: "/images/stay-tea-garden.webp",
    imageAlt: "Tea garden rows and a bungalow verandah in fresh morning light",
    cardCopy: "Blooms, new greens and lively village life.",
    headline: "First flush and opening passes",
    summary:
      "Tea country wakes up first: new leaves in Jorhat, orchids in the hills, and the Arunachal high road opening as rhododendrons bloom.",
    goFor: [
      { place: "Jorhat tea rows", note: "First-flush plucking and factory tastings — the Tea & Table route's home season." },
      { place: "Arunachal high road", note: "Passes open toward Dirang and Tawang; rhododendron slopes on the climb." },
      { place: "Sohra foothills", note: "Warm days, early showers, waterfalls beginning to gather strength." },
    ],
    caution:
      "Pre-monsoon showers arrive unevenly — Assam's plains can be hot while Meghalaya is already wet. Plans stay flexible.",
  },
  {
    id: "monsoon",
    name: "Monsoon",
    months: "Jun – Sep",
    image: "/images/journey-gorge.webp",
    imageAlt: "A waterfall and living root bridge in a lush green gorge",
    cardCopy: "Lush, dramatic and deeply atmospheric.",
    headline: "Waterfalls at full voice",
    summary:
      "The Northeast is not climatically uniform: Sohra's falls thunder while the Brahmaputra floodplain turns luminous green and travel slows to the rain's schedule.",
    goFor: [
      { place: "Sohra", note: "Among the wettest places on earth — come for waterfalls and cloud country, and only if you love rain." },
      { place: "Tea gardens", note: "Second flush and long green evenings between showers in Jorhat." },
      { place: "Eastern hills", note: "By September skies begin to clear over Dirang and harvest approaches." },
    ],
    caution:
      "Floods, landslips and ferry changes are real possibilities. Monsoon journeys need spare days and hosts who can reroute — never a tight itinerary.",
  },
  {
    id: "autumn",
    name: "Autumn",
    months: "Oct – Nov",
    image: "/images/hero-dawn.webp",
    imageAlt: "Dawn over a misty river and hills beside a lodge verandah",
    cardCopy: "Golden fields, clear views and festival season across the region.",
    headline: "The golden month, everywhere",
    summary:
      "Post-monsoon clarity from river to high hills: the one season when Majuli, Sohra, tea country and Arunachal are all at their best at once.",
    goFor: [
      { place: "Everywhere", note: "Hills, river and tea in a single trip — the full Kopili arc in one journey." },
      { place: "Majuli & Kaziranga edge", note: "Dry, mild days made for long ferry crossings and embankment cycling." },
      { place: "Arunachal", note: "Clear high-pass views before winter; monastery towns in crisp light." },
    ],
    caution:
      "The most requested weeks of the year. Enquire early — small hosted houses fill long before platforms would show it.",
  },
];


export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
