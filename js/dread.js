const DreadSystem = (() => {
  let overlayEl = null;
  let alertBoxEl = null;
  let alertTimer = null;
  let pulseAnimTimer = null;
  let lastActionTime = Date.now();
  let clickCountInBurst = 0;
  let burstResetTimer = null;
  let awayTimestamp = null;
  let listenersBound = false;

  const REALTIME_ALERTS = {
    en: {
      longPause: "You stopped moving. Did something on the screen just make you second-guess yourself?",
      rapidClicks: "Slow down. Tapping that fast doesn't make you look calm—it looks like you're rushing to get out.",
      tabAway: "You left the tab and came back. Whatever you went to check won't change what's here.",
      choiceChanged: "You changed your mind. You didn't like how that first answer exposed you.",
      highTensionSudden: "Your pulse is up and you're still here. Most people close it before it gets to this point."
    },
    ar: {
      longPause: "توقفت فجأة. هل جعلتك كلمة على الشاشة تعيد حساباتك؟",
      rapidClicks: "تمهّل. الضغط بهذه السرعة لا يجعلك تبدو هادئاً؛ يبدو كأنك تستعجل الخروج.",
      tabAway: "تركت الصفحة ثم رجعت. أي شيء ذهبت تتحقق منه لن يغيّر ما هو موجود هنا.",
      choiceChanged: "غيّرت رأيك. يبدو أن إجابتك الأولى كشفتك أكثر مما أردت.",
      highTensionSudden: "نبضك ارتفع وما زلت هنا. أغلب الناس يغلقون الصفحة قبل أن تصل إلى هذه المرحلة."
    }
  };

  function getLang() {
    try {
      if (typeof GameState !== "undefined" && GameState && GameState.lang === "ar") {
        return "ar";
      }
      if (document.documentElement.lang === "ar") return "ar";
    } catch (_) {}
    return "en";
  }

  function ensureElements() {
    if (!overlayEl && document.body) {
      overlayEl = document.getElementById("dreadOverlay") || document.createElement("div");
      overlayEl.id = "dreadOverlay";
      overlayEl.setAttribute("aria-hidden", "true");
      overlayEl.style.position = "fixed";
      overlayEl.style.inset = "0";
      overlayEl.style.pointerEvents = "none";
      overlayEl.style.zIndex = "3";
      overlayEl.style.opacity = "0.15";
      overlayEl.style.transition = "opacity 320ms ease";
      overlayEl.style.background =
        "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 40%, rgba(120,8,20,0.28) 100%)";
      if (!overlayEl.parentNode) {
        document.body.appendChild(overlayEl);
      }
    }

    if (!alertBoxEl && document.body) {
      alertBoxEl = document.getElementById("dreadSuddenAlert") || document.createElement("div");
      alertBoxEl.id = "dreadSuddenAlert";
      alertBoxEl.setAttribute("aria-live", "assertive");
      alertBoxEl.style.position = "fixed";
      alertBoxEl.style.left = "50%";
      alertBoxEl.style.top = "50%";
      alertBoxEl.style.transform = "translate(-50%, -50%) scale(0.97)";
      alertBoxEl.style.width = "min(90vw, 440px)";
      alertBoxEl.style.padding = "16px 18px";
      alertBoxEl.style.borderRadius = "14px";
      alertBoxEl.style.background = "rgba(14, 14, 17, 0.96)";
      alertBoxEl.style.border = "1px solid rgba(220, 38, 38, 0.55)";
      alertBoxEl.style.boxShadow = "0 20px 60px rgba(0, 0, 0, 0.92), 0 0 28px rgba(185, 28, 28, 0.25)";
      alertBoxEl.style.color = "#f4f4f6";
      alertBoxEl.style.fontSize = "13.5px";
      alertBoxEl.style.fontWeight = "600";
      alertBoxEl.style.lineHeight = "1.7";
      alertBoxEl.style.textAlign = "center";
      alertBoxEl.style.pointerEvents = "none";
      alertBoxEl.style.zIndex = "50";
      alertBoxEl.style.opacity = "0";
      alertBoxEl.style.transition = "opacity 240ms ease, transform 240ms ease";
      if (!alertBoxEl.parentNode) {
        document.body.appendChild(alertBoxEl);
      }
    }
  }

  function triggerSuddenMessage(messageKeyOrCustom, durationMs = 2900) {
    ensureElements();
    if (!alertBoxEl) return;

    const lang = getLang();
    const bank = REALTIME_ALERTS[lang] || REALTIME_ALERTS.en;
    const text = bank[messageKeyOrCustom] || messageKeyOrCustom;
    if (!text) return;

    alertBoxEl.dir = lang === "ar" ? "rtl" : "ltr";
    alertBoxEl.textContent = text;
    alertBoxEl.style.opacity = "1";
    alertBoxEl.style.transform = "translate(-50%, -50%) scale(1)";

    if (alertTimer) {
      window.clearTimeout(alertTimer);
      alertTimer = null;
    }

    alertTimer = window.setTimeout(() => {
      if (!alertBoxEl) return;
      alertBoxEl.style.opacity = "0";
      alertBoxEl.style.transform = "translate(-50%, -50%) scale(0.97)";
    }, durationMs);
  }

  function bindBehaviorWatchers() {
    if (listenersBound) return;
    listenersBound = true;

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        awayTimestamp = Date.now();
      } else if (awayTimestamp) {
        const elapsed = Date.now() - awayTimestamp;
        awayTimestamp = null;
        if (elapsed >= 1800) {
          triggerSuddenMessage("tabAway", 3200);
        }
      }
    });

    document.addEventListener("pointerdown", () => {
      const now = Date.now();
      const gap = now - lastActionTime;
      lastActionTime = now;

      if (gap >= 9500) {
        triggerSuddenMessage("longPause", 2900);
      }

      clickCountInBurst += 1;
      if (!burstResetTimer) {
        burstResetTimer = window.setTimeout(() => {
          clickCountInBurst = 0;
          burstResetTimer = null;
        }, 1400);
      }

      if (clickCountInBurst >= 4) {
        clickCountInBurst = 0;
        triggerSuddenMessage("rapidClicks", 2700);
      }
    });
  }

  function setTension(tension = 25) {
    ensureElements();
    bindBehaviorWatchers();
    const t = Math.max(0, Math.min(100, Number(tension) || 0));
    if (overlayEl) {
      overlayEl.style.opacity = t >= 55 ? String(((t - 35) / 100).toFixed(2)) : "0.15";
    }
  }

  function setWrath(isWrath = false) {
    ensureElements();
    if (!overlayEl) return;
    overlayEl.style.background = isWrath
      ? "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 32%, rgba(165,12,28,0.38) 100%)"
      : "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 40%, rgba(120,8,20,0.28) 100%)";
  }

  function pulseTension(tension = 25) {
    ensureElements();
    bindBehaviorWatchers();
    lastActionTime = Date.now();

    const t = Math.max(0, Math.min(100, Number(tension) || 0));
    setTension(t);

    if (pulseAnimTimer) {
      window.clearTimeout(pulseAnimTimer);
      pulseAnimTimer = null;
    }

    if (overlayEl) {
      overlayEl.style.opacity = String(Math.min(0.88, 0.28 + t / 145).toFixed(2));
      pulseAnimTimer = window.setTimeout(() => {
        if (overlayEl) {
          overlayEl.style.opacity = t >= 55 ? String(((t - 35) / 100).toFixed(2)) : "0.15";
        }
      }, 360);
    }

    if (t >= 70 && Math.random() < 0.35) {
      triggerSuddenMessage("highTensionSudden", 3000);
    }
  }

  function notifyChoiceChanged() {
    triggerSuddenMessage("choiceChanged", 2800);
  }

  function reset() {
    lastActionTime = Date.now();
    clickCountInBurst = 0;
    awayTimestamp = null;

    if (alertTimer) {
      window.clearTimeout(alertTimer);
      alertTimer = null;
    }
    if (pulseAnimTimer) {
      window.clearTimeout(pulseAnimTimer);
      pulseAnimTimer = null;
    }
    if (burstResetTimer) {
      window.clearTimeout(burstResetTimer);
      burstResetTimer = null;
    }
    if (alertBoxEl) {
      alertBoxEl.style.opacity = "0";
      alertBoxEl.style.transform = "translate(-50%, -50%) scale(0.97)";
    }
    if (overlayEl) {
      overlayEl.style.opacity = "0.15";
    }
  }

  return {
    ensureElements,
    triggerSuddenMessage,
    notifyChoiceChanged,
    setTension,
    setWrath,
    pulseTension,
    reset
  };
})();

if (typeof window !== "undefined") {
  window.DreadSystem = DreadSystem;
}
