const VerdictSystem = (() => {
  const defaultRightLine = "You admitted it... don't pretend it didn't sting.";
  const defaultWrongLine = "You dodged the truth. That only makes it worse.";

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
    const percentage = Math.min(100, Math.max(88, 88 + Math.round(ratio * 12)));

    let taunt = "Expelled either way. Your score doesn't buy you a seat here—walk out before I enjoy watching you try.";
    if (safeScore >= safeTotal) {
      taunt = "Every single answer right? How pathetic that you still thought you belonged. Expelled anyway—out.";
    } else if (safeScore > 0) {
      taunt = "A few cracks of honesty, still useless. You're expelled either way. Don't stand there staring.";
    } else {
      taunt = "Not even close, and you actually expected to stay? Expelled without a second thought. Leave.";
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
