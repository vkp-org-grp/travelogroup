// Dev-server test: starts `next dev`, opens every page from public/sitemap.xml and fails
// if React/Next print a warning or error (for example "Invalid DOM property").
// Run with: npm run test:dev   (PORT=3199 node scripts/check-dev.mjs to change the port)
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';

const PORT = process.env.PORT || 3199;
const BASE = `http://localhost:${PORT}`;
const paths = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
paths.push('/not-found-check/');

let log = '';
const dev = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '-p', String(PORT)], { stdio: ['ignore', 'pipe', 'pipe'] });
dev.stdout.on('data', (d) => (log += d));
dev.stderr.on('data', (d) => (log += d));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitReady() {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(`${BASE}/robots.txt`);
      return true;
    } catch {
      await sleep(1000);
    }
  }
  return false;
}

let failed = false;
try {
  if (!(await waitReady())) throw new Error('dev server did not start');
  for (const p of paths) {
    const res = await fetch(`${BASE}${p}`);
    const expected = p === '/not-found-check/' ? 404 : 200;
    if (res.status !== expected) {
      console.log(`FAIL ${p} -> ${res.status} (expected ${expected})`);
      failed = true;
    }
    await res.text();
  }
  await sleep(1500);
  // "React 18 support is deprecated" is already known (upgrade to React 19 is planned), so it is skipped
  const known = /React 18 support is deprecated/;
  const problems = log.split('\n').filter((l) => /Invalid DOM|Warning:|Each child|hydrat|\bError\b|⚠|Unhandled/i.test(l) && !known.test(l));
  if (problems.length) {
    failed = true;
    console.log('Warnings/errors printed by the dev server:');
    problems.slice(0, 15).forEach((l) => console.log('  ' + l.trim()));
  }
  console.log(`Dev check: ${paths.length} pages opened, ${failed ? 'FAILED' : 'no warnings or errors'}`);
} catch (e) {
  failed = true;
  console.log('Dev check crashed:', e.message);
} finally {
  dev.kill();
}
process.exit(failed ? 1 : 0);
