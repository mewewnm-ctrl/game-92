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
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#050505"/><path d="M55 110 C55 40, 245 40, 245 110 L262 285 L38 285 Z" fill="#0d0d0d" stroke="#2a2a2a" stroke-width="2"/><ellipse cx="150" cy="138" rx="48" ry="58" fill="#222222"/><path d="M100 112 C116 74, 186 74, 200 112 C182 98, 166 96, 152 112 C140 98, 118 100, 100 112 Z" fill="#080808"/><path d="M106 108 L92 215 L118 215 L124 124 Z" fill="#0a0a0a"/><path d="M192 108 L208 220 L182 220 L176 122 Z" fill="#0a0a0a"/><ellipse cx="132" cy="136" rx="10" ry="5.5" fill="#050505"/><ellipse cx="168" cy="136" rx="10" ry="5.5" fill="#050505"/><circle cx="132" cy="136" r="2.8" fill="#a8a8a8"/><circle cx="168" cy="136" r="2.8" fill="#a8a8a8"/><path d="M138 166 Q150 173 162 166" stroke="#686868" stroke-width="2" fill="none"/></svg>`;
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

document.getElementById("startBoldIco").innerHTML = GAME_ICONS.blade;
document.getElementById("startCuriousIco").innerHTML = GAME_ICONS.eye;

charAvatar.src = defaultBlackHairDataUrl();
charAvatar.onerror = () => { charAvatar.src = defaultBlackHairDataUrl(); };

(function loadRepoAssets() {
  const candidates = [
    "./assets:avatar.JPG",
    "./assets:avatar.png.JPG",
    "./assets/avatar.png",
    "./assets/avatar.jpg",
    "./assets/avatar.webp",
    "./avatar.png",
    "./avatar.jpg"
  ];
  for (const src of candidates) {
    const img = new Image();
    img.onload = () => { charAvatar.src = src; };
    img.src = src;
  }

  ["./song.mp3", "./assets/ambient.mp3", "./ambient.mp3"].forEach((url) => {
    fetch(url, { method: "HEAD" })
      .then((r) => { if (r.ok) AudioSystem.setCustomAudio("ambient", url); })
      .catch(() => {});
  });

  ["./assets/wrath.mp3", "./wrath.mp3"].forEach((url) => {
    fetch(url, { method: "HEAD" })
      .then((r) => { if (r.ok) AudioSystem.setCustomAudio("wrath", url); })
      .catch(() => {});
  });
})();

chaptersEditor.value = JSON.stringify(GameState.chapters, null, 2);

function switchView(name) {
  Object.keys(views).forEach((k) => views[k].classList.toggle("active", k === name));
}

function runBloodSmear(cb) {
  bloodSmear.classList.remove("active-smear");
  void bloodSmear.offsetWidth;
  bloodSmear.classList.add("active-smear");
  setTimeout(() => { if (typeof cb === "function") cb(); }, 420);
  setTimeout(() => bloodSmear.classList.remove("active-smear"), 1600);
}

function spawnYanderePinkHearts() {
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

  tensionChip.textContent = `TENSION: ${GameState.tension}%`;
  pulseChip.textContent = `PULSE: ${GameState.bpm} BPM`;
  tensionPct.textContent = `${GameState.tension}%`;
  tensionBar.style.width = `${GameState.tension}%`;
  scoreTag.textContent = `SCORE: ${GameState.score}`;

  if (GameState.wrath) {
    document.body.classList.add("is-wrath");
    tensionChip.classList.add("alert");
    pulseChip.classList.add("alert");
    tensionBar.classList.add("alert");
    moodTag.textContent = "STATE: WRATH";
    soundStateChip.textContent = GameState.audioOn ? "AUDIO: WRATH SHIFT" : "AUDIO: MUTED";
  } else {
    document.body.classList.remove("is-wrath");
    tensionChip.classList.remove("alert");
    pulseChip.classList.remove("alert");
    tensionBar.classList.remove("alert");
    moodTag.textContent = "STATE: WATCHING";
    soundStateChip.textContent = GameState.audioOn ? "AUDIO: MARIAM + PULSE" : "AUDIO: MUTED";
  }

  if (GameState.audioOn) AudioSystem.sync();
}

function renderCurrentChapter() {
  const ch = GameState.chapters[GameState.index];
  if (!ch) return;

  GameState.bpm = Math.min(168, GameState.bpm + 6);
  GameState.tension = Math.min(100, GameState.tension + 5);
  updateHud();

  chapterIco.innerHTML = GAME_ICONS[ch.icon] || GAME_ICONS.eye;
  chapterHeading.textContent = ch.chapter || `CHAPTER 0${GameState.index + 1}`;
  chapterPrompt.textContent = ch.prompt;
  choicesStack.innerHTML = "";
  verdictBox.className = "verdict-box";
  verdictBox.textContent = "Choose an option. Right answers bring sweet pink hearts; wrong answers trigger wrath.";
  nextChapterBtn.style.display = "none";

  ch.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-item";
    btn.innerHTML = `<span class="ico">${GAME_ICONS[ch.icon] || GAME_ICONS.eye}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => selectAnswer(idx, btn));
    choicesStack.appendChild(btn);
  });
}

function selectAnswer(idx, btn) {
  const ch = GameState.chapters[GameState.index];
  choicesStack.querySelectorAll("button").forEach((b) => { b.disabled = true; });
  btn.style.borderColor = "#d8d8d8";

  if (idx === ch.answer) {
    GameState.score += 1;
    GameState.tension = Math.min(100, GameState.tension + 8);
    GameState.bpm = Math.min(168, GameState.bpm + 8);
    verdictBox.className = "verdict-box sweet";
    verdictBox.textContent = ch.rightLine || "Sweet answer... pink hearts bloom around your choice.";
    spawnYanderePinkHearts();
  } else {
    GameState.wrath = true;
    GameState.tension = Math.min(100, GameState.tension + 24);
    GameState.bpm = Math.min(168, GameState.bpm + 26);
    verdictBox.className = "verdict-box alert";
    verdictBox.textContent = ch.wrongLine || "Wrong move. 92's wrath takes over.";
    AudioSystem.sync();
  }

  updateHud();
  nextChapterBtn.style.display = "inline-flex";
  nextChapterBtn.textContent = GameState.index + 1 >= GameState.chapters.length ? "SEE VERDICT" : "NEXT CHAPTER";
}

function showEnd() {
  switchView("end");
  document.getElementById("endTitle").textContent = GameState.wrath
    ? "92 HEARD EVERY CRACK IN YOUR GUARD"
    : "YOU SURVIVED THE CHAPTERS—FOR NOW";
  document.getElementById("endSummary").textContent =
    `Score: ${GameState.score}/${GameState.chapters.length} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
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
  AudioSystem.sync();
  if (toEnter) {
    switchView("enter");
  } else {
    switchView("play");
    renderCurrentChapter();
  }
}

