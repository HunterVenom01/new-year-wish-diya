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

/* train ko hum khud path pe rakhte hai (MotionPath 3D tilt ke saath galat napta hai):
   map coords me seedha pointAt() se — SVG aur train ek hi plane me, alignment pakki */
const TRAIN_AX = 120, TRAIN_AY = 63; // element me wheel-line ka point (240px wide, wheels ~63px)
const trainName = train.querySelector(".train-name");
const trainProg = { p: 0.022 };
gsap.set(train, { transformOrigin: TRAIN_AX + "px " + TRAIN_AY + "px" });

function setTrainAt(p) {
  const pt = pointAt(p);
  const ahead = pointAt(Math.min(1, p + 0.002));
  const ang = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
  gsap.set(train, { x: pt.x - TRAIN_AX, y: pt.y - TRAIN_AY, rotation: ang });
  let r = ((ang % 360) + 360) % 360;
  /* play-mat style: train road pe flat, left jaate waqt flip (ulti na dikhe) */
  const leftward = r > 90 && r < 270;
  trainFlip.style.transform = leftward ? "scaleY(-1)" : "";
  /* nameplate train-flip ke bahar hai — use khud seedha karo */
  trainName.style.transform = "translateX(-50%)" + (leftward ? " rotate(180deg)" : "");
}

function camTick() {
  const pt = pointAt(trainProg.p);
  const tx = pt.x, ty = pt.y - camBias.y;
  const vpw = viewportEl.clientWidth, vph = viewportEl.clientHeight;
  let mx = vpw / 2 - tx * CAM_S, my = vph / 2 - ty * CAM_S;
  mx = Math.min(0, Math.max(vpw - MAP_W * CAM_S, mx));
  my = Math.min(0, Math.max(vph - MAP_H * CAM_S, my));
  map.style.transform = `translate(${mx}px, ${my}px) scale(${CAM_S})`;
}

/* progress tween helper — sab drives isi se */
function driveRail(to, dur, ease, onComplete) {
  return gsap.to(trainProg, {
    p: to, duration: dur, ease: ease || "power2.inOut",
    onUpdate: () => { setTrainAt(trainProg.p); camTick(); },
    onComplete,
  });
}

/* park the train at the start of the line */
setTrainAt(trainProg.p);
camTick();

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

/* ============ AUDIO KIT — sab WebAudio se synthesized (koi file nahi) ============
   sfx: whoosh/boom/crackle/pop/ting/yay/nah/stamp/beep/scratch/pour/chug + horn
   music: scheduler jo scale+tempo+wave se theme bajata hai, har phase/station alag */
let audioCtx = null, soundOn = true, masterG = null, musicG = null, sfxG = null, noiseBuf = null;
const soundBtn = document.getElementById("soundBtn");

function audioEnsure() {
  if (!soundOn) return null;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterG = audioCtx.createGain(); masterG.connect(audioCtx.destination);
      musicG = audioCtx.createGain(); musicG.gain.value = 0.12; musicG.connect(masterG);
      sfxG = audioCtx.createGain(); sfxG.gain.value = 0.5; sfxG.connect(masterG);
      noiseBuf = audioCtx.createBuffer(1, audioCtx.sampleRate, audioCtx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch { return null; }
}
/* pehla touch hi audio unlock karta hai (browser policy) */
["pointerdown", "touchstart", "keydown", "click"].forEach((ev) =>
  document.addEventListener(ev, () => { if (audioEnsure()) startMusic(); }, { once: true, capture: true }));

soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  if (soundOn) { audioEnsure(); startMusic(); }
  if (masterG) masterG.gain.value = soundOn ? 1 : 0;
  soundBtn.textContent = soundOn ? "🔊 Sound: ON" : "🔇 Sound: OFF";
});

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
function note(freq, t, dur, wave, vol, dest) {
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = wave; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.05);
}
function noiseHit(t, dur, vol, f0, f1, type) {
  const s = audioCtx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = audioCtx.createBiquadFilter(); f.type = type || "lowpass";
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(f1, 30), t + dur);
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(sfxG); s.start(t); s.stop(t + dur + 0.05);
}
const SFX = {
  whoosh() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    const s = audioCtx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const f = audioCtx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 2.5;
    f.frequency.setValueAtTime(220, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.9);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.22, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
    s.connect(f).connect(g).connect(sfxG); s.start(t); s.stop(t + 1.1); },
  boom() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    noiseHit(t, 0.9, 0.55, 900, 90);
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.7);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    o.connect(g).connect(sfxG); o.start(t); o.stop(t + 0.85); },
  crackle(n) { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    for (let i = 0; i < (n || 9); i++) noiseHit(t + Math.random() * 0.8, 0.07, 0.16, 5200, 2400, "highpass"); },
  pop() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    noiseHit(t, 0.1, 0.4, 1800, 300);
    note(midiHz(86 + Math.random() * 6), t, 0.1, "square", 0.05, sfxG); },
  ting() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    note(1318, t, 1.4, "sine", 0.25, sfxG); note(1760, t, 1.2, "sine", 0.15, sfxG); note(2637, t, 0.8, "sine", 0.07, sfxG); },
  yay() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    [72, 76, 79, 84].forEach((m, i) => note(midiHz(m), t + i * 0.09, 0.4, "triangle", 0.14, sfxG)); },
  nah() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sawtooth"; o.frequency.setValueAtTime(220, t); o.frequency.linearRampToValueAtTime(130, t + 0.35);
    g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g).connect(sfxG); o.start(t); o.stop(t + 0.45); },
  stamp() { if (!audioEnsure()) return; noiseHit(audioCtx.currentTime, 0.16, 0.5, 300, 60); },
  beep(f) { if (!audioEnsure()) return; note(f || 660, audioCtx.currentTime, 0.16, "sine", 0.2, sfxG); },
  tick() { if (!audioEnsure()) return; noiseHit(audioCtx.currentTime, 0.025, 0.05, 4000, 2500, "highpass"); },
  scratch() { if (!audioEnsure()) return; noiseHit(audioCtx.currentTime, 0.06, 0.1, 2600, 1400, "bandpass"); },
  level() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    [60, 64, 67, 72].forEach((m, i) => note(midiHz(m), t + i * 0.07, 0.3, "triangle", 0.12, sfxG));
    noiseHit(t, 0.5, 0.08, 500, 3400, "bandpass"); },
  chime() { if (!audioEnsure()) return; const t = audioCtx.currentTime;
    note(1046, t, 0.7, "sine", 0.12, sfxG); note(1568, t + 0.1, 0.9, "sine", 0.09, sfxG); },
};
/* pour — jab tak button dabaya hai, dhaar girti rahe */
let pourSrc = null;
function pourStart() { if (!audioEnsure() || pourSrc) return;
  const s = audioCtx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = audioCtx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 850; f.Q.value = 0.8;
  const g = audioCtx.createGain(); g.gain.value = 0.1;
  s.connect(f).connect(g).connect(sfxG); s.start();
  pourSrc = { s, g }; }
