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
    img: "images/diya-03.jpg",
    imgCap: "Passenger ki photo — innocent lagti hai, hai nahi 😇❌",
    text: "Welcome aboard, Diya ji 🙏 Seat belt nahi hai, kyunki teri life waise bhi bina brake ke chal rahi hai 🚨😂",
  },
  {
    name: "FLASHBACK HALT · 2020",
    emoji: "📸💀",
    img: "images/diya-09.jpg",
    imgCap: "Exhibit A: bachpan se hi full drama 🧾",
    text: "Ye dekh — jab humari dosti shuru hui thi. Choti thi, par bakchodi tab bhi full HD mein thi 🤡 Kuch log kabhi nahi badalte 🫡",
  },
  {
    name: "OVERTHINKING NAGAR",
    emoji: "🧠🌪️",
    img: "images/diya-10.jpg",
    imgCap: "B&W filter = deep thoughts. Thoughts: 'khana kya hai' 🍽️😂",
    text: "Is sheher ki mayor tu khud hai madam 🏆 'Usne seen karke reply kyu nahi kiya' — is topic pe teri PhD complete ho chuki hai 📜😭",
  },
  {
    name: "DRAMA QUEEN CHOWK",
    emoji: "👑🎭",
    img: "images/poster-cartoon.png",
    imgCap: "Station ki deewar pe ye laga mila 😂📌",
    text: "Netflix waale tujhse script likhwa lein toh 3 seasons nikal jayein — sirf teri ek Monday ki kahani se 🍿😂 Emmy award loading…",
  },
  {
    name: "SELFIE CENTRAL",
    emoji: "🤳✨",
    img: "images/diya-17.jpg",
    imgCap: "Filter ka naam 'sweetie' — jhooth bhi sharma gaya 💀",
    text: "147 selfies, post sirf 1 🙄 Tera camera roll khud bol raha hai 'bas kar pagli' 📱💔 Par haan... post waali photo mast thi. Ek hi sahi 😌",
  },
  {
    name: "LATE LATEEF TERMINAL",
    emoji: "⏰🐢",
    img: "images/diya-16.jpg",
    imgCap: "Ghadi pehni hai. Time phir bhi nahi dekhti ⌚🤡",
    text: "'5 min mein aa rahi hu' — 2020 se sun raha hu ye jhooth 🤥 Ye train bhi teri wajah se 7 saal late chal rahi hai 🚂💨",
  },
  {
    name: "MISSED CALL MUSEUM",
    emoji: "📵🍿",
    img: "images/diya-01.jpg",
    imgCap: "47 missed calls ke baad ka face 😤📱",
    text: "Haan haan, maanta hu — mai call nahi uthata, movie ke time reply nahi karta 🍿 Par tu jo preshan hoti rehti hai na 'phone kyu nahi uthaya' — wahi toh pyaar hai pagli 😌 Waise bhi teri 2 ghante ki call ka summary hota hai: 'kuch nahi yaar, tu bata' 😂",
  },
  {
    name: "7 SAAL PURANA KABADA",
    emoji: "🫂💛",
    img: "images/diya-19.jpg",
    imgCap: "Humari jodi — duniya ka sabse purana kabada 😎",
    text: "2027 mein hum dono ke 7 saal ho jayenge saath mein 🥹 Log itne mein shaadi karke bore bhi ho jaate hai, aur maine tujhe jhela hai — bina salary ke 🏅😂",
  },
  {
    name: "SENTI POINT",
    emoji: "🥺🫶",
    img: "images/diya-21.jpg",
    imgCap: "Ek Kuttiya dusri se pyaar karti hui 🐶😂 (sorry, mauka mil gaya)",
    text: "Okay okay, ab thoda sach ❤️ Saal bhar teri bezzati ki, par sach ye hai — tere bina ye sab ekdum phika hota. Chal aage, rona mat, kajal beh jayega 😭💧",
  },
];

