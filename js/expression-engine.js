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

  let currentExpression = "neutral";
  let pendingTimer = null;
  let settleTimer = null;
  let consecutiveDenialAfterContradiction = 0;
  let hadContradictionInSession = false;
  let lastAdmittedArchetype = null;

  function getMotionMode(expr) {
    if (expr === "smirk") return "smirk";
    if (expr === "skeptical" || expr === "annoyed" || expr === "disappointed") return "skeptical";
    if (expr === "intense" || expr === "angry") return "intense";
    return "calm";
  }

  function resolveBaseAvatarSrc() {
    const storyImg = document.getElementById("storyAvatarImg");
    if (storyImg && storyImg.getAttribute("src")) {
      return storyImg.getAttribute("src");
    }
    return "assets:avatar.JPG";
  }

  function applyVisualExpression(expr) {
    const targetExpr = EXPRESSIONS.includes(expr) ? expr : "neutral";
    currentExpression = targetExpr;
    const motionMode = getMotionMode(targetExpr);
    const src = resolveBaseAvatarSrc();

    const frames = Array.from(document.querySelectorAll(".avatar-frame"));
    frames.forEach((frame) => {
      frame.classList.add("expr-frame-ready");
      frame.setAttribute("data-live-motion", motionMode);
      frame.setAttribute("data-expression", targetExpr);

      const imgs = frame.querySelectorAll("img");
      imgs.forEach((img, i) => {
        if (i === 0) {
          img.classList.add("expr-layer", "expr-base-img");
          img.dataset.expression = targetExpr;
          if (!img.getAttribute("src")) {
            img.src = src;
          }
          img.style.opacity = "1";
        }
      });
    });
  }

  function triggerAtmosphereCue(expr) {
    try {
      if (expr === "angry" || expr === "intense") {
        if (typeof AtmosphereSystem !== "undefined" && AtmosphereSystem && typeof AtmosphereSystem.greyFlash === "function") {
          AtmosphereSystem.greyFlash(160);
        }
      }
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
        followUpExpr: "skeptical",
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
        applyVisualExpression("skeptical");
      }, 1500);
    }
  }

  function onEndScreen(score = 0, total = 10) {
    clearScheduledTimers();
    const ratio = total > 0 ? score / total : 0;
    const finalExpr = ratio >= 0.6 ? "silent" : ratio >= 0.3 ? "disappointed" : "intense";
    pendingTimer = window.setTimeout(() => {
      applyVisualExpression(finalExpr);
    }, 500);
  }

  function reset() {
    clearScheduledTimers();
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
