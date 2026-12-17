const GameState = {
  index: 0,
  score: 0,
  tension: 25,
  bpm: 78,
  wrath: false,
  answered: false,
  lang: "en",
  answers: [],
  lastVerdict: "",
  lastIsCorrect: null,
  selectedIdx: null
};

const AR_PHRASES = {
  "BIG EGO, FRAGILE NERVES": "غرور صاخب وأعصاب هشة",
  "CURATING YOUR OWN MYTH": "صناعة أسطورتك الخاصة",
  "EXCUSE ON STANDBY": "الأعذار في وضع الاستعداد",
  "SECRET SCOREKEEPER": "مراقب النتائج الخفي",
  "SHARP TONGUE, GLASS JAW": "لسان حاد وفك زجاجي",
  "MOVING THE GOALPOSTS": "تغيير قواعد اللعبة",
  "CONVENIENT DETACHMENT": "الانسحاب المريح",
  "FLEXIBLE CONVICTIONS": "قناعات مرنة",
  "AFRAID OF BEING FORGETTABLE": "الخوف من أن تُنسى",
  "THE MASK": "القناع",
  "ALONE IN THE DARK": "وحيداً في الظلام",
  "NEEDING APPROVAL": "الحاجة إلى الاستحسان",
  "Nothing gets under my skin that easily": "لا شيء يستفزني بهذه السهولة",
  "I just don't waste energy reacting": "لا أهدر طاقتي في ردود الفعل",
  "Yeah, it stings more than I let on": "نعم، يلسعني الأمر أكثر مما أُظهر",
  "You're just trying to get a rise out of me": "أنت تحاول فقط إخراجي عن هدوئي",
  "Everyone manages how they come across": "الجميع يتحكم في الطريقة التي يظهر بها",
  "There's nothing fake about how I present myself": "لا يوجد شيء مزيف في الطريقة التي أُظهر نفسي بها",
  "Yeah, I hide the messier parts of myself": "نعم، أُخفي الجوانب الفوضوية من نفسي",
  "You're reading way too much into nothing": "أنت تبالغ في تفسير أشياء لا تعني شيئاً",
  "Bad timing and bad luck happen to everyone": "سوء التوقيت والحظ يحدث للجميع",
  "I had my reasons at the time": "كانت لديّ أسبابي في ذلك الوقت",
  "Yeah, excuses keep me from looking like the fool": "نعم، الأعذار تمنعني من الظهور بمظهر الأحمق",
  "You don't know the full picture": "أنت لا تعرف الصورة الكاملة",
  "I don't compete with anyone": "أنا لا أتنافس مع أحد",
  "I just notice things naturally": "أنا فقط ألاحظ الأمور بشكل طبيعي",
  "Yeah, watching others get what I want bothers me": "نعم، رؤية الآخرين يحصلون على ما أريد يزعجني",
  "That's a cheap shot": "هذه ضربة رخيصة",
  "I'm fine when people are honest with me": "أكون بخير عندما يكون الناس صادقين معي",
  "Tone matters just as much as honesty": "النبرة مهمة تماماً مثل الصدق",
  "Yeah, I hate getting the same energy back": "نعم، أكره أن تُقابلني نفس الطاقة",
  "You're just being antagonizing for sport": "أنت فقط تستفزني بدافع التسلية",
  "Choose carefully. Every answer exposes what you try to hide.": "اختر بدقة؛ فكل كلمة هنا محسوبة عليك ولا تمر مرور الكرام.",
  "YOU CAME BACK INTO THE DARK": "لقد عدت إلى الظلام من جديد",
  "WELCOME, STRANGER... ALREADY PLAYING TO LOSE": "أهلاً بك أيها الغريب... أنت تلعب لتخسر منذ البداية",
  "Tap ENTER if you think you can handle it": "اضغط ENTER إذا كنت تظن أنك قادر على تحمّل الأمر",
  "Ten questions stand between you and the end of this chapter. Every answer leaves a trace.": "عشرة أسئلة تفصلك عن نهاية هذا الفصل، وكل إجابة تترك أثراً."
};