/* "Kaand album" — baaki photos, har ek pe ek taana 📂 */
const ALBUM = [
  { img: "images/diya-04.jpg", cap: "Dupatta udate hue — full Karan Johar mode 🎬" },
  { img: "images/diya-02.jpg", cap: "Peeche mud ke dekha, aage nikal gayi akal 🚶‍♀️💨" },
  { img: "images/diya-05.jpg", cap: "Khud ke jokes pe khud hasna — talent hai 🤌😂" },
  { img: "images/diya-06.jpg", cap: "Photo blur nahi hai, camera ne focus karne se mana kar diya 📷🙅" },
  { img: "images/diya-07.jpg", cap: "Innocent dikhne ki acting — audition failed 🎭❌" },
  { img: "images/diya-08.jpg", cap: "'Candid' — 32 retakes ke baad 😴📸" },
  { img: "images/diya-11.jpg", cap: "Guitar: 1 · Bajana aata hai: 0 🎸💀" },
  { img: "images/diya-12.jpg", cap: "Model in khet — Vogue ne number block kar diya 🌾📵" },
  { img: "images/diya-13.jpg", cap: "2020 ka filter crime — FIR banti hai 🚔😂" },
  { img: "images/diya-14.jpg", cap: "Itni brightness? Photo nahi, tubelight hai 💡" },
  { img: "images/diya-15.jpg", cap: "Guitar acting: Season 2 🎬🎸" },
  { img: "images/diya-18.jpg", cap: "Step yaad nahi tha, confidence full 💃😂" },
];

/* ============================================================ */

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const journey = document.getElementById("journey");
const hint = document.getElementById("journeyHint");
const map = document.getElementById("map");

/* ---- the winding night map 🗺️ ---- */
const MAP_W = 3000, MAP_H = 2400;
const RAIL_D = "M 140 620 C 480 410, 880 400, 1180 590 C 1480 780, 1560 1020, 1300 1180 C 1040 1340, 640 1280, 540 1520 C 440 1760, 700 1940, 1040 1910 C 1380 1880, 1520 1640, 1860 1560 C 2200 1480, 2520 1560, 2640 1800 C 2700 1920, 2780 2080, 2900 2200";
const TREES = [[320,350],[700,180],[1420,300],[1750,360],[980,860],[300,1100],[760,1640],[180,1960],[1320,1480],[1700,1940],[2100,1240],[2440,1300],[2820,1720],[2250,2010],[1600,1180],[2700,1380],[2500,600],[1200,2200]];
const HOUSES = [[480,840],[2320,1040],[1420,2150]];
document.getElementById("mapSvg").innerHTML = `
  <rect width="${MAP_W}" height="${MAP_H}" fill="#151040"/>
  <ellipse cx="900" cy="480" rx="420" ry="180" fill="#1b1548"/>
  <ellipse cx="2200" cy="1760" rx="520" ry="220" fill="#1b1548"/>
  <ellipse cx="500" cy="1760" rx="350" ry="160" fill="#191344"/>
  <ellipse cx="1950" cy="840" rx="250" ry="130" fill="#27408f" opacity=".85"/>
  <ellipse cx="2010" cy="810" rx="60" ry="18" fill="#ffd98e" opacity=".35"/>
  ${HOUSES.map(([x, y]) => `
    <g transform="translate(${x},${y})">
      <rect x="-70" y="-60" width="140" height="95" rx="10" fill="#3b2b63"/>
      <polygon points="-85,-55 0,-125 85,-55" fill="#ff6b8a"/>
      <rect x="-45" y="-35" width="34" height="30" rx="4" fill="#ffd98e"/>
      <rect x="14" y="-35" width="34" height="30" rx="4" fill="#ffd98e"/>
      <rect x="-14" y="0" width="28" height="35" rx="4" fill="#241a3f"/>
    </g>`).join("")}
  ${TREES.map(([x, y]) => `
    <g transform="translate(${x},${y})">
      <rect x="-6" y="44" width="12" height="22" rx="4" fill="#4a3a2e"/>
      <polygon points="0,-58 -36,10 36,10" fill="#234d41"/>
      <polygon points="0,-24 -42,48 42,48" fill="#1d4238"/>
    </g>`).join("")}
  <path d="${RAIL_D}" fill="none" stroke="#241c4a" stroke-width="58" stroke-linecap="round"/>
  <path id="railPath" d="${RAIL_D}" fill="none" stroke="#0f0c2c" stroke-width="44" stroke-linecap="round"/>
  <path d="${RAIL_D}" fill="none" stroke="#fff4e6" stroke-width="4" stroke-dasharray="20 32" opacity=".7"/>`;

const railEl = document.getElementById("railPath");
const RAIL_LEN = railEl.getTotalLength();
const pointAt = (p) => railEl.getPointAtLength(RAIL_LEN * p);
const P_BOARD = 0.05;
const PROGS = WISHES.map((_, i) => 0.13 + (i * (0.97 - 0.13)) / (WISHES.length - 1));

/* ghar ka platform (boarding point) */
const home = document.createElement("div");
home.className = "station home-station";
home.innerHTML = `<div class="station-sign">GHAR KA PLATFORM · PF-1</div><div class="station-lamp"></div><div class="station-pole"></div>`;
map.appendChild(home);
{
  const pt = pointAt(P_BOARD);
  home.style.left = pt.x + "px";
  home.style.top = pt.y - 14 + "px";
}

