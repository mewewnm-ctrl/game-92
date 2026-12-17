const MirrorSystem = (() => {
  const history = [];
  let evasionCount = 0;
  let manipulationCount = 0;
  let truthCount = 0;

  function getLang() {
    try {
      if (typeof GameState !== "undefined" && GameState && GameState.lang === "ar") {
        return "ar";
      }
    } catch (_) {}

    try {
      if (
        typeof TranslationSystem !== "undefined" &&
        TranslationSystem &&
        typeof TranslationSystem.getLang === "function"
      ) {
        return TranslationSystem.getLang() === "ar" ? "ar" : "en";
      }
    } catch (_) {}

    try {
      const attr = document.documentElement.getAttribute("lang");
      if (attr === "ar") return "ar";
    } catch (_) {}

    return "en";
  }

  function classifyChoice(idx, choiceObj) {
    const arch = (choiceObj && (choiceObj.archetype || choiceObj.type)) || "";
    if (arch === "truth" || arch === "honest" || (choiceObj && choiceObj.isCorrect === true)) {
      return "truth";
    }
    if (arch === "deflect" || arch === "manipulate") {
      return "manipulation";
    }
    if (arch === "evade" || arch === "lie") {
      return "evasion";
    }
    return idx === 0 ? "truth" : "evasion";
  }

  function record(entryOrIdx, choiceObj) {
    let kind = "evasion";
    let meta = {};

    if (typeof entryOrIdx === "object" && entryOrIdx !== null) {
      meta = entryOrIdx;
      kind = classifyChoice(entryOrIdx.idx ?? entryOrIdx.choiceIndex ?? 0, entryOrIdx);
    } else {
      kind = classifyChoice(entryOrIdx, choiceObj);
      meta = choiceObj || {};
    }

    if (kind === "truth") truthCount += 1;
    else if (kind === "manipulation") manipulationCount += 1;
    else evasionCount += 1;

    history.push({
      kind,
      chapterIndex: meta.chapterIndex ?? 0,
      sceneIndex: meta.sceneIndex ?? 0,
      time: Date.now()
    });
  }

  function recordChoice(entryOrIdx, choiceObj) {
    record(entryOrIdx, choiceObj);
  }

  function buildReaction(entryOrIdx, choiceObj) {
    const lang = getLang();
    const kind =
      typeof entryOrIdx === "object" && entryOrIdx !== null
        ? classifyChoice(entryOrIdx.idx ?? entryOrIdx.choiceIndex ?? 0, entryOrIdx)
        : classifyChoice(entryOrIdx, choiceObj);

    if (lang === "ar") {
      if (kind === "truth") {
        return truthCount > 1
          ? "بدأت تعترف، لكن كل اعتراف يكشف مدى هشاشة دفاعك أكثر."
          : "نقطة واحدة للصدق، لكن هذا لا يعني أنك نجوت من المراقبة.";
      }
      if (kind === "manipulation") {
        return manipulationCount > 1
          ? "تحاول قلب الطاولة مرة بعد أخرى، والنتيجة أنك تفضح توترك أكثر."
          : "تحاول الالتفاف على الكلام؛ واضح أن المواجهة المباشرة تضغط عليك.";
      }
      return evasionCount > 1
        ? "تكرر التهرب وتظن أنني لا ألاحظ؛ كل مراوغة تزيد انكشافك."
        : "تهرب سريع. أسهل ما فيك هو الهروب من اللحظة.";
    }

    if (kind === "truth") {
      return truthCount > 1
        ? "You're admitting more, yet every admission exposes how thin your guard actually is."
        : "One honest slip. Don't mistake that for being safe.";
    }
    if (kind === "manipulation") {
      return manipulationCount > 1
        ? "Deflecting again only makes how cornered you feel easier to read."
        : "Trying to twist the angle. You're pushing back because the pressure hit.";
    }
    return evasionCount > 1
      ? "Dodging again. Every time you step back, your hesitation gets louder."
      : "Quick dodge. Stepping around the question doesn't erase it.";
  }

  function getReaction(entryOrIdx, choiceObj) {
    return buildReaction(entryOrIdx, choiceObj);
  }

  function getStats() {
    return {
      total: history.length,
      truthCount,
      evasionCount,
      manipulationCount
    };
  }

  function reset() {
    history.length = 0;
    evasionCount = 0;
    manipulationCount = 0;
    truthCount = 0;
  }

  return {
    record,
    recordChoice,
    buildReaction,
    getReaction,
    getStats,
    reset
  };
})();

if (typeof window !== "undefined") {
  window.MirrorSystem = MirrorSystem;
}
