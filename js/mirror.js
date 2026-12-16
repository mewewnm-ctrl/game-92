const MirrorSystem = (() => {
  const history = [];
  let evasionCount = 0;
  let manipulationCount = 0;

  function getLang() {
    try {
      if (typeof TranslationSystem !== "undefined" && TranslationSystem && typeof TranslationSystem.getLang === "function") {
        return TranslationSystem.getLang() === "ar" ? "ar" : "en";
      }
    } catch (_) {}
    return document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
  }

  function classifyChoice(idx, isCorrect) {
    if (isCorrect) return "admit";
    if (idx === 0) return "detached";
    if (idx === 1) return "excuse";
    return "deflect";
  }

  function buildContradictionLine(prev, curr, lang) {
    if (!prev || !curr) return "";

    if (prev.archetype === "detached" && curr.archetype === "deflect") {
      return lang === "ar"
        ? `في المشهد ${prev.sceneId} ادّعيت اللامبالاة، والآن تندفع وتدافع وكأنك ممسوس؛ قناعك يسقط كلما ضاق عليك الخناق.`
        : `In Scene ${prev.sceneId} you claimed indifference, and now you're swinging defensively—your mask drops the moment pressure tightens.`;
    }

    if (prev.archetype === "excuse" && curr.archetype === "detached") {
      return lang === "ar"
        ? `في المشهد ${prev.sceneId} احتميت بالأعذار، والآن تتصنع البرود؛ تغيّر أدواتك لكنك لا تغيّر هروبك.`
        : `In Scene ${prev.sceneId} you hid behind excuses, now you're faking cold detachment—different cover, same escape.`;
    }

    if (prev.archetype === "admit" && curr.archetype !== "admit") {
      return lang === "ar"
        ? `في المشهد ${prev.sceneId} بدوت صريحاً ثم تراجعت للخلف؛ حتى صدقك مؤقت وخاضع لمزاجك.`
        : `In Scene ${prev.sceneId} you sounded candid, then pulled back—even your honesty is temporary and conditional.`;
    }

    if (prev.archetype !== "admit" && curr.archetype === "admit") {
      return lang === "ar"
        ? `بعد كل المراوغة في المشهد ${prev.sceneId}، اعترفت الآن—لكن بعد أن فضحتك اختياراتك السابقة.`
        : `After dodging in Scene ${prev.sceneId}, you admitted it—only after your earlier choices already gave you away.`;
    }

    if (prev.archetype === curr.archetype && curr.archetype !== "admit") {
      return lang === "ar"
        ? `النمط ذاته يتكرر منذ المشهد ${prev.sceneId}؛ تختار الخيار المريح لنفسك وتظن أن أحداً لا يراك.`
        : `Same pattern since Scene ${prev.sceneId}—picking the comfortable line and pretending no one sees through it.`;
    }

    return "";
  }

  function buildEvasionPunish(isCorrect, lang) {
    if (isCorrect) return "";
    evasionCount += 1;
    manipulationCount += 1;

    if (lang === "ar") {
      return evasionCount >= 3
        ? `تلاعبك بالإجابات يتكرر (${evasionCount} مرات)؛ لا تختار الحقيقة، بل تنتقي ما يحمي صورتك من الانكسار.`
        : `اختيارك للخيار المريح تلاعبٌ مكشوف؛ التهرب من الاعتراف هو أكبر دليل على أن الوتر أصابك.`;
    }

    return evasionCount >= 3
      ? `Manipulating your answers ${evasionCount} times doesn't hide anything—you're picking whatever keeps your self-image intact.`
      : `Picking the comfortable line is calculated evasion; dodging the truth proves it hit a nerve.`;
  }

  function recordChoice(sceneId, idx, isCorrect) {
    const lang = getLang();
    const archetype = classifyChoice(idx, isCorrect);
    const prev = history.length ? history[history.length - 1] : null;
    const contradiction = buildContradictionLine(prev, { sceneId, archetype }, lang);
    const evasion = buildEvasionPunish(isCorrect, lang);

    if (prev && prev.archetype !== archetype && !isCorrect) {
      manipulationCount += 1;
    }

    history.push({
      sceneId,
      idx,
      isCorrect,
      archetype
    });

    return [contradiction, evasion].filter(Boolean).join("\n");
  }

  function getSignals() {
    const len = history.length;
    const current = len ? { ...history[len - 1] } : null;
    const previous = len > 1 ? { ...history[len - 2] } : null;
    return {
      current,
      previous,
      evasionCount,
      manipulationCount,
      totalRecorded: len
    };
  }

  function getSessionExpose(score = 0, total = 10) {
    const lang = getLang();
    if (!history.length) return "";

    const counts = { detached: 0, excuse: 0, deflect: 0, admit: 0 };
    history.forEach((h) => {
      counts[h.archetype] = (counts[h.archetype] || 0) + 1;
    });

    let dominant = "deflect";
    let maxVal = -1;
    Object.keys(counts).forEach((k) => {
      if (counts[k] > maxVal) {
        maxVal = counts[k];
        dominant = k;
      }
    });

    if (lang === "ar") {
      const manipulationLine = `أعرف أنك كنت تتلاعب بإجاباتك لتبدو أقل هشاشة، وتحاول جاهداً أن تصدّق النسخة المجمّلة التي رسمتها لنفسك (${manipulationCount} مؤشرات تلاعب).`;

      let coreTruth = "حقيقتك التي كنت تجمّلها: تخشى أن تُرى عادياً ومكشوفاً بلا قناع يبرر ترددك وخوفك من النقص.";
      if (dominant === "detached") {
        coreTruth = "حقيقتك التي كنت تجمّلها: تتظاهر بالبرود واللامبالاة كي لا يرى أحد كم يوجعك التجاهل وكم تلهث وراء القبول.";
      } else if (dominant === "excuse") {
        coreTruth = "حقيقتك التي كنت تجمّلها: تحوّل كل زلة إلى «ظرف» أو «سوء فهم» كي لا تواجه أنك كنت السبب في كثيرٍ مما حدث.";
      } else if (dominant === "deflect") {
        coreTruth = "حقيقتك التي كنت تجمّلها: ترفع الهجوم والاعتراض كستار دخاني كلما اقترب أحد من حقيقتك التي تخاف مواجهتها.";
      } else if (dominant === "admit" && score < Math.ceil(total / 2)) {
        coreTruth = "حقيقتك التي كنت تجمّلها: تعترف ببعض الحقيقة لتوهم نفسك بالشجاعة، بينما تترك جوهر ضعفك محمياً خلف الستار.";
      }

      return `${manipulationLine}\n${coreTruth}`;
    }

    const manipulationLineEn = `I know you were manipulating your answers to look less fragile, trying hard to believe the polished version you built for yourself (${manipulationCount} manipulation signals).`;

    let coreTruthEn = "The truth you were polishing: you fear being seen as ordinary and exposed without a mask to excuse your hesitation.";
    if (dominant === "detached") {
      coreTruthEn = "The truth you were polishing: you fake detachment so nobody sees how much being ignored stings and how badly you want validation.";
    } else if (dominant === "excuse") {
      coreTruthEn = "The truth you were polishing: you turn every slip into 'circumstances' or 'misunderstanding' so you never face your own role.";
    } else if (dominant === "deflect") {
      coreTruthEn = "The truth you were polishing: you throw pushback and deflection up as smoke every time someone gets close to what you fear.";
    }

    return `${manipulationLineEn}\n${coreTruthEn}`;
  }

  function reset() {
    history.length = 0;
    evasionCount = 0;
    manipulationCount = 0;
  }

  return {
    recordChoice,
    getSignals,
    getSessionExpose,
    reset
  };
})();
