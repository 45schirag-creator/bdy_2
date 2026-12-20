/**
 * ============================================================================
 * CELEBRATION EDITION — INTERACTIVE STAGE ENGINE (GSAP 3 + CANVAS CONFETTI)
 * ============================================================================
 */

(() => {
  "use strict";

  const cfg = window.BDAY_CONFIG || {};
  const hasGSAP = () => typeof window.gsap !== "undefined";
  const hasConfetti = () => typeof window.confetti === "function";

  const $ = (id) => document.getElementById(id);
  const hasText = (v) => typeof v === "string" && v.trim().length > 0;
  const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

  let activeStages = [];
  let currentIdx = 0;
  let audioCtrl = null;
  let resetFns = [];
  let onPhotosEnter = null;
  let onVideoLeave = null;

  // --------------------------------------------------------------------------
  // 1. THEME & BOKEH BACKGROUND
  // --------------------------------------------------------------------------
  function initThemeAndBokeh() {
    const valid = ["midnight-neon-rose", "sunset-peach", "cyber-party"];
    const theme = valid.includes(cfg.theme) ? cfg.theme : "midnight-neon-rose";
    document.documentElement.setAttribute("data-theme", theme);

    const layer = $("bokeh-layer");
    const count = 18;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.className = "bokeh-dot";
      const size = Math.random() * 14 + 6;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty("--dur", `${(Math.random() * 6 + 6).toFixed(1)}s`);
      dot.style.setProperty("--delay", `${(Math.random() * 4).toFixed(1)}s`);
      layer.appendChild(dot);
    }
  }

  // --------------------------------------------------------------------------
  // 2. CONFETTI HELPERS (canvas-confetti)
  // --------------------------------------------------------------------------
  function getThemeColors() {
    const s = getComputedStyle(document.documentElement);
    return [
      s.getPropertyValue("--primary").trim() || "#ff4d8d",
      s.getPropertyValue("--secondary").trim() || "#ffd166",
      s.getPropertyValue("--tertiary").trim() || "#a855f7",
      "#ffffff",
    ];
  }

  function fireDualCannons() {
    if (!hasConfetti()) return;
    const colors = getThemeColors();
    window.confetti({
      particleCount: 55,
      angle: 60,
      spread: 60,
      origin: { x: 0.08, y: 0.72 },
      colors,
    });
    window.confetti({
      particleCount: 55,
      angle: 120,
      spread: 60,
      origin: { x: 0.92, y: 0.72 },
      colors,
    });
  }

  function fireBurstAt(clientX, clientY) {
    if (!hasConfetti()) return;
    const x =
      typeof clientX === "number" ? clientX / window.innerWidth : 0.5;
    const y =
      typeof clientY === "number" ? clientY / window.innerHeight : 0.5;
    window.confetti({
      particleCount: 38,
      spread: 70,
      startVelocity: 26,
      origin: { x, y },
      colors: getThemeColors(),
    });
  }

  function fireFireworks() {
    if (!hasConfetti()) return;
    const colors = getThemeColors();
    fireDualCannons();
    setTimeout(() => {
      window.confetti({
        particleCount: 70,
        spread: 95,
        origin: { x: 0.5, y: 0.45 },
        colors,
      });
    }, 180);
    setTimeout(() => {
      window.confetti({
        particleCount: 50,
        spread: 80,
        origin: { x: 0.25, y: 0.35 },
        colors,
      });
      window.confetti({
        particleCount: 50,
        spread: 80,
        origin: { x: 0.75, y: 0.35 },
        colors,
      });
    }, 380);
  }

  // --------------------------------------------------------------------------
  // 3. SPOTIFY-STYLE AUDIO PLAYER
  // --------------------------------------------------------------------------
  function initAudio() {
    const a = cfg.audio || {};
    if (!a.enabled || !hasText(a.audioUrl)) return null;

    const pill = $("audio-player");
    const toggleBtn = $("audio-toggle");
    const trackEl = $("audio-track");
    const artistEl = $("audio-artist");

    trackEl.textContent = hasText(a.trackTitle)
      ? a.trackTitle.trim()
      : "Birthday Vibe";
    const defaultArtist = hasText(a.artistName)
      ? a.artistName.trim()
      : "Party Mix";
    artistEl.textContent = defaultArtist;

    const bgAudio = new Audio(a.audioUrl.trim());
    bgAudio.loop = true;
    bgAudio.volume = 0.8;

    pill.hidden = false;
    let missingAudio = false;

    const setPlayingUI = (playing) => {
      pill.classList.toggle("is-playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(playing));
      toggleBtn.setAttribute(
        "aria-label",
        playing ? "Pause music" : "Play music"
      );
    };

    bgAudio.addEventListener("error", () => {
      missingAudio = true;
      setPlayingUI(false);
    });

    const start = (isManual = false) => {
      if (!cfg.audio?.enabled) return;
      if (missingAudio) {
        if (isManual) artistEl.textContent = "Drop assets/song.mp3";
        return;
      }
      if (!bgAudio.paused) return;

      bgAudio
        .play()
        .then(() => {
          artistEl.textContent = defaultArtist;
          setPlayingUI(true);
        })
        .catch((err) => {
          console.log("Audio play error:", err);
          setPlayingUI(false);
          if (isManual && missingAudio) {
            artistEl.textContent = "Drop assets/song.mp3";
          }
        });
    };

    const pause = () => {
      if (!bgAudio.paused) {
        bgAudio.pause();
        setPlayingUI(false);
      }
    };

    const isPlaying = () => !bgAudio.paused;

    const setTempoAndVolume = (rate = 1.0, vol = 0.8) => {
      bgAudio.playbackRate = rate;
      bgAudio.volume = vol;
    };

    toggleBtn.addEventListener("click", () => {
      if (bgAudio.paused) {
        start(true);
      } else {
        pause();
      }
    });

    return { start, pause, isPlaying, setTempoAndVolume };
  }

  // --------------------------------------------------------------------------
  // 4. STORY PROGRESS BAR & STAGE TRANSITIONS
  // --------------------------------------------------------------------------
  function renderStoryProgress() {
    const bar = $("story-progress");
    bar.innerHTML = "";
    activeStages.forEach((_, idx) => {
      const seg = document.createElement("div");
      seg.className = "story-seg";
      if (idx < currentIdx) seg.classList.add("is-done");
      if (idx === currentIdx) seg.classList.add("is-active");
      const fill = document.createElement("div");
      fill.className = "story-seg-fill";
      seg.appendChild(fill);
      bar.appendChild(seg);
    });

    $("back-btn").hidden = currentIdx === 0;
  }

  function animateStageEntrance(stageEl) {
    if (!hasGSAP()) return;
    const targets = stageEl.querySelectorAll(
      ".glow-badge, .gift-box-wrap, .hero-display, .reveal-heading, .section-title, .stage-subtitle, .flip-countdown, .cake-stage, .balloon-arena, .polaroid-deck, .video-glass-frame, .luxury-envelope, .certificate-card, .stage-actions, .finale-actions"
    );
    window.gsap.fromTo(
      targets,
      { opacity: 0, y: 18, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        stagger: 0.05,
        ease: "back.out(1.25)",
        clearProps: "transform",
      }
    );
  }

  function goToStage(index) {
    if (index < 0 || index >= activeStages.length) return;
    const prevKey = activeStages[currentIdx];
    currentIdx = index;
    const key = activeStages[currentIdx];

    if (prevKey === "video" && key !== "video" && typeof onVideoLeave === "function") {
      onVideoLeave();
    }

    if (audioCtrl && typeof audioCtrl.setTempoAndVolume === "function") {
      if (key === "reveal") {
        audioCtrl.setTempoAndVolume(0.85, 0.18);
      } else {
        audioCtrl.setTempoAndVolume(1.0, 0.8);
      }
    }

    let activeEl = null;

    document.querySelectorAll(".stage").forEach((el) => {
      const match = el.getAttribute("data-stage-key") === key;
      el.classList.toggle("is-active", match);
      if (match) activeEl = el;
    });

    renderStoryProgress();
    if (activeEl) animateStageEntrance(activeEl);

    if (key === "photos" && typeof onPhotosEnter === "function") {
      onPhotosEnter();
    }

    if (key === "finale") {
      setTimeout(() => fireFireworks(), 260);
    }
  }

  function nextStage() {
    if (currentIdx + 1 < activeStages.length) {
      goToStage(currentIdx + 1);
    }
  }

  // --------------------------------------------------------------------------
  // 5. STAGE 1 — LIVE COUNTDOWN & UNLOCK
  // --------------------------------------------------------------------------
  function setupCountdown() {
    const c = cfg.countdown || {};
    if (!c.enabled || !hasText(c.targetDateISO)) return false;

    const targetTime = new Date(c.targetDateISO).getTime();
    if (Number.isNaN(targetTime)) return false;

    $("stage-countdown").hidden = false;

    const badge = $("cd-badge");
    const giftWrap = $("gift-box-anim");
    const title = $("cd-title");
    const subtitle = $("cd-subtitle");
    const timerGrid = $("cd-timer-grid");
    const lockedBtn = $("cd-locked-btn");
    const proceedBtn = $("cd-proceed-btn");

    lockedBtn.textContent = hasText(c.lockedButtonText)
      ? c.lockedButtonText.trim()
      : "Unlocks at Midnight ⏳";
    proceedBtn.textContent = hasText(c.proceedButtonText)
      ? c.proceedButtonText.trim()
      : "Unlock & Turn Up The Vibe 🎉";

    let timerId = null;

    const showUnlocked = () => {
      badge.textContent = hasText(c.unlockedBadge)
        ? c.unlockedBadge.trim()
        : "IT’S TIME ✨";
      giftWrap.hidden = false;
      title.textContent = hasText(c.unlockedTitle)
        ? c.unlockedTitle.trim()
        : "Ready For Your Surprise?";
      subtitle.textContent = hasText(c.unlockedSubtitle)
        ? c.unlockedSubtitle.trim()
        : "";

      $("cd-days").textContent = "00";
      $("cd-hours").textContent = "00";
      $("cd-minutes").textContent = "00";
      $("cd-seconds").textContent = "00";

      timerGrid.hidden = c.showZeroTimerOnUnlock === false;
      lockedBtn.hidden = true;
      proceedBtn.hidden = false;

      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    const tick = () => {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        showUnlocked();
        return;
      }

      badge.textContent = hasText(c.lockedBadge)
        ? c.lockedBadge.trim()
        : "TOP SECRET 🔒";
      giftWrap.hidden = true;
      title.textContent = hasText(c.lockedTitle)
        ? c.lockedTitle.trim()
        : "Something Special Awaits";
      subtitle.textContent = hasText(c.lockedSubtitle)
        ? c.lockedSubtitle.trim()
        : "";
      timerGrid.hidden = false;
      lockedBtn.hidden = false;
      proceedBtn.hidden = true;

      $("cd-days").textContent = pad2(diff / (1000 * 60 * 60 * 24));
      $("cd-hours").textContent = pad2((diff / (1000 * 60 * 60)) % 24);
      $("cd-minutes").textContent = pad2((diff / (1000 * 60)) % 60);
      $("cd-seconds").textContent = pad2((diff / 1000) % 60);
    };

    tick();
    if (targetTime > Date.now()) {
      timerId = setInterval(tick, 1000);
    }

    proceedBtn.addEventListener("click", () => {
      if (audioCtrl) audioCtrl.start(false);
      fireDualCannons();
      nextStage();
    });

    return true;
  }

  // --------------------------------------------------------------------------
  // 6. STAGE 2 — MAIN CHARACTER ENTRY + CAKE & CANDLES
  // --------------------------------------------------------------------------
  function setupReveal() {
    const r = cfg.recipient || {};
    const name = hasText(r.name) ? r.name.trim() : "You";
    document.title = `Happy Birthday, ${name} 🎉`;

    $("stage-reveal").hidden = false;
    $("reveal-name").textContent = name;

    const milestoneEl = $("reveal-milestone");
    if (hasText(r.ageOrMilestone)) {
      milestoneEl.textContent = r.ageOrMilestone.trim();
      milestoneEl.hidden = false;
    }

    const nickEl = $("reveal-nickname");
    if (hasText(r.nickname)) {
      nickEl.textContent = r.nickname.trim();
      nickEl.hidden = false;
    }

    const tagEl = $("reveal-tagline");
    if (hasText(r.heroTagline)) {
      tagEl.textContent = r.heroTagline.trim();
    } else {
      tagEl.hidden = true;
    }

    const cm = cfg.cakeMoment || {};
    const cakeBox = $("cake-moment-box");
    const cakeGraphic = $("cake-graphic");
    const blowActions = $("cake-blow-actions");
    const blowBtn = $("blow-candles-btn");
    const micBtn = $("mic-blow-btn");
    const micStatus = $("mic-status");
    const afterBox = $("after-blow-box");
    const afterQuote = $("after-blow-quote");
    const nextBtn = $("reveal-next-btn");

    nextBtn.textContent = hasText(cm.nextButtonText)
      ? cm.nextButtonText.trim()
      : "Next Surprise →";

    const hasMore = () => currentIdx + 1 < activeStages.length;

    if (cm.enabled) {
      cakeBox.hidden = false;
      blowBtn.textContent = hasText(cm.promptText)
        ? cm.promptText.trim()
        : "Tap To Make A Wish & Blow Candles 🎂";
      afterQuote.textContent = hasText(cm.afterBlowQuote)
        ? cm.afterBlowQuote.trim()
        : "Wish sealed! Happy Birthday! ✨";

      let blown = false;
      let micStream = null;
      let micCtx = null;
      let micRaf = 0;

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
        micBtn.disabled = false;
        micBtn.textContent = "Blow Into Mic 💨🎤";
      }

      function extinguishCandles(clientX, clientY) {
        if (blown) return;
        blown = true;
        stopMic();
        if (audioCtrl && typeof audioCtrl.setTempoAndVolume === "function") {
          audioCtrl.setTempoAndVolume(0.92, 0.45);
        }
        cakeGraphic.classList.remove("is-flickering");
        cakeGraphic.classList.add("is-blown");
        blowActions.hidden = true;
        micStatus.hidden = true;
        afterBox.hidden = false;
        if (hasMore()) nextBtn.hidden = false;

        setTimeout(() => {
          fireBurstAt(clientX, clientY);
          setTimeout(() => fireDualCannons(), 180);
        }, 320);

        if (hasGSAP()) {
          window.gsap.fromTo(
            [afterBox, nextBtn],
            { opacity: 0, scale: 0.85, y: 12 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: "back.out(1.7)",
            }
          );
        }
      }

      blowBtn.addEventListener("click", (e) => {
        extinguishCandles(e.clientX, e.clientY);
      });

      micBtn.addEventListener("click", async () => {
        if (blown || micStream) return;
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          micStatus.textContent = "Mic not supported here — tap the button above! 🎂";
          micStatus.hidden = false;
          return;
        }

        try {
          micBtn.disabled = true;
          micBtn.textContent = "Listening... 💨";
          micStatus.textContent = "Blow into your mic to extinguish the candles!";
          micStatus.hidden = false;
          if (audioCtrl && typeof audioCtrl.setTempoAndVolume === "function") {
            audioCtrl.setTempoAndVolume(0.85, 0.04);
          }

          micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          micCtx = new AudioCtx();
          const source = micCtx.createMediaStreamSource(micStream);
          const analyser = micCtx.createAnalyser();
          analyser.fftSize = 256;
          source.connect(analyser);

          const data = new Uint8Array(analyser.frequencyBinCount);
          let blowFrames = 0;

          const checkBlow = () => {
            if (blown || !micStream) return;
            analyser.getByteFrequencyData(data);
            // Average low-to-mid frequency energy where blowing wind sits
            let sum = 0;
            const bins = Math.min(24, data.length);
            for (let i = 0; i < bins; i++) sum += data[i];
            const avg = sum / bins;

            if (avg > 28 && !blown) {
              cakeGraphic.classList.add("is-flickering");
            } else {
              cakeGraphic.classList.remove("is-flickering");
            }

            if (avg > 52) {
              blowFrames++;
              if (blowFrames >= 4) {
                const rect = cakeGraphic.getBoundingClientRect();
                extinguishCandles(
                  rect.left + rect.width / 2,
                  rect.top + rect.height / 3
                );
                return;
              }
            } else {
              blowFrames = Math.max(0, blowFrames - 1);
            }
            micRaf = requestAnimationFrame(checkBlow);
          };

          micRaf = requestAnimationFrame(checkBlow);
        } catch (_err) {
          stopMic();
          micStatus.textContent = "Mic permission denied — tap the button above to blow! 🎂";
          micStatus.hidden = false;
        }
      });

      resetFns.push(() => {
        blown = false;
        stopMic();
        cakeGraphic.classList.remove("is-flickering");
        cakeGraphic.classList.remove("is-blown");
        blowActions.hidden = false;
        micStatus.hidden = true;
        afterBox.hidden = true;
        nextBtn.hidden = true;
      });
    } else {
      nextBtn.hidden = !hasMore();
    }

    nextBtn.addEventListener("click", nextStage);
    return true;
  }

  // --------------------------------------------------------------------------
  // 7. STAGE 3 — POP THE BALLOONS MINI-GAME ("REASONS YOU'RE ICONIC")
  // --------------------------------------------------------------------------
  function setupReasons() {
    const rs = cfg.reasons || {};
    const items = Array.isArray(rs.items)
      ? rs.items.filter((i) => i && hasText(i.text))
      : [];

    if (!rs.enabled || items.length === 0) return false;

    $("stage-reasons").hidden = false;
    $("reasons-kicker").textContent = hasText(rs.kicker)
      ? rs.kicker.trim()
      : "Mini-Game";
    $("reasons-title").textContent = hasText(rs.sectionTitle)
      ? rs.sectionTitle.trim()
      : "Reasons You’re Iconic";

    const arena = $("balloon-arena");
    const revealedList = $("revealed-reasons");
    const counterEl = $("pop-progress");
    const allMsg = $("all-popped-msg");
    const nextBtn = $("reasons-next-btn");
    const skipBtn = $("reasons-skip-btn");

    allMsg.textContent = hasText(rs.allPoppedMessage)
      ? rs.allPoppedMessage.trim()
      : "All popped! ✨";
    nextBtn.textContent = hasText(rs.nextButtonText)
      ? rs.nextButtonText.trim()
      : "Next →";

    let poppedCount = 0;
    const total = items.length;

    const renderBalloons = () => {
      arena.innerHTML = "";
      revealedList.innerHTML = "";
      poppedCount = 0;
      counterEl.textContent = `0 / ${total} Popped ✨`;
      allMsg.hidden = true;
      nextBtn.hidden = true;
      skipBtn.hidden = false;
      arena.hidden = false;

      items.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "balloon-btn";
        btn.style.setProperty("--b-color", item.color || "#ff4d8d");
        btn.style.setProperty("--b-delay", `${(idx * 0.25).toFixed(2)}s`);
        btn.setAttribute("aria-label", `Pop balloon ${idx + 1}`);

        const body = document.createElement("span");
        body.className = "balloon-body";
        body.textContent = hasText(item.label) ? item.label.trim() : String(idx + 1);

        const knot = document.createElement("span");
        knot.className = "balloon-knot";

        const str = document.createElement("span");
        str.className = "balloon-string";

        btn.appendChild(body);
        btn.appendChild(knot);
        btn.appendChild(str);

        btn.addEventListener("click", (e) => {
          if (btn.dataset.popped === "1") return;
          btn.dataset.popped = "1";
          poppedCount += 1;

          fireBurstAt(e.clientX, e.clientY);

          if (hasGSAP()) {
            window.gsap.to(btn, {
              scale: 1.45,
              opacity: 0,
              duration: 0.22,
              ease: "power2.out",
              onComplete: () => btn.classList.add("is-popped"),
            });
          } else {
            btn.classList.add("is-popped");
          }

          const pill = document.createElement("div");
          pill.className = "reason-pill";
          const dot = document.createElement("span");
          dot.className = "reason-dot";
          dot.style.background = item.color || "#ff4d8d";
          const txt = document.createElement("span");
          txt.textContent = item.text.trim();
          pill.appendChild(dot);
          pill.appendChild(txt);
          revealedList.appendChild(pill);
          revealedList.scrollTop = revealedList.scrollHeight;

          if (hasGSAP()) {
            window.gsap.fromTo(
              pill,
              { opacity: 0, scale: 0.88, y: 10 },
              { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: "back.out(1.6)" }
            );
          }

          counterEl.textContent = `${poppedCount} / ${total} Popped ✨`;

          if (poppedCount === total) {
            setTimeout(() => {
              arena.hidden = true;
              skipBtn.hidden = true;
              allMsg.hidden = false;
              nextBtn.hidden = false;
              fireDualCannons();
            }, 240);
          }
        });

        arena.appendChild(btn);
      });
    };

    renderBalloons();
    resetFns.push(renderBalloons);

    skipBtn.addEventListener("click", nextStage);
    nextBtn.addEventListener("click", nextStage);
    return true;
  }

  // --------------------------------------------------------------------------
  // 8. STAGE 4 — 3D FLIP & SWIPEABLE POLAROID MEMORY DECK
  // --------------------------------------------------------------------------
  function setupPhotos() {
    const p = cfg.photos || {};
    const items = Array.isArray(p.items)
      ? p.items.filter((i) => i && hasText(i.imageUrl))
      : [];

    if (!p.enabled || items.length === 0) return false;

    $("stage-photos").hidden = false;
    $("photos-kicker").textContent = hasText(p.kicker)
      ? p.kicker.trim()
      : "Memories";
    $("photos-title").textContent = hasText(p.sectionTitle)
      ? p.sectionTitle.trim()
      : "Our Polaroid Vault";
    $("photos-next-btn").textContent = hasText(p.nextButtonText)
      ? p.nextButtonText.trim()
      : "Open Secret Letter →";

    const deck = $("polaroid-deck");
    const counter = $("deck-counter");
    const flipHint = $("flip-hint-pill");
    let activeIdx = 0;
    let peekedOnce = false;

    const syncFlipHint = (isFlipped) => {
      if (!flipHint) return;
      flipHint.textContent = isFlipped
        ? "↻ Tap to flip back"
        : "↻ Tap photo to read secret note";
    };

    const cards = items.map((item) => {
      const card = document.createElement("div");
      card.className = "polaroid-card";

      const inner = document.createElement("div");
      inner.className = "polaroid-inner";

      // Front Face
      const front = document.createElement("div");
      front.className = "polaroid-face polaroid-front";

      const photoBox = document.createElement("div");
      photoBox.className = "polaroid-photo";
      const img = document.createElement("img");
      img.src = item.imageUrl.trim();
      img.alt = hasText(item.caption) ? item.caption.trim() : "Memory photo";
      img.loading = "lazy";
      photoBox.appendChild(img);

      if (hasText(item.dateTag)) {
        const tag = document.createElement("span");
        tag.className = "polaroid-tag";
        tag.textContent = item.dateTag.trim();
        photoBox.appendChild(tag);
      }

      front.appendChild(photoBox);

      if (hasText(item.caption)) {
        const cap = document.createElement("p");
        cap.className = "polaroid-caption";
        cap.textContent = item.caption.trim();
        front.appendChild(cap);
      }

      // Back Face (Secret Note)
      const back = document.createElement("div");
      back.className = "polaroid-face polaroid-back";

      const backKicker = document.createElement("span");
      backKicker.className = "back-secret-kicker";
      backKicker.textContent = "Secret Note ✨";

      const note = document.createElement("p");
      note.className = "back-secret-note";
      note.textContent = hasText(item.secretNote)
        ? item.secretNote.trim()
        : item.caption || "One of my favorite memories with you.";

      const hint = document.createElement("span");
      hint.className = "back-flip-hint";
      hint.textContent = "Tap to flip back ↺";

      back.appendChild(backKicker);
      back.appendChild(note);
      back.appendChild(hint);

      inner.appendChild(front);
      inner.appendChild(back);
      card.appendChild(inner);

      card.addEventListener("click", () => {
        if (card.getAttribute("data-pos") === "active") {
          const flipped = card.classList.toggle("is-flipped");
          syncFlipHint(flipped);
        }
      });

      deck.appendChild(card);
      return card;
    });

    const updateDeck = () => {
      const total = cards.length;
      cards.forEach((card, i) => {
        card.classList.remove("is-flipped");
        if (i === activeIdx) card.setAttribute("data-pos", "active");
        else if (i === (activeIdx + 1) % total)
          card.setAttribute("data-pos", "next");
        else if (i === (activeIdx - 1 + total) % total)
          card.setAttribute("data-pos", "prev");
        else card.setAttribute("data-pos", "hidden");
      });
      counter.textContent = `${activeIdx + 1} / ${total}`;
      syncFlipHint(false);
    };

    onPhotosEnter = () => {
      if (peekedOnce || !hasGSAP() || !cards[0]) return;
      peekedOnce = true;
      const inner = cards[0].querySelector(".polaroid-inner");
      if (!inner) return;
      inner.classList.add("is-peeking");
      window.gsap
        .timeline({
          delay: 0.48,
          onComplete: () => {
            window.gsap.set(inner, { clearProps: "transform" });
            inner.classList.remove("is-peeking");
          },
        })
        .to(inner, { rotationY: 10, duration: 0.32, ease: "power2.out" })
        .to(inner, {
          rotationY: 0,
          duration: 0.52,
          ease: "elastic.out(1, 0.55)",
        });
    };

    const step = (delta) => {
      activeIdx = (activeIdx + delta + cards.length) % cards.length;
      updateDeck();
    };

    $("deck-prev").addEventListener("click", () => step(-1));
    $("deck-next").addEventListener("click", () => step(1));

    let touchX = 0;
    deck.addEventListener(
      "touchstart",
      (e) => {
        touchX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    deck.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].screenX - touchX;
        if (Math.abs(dx) > 42) step(dx > 0 ? -1 : 1);
      },
      { passive: true }
    );

    updateDeck();
    resetFns.push(() => {
      activeIdx = 0;
      updateDeck();
    });

    $("photos-next-btn").addEventListener("click", nextStage);
    return true;
  }

  // --------------------------------------------------------------------------
  // 8B. STAGE 5 — SPECIAL MOMENT VIDEO (WITH SMART AUDIO SYNC)
  // --------------------------------------------------------------------------
  function setupSpecialVideo() {
    const sm = cfg.specialMoment || {};
    if (!sm.enabled || !hasText(sm.videoUrl)) return false;

    $("stage-video").hidden = false;
    $("video-badge").textContent = hasText(sm.badge)
      ? sm.badge.trim()
      : "SPECIAL MOMENT ✨";
    $("video-title").textContent = hasText(sm.title)
      ? sm.title.trim()
      : "A Favorite Moment";

    const subEl = $("video-subtitle");
    if (hasText(sm.subtitle)) {
      subEl.textContent = sm.subtitle.trim();
    } else {
      subEl.hidden = true;
    }

    $("video-next-btn").textContent = hasText(sm.nextButtonText)
      ? sm.nextButtonText.trim()
      : "Continue →";

    const videoEl = $("special-video");
    videoEl.src = sm.videoUrl.trim();

    let wasMusicPlaying = false;

    const resumeBgMusic = () => {
      if (wasMusicPlaying && audioCtrl) {
        wasMusicPlaying = false;
        audioCtrl.start(false);
      }
    };

    videoEl.addEventListener("play", () => {
      if (audioCtrl && audioCtrl.isPlaying()) {
        wasMusicPlaying = true;
        audioCtrl.pause();
      }
    });

    videoEl.addEventListener("pause", resumeBgMusic);
    videoEl.addEventListener("ended", resumeBgMusic);

    onVideoLeave = () => {
      if (!videoEl.paused) {
        videoEl.pause();
      } else {
        resumeBgMusic();
      }
    };

    resetFns.push(() => {
      if (!videoEl.paused) videoEl.pause();
      videoEl.currentTime = 0;
      wasMusicPlaying = false;
    });

    $("video-next-btn").addEventListener("click", nextStage);
    return true;
  }

  // --------------------------------------------------------------------------
  // 9. STAGE 5 — SEALED LUXURY ENVELOPE (PERSONAL LETTER)
  // --------------------------------------------------------------------------
  function setupLetter() {
    const l = cfg.letter || {};
    const paragraphs = Array.isArray(l.paragraphs)
      ? l.paragraphs.filter(hasText)
      : [];

    if (!l.enabled || paragraphs.length === 0) return false;

    $("stage-letter").hidden = false;
    $("envelope-badge").textContent = hasText(l.envelopeBadge)
      ? l.envelopeBadge.trim()
      : "PRIVATE LETTER";
    $("envelope-label").textContent = hasText(l.envelopeLabel)
      ? l.envelopeLabel.trim()
      : "For You";
    $("letter-title").textContent = hasText(l.title)
      ? l.title.trim()
      : "A Personal Note";
    $("letter-next-btn").textContent = hasText(l.nextButtonText)
      ? l.nextButtonText.trim()
      : "One Last Thing →";

    const bodyEl = $("letter-paragraphs");
    paragraphs.forEach((pText) => {
      const p = document.createElement("p");
      p.textContent = pText.trim();
      bodyEl.appendChild(p);
    });

    const signEl = $("letter-signoff");
    if (hasText(l.signOff)) signEl.textContent = l.signOff.trim();
    else signEl.hidden = true;

    const envView = $("envelope-view");
    const flap = envView.querySelector(".env-flap");
    const letterView = $("letter-view");

    let unsealed = false;
    $("unseal-btn").addEventListener("click", (e) => {
      if (unsealed) return;
      unsealed = true;
      fireBurstAt(e.clientX, e.clientY);

      const showLetter = () => {
        envView.hidden = true;
        letterView.hidden = false;
        if (hasGSAP()) {
          window.gsap.fromTo(
            letterView,
            { opacity: 0, y: 24, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }
          );
          window.gsap.fromTo(
            bodyEl.querySelectorAll("p"),
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.14, delay: 0.15 }
          );
        }
      };

      if (hasGSAP()) {
        window.gsap.to(flap, {
          rotationX: 180,
          opacity: 0,
          duration: 0.42,
          ease: "power2.inOut",
          onComplete: showLetter,
        });
      } else {
        showLetter();
      }
    });

    resetFns.push(() => {
      unsealed = false;
      letterView.hidden = true;
      envView.hidden = false;
      if (hasGSAP()) {
        window.gsap.set(flap, { rotationX: 0, opacity: 1 });
      }
    });

    $("letter-next-btn").addEventListener("click", nextStage);
    return true;
  }

  // --------------------------------------------------------------------------
  // 10. STAGE 6 — FRIENDS WISHES + INSTA-STORY CERTIFICATE FINALE
  // --------------------------------------------------------------------------
  function setupFinale() {
    const w = cfg.wishes || {};
    const wishItems =
      w.enabled && Array.isArray(w.items)
        ? w.items.filter((i) => i && hasText(i.message))
        : [];
    const f = cfg.finale || {};

    if (f.enabled === false && wishItems.length === 0) return false;

    $("stage-finale").hidden = false;

    // Wishes Carousel
    if (wishItems.length > 0) {
      $("wishes-block").hidden = false;
      const carousel = $("wish-carousel");
      const counter = $("wish-counter");
      let wishIdx = 0;

      const slides = wishItems.map((item) => {
        const slide = document.createElement("article");
        slide.className = "glass-card wish-slide";

        const txt = document.createElement("p");
        txt.className = "wish-text";
        txt.textContent = `“${item.message.trim()}”`;
        slide.appendChild(txt);

        const foot = document.createElement("div");
        foot.className = "wish-foot";
        const from = document.createElement("span");
        from.className = "wish-from";
        from.textContent = hasText(item.from) ? item.from.trim() : "Squad";
        foot.appendChild(from);

        if (hasText(item.relation)) {
          const rel = document.createElement("span");
          rel.className = "wish-rel";
          rel.textContent = item.relation.trim();
          foot.appendChild(rel);
        }

        slide.appendChild(foot);
        carousel.appendChild(slide);
        return slide;
      });

      const updateWishes = () => {
        slides.forEach((s, i) => s.classList.toggle("is-active", i === wishIdx));
        counter.textContent = `${wishIdx + 1} / ${slides.length}`;
      };

      const stepWish = (delta) => {
        wishIdx = (wishIdx + delta + slides.length) % slides.length;
        updateWishes();
      };

      $("wish-prev").addEventListener("click", () => stepWish(-1));
      $("wish-next").addEventListener("click", () => stepWish(1));

      let touchX = 0;
      carousel.addEventListener(
        "touchstart",
        (e) => {
          touchX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );
      carousel.addEventListener(
        "touchend",
        (e) => {
          const dx = e.changedTouches[0].screenX - touchX;
          if (Math.abs(dx) > 40) stepWish(dx > 0 ? -1 : 1);
        },
        { passive: true }
      );

      updateWishes();
    }

    // Certificate Card
    const r = cfg.recipient || {};
    $("cert-tag").textContent = hasText(f.certificateTag)
      ? f.certificateTag.trim()
      : "OFFICIAL BIRTHDAY CERTIFICATE";
    $("cert-name").textContent = hasText(f.certificateName)
      ? f.certificateName.trim()
      : hasText(r.name)
      ? r.name.trim()
      : "You";
    $("cert-hype").textContent = hasText(f.hypeTitle)
      ? f.hypeTitle.trim()
      : "Birthday Queen";
    $("cert-msg").textContent = hasText(f.message) ? f.message.trim() : "";
    $("cert-sender").textContent = hasText(f.senderSignOff)
      ? f.senderSignOff.trim()
      : "";

    $("fireworks-btn").textContent = hasText(f.fireworksButtonText)
      ? f.fireworksButtonText.trim()
      : "Fireworks Again 🎆";
    $("replay-btn").textContent = hasText(f.replayButtonText)
      ? f.replayButtonText.trim()
      : "Replay Experience ↺";

    $("fireworks-btn").addEventListener("click", fireFireworks);
    $("replay-btn").addEventListener("click", () => {
      resetFns.forEach((fn) => fn());
      goToStage(0);
    });

    const credit = f.studioCredit || {};
    if (credit.show && hasText(credit.text)) {
      const creditEl = $("studio-credit");
      const link = $("studio-link");
      link.textContent = credit.text.trim();
      link.href = hasText(credit.url) ? credit.url.trim() : "#";
      creditEl.hidden = false;
    }

    return true;
  }

  // --------------------------------------------------------------------------
  // BOOTSTRAP
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndBokeh();
    audioCtrl = initAudio();

    if (setupCountdown()) activeStages.push("countdown");
    if (setupReveal()) activeStages.push("reveal");
    if (setupReasons()) activeStages.push("reasons");
    if (setupPhotos()) activeStages.push("photos");
    if (setupSpecialVideo()) activeStages.push("video");
    if (setupLetter()) activeStages.push("letter");
    if (setupFinale()) activeStages.push("finale");

    $("back-btn").addEventListener("click", () => {
      goToStage(currentIdx - 1);
    });

    goToStage(0);
  });
})();
