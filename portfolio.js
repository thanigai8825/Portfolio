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
  if (item.wordmark) {
    box.classList.add('website-preview');
    box.append(el('span', 'website-label', item.label), el('strong', 'website-wordmark', item.wordmark), el('span', 'website-action', 'Visit website ↗'));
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
    filterScroller.scrollBy({ left: offset, behavior: reduceMotion.matches ? "instant" : "smooth" });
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

