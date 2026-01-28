// Highlight menu item theo URL
(function setActiveNav() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
})();

// Toggle menu mobile
(function mobileMenu() {
  const btn = document.querySelector("#btnMenu");
  const menu = document.querySelector(".menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
})();

// Demo filter nhanh cho trang tin tức (nếu có)
(function newsFilter() {
  const input = document.querySelector("#newsSearch");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    document.querySelectorAll(".news-item").forEach((card) => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(q) ? "" : "none";
    });
  });
})();
