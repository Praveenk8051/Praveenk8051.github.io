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
