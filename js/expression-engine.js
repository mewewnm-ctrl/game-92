const ExpressionEngine = (() => {
  const EXPRESSIONS = ["intense", "smirk"];

  const INTENSE_CANDIDATES = [
    "assets/expressions/intense.jpg",
    "assets/expressions/intense.JPG",
    "assets/expressions/intense.jpeg",
    "assets/expressions/intense.png",
    "intense.jpg",
    "intense.JPG"
  ];

  const SMIRK_CANDIDATES = [
    "assets/expressions/smirk.jpg",
    "assets/expressions/smirk.JPG",
    "assets/expressions/smirk.jpeg",
    "assets/expressions/smirk.png",
    "smirk.jpg",
    "smirk.JPG"
  ];

  const FALLBACK_CANDIDATES = [
    "assets/avatar.JPG",
    "assets/avatar.jpg",
    "avatar.JPG",
    "avatar.jpg"
  ];

  const verifiedUrlCache = new Map();
  let currentExpression = "intense";
  let pendingTimer = null;
  let settleTimer = null;
  let pulseTimer = null;
  let transitionSeq = 0;

  function probeSingle(url) {
    if (verifiedUrlCache.has(url)) {
      return Promise.resolve(verifiedUrlCache.get(url) ? url : null);
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        verifiedUrlCache.set(url, true);
        resolve(url);
      };
      img.onerror = () => {
        verifiedUrlCache.set(url, false);
        resolve(null);
      };
      img.src = url;
    });
  }

  async function findFirstWorkingUrl(candidates) {
    for (const url of candidates) {
      const ok = await probeSingle(url);
      if (ok) return ok;
    }
    return null;
  }

  async function resolveUrlForExpression(expr) {
    const useSmirk = expr === "smirk";
    const primaryList = useSmirk ? SMIRK_CANDIDATES : INTENSE_CANDIDATES;
    const secondaryList = useSmirk ? INTENSE_CANDIDATES : SMIRK_CANDIDATES;

    return (
      (await findFirstWorkingUrl(primaryList)) ||
      (await findFirstWorkingUrl(secondaryList)) ||
      (await findFirstWorkingUrl(FALLBACK_CANDIDATES))
    );
  }

  function ensureFrameLayers(frame) {
    if (!frame) return null;
    frame.classList.add("expr-frame-ready");

    const baseImg = frame.querySelector("img.expr-base-img") || frame.querySelector("img");
    if (!baseImg) return null;

    baseImg.classList.add("expr-layer", "expr-base-img");
    baseImg.removeAttribute("onerror");

    let overlayImg = frame.querySelector("img.expr-overlay-img");
    if (!overlayImg) {
      overlayImg = document.createElement("img");
      overlayImg.className = "expr-layer expr-overlay-img";
      overlayImg.alt = baseImg.alt || "92";
      overlayImg.setAttribute("aria-hidden", "true");
      overlayImg.style.opacity = "0";
      overlayImg.style.pointerEvents = "none";
      frame.appendChild(overlayImg);
    }

    return { baseImg, overlayImg };
  }

  function pulseAnswerReaction() {
    if (pulseTimer) {
      window.clearTimeout(pulseTimer);
      pulseTimer = null;
    }

    const frames = Array.from(document.querySelectorAll(".avatar-frame"));
    frames.forEach((frame) => {
      const layers = ensureFrameLayers(frame);
      if (!layers) return;
      frame.classList.remove("expr-answer-pulse");
      void frame.offsetWidth;
      frame.classList.add("expr-answer-pulse");
    });

    pulseTimer = window.setTimeout(() => {
      document.querySelectorAll(".avatar-frame.expr-answer-pulse").forEach((frame) => {
        frame.classList.remove("expr-answer-pulse");
      });
    }, 480);
  }

  async function applyVisualExpression(expr) {
    const targetExpr = EXPRESSIONS.includes(expr) ? expr : "intense";
    currentExpression = targetExpr;
    const seq = ++transitionSeq;

    const frames = Array.from(document.querySelectorAll(".avatar-frame"));
    if (!frames.length) return;

    frames.forEach((frame) => {
      frame.setAttribute("data-live-motion", targetExpr);
      frame.setAttribute("data-expression", targetExpr);
    });

    const workingUrl = await resolveUrlForExpression(targetExpr);
    if (seq !== transitionSeq || !workingUrl) return;

    frames.forEach((frame) => {
      const layers = ensureFrameLayers(frame);
      if (!layers) return;
      const { baseImg, overlayImg } = layers;

      if (baseImg.getAttribute("src") === workingUrl && parseFloat(overlayImg.style.opacity || "0") === 0) {
        baseImg.dataset.expression = targetExpr;
        return;
      }

      overlayImg.src = workingUrl;
      overlayImg.dataset.expression = targetExpr;
      overlayImg.style.transition = "none";
      overlayImg.style.opacity = "0";

      requestAnimationFrame(() => {
        if (seq !== transitionSeq) return;
        overlayImg.style.transition = "opacity 240ms ease";
        overlayImg.style.opacity = "1";

        window.setTimeout(() => {
          if (seq !== transitionSeq) return;
          baseImg.style.transition = "none";
          baseImg.src = workingUrl;
          baseImg.dataset.expression = targetExpr;
          baseImg.style.opacity = "1";

          overlayImg.style.transition = "none";
          overlayImg.style.opacity = "0";
        }, 250);
      });
    });
  }

  function clearScheduledTimers() {
    if (pendingTimer) {
      window.clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    if (settleTimer) {
      window.clearTimeout(settleTimer);
      settleTimer = null;
    }
  }

  function handleAnswer(payload) {
    clearScheduledTimers();
    pulseAnswerReaction();

    const isCorrect = Boolean(payload && payload.isCorrect);
    const firstExpr = isCorrect ? "smirk" : "intense";
    const secondExpr = isCorrect ? "intense" : "smirk";

    pendingTimer = window.setTimeout(() => {
      applyVisualExpression(firstExpr);
      settleTimer = window.setTimeout(() => {
        applyVisualExpression(secondExpr);
      }, 950);
    }, 120);
  }

  function onSceneEnter() {
    applyVisualExpression(currentExpression);
  }

  function onEndScreen(score = 0, total = 10) {
    clearScheduledTimers();
    const ratio = total > 0 ? score / total : 0;
    applyVisualExpression(ratio >= 0.5 ? "smirk" : "intense");
  }

  function reset() {
    clearScheduledTimers();
    if (pulseTimer) {
      window.clearTimeout(pulseTimer);
      pulseTimer = null;
    }
    applyVisualExpression("intense");
  }

  function getCurrentExpression() {
    return currentExpression;
  }

  return {
    handleAnswer,
    onSceneEnter,
    onEndScreen,
    reset,
    getCurrentExpression
  };
})();
