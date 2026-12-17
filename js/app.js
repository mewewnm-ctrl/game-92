const GameState = {
  index: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  answered: false,
  lang: "en",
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
      if (typeof AudioSystem.unlock === "function") AudioSystem.unlock();
      if (typeof AudioSystem.resume === "function") AudioSystem.resume();
      if (typeof AudioSystem.play === "function") AudioSystem.play();
    }
  } catch (_) {}
}

function getChaptersList() {
  if (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0) {
    return CHAPTERS;
  }
  if (Array.isArray(window.CHAPTERS) && window.CHAPTERS.length > 0) {
    return window.CHAPTERS;
  }
  return [];
}

function getTextByLang(item, field) {
  if (!item) return "";
  if (GameState.lang === "ar") {
    return item[`${field}_ar`] || item[`${field}Ar`] || item[field] || "";
  }
  return item[`${field}_en`] || item[`${field}En`] || item[field] || "";
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const el = document.getElementById(viewId);
  if (el) el.classList.add("active");
}

function spawnReactionHearts(count = 10) {
  const container = document.getElementById("yandereHearts");
  if (!container) return;

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = i % 2 === 0 ? "♥" : "♡";
    heart.style.left = `${Math.round(Math.random() * 92 + 4)}%`;
    heart.style.bottom = `${Math.round(Math.random() * 25 + 5)}%`;
    heart.style.fontSize = `${Math.round(Math.random() * 12 + 12)}px`;
    heart.style.animationDuration = `${(Math.random() * 1.4 + 1.8).toFixed(2)}s`;
    container.appendChild(heart);

    window.setTimeout(() => {
      heart.remove();
    }, 3200);
  }
}

function triggerSensoryHit(isSevere = false) {
  document.body.classList.remove("reaction-hit");
  void document.body.offsetWidth;
  document.body.classList.add("reaction-hit");
  window.setTimeout(() => {
    document.body.classList.remove("reaction-hit");
  }, 340);

  const smear = document.getElementById("bloodSmear");
  if (smear) {
    smear.classList.remove("active");
    void smear.offsetWidth;
    smear.classList.add("active");
    window.setTimeout(() => {
      smear.classList.remove("active");
    }, isSevere ? 900 : 550);
  }

  spawnReactionHearts(isSevere ? 16 : 9);

  if (typeof Atmosphere !== "undefined") {
    safeCall(Atmosphere, "shake", document.getElementById("storyCard"), 240);
    safeCall(Atmosphere, "pulseTension", GameState.tension);
  }
}

function updateHeartsRow() {
  const t = Number(GameState.tension) || 0;
  const hearts = t >= 85 ? "♥" : t >= 55 ? "♥ ♥" : "♥ ♥ ♥";
  document.querySelectorAll(".hearts-row").forEach((row) => {
    row.textContent = hearts;
  });
}

function renderHUD() {
  const t = Math.max(0, Math.min(100, Number(GameState.tension) || 0));
  const bpm = Math.max(55, Math.min(195, Number(GameState.bpm) || 78));
  const isWrath = Boolean(GameState.wrath || t >= 70);

  const tensionChip = document.getElementById("tensionChip");
  const pulseChip = document.getElementById("pulseChip");
  const audioStateChip = document.getElementById("audioStateChip");
  const startTensionLabel = document.getElementById("startTensionLabel");
  const tensionBar = document.getElementById("tensionBar");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");

  if (tensionChip) tensionChip.textContent = `TENSION: ${t}%`;
  if (pulseChip) pulseChip.textContent = `PULSE: ${bpm} BPM`;
  if (audioStateChip) audioStateChip.textContent = isWrath ? "AUDIO: HUM WRATH" : "AUDIO: AMBIENT";
  if (startTensionLabel) startTensionLabel.textContent = `${t}%`;
  if (tensionBar) tensionBar.style.width = `${t}%`;
  if (footerMode) footerMode.textContent = isWrath ? "STATE: WRATH" : "STATE: CALM";
  if (footerScore) footerScore.textContent = `SCORE: ${GameState.score}`;

  updateHeartsRow();

  if (typeof Atmosphere !== "undefined") {
    safeCall(Atmosphere, "setTension", t);
    safeCall(Atmosphere, "setWrath", isWrath);
  }
  if (typeof AudioSystem !== "undefined") {
    safeCall(AudioSystem, "setMode", isWrath ? "wrath" : "ambient");
  }
}

