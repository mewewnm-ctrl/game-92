const AudioSystem = (() => {
  let ctx = null;
  let masterGain = null;
  let delayNode = null;
  let delayFeedback = null;
  let delayWetGain = null;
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
      masterGain.gain.value = 0.085;

      // صدى/تأخير خفيف جدًا لعمق المكان بدون إزعاج
      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.34;

      delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.24;

      delayWetGain = ctx.createGain();
      delayWetGain.gain.value = 0.22;

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1250;

      masterGain.connect(ctx.destination);
      masterGain.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(delayWetGain);
      delayWetGain.connect(ctx.destination);

      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  // تنفس هوائي ناعم جدًا (شهيق/زفير خفيف)
  function playSoftBreath(duration = 0.55, peak = 0.032, offsetSec = 0) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime + offsetSec;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.12;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.linearRampToValueAtTime(920, now + duration * 0.6);
    filter.Q.setValueAtTime(1.4, now);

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

  // همهمة ناعمة مع تغير تدريجي في نبرة الفم (mmm -> ooh/ahh)
  function playSoftVocalHum(freq, duration = 1.65, peak = 0.085, wrath = false) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const carrier = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();

    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();

    const formant1 = ctx.createBiquadFilter();
    const formant2 = ctx.createBiquadFilter();
    const lowpass = ctx.createBiquadFilter();
    const env = ctx.createGain();

    carrier.type = "triangle";
    carrier.frequency.setValueAtTime(freq, now);
    carrier.frequency.linearRampToValueAtTime(freq * (wrath ? 0.965 : 0.985), now + duration);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(wrath ? 0.28 : 0.2, now);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(wrath ? 5.4 : 4.4, now);
    vibratoGain.gain.setValueAtTime(wrath ? 4.2 : 2.8, now);

    vibrato.connect(vibratoGain);
    vibratoGain.connect(carrier.frequency);
    vibratoGain.connect(overtone.frequency);

    // انتقال ناعم في شكل الفم أثناء الهمهمة
    formant1.type = "bandpass";
    formant1.frequency.setValueAtTime(640, now);
    formant1.frequency.linearRampToValueAtTime(wrath ? 1050 : 880, now + duration * 0.55);
    formant1.frequency.linearRampToValueAtTime(680, now + duration);
    formant1.Q.setValueAtTime(3.2, now);

    formant2.type = "peaking";
    formant2.frequency.setValueAtTime(1280, now);
    formant2.frequency.linearRampToValueAtTime(wrath ? 1720 : 1520, now + duration * 0.6);
    formant2.gain.setValueAtTime(4.5, now);
    formant2.Q.setValueAtTime(2.2, now);

    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(wrath ? 1950 : 1680, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.26);
    env.gain.setValueAtTime(peak * 0.86, now + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    carrier.connect(formant1);
    overtone.connect(overtoneGain);
    overtoneGain.connect(formant1);

    formant1.connect(formant2);
    formant2.connect(lowpass);
    lowpass.connect(env);
    env.connect(masterGain);

    carrier.start(now);
    overtone.start(now);
    vibrato.start(now);

    const stopAt = now + duration + 0.08;
    carrier.stop(stopAt);
    overtone.stop(stopAt);
    vibrato.stop(stopAt);
  }

  // همسة/نغمة قصيرة عند التفاعل مع الخيارات أو الغضب
  function playCue(type = "choice") {
    if (!ensureContext()) return;
    if (typeof GameState !== "undefined" && !GameState.audioOn) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === "wrath") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(277.18, now);
      osc.frequency.linearRampToValueAtTime(207.65, now + 0.32);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(392.0, now);
      osc.frequency.linearRampToValueAtTime(440.0, now + 0.16);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    }

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  function tick() {
    if (!isRunning || !ctx) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);
    const gentleNotes = [329.63, 392.00, 440.00, 392.00, 349.23, 329.63];
    const wrathNotes = [349.23, 415.30, 466.16, 415.30, 369.99, 329.63];
    const notes = wrath ? wrathNotes : gentleNotes;
    const freq = notes[step % notes.length];

    if (step % 2 === 0) {
      playSoftBreath(0.45, wrath ? 0.035 : 0.024, 0);
    }

    playSoftVocalHum(freq, wrath ? 1.4 : 1.75, wrath ? 0.095 : 0.08, wrath);

    step += 1;
    const nextDelay = wrath ? 980 : 1280;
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
    masterGain.gain.setTargetAtTime(wrath ? 0.1 : 0.082, ctx.currentTime, 0.14);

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
    setCustomAudio
  };
})();
