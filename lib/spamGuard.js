import { NextResponse } from 'next/server';
import { site } from '@/data/site';

// Spam protection shared by the contact and quote APIs.
// The counters live in memory: they reset when the server restarts, and each
// server instance keeps its own.

const TEN_MINUTES = 10 * 60 * 1000;
const ONE_HOUR = 60 * 60 * 1000;

const MIN_FILL_MS = 3000; // a person needs longer than this to fill a form
const MAX_BODY_LENGTH = 20000;
const MAX_PER_IP = 8; // submissions per IP per 10 minutes
const MAX_REPLIES_PER_EMAIL = 2; // auto-replies per address per hour
const MAX_REPLIES_TOTAL = 50; // auto-replies across all addresses per hour

const hits = new Map();

function recent(key, windowMs) {
  const now = Date.now();
  return (hits.get(key) || []).filter((t) => now - t < windowMs);
}

function record(key, windowMs) {
  // Drop stale keys now and then so the map cannot grow without limit.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (Date.now() - times[times.length - 1] > ONE_HOUR) hits.delete(k);
    }
  }
  hits.set(key, [...recent(key, windowMs), Date.now()]);
}

const reject = (status, error, userMessage) => NextResponse.json({ error, userMessage }, { status });

// Only accept posts coming from our own pages.
function isSameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const { host } = new URL(origin);
    return [request.headers.get('host'), request.headers.get('x-forwarded-host'), site.domain, `www.${site.domain}`].includes(host);
  } catch {
    return false;
  }
}

function clientIp(request) {
  const { headers } = request;
  return headers.get('cf-connecting-ip') || headers.get('x-real-ip') || headers.get('x-forwarded-for')?.split(',').pop().trim();
}

// Checks that run before anything else. Returns { body } or { response }.
export async function readFormBody(request) {
  if (!isSameOrigin(request)) {
    return { response: reject(403, 'Forbidden') };
  }

  const raw = await request.text();
  let body;
  try {
    body = raw.length <= MAX_BODY_LENGTH ? JSON.parse(raw) : null;
  } catch {
    body = null;
  }
  if (!body || typeof body !== 'object' || typeof body.email !== 'string' || typeof body.phone !== 'string') {
    return { response: reject(400, 'Invalid request') };
  }

  // Honeypot: the field is invisible to people, so only bots fill it.
  if (body.hp !== '') {
    return { response: reject(400, 'Invalid request') };
  }
  if (!(Number(body.elapsed) >= MIN_FILL_MS)) {
    return { response: reject(400, 'Submitted too fast', 'Please wait a few seconds and try again.') };
  }

  return { body };
}

// Call once a submission is valid, before sending mail.
export function checkRateLimit(request) {
  const ip = clientIp(request);
  if (!ip) return null;

  const key = `ip:${ip}`;
  if (recent(key, TEN_MINUTES).length >= MAX_PER_IP) {
    return reject(429, 'Too many requests', 'Too many requests. Please try again later or call us.');
  }
  record(key, TEN_MINUTES);
  return null;
}

// Whether an auto-reply may go to this address. The enquiry itself is always
// delivered to our inbox, so a real lead is never lost to this limit.
export function allowAutoReply(email) {
  // name+anything@host reaches the same inbox as name@host.
  const key = `to:${email.trim().toLowerCase().replace(/\+[^@]*@/, '@')}`;
  if (recent(key, ONE_HOUR).length >= MAX_REPLIES_PER_EMAIL || recent('replies', ONE_HOUR).length >= MAX_REPLIES_TOTAL) {
    return false;
  }
  record(key, ONE_HOUR);
  record('replies', ONE_HOUR);
  return true;
}
