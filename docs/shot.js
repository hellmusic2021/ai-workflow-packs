#!/usr/bin/env node
// shot.js — deterministic listing screenshots via CDP.
//
// Toolchain (same as the portfolio-templates lane): headless Edge with
// remote debugging + CDP Emulation.setDeviceMetricsOverride. Plain
// --window-size headless shots can disagree with the page's measured
// width on some hosts (layout-viewport quirk); an explicit metrics
// override is deterministic.
//
// Usage:
//   node docs\shot.js <src> <out.png> <width> <height|full>
//
//   src     .html file (shot as-is), or .md file (converted with
//           `npx -y marked` and wrapped in a styled page; <details>
//           folds are force-opened so listing shots show their content)
//   out     PNG path
//   width   viewport width in px
//   height  viewport height in px, or "full" for the whole document
//
// Needs: Edge (msedge.exe), Node >= 22 (global WebSocket + fetch),
// npm cache or network for `marked` on .md sources.

'use strict';

const { execFileSync, spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 9377;
const REPO_ROOT = path.resolve(__dirname, '..');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function wrapMd(bodyHtml, kicker) {
  // Force folds open so the raw-output records are visible in listing shots.
  const openBody = bodyHtml.replace(/<details>/g, '<details open>');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${kicker}</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; background: #e8e4d7; color: #26231c;
    font-family: -apple-system, "SF Pro Text", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    font-size: 15px; line-height: 1.65;
  }
  main {
    max-width: 780px; margin: 40px auto; background: #fdfcf8;
    border: 1px solid #d8d2c2; border-radius: 8px;
    padding: 44px 52px 56px; box-shadow: 0 2px 14px rgba(38, 35, 28, 0.08);
  }
  .kicker {
    font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
    color: #6f6a5c; margin: 0 0 28px; word-break: break-all;
  }
  h1 { font-size: 30px; line-height: 1.25; margin: 0 0 18px; letter-spacing: -0.01em; }
  h2 { font-size: 21px; line-height: 1.3; margin: 34px 0 12px; padding-top: 18px; border-top: 1px solid #e6e1d2; }
  h3 { font-size: 16px; margin: 26px 0 10px; }
  p { margin: 0 0 14px; }
  ul, ol { margin: 0 0 14px; padding-left: 24px; }
  li { margin: 4px 0; }
  blockquote {
    margin: 14px 0; padding: 12px 18px; background: #f6f3ea;
    border-left: 3px solid #c9c2ae; border-radius: 0 6px 6px 0; color: #3a362c;
  }
  blockquote p { margin: 0 0 8px; }
  pre {
    background: #26231c; color: #f2efe7; border-radius: 8px;
    padding: 16px 18px; font-size: 12.5px; line-height: 1.55;
    white-space: pre-wrap; overflow-wrap: anywhere;
  }
  code { font-family: "Cascadia Mono", Consolas, ui-monospace, monospace; }
  p code, li code, td code { background: #eee9da; padding: 1px 5px; border-radius: 4px; font-size: 0.9em; }
  pre code { background: none; padding: 0; }
  table { border-collapse: collapse; width: 100%; margin: 14px 0; font-size: 13.5px; }
  th, td { border: 1px solid #ddd7c6; padding: 7px 10px; text-align: left; vertical-align: top; }
  th { background: #f1eddf; font-weight: 600; }
  details { margin: 12px 0; border: 1px solid #ddd7c6; border-radius: 8px; padding: 10px 14px; background: #fbfaf4; }
  summary { cursor: default; font-weight: 600; font-size: 13.5px; color: #4a463a; }
  details pre { margin: 12px 0 4px; }
  hr { border: none; border-top: 1px solid #e6e1d2; margin: 26px 0; }
  a { color: #7a6a3f; }
  .cjk, :lang(zh-Hant) { font-family: "Microsoft JhengHei", "Noto Sans TC", sans-serif; }
</style>
</head>
<body>
<main>
<p class="kicker">ai-workflow-packs &middot; ${kicker}</p>
${openBody}
</main>
</body>
</html>
`;
}

async function main() {
  const [src, out, wArg, hArg] = process.argv.slice(2);
  if (!src || !out || !wArg || !hArg) {
    console.error('usage: node docs\\shot.js <src.html|src.md> <out.png> <width> <height|full>');
    process.exit(2);
  }
  const width = parseInt(wArg, 10);
  const full = hArg === 'full';
  const height = full ? 800 : parseInt(hArg, 10);

  // 1. Build the page to shoot.
  let pagePath = path.resolve(src);
  if (/\.md$/i.test(src)) {
    const body = execFileSync('cmd.exe', ['/c', 'npx', '-y', 'marked', src], {
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
    });
    const rel = path.relative(REPO_ROOT, pagePath).replace(/\\/g, '/');
    const html = wrapMd(body, rel);
    pagePath = path.join(os.tmpdir(), 'awp-shot-' + path.basename(src, '.md') + '.html');
    fs.writeFileSync(pagePath, html, 'utf8');
  }

  // 2. Headless Edge with remote debugging.
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-edge-'));
  const edge = spawn(EDGE, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + userData,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--disable-gpu',
    'about:blank',
  ], { stdio: 'ignore' });

  try {
    // 3. Wait for the debug endpoint, grab the page target.
    let target = null;
    for (let i = 0; i < 60 && !target; i++) {
      await sleep(500);
      try {
        const list = await (await fetch('http://127.0.0.1:' + PORT + '/json')).json();
        target = list.find((t) => t.type === 'page');
      } catch { /* endpoint not up yet */ }
    }
    if (!target) throw new Error('Edge debug endpoint did not come up');

    // 4. Minimal CDP client over WebSocket (Node >= 22 globals).
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('ws error')); });
    let nextId = 0;
    const pending = new Map();
    const eventWaiters = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message)); else res(msg.result);
      } else if (msg.method) {
        for (const w of eventWaiters) {
          if (w.method === msg.method) { w.resolve(msg.params); }
        }
      }
    };
    const send = (method, params) => new Promise((res, rej) => {
      const id = ++nextId;
      pending.set(id, { res, rej });
      ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
    const waitEvent = (method) => new Promise((resolve) => {
      eventWaiters.push({ method, resolve });
    });

    // 5. Deterministic viewport BEFORE navigation (layout-viewport quirk fix).
    await send('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: 1, mobile: false,
    });
    await send('Page.enable');
    const loaded = waitEvent('Page.loadEventFired');
    await send('Page.navigate', { url: pathToFileURL(pagePath).href });
    await loaded;
    await sleep(300); // let fonts settle

    let shotHeight = height;
    if (full) {
      const r = await send('Runtime.evaluate', {
        expression: 'Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0)',
        returnByValue: true,
      });
      shotHeight = Math.max(Math.ceil(r.result.value), height);
      await send('Emulation.setDeviceMetricsOverride', {
        width, height: shotHeight, deviceScaleFactor: 1, mobile: false,
      });
      await sleep(200);
    }

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.resolve(out), Buffer.from(shot.data, 'base64'));
    console.log('wrote ' + out + ' (' + width + 'x' + shotHeight + ')');
    ws.close();
  } finally {
    edge.kill();
  }
}

main().catch((err) => { console.error(err.message); process.exit(1); });