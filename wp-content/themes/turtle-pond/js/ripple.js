/* =========================================================
   Ripple: a small 2D wave-equation water surface.
   The height field is simulated on a coarse grid and drawn
   as light/shadow shading into a low-resolution canvas that
   the browser upscales smoothly, so it stays cheap.
   ========================================================= */
(function () {
  "use strict";

  class Ripple {
    constructor(canvas, width, height, opts = {}) {
      this.canvas = canvas;
      this.cell = opts.cell || 4;
      this.damping = opts.damping || 0.975;
      // how strongly the surface catches light, and the most it may lighten / darken
      this.gain = opts.gain || 0.75;
      this.maxLight = opts.maxLight || 60;
      this.maxDark = opts.maxDark || 50;
      this.resize(width, height);
      this.energy = 0;
    }

    resize(width, height) {
      this.W = width;
      this.H = height;
      this.w = Math.ceil(width / this.cell) + 2;
      this.h = Math.ceil(height / this.cell) + 2;
      this.a = new Float32Array(this.w * this.h);
      this.b = new Float32Array(this.w * this.h);
      this.canvas.width = this.w;
      this.canvas.height = this.h;
      this.ctx2d = this.canvas.getContext("2d");
      this.img = this.ctx2d.createImageData(this.w, this.h);
    }

    // x, y in design px relative to the water area
    drop(x, y, radius = 14, strength = 220) {
      const c = this.cell;
      const cx = x / c + 1, cy = y / c + 1, r = Math.max(1, radius / c);
      const x0 = Math.max(1, Math.floor(cx - r)), x1 = Math.min(this.w - 2, Math.ceil(cx + r));
      const y0 = Math.max(1, Math.floor(cy - r)), y1 = Math.min(this.h - 2, Math.ceil(cy + r));
      for (let j = y0; j <= y1; j++) {
        for (let i = x0; i <= x1; i++) {
          const d = Math.hypot(i - cx, j - cy) / r;
          if (d < 1) this.a[j * this.w + i] += strength * (Math.cos(d * Math.PI) + 1) * 0.5;
        }
      }
      this.energy = Math.max(this.energy, strength);
    }

    heightAt(x, y) {
      const i = Math.round(x / this.cell + 1), j = Math.round(y / this.cell + 1);
      if (i < 1 || j < 1 || i >= this.w - 1 || j >= this.h - 1) return 0;
      return this.a[j * this.w + i];
    }

    step() {
      const { w, h, damping } = this;
      const cur = this.a, prev = this.b;
      let e = 0;
      for (let j = 1; j < h - 1; j++) {
        const row = j * w;
        for (let i = 1; i < w - 1; i++) {
          const k = row + i;
          let v = (cur[k - 1] + cur[k + 1] + cur[k - w] + cur[k + w]) * 0.5 - prev[k];
          v *= damping;
          prev[k] = v;
          const av = v < 0 ? -v : v;
          if (av > e) e = av;
        }
      }
      this.a = prev;
      this.b = cur;
      this.energy = e;
    }

    render() {
      const { w, h } = this;
      const d = this.img.data;
      const hgt = this.a;
      if (this.energy < 0.3) {
        if (!this.cleared) { this.ctx2d.clearRect(0, 0, w, h); this.cleared = true; }
        return;
      }
      this.cleared = false;
      for (let j = 1; j < h - 1; j++) {
        for (let i = 1; i < w - 1; i++) {
          const k = j * w + i;
          const nx = hgt[k - 1] - hgt[k + 1];
          const ny = hgt[k - w] - hgt[k + w];
          // light from the top-left
          const shade = (nx * 0.7 + ny * 0.7) * this.gain;
          const o = k * 4;
          if (shade > 0) {
            // warm sunlit highlight
            d[o] = 255; d[o + 1] = 244; d[o + 2] = 214;
            d[o + 3] = shade > this.maxLight ? this.maxLight : shade;
          } else {
            d[o] = 2; d[o + 1] = 10; d[o + 2] = 6;
            const s = -shade * 0.7;
            d[o + 3] = s > this.maxDark ? this.maxDark : s;
          }
        }
      }
      this.ctx2d.putImageData(this.img, 0, 0);
    }
  }

  window.Ripple = Ripple;
})();
