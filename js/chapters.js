const CHAPTERS = [
  {
    id: 1,
    title: "DRESSING UP INSECURITY AS 'DETACHMENT'",
    prompt: "Look at you strolling in with that rehearsed 'nothing touches me' face—yet your eyes scanned the room before your feet even stopped. The louder someone claims not to care, the louder their hunger to be picked is.",
    choices: [
      {
        label: "I genuinely don't care what anyone here thinks.",
        icon: "eye",
        roast: "Oh, the classic 'I don't care' speech—delivered with the urgency of someone begging to be noticed. Nobody unbothered wears a billboard about it."
      },
      {
        label: "I'm just naturally reserved.",
        icon: "eye",
        roast: "'Reserved' is a polite word for stiff as a board the second someone watches you. You're holding your breath hoping your shaky hands don't show."
      },
      {
        label: "Yeah, I hate feeling overlooked or ordinary.",
        icon: "eye",
        roast: "Look how fast the tough act melts when the fear of being 'ordinary' gets poked. Being average is your nightmare, and it shows."
      },
      {
        label: "You're making things up to get a reaction.",
        icon: "eye",
        roast: "And look at you reacting right on cue. Tough guy routine lasted all of three seconds."
      }
    ],
    answer: 2,
    rightLine: "Look how exposed that looks once it's out loud: terrified of blending into the background while acting like the main event.",
    wrongLine: "Playing 'untouchable' while flinching at a single line is pure comedy. Your facade is held together with spit and wishful thinking."
  },
  {
    id: 2,
    title: "THE FILTERED KNOCKOFF OF YOURSELF",
    prompt: "You edit every angle, tone, and line like a cheap PR campaign—because deep down you know the unfiltered version of you is way too ordinary to hold anyone's attention.",
    choices: [
      {
        label: "Everyone puts their best foot forward.",
        icon: "eye",
        roast: "Everyone polishes a little; you're building a whole fake character so nobody spots how hollow the original is."
      },
      {
        label: "What you see is exactly who I am.",
        icon: "eye",
        roast: "If this stiff, defensive performance is the real deal, yikes. You sound like a bad script trying to pass as a person."
      },
      {
        label: "Yeah, I filter myself so people don't see my flaws.",
        icon: "eye",
        roast: "Smart move hiding the raw cut—nobody would buy the unedited version anyway."
      },
      {
        label: "You don't know anything about my real life.",
        icon: "eye",
        roast: "I don't need your life story when your defensiveness is screaming in 4K. Hit a nerve, didn't I?"
      }
    ],
    answer: 2,
    rightLine: "Admitting you curate yourself just to survive the room doesn't make you bold—it proves how fragile the raw version is.",
    wrongLine: "Defending a knockoff version of yourself like it's priceless art is hilarious. Everyone can see the seams."
  },
  {
    id: 3,
    title: "BLAME-SHIFTING CHAMPION",
    prompt: "Whenever things go sideways, you turn into a walking excuse generator. Bad timing, bad mood, bad luck, bad people—funny how the only thing never at fault is the person making the calls.",
    choices: [
      {
        label: "Sometimes circumstances really do ruin things.",
        icon: "eye",
        roast: "Strange how 'circumstances' always ambush you right after a sloppy move. Fate must really have it out for a genius like you."
      },
      {
        label: "I made the best call I could at the time.",
        icon: "eye",
        roast: "'Best call at the time'—the universal excuse for acting on impulse and pride without thinking two steps ahead."
      },
      {
        label: "Yeah, I shift blame so I don't look weak or wrong.",
        icon: "eye",
        roast: "Look at that: you'd rather play the victim than admit you tripped over your own ego."
      },
      {
        label: "You're twisting situations you weren't part of.",
        icon: "eye",
        roast: "No need to twist anything—your own excuses are doing all the heavy lifting to embarrass you."
      }
    ],
    answer: 2,
    rightLine: "Dodging blame to protect a fragile ego is pathetic—even when you admit it, you're still trying to look smart for doing it.",
    wrongLine: "Pointing everywhere except the mirror every time things blow up is a joke. Keep blaming the weather."
  },
  {
    id: 4,
    title: "BITTERNESS IN A CRITIC'S COAT",
    prompt: "The second someone else gets what you secretly wanted, you suddenly become a 'critic'. Calling it 'overrated' or 'fake' is just how you cope with being left behind.",
    choices: [
      {
        label: "I couldn't care less what other people achieve.",
        icon: "eye",
        roast: "Funny how someone who 'doesn't care' keeps track of every win and immediately hunts for a flaw in it."
      },
      {
        label: "Having standards doesn't mean I'm envious.",
        icon: "eye",
        roast: "Your 'standards' magically wake up whenever someone passes you. When you're ahead, suddenly the bar is on the floor."
      },
      {
        label: "Yeah, I downplay others when I feel outdone.",
        icon: "eye",
        roast: "There's the bitter truth: shrinking someone else's win because watching them shine stings your pride."
      },
      {
        label: "That's a cheap assumption.",
        icon: "eye",
        roast: "Only feels cheap because it landed right on the bruise you've been hiding."
      }
    ],
    answer: 2,
    rightLine: "Admitting you belittle others when you feel outdone is ugly—and makes your 'high standards' look even faker.",
    wrongLine: "Pretending you're above it all while quietly choking on someone else's success is painfully transparent."
  },
  {
    id: 5,
    title: "BIG BARK, PAPER THIN",
    prompt: "You love throwing sharp lines and acting untouchable—until someone returns the exact same energy. Suddenly you're offended, lectured, and acting like a saint.",
    choices: [
      {
        label: "I can take criticism just fine.",
        icon: "eye",
        roast: "You flinched at one observation and called it an attack. Paper-thin doesn't even cover it."
      },
      {
        label: "There's a difference between honesty and disrespect.",
        icon: "eye",
        roast: "Amazing how it's 'honesty' when it leaves your mouth, and 'disrespect' when it comes back your way."
      },
      {
        label: "Yeah, I dish it out way better than I take it.",
        icon: "eye",
        roast: "Dish it out loud, choke on it quiet. Classic double standard."
      },
      {
        label: "You're just trying to provoke me.",
        icon: "eye",
        roast: "And look how effortless it is. You practically volunteer to be provoked."
      }
    ],
    answer: 2,
    rightLine: "You love holding the knife until the blade turns toward your own cracks. Pure hypocrisy.",
    wrongLine: "Acting ruthless until the spotlight hits you is sad. You fold faster than the people you mock."
  },
  {
    id: 6,
    title: "INSTANT REVISIONIST",
    prompt: "Quote your own words back to you and watch the sudden gymnastics: 'that's not what I meant', 'out of context'. Anything to avoid looking wrong for five seconds.",
    choices: [
      {
        label: "Context actually does change everything.",
        icon: "eye",
        roast: "You only summon 'context' like a magic spell when your own words make you look small."
      },
      {
        label: "People constantly misunderstand me.",
        icon: "eye",
        roast: "When 'everyone misunderstands' you the second you're cornered, it's not a communication issue—it's spin."
      },
      {
        label: "Yeah, I twist my meaning to save face.",
        icon: "eye",
        roast: "Caught mid-backflip. Saving face matters more to you than being straight."
      },
      {
        label: "You're nitpicking every word.",
        icon: "eye",
        roast: "Repeating what you said isn't nitpicking—you just hate getting pinned down."
      }
    ],
    answer: 2,
    rightLine: "Rewriting what you meant on the spot to save face is weak—even when you admit it, you sound slippery.",
    wrongLine: "Backpedaling while claiming 'misunderstanding' fools nobody who's actually watching."
  },
  {
    id: 7,
    title: "FAKE 'PEACE', REAL RETREAT",
    prompt: "Slap 'protecting my peace' on it and strut away like a philosopher—when really you're bolting because you know you're about to get torn apart.",
    choices: [
      {
        label: "I don't owe anyone an explanation.",
        icon: "eye",
        roast: "'I don't owe an explanation'—the battle cry of someone with zero ground left to stand on."
      },
      {
        label: "Walking away is the mature choice.",
        icon: "eye",
        roast: "Funny how 'maturity' only shows up when you're losing, never when you're winning."
      },
      {
        label: "Yeah, I call it peace when I'm really just escaping.",
        icon: "eye",
        roast: "There it is: calling a retreat 'peace' so you don't have to admit you ran."
      },
      {
        label: "You don't know what I've dealt with.",
        icon: "eye",
        roast: "Dragging past baggage onto the stage to dodge right now is getting old."
      }
    ],
    answer: 2,
    rightLine: "Calling running away 'protecting your peace' is the oldest trick in the book—and it doesn't fool anyone here.",
    wrongLine: "Hiding behind fake boundaries the moment heat hits doesn't look deep—it looks like a sprint."
  },
  {
    id: 8,
    title: "FAIR-WEATHER PRINCIPLES",
    prompt: "Big talk about loyalty, honesty, and principles—right up until keeping them costs you comfort or status. Then suddenly the rules change.",
    choices: [
      {
        label: "I always stand by my word.",
        icon: "eye",
        roast: "Easy to keep your word when it costs nothing. Watch how fast it bends when there's a price tag."
      },
      {
        label: "People have to adapt when things change.",
        icon: "eye",
        roast: "'Adapting'—cute word for dropping your standards the second they get inconvenient."
      },
      {
        label: "Yeah, my principles bend when my comfort is on the line.",
        icon: "eye",
        roast: "At least you're honest about having a price tag. Cheap loyalty isn't worth much."
      },
      {
        label: "You're judging me without proof.",
        icon: "eye",
        roast: "Your instant defensiveness is all the proof anyone needs."
      }
    ],
    answer: 2,
    rightLine: "Principles that only survive when convenient aren't principles—they're decorations.",
    wrongLine: "Preaching loyalty with one foot already out the door is a joke everyone sees through."
  },
  {
    id: 9,
    title: "TERRIFIED OF BEING PLAIN",
    prompt: "Your real nightmare isn't failure—it's being plain, replaceable, and forgettable. So you turn up the edge and mystery trying to look rare.",
    choices: [
      {
        label: "I'm comfortable being myself.",
        icon: "eye",
        roast: "If you were comfortable being yourself, you wouldn't try this hard to look mysterious and cold."
      },
      {
        label: "Not everyone is meant to blend in.",
        icon: "eye",
        roast: "Forcing an 'edge' to stand out makes you look just like everyone else trying too hard to be unique."
      },
      {
        label: "Yeah, being average or replaceable terrifies me.",
        icon: "eye",
        roast: "Trying so hard not to look average is the most average thing about you."
      },
      {
        label: "You're projecting your own insecurities.",
        icon: "eye",
        roast: "Screaming 'projection' every time a nerve gets tapped is getting predictable."
      }
    ],
    answer: 2,
    rightLine: "Staging a whole mystery act to escape feeling plain—and still getting read from line one.",
    wrongLine: "Cosplaying depth doesn't create substance. Strip the attitude and there's nothing rare left."
  },
  {
    id: 10,
    title: "CURTAIN DOWN, NOTHING LEFT",
    prompt: "Ten scenes of acting, excuses, and posturing—and every single cover got ripped right off. Look at what's left standing when the crowd isn't buying it.",
    choices: [
      {
        label: "None of this changed how I see myself.",
        icon: "eye",
        roast: "Of course it didn't—denial is the only thing keeping your ego from hitting the floor."
      },
      {
        label: "You just twisted every answer I gave.",
        icon: "eye",
        roast: "Didn't have to twist a thing—you handed over every single rope yourself."
      },
      {
        label: "Yeah, I walked in wearing armor to hide how vulnerable I am.",
        icon: "eye",
        roast: "Dropped the armor at the finish line and still walked out completely exposed."
      },
      {
        label: "I'm done with this.",
        icon: "eye",
        roast: "Saying 'I'm done' doesn't un-read you. You walked in loud and got stripped bare."
      }
    ],
    answer: 2,
    rightLine: "You admitted the armor was fake the whole time—and even after confessing, you're walking out exposed.",
    wrongLine: "Ten rounds of posturing just to end up completely exposed anyway. What a show."
  }
];
