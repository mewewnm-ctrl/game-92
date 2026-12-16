const AudioSystem = (() => {
  let ctx = null;
  let pulseTimer = null;
  let unlocked = false;
  let customAmbientUrl = "";
  let customWrathUrl = "";
  let bgAudio = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function flashPulseVisual(isWrath) {
    const pulseChip = document.getElementById("pulseChip");
    if (!pulseChip) return;

    pulseChip.classList.remove("pulse-beat", "pulse-beat-wrath");
    void pulseChip.offsetWidth;
    pulseChip.classList.add(isWrath ? "pulse-beat-wrath" : "pulse-beat");
  }

  function triggerSingleBeat(timeOffset, freq, gainPeak) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + (timeOffset || 0);
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.15);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  }

  function playHeartbeatOnce(forceSound = false) {
    const enabled = forceSound || !(typeof GameState !== "undefined" && GameState && !GameState.audioOn);
    const isWrath = Boolean(typeof GameState !== "undefined" && GameState && GameState.wrath);

    flashPulseVisual(isWrath);

    if (!enabled) return;

    const baseFreq = isWrath ? 78 : 62;
    const peak = isWrath ? 0.34 : 0.24;

    triggerSingleBeat(0, baseFreq, peak);
    triggerSingleBeat(0.15, baseFreq * 0.84, peak * 0.78);
  }

  function schedulePulseLoop() {
    if (pulseTimer) {
      clearInterval(pulseTimer);
      pulseTimer = null;
    }

    if (!unlocked) return;

    const bpm = (typeof GameState !== "undefined" && GameState && Number(GameState.bpm)) || 78;
    const clampedBpm = Math.max(55, Math.min(180, bpm));
    const intervalMs = Math.round(60000 / clampedBpm);

    playHeartbeatOnce(false);
    pulseTimer = setInterval(() => {
      playHeartbeatOnce(false);
    }, intervalMs);
  }

  function playCue(type) {
    unlocked = true;
    ensureContext();
    if (typeof GameState !== "undefined" && GameState && !GameState.audioOn) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (type === "wrath") {
      playHeartbeatOnce(true);
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(46, now + 0.28);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    } else if (type === "truth") {
      playHeartbeatOnce(false);
      osc.type = "triangle";
      osc.frequency.setValueAtTime(230, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.18);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    } else if (type === "whisper") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(92, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.22);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.09);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    }

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  function syncBackgroundSong() {
    const enabled = !(typeof GameState !== "undefined" && GameState && !GameState.audioOn);
    const isWrath = Boolean(typeof GameState !== "undefined" && GameState && GameState.wrath);
    const src = (isWrath && customWrathUrl) || customAmbientUrl || "./song.mp3";

    if (!src) return;

    if (!bgAudio) {
      bgAudio = new Audio(src);
      bgAudio.loop = true;
    } else if (bgAudio.getAttribute("data-src") !== src) {
      const wasPlaying = !bgAudio.paused;
      bgAudio.src = src;
      bgAudio.load();
      if (wasPlaying && enabled) {
        bgAudio.play().catch(() => {});
      }
    }
    bgAudio.setAttribute("data-src", src);
    bgAudio.volume = isWrath ? 0.45 : 0.25;

    if (enabled && unlocked) {
      bgAudio.play().catch(() => {});
    } else if (!enabled && bgAudio) {
      bgAudio.pause();
    }
  }

  function unlock() {
    unlocked = true;
    ensureContext();
    schedulePulseLoop();
    syncBackgroundSong();
  }

  function sync() {
    if (unlocked) {
      ensureContext();
      schedulePulseLoop();
    }
    syncBackgroundSong();
  }

  function setCustomAudio(mode, url) {
    if (mode === "wrath") {
      customWrathUrl = url;
    } else {
      customAmbientUrl = url;
    }
    syncBackgroundSong();
  }

  return {
    unlock,
    sync,
    playCue,
    setCustomAudio,
    pulseNow: () => {
      unlocked = true;
      ensureContext();
      playHeartbeatOnce(true);
    }
  };
})();
