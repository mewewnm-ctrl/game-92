const AudioSystem = (() => {
  let ctx = null;
  let masterGain = null;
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
      masterGain.gain.value = 0.28;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  // نغمة وترية يابانية مظلمة (سلم هيروجي / إنسي المشؤوم)
  function playJapaneseKoto(freq, duration = 0.45, peak = 0.16, detune = 0) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);
    osc1.detune.setValueAtTime(detune, now);

    osc2.type = "sawtooth";
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc2.detune.setValueAtTime(-detune, now);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq * 2.4, now);
    filter.Q.setValueAtTime(3.2, now);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.03);
    osc2.stop(now + duration + 0.03);
  }

  // صوت نبض قلب مريب يتسارع مع التوتر والغضب
  function playHeartbeat(wrath = false) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    [0, wrath ? 0.13 : 0.17].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const startFreq = i === 0 ? (wrath ? 78 : 66) : (wrath ? 62 : 52);
      osc.frequency.setValueAtTime(startFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(28, now + offset + 0.14);

      const amp = i === 0 ? (wrath ? 0.42 : 0.28) : (wrath ? 0.28 : 0.18);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(amp, now + offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.16);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now + offset);
      osc.stop(now + offset + 0.18);
    });
  }

  // رنة حادة مزعجة بأسلوب رعب ياباني / مريم
  function playEerieHighNote(freq, duration = 0.28, peak = 0.07) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.linearRampToValueAtTime(freq * 0.97, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function tick() {
    if (!isRunning || !ctx) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const tension = Number((typeof GameState !== "undefined" && GameState.tension) || 25);

    // سلم ياباني قاتم (D, Eb, G, A, Bb, D5, Eb5)
    const normalScale = [146.83, 155.56, 196.00, 220.00, 233.08, 293.66, 311.13];
    const wrathScale = [146.83, 155.56, 207.65, 220.00, 277.18, 311.13, 415.30];
    const scale = wrath ? wrathScale : normalScale;

    const pattern = [0, 2, 1, 4, 2, 3, 6, 4];
    const noteFreq = scale[pattern[step % pattern.length]];

    playJapaneseKoto(
      noteFreq,
      wrath ? 0.34 : 0.52,
      wrath ? 0.19 : 0.14,
      wrath ? (step % 2 === 0 ? 18 : -18) : (step % 3 === 0 ? 6 : -6)
    );

    if (step % 2 === 0 || wrath) {
      playHeartbeat(wrath);
    }

    if (step % 4 === 2) {
      const highFreq = wrath ? 1174.66 : 880.0;
      playEerieHighNote(highFreq, wrath ? 0.36 : 0.25, wrath ? 0.095 : 0.055);
    }

    step += 1;

    const baseInterval = wrath ? 340 : 540;
    const tensionAdjustment = Math.floor((tension / 100) * 140);
    const nextDelay = Math.max(220, baseInterval - tensionAdjustment);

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
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      }
      return;
    }

    if (!ensureContext()) return;
    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    masterGain.gain.setTargetAtTime(wrath ? 0.36 : 0.26, ctx.currentTime, 0.08);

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
    setCustomAudio
  };
})();
