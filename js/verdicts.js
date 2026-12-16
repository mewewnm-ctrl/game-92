const VerdictSystem = (() => {
  const defaultRightLine = "Admitting it doesn't make you look brave—it just proves how easy it is to crack you.";
  const defaultWrongLine = "Lying to yourself is even sadder than getting caught. You look completely pathetic.";

  function getAnswerVerdict(chapter, isCorrect) {
    if (isCorrect) {
      return (chapter && chapter.rightLine) || defaultRightLine;
    }
    return (chapter && chapter.wrongLine) || defaultWrongLine;
  }

  function calculateExpulsion(score, total) {
    const safeTotal = Math.max(1, Number(total || 4));
    const safeScore = Math.max(0, Number(score || 0));
    const ratio = Math.min(1, safeScore / safeTotal);
    const percentage = Math.min(100, Math.max(90, 90 + Math.round(ratio * 10)));

    let taunt = "EXPELLED. ALL THAT FAKE CONFIDENCE AND YOU STILL ENDED UP THROWN OUT LIKE TRASH. GET OUT.";
    if (safeScore >= safeTotal) {
      taunt = "GOT EVERY ANSWER RIGHT AND STILL THOUGHT YOU MATTERED? EXPELLED ANYWAY—YOUR EGO IS A JOKE. OUT.";
    } else if (safeScore > 0) {
      taunt = "HALF-BAKED EXCUSES AND WEAK ANSWERS. EXPELLED ON THE SPOT—NOBODY WANTS YOUR NOISE HERE. LEAVE.";
    } else {
      taunt = "ZERO REAL DEFENSE, ZERO SPINE, EMBARRASSING FROM START TO FINISH. EXPELLED. GET OUT OF SIGHT.";
    }

    return {
      percentage,
      label: `${percentage}% — EXPELLED`,
      taunt
    };
  }

  return {
    getAnswerVerdict,
    calculateExpulsion
  };
})();