function pourStop() { if (pourSrc) { try { pourSrc.g.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08); pourSrc.s.stop(audioCtx.currentTime + 0.3); } catch {} pourSrc = null; } }
/* chug — train chalte waqt dhak-dhak */
let chugTimer = null;
function chugStart() { if (chugTimer) return;
  chugTimer = setInterval(() => { if (soundOn && audioCtx) noiseHit(audioCtx.currentTime, 0.1, 0.12, 420, 120); }, 310); }
function chugStop() { clearInterval(chugTimer); chugTimer = null; }

function tone(freq, t0, dur) {
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = "sawtooth"; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(0.12, t0 + 0.05);
  g.gain.setValueAtTime(0.12, t0 + dur - 0.12);
  g.gain.linearRampToValueAtTime(0, t0 + dur);
  o.connect(g).connect(sfxG);
  o.start(t0); o.stop(t0 + dur);
}
function horn() {
  if (!audioEnsure()) return;
  const t = audioCtx.currentTime;
  tone(312, t, 0.7); tone(395, t, 0.7);          // two-tone blast
  tone(312, t + 0.85, 1.1); tone(395, t + 0.85, 1.1);
}

/* ---- background music: har phase/station ka alag mood ---- */
const THEMES = {
  midnight: { root: 57, scale: [0, 2, 4, 7, 9], bpm: 84, wave: "sine", pad: true },
  wish:     { root: 57, scale: [0, 2, 4, 5, 7, 9, 11, 12], bpm: 100, wave: "triangle", pad: true },
  rocket:   { root: 50, scale: [0, 3, 5, 7, 10], bpm: 110, wave: "triangle" },
  note:     { root: 60, scale: [0, 2, 4, 7, 9], bpm: 70, wave: "sine", pad: true },
  cheers:   { root: 55, scale: [0, 4, 7, 9, 12], bpm: 118, wave: "triangle" },
  journey:  { root: 50, scale: [0, 2, 4, 7, 9], bpm: 102, wave: "triangle" },
  quiz:     { root: 52, scale: [0, 3, 7, 10, 12], bpm: 112, wave: "triangle" },
  patakha:  { root: 55, scale: [0, 2, 4, 7, 9, 12], bpm: 128, wave: "square" },
  arrival:  { root: 53, scale: [0, 2, 4, 7, 9], bpm: 92, wave: "sine", pad: true },
  finale:   { root: 57, scale: [0, 2, 4, 7, 9, 12], bpm: 122, wave: "triangle", pad: true },
};
/* har station ki apni dhun — root/scale/taal sab alag */
const STATION_THEMES = [
  { root: 50, scale: [0, 2, 4, 7, 9], bpm: 96, wave: "triangle" },             // BESTI — khushnuma
  { root: 45, scale: [0, 3, 5, 7, 10], bpm: 80, wave: "sine", pad: true },     // 2020 — yaadein
  { root: 52, scale: [0, 1, 5, 7, 8], bpm: 88, wave: "sine" },                 // OVERTHINKING — bechaini
  { root: 55, scale: [0, 4, 5, 7, 11], bpm: 120, wave: "square" },             // DRAMA — filmy
  { root: 57, scale: [0, 2, 4, 7, 9], bpm: 112, wave: "triangle" },            // SELFIE — chamak
  { root: 48, scale: [0, 2, 3, 7, 8], bpm: 66, wave: "sine", pad: true },      // LATE LATEEF — susti
  { root: 52, scale: [0, 3, 5, 8, 10], bpm: 84, wave: "sine" },                // MISSED CALL — udaasi (nakli)
  { root: 50, scale: [0, 2, 4, 5, 7, 9], bpm: 100, wave: "triangle", pad: true }, // 7 SAAL — warm
  { root: 53, scale: [0, 2, 4, 7, 9], bpm: 76, wave: "sine", pad: true },      // SENTI — dil se
];
let themeParams = THEMES.midnight, musicTimer = null, musicStep = 0, musicNext = 0;
function switchTheme(t) { themeParams = typeof t === "string" ? THEMES[t] || THEMES.midnight : t; }
function startMusic() {
  if (!audioEnsure() || musicTimer) return;
  musicNext = audioCtx.currentTime + 0.1;
  musicTimer = setInterval(() => {
    if (!soundOn || !audioCtx) return;
    const p = themeParams, spb = 60 / p.bpm / 2; /* 8th notes */
    while (musicNext < audioCtx.currentTime + 0.6) {
      const t = musicNext;
      const deg = p.scale[Math.floor(Math.random() * p.scale.length)];
      if (Math.random() < 0.82) note(midiHz(p.root + 12 + deg), t, spb * 1.6, p.wave, p.wave === "square" ? 0.05 : 0.085, musicG);
      if (musicStep % 4 === 0) note(midiHz(p.root - 12), t, spb * 3.4, "sine", 0.11, musicG);
      if (musicStep % 8 === 4) note(midiHz(p.root - 5), t, spb * 2, "sine", 0.07, musicG);
      if (p.pad && musicStep % 16 === 0) [0, 4, 7, 11].forEach((iv) => note(midiHz(p.root + iv), t, spb * 15, "sine", 0.03, musicG));
      musicNext += spb; musicStep++;
    }
  }, 140);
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
  chugStart();
  train.classList.add("moving");
  train.classList.add("en-route"); /* ab nameplate ki zaroorat nahi — signs se takrati hai */
  gsap.to(camBias, { y: 0, duration: 0.8, onUpdate: camTick });
  hint.textContent = `Hunter Superfast Exp 🚂 ${WISHES[i].name} ki taraf…`;
  routeTrain.style.transitionDuration = dur + "s";
  routeTrain.style.left = (i / (WISHES.length - 1)) * 100 + "%";
  driveRail(PROGS[i], dur, "power2.inOut", () => {
    chugStop();
    switchTheme(STATION_THEMES[i] || "journey"); /* har station ki apni dhun */
    train.classList.remove("moving");
    currentStop = i;
    routeDots[i].classList.add("reached");
    routeNames.children[i].classList.add("reached");
    routeLine.style.setProperty("--route-progress", i / (WISHES.length - 1));
    hint.textContent = `Station ${i + 1}/${WISHES.length} · ${WISHES[i].name} — gift khol! 🎁`;
    const gift = stations[i].querySelector(".gift");
    gsap.fromTo(gift, { scale: 0, y: 30 }, { scale: 1, y: 0, duration: 0.6, ease: "back.out(2)" });
    gift.classList.add("ready");
    SFX.pop();
    gsap.to(camBias, { y: 185, duration: 0.9, ease: "power2.out", onUpdate: camTick });
  });
}

