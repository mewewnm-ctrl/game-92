const AudioBridge = (() => {
  let audioEl = null;

  function getAudioElement() {
    if (audioEl && document.body.contains(audioEl)) {
      return audioEl;
    }
    audioEl = document.getElementById("bgAudio") || document.querySelector("audio");
    if (!audioEl) {
      audioEl = document.createElement("audio");
      audioEl.id = "bgAudio";
      audioEl.loop = true;
      audioEl.preload = "auto";
      audioEl.playsInline = true;
      audioEl.setAttribute("playsinline", "");
      audioEl.setAttribute("webkit-playsinline", "");
      document.body.appendChild(audioEl);
    }
    return audioEl;
  }

  function resolveSongSrc(mode = "ambient") {
    const ambientInput = document.getElementById("ambientAudioInput");
    const wrathInput = document.getElementById("wrathAudioInput");

    const customWrath = wrathInput && wrathInput.value ? wrathInput.value.trim() : "";
    const customAmbient = ambientInput && ambientInput.value ? ambientInput.value.trim() : "";

    if (mode === "wrath" && customWrath) return customWrath;
    if (customAmbient) return customAmbient;
    return mode === "wrath" ? "wrath.mp3" : "song.mp3";
  }

  function playSong(mode = "ambient", forceRestart = false) {
    try {
      const el = getAudioElement();
      const targetSrc = resolveSongSrc(mode);
      const currentAttr = el.getAttribute("src") || "";

      if (targetSrc && currentAttr !== targetSrc) {
        el.src = targetSrc;
        el.load();
      } else if (forceRestart && el.src) {
        el.currentTime = 0;
      }

      el.muted = false;
      el.volume = 0.85;

      const promise = el.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {});
      }
    } catch (_) {}
  }

  function setMuted(muted) {
    try {
      const el = getAudioElement();
      el.muted = Boolean(muted);
      if (!el.muted) {
        playSong();
      }
    } catch (_) {}
  }

  function isMuted() {
    try {
      return Boolean(getAudioElement().muted);
    } catch (_) {
      return false;
    }
  }

  return {
    playSong,
    setMuted,
    isMuted,
    getAudioElement
  };
})();

const AudioSystem = (() => {
  let ctx = null;
  let unlocked = false;
  let muted = false;
  let currentMode = "ambient";
  let ambientTimer = null;

  function ensureContext() {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtx();
      } catch (_) {
        ctx = null;
      }
    }
    if (ctx && ctx.state === "suspended") {
      try {
        ctx.resume();
      } catch (_) {}
    }
    return ctx;
  }

  function playSynthPulse(mode = currentMode) {
    if (muted) return;
    const audioCtx = ensureContext();
    if (!audioCtx || audioCtx.state !== "running") return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = mode === "wrath" ? "sawtooth" : "sine";
      const baseFreq = mode === "wrath" ? 58 : 74;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.78, now + 0.45);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(mode === "wrath" ? 0.045 : 0.025, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.58);
    } catch (_) {}
  }

  function startAmbientLoop() {
    if (ambientTimer) {
      window.clearInterval(ambientTimer);
      ambientTimer = null;
    }
    playSynthPulse(currentMode);
    ambientTimer = window.setInterval(() => {
      if (!muted && unlocked) {
        playSynthPulse(currentMode);
      }
    }, 3200);
  }

  function unlock() {
    unlocked = true;
    ensureContext();
    if (!muted) {
      AudioBridge.playSong(currentMode);
      startAmbientLoop();
    }
  }

  function resume() {
    unlock();
  }

  function play(mode) {
    if (mode === "ambient" || mode === "wrath") {
      currentMode = mode;
    }
    unlock();
  }

  function setMode(mode) {
    if (mode !== "ambient" && mode !== "wrath") return;
    const changed = currentMode !== mode;
    currentMode = mode;
    if (!muted && unlocked) {
      AudioBridge.playSong(currentMode, changed);
      if (changed) {
        playSynthPulse(currentMode);
      }
    }
  }

  function toggle() {
    muted = !muted;
    AudioBridge.setMuted(muted);
    if (!muted) {
      unlock();
    } else if (ambientTimer) {
      window.clearInterval(ambientTimer);
      ambientTimer = null;
    }
    return muted;
  }

  function playCue(cueName = "wrath") {
    if (muted) return;
    unlock();
    playSynthPulse(cueName === "wrath" ? "wrath" : "ambient");
  }

  return {
    unlock,
    resume,
    play,
    setMode,
    toggle,
    playCue
  };
})();
