const root = document.documentElement;
try {
  root.classList.toggle("light", localStorage.getItem("theme") === "light");
} catch {}
document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("header button");
  function updateLabel() {
    const light = root.classList.contains("light");
    button.textContent = light ? "☾" : "☼";
    button.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  }
  updateLabel();
  button.onclick = () => {
    const light = root.classList.toggle("light");
    updateLabel();
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
  };
});

document.addEventListener("DOMContentLoaded", () => {
  const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  if (!links.length) return;
  const sections = links.map(link => document.querySelector(link.hash));
  const header = document.querySelector("header");
  let current;
  function highlightSection() {
    const threshold = header.offsetHeight + 55;
    const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    const index = atEnd ? links.length - 1 :
      sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
    const active = links[Math.max(0, index)];
    if (current === active) return;
    links.forEach(link => link.removeAttribute("aria-current"));
    active.setAttribute("aria-current", "location");
    current = active;
  }
  highlightSection();
  window.addEventListener("scroll", highlightSection, { passive: true });
  window.addEventListener("resize", highlightSection);
});
