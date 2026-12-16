const DEFAULT_CHAPTERS = [
  {
    id: 1,
    title: "PERFORMING DETACHMENT FOR AN AUDIENCE",
    prompt: "You walked in acting like nothing here can touch you, yet you checked the room the second you arrived. People who are actually unbothered don't rehearse how indifferent they look. Who are you performing for?",
    choices: [
      {
        label: "I genuinely don't care what anyone here thinks.",
        icon: "eye",
        roast: "Nobody who actually doesn't care announces it like a badge. You're starving for validation and calling it independence."
      },
      {
        label: "I'm just naturally reserved.",
        icon: "eye",
        roast: "Reserved people don't stiffen up the second they're observed. You're holding your breath hoping no one notices how easily you crack."
      },
      {
        label: "Yeah, I hate feeling overlooked or ordinary.",
        icon: "eye",
        roast: "There it is: being treated like everyone else eats you alive. You dress up hunger for attention as 'standards' and still look desperate."
      },
      {
        label: "You're making things up to get a reaction.",
        icon: "eye",
        roast: "And it worked in three seconds. You claim to be untouchable, yet one accurate sentence already has you defensive."
      }
    ],
    answer: 2,
    rightLine: "Look how cheap that pride sounds out loud: you want eyes on you while pretending you're above everyone in the room.",
    wrongLine: "Trying to look cold while flinching at the first accurate observation is embarrassing. Your posture is louder than your spine."
  }
];

const GameState = {
  index: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  audioOn: true,
  answered: false,
  chapters: []
};

function safeAudio(fn) {
  try {
    if (typeof AudioSystem !== "undefined" && AudioSystem) {
      fn(AudioSystem);
    }
  } catch (_) {}
}

function safeAtmosphere(fn) {
  try {
    if (typeof AtmosphereSystem !== "undefined" && AtmosphereSystem) {
      fn(AtmosphereSystem);
    }
  } catch (_) {}
}

function safeDread(fn) {
  try {
    if (typeof DreadSystem !== "undefined" && DreadSystem) {
      fn(DreadSystem);
    }
  } catch (_) {}
}

function safeMirror(fn, fallback) {
  try {
    if (typeof MirrorSystem !== "undefined" && MirrorSystem) {
      return fn(MirrorSystem);
    }
  } catch (_) {}
  return fallback;
}

function safeTranslate(fn, fallback) {
  try {
    if (typeof TranslationSystem !== "undefined" && TranslationSystem) {
      return fn(TranslationSystem);
    }
  } catch (_) {}
  return fallback;
}

function safeVerdict(fn, fallback) {
  try {
    if (typeof VerdictSystem !== "undefined" && VerdictSystem) {
      return fn(VerdictSystem);
    }
  } catch (_) {}
  return fallback;
}

const EYE_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z"/><circle cx="12" cy="12" r="3"/></svg>';

function getIconSvg() {
  return EYE_ICON_SVG;
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.remove("active");
    el.style.display = "";
  });
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add("active");
    target.style.display = "block";
  }
}

