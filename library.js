// Work library content.
// Each category renders as one section of the work list, in this order.
// A slot takes: title, brief, image (path in assets/), alt, and h: [desktop, tablet, phone]
// card heights in pixels, taken from the Figma designs. Leave image empty for a grey placeholder.
// imageOnly: true shows the frame without a title or brief.
const PLACEHOLDER_BRIEF =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sint id rerum voluptate sint occaecat quod";

function slot(h, extra = {}) {
  return { title: "Project Name", brief: PLACEHOLDER_BRIEF, image: "", alt: "", h, ...extra };
}

const library = [
  {
    id: "product",
    name: "Product &\nUI/UX Design",
    short: "Product",
    summary: "lorem ipsum dolor sit amet consectetur adipiscing elit sint id rerum voluptate sint occaecat quod in nulla",
    slots: [slot([420, 346, 320]), slot([420, 346, 320])],
  },
  {
    id: "website",
    name: "Website Design &\nDevelopment",
    short: "Website",
    summary: "lorem ipsum dolor sit amet consectetur adipiscing elit sint id rerum voluptate sint occaecat quod in nulla",
    slots: [slot([240, 380, 320]), slot([269, 400, 320]), slot([346, 327, 320]), slot([240, 400, 320])],
  },
  {
    id: "branding",
    name: "Branding &\nVisual Design",
    short: "Branding",
    summary: "lorem ipsum dolor sit amet consectetur adipiscing elit sint id rerum voluptate sint occaecat quod in nulla",
    feature: {
      image: "assets/work-branding-feature.webp",
      alt: "Booking app screen on a phone resting on a dark metal stand",
      h: [766, 394, 394],
    },
    slots: [
      slot([270, 291, 300], { imageOnly: true }),
      slot([240, 360, 320]),
      slot([284, 284, 300]),
      slot([346, 346, 360]),
    ],
  },
  {
    id: "motion",
    name: "Motion &\nCreative Design",
    short: "Motion",
    summary: "lorem ipsum dolor sit amet consectetur adipiscing elit sint id rerum voluptate sint occaecat quod in nulla",
    slots: [slot([346, 200, 360]), slot([346, 200, 360]), slot([346, 200, 360])],
  },
];
