const AtmosphereSystem = (() => {
  function greyFlash(durationMs = 280) {
    const el = document.getElementById("bloodSmear");
    if (!el) return;

    el.classList.remove("is-active");
    void el.offsetWidth;
    el.classList.add("is-active");

    window.clearTimeout(el._flashTimer);
    el._flashTimer = window.setTimeout(() => {
      el.classList.remove("is-active");
    }, durationMs);
  }

  function shake(targetEl) {
    if (!targetEl) return;
    targetEl.classList.remove("is-shaking");
    void targetEl.offsetWidth;
    targetEl.classList.add("is-shaking");

    window.clearTimeout(targetEl._shakeTimer);
    targetEl._shakeTimer = window.setTimeout(() => {
      targetEl.classList.remove("is-shaking");
    }, 420);
  }

  function spawnHearts(count = 6) {
    const container = document.getElementById("yandereHearts");
    if (!container) return;

    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = "♥";
      heart.style.left = `${15 + Math.random() * 70}%`;
      heart.style.animationDelay = `${i * 0.06}s`;
      heart.style.fontSize = `${14 + Math.round(Math.random() * 10)}px`;
      container.appendChild(heart);

      window.setTimeout(() => {
        heart.remove();
      }, 1300);
    }
  }

  return {
    greyFlash,
    shake,
    spawnHearts
  };
})();