/* gift open par background me asli rockets 🎆 */
let journeyEng = null;
function journeyBursts() {
  const cv = document.getElementById("journeySky");
  if (!cv) return;
  cv.hidden = false;
  journeyEng = journeyEng || startSkyEngine(cv, true);
  for (let k = 0; k < 2; k++) {
    setTimeout(() => {
      SFX.whoosh();
      journeyEng.fire(0.15 + Math.random() * 0.7, 0.12 + Math.random() * 0.25, (x, y) => {
        SFX.boom(); SFX.crackle();
        journeyEng.burst(x, y, 130, 7.5);
      });
    }, k * 750);
  }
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
  SFX.chime();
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
    SFX.pop(); SFX.crackle();
    journeyBursts(); /* background me asli rocket fatte hai 🎆 */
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
  document.getElementById("task").classList.remove("locked");
  switchTheme("quiz");
  levelSplash("LEVEL 7 🧠 FINAL TEST — 10 SAWAL");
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
  SFX.stamp(); setTimeout(() => SFX.yay(), 250);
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
  if (!ticketBooked) {
    /* WT ka zamana gaya — pehle ticket! */
    SFX.nah();
    hint.textContent = "Oye! Bina ticket? Muft ki savari nahi chalegi 😤 Pehle ticket book kar 🎫";
    gsap.fromTo(boardBtn, { x: -7 }, { x: 7, duration: 0.06, repeat: 7, yoyo: true, clearProps: "x" });
    setTimeout(() => document.getElementById("bookBtn").scrollIntoView({ behavior: "smooth", block: "center" }), 600);
    return;
  }
  journeyStarted = true;
  boardBtn.classList.add("gone");
  levelSplash("LEVEL 6 🚂 THE JOURNEY", trainArrives);
});

function trainArrives() {
  hint.textContent = "Hunter Superfast Exp platform pe aa rahi hai… 🚂";
  horn();
  chugStart();
  train.classList.add("moving");
  driveRail(P_BOARD, reduceMotion ? 0.8 : 4, "power2.inOut", () => {
    chugStop();
    train.classList.remove("moving");
    boardPassenger();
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
      SFX.beep(880); SFX.yay();
      gsap.fromTo(num, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" });
      setTimeout(() => { cd.hidden = true; driveTo(0); }, 900);
      return;
    }
    num.textContent = n;
    SFX.beep(540 + n * 70);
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
    SFX.beep(n <= 3 ? 740 : 560);
    gsap.fromTo(num, { scale: 2.6, opacity: 0, rotationX: -80 }, { scale: 1, opacity: 1, rotationX: 0, duration: 0.6, ease: "back.out(1.8)" });
    if (n <= 3) nyFw.burst(nyFw.el.width * Math.random(), nyFw.el.height * 0.3 * Math.random() + 40, 30);
    n--;
    setTimeout(step, n < 3 ? 1100 : 800);
  };
  step();
});

function nyWishReveal() {
  nyWishOn = true;
  switchTheme("wish");
  SFX.boom(); SFX.crackle(12);
  setTimeout(() => SFX.yay(), 450);
  setTimeout(() => { SFX.boom(); SFX.crackle(8); }, 900);
  setTimeout(() => SFX.boom(), 1700);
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
    if (Math.random() < 0.4) SFX.crackle(3);
  }
}, 1500);

/* ---- level splash: har phase ek game level ---- */
function levelSplash(text, cb) {
  SFX.level();
  const d = document.createElement("div");
  d.className = "level-splash";
  d.innerHTML = `<span>${text}</span>`;
  document.body.appendChild(d);
  gsap.fromTo(d.firstChild, { scale: 0.4, opacity: 0, rotationX: -60 }, { scale: 1, opacity: 1, rotationX: 0, duration: 0.5, ease: "back.out(1.8)" });
  setTimeout(() => {
    gsap.to(d, { opacity: 0, duration: 0.4, onComplete: () => { d.remove(); cb && cb(); } });
  }, 1400);
}

function showScreen(fromId, toId) {
  const from = document.getElementById(fromId), to = document.getElementById(toId);
  gsap.to(from, { opacity: 0, y: -30, duration: 0.35, onComplete: () => {
    from.hidden = true; from.style.opacity = ""; from.style.transform = "";
    to.hidden = false;
    gsap.fromTo(to, { opacity: 0, y: 40, rotationX: 18 }, { opacity: 1, y: 0, rotationX: 0, duration: 0.6, ease: "power3.out" });
  }});
}

/* ============ LEVEL 2: ROCKET NIGHT SHOW 🚀 ============ */
document.getElementById("nyEnter").addEventListener("click", () => {
  switchTheme("rocket");
  levelSplash("LEVEL 2 🚀 ROCKET NIGHT SHOW", () => showScreen("nyWish", "rocketScreen"));
  nyWishOn = false;
});

const rocket = document.getElementById("rocket");

/* ---- REAL SKY SHOW: canvas pe 5 rocket, pehle se naam banta hai, baaki se note girte hai ---- */
const NOTE_BURSTS = [
  "🙏 Akal aa jaye tujhe is saal",
  "🏋️‍♀️ Gym 4 din se zyada chal jaye",
  "⏰ '5 min' sach me 5 min ho",
  "🎭 Drama 50% off ho jaye 2027 me",
  "📞 43 missed calls ka world record na toote",
  "🤳 147 selfie → 1 post, ratio sudhar ja",
  "🧠 Overthinking ka chashma utaar is saal",
  "😤 'Kuch nahi yaar, tu bata' bolna band kar",
  "❤️ Baaki sab badal ja, par aisi hi pagal rehna",
];
let stopSkyShow = null;
let skyCtl = null;

