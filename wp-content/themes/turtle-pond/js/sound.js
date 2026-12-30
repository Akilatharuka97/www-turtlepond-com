/* =========================================================
   WildSound: a generated Wilpattu forest ambience.
   Wind through the canopy, rustling leaves, cricket chirps,
   bird calls, distant frogs and a soft forest reverb, all
   synthesised with the Web Audio API (no audio files).

   To use a real field recording instead, set
   data-src="assets/audio/your-file.mp3" on #soundToggle.
   ========================================================= */
(function () {
  "use strict";

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  class WildSound {
    constructor(opts = {}) {
      this.src = opts.src || null;
      this.ctx = null;
      this.on = false;
      this.level = 1;       // 0..1 master level (the ambience plays site-wide)
      this.volume = 1.8;    // overall loudness when fully on (a compressor keeps peaks in check)
      this.timers = [];
    }

    _init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = (this.ctx = new AC());

      this.master = ctx.createGain();
      this.master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.ratio.value = 3;
      this.master.connect(comp).connect(ctx.destination);

      if (this.src) {
        const el = (this.audioEl = new Audio(this.src));
        el.loop = true;
        el.crossOrigin = "anonymous";
        ctx.createMediaElementSource(el).connect(this.master);
        return;
      }

      // Forest "room": a generated impulse response
      this.verb = ctx.createConvolver();
      this.verb.buffer = this._impulse(3.2, 2.6);
      const verbGain = ctx.createGain();
      verbGain.gain.value = 0.55;
      this.verb.connect(verbGain).connect(this.master);

      this.dry = ctx.createGain();
      this.dry.gain.value = 1;
      this.dry.connect(this.master);

      this._wind();
      this._leaves();
      this._insectBed();
    }

    _impulse(seconds, decay) {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * seconds);
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return buf;
    }

    _noise(type, seconds = 6) {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * seconds);
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        let last = 0, b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          if (type === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
          else if (type === "pink") {
            b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
            d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11;
          } else d[i] = w;
        }
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.start(0, Math.random() * seconds);
      return src;
    }

    _lfo(freq, depth, target, offset = 0) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.frequency.value = freq;
      g.gain.value = depth;
      o.connect(g).connect(target);
      o.start(this.ctx.currentTime + offset);
      return o;
    }

    _wind() {
      const ctx = this.ctx;
      const src = this._noise("brown", 8);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 420;
      lp.Q.value = 0.6;
      const g = ctx.createGain();
      g.gain.value = 0.22;
      src.connect(lp).connect(g).connect(this.dry);
      this._lfo(0.07, 220, lp.frequency);       // gusts open the filter
      this._lfo(0.05, 0.09, g.gain, 1.3);       // and swell the level
    }

    _leaves() {
      const ctx = this.ctx;
      const src = this._noise("pink", 7);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 2600;
      bp.Q.value = 0.7;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      const pan = ctx.createStereoPanner();
      src.connect(bp).connect(g).connect(pan).connect(this.dry);
      this._lfo(0.11, 0.04, g.gain);
      this._lfo(0.03, 0.6, pan.pan);
    }

    // A soft steady cicada/cricket shimmer under everything
    _insectBed() {
      const ctx = this.ctx;
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = 5400;
      const am = ctx.createGain();
      am.gain.value = 0;
      const amOsc = ctx.createOscillator();
      amOsc.frequency.value = 42;
      const amDepth = ctx.createGain();
      amDepth.gain.value = 0.5;
      amOsc.connect(amDepth).connect(am.gain);
      const g = ctx.createGain();
      g.gain.value = 0.012;
      o.connect(am).connect(g).connect(this.dry);
      o.start(); amOsc.start();
      this._lfo(0.04, 0.008, g.gain);
    }

    _out(panValue, wet = 0.6) {
      const ctx = this.ctx;
      const pan = ctx.createStereoPanner();
      pan.pan.value = panValue;
      const dry = ctx.createGain();
      dry.gain.value = 1 - wet * 0.5;
      const send = ctx.createGain();
      send.gain.value = wet;
      pan.connect(dry).connect(this.dry);
      pan.connect(send).connect(this.verb);
      return pan;
    }

    _cricket() {
      const ctx = this.ctx, t0 = ctx.currentTime + 0.05;
      const out = this._out(rand(-0.9, 0.9), 0.3);
      const f = rand(4100, 4700);
      const pulses = (rand(3, 5)) | 0;
      for (let p = 0; p < pulses; p++) {
        const t = t0 + p * 0.045;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
        o.connect(g).connect(out);
        o.start(t); o.stop(t + 0.05);
      }
    }

    // Several bird "species", each a different pitch contour
    _bird() {
      const ctx = this.ctx;
      const out = this._out(rand(-1, 1), rand(0.4, 0.9));
      const level = rand(0.025, 0.07);
      const species = pick(["whistle", "trill", "chirps", "coucal", "barbet"]);
      let t = ctx.currentTime + 0.05;

      const note = (start, dur, f0, f1, f2, type = "sine", lvl = level) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f0, start);
        if (f2) {
          o.frequency.exponentialRampToValueAtTime(f1, start + dur * 0.45);
          o.frequency.exponentialRampToValueAtTime(f2, start + dur);
        } else o.frequency.exponentialRampToValueAtTime(f1, start + dur);
        g.gain.setValueAtTime(0, start);
        g.gain.linearRampToValueAtTime(lvl, start + Math.min(0.02, dur * 0.3));
        g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        o.connect(g).connect(out);
        o.start(start); o.stop(start + dur + 0.02);
      };

      if (species === "whistle") {          // magpie-robin style phrases
        const n = (rand(2, 5)) | 0;
        for (let i = 0; i < n; i++) {
          const base = rand(1800, 3400);
          const d = rand(0.12, 0.28);
          note(t, d, base, base * rand(0.7, 1.5), base * rand(0.9, 1.2));
          t += d + rand(0.04, 0.12);
        }
      } else if (species === "trill") {      // rapid warble
        const base = rand(3200, 4800);
        const n = (rand(8, 16)) | 0;
        for (let i = 0; i < n; i++) { note(t, 0.035, base * 1.1, base * 0.9, null, "sine", level * 0.8); t += 0.05; }
      } else if (species === "chirps") {     // sparrow-like tweets
        const n = (rand(2, 4)) | 0;
        for (let i = 0; i < n; i++) { const b = rand(3500, 5200); note(t, 0.07, b, b * 0.6); t += rand(0.12, 0.3); }
      } else if (species === "coucal") {     // deep "hoop-hoop" from the distance
        const b = rand(330, 420);
        const n = (rand(4, 7)) | 0;
        for (let i = 0; i < n; i++) { note(t, 0.22, b, b * 0.92, null, "sine", level * 1.4); t += 0.33; }
      } else {                                // barbet "kutroo-kutroo"
        const b = rand(650, 820);
        const n = (rand(3, 6)) | 0;
        for (let i = 0; i < n; i++) {
          note(t, 0.09, b * 1.1, b, null, "triangle", level);
          note(t + 0.12, 0.16, b, b * 0.85, null, "triangle", level);
          t += 0.42;
        }
      }
    }

    _frog() {
      const ctx = this.ctx;
      const out = this._out(rand(-0.7, 0.7), 0.7);
      let t = ctx.currentTime + 0.05;
      const n = (rand(1, 4)) | 0;
      for (let i = 0; i < n; i++) {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(rand(110, 160), t);
        o.frequency.exponentialRampToValueAtTime(rand(80, 100), t + 0.22);
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass"; bp.frequency.value = 500; bp.Q.value = 2.5;
        const am = ctx.createGain();
        const amOsc = ctx.createOscillator();
        amOsc.type = "square"; amOsc.frequency.value = rand(22, 32);
        const amD = ctx.createGain(); amD.gain.value = 0.5;
        am.gain.value = 0.5;
        amOsc.connect(amD).connect(am.gain);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.05, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
        o.connect(bp).connect(am).connect(g).connect(out);
        o.start(t); amOsc.start(t); o.stop(t + 0.3); amOsc.stop(t + 0.3);
        t += rand(0.35, 0.6);
      }
    }

    _schedule(fn, min, max) {
      const loop = () => {
        if (!this.on) return;
        // never queue calls while the browser holds audio back (they'd all play at once later)
        if (this.ctx.state === "running") fn.call(this);
        this.timers.push(setTimeout(loop, rand(min, max)));
      };
      this.timers.push(setTimeout(loop, rand(min * 0.3, max * 0.6)));
    }

    _startEvents() {
      if (this.src) return;
      this._schedule(this._cricket, 350, 1400);
      this._schedule(this._cricket, 600, 2200);
      this._schedule(this._bird, 1800, 6000);
      this._schedule(this._bird, 3500, 9000);
      this._schedule(this._frog, 4000, 11000);
    }

    _applyGain(time = 0.8) {
      if (!this.ctx) return;
      const g = this.master.gain;
      const v = this.on ? this.volume * this.level : 0;
      const now = this.ctx.currentTime;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(v, now + time);
    }

    // Switch the ambience on. Where the browser allows it this plays at once;
    // otherwise it stays armed and becomes audible on unlock() from a user gesture.
    start() {
      this._init();
      this.on = true;
      this._watchState();
      this._applyGain(1.6);
      this.unlock();
      if (this.ctx.state === "running" && !this.timers.length) this._startEvents();
      return this.audible;
    }

    // Call from a user gesture (click, tap, key) to lift the browser's autoplay block.
    unlock() {
      if (!this.ctx) return;
      if (this.ctx.state !== "running") this.ctx.resume().catch(() => {});
      if (this.audioEl && this.on) this.audioEl.play().catch(() => {});
    }

    get audible() { return !!this.ctx && this.on && this.ctx.state === "running"; }

    _watchState() {
      if (this._watching) return;
      this._watching = true;
      this.ctx.addEventListener("statechange", () => {
        if (this.ctx.state === "running" && this.on && !this.timers.length) this._startEvents();
        if (this.onchange) this.onchange();
      });
    }

    stop() {
      this.on = false;
      this.timers.forEach(clearTimeout);
      this.timers = [];
      this._applyGain(0.6);
      if (this.audioEl) setTimeout(() => !this.on && this.audioEl.pause(), 700);
    }

    toggle() { if (this.on) { this.stop(); return false; } this.start(); return true; }

    // 0..1; fades the ambience as the visitor scrolls away from the hero
    setLevel(v) {
      v = Math.max(0, Math.min(1, v));
      if (Math.abs(v - this.level) < 0.01) return;
      this.level = v;
      if (this.on) this._applyGain(0.25);
    }
  }

  window.WildSound = WildSound;
})();
