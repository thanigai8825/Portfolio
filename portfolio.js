const $ = (selector) => document.querySelector(selector);
const number = (value) => String(value).padStart(2, "0");
const entries = library.flatMap((group, index) =>
  group.projects.map((project) => ({ ...project, group, shelf: index + 1 })),
);
let selected = "All work";
let current;
let opener;
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function visible() {
  return selected === "All work"
    ? entries
    : entries.filter((p) => p.group.short === selected);
}
function plate(project, asset, full = false) {
  const frame = el("span", "plate");
  const aspect = asset?.aspect || project.aspect;
  frame.classList.toggle("portrait-format", aspect === "portrait");
  frame.classList.toggle(
    "wide-format",
    aspect === "wide" || (project.layout === "wide" && aspect !== "portrait"),
  );
  if (!asset?.src) {
    frame.setAttribute("aria-hidden", "true");
    return frame;
  }
  frame.classList.add("has-media");
  if (asset.type === "video") {
    const video = el("video");
    video.preload = "metadata";
    video.playsInline = true;
    video.controls = full;
    if (asset.poster) video.poster = asset.poster;
    video.src = asset.src;
    video.setAttribute("aria-label", asset.alt || "Project video");
    if (asset.captions) {
      const track = el("track");
      Object.assign(track, {
        kind: "captions",
        label: "English",
        srclang: "en",
        src: asset.captions,
        default: true,
      });
      video.append(track);
    }
    frame.append(video);
  } else {
    const img = el("img");
    Object.assign(img, {
      src: asset.src,
      alt: asset.alt || "",
      loading: "lazy",
      decoding: "async",
    });
    frame.append(img);
  }
  return frame;
}
function title(p) {
  return p.title || "Project " + number(p.number);
}
const detail = $("#detail");
function openProject(p) {
  current = p;
  const info = el("div", "detail-info");
  const name = el("h2", "", title(p));
  name.id = "detail-title";
  info.append(
    el(
      "p",
      "detail-label",
      p.group.name + " / " + p.group.code + "–" + number(p.number),
    ),
    name,
  );
  if (p.brief) info.append(el("p", "project-brief", p.brief));
  const notes = el("dl");
  const fields = [
    ["context", "Business context"],
    ["opportunity", "Opportunity"],
    ["contribution", "My contribution"],
    ["approach", "Design approach"],
    ["execution", "Final execution"],
    ["impact", "Business impact"],
  ];
  for (const [key, label] of fields)
    if (p[key]) notes.append(el("dt", "", label), el("dd", "", p[key]));
  if (notes.children.length) info.append(notes);
  const gallery = el("div", "detail-gallery");
  gallery.style.setProperty("--tile", p.group.color);
  for (const asset of p.media.length ? p.media : [null])
    gallery.append(plate(p, asset, true));
  $("#detail-body").replaceChildren(info, gallery);
  if (!detail.open) {
    detail.showModal();
    $(".close").focus();
  }
  detail.scrollTop = 0;
}
function render() {
  const projects = $("#projects");
  const fragment = document.createDocumentFragment();
  for (const group of library) {
    if (selected !== "All work" && selected !== group.short) continue;
    const section = el("section", "group");
    section.dataset.category = group.short;
    section.style.setProperty("--tile", group.color);
    section.classList.add("group-" + group.short.toLowerCase());
    const head = el("div", "group-head");
    head.append(
      el("h3", "", group.name),
      el("p", "group-summary", group.workSummary),
    );
    const cards = el("div", "cards");
    for (const p of entries.filter((project) => project.group === group)) {
      const card = el("button", "card");
      card.type = "button";
      card.classList.toggle("wide", p.layout === "wide");
      card.classList.toggle("feature", p.feature === true);
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute(
        "aria-label",
        "Open " + p.group.short + " · " + title(p),
      );
      const foot = el("span", "card-foot");
      const label = el("span");
      label.append(
        el("span", "code", p.group.code + "–" + number(p.number)),
        el("span", "card-title", title(p)),
      );
      const arrow = el("span", "arrow");
      arrow.setAttribute("aria-hidden", "true");
      foot.append(label, arrow);
      if (p.brief) label.append(el("span", "card-brief", p.brief));
      foot.classList.toggle("sr", p.feature === true);
      card.append(plate(p, p.media[0]), foot);
      
      if (p.brief) card.setAttribute("aria-description", p.brief.replace(/\s+/g, " "));
      card.addEventListener("click", () => {
        opener = card;
        openProject(p);
      });
      cards.append(card);
    }
    section.append(head, cards);
    fragment.append(section);
  }
  projects.replaceChildren(fragment);
  for (const button of $(".filters").children)
    button.setAttribute(
      "aria-pressed",
      String(button.textContent === selected),
    );
  syncWorkHighlight();
  $("#result-count").textContent = visible().length + " project slots shown";
}
const workNav = $(".work-nav");
const filterBar = $(".filters");
const workGroups = $("#projects").children;
const stackedProfile = matchMedia("(width < 1200px)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const bottomWorkNav = $(".bottom-work-nav");
const bottomWorkToggle = $(".bottom-work-toggle");
const bottomWorkOptions = $("#bottom-work-options");

function setBottomWorkOpen(open) {
  bottomWorkToggle.setAttribute("aria-expanded", String(open));
  bottomWorkOptions.hidden = !open;
}

bottomWorkToggle.addEventListener("click", () => {
  setBottomWorkOpen(bottomWorkOptions.hidden);
});
document.addEventListener("click", (event) => {
  if (!bottomWorkOptions.hidden && !bottomWorkNav.contains(event.target)) {
    setBottomWorkOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !bottomWorkOptions.hidden) {
    setBottomWorkOpen(false);
    bottomWorkToggle.focus();
  }
});

function syncWorkHighlight() {
  let active = selected;
  if (stackedProfile.matches) {
    active = library[0].short;
    let mostVisible = 0;
    for (const group of workGroups) {
      const { top, bottom } = group.getBoundingClientRect();
      const visibleHeight = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
      if (visibleHeight > mostVisible) {
        active = group.dataset.category;
        mostVisible = visibleHeight;
      } else if (mostVisible === 0 && bottom <= 0) {
        active = group.dataset.category;
      }
    }
  } else if (selected === "All work") {
    const threshold = workNav.getBoundingClientRect().bottom;
    for (const group of workGroups) {
      if (group.getBoundingClientRect().top > threshold + 0.5) break;
      active = group.dataset.category;
    }
  }
  const buttons = stackedProfile.matches ? bottomWorkOptions.children : filterBar.children;
  for (const button of buttons) {
    if (button.textContent === active) {
      if (!button.hasAttribute("aria-current")) button.setAttribute("aria-current", "location");
    } else if (button.hasAttribute("aria-current")) {
      button.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("scroll", syncWorkHighlight, { passive: true });
window.addEventListener("pageshow", syncWorkHighlight);
window.addEventListener("resize", syncWorkHighlight);
new ResizeObserver(() => {
  workNav.parentElement.style.setProperty("--work-nav-height", workNav.offsetHeight + "px");
  syncWorkHighlight();
}).observe(workNav);
for (const label of ["All work", ...library.map((g) => g.short)]) {
  const btn = el("button", "", label);
  btn.addEventListener("click", () => {
    if (window.scrollY > 0) window.scrollTo({top: 0, behavior: "instant"});
    selected = label;
    render();
    const reel = $("#showreel");
    if (label === "All work") {
      reel.play().catch(() => {}); // The browser can restrict autoplay.
    } else {
      reel.pause();
    }
  });
  filterBar.append(btn);
}
for (const { short: label } of library) {
  const option = el("button", "", label);
  option.type = "button";
  option.addEventListener("click", () => {
    const section = Array.from(workGroups).find((group) => group.dataset.category === label);
    setBottomWorkOpen(false);
    const heading = section.querySelector("h3");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth" });
  });
  bottomWorkOptions.append(option);
}


document.querySelectorAll("[data-view]").forEach((btn) =>
  btn.addEventListener("click", () => {
    $("#projects").classList.toggle("list", btn.dataset.view === "list");
    document
      .querySelectorAll("[data-view]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  }),
);
$(".close").addEventListener("click", () => detail.close());
detail.addEventListener("close", () => {
  $("#detail-body").replaceChildren();
  opener?.focus({ preventScroll: true });
});
detail.addEventListener("click", (e) => {
  const box = detail.getBoundingClientRect();
  if (
    e.target === detail &&
    (e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom)
  )
    detail.close();
});
function step(direction) {
  const list = visible();
  openProject(
    list[(list.indexOf(current) + direction + list.length) % list.length],
  );
}
$("#previous").addEventListener("click", () => step(-1));
$("#next").addEventListener("click", () => step(1));
render();

for (const group of services) {
  const item = el("details");
  item.style.setProperty("--tile", group.color);
  item.append(
    el("summary", "", group.name),
    el("p", "", group.summary),
  );
  $("#capabilities").append(item);
}
if (profile.portrait) {
  const image = el("img");
  image.alt = "Thanigaivel V";
  image.src = profile.portrait;
  $("#portrait").removeAttribute("aria-hidden");
  $("#portrait").replaceChildren(image);
}
for (const quote of profile.testimonials) {
  if (!quote.text || !quote.attribution) continue;
  const block = el("blockquote", "", quote.text);
  block.append(el("cite", "", quote.attribution));
  $("#quotes").append(block);
  $("#testimonials").hidden = false;
}

const socialLinks = $(".profile-links");
function placeSocialLinks() {
  const row = stackedProfile.matches ? $(".profile-contact-row") : $(".profile-foot");
  row.append(socialLinks);
}
placeSocialLinks();
stackedProfile.addEventListener("change", () => {
  placeSocialLinks();
  setBottomWorkOpen(false);
  syncWorkHighlight();
  if (stackedProfile.matches && selected !== "All work") {
    selected = "All work";
    render();
    $("#showreel").play().catch(() => {});
  }
});

for (const group of services) {
  const service = el("div", "profile-row");
  service.append(el("h3", "", group.name), el("p", "", group.summary));
  $("#panel-services").append(service);
}
const profileTabs = Array.from(document.querySelectorAll(".profile-tabs button"));
function selectProfileTab(active) {
  for (const tab of profileTabs) {
    const selected = tab === active;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}
profileTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectProfileTab(tab));
  tab.addEventListener("keydown", (event) => {
    const count = profileTabs.length;
    const target = {ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count, Home: 0, End: count - 1}[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectProfileTab(profileTabs[target]);
    profileTabs[target].focus();
  });
});
const observer = new IntersectionObserver((items) => {
  for (const item of items)
    if (item.isIntersecting) {
      item.target.classList.add("revealed");
      observer.unobserve(item.target);
    }
});
document
  .querySelectorAll(".editorial")
  .forEach((section) => observer.observe(section));
