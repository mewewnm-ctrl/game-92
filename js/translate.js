const Translate = (() => {
  const UI_STRINGS = {
    en: {
      langBtn: "العربية",
      audioOn: "AUDIO: ON",
      audioOff: "AUDIO: OFF",
      studioBtn: "STUDIO",
      closeBtn: "CLOSE",
      enterSub: "WELCOME, STRANGER... ALREADY PLAYING TO LOSE",
      enterBtn: "ENTER",
      enterHint: "Tap ENTER if you think you can handle it",
      startLead: "Ten chapters stand between you and the end. Every answer leaves a trace.",
      beginChapter: "Begin Chapter",
      nextScene: "CONTINUE",
      nextChapter: "NEXT CHAPTER",
      restart: "RESTART",
      playAgain: "PLAY AGAIN",
      backEnter: "BACK TO ENTER",
      editStudio: "EDIT IN STUDIO",
      stateCalm: "STATE: CALM",
      stateWrath: "STATE: WRATH",
      defaultVerdict: "Choose carefully. Every answer exposes what you try to hide.",
      endTitleHigh: "92 BARELY HAD TO RAISE HER VOICE",
      endTitleLow: "92 HEARD EVERY CRACK IN YOUR GUARD",
      endExpelled: "EXPELLED. YOU CAME IN ACTING LIKE YOU HAD SOMETHING TO PROVE AND WALKED OUT SMALLER. GET OUT.",
      endContained: "YOU SURVIVED THIS ROUND. DON'T MISTAKE SURVIVAL FOR SAFETY."
    },
    ar: {
      langBtn: "ENGLISH",
      audioOn: "الصوت: يعمل",
      audioOff: "الصوت: متوقف",
      studioBtn: "الاستوديو",
      closeBtn: "إغلاق",
      enterSub: "أهلاً بك أيها الغريب... أنت تلعب لتخسر منذ البداية",
      enterBtn: "دخول",
      enterHint: "اضغط دخول إذا كنت تظن أنك قادر على تحمّل الأمر",
      startLead: "عشرة فصول تفصلك عن النهاية، وكل إجابة تترك أثراً.",
      beginChapter: "ابدأ الفصل",
      nextScene: "متابعة",
      nextChapter: "الفصل التالي",
      restart: "إعادة البدء",
      playAgain: "العب مجدداً",
      backEnter: "العودة للبداية",
      editStudio: "تعديل في الاستوديو",
      stateCalm: "الحالة: هدوء",
      stateWrath: "الحالة: احتدام",
      defaultVerdict: "اختر بدقة؛ فكل كلمة هنا محسوبة عليك ولا تمر مرور الكرام.",
      endTitleHigh: "92 بالكاد رفعت صوتها أمامك",
      endTitleLow: "92 سمعت كل شرخ في دفاعك",
      endExpelled: "طُردت. دخلت وكأن لديك شيئاً تثبته وخرجت وأنت أصغر مما كنت. اخرج.",
      endContained: "نجوت في هذه الجولة. لا تخلط بين النجاة والأمان."
    }
  };

  function cleanText(str) {
    if (typeof str !== "string") return "";
    return str
      .split("\n")
      .map((line) =>
        line
          .replace(/^\s*\.+\s*/g, "")
          .replace(/\s+\.+(\s|$)/g, "$1")
          .replace(/([A-Za-z\u0600-\u06FF])\s+\.([A-Za-z\u0600-\u06FF])/g, "$1. $2")
          .trim()
      )
      .filter(Boolean)
      .join("\n");
  }

  function getLang(lang) {
    return lang === "ar" ? "ar" : "en";
  }

  function ui(key, lang = "en") {
    const active = getLang(lang);
    const dict = UI_STRINGS[active] || UI_STRINGS.en;
    return cleanText(dict[key] || UI_STRINGS.en[key] || "");
  }

  function field(obj, baseKey, lang = "en") {
    if (!obj || typeof obj !== "object") return "";
    const active = getLang(lang);
    const arVal = obj[`${baseKey}_ar`] || obj[`${baseKey}Ar`];
    const enVal = obj[`${baseKey}_en`] || obj[`${baseKey}En`];
    const fallback = obj[baseKey];

    if (active === "ar") {
      return cleanText(arVal || fallback || enVal || "");
    }
    return cleanText(enVal || fallback || arVal || "");
  }

  function applyDirection(lang = "en") {
    const active = getLang(lang);
    const isAr = active === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) langBtn.textContent = ui("langBtn", active);

    const studioBtn = document.getElementById("studioOpenBtn");
    if (studioBtn) studioBtn.textContent = ui("studioBtn", active);

    const closeStudioBtn = document.getElementById("closeStudioBtn");
    if (closeStudioBtn) closeStudioBtn.textContent = ui("closeBtn", active);

    const enterSub = document.querySelector(".enter-sub");
    if (enterSub) enterSub.textContent = ui("enterSub", active);

    const enterBtn = document.getElementById("enterBtn");
    if (enterBtn) enterBtn.textContent = ui("enterBtn", active);

    const enterHint = document.querySelector(".enter-hint");
    if (enterHint) enterHint.textContent = ui("enterHint", active);

    const startLead = document.querySelector("#view-start .lead");
    if (startLead) startLead.textContent = ui("startLead", active);

    const beginSpan = document.querySelector("#beginChapterBtn span:last-child");
    if (beginSpan) beginSpan.textContent = ui("beginChapter", active);

    const restartBtn = document.getElementById("restartBtn");
    if (restartBtn) restartBtn.textContent = ui("restart", active);

    const playAgainBtn = document.getElementById("playAgainBtn");
    if (playAgainBtn) playAgainBtn.textContent = ui("playAgain", active);

    const backEnterBtn = document.getElementById("backEnterBtn");
    if (backEnterBtn) backEnterBtn.textContent = ui("backEnter", active);

    const openStudioEndBtn = document.getElementById("openStudioEndBtn");
    if (openStudioEndBtn) openStudioEndBtn.textContent = ui("editStudio", active);
  }

  function applyChapterHeader(chapter, index, total, lang = "en") {
    const active = getLang(lang);
    const padded = String((index || 0) + 1).padStart(2, "0");
    const totalPadded = String(total || 10).padStart(2, "0");
    const chapterName = field(chapter, "chapter", active) || `CHAPTER ${padded}`;
    const titleText = field(chapter, "title", active) || `CHAPTER ${padded}`;

    const eyebrowEl = document.getElementById("chapterEyebrow");
    if (eyebrowEl) {
      eyebrowEl.textContent =
        active === "ar"
          ? `${chapterName} (${padded}/${totalPadded})`
          : `${chapterName} (${padded}/${totalPadded})`;
    }

    const titleEl = document.getElementById("sceneTitle");
    if (titleEl) {
      titleEl.textContent = titleText;
    }
  }

  function applySceneItem(sceneItem, lang = "en") {
    const active = getLang(lang);
    const promptEl = document.getElementById("scenePrompt");
    if (!sceneItem || !promptEl) return;

    if (sceneItem.type === "choice") {
      promptEl.textContent = field(sceneItem, "prompt", active);
      return;
    }

    const line = field(sceneItem, "text", active);
    if (sceneItem.type === "system") {
      promptEl.textContent = line;
    } else {
      const speaker = sceneItem.speaker ? `${sceneItem.speaker}: ` : "";
      promptEl.textContent = active === "ar" ? line : `${speaker}${line}`;
    }
  }

  return {
    cleanText,
    ui,
    field,
    applyDirection,
    applyChapterHeader,
    applySceneItem
  };
})();

if (typeof window !== "undefined") {
  window.Translate = Translate;
}