function startSkyEngine(canvasEl, transparent) {
  const cv = canvasEl || document.getElementById("skyShow");
  cv.hidden = false;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const W = (cv.width = innerWidth * DPR);
  const H = (cv.height = innerHeight * DPR);
  cv.style.width = innerWidth + "px";
  cv.style.height = innerHeight + "px";
  const x2 = cv.getContext("2d");
  const COLORS = ["#ffd98e", "#ffb03a", "#ff6b8a", "#b89aff", "#fff4e6"];
  const rockets = [], parts = [], seekers = [];
  let flash = 0, running = true;

  function launch(xf, apexf, onBoom, col) {
    rockets.push({
      x: W * xf, y: H + 30, wob: Math.random() * 6.28,
      vy: -(H * 0.0085 + Math.random() * H * 0.0015),
      apex: H * apexf, onBoom, col: col || "#ffd98e",
    });
  }
  function burst(x, y, n, pow, palette) {
    const pal = palette || COLORS;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = Math.sqrt(Math.random()) * pow * DPR;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 1, dk: 0.006 + Math.random() * 0.012,
        c: pal[(Math.random() * pal.length) | 0], r: (1.1 + Math.random() * 1.7) * DPR });
    }
    flash = Math.min(1, flash + 0.5);
  }
  /* patakhe ke particles se naam likhna */
  function nameInSky(cx, cy, text, maxFs) {
    const off = document.createElement("canvas");
    const probe = off.getContext("2d");
    let fs = (maxFs || 150) * DPR;
    probe.font = `900 ${fs}px 'Bricolage Grotesque', sans-serif`;
    const tw = probe.measureText(text).width;
    if (tw > W * 0.92) fs *= (W * 0.92) / tw;
    off.width = Math.ceil(W * 0.96);
    off.height = Math.ceil(fs * 1.4);
    const o = off.getContext("2d");
    o.font = `900 ${fs}px 'Bricolage Grotesque', sans-serif`;
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.fillStyle = "#fff";
    o.fillText(text, off.width / 2, off.height / 2);
    const d = o.getImageData(0, 0, off.width, off.height).data;
    const step = Math.max(3, Math.round(fs / 24));
    for (let yy = 0; yy < off.height; yy += step)
      for (let xx = 0; xx < off.width; xx += step)
        if (d[(yy * off.width + xx) * 4 + 3] > 120)
          seekers.push({
            x: cx + (Math.random() * 90 - 45) * DPR, y: cy + (Math.random() * 90 - 45) * DPR,
            tx: cx - off.width / 2 + xx, ty: cy - off.height / 2 + yy,
            c: Math.random() < 0.72 ? "#ffd98e" : "#ff6b8a",
            r: (1 + Math.random() * 1.2) * DPR, tw: Math.random() * 6.28,
          });
  }
  /* burst point se note nikalta hai */
  function noteAt(xpx, ypx, txt) {
    const sp = document.createElement("p");
    sp.className = "note-burst";
    sp.textContent = txt;
    sp.style.left = Math.min(Math.max(xpx, innerWidth * 0.26), innerWidth * 0.74) + "px";
    sp.style.top = ypx + "px";
    nyIntro.appendChild(sp);
    gsap.set(sp, { xPercent: -50, yPercent: -50 });
    gsap.fromTo(sp, { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2)" });
    gsap.to(sp, { y: -40, duration: 4.4, ease: "power1.out" });
    gsap.to(sp, { opacity: 0, duration: 0.6, delay: 3.8, onComplete: () => sp.remove() });
  }

  function tick() {
    if (!running) return;
    x2.globalCompositeOperation = "source-over";
    if (transparent) {
      x2.clearRect(0, 0, W, H);
    } else {
      x2.fillStyle = "rgba(10, 8, 31, 0.24)";
      x2.fillRect(0, 0, W, H);
      if (flash > 0) {
        x2.fillStyle = `rgba(255, 236, 200, ${flash * 0.16})`;
        x2.fillRect(0, 0, W, H);
        flash -= 0.06;
      }
    }
    x2.globalCompositeOperation = "lighter";
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.wob += 0.3;
      r.x += Math.sin(r.wob) * 0.6 * DPR;
      r.y += r.vy;
      r.vy *= 0.991;
      /* ghana spark trail */
      for (let k = 0; k < 2; k++)
        parts.push({ x: r.x + (Math.random() * 5 - 2.5) * DPR, y: r.y + (14 + Math.random() * 6) * DPR,
          vx: (Math.random() * 1.4 - 0.7) * DPR, vy: (1.8 + Math.random() * 1.4) * DPR,
          life: 0.75, dk: 0.028, c: Math.random() < 0.7 ? "#ffca7a" : "#ff9a5e", r: (0.8 + Math.random()) * DPR });
      /* real rocket shape: glow + nose + body + phadphadata flame */
      x2.save();
      x2.translate(r.x, r.y);
      x2.rotate(Math.sin(r.wob) * 0.08);
      const gl = x2.createRadialGradient(0, 0, 0, 0, 0, 24 * DPR);
      gl.addColorStop(0, "rgba(255,240,200,.45)");
      gl.addColorStop(1, "rgba(255,240,200,0)");
      x2.fillStyle = gl;
      x2.beginPath(); x2.arc(0, 0, 24 * DPR, 0, 6.29); x2.fill();
      x2.fillStyle = r.col;
      x2.fillRect(-2.8 * DPR, -8 * DPR, 5.6 * DPR, 15 * DPR);
      x2.fillStyle = "#fff8ec";
      x2.beginPath();
      x2.moveTo(0, -15 * DPR); x2.lineTo(-2.8 * DPR, -7.5 * DPR); x2.lineTo(2.8 * DPR, -7.5 * DPR);
      x2.closePath(); x2.fill();
      const fl = (11 + Math.random() * 10) * DPR;
      x2.fillStyle = "#ffca7a";
      x2.beginPath();
      x2.moveTo(-2.2 * DPR, 7 * DPR); x2.lineTo(2.2 * DPR, 7 * DPR); x2.lineTo(0, 7 * DPR + fl);
      x2.closePath(); x2.fill();
      x2.fillStyle = "#fff4d6";
      x2.beginPath();
      x2.moveTo(-1.1 * DPR, 7 * DPR); x2.lineTo(1.1 * DPR, 7 * DPR); x2.lineTo(0, 7 * DPR + fl * 0.55);
      x2.closePath(); x2.fill();
      x2.restore();
      if (r.y <= r.apex || r.vy > -1.0 * DPR) {
        rockets.splice(i, 1);
        r.onBoom(r.x, r.y);
      }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.045 * DPR; /* drag + gravity */
      p.life -= p.dk;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      x2.globalAlpha = Math.max(p.life, 0);
      x2.fillStyle = p.c;
      x2.beginPath(); x2.arc(p.x, p.y, p.r * (0.6 + p.life * 0.6), 0, 6.29); x2.fill();
    }
    for (const s of seekers) {
      s.x += (s.tx - s.x) * 0.075;
      s.y += (s.ty - s.y) * 0.075;
      s.tw += 0.25;
      x2.globalAlpha = 0.55 + Math.sin(s.tw) * 0.45;
      x2.fillStyle = s.c;
      x2.beginPath(); x2.arc(s.x, s.y, s.r, 0, 6.29); x2.fill();
    }
    x2.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  tick();

  return {
    DPR, W, H,
    fire: launch, burst, nameInSky, noteAt,
    stop: () => { running = false; cv.hidden = true; },
  };
}

/* ---- 10 rocket, sab Diya khud jalayegi 🔥 ---- */
const MINI_X = [3, 13, 23, 33, 43, 57, 67, 77, 87];
const MINI_COLS = ["#ff6b8a", "#ffb03a", "#b89aff", "#5ad1b3", "#ff8e5e", "#ffd98e", "#f07ab8", "#8ab4ff", "#6de08c"];
let litCount = 0;

