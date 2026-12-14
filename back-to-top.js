// Case study pages: "Back to top" appears after scrolling; once used, it turns into "Back to work".
const toTop = document.createElement('a');
toTop.className = 'back-to-top';
// added outside <body> so the page slide-in animation can't move it
document.documentElement.appendChild(toTop);

let usedBackToTop = false;

function updateToTop() {
  const scrolled = window.scrollY > 200;
  toTop.textContent = scrolled || !usedBackToTop ? 'Back to top ↑' : '← Back to work';
  toTop.href = scrolled || !usedBackToTop ? '#' : 'work.html';
  toTop.classList.toggle('is-visible', scrolled || usedBackToTop);
}

toTop.addEventListener('click', (event) => {
  if (toTop.getAttribute('href') !== '#') return; // "Back to work" behaves as a normal link
  event.preventDefault();
  usedBackToTop = true;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
});

window.addEventListener('scroll', updateToTop, { passive: true });
updateToTop();
