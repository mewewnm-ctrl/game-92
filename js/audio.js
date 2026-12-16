const AudioSystem = (() => {
  let ctx = null;
  let masterGain = null;
  let customFilter = null;
  let customGain = null;
  let synthGain = null;
  let isRunning = false;
  let loopTimer = null;
  let step = 0;
  let currentMode = null;

  const customUrls = {
    ambient: null,
    wrath: null
  };

  const players = {
    ambient: null,
    wrath: null
  };

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.1;

      synthGain = ctx.createGain();
      synthGain.gain.value = 0.85;

      customFilter = ctx.createBiquadFilter();
      customFilter.type = "lowpass";
      customFilter.frequency.value = 1600;

      customGain = ctx.createGain();
      customGain.gain.value = 0.75;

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

  function createPlayer(type, url) {
    if (!url) return null;
    if (players[type]) {
      players[type].pause();
    }
    const audio = new Audio(url);
    audio.loop = true;
    audio.crossOrigin = "anonymous";

    if (ensureContext()) {
      try {
        const src = ctx.createMediaElementSource(audio);
        src.connect(customFilter);
      } catch (_) {}
    }

    players[type] = audio;
    return audio;
  }

  function syncCustomTracks(wrath, tension, enabled) {
    const targetType = wrath && customUrls.wrath ? "wrath" : "ambient";
    const activeUrl = customUrls[targetType];
    const otherType = targetType === "ambient" ? "wrath" : "ambient";

    if (players[otherType]) {
      players[otherType].pause();
    }

    if (!enabled || !activeUrl) {
      if (players[targetType]) {
        players[targetType].pause();
      }
      currentMode = null;
      return;
    }

    let player = players[targetType];
    if (!player || player.src !== activeUrl) {
      player = createPlayer(targetType, activeUrl);
    }

    if (player) {
      // تفاعل سرعة التشغيل والفلتر مع التوتر والغضب
      const tensionFactor = Math.max(0, Math.min(1, (tension - 20) / 80));
      player.playbackRate = wrath
        ? 0.96 + tensionFactor * 0.12
        : 0.92 + tensionFactor * 0.1;

      if (customFilter && ctx) {
        const cutoff = wrath ? 2100 : 1200 + tensionFactor * 700;
        customFilter.frequency.setTargetAtTime(cutoff, ctx.currentTime, 0.18);
      }

      if (player.paused) {
        player.play().catch(() => {});
      }
      currentMode = targetType;
    }
  }

  function playTruthPulse(intensity = 1) {
    if (!ctx || !synthGain) return;
    const now = ctx.currentTime;
    const clamped = Math.max(0.5, Math.min(1.5, intensity));

    [0, 0.16].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(idx === 0 ? 64 : 52, now + offset);
      osc.frequency.exponentialRampToValueAtTime(29, now + offset + 0.18);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(160, now + offset);

      const peak = (idx === 0 ? 0.1 : 0.06) * clamped;
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(peak, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(synthGain);

      osc.start(now + offset);
      osc.stop(now + offset + 0.22);
    });
  }

  function playReactiveHum(freq, duration = 1.6, peak = 0.09, wrath = false, tension = 25) {
    if (!ctx || !synthGain) return;
    const now = ctx.currentTime;
    const tNorm = Math.max(0, Math.min(1, (tension - 20) / 80));

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();

    const formant1 = ctx.createBiquadFilter();
    const formant2 = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.linearRampToValueAtTime(freq * (wrath ? 0.96 : 0.985), now + duration);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.14 + tNorm * 0.08, now);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(4.0 + tNorm * 1.6, now);
    vibratoGain.gain.setValueAtTime(1.8 + tNorm * 1.8, now);

    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    vibratoGain.connect(overtone.frequency);

    formant1.type = "bandpass";
    formant1.frequency.setValueAtTime(720 + tNorm * 240, now);
    formant1.Q.setValueAtTime(2.3, now);

    formant2.type = "peaking";
    formant2.frequency.setValueAtTime(1450 + tNorm * 250, now);
    formant2.gain.setValueAtTime(4.5, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak * (0.85 + tNorm * 0.3), now + 0.25);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(formant1);
    overtone.connect(overtoneGain);
    overtoneGain.connect(formant1);
    formant1.connect(formant2);
    formant2.connect(env);
    env.connect(synthGain);

    osc.start(now);
    overtone.start(now);
    vibrato.start(now);

    const stopAt = now + duration + 0.08;
    osc.stop(stopAt);
    overtone.stop(stopAt);
    vibrato.stop(stopAt);
  }

  function playPianoNote(freq, duration = 2.1, velocity = 0.085) {
    if (!ctx || !synthGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 3.2, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(190, freq * 0.9), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(synthGain);

    osc.start(now);
    osc.stop(now + duration + 0.08);
  }

  function playCue(type = "choice") {
    if (!ensureContext()) return;
    if (typeof GameState !== "undefined" && !GameState.audioOn) return;

    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);
    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);

    if (type === "truth") {
      playTruthPulse(1.15);
      playReactiveHum(392.0, 0.95, 0.09, false, tension);
    } else if (type === "wrath") {
      playPianoNote(220.0, 0.9, 0.085);
      setTimeout(() => playReactiveHum(349.23, 0.95, 0.1, true, tension), 130);
    } else {
      playPianoNote(329.63, 0.85, 0.07);
    }
  }

  function tick() {
    if (!isRunning || !ctx) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);
    const tNorm = Math.max(0, Math.min(1, (tension - 20) / 80));

    // إذا كان فيه ملف Suno شغال، نخفف البيانو التلقائي ليترك المساحة للملف الصوتي
    const hasCustom = Boolean(currentMode && customUrls[currentMode]);
    const pianoScale = hasCustom ? 0.35 : 1;

    const calmPiano = [293.66, 349.23, 329.63, 261.63, 293.66, 349.23, 392.00, 329.63];
    const wrathPiano = [293.66, 349.23, 311.13, 246.94, 277.18, 329.63, 369.99, 293.66];
    const pPattern = wrath ? wrathPiano : calmPiano;

    const humPattern = wrath
      ? [349.23, 415.30, 466.16, 392.00]
      : [329.63, 392.00, 440.00, 349.23];

    playPianoNote(pPattern[step % pPattern.length], 2.0, (wrath ? 0.095 : 0.08) * pianoScale);

    if (step % 2 === 1) {
      const hFreq = humPattern[Math.floor(step / 2) % humPattern.length];
      playReactiveHum(hFreq, 1.65, hasCustom ? 0.045 : 0.095, wrath, tension);
    }

    // نبض متسارع وواضح كلما اقتربت من الحقيقة (tension >= 55)
    if (tension >= 55 && step % 2 === 0) {
      playTruthPulse(0.75 + tNorm * 0.65);
    }

    step += 1;
    const baseDelay = wrath ? 820 : 980;
    const nextDelay = Math.max(580, Math.round(baseDelay - tNorm * 160));
    loopTimer = setTimeout(tick, nextDelay);
  }

  function unlock() {
    if (!ensureContext()) return;
    if (!isRunning) {
      isRunning = true;
      step = 0;
      tick();
    }
    sync();
  }

  function sync() {
    const enabled = Boolean(typeof GameState === "undefined" || GameState.audioOn);
    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);

    syncCustomTracks(wrath, tension, enabled);

    if (!enabled) {
      if (loopTimer) {
        clearTimeout(loopTimer);
        loopTimer = null;
      }
      isRunning = false;
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.06);
      }
      return;
    }

    if (!ensureContext()) return;
    masterGain.gain.setTargetAtTime(wrath ? 0.115 : 0.095, ctx.currentTime, 0.14);

    if (!isRunning) {
      isRunning = true;
      tick();
    }
  }

  function setCustomAudio(type, url) {
    if (type === "ambient" || type === "wrath") {
      customUrls[type] = url;
      sync();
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
