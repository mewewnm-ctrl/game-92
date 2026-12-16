const GameState = {
  chapters: JSON.parse(JSON.stringify(DEFAULT_CHAPTERS)),
  index: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  audioOn: true
};

function defaultBlackHairDataUrl() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#000000"/><path d="M55 110 C55 40, 245 40, 245 110 L262 285 L38 285 Z" fill="#0b0b0c" stroke="#2c2c30" stroke-width="2"/><ellipse cx="150" cy="138" rx="48" ry="58" fill="#232326"/><path d="M100 112 C116 74, 186 74, 200 112 C182 98, 166 96, 152 112 C140 98, 118 100, 100 112 Z" fill="#060607"/><path d="M106 108 L92 215 L118 215 L124 124 Z" fill="#080809"/><path d="M192 108 L208 220 L182 220 L176 122 Z" fill="#080809"/><ellipse cx="132" cy="136" rx="10" ry="5.5" fill="#000000"/><ellipse cx="168" cy="136" rx="10" ry="5.5" fill="#000000"/><circle cx="132" cy="136" r="2.8" fill="#b8b8be"/><circle cx="168" cy="136" r="2.8" fill="#b8b8be"/><path d="M138 166 Q150 173 162 166" stroke="#72727a" stroke-width="2" fill="none"/></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const views = {
  enter: document.getElementById("enterView"),
  fear: document.getElementById("fearView"),
  play: document.getElementById("playView"),
  end: document.getElementById("endView")
};

const bloodSmear = document.getElementById("bloodSmear");
const yandereHearts = document.getElementById("yandereHearts");
const charAvatar = document.getElementById("charAvatar");
const tensionChip = document.getElementById("tensionChip");
const pulseChip = document.getElementById("pulseChip");
const soundStateChip = document.getElementById("soundStateChip");
const tensionPct = document.getElementById("tensionPct");
const tensionBar = document.getElementById("tensionBar");
const moodTag = document.getElementById("moodTag");
const scoreTag = document.getElementById("scoreTag");
const chapterIco = document.getElementById("chapterIco");
const chapterHeading = document.getElementById("chapterHeading");
const chapterPrompt = document.getElementById("chapterPrompt");
const choicesStack = document.getElementById("choicesStack");
const verdictBox = document.getElementById("verdictBox");
const nextChapterBtn = document.getElementById("nextChapterBtn");
const studioPanel = document.getElementById("studioPanel");
const chaptersEditor = document.getElementById("chaptersEditor");

function applyAvatarSrc(src) {
  document.querySelectorAll(".shared-avatar").forEach((img) => {
    img.src = src;
    img.onerror = () => {
      img.src = defaultBlackHairDataUrl();
    };
  });
  if (charAvatar) {
    charAvatar.src = src;
    charAvatar.onerror = () => {
      charAvatar.src = defaultBlackHairDataUrl();
    };
  }
}

function safeAudio(fn) {
  try {
    if (typeof AudioSystem !== "undefined" && AudioSystem) {
      fn(AudioSystem);
    }
  } catch (_) {}
}

if (document.getElementById("startBoldIco") && typeof GAME_ICONS !== "undefined") {
  document.getElementById("startBoldIco").innerHTML = GAME_ICONS.blade;
}
if (document.getElementById("startCuriousIco") && typeof GAME_ICONS !== "undefined") {
  document.getElementById("startCuriousIco").innerHTML = GAME_ICONS.eye;
}

applyAvatarSrc(defaultBlackHairDataUrl());

(function loadRepoAssets() {
  const candidates = [
    "./assets/avatar.png",
    "./assets/avatar.jpg",
    "./assets/avatar.jpeg",
    "./assets/avatar.webp",
    "./avatar.png",
    "./avatar.jpg",
    "./avatar.jpeg",
    "./assets:avatar.JPG",
    "./assets:avatar.png.JPG"
  ];
  for (const src of candidates) {
    const img = new Image();
    img.onload = () => {
      applyAvatarSrc(src);
    };
    img.src = src;
  }

  ["./song.mp3", "./assets/ambient.mp3", "./ambient.mp3"].forEach((url) => {
    fetch(url, { method: "HEAD" })
      .then((r) => {
        if (r.ok) safeAudio((a) => a.setCustomAudio("ambient", url));
      })
      .catch(() => {});
  });

  ["./assets/wrath.mp3", "./wrath.mp3"].forEach((url) => {
    fetch(url, { method: "HEAD" })
      .then((r) => {
        if (r.ok) safeAudio((a) => a.setCustomAudio("wrath", url));
      })
      .catch(() => {});
  });
})();