function renderHUD() {
  const tensionChip = document.getElementById("tensionChip");
  const pulseChip = document.getElementById("pulseChip");
  const audioStateChip = document.getElementById("audioStateChip");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const startTensionLabel = document.getElementById("startTensionLabel");
  const tensionBar = document.getElementById("tensionBar");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");

  const enterSub = document.querySelector(".enter-sub");
  const enterHint = document.querySelector(".enter-hint");
  const startLead = document.querySelector("#view-start .lead");
  const beginChapterBtn = document.getElementById("beginChapterBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backEnterBtn = document.getElementById("backEnterBtn");
  const openStudioEndBtn = document.getElementById("openStudioEndBtn");
  const endTitle = document.getElementById("endTitle");
  const expulsionLabel = document.querySelector(".expulsion-meter .meter-head span:first-child");
  const sessionClosed = document.querySelector("#view-end .eyebrow");

  if (tensionChip) {
    tensionChip.textContent = `TENSION: ${GameState.tension}%`;
    tensionChip.classList.toggle("alert", GameState.tension >= 55 || GameState.wrath);
  }
  if (pulseChip) {
    pulseChip.textContent = `PULSE: ${GameState.bpm} BPM`;
    pulseChip.classList.toggle("alert", GameState.bpm >= 115 || GameState.wrath);
  }
  if (audioStateChip) {
    audioStateChip.textContent = GameState.wrath ? "AUDIO: WRATH" : "AUDIO: AMBIENT";
    audioStateChip.classList.toggle("alert", GameState.wrath);
  }
  if (audioToggleBtn) {
    audioToggleBtn.textContent = GameState.audioOn ? "AUDIO: ON" : "AUDIO: OFF";
  }
  if (langToggleBtn) {
    langToggleBtn.textContent = safeTranslate((tr) => tr.t("langBtn"), "العربية");
  }
  if (startTensionLabel) {
    startTensionLabel.textContent = `${GameState.tension}%`;
  }
  if (tensionBar) {
    tensionBar.style.width = `${GameState.tension}%`;
    tensionBar.classList.toggle("alert", GameState.tension >= 55 || GameState.wrath);
  }
  if (footerMode) {
    footerMode.textContent = GameState.wrath
      ? safeTranslate((tr) => tr.t("modeWrath"), "MODE: WRATH")
      : safeTranslate((tr) => tr.t("modeCalm"), "MODE: CALM");
  }
  if (footerScore) {
    footerScore.textContent = `SCORE: ${GameState.score}`;
  }

  if (enterSub) {
    enterSub.textContent = safeTranslate((tr) => tr.t("enterSub"), enterSub.textContent);
  }
  if (enterHint) {
    enterHint.textContent = safeTranslate((tr) => tr.t("enterHint"), enterHint.textContent);
  }
  if (startLead) {
    startLead.textContent = safeTranslate((tr) => tr.t("startLead"), startLead.textContent);
  }
  if (beginChapterBtn) {
    const labelSpan = beginChapterBtn.querySelector("span:last-child");
    if (labelSpan) {
      labelSpan.textContent = safeTranslate((tr) => tr.t("beginChapter"), labelSpan.textContent);
    }
  }
  if (nextBtn) {
    nextBtn.textContent = safeTranslate((tr) => tr.t("nextBtn"), nextBtn.textContent);
  }
  if (restartBtn) {
    restartBtn.textContent = safeTranslate((tr) => tr.t("restartBtn"), restartBtn.textContent);
  }
  if (playAgainBtn) {
    playAgainBtn.textContent = safeTranslate((tr) => tr.t("playAgainBtn"), playAgainBtn.textContent);
  }
  if (backEnterBtn) {
    backEnterBtn.textContent = safeTranslate((tr) => tr.t("backEnterBtn"), backEnterBtn.textContent);
  }
  if (openStudioEndBtn) {
    openStudioEndBtn.textContent = safeTranslate((tr) => tr.t("openStudioEndBtn"), openStudioEndBtn.textContent);
  }
  if (endTitle) {
    endTitle.textContent = safeTranslate((tr) => tr.t("endTitle"), endTitle.textContent);
  }
  if (expulsionLabel) {
    expulsionLabel.textContent = safeTranslate((tr) => tr.t("expulsionLabel"), expulsionLabel.textContent);
  }
  if (sessionClosed) {
    sessionClosed.textContent = safeTranslate((tr) => tr.t("sessionClosed"), sessionClosed.textContent);
  }

  safeDread((d) => d.syncState && d.syncState(GameState));
}

function renderScene() {
  const chapters = GameState.chapters;
  const rawCh = chapters[GameState.index];
  if (!rawCh) {
    showEndScreen();
    return;
  }

  const ch = safeTranslate((tr) => tr.localizeChapter(rawCh), rawCh);
  GameState.answered = false;

  const eyebrow = document.getElementById("chapterEyebrow");
  const titleEl = document.getElementById("sceneTitle");
  const promptEl = document.getElementById("scenePrompt");
  const choicesList = document.getElementById("choicesList");
  const verdictBox = document.getElementById("verdictBox");
  const nextBtn = document.getElementById("nextBtn");

  const curNum = String(GameState.index + 1).padStart(2, "0");
  const totNum = String(chapters.length).padStart(2, "0");
  if (eyebrow) eyebrow.textContent = `SCENE ${curNum} / ${totNum}`;
  if (titleEl) titleEl.textContent = ch.title;
  if (promptEl) promptEl.textContent = ch.prompt;

  if (verdictBox) {
    verdictBox.className = "verdict-box";
    verdictBox.style.whiteSpace = "pre-line";
    verdictBox.textContent = safeTranslate(
      (tr) => tr.t("verdictDefault"),
      "Choose carefully. Nothing here goes unnoticed."
    );
  }

  if (nextBtn) {
    nextBtn.style.display = "none";
  }

  if (choicesList) {
    choicesList.innerHTML = "";
    ch.choices.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-item";
      btn.innerHTML = `<span class="ico">${getIconSvg()}</span><span>${choice.label}</span>`;
      btn.addEventListener("click", () => selectAnswer(idx, btn));
      choicesList.appendChild(btn);
    });
  }

  renderHUD();
}

