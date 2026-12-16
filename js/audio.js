const AudioSystem = (() => {
  let ctx = null;
  let masterGain = null;
  let delayNode = null;
  let delayFeedback = null;
  let delayWet = null;
  let isRunning = false;
  let loopTimer = null;
  let step = 0;

  const customUrls = {
    ambient: null,
    wrath: null
  };

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.11;

      delayNode = ctx.createDelay(1.2);
      delayNode.delayTime.value = 0.36;

      delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.2;

      delayWet = ctx.createGain();
      delayWet.gain.value = 0.22;

      const delayLowpass = ctx.createBiquadFilter();
      delayLowpass.type = "lowpass";
      delayLowpass.frequency.value = 1400;

      masterGain.connect(ctx.destination);
      masterGain.connect(delayNode);
      delayNode.connect(delayLowpass);
      delayLowpass.connect(delayWet);
      delayWet.connect(ctx.destination);

      delayLowpass.connect(delayFeedback);
      delayFeedback.connect(delayNode);
    }

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  // نبض ناعم عند اقتراب الحقيقة
  function playTruthPulse(intensity = 1) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const clamped = Math.max(0.5, Math.min(1.4, intensity));

    [0, 0.16].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      const baseFreq = idx === 0 ? 64 : 52;
      osc.frequency.setValueAtTime(baseFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(29, now + offset + 0.18);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(160, now + offset);

      const peak = (idx === 0 ? 0.095 : 0.055) * clamped;
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(peak, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(now + offset);
      osc.stop(now + offset + 0.22);
    });
  }

  // همهمة أنثوية ناعمة وواضحة ومسموعة
  function playSoftHum(freq, duration = 1.65, peak = 0.135, wrath = false) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();

    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();

    const formantLow = ctx.createBiquadFilter();
    const formantHigh = ctx.createBiquadFilter();
    const mouthLowpass = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.linearRampToValueAtTime(freq * (wrath ? 0.96 : 0.985), now + duration);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(wrath ? 0.24 : 0.18, now);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(wrath ? 5.2 : 4.2, now);
    vibratoGain.gain.setValueAtTime(wrath ? 3.4 : 2.2, now);

    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    vibratoGain.connect(overtone.frequency);

    // رنين واضح للهمهمة بدون قسوة أو صفير
    formantLow.type = "bandpass";
    formantLow.frequency.setValueAtTime(wrath ? 860 : 780, now);
    formantLow.frequency.linearRampToValueAtTime(wrath ? 1050 : 920, now + duration * 0.6);
    formantLow.Q.setValueAtTime(2.2, now);

    formantHigh.type = "peaking";
    formantHigh.frequency.setValueAtTime(wrath ? 1680 : 1540, now);
    formantHigh.gain.setValueAtTime(5.5, now);
    formantHigh.Q.setValueAtTime(1.8, now);

    mouthLowpass.type = "lowpass";
    mouthLowpass.frequency.setValueAtTime(wrath ? 2100 : 1850, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.24);
    env.gain.setValueAtTime(peak * 0.88, now + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(formantLow);
    overtone.connect(overtoneGain);
    overtoneGain.connect(formantLow);

    formantLow.connect(formantHigh);
    formantHigh.connect(mouthLowpass);
    mouthLowpass.connect(env);
    env.connect(masterGain);

    osc.start(now);
    overtone.start(now);
    vibrato.start(now);

    const stopAt = now + duration + 0.08;
    osc.stop(stopAt);
    overtone.stop(stopAt);
    vibrato.stop(stopAt);
  }

  // نفَس خفيف جدًا
  function playSoftBreath(duration = 0.4, peak = 0.022) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.15;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(820, now);
    filter.Q.setValueAtTime(1.5, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + duration * 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    noise.start(now);
    noise.stop(now + duration + 0.04);
  }

  // نغمة بيانو ناعمة ودافئة
  function playPianoNote(freq, duration = 1.9, velocity = 0.085) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const hammerFilter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.12, now);

    hammerFilter.type = "lowpass";
    hammerFilter.frequency.setValueAtTime(freq * 3.4, now);
    hammerFilter.frequency.exponentialRampToValueAtTime(Math.max(220, freq * 1.15), now + 0.35);
    hammerFilter.frequency.exponentialRampToValueAtTime(Math.max(170, freq * 0.8), now + duration);
    hammerFilter.Q.setValueAtTime(0.9, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.4, now + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(hammerFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(hammerFilter);
    hammerFilter.connect(gain);
    gain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.08);
    osc2.stop(now + duration + 0.08);
  }

  function playBassPiano(freq, duration = 2.3, velocity = 0.055) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(300, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  function playCue(type = "choice") {
    if (!ensureContext()) return;
    if (typeof GameState !== "undefined" && !GameState.audioOn) return;

    if (type === "truth") {
      playTruthPulse(1.1);
      playSoftHum(392.0, 0.95, 0.11, false);
    } else if (type === "wrath") {
      playPianoNote(220.0, 0.85, 0.08);
      setTimeout(() => playSoftHum(349.23, 0.95, 0.12, true), 140);
    } else {
      playPianoNote(329.63, 0.85, 0.065);
    }
  }

  function tick() {
    if (!isRunning || !ctx) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);

    const calmPiano = [440.00, 392.00, 329.63, 293.66, 329.63, 392.00, 349.23, 329.63];
    const wrathPiano = [440.00, 415.30, 349.23, 329.63, 311.13, 293.66, 261.63, 246.94];
    const pianoNotes = wrath ? wrathPiano : calmPiano;

    // طبقة همهمة مسموعة بوضوح وناعمة
    const calmHum = [329.63, 369.99, 392.00, 369.99, 349.23, 329.63];
    const wrathHum = [349.23, 392.00, 415.30, 392.00, 369.99, 329.63];
    const humNotes = wrath ? wrathHum : calmHum;

    const pFreq = pianoNotes[step % pianoNotes.length];
    playPianoNote(pFreq, wrath ? 1.6 : 1.95, wrath ? 0.095 : 0.08);

    if (step % 4 === 0) {
      playBassPiano(110.0, 2.3, 0.055);
    } else if (step % 4 === 2) {
      playBassPiano(wrath ? 103.83 : 146.83, 2.1, 0.048);
    }

    // الهمهمة تظهر بشكل أوضح وأقرب في النصف الثاني من كل جملة
    if (step % 2 === 1) {
      const hFreq = humNotes[Math.floor(step / 2) % humNotes.length];
      playSoftHum(hFreq, wrath ? 1.55 : 1.8, wrath ? 0.145 : 0.125, wrath);
      if (step % 4 === 3) {
        playSoftBreath(0.35, wrath ? 0.024 : 0.018);
      }
    }

    if (tension >= 55 && step % 2 === 0) {
      const proximity = (tension - 50) / 50;
      playTruthPulse(0.7 + proximity * 0.5);
    }

    step += 1;
    const nextDelay = wrath ? 760 : 920;
    loopTimer = setTimeout(tick, nextDelay);
  }

  function unlock() {
    if (!ensureContext()) return;
    if (!isRunning) {
      isRunning = true;
      step = 0;
      tick();
    }
  }

  function sync() {
    const enabled = Boolean(typeof GameState === "undefined" || GameState.audioOn);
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
    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    masterGain.gain.setTargetAtTime(wrath ? 0.125 : 0.105, ctx.currentTime, 0.14);

    if (!isRunning) {
      isRunning = true;
      tick();
    }
  }

  function setCustomAudio(type, url) {
    if (type === "ambient" || type === "wrath") {
      customUrls[type] = url;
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
