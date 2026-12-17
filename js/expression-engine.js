const ExpressionEngine = (() => {
  const EXPRESSIONS = [
    "neutral",
    "annoyed",
    "skeptical",
    "smirk",
    "angry",
    "intense",
    "silent",
    "disappointed"
  ];

  const EXPRESSION_CANDIDATES = {
    neutral: ["assets:avatar.JPG", "assets/avatar.JPG", "assets/expressions/intense.jpg"],
    silent: ["assets:avatar.JPG", "assets/avatar.JPG", "assets/expressions/intense.jpg"],
    angry: ["assets/expressions/intense.jpg", "assets:avatar.JPG", "assets/avatar.JPG"],
    intense: ["assets/expressions/intense.jpg", "assets:avatar.JPG", "assets/avatar.JPG"],
    smirk: ["assets/expressions/smirk.jpg", "assets:avatar.JPG", "assets/avatar.JPG"],
    skeptical: ["assets/expressions/smirk.jpg", "assets/expressions/intense.jpg", "assets:avatar.JPG"],
    annoyed: ["assets/expressions/intense.jpg", "assets/expressions/smirk.jpg", "assets:avatar.JPG"],
    disappointed: ["assets/expressions/smirk.jpg", "assets/expressions/intense.jpg", "assets:avatar.JPG"]
  };

  let currentExpression = "neutral";
  let pendingTimer = null;
  let settleTimer = null;
  let pulseTimer = null;
  let transitionSeq = 0;
  let consecutiveDenialAfterContradiction = 0;
  let hadContradictionInSession = false;
  let lastAdmittedArchetype = null;

  function getMotionMode(expr) {
    if (expr === "smirk") return "smirk";
    if (expr === "skeptical" || expr === "annoyed" || expr === "disappointed") return "skeptical";
    if (expr === "intense" || expr === "angry") return "intense";
    return "calm";
  }

  function resolveExpressionImage(expr, callback) {
    const key = EXPRESSIONS.includes(expr) ? expr : "neutral";
    const list = EXPRESSION_CANDIDATES[key] || EXPRESSION_CANDIDATES.neutral;
    const storyImg = document.getElementById("storyAvatarImg");
    const fallbackSrc = (storyImg && storyImg.getAttribute("src")) || "assets:avatar.JPG";

    function tryAt(index) {
      if (index >= list.length) {
        callback(fallbackSrc);
        return;
      }
      const candidate = list[index];
      const probe = new Image();
      probe.onload = () => callback(candidate);
      probe.onerror = () => tryAt(index + 1);
      probe.src = candidate;
    }

    tryAt(0);
  }

  function ensureFrameLayers(frame) {
    if (!frame) return null;
    frame.classList.add("expr-frame-ready");

    const baseImg = frame.querySelector("img.expr-base-img") || frame.querySelector("img");
    if (!baseImg) return null;

    baseImg.classList.add("expr-layer", "expr-base-img");
    if (!baseImg.dataset.exprInitialized) {
      baseImg.dataset.exprInitialized = "1";
      baseImg.style.opacity = "1";
    }

    let overlayImg = frame.querySelector("img.expr-overlay-img");
    if (!overlayImg) {
      overlayImg = document.createElement("img");
      overlayImg.className = "expr-layer expr-overlay-img";
      overlayImg.alt = baseImg.alt || "92";
      overlayImg.setAttribute("aria-hidden", "true");
      overlayImg.style.opacity = "0";
      if (baseImg.onerror) {
        overlayImg.onerror = baseImg.onerror;
      }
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

  function applyVisualExpression(expr) {
    const targetExpr = EXPRESSIONS.includes(expr) ? expr : "neutral";
    currentExpression = targetExpr;
    const seq = ++transitionSeq;
    const motionMode = getMotionMode(targetExpr);

    const frames = Array.from(document.querySelectorAll(".avatar-frame"));
    if (!frames.length) return;

    resolveExpressionImage(targetExpr, (resolvedSrc) => {
      if (seq !== transitionSeq) return;

      frames.forEach((frame) => {
        const layers = ensureFrameLayers(frame);
        if (!layers) return;
        const { baseImg, overlayImg } = layers;

        frame.setAttribute("data-live-motion", motionMode);
        frame.setAttribute("data-expression", targetExpr);

        if (baseImg.getAttribute("src") === resolvedSrc && parseFloat(overlayImg.style.opacity || "0") === 0) {
          baseImg.dataset.expression = targetExpr;
          return;
        }

        overlayImg.src = resolvedSrc;
        overlayImg.dataset.expression = targetExpr;
        overlayImg.style.transition = "none";
        overlayImg.style.opacity = "0";

        requestAnimationFrame(() => {
          if (seq !== transitionSeq) return;
          overlayImg.style.transition = "opacity 420ms ease";
          overlayImg.style.opacity = "1";

          window.setTimeout(() => {
            if (seq !== transitionSeq) return;
            baseImg.style.transition = "none";
            baseImg.src = resolvedSrc;
            baseImg.dataset.expression = targetExpr;
            baseImg.style.opacity = "1";

            overlayImg.style.transition = "none";
            overlayImg.style.opacity = "0";
          }, 450);
        });
      });
    });
  }

  function triggerAtmosphereCue(expr) {
    try {
      if (expr === "intense") {
        if (typeof AudioSystem !== "undefined" && AudioSystem && typeof AudioSystem.playCue === "function") {
          if (Math.random() < 0.35) {
            AudioSystem.playCue("wrath");
          }
        }
      }
    } catch (_) {}
  }

  function decideExpression(payload) {
    const isCorrect = Boolean(payload && payload.isCorrect);
    const idx = Number(payload && payload.idx);
    let sig = null;

    try {
      if (typeof MirrorSystem !== "undefined" && MirrorSystem && typeof MirrorSystem.getSignals === "function") {
        sig = MirrorSystem.getSignals();
      }
    } catch (_) {}

    const prevItem = sig && sig.previous ? sig.previous : null;
    const currItem = sig && sig.current ? sig.current : null;
    const evasionCount = sig ? Number(sig.evasionCount || 0) : 0;
    const manipulationCount = sig ? Number(sig.manipulationCount || 0) : 0;

    const hasContradiction = Boolean(
      prevItem &&
      currItem &&
      prevItem.archetype !== currItem.archetype &&
      !(prevItem.isCorrect && !currItem.isCorrect && idx === 2)
    );

    if (hasContradiction) {
      hadContradictionInSession = true;
    }

    if (isCorrect) {
      consecutiveDenialAfterContradiction = 0;

      if (prevItem && !prevItem.isCorrect && lastAdmittedArchetype !== currItem?.archetype) {
        lastAdmittedArchetype = currItem ? currItem.archetype : "admit";
        return {
          expr: "neutral",
          delayMs: 650,
          followUpExpr: null,
          followUpDelayMs: 0
        };
      }

      lastAdmittedArchetype = currItem ? currItem.archetype : "admit";
      return {
        expr: "silent",
        delayMs: 550,
        followUpExpr: "neutral",
        followUpDelayMs: 2400
      };
    }

    if (hadContradictionInSession) {
      consecutiveDenialAfterContradiction += 1;
      if (consecutiveDenialAfterContradiction >= 2) {
        return {
          expr: "annoyed",
          delayMs: 450,
          followUpExpr: "intense",
          followUpDelayMs: 1200
        };
      }
    }

    if (hasContradiction) {
      return {
        expr: "smirk",
        delayMs: 400,
        followUpExpr: "angry",
        followUpDelayMs: 950
      };
    }

    if (evasionCount >= 3 || manipulationCount >= 4) {
      return {
        expr: "skeptical",
        delayMs: 500,
        followUpExpr: "disappointed",
        followUpDelayMs: 1600
      };
    }

    if (idx === 1) {
      return {
        expr: "annoyed",
        delayMs: 450,
        followUpExpr: "smirk",
        followUpDelayMs: 1300
      };
    }

    if (idx === 0 || idx === 3) {
      return {
        expr: "annoyed",
        delayMs: 400,
        followUpExpr: "smirk",
        followUpDelayMs: 1100
      };
    }

    return {
      expr: "neutral",
      delayMs: 500,
      followUpExpr: null,
      followUpDelayMs: 0
    };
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

    const plan = decideExpression(payload);

    pendingTimer = window.setTimeout(() => {
      applyVisualExpression(plan.expr);
      triggerAtmosphereCue(plan.expr);

      if (plan.followUpExpr && plan.followUpDelayMs > 0) {
        settleTimer = window.setTimeout(() => {
          applyVisualExpression(plan.followUpExpr);
          triggerAtmosphereCue(plan.followUpExpr);
        }, plan.followUpDelayMs);
      }
    }, Math.max(120, Number(plan.delayMs) || 400));
  }

  function onSceneEnter() {
    applyVisualExpression(currentExpression);
    if (currentExpression === "intense" || currentExpression === "angry") {
      settleTimer = window.setTimeout(() => {
        applyVisualExpression("smirk");
      }, 1500);
    }
  }

  function onEndScreen(score = 0, total = 10) {
    clearScheduledTimers();
    const ratio = total > 0 ? score / total : 0;
    const finalExpr = ratio >= 0.6 ? "silent" : ratio >= 0.3 ? "smirk" : "intense";
    pendingTimer = window.setTimeout(() => {
      applyVisualExpression(finalExpr);
    }, 500);
  }

  function reset() {
    clearScheduledTimers();
    if (pulseTimer) {
      window.clearTimeout(pulseTimer);
      pulseTimer = null;
    }
    consecutiveDenialAfterContradiction = 0;
    hadContradictionInSession = false;
    lastAdmittedArchetype = null;
    applyVisualExpression("neutral");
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
