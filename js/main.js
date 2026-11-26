// Yil
document.getElementById("year").textContent = new Date().getFullYear();

// Qorong'i / yorug' rejim (brauzerda eslab qolinadi)
const root = document.documentElement;
const btn = document.getElementById("theme");
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch (e) {}
btn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

// Yozuv mashinkasi effekti
const roles = ["Talaba · Bulutli texnologiyalar", "Python va Google Colab", "Git va GitHub", "Veb-dasturlash"];
const el = document.getElementById("typed");
let r = 0, i = 0, del = false;
(function type() {
  const word = roles[r];
  el.textContent = word.slice(0, i);
  if (!del && i < word.length) i++;
  else if (del && i > 0) i--;
  else if (!del) { del = true; return setTimeout(type, 1400); }
  else { del = false; r = (r + 1) % roles.length; }
  setTimeout(type, del ? 40 : 80);
})();

// Bo'limlar ko'rinishga kelganda paydo bo'lishi
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll("section:not(.hero)").forEach((s) => { s.classList.add("reveal"); io.observe(s); });
