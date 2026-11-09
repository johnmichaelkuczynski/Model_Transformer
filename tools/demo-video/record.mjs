#!/usr/bin/env node
// Theory Transformation App — Marketing Demo Recorder
// Pre-fetches all AI responses, then records the UI with /api/process
// intercepted to return instantly. Zero dead air between input and output.

import { chromium } from 'playwright';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_URL = process.env.PUBLIC_BASE_URL || 'http://localhost:5000';
const OUTPUT_DIR = path.join(__dirname, 'output');
const VIEWPORT = { width: 1366, height: 1024 };
const TYPE_DELAY = parseInt(process.env.TYPE_DELAY || '25', 10);
const HEADLESS = process.env.HEADLESS !== 'false';
const SCENES = (process.env.SCENES || 'f1,f3,f10').split(',').map(s => s.trim()).filter(Boolean);
const MODEL = process.env.DEMO_MODEL || 'Zhi 2';

// ── Scene scripts (input text + function name for pre-fetch) ─────────────
const SCRIPTS = {
  f1: {
    label: 'Function 1 — Axiom-Set Transformation',
    fnId: 1,
    functionName: 'Axiom-Set / Theory Transformation',
    inputA:
`Domain: {e, a, b, c}
Operation: * (binary, total)
Axioms:
1. ∀x. e * x = x ∧ x * e = x
2. ∀x ∃y. x * y = e ∧ y * x = e
3. ∀x,y,z. (x * y) * z = x * (y * z)`,
  },
  f3: {
    label: 'Function 3 — Definitional Equivalence',
    fnId: 3,
    functionName: 'Definitional Equivalence',
    dual: true,
    inputA: 'Language: <. Axioms: ∀x¬(x<x); ∀x,y,z. (x<y ∧ y<z) → x<z.',
    inputB: 'Language: >. Axioms: ∀x¬(x>x); ∀x,y,z. (x>y ∧ y>z) → x>z.',
  },
  f10: {
    label: 'Function 10 — Find an Interpretation',
    fnId: 10,
    functionName: 'Find an Interpretation',
    inputA:
`Language: R (binary).
Axioms:
1. ∀x. R(x,x)
2. ∀x,y. R(x,y) → R(y,x)
3. ∀x,y,z. R(x,y) ∧ R(y,z) → R(x,z)`,
  },
};

await fsp.mkdir(OUTPUT_DIR, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const videoDir = path.join(OUTPUT_DIR, `raw-${stamp}`);
await fsp.mkdir(videoDir, { recursive: true });

console.log(`[demo] APP_URL=${APP_URL}`);
console.log(`[demo] Scenes: ${SCENES.join(', ')}`);
console.log(`[demo] Model: ${MODEL}`);

// ── Step 1: pre-fetch real AI responses for every scene ───────────────────
console.log('[demo] Pre-fetching AI responses (this is the only slow step)…');
const cached = {};
for (const id of SCENES) {
  const s = SCRIPTS[id];
  if (!s) { console.log(`[demo]   unknown scene ${id} — skipped`); continue; }
  const input = s.dual ? `${s.inputA}<<<SEPARATOR>>>${s.inputB}` : s.inputA;
  const t0 = Date.now();
  try {
    const r = await fetch(`${APP_URL}/api/process`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input, functionName: s.functionName, model: MODEL, explain: false }),
    });
    const body = await r.json();
    cached[id] = body.result || body.error || '[no result]';
    console.log(`[demo]   ${id}: ${Date.now() - t0}ms · ${cached[id].length} chars`);
  } catch (e) {
    cached[id] = `[pre-fetch failed: ${e.message}]`;
    console.log(`[demo]   ${id}: FAILED — ${e.message}`);
  }
}

// ── Step 2: launch browser, intercept /api/process to return cached ──────
console.log('[demo] Launching browser for recording…');
const browser = await chromium.launch({ headless: HEADLESS });
const ctx = await browser.newContext({
  viewport: VIEWPORT,
  recordVideo: { dir: videoDir, size: VIEWPORT },
  deviceScaleFactor: 1.5,
});

const normName = (s) => String(s || '')
  .toLowerCase()
  .replace(/\(.*?\)/g, '')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