/* ---- build stations on the map ---- */
WISHES.forEach((w, i) => {
  const el = document.createElement("div");
  el.className = "station";
  const pt = pointAt(PROGS[i]);
  el.style.left = pt.x + "px";
  el.style.top = pt.y - 14 + "px";
  el.innerHTML = `
    <div class="gift" role="button" tabindex="0" aria-label="Gift kholo">
      <div class="gift-lid"></div>
      <div class="gift-box">🎀</div>
    </div>
    <div class="station-sign">${w.name}</div>
    <div class="station-lamp"></div>
    <div class="station-pole"></div>`;
  map.appendChild(el);
});

/* build the kaand-album wall in the arrival section */
const albumWall = document.getElementById("albumWall");
ALBUM.forEach((a) => {
  const fig = document.createElement("figure");
  fig.className = "ev-card";
  fig.innerHTML = `<img src="${a.img}" alt="Diya" loading="lazy"/><figcaption>${a.cap}</figcaption>`;
  albumWall.appendChild(fig);
});

/* floating sky lanterns around the moon 🏮 */
document.querySelectorAll(".lanterns").forEach((wrap) => {
  for (let i = 0; i < 9; i++) {
    const l = document.createElement("span");
    l.className = "lantern";
    l.style.left = 8 + Math.random() * 84 + "%";
    l.style.animationDuration = 14 + Math.random() * 14 + "s";
    l.style.animationDelay = -Math.random() * 20 + "s";
    l.style.setProperty("--drift", (Math.random() * 60 - 30).toFixed(0) + "px");
    l.style.setProperty("--scale", (0.5 + Math.random() * 0.7).toFixed(2));
    wrap.appendChild(l);
  }
});

/* ============================================================
   AUTO JOURNEY — Hunter Superfast Exp map pe khud chalti hai:
   ticket book → train aayegi → passenger chadhegi → countdown
   → winding path pe safar, har station pe gift. 🎮
   ============================================================ */
const train = document.getElementById("train");
const trainFlip = train.querySelector(".train-flip");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const stations = [...document.querySelectorAll(".station:not(.home-station)")];
const viewportEl = document.querySelector(".journey .viewport");

/* camera follows the train across the map */
const CAM_S = window.innerWidth < 700 ? 0.72 : 1;
const camBias = { y: 0 }; // station pe rukne par thoda upar dekho (card ke liye)
function camTick() {
  const tx = gsap.getProperty(train, "x"), ty = gsap.getProperty(train, "y") - camBias.y;
  const vpw = viewportEl.clientWidth, vph = viewportEl.clientHeight;
  let mx = vpw / 2 - tx * CAM_S, my = vph / 2 - ty * CAM_S;
  mx = Math.min(0, Math.max(vpw - MAP_W * CAM_S, mx));
  my = Math.min(0, Math.max(vph - MAP_H * CAM_S, my));
  map.style.transform = `translate(${mx}px, ${my}px) scale(${CAM_S})`;
  let r = gsap.getProperty(train, "rotation") % 360;
  if (r < 0) r += 360;
  /* billboard: board tilted hai, train khadi rehti hai; left jaate waqt flip */
  trainFlip.style.transform = (r > 90 && r < 270 ? "scaleY(-1) " : "") + "rotateX(-13deg)";
}
const RAIL = (a, b) => ({
  path: "#railPath", align: "#railPath", alignOrigin: [0.5, 0.62],
  autoRotate: true, start: a, end: b,
});
/* park the train at the start of the line */
gsap.to(train, { motionPath: RAIL(0, 0.004), duration: 0.01, onUpdate: camTick });

/* route map strip */
const routeLine = document.getElementById("routeLine");
const routeNames = document.getElementById("routeNames");
const routeTrain = document.getElementById("routeTrain");
const SHORT = ["BESTI", "2020", "OVRTHNK", "DRAMA", "SELFIE", "LATE", "MISSD", "7 SAAL", "SENTI"];
WISHES.forEach((w, i) => {
  const pct = (i / (WISHES.length - 1)) * 100;
  const dot = document.createElement("span");
  dot.className = "route-dot";
  dot.style.left = pct + "%";
  routeLine.appendChild(dot);
  const nm = document.createElement("span");
  nm.textContent = SHORT[i] || w.name.split(" ")[0];
  routeNames.appendChild(nm);
});
const routeDots = [...routeLine.querySelectorAll(".route-dot")];

