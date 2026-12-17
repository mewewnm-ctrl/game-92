const GameState = {
  index: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  answered: false,
  answers: []
};

function safeAtmosphere(fn) {
  try {
    if (typeof Atmosphere !== "undefined" && Atmosphere) {
      fn(Atmosphere);
    }
  } catch (_) {}
}

function getChaptersSafe() {
  if (Array.isArray(window.CHAPTERS) && window.CHAPTERS.length > 0) {
    return window.CHAPTERS;
  }
  if (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0) {
    return CHAPTERS;
  }
  return [
    {
      title: "SCENE 01",
      prompt: "She watches you before you even speak.",
      choices: [
        { label: "Hold her gaze without flinching.", isCorrect: true, archetype: "truth" },
        { label: "Look away first.", isCorrect: false, archetype: "evade" },
        { label: "Smile and play along.", isCorrect: false, archetype: "mask" },
        { label: "Deny everything.", isCorrect: false, archetype: "deny" }
      ]
    }
  ];
}

function showView(viewId) {
  const views = document.querySelectorAll(".view");
  views.forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add("active");
  }
}

function renderHUD() {
  const tensionChip = document.getElementById("tensionChip");
  const pulseChip = document.getElementById("pulseChip");
  const audioStateChip = document.getElementById("audioStateChip");
  const startTensionLabel = document.getElementById("startTensionLabel");
  const tensionBar = document.getElementById("tensionBar");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");

  const t = Math.max(0, Math.min(100, Number(GameState.tension) || 0));
  const bpm = Math.max(55, Math.min(190, Number(GameState.bpm) || 78));

  if (tensionChip) tensionChip.textContent = `TENSION: ${t}%`;
  if (pulseChip) pulseChip.textContent = `PULSE: ${bpm} BPM`;
  if (startTensionLabel) startTensionLabel.textContent = `${t}%`;
  if (tensionBar) tensionBar.style.width = `${t}%`;

  if (audioStateChip) {
    const isWrath = Boolean(GameState.wrath || t >= 70);
    audioStateChip.textContent = isWrath ? "AUDIO: WRATH" : "AUDIO: AMBIENT";
  }

  if (footerMode) {
    footerMode.textContent = GameState.wrath || t >= 70 ? "MODE: WRATH" : "MODE: CALM";
  }
  if (footerScore) {
    footerScore.textContent = `SCORE: ${GameState.score}`;
  }
}

