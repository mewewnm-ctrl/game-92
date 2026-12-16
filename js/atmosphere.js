const AtmosphereSystem = (() => {
  function shake(el) {
    try {
      if (!el) return;
      el.classList.remove("scare-shake");
      void el.offsetWidth;
      el.classList.add("scare-shake");
    } catch (_) {}
  }

  function greyFlash(duration = 280) {
    try {
      const smear = document.getElementById("bloodSmear");
      if (!smear) return;
      smear.classList.add("active-smear");
      setTimeout(() => {
        smear.classList.remove("active-smear");
      }, duration);
    } catch (_) {}
  }

  function spawnHearts(count = 6) {
    try {
      const container = document.getElementById("yandereHearts");
      if (!container) return;

      for (let i = 0; i < count; i++) {
        const heart = document.createElement("span");
        heart.className = "pink-heart";
        heart.textContent = "♥";
        heart.style.left = `${15 + Math.random() * 70}%`;
        heart.style.fontSize = `${14 + Math.random() * 10}px`;
        heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 70}px`);
        heart.style.animationDuration = `${1.6 + Math.random() * 1.1}s`;
        container.appendChild(heart);
        setTimeout(() => {
          heart.remove();
        }, 2900);
      }
    } catch (_) {}
  }

  return {
    shake,
    greyFlash,
    spawnHearts
  };
})();