/* horn — WebAudio two-tone, like a real Indian loco */
let audioCtx = null, soundOn = false;
const soundBtn = document.getElementById("soundBtn");
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  if (soundOn && !audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  soundBtn.textContent = soundOn ? "🔊 Horn: ON" : "🔇 Horn: OFF";
  if (soundOn) horn();
});
function tone(freq, t0, dur) {
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = "sawtooth"; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(0.12, t0 + 0.05);
  g.gain.setValueAtTime(0.12, t0 + dur - 0.12);
  g.gain.linearRampToValueAtTime(0, t0 + dur);
  o.connect(g).connect(audioCtx.destination);
  o.start(t0); o.stop(t0 + dur);
}
function horn() {
  if (!soundOn || !audioCtx) return;
  const t = audioCtx.currentTime;
  tone(312, t, 0.7); tone(395, t, 0.7);          // two-tone blast
  tone(312, t + 0.85, 1.1); tone(395, t + 0.85, 1.1);
}

/* smoke — engine se dhuan jab tak train chal rahi hai */
const smokeBox = document.querySelector(".smoke");
setInterval(() => {
  if (reduceMotion || document.hidden) return;
  const moving = train.classList.contains("moving");
  if (!moving && Math.random() > 0.25) return;    // idle: halka halka
  const p = document.createElement("span");
  p.className = "puff";
  const s = moving ? 0.8 + Math.random() * 0.7 : 0.4 + Math.random() * 0.3;
  p.style.transform = `scale(${s})`;
  p.style.animationDuration = (moving ? 1.6 : 2.6) + Math.random() + "s";
  smokeBox.appendChild(p);
  p.addEventListener("animationend", () => p.remove());
}, 230);

/* drive logic — station to station, gift to gift */
let currentStop = -1;
let journeyStarted = false;
let ticketBooked = false;

function driveTo(i) {
  const from = i === 0 ? P_BOARD : PROGS[i - 1];
  const dur = reduceMotion ? 0.8 : 3 + (PROGS[i] - from) * 35; // natural, map-paced
  horn();
  train.classList.add("moving");
  gsap.to(camBias, { y: 0, duration: 0.8, onUpdate: camTick });
  hint.textContent = `Hunter Superfast Exp 🚂 ${WISHES[i].name} ki taraf…`;
  routeTrain.style.transitionDuration = dur + "s";
  routeTrain.style.left = (i / (WISHES.length - 1)) * 100 + "%";
  gsap.to(train, {
    motionPath: RAIL(from, PROGS[i]),
    duration: dur, ease: "power2.inOut",
    onUpdate: camTick,
    onComplete: () => {
      train.classList.remove("moving");
      currentStop = i;
      routeDots[i].classList.add("reached");
      routeNames.children[i].classList.add("reached");
      routeLine.style.setProperty("--route-progress", i / (WISHES.length - 1));
      hint.textContent = `Station ${i + 1}/${WISHES.length} · ${WISHES[i].name} — gift khol! 🎁`;
      const gift = stations[i].querySelector(".gift");
      gsap.fromTo(gift, { scale: 0, y: 30 }, { scale: 1, y: 0, duration: 0.6, ease: "back.out(2)" });
      gift.classList.add("ready");
      gsap.to(camBias, { y: 185, duration: 0.9, ease: "power2.out", onUpdate: camTick });
    },
  });
}

/* gift open → confetti + card reveal */
function confettiAt(el) {
  const r = el.getBoundingClientRect();
  const colors = ["#ffb03a", "#ff6b8a", "#ffd98e", "#b89aff", "#fff4e6"];
  for (let i = 0; i < 16; i++) {
    const c = document.createElement("span");
    c.className = "mini-confetti";
    c.style.left = r.left + r.width / 2 + "px";
    c.style.top = r.top + r.height / 2 + "px";
    c.style.background = colors[i % colors.length];
    document.body.appendChild(c);
    const ang = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 90;
    c.animate(
      [
        { transform: "translate(0,0) rotate(0) scale(1)", opacity: 1 },
        { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist - 60}px) rotate(${Math.random() * 540}deg) scale(.4)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.8,.3,1)" }
    ).onfinish = () => c.remove();
  }
}

/* ---- station card: viewport ke beech modal me khulta hai (no overlap) ---- */
const cardModal = document.getElementById("cardModal");
const cardModalInner = document.getElementById("cardModalInner");

