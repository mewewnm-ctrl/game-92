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
