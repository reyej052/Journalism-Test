// Theme toggle
const html = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  // Load saved theme
  const savedTheme = window.localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
    themeToggle.textContent = savedTheme === "dark" ? "☾" : "☼";
  }

  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    window.localStorage.setItem("theme", next);
    themeToggle.textContent = next === "dark" ? "☾" : "☼";
  });
}

// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

// Reading progress
const progressBar = document.getElementById("read-progress-bar");

function updateProgress() {
  const scrollTop = window.scrollY || window.pageYOffset;
  const docHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) {
    progressBar.style.width = progress + "%";
  }
}

window.addEventListener("scroll", updateProgress);
window.addEventListener("resize", updateProgress);
updateProgress();

// Auto reading-time estimate based on article body
const articleBody = document.getElementById("article-body");
const readTimeEl = document.getElementById("read-time");

if (articleBody && readTimeEl) {
  const text = articleBody.innerText || articleBody.textContent || "";
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const wordsPerMinute = 220;
  const minutes = Math.max(4, Math.round(words / wordsPerMinute));
  readTimeEl.textContent = `${minutes} min read`;
}
