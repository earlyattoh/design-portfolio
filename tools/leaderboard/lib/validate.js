// Validation for leaderboard submissions. Pure functions, no I/O.

export const MAX_WORDS = 40; // ~30 words fit in a 90 s game; leave headroom
export const PER_WORD_MAX = 650; // 13 letters x 10 x 5
export const BONUS_ALLOWANCE = 1000; // board / streak bonuses on top of word points

const NAME_RE = /^[\p{L}\p{N} ._\-’']+$/u;

// Stems matched as substrings after leetspeak normalisation.
const BLOCKED = [
  'fuck', 'fuk', 'fck', 'shit', 'cunt', 'nigg', 'nigga', 'fag', 'bitch', 'whore',
  'slut', 'cock', 'dick', 'pussy', 'rape', 'rapist', 'nazi', 'hitler', 'twat',
  'wank', 'bastard', 'asshole', 'arsehole', 'retard', 'kike', 'spic', 'chink',
  'penis', 'vagina', 'porn', 'dildo', 'jizz', 'boob', 'tits', 'bollock',
  'prick', 'kkk', 'coon', 'paki', 'tranny', 'molest', 'pedo', 'paedo', 'nonce',
  'fvck', 'fack', 'fuc', 'motherf', 'blowjob', 'handjob', 'sex', 'fuq', 'phuk', 'phuck',
];
// Short words that are only blocked when they are the whole name (avoid "class", "grass").
const BLOCKED_EXACT = ['ass', 'arse', 'hoe', 'tit', 'fu', 'wtf', 'stfu', 'cum', 'anal', 'anus', 'poo', 'pee'];
// Innocent words that contain a blocked stem.
const ALLOW = ['scunthorpe', 'cocktail', 'peacock', 'hancock', 'dickens', 'cumbria',
  'cucumber', 'document', 'circumst', 'accumul', 'sussex', 'essex', 'sextant',
  'analys', 'canal', 'banal', 'grape', 'drape', 'scrape', 'therapist', 'spice',
  'spick', 'shitake', 'shiitake', 'raccoon', 'cocoon', 'pakistan', 'pedometer',
  'pedal', 'pedro', 'speed', 'expedi', 'cockpit', 'hitchcock', 'spicy', 'dickson',
  'middlesex', 'sexton', 'shittim', 'fuchs'];
const ALLOW_ALL = [...new Set([...ALLOW, ...ALLOW.map((a) => a.replace(/(.)\1+/g, '$1'))])];

const LEET = { '0': 'o', '1': 'i', '!': 'i', '|': 'i', '3': 'e', '4': 'a', '@': 'a',
  '5': 's', '$': 's', '7': 't', '+': 't', '8': 'b', '9': 'g', '6': 'g', '2': 'z' };

function normalise(s) {
  let out = '';
  for (const ch of s.toLowerCase().normalize('NFKD')) {
    const c = LEET[ch] ?? ch;
    if (c >= 'a' && c <= 'z') out += c;
  }
  return out;
}

export function isProfane(name) {
  const flat = normalise(name);
  const squeezed = flat.replace(/(.)\1+/g, '$1');
  const variants = [flat, squeezed, flat.replace(/ph/g, 'f'), squeezed.replace(/ph/g, 'f')];
  for (const v of variants) {
    if (BLOCKED_EXACT.includes(v)) return true;
    let masked = v;
    for (const a of ALLOW_ALL) masked = masked.split(a).join('_');
    if (BLOCKED.some((b) => masked.includes(b))) return true;
  }
  // Word-level exact checks too ("big ass").
  for (const word of name.toLowerCase().split(/[\s._\-’']+/)) {
    const w = normalise(word);
    if (w && (BLOCKED_EXACT.includes(w) || BLOCKED_EXACT.includes(w.replace(/(.)\1+/g, '$1')))) return true;
  }
  return false;
}

function isInt(n, min, max) {
  return typeof n === 'number' && Number.isInteger(n) && n >= min && n <= max;
}

export function maxScoreFor(words, streak) {
  return words * PER_WORD_MAX + BONUS_ALLOWANCE + Math.min(streak, words) * 50;
}

// Returns { ok: true, entry } or { ok: false, error }.
export function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { ok: false, error: 'Body must be a JSON object' };
  if (body.v !== undefined && body.v !== 1) return { ok: false, error: 'Unsupported version' };

  if (typeof body.name !== 'string') return { ok: false, error: 'Name is required' };
  const name = body.name.normalize('NFC').trim().replace(/\s+/g, ' ');
  if ([...name].length < 1 || [...name].length > 12) return { ok: false, error: 'Name must be 1 to 12 characters' };
  if (!NAME_RE.test(name)) return { ok: false, error: 'Name has characters that are not allowed' };
  if (isProfane(name)) return { ok: false, error: 'Please pick another name' };

  const { score, words, streak } = body;
  if (!isInt(words, 0, MAX_WORDS)) return { ok: false, error: 'Invalid words' };
  if (!isInt(streak, 0, MAX_WORDS) || streak > words) return { ok: false, error: 'Invalid streak' };
  if (!isInt(score, 0, maxScoreFor(MAX_WORDS, MAX_WORDS))) return { ok: false, error: 'Invalid score' };
  if (score > maxScoreFor(words, streak)) return { ok: false, error: 'Score is not plausible' };
  if (words === 0 && score > 0) return { ok: false, error: 'Score is not plausible' };

  let at = body.at;
  if (typeof at === 'number') {
    if (!Number.isFinite(at) || at < 0 || at > 1e13) return { ok: false, error: 'Invalid at' };
  } else if (typeof at === 'string') {
    if (at.length < 1 || at.length > 40) return { ok: false, error: 'Invalid at' };
  } else if (at === undefined || at === null) {
    at = Date.now();
  } else {
    return { ok: false, error: 'Invalid at' };
  }

  let playerId = null;
  if (body.playerId !== undefined && body.playerId !== null) {
    if (typeof body.playerId !== 'string' || !/^[A-Za-z0-9_\-:.]{1,64}$/.test(body.playerId)) {
      return { ok: false, error: 'Invalid playerId' };
    }
    playerId = body.playerId;
  }

  return { ok: true, entry: { name, score, words, streak, at, playerId } };
}
