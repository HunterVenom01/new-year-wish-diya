/* ============================================================
   Bezzati Express — content config
   YAHAN SE CONTENT EDIT KAR: har station = ek roast wish.
   name = station ka naam (board pe), emoji + text = card.
   Jitne chahiye utne add/remove kar, baaki sab auto adjust.
   ============================================================ */
const WISHES = [
  {
    name: "BESTI JUNCTION",
    emoji: "🎫🐾",
    text: "Welcome aboard, Diya ji 🙏 Seat belt nahi hai, kyunki teri life waise bhi bina brake ke chal rahi hai 🚨😂",
  },
  {
    name: "FLASHBACK HALT · 2025",
    emoji: "📸💀",
    text: "2025 recap: resolutions 12, pure kiye 0 🫡 Gym membership ne tujhe utna hi miss kiya jitna tune apni akal ko 🏋️‍♀️🤡",
  },
  {
    name: "OVERTHINKING NAGAR",
    emoji: "🧠🌪️",
    text: "Is sheher ki mayor tu khud hai madam 🏆 'Usne seen karke reply kyu nahi kiya' — is topic pe teri PhD complete ho chuki hai 📜😭",
  },
  {
    name: "DRAMA QUEEN CHOWK",
    emoji: "👑🎭",
    text: "Netflix waale tujhse script likhwa lein toh 3 seasons nikal jayein — sirf teri ek Monday ki kahani se 🍿😂 Emmy award loading…",
  },
  {
    name: "SELFIE CENTRAL",
    emoji: "🤳✨",
    text: "147 selfies, post sirf 1 🙄 Tera camera roll khud bol raha hai 'bas kar pagli' 📱💔 Par haan... post waali photo mast thi. Ek hi sahi 😌",
  },
  {
    name: "LATE LATEEF TERMINAL",
    emoji: "⏰🐢",
    text: "'5 min mein aa rahi hu' — 2019 se sun raha hu ye jhooth 🤥 Ye train bhi teri wajah se 7 saal late chal rahi hai 🚂💨",
  },
  {
    name: "7 SAAL PURANA KABADA",
    emoji: "🫂💛",
    text: "2027 mein hum dono ke 7 saal ho jayenge saath mein 🥹 Log itne mein shaadi karke bore bhi ho jaate hai, aur maine tujhe jhela hai — bina salary ke 🏅😂",
  },
  {
    name: "SENTI POINT",
    emoji: "🥺🫶",
    text: "Okay okay, ab thoda sach ❤️ Saal bhar teri bezzati ki, par sach ye hai — tere bina ye sab ekdum phika hota. Chal aage, rona mat, kajal beh jayega 😭💧",
  },
];

/* ============================================================ */

gsap.registerPlugin(ScrollTrigger);

const STATION_GAP_VW = 110; // distance between stations, in vw
const world = document.getElementById("world");
const journey = document.getElementById("journey");
const hint = document.getElementById("journeyHint");
const vw = () => window.innerWidth / 100;

/* ---- build stations into the world ---- */
WISHES.forEach((w, i) => {
  const x = (i + 1.1) * STATION_GAP_VW;
  const el = document.createElement("div");
  el.className = "station";
  el.style.left = x + "vw";
  el.innerHTML = `
    <div class="station-card">
      <span class="emoji">${w.emoji}</span>
      <p>${w.text}</p>
    </div>
    <div class="station-sign">${w.name}</div>
    <div class="station-lamp"></div>
    <div class="station-pole"></div>`;
  world.appendChild(el);
});

const worldWidthVw = (WISHES.length + 2) * STATION_GAP_VW;
world.style.width = worldWidthVw + "vw";
journey.style.height = WISHES.length * 120 + "vh"; // scroll length: ~1.2 screens per station

/* ---- scroll-driven journey: world slides left past the train ---- */
const ride = gsap.to(world, {
  x: () => -(worldWidthVw - 100) * vw(),
  ease: "none",
  scrollTrigger: {
    trigger: journey,
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
    invalidateOnRefresh: true,
  },
});

/* parallax scenery (far layers move slower than the world) */
document.querySelectorAll(".journey .layer").forEach((layer) => {
  gsap.to(layer, {
    x: () => -(worldWidthVw - 100) * vw() * parseFloat(layer.dataset.speed),
    ease: "none",
    scrollTrigger: { trigger: journey, start: "top top", end: "bottom bottom", scrub: 1, invalidateOnRefresh: true },
  });
});

/* station cards pop in as the train reaches them */
document.querySelectorAll(".station-card").forEach((card, i) => {
  gsap.to(card, {
    opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)",
    scrollTrigger: {
      trigger: card,
      containerAnimation: ride,
      start: "left 75%",
      toggleActions: "play none none reverse",
      onEnter: () => (hint.textContent = `Station ${i + 1}/${WISHES.length} · ${WISHES[i].name}`),
      onEnterBack: () => (hint.textContent = `Station ${i + 1}/${WISHES.length} · ${WISHES[i].name}`),
    },
  });
});

/* ---- hero ticket: 3D tilt follows the pointer ---- */
const ticket = document.getElementById("ticket");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  const wrap = ticket.parentElement;
  wrap.addEventListener("mousemove", (e) => {
    const r = ticket.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
    ticket.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  wrap.addEventListener("mouseleave", () => (ticket.style.transform = ""));
}

/* hero intro: one orchestrated entrance */
if (!reduceMotion) {
  gsap.from([".hero-kicker", ".hero-title", ".hero-sub", ".ticket", ".scroll-cue"], {
    opacity: 0, y: 30, duration: 0.9, stagger: 0.12, ease: "power3.out",
  });
}

/* ============================================================
   Fireworks (canvas) — ambient in arrival, burst on button
   ============================================================ */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];
let arrivalVisible = false;

function sizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
sizeCanvas();
window.addEventListener("resize", sizeCanvas);

const COLORS = ["#ffb03a", "#ff6b8a", "#ffd98e", "#fff4e6", "#b89aff"];

function burst(x, y, count = 60) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const speed = 2 + Math.random() * 4.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.012 + Math.random() * 0.015,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      size: 1.5 + Math.random() * 2,
    });
  }
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    p.vy += 0.045; p.vx *= 0.985;
    p.life -= p.decay;
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(tick);
}
tick();

/* ambient fireworks while arrival section is on screen */
setInterval(() => {
  if (arrivalVisible && !reduceMotion && particles.length < 400) {
    burst(canvas.width * (0.15 + Math.random() * 0.7), canvas.height * (0.1 + Math.random() * 0.35), 40);
  }
}, 1700);

new IntersectionObserver(
  ([entry]) => (arrivalVisible = entry.isIntersecting),
  { threshold: 0.25 }
).observe(document.getElementById("arrival"));

document.getElementById("boomBtn").addEventListener("click", () => {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      burst(canvas.width * Math.random(), canvas.height * (0.1 + Math.random() * 0.5), 70);
    }, i * 180);
  }
});