(function buildMiniRockets() {
  const wrap = document.getElementById("miniRockets");
  MINI_X.forEach((lx, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mini-rocket";
    b.setAttribute("aria-label", "Rocket jala");
    b.style.left = lx + "%";
    b.style.setProperty("--c", MINI_COLS[i]);
    b.style.setProperty("--h", 38 + Math.round(Math.random() * 24) + "px");
    b.style.rotate = (Math.random() * 7 - 3.5).toFixed(1) + "deg";
    b.innerHTML = `<span class="mr-tip"></span><span class="mr-body"></span><span class="mr-stick"></span><span class="mr-fuse"></span>`;
    b.addEventListener("click", () => fireMini(b));
    wrap.appendChild(b);
  });
})();

function updateRocketCount() {
  const el = document.getElementById("rocketCount");
  el.hidden = false;
  el.textContent =
    litCount >= 10 ? "🧨 10/10 — poora aasman tera ho gaya 🌌"
    : litCount === 1 ? "🧨 1/10 jala — ab baaki 9 TU jalayegi. Tap kar 👇"
    : `🧨 ${litCount}/10 jale — ruk mat, aur jala 🔥`;
}

let flightBusy = false;

/* agla rocket pad pe pop karke aata hai — ek baar me sirf ek */
function showNextMini() {
  const nxt = document.querySelector(".mini-rocket:not([data-lit]):not(.show)");
  if (!nxt) return;
  nxt.classList.add("show");
  gsap.fromTo(nxt, { scale: 0, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 0.92, duration: 0.45, ease: "back.out(2.2)" });
}

function flashCountMsg(msg) {
  const el = document.getElementById("rocketCount");
  const old = el.textContent;
  el.textContent = msg;
  setTimeout(() => { if (el.textContent === msg) el.textContent = old; }, 1300);
}

function fireMini(b) {
  if (b.dataset.lit || !skyCtl) return;
  if (flightBusy) { flashCountMsg("Oye oye! Ek ek karke 😤 pehla phatne de"); return; }
  flightBusy = true;
  b.dataset.lit = "1";
  const fuse = b.querySelector(".mr-fuse");
  fuse.classList.add("burning");
  SFX.crackle(4);
  setTimeout(() => {
    const r = b.getBoundingClientRect();
    const xf = (r.left + r.width / 2) / innerWidth;
    b.style.visibility = "hidden";
    const myIdx = litCount; /* big rocket ke baad 1..9 */
    litCount++;
    updateRocketCount();
    const apex = 0.38 + (myIdx % 3) * 0.08;
    const col = b.style.getPropertyValue("--c").trim() || "#ffd98e";
    SFX.whoosh();
    skyCtl.fire(xf, apex, (x, y) => {
      setTimeout(() => { flightBusy = false; showNextMini(); }, 650);
      SFX.boom(); SFX.crackle();
      /* har rocket ke phatne se ek note girta hai */
      skyCtl.burst(x, y, 110 + Math.random() * 60, 6.5 + Math.random() * 2.5);
      setTimeout(() => skyCtl.noteAt(x / skyCtl.DPR, y / skyCtl.DPR, NOTE_BURSTS[myIdx - 1]), 300);
      if (Math.random() < 0.5) {
        setTimeout(() => {
          for (let k = 0; k < 3; k++)
            skyCtl.burst(x + (Math.random() * 260 - 130) * skyCtl.DPR, y + (Math.random() * 160 - 80) * skyCtl.DPR, 26, 3.2);
        }, 450);
      }
      if (litCount >= 10) {
        setTimeout(() => {
          const nxt = document.getElementById("rocketNext");
          nxt.hidden = false;
          gsap.fromTo(nxt, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
        }, 2200);
      }
    }, col);
  }, 450);
}

document.getElementById("lightRocket").addEventListener("click", function () {
  this.disabled = true;
  this.textContent = "🔥 Bhaag peeche!!";
  const spark = document.getElementById("fuseSpark");
  spark.hidden = false;
  SFX.crackle(7);
  /* fuse jalta hai */
  gsap.fromTo(spark, { scale: 0.6 }, { scale: 1.3, duration: 0.12, repeat: 9, yoyo: true });
  setTimeout(() => {
    spark.hidden = true;
    document.getElementById("rocketFlame").hidden = false;
    SFX.whoosh();
    gsap.to("#launchPad", { x: 3, duration: 0.05, repeat: 11, yoyo: true }); // dharti hili
    skyCtl = skyCtl || startSkyEngine();
    /* trail sparks while flying */
    const trail = setInterval(() => {
      const r = rocket.getBoundingClientRect();
      if (r.bottom < 0) return;
      const t = document.createElement("span");
      t.className = "trail-spark";
      t.style.left = r.left + r.width / 2 + (Math.random() * 10 - 5) + "px";
      t.style.top = r.bottom - 14 + "px";
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 700);
    }, 40);
    gsap.to(rocket, {
      y: -window.innerHeight * 1.25, x: 30, rotation: 3,
      duration: reduceMotion ? 0.6 : 1.7, ease: "power3.in",
      onComplete: () => {
        clearInterval(trail);
        /* 💥 naam aasman me — patakhe ke particles se */
        SFX.boom(); SFX.crackle();
        skyCtl.burst(skyCtl.W * 0.5, skyCtl.H * 0.28, 170, 8.5);
        setTimeout(() => skyCtl.nameInSky(skyCtl.W * 0.5, skyCtl.H * 0.2, "KUTTIYA ❤"), 350);
        litCount = 1;
        updateRocketCount();
        /* sky saaf dikhe — upar ka text hata, minis armed */
        gsap.to(["#rocketScreen .lvl-tag", "#rocketScreen .ny-ask2", "#rocketHint", "#lightRocket"],
          { opacity: 0, duration: 0.6, onComplete: () => { document.getElementById("lightRocket").style.display = "none"; } });
        document.getElementById("miniRockets").classList.add("armed");
        showNextMini(); /* pehla chhota rocket pad pe aata hai */
        stopSkyShow = skyCtl.stop;
      },
    });
  }, 1300);
});

/* ============ LEVEL 3: WISHING NOTE ✍️ ============ */
const NOTE_TEXT =
  "Naya saal shuru ho gaya hai, toh soch kuch meetha likh du... par jhooth kyu bolu. " +
  "Saal bhar tune mera dimag khaya, 847 baar 'kuch nahi yaar' bola, har jagah 2 ghante late aayi, " +
  "aur meri ek movie ke time pe 43 missed calls diye. World record hai ye. 🏆 " +
  "Par ab sach — tu pagal hai, ziddi hai, drama queen hai, Kuttiya bhi hai... par meri best dost hai. " +
  "2020 se jhel raha hu, 2027 me bhi jhelunga, full warranty ke saath. " +
  "Bas thodi akal le lena is saal, baaki kuch mat badalna. Happy New Year meri pagal! ❤️";

document.getElementById("rocketNext").addEventListener("click", () => {
  if (stopSkyShow) { stopSkyShow(); stopSkyShow = null; }
  switchTheme("note");
  levelSplash("LEVEL 3 ✍️ WISHING NOTE", () => {
    showScreen("rocketScreen", "noteScreen");
    setTimeout(typeNote, 700);
  });
});

