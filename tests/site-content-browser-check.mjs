// Browser proof for catalog, contribution, and homepage content. Works against local or public origins.
// Usage: SITE_ORIGIN=https://sean.jpop.cloud PROOF_DIR=/tmp/proof node tests/site-content-browser-check.mjs
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { strict as assert } from "node:assert";

const chrome = process.env.CHROME_PATH || [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  join(homedir(), "Applications/Google Chrome.app/Contents/MacOS/Google Chrome"),
].find(existsSync);
if (!chrome) throw new Error("Chrome not found");

const origin = process.env.SITE_ORIGIN;
if (!origin) throw new Error("SITE_ORIGIN required");
const proofDir = process.env.PROOF_DIR || mkdtempSync(join(tmpdir(), "sean-refresh-proof-"));
mkdirSync(proofDir, { recursive: true });
const profileDir = mkdtempSync(join(tmpdir(), "sean-refresh-profile-"));
const NEW_IDS = ["think-tank", "claude-foreman", "mcp-playbook", "clawpilot", "gateway-watchdog"];
const SHELLS = { "think-tank": ".panel-board", "claude-foreman": ".foreman-flow", "mcp-playbook": ".relay-map", "clawpilot": ".pilot-deck", "gateway-watchdog": ".watchdog-flow" };