const AR_WORDS = {
  "you're": "أنت",
  "you": "أنت",
  "your": "الخاص بك",
  "yours": "لك",
  "i'm": "أنا",
  "im": "أنا",
  "i've": "لقد",
  "i'll": "سوف",
  "i": "أنا",
  "me": "لي",
  "my": "الخاص بي",
  "mine": "لي",
  "we": "نحن",
  "they": "هم",
  "them": "لهم",
  "their": "الخاص بهم",
  "it's": "إنه",
  "its": "له",
  "it": "هو",
  "that's": "ذلك",
  "that": "ذلك",
  "this": "هذا",
  "these": "هؤلاء",
  "those": "أولئك",
  "don't": "لا",
  "doesn't": "لا",
  "didn't": "لم",
  "can't": "لا أستطيع",
  "won't": "لن",
  "not": "ليس",
  "never": "أبداً",
  "always": "دائماً",
  "only": "فقط",
  "just": "فقط",
  "even": "حتى",
  "still": "ما زال",
  "already": "بالفعل",
  "more": "أكثر",
  "less": "أقل",
  "too": "للغاية",
  "very": "جداً",
  "really": "حقاً",
  "actually": "في الواقع",
  "probably": "على الأرجح",
  "maybe": "ربما",
  "why": "لماذا",
  "what": "ماذا",
  "when": "متى",
  "where": "أين",
  "who": "من",
  "how": "كيف",
  "because": "لأن",
  "if": "إذا",
  "but": "لكن",
  "and": "و",
  "or": "أو",
  "with": "مع",
  "without": "بدون",
  "about": "عن",
  "into": "إلى داخل",
  "from": "من",
  "for": "من أجل",
  "in": "في",
  "on": "على",
  "at": "عند",
  "to": "إلى",
  "of": "من",
  "is": "هو",
  "are": "هم",
  "was": "كان",
  "were": "كانوا",
  "be": "يكون",
  "been": "كان",
  "have": "لدي",
  "has": "لديه",
  "had": "كان لديه",
  "do": "أفعل",
  "does": "يفعل",
  "did": "فعل",
  "say": "تقول",
  "says": "يقول",
  "said": "قال",
  "tell": "أخبر",
  "told": "أخبر",
  "know": "تعرف",
  "knew": "عرفت",
  "think": "تظن",
  "thought": "ظننت",
  "feel": "تشعر",
  "felt": "شعرت",
  "want": "تريد",
  "wanted": "أردت",
  "need": "تحتاج",
  "hide": "تخفي",
  "hiding": "الاختباء",
  "lie": "كذبة",
  "lies": "أكاذيب",
  "lying": "الكذب",
  "truth": "الحقيقة",
  "honest": "صادق",
  "honesty": "الصدق",
  "fake": "مزيف",
  "real": "حقيقي",
  "dark": "الظلام",
  "darkness": "الظلمة",
  "fear": "الخوف",
  "afraid": "خائف",
  "alone": "وحيداً",
  "breath": "النفس",
  "breathing": "يتنفس",
  "heart": "القلب",
  "pulse": "النبض",
  "tension": "التوتر",
  "wrath": "الغضب",
  "anger": "الغضب",
  "angry": "غاضب",
  "mad": "غاضب",
  "hurt": "يؤلم",
  "pain": "الألم",
  "nerve": "وتر",
  "nerves": "الأعصاب",
  "fragile": "هش",
  "ego": "الغرور",
  "mask": "القناع",
  "secret": "سر",
  "secrets": "أسرار",
  "word": "كلمة",
  "words": "كلمات",
  "answer": "إجابة",
  "question": "سؤال",
  "chapter": "فصل",
  "scene": "مشهد",
  "end": "النهاية",
  "score": "النتيجة",
  "win": "تفوز",
  "lose": "تخسر",
  "lost": "خسرت",
  "expelled": "مطرود",
  "trash": "نفاية",
  "out": "للخارج",
  "get": "احصل",
  "got": "حصلت",
  "make": "اصنع",
  "made": "صنع",
  "take": "خذ",
  "took": "أخذ",
  "give": "أعطِ",
  "gave": "أعطى",
  "see": "ترى",
  "saw": "رأى",
  "hear": "تسمع",
  "heard": "سمع",
  "watch": "راقب",
  "watching": "يراقب",
  "wait": "انتظر",
  "waiting": "ينتظر",
  "break": "ينكسر",
  "broken": "مكسور",
  "pathetic": "بائس",
  "cheap": "رخيص",
  "shot": "ضربة",
  "knife": "السكين",
  "blade": "النصل",
  "blood": "الدم",
  "voice": "الصوت",
  "sound": "الصوت",
  "eye": "العين",
  "eyes": "العيون",
  "mind": "العقل",
  "head": "الرأس",
  "face": "الوجه",
  "hand": "اليد",
  "hands": "الأيدي",
  "people": "الناس",
  "person": "شخص",
  "stranger": "غريب",
  "someone": "شخص ما",
  "everyone": "الجميع",
  "nothing": "لا شيء",
  "everything": "كل شيء",
  "something": "شيء ما",
  "way": "طريقة",
  "time": "الوقت",
  "moment": "لحظة",
  "now": "الآن",
  "here": "هنا",
  "there": "هناك",
  "back": "للخلف",
  "again": "مجدداً",
  "before": "قبل",
  "after": "بعد",
  "every": "كل",
  "all": "كل",
  "any": "أي",
  "some": "بعض",
  "no": "لا",
  "yes": "نعم",
  "yeah": "نعم"
};

