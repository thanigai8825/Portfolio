// Selected product and website projects.
function slot(h, extra) {
  return { h, ...extra };
}
const library = [
  {
    id: "product",
    name: "Product &\nUI/UX Design",
    short: "Product",
    slots: [
      slot([420, 346, 320], {
        title: "Rootally AI",
        image: "assets/rootally-thumbnail.png?v=iphone-wide",
        alt: "Allycare’s health assessment dashboard on a phone",
        frameAspectRatio: "2262 / 1260",
        imageSize: { width: 1508, height: 840 },
        brief: "Rootally AI makes Allycare, an app that uses your phone’s camera to assess mobility and track progress over time.",
        href: "case-studies/rootally/",
      }),
      slot([420, 346, 320], {
        title: "Velozity",
        image: "case-studies/velozity/media/thumbnail.webp",
        alt: "The Velozity workspace with a drop-in call highlighted",
        frameAspectRatio: "2262 / 1260",
        imageSize: { width: 1178, height: 656 },
        brief: "Velozity is a virtual office where teams chat, join calls and work with AI agents on shared tasks.",
        href: "case-studies/velozity/",
      }),
    ],
  },
  {
    id: "website",
    name: "Website Design &\nDevelopment",
    short: "Website",
    slots: [
      slot([240, 240, 200], { title: "Rootally AI", brief: "End-to-end website design and Framer development for an AI-powered health and wellness platform.", href: "https://rootally.com/", websitePreview: true, domain: "rootally.com", previewLabel: "AI-powered health & wellness", artwork: "assets/rootally-thumbnail.png", frameAspectRatio: "16 / 10" }),
      slot([240, 240, 200], { title: "Guiding Elephant", brief: "A website for a business advisory and infrastructure brand, bringing its services and positioning into a clear online experience.", href: "https://guidingelephant1.framer.website/", websitePreview: true, domain: "guidingelephant1.framer.website", previewLabel: "Business advisory & infrastructure", frameAspectRatio: "16 / 10" }),
      slot([240, 240, 200], { title: "Velozity", brief: "Website for a virtual office platform where teams collaborate through chat, calls and AI agents.", href: "https://velozity.ai/", websitePreview: true, domain: "velozity.ai", previewLabel: "Virtual office for teams", artwork: "case-studies/velozity/media/thumbnail.webp", frameAspectRatio: "16 / 10" }),
      slot([240, 240, 200], { title: "Zyflow", brief: "A SaaS website and dashboard design project built in Framer.", href: "https://zyflow.framer.website/", websitePreview: true, domain: "zyflow.framer.website", previewLabel: "SaaS website & dashboard", frameAspectRatio: "16 / 10" }),
    ],
  },
];
