const GAME_ICONS = {
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/></svg>`,
  blade: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 5L9 15l-4 1 1-4L16 2l3 3Z"/><path d="M5 20h14"/></svg>`
};

const DEFAULT_CHAPTERS = [
  {
    chapter: "CHAPTER 01 // THE MASK",
    icon: "eye",
    prompt: "You act calm in front of everyone so nobody notices how easily your ego bruises when ignored. Why do you hide behind that fake indifference?",
    options: [
      "Because letting people see where it hurts gives them a knife.",
      "Because I never care what anyone thinks of me.",
      "Because I just like staying quiet."
    ],
    answer: 0,
    rightLine: "Hit a nerve, didn't I? At least you admitted the knife is real.",
    wrongLine: "LIE. Your pulse just spiked behind those eyes. Look behind you—something is standing right where your pride used to be."
  },
  {
    chapter: "CHAPTER 02 // ALONE IN THE DARK",
    icon: "blade",
    prompt: "When the room goes silent and nobody is clapping for you, you start doubting if you're actually enough. What happens in your head when you're completely alone?",
    options: [
      "Every flaw I bury gets louder until I can't pretend anymore.",
      "Nothing at all, I feel totally empty and fine.",
      "I fall asleep right away."
    ],
    answer: 0,
    rightLine: "Quiet rooms expose everything you run from. Good... stay honest.",
    wrongLine: "PATHETIC LIE. You aren't alone in that dark—it's breathing in sync with your fear and waiting for you to break."
  },
  {
    chapter: "CHAPTER 03 // NEEDING APPROVAL",
    icon: "eye",
    prompt: "You hate admitting how badly you want to be chosen and kept, so you act cold to look untouchable. What scares you more than being rejected?",
    options: [
      "Being replaced quietly while pretending I didn't care.",
      "Losing my phone battery.",
      "A loud noise in the hallway."
    ],
    answer: 0,
    rightLine: "There it is... the real fear under the cold stare.",
    wrongLine: "COWARD. Don't look away now—the thing in the dark already knows how easy it is to make you fold."
  },
  {
    chapter: "CHAPTER 04 // LOSING CONTROL",
    icon: "blade",
    prompt: "You hold everything tight like control keeps you safe, yet the second things slip you panic inside. What do you do when control is ripped away?",
    options: [
      "I freeze inside while trying not to show the panic on my face.",
      "I laugh and walk away without feeling anything.",
      "I blame someone else immediately."
    ],
    answer: 0,
    rightLine: "Frozen on the outside, tearing up inside. Keep holding on...",
    wrongLine: "YOU BROKE. Control is gone—listen closely, that scratch wasn't in your head."
  }
];