const CORRECT_REPLIES = [
  "Hit a nerve, didn't it? At least you admitted the knife is real.",
  "Finally a crack of honesty. Don't look so proud—92 still sees through the rest.",
  "That one actually touched the truth. Keep going before your composure slips.",
  "You dropped the shield for half a second. Interesting how quiet the room gets after that."
];

const WRONG_REPLIES = [
  "PATHETIC LIE. You aren't alone in that dark—it's breathing in sync with your fear and waiting for you to break.",
  "Your voice trembled before the sentence even finished. 92 heard every word you tried to swallow.",
  "Defensive and loud. That's usually what people do when the truth gets too close.",
  "Try hiding behind that line again. The pressure in the room just went up."
];

function cleanStrayDots(str) {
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

function translateToArabicSmart(text) {
  const cleaned = cleanStrayDots(text);
  if (!cleaned) return "";

  const exact = AR_PHRASES[cleaned] || AR_PHRASES[cleaned.toUpperCase()];
  if (exact) return exact;

  let out = cleaned;
  const phraseEntries = Object.entries(AR_PHRASES).sort((a, b) => b[0].length - a[0].length);
  for (const [en, ar] of phraseEntries) {
    const escaped = en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "gi");
    out = out.replace(regex, ar);
  }

  out = out.replace(/[A-Za-z']+/g, (token) => {
    const lower = token.toLowerCase();
    if (AR_WORDS[lower]) return AR_WORDS[lower];
    const trimmed = lower.replace(/^'+|'+$/g, "");
    if (AR_WORDS[trimmed]) return AR_WORDS[trimmed];
    return token;
  });

  return cleanStrayDots(out);
}

function safeCall(obj, method, ...args) {
  try {
    if (obj && typeof obj[method] === "function") {
      return obj[method](...args);
    }
  } catch (_) {}
  return undefined;
}

function unlockAudioSafely() {
  try {
    if (typeof AudioSystem !== "undefined" && AudioSystem) {
      if (typeof AudioSystem.unlock === "function") AudioSystem.unlock();
      if (typeof AudioSystem.resume === "function") AudioSystem.resume();
      if (typeof AudioSystem.play === "function") AudioSystem.play();
    }
  } catch (_) {}
}

function getChaptersList() {
  if (typeof CHAPTERS !== "undefined" && Array.isArray(CHAPTERS) && CHAPTERS.length > 0) {
    return CHAPTERS;
  }
  if (Array.isArray(window.CHAPTERS) && window.CHAPTERS.length > 0) {
    return window.CHAPTERS;
  }
  return [];
}

function resolveChoiceCorrectness(chosen, idx) {
  if (!chosen || typeof chosen !== "object") return idx === 0;
  if (typeof chosen.isCorrect === "boolean") return chosen.isCorrect;
  if (typeof chosen.correct === "boolean") return chosen.correct;
  if (typeof chosen.is_correct === "boolean") return chosen.is_correct;
  if (typeof chosen.right === "boolean") return chosen.right;
  if (typeof chosen.score === "number") return chosen.score > 0;
  if (typeof chosen.points === "number") return chosen.points > 0;
  if (chosen.archetype === "truth" || chosen.archetype === "honest" || chosen.type === "truth") {
    return true;
  }
  if (chosen.archetype === "evade" || chosen.archetype === "lie" || chosen.type === "lie") {
    return false;
  }
  return idx === 2 || idx === 0;
}

