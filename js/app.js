const STUDIO_STORAGE_KEY = "game92_studio_config_v1";

const DEFAULT_CHAPTERS = [
  {
    id: 1,
    title: "BIG EGO, FRAGILE NERVES",
    prompt: "You act so composed and untouchable on the surface, yet one sharp remark and your whole posture tightens. Why do you try so hard to look unbothered when it's obvious you're keeping score?",
    choices: [
      {
        label: "Nothing gets under my skin that easily.",
        icon: "eye",
        roast: "Funny how 'nothing gets under my skin' is always said by someone whose jaw just locked up. You feel every single jab."
      },
      {
        label: "I just don't waste energy reacting.",
        icon: "eye",
        roast: "You don't 'save energy'—you freeze because you don't want anyone to see how rattled you actually got."
      },
      {
        label: "Yeah, it stings more than I let on.",
        icon: "eye",
        roast: "Finally dropped the tough act. It stings—and you hate that anyone can tell."
      },
      {
        label: "You're just trying to get a rise out of me.",
        icon: "eye",
        roast: "And look at the rise I got. Easier than expected."
      }
    ],
    answer: 2,
    rightLine: "Look how quick that 'unbothered' crown slips once you admit it actually got to you.",
    wrongLine: "Pretending you don't feel the sting while clearly fuming is pathetic. Your poker face is a joke."
  }
];

function cloneChapters(list) {
  return JSON.parse(JSON.stringify(list));
}

function getBaseChapters() {
  if (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0) {
    return cloneChapters(CHAPTERS);
  }
  return cloneChapters(DEFAULT_CHAPTERS);
}

const GameState = {
  index: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  answered: false,
  chapters: getBaseChapters(),
  audioOverride: {
    ambient: "",
    wrath: ""
  }
};

function safeAtmosphere(fn) {
  try {
    if (typeof AtmosphereSystem !== "undefined" && AtmosphereSystem) {
      fn(AtmosphereSystem);
    }
  } catch (_) {}
}

function safeVerdict(fn, fallback) {
  try {
    if (typeof VerdictSystem !== "undefined" && VerdictSystem) {
      return fn(VerdictSystem);
    }
  } catch (_) {}
  return fallback;
}

