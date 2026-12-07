const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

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
  setHeights(box, item.h);
  if (item.image) {
    const img = el("img");
    img.src = item.image;
    img.alt = item.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    box.append(img);
  }
  return box;
}

function card(item) {
  const node = el("article", "card" + (item.imageOnly ? " card-image-only" : ""));
  node.append(frame(item));
  if (!item.imageOnly) {
    node.append(el("h3", "card-title", item.title), el("p", "card-brief", item.brief));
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
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let manualUntil = 0;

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
    const top = section.getBoundingClientRect().top + window.scrollY - bar.offsetHeight + 1;
    // Ignore scroll-driven updates while the page travels to this section.
    manualUntil = performance.now() + 1200;
    window.scrollTo({ top, behavior: reduceMotion.matches ? "auto" : "smooth" });
  });
  filters.append(btn);
});

function setActiveFilter(id) {
  $$(".filter", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
}

function syncActiveFilter() {
  bar.classList.toggle("is-stuck", bar.getBoundingClientRect().top <= 0);
  if (performance.now() < manualUntil) return;
  const line = bar.offsetHeight + 40;
  let current = library[0].id;
  $$(".category", projects).forEach((section) => {
    if (section.getBoundingClientRect().top <= line) current = section.id;
  });
  setActiveFilter(current);
}
window.addEventListener("scroll", syncActiveFilter, { passive: true });
window.addEventListener("resize", syncActiveFilter);
syncActiveFilter();
window.addEventListener("scroll", syncActiveFilter, { passive: true });

// Services panel uses the category names.
const services = $(".service-list");
library.forEach((group) => services.append(el("li", null, group.name.replace("\n", " "))));

// Profile tabs
const tabs = $$('[role="tab"]');
function selectTab(active, focus = false) {
  tabs.forEach((tab) => {
    const on = tab === active;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
  });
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
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  details.classList.toggle("is-open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

// "About Me" in the footer opens the About tab.
$("[data-about]").addEventListener("click", () => {
  selectTab($("#tab-about"));
  if (getComputedStyle(menu).display !== "none") setMenu(true);
});
