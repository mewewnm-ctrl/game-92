const VerdictSystem = (() => {
  function getAnswerVerdict(chapter, isCorrect) {
    if (!chapter) {
      return isCorrect
        ? "Admitting it doesn't make you look brave—it just proves how easy it is to crack you."
        : "Lying to yourself is even sadder than getting caught. You look completely pathetic.";
    }

    if (isCorrect) {
      return (
        chapter.rightLine ||
        "Look how fast you fold when someone calls your bluff. Owning the crack doesn't make you untouchable—it just shows how thin your armor really is."
      );
    }

    return (
      chapter.wrongLine ||
      "Keep pretending you're unbothered. Every excuse you pull out just makes your real weakness louder."
    );
  }

  function calculateExpulsion(score, total) {
    const safeTotal = Math.max(1, Number(total) || 4);
    const safeScore = Math.max(0, Math.min(safeTotal, Number(score) || 0));
    const ratio = safeScore / safeTotal;

    if (safeScore === 0) {
      return {
        percentage: 100,
        label: "100% — EXPELLED",
        taunt:
          "100% EXPELLED. ZERO SELF-AWARENESS, ALL EGO, AND EVERY SINGLE EXCUSE FELL APART ON CONTACT. GET OUT."
      };
    }

    if (ratio < 0.5) {
      return {
        percentage: 92,
        label: "92% — EXPELLED",
        taunt:
          "92% EXPELLED. YOU WALKED IN ACTING untouchable AND LEFT EXPOSED AT EVERY TURN. DROP THE ACT AND WALK OUT."
      };
    }

    if (ratio < 1) {
      return {
        percentage: 78,
        label: "78% — NEAR EXPULSION",
        taunt:
          "78% EXPELLED. HALF-TRUTHS AND DEFENSIVE POSTURING WON'T SAVE YOU HERE—YOU'RE STILL BARELY HANGING BY A THREAD."
      };
    }

    return {
      percentage: 60,
      label: "60% — EXPOSED",
      taunt:
        "60% EXPOSED. EVEN WHEN YOU ADMITTED THE TRUTH, IT STILL HURT TO HEAR IT OUT LOUD. DON'T GET COCKY."
    };
  }

  return {
    getAnswerVerdict,
    calculateExpulsion
  };
})();
