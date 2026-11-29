const showcase = document.querySelector(".showcase");
const stage = document.querySelector(".stage");
const cases = document.querySelectorAll(".case");

// one screen of scrolling for each case study
showcase.style.setProperty("--count", cases.length);
showcase.classList.add("is-active");

// how far you can scroll while the stage stays in place
const scrollDistance = () => showcase.offsetHeight - window.innerHeight;

function showCurrent() {
  const scrolled = -showcase.getBoundingClientRect().top;
  const progress = Math.min(Math.max(scrolled / scrollDistance(), 0), 1);
  const position = progress * (cases.length - 1); // 0.5 = halfway to the second

  cases.forEach((item, i) => {
    const offset = i - position; // 0 = centre, 1 = below, -1 = above
    item.style.setProperty("--offset", offset);
    item.style.setProperty("--distance", Math.min(Math.abs(offset), 1));
    item.classList.toggle("is-current", i === Math.round(position));
    item.classList.toggle("is-current", i === Math.round(position));
    item.classList.toggle("is-past", i < Math.round(position));
  });
}

// keyboard users: tabbing to a hidden case study scrolls it into view
cases.forEach((item, i) => {
  item.addEventListener("focusin", () => {
    const isSticky = getComputedStyle(stage).position === "sticky";
    if (!isSticky || item.classList.contains("is-current")) return;
    const start = showcase.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + (scrollDistance() * i) / (cases.length - 1) });
  });
});

window.addEventListener("scroll", showCurrent, { passive: true });
window.addEventListener("resize", showCurrent);
showCurrent();