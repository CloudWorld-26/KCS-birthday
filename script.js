/* =====================================================================
   ✏️  EDIT ONLY THIS SECTION TO PERSONALISE THE WEBSITE
   Keep the quotes and commas. Text inside `backticks` may span lines.
   ===================================================================== */
const MEDIA = ".";

const birthdayConfig = {
  husbandName: "Krushna",
  nickname: "Gelhu",
  wifeName: "Sneha",
  birthdayMessage: "Happy Birthday, My Love!",

  intro: {
    line1: "Some people make life beautiful...",
    line2: "And one of them is You, Mr.Gelhu \u2764\uFE0F",
    greeting: "Hey, My Handsome Husband!",
    subtitle: "Your gelhu has created a little world of love, memories and surprises just for you...",
    footer: "Made with endless love by Mrs. Gelhu \u2764\uFE0F"
  },

  // Photos: add or remove lines freely. Leave date as "" to hide it.
  memories: [
    { image: `${MEDIA}/images/photo1.jpg`, date: "", caption: "A moment I will always keep close to my heart." },
    { image: `${MEDIA}/images/photo2.jpg`, date: "", caption: "Your smile is my favourite view." },
    { image: `${MEDIA}/images/photo3.jpg`, date: "", caption: "Every second with you becomes a beautiful memory." },
    { image: `${MEDIA}/images/photo4.jpg`, date: "", caption: "My favourite place will always be beside you." },
    { image: `${MEDIA}/images/photo5.jpg`, date: "", caption: "With you, even silence feels like home." },
    { image: `${MEDIA}/images/photo6.jpg`, date: "", caption: "The day my heart smiled a little more." },
    { image: `${MEDIA}/images/photo7.jpg`, date: "", caption: "Us, being us. My favourite kind of happy." },
    { image: `${MEDIA}/images/photo8.jpg`, date: "", caption: "I would choose this moment again and again." },
    { image: `${MEDIA}/images/photo9.jpg`, date: "", caption: "Hand in hand, wherever life takes us." },
    { image: `${MEDIA}/images/photo10.jpg`, date: "", caption: "You are my today, my tomorrow, and my forever." }
  ],

  // poster is an optional cover picture, e.g. `${MEDIA}/images/cover1.jpg`
  // For Google Drive videos, paste the full share link — it will be embedded automatically.
  videos: [
    { src: "https://drive.google.com/file/d/1J3aUD5l9KwTxp-LKYfBnOfpVBT2q5bQ7/view?usp=sharing", poster: "", caption: "Little moments, endless happiness." },
    { src: "https://drive.google.com/file/d/1hQ0waru5Ut37NLui3skN0tKpv1G5gcBJ/view?usp=sharing", poster: "", caption: "One of Birthday Memories." }
  ],

  // photo is optional. date can be any text, e.g. "14 February 2022".
  timeline: [
    { title: "The Beginning", date: "18 june 2021", icon: "\u2726", photo: "", text: "Every beautiful journey has a beginning. Mine became special when you entered my life." },
    { title: "Our Special Moments", date: "05 December 2021", icon: "\uD83D\uDC8D", photo: "", text: "Slowly, ordinary days became extraordinary because we shared them together." },
    { title: "Forever Together", date: "20 February 2022", icon: "\u221E", photo: "", text: "Through every smile, every challenge and every little adventure, I found my forever person." },
    { title: "Today And Always", date: "30 December 2026", icon: "\u2764", photo: "", text: "Today, I celebrate not only your birthday but also the happiness of having you in my life." }
  ],

  // Add more songs to show the previous / next buttons.
  songs: [
    { title: "Our Song", artist: "Artist Name", src: `${MEDIA}/audio/our-song.mp3` }
  ],

  // A blank line starts a new paragraph.
  loveLetter: `My Handsome Husband,

I don't know how to express how much you mean to me, but today I want to remind you of something special.

You are not just my husband; you are my happiness, my strength, my comfort and my favourite person.

Every moment with you is a beautiful memory. Thank you for being part of my life, for your love, your care, and for making even ordinary days feel special.

I may not always have the perfect words, but I promise to keep choosing you, supporting you, respecting you and loving you through every season of life.

On your birthday, my only wish is that your life becomes filled with happiness, success, peace and everything your heart desires.

No matter where life takes us, remember that you will always have my heart.

Happy Birthday, my love!

Forever yours,
Your Mrs. Gelhu \u2764\uFE0F`,

  finalMessage: `Another year older, but forever the same person I fell in love with.

May your smile never fade, may your dreams come true, and may our love grow stronger with every passing year.

Today is your day, my love. Celebrate it knowing that you are deeply loved.

I LOVE YOU, Mr. Husband! \u2764\uFE0F

Forever & Always,
Your Mrs. Gelhu`
};
/* ====================== END OF EDITABLE SECTION ====================== */

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cfg = birthdayConfig;

