// Previous / next arrows between case studies.
// To change the order or add a case study, edit this list only.
(() => {
  const studies = [
    { href: "aiengineering.html", title: "AI Engineering Platform" },
    { href: "pxagent.html", title: "Agent - Configuration Assistant" },
    { href: "cordant.html", title: "Industrial Asset Performance & Process Optimization" },
    { href: "mlplatform.html", title: "Machine Learning Platform" },
    { href: "trueye.html", title: "Video Surveillance Platform" },
    { href: "dam.html", title: "Digital Asset Management" },
    { href: "refrigerant.html", title: "Refrigerant Leak Management" },
  ];

  const current = location.pathname.split("/").pop() || "index.html";
  const i = studies.findIndex((s) => s.href === current);
  if (i === -1) return;

  const chevron = (dir) =>
    `<svg viewBox="0 0 24 48" width="24" height="48" aria-hidden="true" focusable="false">` +
    `<path d="${dir === "prev" ? "M20 2 4 24l16 22" : "M4 2l16 22L4 46"}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const add = (dir, study) => {
    const a = document.createElement("a");
    a.className = `case-arrow case-arrow-${dir}`;
    a.href = study.href;
    a.setAttribute("aria-label", `${dir === "prev" ? "Previous" : "Next"} case study: ${study.title}`);
    a.title = study.title;
    a.innerHTML = chevron(dir);
    document.body.appendChild(a);
  };

  // no previous arrow on the first case study, no next arrow on the last
  if (i > 0) add("prev", studies[i - 1]);
  if (i < studies.length - 1) {
    add("next", studies[i + 1]);
    document.body.classList.add("has-next-arrow"); // lets the CSS keep content clear of it
  }
})();