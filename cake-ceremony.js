/**
 * ============================================================================
 * BOUTIQUE INDIE-STORYBOOK INTERACTIVE BIRTHDAY CAKE CEREMONY
 * Choreographed 2s entrance • Matchstick lighting • Anti-auto-blow mic
 * Curling sinusoidal smoke wisps • Procedural Web Audio API SFX
 * ============================================================================
 */

(function () {
  "use strict";

  const hasText = (v) => typeof v === "string" && v.trim().length > 0;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  // Exact double quadratic Bezier point & tangent for bunting:
  // M -8 12 Q 105 46 210 26 Q 315 46 428 12
  function buntingPointAndAngle(s, W, H) {
    const sy = H / 110;
    const sx = W / 420;
    let p0, p1, p2, t;
    if (s <= 0.5) {
      t = s / 0.5;
      p0 = { x: -8, y: 12 };
      p1 = { x: 105, y: 46 };
      p2 = { x: 210, y: 26 };
    } else {
      t = (s - 0.5) / 0.5;
      p0 = { x: 210, y: 26 };
      p1 = { x: 315, y: 46 };
      p2 = { x: 428, y: 12 };
    }
    const mt = 1 - t;
    const x = (mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x) * sx;
    const y = (mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y) * sy;
    const dx = (2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x)) * sx;
    const dy = (2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y)) * sy;
    return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
  }

  // Exact quadratic Bezier point for fairy lights:
  // M -8 24 Q 210 72 428 24
  function fairyPoint(t, W, H) {
    const sy = H / 110;
    const sx = W / 420;
    const p0 = { x: -8, y: 24 };
    const p1 = { x: 210, y: 72 };
    const p2 = { x: 428, y: 24 };
    const mt = 1 - t;
    return {
      x: (mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x) * sx,
      y: (mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y) * sy,
    };
  }

  // --------------------------------------------------------------------------
  // PROCEDURAL WEB AUDIO API SFX (Zero External Audio Links)
  // --------------------------------------------------------------------------
  function createSfxEngine(isGloballyMuted) {
    let ctx = null;
    let noiseBuffer = null;
    let localMuted = false;

    const muted = () => localMuted || (isGloballyMuted && isGloballyMuted());

    function ensureCtx() {
      if (muted()) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      if (!noiseBuffer) {
        const len = Math.floor(ctx.sampleRate * 0.6);
        noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      }
      return ctx;
    }

    function playMatchStrike() {
      const c = ensureCtx();
      if (!c || !noiseBuffer) return;
      const now = c.currentTime;

      // Scrape: band-pass filtered noise 2200Hz -> 4200Hz
      const scrape = c.createBufferSource();
      scrape.buffer = noiseBuffer;
      const bp = c.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.setValueAtTime(3.2, now);
      bp.frequency.setValueAtTime(2200, now);
      bp.frequency.exponentialRampToValueAtTime(4200, now + 0.16);
      const sg = c.createGain();
      sg.gain.setValueAtTime(0.001, now);
      sg.gain.linearRampToValueAtTime(0.24, now + 0.03);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      scrape.connect(bp);
      bp.connect(sg);
      sg.connect(c.destination);
      scrape.start(now);
      scrape.stop(now + 0.21);

      // Flare whoosh: 1400Hz -> 460Hz
      const flare = c.createBufferSource();
      flare.buffer = noiseBuffer;
      const lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.setValueAtTime(1.1, now + 0.08);
      lp.frequency.setValueAtTime(1400, now + 0.08);
      lp.frequency.exponentialRampToValueAtTime(460, now + 0.42);
      const fg = c.createGain();
      fg.gain.setValueAtTime(0.001, now + 0.08);
      fg.gain.linearRampToValueAtTime(0.22, now + 0.14);
      fg.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
      flare.connect(lp);
      lp.connect(fg);
      fg.connect(c.destination);
      flare.start(now + 0.08);
      flare.stop(now + 0.48);
    }

    function playCandleIgnite(litCount) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0];
      const noteFreq = pentatonic[clamp(litCount - 1, 0, 4)];

      // Soft pitch-swept sine pop
      const pop = c.createOscillator();
      pop.type = "sine";
      pop.frequency.setValueAtTime(220, now);
      pop.frequency.exponentialRampToValueAtTime(620, now + 0.07);
      const pg = c.createGain();
      pg.gain.setValueAtTime(0.001, now);
      pg.gain.linearRampToValueAtTime(0.16, now + 0.015);
      pg.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      pop.connect(pg);
      pg.connect(c.destination);
      pop.start(now);
      pop.stop(now + 0.14);

      // Ascending pentatonic harmonic sparkle
      const spark = c.createOscillator();
      spark.type = "triangle";
      spark.frequency.setValueAtTime(noteFreq, now + 0.02);
      const spg = c.createGain();
      spg.gain.setValueAtTime(0.001, now + 0.02);
      spg.gain.linearRampToValueAtTime(0.13, now + 0.05);
      spg.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
      spark.connect(spg);
      spg.connect(c.destination);
      spark.start(now + 0.02);
      spark.stop(now + 0.54);

      // Overtone shimmer
      const harm = c.createOscillator();
      harm.type = "sine";
      harm.frequency.setValueAtTime(noteFreq * 2, now + 0.04);
      const hg = c.createGain();
      hg.gain.setValueAtTime(0.001, now + 0.04);
      hg.gain.linearRampToValueAtTime(0.06, now + 0.07);
      hg.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      harm.connect(hg);
      hg.connect(c.destination);
      harm.start(now + 0.04);
      harm.stop(now + 0.46);
    }

    function playCelebrationChime() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const chord = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];

      chord.forEach((freq, i) => {
        const t = now + i * 0.095;
        const osc = c.createOscillator();
        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, t);
        const g = c.createGain();
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.12 - i * 0.008, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, t + 1.35);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + 1.4);
      });
    }

    function toggleMute() {
      localMuted = !localMuted;
      return localMuted;
    }

    function isMuted() {
      return localMuted;
    }

    function dispose() {
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
        noiseBuffer = null;
      }
    }

    return {
      ensureCtx,
      playMatchStrike,
      playCandleIgnite,
      playCelebrationChime,
      toggleMute,
      isMuted,
      dispose,
    };
  }

  // --------------------------------------------------------------------------
  // CANVAS VFX ENGINE (Sparks, Sinusoidal Smoke Wisps, Paper Confetti)
  // --------------------------------------------------------------------------
  function createVfxEngine(canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = 0;

    let sparks = [];
    let smokes = [];
    let confetti = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function ensureLoop() {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    function emitSparks(x, y, count = 22, power = 1) {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
        const speed = (65 + Math.random() * 145) * power;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.45,
          r: 1.4 + Math.random() * 2.2,
          color: Math.random() > 0.35 ? "#FFE0A3" : "#FFB84D",
        });
      }
      ensureLoop();
    }

    function emitSmokeWisp(x, y) {
      // Multi-puff curling sinusoidal smoke trail per candle wick
      for (let i = 0; i < 14; i++) {
        smokes.push({
          x: x + (Math.random() - 0.5) * 3,
          y: y - i * 2,
          baseX: x,
          vy: -(32 + Math.random() * 26),
          amp: 6 + Math.random() * 10,
          freq: 2.2 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2 + i * 0.45,
          r: 3 + Math.random() * 4.5,
          grow: 9 + Math.random() * 7,
          life: -i * 0.055,
          maxLife: 2.1 + Math.random() * 0.9,
          alpha: 0.34 + Math.random() * 0.16,
        });
      }
      ensureLoop();
    }

    function emitConfetti(originX, originY, count = 110) {
      const palette = [
        "#FFB84D",
        "#FFE0A3",
        "#F7EEDB",
        "#D96B43",
        "#C98C8E",
        "#8FA68E",
        "#E5C97B",
        "#7F96A3",
      ];
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.65;
        const speed = 220 + Math.random() * 380;
        confetti.push({
          x: originX + (Math.random() - 0.5) * 140,
          y: originY + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 3 + Math.random() * 5,
          sway: Math.random() * Math.PI * 2,
          color: palette[i % palette.length],
          life: 0,
          maxLife: 3.1 + Math.random() * 1.4,
        });
      }
      ensureLoop();
    }

    function clear() {
      sparks = [];
      smokes = [];
      confetti = [];
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      ctx.clearRect(0, 0, width, height);
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        p.vy += 320 * dt;
        p.vx *= 0.98;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const a = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        ctx.shadowColor = "#FFB84D";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.5 + 0.5 * a), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & draw curling sinusoidal smoke wisps
      for (let i = smokes.length - 1; i >= 0; i--) {
        const s = smokes[i];
        s.life += dt;
        if (s.life < 0) continue;
        if (s.life >= s.maxLife) {
          smokes.splice(i, 1);
          continue;
        }
        const prog = s.life / s.maxLife;
        s.y += s.vy * dt;
        const swayX = Math.sin(s.life * s.freq + s.phase) * s.amp * (0.4 + prog);
        const cx = s.baseX + swayX;
        const rad = s.r + prog * s.grow;
        const fade = prog < 0.2 ? prog / 0.2 : 1 - (prog - 0.2) / 0.8;
        const alpha = fade * s.alpha;

        const grad = ctx.createRadialGradient(cx, s.y, 0, cx, s.y, rad);
        grad.addColorStop(0, `rgba(236, 232, 224, ${alpha})`);
        grad.addColorStop(0.55, `rgba(195, 189, 182, ${alpha * 0.55})`);
        grad.addColorStop(1, "rgba(180, 175, 170, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, s.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw tumbling paper confetti
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.life += dt;
        if (c.life >= c.maxLife || c.y > height + 30) {
          confetti.splice(i, 1);
          continue;
        }
        c.vy += 420 * dt;
        c.vx *= 0.992;
        c.sway += 3.4 * dt;
        c.x += (c.vx + Math.sin(c.sway) * 28) * dt;
        c.y += c.vy * dt;
        c.rot += c.vRot * dt;
        c.tilt += c.vTilt * dt;
        const alpha = c.life > c.maxLife - 0.6 ? (c.maxLife - c.life) / 0.6 : 1;

        ctx.save();
        ctx.globalAlpha = clamp(alpha, 0, 1);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, Math.cos(c.tilt));
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      if (sparks.length || smokes.length || confetti.length) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    resize();
    return { resize, emitSparks, emitSmokeWisp, emitConfetti, clear };
  }

  // --------------------------------------------------------------------------
  // MAIN CEREMONY CONTROLLER
  // --------------------------------------------------------------------------
  window.initCakeCeremony = function initCakeCeremony(opts) {
    const { stageEl, config, getAudioCtrl, onNext, hasMore } = opts;
    const ceremony = stageEl.querySelector("#ceremony-stage");
    if (!ceremony) {
      return { enter() {}, leave() {}, reset() {} };
    }

    const r = config.recipient || {};
    const cm = config.cakeMoment || {};
    const pennantName = hasText(cm.pennantName)
      ? cm.pennantName.trim().toUpperCase()
      : hasText(r.name)
      ? r.name.trim().toUpperCase()
      : "HAPPY BDAY";
    const cakeName = hasText(cm.cakeName)
      ? cm.cakeName.trim()
      : hasText(r.nickname)
      ? r.nickname.replace(/[()]/g, "").trim()
      : hasText(r.name)
      ? r.name.trim()
      : "Birthday Star";

    // Populate personalized names
    const pennantTextEl = ceremony.querySelector("#pennant-name-text");
    if (pennantTextEl) pennantTextEl.textContent = pennantName;
    const cakeNameEl = ceremony.querySelector("#cake-icing-name");
    if (cakeNameEl) cakeNameEl.textContent = cakeName;

    // Refs
    const topDecorEl = ceremony.querySelector("#ceremony-top-decor");
    const promptTitleEl = ceremony.querySelector("#ceremony-prompt-title");
    const promptSubEl = ceremony.querySelector("#ceremony-prompt-sub");
    const litPillEl = ceremony.querySelector("#ceremony-lit-pill");
    const matchboxWrap = ceremony.querySelector("#ceremony-matchbox-wrap");
    const matchboxBtn = ceremony.querySelector("#ceremony-matchbox-btn");
    const matchCursor = ceremony.querySelector("#match-cursor");
    const vfxCanvas = ceremony.querySelector("#ceremony-vfx-canvas");
    const wishBtn = ceremony.querySelector("#ceremony-wish-btn");
    const blowPanel = ceremony.querySelector("#ceremony-blow-panel");
    const blowFill = ceremony.querySelector("#blow-meter-fill");
    const blowPct = ceremony.querySelector("#blow-meter-pct");
    const blowStatus = ceremony.querySelector("#blow-status-text");
    const tapBlowBtn = ceremony.querySelector("#ceremony-tap-blow-btn");
    const sfxBtn = ceremony.querySelector("#ceremony-sfx-btn");
    const outroEl = ceremony.querySelector("#ceremony-outro");
    const outroQuoteEl = ceremony.querySelector("#ceremony-outro-quote");
    const replayBtn = ceremony.querySelector("#ceremony-replay-btn");
    const nextSlideBtn = ceremony.querySelector("#ceremony-next-slide-btn");

    const candleEls = Array.from(ceremony.querySelectorAll(".candle-outer"));
    const wickHitEls = Array.from(ceremony.querySelectorAll(".candle-wick-point"));

    outroQuoteEl.textContent = hasText(cm.afterBlowQuote)
      ? cm.afterBlowQuote.trim()
      : "Wish locked in! May this year bring everything your heart hoped for. ✨";
    nextSlideBtn.textContent = hasText(cm.nextButtonText)
      ? cm.nextButtonText.trim()
      : "Next Surprise →";

    const vfx = createVfxEngine(vfxCanvas);
    const sfx = createSfxEngine(() => {
      const a = getAudioCtrl && getAudioCtrl();
      return a && typeof a.isMuted === "function" ? a.isMuted() : false;
    });

    // State
    let phase = "A"; // A: light | B: wish | C: blow | D: done
    let litState = [false, false, false, false, false];
    let carryingMatch = false;
    let pointerX = 0;
    let pointerY = 0;
    let blowProgress = 0; // 0 -> 100
    let lastBlowIncreaseAt = 0;
    let currentTilt = 0;
    let currentStretch = 1;
    let currentScale = 1;
    let micStream = null;
    let micCtx = null;
    let micRaf = 0;
    let holdTimer = 0;
    let outroTimer = 0;
    let resizeRaf = 0;
    let decorBuilt = false;
    let listenersBound = false;
    let lastAutoLitAt = 0;

    // ------------------------------------------------------------------------
    // BUILD TOP DECOR (Exact double Bezier bunting + fairy lights)
    // ------------------------------------------------------------------------
    function buildTopDecor() {
      const W = Math.max(window.innerWidth, 320);
      const H = Math.max(topDecorEl.getBoundingClientRect().height, 84);
      const ns = "http://www.w3.org/2000/svg";

      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");

      // Radial halo gradient for fairy light bulbs
      const defs = document.createElementNS(ns, "defs");
      const rg = document.createElementNS(ns, "radialGradient");
      rg.setAttribute("id", "ceremony-bulb-halo");
      rg.innerHTML =
        '<stop offset="0%" stop-color="#FFE0A3" stop-opacity="0.95"/>' +
        '<stop offset="35%" stop-color="#FFB84D" stop-opacity="0.45"/>' +
        '<stop offset="100%" stop-color="#FFB84D" stop-opacity="0"/>';
      defs.appendChild(rg);
      svg.appendChild(defs);

      const sx = W / 420;
      const sy = H / 110;

      // Bunting group (drops & sways together)
      const buntingG = document.createElementNS(ns, "g");
      buntingG.setAttribute("class", "bunting-group");

      const buntingPath = document.createElementNS(ns, "path");
      buntingPath.setAttribute(
        "d",
        `M ${-8 * sx} ${12 * sy} Q ${105 * sx} ${46 * sy} ${210 * sx} ${
          26 * sy
        } Q ${315 * sx} ${46 * sy} ${428 * sx} ${12 * sy}`
      );
      buntingPath.setAttribute("fill", "none");
      buntingPath.setAttribute("stroke", "rgba(247, 238, 219, 0.45)");
      buntingPath.setAttribute("stroke-width", "1.4");
      buntingG.appendChild(buntingPath);

      const flagColors = [
        "#C98C8E",
        "#8FA68E",
        "#E5C97B",
        "#D96B43",
        "#7F96A3",
        "#F7EEDB",
      ];
      const flagCount = Math.max(12, Math.min(26, Math.round(W / 54)));
      const flagW = clamp(W / 30, 20, 28);
      const flagH = clamp(H * 0.28, 22, 32);

      for (let i = 0; i < flagCount; i++) {
        const s = (i + 0.5) / flagCount;
        const pt = buntingPointAndAngle(s, W, H);
        const fg = document.createElementNS(ns, "g");
        fg.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(
            1
          )}) rotate(${pt.angle.toFixed(1)})`
        );

        const poly = document.createElementNS(ns, "polygon");
        poly.setAttribute(
          "points",
          `${-flagW / 2},0 ${flagW / 2},0 0,${flagH}`
        );
        poly.setAttribute("fill", flagColors[i % flagColors.length]);
        poly.setAttribute("stroke", "rgba(20, 14, 11, 0.35)");
        poly.setAttribute("stroke-width", "0.8");
        fg.appendChild(poly);

        // Subtle stitch line near top of flag
        const stitch = document.createElementNS(ns, "line");
        stitch.setAttribute("x1", `${-flagW * 0.34}`);
        stitch.setAttribute("y1", "4");
        stitch.setAttribute("x2", `${flagW * 0.34}`);
        stitch.setAttribute("y2", "4");
        stitch.setAttribute("stroke", "rgba(247, 238, 219, 0.45)");
        stitch.setAttribute("stroke-width", "0.8");
        stitch.setAttribute("stroke-dasharray", "2 2");
        fg.appendChild(stitch);

        buntingG.appendChild(fg);
      }
      svg.appendChild(buntingG);

      // Fairy lights string underneath
      const wirePath = document.createElementNS(ns, "path");
      wirePath.setAttribute(
        "d",
        `M ${-8 * sx} ${24 * sy} Q ${210 * sx} ${72 * sy} ${428 * sx} ${24 * sy}`
      );
      wirePath.setAttribute("fill", "none");
      wirePath.setAttribute("stroke", "rgba(42, 30, 24, 0.9)");
      wirePath.setAttribute("stroke-width", "1.4");
      svg.appendChild(wirePath);

      const bulbCount = Math.max(11, Math.min(20, Math.round(W / 68)));
      for (let i = 0; i < bulbCount; i++) {
        const t = (i + 0.5) / bulbCount;
        const pt = fairyPoint(t, W, H);
        const bg = document.createElementNS(ns, "g");
        bg.setAttribute("class", "fairy-bulb-group");
        bg.style.setProperty("--b-delay", `${(i * 0.032).toFixed(3)}s`);

        const socket = document.createElementNS(ns, "rect");
        socket.setAttribute("x", `${(pt.x - 2).toFixed(1)}`);
        socket.setAttribute("y", `${(pt.y - 1).toFixed(1)}`);
        socket.setAttribute("width", "4");
        socket.setAttribute("height", "4");
        socket.setAttribute("rx", "1");
        socket.setAttribute("fill", "#3c2a1f");
        bg.appendChild(socket);

        const halo = document.createElementNS(ns, "circle");
        halo.setAttribute("class", "fairy-halo");
        halo.setAttribute("cx", `${pt.x.toFixed(1)}`);
        halo.setAttribute("cy", `${(pt.y + 6.5).toFixed(1)}`);
        halo.setAttribute("r", "16");
        halo.setAttribute("fill", "url(#ceremony-bulb-halo)");
        bg.appendChild(halo);

        const bulb = document.createElementNS(ns, "circle");
        bulb.setAttribute("cx", `${pt.x.toFixed(1)}`);
        bulb.setAttribute("cy", `${(pt.y + 6.5).toFixed(1)}`);
        bulb.setAttribute("r", "3.6");
        bulb.setAttribute("fill", "#FFE0A3");
        bg.appendChild(bulb);

        svg.appendChild(bg);
      }

      topDecorEl.innerHTML = "";
      topDecorEl.appendChild(svg);
      decorBuilt = true;
    }

    // ------------------------------------------------------------------------
    // PROMPT & LIGHTING HELPERS
    // ------------------------------------------------------------------------
    function setPrompt(title, sub) {
      promptTitleEl.classList.add("ceremony-prompt-swap");
      promptSubEl.classList.add("ceremony-prompt-swap");
      setTimeout(() => {
        promptTitleEl.textContent = title;
        promptSubEl.textContent = sub;
        promptTitleEl.classList.remove("ceremony-prompt-swap");
        promptSubEl.classList.remove("ceremony-prompt-swap");
      }, 170);
    }

    function updateLighting() {
      const litCount = litState.filter(Boolean).length;
      ceremony.style.setProperty("--c-light", String(litCount / 5));
      litPillEl.textContent = `${litCount} / 5 candles lit`;
      litPillEl.hidden = phase === "C" || phase === "D";
    }

    function setFlamePhysics(strength) {
      const targetTilt = strength * 32;
      const targetStretch = 1 + strength * 0.14 - Math.pow(strength, 2) * 0.42;
      const targetScale = 1 - strength * 0.28;
      currentTilt = lerp(currentTilt, targetTilt, 0.28);
      currentStretch = lerp(currentStretch, targetStretch, 0.28);
      currentScale = lerp(currentScale, targetScale, 0.28);
      ceremony.style.setProperty("--c-blow-tilt", `${currentTilt.toFixed(1)}deg`);
      ceremony.style.setProperty(
        "--c-blow-stretch",
        currentStretch.toFixed(3)
      );
      ceremony.style.setProperty("--c-blow-scale", currentScale.toFixed(3));
    }

    function updateBlowMeterUI(hint) {
      const pct = Math.round(clamp(blowProgress, 0, 100));
      blowFill.style.width = `${pct}%`;
      blowPct.textContent = `${pct}%`;
      if (typeof hint === "string") blowStatus.textContent = hint;
    }

    // ------------------------------------------------------------------------
    // PHASE A — MATCHSTICK CURSOR & CANDLE LIGHTING
    // ------------------------------------------------------------------------
    function updateMatchCursorPos(x, y) {
      pointerX = x;
      pointerY = y;
      matchCursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }

    function lightCandle(idx) {
      if (phase !== "A" || litState[idx]) return;
      litState[idx] = true;
      candleEls[idx].classList.add("is-lit");

      const litCount = litState.filter(Boolean).length;
      sfx.playCandleIgnite(litCount);
      updateLighting();

      const wickRect = wickHitEls[idx].getBoundingClientRect();
      vfx.emitSparks(
        wickRect.left + wickRect.width / 2,
        wickRect.top + wickRect.height / 2,
        24,
        1.1
      );

      if (litCount === 5) {
        enterPhaseB();
      }
    }

    function checkMatchProximity(x, y) {
      if (!carryingMatch || phase !== "A") return;
      // Match tip sits slightly up-left relative to cursor anchor
      const tipX = x - 8;
      const tipY = y - 16;
      const HIT_RADIUS = 22;
      let closestIdx = -1;
      let closestDist = Infinity;
      wickHitEls.forEach((wick, idx) => {
        if (litState[idx]) return;
        const rect = wick.getBoundingClientRect();
        const wx = rect.left + rect.width / 2;
        const wy = rect.top + rect.height / 2;
        const dist = Math.min(
          Math.hypot(wx - tipX, wy - tipY),
          Math.hypot(wx - x, wy - y)
        );
        if (dist <= HIT_RADIUS && dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      if (closestIdx >= 0) {
        lastAutoLitAt = performance.now();
        lightCandle(closestIdx);
      }
    }

    function onWindowPointerMove(e) {
      if (!carryingMatch) return;
      updateMatchCursorPos(e.clientX, e.clientY);
      checkMatchProximity(e.clientX, e.clientY);
    }

    function onWindowTouchMove(e) {
      if (!carryingMatch || !e.touches || !e.touches[0]) return;
      e.preventDefault();
      const t = e.touches[0];
      updateMatchCursorPos(t.clientX, t.clientY);
      checkMatchProximity(t.clientX, t.clientY);
    }

    function onWindowPointerUp() {
      if (holdTimer) {
        clearInterval(holdTimer);
        holdTimer = 0;
      }
    }

    function onMatchboxTap(e) {
      if (phase !== "A") return;
      sfx.ensureCtx();
      sfx.playMatchStrike();

      const rect = matchboxBtn.getBoundingClientRect();
      const sx = rect.left + rect.width * 0.56;
      const sy = rect.top + rect.height * 0.35;
      vfx.emitSparks(sx, sy, 32, 1.25);

      carryingMatch = true;
      ceremony.classList.add("is-carrying-match");
      matchboxBtn.classList.remove("ceremony-matchbox-pulse");
      matchboxBtn.classList.add("is-dimmed");

      const cx =
        typeof e.clientX === "number" && e.clientX > 0 ? e.clientX : sx;
      const cy =
        typeof e.clientY === "number" && e.clientY > 0 ? e.clientY : sy;
      updateMatchCursorPos(cx, cy);
      matchCursor.classList.remove("is-fading");
      matchCursor.classList.add("is-visible");
    }

    function stopMatchCursor() {
      carryingMatch = false;
      ceremony.classList.remove("is-carrying-match");
      matchCursor.classList.add("is-fading");
      setTimeout(() => {
        matchCursor.classList.remove("is-visible");
        matchCursor.classList.remove("is-fading");
      }, 360);
    }

    // ------------------------------------------------------------------------
    // PHASE B — MAKE A WISH
    // ------------------------------------------------------------------------
    function enterPhaseB() {
      phase = "B";
      stopMatchCursor();
      matchboxWrap.classList.add("is-hidden");
      ceremony.classList.remove("is-phase-c");

      setPrompt(
        "Aankhein Band Karein, Ek Wish Maangein",
        "phir mic mein phoonk maarein"
      );
      wishBtn.hidden = false;
      blowPanel.hidden = true;
    }

    // ------------------------------------------------------------------------
    // PHASE C — FORGIVING ANTI-AUTO-BLOW MIC + ZERO-FAIL FALLBACK
    // ------------------------------------------------------------------------
    function stopMic() {
      if (micRaf) {
        cancelAnimationFrame(micRaf);
        micRaf = 0;
      }
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        micStream = null;
      }
      if (micCtx) {
        micCtx.close().catch(() => {});
        micCtx = null;
      }
    }

    function duckBgMusic(duck) {
      const a = getAudioCtrl && getAudioCtrl();
      if (!a || typeof a.setTempoAndVolume !== "function") return;
      if (duck) {
        a.setTempoAndVolume(0.82, 0.015);
      } else {
        a.setTempoAndVolume(1.0, 0.8);
      }
    }

    function addManualBlow(amount) {
      if (phase !== "C") return;
      sfx.ensureCtx();
      blowProgress = clamp(blowProgress + amount, 0, 100);
      lastBlowIncreaseAt = performance.now();
      setFlamePhysics(clamp(0.45 + blowProgress / 160, 0.45, 1));
      updateBlowMeterUI(
        blowProgress < 100 ? "Thoda aur zor se!" : "Wish sealed! ✨"
      );
      if (blowProgress >= 100) {
        enterPhaseD();
      }
    }

    async function enterPhaseC() {
      if (phase !== "B") return;
      phase = "C";
      ceremony.classList.add("is-phase-c");
      sfx.ensureCtx();
      wishBtn.hidden = true;
      litPillEl.hidden = true;
      blowPanel.hidden = false;
      tapBlowBtn.classList.remove("is-highlighted");
      blowProgress = 0;
      lastBlowIncreaseAt = performance.now();
      updateBlowMeterUI("Ambient room noise calibrate ho raha hai…");

      setPrompt("Ab Phoonk Maarein!", "mic ke paas halka sa blow karein");
      duckBgMusic(true);

      // Start gentle decay ticker even if mic is unavailable
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        tapBlowBtn.classList.add("is-highlighted");
        blowStatus.textContent = "Mic available nahi — neeche button dabayein!";
        return;
      }

      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (phase !== "C") {
          stopMic();
          return;
        }
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        micCtx = new AudioCtx();
        const source = micCtx.createMediaStreamSource(micStream);
        const analyser = micCtx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.55;
        source.connect(analyser);

        const freqData = new Uint8Array(analyser.frequencyBinCount);
        const timeData = new Uint8Array(analyser.fftSize);

        // Compute bin indices for 75Hz - 1200Hz breath band
        const binHz = micCtx.sampleRate / analyser.fftSize;
        const lowBinStart = Math.max(1, Math.floor(75 / binHz));
        const lowBinEnd = Math.min(
          freqData.length - 1,
          Math.ceil(1200 / binHz)
        );

        const calStart = performance.now();
        let calCount = 0;
        let calLowSum = 0;
        let calRmsSum = 0;
        let baseLow = 18;
        let baseRms = 5.0;
        let calibrated = false;
        let everBlew = false;

        const monitor = () => {
          if (phase !== "C" || !micStream) return;
          analyser.getByteFrequencyData(freqData);
          analyser.getByteTimeDomainData(timeData);

          let lowSum = 0;
          const bins = Math.max(1, lowBinEnd - lowBinStart + 1);
          for (let i = lowBinStart; i <= lowBinEnd; i++) {
            lowSum += freqData[i];
          }
          const lowAvg = lowSum / bins;

          let sq = 0;
          for (let i = 0; i < timeData.length; i++) {
            const d = timeData[i] - 128;
            sq += d * d;
          }
          const rms = Math.sqrt(sq / timeData.length);

          const now = performance.now();
          if (!calibrated) {
            calLowSum += lowAvg;
            calRmsSum += rms;
            calCount++;
            if (now - calStart >= 600) {
              // Enforce safe minimum baseline floors to prevent silent virtual mic auto-blow
              baseLow = Math.max(18, calLowSum / Math.max(1, calCount));
              baseRms = Math.max(5.0, calRmsSum / Math.max(1, calCount));
              calibrated = true;
              updateBlowMeterUI("Ready! Ab halki si phoonk maarein 💨");
            }
            micRaf = requestAnimationFrame(monitor);
            return;
          }

          const lowDelta = lowAvg - baseLow;
          const rmsDelta = rms - baseRms;

          const lowStrength = clamp((lowDelta - 14) / 38, 0, 1);
          const rmsStrength = clamp((rmsDelta - 6.5) / 18, 0, 1);
          const combined = Math.max(lowStrength, rmsStrength * 0.95);

          const isValidBreath =
            (lowDelta > 18 || rmsDelta > 8.5) && combined > 0.34;

          if (isValidBreath) {
            everBlew = true;
            lastBlowIncreaseAt = now;
            blowProgress = clamp(blowProgress + (combined * 4.2 + 0.9), 0, 100);
            setFlamePhysics(clamp(combined * 1.1, 0.25, 1));
            updateBlowMeterUI(
              blowProgress < 80 ? "Bahut badhiya! Thoda aur…" : "Bas ho gaya! ✨"
            );

            if (blowProgress >= 100) {
              enterPhaseD();
              return;
            }
          } else {
            setFlamePhysics(0);
            // Retain peak briefly (900ms) before slow decay
            if (now - lastBlowIncreaseAt > 900 && blowProgress > 0) {
              blowProgress = clamp(blowProgress - 0.55, 0, 100);
              updateBlowMeterUI(everBlew ? "Thoda aur zor se!" : "");
            } else if (everBlew && blowProgress > 0) {
              updateBlowMeterUI("Thoda aur zor se!");
            }
          }

          micRaf = requestAnimationFrame(monitor);
        };

        micRaf = requestAnimationFrame(monitor);
      } catch (_err) {
        stopMic();
        tapBlowBtn.classList.add("is-highlighted");
        blowStatus.textContent = "Mic denied — Tap Karke Bujhayein button dabayein!";
      }
    }

    // ------------------------------------------------------------------------
    // PHASE D — SMOKE WISPS, CHIME, CONFETTI & OUTRO
    // ------------------------------------------------------------------------
    function enterPhaseD() {
      if (phase === "D") return;
      phase = "D";
      ceremony.classList.remove("is-phase-c");
      stopMic();
      if (holdTimer) {
        clearInterval(holdTimer);
        holdTimer = 0;
      }
      duckBgMusic(false);
      setFlamePhysics(0);

      blowPanel.hidden = true;
      ceremony.style.setProperty("--c-light", "0.08");

      // Extinguish all 5 flames simultaneously & emit sinusoidal smoke wisps
      candleEls.forEach((c, idx) => {
        c.classList.remove("is-lit");
        const rect = wickHitEls[idx].getBoundingClientRect();
        vfx.emitSmokeWisp(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
      });

      sfx.playCelebrationChime();

      // Release tumbling paper confetti across scene
      vfx.emitConfetti(window.innerWidth * 0.5, window.innerHeight * 0.42, 120);

      setPrompt("Wish Locked In! ✨", "sab poora hoga…");

      outroTimer = window.setTimeout(() => {
        nextSlideBtn.hidden = !(hasMore && hasMore());
        outroEl.hidden = false;
        requestAnimationFrame(() => outroEl.classList.add("is-shown"));
      }, 1800);
    }

    // ------------------------------------------------------------------------
    // RESET & REPLAY CHOREOGRAPHED 2-SECOND ENTRANCE
    // ------------------------------------------------------------------------
    function resetState() {
      stopMic();
      stopMatchCursor();
      if (holdTimer) {
        clearInterval(holdTimer);
        holdTimer = 0;
      }
      if (outroTimer) {
        clearTimeout(outroTimer);
        outroTimer = 0;
      }
      vfx.clear();

      phase = "A";
      lastAutoLitAt = 0;
      ceremony.classList.remove("is-phase-c");
      duckBgMusic(false);
      litState = [false, false, false, false, false];
      blowProgress = 0;
      currentTilt = 0;
      currentStretch = 1;
      currentScale = 1;

      candleEls.forEach((c) => c.classList.remove("is-lit"));
      ceremony.style.setProperty("--c-light", "0");
      setFlamePhysics(0);

      promptTitleEl.textContent = "Pehle Candles Jalayein!";
      promptSubEl.textContent =
        "maachis pe tap karein aur har candle pe le jayein";
      promptTitleEl.classList.remove("ceremony-prompt-swap");
      promptSubEl.classList.remove("ceremony-prompt-swap");

      litPillEl.textContent = "0 / 5 candles lit";
      litPillEl.hidden = false;

      matchboxWrap.classList.remove("is-hidden");
      matchboxWrap.style.opacity = "";
      matchboxWrap.style.pointerEvents = "";
      matchboxBtn.classList.remove("is-dimmed");
      matchboxBtn.classList.add("ceremony-matchbox-pulse");

      wishBtn.hidden = true;
      blowPanel.hidden = true;
      tapBlowBtn.classList.remove("is-highlighted");
      updateBlowMeterUI("");

      outroEl.classList.remove("is-shown");
      outroEl.hidden = true;
    }

    function playEntrance() {
      if (!decorBuilt) buildTopDecor();
      ceremony.classList.remove("is-entered");
      ceremony.classList.add("is-preenter");
      // Force synchronous reflow so entrance replays cleanly with zero flicker
      void ceremony.offsetWidth;
      requestAnimationFrame(() => {
        ceremony.classList.remove("is-preenter");
        ceremony.classList.add("is-entered");
      });
    }

    function bindListeners() {
      if (listenersBound) return;
      listenersBound = true;
      window.addEventListener("pointermove", onWindowPointerMove, {
        passive: true,
      });
      window.addEventListener("touchmove", onWindowTouchMove, {
        passive: false,
      });
      window.addEventListener("pointerup", onWindowPointerUp);
      window.addEventListener("touchend", onWindowPointerUp);
      window.addEventListener("resize", onResize);
    }

    function unbindListeners() {
      if (!listenersBound) return;
      listenersBound = false;
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("touchmove", onWindowTouchMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("touchend", onWindowPointerUp);
      window.removeEventListener("resize", onResize);
    }

    function onResize() {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        vfx.resize();
        buildTopDecor();
      });
    }

    // Wire element click handlers once
    matchboxBtn.addEventListener("click", onMatchboxTap);

    candleEls.forEach((candle, idx) => {
      candle.addEventListener("click", () => {
        if (phase !== "A") return;
        if (performance.now() - lastAutoLitAt < 220) return;
        if (!carryingMatch) {
          // Gentle nudge to strike the match first
          matchboxBtn.classList.remove("ceremony-matchbox-pulse");
          void matchboxBtn.offsetWidth;
          matchboxBtn.classList.add("ceremony-matchbox-pulse");
          return;
        }
        lightCandle(idx);
      });
    });

    wishBtn.addEventListener("click", enterPhaseC);

    // Zero-fail fallback button: works on BOTH hold AND repeated taps
    tapBlowBtn.addEventListener("click", () => addManualBlow(34));
    tapBlowBtn.addEventListener("pointerdown", () => {
      if (phase !== "C") return;
      if (holdTimer) clearInterval(holdTimer);
      holdTimer = window.setInterval(() => addManualBlow(8), 75);
    });
    tapBlowBtn.addEventListener("pointerleave", () => {
      if (holdTimer) {
        clearInterval(holdTimer);
        holdTimer = 0;
      }
    });

    sfxBtn.addEventListener("click", () => {
      const m = sfx.toggleMute();
      sfxBtn.textContent = m ? "🔇" : "🔊";
      sfxBtn.setAttribute("aria-label", m ? "Unmute SFX" : "Mute SFX");
    });

    replayBtn.addEventListener("click", () => {
      sfx.ensureCtx();
      resetState();
      playEntrance();
    });

    nextSlideBtn.addEventListener("click", () => {
      leave();
      if (typeof onNext === "function") onNext();
    });

    // Lifecycle API used by app.js
    function enter() {
      ceremony.scrollLeft = 0;
      ceremony.scrollTop = 0;
      bindListeners();
      vfx.resize();
      resetState();
      buildTopDecor();
      playEntrance();
    }

    function leave() {
      unbindListeners();
      stopMic();
      stopMatchCursor();
      if (holdTimer) {
        clearInterval(holdTimer);
        holdTimer = 0;
      }
      if (outroTimer) {
        clearTimeout(outroTimer);
        outroTimer = 0;
      }
      if (resizeRaf) {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = 0;
      }
      vfx.clear();
      duckBgMusic(false);
    }

    function reset() {
      resetState();
    }

    return { enter, leave, reset };
  };
})();
