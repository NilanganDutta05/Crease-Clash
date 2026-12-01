export const ROUND_SIZE = 15;

// Starred (harder) questions: drawn from a separate starred bank, placed at
// round positions 5, 10 and 15 (1-indexed), and worth double points.
export const STARRED_POSITIONS = [5, 10, 15];
export const STARRED_MULTIPLIER = 2;

/** Points multiplier for a question (2 for starred, else 1). */
export function starredMultiplier(question) {
  return question && question.starred ? STARRED_MULTIPLIER : 1;
}

/** Base points times starred multiplier. */
export function pointsFor(question, basePoints) {
  return basePoints * starredMultiplier(question);
}

export const categoryTargets = [
  ['IPL TOURNAMENT TRIVIA', 3],
  ['IPL ICONIC MOMENTS', 4],
  ['IPL AUCTIONS & TRANSFERS', 3],
  ['IPL ICONIC PLAYERS', 3],
  ['FRANCHISE CHRONICLES', 2]
];

const shuffle = (items, random) => {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
};

export function createRound(questions, seenQuestionIds = new Set(), random = Math.random) {
  if (!Array.isArray(questions) || questions.length < ROUND_SIZE) {
    throw new Error(`At least ${ROUND_SIZE} questions are required to create a round.`);
  }

  const seen = new Set(seenQuestionIds);
  const unseen = questions.filter(question => !seen.has(question.q));
  const isRollover = unseen.length < ROUND_SIZE;
  const mustPlay = isRollover ? unseen : [];
  const available = isRollover ? questions.filter(question => !mustPlay.includes(question)) : unseen;
  const selected = [...mustPlay];

  if (!isRollover) {
    for (const [category, target] of categoryTargets) {
      selected.push(...shuffle(available.filter(question => question.cat === category), random).slice(0, target));
    }
  }

  const selectedIds = new Set(selected.map(question => question.q));
  selected.push(...shuffle(available.filter(question => !selectedIds.has(question.q)), random).slice(0, ROUND_SIZE - selected.length));

  const round = shuffle(selected, random).slice(0, ROUND_SIZE);
  const nextSeenQuestionIds = isRollover
    ? new Set(round.map(question => question.q))
    : new Set([...seen, ...round.map(question => question.q)]);

  return { round, nextSeenQuestionIds };
}

/**
 * Build a 15-question round with starred (harder) questions from a separate
 * starred bank placed at positions 5, 10 and 15. Non-starred slots are filled
 * from `questions`. Starred questions are flagged `starred: true`.
 */
export function createStarredRound(questions, starredQuestions = [], seenQuestionIds = new Set(), random = Math.random) {
  // Non-starred slots are filled ONLY from non-starred questions; starred
  // questions are reserved exclusively for the starred positions (5/10/15).
  const nonStarred = (Array.isArray(questions) ? questions : []).filter(q => q && !q.starred);
  const base = createRound(nonStarred, seenQuestionIds, random).round; // 15
  const starredPool = Array.isArray(starredQuestions) ? starredQuestions.filter(q => q && q.q) : [];
  const round = [...base];
  if (starredPool.length) {
    const shuffled = shuffle(starredPool, random);
    STARRED_POSITIONS.forEach((pos, k) => {
      const idx = pos - 1;
      const star = { ...shuffled[k % shuffled.length], starred: true };
      round[idx] = star;
    });
  }
  // starred positions stay starred; others non-starred
  round.forEach((q, i) => { if (!STARRED_POSITIONS.includes(i + 1)) { if (q && q.starred) q.starred = false; } });
  return { round, nextSeenQuestionIds: new Set([...seenQuestionIds, ...round.map(q => q.q)]) };
}
