const tour = document.querySelector("#tour-video");
for (const chapter of document.querySelectorAll(".tour-chapters button")) {
  chapter.addEventListener("click", () => {
    tour.currentTime = Number(chapter.dataset.time);
    tour.play();
  });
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