function renderScene() {
  const chapters = getChaptersSafe();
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

  if (eyebrowEl) eyebrowEl.textContent = `SCENE ${padded} / ${totalPadded}`;
  if (titleEl) titleEl.textContent = ch.title || `SCENE ${padded}`;
  if (promptEl) promptEl.textContent = ch.prompt || "";

  if (verdictBox) {
    verdictBox.textContent = "Choose carefully. Nothing here goes unnoticed.";
    verdictBox.classList.remove("alert");
  }

  if (nextBtn) {
    nextBtn.style.display = "none";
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
      ico.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`;

      const label = document.createElement("span");
      label.textContent = choice.label || `Option ${idx + 1}`;

      btn.appendChild(ico);
      btn.appendChild(label);
      btn.addEventListener("click", () => selectAnswer(idx, btn));
      choicesList.appendChild(btn);
    });
  }

  renderHUD();

  try {
    if (typeof ExpressionEngine !== "undefined" && ExpressionEngine && typeof ExpressionEngine.onSceneEnter === "function") {
      ExpressionEngine.onSceneEnter();
    }
  } catch (_) {}
}

function selectAnswer(idx, btn) {
  if (GameState.answered) return;
  GameState.answered = true;

  const chapters = getChaptersSafe();
  const ch = chapters[GameState.index];
  const choices = Array.isArray(ch.choices) ? ch.choices : [];
  const chosen = choices[idx] || { label: "", isCorrect: false, archetype: "evade" };
  const isCorrect = Boolean(chosen.isCorrect);

  const allChoiceBtns = document.querySelectorAll("#choicesList .choice-item");
  allChoiceBtns.forEach((b) => {
    b.disabled = true;
  });

  GameState.answers.push({
    chapterIndex: GameState.index,
    choiceIndex: idx,
    label: chosen.label,
    isCorrect,
    archetype: chosen.archetype || (isCorrect ? "truth" : "evade")
  });

  if (isCorrect) {
    GameState.score += 1;
    GameState.tension = Math.max(0, GameState.tension - 6);
    GameState.bpm = Math.max(68, GameState.bpm - 4);
    if (btn) btn.classList.add("is-correct");
  } else {
    GameState.tension = Math.min(100, GameState.tension + 14);
    GameState.bpm = Math.min(168, GameState.bpm + 12);
    if (GameState.tension >= 70) {
      GameState.wrath = true;
    }
    if (btn) btn.classList.add("is-wrong");

    document.body.classList.remove("reaction-hit");
    void document.body.offsetWidth;
    document.body.classList.add("reaction-hit");
    window.setTimeout(() => {
      document.body.classList.remove("reaction-hit");
    }, 280);

    safeAtmosphere((at) => {
      if (typeof at.shake === "function") at.shake(document.getElementById("storyCard"), 260);
    });
  }

  try {
    if (typeof MirrorSystem !== "undefined" && MirrorSystem && typeof MirrorSystem.recordChoice === "function") {
      MirrorSystem.recordChoice({
        chapterIndex: GameState.index,
        idx,
        isCorrect,
        archetype: chosen.archetype || (isCorrect ? "truth" : "evade"),
        label: chosen.label
      });
    }
  } catch (_) {}

  try {
    if (typeof ExpressionEngine !== "undefined" && ExpressionEngine && typeof ExpressionEngine.handleAnswer === "function") {
      ExpressionEngine.handleAnswer({
        chapterIndex: GameState.index,
        idx,
        isCorrect,
        archetype: chosen.archetype || (isCorrect ? "truth" : "evade")
      });
    }
  } catch (_) {}

  const verdictBox = document.getElementById("verdictBox");
  if (verdictBox) {
    let verdictText = "";
    try {
      if (typeof Verdicts !== "undefined" && Verdicts && typeof Verdicts.build === "function") {
        verdictText = Verdicts.build(ch, chosen, GameState);
      }
    } catch (_) {}
    verdictBox.textContent = verdictText || (isCorrect ? "Noted." : "You slipped.");
    verdictBox.classList.toggle("alert", !isCorrect);
  }

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.style.display = "inline-flex";
  }

  renderHUD();
}

function goToNextScene() {
  const chapters = getChaptersSafe();
  GameState.index += 1;
  if (GameState.index >= chapters.length) {
    showEndScreen();
  } else {
    renderScene();
  }
}

function showEndScreen() {
  const chapters = getChaptersSafe();
  const total = chapters.length || 10;
  const score = GameState.score;

  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  const expulsionValue = document.getElementById("expulsionValue");
  const expulsionBar = document.getElementById("expulsionBar");
  const expulsionTaunt = document.getElementById("expulsionTaunt");

  const expulsionPct = Math.max(0, Math.min(100, Math.round(((total - score) / total) * 100)));

  if (endTitle) {
    endTitle.textContent = score >= Math.ceil(total * 0.6)
      ? "92 BARELY HAD TO RAISE HER VOICE"
      : "92 HEARD EVERY CRACK IN YOUR GUARD";
  }
  if (endSummary) {
    endSummary.textContent = `Score: ${score}/${total} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }
  if (expulsionValue) {
    expulsionValue.textContent = expulsionPct >= 50 ? `${expulsionPct}% — EXPELLED` : `${expulsionPct}% — CONTAINED`;
  }
  if (expulsionBar) {
    expulsionBar.style.width = `${expulsionPct}%`;
  }
  if (expulsionTaunt) {
    expulsionTaunt.textContent = expulsionPct >= 50
      ? "EXPELLED. ALL THAT FAKE CONFIDENCE AND YOU STILL ENDED UP THROWN OUT LIKE TRASH. GET OUT."
      : "YOU SURVIVED THIS ROUND. DON'T MISTAKE SURVIVAL FOR SAFETY.";
  }

  showView("view-end");
  renderHUD();

  try {
    if (typeof ExpressionEngine !== "undefined" && ExpressionEngine && typeof ExpressionEngine.onEndScreen === "function") {
      ExpressionEngine.onEndScreen(score, total);
    }
  } catch (_) {}
}

function resetGameState() {
  GameState.index = 0;
  GameState.score = 0;
  GameState.tension = 25;
  GameState.bpm = 78;
  GameState.wrath = false;
  GameState.answered = false;
  GameState.answers = [];

  try {
    if (typeof MirrorSystem !== "undefined" && MirrorSystem && typeof MirrorSystem.reset === "function") {
      MirrorSystem.reset();
    }
  } catch (_) {}

  try {
    if (typeof ExpressionEngine !== "undefined" && ExpressionEngine && typeof ExpressionEngine.reset === "function") {
      ExpressionEngine.reset();
    }
  } catch (_) {}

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

  if (beginBtn) {
    beginBtn.addEventListener("click", () => {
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
      resetGameState();
      renderScene();
    });
  }

  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", () => {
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
      try {
        if (typeof AudioSystem !== "undefined" && AudioSystem && typeof AudioSystem.toggle === "function") {
          const muted = AudioSystem.toggle();
          audioToggleBtn.textContent = muted ? "AUDIO: OFF" : "AUDIO: ON";
          return;
        }
      } catch (_) {}
      const isOn = audioToggleBtn.textContent.includes("ON");
      audioToggleBtn.textContent = isOn ? "AUDIO: OFF" : "AUDIO: ON";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  bindUIEvents();
  renderHUD();
});