function getTextByLang(item, field) {
  if (!item) return "";
  const raw =
    GameState.lang === "ar"
      ? item[`${field}_ar`] || item[`${field}Ar`] || item[field] || ""
      : item[`${field}_en`] || item[`${field}En`] || item[field] || "";

  const cleaned = cleanStrayDots(raw);
  return GameState.lang === "ar" ? translateToArabicSmart(cleaned) : cleaned;
}

function applyLangDirection() {
  const isAr = GameState.lang === "ar";
  document.documentElement.lang = isAr ? "ar" : "en";
  document.documentElement.dir = isAr ? "rtl" : "ltr";

  const langBtn = document.getElementById("langToggleBtn");
  if (langBtn) {
    langBtn.textContent = isAr ? "ENGLISH" : "العربية";
  }

  const enterSub = document.querySelector(".enter-sub");
  const enterHint = document.querySelector(".enter-hint");
  const leadEl = document.querySelector("#view-start .lead");
  const beginSpan = document.querySelector("#beginChapterBtn span:last-child");

  if (enterSub) {
    enterSub.textContent = isAr
      ? translateToArabicSmart("WELCOME, STRANGER... ALREADY PLAYING TO LOSE")
      : "WELCOME, STRANGER... ALREADY PLAYING TO LOSE";
  }
  if (enterHint) {
    enterHint.textContent = isAr
      ? translateToArabicSmart("Tap ENTER if you think you can handle it")
      : "Tap ENTER if you think you can handle it";
  }
  if (leadEl) {
    leadEl.textContent = isAr
      ? translateToArabicSmart("Ten questions stand between you and the end of this chapter. Every answer leaves a trace.")
      : "Ten questions stand between you and the end of this chapter. Every answer leaves a trace.";
  }
  if (beginSpan) {
    beginSpan.textContent = isAr ? "ابدأ الفصل" : "Begin Chapter";
  }
}

function updateDreadAtmosphere(tension, isWrath) {
  const normalized = Math.max(0, Math.min(100, tension)) / 100;
  const opacity = (0.14 + normalized * 0.42).toFixed(2);
  const pulseSec = (2.6 - normalized * 1.45).toFixed(2);

  document.documentElement.style.setProperty("--dread-opacity", opacity);
  document.documentElement.style.setProperty("--pulse-speed", `${pulseSec}s`);
  document.body.classList.toggle("state-wrath", isWrath);
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const el = document.getElementById(viewId);
  if (el) el.classList.add("active");
}

function spawnPinkSoftHearts(count = 12) {
  const container = document.getElementById("yandereHearts");
  if (!container) return;

  const softSymbols = ["♡", "♥", "❥"];

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "pink-soft-heart";
    heart.textContent = softSymbols[i % softSymbols.length];

    heart.style.left = `${Math.round(Math.random() * 88 + 6)}%`;
    heart.style.bottom = `${Math.round(Math.random() * 22 + 6)}%`;
    heart.style.fontSize = `${Math.round(Math.random() * 8 + 13)}px`;
    heart.style.setProperty("--dur", `${(Math.random() * 1.0 + 2.1).toFixed(2)}s`);
    heart.style.setProperty("--drift-x", `${Math.round((Math.random() - 0.5) * 26)}px`);

    container.appendChild(heart);
    window.setTimeout(() => heart.remove(), 3300);
  }
}

function triggerSensoryHit(isWrong = false) {
  const card = document.getElementById("storyCard");

  if (isWrong) {
    const smear = document.getElementById("bloodSmear");
    if (smear) {
      smear.classList.remove("active");
      void smear.offsetWidth;
      smear.classList.add("active");
      window.setTimeout(() => smear.classList.remove("active"), 1550);
    }

    if (card) {
      card.classList.remove("dread-shake");
      void card.offsetWidth;
      card.classList.add("dread-shake");
      window.setTimeout(() => card.classList.remove("dread-shake"), 300);
    }

    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      try { navigator.vibrate([45, 50, 75]); } catch (_) {}
    }
  } else {
    spawnPinkSoftHearts(12);
  }

  if (typeof Atmosphere !== "undefined") {
    safeCall(Atmosphere, "pulseTension", GameState.tension);
  }
}

function updateHeartsRow() {
  const t = Number(GameState.tension) || 0;
  const hearts = t >= 85 ? "❥" : t >= 55 ? "❥ ❥" : "❥ ❥ ❥";
  document.querySelectorAll(".hearts-row").forEach((row) => {
    row.textContent = hearts;
  });
}

