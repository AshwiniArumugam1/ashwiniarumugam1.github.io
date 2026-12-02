// the contents links, and the section each one points to
const links = document.querySelectorAll(".toc a");
const sections = Array.from(links, (link) => document.getElementById(link.getAttribute("href").slice(1)));

function highlightCurrent() {
  // a section becomes current once its top passes this line
  const line = window.innerHeight * 0.35;
  let current = 0;

  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  });

  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", highlightCurrent, { passive: true });
window.addEventListener("resize", highlightCurrent);
highlightCurrent();


/* ---------- Videos: play when scrolled into view ---------- */
const videos = document.querySelectorAll("video");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const videoObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio < 0.5) return; // less than half visible
        entry.target.play().catch(() => {}); // ignore if the browser blocks it
        observer.unobserve(entry.target); // start only once
      });
    },
    { threshold: 0.5 }
  );

  videos.forEach((video) => {
    video.muted = true; // browsers only autoplay muted video
    videoObserver.observe(video);
  });
}

/* ---------- Videos: custom playback speed ---------- */
document.querySelectorAll("video[data-speed]").forEach((video) => {
  const speed = Number(video.dataset.speed);
  video.defaultPlaybackRate = speed; // used when the video loads
  video.playbackRate = speed;        // used right now
});

