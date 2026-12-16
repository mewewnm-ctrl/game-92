<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>92 // Interactive Chapter</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <div id="bloodSmear" class="blood-smear" aria-hidden="true"></div>
  <div id="yandereHearts" class="yandere-hearts" aria-hidden="true"></div>

  <div class="app-shell">
    <header id="topbar" class="topbar">
      <div class="status-group">
        <div id="tensionChip" class="chip">TENSION: 25%</div>
        <div id="pulseChip" class="chip">PULSE: 78 BPM</div>
        <div id="audioStateChip" class="chip">AUDIO: AMBIENT</div>
      </div>

      <div class="controls-group">
        <button id="audioToggleBtn" class="btn" type="button">AUDIO: ON</button>
        <button id="studioOpenBtn" class="btn" type="button">STUDIO</button>
      </div>
    </header>

    <main class="stage">
      <!-- ENTER VIEW -->
      <section id="view-enter" class="view active">
        <div class="enter-wrap">
          <div class="enter-sub">92 // SIGNAL READY</div>
          <button
            id="enterBtn"
            class="enter-btn"
            type="button"
            onclick="forceEnterApp(event)"
            ontouchstart="forceEnterApp(event)"
          >ENTER</button>
          <div class="enter-hint">Tap ENTER to begin</div>
        </div>
      </section>

      <!-- START VIEW -->
      <section id="view-start" class="view">
        <div class="card">
          <div class="avatar-block">
            <div class="avatar-frame">
              <img id="startAvatarImg" src="assets/avatar.JPG" alt="92" />
            </div>
            <div class="char-name">92</div>
            <div class="hearts-row">♥ ♥ ♥</div>
          </div>

          <div class="meter-block">
            <div class="meter-head">
              <span>TENSION</span>
              <span id="startTensionLabel">25%</span>
            </div>
            <div class="meter-track">
              <div id="tensionBar" class="meter-fill" style="width: 25%;"></div>
            </div>
          </div>

          <p class="lead">Four questions stand between you and the end of this chapter. Every answer leaves a trace.</p>

          <div class="start-choices">
            <button id="beginChapterBtn" class="choice-item" type="button">
              <span class="ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </span>
              <span>Begin Chapter</span>
            </button>
          </div>
        </div>
      </section>

      <!-- STORY VIEW -->
      <section id="view-story" class="view">
        <div id="storyCard" class="card">
          <div class="avatar-block">
            <div class="avatar-frame">
              <img id="storyAvatarImg" src="assets/avatar.JPG" alt="92" />
            </div>
            <div class="char-name">92</div>
            <div class="hearts-row">♥ ♥ ♥</div>
          </div>

          <div class="chapter-top">
            <span id="chapterEyebrow" class="eyebrow">SCENE 01 / 04</span>
          </div>

          <h1 id="sceneTitle" class="title-lg">...</h1>
          <p id="scenePrompt" class="prompt">...</p>

          <div id="choicesList" class="choices"></div>

          <div id="verdictBox" class="verdict-box">
            Choose carefully. Nothing here goes unnoticed.
          </div>

          <div class="story-actions">
            <button id="nextBtn" class="action-btn primary" type="button" style="display:none;">CONTINUE</button>
            <button id="restartBtn" class="action-btn" type="button">RESTART</button>
          </div>

          <div class="side-footer">
            <span id="footerMode">MODE: CALM</span>
            <span id="footerScore">SCORE: 0</span>
          </div>
        </div>
      </section>

      <!-- END / EXPULSION VIEW -->
      <section id="view-end" class="view">
        <div id="endCard" class="profile-card">
          <div class="avatar-block">
            <div class="avatar-frame">
              <img id="endAvatarImg" src="assets/avatar.JPG" alt="92" />
            </div>
            <div class="char-name">92</div>
            <div class="hearts-row">♥ ♥ ♥</div>
          </div>

          <div class="eyebrow">92 // SESSION CLOSED</div>
          <h2 id="endTitle" class="title-lg">92 HEARD EVERY CRACK IN YOUR GUARD</h2>
          <p id="endSummary" class="lead">Score: 0/4 — Tension: 25% — Pulse: 78 BPM.</p>

          <div class="meter-block expulsion-meter">
            <div class="meter-head">
              <span>EXPULSION INDEX</span>
              <span id="expulsionValue">100% — EXPELLED</span>
            </div>
            <div class="meter-track">
              <div id="expulsionBar" class="meter-fill alert" style="width: 100%;"></div>
            </div>
          </div>

          <div id="expulsionTaunt" class="verdict-box alert">
            Expelled either way. Your score doesn't buy you a seat here—walk out before I enjoy watching you try.
          </div>

          <div class="end-actions">
            <button id="playAgainBtn" class="action-btn primary" type="button">PLAY CHAPTERS AGAIN</button>
            <button id="backEnterBtn" class="action-btn" type="button">BACK TO ENTER</button>
            <button id="openStudioEndBtn" class="action-btn" type="button">EDIT IN STUDIO</button>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- STUDIO DRAWER -->
  <aside id="studioDrawer" class="studio-drawer" aria-hidden="true">
    <div class="studio-head">
      <strong>STUDIO</strong>
      <button id="closeStudioBtn" class="btn" type="button">CLOSE</button>
    </div>

    <div class="studio-body">
      <div class="field">
        <label for="ambientAudioInput">AMBIENT SONG (OVERRIDE)</label>
        <input id="ambientAudioInput" type="text" placeholder="./song.mp3" />
      </div>

      <div class="field">
        <label for="wrathAudioInput">WRATH SONG (OVERRIDE)</label>
        <input id="wrathAudioInput" type="text" placeholder="./song.mp3" />
      </div>

      <div class="field">
        <label for="chaptersJsonInput">CHAPTERS JSON</label>
        <textarea id="chaptersJsonInput"></textarea>
      </div>

      <div class="story-actions">
        <button id="saveStudioBtn" class="action-btn primary" type="button">APPLY & SAVE</button>
        <button id="resetStudioBtn" class="action-btn" type="button">RESET DEFAULT</button>
      </div>
    </div>
  </aside>

  <script src="js/chapters.js"></script>
  <script src="js/atmosphere.js"></script>
  <script src="js/verdicts.js"></script>
  <script src="js/audio.js"></script>
  <script src="js/app.js"></script>
  <script>
    var __enteredOnce = false;
    function forceEnterApp(ev) {
      if (ev && ev.cancelable) {
        ev.preventDefault();
      }
      if (__enteredOnce) return;
      __enteredOnce = true;

      var enterView = document.getElementById("view-enter");
      var startView = document.getElementById("view-start");

      if (enterView) {
        enterView.classList.remove("active");
        enterView.style.display = "none";
      }
      if (startView) {
        startView.classList.add("active");
        startView.style.display = "block";
      }

      try {
        if (typeof renderHUD === "function") renderHUD();
      } catch (_) {}

      try {
        if (typeof AudioSystem !== "undefined" && AudioSystem && typeof AudioSystem.unlock === "function") {
          AudioSystem.unlock();
        }
      } catch (_) {}

      setTimeout(function () {
        __enteredOnce = false;
      }, 400);
    }
  </script>
</body>
</html>
