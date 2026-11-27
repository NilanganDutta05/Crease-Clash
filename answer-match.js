// Answer matching for solo and multiplayer play.
//
// Answers are still exact matches after normalisation: punctuation, accents
// and case are ignored, but spelling mistakes are NOT tolerated. On top of the
// accepted answers stored in the bank, a player may answer with a first name,
// surname or franchise short name that actually belongs to that answer. So
// "Balaji" works for "Lakshmipathy Balaji" and "CSK" works for
// "Chennai Super Kings", while an unrelated player's name never does.

const normalize = text => (text || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9 ]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const franchiseShortNames = {
  'chennai super kings': ['csk'],
  'mumbai indians': ['mi'],
  'royal challengers bangalore': ['rcb'],
  'royal challengers bengaluru': ['rcb'],
  'royal challengers': ['rcb'],
  'kolkata knight riders': ['kkr'],
  'sunrisers hyderabad': ['srh'],
  'rajasthan royals': ['rr'],
  'delhi capitals': ['dc'],
  'delhi daredevils': ['dd'],
  'kings xi punjab': ['kxip'],
  'punjab kings': ['pbks'],
  'gujarat titans': ['gt'],
  'lucknow super giants': ['lsg'],
  'deccan chargers': ['dec'],
  'kochi tuskers kerala': ['ktk'],
  'pune warriors india': ['pwi'],
  'rising pune supergiant': ['rpsg', 'rps'],
  'rising pune supergiants': ['rpsg', 'rps'],
  'gujarat lions': ['gl']
};

// Words that are too generic to be a useful name alias. "Kohli", "Balaji",
// "Sharma", "Singh" and similar surnames are deliberately not in this list.
const genericWords = new Set(`
  a an the and or but if then than that this these those there here where when why how who whom whose
  what which while with without within from into onto upon about against between among over under above in
  below across behind beyond before after during since until up down out off on at by for to of as is are
  was were be been being have has had do does did not no nor so yes can could would should may might must
  shall will just only also too very more most less least many much some any all each every both either
  neither such other another same own etc
  ipl t20 odi cricket cricketer cricketers player players team teams franchise franchises tournament
  tournaments league leagues season seasons match matches game games series inning innings over overs ball
  balls delivery deliveries run runs score scores scored scoring wicket wickets century centuries fifty
  fifties hundred hundreds double triple duck cap caps orange purple green emerging award awards trophy
  trophies title titles champion champions winner winners final finals semifinal semifinals qualifier
  qualifiers eliminator playoff playoffs points table net rate average economy strike bowled batting
  bowling bowler bowlers batsman batsmen batter batters allrounder allrounders spinner spinners pacer
  pacers seamer seamers keeper wicketkeeper wicketkeeping fielder fielders fielding catch catches caught
  dismissal dismissed dismissals runout stumping stumpings lbw hat maiden boundary boundaries six sixes
  four fours dot dots wide wides no free hit penalty extra extras target chase chased chasing defend
  defended defending victory victories loss losses lost won win wins winning year years day days date
  time night morning evening afternoon home away ground grounds stadium stadiums venue venues city
  cities india indian national domestic international overseas foreign local first second third fourth
  fifth last next new old great best worst highest lowest fastest slowest ever never debut career
  journey stint spell phase era record records history historic milestone milestones achievement
  achievements feat feats number one two three four five six seven eight nine ten eleven twelve fifteen
  hundred thousand lakh crore million dollar rupee price bid bids base amount deal contract squad side
  club company group owner ownership president chairman commissioner council board became become named
  known called made took hit claimed registered achieved completed returned joined played signed bought
  sold picked drafted retained released traded moved later still though however said says say see seen
  found reported announced revealed confirmed denied
`.trim().split(/\s+/));

// Cricket phrases whose individual words are generic but which are meaningful
// on their own (for example "wicket maiden" in a long answer).
const meaningfulPhrases = new Set([
  'wicket maiden', 'maiden over', 'wicket maiden over', 'hat trick',
  'wicket maiden hat trick', 'five wicket haul', 'double century',
  'triple century', 'golden duck', 'super over', 'player of the match'
]);

function aliasesFor(answer) {
  const aliases = new Set();
  const normalized = normalize(answer);
  if (!normalized) return aliases;

  for (const [fullName, shortNames] of Object.entries(franchiseShortNames)) {
    if (normalized.includes(fullName)) {
      shortNames.forEach(shortName => aliases.add(shortName));
    }
  }

  const words = normalized.split(' ');
  for (const word of words) {
    if (word.length >= 3 && /^[a-z]+$/.test(word) && !genericWords.has(word)) {
      aliases.add(word);
    }
  }

  // Short keyword phrases from long answers, e.g. "hat trick" or
  // "wicket maiden". Phrases made only of generic words are ignored unless
  // they are a known cricket phrase.
  for (let size = 2; size <= 4; size += 1) {
    for (let index = 0; index <= words.length - size; index += 1) {
      const phrase = words.slice(index, index + size).join(' ');
      const meaningful = phrase.split(' ').some(word => !genericWords.has(word));
      if (meaningful || meaningfulPhrases.has(phrase)) aliases.add(phrase);
    }
  }

  return aliases;
}

export function matchesAnswer(value, acceptedAnswers) {
  const typed = normalize(value);
  if (!typed) return false;

  const typedWords = typed.split(' ');
  const typedMeaningful = typedWords.filter(w => !genericWords.has(w));

  const answers = Array.isArray(acceptedAnswers) ? acceptedAnswers : [];
  const combinedAliases = new Set();
  for (const answer of answers) {
    if (typeof answer !== 'string') continue;
    if (normalize(answer) === typed) return true;
    const aliases = aliasesFor(answer);
    if (aliases.has(typed)) return true;
    if (typedMeaningful.length >= 2) {
      if (typedMeaningful.every(w => aliases.has(w))) return true;
      aliases.forEach(a => combinedAliases.add(a));
    }
  }

  if (typedMeaningful.length >= 2 && typedMeaningful.every(w => combinedAliases.has(w))) {
    return true;
  }

  return false;
}

// Checks all the input boxes for one question. When the question has labelled
// parts, each box is checked against its own answers; a question scores only
// when every part is right.
export function checkAnswer(values, question) {
  const parts = Array.isArray(question.parts) && question.parts.length ? question.parts : null;

  if (!parts) {
    const correct = matchesAnswer(values[0], question.a);
    return { correct, results: [correct] };
  }

  if (!Array.isArray(values) || values.length !== parts.length) {
    return { correct: false, results: parts.map(() => false) };
  }

  const results = parts.map((part, index) => matchesAnswer(values[index], part.answers));
  return { correct: results.every(Boolean), results };
}
