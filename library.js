// Add a local portrait path and approved client quotations when available.
const profile = { portrait: "assets/thanigaivel-portrait.png", testimonials: [] };

// Each slot accepts a title, a brief, media, and optional case-study notes.
// For video use {type: 'video', src: 'assets/film.mp4', alt: '...', poster: '...', captions: 'assets/captions.vtt'}.
// Use layout: 'wide' for a full-row feature, or aspect: 'portrait' for vertical work.
function projectSlot(number) {
  return {
    number,
    title: "",
    brief: "",
    aspect: "landscape",
    layout: "standard",
    media: [],
    context: "",
    opportunity: "",
    contribution: "",
    approach: "",
    execution: "",
    impact: "",
  };
}
const library = [
  {
    name: "Product & UI/UX Design",
    short: "Product",
    summary: "Web and mobile apps, from first sketch to launch.",
    workSummary: "Product design that makes complex tasks feel simple,\nfrom the first use to the hundredth.",
    code: "P",
    slots: [
      {},
      {},
    ],
    color: "#f5f5f5",
  },
  {
    name: "Website Design & Development",
    short: "Website",
    summary: "Responsive websites and Framer builds.",
    workSummary: "Advanced visual elements and interactions\nlet visitors see what your business can do as they explore.",
    code: "W",
    slots: [
      {},
      {},
      {},
      {},
    ],
    color: "#ededed",
  },
  {
    name: "Branding & Visual Design",
    short: "Branding",
    summary: "Visual identities and pitch decks.",
    workSummary: "Colour, type and imagery that make your brand\neasy to spot and hard to forget.",
    code: "B",
    slots: [
      { layout: "wide", feature: true },
      {},
      {},
      {},
      {},
    ],
    color: "#e6e6e6",
  },
  {
    name: "Motion & Creative Design",
    short: "Motion",
    summary: "Motion graphics and product films.",
    workSummary: "Animation and short films that give a story\nits own rhythm and character.",
    code: "M",
    slots: [
      {},
      {},
      {},
    ],
    color: "#f0f0f0",
  },
].map((group) => ({
  ...group,
  projects: group.slots.map((slot, index) => ({
    ...projectSlot(index + 1),
    ...slot,
  })),
}));

const services = [
  library[0],
  { name: "Design systems", summary: "Components and tokens in Figma and code.", color: "#f4f4f2" },
  ...library.slice(1),
];
