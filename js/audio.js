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
      masterGain.gain.value = 0.085;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  // همهمة ناعمة بطابع صوتي ("mmm / ooh") بدون حدة أو إزعاج
  function playSoftVocalHum(freq, duration = 1.6, peak = 0.09) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;

    // مذبذب أساسي + مذبذب توافقي خفيف لإعطاء طابع صوت بشري ناعم
    const carrier = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();

    // اهتزاز صوتي خفيف (vibrato) مثل الهمهمة الحقيقية
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();

    // فلتر يشبه رنين الصوت داخل الفم/الأنف
    const formant1 = ctx.createBiquadFilter();
    const formant2 = ctx.createBiquadFilter();
    const lowpass = ctx.createBiquadFilter();
    const env = ctx.createGain();

    carrier.type = "triangle";
    carrier.frequency.setValueAtTime(freq, now);
    carrier.frequency.linearRampToValueAtTime(freq * 0.985, now + duration);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.22, now);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(4.6, now);
    vibratoGain.gain.setValueAtTime(3.2, now);

    vibrato.connect(vibratoGain);
    vibratoGain.connect(carrier.frequency);
    vibratoGain.connect(overtone.frequency);

    formant1.type = "bandpass";
    formant1.frequency.setValueAtTime(780, now);
    formant1.Q.setValueAtTime(3.5, now);

    formant2.type = "peaking";
    formant2.frequency.setValueAtTime(1450, now);
    formant2.gain.setValueAtTime(4, now);
    formant2.Q.setValueAtTime(2.2, now);

    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(1750, now);

    // دخول وخروج ناعم جدًا بدون طقطقة
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.28);
    env.gain.setValueAtTime(peak * 0.88, now + duration * 0.65);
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

  function tick() {
    if (!isRunning || !ctx) return;

    const wrath = Boolean(typeof GameState !== "undefined" && GameState.wrath);

    // طبقات ناعمة للهمهمة (بالترددات المتوسطة/الناعمة)
    const gentleNotes = [329.63, 392.00, 440.00, 392.00, 349.23, 329.63];
    const wrathNotes = [349.23, 415.30, 466.16, 415.30, 369.99, 329.63];
    const notes = wrath ? wrathNotes : gentleNotes;

    const freq = notes[step % notes.length];
    playSoftVocalHum(freq, wrath ? 1.35 : 1.75, wrath ? 0.095 : 0.08);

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
    setCustomAudio
  };
})();
