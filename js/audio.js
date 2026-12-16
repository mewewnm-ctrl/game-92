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
      masterGain.gain.value = 0.085;

      // صدى خفيف وناعم لعمق البيانو والهمهمة
      delayNode = ctx.createDelay(1.2);
      delayNode.delayTime.value = 0.36;

      delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.2;

      delayWet = ctx.createGain();
      delayWet.gain.value = 0.22;

      const delayLowpass = ctx.createBiquadFilter();
      delayLowpass.type = "lowpass";
      delayLowpass.frequency.value = 1050;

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

  // همهمة ناعمة ومكتومة
  function playSoftHum(freq, duration = 1.6, peak = 0.062, wrath = false) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();

    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();

    const nasalFilter = ctx.createBiquadFilter();
    const mouthFilter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.linearRampToValueAtTime(freq * (wrath ? 0.96 : 0.98), now + duration);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(wrath ? 0.1 : 0.07, now);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(wrath ? 4.8 : 3.6, now);
    vibratoGain.gain.setValueAtTime(wrath ? 2.2 : 1.4, now);

    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    vibratoGain.connect(overtone.frequency);

    nasalFilter.type = "bandpass";
    nasalFilter.frequency.setValueAtTime(wrath ? 520 : 420, now);
    nasalFilter.frequency.linearRampToValueAtTime(wrath ? 760 : 600, now + duration * 0.6);
    nasalFilter.Q.setValueAtTime(2.6, now);

    mouthFilter.type = "lowpass";
    mouthFilter.frequency.setValueAtTime(wrath ? 880 : 700, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.3);
    env.gain.setValueAtTime(peak * 0.85, now + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(nasalFilter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(nasalFilter);

    nasalFilter.connect(mouthFilter);
    mouthFilter.connect(env);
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
  function playSoftBreath(duration = 0.38, peak = 0.016) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.14;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(750, now);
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
  function playPianoNote(freq, duration = 1.9, velocity = 0.115) {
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
    osc2Gain.gain.setValueAtTime(0.14, now);

    hammerFilter.type = "lowpass";
    hammerFilter.frequency.setValueAtTime(freq * 3.8, now);
    hammerFilter.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.25), now + 0.35);
    hammerFilter.frequency.exponentialRampToValueAtTime(Math.max(180, freq * 0.85), now + duration);
    hammerFilter.Q.setValueAtTime(0.9, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.28);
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

  // لمسة بيانو منخفضة خفيفة
  function playBassPiano(freq, duration = 2.3, velocity = 0.065) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(320, now);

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

    if (type === "wrath") {
      playPianoNote(220.0, 0.85, 0.095);
      setTimeout(() => playPianoNote(207.65, 1.0, 0.085), 140);
    } else {
      playPianoNote(329.63, 0.85, 0.07);
    }
  }

  function tick() {
    if (!isRunning || !ctx) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);

    const calmPiano = [440.00, 392.00, 329.63, 293.66, 329.63, 392.00, 349.23, 329.63];
    const wrathPiano = [440.00, 415.30, 349.23, 329.63, 311.13, 293.66, 261.63, 246.94];
    const pianoNotes = wrath ? wrathPiano : calmPiano;

    const calmHum = [220.0, 246.94, 261.63, 246.94, 220.0, 196.0];
    const wrathHum = [233.08, 261.63, 277.18, 261.63, 220.0, 196.0];
    const humNotes = wrath ? wrathHum : calmHum;

    const pFreq = pianoNotes[step % pianoNotes.length];
    playPianoNote(pFreq, wrath ? 1.6 : 1.95, wrath ? 0.125 : 0.105);

    if (step % 4 === 0) {
      playBassPiano(110.0, 2.3, 0.068);
    } else if (step % 4 === 2) {
      playBassPiano(wrath ? 103.83 : 146.83, 2.1, 0.058);
    }

    // الهمهمة تدخل بنعومة على خطوات متباعدة حتى لا تزحم البيانو
    if (step % 2 === 1) {
      const hFreq = humNotes[Math.floor(step / 2) % humNotes.length];
      playSoftHum(hFreq, wrath ? 1.45 : 1.75, wrath ? 0.072 : 0.058, wrath);
      if (step % 4 === 3) {
        playSoftBreath(0.35, wrath ? 0.02 : 0.014);
      }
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
    masterGain.gain.setTargetAtTime(wrath ? 0.095 : 0.082, ctx.currentTime, 0.14);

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
