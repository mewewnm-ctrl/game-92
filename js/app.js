const DEFAULT_CHAPTERS = [
  {
    id: 1,
    title: "YOU STILL PRETEND YOU'RE CALM",
    prompt: "Your hands shake every time someone looks slightly too long, yet you walk in acting like you're untouchable. Why bother putting on a mask that already has cracks all over it?",
    choices: [
      { label: "I don't shake—you're just imagining things.", icon: "eye" },
      { label: "I stay quiet so I don't give you anything.", icon: "moon" },
      { label: "Maybe I am a little on edge...", icon: "ear" },
      { label: "Say whatever you want, I don't care.", icon: "voice" }
    ],
    answer: 2,
    rightLine: "Look at you finally cracking for half a second—adorable how fragile you are the moment nobody claps for you.",
    wrongLine: "Pathetic lie. Everyone sees right through that fake calm—you look desperate trying to hide how rattled you are."
  },
  {
    id: 2,
    title: "WEAKNESS ON DISPLAY",
    prompt: "Every hesitation you try to bury comes right back up the second someone presses a sore spot. Do you actually think you're hard to read?",
    choices: [
      { label: "You don't know anything about me.", icon: "lock" },
      { label: "I'm stronger than you think.", icon: "hand" },
      { label: "Yeah, I hate when people hit where it hurts.", icon: "heart" },
      { label: "Stop acting like you've figured me out.", icon: "question" }
    ],
    answer: 2,
    rightLine: "Bingo. Hit the sore spot once and your whole tough act falls apart like cheap paper.",
    wrongLine: "You're an open book written in shaky handwriting—trying to sound tough only makes your weakness louder."
  },
  {
    id: 3,
    title: "CORNERED IN YOUR OWN WORDS",
    prompt: "You talk big until someone corners you with your own contradictions. When the excuse runs out, what's left of you?",
    choices: [
      { label: "I didn't contradict anything.", icon: "chat" },
      { label: "I was just testing what you'd say.", icon: "spark" },
      { label: "Fine, I backed myself into a corner.", icon: "foot" },
      { label: "This doesn't prove anything.", icon: "trash" }
    ],
    answer: 2,
    rightLine: "Cornered and folded—took you long enough to admit you walked straight into the trap yourself.",
    wrongLine: "Look at you scrambling for another excuse when backed into a wall. Embarrassing doesn't even cover it."
  },
  {
    id: 4,
    title: "NO WAY OUT OF THIS ONE",
    prompt: "You came all this way thinking you'd look smart, and now you're completely exposed. Ready to own how loud your ego is compared to how little is behind it?",
    choices: [
      { label: "I didn't come here to prove anything.", icon: "drop" },
      { label: "You're just trying to get under my skin.", icon: "eye" },
      { label: "Yeah, my ego got ahead of me.", icon: "heart" },
      { label: "Whatever. I'm done with this.", icon: "foot" }
    ],
    answer: 2,
    rightLine: "Big ego, zero cover—at least for one second you stopped embarrassing yourself with denial.",
    wrongLine: "All that attitude and not a single real defense left. You walked in loud and got torn apart effortlessly."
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

function safeVerdict(fn, fallback) {
  try {
    if (typeof VerdictSystem !== "undefined" && VerdictSystem) {
      return fn(VerdictSystem);
    }
  } catch (_) {}
  return fallback;
}

function getIconSvg(name) {
  const map = {
    ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 8.5a6 6 0 1 1 10.3 4.2c-1.1 1.1-2.3 2.1-2.3 3.8v1"/><circle cx="12" cy="19.5" r="1"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v7M10 11V6a2 2 0 0 0-4 0v8l-1.6-1.6a1.8 1.8 0 0 0-2.5 2.5L7 20a6 6 0 0 0 5 2h3a6 6 0 0 0 6-6v-5a2 2 0 0 0-3 0Z"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2.7S5.5 10.2 5.5 15a6.5 6.5 0 0 0 13 0c0-4.8-6.5-12.3-6.5-12.3Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2Z"/></svg>',
    foot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 4c2.5 0 4 2 4 5 0 2.5-1.5 4.5-3 6v4H9v-3c-1.5-1.5-2-3.5-2-6 0-3 2-6 5-6h2Z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>',
    question: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.8 1c0 1.8-2.3 2.3-2.3 4"/><circle cx="12" cy="17.5" r="0.8"/></svg>'
  };
  return map[name] || map.eye;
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
  const startTensionLabel = document.getElementById("startTensionLabel");
  const tensionBar = document.getElementById("tensionBar");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");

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
  if (startTensionLabel) {
    startTensionLabel.textContent = `${GameState.tension}%`;
  }
  if (tensionBar) {
    tensionBar.style.width = `${GameState.tension}%`;
    tensionBar.classList.toggle("alert", GameState.tension >= 55 || GameState.wrath);
  }
  if (footerMode) {
    footerMode.textContent = GameState.wrath ? "MODE: WRATH" : "MODE: CALM";
  }
  if (footerScore) {
    footerScore.textContent = `SCORE: ${GameState.score}`;
  }
}

function renderScene() {
  const chapters = GameState.chapters;
  const ch = chapters[GameState.index];
  if (!ch) {
    showEndScreen();
    return;
  }

  GameState.answered = false;

  const eyebrow = document.getElementById("chapterEyebrow");
  const titleEl = document.getElementById("sceneTitle");
  const promptEl = document.getElementById("scenePrompt");
  const choicesList = document.getElementById("choicesList");
  const verdictBox = document.getElementById("verdictBox");
  const nextBtn = document.getElementById("nextBtn");

  if (eyebrow) eyebrow.textContent = `SCENE 0${GameState.index + 1} / 0${chapters.length}`;
  if (titleEl) titleEl.textContent = ch.title;
  if (promptEl) promptEl.textContent = ch.prompt;

  if (verdictBox) {
    verdictBox.className = "verdict-box";
    verdictBox.textContent = "Choose carefully. Nothing here goes unnoticed.";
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
      btn.innerHTML = `<span class="ico">${getIconSvg(choice.icon)}</span><span>${choice.label}</span>`;
      btn.addEventListener("click", () => selectAnswer(idx, btn));
      choicesList.appendChild(btn);
    });
  }

  renderHUD();
}

