const impression = document.querySelector(".impression");
const fineMotion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
impression.addEventListener("pointermove", (event) => {
  if (!fineMotion.matches) return;
  const bounds = impression.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  impression.style.setProperty("--offset-x", x * 28 + "px");
  impression.style.setProperty("--offset-y", y * 18 + "px");
});
impression.addEventListener("pointerleave", () => {
  impression.style.removeProperty("--offset-x");
  impression.style.removeProperty("--offset-y");
});