function selectAnswer(idx, btn) {
  if (GameState.answered) return;
  GameState.answered = true;

  const rawCh = GameState.chapters[GameState.index];
  const ch = safeTranslate((tr) => tr.localizeChapter(rawCh), rawCh);
  const chosenItem = ch && Array.isArray(ch.choices) ? ch.choices[idx] : null;
  const allButtons = document.querySelectorAll("#choicesList .choice-item");
  allButtons.forEach((b) => {
    b.disabled = true;
  });

  if (btn) {
    btn.classList.add("is-selected");
  }

  const isCorrect = idx === ch.answer;
  const verdictBox = document.getElementById("verdictBox");
  const storyCard = document.getElementById("storyCard");
  const nextBtn = document.getElementById("nextBtn");

  const fallbackWrong =
    (chosenItem && chosenItem.roast) ||
    ch.wrongLine ||
    "Trying to act cool while getting rattled by a single line is embarrassing.";
  const fallbackRight =
    ch.rightLine ||
    "Owning it doesn't make you untouchable—it just shows how thin your skin is.";

  const line = safeVerdict(
    (v) => {
      if (!isCorrect && chosenItem && chosenItem.roast) {
        return chosenItem.roast;
      }
      return v.getAnswerVerdict(ch, isCorrect);
    },
    isCorrect ? fallbackRight : fallbackWrong
  );

  const mirrorNote = safeMirror(
    (m) => m.recordChoice(ch.id || GameState.index + 1, idx, isCorrect),
    ""
  );
  const finalLine = mirrorNote ? `${line}\n\n${mirrorNote}` : line;

  if (isCorrect) {
    GameState.score += 1;
    GameState.tension = Math.min(100, GameState.tension + 15);
    GameState.bpm = Math.min(168, GameState.bpm + 14);
    if (verdictBox) {
      verdictBox.className = "verdict-box sweet";
      verdictBox.style.whiteSpace = "pre-line";
      verdictBox.textContent = finalLine;
    }
    safeAtmosphere((at) => at.spawnHearts && at.spawnHearts(6));
    safeAudio((a) => a.playCue && a.playCue("truth"));
  } else {
    GameState.wrath = true;
    GameState.tension = Math.min(100, GameState.tension + 28);
    GameState.bpm = Math.min(168, GameState.bpm + 26);
    if (verdictBox) {
      verdictBox.className = "verdict-box alert";
      verdictBox.style.whiteSpace = "pre-line";
      verdictBox.textContent = finalLine;
    }
    safeAtmosphere((at) => {
      at.greyFlash && at.greyFlash(280);
      at.shake && at.shake(storyCard);
    });
    safeDread((d) => d.triggerWhisper && d.triggerWhisper("YOUR MASK JUST SLIPPED."));
    safeAudio((a) => a.playCue && a.playCue("wrath"));
  }

  if (nextBtn) {
    nextBtn.style.display = "inline-flex";
  }

  renderHUD();
  safeAudio((a) => a.sync && a.sync());
}

