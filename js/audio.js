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
      masterGain.gain.value = 0.1;

      delayNode = ctx.createDelay(1.5);
      delayNode.delayTime.value = 0.42;

      delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.24;

      delayWet = ctx.createGain();
      delayWet.gain.value = 0.24;

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1350;

      masterGain.connect(ctx.destination);
      masterGain.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(delayWet);
      delayWet.connect(ctx.destination);

      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
    }

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  // همهمة ناعمة ومسموعة بوضوح
  function playVocalHum(freq, duration = 1.75, peak = 0.12, wrath = false) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();

    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();

    const formant1 = ctx.createBiquadFilter();
    const formant2 = ctx.createBiquadFilter();
    const lowpass = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.linearRampToValueAtTime(freq * (wrath ? 0.965 : 0.985), now + duration);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(wrath ? 0.22 : 0.16, now);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(wrath ? 5.1 : 4.2, now);
    vibratoGain.gain.setValueAtTime(wrath ? 3.2 : 2.1, now);

    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    vibratoGain.connect(overtone.frequency);

    formant1.type = "bandpass";
    formant1.frequency.setValueAtTime(wrath ? 860 : 760, now);
    formant1.frequency.linearRampToValueAtTime(wrath ? 1020 : 890, now + duration * 0.6);
    formant1.Q.setValueAtTime(2.2, now);

    formant2.type = "peaking";
    formant2.frequency.setValueAtTime(wrath ? 1650 : 1500, now);
    formant2.gain.setValueAtTime(5.0, now);
    formant2.Q.setValueAtTime(1.8, now);

    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(wrath ? 2050 : 1800, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.25);
    env.gain.setValueAtTime(peak * 0.86, now + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(formant1);
    overtone.connect(overtoneGain);
    overtoneGain.connect(formant1);

    formant1.connect(formant2);
    formant2.connect(lowpass);
    lowpass.connect(env);
    env.connect(masterGain);

    osc.start(now);
    overtone.start(now);
    vibrato.start(now);

    const stopAt = now + duration + 0.08;
    osc.stop(stopAt);
    overtone.stop(stopAt);
    vibrato.stop(stopAt);
  }

  // نغمة بيانو درامية هادئة
  function playVideoPiano(freq, duration = 2.3, velocity = 0.095) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.14, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 3.4, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(210, freq * 1.05), now + 0.45);
    filter.frequency.exponentialRampToValueAtTime(Math.max(160, freq * 0.72), now + duration);
    filter.Q.setValueAtTime(0.85, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.015);
    env.gain.exponentialRampToValueAtTime(velocity * 0.45, now + 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.1);
    osc2.stop(now + duration + 0.1);
  }

  // وتريات حزينة بطيئة
  function playMelancholicStrings(freq, duration = 3.1, peak = 0.045) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscA.type = "sawtooth";
    oscA.frequency.setValueAtTime(freq, now);
    oscA.detune.setValueAtTime(-5, now);

    oscB.type = "triangle";
    oscB.frequency.setValueAtTime(freq, now);
    oscB.detune.setValueAtTime(5, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(540, now);
    filter.frequency.linearRampToValueAtTime(720, now + duration * 0.5);
    filter.frequency.linearRampToValueAtTime(430, now + duration);
    filter.Q.setValueAtTime(1.1, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.85);
    env.gain.setValueAtTime(peak * 0.8, now + duration * 0.7);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + duration + 0.12);
    oscB.stop(now + duration + 0.12);
  }

  // صوت نبض ناعم عند اقتراب الحقيقة
  function playTruthPulse(intensity = 1) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const clamped = Math.max(0.5, Math.min(1.4, intensity));

    [0, 0.17].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      const startFreq = idx === 0 ? 64 : 52;
      osc.frequency.setValueAtTime(startFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(29, now + offset + 0.18);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(150, now + offset);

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

  function playCue(type = "choice") {
    if (!ensureContext()) return;
    if (typeof GameState !== "undefined" && !GameState.audioOn) return;

    if (type === "truth") {
      playTruthPulse(1.1);
      playVocalHum(392.0, 1.05, 0.1, false);
    } else if (type === "wrath") {
      playVideoPiano(220.0, 1.0, 0.09);
      setTimeout(() => playVocalHum(349.23, 1.05, 0.11, true), 150);
    } else {
      playVideoPiano(329.63, 1.0, 0.075);
    }
  }

  function tick() {
    if (!isRunning || !ctx) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);

    const calmPiano = [
      293.66, 349.23, 329.63, 261.63,
      293.66, 349.23, 392.00, 329.63
    ];
    const wrathPiano = [
      293.66, 349.23, 311.13, 246.94,
      277.18, 329.63, 369.99, 293.66
    ];

    const calmHum = [329.63, 392.00, 440.00, 392.00, 349.23, 329.63];
    const wrathHum = [349.23, 415.30, 466.16, 415.30, 369.99, 329.63];

    const pPattern = wrath ? wrathPiano : calmPiano;
    const hPattern = wrath ? wrathHum : calmHum;

    const pFreq = pPattern[step % pPattern.length];
    playVideoPiano(pFreq, wrath ? 2.0 : 2.35, wrath ? 0.11 : 0.09);

    if (step % 4 === 0) {
      playMelancholicStrings(pFreq * 0.5, 3.1, wrath ? 0.055 : 0.042);
    }

    // الهمهمة تدخل بشكل واضح ومسموع بانتظام
    if (step % 2 === 1) {
      const hFreq = hPattern[Math.floor(step / 2) % hPattern.length];
      playVocalHum(hFreq, wrath ? 1.65 : 1.9, wrath ? 0.135 : 0.115, wrath);
    }

    if (tension >= 55 && step % 2 === 0) {
      const proximity = (tension - 50) / 50;
      playTruthPulse(0.7 + proximity * 0.5);
    }

    step += 1;
    const nextDelay = wrath ? 860 : 1020;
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
    masterGain.gain.setTargetAtTime(wrath ? 0.12 : 0.1, ctx.currentTime, 0.14);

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
