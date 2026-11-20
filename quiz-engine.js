export const ROUND_SIZE = 15;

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