function renderHUD() {
  const t = Math.max(0, Math.min(100, Number(GameState.tension) || 0));
  const bpm = Math.max(55, Math.min(195, Number(GameState.bpm) || 78));
  const isWrath = Boolean(GameState.wrath || t >= 70);
  const isAr = GameState.lang === "ar";

  updateDreadAtmosphere(t, isWrath);

  const tensionChip = document.getElementById("tensionChip");
  const pulseChip = document.getElementById("pulseChip");
  const audioStateChip = document.getElementById("audioStateChip");
  const startTensionLabel = document.getElementById("startTensionLabel");
  const tensionBar = document.getElementById("tensionBar");
  const footerMode = document.getElementById("footerMode");
  const footerScore = document.getElementById("footerScore");
  const restartBtn = document.getElementById("restartBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (tensionChip) tensionChip.textContent = `TENSION: ${t}%`;
  if (pulseChip) pulseChip.textContent = `PULSE: ${bpm} BPM`;
  if (audioStateChip) audioStateChip.textContent = isWrath ? "AUDIO: HUM WRATH" : "AUDIO: AMBIENT";
  if (startTensionLabel) startTensionLabel.textContent = `${t}%`;
  if (tensionBar) tensionBar.style.width = `${t}%`;
  if (footerMode) {
    footerMode.textContent = isAr
      ? (isWrath ? "الحالة: احتدام" : "الحالة: هدوء")
      : (isWrath ? "STATE: WRATH" : "STATE: CALM");
  }
  if (footerScore) footerScore.textContent = `SCORE: ${GameState.score}`;
  if (restartBtn) restartBtn.textContent = isAr ? "إعادة البدء" : "RESTART";
  if (nextBtn) nextBtn.textContent = isAr ? "الفصل التالي" : "NEXT CHAPTER";

  updateHeartsRow();

  if (typeof Atmosphere !== "undefined") {
    safeCall(Atmosphere, "setTension", t);
    safeCall(Atmosphere, "setWrath", isWrath);
  }
  if (typeof AudioSystem !== "undefined") {
    safeCall(AudioSystem, "setMode", isWrath ? "wrath" : "ambient");
  }
}

function buildChoiceReactionText(ch, chosen, idx, isCorrect, record) {
  const direct =
    getTextByLang(chosen, "verdict") ||
    getTextByLang(chosen, "response") ||
    getTextByLang(chosen, "reply") ||
    getTextByLang(chosen, "reaction") ||
    "";

  const verdict =
    (typeof Verdicts !== "undefined" &&
      (safeCall(Verdicts, "build", ch, chosen, GameState) ||
        safeCall(Verdicts, "getVerdict", ch, chosen, GameState) ||
        safeCall(Verdicts, "evaluate", ch, chosen, GameState))) ||
    "";

  const mirror =
    (typeof MirrorSystem !== "undefined" &&
      (safeCall(MirrorSystem, "getReaction", record, GameState) ||
        safeCall(MirrorSystem, "buildReaction", record, GameState))) ||
    "";

  const pool = isCorrect ? CORRECT_REPLIES : WRONG_REPLIES;
  const dynamicLine = pool[(GameState.index + idx) % pool.length];

  const merged = [direct || verdict, mirror].filter(Boolean).join("\n\n");
  return cleanStrayDots(merged || dynamicLine);
}

function renderScene() {
  const chapters = getChaptersList();
  if (!chapters.length) return;

  if (GameState.index >= chapters.length) {
    showEndScreen();
    return;
  }

  GameState.answered = false;
  GameState.lastVerdict = "";
  GameState.lastIsCorrect = null;
  GameState.selectedIdx = null;

  const ch = chapters[GameState.index];
  const padded = String(GameState.index + 1).padStart(2, "0");
  const totalPadded = String(chapters.length).padStart(2, "0");
  const isAr = GameState.lang === "ar";

  const eyebrowEl = document.getElementById("chapterEyebrow");
  const titleEl = document.getElementById("sceneTitle");
  const promptEl = document.getElementById("scenePrompt");
  const choicesList = document.getElementById("choicesList");
  const verdictBox = document.getElementById("verdictBox");
  const nextBtn = document.getElementById("nextBtn");

  const chapterHeading = getTextByLang(ch, "chapter") || getTextByLang(ch, "eyebrow") || `CHAPTER ${padded}`;
  if (eyebrowEl) {
    eyebrowEl.textContent = isAr
      ? `الفصل ${padded} / ${totalPadded} // ${chapterHeading}`
      : `CHAPTER ${padded} / ${totalPadded} // ${chapterHeading}`;
  }
  if (titleEl) titleEl.textContent = getTextByLang(ch, "title") || `CHAPTER ${padded}`;
  if (promptEl) promptEl.textContent = getTextByLang(ch, "prompt") || "";

  if (verdictBox) {
    verdictBox.classList.remove("alert");
    const rawForecast =
      (typeof DreadSystem !== "undefined" &&
        (safeCall(DreadSystem, "getForecast", ch, GameState) ||
          safeCall(DreadSystem, "buildForecast", ch, GameState))) ||
      "Choose carefully. Every answer exposes what you try to hide.";
    const cleanedForecast = cleanStrayDots(rawForecast);
    verdictBox.textContent = isAr ? translateToArabicSmart(cleanedForecast) : cleanedForecast;
  }

  if (nextBtn) {
    nextBtn.style.display = "none";
    nextBtn.textContent = isAr ? "الفصل التالي" : "NEXT CHAPTER";
  }

  if (choicesList) {
    choicesList.innerHTML = "";
    const choices = Array.isArray(ch.choices) ? ch.choices : [];
    choices.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-item";

      const ico = document.createElement("span");
      ico.className = "ico";
      ico.setAttribute("aria-hidden", "true");
      ico.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>`;

      const labelEl = document.createElement("span");
      labelEl.textContent = getTextByLang(choice, "label") || `Option ${idx + 1}`;

      btn.appendChild(ico);
      btn.appendChild(labelEl);
      btn.addEventListener("click", () => {
        unlockAudioSafely();
        selectAnswer(idx, btn);
      });
      choicesList.appendChild(btn);
    });
  }

  renderHUD();

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "onSceneEnter");
  }
}

function selectAnswer(idx, btn) {
  unlockAudioSafely();

  const chapters = getChaptersList();
  const ch = chapters[GameState.index] || {};
  const choices = Array.isArray(ch.choices) ? ch.choices : [];
  const chosen = choices[idx] || {};
  const isCorrect = resolveChoiceCorrectness(chosen, idx);
  const isAr = GameState.lang === "ar";
  const isFirstPickInScene = !GameState.answered;

  GameState.answered = true;
  GameState.selectedIdx = idx;

  document.querySelectorAll("#choicesList .choice-item").forEach((b, i) => {
    b.classList.remove("is-correct", "is-wrong", "is-dimmed");
    if (i !== idx) {
      b.classList.add("is-dimmed");
    }
  });

  const record = {
    chapterIndex: GameState.index,
    choiceIndex: idx,
    label: getTextByLang(chosen, "label") || chosen.label || "",
    isCorrect,
    archetype: chosen.archetype || (isCorrect ? "truth" : "evade")
  };
  GameState.answers.push(record);

  if (isCorrect) {
    if (isFirstPickInScene) GameState.score += 1;
    GameState.tension = Math.max(10, Math.min(100, GameState.tension - 3));
    GameState.bpm = Math.max(68, Math.min(185, GameState.bpm - 3));
    if (GameState.tension < 70) GameState.wrath = false;
    if (btn) btn.classList.add("is-correct");
    triggerSensoryHit(false);
  } else {
    GameState.tension = Math.min(100, GameState.tension + 15);
    GameState.bpm = Math.min(190, GameState.bpm + 16);
    if (GameState.tension >= 70) GameState.wrath = true;
    if (btn) btn.classList.add("is-wrong");
    triggerSensoryHit(true);
  }

  if (typeof MirrorSystem !== "undefined") {
    safeCall(MirrorSystem, "recordChoice", record);
    safeCall(MirrorSystem, "record", record);
  }

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "handleAnswer", {
      chapterIndex: GameState.index,
      idx,
      isCorrect,
      archetype: record.archetype
    });
  }

  const combinedRaw = buildChoiceReactionText(ch, chosen, idx, isCorrect, record);
  GameState.lastVerdict = combinedRaw;
  GameState.lastIsCorrect = isCorrect;

  const verdictBox = document.getElementById("verdictBox");
  if (verdictBox) {
    verdictBox.textContent = isAr ? translateToArabicSmart(combinedRaw) : combinedRaw;
    verdictBox.classList.toggle("alert", !isCorrect);
  }

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.style.display = "inline-flex";
    nextBtn.style.justifyContent = "center";
  }

  renderHUD();
}

function goToNextScene() {
  unlockAudioSafely();
  const card = document.getElementById("storyCard");
  if (card) {
    card.classList.add("scene-transitioning");
    window.setTimeout(() => {
      GameState.index += 1;
      const chapters = getChaptersList();
      if (GameState.index >= chapters.length) {
        showEndScreen();
      } else {
        renderScene();
      }
      card.classList.remove("scene-transitioning");
    }, 220);
    return;
  }

  GameState.index += 1;
  const chapters = getChaptersList();
  if (GameState.index >= chapters.length) {
    showEndScreen();
  } else {
    renderScene();
  }
}

function showEndScreen() {
  const chapters = getChaptersList();
  const total = chapters.length || 10;
  const score = GameState.score;
  const isAr = GameState.lang === "ar";
  const expulsionPct = Math.max(0, Math.min(100, Math.round(((total - score) / total) * 100)));

  const endTitle = document.getElementById("endTitle");
  const endSummary = document.getElementById("endSummary");
  const expulsionValue = document.getElementById("expulsionValue");
  const expulsionBar = document.getElementById("expulsionBar");
  const expulsionTaunt = document.getElementById("expulsionTaunt");

  if (endTitle) {
    endTitle.textContent = isAr
      ? (score >= Math.ceil(total * 0.6) ? "92 بالكاد رفعت صوتها أمامك" : "92 سمعت كل شرخ في دفاعك")
      : (score >= Math.ceil(total * 0.6) ? "92 BARELY HAD TO RAISE HER VOICE" : "92 HEARD EVERY CRACK IN YOUR GUARD");
  }
  if (endSummary) {
    endSummary.textContent = isAr
      ? `النتيجة: ${score}/${total} — التوتر: ${GameState.tension}% — النبض: ${GameState.bpm} BPM.`
      : `Score: ${score}/${total} — Tension: ${GameState.tension}% — Pulse: ${GameState.bpm} BPM.`;
  }
  if (expulsionValue) {
    expulsionValue.textContent =
      expulsionPct >= 50 ? `${expulsionPct}% — EXPELLED` : `${expulsionPct}% — CONTAINED`;
  }
  if (expulsionBar) {
    expulsionBar.style.width = `${expulsionPct}%`;
  }
  if (expulsionTaunt) {
    expulsionTaunt.textContent =
      expulsionPct >= 50
        ? (isAr
            ? "طُردت. كل هذه الثقة المصطنعة وفي النهاية انتهى بك الأمر مطروحاً كالنفاية. اخرج."
            : "EXPELLED. ALL THAT FAKE CONFIDENCE AND YOU STILL ENDED UP THROWN OUT LIKE TRASH. GET OUT.")
        : (isAr
            ? "نجوت في هذه الجولة. لا تخلط بين النجاة والأمان."
            : "YOU SURVIVED THIS ROUND. DON'T MISTAKE SURVIVAL FOR SAFETY.");
  }

  showView("view-end");
  renderHUD();

  if (typeof ExpressionEngine !== "undefined") {
    safeCall(ExpressionEngine, "onEndScreen", score, total);
  }
}

function resetGameState() {
  GameState.index = 0;
  GameState.score = 0;
  GameState.tension = 25;
  GameState.bpm = 78;
  GameState.wrath = false;
  GameState.answered = false;
  GameState.answers = [];
  GameState.lastVerdict = "";
  GameState.lastIsCorrect = null;
  GameState.selectedIdx = null;

  if (typeof MirrorSystem !== "undefined") safeCall(MirrorSystem, "reset");
  if (typeof ExpressionEngine !== "undefined") safeCall(ExpressionEngine, "reset");

  renderHUD();
}

function refreshActiveLanguage() {
  applyLangDirection();
  const storyActive = document.getElementById("view-story")?.classList.contains("active");
  const endActive = document.getElementById("view-end")?.classList.contains("active");

  if (storyActive) {
    const chapters = getChaptersList();
    const ch = chapters[GameState.index];
    if (!ch) return;

    const padded = String(GameState.index + 1).padStart(2, "0");
    const totalPadded = String(chapters.length).padStart(2, "0");
    const isAr = GameState.lang === "ar";

    const eyebrowEl = document.getElementById("chapterEyebrow");
    const titleEl = document.getElementById("sceneTitle");
    const promptEl = document.getElementById("scenePrompt");
    const verdictBox = document.getElementById("verdictBox");

    const chapterHeading = getTextByLang(ch, "chapter") || getTextByLang(ch, "eyebrow") || `CHAPTER ${padded}`;
    if (eyebrowEl) {
      eyebrowEl.textContent = isAr
        ? `الفصل ${padded} / ${totalPadded} // ${chapterHeading}`
        : `CHAPTER ${padded} / ${totalPadded} // ${chapterHeading}`;
    }
    if (titleEl) titleEl.textContent = getTextByLang(ch, "title");
    if (promptEl) promptEl.textContent = getTextByLang(ch, "prompt");

    const choiceButtons = Array.from(document.querySelectorAll("#choicesList .choice-item"));
    const choices = Array.isArray(ch.choices) ? ch.choices : [];
    choiceButtons.forEach((btn, idx) => {
      const span = btn.querySelector("span:last-child");
      if (span && choices[idx]) {
        span.textContent = getTextByLang(choices[idx], "label");
      }
    });

    if (verdictBox) {
      if (GameState.answered && GameState.lastVerdict) {
        verdictBox.textContent = isAr
          ? translateToArabicSmart(GameState.lastVerdict)
          : GameState.lastVerdict;
      } else {
        const rawForecast =
          (typeof DreadSystem !== "undefined" &&
            (safeCall(DreadSystem, "getForecast", ch, GameState) ||
              safeCall(DreadSystem, "buildForecast", ch, GameState))) ||
          "Choose carefully. Every answer exposes what you try to hide.";
        const cleanedForecast = cleanStrayDots(rawForecast);
        verdictBox.textContent = isAr ? translateToArabicSmart(cleanedForecast) : cleanedForecast;
      }
    }

    renderHUD();
  } else if (endActive) {
    showEndScreen();
  } else {
    renderHUD();
  }
}

