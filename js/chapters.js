const CHAPTERS = [
  {
    id: 1,
    title: "BIG EGO, FRAGILE NERVES",
    prompt: "You act so composed and untouchable on the surface, yet one sharp remark and your whole posture tightens. Why do you try so hard to look unbothered when it's obvious you're keeping score?",
    choices: [
      {
        label: "Nothing gets under my skin that easily.",
        icon: "eye",
        roast: "Funny how 'nothing gets under my skin' is always said by someone whose jaw just locked up. You feel every single jab."
      },
      {
        label: "I just don't waste energy reacting.",
        icon: "eye",
        roast: "You don't 'save energy'—you freeze because you don't want anyone to see how rattled you actually got."
      },
      {
        label: "Yeah, it stings more than I let on.",
        icon: "eye",
        roast: "Finally dropped the tough act. It stings—and you hate that anyone can tell."
      },
      {
        label: "You're just trying to get a rise out of me.",
        icon: "eye",
        roast: "And look at the rise I got. Easier than expected."
      }
    ],
    answer: 2,
    rightLine: "Look how quick that 'unbothered' crown slips once you admit it actually got to you.",
    wrongLine: "Pretending you don't feel the sting while clearly fuming is pathetic. Your poker face is a joke."
  },
  {
    id: 2,
    title: "CURATING YOUR OWN MYTH",
    prompt: "You polish every word and angle like you're protecting a fragile reputation—afraid that if people saw the messy, ordinary reality behind the curtain, the myth would collapse.",
    choices: [
      {
        label: "Everyone manages how they come across.",
        icon: "eye",
        roast: "Everyone edits a bit; you're building a whole PR department just to hide how average the raw version is."
      },
      {
        label: "There's nothing fake about how I present myself.",
        icon: "eye",
        roast: "Right—and that's why every line sounds rehearsed to perfection. Zero accident, all control."
      },
      {
        label: "Yeah, I hide the messier parts of myself.",
        icon: "eye",
        roast: "Because the unfiltered version doesn't look nearly as impressive as the story you sell."
      },
      {
        label: "You're reading way too much into nothing.",
        icon: "eye",
        roast: "If it were 'nothing', you wouldn't sound so eager to shut it down."
      }
    ],
    answer: 2,
    rightLine: "Hiding the messy parts so nobody sees the real cracks—classic self-protection disguised as standards.",
    wrongLine: "Defending a carefully staged image like it's pure authenticity is hilarious. Everyone sees the strings."
  },
  {
    id: 3,
    title: "EXCUSE ON STANDBY",
    prompt: "Whenever something slips or goes wrong, you already have a clean alibi ready before the dust even settles. Anything to keep your hands looking spotless.",
    choices: [
      {
        label: "Bad timing and bad luck happen to everyone.",
        icon: "eye",
        roast: "Funny how bad luck always shows up right after your own blind spots. Convenient."
      },
      {
        label: "I had my reasons at the time.",
        icon: "eye",
        roast: "'Had my reasons'—the favorite line for rationalizing bad judgment after the fact."
      },
      {
        label: "Yeah, excuses keep me from looking like the fool.",
        icon: "eye",
        roast: "Spot on. You'd rather bend reality than admit you stepped in it yourself."
      },
      {
        label: "You don't know the full picture.",
        icon: "eye",
        roast: "I don't need a slideshow to see someone dodging the mirror."
      }
    ],
    answer: 2,
    rightLine: "At least you admit the excuses are there to keep you from looking foolish—even if it still looks foolish.",
    wrongLine: "Blaming timing and everything else so your ego stays clean is weak. Own the mess."
  },
  {
    id: 4,
    title: "SECRET SCOREKEEPER",
    prompt: "You act like you're above comparisons, yet you clock who gets praised, who gets ahead, and who gets attention. You're keeping score in the dark.",
    choices: [
      {
        label: "I don't compete with anyone.",
        icon: "eye",
        roast: "People who don't compete don't notice every detail of who's ahead of them."
      },
      {
        label: "I just notice things naturally.",
        icon: "eye",
        roast: "Funny how you only 'notice' the exact things that poke at your pride."
      },
      {
        label: "Yeah, watching others get what I want bothers me.",
        icon: "eye",
        roast: "There's the real nerve. Watching someone else win while you're stuck watching hurts."
      },
      {
        label: "That's a cheap shot.",
        icon: "eye",
        roast: "Only feels like a shot because it landed right where it hurts."
      }
    ],
    answer: 2,
    rightLine: "Admitting that watching others get what you want bothers you is ugly—and way more honest than pretending you're blind.",
    wrongLine: "Claiming you never compare yourself while quietly keeping score is pure denial."
  },
  {
    id: 5,
    title: "SHARP TONGUE, GLASS JAW",
    prompt: "You dish out biting remarks easily enough, yet the second someone holds up a mirror to you, suddenly it's 'too harsh' or 'unfair'.",
    choices: [
      {
        label: "I'm fine when people are honest with me.",
        icon: "eye",
        roast: "You say you're fine, yet your whole tone goes stiff the second the spotlight flips on you."
      },
      {
        label: "Tone matters just as much as honesty.",
        icon: "eye",
        roast: "Funny how 'tone' only becomes an issue when it's aimed back at your own flaws."
      },
      {
        label: "Yeah, I hate getting the same energy back.",
        icon: "eye",
        roast: "Brutal to give, allergic to receiving. Classic."
      },
      {
        label: "You're just being antagonizing for sport.",
        icon: "eye",
        roast: "And you're making it effortless. Keep going."
      }
    ],
    answer: 2,
    rightLine: "Hating the exact energy you dish out exposes how fragile that 'tough' front actually is.",
    wrongLine: "Lecturing about tone the second someone hits back is pathetic. Take what you dish out."
  },
  {
    id: 6,
    title: "MOVING THE GOALPOSTS",
    prompt: "When your words get called out, suddenly 'that's not what I meant' or 'you misunderstood'. Anything to slip out of being cornered.",
    choices: [
      {
        label: "People often twist what I say.",
        icon: "eye",
        roast: "If everyone 'twists' your words right when you're backed into a corner, maybe your words aren't the problem—your escape plan is."
      },
      {
        label: "Clarifying isn't the same as backing down.",
        icon: "eye",
        roast: "Funny how 'clarifying' only happens when your first line didn't land the way you wanted."
      },
      {
        label: "Yeah, I reframe things when I'm cornered.",
        icon: "eye",
        roast: "Caught mid-pivot. Reframing is just damage control with better vocabulary."
      },
      {
        label: "You're picking apart every phrasing.",
        icon: "eye",
        roast: "Quoting you back isn't picking apart—it's just inconvenient for your story."
      }
    ],
    answer: 2,
    rightLine: "Reframing your words the moment you get cornered shows how badly you hate being pinned down.",
    wrongLine: "Pretending you were misunderstood every time you get caught is transparent and weak."
  },
  {
    id: 7,
    title: "CONVENIENT DETACHMENT",
    prompt: "You call it 'protecting my peace' or 'moving on' whenever a confrontation gets uncomfortable—convenient how 'peace' always arrives right before accountability.",
    choices: [
      {
        label: "Protecting my peace isn't a crime.",
        icon: "eye",
        roast: "No crime—just a very convenient word when you don't want to face an uncomfortable truth."
      },
      {
        label: "I choose where I spend my energy.",
        icon: "eye",
        roast: "You spend plenty of energy defending yourself—just not when it requires owning a flaw."
      },
      {
        label: "Yeah, I bail when things get uncomfortable.",
        icon: "eye",
        roast: "At least you dropped the wellness disguise. Bailing is still bailing."
      },
      {
        label: "You don't know what I deal with.",
        icon: "eye",
        roast: "Using 'you don't know' as a shield gets old fast."
      }
    ],
    answer: 2,
    rightLine: "Bailing the second things get uncomfortable and calling it 'peace'—everyone sees through that.",
    wrongLine: "Hiding behind 'energy' and 'peace' every time pressure rises just looks like running."
  },
  {
    id: 8,
    title: "FLEXIBLE CONVICTIONS",
    prompt: "You sound big on loyalty, truth, and principles—until sticking to them costs you comfort or status. Then suddenly it's 'complicated'.",
    choices: [
      {
        label: "Real life is rarely black and white.",
        icon: "eye",
        roast: "'Complicated' is how people dress up dropping their standards when it stops being convenient."
      },
      {
        label: "I stay loyal to what matters.",
        icon: "eye",
        roast: "And 'what matters' conveniently shifts whenever your comfort is on the line."
      },
      {
        label: "Yeah, my loyalty bends when it costs me.",
        icon: "eye",
        roast: "Honest at last: your principles have a price tag, and you know it."
      },
      {
        label: "You're oversimplifying everything.",
        icon: "eye",
        roast: "Making it sound 'complicated' doesn't make the double standard disappear."
      }
    ],
    answer: 2,
    rightLine: "Principles that bend the moment they cost you anything aren't real convictions—they're convenience.",
    wrongLine: "Wrapping self-interest in 'complexity' doesn't fool anyone watching."
  },
  {
    id: 9,
    title: "AFRAID OF BEING FORGETTABLE",
    prompt: "Deep down, your real fear isn't failing—it's being ordinary, ignored, and replaceable. So you crank up the attitude trying to look untouchable.",
    choices: [
      {
        label: "I don't care about standing out.",
        icon: "eye",
        roast: "If you didn't care about standing out, you wouldn't work this hard to look mysterious and sharp."
      },
      {
        label: "I'm just confident in who I am.",
        icon: "eye",
        roast: "Real confidence doesn't need this much armor or this much attitude to stay standing."
      },
      {
        label: "Yeah, being forgotten or average gets to me.",
        icon: "eye",
        roast: "And trying this hard not to look average is the most average thing about you."
      },
      {
        label: "That's just your projection.",
        icon: "eye",
        roast: "Calling 'projection' every time a nerve gets hit is getting boring."
      }
    ],
    answer: 2,
    rightLine: "Fearing being forgotten while trying way too hard to look untouchable—the irony writes itself.",
    wrongLine: "Pumping up the attitude to hide the fear of being ordinary doesn't make you rare."
  },
  {
    id: 10,
    title: "NOTHING LEFT TO HIDE",
    prompt: "Ten rounds of posturing, excuses, and smoke—and every single angle got read right through. Look at what's left when the act stops working.",
    choices: [
      {
        label: "Nothing here changes who I am.",
        icon: "eye",
        roast: "Of course it doesn't—denial is keeping your ego on life support."
      },
      {
        label: "You just spun every answer to fit your narrative.",
        icon: "eye",
        roast: "Didn't need to spin a thing—you gave me every single piece yourself."
      },
      {
        label: "Yeah, I put up a front to hide my vulnerabilities.",
        icon: "eye",
        roast: "Dropped the front right at the finish line—and still walked out exposed."
      },
      {
        label: "I'm done playing along.",
        icon: "eye",
        roast: "Walking out doesn't erase getting read from top to bottom."
      }
    ],
    answer: 2,
    rightLine: "Admitting the front was there to hide your vulnerabilities—even at the end, the cracks are wide open.",
    wrongLine: "Ten rounds of dodging just to end up completely exposed anyway. Game over for the act."
  }
];
