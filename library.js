// Work library content.
// Each category renders as one section of the work list, in this order.
// A slot takes: title, brief, image (path in assets/), alt, and h: [desktop, tablet, phone]
// card heights in pixels, taken from the Figma designs. Leave image empty for a grey placeholder.
// imageOnly: true shows the frame without a title or brief.
// frameAspectRatio sets the frame shape independently of the image dimensions.
const PLACEHOLDER_BRIEF =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sint id rerum voluptate sint occaecat quod";

function slot(h, extra = {}) {
  return { title: "Project Name", brief: PLACEHOLDER_BRIEF, image: "", alt: "", h, ...extra };
}

const websiteCardRatios = {
  "velozity": "728 / 760",
  "zyflow": "728 / 760",
  "guiding-elephant": "728 / 700",
  "kelly-loh": "728 / 480",
};

const library = [
  {
    id: "product",
    name: "Product &\nUI/UX Design",
    short: "Product",
    slots: [
      slot([420, 346, 320], {
        title: "Rootally AI",
        image: "assets/project-cards/rootally.png",
        alt: "Allycare’s health assessment dashboard on a phone",
        frameAspectRatio: "1504 / 1300",
        imageSize: { width: 1504, height: 1300 },
        imageFit: "cover",
        brief: "Rootally AI makes Allycare, an app that uses your phone’s camera to assess mobility and track progress over time.",
        href: "case-studies/rootally/",
      }),
      slot([420, 346, 320], {
        title: "Velozity",
        image: "assets/project-cards/velozity-product.png",
        alt: "The Velozity workspace with a drop-in call highlighted",
        frameAspectRatio: "1504 / 1508",
        imageSize: { width: 1504, height: 1508 },
        brief: "Velozity is a virtual office where teams chat, join calls and work with AI agents on shared tasks.",
        href: "case-studies/velozity/",
      }),
    ],
  },
  {
    id: "website",
    name: "Website Design &\nDevelopment",
    short: "Website",
    slots: websiteProjects.map(project => slot(project.cardHeights, {
      title: project.title,
      brief: project.brief,
      image: websiteCardRatios[project.slug] ? `assets/project-cards/${project.slug}.png` : `websites/media/${project.slug}.webp`,
      frameAspectRatio: websiteCardRatios[project.slug],
      href: `websites/?project=${project.slug}`,
    })),
  },
  {
    id: "branding",
    name: "Branding &\nVisual Design",
    short: "Branding",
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
    slots: [slot([346, 200, 360]), slot([346, 200, 360]), slot([346, 200, 360])],
  },
];