function revealCard(st, card, i) {
  const w = WISHES[i];
  const last = i === WISHES.length - 1;
  hint.textContent = `Station ${i + 1}/${WISHES.length} · ${w.name}`;
  cardModalInner.innerHTML = `
    <div class="station-card revealed">
      <div class="station-photo">
        <img src="${w.img}" alt="Diya"/>
        <span class="station-photo-cap">${w.imgCap}</span>
      </div>
      <span class="emoji">${w.emoji}</span>
      <p>${w.text}</p>
      <button class="depart-btn" type="button">${last ? "Aakhri gate pe chal 😏 →" : "Aage chalo 🚂"}</button>
    </div>`;
  cardModal.hidden = false;
  gsap.fromTo(cardModalInner, { scale: 0.7, y: 50, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.55, ease: "back.out(1.5)" });
  cardModalInner.querySelector(".depart-btn").addEventListener("click", () => {
    gsap.to(cardModalInner, { scale: 0.8, opacity: 0, duration: 0.3, onComplete: () => (cardModal.hidden = true) });
    if (!last) driveTo(i + 1);
    else {
      hint.textContent = "Saare station ho gaye! 🎉 Ab aakhri gate…";
      document.getElementById("journeyNext").classList.add("show");
      document.getElementById("task").scrollIntoView({ behavior: "smooth" });
    }
  });
}

/* MISSED CALL MUSEUM: fake incoming call pehle 📞 */
function callGame(st, card, i) {
  const sc = document.createElement("div");
  sc.className = "call-screen";
  sc.innerHTML = `
    <p class="call-label">📱 Incoming call…</p>
    <p class="call-name">Abhishek Hunter 😎</p>
    <p class="call-sub">(pehli baar khud call kar raha hai, itihaas ban gaya)</p>
    <div class="call-btns">
      <button type="button" class="call-pick">📞 Utha le</button>
      <button type="button" class="call-cut">❌ Kaat de</button>
    </div>
    <p class="call-result"></p>`;
  st.appendChild(sc);
  gsap.fromTo(sc, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.8)" });
  const finish = (msg) => {
    sc.querySelector(".call-result").textContent = msg;
    sc.querySelector(".call-btns").style.display = "none";
    setTimeout(() => {
      gsap.to(sc, { opacity: 0, y: -20, duration: 0.4, onComplete: () => { sc.remove(); revealCard(st, card, i); } });
    }, 2200);
  };
  sc.querySelector(".call-pick").addEventListener("click", () =>
    finish("Tu-tu-tu… kaat diya 😂 Movie chal rahi hai na 🍿 Ab samjhi mera scene?"));
  sc.querySelector(".call-cut").addEventListener("click", () =>
    finish("Arre wah, badla le liya? 😏 Chal barabar hua ab."));
}

/* OVERTHINKING NAGAR: thought bubbles phodo 💭 */
function bubbleGame(st, card, i) {
  const THOUGHTS = ["Reply kyu nahi aaya? 🤔", "Kal kya pehnu? 😩", "Usne aisa kyu bola hoga? 🙄"];
  let left = THOUGHTS.length;
  hint.textContent = "Iske dimag ke saare khayal phod! 💭👇";
  THOUGHTS.forEach((t, n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bubble";
    b.textContent = t;
    b.style.left = 8 + n * 30 + "%";
    b.style.bottom = 200 + (n % 2) * 70 + "px";
    st.appendChild(b);
    gsap.fromTo(b, { scale: 0 }, { scale: 1, duration: 0.45, delay: n * 0.15, ease: "back.out(2)" });
    b.addEventListener("click", () => {
      confettiAt(b);
      gsap.to(b, { scale: 0, duration: 0.25, onComplete: () => b.remove() });
      if (--left === 0) setTimeout(() => revealCard(st, card, i), 300);
    });
  });
}

const MINI_GAMES = { "MISSED CALL MUSEUM": callGame, "OVERTHINKING NAGAR": bubbleGame };

stations.forEach((st, i) => {
  const gift = st.querySelector(".gift");
  const card = null;
  const openGift = () => {
    /* gift sirf tab khulta hai jab train ISI station pe rukki ho */
    if (currentStop !== i || !gift.classList.contains("ready") || gift.classList.contains("opened")) return;
    gift.classList.add("opened");
    confettiAt(gift);
    gsap.to(gift.querySelector(".gift-lid"), { y: -70, rotation: -25, opacity: 0, duration: 0.5, ease: "power2.out" });
    gsap.to(gift, { scale: 0.6, opacity: 0, duration: 0.45, delay: 0.25, ease: "power2.in",
      onComplete: () => {
        gift.style.display = "none";
        const game = MINI_GAMES[WISHES[i].name];
        if (game) game(st, card, i);
        else revealCard(st, card, i);
      },
    });
  };
  gift.addEventListener("click", openGift);
  gift.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") openGift(); });
});