if (chaptersEditor && typeof GameState.chapters !== "undefined") {
  chaptersEditor.value = JSON.stringify(GameState.chapters, null, 2);
}

function switchView(name) {
  Object.keys(views).forEach((k) => {
    if (views[k]) {
      views[k].classList.toggle("active", k === name);
    }
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function runBloodSmear(cb) {
  if (bloodSmear) {
    bloodSmear.classList.remove("active-smear");
    void bloodSmear.offsetWidth;
    bloodSmear.classList.add("active-smear");
    setTimeout(() => bloodSmear.classList.remove("active-smear"), 950);
  }
  setTimeout(() => {
    if (typeof cb === "function") cb();
  }, 180);
}

function triggerScareEffect() {
  const activeCard = document.querySelector(".view.active .card, .view.active .profile-card");
  if (activeCard) {
    activeCard.classList.remove("scare-shake");
    void activeCard.offsetWidth;
    activeCard.classList.add("scare-shake");
    setTimeout(() => activeCard.classList.remove("scare-shake"), 460);
  }
  runBloodSmear();
  safeAudio((a) => a.playCue && a.playCue("wrath"));
}

function spawnYanderePinkHearts() {
  if (!yandereHearts) return;
  const count = 20;
  for (let i = 0; i < count; i++) {
    const h = document.createElement("span");
    h.className = "pink-heart";
    h.textContent = i % 3 === 0 ? "♡" : "♥";
    h.style.left = `${Math.random() * 94 + 2}%`;
    h.style.fontSize = `${Math.random() * 14 + 16}px`;
    h.style.setProperty("--drift", `${(Math.random() - 0.5) * 95}px`);
    const dur = (Math.random() * 1.4 + 2.1).toFixed(2);
    h.style.animationDuration = `${dur}s`;
    h.style.animationDelay = `${(Math.random() * 0.35).toFixed(2)}s`;
    yandereHearts.appendChild(h);
    setTimeout(() => h.remove(), (parseFloat(dur) + 0.5) * 1000);
  }
}

function updateHud() {
  GameState.tension = Math.max(10, Math.min(100, GameState.tension));
  GameState.bpm = Math.max(68, Math.min(168, GameState.bpm));

  if (tensionChip) tensionChip.textContent = `TENSION: ${GameState.tension}%`;
  if (pulseChip) pulseChip.textContent = `PULSE: ${GameState.bpm} BPM`;
  if (tensionPct) tensionPct.textContent = `${GameState.tension}%`;
  if (tensionBar) tensionBar.style.width = `${GameState.tension}%`;
  if (scoreTag) scoreTag.textContent = `SCORE: ${GameState.score}`;

  if (GameState.wrath) {
    document.body.classList.add("is-wrath");
    if (tensionChip) tensionChip.classList.add("alert");
    if (pulseChip) pulseChip.classList.add("alert");
    if (tensionBar) tensionBar.classList.add("alert");
    if (moodTag) moodTag.textContent = "STATE: WRATH";
    if (soundStateChip) soundStateChip.textContent = GameState.audioOn ? "AUDIO: HUM WRATH" : "AUDIO: MUTED";
  } else {
    document.body.classList.remove("is-wrath");
    if (tensionChip) tensionChip.classList.remove("alert");
    if (pulseChip) pulseChip.classList.remove("alert");
    if (tensionBar) tensionBar.classList.remove("alert");
    if (moodTag) moodTag.textContent = "STATE: WATCHING";
    if (soundStateChip) soundStateChip.textContent = GameState.audioOn ? "AUDIO: HUM + PULSE" : "AUDIO: MUTED";
  }

  if (GameState.audioOn) safeAudio((a) => a.sync());
}

function renderCurrentChapter() {
  const ch = GameState.chapters[GameState.index];
  if (!ch) return;

  GameState.bpm = Math.min(168, GameState.bpm + 6);
  GameState.tension = Math.min(100, GameState.tension + 5);
  updateHud();

  const iconSvg = (typeof GAME_ICONS !== "undefined" && (GAME_ICONS[ch.icon] || GAME_ICONS.eye)) || "";
  if (chapterIco) chapterIco.innerHTML = iconSvg;
  if (chapterHeading) chapterHeading.textContent = ch.chapter || `CHAPTER 0${GameState.index + 1}`;
  if (chapterPrompt) chapterPrompt.textContent = ch.prompt;
  if (choicesStack) choicesStack.innerHTML = "";
  if (verdictBox) {
    verdictBox.className = "verdict-box";
    verdictBox.textContent = "Choose carefully. Every answer exposes what you try to hide.";
  }
  if (nextChapterBtn) nextChapterBtn.style.display = "none";

  ch.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-item";
    btn.innerHTML = `<span class="ico">${iconSvg}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => selectAnswer(idx, btn));
    if (choicesStack) choicesStack.appendChild(btn);
  });
}

function selectAnswer(idx, btn) {
  const ch = GameState.chapters[GameState.index];
  if (choicesStack) {
    choicesStack.querySelectorAll("button").forEach((b) => { b.disabled = true; });
  }
  btn.style.borderColor = "#f4f4f6";

  if (idx === ch.answer) {
    GameState.score += 1;
    GameState.tension = Math.min(100, GameState.tension + 8);
    GameState.bpm = Math.min(168, GameState.bpm + 8);
    if (verdictBox) {
      verdictBox.className = "verdict-box sweet";
      verdictBox.textContent = ch.rightLine || "You admitted it... don't pretend it didn't sting.";
    }
    spawnYanderePinkHearts();
    safeAudio((a) => a.playCue && a.playCue("choice"));
  } else {
    GameState.wrath = true;
    GameState.tension = Math.min(100, GameState.tension + 24);
    GameState.bpm = Math.min(168, GameState.bpm + 26);
    if (verdictBox) {
      verdictBox.className = "verdict-box alert";
      verdictBox.textContent = ch.wrongLine || "Wrong move. Something behind you just got closer.";
    }
    triggerScareEffect();
  }

  updateHud();
  if (nextChapterBtn) {
    nextChapterBtn.style.display = "inline-flex";
    nextChapterBtn.textContent = GameState.index + 1 >= GameState.chapters.length ? "SEE VERDICT" : "NEXT CHAPTER";
  }
}

function showEnd() {
  switchView("end");
  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  if (endTitle) {
    endTitle.textContent = GameState.wrath
      ? "92 HEARD EVERY CRACK IN YOUR GUARD"
      : "YOU SURVIVED THE CHAPTERS—FOR NOW";
  }
  if (endSummary) {
    endSummary.textContent = `Score: ${GameState.score}/${GameState.chapters.length} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }
}

function resetRun(toEnter) {
  GameState.index = 0;
  GameState.score = 0;
  GameState.tension = 25;
  GameState.bpm = 78;
  GameState.wrath = false;
  const fearAfterBox = document.getElementById("fearAfterBox");
  if (fearAfterBox) fearAfterBox.remove();
  updateHud();
  safeAudio((a) => a.sync());
  if (toEnter) {
    switchView("enter");
  } else {
    switchView("play");
    renderCurrentChapter();
  }
}

const enterBtn = document.getElementById("enterTriggerBtn");
if (enterBtn) {
  enterBtn.addEventListener("click", () => {
    if (GameState.audioOn) {
      safeAudio((a) => {
        a.unlock();
        a.sync();
      });
    }
    switchView("fear");
  });
}

document.querySelectorAll("[data-start]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-start");
    const isRight = mode === "bold";
    GameState.wrath = !isRight;
    GameState.index = 0;
    GameState.score = isRight ? 1 : 0;
    GameState.tension = isRight ? 30 : 48;
    GameState.bpm = isRight ? 86 : 108;
    updateHud();

    const fearCard = document.querySelector("#fearView .card");
    if (!fearCard) return;

    let afterBox = document.getElementById("fearAfterBox");
    if (!afterBox) {
      afterBox = document.createElement("div");
      afterBox.id = "fearAfterBox";
      afterBox.style.marginTop = "16px";
      afterBox.style.padding = "14px";
      afterBox.style.borderRadius = "16px";
      afterBox.style.border = "1px solid rgba(255,255,255,0.14)";
      afterBox.style.background = "#030304";
      afterBox.style.display = "flex";
      afterBox.style.flexDirection = "column";
      afterBox.style.alignItems = "center";
      afterBox.style.gap = "10px";
      afterBox.style.textAlign = "center";
      fearCard.appendChild(afterBox);
    }

    if (isRight) {
      spawnYanderePinkHearts();
      safeAudio((a) => a.playCue && a.playCue("choice"));
      afterBox.style.borderColor = "rgba(255, 133, 188, 0.55)";
      afterBox.style.color = "#ffc2de";
      afterBox.innerHTML = `
        <span>Bold words... let's see how long that posture holds once the questions dig in.</span>
        <button class="action-btn primary" id="enterGameNowBtn" type="button">OPEN GAME</button>
      `;
    } else {
      triggerScareEffect();
      afterBox.style.borderColor = "rgba(217, 28, 28, 0.85)";
      afterBox.style.color = "#ff9c9c";
      afterBox.innerHTML = `
        <span>Your hesitation gave you away. Don't turn around—it's already standing behind you.</span>
        <button class="action-btn primary" id="enterGameNowBtn" type="button">OPEN GAME</button>
      `;
    }

    const openBtn = document.getElementById("enterGameNowBtn");
    if (openBtn) {
      openBtn.addEventListener("click", () => {
        switchView("play");
        updateHud();
        renderCurrentChapter();
      });
    }
  });
});

