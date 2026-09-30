// Leaderboard storage in Vercel Blob, append-only.
//
// Every accepted score is written as its own tiny immutable blob, with the
// score encoded in the pathname. Reading the board is a single list() call to
// the Blob API; nothing is downloaded and nothing is ever rewritten, so
// concurrent saves can't overwrite each other and the CDN can't serve stale
// data. The prefix comes from LB_BLOB_PATH's folder and is unguessable, because
// the store is public-access.
//
// Pathname: {PREFIX}{score 7 digits}.{ts 13 digits}.{playerId}.{b64 name}.{words}.{streak}.{b64 at}
import { list, put, del } from '@vercel/blob';

const BASE = (process.env.LB_BLOB_PATH || 'leaderboard/scores.json').replace(/[^/]+$/, '');
const PREFIX = `${BASE}s/`;
const KEEP = 100;          // rows returned on the board
const PRUNE_ABOVE = 400;   // stored entries before old, low ones are removed
const CACHE_MS = 10000;    // per-instance read cache for GET

let cache = null; // { at, scores }

const b64 = (s) => Buffer.from(String(s), 'utf8').toString('base64url');
const unb64 = (s) => Buffer.from(s, 'base64url').toString('utf8');
const safeId = (s) => String(s || 'anon').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40) || 'anon';

function parse(blob) {
  const name = blob.pathname.slice(PREFIX.length);
  const [score, ts, playerId, n, words, streak, at] = name.split('.');
  if (at === undefined) return null;
  try {
    return {
      url: blob.url,
      score: Number(score), ts: Number(ts), playerId,
      name: unb64(n), words: Number(words), streak: Number(streak), at: unb64(at),
    };
  } catch { return null; }
}

async function all() {
  const out = [];
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, limit: 1000, cursor });
    for (const b of page.blobs) { const e = parse(b); if (e) out.push(e); }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return out;
}

// Best score per player, highest first; ties go to whoever got there first.
function board(entries) {
  const best = new Map();
  for (const e of entries) {
    const cur = best.get(e.playerId);
    if (!cur || e.score > cur.score || (e.score === cur.score && e.ts < cur.ts)) best.set(e.playerId, e);
  }
  return [...best.values()].sort((a, b) => b.score - a.score || a.ts - b.ts);
}

export async function readBoard({ fresh = false } = {}) {
  if (!fresh && cache && Date.now() - cache.at < CACHE_MS) return cache;
  const entries = await all();
  cache = { at: Date.now(), scores: board(entries).slice(0, KEEP), count: entries.length, entries };
  return cache;
}

async function prune(entries) {
  if (entries.length <= PRUNE_ABOVE) return;
  const keep = new Set(board(entries).slice(0, KEEP).map((e) => e.url));
  const drop = entries.filter((e) => !keep.has(e.url)).map((e) => e.url);
  if (drop.length) await del(drop);
}

// Returns { rank, id, stored }.
export async function submit(entry) {
  const pid = safeId(entry.playerId);
  const current = await readBoard({ fresh: true });
  const prev = current.scores.find((s) => s.playerId === pid);
  if (prev && prev.score >= entry.score) {
    return { rank: current.scores.indexOf(prev) + 1, id: prev.ts.toString(36), stored: false };
  }
  const ts = Date.now();
  const path = `${PREFIX}${String(entry.score).padStart(7, '0')}.${ts}.${pid}.${b64(entry.name)}.${entry.words}.${entry.streak}.${b64(entry.at ?? '')}`;
  await put(path, '1', { access: 'public', contentType: 'text/plain', addRandomSuffix: false, allowOverwrite: false });

  // Rank against what we just read plus our own entry. list() can lag a moment
  // behind a write, so don't depend on seeing ourselves in a fresh listing.
  const row = { playerId: pid, score: entry.score, ts };
  const scores = board([...current.entries.filter((e) => e.playerId !== pid), row]);
  cache = null;
  prune([...current.entries, { ...row, url: null }].filter((e) => e.url)).catch((err) => console.error('prune failed', err));
  return { rank: scores.findIndex((s) => s.playerId === pid && s.ts === ts) + 1, id: ts.toString(36), stored: true };
}
