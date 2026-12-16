const CHAPTERS = [
  {
    id: 1,
    title: "PERFORMING DETACHMENT FOR AN AUDIENCE",
    prompt: "You walked in acting like nothing here can touch you, yet you checked the room the second you arrived. People who are actually unbothered don't rehearse how indifferent they look. Who are you performing for?",
    choices: [
      {
        label: "I genuinely don't care what anyone here thinks.",
        icon: "eye",
        roast: "Nobody who actually doesn't care announces it like a badge. You're starving for validation and calling it independence."
      },
      {
        label: "I'm just naturally reserved.",
        icon: "eye",
        roast: "Reserved people don't stiffen up the second they're observed. You're holding your breath hoping no one notices how easily you crack."
      },
      {
        label: "Yeah, I hate feeling overlooked or ordinary.",
        icon: "eye",
        roast: "There it is: being treated like everyone else eats you alive. You dress up hunger for attention as 'standards' and still look desperate."
      },
      {
        label: "You're making things up to get a reaction.",
        icon: "eye",
        roast: "And it worked in three seconds. You claim to be untouchable, yet one accurate sentence already has you defensive."
      }
    ],
    answer: 2,
    rightLine: "Look how cheap that pride sounds out loud: you want eyes on you while pretending you're above everyone in the room.",
    wrongLine: "Trying to look cold while flinching at the first accurate observation is embarrassing. Your posture is louder than your spine."
  },
  {
    id: 2,
    title: "CURATED VERSION OF YOURSELF",
    prompt: "You edit your tone, your stories, and your reactions so people see the sharpest version of you—because if they saw the unfiltered one, they'd realize how ordinary and insecure you actually are.",
    choices: [
      {
        label: "Everyone puts their best foot forward.",
        icon: "eye",
        roast: "Putting your best foot forward is normal; building an entire fake persona so nobody sees your weak spots is exhausting."
      },
      {
        label: "What you see is exactly who I am.",
        icon: "eye",
        roast: "If this stiff, defensive act is the real you, that's even sadder. You sound like a script trying to pass as a personality."
      },
      {
        label: "Yeah, I filter myself so people don't see my flaws.",
        icon: "eye",
        roast: "You curate every angle because you know the raw version wouldn't hold anyone's respect for five minutes."
      },
      {
        label: "You don't know anything about my real life.",
        icon: "eye",
        roast: "I don't need your biography to see someone terrified of being caught off-script. Your reactions say everything."
      }
    ],
    answer: 2,
    rightLine: "At least you admitted you're running a filtered version of yourself. Too bad the cracks still show through the edit.",
    wrongLine: "Defending a fake front only proves how scared you are of being seen without makeup on your personality."
  },
  {
    id: 3,
    title: "NEVER YOUR FAULT",
    prompt: "Every time something blows up in your face, you suddenly become a victim of timing, mood, or someone else's mistake. Why is accountability always the first thing you throw overboard?",
    choices: [
      {
        label: "Sometimes circumstances really do ruin things.",
        icon: "eye",
        roast: "Funny how 'circumstances' always show up right after your bad decisions. Fate seems strangely obsessed with covering for you."
      },
      {
        label: "I made the best call I could at the time.",
        icon: "eye",
        roast: "That's what people say when they refuse to admit they acted out of impulse and pride."
      },
      {
        label: "Yeah, I shift blame so I don't look weak or wrong.",
        icon: "eye",
        roast: "You'd rather blame the whole world than swallow five seconds of embarrassment. That's cowardice dressed up as self-defense."
      },
      {
        label: "You're twisting situations you weren't part of.",
        icon: "eye",
        roast: "You don't need to be in the room to recognize someone allergic to taking responsibility."
      }
    ],
    answer: 2,
    rightLine: "You dodge blame to protect a fragile ego—and even when you admit it, you still sound like you're trying to win sympathy.",
    wrongLine: "Pointing fingers everywhere except at the mirror is pathetic. You never learn because you never admit you caused the mess."
  },
  {
    id: 4,
    title: "DISGUISED ENVY",
    prompt: "Whenever someone gets what you secretly wanted, you suddenly turn into a critic. You call their success 'luck', 'fake', or 'overrated' because admitting it stung would ruin your whole act.",
    choices: [
      {
        label: "I couldn't care less what other people achieve.",
        icon: "eye",
        roast: "People who don't care don't keep score this closely. You notice every win someone else gets and immediately look for a flaw in it."
      },
      {
        label: "Having standards doesn't mean I'm envious.",
        icon: "eye",
        roast: "Funny how your 'standards' only wake up when someone passes you. When you're ahead, suddenly everything counts."
      },
      {
        label: "Yeah, I downplay others when I feel outdone.",
        icon: "eye",
        roast: "There's the rot underneath: you shrink other people's wins because you can't handle feeling second-rate."
      },
      {
        label: "That's a cheap assumption.",
        icon: "eye",
        roast: "It only feels cheap because it hit too close to home without asking permission."
      }
    ],
    answer: 2,
    rightLine: "Admitting you belittle others when you feel outdone is ugly—and it explains half the bitterness behind your 'high standards'.",
    wrongLine: "Pretending you're above competition while quietly seething at other people's wins is peak insecurity."
  },
  {
    id: 5,
    title: "LOUD PRIDE, THIN SKIN",
    prompt: "You talk like you can dish out blunt honesty all day, yet the second someone turns that same tone on you, your whole mood sours. You love judging—you just can't stomach being judged.",
    choices: [
      {
        label: "I can take criticism just fine.",
        icon: "eye",
        roast: "You can barely take a two-sentence observation without bristling. Your skin is paper-thin."
      },
      {
        label: "There's a difference between honesty and disrespect.",
        icon: "eye",
        roast: "Convenient how it's 'honesty' when you say it to others, and 'disrespect' the moment it's aimed back at you."
      },
      {
        label: "Yeah, I dish it out way better than I take it.",
        icon: "eye",
        roast: "At least you admit the double standard: ruthless with everyone else, fragile as glass when the mirror turns around."
      },
      {
        label: "You're just trying to provoke me.",
        icon: "eye",
        roast: "If you weren't so easy to provoke, nobody would even bother trying."
      }
    ],
    answer: 2,
    rightLine: "You love holding the knife until someone points it at your own flaws. That double standard says everything about your spine.",
    wrongLine: "Acting tough until the spotlight turns on you is a joke. You fold faster than the people you look down on."
  },
  {
    id: 6,
    title: "REWRITING THE STORY",
    prompt: "When your words get quoted back to you, suddenly 'that's not what I meant' or 'you took it out of context'. How often do you rewrite history just to avoid looking foolish?",
    choices: [
      {
        label: "Context actually does change everything.",
        icon: "eye",
        roast: "Context doesn't erase what you said—you only drag it in when your own words make you look small."
      },
      {
        label: "People constantly misunderstand me.",
        icon: "eye",
        roast: "If everyone 'misunderstands' you the moment you're cornered, the problem isn't their ears—it's your backpedaling."
      },
      {
        label: "Yeah, I twist my meaning to save face.",
        icon: "eye",
        roast: "Caught mid-spin. You care ten times more about not looking wrong than actually being honest."
      },
      {
        label: "You're nitpicking every word.",
        icon: "eye",
        roast: "Holding you to your own words isn't nitpicking—you just hate being trapped without an exit."
      }
    ],
    answer: 2,
    rightLine: "You rewrite what you meant on the fly just to protect your image. Even your apologies come with an escape hatch.",
    wrongLine: "Backpedaling while pretending you were misunderstood the whole time is transparent and weak."
  },
  {
    id: 7,
    title: "FAKE BOUNDARIES, REAL AVOIDANCE",
    prompt: "You call it 'protecting your peace' or 'cutting off drama', when half the time you're just running away from conversations where you know you'd lose the argument.",
    choices: [
      {
        label: "I don't owe anyone an explanation.",
        icon: "eye",
        roast: "'I don't owe an explanation' is the favorite slogan of people who ran out of valid points."
      },
      {
        label: "Walking away is the mature choice.",
        icon: "eye",
        roast: "Walking away when you're winning never crosses your mind—you only discover 'maturity' when you're cornered."
      },
      {
        label: "Yeah, I call it peace when I'm really just escaping.",
        icon: "eye",
        roast: "Finally dropped the wellness buzzwords: you vanish whenever someone has enough receipts to expose you."
      },
      {
        label: "You don't know what I've dealt with.",
        icon: "eye",
        roast: "Using past excuses to dodge present accountability is a habit you've leaned on for way too long."
      }
    ],
    answer: 2,
    rightLine: "Calling cowardice 'protecting your peace' fooled everyone except the person staring at you right now.",
    wrongLine: "Hiding behind fake boundaries every time you're challenged doesn't make you wise—it makes you predictable."
  },
  {
    id: 8,
    title: "PERFORMATIVE LOYALTY",
    prompt: "You talk big about loyalty, honesty, and principles—right up until keeping your word costs you convenience, status, or comfort. Then suddenly your 'principles' become flexible.",
    choices: [
      {
        label: "I always stand by my word.",
        icon: "eye",
        roast: "Everyone stands by their word when it's free. The second it costs you something, you start negotiating with yourself."
      },
      {
        label: "People have to adapt when things change.",
        icon: "eye",
        roast: "'Adapting' is a polite word for dropping your standards the moment they get inconvenient."
      },
      {
        label: "Yeah, my principles bend when my comfort is on the line.",
        icon: "eye",
        roast: "At least you admitted your morals come with a price tag. Cheap loyalty is worse than none at all."
      },
      {
        label: "You're judging me without proof.",
        icon: "eye",
        roast: "The speed with which you got defensive is all the proof anyone needed."
      }
    ],
    answer: 2,
    rightLine: "So your principles only hold when nothing is at stake. Knowing you're self-serving doesn't make you clever—it makes you unreliable.",
    wrongLine: "Bragging about loyalty while keeping one foot out the door is a joke nobody buys anymore."
  },
  {
    id: 9,
    title: "SCARED OF BEING ORDINARY",
    prompt: "Your biggest fear isn't failing—it's being average, forgettable, and replaceable. That's why you exaggerate your edge, your coldness, and your mystery to look deeper than you are.",
    choices: [
      {
        label: "I'm comfortable being myself.",
        icon: "eye",
        roast: "Comfortable people don't try this hard to look mysterious and untouchable. You're terrified of looking plain."
      },
      {
        label: "Not everyone is meant to blend in.",
        icon: "eye",
        roast: "Forcing an 'edge' so you don't blend in just makes you look like everyone else trying to look different."
      },
      {
        label: "Yeah, being average or replaceable terrifies me.",
        icon: "eye",
        roast: "And the irony is that trying so hard not to look average is the most predictable thing about you."
      },
      {
        label: "You're projecting your own insecurities.",
        icon: "eye",
        roast: "Every time a nerve gets hit, you scream 'projection' like a smoke alarm."
      }
    ],
    answer: 2,
    rightLine: "You put on theatrics to escape feeling ordinary—and still ended up transparent from the very first scene.",
    wrongLine: "Cosplaying depth doesn't give you substance. Take away the attitude and there's nothing rare left."
  },
  {
    id: 10,
    title: "NOTHING LEFT TO HIDE BEHIND",
    prompt: "Ten rounds in, and every defense you brought has already been used against you. No crowd, no excuses, no rehearsed lines—look at what's left when the act is over.",
    choices: [
      {
        label: "None of this changed how I see myself.",
        icon: "eye",
        roast: "Of course it didn't—denial is the only thing keeping your ego from collapsing on the spot."
      },
      {
        label: "You just twisted every answer I gave.",
        icon: "eye",
        roast: "Nothing needed twisting; you handed over the rope with every single choice you clicked."
      },
      {
        label: "Yeah, I walked in wearing armor to hide how vulnerable I am.",
        icon: "eye",
        roast: "You finally dropped the mask at the finish line—and still couldn't stop yourself from sounding exposed."
      },
      {
        label: "I'm done with this.",
        icon: "eye",
        roast: "Closing the tab won't erase the fact that you got read from top to bottom without missing a beat."
      }
    ],
    answer: 2,
    rightLine: "You admitted the armor was fake all along—and even after confessing, you're still leaving stripped bare.",
    wrongLine: "Ten scenes of posturing just to end up exposed anyway. You came here acting untouchable and left completely unraveled."
  }
];