if (nextChapterBtn) {
  nextChapterBtn.addEventListener("click", () => {
    if (GameState.index + 1 < GameState.chapters.length) {
      GameState.index += 1;
      renderCurrentChapter();
    } else {
      showEnd();
    }
  });
}

const restartBtn = document.getElementById("restartChapterBtn");
if (restartBtn) restartBtn.addEventListener("click", () => resetRun(false));

const replayBtn = document.getElementById("replayAllBtn");
if (replayBtn) replayBtn.addEventListener("click", () => resetRun(true));

const soundBtn = document.getElementById("soundToggleBtn");
if (soundBtn) {
  soundBtn.addEventListener("click", function () {
    GameState.audioOn = !GameState.audioOn;
    this.textContent = GameState.audioOn ? "AUDIO: ON" : "AUDIO: OFF";
    safeAudio((a) => a.sync());
    updateHud();
  });
}

const studioToggleBtn = document.getElementById("studioToggleBtn");
if (studioToggleBtn && studioPanel) {
  studioToggleBtn.addEventListener("click", () => studioPanel.classList.toggle("open"));
}

const openStudioEndBtn = document.getElementById("openStudioEndBtn");
if (openStudioEndBtn && studioPanel) {
  openStudioEndBtn.addEventListener("click", () => studioPanel.classList.add("open"));
}