let noteTyped = false;
function typeNote() {
  const body = document.getElementById("noteBody");
  let i = 0;
  const tick = setInterval(() => {
    if (noteTyped || i >= NOTE_TEXT.length) {
      clearInterval(tick);
      finishNote();
      return;
    }
    body.textContent += NOTE_TEXT[i++];
    if (i % 3 === 0) SFX.tick();
  }, reduceMotion ? 4 : 34);
  document.getElementById("notePaper").addEventListener("click", () => (noteTyped = true), { once: true });
}
function finishNote() {
  if (document.getElementById("noteSign").hidden === false) return;
  document.getElementById("noteBody").textContent = NOTE_TEXT;
  const sign = document.getElementById("noteSign");
  sign.hidden = false;
  gsap.fromTo(sign, { opacity: 0 }, { opacity: 1, duration: 0.6 });
  document.getElementById("noteHint").textContent = "Ro mat. Kajal beh jayega. 😭";
  const nxt = document.getElementById("noteNext");
  nxt.hidden = false;
  gsap.fromTo(nxt, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
}

/* ============ LEVEL 4: CHEERS 🥂 ============ */
document.getElementById("noteNext").addEventListener("click", () => {
  switchTheme("cheers");
  levelSplash("LEVEL 4 🥂 CHEERS WITH BESTIE", () => showScreen("noteScreen", "cheersScreen"));
});

/* --- 3-phase cheers game: BHAR → BOL → TAKRA --- */
const juiceEl = document.getElementById("juiceLvl");
const fillPctEl = document.getElementById("fillPct");
const pourBtn = document.getElementById("pourBtn");
const pourBottle = document.getElementById("pourBottle");
let juice = 0, pourTick = null, pourDone = false;

function setJuice(v) {
  juice = Math.max(0, Math.min(104, v));
  juiceEl.style.height = Math.min(juice, 100) + "%";
  fillPctEl.textContent = Math.round(Math.min(juice, 100)) + "%";
}

function startPour(e) {
  if (pourDone) return;
  e.preventDefault();
  pourBottle.hidden = false;
  pourStart();
  gsap.fromTo(pourBottle, { y: -4 }, { y: 2, duration: 0.18, repeat: -1, yoyo: true });
  clearInterval(pourTick);
  pourTick = setInterval(() => {
    setJuice(juice + 1.6);
    if (juice >= 104) spillJuice();
  }, 50);
}
function stopPour() {
  if (pourDone || !pourTick) return;
  clearInterval(pourTick);
  pourTick = null;
  pourStop();
  gsap.killTweensOf(pourBottle);
  pourBottle.hidden = true;
  if (juice >= 60 && juice <= 100) {
    pourDone = true;
    document.getElementById("cheersLine").textContent =
      juice > 92 ? "Full tank?! 😳 Pakka juice hi hai na ye…" : "Wah, kaam ka kaam kar diya — rare moment 📸";
    pourBtn.style.display = "none";
    const tp = document.getElementById("toastPick");
    tp.hidden = false;
    gsap.fromTo(tp, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
  } else if (juice > 0) {
    document.getElementById("cheersLine").textContent = "Itne me kya hoga? 😒 Kanjoosi mat kar — kam se kam 60% bhar";
  }
}
function spillJuice() {
  clearInterval(pourTick);
  pourTick = null;
  pourStop();
  SFX.nah();
  gsap.killTweensOf(pourBottle);
  pourBottle.hidden = true;
  const g = document.getElementById("glassR").getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const d = document.createElement("span");
    d.className = "cg-drop";
    d.style.left = g.left + Math.random() * g.width + "px";
    d.style.top = g.top - 6 + "px";
    document.body.appendChild(d);
    gsap.to(d, { y: 90 + Math.random() * 60, x: Math.random() * 60 - 30, opacity: 0,
      duration: 0.7 + Math.random() * 0.4, ease: "power1.in", onComplete: () => d.remove() });
  }
  document.getElementById("cheersLine").textContent = "DEKH! Gira diya na 🤦‍♂️ Poora counter chipchipa ho gaya… phirse bhar";
  gsap.fromTo("#glassR", { x: -4 }, { x: 4, duration: 0.06, repeat: 7, yoyo: true, clearProps: "x" });
  setJuice(0);
}
pourBtn.addEventListener("pointerdown", startPour);
["pointerup", "pointerleave", "pointercancel"].forEach((ev) => pourBtn.addEventListener(ev, stopPour));

/* phase 2: kis ke naam ka toast */
const TOAST_REACTS = [
  "2027 ke naam? Thoda boring… par chalega 😒 Ab ZOR se takra 👇",
  "Awww dosti ke naam ❤️ Senti ho gayi na — screenshot le raha hu 😏 Ab takra 👇",
  "Teri bezzati kabhi band nahi hogi beta 😂 Phir bhi cheers — ab takra 👇",
];
document.querySelectorAll(".toast-opt").forEach((b, i) => {
  b.addEventListener("click", () => {
    SFX.yay();
    document.getElementById("cheersLine").textContent = TOAST_REACTS[i];
    document.getElementById("toastPick").hidden = true;
    const cb = document.getElementById("clinkBtn"), pw = document.getElementById("powerWrap");
    cb.hidden = false;
    pw.hidden = false;
    gsap.fromTo([pw, cb], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 });
  });
});

/* phase 3: zor se takra — power meter, fatafat tap */
let clinkPower = 0, clinkDecay = null, clinked = false;
document.getElementById("clinkBtn").addEventListener("click", function () {
  if (clinked) return;
  clinkPower = Math.min(100, clinkPower + 15);
  SFX.pop();
  document.getElementById("powerBar").style.width = clinkPower + "%";
  gsap.fromTo(this, { scale: 1.07 }, { scale: 1, duration: 0.15 });
  if (!clinkDecay)
    clinkDecay = setInterval(() => {
      if (clinked) return;
      clinkPower = Math.max(0, clinkPower - 1.4);
      document.getElementById("powerBar").style.width = clinkPower + "%";
      if (clinkPower === 0) document.getElementById("cheersLine").textContent = "Itni dheere? 👵 Fatafat tap kar, power girti ja rahi hai!";
    }, 60);
  if (clinkPower >= 100) doClink(this);
});
function doClink(btn) {
  clinked = true;
  clearInterval(clinkDecay);
  btn.style.display = "none";
  const L = document.getElementById("glassL"), R = document.getElementById("glassR");
  gsap.to(L, { x: 52, rotation: 14, duration: 0.3, ease: "power3.in" });
  gsap.to(R, { x: -52, rotation: -14, duration: 0.3, ease: "power3.in", onComplete: () => {
    const ting = document.getElementById("ting");
    ting.hidden = false;
    SFX.ting(); SFX.yay(); SFX.crackle(6);
    gsap.fromTo(ting, { scale: 0.3, opacity: 0 }, { scale: 1.4, opacity: 1, duration: 0.35, ease: "back.out(2)" });
    confettiAt(ting);
    gsap.fromTo("#cheersScreen", { x: -7 }, { x: 7, duration: 0.05, repeat: 9, yoyo: true, clearProps: "x" });
    gsap.to([L, R], { x: 0, rotation: 0, duration: 0.7, delay: 0.35, ease: "elastic.out(1,.4)" });
    document.getElementById("cheersLine").textContent = "TING!!! 🔔 Itni zor se mara ki 2026 bhi sun ke bhaag gaya 😌";
    setTimeout(() => {
      document.getElementById("powerWrap").hidden = true;
      const done = document.getElementById("cheersDone");
      done.hidden = false;
      gsap.fromTo(done, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5 });
    }, 1100);
  }});
}

