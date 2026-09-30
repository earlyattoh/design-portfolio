// GET  /scores?limit=10  -> { scores: [{ name, score, words, streak, at }] }
// POST /scores           -> { rank?, id? }
import { validateSubmission } from '../lib/validate.js';
import { readBoard, submit } from '../lib/store.js';

const EXACT_ORIGINS = new Set(['https://earlyattoh.com', 'https://www.earlyattoh.com']);
const SUFFIX_ORIGINS = ['.framer.app', '.framer.website', '.framercanvas.com'];

function allowedOrigin(origin) {
  if (!origin) return null;
  if (EXACT_ORIGINS.has(origin)) return origin;
  try {
    const u = new URL(origin);
    if (u.protocol !== 'https:') return null;
    if (SUFFIX_ORIGINS.some((s) => u.hostname.endsWith(s))) return origin;
  } catch {}
  return null;
}

function corsHeaders(request) {
  const h = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  const origin = allowedOrigin(request.headers.get('origin'));
  if (origin) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

function json(request, status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...corsHeaders(request), ...extra },
  });
}

// Best-effort, per-instance sliding window rate limit.
const WINDOW_MS = 60_000;
const MAX_POSTS = 5;
const hits = new Map();

function rateLimit(key) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_POSTS) {
    hits.set(key, list);
    return Math.max(1, Math.ceil((WINDOW_MS - (now - list[0])) / 1000));
  }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  }
  return 0;
}

function clientIp(request) {
  const xff = request.headers.get('x-forwarded-for') || '';
  return xff.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
}

export function OPTIONS(request) {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export async function GET(request) {
  const url = new URL(request.url);
  let limit = parseInt(url.searchParams.get('limit') || '10', 10);
  if (!Number.isFinite(limit) || limit < 1) limit = 10;
  limit = Math.min(limit, 50);
  try {
    const board = await readBoard();
    const scores = board.scores.slice(0, limit).map(({ name, score, words, streak, at }) => ({ name, score, words, streak, at }));
    return json(request, 200, { scores });
  } catch (err) {
    console.error('read failed', err);
    return json(request, 500, { error: 'Could not load scores' });
  }
}

export async function POST(request) {
  const ipWait = rateLimit('ip:' + clientIp(request));
  if (ipWait) return json(request, 429, { error: 'Too many submissions' }, { 'Retry-After': String(ipWait) });

  const text = await request.text();
  if (text.length > 2000) return json(request, 413, { error: 'Body too large' });
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return json(request, 400, { error: 'Invalid JSON' });
  }

  if (body && typeof body.playerId === 'string') {
    const pWait = rateLimit('player:' + body.playerId.slice(0, 64));
    if (pWait) return json(request, 429, { error: 'Too many submissions' }, { 'Retry-After': String(pWait) });
  }

  const result = validateSubmission(body);
  if (!result.ok) return json(request, 400, { error: result.error });

  try {
    const { rank, id, stored } = await submit(result.entry);
    const out = {};
    if (rank) out.rank = rank;
    if (id) out.id = id;
    return json(request, stored ? 201 : 200, out);
  } catch (err) {
    console.error('write failed', err);
    return json(request, 500, { error: 'Could not save score' });
  }
}
