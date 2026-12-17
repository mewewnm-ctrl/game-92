const GameState = {
  chapterIndex: 0,
  sceneIndex: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  lang: "en",
  choiceMadeInScene: false,
  lastChoice: null,
  lastIsCorrect: null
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

function getUIText(key) {
  if (typeof Translate !== "undefined" && typeof Translate.ui === "function") {
    return Translate.ui(key, GameState.lang);
  }
  return "";
}

function getObjField(obj, key) {
  if (!obj) return "";
  if (typeof Translate !== "undefined" && typeof Translate.field === "function") {
    return Translate.field(obj, key, GameState.lang);
  }
  return GameState.lang === "ar" ? (obj[`${key}_ar`] || obj[key] || "") : (obj[`${key}_en`] || obj[key] || "");
}

function applyLangDirection() {
  const isAr = GameState.lang === "ar";
  document.documentElement.lang = isAr ? "ar" : "en";
  document.documentElement.dir = isAr ? "rtl" : "ltr";

  if (typeof Translate !== "undefined" && typeof Translate.applyDirection === "function") {
    Translate.applyDirection(GameState.lang);
  } else {
    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) langBtn.textContent = isAr ? "ENGLISH" : "العربية";
  }
}

function updateDreadAtmosphere(tension, isWrath) {
  const normalized = Math.max(0, Math.min(100, tension)) / 100;
  const opacity = (0.15 + normalized * 0.42).toFixed(2);
  const pulseSec = (2.6 - normalized * 1.45).toFixed(2);

  document.documentElement.style.setProperty("--dread-opacity", opacity);
  document.documentElement.style.setProperty("--pulse-speed", `${pulseSec}s`);
  document.body.classList.toggle("state-wrath", isWrath);
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const el = document.getElementById(viewId);
  if (el) el.classList.add("active");
}

function spawnPinkSoftHearts(count = 7) {
  const container = document.getElementById("yandereHearts");
  if (!container) return;

  for (let i = 0; i < count; i += 1) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.classList.add("pink-heart-svg");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
    );
    svg.appendChild(path);

    const sizePx = Math.round(Math.random() * 8 + 16);
    const durSec = (Math.random() * 0.9 + 2.0).toFixed(2);
    const driftX = `${Math.round((Math.random() - 0.5) * 32)}px`;

    svg.style.left = `${Math.round(Math.random() * 80 + 10)}%`;
    svg.style.bottom = `${Math.round(Math.random() * 18 + 8)}%`;
    svg.style.setProperty("--size", `${sizePx}px`);
    svg.style.setProperty("--dur", `${durSec}s`);
    svg.style.setProperty("--drift-x", driftX);

    container.appendChild(svg);
    window.setTimeout(() => svg.remove(), 3100);
  }
}