/* LEVEL 5: overlay band, hero/ticket pe */
document.getElementById("nyEnter2").addEventListener("click", () => {
  switchTheme("journey");
  nyIntro.classList.add("closed");
  document.body.classList.remove("intro-open");
  gsap.to(nyIntro, { yPercent: -100, duration: 0.9, ease: "power3.inOut", onComplete: () => {
    nyIntro.style.display = "none";
    levelSplash("LEVEL 5 🎫 TICKET & BOARDING");
  }});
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

/* ---- 10 sawal: 9 MCQ + Q10 bhagne wala button ---- */
const QUIZ = [
  { q: "Q1. Humari dosti kab shuru hui thi?",
    opts: [["2020, best decision of my life 😌", true, ""], ["Yaad nahi 🤡", false, "Wah. 7 saal bhula di? Scratch card cancel karu? 😤"], ["Kal hi toh hui thi", false, "Kal? KAL?? Nikal yahan se 😂"]] },
  { q: "Q2. '5 min mein aa rahi hu' ka asli matlab?",
    opts: [["Sach me 5 minute", false, "Hasado mat. Tune aaj tak ghadi dekhi hi nahi 🕐😂"], ["Minimum 2 ghante 🐢", true, ""], ["Mai kabhi late nahi hoti 🤥", false, "Jhooth ka bhi ek level hota hai madam 💀"]] },
  { q: "Q3. Mai tera call kyu nahi uthata?",
    opts: [["Movie dekh raha hota hai 🍿", true, ""], ["Phone kharab rehta hai", false, "Phone theek hai, intention kharab hai 😂 Dusra try kar"], ["Usko meri kadar nahi", false, "Senti mat ho, picture chal rahi thi bas 🎬"]] },
  { q: "Q4. Teri 2 ghante ki call ka summary kya hota hai?",
    opts: [["Deep life discussion", false, "Deep? 'Usne story kyu dali' deep nahi hota 😭"], ["'Kuch nahi yaar, tu bata' 😂", true, ""], ["Important baatein", false, "Important = kis ne kya pehna tha? 🙄"]] },
  { q: "Q5. 147 selfies me se post kitni hoti hai?",
    opts: [["Saari, sab mast hoti hai", false, "Camera roll ki taraf se FIR aayi hai 📱🚔"], ["Sirf 1 😌", true, ""], ["Mai selfie leti hi nahi", false, "Phone ka front camera gawah hai, jhooth mat bol 🤳"]] },
  { q: "Q6. Overthinking Nagar ki mayor kaun hai?",
    opts: [["Mai hi hu... okay fine 😭", true, ""], ["Mai toh chill rehti hu", false, "Chill? Raat 3 baje 'wo aisa kyu bola' sochne wali chill? 😂"], ["Abhishek", false, "Mai? Mai toh so jata hu, tu sochti rehti hai 😴"]] },
  { q: "Q7. Diya ko pyaar se kya bulate hai?",
    opts: [["Princess 👑", false, "Princess?? Bhai ye galat site pe aa gayi 😂"], ["Kuttiya 🐾❤️", true, ""], ["Madam ji", false, "Itni izzat? Yahan nahi milti 💀"]] },
  { q: "Q8. 2027 ka tera resolution kya hoga?",
    opts: [["Gym join karke 4 din me chhodna 🏋️‍♀️", true, ""], ["Is baar pakka complete karungi", false, "2024 se yahi sun raha hu 😂 Sahi wala chun"], ["Resolution banati hi nahi", false, "12 banaye the pichhli baar. List mere paas hai 📜"]] },
  { q: "Q9. Humari dosti ka asli secret kya hai?",
    opts: [["Mai jhelta hu, tu drama karti hai 😌", true, ""], ["Dono samajhdar hai", false, "Dono?? Ek hi samajhdar hai yahan, aur wo mai hu 😂"], ["Pata nahi chal raha", false, "7 saal ho gaye, ab toh pata kar le 🫡"]] },
];
let quizIdx = 0;
const quizCard = document.getElementById("quizCard");
const quizQ = document.getElementById("quizQ");
const quizOpts = document.getElementById("quizOpts");
const quizProgress = document.getElementById("quizProgress");

function renderQuiz() {
  const item = QUIZ[quizIdx];
  quizProgress.textContent = `Sawal ${quizIdx + 1}/10`;
  quizQ.textContent = item.q;
  quizOpts.innerHTML = "";
  /* options shuffle — har baar alag order */
  [...item.opts].sort(() => Math.random() - 0.5).forEach(([t, ok, taunt]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "quiz-btn quiz-opt";
    b.textContent = t;
    b.addEventListener("click", () => {
      if (ok) {
        quizTaunt.textContent = "Sahi jawab! 🎉";
        SFX.yay();
        confettiAt(b);
        quizIdx++;
        gsap.to(quizCard, { rotationY: 90, duration: 0.3, ease: "power2.in", onComplete: () => {
          if (quizIdx < QUIZ.length) {
            renderQuiz();
            gsap.fromTo(quizCard, { rotationY: -90 }, { rotationY: 0, duration: 0.3, ease: "power2.out" });
          } else {
            /* Q10: bhagne wala button */
            quizCard.hidden = true;
            quizProgress.textContent = "Sawal 10/10 — aakhri!";
            quizTaunt.textContent = "";
            const arena = document.getElementById("quizArena");
            arena.hidden = false;
            gsap.fromTo(arena, { opacity: 0, y: 30, rotationY: -90 }, { opacity: 1, y: 0, rotationY: 0, duration: 0.45 });
          }
        }});
      } else {
        quizTaunt.textContent = taunt;
        SFX.nah();
        b.classList.add("wrong-shake");
        gsap.fromTo(quizCard, { x: -10 }, { x: 0, duration: 0.4, ease: "elastic.out(1,.3)" });
        setTimeout(() => b.classList.remove("wrong-shake"), 600);
      }
    });
    quizOpts.appendChild(b);
  });
}
renderQuiz();

/* Q10 right answer → scratch card */
document.getElementById("rightBtn").addEventListener("click", () => {
  document.getElementById("quizStep").hidden = true;
  levelSplash("LEVEL 8 🪙 SCRATCH KAR");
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

  let scratching = false, done = false, lastScr = 0;
  const scratch = (e) => {
    if (!scratching || done) return;
    if (performance.now() - lastScr > 90) { SFX.scratch(); lastScr = performance.now(); }
    const r = c.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
    sx.globalCompositeOperation = "destination-out";
    sx.fillStyle = "#000"; /* opaque, warna .85 alpha se pixel kabhi 0 nahi hota */
    sx.beginPath();
    sx.arc(x, y, 26, 0, Math.PI * 2);
    sx.fill();
  };
  const checkDone = () => {
    if (done) return;
    const d = sx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 64) if (d[i] < 40) clear++;
    if (clear / (d.length / 64) > 0.45) {
      done = true;
      SFX.yay();
      c.style.transition = "opacity .8s";
      c.style.opacity = "0";
      document.getElementById("scratchHint").textContent = "Dekha? Itni mehnat pehli baar ki hogi tune 😂";
      setTimeout(startPatakha, 900);
    }
  };
  c.addEventListener("pointerdown", (e) => { scratching = true; scratch(e); });
  window.addEventListener("pointerup", () => { scratching = false; checkDone(); });
  c.addEventListener("pointermove", (e) => { scratch(e); });
  c.addEventListener("touchmove", (e) => { e.preventDefault(); scratching = true; scratch(e); }, { passive: false });
  c.addEventListener("touchend", () => { scratching = false; checkDone(); });
}

/* ============ LEVEL 9: PATAKHA PHODO 🧨 ============ */
function startPatakha() {
  switchTheme("patakha");
  document.getElementById("scratchStep").hidden = true;
  levelSplash("LEVEL 9 🧨 PATAKHA PHODO");
  const step = document.getElementById("patakhaStep");
  step.hidden = false;
  step.scrollIntoView({ behavior: "smooth", block: "center" });
  const arena = document.getElementById("patakhaArena");
  const countEl = document.getElementById("patakhaCount");
  let popped = 0, moveTimer = null;
  const cracker = document.createElement("button");
  cracker.type = "button";
  cracker.className = "cracker";
  cracker.textContent = "🧨";
  arena.appendChild(cracker);
  const place = () => {
    cracker.style.left = 5 + Math.random() * 80 + "%";
    cracker.style.top = 5 + Math.random() * 75 + "%";
    gsap.fromTo(cracker, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(2)" });
  };
  const schedule = () => {
    clearTimeout(moveTimer);
    moveTimer = setTimeout(() => { place(); schedule(); }, 1400); // bhagta hai!
  };
  cracker.addEventListener("click", () => {
    SFX.pop(); SFX.crackle(5);
    popped++;
    countEl.textContent = `Phode: ${popped}/8`;
    confettiAt(cracker);
    if (popped >= 8) {
      clearTimeout(moveTimer);
      cracker.remove();
      countEl.textContent = "Saare phod diye! 🔥 Reels waali speed kaam aa gayi 😂";
      setTimeout(unlockArrival, 800);
    } else {
      place(); schedule();
    }
  });
  place(); schedule();
}

/* unlock the final section */
function unlockArrival() {
  document.getElementById("patakhaStep").hidden = true;
  document.getElementById("taskDone").hidden = false;
}
document.getElementById("goArrival").addEventListener("click", () => {
  switchTheme("arrival");
  levelSplash("LEVEL 10 ❤️ PLATFORM 2027");
  arrival.classList.remove("locked");
  arrival.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        burst(canvas.width * Math.random(), canvas.height * (0.1 + Math.random() * 0.5), 70);
        if (i % 2 === 0) { SFX.boom(); SFX.crackle(5); }
      }, i * 200);
    }
  }, 800);
});