function renderExpulsionVerdict() {
  const bar = document.getElementById("expulsionBar");
  const val = document.getElementById("expulsionValue");
  const taunt = document.getElementById("expulsionTaunt");
  const total = GameState.chapters.length || 10;
  const score = Number(GameState.score || 0);

  const baseVerdict = safeVerdict(
    (v) => v.calculateExpulsion(score, total),
    {
      percentage: 100,
      label: "100% — EXPELLED",
      taunt: "100% EXPELLED. ZERO SELF-AWARENESS, ALL EGO, AND EVERY SINGLE EXCUSE FELL APART ON CONTACT. GET OUT."
    }
  );

  const verdict = safeTranslate(
    (tr) => tr.localizeExpulsion(baseVerdict, score, total),
    baseVerdict
  );

  const exposeLine = safeMirror((m) => m.getSessionExpose(score, total), "");

  if (bar) {
    bar.style.width = `${verdict.percentage}%`;
    bar.classList.add("alert");
  }
  if (val) {
    val.textContent = verdict.label;
  }
  if (taunt) {
    taunt.className = "verdict-box alert expulsion-taunt-big";
    taunt.style.whiteSpace = "pre-line";
    taunt.textContent = exposeLine ? `${verdict.taunt}\n\n${exposeLine}` : verdict.taunt;
  }
}