// Intercept ALL /api/process calls and return cached results in ~50ms
await ctx.route('**/api/process', async (route) => {
  const req = route.request();
  let body;
  try { body = JSON.parse(req.postData() || '{}'); } catch { body = {}; }
  const fnNorm = normName(body.functionName);
  let result = null;
  for (const id of SCENES) {
    if (normName(SCRIPTS[id]?.functionName) === fnNorm) { result = cached[id]; break; }
  }
  if (result == null) {
    for (const id of SCENES) {
      const a = normName(SCRIPTS[id]?.functionName);
      if (a && (fnNorm.includes(a) || a.includes(fnNorm))) { result = cached[id]; break; }
    }
  }
  if (result == null) result = 'No cached response for this function.';
  await new Promise(r => setTimeout(r, 80));
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ result }),
  });
});

const page = await ctx.newPage();

// ── Helpers ──────────────────────────────────────────────────────────────
async function wait(ms) { await page.waitForTimeout(ms); }

async function typeInto(selector, text) {
  const loc = page.locator(selector).first();
  await loc.scrollIntoViewIfNeeded();
  await loc.click();
  await loc.fill('');
  await loc.pressSequentially(text, { delay: TYPE_DELAY });
}

async function focusFunction(fnId) {
  await page.evaluate((id) => {
    const row = document.querySelector(`[data-testid="function-row-${id}"]`);
    if (!row) return;
    const rect = row.getBoundingClientRect();
    const target = window.scrollY + rect.top - Math.max(16, (window.innerHeight - rect.height) / 2);
    window.scrollTo({ top: Math.max(0, target), behavior: 'instant' });
  }, fnId);
  await wait(400);
}

// ── Per-scene driver ─────────────────────────────────────────────────────
async function playScene(id) {
  const s = SCRIPTS[id];
  if (!s) return;
  console.log(`[demo] scene: ${id} (${s.label})`);
  await focusFunction(s.fnId);

  if (s.dual) {
    await typeInto(`[data-testid="input-a-${s.fnId}"]`, s.inputA);
    await wait(250);
    await typeInto(`[data-testid="input-b-${s.fnId}"]`, s.inputB);
  } else {
    await typeInto(`[data-testid="input-${s.fnId}"]`, s.inputA);
  }
  await wait(400);

  // Click Run — intercepted response returns in ~80ms, output appears instantly
  const runBtn = page.locator(
    `[data-testid="run-button-main-${s.fnId}"], [data-testid="run-button-${s.fnId}"]`
  ).first();
  await runBtn.click();

  // Wait until output element actually has content (should be <500ms)
  try {
    await page.waitForFunction((id) => {
      const el = document.querySelector(`[data-testid="output-${id}"]`);
      return el && el.textContent && el.textContent.trim().length > 20;
    }, s.fnId, { timeout: 8000 });
  } catch {}

  // Hold so viewers can read the output
  await wait(3500);
}

// ── Run ──────────────────────────────────────────────────────────────────
try {
  await page.goto(APP_URL, { waitUntil: 'networkidle' });
  await wait(800);
  for (const id of SCENES) await playScene(id);
  await wait(800);
} catch (e) {
  console.error('[demo] scene error:', e.message);
}

await page.close();
await ctx.close();
await browser.close();

// ── Finalize: rename webm, convert to mp4 ────────────────────────────────
const files = (await fsp.readdir(videoDir)).filter(f => f.endsWith('.webm'));
if (!files.length) { console.error('[demo] no video file produced'); process.exit(1); }
const finalWebm = path.join(OUTPUT_DIR, `demo-${stamp}.webm`);
await fsp.rename(path.join(videoDir, files[0]), finalWebm);
console.log(`[demo] webm written: ${finalWebm}`);

const mp4Path = path.join(OUTPUT_DIR, `demo-${stamp}.mp4`);
console.log(`[demo] converting to mp4 with ffmpeg…`);
await new Promise((resolve) => {
  const ff = spawn('ffmpeg', ['-y', '-i', finalWebm,
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '22',
    '-movflags', '+faststart', '-pix_fmt', 'yuv420p', mp4Path],
    { stdio: ['ignore', 'pipe', 'pipe'] });
  ff.stderr.on('data', d => process.stdout.write('[ffmpeg] ' + d.toString()));
  ff.on('close', resolve);
});
if (fs.existsSync(mp4Path)) console.log(`[demo] mp4 written: ${mp4Path}`);
else console.log('[demo] mp4 conversion failed — webm is still available');

try { await fsp.rm(videoDir, { recursive: true, force: true }); } catch {}
console.log('[demo] DONE');