/* ============ GRAND FINALE 🎆 — poora aasman bhar jata hai ============ */
let finaleDone = false;
document.getElementById("boomBtn").addEventListener("click", () => {
  if (finaleDone) return;
  finaleDone = true;
  switchTheme("finale");
  const fin = document.getElementById("finale");
  fin.hidden = false;
  document.body.style.overflow = "hidden";
  gsap.fromTo(fin, { opacity: 0 }, { opacity: 1, duration: 0.8 });

  const eng = startSkyEngine(document.getElementById("finaleSky"));
  const PALS = [
    ["#ffd98e", "#ffb03a", "#fff4e6"],            /* sona */
    ["#ff6b8a", "#ff9ab0", "#ffd3dd"],            /* gulabi */
    ["#b89aff", "#8a6cf0", "#e0d4ff"],            /* baingani */
    ["#5ad1b3", "#8ef0d8", "#d2fff2"],            /* firozi */
    ["#ff8e5e", "#ffc27a", "#ffe9c9"],            /* narangi */
    ["#8ab4ff", "#bcd4ff", "#fff4e6"],            /* aasmani */
  ];
  /* 10 bade rocket — alag jagah, alag rang, aasman bhar jaye */
  const XS = [0.5, 0.18, 0.82, 0.32, 0.68, 0.1, 0.9, 0.42, 0.58, 0.25];
  XS.forEach((xf, i) => {
    setTimeout(() => {
      SFX.whoosh();
      eng.fire(xf, 0.1 + Math.random() * 0.32, (x, y) => {
        const pal = PALS[i % PALS.length];
        SFX.boom(); SFX.crackle();
        eng.burst(x, y, 160 + Math.random() * 80, 8 + Math.random() * 3.5, pal);
        /* double-dhamaka crackle */
        setTimeout(() => {
          for (let k = 0; k < 4; k++)
            eng.burst(x + (Math.random() * 320 - 160) * eng.DPR, y + (Math.random() * 200 - 100) * eng.DPR, 34, 3.6, pal);
        }, 420);
      }, PALS[i % PALS.length][0]);
    }, 600 + i * 850);
  });
  /* beech me: aasman pe naam — patakhe ke particles se */
  setTimeout(() => {
    eng.nameInSky(eng.W * 0.5, eng.H * 0.12, "HAPPY NEW YEAR", 74);
    eng.nameInSky(eng.W * 0.5, eng.H * 0.27, "KUTTIYA ❤", 150);
  }, 3400);
  /* chhote ambient patakhe chalte rehte hai */
  const amb = setInterval(() => {
    eng.burst(eng.W * (0.06 + Math.random() * 0.88), eng.H * (0.05 + Math.random() * 0.4), 40, 4.5, PALS[(Math.random() * PALS.length) | 0]);
  }, 1300);
  /* the end */
  setTimeout(() => {
    const end = document.getElementById("finaleEnd");
    SFX.yay();
    end.hidden = false;
    gsap.fromTo(end, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.8 });
  }, 600 + 10 * 850 + 2600);
  document.getElementById("replayBtn").addEventListener("click", () => {
    clearInterval(amb);
    eng.stop();
    location.reload();
  });
});