const closeStudioBtn = document.getElementById("closeStudioBtn");
if (closeStudioBtn && studioPanel) {
  closeStudioBtn.addEventListener("click", () => studioPanel.classList.remove("open"));
}

const avatarInput = document.getElementById("avatarInput");
if (avatarInput) {
  avatarInput.addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) applyAvatarSrc(URL.createObjectURL(f));
  });
}

const ambientInput = document.getElementById("ambientInput");
if (ambientInput) {
  ambientInput.addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) {
      safeAudio((a) => {
        a.setCustomAudio("ambient", URL.createObjectURL(f));
        a.sync();
      });
    }
  });
}

const wrathInput = document.getElementById("wrathInput");
if (wrathInput) {
  wrathInput.addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) {
      safeAudio((a) => {
        a.setCustomAudio("wrath", URL.createObjectURL(f));
        a.sync();
      });
    }
  });
}

const saveStudioBtn = document.getElementById("saveStudioBtn");
if (saveStudioBtn && chaptersEditor) {
  saveStudioBtn.addEventListener("click", () => {
    try {
      const parsed = JSON.parse(chaptersEditor.value);
      if (!Array.isArray(parsed) || !parsed.length) return alert("Enter valid chapters.");
      GameState.chapters = parsed;
      if (studioPanel) studioPanel.classList.remove("open");
      resetRun(false);
    } catch (err) {
      alert("Invalid JSON: " + err.message);
    }
  });
}

updateHud();