function triggerSensoryHit(isWrong = false) {
  const card = document.getElementById("storyCard");

  if (isWrong) {
    const smear = document.getElementById("bloodSmear");
    if (smear) {
      smear.classList.remove("active");
      void smear.offsetWidth;
      smear.classList.add("active");
      window.setTimeout(() => smear.classList.remove("active"), 1550);
    }

    if (card) {
      card.classList.remove("dread-shake");
      void card.offsetWidth;
      card.classList.add("dread-shake");
      window.setTimeout(() => card.classList.remove("dread-shake"), 300);
    }

    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      try { navigator.vibrate([45, 50, 75]); } catch (_) {}
    }
  } else {
    spawnPinkSoftHearts(7);
  }

  if (typeof Atmosphere !== "undefined") {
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

  updateDreadAtmosphere(t, isWrath);

  const tensionChip = document.getElementById("tensionChip");
  const pulseChip = document.getElementById("pulseChip");
  const audioStateChip = document.getElementById("audioStateChip");
  const startTensionLabel = document.getElementById("startTensionLabel");
  const tensionBar = document.getElementById("tensionBar");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");
  const restartBtn = document.getElementById("restartBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (tensionChip) tensionChip.textContent = `TENSION: ${t}%`;
  if (pulseChip) pulseChip.textContent = `PULSE: ${bpm} BPM`;
  if (audioStateChip) audioStateChip.textContent = isWrath ? "AUDIO: HUM WRATH" : "AUDIO: AMBIENT";
  if (startTensionLabel) startTensionLabel.textContent = `${t}%`;
  if (tensionBar) tensionBar.style.width = `${t}%`;
  if (footerMode) {
    footerMode.textContent = isWrath
      ? (getUIText("stateWrath") || "STATE: WRATH")
      : (getUIText("stateCalm") || "STATE: CALM");
  }
  if (footerScore) footerScore.textContent = `SCORE: ${GameState.score}`;
  if (restartBtn) restartBtn.textContent = getUIText("restart") || "RESTART";

  if (nextBtn) {
    const chapters = getChaptersList();
    const ch = chapters[GameState.chapterIndex];
    const scenes = ch && Array.isArray(ch.scenes) ? ch.scenes : [];
    const atEndOfChapter = GameState.sceneIndex >= scenes.length - 1;
    nextBtn.textContent = atEndOfChapter
      ? (getUIText("nextChapter") || "NEXT CHAPTER")
      : (getUIText("nextScene") || "CONTINUE");
  }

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

  if (GameState.chapterIndex >= chapters.length) {
    showEndScreen();
    return;
  }

  const ch = chapters[GameState.chapterIndex];
  const scenes = Array.isArray(ch.scenes) ? ch.scenes : [];

  if (GameState.sceneIndex >= scenes.length) {
    GameState.chapterIndex += 1;
    GameState.sceneIndex = 0;
    renderScene();
    return;
  }

  const sceneItem = scenes[GameState.sceneIndex];
  GameState.choiceMadeInScene = false;
  GameState.lastChoice = null;
  GameState.lastIsCorrect = null;

  if (typeof Translate !== "undefined" && typeof Translate.applyChapterHeader === "function") {
    Translate.applyChapterHeader(ch, GameState.chapterIndex, chapters.length, GameState.lang);
  }

  if (typeof Translate !== "undefined" && typeof Translate.applySceneItem === "function") {
    Translate.applySceneItem(sceneItem, GameState.lang);
  } else {
    const promptEl = document.getElementById("scenePrompt");
    if (promptEl && sceneItem) {
      promptEl.textContent =
        sceneItem.type === "choice"
          ? getObjField(sceneItem, "prompt")
          : getObjField(sceneItem, "text");
    }
  }

  const verdictBox = document.getElementById("verdictBox");
  const choicesList = document.getElementById("choicesList");
  const nextBtn = document.getElementById("nextBtn");

  if (verdictBox) {
    verdictBox.classList.remove("alert");
    verdictBox.textContent = getUIText("defaultVerdict");
  }

  if (choicesList) {
    choicesList.innerHTML = "";
  }

  if (sceneItem && sceneItem.type === "choice" && Array.isArray(sceneItem.choices)) {
    if (nextBtn) nextBtn.style.display = "none";

    if (choicesList) {
      sceneItem.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-item";

        const ico = document.createElement("span");
        ico.className = "ico";
        ico.setAttribute("aria-hidden", "true");
        ico.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>`;

        const labelEl = document.createElement("span");
        labelEl.textContent = getObjField(choice, "text") || `Option ${idx + 1}`;

        btn.appendChild(ico);
        btn.appendChild(labelEl);
        btn.addEventListener("click", () => {
          unlockAudioSafely();
          selectSceneChoice(choice, btn);
        });
        choicesList.appendChild(btn);
      });
    }
  } else {
    if (nextBtn) {
      nextBtn.style.display = "inline-flex";
      nextBtn.style.justifyContent = "center";
    }
  }

  renderHUD();

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "onSceneEnter");
  }
}

function selectSceneChoice(choice, btn) {
  unlockAudioSafely();
  if (!choice) return;

  const isCorrect = Boolean(choice.isCorrect);
  const firstTime = !GameState.choiceMadeInScene;

  GameState.choiceMadeInScene = true;
  GameState.lastChoice = choice;
  GameState.lastIsCorrect = isCorrect;

  document.querySelectorAll("#choicesList .choice-item").forEach((b) => {
    b.classList.remove("is-correct", "is-wrong", "is-dimmed");
    if (b !== btn) b.classList.add("is-dimmed");
  });

  if (isCorrect) {
    if (firstTime) GameState.score += 1;
    GameState.tension = Math.max(10, Math.min(100, GameState.tension - 3));
    GameState.bpm = Math.max(68, Math.min(185, GameState.bpm - 3));
    if (GameState.tension < 70) GameState.wrath = false;
    if (btn) btn.classList.add("is-correct");
    triggerSensoryHit(false);
  } else {
    GameState.tension = Math.min(100, GameState.tension + 15);
    GameState.bpm = Math.min(190, GameState.bpm + 16);
    if (GameState.tension >= 70) GameState.wrath = true;
    if (btn) btn.classList.add("is-wrong");
    triggerSensoryHit(true);
  }

  const verdictBox = document.getElementById("verdictBox");
  if (verdictBox) {
    verdictBox.textContent = getObjField(choice, "response");
    verdictBox.classList.toggle("alert", !isCorrect);
  }

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.style.display = "inline-flex";
    nextBtn.style.justifyContent = "center";
  }

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "handleAnswer", {
      chapterIndex: GameState.chapterIndex,
      sceneIndex: GameState.sceneIndex,
      isCorrect,
      archetype: choice.archetype || (isCorrect ? "truth" : "evade")
    });
  }

  renderHUD();
}

function advanceScene() {
  unlockAudioSafely();
  const chapters = getChaptersList();
  if (!chapters.length) return;

  const ch = chapters[GameState.chapterIndex];
  const scenes = ch && Array.isArray(ch.scenes) ? ch.scenes : [];

  const card = document.getElementById("storyCard");
  const stepForward = () => {
    if (GameState.sceneIndex + 1 < scenes.length) {
      GameState.sceneIndex += 1;
      renderScene();
    } else if (GameState.chapterIndex + 1 < chapters.length) {
      GameState.chapterIndex += 1;
      GameState.sceneIndex = 0;
      renderScene();
    } else {
      showEndScreen();
    }
  };

  if (card) {
    card.classList.add("scene-transitioning");
    window.setTimeout(() => {
      stepForward();
      card.classList.remove("scene-transitioning");
    }, 180);
  } else {
    stepForward();
  }
}

function showEndScreen() {
  const chapters = getChaptersList();
  const totalChapters = chapters.length || 10;
  const isAr = GameState.lang === "ar";

  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  const expulsionValue = document.getElementById("expulsionValue");
  const expulsionBar = document.getElementById("expulsionBar");
  const expulsionTaunt = document.getElementById("expulsionTaunt");

  const expelled = GameState.score < Math.ceil(totalChapters * 0.5);
  const pct = expelled ? 100 : Math.max(25, Math.min(85, 100 - GameState.score * 8));

  if (endTitle) {
    endTitle.textContent = expelled
      ? (getUIText("endTitleLow") || "92 HEARD EVERY CRACK IN YOUR GUARD")
      : (getUIText("endTitleHigh") || "92 BARELY HAD TO RAISE HER VOICE");
  }

  if (endSummary) {
    endSummary.textContent = isAr
      ? `الفصول: ${totalChapters}/${totalChapters} — النقاط: ${GameState.score} — التوتر: ${GameState.tension}% — النبض: ${GameState.bpm} BPM.`
      : `Chapters: ${totalChapters}/${totalChapters} — Score: ${GameState.score} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }

  if (expulsionValue) {
    expulsionValue.textContent = expelled ? `${pct}% — EXPELLED` : `${pct}% — CONTAINED`;
  }

  if (expulsionBar) {
    expulsionBar.style.width = `${pct}%`;
  }

  if (expulsionTaunt) {
    expulsionTaunt.textContent = expelled
      ? getUIText("endExpelled")
      : getUIText("endContained");
  }

  showView("view-end");
  renderHUD();

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "onEndScreen", GameState.score, totalChapters);
  }
}

