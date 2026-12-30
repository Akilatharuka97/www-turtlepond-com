/* =========================================================
   Opening paw loader
   A dark screen with a leopard paw print cut out of it, so the
   banner shows through the pads. The pads press in one by one,
   then the paw zooms open through the big pad to reveal the site.
   The paw is a vector path redrawn every frame, so it stays sharp
   at any size.
   ========================================================= */
(function () {
  "use strict";
  const root = document.documentElement;
  const loader = document.getElementById("loader");
  if (!loader) { root.classList.remove("is-loading"); return; }

  loader.classList.add("is-live");
  window.__loaderActive = true;
  const pos = document.getElementById("pawPos");
  const enterBox = document.getElementById("loaderEnter");
  const enterSound = document.getElementById("enterSound");
  const enterQuiet = document.getElementById("enterQuiet");

  // The visitor's click is what lets the browser play sound, so the paw waits for it.
  let entered = false;
  let onEnter = () => {};
  function enter(withSound) {
    if (entered) return;
    entered = true;
    loader.classList.add("is-opening");
    // fired synchronously inside the click, so the sound is allowed to start
    window.dispatchEvent(new CustomEvent("loader:enter", { detail: { sound: withSound } }));
    onEnter();
  }
  enterSound.addEventListener("click", () => enter(true));
  enterQuiet.addEventListener("click", () => enter(false));
  function showEnter() {
    if (enterBox.classList.contains("is-shown")) return;
    enterBox.classList.add("is-shown");
  }
  // Enter or Space on the opening screen = "Enter the wild" (a key press also lets sound play)
  document.addEventListener("keydown", (e) => {
    if (entered || !enterBox.classList.contains("is-shown")) return;
    if (document.activeElement === enterQuiet) return;   // let the quiet option handle its own key
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enter(true); }
  });
  const pads = Array.from(loader.querySelectorAll(".loader__pad"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Paw geometry, in the traced artwork's units (2000 x 1125 canvas)
  const PAW = { cx: 967, cy: 547, h: 487 };
  const PIVOT = { x: 818, y: 600 };   // inside the big pad: the zoom opens through it
  const ZOOM = 70;                     // how far the paw grows before the site is clear

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  let base = 1;
  function measure() {
    // paw about a third of the shorter screen side
    base = (Math.min(innerWidth, innerHeight) * 0.36) / PAW.h;
  }
  measure();
  addEventListener("resize", measure);

  // place the paw: zoom (1 = resting) and how far the pivot has travelled to the centre (0..1)
  function place(zoom, travel, rot) {
    const s = base * zoom;
    const px = PAW.cx + (PIVOT.x - PAW.cx) * travel;
    const py = PAW.cy + (PIVOT.y - PAW.cy) * travel;
    pos.setAttribute(
      "transform",
      `translate(${(innerWidth / 2).toFixed(2)} ${(innerHeight / 2).toFixed(2)}) rotate(${rot.toFixed(3)}) scale(${s.toFixed(5)}) translate(${(-px).toFixed(2)} ${(-py).toFixed(2)})`
    );
  }

  function finish() {
    loader.classList.add("is-done");
    root.classList.remove("is-loading");
    window.dispatchEvent(new Event("loader:done"));
  }

  if (reduce) {
    place(1, 0, 0);
    pads.forEach((p) => (p.style.opacity = 1));
    showEnter();
    onEnter = () => {
      root.classList.remove("is-loading");
      window.dispatchEvent(new Event("loader:open"));
      loader.style.transition = "opacity .6s";
      loader.style.opacity = 0;
      setTimeout(finish, 650);
    };
    return;
  }

  // Wait for the page (and the banner video, if it's quick) but never too long
  let ready = false;
  const markReady = () => (ready = true);
  if (document.readyState === "complete") markReady();
  else addEventListener("load", markReady, { once: true });
  setTimeout(markReady, 4500);

  const PRESS = 0.16, PRESS_DUR = 0.5;   // pads press in one after another
  const MIN_HOLD = 1.5;                   // seconds before the Enter button appears
  const ZOOM_DUR = 1.8;
  const t0 = performance.now();
  let zoomStart = null;
  let openedFired = false;

  function frame(now) {
    const t = (now - t0) / 1000;

    // 1. pads press in, the whole paw settles from slightly larger
    pads.forEach((p, i) => {
      const k = clamp01((t - 0.25 - i * PRESS) / PRESS_DUR);
      p.style.opacity = easeOut(k).toFixed(3);
    });
    const settle = 1 + 0.08 * (1 - easeOut(clamp01((t - 0.2) / 1.4)));

    // 2. once the site is ready, invite the visitor in; the zoom starts when they enter
    if (ready && t > MIN_HOLD) showEnter();
    if (zoomStart === null && entered) zoomStart = t;
    let zoom = settle, travel = 0, rot = 0;
    if (zoomStart !== null) {
      const k = clamp01((t - zoomStart) / ZOOM_DUR);
      const e = easeInOut(k);
      zoom = Math.exp(Math.log(ZOOM) * e);      // exponential so the zoom feels even
      travel = easeOut(clamp01(k * 1.6));
      rot = -10 * e;
      if (!openedFired && k > 0.25) {
        openedFired = true;                     // let the banner text start revealing
        root.classList.remove("is-loading");
        window.dispatchEvent(new Event("loader:open"));
      }
      loader.style.opacity = (1 - clamp01((k - 0.78) / 0.22)).toFixed(3);
      if (k >= 1) { place(zoom, travel, rot); finish(); return; }
    }
    place(zoom, travel, rot);
    requestAnimationFrame(frame);
  }
  place(1.08, 0, 0);
  requestAnimationFrame(frame);
})();