function selectAnswer(idx, btn) {
  if (GameState.answered) return;
  GameState.answered = true;

  const ch = GameState.chapters[GameState.index];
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
  const line = safeVerdict(
    (v) => v.getAnswerVerdict(ch, isCorrect),
    isCorrect
      ? (ch.rightLine || "Admitting it doesn't make you look brave—it just proves how easy it is to crack you.")
      : (ch.wrongLine || "Lying to yourself is even sadder than getting caught. You look completely pathetic.")
  );

  if (isCorrect) {
    GameState.score += 1;
    GameState.tension = Math.min(100, GameState.tension + 15);
    GameState.bpm = Math.min(168, GameState.bpm + 14);
    if (verdictBox) {
      verdictBox.className = "verdict-box sweet";
      verdictBox.textContent = line;
    }
    safeAtmosphere((at) => at.spawnHearts && at.spawnHearts(6));
    safeAudio((a) => a.playCue && a.playCue("truth"));
  } else {
    GameState.wrath = true;
    GameState.tension = Math.min(100, GameState.tension + 25);
    GameState.bpm = Math.min(168, GameState.bpm + 24);
    if (verdictBox) {
      verdictBox.className = "verdict-box alert";
      verdictBox.textContent = line;
    }
    safeAtmosphere((at) => {
      at.greyFlash && at.greyFlash(280);
      at.shake && at.shake(storyCard);
    });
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
  const total = GameState.chapters.length || 4;
  const score = Number(GameState.score || 0);

  const verdict = safeVerdict(
    (v) => v.calculateExpulsion(score, total),
    {
      percentage: 100,
      label: "100% — EXPELLED",
      taunt: "EXPELLED. ALL THAT FAKE CONFIDENCE AND YOU STILL ENDED UP THROWN OUT LIKE TRASH. GET OUT."
    }
  );

  if (bar) {
    bar.style.width = `${verdict.percentage}%`;
    bar.classList.add("alert");
  }
  if (val) {
    val.textContent = verdict.label;
  }
  if (taunt) {
    taunt.className = "verdict-box alert expulsion-taunt-big";
    taunt.textContent = verdict.taunt;
  }
}

function showEndScreen() {
  const total = GameState.chapters.length || 4;
  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  const endCard = document.getElementById("endCard");

  if (endTitle) {
    endTitle.textContent = "92 HEARD EVERY CRACK IN YOUR GUARD";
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
  renderHUD();
  safeAudio((a) => a.sync && a.sync());
}

function resolveAvatarSource() {
  const candidates = [
    "assets/avatar.JPG",
    "assets/avatar.jpg",
    "assets/avatar.jpeg",
    "assets/avatar.JPEG",
    "assets/avatar.png",
    "assets/avatar.PNG",
    "assets/avatar.webp",
    "assets/92.jpg",
    "assets/92.JPG",
    "assets/92.png",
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

function bindEvents() {
  const beginChapterBtn = document.getElementById("beginChapterBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backEnterBtn = document.getElementById("backEnterBtn");
  const audioToggleBtn = document.getElementById("audioToggleBtn");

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
  const baseChapters = (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0)
    ? CHAPTERS
    : DEFAULT_CHAPTERS;
  GameState.chapters = JSON.parse(JSON.stringify(baseChapters));
  bindEvents();
  renderHUD();
  loadRepoAssets();
});