function bindUIEvents() {
  const beginBtn = document.getElementById("beginChapterBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backEnterBtn = document.getElementById("backEnterBtn");
  const studioOpenBtn = document.getElementById("studioOpenBtn");
  const openStudioEndBtn = document.getElementById("openStudioEndBtn");
  const closeStudioBtn = document.getElementById("closeStudioBtn");
  const studioDrawer = document.getElementById("studioDrawer");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const langToggleBtn = document.getElementById("langToggleBtn");

  document.addEventListener("pointerdown", unlockAudioSafely, { once: true });

  if (beginBtn) {
    beginBtn.addEventListener("click", () => {
      unlockAudioSafely();
      resetGameState();
      showView("view-story");
      renderScene();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", goToNextScene);
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      unlockAudioSafely();
      resetGameState();
      renderScene();
    });
  }

  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", () => {
      unlockAudioSafely();
      resetGameState();
      showView("view-story");
      renderScene();
    });
  }

  if (backEnterBtn) {
    backEnterBtn.addEventListener("click", () => {
      resetGameState();
      showView("view-enter");
    });
  }

  if (studioOpenBtn && studioDrawer) {
    studioOpenBtn.addEventListener("click", () => {
      studioDrawer.classList.add("open");
      studioDrawer.setAttribute("aria-hidden", "false");
    });
  }

  if (openStudioEndBtn && studioDrawer) {
    openStudioEndBtn.addEventListener("click", () => {
      studioDrawer.classList.add("open");
      studioDrawer.setAttribute("aria-hidden", "false");
    });
  }

  if (closeStudioBtn && studioDrawer) {
    closeStudioBtn.addEventListener("click", () => {
      studioDrawer.classList.remove("open");
      studioDrawer.setAttribute("aria-hidden", "true");
    });
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener("click", () => {
      unlockAudioSafely();
      if (typeof AudioSystem !== "undefined" && typeof AudioSystem.toggle === "function") {
        const muted = AudioSystem.toggle();
        audioToggleBtn.textContent = muted ? "AUDIO: OFF" : "AUDIO: ON";
        return;
      }
      const isOn = audioToggleBtn.textContent.includes("ON");
      audioToggleBtn.textContent = isOn ? "AUDIO: OFF" : "AUDIO: ON";
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      unlockAudioSafely();
      GameState.lang = GameState.lang === "en" ? "ar" : "en";
      refreshActiveLanguage();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLangDirection();
  bindUIEvents();
  renderHUD();
});
