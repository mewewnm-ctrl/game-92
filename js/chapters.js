const CHAPTERS = [
  {
    id: 1,
    chapter_en: "CHAPTER 01 // FIRST CONTACT",
    chapter_ar: "الفصل 01 // أول تواصل",
    title_en: "You shouldn't be here.",
    title_ar: "لم يكن يفترض أن تكون هنا.",
    scenes: [
      {
        id: "c1_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "Oh. Someone actually showed up.",
        text_ar: "أوه. ظهر شخص ما بالفعل."
      },
      {
        id: "c1_s2",
        type: "dialogue",
        speaker: "92",
        text_en: "I was starting to think this place only attracted people who open things and immediately regret it.",
        text_ar: "كنت أظن أن هذا المكان لا يجذب إلا من يفتحون الأشياء ثم يندمون فوراً."
      },
      {
        id: "c1_s3",
        type: "dialogue",
        speaker: "92",
        text_en: "Look at you. Already trying to work out what kind of person I am.",
        text_ar: "انظر إلى نفسك. تحاول من الآن تخمين أي نوع من الأشخاص أنا."
      },
      {
        id: "c1_s4",
        type: "dialogue",
        speaker: "92",
        text_en: "You do that a lot, don't you? Decide what someone thinks of you before they've even said anything.",
        text_ar: "تفعل ذلك كثيراً، أليس كذلك؟ تحكم بما يظنه الآخرون فيك قبل أن ينطقوا بكلمة واحدة."
      },
      {
        id: "c1_s5",
        type: "system",
        text_en: "92 is typing...",
        text_ar: "92 تكتب الآن..."
      },
      {
        id: "c1_s6",
        type: "dialogue",
        speaker: "92",
        text_en: "You came here expecting something strange you could laugh at later. Now you're checking every detail. That's embarrassing.",
        text_ar: "أتيت إلى هنا متوقعاً شيئاً غريباً تضحك عليه لاحقاً، والآن تراقب كل تفصيل. هذا محرج."
      },
      {
        id: "c1_choice",
        type: "choice",
        prompt_en: "Choose how to introduce yourself.",
        prompt_ar: "اختر كيف تعرّف عن نفسك.",
        choices: [
          {
            id: "give_name",
            isCorrect: true,
            archetype: "truth",
            text_en: "Give my real name.",
            text_ar: "أعطي اسمي الحقيقي.",
            response_en: "A name. How brave. You really think handing over three letters makes you look bold?",
            response_ar: "اسم. كم هذا شجاع. أتظن حقاً أن رمي بضعة أحرف يجعلك تبدو جريئاً؟"
          },
          {
            id: "fake_name",
            isCorrect: false,
            archetype: "evade",
            text_en: "Give a fake name.",
            text_ar: "أعطي اسماً مزيفاً.",
            response_en: "Oh, a fake name. That's adorable. You couldn't even sit here without pretending to be someone else.",
            response_ar: "أوه، اسم مزيف. هذا مثير للشفقة. لم تستطع حتى الجلوس هنا من دون أن تتظاهر بأنك شخص آخر."
          },
          {
            id: "refuse",
            isCorrect: false,
            archetype: "deflect",
            text_en: "I'm not telling you.",
            text_ar: "لن أخبرك.",
            response_en: "Then don't. I wasn't asking because I needed your permission.",
            response_ar: "إذن لا تفعل. لم أكن أسأل لأنني أحتاج إذنك."
          }
        ]
      }
    ]
  },

  {
    id: 2,
    chapter_en: "CHAPTER 02 // BAD IMPRESSION",
    chapter_ar: "الفصل 02 // انطباع سيئ",
    title_en: "You really thought that would work?",
    title_ar: "هل ظننت حقاً أن ذلك سينفع؟",
    scenes: [
      {
        id: "c2_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "You're back. I didn't expect restraint from you, and sure enough, here you are.",
        text_ar: "لقد عدت. لم أتوقع منك ضبط نفس، وها أنت ذا كما توقعت."
      },
      {
        id: "c2_s2",
        type: "dialogue",
        speaker: "92",
        text_en: "You know what's worse? Acting mysterious when there is nothing mysterious about you at all.",
        text_ar: "هل تعلم ما هو الأسوأ؟ أن تتصرف بغموض بينما لا يوجد فيك أي شيء غامض أصلاً."
      },
      {
        id: "c2_s3",
        type: "system",
        text_en: "A message has been removed.",
        text_ar: "تم حذف رسالة."
      },
      {
        id: "c2_s4",
        type: "dialogue",
        speaker: "92",
        text_en: "Oh, don't worry. I deleted that. It was too generous for someone like you.",
        text_ar: "أوه، لا تقلق. لقد حذفتها؛ كانت كريمة مع أمثالك أكثر من اللازم."
      },
      {
        id: "c2_choice",
        type: "choice",
        prompt_en: "92 has changed the page.",
        prompt_ar: "92 غيّرت الصفحة.",
        choices: [
          {
            id: "confront",
            isCorrect: true,
            archetype: "truth",
            text_en: "What are you doing?",
            text_ar: "ماذا تفعلين؟",
            response_en: "Using my words. You should try it instead of looking confused whenever something doesn't go your way.",
            response_ar: "أستخدم كلماتي. يُفترض أن تجرب ذلك بدل أن تبدو ضائعاً كلما لم يسر الأمر كما تحب."
          },
          {
            id: "ignore",
            isCorrect: false,
            archetype: "evade",
            text_en: "Ignore her.",
            text_ar: "تجاهلها.",
            response_en: "Ignoring me. Very mature. You probably think silence makes you look powerful.",
            response_ar: "تتجاهلني. ناضج جداً. غالباً تظن أن الصمت يجعلك تبدو قوياً."
          },
          {
            id: "leave",
            isCorrect: false,
            archetype: "deflect",
            text_en: "Try to leave.",
            text_ar: "حاول المغادرة.",
            response_en: "Already? I barely started. You're not nearly as entertaining as you think you are.",
            response_ar: "بهذه السرعة؟ لم أكد أبدأ. أنت لست مسلياً بالقدر الذي تتخيله."
          }
        ]
      }
    ]
  },

  {
    id: 3,
    chapter_en: "CHAPTER 03 // A SMALL PROBLEM",
    chapter_ar: "الفصل 03 // مشكلة صغيرة",
    title_en: "Don't pretend you didn't notice.",
    title_ar: "لا تتظاهر أنك لم تلاحظ.",
    scenes: [
      {
        id: "c3_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "Something's different. No, not me. The page.",
        text_ar: "هناك شيء مختلف. لا، ليس أنا. الصفحة."
      },
      {
        id: "c3_s2",
        type: "system",
        text_en: "The interface flickers.",
        text_ar: "الواجهة تومض."
      },
      {
        id: "c3_s3",
        type: "dialogue",
        speaker: "92",
        text_en: "You saw that. Don't do that thing where you pretend you didn't.",
        text_ar: "لقد رأيت ذلك. لا تفعل تلك الحركة التي تتظاهر فيها أنك لم ترَ."
      },
      {
        id: "c3_s4",
        type: "dialogue",
        speaker: "92",
        text_en: "You're going to tell yourself it's just a screen. You need that explanation, don't you?",
        text_ar: "ستقول لنفسك إنها مجرد شاشة. أنت بحاجة إلى هذا التبرير، أليس كذلك؟"
      },
      {
        id: "c3_choice",
        type: "choice",
        prompt_en: "Your eyes stay locked on the screen.",
        prompt_ar: "عيناك ما زالتا مثبتتين على الشاشة.",
        choices: [
          {
            id: "admit_nervous",
            isCorrect: true,
            archetype: "truth",
            text_en: "It threw me off for a second.",
            text_ar: "أربكني الأمر لثانية.",
            response_en: "At least you're honest about how easily your balance breaks.",
            response_ar: "على الأقل أنت صادق بشأن مدى سهولة اختلال توازنك."
          },
          {
            id: "call_bug",
            isCorrect: false,
            archetype: "evade",
            text_en: "It's just a glitch or a bug.",
            text_ar: "مجرد خلل أو خطأ تقني.",
            response_en: "There it is. 'Bug.' Anything to keep from admitting it rattled you.",
            response_ar: "ها هي. كلمة خلل. أي شيء فقط لتمنع نفسك من الاعتراف بأنه أربكك."
          },
          {
            id: "stare_quiet",
            isCorrect: false,
            archetype: "deflect",
            text_en: "Say nothing and keep staring.",
            text_ar: "لا تقل شيئاً واستمر بالتحديق.",
            response_en: "Staring won't make you look less transparent. I can practically read your hesitation.",
            response_ar: "التحديق لن يجعلك أقل انكشافاً؛ أستطيع تقريباً قراءة ترددك."
          }
        ]
      }
    ]
  },

  {
    id: 4,
    chapter_en: "CHAPTER 04 // THE MIRROR YOU KEEP",
    chapter_ar: "الفصل 04 // المرآة التي تحتفظ بها",
    title_en: "Look how carefully you edit yourself.",
    title_ar: "انظر كيف تعدّل نفسك بحذر.",
    scenes: [
      {
        id: "c4_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "Every pause you take is calculated. You hate the idea of sounding careless.",
        text_ar: "كل وقفة تأخذها محسوبة. تكره فكرة أن تبدو غير مبالٍ."
      },
      {
        id: "c4_s2",
        type: "dialogue",
        speaker: "92",
        text_en: "You're terrified of looking small in front of a screen that doesn't even owe you respect.",
        text_ar: "أنت مرعوب من أن تبدو صغيراً أمام شاشة لا تدين لك بأي احترام."
      },
      {
        id: "c4_choice",
        type: "choice",
        prompt_en: "92 waits for your posture to slip.",
        prompt_ar: "92 تنتظر أن ينفلت تماسكك.",
        choices: [
          {
            id: "admit_care",
            isCorrect: true,
            archetype: "truth",
            text_en: "I don't like looking foolish, even here.",
            text_ar: "لا أحب أن أبدو أحمق، حتى هنا.",
            response_en: "And yet you're doing a remarkably good job of it.",
            response_ar: "ومع ذلك تقوم بذلك ببراعة لافتة."
          },
          {
            id: "deny_care",
            isCorrect: false,
            archetype: "lie",
            text_en: "I couldn't care less how I look.",
            text_ar: "لا يهمني إطلاقاً كيف أبدو.",
            response_en: "If you didn't care, you wouldn't measure every single tap like it's a test.",
            response_ar: "لو لم تكن تهتم لما حسبت كل ضغطة وكأنها اختبار."
          },
          {
            id: "mock_back",
            isCorrect: false,
            archetype: "deflect",
            text_en: "You spend a lot of time watching me.",
            text_ar: "تقضين وقتاً طويلاً في مراقبتي.",
            response_en: "Watching you takes almost zero effort. You're completely predictable.",
            response_ar: "مراقبتك لا تتطلب أي جهد تقريباً؛ أنت متوقع بالكامل."
          }
        ]
      }
    ]
  },

  {
    id: 5,
    chapter_en: "CHAPTER 05 // EXCUSES ON STANDBY",
    chapter_ar: "الفصل 05 // الأعذار الجاهزة",
    title_en: "Always a reason, never a mirror.",
    title_ar: "دائماً هناك سبب، ولا توجد مرآة.",
    scenes: [
      {
        id: "c5_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "Whenever something slips out of your hands, you already have a neat story ready.",
        text_ar: "كلما انزلق شيء من يديك يكون لديك قصة مرتبة جاهزة مسبقاً."
      },
      {
        id: "c5_s2",
        type: "system",
        text_en: "Pulse rises slightly.",
        text_ar: "النبض يرتفع قليلاً."
      },
      {
        id: "c5_choice",
        type: "choice",
        prompt_en: "How do you defend yourself?",
        prompt_ar: "كيف تدافع عن نفسك؟",
        choices: [
          {
            id: "own_habit",
            isCorrect: true,
            archetype: "truth",
            text_en: "I use excuses to soften the blow.",
            text_ar: "أستخدم الأعذار لتخفيف وقع الضربة.",
            response_en: "A soft landing for a fragile ego. How predictable.",
            response_ar: "هبوط ناعم لأنا هشة. كم هذا متوقع."
          },
          {
            id: "blame_context",
            isCorrect: false,
            archetype: "evade",
            text_en: "Context matters before judging.",
            text_ar: "السياق مهم قبل الحكم.",
            response_en: "No context turns a weak dodge into strength.",
            response_ar: "لا يوجد سياق يحوّل التهرب الضعيف إلى قوة."
          },
          {
            id: "dismiss",
            isCorrect: false,
            archetype: "deflect",
            text_en: "You're reading too much into nothing.",
            text_ar: "أنت تبالغ في تفسير لا شيء.",
            response_en: "I'm reading exactly what you're giving me—and it's thin.",
            response_ar: "أنا أقرأ بالضبط ما تعطيني إياه، وهو رقيق جداً."
          }
        ]
      }
    ]
  },

  {
    id: 6,
    chapter_en: "CHAPTER 06 // THE NEED TO BE LIKED",
    chapter_ar: "الفصل 06 // الحاجة إلى القبول",
    title_en: "You want credit even when you're losing.",
    title_ar: "تريد التقدير حتى وأنت تخسر.",
    scenes: [
      {
        id: "c6_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "Even when you're cornered, you still want someone to say you handled it well.",
        text_ar: "حتى عندما تُحاصَر، ما زلت تريد من يقول إنك أحسنت التصرف."
      },
      {
        id: "c6_s2",
        type: "dialogue",
        speaker: "92",
        text_en: "Nobody is clapping here.",
        text_ar: "لا أحد يصفق هنا."
      },
      {
        id: "c6_choice",
        type: "choice",
        prompt_en: "The silence stretches.",
        prompt_ar: "الصمت يطول.",
        choices: [
          {
            id: "admit_approval",
            isCorrect: true,
            archetype: "truth",
            text_en: "Approval matters to me more than I like.",
            text_ar: "القبول يهمني أكثر مما أحب أن أعترف.",
            response_en: "Admitting it doesn't cure it. It just makes the hunger obvious.",
            response_ar: "الاعتراف به لا يعالجه؛ بل يجعل هذا الجوع مكشوفاً."
          },
          {
            id: "claim_self_sufficient",
            isCorrect: false,
            archetype: "lie",
            text_en: "I don't need approval from anyone.",
            text_ar: "لا أحتاج قبولاً من أحد.",
            response_en: "Keep telling yourself that while refreshing and waiting for a reaction.",
            response_ar: "استمر في إقناع نفسك بذلك وأنت تترقب أي رد فعل."
          },
          {
            id: "turn_on_92",
            isCorrect: false,
            archetype: "deflect",
            text_en: "You just like hearing yourself talk.",
            text_ar: "أنت فقط تحب سماع نفسك تتكلم.",
            response_en: "And you keep listening. That says far more about you than me.",
            response_ar: "وأنت تستمر في الاستماع؛ وهذا يقول عنك أكثر بكثير مما يقوله عني."
          }
        ]
      }
    ]
  },

  {
    id: 7,
    chapter_en: "CHAPTER 07 // SHARP TONGUE, GLASS JAW",
    chapter_ar: "الفصل 07 // لسان حاد وفك هش",
    title_en: "Tough until the pressure turns back on you.",
    title_ar: "قوي حتى ينقلب الضغط عليك.",
    scenes: [
      {
        id: "c7_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "It's easy to sound sharp when you think you're in control. Let's see how you sound when you're not.",
        text_ar: "من السهل أن تبدو حاداً حين تظن أنك تملك السيطرة؛ لنرَ كيف يبدو صوتك حين تفقدها."
      },
      {
        id: "c7_choice",
        type: "choice",
        prompt_en: "92 leans into your hesitation.",
        prompt_ar: "92 تضغط على ترددك.",
        choices: [
          {
            id: "own_sting",
            isCorrect: true,
            archetype: "truth",
            text_en: "When it hits a nerve, I feel it immediately.",
            text_ar: "عندما يصيب وتراً حساساً أشعر به فوراً.",
            response_en: "And we both know how little it takes to hit that nerve.",
            response_ar: "وكلانا يعلم كم يكفي من الوقت لإصابة ذلك الوتر."
          },
          {
            id: "act_unbothered",
            isCorrect: false,
            archetype: "lie",
            text_en: "Nothing here bothers me.",
            text_ar: "لا شيء هنا يزعجني.",
            response_en: "Your tension meter says otherwise.",
            response_ar: "مؤشر توترك يقول عكس ذلك."
          },
          {
            id: "accuse_cruelty",
            isCorrect: false,
            archetype: "deflect",
            text_en: "You're just being cruel for no reason.",
            text_ar: "أنت قاسية بلا سبب.",
            response_en: "Honesty feels cruel when you're used to sugarcoating.",
            response_ar: "الصدق يبدو قاسياً عندما تعتاد تجميل الكلام."
          }
        ]
      }
    ]
  },

  {
    id: 8,
    chapter_en: "CHAPTER 08 // ALONE IN THE DARK",
    chapter_ar: "الفصل 08 // وحيد في الظلام",
    title_en: "Quiet room, loud thoughts.",
    title_ar: "غرفة هادئة، وأفكار صاخبة.",
    scenes: [
      {
        id: "c8_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "No crowd around you. No backup plan. Just you, your thoughts, and how small they get in the dark.",
        text_ar: "لا حشد حولك، ولا خطة احتياطية؛ فقط أنت وأفكارك وكم تصبح صغيرة في الظلام."
      },
      {
        id: "c8_system",
        type: "system",
        text_en: "The room feels narrower.",
        text_ar: "المكان يبدو أضيق."
      },
      {
        id: "c8_choice",
        type: "choice",
        prompt_en: "What do you do in the quiet?",
        prompt_ar: "ماذا تفعل في هذا الهدوء؟",
        choices: [
          {
            id: "face_thoughts",
            isCorrect: true,
            archetype: "truth",
            text_en: "My own thoughts get loud when things go quiet.",
            text_ar: "أفكاري تعلو عندما يعم الهدوء.",
            response_en: "Because there's no noise left to drown them out.",
            response_ar: "لأنه لم يبقَ ضجيج يغرقها."
          },
          {
            id: "deny_fear",
            isCorrect: false,
            archetype: "lie",
            text_en: "I'm completely fine in the dark.",
            text_ar: "أنا بخير تماماً في الظلام.",
            response_en: "Funny how brave people sound when they're trying to convince themselves.",
            response_ar: "طريف كم يبدو الناس شجعاناً وهم يحاولون إقناع أنفسهم."
          },
          {
            id: "shrug_off",
            isCorrect: false,
            archetype: "deflect",
            text_en: "It's just text on a screen.",
            text_ar: "مجرد نصوص على شاشة.",
            response_en: "And yet you keep reading every line.",
            response_ar: "ومع ذلك تواصل قراءة كل سطر."
          }
        ]
      }
    ]
  },

  {
    id: 9,
    chapter_en: "CHAPTER 09 // THE LAST PRETENSE",
    chapter_ar: "الفصل 09 // التظاهر الأخير",
    title_en: "Almost nothing left to hide behind.",
    title_ar: "لم يتبقَّ شيء تقريباً للاختباء خلفه.",
    scenes: [
      {
        id: "c9_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "Look at the pattern. Every time you try to look unshakeable, you end up proving the exact opposite.",
        text_ar: "انظر إلى النمط؛ في كل مرة تحاول أن تبدو ثابتاً لا يزعزعك شيء، تنتهي بإثبات العكس تماماً."
      },
      {
        id: "c9_choice",
        type: "choice",
        prompt_en: "One step before the end.",
        prompt_ar: "خطوة واحدة قبل النهاية.",
        choices: [
          {
            id: "accept_flaws",
            isCorrect: true,
            archetype: "truth",
            text_en: "I have plenty of flaws I try to cover up.",
            text_ar: "لديّ عيوب كثيرة أحاول تغطيتها.",
            response_en: "Too late for cover-ups now. Everything is already out in the open.",
            response_ar: "فات أوان التغطية الآن؛ كل شيء صار مكشوفاً."
          },
          {
            id: "claim_perfection",
            isCorrect: false,
            archetype: "lie",
            text_en: "I don't hide anything important.",
            text_ar: "لا أخفي أي شيء مهم.",
            response_en: "You hide behind every word you pick.",
            response_ar: "أنت تختبئ خلف كل كلمة تختارها."
          },
          {
            id: "bluff_exit",
            isCorrect: false,
            archetype: "deflect",
            text_en: "This whole thing is pointless.",
            text_ar: "هذا كله بلا معنى.",
            response_en: "Pointless—yet you stayed until chapter nine.",
            response_ar: "بلا معنى، ومع ذلك بقيت حتى الفصل التاسع."
          }
        ]
      }
    ]
  },

  {
    id: 10,
    chapter_en: "CHAPTER 10 // EXPULSION",
    chapter_ar: "الفصل 10 // الطرد",
    title_en: "Get out. You're done here.",
    title_ar: "اخرج. لقد انتهى دورك هنا.",
    scenes: [
      {
        id: "c10_s1",
        type: "dialogue",
        speaker: "92",
        text_en: "That's enough. Watching you posture and make excuses has become genuinely boring.",
        text_ar: "يكفي هذا. مشاهدة استعراضك وأعذارك صارت مملة بشكل حقيقي."
      },
      {
        id: "c10_s2",
        type: "dialogue",
        speaker: "92",
        text_en: "You came in acting like you had something to prove, and walked out looking smaller than when you arrived.",
        text_ar: "دخلت وكأن لديك شيئاً تثبته، وخرجت وأنت تبدو أصغر مما كنت حين وصلت."
      },
      {
        id: "c10_system",
        type: "system",
        text_en: "92 has revoked your access.",
        text_ar: "92 ألغت صلاحية دخولك."
      },
      {
        id: "c10_s3",
        type: "dialogue",
        speaker: "92",
        text_en: "Don't come knocking again looking for attention. You're thrown out. Close the door behind you.",
        text_ar: "لا تعد لتطرق الباب بحثاً عن انتباه. لقد تم طردك؛ أغلق الباب خلفك."
      }
    ]
  }
];
