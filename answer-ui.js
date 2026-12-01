// Pure helpers for the answer boxes. Kept separate from app.js so both the
// solo quiz and the multiplayer client can share them and tests can check
// every question's placeholder without a DOM.

const MULTI_ANSWER_Q_RE = /\b(identify both|name both|identify the two|name the two|identify these two|identify these three|name these three|name all three|identify the three|both cricketers|both batsmen|both bowlers|both players|both teams|both franchises|which three)\b/i;
const MULTI_LABEL_RE = /\b(both|two|three|four|five|franchises|stadiums|seasons|years|batters|batsmen|bowlers|teams|players|cricketers|venue|venues|winners|cities|awards|captains|grounds|hosts)\b/i;
const SPLIT_RE = /\s*,\s*|\s+and\s+|\s*&\s*|\s+—\s+|\s+–\s+/;

const norm = text => (text || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9 ]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

export function isMultiAnswerSingleBox(item) {
  return Boolean(item && (!Array.isArray(item.parts) || !item.parts.length) && MULTI_ANSWER_Q_RE.test(item.q || ''));
}

export function getAnswerPlaceholder(item, partIndex = 0) {
  const parts = Array.isArray(item?.parts) ? item.parts : [];
  if (parts.length) {
    const part = parts[partIndex];
    if (part?.placeholder) return part.placeholder;
    const label = (part?.label || `ANSWER ${partIndex + 1}`).toUpperCase();
    if (/\b(and|franchises|stadiums|seasons|years)\b/i.test(label)) {
      return `${label} (MULTIPLE ACCEPTED)…`;
    }
    return label;
  }
  if (item?.placeholder) return item.placeholder;
  if (isMultiAnswerSingleBox(item)) return 'MULTIPLE ANSWERS VALID (SEPARATE WITH , OR AND)…';
  return 'TYPE IT HERE…';
}

// Split a combined accepted answer into the individual answers it contains.
// Parenthetical detail ("(home)", "(2008)") is discarded; leading "and" from
// a list such as "a, b, and c" is stripped too.
function splitCombined(text) {
  return String(text || '')
    .replace(/\([^)]*\)?/g, '')
    .split(SPLIT_RE)
    .map(piece => piece.replace(/^(and|the)\s+/i, '').trim())
    .filter(piece => piece.length >= 2);
}

/**
 * The answer boxes a question should render. Most questions keep their bank
 * parts as-is. A part whose label asks for several things (franchises,
 * stadiums, three batters, seasons…) becomes one box per answer, with each
 * box accepting that answer plus any shorter alias from the bank.
 */
export function answerFields(item) {
  const parts = Array.isArray(item?.parts) && item.parts.length ? item.parts : null;
  if (!parts) {
    return [{
      label: '',
      placeholder: getAnswerPlaceholder(item, 0),
      answers: Array.isArray(item?.a) ? item.a : []
    }];
  }

  const fields = parts.flatMap(part => {
    const label = part?.label || 'ANSWER';
    const plainField = {
      label,
      placeholder: part?.placeholder || String(label).toUpperCase(),
      answers: Array.isArray(part?.answers) ? part.answers : []
    };
    if (!MULTI_LABEL_RE.test(label) || !Array.isArray(part?.answers)) return [plainField];

    const combined = [...part.answers].sort((a, b) => String(b).length - String(a).length)[0];
    const pieces = splitCombined(combined);
    if (pieces.length < 2) return [plainField];

    const others = part.answers.filter(answer => answer !== combined);
    return pieces.map((piece, index) => {
      const normalizedPiece = norm(piece);
      const answers = [piece, ...others.filter(answer => {
        const normalizedAnswer = norm(answer);
        return normalizedAnswer && (normalizedPiece.includes(normalizedAnswer) || normalizedAnswer.includes(normalizedPiece));
      })];
      const fieldLabel = `${label} ${index + 1}`;
      return { label: fieldLabel, placeholder: fieldLabel.toUpperCase(), answers };
    });
  });

  // Ensure every answer box has a UNIQUE placeholder, even when two parts
  // share a label (e.g. two "To Rajasthan Royals" parts). Scoring uses the
  // same fields, so counts/results are unaffected; only the label text grows.
  const seen = new Map();
  return fields.map(field => {
    const base = String(field.placeholder || field.label || 'ANSWER');
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return count === 0 ? field : { ...field, placeholder: `${base} ${count + 1}` };
  });
}
