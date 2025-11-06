// loader.js — handles header/footer loading and dark mode toggle

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const headerHTML = await fetch("../components/header.html").then(res => res.text());
    const footerHTML = await fetch("../components/footer.html").then(res => res.text());

    document.getElementById("header").innerHTML = headerHTML;
    document.getElementById("footer").innerHTML = footerHTML;

    // initialize dark mode after header is inserted
    initDarkModeToggle();
  } catch (error) {
    console.error("Error loading header/footer:", error);
  }
});

function initDarkModeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    toggleBtn.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}