document.getElementById("journeyNext").addEventListener("click", () => {
  document.getElementById("task").scrollIntoView({ behavior: "smooth" });
});

/* ============================================================
   BOARDING FLOW: ticket book → train aati hai → passenger
   chadhti hai → countdown → departure 🚩
   ============================================================ */
const bookBtn = document.getElementById("bookBtn");
const boardBtn = document.getElementById("boardBtn");
const passenger = document.getElementById("passenger");

bookBtn.addEventListener("click", () => {
  if (ticketBooked) { journey.scrollIntoView({ behavior: "smooth" }); return; }
  ticketBooked = true;
  const stamp = document.getElementById("stamp");
  stamp.hidden = false;
  gsap.fromTo(stamp, { scale: 3, opacity: 0, rotation: -30 }, { scale: 1, opacity: 1, rotation: -12, duration: 0.45, ease: "power3.in" });
  confettiAt(bookBtn);
  bookBtn.textContent = "✅ Ticket confirm — chal platform pe!";
  hint.textContent = "Ticket ho gaya — ab chadh ja! 👇";
  setTimeout(() => journey.scrollIntoView({ behavior: "smooth" }), 900);
});

boardBtn.addEventListener("click", () => {
  if (journeyStarted) return;
  journeyStarted = true;
  ticketBooked = true;
  boardBtn.classList.add("gone");
  trainArrives();
});

function trainArrives() {
  hint.textContent = "Hunter Superfast Exp platform pe aa rahi hai… 🚂";
  horn();
  train.classList.add("moving");
  gsap.to(train, {
    motionPath: RAIL(0.004, P_BOARD),
    duration: reduceMotion ? 0.8 : 4, ease: "power2.inOut",
    onUpdate: camTick,
    onComplete: () => {
      train.classList.remove("moving");
      boardPassenger();
    },
  });
}

function boardPassenger() {
  hint.textContent = "Madam aa gayi — bina makeup ke, record hai! 🧳😂";
  const pt = pointAt(P_BOARD);
  passenger.hidden = false;
  gsap.set(passenger, { x: pt.x - 170, y: pt.y - 110, opacity: 1 });
  gsap.to(passenger, {
    x: pt.x - 30, duration: reduceMotion ? 0.5 : 2.2, ease: "power1.inOut",
    onComplete: () => {
      gsap.to(passenger, {
        opacity: 0, y: pt.y - 140, duration: 0.5,
        onComplete: () => { passenger.hidden = true; runCountdown(); },
      });
    },
  });
}

function runCountdown() {
  const cd = document.getElementById("countdown");
  const num = document.getElementById("countNum");
  cd.hidden = false;
  hint.textContent = "Departure hone wali hai… 🚩";
  let n = 3;
  const step = () => {
    if (n === 0) {
      num.textContent = "Chal padi! 🎉";
      gsap.fromTo(num, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" });
      setTimeout(() => { cd.hidden = true; driveTo(0); }, 900);
      return;
    }
    num.textContent = n;
    gsap.fromTo(num, { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" });
    n--;
    setTimeout(step, 1000);
  };
  step();
}

/* journey me aate hi yaad dilao */
ScrollTrigger.create({
  trigger: journey,
  start: "top 60%",
  once: true,
  onEnter: () => {
    if (!journeyStarted) {
      hint.textContent = ticketBooked ? "Chadh ja madam! 👇 Button daba" : "Pehle ticket book kar! 🎫";
      gsap.fromTo(boardBtn, { scale: 0.9 }, { scale: 1.05, duration: 0.5, repeat: 3, yoyo: true });
    }
  },
});

/* ---- hero ticket: 3D tilt follows the pointer ---- */
const ticket = document.getElementById("ticket");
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
   Fireworks engine (reusable) 🎆
   ============================================================ */
const COLORS = ["#ffb03a", "#ff6b8a", "#ffd98e", "#fff4e6", "#b89aff"];

function createFireworks(canvasEl) {
  const cx = canvasEl.getContext("2d");
  let particles = [];
  const size = () => { canvasEl.width = canvasEl.offsetWidth; canvasEl.height = canvasEl.offsetHeight; };
  size();
  window.addEventListener("resize", size);
  function burst(x, y, count = 60) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const speed = 2 + Math.random() * 4.5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 1, decay: 0.012 + Math.random() * 0.015,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        size: 1.5 + Math.random() * 2,
      });
    }
  }
  (function tick() {
    cx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    particles = particles.filter((p) => p.life > 0);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.045; p.vx *= 0.985;
      p.life -= p.decay;
      cx.globalAlpha = Math.max(p.life, 0);
      cx.fillStyle = p.color;
      cx.beginPath();
      cx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      cx.fill();
    }
    cx.globalAlpha = 1;
    requestAnimationFrame(tick);
  })();
  return { burst, el: canvasEl, count: () => particles.length };
}