function safeAudio(fn) {
  try {
    if (typeof AudioSystem !== "undefined" && AudioSystem) {
      fn(AudioSystem);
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

function safeExpression(fn, fallback) {
  try {
    if (typeof ExpressionEngine !== "undefined" && ExpressionEngine) {
      return fn(ExpressionEngine);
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

function resolveAvatarSource() {
  const candidates = ["assets:avatar.JPG", "assets/avatar.JPG", "./avatar.JPG", "./assets:avatar.JPG"];
  const imgs = Array.from(document.querySelectorAll("img[id$='AvatarImg']"));
  if (!imgs.length) return;

  const probe = new Image();
  let idx = 0;

  function tryNext() {
    if (idx >= candidates.length) return;
    const src = candidates[idx++];
    probe.onload = () => {
      imgs.forEach((img) => {
        if (!img.getAttribute("src") || img.dataset.fb === "1") {
          img.src = src;
        }
      });
    };
    probe.onerror = tryNext;
    probe.src = src;
  }

  tryNext();
}

function getIconSvg(iconName) {
  if (iconName === "heart") {
    return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  }
  if (iconName === "bolt") {
    return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>';
  }
  if (iconName === "skull") {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="7"/><path d="M9 17v4h6v-4"/><circle cx="9.5" cy="10" r="1.2" fill="currentColor"/><circle cx="14.5" cy="10" r="1.2" fill="currentColor"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>';
}

function applyLocalizedStaticUI() {
  const langBtn = document.getElementById("langToggleBtn");
  if (langBtn) langBtn.textContent = safeTranslate((t) => t.t("langBtn"), "العربية");

  const enterSub = document.querySelector(".enter-sub");
  if (enterSub) enterSub.textContent = safeTranslate((t) => t.t("enterSub"), "WELCOME, STRANGER... ALREADY PLAYING TO LOSE?");

  const enterHint = document.querySelector(".enter-hint");
  if (enterHint) enterHint.textContent = safeTranslate((t) => t.t("enterHint"), "Tap ENTER if you think you can handle it");

  const startLead = document.querySelector("#view-start .lead");
  if (startLead) startLead.textContent = safeTranslate((t) => t.t("startLead"), "Ten questions stand between you and the end of this chapter. Every answer leaves a trace.");

  const beginBtnLabel = document.querySelector("#beginChapterBtn span:last-child");
  if (beginBtnLabel) beginBtnLabel.textContent = safeTranslate((t) => t.t("beginChapter"), "Begin Chapter");

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) nextBtn.textContent = safeTranslate((t) => t.t("nextBtn"), "CONTINUE");

  const restartBtn = document.getElementById("restartBtn");
  if (restartBtn) restartBtn.textContent = safeTranslate((t) => t.t("restartBtn"), "RESTART");

  const playAgainBtn = document.getElementById("playAgainBtn");
  if (playAgainBtn) playAgainBtn.textContent = safeTranslate((t) => t.t("playAgainBtn"), "PLAY CHAPTERS AGAIN");

  const backEnterBtn = document.getElementById("backEnterBtn");
  if (backEnterBtn) backEnterBtn.textContent = safeTranslate((t) => t.t("backEnterBtn"), "BACK TO ENTER");

  const openStudioEndBtn = document.getElementById("openStudioEndBtn");
  if (openStudioEndBtn) openStudioEndBtn.textContent = safeTranslate((t) => t.t("openStudioEndBtn"), "EDIT IN STUDIO");

  const endTitle = document.getElementById("endTitle");
  if (endTitle) endTitle.textContent = safeTranslate((t) => t.t("endTitle"), "92 HEARD EVERY CRACK IN YOUR GUARD");

  const expulsionLabel = document.querySelector(".expulsion-meter .meter-head span:first-child");
  if (expulsionLabel) expulsionLabel.textContent = safeTranslate((t) => t.t("expulsionLabel"), "EXPULSION INDEX");

  const sessionClosed = document.querySelector("#view-end .eyebrow");
  if (sessionClosed) sessionClosed.textContent = safeTranslate((t) => t.t("sessionClosed"), "92 // SESSION CLOSED");
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.remove("active");
  });
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add("active");
  }
}

function renderHUD() {
  const tensionChip = document.getElementById("tensionChip");
  const pulseChip = document.getElementById("pulseChip");
  const tensionBar = document.getElementById("tensionBar");
  const startTensionLabel = document.getElementById("startTensionLabel");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");

  if (tensionChip) tensionChip.textContent = `TENSION: ${GameState.tension}%`;
  if (pulseChip) pulseChip.textContent = `PULSE: ${GameState.bpm} BPM`;
  if (tensionBar) tensionBar.style.width = `${GameState.tension}%`;
  if (startTensionLabel) startTensionLabel.textContent = `${GameState.tension}%`;

  const modeText = GameState.wrath
    ? safeTranslate((t) => t.t("modeWrath"), "MODE: WRATH")
    : safeTranslate((t) => t.t("modeCalm"), "MODE: CALM");

  if (footerMode) footerMode.textContent = modeText;
  if (footerScore) footerScore.textContent = `SCORE: ${GameState.score}`;

  safeAudio((a) => {
    if (typeof a.sync === "function") {
      a.sync({
        tension: GameState.tension,
        wrath: GameState.wrath
      });
    }
  });

  safeDread((d) => {
    if (typeof d.sync === "function") {
      d.sync({
        tension: GameState.tension,
        bpm: GameState.bpm,
        wrath: GameState.wrath
      });
    }
  });
}

function renderScene() {
  const chapters = GameState.chapters;
  if (!chapters.length) return;

  if (GameState.index >= chapters.length) {
    showEndScreen();
    return;
  }

  GameState.answered = false;
  const rawChapter = chapters[GameState.index];
  const ch = safeTranslate((t) => t.localizeChapter(rawChapter), rawChapter);

  const eyebrow = document.getElementById("chapterEyebrow");
  const titleEl = document.getElementById("sceneTitle");
  const promptEl = document.getElementById("scenePrompt");
  const choicesEl = document.getElementById("choicesList");
  const verdictBox = document.getElementById("verdictBox");
  const nextBtn = document.getElementById("nextBtn");

  const padded = String(GameState.index + 1).padStart(2, "0");
  const totalPadded = String(chapters.length).padStart(2, "0");

  if (eyebrow) eyebrow.textContent = `SCENE ${padded} / ${totalPadded}`;
  if (titleEl) titleEl.textContent = ch.title || `SCENE ${padded}`;
  if (promptEl) promptEl.textContent = ch.prompt || "";

  if (verdictBox) {
    verdictBox.className = "verdict-box";
    verdictBox.textContent = safeTranslate((t) => t.t("verdictDefault"), "Choose carefully. Nothing here goes unnoticed.");
  }

  if (nextBtn) {
    nextBtn.style.display = "none";
  }

  if (choicesEl) {
    choicesEl.innerHTML = "";
    (ch.choices || []).forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-item";

      const ico = document.createElement("span");
      ico.className = "ico";
      ico.setAttribute("aria-hidden", "true");
      ico.innerHTML = getIconSvg(choice.icon);

      const label = document.createElement("span");
      label.textContent = choice.label;

      btn.appendChild(ico);
      btn.appendChild(label);
      btn.addEventListener("click", () => selectAnswer(idx, btn));
      choicesEl.appendChild(btn);
    });
  }

  renderHUD();
  safeExpression((ex) => ex.onSceneEnter && ex.onSceneEnter(GameState.index, chapters.length));
}

function selectAnswer(idx, btn) {
  if (GameState.answered) return;
  GameState.answered = true;

  safeAudio((a) => a.unlock && a.unlock());

  const chapters = GameState.chapters;
  const rawChapter = chapters[GameState.index];
  const ch = safeTranslate((t) => t.localizeChapter(rawChapter), rawChapter);
  const chosen = (ch.choices && ch.choices[idx]) || {};
  const isCorrect = idx === ch.answer;

  const allBtns = Array.from(document.querySelectorAll("#choicesList .choice-item"));
  allBtns.forEach((b) => {
    b.disabled = true;
  });

  if (isCorrect) {
    GameState.score += 1;
    GameState.tension = Math.max(15, GameState.tension - 4);
    GameState.bpm = Math.max(72, GameState.bpm - 3);
    if (btn) btn.classList.add("is-correct");
    safeAtmosphere((at) => at.spawnHearts && at.spawnHearts(4));
  } else {
    GameState.tension = Math.min(100, GameState.tension + 14);
    GameState.bpm = Math.min(168, GameState.bpm + 12);
    if (GameState.tension >= 70) {
      GameState.wrath = true;
    }
    if (btn) btn.classList.add("is-wrong");
    safeAtmosphere((at) => {
      if (typeof at.greyFlash === "function") at.greyFlash(220);
      if (typeof at.shake === "function") at.shake(document.getElementById("storyCard"), 260);
    });
  }

  const verdict = safeVerdict(
    (v) => v.getAnswerVerdict(isCorrect, GameState.tension, GameState.wrath),
    { alert: !isCorrect }
  );

  const line = chosen.roast || (isCorrect ? ch.rightLine : ch.wrongLine) || "";
  const mirrorNote = safeMirror(
    (m) => m.recordChoice(ch.id || GameState.index + 1, idx, isCorrect),
    ""
  );

  safeExpression((ex) =>
    ex.handleAnswer &&
    ex.handleAnswer({
      sceneId: ch.id || GameState.index + 1,
      idx,
      isCorrect,
      score: GameState.score,
      tension: GameState.tension,
      wrath: GameState.wrath
    })
  );

  const finalLine = [line, mirrorNote].filter(Boolean).join("\n\n");

  const verdictBox = document.getElementById("verdictBox");
  if (verdictBox) {
    verdictBox.className = verdict && verdict.alert ? "verdict-box alert" : "verdict-box";
    verdictBox.textContent = finalLine;
  }

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.style.display = "inline-block";
  }

  renderHUD();
}

