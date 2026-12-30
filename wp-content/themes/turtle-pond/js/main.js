/* =========================================================
   Turtle Pond · main interactions
   - scales the 1920px design to the viewport
   - smooth (lerped) scrolling + parallax layers
   - scroll reveals, counters, sliders, menu
   - custom cursor, scroll-drifting turtles, cursor-reactive palms + plate
   - footer water ripples with floating leaves
   - site-wide ambient sound (banner toggle + floating button)
   - (the opening paw loader lives in loader.js)
   ========================================================= */
(function () {
  "use strict";

  const DESIGN_W = 1920;
  const PAGE_H = 9060;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const page = $("#page");
  const spacer = $("#scrollSpacer");
  const header = $("#siteHeader");
  const root = document.documentElement;

  // Section anchors in design px
  const ANCHORS = { top: 0, welcome: 1150, stay: 2040, location: 3420, dining: 4560, experiences: 5530, journal: 6680, contact: 7990 };

  // Zones (design px) for cursor-driven effects
  const ZONES = {
    welcome: [1079, 2120],
    dining: [4300, 5480],
    experiences: [5481, 6618],
    footer: [7984, 9060],
  };

  let k = 1;            // design px -> screen px
  let vh = 1080;        // viewport height in design px
  let cur = 0;          // smoothed scroll (design px)
  let target = 0;       // native scroll (design px)
  let lastCur = 0;

  /* ---------------- Mouse (screen + page coordinates) ---------------- */
  const mouse = { x: -999, y: -999, px: -999, py: -999, vx: 0, vy: 0, inside: false, moved: false };
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true; mouse.moved = true;
  }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse.inside = false; });
  const pageX = () => mouse.x / k;
  const pageY = () => mouse.y / k + cur;
  const inZone = (z) => mouse.inside && pageY() >= ZONES[z][0] && pageY() <= ZONES[z][1];

  /* ---------------- Layout ---------------- */
  let parallax = [];
  let reveals = [];

  // top of an element in design px, through nested positioned wrappers
  function pageTop(el) {
    let y = 0;
    for (let n = el; n && n !== page; n = n.offsetParent) y += n.offsetTop;
    return y;
  }

  function measure() {
    parallax = $$("[data-speed]").map((el) => ({
      el,
      speed: parseFloat(el.dataset.speed) || 0,
      center: pageTop(el) + el.offsetHeight / 2,
      half: el.offsetHeight / 2,
      last: null,
    }));
    reveals = $$("[data-reveal]:not(.is-in)").map((el) => {
      let top = el.getBoundingClientRect().top;
      // wrappers without their own box (only absolutely positioned children): use the children
      if (!el.offsetHeight && el.children.length) top = Math.min(...Array.from(el.children, (c) => c.getBoundingClientRect().top));
      const ty = (getComputedStyle(el).translate.split(" ")[1] || "0");
      const off = ty.endsWith("%") ? (parseFloat(ty) / 100) * el.offsetHeight : parseFloat(ty) || 0;
      return { el, top: top / k + cur - off };
    });
  }

  function layout() {
    k = window.innerWidth / DESIGN_W;
    vh = window.innerHeight / k;
    root.style.setProperty("--k", k);
    spacer.style.height = PAGE_H * k + "px";
    target = window.scrollY / k;
    if (reduceMotion) cur = target;
    applyPage();
    measure();
    if (ripple) ripple.resize(1920, 1076);
  }

  function applyPage() {
    page.style.transform = `translate3d(0, ${(-cur * k).toFixed(2)}px, 0) scale(${k})`;
  }

  /* ---------------- Word splitting for headline reveals ---------------- */
  // Lines are kept exactly where the design breaks them (<br>), words rise in sequence
  $$('[data-reveal="words"]').forEach((el) => {
    const lines = el.innerHTML.split(/<br\s*\/?>/i).map((l) => l.replace(/<[^>]+>/g, "").trim());
    el.textContent = "";
    let i = 0;
    lines.forEach((line, li) => {
      const words = line.split(/\s+/).filter(Boolean);
      words.forEach((w, wi) => {
        const o = document.createElement("span");
        o.className = "w";
        const inner = document.createElement("span");
        inner.className = "wi";
        inner.style.setProperty("--wi", i++);
        inner.textContent = w.replace(/&amp;/g, "&");
        o.appendChild(inner);
        el.appendChild(o);
        if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
      });
      if (li < lines.length - 1) el.appendChild(document.createElement("br"));
    });
  });
  $$("[data-delay]").forEach((el) => el.style.setProperty("--d", el.dataset.delay + "ms"));
  $$(".map__pins > *").forEach((el, i) => el.style.setProperty("--i", i));

  /* ---------------- Reveal + counters ---------------- */
  function countUp(el) {
    const to = parseFloat(el.dataset.count);
    const pad = parseInt(el.dataset.pad || "0", 10);
    const suffix = el.dataset.suffix || "";
    const t0 = performance.now();
    const dur = 1800;
    const tick = (now) => {
      const p = clamp((now - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 4);
      el.textContent = String(Math.round(to * e)).padStart(pad, "0") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // while the opening paw is on screen, hold the reveals so the banner animates as it opens
  // safety net, only if the opening loader never started (it waits for the visitor's Enter)
  setTimeout(() => { if (!window.__loaderActive) document.documentElement.classList.remove("is-loading"); }, 9000);
  function updateReveals() {
    if (document.documentElement.classList.contains("is-loading")) return;
    const line = cur + vh * 0.9;
    for (let i = reveals.length - 1; i >= 0; i--) {
      const r = reveals[i];
      if (r.top < line) {
        r.el.classList.add("is-in");
        $$("[data-count]", r.el).forEach(countUp);
        reveals.splice(i, 1);
      }
    }
  }

  /* ---------------- Parallax ---------------- */
  const heroLayer = $("[data-hero-layer]");
  function updateParallax() {
    if (reduceMotion) return;
    const mid = cur + vh / 2;
    for (const p of parallax) {
      const dist = mid - p.center;
      if (Math.abs(dist) > vh + p.half + 400) continue;
      const y = (dist * p.speed).toFixed(2);
      if (y !== p.last) { p.el.style.transform = `translate3d(0, ${y}px, 0)`; p.last = y; }
    }
    if (cur < 1200) heroLayer.style.transform = `translate3d(0, ${(cur * 0.4).toFixed(2)}px, 0)`;
  }

  /* ---------------- Header ---------------- */
  let headerHidden = false;
  function updateHeader(dy) {
    header.classList.toggle("is-solid", cur > 80);
    if (menuOpen) return;
    if (dy > 2 && cur > 300 && !headerHidden) { headerHidden = true; header.style.setProperty("--hy", "-100%"); }
    else if ((dy < -2 || cur < 300) && headerHidden) { headerHidden = false; header.style.setProperty("--hy", "0px"); }
    if (!headerHidden) header.style.setProperty("--hy", cur > 80 ? `${-24 * k}px` : "0px");
  }

  /* ---------------- Anchors + menu ---------------- */
  const menuBtn = $("#menuBtn");
  const menu = $("#menuOverlay");
  let menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    $("span", menuBtn).textContent = open ? "Close" : "Menu";
    if (open) header.style.setProperty("--hy", "0px");
  }
  menuBtn.addEventListener("click", () => setMenu(!menuOpen));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) setMenu(false); });

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!(id in ANCHORS)) { if (id === "") e.preventDefault(); return; }
    e.preventDefault();
    if (menuOpen) setMenu(false);
    window.scrollTo({ top: ANCHORS[id] * k, behavior: "auto" });
    $$(".nav-link").forEach((n) => n.classList.toggle("is-active", n === a));
  });

  /* ---------------- Sound ---------------- */
  const soundBtn = $("#soundToggle");
  const sound = new window.WildSound({ src: soundBtn.dataset.src });
  const soundFab = $("#soundFab");
  const syncSound = (on) => {
    [soundBtn, soundFab].forEach((b) => { b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); });
    $(".sound-toggle__label", soundBtn).textContent = on ? "Sound on" : "Sound off";
    $(".sound-fab__tip", soundFab).textContent = on ? "Sound on" : "Sound off";
    soundFab.setAttribute("aria-label", on ? "Turn nature sound off" : "Turn nature sound on");
  };
  // Sound is ON by default and is started as soon as the page loads. Browsers that
  // allow autoplay play it straight away; browsers that block audio until the visitor
  // interacts keep it armed, and it fades in on the first click, tap or key press.
  // The visitor can switch it off at any time with either sound button.
  let wantSound = true;
  syncSound(true);
  sound.start();

  const unlockEvents = ["pointerdown", "pointerup", "click", "keydown", "touchend"];
  const unlock = (e) => {
    if (e.target.closest && e.target.closest("#loader")) return; // the Enter buttons decide
    if (wantSound) sound.unlock();
    if (sound.audible || !wantSound) unlockEvents.forEach((ev) => document.removeEventListener(ev, unlock, true));
  };
  unlockEvents.forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));

  // Enter on the opening screen: with sound starts it right now, without sound switches it off
  window.addEventListener("loader:enter", (e) => {
    wantSound = !!(e.detail && e.detail.sound);
    if (wantSound) { sound.start(); sound.unlock(); } else sound.stop();
    syncSound(wantSound);
  });

  [soundBtn, soundFab].forEach((b) => b.addEventListener("click", () => {
    // pressed while the browser was still holding the sound back: the visitor wants to hear it
    if (wantSound && !sound.audible) { sound.unlock(); syncSound(true); return; }
    wantSound = !wantSound;
    if (wantSound) sound.start(); else sound.stop();
    syncSound(wantSound);
  }));
  document.addEventListener("visibilitychange", () => {
    if (!sound.ctx) return;
    if (document.hidden) sound.ctx.suspend(); else if (sound.on) sound.ctx.resume();
  });

  /* ---------------- Experiences slider ---------------- */
  const track = $("#expTrack");
  const cards = $$(".exp-card", track);
  const expPrev = $("#expPrev"), expNext = $("#expNext");
  const STEP = 690 + 51;
  const maxIdx = Math.max(0, cards.length - 2);
  let expIdx = 0;
  function setExp(i, fromDrag) {
    expIdx = clamp(i, 0, maxIdx);
    track.style.transform = `translate3d(${-expIdx * STEP}px,0,0)`;
    $("#expCount").textContent = `${String(expIdx + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    $("#expFill").style.width = 574 + (maxIdx ? (expIdx / maxIdx) * (1194 - 574) : 0) + "px";
    expPrev.disabled = expIdx === 0;
    expNext.disabled = expIdx === maxIdx;
  }
  expPrev.addEventListener("click", () => setExp(expIdx - 1));
  expNext.addEventListener("click", () => setExp(expIdx + 1));
  // drag / swipe
  let drag = null;
  track.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, dx: 0, id: e.pointerId, captured: false };
    track._lastDx = 0;
  });
  track.addEventListener("pointermove", (e) => {
    if (!drag) return;
    drag.dx = (e.clientX - drag.x) / k;
    if (!drag.captured) {
      if (Math.abs(drag.dx) < 6) return;
      drag.captured = true;
      track.classList.add("is-drag");
      track.setPointerCapture(drag.id);
    }
    let dx = drag.dx;
    if ((expIdx === 0 && dx > 0) || (expIdx === maxIdx && dx < 0)) dx *= 0.3;
    track.style.transform = `translate3d(${-expIdx * STEP + dx}px,0,0)`;
  });
  const endDrag = () => {
    if (!drag) return;
    track.classList.remove("is-drag");
    const dx = drag.captured ? drag.dx : 0;
    track._lastDx = dx;
    drag = null;
    if (dx < -90) setExp(expIdx + 1); else if (dx > 90) setExp(expIdx - 1); else setExp(expIdx);
  };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("click", (e) => { if (Math.abs(track._lastDx || 0) > 5) e.preventDefault(); }, true);
  setExp(0);

  /* ---------------- Dining pager: turns the plate ---------------- */
  const plate = $(".plate");
  plate.style.transformOrigin = "274.6px 281.4px";
  let dish = 0;
  const setDish = (d) => {
    dish = d;
    $("#diningCount").textContent = `${String((((dish % 4) + 4) % 4) + 1).padStart(2, "0")} / 04`;
    plate.dataset.turn = dish * 90;
  };
  $("#diningPrev").addEventListener("click", () => setDish(dish - 1));
  $("#diningNext").addEventListener("click", () => setDish(dish + 1));

  /* ---------------- Custom cursor ---------------- */
  const cursor = $(".cursor");
  const ring = $(".cursor__ring"), dot = $(".cursor__dot"), label = $(".cursor__label");
  const ringPos = { x: -100, y: -100 };
  if (finePointer && !reduceMotion) {
    document.body.classList.add("has-cursor");
    document.addEventListener("pointerover", (e) => {
      const lab = e.target.closest("[data-cursor]");
      const link = e.target.closest("a, button, input, label");
      if (lab && !(link && link !== lab && lab.contains(link))) {
        label.textContent = lab.dataset.cursor;
        cursor.classList.add("is-label");
        cursor.classList.remove("is-link");
      } else {
        cursor.classList.remove("is-label");
        cursor.classList.toggle("is-link", !!link);
      }
    });
    document.addEventListener("pointerdown", () => ring.animate([{ scale: 1 }, { scale: 0.8 }, { scale: 1 }], { duration: 400, easing: "ease-out" }));
  }

  /* ---------------- Background videos: play only while on screen ---------------- */
  const videos = $$(".bg-video");
  if (reduceMotion) videos.forEach((v) => { v.autoplay = false; v.pause(); });
  else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) e.target.play().catch(() => {});
      else e.target.pause();
    }), { rootMargin: "200px" });
    videos.forEach((v) => io.observe(v));
  }

  /* ---------------- Spring helper ---------------- */
  class Spring {
    constructor(stiff = 0.08, damp = 0.82) { this.v = 0; this.x = 0; this.t = 0; this.s = stiff; this.d = damp; }
    step(f = 1) { this.v = (this.v + (this.t - this.x) * this.s * f) * Math.pow(this.d, f); this.x += this.v * f; return this.x; }
  }

  /* ---------------- Welcome turtle + lotus ---------------- */
  const wTurtle = $("#welcomeTurtle");
  const wLotus = $('[data-follow="lotus"]');
  const WT = { cx: 816.7, cy: 1606.8 };
  const ls = { tx: new Spring(0.04, 0.88), ty: new Spring(0.04, 0.88), rz: new Spring(0.04, 0.88) };

  // Turtles drift with the scroll: down as you scroll down, up as you scroll up,
  // on a soft spring so they glide and settle like they're in water.
  function scrollDrift(spring, centerY, f, extra = 0) {
    spring.t = clamp((cur + vh / 2 - centerY) * 0.2, -160, 160) + extra;
    return spring.step(f);
  }
  const wDrift = new Spring(0.012, 0.78);
  wDrift.x = clamp((cur + vh / 2 - WT.cy) * 0.2, -160, 160);
  const wFollowX = new Spring(0.012, 0.78);

  // Turtles also glide gently toward the cursor: left/right and up/down,
  // a small, slow offset with no tilt or bounce.
  function turtleFollow(active, cx, cy) {
    if (!active) return { x: 0, y: 0 };
    return {
      x: clamp((pageX() - cx) * 0.08, -60, 60),
      y: clamp((pageY() - cy) * 0.08, -45, 45),
    };
  }

  function updateWelcome(t, f) {
    if (inZone("welcome")) {
      const dx = pageX() - WT.cx, dy = pageY() - WT.cy;
      ls.tx.t = clamp(-dx * 0.03, -24, 24);
      ls.ty.t = clamp(-dy * 0.03, -20, 20);
      ls.rz.t = clamp(dx * 0.006, -4, 4);
    } else {
      ls.tx.t = ls.ty.t = ls.rz.t = 0;
    }
    const breathe = Math.sin(t * 0.9) * 5;
    const wf = turtleFollow(inZone("welcome"), WT.cx, WT.cy);
    wFollowX.t = wf.x;
    wTurtle.style.transform = `translate3d(${wFollowX.step(f).toFixed(2)}px, ${scrollDrift(wDrift, WT.cy, f, wf.y).toFixed(2)}px, 0)`;
    wLotus.style.transform = `translate3d(${ls.tx.step(f).toFixed(2)}px, ${(ls.ty.step(f) - breathe * 0.4).toFixed(2)}px, 0) rotate(${ls.rz.step(f).toFixed(2)}deg)`;
  }

  /* ---------------- Dining palms + plate ---------------- */
  const palms = $$("[data-palm]").map((el, i) => ({
    el,
    rot: new Spring(0.035, 0.93),
    sk: new Spring(0.05, 0.9),
    phase: i * 1.7,
    // anchor (stem base) and frond centre in design px
    ax: i === 0 ? 462 + 1458 * 0.94 : 841 + 1458 * 0.94,
    ay: i === 0 ? 4298 + 1183 * 0.98 : 5059 + 1458 * 0.98,
    fx: i === 0 ? 1350 : 1600,
    fy: i === 0 ? 4750 : 5500,
  }));
  let windX = 0;
  const plateSpring = new Spring(0.06, 0.85);
  function updateDining(t, f) {
    const active = inZone("dining") || inZone("experiences");
    windX = lerp(windX, active ? clamp(mouse.vx, -60, 60) : 0, 0.08 * f);
    palms.forEach((p) => {
      let push = 0, flutter = 0;
      if (active) {
        const dx = pageX() - p.fx, dy = pageY() - p.fy;
        const dist = Math.hypot(dx, dy);
        const prox = clamp(1 - dist / 750, 0, 1);
        // fronds lean away from the cursor and catch the "wind" of its movement
        push = (dx < 0 ? 1 : -1) * prox * 3.2 + windX * 0.045 * (0.4 + prox);
        flutter = windX * 0.03 * prox;
      }
      p.rot.t = push + Math.sin(t * 0.55 + p.phase) * 0.7 + Math.sin(t * 1.3 + p.phase) * 0.25;
      p.sk.t = flutter;
      p.el.style.transform = `rotate(${p.rot.step(f).toFixed(3)}deg) skewX(${p.sk.step(f).toFixed(3)}deg)`;
    });
    // plate: turn on pager click, plus a small tilt toward the cursor
    plateSpring.t = parseFloat(plate.dataset.turn || 0);
    const tilt = inZone("dining") ? clamp((pageX() - 1438) * 0.004, -3, 3) : 0;
    plate.style.transform = `rotate(${(plateSpring.step(f) + tilt).toFixed(2)}deg)`;
  }

  /* ---------------- Footer water ---------------- */
  const canvas = $("#rippleCanvas");
  let ripple = null;
  if (canvas && window.Ripple) ripple = new window.Ripple(canvas, 1920, 1076, { cell: 4, damping: 0.968 });
  const WATER_TOP = 7984;
  let lastDrop = null;
  let ambientT = 0;
  let stepAcc = 0;

  const floats = $$("[data-float]").map((el) => {
    const kind = el.dataset.float;
    const box = el.parentElement;
    return {
      el, kind,
      cx: box.offsetLeft + box.offsetWidth / 2,
      cy: pageTop(box) + box.offsetHeight / 2,
      ox: kind === "turtle" ? new Spring(0.012, 0.78) : new Spring(0.04, 0.88),
      oy: kind === "turtle" ? new Spring(0.012, 0.78) : new Spring(0.04, 0.88),
      rot: new Spring(0.04, 0.88),
    };
  });

  function updateFooter(t, f, dt) {
    const visible = cur + vh > WATER_TOP - 200;
    if (!visible) return;
    const active = inZone("footer");
    const mx = pageX(), my = pageY();

    if (ripple) {
      // cursor trail of drops
      if (active && mouse.moved) {
        const x = mx, y = my - WATER_TOP;
        if (lastDrop) {
          const d = Math.hypot(x - lastDrop.x, y - lastDrop.y);
          const steps = Math.min(4, Math.floor(d / 30));
          for (let s = 1; s <= steps; s++) {
            const q = s / steps;
            ripple.drop(lerp(lastDrop.x, x, q), lerp(lastDrop.y, y, q), 26, clamp(d * 0.6, 14, 48));
          }
          if (steps) lastDrop = { x, y };
        } else lastDrop = { x, y };
      } else if (!active) lastDrop = null;
      // a gentle drop now and then keeps the pond alive
      ambientT -= dt;
      if (ambientT <= 0) {
        ambientT = 3 + Math.random() * 3;
        ripple.drop(200 + Math.random() * 1520, 120 + Math.random() * 900, 22, 36);
      }
      // ~36 simulation steps a second: slower, lazier waves
      stepAcc = Math.min(stepAcc + dt * 36, 3);
      while (stepAcc >= 1) { ripple.step(); stepAcc -= 1; }
      ripple.render();
    }

    floats.forEach((o) => {
      if (o.kind === "turtle") {
        const tf = turtleFollow(active, o.cx, o.cy);
        o.ox.t = tf.x;
        o.el.style.transform = `translate3d(${o.ox.step(f).toFixed(2)}px, ${scrollDrift(o.oy, o.cy, f, tf.y).toFixed(2)}px, 0)`;
      } else {
        // same feel as the welcome lotus: a small counter-move to the cursor and a soft float
        if (active) {
          const dx = mx - o.cx, dy = my - o.cy;
          o.ox.t = clamp(-dx * 0.03, -24, 24);
          o.oy.t = clamp(-dy * 0.03, -20, 20);
          o.rot.t = clamp(dx * 0.006, -4, 4);
        } else {
          o.ox.t = o.oy.t = o.rot.t = 0;
        }
        const breathe = Math.sin(t * 0.9 + o.cx) * 2;
        o.el.style.transform =
          `translate3d(${o.ox.step(f).toFixed(2)}px, ${(o.oy.step(f) + breathe).toFixed(2)}px, 0) rotate(${o.rot.step(f).toFixed(2)}deg)`;
      }
    });
  }
  // click on the water = a bigger splash
  document.addEventListener("pointerdown", (e) => {
    if (!ripple || !inZone("footer") || e.target.closest("a,button,input")) return;
    ripple.drop(pageX(), pageY() - WATER_TOP, 30, 110);
  });

  /* ---------------- Main loop ---------------- */
  let lastT = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const f = dt * 60; // frame factor (1 at 60fps)
    const t = now / 1000;

    target = window.scrollY / k;
    cur = reduceMotion ? target : lerp(cur, target, 1 - Math.pow(1 - 0.1, f));
    if (Math.abs(target - cur) < 0.05) cur = target;
    const dy = cur - lastCur;
    lastCur = cur;
    applyPage();

    // mouse velocity in design px/frame
    const mxp = mouse.x / k, myp = mouse.y / k;
    mouse.vx = lerp(mouse.vx, (mxp - mouse.px) / Math.max(f, 0.001), 0.35);
    mouse.vy = lerp(mouse.vy, (myp - mouse.py) / Math.max(f, 0.001), 0.35);
    if (mouse.px < -500) { mouse.vx = mouse.vy = 0; }
    mouse.px = mxp; mouse.py = myp;

    updateParallax();
    updateReveals();
    updateHeader(dy);
    // the ambience plays across the whole site; the floating button appears once the banner toggle scrolls away
    soundFab.classList.toggle("is-shown", cur > 700);

    if (!reduceMotion) {
      if (cur + vh > 1000 && cur < 2200) updateWelcome(t, f);
      if (cur + vh > 4200 && cur < 6600) updateDining(t, f);
      updateFooter(t, f, dt);
    }

    // cursor
    if (document.body.classList.contains("has-cursor")) {
      ringPos.x = lerp(ringPos.x, mouse.x, 1 - Math.pow(1 - 0.32, f));
      ringPos.y = lerp(ringPos.y, mouse.y, 1 - Math.pow(1 - 0.32, f));
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x.toFixed(1)}px, ${ringPos.y.toFixed(1)}px, 0)`;
      cursor.classList.toggle("is-hidden", !mouse.inside);
    }
    mouse.moved = false;
    requestAnimationFrame(frame);
  }

  /* ---------------- Fallback for the licensed "Might" numerals ---------------- */
  if (document.fonts && document.fonts.load) {
    document.fonts.load('80px "Might"').then((f) => { if (!f.length) root.classList.add("no-might"); }).catch(() => root.classList.add("no-might"));
  }

  /* ---------------- Boot ---------------- */
  window.addEventListener("resize", layout);
  layout();
  cur = target;
  applyPage();
  // measure again once fonts/images settle
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  window.addEventListener("load", measure);
  requestAnimationFrame((n) => { lastT = n; requestAnimationFrame(frame); });
})();
