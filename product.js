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
// 19 February 2027, 6PM, FEM Family Church, Mombasa
const targetDate = new Date("2027-02-19T18:00:00+03:00").getTime();

function pad(num) {
  return String(num).padStart(2, "0");
}

function updateCountdown() {
  const d = document.getElementById("d");
  const h = document.getElementById("h");
  const m = document.getElementById("m");
  const s = document.getElementById("s");
  if (!d || !h || !m || !s) return;

  const diff = targetDate - Date.now();
  if (diff <= 0) {
    d.textContent = h.textContent = m.textContent = s.textContent = "00";
    return;
  }

  d.textContent = pad(Math.floor(diff / 86400000));
  h.textContent = pad(Math.floor(diff / 3600000) % 24);
  m.textContent = pad(Math.floor(diff / 60000) % 60);
  s.textContent = pad(Math.floor(diff / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Read More, About BAQASH
const readMoreBtn = document.getElementById("readMoreBtn");
const readMore = document.getElementById("readMore");

if (readMoreBtn && readMore) {
  readMoreBtn.addEventListener("click", () => {
    const isHidden = readMore.hasAttribute("hidden");
    if (isHidden) {
      readMore.removeAttribute("hidden");
      readMoreBtn.textContent = "Read Less";
    } else {
      readMore.setAttribute("hidden", "");
      readMoreBtn.textContent = "Read More";
    }
  });
}

// Four Pillars bars
const bars = document.querySelectorAll(".bar");

function setActiveBar(activeBar) {
  bars.forEach(bar => bar.classList.remove("active"));
  activeBar.classList.add("active");
}

bars.forEach(bar => {
  bar.addEventListener("mouseenter", () => setActiveBar(bar));
  bar.addEventListener("click", () => setActiveBar(bar));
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
    const amountEl = document.getElementById("pAmount");
    const amount = amountEl ? amountEl.value.trim() : "";
    const msg = document.getElementById("pMsg").value.trim();

    const text =
`Hi BAQASH, I want to partner for Season Two.

Name: ${name}
Email: ${email || "Not provided"}
Phone: ${phone}
Partnership: ${type}
Amount: ${amount ? "KSh " + amount : "To be confirmed"}
Message: ${msg || "No message"}

Please send me payment details.`;

    window.open("https://wa.me/254795155158?text=" + encodeURIComponent(text), "_blank");
  });
}

// Registration wall
// NOTE: This version stores on the same phone/browser for testing.
// Next step is connecting it to a Google Sheet so everyone sees the same list.
function getRegistrations() {
  try { return JSON.parse(localStorage.getItem("baqashRegistrations")) || []; }
  catch { return []; }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
}

function renderRegistrations() {
  const list = getRegistrations();
  const wall = document.getElementById("expectWall");
  const count = document.getElementById("regCount");
  const totalPeople = list.reduce((sum, r) => sum + (Number(r.team) || 1), 0);

  if (count) {
    count.textContent = list.length
      ? totalPeople + (totalPeople === 1 ? " person has" : " people have") + " registered."
      : "Registration is open.";
  }

  if (wall) {
    wall.innerHTML = list.slice().reverse().map(r => `
      <div class="card">
        <h4>${escapeHtml(r.name)} has registered</h4>
        <p>${escapeHtml(r.from || "")}${r.team > 1 ? " • Team of " + escapeHtml(r.team) : ""}</p>
        ${r.expectation ? `<p style="margin-top:10px;color:#e6c887">"${escapeHtml(r.expectation)}"</p>` : ""}
      </div>
    `).join("");
  }
}

renderRegistrations();

// Registration form, used on register.html
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", e => {
    e.preventDefault();

    const entry = {
      name: document.getElementById("rName").value.trim(),
      phone: document.getElementById("rPhone").value.trim(),
      from: document.getElementById("rFrom").value.trim(),
      team: Number(document.getElementById("rTeam").value) || 1,
      expectation: document.getElementById("rExpect").value.trim(),
      date: new Date().toISOString()
    };

    const list = getRegistrations();
    list.push(entry);
    localStorage.setItem("baqashRegistrations", JSON.stringify(list));
    renderRegistrations();
    registerForm.reset();

    const done = document.getElementById("regDone");
    if (done) {
      done.textContent = entry.name + ", you have registered. See you in Mombasa.";
      done.removeAttribute("hidden");
    }
    document.getElementById("expectWall")?.scrollIntoView({ behavior: "smooth" });
  });
}

// Newsletter form to WhatsApp
const newsForm = document.getElementById("newsForm");

if (newsForm) {
  newsForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = newsForm.querySelector("input").value.trim();
    const text = `Hi BAQASH, please add me to the newsletter list. My email is: ${email}`;
    window.open("https://wa.me/254795155158?text=" + encodeURIComponent(text), "_blank");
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