function showEndScreen() {
  const total = GameState.chapters.length || 1;
  const baseVerdict = safeVerdict(
    (v) => v.calculateExpulsion(GameState.score, total, GameState.tension),
    { percentage: 100, label: "100% — EXPELLED", taunt: "EXPELLED." }
  );

  const verdict = safeTranslate(
    (t) => t.localizeExpulsion(baseVerdict, GameState.score, total),
    baseVerdict
  );

  const exposeNote = safeMirror((m) => m.getSessionExpose(GameState.score, total), "");

  const endSummary = document.getElementById("endSummary");
  const expulsionValue = document.getElementById("expulsionValue");
  const expulsionBar = document.getElementById("expulsionBar");
  const expulsionTaunt = document.getElementById("expulsionTaunt");

  if (endSummary) {
    endSummary.textContent = `Score: ${GameState.score}/${total} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }
  if (expulsionValue) {
    expulsionValue.textContent = verdict.label;
  }
  if (expulsionBar) {
    expulsionBar.style.width = `${verdict.percentage}%`;
  }
  if (expulsionTaunt) {
    expulsionTaunt.textContent = [verdict.taunt, exposeNote].filter(Boolean).join("\n\n");
  }

  showView("view-end");
  renderHUD();
  safeExpression((ex) => ex.onEndScreen && ex.onEndScreen(GameState.score, total));
}

function resetChapterState() {
  GameState.index = 0;
  GameState.score = 0;
  GameState.tension = 25;
  GameState.bpm = 78;
  GameState.wrath = false;
  GameState.answered = false;
  safeMirror((m) => m.reset && m.reset());
  safeExpression((ex) => ex.reset && ex.reset());
  renderHUD();
}

function openStudio() {
  const drawer = document.getElementById("studioDrawer");
  const ambientInput = document.getElementById("ambientAudioInput");
  const wrathInput = document.getElementById("wrathAudioInput");
  const jsonInput = document.getElementById("chaptersJsonInput");

  if (ambientInput) ambientInput.value = GameState.audioOverride.ambient || "";
  if (wrathInput) wrathInput.value = GameState.audioOverride.wrath || "";
  if (jsonInput) jsonInput.value = JSON.stringify(GameState.chapters, null, 2);

  if (drawer) {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }
}

function closeStudio() {
  const drawer = document.getElementById("studioDrawer");
  if (drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }
}

function loadStudioConfig() {
  try {
    const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.chapters) && parsed.chapters.length > 0) {
      GameState.chapters = parsed.chapters;
    }
    if (parsed.audioOverride && typeof parsed.audioOverride === "object") {
      GameState.audioOverride.ambient = parsed.audioOverride.ambient || "";
      GameState.audioOverride.wrath = parsed.audioOverride.wrath || "";
    }
  } catch (_) {}
}

function saveStudioConfig() {
  const ambientInput = document.getElementById("ambientAudioInput");
  const wrathInput = document.getElementById("wrathAudioInput");
  const jsonInput = document.getElementById("chaptersJsonInput");

  let nextChapters = GameState.chapters;
  if (jsonInput && jsonInput.value.trim()) {
    const parsed = JSON.parse(jsonInput.value);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw new Error("Chapters JSON must be a non-empty array.");
    }
    nextChapters = parsed;
  }

  GameState.chapters = nextChapters;
  GameState.audioOverride = {
    ambient: ambientInput ? ambientInput.value.trim() : "",
    wrath: wrathInput ? wrathInput.value.trim() : ""
  };

  try {
    localStorage.setItem(
      STUDIO_STORAGE_KEY,
      JSON.stringify({
        chapters: GameState.chapters,
        audioOverride: GameState.audioOverride
      })
    );
  } catch (_) {}

  safeAudio((a) => {
    if (typeof a.setOverrides === "function") {
      a.setOverrides(GameState.audioOverride);
    }
  });

  resetChapterState();
  closeStudio();
  showView("view-story");
  renderScene();
}

function resetStudioConfig() {
  try {
    localStorage.removeItem(STUDIO_STORAGE_KEY);
  } catch (_) {}
  GameState.chapters = getBaseChapters();
  GameState.audioOverride = { ambient: "", wrath: "" };
  resetChapterState();
  closeStudio();
  renderHUD();
}

function bindEvents() {
  const beginBtn = document.getElementById("beginChapterBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backEnterBtn = document.getElementById("backEnterBtn");
  const studioOpenBtn = document.getElementById("studioOpenBtn");
  const openStudioEndBtn = document.getElementById("openStudioEndBtn");
  const closeStudioBtn = document.getElementById("closeStudioBtn");
  const saveStudioBtn = document.getElementById("saveStudioBtn");
  const resetStudioBtn = document.getElementById("resetStudioBtn");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const langToggleBtn = document.getElementById("langToggleBtn");

  if (beginBtn) {
    beginBtn.addEventListener("click", () => {
      safeAudio((a) => a.unlock && a.unlock());
      resetChapterState();
      showView("view-story");
      renderScene();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      GameState.index += 1;
      renderScene();
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      resetChapterState();
      renderScene();
    });
  }

  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", () => {
      resetChapterState();
      showView("view-story");
      renderScene();
    });
  }

  if (backEnterBtn) {
    backEnterBtn.addEventListener("click", () => {
      resetChapterState();
      showView("view-enter");
    });
  }

  if (studioOpenBtn) {
    studioOpenBtn.addEventListener("click", openStudio);
  }

  if (openStudioEndBtn) {
    openStudioEndBtn.addEventListener("click", openStudio);
  }

  if (closeStudioBtn) {
    closeStudioBtn.addEventListener("click", closeStudio);
  }

  if (saveStudioBtn) {
    saveStudioBtn.addEventListener("click", () => {
      try {
        saveStudioConfig();
      } catch (err) {
        alert(err && err.message ? err.message : "Invalid JSON");
      }
    });
  }

  if (resetStudioBtn) {
    resetStudioBtn.addEventListener("click", resetStudioConfig);
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener("click", () => {
      safeAudio((a) => {
        if (typeof a.toggleMute === "function") {
          const muted = a.toggleMute();
          audioToggleBtn.textContent = muted ? "AUDIO: OFF" : "AUDIO: ON";
        }
      });
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      safeTranslate((t) => {
        t.toggleLang();
        applyLocalizedStaticUI();
        renderHUD();
        const storyActive = document.getElementById("view-story")?.classList.contains("active");
        const endActive = document.getElementById("view-end")?.classList.contains("active");
        if (storyActive) renderScene();
        if (endActive) showEndScreen();
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  safeTranslate((t) => t.initLang());
  loadStudioConfig();
  resolveAvatarSource();
  applyLocalizedStaticUI();
  bindEvents();
  renderHUD();
  safeExpression((ex) => ex.reset && ex.reset());
});
