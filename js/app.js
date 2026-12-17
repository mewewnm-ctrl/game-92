const GameState = {
  index: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  answered: false,
  lang: "ar",
  answers: []
};

function safeCall(obj, method, ...args) {
  try {
    if (obj && typeof obj[method] === "function") {
      return obj[method](...args);
    }
  } catch (_) {}
  return undefined;
}

function unlockAudioSafely() {
  try {
    if (typeof AudioSystem !== "undefined" && AudioSystem) {
      if (typeof AudioSystem.unlock === "function") {
        AudioSystem.unlock();
      }
      if (typeof AudioSystem.resume === "function") {
        AudioSystem.resume();
      }
      if (typeof AudioSystem.play === "function") {
        AudioSystem.play();
      }
    }
  } catch (_) {}
}

function getAllChapters() {
  if (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0) {
    return CHAPTERS;
  }
  if (Array.isArray(window.CHAPTERS) && window.CHAPTERS.length > 0) {
    return window.CHAPTERS;
  }
  return [];
}

function getLocalizedText(obj, keyBase) {
  if (!obj) return "";
  const lang = GameState.lang || "ar";
  if (lang === "ar") {
    return obj[`${keyBase}_ar`] || obj[`${keyBase}Ar`] || obj[keyBase] || "";
  }
  return obj[`${keyBase}_en`] || obj[`${keyBase}En`] || obj[keyBase] || "";
}

function applyDocumentDirection() {
  const isAr = (GameState.lang || "ar") === "ar";
  document.documentElement.lang = isAr ? "ar" : "en";
  document.documentElement.dir = isAr ? "rtl" : "ltr";

  const langBtn = document.getElementById("langToggleBtn");
  if (langBtn) {
    langBtn.textContent = isAr ? "EN: ENGLISH" : "AR: العربية";
  }
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add("active");
  }
}

function updateHearts() {
  const t = Number(GameState.tension) || 0;
  const heartsText = t >= 85 ? "♥" : t >= 55 ? "♥ ♥" : "♥ ♥ ♥";
  document.querySelectorAll(".hearts-row").forEach((el) => {
    el.textContent = heartsText;
  });
}

function renderHUD() {
  const t = Math.max(0, Math.min(100, Number(GameState.tension) || 0));
  const bpm = Math.max(55, Math.min(190, Number(GameState.bpm) || 78));
  const isWrath = Boolean(GameState.wrath || t >= 70);
  const isAr = (GameState.lang || "ar") === "ar";

  const tensionChip = document.getElementById("tensionChip");
  const pulseChip = document.getElementById("pulseChip");
  const audioStateChip = document.getElementById("audioStateChip");
  const startTensionLabel = document.getElementById("startTensionLabel");
  const tensionBar = document.getElementById("tensionBar");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");

  if (tensionChip) tensionChip.textContent = `TENSION: ${t}%`;
  if (pulseChip) pulseChip.textContent = `PULSE: ${bpm} BPM`;
  if (audioStateChip) audioStateChip.textContent = isWrath ? "AUDIO: WRATH" : "AUDIO: AMBIENT";
  if (startTensionLabel) startTensionLabel.textContent = `${t}%`;
  if (tensionBar) tensionBar.style.width = `${t}%`;

  if (footerMode) {
    if (isAr) {
      footerMode.textContent = isWrath ? "الحالة: احتدام وغضب" : "الحالة: هدوء حذر";
    } else {
      footerMode.textContent = isWrath ? "STATE: WRATH" : "STATE: CAUTIOUS CALM";
    }
  }

  if (footerScore) {
    footerScore.textContent = `SCORE: ${GameState.score}`;
  }

  updateHearts();

  if (typeof Atmosphere !== "undefined") {
    safeCall(Atmosphere, "setTension", t);
    safeCall(Atmosphere, "setWrath", isWrath);
  }
  if (typeof AudioSystem !== "undefined") {
    safeCall(AudioSystem, "setMode", isWrath ? "wrath" : "ambient");
  }
}

