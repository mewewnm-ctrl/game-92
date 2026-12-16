const CHAPTERS = [
  {
    id: 1,
    title: "THE DOOR DIDN'T LOCK",
    prompt: "You hear footsteps right outside your room even though no one else is home. What do you do?",
    choices: [
      { label: "Stay quiet and listen by the door.", icon: "ear" },
      { label: "Pretend I'm asleep and don't move.", icon: "moon" },
      { label: "Call out to see who is there.", icon: "voice" },
      { label: "Look through the gap without opening.", icon: "eye" }
    ],
    answer: 0,
    rightLine: "You listened... which means you already knew it wasn't just the wind.",
    wrongLine: "Hiding behind excuses won't keep the room quiet."
  },
  {
    id: 2,
    title: "THE MIRROR DELAY",
    prompt: "When you look into the bathroom mirror, your reflection blinks a fraction of a second late.",
    choices: [
      { label: "Step back slowly and watch it.", icon: "eye" },
      { label: "Turn off the light immediately.", icon: "moon" },
      { label: "Raise one hand to test if it copies.", icon: "hand" },
      { label: "Look away and wash your face fast.", icon: "drop" }
    ],
    answer: 2,
    rightLine: "You tested it... and it mirrored you back without hesitation.",
    wrongLine: "Looking away doesn't erase what stood behind your glass."
  },
  {
    id: 3,
    title: "THE UNSENT MESSAGE",
    prompt: "Your phone screen lights up on its own with a draft in your own voice: 'I'm right behind you.'",
    choices: [
      { label: "Delete the draft right away.", icon: "trash" },
      { label: "Check who is standing behind you.", icon: "eye" },
      { label: "Lock the screen and drop the phone.", icon: "lock" },
      { label: "Read the rest of the message.", icon: "chat" }
    ],
    answer: 1,
    rightLine: "You finally turned around... admitting fear is the closest thing to truth.",
    wrongLine: "Pretending the screen didn't glow makes it easier to deceive yourself."
  },
  {
    id: 4,
    title: "LAST BREATH IN THE HALL",
    prompt: "Every light goes out except a faint hum echoing from down the hall. Why are you still here?",
    choices: [
      { label: "Because I wanted to see if you were real.", icon: "spark" },
      { label: "Because I couldn't walk away in time.", icon: "foot" },
      { label: "Because part of me wanted to stay.", icon: "heart" },
      { label: "I don't know anymore.", icon: "question" }
    ],
    answer: 2,
    rightLine: "You wanted to stay... at least you didn't lie at the very end.",
    wrongLine: "Even at the end, you still hedge every word."
  }
];