/** Create an element. textContent is used so config text is always safe. */
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
const paragraphs = text => text.split(/\n\s*\n/).map(t => el("p", { textContent: t.trim() }));
const fmt = s => Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
function fallback(path, label) {
  return el("div", { className: "fallback" }, el("strong", { textContent: label }), el("span", { textContent: `Add your file at ${path}` }));
}

/* ---------- Text content ---------- */
$("#intro1").textContent = cfg.intro.line1;
$("#intro2").textContent = cfg.intro.line2;
$("#greeting").textContent = cfg.intro.greeting;
$("#welcomeSub").textContent = cfg.intro.subtitle;
$("#welcomeFoot").textContent = cfg.intro.footer;
$("#bdayName").textContent = `My Love, Mr.Gelhu \u2764\uFE0F`;
$("#bdayShort").textContent = cfg.birthdayMessage;
$("#finalMsg").append(...paragraphs(cfg.finalMessage));

/* ---------- Gallery and lightbox ---------- */
const lightbox = $("#lightbox");
let current = 0;

/** Pretty stand-in shown until the real photo is added. */
function placeholder(n) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="${n % 3 ? 750 : 600}">
    <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#C58B78"/><stop offset="1" stop-color="#4A102A"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <g fill="#FFF5EC" text-anchor="middle" font-family="Georgia,serif">
      <text x="50%" y="45%" font-size="90">&#9825;</text><text x="50%" y="57%" font-size="44">Memory ${n}</text>
      <text x="50%" y="65%" font-size="26">add photo${n}.jpg</text></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const thumbs = [];
cfg.memories.forEach((m, i) => {
  const img = el("img", { alt: `${cfg.husbandName} and ${cfg.wifeName}: ${m.caption}`, decoding: "async" });
  const btn = el("button", { type: "button", ariaLabel: `Open memory ${i + 1}` }, img);
  img.onerror = () => { img.onerror = null; img.src = placeholder(i + 1); };
  img.src = m.image;
  thumbs.push(img);
  btn.onclick = () => openPhoto(i);
  const card = el("div", { className: "kite" }, btn, el("figcaption", { textContent: m.date || `Memory ${i + 1}` }));
  const fig = el("figure", { className: "photo" }, card);
  // where each kite flies in from, how it rests and how it sways
  const side = i % 2 ? 1 : -1;
  fig.style.setProperty("--from-x", `${side * (45 + (i % 3) * 12)}vw`);
  fig.style.setProperty("--from-y", `${-160 - (i % 4) * 60}px`);
  fig.style.setProperty("--tilt", `${[-5, 3, -2, 6, -4, 4, -6, 2, -3, 5][i % 10]}deg`);
  fig.style.setProperty("--delay", `${(i % 5) * 0.18}s`);
  $("#gallery").append(fig);
});

/* Kites take off when they scroll into view */
const kiteObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add("fly");
  if (entry.target.id === "gallery") $("#plane").classList.add("fly");
  kiteObserver.unobserve(entry.target);
}), { threshold: .15 });
function launchKites() {
  const items = [$("#gallery"), ...$$(".photo")];
  [$("#plane"), ...items].forEach(n => n.classList.remove("fly"));
  void $("#gallery").offsetWidth; // restart the CSS animations
  items.forEach(n => kiteObserver.observe(n));
}
launchKites();
$("#flyBtn").onclick = () => { chime([587, 784]); launchKites(); };