/* arrival fireworks */
const arrFw = createFireworks(document.getElementById("fireworks"));
const canvas = arrFw.el;
const burst = arrFw.burst;
let arrivalVisible = false;

setInterval(() => {
  if (arrivalVisible && !reduceMotion && arrFw.count() < 400) {
    burst(canvas.width * (0.15 + Math.random() * 0.7), canvas.height * (0.1 + Math.random() * 0.35), 40);
  }
}, 1700);

new IntersectionObserver(
  ([entry]) => (arrivalVisible = entry.isIntersecting),
  { threshold: 0.25 }
).observe(document.getElementById("arrival"));

/* ============================================================
   NEW YEAR WISH INTRO — reel style: countdown → 2027 burst 🎆
   ============================================================ */
const nyIntro = document.getElementById("nyIntro");
const nyFw = createFireworks(document.getElementById("nyFireworks"));
let nyWishOn = false;

document.getElementById("nyGo").addEventListener("click", () => {
  gsap.to(document.getElementById("nyAskWrap"), { opacity: 0, y: -30, duration: 0.4, onComplete: () => (document.getElementById("nyAskWrap").style.display = "none") });
  const cd = document.getElementById("nyCount");
  const num = document.getElementById("nyNum");
  cd.hidden = false;
  let n = 10;
  const step = () => {
    if (n === 0) { cd.hidden = true; nyWishReveal(); return; }
    num.textContent = n;
    gsap.fromTo(num, { scale: 2.6, opacity: 0, rotationX: -80 }, { scale: 1, opacity: 1, rotationX: 0, duration: 0.6, ease: "back.out(1.8)" });
    if (n <= 3) nyFw.burst(nyFw.el.width * Math.random(), nyFw.el.height * 0.3 * Math.random() + 40, 30);
    n--;
    setTimeout(step, n < 3 ? 1100 : 800);
  };
  step();
});

function nyWishReveal() {
  nyWishOn = true;
  const wish = document.getElementById("nyWish");
  wish.hidden = false;
  gsap.fromTo(".ny-happy", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" });
  gsap.fromTo(".ny-year", { opacity: 0, scale: 0.3, rotationX: -90 }, { opacity: 1, scale: 1, rotationX: 0, duration: 1, delay: 0.25, ease: "elastic.out(1, 0.5)" });
  gsap.fromTo(".ny-name", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.9 });
  gsap.fromTo([".ny-line", "#nyEnter"], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, delay: 1.2, stagger: 0.15 });
  for (let i = 0; i < 7; i++) {
    setTimeout(() => nyFw.burst(nyFw.el.width * Math.random(), nyFw.el.height * (0.1 + Math.random() * 0.45), 70), i * 280);
  }
}

/* ambient bursts while the wish screen is up */
setInterval(() => {
  if (nyWishOn && !reduceMotion && !nyIntro.classList.contains("closed") && nyFw.count() < 350) {
    nyFw.burst(nyFw.el.width * Math.random(), nyFw.el.height * (0.1 + Math.random() * 0.4), 45);
  }
}, 1500);

document.getElementById("nyEnter").addEventListener("click", () => {
  nyIntro.classList.add("closed");
  document.body.classList.remove("intro-open");
  gsap.to(nyIntro, { yPercent: -100, duration: 0.9, ease: "power3.inOut", onComplete: () => (nyIntro.style.display = "none") });
});

/* ---- hero depth parallax (lens / layered feel) ---- */
if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  const hero = document.querySelector(".hero");
  const layers = [
    [hero.querySelector(".stars-a"), 10],
    [hero.querySelector(".stars-b"), 22],
    [hero.querySelector(".moon"), 16],
    [hero.querySelector(".hero-title"), 7],
    [hero.querySelector(".ticket-wrap"), 4],
  ];
  hero.addEventListener("mousemove", (e) => {
    const dx = e.clientX / window.innerWidth - 0.5;
    const dy = e.clientY / window.innerHeight - 0.5;
    layers.forEach(([el, f]) => el && gsap.to(el, { x: -dx * f * 2, y: -dy * f * 2, duration: 0.6, overwrite: "auto" }));
  });
}

/* ============================================================
   TASK STATION — the game gate before Platform 2026
   ============================================================ */
const arrival = document.getElementById("arrival");
arrival.classList.add("locked");