function renderScene() {
  const chapters = getChaptersList();
  if (!chapters.length) return;

  if (GameState.index >= chapters.length) {
    showEndScreen();
    return;
  }

  GameState.answered = false;
  const ch = chapters[GameState.index];
  const padded = String(GameState.index + 1).padStart(2, "0");
  const totalPadded = String(chapters.length).padStart(2, "0");

  const eyebrowEl = document.getElementById("chapterEyebrow");
  const titleEl = document.getElementById("sceneTitle");
  const promptEl = document.getElementById("scenePrompt");
  const choicesList = document.getElementById("choicesList");
  const verdictBox = document.getElementById("verdictBox");
  const nextBtn = document.getElementById("nextBtn");

  const chapterHeading = getTextByLang(ch, "chapter") || getTextByLang(ch, "eyebrow") || `CHAPTER ${padded}`;
  const sceneTitleText = getTextByLang(ch, "title") || `// SCENE ${padded}`;
  const scenePromptText = getTextByLang(ch, "prompt") || "";

  if (eyebrowEl) eyebrowEl.textContent = `CHAPTER ${padded} // ${chapterHeading}`;
  if (titleEl) titleEl.textContent = sceneTitleText;
  if (promptEl) promptEl.textContent = scenePromptText;

  if (verdictBox) {
    verdictBox.classList.remove("alert");
    const forecast =
      (typeof DreadSystem !== "undefined" &&
        (safeCall(DreadSystem, "getForecast", ch, GameState) ||
          safeCall(DreadSystem, "buildForecast", ch, GameState))) ||
      "Choose carefully. Every answer exposes what you try to hide.";
    verdictBox.textContent = forecast;
  }

  if (nextBtn) {
    nextBtn.style.display = "none";
    nextBtn.textContent = "NEXT CHAPTER";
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

      const labelEl = document.createElement("span");
      labelEl.textContent = getTextByLang(choice, "label") || `Option ${idx + 1}`;

      btn.appendChild(ico);
      btn.appendChild(labelEl);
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

  const chapters = getChaptersList();
  const ch = chapters[GameState.index] || {};
  const choices = Array.isArray(ch.choices) ? ch.choices : [];
  const chosen = choices[idx] || {};
  const isCorrect = Boolean(chosen.isCorrect);

  document.querySelectorAll("#choicesList .choice-item").forEach((b) => {
    b.disabled = true;
  });

  const record = {
    chapterIndex: GameState.index,
    choiceIndex: idx,
    label: getTextByLang(chosen, "label") || chosen.label || "",
    isCorrect,
    archetype: chosen.archetype || (isCorrect ? "truth" : "evade")
  };
  GameState.answers.push(record);

  if (isCorrect) {
    GameState.score += 1;
    GameState.tension = Math.min(100, GameState.tension + 5);
    GameState.bpm = Math.min(185, GameState.bpm + 6);
    if (btn) btn.classList.add("is-correct");
    triggerSensoryHit(false);
  } else {
    GameState.tension = Math.min(100, GameState.tension + 15);
    GameState.bpm = Math.min(190, GameState.bpm + 16);
    if (GameState.tension >= 70) GameState.wrath = true;
    if (btn) btn.classList.add("is-wrong");
    triggerSensoryHit(true);
  }

  if (typeof MirrorSystem !== "undefined") {
    safeCall(MirrorSystem, "recordChoice", record);
    safeCall(MirrorSystem, "record", record);
  }

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "handleAnswer", {
      chapterIndex: GameState.index,
      idx,
      isCorrect,
      archetype: record.archetype
    });
  }

  const verdictBox = document.getElementById("verdictBox");
  if (verdictBox) {
    const verdict =
      (typeof Verdicts !== "undefined" &&
        (safeCall(Verdicts, "build", ch, chosen, GameState) ||
          safeCall(Verdicts, "getVerdict", ch, chosen, GameState))) ||
      "";
    const mirror =
      (typeof MirrorSystem !== "undefined" &&
        (safeCall(MirrorSystem, "getReaction", record, GameState) ||
          safeCall(MirrorSystem, "buildReaction", record, GameState))) ||
      "";

    const fallback = isCorrect
      ? "Hit a nerve, didn't it? At least you admitted the knife is real."
      : "PATHETIC LIE. You aren't alone in that dark—it's breathing in sync with your fear and waiting for you to break.";

    verdictBox.textContent = [verdict, mirror].filter(Boolean).join("\n\n") || fallback;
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
  const chapters = getChaptersList();
  GameState.index += 1;
  if (GameState.index >= chapters.length) {
    showEndScreen();
  } else {
    renderScene();
  }
}

function showEndScreen() {
  const chapters = getChaptersList();
  const total = chapters.length || 10;
  const score = GameState.score;
  const expulsionPct = Math.max(0, Math.min(100, Math.round(((total - score) / total) * 100)));

  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  const expulsionValue = document.getElementById("expulsionValue");
  const expulsionBar = document.getElementById("expulsionBar");
  const expulsionTaunt = document.getElementById("expulsionTaunt");

  if (endTitle) {
    endTitle.textContent =
      score >= Math.ceil(total * 0.6)
        ? "92 BARELY HAD TO RAISE HER VOICE"
        : "92 HEARD EVERY CRACK IN YOUR GUARD";
  }
  if (endSummary) {
    endSummary.textContent = `Score: ${score}/${total} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }
  if (expulsionValue) {
    expulsionValue.textContent =
      expulsionPct >= 50 ? `${expulsionPct}% — EXPELLED` : `${expulsionPct}% — CONTAINED`;
  }
  if (expulsionBar) {
    expulsionBar.style.width = `${expulsionPct}%`;
  }
  if (expulsionTaunt) {
    expulsionTaunt.textContent =
      expulsionPct >= 50
        ? "EXPELLED. ALL THAT FAKE CONFIDENCE AND YOU STILL ENDED UP THROWN OUT LIKE TRASH. GET OUT."
        : "YOU SURVIVED THIS ROUND. DON'T MISTAKE SURVIVAL FOR SAFETY.";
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

  if (typeof MirrorSystem !== "undefined") safeCall(MirrorSystem, "reset");
  if (typeof ExpressionEngine !== "undefined") safeCall(ExpressionEngine, "reset");

  renderHUD();
}

function bindUIEvents() {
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
  const langToggleBtn = document.getElementById("langToggleBtn");

  document.addEventListener("pointerdown", unlockAudioSafely, { once: true });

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

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      unlockAudioSafely();
      GameState.lang = GameState.lang === "en" ? "ar" : "en";
      document.documentElement.lang = GameState.lang;
      document.documentElement.dir = GameState.lang === "ar" ? "rtl" : "ltr";
      langToggleBtn.textContent = GameState.lang === "en" ? "العربية" : "ENGLISH";
      if (document.getElementById("view-story")?.classList.contains("active")) {
        renderScene();
      } else if (document.getElementById("view-end")?.classList.contains("active")) {
        showEndScreen();
      } else {
        renderHUD();
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  bindUIEvents();
  renderHUD();
});