function buildForecastText(ch) {
  const isAr = (GameState.lang || "ar") === "ar";
  if (typeof DreadSystem !== "undefined") {
    const dreadLine =
      safeCall(DreadSystem, "getForecast", ch, GameState) ||
      safeCall(DreadSystem, "buildForecast", ch, GameState) ||
      safeCall(DreadSystem, "predict", ch, GameState);
    if (typeof dreadLine === "string" && dreadLine.trim()) {
      return dreadLine;
    }
  }
  return isAr
    ? "اختر بدقة؛ فكل كلمة هنا محسوبة عليك ولا تمر مرور الكرام."
    : "Choose carefully; every word here counts against you.";
}

function setSlipBanner(text) {
  const banner = document.getElementById("slipBanner");
  if (!banner) return;
  if (text && text.trim()) {
    banner.textContent = text.trim();
    banner.classList.add("visible");
  } else {
    banner.textContent = "";
    banner.classList.remove("visible");
  }
}

function renderScene() {
  const chapters = getAllChapters();
  if (!chapters.length) return;

  if (GameState.index >= chapters.length) {
    showEndScreen();
    return;
  }

  GameState.answered = false;
  const ch = chapters[GameState.index];
  const padded = String(GameState.index + 1).padStart(2, "0");
  const totalPadded = String(chapters.length).padStart(2, "0");
  const isAr = (GameState.lang || "ar") === "ar";

  const eyebrowEl = document.getElementById("chapterEyebrow");
  const titleEl = document.getElementById("sceneTitle");
  const promptEl = document.getElementById("scenePrompt");
  const choicesList = document.getElementById("choicesList");
  const verdictBox = document.getElementById("verdictBox");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");

  if (eyebrowEl) eyebrowEl.textContent = `SCENE ${padded} / ${totalPadded}`;
  if (titleEl) titleEl.textContent = getLocalizedText(ch, "title") || `SCENE ${padded}`;
  if (promptEl) promptEl.textContent = getLocalizedText(ch, "prompt") || "";

  setSlipBanner("");

  if (nextBtn) {
    nextBtn.style.display = "none";
    nextBtn.textContent = isAr ? "المشهد التالي" : "NEXT SCENE";
  }

  if (restartBtn) {
    restartBtn.textContent = isAr ? "إعادة البدء" : "RESTART";
  }

  if (verdictBox) {
    verdictBox.classList.remove("alert");
    verdictBox.textContent = buildForecastText(ch);
  }

  if (choicesList) {
    choicesList.innerHTML = "";
    const choices = Array.isArray(ch.choices) ? ch.choices : [];

    choices.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-item";

      const ico = document.createElement("span");
      ico.className = "ico";
      ico.setAttribute("aria-hidden", "true");
      ico.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>`;

      const labelSpan = document.createElement("span");
      labelSpan.textContent = getLocalizedText(choice, "label") || `Option ${idx + 1}`;

      btn.appendChild(ico);
      btn.appendChild(labelSpan);
      btn.addEventListener("click", () => {
        unlockAudioSafely();
        selectAnswer(idx, btn);
      });
      choicesList.appendChild(btn);
    });
  }

  if (typeof Translate !== "undefined") {
    safeCall(Translate, "applyScene", ch, GameState.lang);
  }

  renderHUD();

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "onSceneEnter");
  }
}

function selectAnswer(idx, btn) {
  if (GameState.answered) return;
  GameState.answered = true;
  unlockAudioSafely();

  const chapters = getAllChapters();
  const ch = chapters[GameState.index] || {};
  const choices = Array.isArray(ch.choices) ? ch.choices : [];
  const chosen = choices[idx] || {};
  const isCorrect = Boolean(chosen.isCorrect);
  const isAr = (GameState.lang || "ar") === "ar";

  document.querySelectorAll("#choicesList .choice-item").forEach((b) => {
    b.disabled = true;
  });

  const prevAnswer = GameState.answers.length > 0 ? GameState.answers[GameState.answers.length - 1] : null;
  const entry = {
    chapterIndex: GameState.index,
    choiceIndex: idx,
    label: getLocalizedText(chosen, "label") || chosen.label || "",
    isCorrect,
    archetype: chosen.archetype || (isCorrect ? "truth" : "evade")
  };
  GameState.answers.push(entry);

  const hasContradiction = Boolean(
    prevAnswer &&
    prevAnswer.archetype &&
    entry.archetype &&
    prevAnswer.archetype !== entry.archetype &&
    !isCorrect
  );

  if (isCorrect) {
    GameState.score += 1;
    GameState.tension = Math.max(0, GameState.tension - 6);
    GameState.bpm = Math.max(68, GameState.bpm - 4);
    if (btn) btn.classList.add("is-correct");
  } else {
    GameState.tension = Math.min(100, GameState.tension + 14);
    GameState.bpm = Math.min(168, GameState.bpm + 12);
    if (GameState.tension >= 70) GameState.wrath = true;
    if (btn) btn.classList.add("is-wrong");

    document.body.classList.remove("reaction-hit");
    void document.body.offsetWidth;
    document.body.classList.add("reaction-hit");
    window.setTimeout(() => document.body.classList.remove("reaction-hit"), 280);

    if (typeof Atmosphere !== "undefined") {
      safeCall(Atmosphere, "shake", document.getElementById("storyCard"), 220);
    }
  }

  if (typeof MirrorSystem !== "undefined") {
    safeCall(MirrorSystem, "recordChoice", entry);
    safeCall(MirrorSystem, "record", entry);
  }

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "handleAnswer", {
      chapterIndex: GameState.index,
      idx,
      isCorrect,
      archetype: entry.archetype
    });
  }

  if (hasContradiction || (!isCorrect && GameState.tension >= 35)) {
    setSlipBanner("YOUR MASK JUST SLIPPED");
  } else {
    setSlipBanner("");
  }

  const verdictBox = document.getElementById("verdictBox");
  if (verdictBox) {
    let builtVerdict = "";
    if (typeof Verdicts !== "undefined") {
      builtVerdict =
        safeCall(Verdicts, "build", ch, chosen, GameState) ||
        safeCall(Verdicts, "getVerdict", ch, chosen, GameState) ||
        "";
    }

    let mirrorLine = "";
    if (typeof MirrorSystem !== "undefined") {
      mirrorLine =
        safeCall(MirrorSystem, "getReaction", entry, GameState) ||
        safeCall(MirrorSystem, "buildReaction", entry, GameState) ||
        "";
    }

    const fallback = isAr
      ? (isCorrect
          ? "انظر كيف ينكشف قناع اللامبالاة حين يكشف طموحك للانتباه الإقرار بالضعف لا يجعلك ضعيفاً، بل يفضح رقة جلدك."
          : "تبريرك السريع يفضح توترك؛ كل محاولة لإثبات القوة تزيد من وضوح ارتباكك.")
      : (isCorrect
          ? "See how the mask of indifference cracks when your hunger for attention shows."
          : "Your quick defense betrays your tension; every effort to look strong exposes your slip.");

    const finalVerdict = [builtVerdict, mirrorLine].filter(Boolean).join("\n\n") || fallback;
    verdictBox.textContent = finalVerdict;
    verdictBox.classList.toggle("alert", !isCorrect);
  }

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.style.display = "inline-flex";
    nextBtn.style.justifyContent = "center";
  }

  renderHUD();
}

function goToNextScene() {
  unlockAudioSafely();
  const chapters = getAllChapters();
  GameState.index += 1;
  if (GameState.index >= chapters.length) {
    showEndScreen();
  } else {
    renderScene();
  }
}

function showEndScreen() {
  const chapters = getAllChapters();
  const total = chapters.length || 10;
  const score = GameState.score;
  const isAr = (GameState.lang || "ar") === "ar";
  const expulsionPct = Math.max(0, Math.min(100, Math.round(((total - score) / total) * 100)));

  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  const expulsionValue = document.getElementById("expulsionValue");
  const expulsionBar = document.getElementById("expulsionBar");
  const expulsionTaunt = document.getElementById("expulsionTaunt");

  if (endTitle) {
    endTitle.textContent = isAr
      ? (score >= Math.ceil(total * 0.6) ? "92 بالكاد رفعت صوتها أمامك" : "92 سمعت كل شرخ في دفاعك")
      : (score >= Math.ceil(total * 0.6) ? "92 BARELY HAD TO RAISE HER VOICE" : "92 HEARD EVERY CRACK IN YOUR GUARD");
  }

  if (endSummary) {
    endSummary.textContent = isAr
      ? `النتيجة: ${score}/${total} — التوتر: ${GameState.tension}% — النبض: ${GameState.bpm} BPM.`
      : `Score: ${score}/${total} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }

  if (expulsionValue) {
    expulsionValue.textContent = expulsionPct >= 50
      ? `${expulsionPct}% — EXPELLED`
      : `${expulsionPct}% — CONTAINED`;
  }

  if (expulsionBar) {
    expulsionBar.style.width = `${expulsionPct}%`;
  }

  if (expulsionTaunt) {
    expulsionTaunt.textContent = expulsionPct >= 50
      ? (isAr
          ? "طُردت. كل هذه الثقة المصطنعة وفي النهاية انتهى بك الأمر مطروحاً كالنفاية. اخرج."
          : "EXPELLED. ALL THAT FAKE CONFIDENCE AND YOU STILL ENDED UP THROWN OUT LIKE TRASH. GET OUT.")
      : (isAr
          ? "نجوت في هذه الجولة. لا تخلط بين النجاة والأمان."
          : "YOU SURVIVED THIS ROUND. DON'T MISTAKE SURVIVAL FOR SAFETY.");
  }

  showView("view-end");
  renderHUD();

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "onEndScreen", score, total);
  }
}