function resetGameState() {
  GameState.chapterIndex = 0;
  GameState.sceneIndex = 0;
  GameState.score = 0;
  GameState.tension = 25;
  GameState.bpm = 78;
  GameState.wrath = false;
  GameState.choiceMadeInScene = false;
  GameState.lastChoice = null;
  GameState.lastIsCorrect = null;

  if (typeof ExpressionEngine !== "undefined") safeCall(ExpressionEngine, "reset");
  renderHUD();
}

function refreshActiveLanguage() {
  applyLangDirection();

  const storyActive = document.getElementById("view-story")?.classList.contains("active");
  const endActive = document.getElementById("view-end")?.classList.contains("active");

  if (storyActive) {
    const chapters = getChaptersList();
    const ch = chapters[GameState.chapterIndex];
    const scenes = ch && Array.isArray(ch.scenes) ? ch.scenes : [];
    const sceneItem = scenes[GameState.sceneIndex];

    if (ch && typeof Translate !== "undefined" && typeof Translate.applyChapterHeader === "function") {
      Translate.applyChapterHeader(ch, GameState.chapterIndex, chapters.length, GameState.lang);
    }

    if (sceneItem && typeof Translate !== "undefined" && typeof Translate.applySceneItem === "function") {
      Translate.applySceneItem(sceneItem, GameState.lang);
    }

    if (sceneItem && sceneItem.type === "choice" && Array.isArray(sceneItem.choices)) {
      const choiceSpans = document.querySelectorAll("#choicesList .choice-item span:last-child");
      choiceSpans.forEach((span, idx) => {
        if (sceneItem.choices[idx]) {
          span.textContent = getObjField(sceneItem.choices[idx], "text");
        }
      });
    }

    const verdictBox = document.getElementById("verdictBox");
    if (verdictBox) {
      verdictBox.textContent =
        GameState.choiceMadeInScene && GameState.lastChoice
          ? getObjField(GameState.lastChoice, "response")
          : getUIText("defaultVerdict");
    }

    renderHUD();
  } else if (endActive) {
    showEndScreen();
  } else {
    renderHUD();
  }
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
    nextBtn.addEventListener("click", advanceScene);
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
      refreshActiveLanguage();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLangDirection();
  bindUIEvents();
  renderHUD();
});
