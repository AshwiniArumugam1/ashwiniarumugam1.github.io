// highlights the contents link for the section being read
const links = document.querySelectorAll(".toc a");
const sections = document.querySelectorAll(".hero, .content section");

function highlight() {
  let current = sections[0];

  // the last section whose top has passed a third of the way down the screen
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) {
      current = section;
    }
  });

  // the last section may be too short to get that far up
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }

  links.forEach((link) => {
    if (link.getAttribute("href") === "#" + current.id) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", highlight, { passive: true });
window.addEventListener("resize", highlight);
highlight();