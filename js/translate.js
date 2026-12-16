const TranslationSystem = (() => {
  const STORAGE_KEY = "game92_lang";
  let currentLang = "en";

  const UI_STRINGS = {
    en: {
      langBtn: "العربية",
      enterSub: "WELCOME, STRANGER... ALREADY PLAYING TO LOSE?",
      enterHint: "Tap ENTER if you think you can handle it",
      startLead: "Four questions stand between you and the end of this chapter. Every answer leaves a trace.",
      beginChapter: "Begin Chapter",
      verdictDefault: "Choose carefully. Nothing here goes unnoticed.",
      nextBtn: "CONTINUE",
      restartBtn: "RESTART",
      playAgainBtn: "PLAY CHAPTERS AGAIN",
      backEnterBtn: "BACK TO ENTER",
      openStudioEndBtn: "EDIT IN STUDIO",
      endTitle: "92 HEARD EVERY CRACK IN YOUR GUARD",
      expulsionLabel: "EXPULSION INDEX",
      sessionClosed: "92 // SESSION CLOSED",
      modeCalm: "MODE: CALM",
      modeWrath: "MODE: WRATH"
    },
    ar: {
      langBtn: "ENGLISH",
      enterSub: "أهلاً بك أيها الغريب... أتظن أنك دخلت لتنتصر؟",
      enterHint: "اضغط ENTER إن كنت تظن أنك تقوى على المواجهة",
      startLead: "أربعة أسئلة تفصلك عن نهاية هذا الفصل، وكل إجابة تترك أثراً لا يُمحى.",
      beginChapter: "ابدأ المواجهة",
      verdictDefault: "اختر بدقة؛ فكل كلمة هنا محسوبة عليك ولا تمر مرور الكرام.",
      nextBtn: "المشهد التالي",
      restartBtn: "إعادة البدء",
      playAgainBtn: "أعد اللعب من جديد",
      backEnterBtn: "العودة للبداية",
      openStudioEndBtn: "تعديل في الاستوديو",
      endTitle: "سمعت ٩٢ كل تصدّع في قناعك",
      expulsionLabel: "مؤشر الطرد والانكشاف",
      sessionClosed: "٩٢ // أُغلقت الجلسة",
      modeCalm: "الحالة: هدوء حذر",
      modeWrath: "الحالة: احتدام وغضب"
    }
  };

  const CHAPTER_AR = {
    1: {
      title: "لهفةٌ فاضحةٌ على مظهر اللامبالاة",
      prompt: "تدخل وكأن شيئاً لا يمسك، بينما يفضحك كل تفصيلٍ صريح. وما إن يخبو التصفيق حتى يبدأ قناعك بالحكّة. مَن الذي تحاول إقناعه حقاً؟",
      choices: [
        {
          label: "لا يهمني ما يقوله الناس عني.",
          roast: "مَن لا يبالي حقاً لا يجعل اللامبالاة درعاً يرفعه في كل جملة؛ اهتمامك يرشح من دفاعك قبل أن تنطق."
        },
        {
          label: "أنا هادئ بطبعي فحسب.",
          roast: "الهدوء الحقيقي لا يحتاج إلى بروفة؛ أنت تكتم أنفاسك كي لا يلحظ أحد سرعة اهتزازك."
        },
        {
          label: "نعم، يغيظني أن أُتجاهل أو أُستصغر.",
          roast: "اعترافك لا يمنحك صلابة؛ بل يؤكد كم يجوع غرورك في اللحظة التي يتحول فيها الضوء عنك."
        },
        {
          label: "هذا إسقاطٌ منك، لا أكثر.",
          roast: "ادعاء «الإسقاط» حيلة كسولة حين يُصاب الوتر الذي أردت إخفاءه تماماً."
        }
      ],
      rightLine: "انظر كيف يتشقق قناع اللامبالاة حين يُكشف ظمؤك للانتباه؛ الإقرار بالضعف لا يجعلك منيعاً، بل يفضح رقة جلدك.",
      wrongLine: "أن تتصنع البرود وارتباكك يفضحك من أول سطر أمرٌ محرج؛ الجميع يرى الفجوة بين ادعائك وبين ارتجافك الحقيقي."
    },
    2: {
      title: "إلقاء التبعة على كل شيءٍ إلا المرآة",
      prompt: "كلما اختلّ الميزان أخرجت قائمةً أنيقةً تبرئك: ظروف، مزاج، أو الآخرون—أيّ شيءٍ سوى النظر مباشرةً إلى خياراتك أنت.",
      choices: [
        {
          label: "الظروف كانت ضدي بالفعل.",
          roast: "في جيبك «ظرفٌ» جاهز كلما حضرت المساءلة؛ غريبٌ كيف تتهم القدر دائماً قبل أن تتهم نفسك."
        },
        {
          label: "فعلتُ ما بدا منطقياً حينها.",
          roast: "«كان منطقياً حينها» ذريعة مريحة لتبرير العادات السيئة دون تعلّم درسٍ واحد منها."
        },
        {
          label: "نعم، أُحيل اللوم كي لا أقرّ بخطئي.",
          roast: "أخيراً نطقت بما تخفيه؛ التهرب من التبعة يبدو مريحاً للحظة، ثم يجعلك صغيراً ومكشوف التوقع."
        },
        {
          label: "أنت تبسّط ما جرى بأكثر مما يحتمل.",
          roast: "لا تبسيط مُخلّ هنا؛ أنت وحدك مَن يعقّد الحكاية كلما جعلتها الحقيقة البسيطة تبدو سيئة."
        }
      ],
      rightLine: "إذن أنت تدرك أنك تحوّل اللوم لحماية كبريائك؛ الاعتراف لا يمحو التكرار، بل يثبت ثقل الإقرار بالخطأ عليك.",
      wrongLine: "أن تلوم كل ما حولك ثم تكرر الزلة ذاتها مشهدٌ هزلي؛ أنت لا تريد حلاً، بل تصفيقاً على التهرب."
    },
    3: {
      title: "غرورٌ يعلو على الحقيقة",
      prompt: "تتحدث وكأنك سابقٌ للجميع بعشر خطوات، وأصغر اعتراضٍ يجعلك تلهث لإعادة صياغة موقفك. غرورٌ ضخم بلا سندٍ يرهق مَن يراقبه.",
      choices: [
        {
          label: "من حقي أن أتمسك بموقفي.",
          roast: "الثبات على المبدأ شأن، والتشبث بنقطةٍ واهية خوفاً من فقدان ماء الوجه شأنٌ آخر؛ هذا عنادٌ لا حصافة."
        },
        {
          label: "أنا واثقٌ بنفسي، ولا عيب في ذلك.",
          roast: "الثقة الحقيقية لا تنفعل بهذه السرعة؛ ما تسميه ثقةً ليس سوى ضجيجٍ يحاول إسكات الشك."
        },
        {
          label: "نعم، غروري يعترض طريقي أكثر مما أقرّ.",
          roast: "غرورك يدير المشهد ثم يتركك لترميم الفوضى؛ وحتى في اعترافك تبدو وكأنك تحميه."
        },
        {
          label: "أنت تحاول إسقاطي فحسب.",
          roast: "لا حاجة لإسقاط جدارٍ هو في أصله أجوف؛ دخلت منتفخاً ثم انطويت مع أول ضغط."
        }
      ],
      rightLine: "حسناً، اعترفت أخيراً بأن غرورك يقودك؛ والمؤسف أن إدراكك لذلك لا يمنعك من السقوط في الفخ نفسه.",
      wrongLine: "نفخ الصدر عند كل مساءلة لا يزيد إلا اتساع الشقوق؛ مظهرك أكثر هشاشةً مما تتوهم."
    },
    4: {
      title: "مكشوفٌ عند خط النهاية",
      prompt: "الاستعراض، والتبريرات، والبرود المصطنع باتت جميعها مكشوفةً الآن. جرّد نفسك من التمثيل—ماذا يبقى حين لا يشتري أحدٌ المسرحية؟",
      choices: [
        {
          label: "أنا راضٍ عن نفسي كما أنا.",
          roast: "لو كنت راضياً حقاً لما أصابك كل هذا في مقتل؛ أنت تجادل صورتك في المرآة."
        },
        {
          label: "هذا كله مجرد ألعابٍ نفسية.",
          roast: "تسميتها «ألعاباً نفسية» أسهل من الاعتراف بأنك مشيت إلى تناقضاتك بقدميك دون أن تطرف."
        },
        {
          label: "نعم، أختبئ خلف واجهةٍ حين أشعر بالانكشاف.",
          roast: "عجيبٌ كيف تسقط الواجهة فور انحصارك؛ الاحتماء بالهيئة ينفع فقط حتى يُكشف زيفها."
        },
        {
          label: "لقد اكتفيتُ من مجاراة هذا.",
          roast: "الانسحاب بدعوى الملل لا يمحو أنك قُرئت ككتابٍ مفتوح؛ دخلت صاخباً وخرجت مكشوفاً."
        }
      ],
      rightLine: "اعترفت أخيراً بأنك تختبئ خلف واجهةٍ حين تُكشف؛ وحتى الآن ما زلت تحاول تخفيف وقع الضربة.",
      wrongLine: "ادعاء التعالي ونبضك يتسارع يختصر كل شيء؛ جئت تختبر المكان فانتهى بك الأمر إلى فضح نفسك."
    }
  };

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}
    document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", currentLang);
  }

  function toggleLang() {
    setLang(currentLang === "en" ? "ar" : "en");
    return currentLang;
  }

  function initLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") {
        setLang(saved);
        return;
      }
    } catch (_) {}
    setLang("en");
  }

  function t(key) {
    const pack = UI_STRINGS[currentLang] || UI_STRINGS.en;
    return pack[key] || UI_STRINGS.en[key] || "";
  }

  function localizeChapter(ch) {
    if (!ch || currentLang !== "ar") return ch;
    const mapped = CHAPTER_AR[ch.id];
    if (!mapped) return ch;

    return {
      ...ch,
      title: mapped.title || ch.title,
      prompt: mapped.prompt || ch.prompt,
      rightLine: mapped.rightLine || ch.rightLine,
      wrongLine: mapped.wrongLine || ch.wrongLine,
      choices: (ch.choices || []).map((choice, idx) => {
        const arChoice = mapped.choices && mapped.choices[idx];
        return {
          ...choice,
          label: (arChoice && arChoice.label) || choice.label,
          roast: (arChoice && arChoice.roast) || choice.roast
        };
      })
    };
  }

  function localizeExpulsion(verdict, score, total) {
    if (currentLang !== "ar" || !verdict) return verdict;
    const pct = Number(verdict.percentage || 100);

    if (pct >= 100) {
      return {
        ...verdict,
        label: "١٠٠٪ — طُرِدتَ بالكامل",
        taunt: `طُردتَ بنسبة ١٠٠٪ (${score}/${total}). لا وعيَ ذاتي، وغرورٌ أجوف، وكل ذريعةٍ تهاوت عند أول مواجهة. انصرف.`
      };
    }
    if (pct >= 90) {
      return {
        ...verdict,
        label: "٩٢٪ — طُرِدتَ من المشهد",
        taunt: `طُردتَ بنسبة ٩٢٪ (${score}/${total}). دخلت متعالياً وخرجت مكشوفاً في كل منعطف؛ أسقط التمثيل وغادر.`
      };
    }
    if (pct >= 75) {
      return {
        ...verdict,
        label: "٧٨٪ — على حافة الطرد",
        taunt: `مؤشر الطرد ٧٨٪ (${score}/${total}). أنصاف الحقائق والمواقف الدفاعية لا تشفع لك هنا؛ ما زلت معلقاً بخيطٍ واهٍ.`
      };
    }
    return {
      ...verdict,
      label: "٦٠٪ — منكشفٌ بالكامل",
      taunt: `مؤشر الانكشاف ٦٠٪ (${score}/${total}). حتى حين اعترفت بالحقيقة كان سماعها موجعاً؛ لا تغترّ بنفسك.`
    };
  }

  return {
    initLang,
    getLang,
    setLang,
    toggleLang,
    t,
    localizeChapter,
    localizeExpulsion
  };
})();
