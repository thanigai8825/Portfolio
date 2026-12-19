const tour = document.querySelector("#tour-video");
for (const chapter of document.querySelectorAll(".tour-chapters button")) {
  chapter.addEventListener("click", () => {
    tour.currentTime = Number(chapter.dataset.time);
    tour.play();
  });
}

if (tour && document.body.classList.contains("rootally")) {
  const buttons = [...document.querySelectorAll(".tour-chapters button")];
  function syncChapter() {
    const active = buttons.findLast(button => Number(button.dataset.time) <= tour.currentTime);
    for (const button of buttons) button.setAttribute("aria-pressed", String(button === active));
  }
  syncChapter();
  tour.addEventListener("timeupdate", syncChapter);
  tour.addEventListener("seeking", syncChapter);

  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  function syncControls() {
    tour.controls = !hover.matches || tour.matches(":hover, :focus-within");
  }
  for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) {
    tour.addEventListener(event, syncControls);
  }
  hover.addEventListener("change", syncControls);
  syncControls();

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.5) {
      if (!document.hidden && !reducedMotion.matches && !tour.ended) tour.play().catch(() => {});
    } else {
      tour.pause();
    }
  }, { threshold: 0.5 });
  observer.observe(tour);
}

for (const group of document.querySelectorAll(".choices")) {
  const choices = group.querySelectorAll("button");
  for (const button of choices) {
    button.addEventListener("click", () => {
      for (const choice of choices) {
        const selected = choice === button;
        choice.setAttribute("aria-pressed", String(selected));
        document.getElementById(choice.getAttribute("aria-controls")).hidden = !selected;
      }
    });
  }
}

const links = [...document.querySelectorAll(".story aside nav a")];
const chapters = links.map(link => document.querySelector(link.hash));
function highlightChapter() {
  const current = chapters.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .35);
  links.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", highlightChapter, { passive: true });
window.addEventListener("resize", highlightChapter);
highlightChapter();
