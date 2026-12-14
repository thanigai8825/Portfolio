const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const showreel = $(".hero video");
if (showreel) {
  showreel.muted = true;
  showreel.play().catch(() => {
    showreel.controls = true;
  });
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function setHeights(node, h) {
  node.style.setProperty("--h-d", h[0]);
  node.style.setProperty("--h-t", h[1]);
  node.style.setProperty("--h-m", h[2]);
}

function frame(item) {
  const box = el("div", "frame");
  if (item.frameAspectRatio) {
    box.style.height = "auto";
    box.style.aspectRatio = item.frameAspectRatio;
  } else {
    setHeights(box, item.h);
  }
  if (item.websitePreview) {
    box.classList.add("website-browser");
    const top = el("div", "website-browser-top");
    const dots = el("span", "website-browser-dots", "● ● ●");
    dots.setAttribute("aria-hidden", "true");
    top.append(dots, el("span", "website-domain", item.domain));
    const page = el("div", "website-browser-page");
    const copy = el("div", "website-browser-copy");
    copy.append(el("span", "website-browser-kicker", "Website project"), el("strong", "website-browser-name", item.title), el("span", "website-browser-desc", item.previewLabel), el("span", "website-browser-link", "Visit website ↗"));
    page.append(copy);
    if (item.artwork) {
      const art = el("img", "website-browser-art");
      art.src = item.artwork;
      art.alt = item.title + " product project artwork";
      art.loading = "lazy";
      page.append(art);
      page.classList.add("has-art");
    }
    box.append(top, page);
  }
  if (item.image) {
    const img = el("img");
    img.src = item.image;
    img.alt = item.alt || "";
    if (item.imageSize) {
      img.width = item.imageSize.width;
      img.height = item.imageSize.height;
      img.style.objectFit = "contain";
    }
    img.loading = "lazy";
    img.decoding = "async";
    box.append(img);
  }
  return box;
}

function card(item) {
  const node = el(item.href ? "a" : "article", "card" + (item.imageOnly ? " card-image-only" : ""));
  if (item.href) {
    node.href = item.href;
    if (item.href.startsWith('https://')) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
  }
  node.append(frame(item));
  if (!item.imageOnly) {
    node.append(el("h3", "card-title", item.title));
    if (item.brief) node.append(el("p", "card-brief", item.brief));
  }
  return node;
}

// Sections
const projects = $("#projects");
library.forEach((group) => {
  const section = el("section", `category category-${group.id}`);
  section.id = group.id;
  section.dataset.category = group.id;
  const head = el("div", "category-head");
  head.append(el("h2", "category-title", group.name));
  section.append(head);
  if (group.feature) {
    const feature = frame(group.feature);
    feature.classList.add("feature");
    section.append(feature);
  }
  const grid = el("div", "grid");
  group.slots.forEach((item) => grid.append(card(item)));
  section.append(grid);
  projects.append(section);
});

// Filters jump to a category; the pill of the category in view stays active.
const filters = $(".filters");
const bar = $(".work-bar");
const filterScroller = $(".library-head");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let manualUntil = 0;
let activeFilter = library[0].id;

function barTop() {
  return parseFloat(getComputedStyle(bar).top) || 0;
}

library.forEach((group, index) => {
  const btn = el("button", "filter");
  btn.type = "button";
  btn.dataset.filter = group.id;
  btn.setAttribute("aria-pressed", String(index === 0));
  btn.insertAdjacentHTML(
    "beforeend",
    '<img src="assets/filter-folder.svg" width="20" height="20" alt="" aria-hidden="true">'
  );
  btn.append(el("span", null, group.short));
  btn.addEventListener("click", () => {
    setActiveFilter(group.id);
    const section = document.getElementById(group.id);
    const top = section.getBoundingClientRect().top + window.scrollY - barTop() - bar.offsetHeight + 1;
    // Ignore scroll-driven updates while the page travels to this section.
    manualUntil = performance.now() + 1200;
    window.scrollTo({ top, behavior: reduceMotion.matches ? "auto" : "smooth" });
  });
  filters.append(btn);
});

function setActiveFilter(id) {
  $$(".filter", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
  if (id === activeFilter) return;
  activeFilter = id;
  const selected = $(`.filter[data-filter="${id}"]`, filters);
  const viewport = filterScroller.getBoundingClientRect();
  const item = selected.getBoundingClientRect();
  const offset = item.left < viewport.left
    ? item.left - viewport.left
    : item.right > viewport.right
      ? item.right - viewport.right
      : 0;
  if (offset) {
    filterScroller.scrollBy({ left: offset, behavior: reduceMotion.matches ? "auto" : "smooth" });
  }
}

function syncActiveFilter() {
  bar.classList.toggle("is-stuck", bar.getBoundingClientRect().top <= 0);
  if (performance.now() < manualUntil) return;
  const line = bar.getBoundingClientRect().bottom + 1;
  let current = library[0].id;
  $$(".category", projects).forEach((section) => {
    if (section.getBoundingClientRect().top <= line) current = section.id;
  });
  setActiveFilter(current);
}
window.addEventListener("scroll", syncActiveFilter, { passive: true });
window.addEventListener("resize", syncActiveFilter);
syncActiveFilter();

// Services panel: each service has a title and a one-line description.
const services = [
  { title: "Product & UI/UX Design", text: "Web and mobile experiences, from research to high-fidelity design." },
  { title: "UX Writing & Content Design", text: "Onboarding, microcopy, user guidance and clear interface messaging." },
  { title: "Design Systems", text: "Consistent components, typography and reusable patterns." },
  { title: "Website Design & Development", text: "Responsive websites and Framer builds." },
];
const serviceList = $(".service-list");
services.forEach((service) => {
  const item = el("li", "service");
  item.append(el("h3", null, service.title), el("p", null, service.text));
  serviceList.append(item);
});

// Testimonials shortened with approval, as confirmed by the portfolio owner.
const reviews = [
  { name: "Rahul", role: "Product Designer, Velozity", initials: "R", text: "Thanigai thinks beyond the visuals, considers edge cases, and makes complex flows easier for users to understand." },
  { name: "Danish", role: "Co-founder, Rootally AI", initials: "D", text: "Thanigai turns complex business and healthcare information into compelling pitch decks and clear corporate reports." },
  { name: "Amit Jindal", role: "Founder, Rootally AI", initials: "AJ", text: "Thanigai brings ownership and creativity, translating business objectives into meaningful design solutions." },
];
const reviewTrack = $(".review-track");
const reviewDots = $(".review-dots");
const reviewPrev = $(".review-prev");
const reviewNext = $(".review-next");
let reviewIndex = 0;
let reviewTimer;
reviews.forEach((review) => {
  const slide = el("div", "review-slide");
  const byline = el("div", "byline");
  const avatar = el("span", "review-avatar review-avatar-placeholder", review.initials);
  avatar.setAttribute("aria-hidden", "true");
  const person = el("div");
  person.append(el("h3", "review-name", review.name), el("p", "review-role", review.role));
  byline.append(avatar, person);
  if (review.text) slide.append(el("blockquote", "review-text", "“" + review.text + "”"));
  else slide.append(el("p", "review-text", "Professional collaborator"));
  slide.append(byline);
  reviewTrack.append(slide);
  reviewDots.append(el("i"));
});
function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  reviewTrack.style.transform = `translateX(-${reviewIndex * 100}%)`;
  $$(".review-slide", reviewTrack).forEach((slide, i) => slide.setAttribute("aria-hidden", String(i !== reviewIndex)));
  $$("i", reviewDots).forEach((dot, i) => dot.classList.toggle("is-active", i === reviewIndex));
}
function updateReviewAutoplay() {
  clearInterval(reviewTimer);
  const menuButton = $(".menu-toggle");
  const menuVisible = getComputedStyle(menuButton).display !== "none";
  if (document.hidden || $("#tab-reviews").getAttribute("aria-selected") !== "true" || (menuVisible && menuButton.getAttribute("aria-expanded") !== "true")) return;
  // Manual navigation keeps profiles readable and avoids unsolicited motion.
}
function moveReview(step) {
  showReview(reviewIndex + step);
  updateReviewAutoplay();
}
reviewPrev.addEventListener("click", () => moveReview(-1));
reviewNext.addEventListener("click", () => moveReview(1));
document.addEventListener("visibilitychange", updateReviewAutoplay);
showReview(0);

// Profile tabs
const tabs = $$('[role="tab"]');
const indicator = $(".tab-indicator");
let indicatorReady = false;

// Slides the white pill under the selected tab. `animate: false` snaps it into place.
function moveIndicator(animate = true) {
  const active = tabs.find((tab) => tab.getAttribute("aria-selected") === "true");
  if (!active || !active.offsetWidth) return;
  if (!animate || !indicatorReady) {
    indicator.style.transition = "none";
  }
  indicator.style.width = active.offsetWidth + "px";
  indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  if (!indicatorReady) {
    void indicator.offsetWidth; // apply the snap before the animation returns
    indicator.style.transition = "";
    indicatorReady = true;
  } else if (!animate) {
    void indicator.offsetWidth;
    indicator.style.transition = "";
  }
}

function selectTab(active, focus = false) {
  tabs.forEach((tab) => {
    const on = tab === active;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
  });
  moveIndicator();
  updateReviewAutoplay();
  if (focus) active.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    selectTab(tabs[(index + step + tabs.length) % tabs.length], true);
  });
});

// Menu (tablet and phone): shows the profile tabs that sit in the rail on desktop.
const menu = $(".menu-toggle");
const details = $("#profile-details");
const rail = $(".rail");
let savedScrollY = 0;
function setMenu(open) {
  const wasOpen = menu.getAttribute("aria-expanded") === "true";
  if (open === wasOpen) return;
  menu.setAttribute("aria-expanded", String(open));
  details.classList.toggle("is-open", open);
  rail.classList.toggle("is-menu-open", open);
  if (open) {
    savedScrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.width = "100%";
    moveIndicator(false);
  } else {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, savedScrollY);
    syncActiveFilter();
  }
  updateReviewAutoplay();
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

// "About Me" in the footer opens the About tab.
$("[data-about]").addEventListener("click", (event) => {
  event.preventDefault();
  selectTab($("#tab-about"));
  if (getComputedStyle(menu).display !== "none") setMenu(true);
  $("#tab-about").focus({preventScroll:true});
});

// Keep the pill aligned when the layout or fonts change.
window.addEventListener("resize", () => {
  if (window.innerWidth >= 1100) setMenu(false);
  moveIndicator(false);
});
document.fonts?.ready.then(() => moveIndicator(false));
moveIndicator(false);