function showEndScreen() {
  const total = GameState.chapters.length || 10;
  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  const endCard = document.getElementById("endCard");

  if (endTitle) {
    endTitle.textContent = safeTranslate(
      (tr) => tr.t("endTitle"),
      "92 HEARD EVERY CRACK IN YOUR GUARD"
    );
  }
  if (endSummary) {
    endSummary.textContent = `Score: ${GameState.score}/${total} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }

  renderExpulsionVerdict();
  showView("view-end");
  safeAtmosphere((at) => at.shake && at.shake(endCard));
  safeAudio((a) => a.playCue && a.playCue("wrath"));
}

function resetChapterState() {
  GameState.index = 0;
  GameState.score = 0;
  GameState.tension = 25;
  GameState.bpm = 78;
  GameState.wrath = false;
  GameState.answered = false;
  safeMirror((m) => m.reset && m.reset());
  renderHUD();
  safeAudio((a) => a.sync && a.sync());
}

function resolveAvatarSource() {
  const candidates = [
    "assets:avatar.JPG",
    "./assets:avatar.JPG",
    "assets/avatar.JPG",
    "assets/avatar.jpg",
    "assets/avatar.png",
    "./avatar.JPG",
    "./avatar.jpg",
    "./avatar.png"
  ];
  const imgs = ["startAvatarImg", "storyAvatarImg", "endAvatarImg"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!imgs.length) return;

  function tryIndex(i) {
    if (i >= candidates.length) {
      imgs.forEach((img) => {
        img.style.display = "none";
      });
      return;
    }
    const url = candidates[i];
    const probe = new Image();
    probe.onload = () => {
      imgs.forEach((img) => {
        img.src = url;
        img.style.display = "block";
      });
    };
    probe.onerror = () => tryIndex(i + 1);
    probe.src = url;
  }

  tryIndex(0);
}

function loadRepoAssets() {
  resolveAvatarSource();

  ["./song.mp3", "./assets/hum.mp3", "./hum.mp3", "./assets/ambient.mp3", "./ambient.mp3"].forEach((url) => {
    fetch(url, { method: "HEAD" })
      .then((r) => {
        if (r.ok) safeAudio((a) => a.setCustomAudio && a.setCustomAudio("ambient", url));
      })
      .catch(() => {});
  });

  ["./song.mp3", "./assets/wrath.mp3", "./wrath.mp3"].forEach((url) => {
    fetch(url, { method: "HEAD" })
      .then((r) => {
        if (r.ok) safeAudio((a) => a.setCustomAudio && a.setCustomAudio("wrath", url));
      })
      .catch(() => {});
  });
}

function handleLanguageToggle() {
  safeTranslate((tr) => tr.toggleLang());
  renderHUD();

  const activeView = document.querySelector(".view.active");
  if (activeView && activeView.id === "view-story" && GameState.chapters.length) {
    renderScene();
  } else if (activeView && activeView.id === "view-end") {
    showEndScreen();
  }
}

function bindEvents() {
  const beginChapterBtn = document.getElementById("beginChapterBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backEnterBtn = document.getElementById("backEnterBtn");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const pulseChip = document.getElementById("pulseChip");

  const studioDrawer = document.getElementById("studioDrawer");
  const studioOpenBtn = document.getElementById("studioOpenBtn");
  const openStudioEndBtn = document.getElementById("openStudioEndBtn");
  const closeStudioBtn = document.getElementById("closeStudioBtn");
  const saveStudioBtn = document.getElementById("saveStudioBtn");
  const resetStudioBtn = document.getElementById("resetStudioBtn");
  const ambientAudioInput = document.getElementById("ambientAudioInput");
  const wrathAudioInput = document.getElementById("wrathAudioInput");
  const chaptersJsonInput = document.getElementById("chaptersJsonInput");

  if (beginChapterBtn) {
    beginChapterBtn.addEventListener("click", () => {
      safeAudio((a) => a.unlock && a.unlock());
      safeAudio((a) => a.playCue && a.playCue("choice"));
      resetChapterState();
      renderScene();
      showView("view-story");
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      safeAudio((a) => a.playCue && a.playCue("choice"));
      GameState.index += 1;
      if (GameState.index >= GameState.chapters.length) {
        showEndScreen();
      } else {
        renderScene();
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      safeAudio((a) => a.playCue && a.playCue("choice"));
      resetChapterState();
      renderScene();
    });
  }

  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", () => {
      safeAudio((a) => a.playCue && a.playCue("choice"));
      resetChapterState();
      renderScene();
      showView("view-story");
    });
  }

  if (backEnterBtn) {
    backEnterBtn.addEventListener("click", () => {
      resetChapterState();
      showView("view-enter");
    });
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener("click", () => {
      GameState.audioOn = !GameState.audioOn;
      renderHUD();
      safeAudio((a) => {
        if (GameState.audioOn && a.unlock) a.unlock();
        if (a.sync) a.sync();
      });
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", handleLanguageToggle);
  }

  if (pulseChip) {
    pulseChip.addEventListener("click", () => {
      safeAudio((a) => a.pulseNow && a.pulseNow());
    });
  }

  const openStudio = () => {
    if (chaptersJsonInput) {
      chaptersJsonInput.value = JSON.stringify(GameState.chapters, null, 2);
    }
    if (studioDrawer) {
      studioDrawer.classList.add("open");
      studioDrawer.setAttribute("aria-hidden", "false");
    }
  };

  const closeStudio = () => {
    if (studioDrawer) {
      studioDrawer.classList.remove("open");
      studioDrawer.setAttribute("aria-hidden", "true");
    }
  };

  if (studioOpenBtn) studioOpenBtn.addEventListener("click", openStudio);
  if (openStudioEndBtn) openStudioEndBtn.addEventListener("click", openStudio);
  if (closeStudioBtn) closeStudioBtn.addEventListener("click", closeStudio);

  if (saveStudioBtn) {
    saveStudioBtn.addEventListener("click", () => {
      const amb = ambientAudioInput && ambientAudioInput.value.trim();
      const wrt = wrathAudioInput && wrathAudioInput.value.trim();
      if (amb) safeAudio((a) => a.setCustomAudio && a.setCustomAudio("ambient", amb));
      if (wrt) safeAudio((a) => a.setCustomAudio && a.setCustomAudio("wrath", wrt));

      if (chaptersJsonInput && chaptersJsonInput.value.trim()) {
        try {
          const parsed = JSON.parse(chaptersJsonInput.value);
          if (Array.isArray(parsed) && parsed.length > 0) {
            GameState.chapters = parsed;
            resetChapterState();
            renderScene();
          }
        } catch (_) {}
      }
      closeStudio();
    });
  }

  if (resetStudioBtn) {
    resetStudioBtn.addEventListener("click", () => {
      const base = (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0)
        ? CHAPTERS
        : DEFAULT_CHAPTERS;
      GameState.chapters = JSON.parse(JSON.stringify(base));
      if (chaptersJsonInput) {
        chaptersJsonInput.value = JSON.stringify(GameState.chapters, null, 2);
      }
      if (ambientAudioInput) ambientAudioInput.value = "";
      if (wrathAudioInput) wrathAudioInput.value = "";
      resetChapterState();
      renderScene();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  safeTranslate((tr) => tr.initLang());
  const baseChapters = (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0)
    ? CHAPTERS
    : DEFAULT_CHAPTERS;
  GameState.chapters = JSON.parse(JSON.stringify(baseChapters));
  bindEvents();
  renderHUD();
  loadRepoAssets();
});