document.getElementById("enterTriggerBtn").addEventListener("click", () => {
  if (GameState.audioOn) {
    AudioSystem.unlock();
    AudioSystem.sync();
  }
  runBloodSmear(() => {
    switchView("fear");
  });
});

document.querySelectorAll("[data-start]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-start");
    const isRight = mode === "bold";
    GameState.wrath = !isRight;
    GameState.index = 0;
    GameState.score = isRight ? 1 : 0;
    GameState.tension = isRight ? 30 : 45;
    GameState.bpm = isRight ? 86 : 104;
    updateHud();

    const fearCard = document.querySelector("#fearView .card");
    let afterBox = document.getElementById("fearAfterBox");
    if (!afterBox) {
      afterBox = document.createElement("div");
      afterBox.id = "fearAfterBox";
      afterBox.style.marginTop = "18px";
      afterBox.style.padding = "14px 16px";
      afterBox.style.border = "1px solid var(--border-hi)";
      afterBox.style.background = "var(--bg)";
      afterBox.style.display = "flex";
      afterBox.style.flexWrap = "wrap";
      afterBox.style.alignItems = "center";
      afterBox.style.justifyContent = "space-between";
      afterBox.style.gap = "12px";
      fearCard.appendChild(afterBox);
    }

    if (isRight) {
      spawnYanderePinkHearts();
      afterBox.style.borderColor = "rgba(255, 126, 182, 0.55)";
      afterBox.style.color = "#ffb3d4";
      afterBox.innerHTML = `
        <span>Sweet answer... pink hearts bloomed around your choice. Ready to enter the game?</span>
        <button class="action-btn primary" id="enterGameNowBtn" type="button">OPEN GAME</button>
      `;
    } else {
      afterBox.style.borderColor = "#6b1b1b";
      afterBox.style.color = "#d68a8a";
      afterBox.innerHTML = `
        <span>Not convincing enough. 92's wrath stirred—step into the game anyway.</span>
        <button class="action-btn primary" id="enterGameNowBtn" type="button">OPEN GAME</button>
      `;
    }

    document.getElementById("enterGameNowBtn").addEventListener("click", () => {
      runBloodSmear(() => {
        switchView("play");
        updateHud();
        renderCurrentChapter();
      });
    });
  });
});

nextChapterBtn.addEventListener("click", () => {
  if (GameState.index + 1 < GameState.chapters.length) {
    GameState.index += 1;
    renderCurrentChapter();
  } else {
    showEnd();
  }
});

document.getElementById("restartChapterBtn").addEventListener("click", () => resetRun(false));
document.getElementById("replayAllBtn").addEventListener("click", () => resetRun(true));

document.getElementById("soundToggleBtn").addEventListener("click", function () {
  GameState.audioOn = !GameState.audioOn;
  this.textContent = GameState.audioOn ? "AUDIO: ON" : "AUDIO: OFF";
  AudioSystem.sync();
  updateHud();
});

document.getElementById("studioToggleBtn").addEventListener("click", () => studioPanel.classList.toggle("open"));
document.getElementById("openStudioEndBtn").addEventListener("click", () => studioPanel.classList.add("open"));
document.getElementById("closeStudioBtn").addEventListener("click", () => studioPanel.classList.remove("open"));

document.getElementById("avatarInput").addEventListener("change", (e) => {
  const f = e.target.files && e.target.files[0];
  if (f) charAvatar.src = URL.createObjectURL(f);
});

document.getElementById("ambientInput").addEventListener("change", (e) => {
  const f = e.target.files && e.target.files[0];
  if (f) {
    AudioSystem.setCustomAudio("ambient", URL.createObjectURL(f));
    AudioSystem.sync();
  }
});

document.getElementById("wrathInput").addEventListener("change", (e) => {
  const f = e.target.files && e.target.files[0];
  if (f) {
    AudioSystem.setCustomAudio("wrath", URL.createObjectURL(f));
    AudioSystem.sync();
  }
});

document.getElementById("bioInput").addEventListener("input", (e) => {
  document.getElementById("bioLine").textContent = e.target.value;
});

document.getElementById("saveStudioBtn").addEventListener("click", () => {
  try {
    const parsed = JSON.parse(chaptersEditor.value);
    if (!Array.isArray(parsed) || !parsed.length) return alert("Enter valid chapters.");
    GameState.chapters = parsed;
    studioPanel.classList.remove("open");
    resetRun(false);
  } catch (err) {
    alert("Invalid JSON: " + err.message);
  }
});

updateHud();
