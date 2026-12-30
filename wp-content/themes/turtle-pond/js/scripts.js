/* =========================================================
   Turtle Pond · page scripts
   - Owl Carousel sliders
   - smooth scrolling and parallax (from 1200px up)
   - scroll reveals, counters, header and menu
   - custom cursor, turtles, palms and plate
   - footer water ripples and the ambient sound
   The opening paw screen is in loader.js.
   ========================================================= */
jQuery(function ($) {
    "use strict";

    const DESIGN_W = 1920;
    const DESKTOP = 1200; // same breakpoint as get-vw() in the SCSS

    const root = document.documentElement;
    const page = document.getElementById("smoothPage");
    const spacer = document.getElementById("scrollSpacer");
    const header = document.getElementById("siteHeader");
    const byId = (id) => document.getElementById(id);
    const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const lerp = (a, b, t) => a + (b - a) * t;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let isDesktop = window.innerWidth >= DESKTOP;
    let smooth = false;  // the page is fixed and moved by script
    let unit = 1;        // size of one design px for the motion effects
    let vh = window.innerHeight;
    let cur = window.scrollY;
    let lastCur = cur;

    /* ---------------- Sliders ---------------- */
    const pad = (n) => String(n).padStart(2, "0");

    // Experiences
    const $experience = $("#experienceSlider");
    if ($experience.length) {
        const total = $experience.children().length;
        const $prev = $("#expPrev");
        const $next = $("#expNext");

        $experience.on("initialized.owl.carousel resized.owl.carousel changed.owl.carousel", function (e) {
            if (!e.namespace || e.item.index === null) return;
            const index = e.item.index;
            const shown = Math.min(e.page.size || 1, total);
            const last = Math.max(1, total - shown);
            const start = shown > 1 ? 574 / 1194 : 1 / total;

            $("#expCount").text(pad(index + 1) + " / " + pad(total));
            $("#expFill").css("width", (start + (1 - start) * Math.min(1, index / last)) * 100 + "%");
            $prev.prop("disabled", index <= 0);
            $next.prop("disabled", index >= total - shown);
        });

        $experience.owlCarousel({
            loop: false,
            nav: false,
            dots: false,
            items: 1,
            margin: 12,
            smartSpeed: 700,
            responsive: {
                768: {
                    items: 2,
                    margin: 24,
                },
                // the desktop gap is part of each item, see _experiences.scss
                1200: {
                    items: 2,
                    margin: 0,
                },
            },
        });

        $prev.on("click", () => $experience.trigger("prev.owl.carousel"));
        $next.on("click", () => $experience.trigger("next.owl.carousel"));
    }

    // Dining: the waiting plate comes to the front and a new one appears behind it.
    // Two identical sliders move together: a dimmed one behind the palm, a bright one in front.
    const $dining = $(".dining-slider");
    if ($dining.length) {
        const total = $dining.first().children().length;

        const mark = ($slider, index) => {
            $slider.data("index", index).find(".owl-item")
                .removeClass("is-front is-waiting")
                .eq(index).addClass("is-front")
                .prev().addClass("is-waiting");
        };

        $dining.each(function () {
            const $slider = $(this);
            $slider.on("initialized.owl.carousel changed.owl.carousel", function (e) {
                if (!e.namespace || e.item.index === null) return;
                mark($slider, e.item.index);
                // the slides are in reverse order
                $("#diningCount").text(pad(total - e.relatedTarget.relative(e.item.index)) + " / " + pad(total));
            });
            // At the end of the loop Owl jumps to a copy of the same slide: follow it without a fade
            $slider.on("change.owl.carousel", function (e) {
                if (!e.namespace || e.property.name !== "position") return;
                if (e.item.index === null || e.item.index === $slider.data("index")) return;
                $slider.addClass("is-jumping");
                mark($slider, e.item.index);
                void this.offsetWidth;
                $slider.removeClass("is-jumping");
            });
        });

        $dining.owlCarousel({
            loop: true,
            nav: false,
            dots: false,
            items: 1,
            startPosition: total - 1,
            smartSpeed: reduceMotion ? 0 : 900,
            // swiping is handled below, so both sliders stay together
            mouseDrag: false,
            touchDrag: false,
            pullDrag: false,
        });

        const turn = (direction) => $dining.trigger(direction > 0 ? "prev.owl.carousel" : "next.owl.carousel");
        $("#diningPrev").on("click", () => turn(-1));
        $("#diningNext").on("click", () => turn(1));
        $(".plates-behind").on("click", ".is-waiting", () => turn(1));

        let touch = null;
        $(".dining .visual").on("touchstart", (e) => {
            const t = e.originalEvent.touches[0];
            touch = { x: t.clientX, y: t.clientY };
        }).on("touchend", (e) => {
            if (!touch) return;
            const t = e.originalEvent.changedTouches[0];
            const dx = t.clientX - touch.x;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(t.clientY - touch.y)) turn(dx > 0 ? 1 : -1);
            touch = null;
        });

        // The plates turn faster under the cursor, both copies at the same rate
        const spinRate = (rate) => $dining.find(".is-spinning img").each(function () {
            this.getAnimations().forEach((a) => a.updatePlaybackRate(rate));
        });
        $(".plates-front").on("mouseenter", ".is-front", () => spinRate(3)).on("mouseleave", ".is-front", () => spinRate(1));
    }

    // Journal: a slider below 1200px, a grid above
    const $journal = $("#journalSlider");
    function journalSlider() {
        if (!$journal.length) return;
        const active = $journal.hasClass("owl-loaded");
        if (!isDesktop && !active) {
            $journal.addClass("owl-carousel").owlCarousel({
                loop: false,
                nav: false,
                dots: false,
                items: 1,
                margin: 12,
                responsive: {
                    768: {
                        items: 2,
                        margin: 20,
                    },
                },
            });
        } else if (isDesktop && active) {
            $journal.trigger("destroy.owl.carousel").removeClass("owl-carousel owl-loaded owl-hidden");
        }
    }

    /* ---------------- Mouse ---------------- */
    const mouse = { x: -999, y: -999, px: -999, vx: 0, inside: false, moved: false };
    window.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.inside = true;
        mouse.moved = true;
    }, { passive: true });
    document.addEventListener("pointerleave", () => { mouse.inside = false; });
    const pageY = () => mouse.y + cur;

    /* ---------------- Layout ---------------- */
    const zones = {};
    let parallax = [];
    let reveals = [];
    let ripple = null;

    // Top of an element inside the page, without its transforms
    function pageTop(el) {
        let y = 0;
        for (let n = el; n && n !== page && n !== document.body; n = n.offsetParent) y += n.offsetTop;
        return y;
    }

    function centerOf(el) {
        return {
            x: el.getBoundingClientRect().left + el.offsetWidth / 2,
            y: pageTop(el) + el.offsetHeight / 2,
        };
    }

    const inZone = (name) => {
        const zone = zones[name];
        return !!zone && mouse.inside && pageY() >= zone[0] && pageY() <= zone[1];
    };

    function measure() {
        all("[data-zone]").forEach((el) => {
            const top = pageTop(el.querySelector(".wrapper"));
            zones[el.dataset.zone] = [top, top + el.offsetHeight];
        });

        parallax = all("[data-speed]").map((el) => {
            const half = el.offsetHeight / 2;
            return { el, speed: parseFloat(el.dataset.speed) || 0, center: pageTop(el) + half, half, last: null };
        });
        if (!smooth) parallax.forEach((p) => { p.el.style.transform = ""; });

        reveals = all("[data-reveal]:not(.is-in)").map((el) => ({ el, top: pageTop(el) }));

        motion.forEach((m) => m.measure());
    }

    let layoutWidth = 0;
    function layout() {
        isDesktop = window.innerWidth >= DESKTOP;
        smooth = isDesktop && !reduceMotion;
        unit = isDesktop ? window.innerWidth / DESIGN_W : 0.45;
        vh = window.innerHeight;

        page.classList.toggle("is-smooth", smooth);
        root.classList.toggle("has-smooth-page", smooth);
        document.body.classList.toggle("has-cursor", smooth && finePointer);

        const width = window.innerWidth;
        if (width !== layoutWidth) {
            layoutWidth = width;
            journalSlider();
        }

        if (smooth) {
            spacer.style.height = page.offsetHeight + "px";
        } else {
            page.style.transform = "";
            cur = window.scrollY;
        }
        resizeWater();
        measure();
        applyPage();
    }

    function applyPage() {
        if (smooth) page.style.transform = `translate3d(0, ${(-cur).toFixed(2)}px, 0)`;
    }

    /* ---------------- Word splitting for headline reveals ---------------- */
    // Lines stay where the design breaks them (<br>), words rise in sequence
    all('[data-reveal="words"]').forEach((el) => {
        const lines = el.innerHTML.split(/<br\s*\/?>/i).map((line) => line.trim());
        let i = 0;
        el.textContent = "";
        lines.forEach((line, lineIndex) => {
            line.split(/\s+/).filter(Boolean).forEach((word, wordIndex) => {
                if (wordIndex) el.appendChild(document.createTextNode(" "));
                const outer = document.createElement("span");
                const inner = document.createElement("span");
                outer.className = "w";
                inner.className = "wi";
                inner.style.setProperty("--wi", i++);
                inner.textContent = word;
                outer.appendChild(inner);
                el.appendChild(outer);
            });
            if (lineIndex < lines.length - 1) el.appendChild(document.createElement("br"));
        });
    });
    all("[data-delay]").forEach((el) => el.style.setProperty("--d", el.dataset.delay + "ms"));
    all(".map-pins > *").forEach((el, i) => el.style.setProperty("--i", i));

    /* ---------------- Reveals and counters ---------------- */
    function countUp(el) {
        const to = parseFloat(el.dataset.count);
        const digits = parseInt(el.dataset.pad || "0", 10);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const tick = (now) => {
            const p = clamp((now - start) / 1800, 0, 1);
            el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 4)))).padStart(digits, "0") + suffix;
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }

    // Safety net, only if the opening screen never started
    setTimeout(() => { if (!window.__loaderActive) root.classList.remove("is-loading"); }, 9000);

    function updateReveals() {
        if (root.classList.contains("is-loading")) return;
        const line = cur + vh * 0.9;
        const atEnd = window.scrollY + vh >= root.scrollHeight - 4;
        for (let i = reveals.length - 1; i >= 0; i--) {
            const r = reveals[i];
            if (r.top < line || atEnd) {
                r.el.classList.add("is-in");
                all("[data-count]", r.el).forEach(countUp);
                reveals.splice(i, 1);
            }
        }
    }

    /* ---------------- Parallax (desktop) ---------------- */
    const heroLayer = document.querySelector("[data-hero-layer]");
    function updateParallax() {
        if (!smooth) {
            if (heroLayer) heroLayer.style.transform = "";
            return;
        }
        const mid = cur + vh / 2;
        parallax.forEach((p) => {
            const dist = mid - p.center;
            if (Math.abs(dist) > vh + p.half + 400) return;
            const y = (dist * p.speed).toFixed(2);
            if (y !== p.last) {
                p.el.style.transform = `translate3d(0, ${y}px, 0)`;
                p.last = y;
            }
        });
        if (heroLayer && cur < 1200 * unit) heroLayer.style.transform = `translate3d(0, ${(cur * 0.4).toFixed(2)}px, 0)`;
    }

    /* ---------------- Header and menu ---------------- */
    const isHome = document.body.classList.contains("home");
    const menuBtn = byId("menuBtn");
    const menu = byId("menuOverlay");
    let menuOpen = false;
    let headerHidden = false;

    function updateHeader(dy) {
        const start = 80 * unit;
        header.classList.toggle("is-solid", cur > start || !isHome);
        if (menuOpen) return;
        if (dy > 2 && cur > 300 * unit) headerHidden = true;
        else if (dy < -2 || cur < 300 * unit) headerHidden = false;
        const lift = isDesktop && cur > start ? -24 * unit + "px" : "0px";
        header.style.setProperty("--hy", headerHidden ? "-100%" : lift);
    }

    function setMenu(open) {
        menuOpen = open;
        menu.classList.toggle("is-open", open);
        menu.inert = !open;
        menu.setAttribute("aria-hidden", String(!open));
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.querySelector("span").textContent = open ? "Close" : "Menu";
        if (open) header.style.setProperty("--hy", "0px");
    }
    menuBtn.addEventListener("click", () => setMenu(!menuOpen));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuOpen) {
            setMenu(false);
            menuBtn.focus();
        }
    });

    function goTo(id, behavior) {
        const el = byId(id);
        if (!el) return false;
        const box = el.querySelector(".wrapper") || el;
        const offset = isDesktop ? (parseFloat(el.dataset.anchorOffset) || 0) * unit : 0;
        window.scrollTo({ top: pageTop(box) + offset, behavior });
        return true;
    }

    document.addEventListener("click", (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute("href").slice(1);
        if (!id) {
            e.preventDefault();
            return;
        }
        if (menuOpen) setMenu(false);
        // On desktop the page itself eases to the new position
        if (goTo(id, smooth || reduceMotion ? "auto" : "smooth")) {
            e.preventDefault();
            all(".nav-link").forEach((n) => n.classList.toggle("is-active", n.getAttribute("href") === "#" + id));
        }
    });

    /* ---------------- Sound (home page) ---------------- */
    const soundBtn = byId("soundToggle");
    const soundFab = byId("soundFab");
    if (soundBtn && soundFab && window.WildSound) {
        const sound = new window.WildSound({ src: soundBtn.dataset.src });
        const buttons = [soundBtn, soundFab];
        let wantSound = true;

        const syncSound = (on) => {
            buttons.forEach((b) => {
                b.classList.toggle("is-on", on);
                b.setAttribute("aria-pressed", String(on));
            });
            soundBtn.querySelector(".sound-label").textContent = on ? "Sound on" : "Sound off";
            soundFab.querySelector(".sound-fab-tip").textContent = on ? "Sound on" : "Sound off";
            soundFab.setAttribute("aria-label", on ? "Turn nature sound off" : "Turn nature sound on");
        };
        syncSound(true);
        sound.start();

        // Browsers hold sound back until the visitor interacts with the page
        const unlockEvents = ["pointerdown", "pointerup", "click", "keydown", "touchend"];
        const unlock = (e) => {
            if (e.target.closest && e.target.closest("#loader")) return; // the Enter buttons decide
            if (wantSound) sound.unlock();
            if (sound.audible || !wantSound) unlockEvents.forEach((name) => document.removeEventListener(name, unlock, true));
        };
        unlockEvents.forEach((name) => document.addEventListener(name, unlock, { capture: true, passive: true }));

        window.addEventListener("loader:enter", (e) => {
            wantSound = !!(e.detail && e.detail.sound);
            if (wantSound) {
                sound.start();
                sound.unlock();
            } else {
                sound.stop();
            }
            syncSound(wantSound);
        });

        buttons.forEach((b) => b.addEventListener("click", () => {
            // pressed while the browser still held the sound back: they want to hear it
            if (wantSound && !sound.audible) {
                sound.unlock();
                syncSound(true);
                return;
            }
            wantSound = !wantSound;
            if (wantSound) sound.start();
            else sound.stop();
            syncSound(wantSound);
        }));

        document.addEventListener("visibilitychange", () => {
            if (!sound.ctx) return;
            if (document.hidden) sound.ctx.suspend();
            else if (sound.on) sound.ctx.resume();
        });
    }

    /* ---------------- Custom cursor (desktop) ---------------- */
    const cursor = document.querySelector(".cursor");
    const ring = cursor.querySelector(".cursor-ring");
    const dot = cursor.querySelector(".cursor-dot");
    const label = cursor.querySelector(".cursor-label");
    const ringPos = { x: -100, y: -100 };
    if (finePointer && !reduceMotion) {
        document.addEventListener("pointerover", (e) => {
            const area = e.target.closest("[data-cursor]");
            const link = e.target.closest("a, button, input, label");
            const showLabel = area && !(link && link !== area && area.contains(link));
            if (showLabel) label.textContent = area.dataset.cursor;
            cursor.classList.toggle("is-label", !!showLabel);
            cursor.classList.toggle("is-link", !showLabel && !!link);
        });
        document.addEventListener("pointerdown", () => {
            ring.animate([{ scale: 1 }, { scale: 0.8 }, { scale: 1 }], { duration: 400, easing: "ease-out" });
        });
    }

    function updateCursor(f) {
        if (!smooth || !finePointer) return;
        const t = 1 - Math.pow(1 - 0.32, f);
        ringPos.x = lerp(ringPos.x, mouse.x, t);
        ringPos.y = lerp(ringPos.y, mouse.y, t);
        dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
        ring.style.transform = `translate3d(${ringPos.x.toFixed(1)}px, ${ringPos.y.toFixed(1)}px, 0)`;
        cursor.classList.toggle("is-hidden", !mouse.inside);
    }

    /* ---------------- Background videos: play only while on screen ---------------- */
    const videos = all(".bg-video");
    if (reduceMotion) {
        videos.forEach((v) => {
            v.autoplay = false;
            v.pause();
        });
    } else {
        const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
            if (e.isIntersecting) e.target.play().catch(() => {});
            else e.target.pause();
        }), { rootMargin: "200px" });
        videos.forEach((v) => observer.observe(v));
    }

    /* ---------------- Springs: soft movement in design px ---------------- */
    class Spring {
        constructor(stiff, damp) {
            this.v = 0;
            this.x = 0;
            this.t = 0;
            this.s = stiff;
            this.d = damp;
        }

        step(f) {
            this.v = (this.v + (this.t - this.x) * this.s * f) * Math.pow(this.d, f);
            this.x += this.v * f;
            return this.x;
        }
    }

    // Everything that moves by itself: { measure(), update(time, factor) }
    const motion = [];

    // Turtles drift with the scroll and glide gently toward the cursor
    function addTurtle(el, zone) {
        if (!el) return;
        const x = new Spring(0.012, 0.78);
        const y = new Spring(0.012, 0.78);
        let c = { x: 0, y: 0 };
        motion.push({
            measure() { c = centerOf(el.parentElement); },
            update(t, f) {
                const active = inZone(zone);
                x.t = active ? clamp(((mouse.x - c.x) / unit) * 0.08, -60, 60) : 0;
                y.t = clamp(((cur + vh / 2 - c.y) / unit) * 0.2, -160, 160);
                if (!isDesktop) y.t *= 0.5;
                if (active) y.t += clamp(((pageY() - c.y) / unit) * 0.08, -45, 45);
                el.style.transform = `translate3d(${(x.step(f) * unit).toFixed(2)}px, ${(y.step(f) * unit).toFixed(2)}px, 0)`;
            },
        });
    }

    // Lotus leaves make a small counter-move to the cursor and float softly
    function addLeaf(el, zone, float) {
        if (!el) return;
        const x = new Spring(0.04, 0.88);
        const y = new Spring(0.04, 0.88);
        const r = new Spring(0.04, 0.88);
        let c = { x: 0, y: 0 };
        motion.push({
            measure() { c = centerOf(el.parentElement); },
            update(t, f) {
                const active = inZone(zone);
                const dx = active ? (mouse.x - c.x) / unit : 0;
                const dy = active ? (pageY() - c.y) / unit : 0;
                x.t = clamp(-dx * 0.03, -24, 24);
                y.t = clamp(-dy * 0.03, -20, 20);
                r.t = clamp(dx * 0.006, -4, 4);
                const breathe = Math.sin(t * 0.9 + c.x) * float;
                el.style.transform = `translate3d(${(x.step(f) * unit).toFixed(2)}px, ${((y.step(f) + breathe) * unit).toFixed(2)}px, 0) rotate(${r.step(f).toFixed(2)}deg)`;
            },
        });
    }

    // Palm fronds sway, lean away from the cursor and catch its "wind"
    let wind = 0;
    function addPalm(el, index) {
        const rot = new Spring(0.035, 0.93);
        const skew = new Spring(0.05, 0.9);
        const phase = index * 1.7;
        let c = { x: 0, y: 0 };
        motion.push({
            measure() { c = centerOf(el.parentElement); },
            update(t, f) {
                let push = 0;
                let flutter = 0;
                if (inZone("dining") || inZone("experiences")) {
                    const dx = (mouse.x - c.x) / unit;
                    const dy = (pageY() - c.y) / unit;
                    const near = clamp(1 - Math.hypot(dx, dy) / 750, 0, 1);
                    push = (dx < 0 ? 1 : -1) * near * 3.2 + wind * 0.045 * (0.4 + near);
                    flutter = wind * 0.03 * near;
                }
                rot.t = push + Math.sin(t * 0.55 + phase) * 0.7 + Math.sin(t * 1.3 + phase) * 0.25;
                skew.t = flutter;
                el.style.transform = `rotate(${rot.step(f).toFixed(3)}deg) skewX(${skew.step(f).toFixed(3)}deg)`;
            },
        });
    }

    addTurtle(byId("welcomeTurtle"), "welcome");
    addLeaf(byId("welcomeLotus"), "welcome", 2);
    all("[data-palm]").forEach(addPalm);
    all('[data-float="leaf"]').forEach((el) => addLeaf(el, "footer", 2));
    addTurtle(document.querySelector('[data-float="turtle"]'), "footer");

    // The plates tilt a little toward the cursor
    const plates = document.querySelector(".plates-front");
    if (plates) {
        const spring = new Spring(0.06, 0.85);
        let c = { x: 0, y: 0 };
        motion.push({
            measure() { c = centerOf(plates); },
            update(t, f) {
                spring.t = inZone("dining") ? clamp(((mouse.x - c.x) / unit) * 0.004, -3, 3) : 0;
                const tilt = spring.step(f).toFixed(2) + "deg";
                $dining.each((i, el) => el.style.setProperty("--tilt", tilt));
            },
        });
    }

    /* ---------------- Footer water ---------------- */
    const canvas = byId("rippleCanvas");
    const water = { top: 0, w: 0, h: 0 };
    let lastDrop = null;
    let nextDrop = 0;
    let steps = 0;

    function resizeWater() {
        if (!canvas || !window.Ripple || reduceMotion) return;
        water.top = pageTop(canvas.parentElement);
        // the ripples are simulated in design px on desktop, in screen px below
        const scale = isDesktop ? unit : 1;
        const w = Math.round(canvas.offsetWidth / scale);
        const h = Math.round(canvas.offsetHeight / scale);
        if (w === water.w && h === water.h) return;
        water.w = w;
        water.h = h;
        if (ripple) ripple.resize(w, h);
        else ripple = new window.Ripple(canvas, w, h, { cell: 4, damping: 0.968 });
    }

    const toWater = (x, y) => {
        const scale = isDesktop ? unit : 1;
        return { x: x / scale, y: (y + cur - water.top) / scale };
    };

    function updateWater(dt) {
        if (!ripple || cur + vh < water.top - 200) return;
        if (inZone("footer")) {
            if (mouse.moved) {
                const p = toWater(mouse.x, mouse.y);
                if (lastDrop) {
                    const d = Math.hypot(p.x - lastDrop.x, p.y - lastDrop.y);
                    const count = Math.min(4, Math.floor(d / 30));
                    for (let i = 1; i <= count; i++) {
                        ripple.drop(lerp(lastDrop.x, p.x, i / count), lerp(lastDrop.y, p.y, i / count), 26, clamp(d * 0.6, 14, 48));
                    }
                    if (count) lastDrop = p;
                } else {
                    lastDrop = p;
                }
            }
        } else {
            lastDrop = null;
        }
        // a gentle drop now and then keeps the pond alive
        nextDrop -= dt;
        if (nextDrop <= 0) {
            nextDrop = 3 + Math.random() * 3;
            ripple.drop((0.1 + Math.random() * 0.8) * water.w, (0.1 + Math.random() * 0.8) * water.h, 22, 36);
        }
        steps = Math.min(steps + dt * 36, 3);
        while (steps >= 1) {
            ripple.step();
            steps -= 1;
        }
        ripple.render();
    }

    // A click or tap on the water makes a bigger splash
    document.addEventListener("pointerdown", (e) => {
        if (!ripple || !e.target.closest(".site-footer") || e.target.closest("a, button, input")) return;
        const p = toWater(e.clientX, e.clientY);
        ripple.drop(p.x, p.y, 30, 110);
    });

    /* ---------------- Main loop ---------------- */
    let lastTime = performance.now();
    function frame(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        const f = dt * 60; // 1 at 60fps
        lastTime = now;

        const target = window.scrollY;
        cur = smooth ? lerp(cur, target, 1 - Math.pow(1 - 0.1, f)) : target;
        if (Math.abs(target - cur) < 0.05) cur = target;
        const dy = cur - lastCur;
        lastCur = cur;
        applyPage();

        const speed = mouse.px < -500 ? 0 : (mouse.x - mouse.px) / unit / f;
        mouse.vx = lerp(mouse.vx, speed, 0.35);
        mouse.px = mouse.x;
        wind = lerp(wind, clamp(mouse.vx, -60, 60), 0.08 * f);

        updateParallax();
        updateReveals();
        updateHeader(dy);
        if (soundFab) soundFab.classList.toggle("is-shown", !isDesktop || cur > 700 * unit);

        if (!reduceMotion) {
            motion.forEach((m) => m.update(now / 1000, f));
            updateWater(dt);
        }
        updateCursor(f);
        mouse.moved = false;
        requestAnimationFrame(frame);
    }

    /* ---------------- Start ---------------- */
    // Fallback for the licensed "Might" numerals
    document.fonts.load('80px "Might"').then((f) => {
        if (!f.length) root.classList.add("no-might");
    }).catch(() => root.classList.add("no-might"));

    layout();
    cur = window.scrollY;
    if (location.hash.length > 1) goTo(location.hash.slice(1), "auto");
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
    document.fonts.ready.then(layout);
    // sliders, fonts and images can change the page height
    new ResizeObserver(layout).observe(page);
    requestAnimationFrame(frame);
});