function resetGameState() {
  GameState.index = 0;
  GameState.score = 0;
  GameState.tension = 25;
  GameState.bpm = 78;
  GameState.wrath = false;
  GameState.answered = false;
  GameState.answers = [];
  setSlipBanner("");

  if (typeof MirrorSystem !== "undefined") {
    safeCall(MirrorSystem, "reset");
  }
  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "reset");
  }

  renderHUD();
}

function bindUIEvents() {
  const langToggleBtn = document.getElementById("langToggleBtn");
  const beginBtn = document.getElementById("beginChapterBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backEnterBtn = document.getElementById("backEnterBtn");
  const studioOpenBtn = document.getElementById("studioOpenBtn");
  const openStudioEndBtn = document.getElementById("openStudioEndBtn");
  const closeStudioBtn = document.getElementById("closeStudioBtn");
  const studioDrawer = document.getElementById("studioDrawer");
  const audioToggleBtn = document.getElementById("audioToggleBtn");

  document.addEventListener("pointerdown", unlockAudioSafely, { once: true });

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      unlockAudioSafely();
      GameState.lang = GameState.lang === "ar" ? "en" : "ar";
      applyDocumentDirection();
      const storyActive = document.getElementById("view-story")?.classList.contains("active");
      const endActive = document.getElementById("view-end")?.classList.contains("active");
      if (storyActive) {
        renderScene();
      } else if (endActive) {
        showEndScreen();
      } else {
        renderHUD();
      }
    });
  }

  if (beginBtn) {
    beginBtn.addEventListener("click", () => {
      unlockAudioSafely();
      resetGameState();
      showView("view-story");
      renderScene();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", goToNextScene);
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      unlockAudioSafely();
      resetGameState();
      renderScene();
    });
  }

  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", () => {
      unlockAudioSafely();
      resetGameState();
      showView("view-story");
      renderScene();
    });
  }

  if (backEnterBtn) {
    backEnterBtn.addEventListener("click", () => {
      resetGameState();
      showView("view-enter");
    });
  }

  if (studioOpenBtn && studioDrawer) {
    studioOpenBtn.addEventListener("click", () => {
      studioDrawer.classList.add("open");
      studioDrawer.setAttribute("aria-hidden", "false");
    });
  }

  if (openStudioEndBtn && studioDrawer) {
    openStudioEndBtn.addEventListener("click", () => {
      studioDrawer.classList.add("open");
      studioDrawer.setAttribute("aria-hidden", "false");
    });
  }

  if (closeStudioBtn && studioDrawer) {
    closeStudioBtn.addEventListener("click", () => {
      studioDrawer.classList.remove("open");
      studioDrawer.setAttribute("aria-hidden", "true");
    });
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener("click", () => {
      unlockAudioSafely();
      if (typeof AudioSystem !== "undefined" && typeof AudioSystem.toggle === "function") {
        const muted = AudioSystem.toggle();
        audioToggleBtn.textContent = muted ? "AUDIO: OFF" : "AUDIO: ON";
        return;
      }
      const isOn = audioToggleBtn.textContent.includes("ON");
      audioToggleBtn.textContent = isOn ? "AUDIO: OFF" : "AUDIO: ON";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyDocumentDirection();
  bindUIEvents();
  renderHUD();
});
