const AudioSystem = (() => {
  let ctx = null;
  let masterGain = null;
  let pulseGain = null;
  let customFilter = null;
  let customGain = null;
  let synthGain = null;
  let isRunning = false;
  let loopTimer = null;
  let step = 0;

  const customUrls = {
    ambient: null,
    wrath: null
  };

  const players = {
    ambient: null,
    wrath: null
  };

  let activePlayerType = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.9;

      pulseGain = ctx.createGain();
      pulseGain.gain.value = 0.85;

      synthGain = ctx.createGain();
      synthGain.gain.value = 0.35;

      customFilter = ctx.createBiquadFilter();
      customFilter.type = "lowpass";
      customFilter.frequency.value = 2400;

      customGain = ctx.createGain();
      customGain.gain.value = 0.95;

      pulseGain.connect(masterGain);
      synthGain.connect(masterGain);
      customFilter.connect(customGain);
      customGain.connect(masterGain);
      masterGain.connect(ctx.destination);
    }

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  function attachPlayer(type, url) {
    if (!url) return null;
    if (players[type] && players[type].dataset.url === url) {
      return players[type];
    }

    if (players[type]) {
      try {
        players[type].pause();
      } catch (_) {}
    }

    const audio = new Audio(url);
    audio.loop = true;
    audio.playsInline = true;
    audio.preload = "auto";
    audio.dataset.url = url;

    if (ensureContext()) {
      try {
        const src = ctx.createMediaElementSource(audio);
        src.connect(customFilter);
      } catch (_) {}
    }

    players[type] = audio;
    return audio;
  }

  function updateCustomAudioState(wrath, tension, enabled) {
    const desiredType = wrath && customUrls.wrath ? "wrath" : "ambient";
    const desiredUrl = customUrls[desiredType];

    if (!enabled || !desiredUrl) {
      ["ambient", "wrath"].forEach((t) => {
        if (players[t] && !players[t].paused) {
          players[t].pause();
        }
      });
      activePlayerType = null;
      return;
    }

    const otherType = desiredType === "ambient" ? "wrath" : "ambient";
    if (players[otherType] && !players[otherType].paused) {
      players[otherType].pause();
    }

    const player = attachPlayer(desiredType, desiredUrl);
    if (!player) return;

    const tFactor = Math.max(0, Math.min(1, (tension - 20) / 80));
    const targetRate = wrath ? 0.98 + tFactor * 0.08 : 0.95 + tFactor * 0.07;

    // نعدّل السرعة فقط إذا اختلف الفرق بشكل ملحوظ لتفادي تقطيع Safari
    if (Math.abs(player.playbackRate - targetRate) > 0.025) {
      player.playbackRate = targetRate;
    }

    if (customFilter && ctx) {
      const cutoff = wrath ? 2600 : 1700 + tFactor * 700;
      customFilter.frequency.setTargetAtTime(cutoff, ctx.currentTime, 0.25);
    }

    // لا نعيد تشغيله إذا كان شغالًا بالفعل على نفس المسار
    if (activePlayerType !== desiredType || player.paused) {
      activePlayerType = desiredType;
      player.play().catch(() => {});
    }
  }

  // نبض قلب واضح ومسموع عند اقتراب الحقيقة
  function playTruthPulse(intensity = 1) {
    if (!ensureContext() || !pulseGain) return;
    if (typeof GameState !== "undefined" && !GameState.audioOn) return;

    const now = ctx.currentTime;
    const scale = Math.max(0.7, Math.min(1.5, intensity));

    // نبضتان متتاليتان (lub-dub) بمدى مسموع بوضوح على سماعة الجوال
    [
      { offset: 0, startF: 110, endF: 44, peak: 0.42, dur: 0.16 },
      { offset: 0.18, startF: 92, endF: 38, peak: 0.28, dur: 0.18 }
    ].forEach((beat) => {
      const osc = ctx.createOscillator();
      const body = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(beat.startF, now + beat.offset);
      osc.frequency.exponentialRampToValueAtTime(beat.endF, now + beat.offset + beat.dur);

      body.type = "triangle";
      body.frequency.setValueAtTime(beat.startF * 1.5, now + beat.offset);
      body.frequency.exponentialRampToValueAtTime(beat.endF * 1.3, now + beat.offset + beat.dur);
      bodyGain.gain.setValueAtTime(0.28, now + beat.offset);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(280, now + beat.offset);

      const p = beat.peak * scale;
      gain.gain.setValueAtTime(0.0001, now + beat.offset);
      gain.gain.linearRampToValueAtTime(p, now + beat.offset + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + beat.offset + beat.dur);

      osc.connect(filter);
      body.connect(bodyGain);
      bodyGain.connect(filter);
      filter.connect(gain);
      gain.connect(pulseGain);

      osc.start(now + beat.offset);
      body.start(now + beat.offset);
      osc.stop(now + beat.offset + beat.dur + 0.04);
      body.stop(now + beat.offset + beat.dur + 0.04);
    });
  }

  function playSoftCueNote(freq, duration = 0.7, velocity = 0.12) {
    if (!ctx || !synthGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 2.5, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(synthGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function playCue(type = "choice") {
    if (!ensureContext()) return;
    if (typeof GameState !== "undefined" && !GameState.audioOn) return;

    if (type === "truth") {
      playTruthPulse(1.25);
      playSoftCueNote(392.0, 0.75, 0.11);
    } else if (type === "wrath") {
      playTruthPulse(1.1);
      playSoftCueNote(220.0, 0.8, 0.12);
    } else {
      playSoftCueNote(329.63, 0.65, 0.09);
    }
  }

  function tick() {
    if (!isRunning || !ctx) return;

    const enabled = Boolean(typeof GameState === "undefined" || GameState.audioOn);
    if (!enabled) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);
    const tNorm = Math.max(0, Math.min(1, (tension - 50) / 50));

    // نبض متكرر وواضح كلما اقتربت من الحقيقة (55% فأعلى)
    if (tension >= 55) {
      playTruthPulse(0.9 + tNorm * 0.55);
    }

    step += 1;
    const interval = tension >= 75 ? 950 : 1250;
    loopTimer = setTimeout(tick, wrath ? Math.max(850, interval - 100) : interval);
  }

  function unlock() {
    if (!ensureContext()) return;
    sync();
    if (!isRunning) {
      isRunning = true;
      step = 0;
      tick();
    }
  }

  function sync() {
    const enabled = Boolean(typeof GameState === "undefined" || GameState.audioOn);
    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);

    if (!enabled) {
      if (loopTimer) {
        clearTimeout(loopTimer);
        loopTimer = null;
      }
      isRunning = false;
      updateCustomAudioState(wrath, tension, false);
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      }
      return;
    }

    if (!ensureContext()) return;
    masterGain.gain.setTargetAtTime(0.9, ctx.currentTime, 0.08);
    updateCustomAudioState(wrath, tension, true);

    if (!isRunning) {
      isRunning = true;
      tick();
    }
  }

  function setCustomAudio(type, url) {
    if (type === "ambient" || type === "wrath") {
      customUrls[type] = url;
      const enabled = Boolean(typeof GameState === "undefined" || GameState.audioOn);
      const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
      const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);
      if (enabled) {
        updateCustomAudioState(wrath, tension, true);
      }
    }
  }

  return {
    unlock,
    sync,
    playCue,
    playTruthPulse,
    setCustomAudio
  };
})();
