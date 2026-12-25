// BAQASH product.js

// Menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
    menuBtn.classList.toggle("open");
    document.body.classList.toggle("menu-open");
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuBtn.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });
}

// Countdown to Season Two
// 19 February 2027, Mombasa, Kenya
// Change the time below once the start time is confirmed
const targetDate = new Date("2027-02-19T08:00:00+03:00").getTime();

function pad(num) {
  return String(num).padStart(2, "0");
}

function updateCountdown() {
  const d = document.getElementById("d");
  const h = document.getElementById("h");
  const m = document.getElementById("m");
  const s = document.getElementById("s");

  if (!d || !h || !m || !s) return;

  const now = Date.now();
  const diff = targetDate - now;

  if (diff <= 0) {
    d.textContent = "00";
    h.textContent = "00";
    m.textContent = "00";
    s.textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  d.textContent = pad(days);
  h.textContent = pad(hours);
  m.textContent = pad(mins);
  s.textContent = pad(secs);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Four Pillars bars
const bars = document.querySelectorAll(".bar");

function setActiveBar(activeBar) {
  bars.forEach(bar => bar.classList.remove("active"));
  activeBar.classList.add("active");
}

bars.forEach(bar => {
  bar.addEventListener("mouseenter", () => setActiveBar(bar));
  bar.addEventListener("click", () => setActiveBar(bar));
  bar.addEventListener("focus", () => setActiveBar(bar));
});

// Partner form to WhatsApp
const partnerForm = document.getElementById("partnerForm");

if (partnerForm) {
  partnerForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("pName").value.trim();
    const email = document.getElementById("pEmail").value.trim();
    const phone = document.getElementById("pPhone").value.trim();
    const type = document.getElementById("pType").value;
    const msg = document.getElementById("pMsg").value.trim();

    const text =
`Hi BAQASH, I want to partner for Season Two.

Name: ${name}
Email: ${email || "Not provided"}
Phone: ${phone}
Partnership: ${type}
Message: ${msg || "No message"}`;

    const url = "https://wa.me/254795155158?text=" + encodeURIComponent(text);
    window.open(url, "_blank");
  });
}

// Newsletter form to WhatsApp
const newsForm = document.getElementById("newsForm");

if (newsForm) {
  newsForm.addEventListener("submit", e => {
    e.preventDefault();

    const email = newsForm.querySelector("input").value.trim();
    const text = `Hi BAQASH, please add me to the newsletter list. My email is: ${email}`;
    const url = "https://wa.me/254795155158?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
    newsForm.reset();
  });
}

// Smooth scroll for same page links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Reveal on scroll
const revealItems = document.querySelectorAll(
  "section, .card, .progression div, .about-grid, .gather-grid"
);

revealItems.forEach(item => item.classList.add("reveal"));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(item => observer.observe(item));