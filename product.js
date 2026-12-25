// BAQASH product.js

const SHEET_URL = "https://script.google.com/macros/s/AKfycbwf4DWtIlqnHsyPwHhS036pfpJ_NmByJRCiu90jm4xFMRzgvjwwGTTv60Jw9C9PKnKU/exec";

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

// Registration wall, connected to Google Sheets
// Everyone sees the same list, it does not disappear on refresh
function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
}

function renderRegistrations(list) {
  const wall = document.getElementById("expectWall");
  const count = document.getElementById("regCount");
  const totalPeople = list.reduce((sum, r) => sum + (Number(r.team) || 1), 0);

  if (count) {
    count.textContent = list.length
      ? totalPeople + (totalPeople === 1 ? " person has" : " people have") + " registered. Registration is open."
      : "Registration is open. Be the first to register.";
  }

  if (wall) {
    // Rolling box: fixed height, scrolls inside so 100+ comments do not stretch the page
    wall.style.maxHeight = "520px";
    wall.style.overflowY = "auto";
    wall.style.paddingRight = "6px";
    wall.style.marginTop = "30px";

    wall.innerHTML = list.length ? list.map(r => `
      <div class="card">
        <h4>${escapeHtml(r.name)} has registered</h4>
        <p>${escapeHtml(r.from || "")}${Number(r.team) > 1 ? " • Team of " + escapeHtml(r.team) : ""}</p>
        ${(r.expect || r.expectation) ? `<p style="margin-top:10px;color:#e6c887">"${escapeHtml(r.expect || r.expectation)}"</p>` : ""}
      </div>
    `).join("") : `
      <div class="card">
        <p>No registrations yet. Your expectation will appear here.</p>
      </div>`;
  }
}

function loadRegistrations() {
  renderRegistrations([]);
  const callbackName = "baqashCallback" + Date.now();
  const script = document.createElement("script");

  const timer = setTimeout(() => {
    const wall = document.getElementById("expectWall");
    if (wall) wall.innerHTML = `<div class="card"><p>Loading registrations timed out. Please refresh.</p></div>`;
    cleanup();
  }, 10000);

  function cleanup() {
    clearTimeout(timer);
    delete window[callbackName];
    script.remove();
  }

  window[callbackName] = function(data) {
    renderRegistrations(Array.isArray(data) ? data : []);
    cleanup();
  };

  script.onerror = function() {
    const wall = document.getElementById("expectWall");
    if (wall) wall.innerHTML = `<div class="card"><p>Loading registrations failed. Please refresh.</p></div>`;
    cleanup();
  };

  script.src = SHEET_URL + "?callback=" + callbackName + "&t=" + Date.now();
  document.body.appendChild(script);
}

loadRegistrations();

// Registration form, used on register.html
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async e => {
    e.preventDefault();

    const entry = {
      name: document.getElementById("rName").value.trim(),
      phone: document.getElementById("rPhone").value.trim(),
      from: document.getElementById("rFrom").value.trim(),
      team: Number(document.getElementById("rTeam").value) || 1,
      expect: document.getElementById("rExpect").value.trim()
    };

    const btn = registerForm.querySelector("button[type=submit]");
    const done = document.getElementById("regDone");
    if (btn) { btn.disabled = true; btn.textContent = "Registering..."; }

    try {
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(entry)
      });

      registerForm.reset();
      document.getElementById("rTeam").value = 1;

      if (done) {
        done.textContent = entry.name + ", you have registered. See you in Mombasa.";
        done.removeAttribute("hidden");
      }

      setTimeout(loadRegistrations, 1500);
      setTimeout(loadRegistrations, 4000);
      document.getElementById("expectWall")?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      if (done) {
        done.textContent = "Network problem. Please try again.";
        done.removeAttribute("hidden");
      }
    }

    if (btn) { btn.disabled = false; btn.textContent = "Register Me"; }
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
