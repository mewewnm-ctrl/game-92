const AudioSystem = (() => {
  let ctx = null;
  let masterGain = null;
  let pulseGain = null;
  let synthGain = null;
  let isRunning = false;
  let loopTimer = null;

  const customUrls = {
    ambient: null,
    wrath: null
  };

  let activeAudio = null;
  let activeUrl = null;

  function ensureContext() {
    try {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();

        masterGain = ctx.createGain();
        masterGain.gain.value = 0.9;

        pulseGain = ctx.createGain();
        pulseGain.gain.value = 0.9;

        synthGain = ctx.createGain();
        synthGain.gain.value = 0.35;

        pulseGain.connect(masterGain);
        synthGain.connect(masterGain);
        masterGain.connect(ctx.destination);
      }

      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function syncCustomAudio() {
    try {
      const enabled = typeof GameState === "undefined" ? true : Boolean(GameState.audioOn);
      const wrath = typeof GameState === "undefined" ? false : Boolean(GameState.wrath);
      const tension = typeof GameState === "undefined" ? 25 : Number(GameState.tension || 25);

      const targetUrl = (wrath && customUrls.wrath) ? customUrls.wrath : customUrls.ambient;

      if (!enabled || !targetUrl) {
        if (activeAudio && !activeAudio.paused) {
          activeAudio.pause();
        }
        return;
      }

      if (!activeAudio || activeUrl !== targetUrl) {
        if (activeAudio) {
          try { activeAudio.pause(); } catch (_) {}
        }
        activeAudio = new Audio(targetUrl);
        activeAudio.loop = true;
        activeAudio.playsInline = true;
        activeAudio.preload = "auto";
        activeUrl = targetUrl;
      }

      const tFactor = Math.max(0, Math.min(1, (tension - 20) / 80));
      const rate = wrath ? 0.98 + tFactor * 0.08 : 0.95 + tFactor * 0.07;
      if (Math.abs(activeAudio.playbackRate - rate) > 0.03) {
        activeAudio.playbackRate = rate;
      }

      if (activeAudio.paused) {
        activeAudio.play().catch(() => {});
      }
    } catch (_) {}
  }

  function playTruthPulse(intensity = 1) {
    try {
      const c = ensureContext();
      if (!c || !pulseGain) return;
      if (typeof GameState !== "undefined" && !GameState.audioOn) return;

      const now = c.currentTime;
      const scale = Math.max(0.7, Math.min(1.5, intensity));

      [
        { offset: 0, startF: 115, endF: 45, peak: 0.45, dur: 0.16 },
        { offset: 0.18, startF: 95, endF: 38, peak: 0.3, dur: 0.18 }
      ].forEach((beat) => {
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(beat.startF, now + beat.offset);
        osc.frequency.exponentialRampToValueAtTime(beat.endF, now + beat.offset + beat.dur);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(280, now + beat.offset);

        const p = beat.peak * scale;
        gain.gain.setValueAtTime(0.0001, now + beat.offset);
        gain.gain.linearRampToValueAtTime(p, now + beat.offset + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + beat.offset + beat.dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(pulseGain);

        osc.start(now + beat.offset);
        osc.stop(now + beat.offset + beat.dur + 0.04);
      });
    } catch (_) {}
  }

  function playSoftCueNote(freq, duration = 0.65, velocity = 0.12) {
    try {
      const c = ensureContext();
      if (!c || !synthGain) return;
      const now = c.currentTime;

      const osc = c.createOscillator();
      const gain = c.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(velocity, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(synthGain);

      osc.start(now);
      osc.stop(now + duration + 0.04);
    } catch (_) {}
  }

  function playCue(type = "choice") {
    try {
      if (typeof GameState !== "undefined" && !GameState.audioOn) return;
      ensureContext();
      if (type === "truth") {
        playTruthPulse(1.25);
        playSoftCueNote(392.0, 0.7, 0.11);
      } else if (type === "wrath") {
        playTruthPulse(1.1);
        playSoftCueNote(220.0, 0.75, 0.12);
      } else {
        playSoftCueNote(329.63, 0.6, 0.09);
      }
    } catch (_) {}
  }

  function tick() {
    if (!isRunning) return;
    try {
      const enabled = typeof GameState === "undefined" ? true : Boolean(GameState.audioOn);
      const tension = typeof GameState === "undefined" ? 25 : Number(GameState.tension || 25);
      const wrath = typeof GameState === "undefined" ? false : Boolean(GameState.wrath);

      if (enabled && tension >= 55) {
        const tNorm = Math.max(0, Math.min(1, (tension - 50) / 50));
        playTruthPulse(0.9 + tNorm * 0.5);
      }

      const interval = tension >= 75 ? 950 : 1250;
      loopTimer = setTimeout(tick, wrath ? Math.max(850, interval - 100) : interval);
    } catch (_) {}
  }

  function unlock() {
    ensureContext();
    syncCustomAudio();
    if (!isRunning) {
      isRunning = true;
      tick();
    }
  }

  function sync() {
    const enabled = typeof GameState === "undefined" ? true : Boolean(GameState.audioOn);
    if (!enabled) {
      if (loopTimer) {
        clearTimeout(loopTimer);
        loopTimer = null;
      }
      isRunning = false;
      syncCustomAudio();
      return;
    }
    ensureContext();
    syncCustomAudio();
    if (!isRunning) {
      isRunning = true;
      tick();
    }
  }

  function setCustomAudio(type, url) {
    if (type === "ambient" || type === "wrath") {
      customUrls[type] = url;
      syncCustomAudio();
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