const freePort = await new Promise((resolve, reject) => {
  const server = createServer();
  server.once("error", reject);
  server.listen(0, "127.0.0.1", () => { const { port } = server.address(); server.close(() => resolve(port)); });
});
const browser = spawn(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${freePort}`, `--user-data-dir=${profileDir}`, "about:blank"], { stdio: "ignore", detached: true });
const waitForJson = async (url) => {
  for (let i = 0; i < 100; i += 1) {
    try { const r = await fetch(url); if (r.ok) return await r.json(); } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("Chrome DevTools not ready");
};

const report = [];
let socket;
const hardStop = setTimeout(() => { console.error("PROOF FAIL: global 200s watchdog"); try { process.kill(-browser.pid, "SIGKILL"); } catch {} process.exit(2); }, 200000);
try {
  await waitForJson(`http://127.0.0.1:${freePort}/json/version`);
  const page = await fetch(`http://127.0.0.1:${freePort}/json/new?about:blank`, { method: "PUT" }).then((r) => r.json());
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener("open", resolve, { once: true }); socket.addEventListener("error", reject, { once: true }); });
  let commandId = 0;
  const pending = new Map();
  const eventWaiters = new Map();
  const exceptions = [];
  const consoleErrors = [];
  const badResponses = [];
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const waiter = pending.get(message.id);
      if (!waiter) return;
      pending.delete(message.id);
      if (message.error) waiter.reject(new Error(`${waiter.method}: ${message.error.message}`));
      else waiter.resolve(message.result);
      return;
    }
    if (message.method === "Runtime.exceptionThrown") exceptions.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") consoleErrors.push(JSON.stringify(message.params.args.map((a) => a.value ?? a.description)));
    if (message.method === "Network.responseReceived" && message.params.response.status >= 400) badResponses.push(`${message.params.response.status} ${message.params.response.url}`);
    const waiters = eventWaiters.get(message.method);
    if (!waiters?.length) return;
    eventWaiters.delete(message.method);
    waiters.forEach((resolve) => resolve(message.params));
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++commandId; pending.set(id, { method, resolve, reject }); socket.send(JSON.stringify({ id, method, params })); });
  const waitForEvent = (method) => new Promise((resolve) => { const w = eventWaiters.get(method) || []; w.push(resolve); eventWaiters.set(method, w); });
  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  const settle = () => evaluate(`(async () => { await document.fonts.ready; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); await new Promise((r) => setTimeout(r, 350)); return true; })()`);
  const withTimeout = (promise, ms, label) => Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error(`timeout: ${label}`)), ms))]);
  const go = async (path) => {
    // Reset to a blank document first so hash-only changes still produce a real load.
    const blank = waitForEvent("Page.loadEventFired");
    await send("Page.navigate", { url: "about:blank" });
    await withTimeout(blank, 15000, "about:blank");
    const loaded = waitForEvent("Page.loadEventFired");
    await send("Page.navigate", { url: `${origin}${path}` });
    await withTimeout(loaded, 20000, `load ${path}`);
    await settle();
  };
  const viewport = (width, height) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 2, mobile: width < 700 });
  const shot = async (name, clip) => {
    const params = { format: "png" };
    if (clip) params.clip = { ...clip, scale: 1 };
    const { data } = await send("Page.captureScreenshot", params);
    writeFileSync(join(proofDir, name), Buffer.from(data, "base64"));
  };
  const overflow = () => evaluate(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);

  await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

  // ---- Catalog
  const expectedColumns = { 320: 1, 390: 1, 768: 2, 1440: 3 };
  for (const width of [320, 390, 768, 1440]) {
    await viewport(width, width < 700 ? 844 : 1000);
    await go("/work/");
    const data = await evaluate(`(() => {
      const cards = [...document.querySelectorAll('.catalog-rack .catalog-card')];
      const tops = new Map();
      cards.forEach((c) => { const t = Math.round(c.getBoundingClientRect().top); tops.set(t, (tops.get(t) || 0) + 1); });
      const columns = Math.max(...tops.values());
      const shells = ${JSON.stringify(SHELLS)};
      const art = Object.entries(shells).map(([id, sel]) => {
        const card = document.querySelector('.catalog-rack .catalog-card[data-entry-id="' + id + '"]');
        if (!card) return { id, missing: true };
        const box = card.querySelector('.signal-art');
        const shell = card.querySelector(sel);
        if (!box || !shell) return { id, noShell: true };
        const b = box.getBoundingClientRect();
        let worst = 0; let clipped = 0;
        shell.querySelectorAll('*').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const over = Math.max(b.left - r.left, r.right - b.right, b.top - r.top, r.bottom - b.bottom);
          if (over > worst) worst = over;
          if (el.children.length === 0 && el.scrollWidth > el.clientWidth + 1) clipped += 1;
        });
        return { id, artW: Math.round(b.width), artH: Math.round(b.height), worstOverflowPx: Math.round(worst * 10) / 10, clippedText: clipped, y: Math.round(b.top + window.scrollY), x: Math.round(b.left), cardH: Math.round(card.getBoundingClientRect().height) };
      });
      return { cards: cards.length, columns, count: document.querySelector('[data-result-count]')?.textContent, heroCount: document.querySelector('.catalog-stats dt')?.textContent, art, docH: document.documentElement.scrollHeight };
    })()`);
    const over = await overflow();
    report.push({ route: "/work/", width, overflow: over, ...data });
    assert.equal(data.cards, 15, `catalog @${width}: 15 cards`);
    assert.equal(data.columns, expectedColumns[width], `catalog @${width}: columns`);
    assert.equal(over, 0, `catalog @${width}: horizontal overflow`);
    assert.equal(data.count, "15 builds", `catalog @${width}: result count`);
    for (const a of data.art) {
      assert.ok(!a.missing && !a.noShell, `catalog @${width}: ${a.id} artwork shell missing`);
      assert.ok(a.worstOverflowPx <= 0.5, `catalog @${width}: ${a.id} artwork escapes its frame by ${a.worstOverflowPx}px`);
      assert.equal(a.clippedText, 0, `catalog @${width}: ${a.id} artwork text is clipped`);
    }
    if (width === 390 || width === 1440) {
      // Screenshot the region containing the new cards.
      const first = data.art[0];
      const last = data.art[data.art.length - 1];
      const y = Math.max(0, first.y - 24);
      const h = Math.min(4200, last.y + last.cardH + 40 - y);
      await send("Emulation.setDeviceMetricsOverride", { width, height: Math.max(900, h), deviceScaleFactor: width < 700 ? 2 : 1, mobile: width < 700 });
      await evaluate(`window.scrollTo(0, ${y})`);
      await settle();
      await shot(`catalog-new-cards-${width}.png`);
      await viewport(width, width < 700 ? 844 : 1000);
    }
  }

  // Filters + search at desktop
  await viewport(1440, 1000);
  await go("/work/");
  const filterCounts = await evaluate(`(async () => {
    const out = {};
    for (const f of ['skill', 'guide', 'system', 'plugin', 'app', 'all']) {
      document.querySelector('[data-filter="' + f + '"]').click();
      await new Promise((r) => setTimeout(r, 120));
      out[f] = [...document.querySelectorAll('.catalog-rack .catalog-card')].filter((c) => !c.hidden && c.offsetParent !== null).length;
    }
    const input = document.querySelector('[data-catalog-search]');
    input.value = 'rollback'; input.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 150));
    out.searchRollback = [...document.querySelectorAll('.catalog-rack .catalog-card')].filter((c) => !c.hidden && c.offsetParent !== null).map((c) => c.dataset.entryId);
    return out;
  })()`);
  report.push({ route: "/work/ filters", ...filterCounts });
  assert.deepEqual({ skill: filterCounts.skill, guide: filterCounts.guide, system: filterCounts.system, plugin: filterCounts.plugin, app: filterCounts.app, all: filterCounts.all }, { skill: 4, guide: 2, system: 5, plugin: 1, app: 3, all: 15 }, "catalog filter counts");
  assert.ok(filterCounts.searchRollback.includes("gateway-watchdog"), "search finds Gateway Watchdog");

  // Casefiles via deep link at mobile + desktop
  for (const width of [390, 1440]) {
    await viewport(width, width < 700 ? 844 : 1000);
    for (const id of NEW_IDS) {
      await go(`/work/#${id}`);
      const cf = await evaluate(`(() => {
        const d = document.querySelector('dialog.catalog-casefile');
        if (!d || !d.open) return { open: false };
        const shell = d.querySelector('${SHELLS[id]}');
        const box = d.querySelector('.signal-art');
        const b = box.getBoundingClientRect();
        let worst = 0;
        shell && shell.querySelectorAll('*').forEach((el) => { const r = el.getBoundingClientRect(); if (!r.width) return; worst = Math.max(worst, b.left - r.left, r.right - b.right, b.top - r.top, r.bottom - b.bottom); });
        const text = d.innerText;
        return { open: true, hasShell: !!shell, worst: Math.round(worst * 10) / 10, title: d.querySelector('h2')?.textContent, steps: d.querySelectorAll('[data-casefile-story] li, [data-casefile-story] .scenario-step').length, details: d.querySelectorAll('details').length, hasBoundary: /boundary|Honest/i.test(text), links: [...d.querySelectorAll('a[href^="https://github.com"]')].map((a) => a.href), guideVisible: !!d.querySelector('[data-casefile-guide]:not([hidden])'), dialogOverflow: d.scrollWidth - d.clientWidth };
      })()`);
      report.push({ route: `/work/#${id}`, width, ...cf, overflow: await overflow() });
      assert.ok(cf.open, `${id} @${width}: casefile opens from deep link`);
      assert.ok(cf.hasShell, `${id} @${width}: casefile artwork`);
      assert.ok(cf.worst <= 0.5, `${id} @${width}: casefile artwork escapes frame by ${cf.worst}px`);
      assert.ok(cf.links.length >= 1, `${id} @${width}: source link`);
      assert.ok(cf.dialogOverflow <= 1, `${id} @${width}: casefile horizontal overflow`);
      await shot(`casefile-${id}-${width}.png`);
    }
  }

  // ---- Navigation on every inner page
  for (const path of ["/work/", "/setup/", "/contributions/", "/ops/", "/sms/"]) {
    await viewport(1440, 1000);
    await go(path);
    const wideNav = await evaluate(`[...document.querySelectorAll('.nav-links a')].filter((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= 80; }).map((a) => a.textContent.trim())`);
    report.push({ route: `${path} nav`, width: 1440, links: wideNav });
    assert.deepEqual(wideNav, ["Home", "Catalog", "Setup", "SMS", "Contributions", "Ops"], `${path}: the menu must be visible on a wide screen`);
    await viewport(390, 844);
    await go(path);
    const phoneNav = await evaluate(`(async () => {
      const visible = () => [...document.querySelectorAll('.nav-links a')].filter((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).length;
      const closed = visible();
      document.querySelector('.nav-menu > summary').click();
      await new Promise((r) => setTimeout(r, 80));
      return { closed, opened: visible() };
    })()`);
    assert.equal(phoneNav.closed, 0, `${path}: the phone menu starts closed`);
    assert.equal(phoneNav.opened, 6, `${path}: the phone menu opens with every link`);
  }

  // ---- Setup
  for (const width of [320, 390, 768, 1440]) {
    await viewport(width, width < 700 ? 844 : 1000);
    await go("/setup/");
    const s = await evaluate(`(() => {
      const entries = [...document.querySelectorAll('[data-entry]')];
      const total = Number(document.querySelector('[data-setup-count]').dataset.total);
      const first = entries[0].getBoundingClientRect();
      const clipped = entries.filter((e) => { const sum = e.querySelector('summary'); return sum.scrollWidth > sum.clientWidth + 1; }).length;
      return { entries: entries.length, total, firstBottom: Math.round(first.bottom), viewport: innerHeight, clipped,
        tools: getComputedStyle(document.querySelector('.setup-tools')).display, areas: document.querySelectorAll('[data-area]').length,
        navCurrent: !!document.querySelector('.nav-links a[href="/setup/"][aria-current="page"]'), docH: document.documentElement.scrollHeight };
    })()`);
    const over = await overflow();
    report.push({ route: "/setup/", width, overflow: over, ...s });
    assert.equal(s.entries, s.total, `setup @${width}: every entry in the data is on the page`);
    assert.ok(s.entries >= 40, `setup @${width}: breadth`);
    assert.equal(s.areas, 6, `setup @${width}: six areas`);
    assert.equal(over, 0, `setup @${width}: horizontal overflow`);
    assert.equal(s.clipped, 0, `setup @${width}: a summary row is clipped`);
    assert.notEqual(s.tools, "none", `setup @${width}: search tools appear when scripts run`);
    assert.ok(s.navCurrent, `setup @${width}: navigation marks Setup as current`);
    if (width === 390 || width === 1440) await shot(`setup-top-${width}.png`);
    if (width === 390) assert.ok(s.firstBottom <= s.viewport, `setup @390: the first entry must be fully visible on the first screen (bottom ${s.firstBottom} of ${s.viewport})`);
  }

  await viewport(390, 844);
  await go("/setup/");
  const setupBehaviour = await evaluate(`(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const search = document.querySelector('[data-setup-search]');
    const vis = () => [...document.querySelectorAll('[data-entry]')].filter((e) => !e.hidden).map((e) => e.id);
    const q = async (v) => { search.value = v; search.dispatchEvent(new Event('input', { bubbles: true })); await wait(60); return vis(); };
    const out = {};
    out.voice = await q('voice'); out.ignore = await q('/ignore'); out.multi = await q('claude week');
    out.none = await q('zzzz-nothing'); out.emptyShown = !document.querySelector('[data-setup-empty]').hidden; out.url = location.search;
    await q('');
    const toggle = document.querySelector('[data-setup-installable]');
    toggle.click(); await wait(60);
    out.installable = vis().length; out.installableExpected = document.querySelectorAll('[data-entry][data-installable="true"]').length;
    out.count = document.querySelector('[data-setup-count]').textContent;
    location.hash = '#ignore'; await wait(250);
    const target = document.getElementById('ignore'); const rect = target.getBoundingClientRect();
    out.reveal = { open: target.open, hidden: target.hidden, top: Math.round(rect.top), filterCleared: !toggle.checked };
    out.promptLength = target.querySelector('[data-prompt]').textContent.length;
    out.buttons = target.querySelectorAll('[data-copy-prompt], [data-copy-link]').length;
    out.entryOverflow = target.scrollWidth - target.clientWidth;
    return out;
  })()`);
  report.push({ route: "/setup/ behaviour", ...setupBehaviour });
  assert.ok(setupBehaviour.voice.includes("clawpilot") && setupBehaviour.voice.includes("ursula"), "setup: searching voice finds ClawPilot and /ursula");
  assert.deepEqual(setupBehaviour.ignore, ["ignore"], "setup: searching /ignore finds exactly that command");
  assert.ok(setupBehaviour.multi.includes("anthrometer"), "setup: multi-word search matches across fields");
  assert.equal(setupBehaviour.none.length, 0); assert.ok(setupBehaviour.emptyShown, "setup: empty state");
  assert.match(setupBehaviour.url, /q=zzzz-nothing/, "setup: search state is shareable in the URL");
  assert.equal(setupBehaviour.installable, setupBehaviour.installableExpected, "setup: installable filter");
  assert.ok(setupBehaviour.reveal.open && !setupBehaviour.reveal.hidden && setupBehaviour.reveal.filterCleared, "setup: a linked entry is revealed even when a filter hid it");
  assert.ok(setupBehaviour.reveal.top >= 60 && setupBehaviour.reveal.top <= 200, `setup: a linked entry lands below the fixed header (top ${setupBehaviour.reveal.top})`);
  assert.ok(setupBehaviour.promptLength >= 60 && setupBehaviour.buttons === 2, "setup: every entry offers a prompt and copy controls");
  assert.ok(setupBehaviour.entryOverflow <= 1, "setup: an open entry fits its column");
  await shot("setup-open-ignore-390.png");

  for (const width of [390, 1440]) {
    await viewport(width, width < 700 ? 844 : 1000);
    await go("/setup/#clawloop");
    const deep = await evaluate(`(() => { const e = document.getElementById('clawloop'); const r = e.getBoundingClientRect(); return { open: e.open, top: Math.round(r.top), links: [...e.querySelectorAll('.take-actions a')].map((a) => a.getAttribute('href')) }; })()`);
    report.push({ route: "/setup/#clawloop", width, ...deep, overflow: await overflow() });
    assert.ok(deep.open && deep.top >= 60 && deep.top <= 200, `setup @${width}: deep link opens its entry in view`);
    await shot(`setup-open-clawloop-${width}.png`);
  }

  await viewport(1440, 1000);
  await go("/setup/#aid");
  const handoff = await evaluate(`[...document.querySelectorAll('#aid .take-actions a')].map((a) => a.getAttribute('href'))`);
  assert.ok(handoff.includes("/work/#active-initiative-docs") && handoff.includes("https://github.com/clawSean/active-initiative-docs"), "setup: Catalog builds link to their full story and source");

  // ---- Contributions
  for (const width of [320, 390, 1440]) {
    await viewport(width, width < 700 ? 844 : 1000);
    await go("/contributions/");
    const c = await evaluate(`(async () => {
      const cards = [...document.querySelectorAll('.contrib-card')];
      const stats = [...document.querySelectorAll('.contrib-stat strong')].map((s) => s.textContent);
      const search = document.querySelector('#contrib-search');
      const vis = () => cards.filter((x) => !x.hidden).length;
      const h1 = document.querySelector('.page-hero h1'); let h1BrokenWords = 0;
      const h1Walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
      for (let node = h1Walker.nextNode(); node; node = h1Walker.nextNode()) { for (const m of node.textContent.matchAll(/\\S+/g)) { const r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length); if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) h1BrokenWords += 1; } }
      const out = { h1BrokenWords, h1Overflow: h1.scrollWidth - h1.clientWidth, cards: cards.length, landed: cards.filter((x) => !x.classList.contains('credited')).length, credited: cards.filter((x) => x.classList.contains('credited')).length, releases: document.querySelectorAll('[data-release-list] li a').length, stats, shown: document.querySelector('[data-contrib-count]').textContent };
      const q = async (v) => { search.value = v; search.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 60)); return vis(); };
      out.a2a = await q('A2A'); out.creditHeadingHiddenOnA2A = document.querySelector('[data-credit-heading]').hidden; out.discord = await q('Discord'); out.voiceMemo = await q('voice memo'); out.peekaboo = await q('peekaboo'); out.none = await q('zzzz-nothing'); out.emptyShown = !document.querySelector('[data-contrib-empty]').hidden; await q('');
      document.querySelector('.contrib-filter[data-filter="tooling"]').click(); await new Promise((r) => setTimeout(r, 60)); out.tooling = vis();
      document.querySelector('.contrib-filter[data-filter="credited-assist"]').click(); await new Promise((r) => setTimeout(r, 60)); out.creditedFilter = vis(); out.creditHeadingShownOnFilter = !document.querySelector('[data-credit-heading]').hidden;
      document.querySelector('.contrib-filter[data-filter="all"]').click(); await new Promise((r) => setTimeout(r, 60)); out.all = vis();
      out.releaseOverflow = [...document.querySelectorAll('[data-release-list] a')].filter((a) => a.scrollWidth > a.clientWidth + 1).length;
      return out;
    })()`);
    const over = await overflow();
    report.push({ route: "/contributions/", width, overflow: over, ...c });
    assert.equal(c.cards, 42, `contributions @${width}: 42 cards`);
    assert.ok(c.h1BrokenWords === 0 && c.h1Overflow <= 1, `contributions @${width}: headline must not break mid-word (${c.h1BrokenWords} split)`);
    assert.equal(c.landed, 35, `contributions @${width}: 35 landed`);
    assert.equal(c.credited, 7, `contributions @${width}: 7 credited assists`);
    assert.equal(c.releases, 12, `contributions @${width}: 12 release rows`);
    assert.equal(c.creditedFilter, 7, `contributions @${width}: credited filter`);
    assert.ok(c.creditHeadingHiddenOnA2A && c.creditHeadingShownOnFilter, `contributions @${width}: credited heading follows its cards`);
    assert.equal(c.releaseOverflow, 0, `contributions @${width}: release rows fit`);
    assert.deepEqual(c.stats, ["35", "25", "7", "12"], `contributions @${width}: stats`);
    assert.equal(c.a2a, 2); assert.equal(c.discord, 1); assert.equal(c.voiceMemo, 1); assert.equal(c.peekaboo, 1); assert.equal(c.none, 0); assert.ok(c.emptyShown); assert.equal(c.all, 42);
    assert.equal(over, 0, `contributions @${width}: overflow`);
    if (width === 390 || width === 1440) { await evaluate(`document.querySelector('#credited').scrollIntoView({ behavior: 'instant' })`); await settle(); await shot(`contributions-credited-${width}.png`); await evaluate(`document.querySelector('#release-notes').scrollIntoView({ behavior: 'instant' })`); await settle(); await shot(`contributions-releases-${width}.png`); await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`); await settle(); await shot(`contributions-top-${width}.png`); }
  }

  // ---- Homepage count
  await viewport(1440, 1000);
  await go("/");
  const home = await evaluate(`({ has35: document.body.textContent.includes('See 35 landed contributions'), hasOld: document.body.textContent.includes('34 landed') })`);
  report.push({ route: "/", ...home, overflow: await overflow() });
  const routes = await evaluate(`document.querySelectorAll('.route-grid a').length`);
  assert.equal(routes, 5, "homepage offers five routes including The Setup");
  await viewport(390, 844);
  await go("/");
  assert.equal(await overflow(), 0, "homepage @390: horizontal overflow");
  await evaluate(`document.querySelector('.route-grid').scrollIntoView({ behavior: 'instant', block: 'center' })`);
  await settle();
  await shot("home-routes-390.png");
  assert.ok(home.has35 && !home.hasOld, "homepage count synchronized");

  report.push({ exceptions, consoleErrors, badResponses });
  assert.deepEqual(exceptions, [], "no page exceptions");
  assert.deepEqual(consoleErrors, [], "no console errors");
  assert.deepEqual(badResponses, [], "no failed responses");
  console.log(JSON.stringify(report, null, 1));
  console.log(`PROOF PASS — screenshots in ${proofDir}`);
} catch (error) {
  console.log(JSON.stringify(report, null, 1));
  console.error("PROOF FAIL:", error.message);
  process.exitCode = 1;
} finally {
  try { socket?.close(); } catch {}
  try { await fetch(`http://127.0.0.1:${freePort}/json/version`).then((r) => r.json()).then(async (v) => { const s = new WebSocket(v.webSocketDebuggerUrl); await new Promise((res) => { s.addEventListener("open", () => { s.send(JSON.stringify({ id: 1, method: "Browser.close" })); setTimeout(res, 400); }); s.addEventListener("error", res); }); }); } catch {}
  try { process.kill(-browser.pid, "SIGKILL"); } catch {}
  await new Promise((r) => setTimeout(r, 300));
  try { rmSync(profileDir, { recursive: true, force: true }); } catch {}
  clearTimeout(hardStop);
}
