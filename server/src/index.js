// The small server behind Spot scan. It holds the Claude key, checks the app's code, counts the
// scans of the last 24 hours, and passes Claude's answer straight through. It stores no photos.
import Anthropic from '@anthropic-ai/sdk';
import { DurableObject } from 'cloudflare:workers';

const MODELS = { standard: 'claude-sonnet-5-6', best: 'claude-opus-5-6' };
const KINDS = {
  scan: { limit: 'DAILY_SCANS', fallback: 10, images: 3 },
  coach: { limit: 'DAILY_CLIPS', fallback: 5, images: 10 },
};
const DAY = 24 * 60 * 60 * 1000;
const MAX_BODY = 6_000_000;
const MAX_TEXT = 60_000;

export class Limits extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS uses (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, at INTEGER NOT NULL)');
  }

  recent(kind) {
    this.sql.exec('DELETE FROM uses WHERE at <= ?', Date.now() - DAY);
    return this.sql.exec('SELECT at FROM uses WHERE kind = ? ORDER BY at', kind).toArray().map((r) => r.at);
  }

  // Counts first and asks Claude after, so two taps at once can't slip past the limit.
  take(kind, max) {
    const used = this.recent(kind);
    if (used.length >= max) {
      const opensAt = used[used.length - max];
      return { ok: false, left: 0, retryAt: opensAt === undefined ? null : opensAt + DAY };
    }
    const { id } = this.sql.exec('INSERT INTO uses (kind, at) VALUES (?, ?) RETURNING id', kind, Date.now()).one();
    return { ok: true, id, left: max - used.length - 1 };
  }

  giveBack(id) {
    this.sql.exec('DELETE FROM uses WHERE id = ?', id);
  }

  left(kind, max) {
    return Math.max(0, max - this.recent(kind).length);
  }
}

class Refused extends Error {
  constructor(status, code, extra = {}) {
    super(code);
    Object.assign(this, { status, code, extra });
  }
}

async function sameSecret(a, b) {
  const hash = (s) => crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return crypto.subtle.timingSafeEqual(await hash(a), await hash(b));
}

async function checkCaller(request, env) {
  if (!env.ANTHROPIC_API_KEY || !env.APP_CODE || env.APP_CODE.trim().length < 20) throw new Refused(500, 'not_set_up');
  const sent = (request.headers.get('Authorization') || '').replace(/^Bearer /, '');
  if (!(await sameSecret(sent, env.APP_CODE.trim()))) throw new Refused(401, 'wrong_code');
}

const claude = (env) =>
  new Anthropic({ apiKey: env.ANTHROPIC_API_KEY.trim(), baseURL: env.ANTHROPIC_BASE_URL || undefined, maxRetries: 1 });

const limits = (env) => env.LIMITS.get(env.LIMITS.idFromName('me'));

function maxFor(kind, env) {
  const n = Number.parseInt(env[KINDS[kind].limit], 10);
  return Number.isFinite(n) && n >= 0 ? n : KINDS[kind].fallback;
}

// What went wrong on Claude's side, in words the app can act on.
function claudeProblem(e) {
  if (e instanceof Anthropic.APIConnectionError) return new Refused(502, 'claude_unreachable');
  if (!(e instanceof Anthropic.APIError)) return e;
  if (e.status === 401 || e.status === 403) return new Refused(502, 'bad_key');
  if (e.status === 402 || /credit balance|spend limit|usage limit/i.test(e.message)) return new Refused(502, 'no_credit');
  if (e.status === 429 || e.status >= 500) return new Refused(503, 'claude_busy');
  return new Refused(502, 'claude_refused', { detail: String(e.message).slice(0, 300) });
}

async function readAsk(request) {
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) throw new Refused(413, 'too_big');
  const raw = await request.text();
  if (raw.length > MAX_BODY) throw new Refused(413, 'too_big');
  let ask;
  try {
    ask = JSON.parse(raw);
  } catch {
    throw new Refused(400, 'bad_request');
  }
  const kind = Object.hasOwn(KINDS, ask?.kind) ? KINDS[ask.kind] : null;
  const images = ask?.images;
  const ok =
    kind &&
    Object.hasOwn(MODELS, ask.quality) &&
    typeof ask.text === 'string' && ask.text.length > 0 && ask.text.length <= MAX_TEXT &&
    ask.schema && typeof ask.schema === 'object' &&
    Array.isArray(images) && images.length <= kind.images &&
    // every JPEG starts with these letters in base64
    images.every((i) => typeof i === 'string' && i.startsWith('/9j/'));
  if (!ok) throw new Refused(400, 'bad_request');
  return ask;
}

async function ask(request, env) {
  const { kind, quality, text, schema, images } = await readAsk(request);
  const counter = limits(env);
  const turn = await counter.take(kind, maxFor(kind, env));
  if (!turn.ok) throw new Refused(429, 'daily_limit', { retryAt: turn.retryAt });
  try {
    const answer = await claude(env)
      .beta.messages.create(
        {
          model: MODELS[quality],
          max_tokens: 16000,
          stream: true,
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
          messages: [
            {
              role: 'user',
              content: [
                ...images.map((data) => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } })),
                { type: 'text', text },
              ],
            },
          ],
        },
        { signal: request.signal },
      )
      .asResponse();
    return new Response(answer.body, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'X-Left': String(turn.left) },
    });
  } catch (e) {
    await counter.giveBack(turn.id);
    throw claudeProblem(e);
  }
}

// Asking for a model's details is free, so the app can test the key without spending anything.
async function status(env) {
  try {
    await claude(env).models.retrieve(MODELS.standard);
  } catch (e) {
    throw claudeProblem(e);
  }
  const counter = limits(env);
  const out = {};
  for (const kind of Object.keys(KINDS)) {
    const max = maxFor(kind, env);
    out[kind] = { max, left: await counter.left(kind, max) };
  }
  return Response.json(out);
}

const homePage = () =>
  new Response(
    `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Spot scan server</title>
<body style="font:18px/1.5 -apple-system,sans-serif;background:#0d0d0f;color:#f3efe6;padding:32px 24px;max-width:30rem;margin:auto">
<h1 style="font-size:26px">Your server is running</h1><p>Copy the address of this page, go back to Spot scan, and paste it in the last step.</p></body></html>`,
    { headers: { 'Content-Type': 'text/html;charset=utf-8' } },
  );

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/') return homePage();
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Expose-Headers': 'X-Left',
      Vary: 'Origin',
    };
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          ...cors,
          'Access-Control-Allow-Methods': 'GET, POST',
          'Access-Control-Allow-Headers': 'Authorization, Content-Type',
          'Access-Control-Max-Age': '86400',
        },
      });
    }
    let response;
    try {
      await checkCaller(request, env);
      if (request.method === 'GET' && url.pathname === '/status') response = await status(env);
      else if (request.method === 'POST' && url.pathname === '/ask') response = await ask(request, env);
      else throw new Refused(404, 'not_found');
    } catch (e) {
      if (!(e instanceof Refused)) console.error(e);
      response =
        e instanceof Refused
          ? Response.json({ code: e.code, ...e.extra }, { status: e.status })
          : Response.json({ code: 'server_error' }, { status: 500 });
    }
    for (const [k, v] of Object.entries(cors)) response.headers.set(k, v);
    return response;
  },
};
