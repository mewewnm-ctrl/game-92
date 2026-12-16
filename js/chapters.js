const GAME_ICONS = {
  eye: '<svg viewBox="0 0 24 24"><path d="M1.5 12s4-6.5 10.5-6.5S22.5 12 22.5 12s-4 6.5-10.5 6.5S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="2.2"/><line x1="12" y1="3" x2="12" y2="5.5"/><line x1="12" y1="18.5" x2="12" y2="21"/></svg>',
  pulse: '<svg viewBox="0 0 24 24"><polyline points="2,13 7,13 9.5,6 13,18 15.5,11 18,13 22,13"/><circle cx="20" cy="6" r="1.2"/></svg>',
  mask: '<svg viewBox="0 0 24 24"><path d="M5 4h14v6.5c0 4.8-3.2 8.2-7 9.5-3.8-1.3-7-4.7-7-9.5V4z"/><line x1="8.5" y1="10.5" x2="10.8" y2="10.5"/><line x1="13.2" y1="10.5" x2="15.5" y2="10.5"/><line x1="10.5" y1="14.5" x2="13.5" y2="14.5"/></svg>',
  blade: '<svg viewBox="0 0 24 24"><path d="M16 3l5 5-10.5 10.5H5.5v-5L16 3z"/><line x1="4" y1="20.5" x2="20" y2="20.5"/></svg>',
  skull: '<svg viewBox="0 0 24 24"><path d="M12 3.5a7.5 7.5 0 0 0-7.5 7.5c0 2.8 1.5 5.1 3.5 6.3V20.5h8v-3.2c2-1.2 3.5-3.5 3.5-6.3A7.5 7.5 0 0 0 12 3.5z"/><line x1="9" y1="11" x2="10.5" y2="11"/><line x1="13.5" y1="11" x2="15" y2="11"/><line x1="10" y1="20.5" x2="10" y2="18"/><line x1="14" y1="20.5" x2="14" y2="18"/></svg>',
  demonHeart: '<svg viewBox="0 0 24 24"><path d="M11 20.5C6.2 17.1 3 13.9 3 9.8 3 7.1 5.1 5 7.7 5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.6 0 4.7 2.1 4.7 4.8 0 2.1-1 4-2.6 5.6"/><path d="M16.5 15.8c2.2.2 3.7 1.2 3.7 2.6 0 1.3-1.4 2.2-2.6 1.8-.9-.3-1.1-1.2-.4-1.7"/><polygon points="20.2,17.4 22.3,18.4 20.2,19.4"/></svg>'
};

const DEFAULT_CHAPTERS = [
  {
    chapter: "CHAPTER 01",
    icon: "eye",
    prompt: "You hesitate before every tap, afraid people see how fragile your confidence actually is. Why keep acting unbothered?",
    options: [
      "Because showing weakness feels dangerous",
      "Because I never feel pressure",
      "Because I like waiting"
    ],
    answer: 0,
    rightLine: "At least you admit it. Hiding behind calm is how you survive.",
    wrongLine: "Liar. Your hesitation gave away how easily pressure rattles you."
  },
  {
    chapter: "CHAPTER 02",
    icon: "demonHeart",
    prompt: "When someone stops caring or treats you like an option, what hurts deeper than you admit?",
    options: [
      "Feeling disposable after giving attention",
      "A slow connection",
      "Cold food"
    ],
    answer: 0,
    rightLine: "Being treated as replaceable cuts deep—and 92 presses right there.",
    wrongLine: "Pretending not to care is your favorite mask when it hurts."
  },
  {
    chapter: "CHAPTER 03",
    icon: "pulse",
    prompt: "Your pulse climbs with every chapter, yet you still did not close the link. Why stay?",
    options: [
      "To see how much tension I can take",
      "My screen froze",
      "By accident"
    ],
    answer: 0,
    rightLine: "You stayed for the edge. You want to test whether you break or hold.",
    wrongLine: "Excuses again. Nobody stays this long unless they want the tension."
  },
  {
    chapter: "CHAPTER 04",
    icon: "blade",
    prompt: "If everyone knew the exact moments you felt small or unwanted, what would scare you most?",
    options: [
      "Losing the image of being strong",
      "Forgetting a password",
      "Loud rain"
    ],
    answer: 0,
    rightLine: "Afraid the tough image collapses. 92 sees right through the posture.",
    wrongLine: "Dodging the question proves how close that hit."
  },
  {
    chapter: "CHAPTER 05",
    icon: "skull",
    prompt: "Final chapter: 92 watched every choice you made. Do you own your flaws or keep pretending?",
    options: [
      "I own my flaws—and I am still here",
      "I have zero flaws",
      "I am leaving now"
    ],
    answer: 0,
    rightLine: "You owned it without flinching. The chapter ends with your pulse still high.",
    wrongLine: "Still denying it. 92's wrath echoes as the room closes."
  }
];