/* step 1: the runaway wrong answer */
const wrongBtn = document.getElementById("wrongBtn");
const quizArena = document.getElementById("quizArena");
const quizTaunt = document.getElementById("quizTaunt");
const TAUNTS = [
  "Arre? Bhaag gaya 😂",
  "Phir try kar le, phir bhagega 🏃‍♂️",
  "Zidd mat kar, jawab ek hi hai 😏",
  "Itni mehnat gym mein ki hoti... 🏋️‍♀️",
  "Accha chal, ab toh pakad hi le 🤲",
  "Okay ye embarrassing ho raha hai ab 💀",
];
let dodges = 0;

function flee() {
  dodges++;
  wrongBtn.classList.add("fleeing");
  const pad = 10;
  const bw = wrongBtn.offsetWidth, bh = wrongBtn.offsetHeight;
  const maxX = quizArena.clientWidth - bw - pad;
  const maxY = quizArena.clientHeight - bh - pad;
  wrongBtn.style.left = pad + Math.random() * Math.max(maxX, 1) + "px";
  wrongBtn.style.top = pad + Math.random() * Math.max(maxY, 1) + "px";
  quizTaunt.textContent = TAUNTS[Math.min(dodges - 1, TAUNTS.length - 1)];
  if (dodges >= 6) wrongBtn.style.transform = `scale(${Math.max(1 - (dodges - 5) * 0.15, 0.3)})`;
}
wrongBtn.addEventListener("pointerover", flee);
wrongBtn.addEventListener("touchstart", (e) => { e.preventDefault(); flee(); }, { passive: false });
wrongBtn.addEventListener("click", flee);

/* right answer → scratch card */
document.getElementById("rightBtn").addEventListener("click", () => {
  document.getElementById("quizStep").hidden = true;
  const step = document.getElementById("scratchStep");
  step.hidden = false;
  initScratch();
  step.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* step 2: scratch card */
function initScratch() {
  const c = document.getElementById("scratchCanvas");
  const card = c.parentElement;
  c.width = card.clientWidth;
  c.height = card.clientHeight;
  const sx = c.getContext("2d");

  // foil cover
  const grad = sx.createLinearGradient(0, 0, c.width, c.height);
  grad.addColorStop(0, "#7a5fd0"); grad.addColorStop(.5, "#b89aff"); grad.addColorStop(1, "#5a4499");
  sx.fillStyle = grad;
  sx.fillRect(0, 0, c.width, c.height);
  sx.fillStyle = "rgba(255,255,255,.85)";
  sx.font = "700 20px Bricolage Grotesque, sans-serif";
  sx.textAlign = "center";
  sx.fillText("✨ SCRATCH KAR ✨", c.width / 2, c.height / 2 - 8);
  sx.font = "500 13px JetBrains Mono, monospace";
  sx.fillText("(mehnat kar le thodi)", c.width / 2, c.height / 2 + 16);

  let scratching = false, done = false;
  const scratch = (e) => {
    if (!scratching || done) return;
    const r = c.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
    sx.globalCompositeOperation = "destination-out";
    sx.beginPath();
    sx.arc(x, y, 26, 0, Math.PI * 2);
    sx.fill();
  };
  const checkDone = () => {
    if (done) return;
    const d = sx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 64) if (d[i] === 0) clear++;
    if (clear / (d.length / 64) > 0.45) {
      done = true;
      c.style.transition = "opacity .8s";
      c.style.opacity = "0";
      document.getElementById("scratchHint").textContent = "Dekha? Itni mehnat pehli baar ki hogi tune 😂";
      setTimeout(unlockArrival, 900);
    }
  };
  c.addEventListener("pointerdown", (e) => { scratching = true; scratch(e); });
  window.addEventListener("pointerup", () => { scratching = false; checkDone(); });
  c.addEventListener("pointermove", (e) => { scratch(e); });
  c.addEventListener("touchmove", (e) => { e.preventDefault(); scratching = true; scratch(e); }, { passive: false });
  c.addEventListener("touchend", () => { scratching = false; checkDone(); });
}

/* unlock the final section */
function unlockArrival() {
  document.getElementById("scratchStep").hidden = true;
  document.getElementById("taskDone").hidden = false;
}
document.getElementById("goArrival").addEventListener("click", () => {
  arrival.classList.remove("locked");
  arrival.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => burst(canvas.width * Math.random(), canvas.height * (0.1 + Math.random() * 0.5), 70), i * 200);
    }
  }, 800);
});

document.getElementById("boomBtn").addEventListener("click", () => {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      burst(canvas.width * Math.random(), canvas.height * (0.1 + Math.random() * 0.5), 70);
    }, i * 180);
  }
});