function showPhoto(i) {
  current = (i + cfg.memories.length) % cfg.memories.length;
  const m = cfg.memories[current];
  $("#lbImg").src = thumbs[current].src;
  $("#lbImg").alt = m.caption;
  $("#lbCap").textContent = m.date ? `${m.caption} · ${m.date}` : m.caption;
  $("#lbCount").textContent = `Memory ${current + 1} of ${cfg.memories.length}`;
}
/* The clicked photo flies from the collage to the centre of the screen */
function openPhoto(i) {
  const from = thumbs[i].getBoundingClientRect();
  showPhoto(i);
  lightbox.showModal();
  chime([659, 988]);
  if (calm) return;
  const big = $("#lbImg");
  big.decode().catch(() => {}).then(() => {
    const to = big.getBoundingClientRect();
    if (!to.width) return;
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    big.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${from.width / to.width}) rotate(-8deg)` },
      { transform: "none" }
    ], { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" });
  });
}
$(".lb-close").onclick = () => lightbox.close();
$(".lb-prev").onclick = () => showPhoto(current - 1);
$(".lb-next").onclick = () => showPhoto(current + 1);
lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });
lightbox.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") showPhoto(current - 1);
  if (e.key === "ArrowRight") showPhoto(current + 1);
});
let touchX = null;
lightbox.addEventListener("touchstart", e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (touchX !== null && Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
  touchX = null;
}, { passive: true });

/* ---------- Music ---------- */
const audio = $("#audio");
let track = 0;
let resumeAfterVideo = false;
audio.volume = 0.7;

function loadSong(i) {
  track = (i + cfg.songs.length) % cfg.songs.length;
  const s = cfg.songs[track];
  $("#songTitle").textContent = s.title;
  $("#songArtist").textContent = s.artist;
  $("#audioError").hidden = true;
  $("#audioError code").textContent = s.src;
  $("#seek").value = 0;
  $("#curTime").textContent = $("#durTime").textContent = "0:00";
  audio.src = s.src;
}
/* play() rejects when the file is missing or the browser blocks it */
const playMusic = () => audio.play().catch(() => {});
function toggleMusic() {
  resumeAfterVideo = false;
  if (!audio.paused) return audio.pause();
  $$("video").forEach(v => v.pause());
  if (audio.error) loadSong(track);
  playMusic();
}
function syncMusicUI() {
  const on = !audio.paused;
  $("#playBtn").textContent = on ? "\u23F8" : "\u25B6";
  $("#playBtn").ariaLabel = on ? "Pause" : "Play";
  $("#vinyl").classList.toggle("playing", on);
  $("#miniPlay").classList.toggle("playing", on);
  $("#miniPlay").textContent = on ? "\u23F8" : "\u266B";
  $("#miniPlay").ariaLabel = on ? "Pause music" : "Play music";
}
audio.addEventListener("play", syncMusicUI);
audio.addEventListener("pause", syncMusicUI);
audio.addEventListener("error", () => { $("#audioError").hidden = false; syncMusicUI(); });
audio.addEventListener("loadedmetadata", () => { $("#durTime").textContent = fmt(audio.duration); });
audio.addEventListener("timeupdate", () => {
  $("#curTime").textContent = fmt(audio.currentTime);
  if (audio.duration) $("#seek").value = audio.currentTime / audio.duration * 1000;
});
audio.addEventListener("ended", () => { loadSong(track + 1); playMusic(); });
$("#playBtn").onclick = $("#miniPlay").onclick = toggleMusic;
$("#prevBtn").onclick = () => { loadSong(track - 1); playMusic(); };
$("#nextBtn").onclick = () => { loadSong(track + 1); playMusic(); };
$("#prevBtn").hidden = $("#nextBtn").hidden = cfg.songs.length < 2;
$("#seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; };
$("#volume").oninput = e => { audio.volume = +e.target.value; audio.muted = false; };
$("#muteBtn").onclick = () => { audio.muted = !audio.muted; };
audio.addEventListener("volumechange", () => {
  $("#muteBtn").textContent = audio.muted ? "\uD83D\uDD07" : "\uD83D\uDD0A";
  $("#muteBtn").ariaLabel = audio.muted ? "Unmute" : "Mute";
});
loadSong(0);

/* ---------- Videos ---------- */
function gdriveSrc(src) {
  const m = src.match(/\/file\/d\/([^/?]+)/);
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : null;
}

(function buildVideoSlider() {
  const items = cfg.videos;
  let current = 0;

  const track = el("div", { className: "video-track" });

  items.forEach((item, i) => {
    const previewUrl = gdriveSrc(item.src);
    let frame;

    if (previewUrl) {
      // Google Drive — iframe is the only way that works cross-origin
      const iframe = el("iframe");
      iframe.src = previewUrl;
      iframe.setAttribute("allow", "autoplay; fullscreen");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("loading", "lazy");
      iframe.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;";
      frame = el("div", { className: "video-frame" }, iframe);
    } else {
      // Local mp4 fallback
      const video = el("video", { preload: "none", playsInline: true });
      video.setAttribute("playsinline", "");
      video.setAttribute("controls", "");
      video.src = item.src;
      video.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;";
      frame = el("div", { className: "video-frame" }, video);
    }

    const caption = el("div", { className: "video-caption", textContent: item.caption });
    track.append(el("div", { className: "video-slide" }, frame, caption));
  });

  // arrows
  const iframes = [];
  const prev = el("button", { type: "button", className: "v-arrow v-arrow-prev", ariaLabel: "Previous video", textContent: "\u2039" });
  const next = el("button", { type: "button", className: "v-arrow v-arrow-next", ariaLabel: "Next video",     textContent: "\u203a" });

  // dots
  const dots = items.map((_, i) => {
    const d = el("button", { type: "button", className: "v-dot", ariaLabel: `Video ${i + 1}` });
    d.onclick = () => goTo(i);
    return d;
  });
  const dotsRow = el("div", { className: "v-dots" }, ...dots);

  function goTo(idx) {
    // pause current iframe by reloading its src
    const curIframe = track.querySelectorAll("iframe")[current];
    if (curIframe) { const s = curIframe.src; curIframe.src = ""; curIframe.src = s; }
    current = (idx + items.length) % items.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
    prev.disabled = items.length < 2;
    next.disabled = items.length < 2;
  }
  prev.onclick = () => goTo(current - 1);
  next.onclick = () => goTo(current + 1);

  // touch swipe
  let tx = null;
  track.addEventListener("touchstart", e => { tx = e.changedTouches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
    tx = null;
  }, { passive: true });

  const slider = el("div", { className: "video-slider glass reveal" }, prev, track, next, dotsRow);
  $("#videoGrid").append(slider);
  goTo(0);
})();

/* ---------- Timeline ---------- */
cfg.timeline.forEach((t, i) => {
  const card = el("div", { className: "tl-card glass" },
    el("span", { className: "tl-date", textContent: [String(i + 1).padStart(2, "0"), t.date].filter(Boolean).join(" · ") }),
    el("h3", { textContent: t.title }),
    el("p", { textContent: t.text }));
  if (t.photo) {
    const img = el("img", { alt: t.title, loading: "lazy" });
    img.onerror = () => img.remove();
    img.src = t.photo;
    card.append(img);
  }
  $("#timeline").append(el("li", { className: "tl-item reveal" }, el("span", { className: "tl-icon", textContent: t.icon, ariaHidden: "true" }), card));
});

/* ---------- Love letter ---------- */
const paper = $("#paper");
let letterTimer;
$("#letterBtn").onclick = () => {
  const open = !$("#envelope").classList.contains("open");
  clearTimeout(letterTimer);
  $("#envelope").classList.toggle("open", open);
  $("#letterBtn").ariaExpanded = String(open);
  $("#letterBtn").textContent = open ? "CLOSE THE LETTER" : "OPEN MY HEART \u2764\uFE0F";
  if (!open) { paper.hidden = true; return; }
  chime([523, 659]);
  letterTimer = setTimeout(() => {
    const parts = paragraphs(cfg.loveLetter);
    parts.forEach((p, i) => { p.style.animationDelay = `${i * 0.7}s`; });
    paper.replaceChildren(...parts);
    paper.hidden = false;
    paper.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  }, calm ? 0 : 1300);
};

/* ---------- Optional interface sounds (generated, no files) ---------- */
let sfxOn = false, ac;
function chime(notes) {
  if (!sfxOn) return;
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  notes.forEach((freq, i) => {
    const osc = ac.createOscillator(), gain = ac.createGain(), t = ac.currentTime + i * 0.12;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    osc.connect(gain).connect(ac.destination);
    osc.start(t); osc.stop(t + 0.6);
  });
}
$("#sfxBtn").onclick = e => {
  sfxOn = !sfxOn;
  e.target.textContent = `Effects: ${sfxOn ? "on" : "off"}`;
  e.target.ariaPressed = String(sfxOn);
  chime([659, 880]);
};

/* ---------- Canvas: ambient particles and celebration ---------- */
function setupCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
  return ctx;
}
const actx = setupCanvas($("#ambient"));
const fctx = setupCanvas($("#fx"));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];

function heart(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s);
  ctx.bezierCurveTo(x - s * 1.6, y - s * .1, x - s * .7, y - s * 1.3, x, y - s * .4);
  ctx.bezierCurveTo(x + s * .7, y - s * 1.3, x + s * 1.6, y - s * .1, x, y + s);
  ctx.fill();
}

// Fewer particles on small screens
const floaters = Array.from({ length: innerWidth < 700 ? 24 : 48 }, (_, i) => ({
  x: Math.random(), y: Math.random(), v: rand(.0002, .0008), a: rand(0, 6),
  type: i % 12 === 0 ? "heart" : i % 5 === 0 ? "petal" : "dot", s: rand(1, 2.4)
}));
function drawAmbient() {
  actx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of floaters) {
    p.y += p.type === "petal" ? p.v : -p.v; // petals fall, light rises
    p.a += .01;
    if (p.y < -.05) p.y = 1.05;
    if (p.y > 1.05) p.y = -.05;
    const x = p.x * innerWidth + Math.sin(p.a) * 14, y = p.y * innerHeight;
    actx.globalAlpha = .3 + Math.sin(p.a * 2) * .15;
    actx.fillStyle = p.type === "dot" ? "#e8b59c" : "#D96C91";
    if (p.type === "heart") heart(actx, x, y, p.s * 4);
    else {
      actx.beginPath();
      if (p.type === "petal") actx.ellipse(x, y, p.s * 4, p.s * 2, p.a, 0, 7);
      else actx.arc(x, y, p.s, 0, 7);
      actx.fill();
    }
  }
  requestAnimationFrame(drawAmbient); // browsers pause this in hidden tabs
}
if (!calm) requestAnimationFrame(drawAmbient);

let bits = [], fxRunning = false, fireworkTimers = [];
const colours = ["#D96C91", "#C58B78", "#F8DDE5", "#FFF5EC", "#ffd36b"];
function addBits(n, make) {
  for (let i = 0; i < n; i++) bits.push({ c: pick(colours), life: 1, ...make(i) });
  if (!fxRunning) { fxRunning = true; requestAnimationFrame(drawFx); }
}
function drawFx() {
  fctx.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter(b => (b.life -= b.fade) > 0);
  for (const b of bits) {
    b.x += b.vx; b.y += b.vy; b.vy += b.g; b.vx *= .99;
    fctx.globalAlpha = Math.min(1, b.life * 1.5);
    fctx.fillStyle = b.c;
    if (b.type === "heart") heart(fctx, b.x, b.y, b.s);
    else if (b.type === "spark") { fctx.beginPath(); fctx.arc(b.x, b.y, b.s, 0, 7); fctx.fill(); }
    else fctx.fillRect(b.x, b.y, b.s, b.s * .6 * Math.abs(Math.sin(b.life * 30)) + 1);
  }
  fxRunning = bits.length > 0;
  if (fxRunning) requestAnimationFrame(drawFx);
  else fctx.clearRect(0, 0, innerWidth, innerHeight);
}
const confetti = n => addBits(n, () => ({ type: "paper", x: rand(0, innerWidth), y: rand(-innerHeight * .4, 0), vx: rand(-1.5, 1.5), vy: rand(1, 4), g: .03, s: rand(6, 11), fade: .004 }));
const hearts = n => addBits(n, () => ({ type: "heart", x: rand(0, innerWidth), y: innerHeight + rand(0, 200), vx: rand(-.6, .6), vy: rand(-4, -2), g: 0, s: rand(5, 11), fade: .004 }));
function firework() {
  const x = rand(innerWidth * .15, innerWidth * .85), y = rand(innerHeight * .12, innerHeight * .45), c = pick(colours);
  addBits(44, i => {
    const a = i / 44 * Math.PI * 2, v = rand(2, 4.5);
    return { type: "spark", c, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .035, s: rand(1.2, 2.4), fade: .014 };
  });
}

/* ---------- Cake ---------- */
function makeWish() {
  $("#cake").classList.add("wished");
  $("#cake").setAttribute("aria-label", "Birthday cake, candles blown out");
  $("#wishBtn").hidden = true;
  $("#finale").hidden = false;
  chime([523, 659, 784, 1047]);
  if (calm) return;
  confetti(innerWidth < 700 ? 90 : 170);
  hearts(18);
  for (let i = 0; i < 7; i++) fireworkTimers.push(setTimeout(firework, 300 + i * 650));
}
function resetCelebration() {
  fireworkTimers.forEach(clearTimeout);
  fireworkTimers = [];
  bits = [];
  $("#cake").classList.remove("wished");
  $("#cake").setAttribute("aria-label", "Three layer birthday cake with lit candles");
  $("#wishBtn").hidden = false;
  $("#finale").hidden = true;
}
$("#wishBtn").onclick = makeWish;

/* ---------- Welcome sequence, opening and replay ---------- */
let introTimers = [];
function runIntro() {
  introTimers.forEach(clearTimeout);
  const one = $("#intro1"), two = $("#intro2"), main = $("#welcomeMain");
  [one, two, main].forEach(n => n.classList.remove("show"));
  const steps = [
    [300, () => one.classList.add("show")],
    [3000, () => one.classList.remove("show")],
    [4000, () => two.classList.add("show")],
    [6800, () => two.classList.remove("show")],
    [7800, () => main.classList.add("show")]
  ];
  if (calm) return main.classList.add("show");
  introTimers = steps.map(([ms, fn]) => setTimeout(fn, ms));
}

$("#openBtn").onclick = e => {
  e.currentTarget.classList.add("beat");
  playMusic(); // must run directly inside the click
  chime([523, 784]);
  setTimeout(() => {
    $("#welcome").classList.add("gone");
    $("#experience").inert = false;
    document.body.classList.remove("locked");
    $("#memories h2").setAttribute("tabindex", "-1");
    $("#memories h2").focus({ preventScroll: true });
  }, calm ? 0 : 700);
};

$("#replayBtn").onclick = () => {
  resetCelebration();
  launchKites();
  if ($("#envelope").classList.contains("open")) $("#letterBtn").click();
  $$("video").forEach(v => v.pause());
  scrollTo({ top: 0, behavior: "instant" });
  $("#openBtn").classList.remove("beat");
  $("#welcome").scrollTop = 0;
  $("#welcome").classList.remove("gone");
  $("#experience").inert = true;
  document.body.classList.add("locked");
  runIntro();
};

/* ---------- Navigation, progress, reveals ---------- */
const nav = $("#nav"), menuBtn = $("#menuBtn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.ariaExpanded = String(open);
  menuBtn.ariaLabel = open ? "Close menu" : "Open menu";
  menuBtn.textContent = open ? "\u2715" : "\u2630";
}
menuBtn.onclick = () => setMenu(!nav.classList.contains("open"));
nav.addEventListener("click", e => { if (e.target.matches("a")) setMenu(false); });
document.addEventListener("click", e => { if (!e.target.closest(".topbar")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
$("#topBtn").onclick = () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });

let ticking = false;
function onScroll() {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress span").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $("#topBtn").classList.toggle("show", scrollY > innerHeight * .6);
  let active = "";
  $$("main .scene").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .5) active = s.id; });
  $$("#nav a").forEach(a => {
    const on = a.hash === `#${active}`;
    a.classList.toggle("active", on);
    on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); }
}), { threshold: .12 });
$$(".reveal").forEach(n => observer.observe(n));

/* ---------- Desktop cursor sparkle ---------- */
if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let last = 0;
  addEventListener("pointermove", e => {
    if (performance.now() - last < 90) return;
    last = performance.now();
    const s = el("span", { className: "sparkle", textContent: "\u2665", ariaHidden: "true" });
    s.style.left = `${e.clientX + 8}px`;
    s.style.top = `${e.clientY + 8}px`;
    document.body.append(s);
    setTimeout(() => s.remove(), 900);
  });
}

/* ---------- Start ---------- */
let started = false;
function start() {
  if (started) return;
  started = true;
  $("#loader").classList.add("done");
  runIntro();
}
addEventListener("load", start);
setTimeout(start, 3000); // never stay stuck on a slow connection

/* ---------- Subtle parallax on the welcome screen ---------- */
if (!calm) {
  $("#welcome").addEventListener("pointermove", e => {
    const glow = $(".bokeh");
    glow.style.setProperty("--px", `${(e.clientX / innerWidth - .5) * -24}px`);
    glow.style.setProperty("--py", `${(e.clientY / innerHeight - .5) * -24}px`);
  });
}
