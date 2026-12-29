import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import { guides } from '../setup/guides/guides-data.mjs';
import { entries } from '../setup/setup-data.mjs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
execFileSync(process.execPath, [new URL('../tools/build-guides.mjs', import.meta.url).pathname, '--check']);
const html = read('setup/guides/index.html');
const setupIds = new Set(entries.map(e => e.id));
assert.equal(guides.length, 6);
assert.equal(new Set(guides.map(g => g.id)).size, 6);
const banned = /\b(seamless(ly)?|robust|leverag\w*|empower\w*|unlock\w*|effortless(ly)?|cutting-edge|game-chang\w*|supercharg\w*|canonical|fail-closed|deterministic|explicit(ly)?|durable|actually|honest(ly)?|deliberate(ly)?|posture|delve|tapestry)\b|—|\bnot (just|only|merely)\b/i;
const privateText = /\/Users\/|\.ts\.net|\b100\.\d{1,3}\.\d{1,3}\.\d{1,3}\b|op:\/\/|@edge\.app|BEGIN [A-Z ]*PRIVATE KEY|telegram:-?\d{6,}/;
const prose = value => typeof value === 'string' ? [value] : Array.isArray(value) ? value.flatMap(prose) : value && typeof value === 'object' ? Object.values(value).flatMap(prose) : [];
for (const g of guides) {
  assert.match(g.id, /^[a-z]+(?:-[a-z]+)*$/);
  assert.equal(g.steps.length, 3);
  assert.ok(g.done.length > 40);
  assert.ok(g.prompt.length > 150 && g.prompt.length < 650);
  for (const s of g.steps) for (const id of s.entries) assert.ok(setupIds.has(id), `${g.id}: unknown entry ${id}`);
  for (const text of prose(g)) { assert.doesNotMatch(text, banned); assert.doesNotMatch(text, privateText); }
  assert.equal((html.match(new RegExp(`id="${g.id}"`, 'g')) || []).length, 1);
}
assert.equal((html.match(/data-guide-copy/g) || []).length, 6);
assert.match(html, /rel="canonical" href="https:\/\/sean.jpop.cloud\/setup\/guides\/"/);
assert.match(read('setup/index.html'), /href="\/setup\/guides\/"/);
assert.match(read('work/index.html'), /href="\/setup\/guides\/"/);
assert.doesNotMatch(html, privateText);
const ctx = {window:{}}; vm.runInNewContext(read('work/catalog-data.js'), ctx);
const catalog = ctx.window.SEAN_CATALOG;
assert.deepEqual(Array.from(catalog.filter(e=>e.featured), e=>e.id), ['claw-machine','lobster-chat','clawgauge']);
for (const e of catalog) {
  for (const text of prose([e.lead,e.teaser,e.summary,e.why,e.story,e.guide])) {
    assert.doesNotMatch(text, banned, e.id + ': voice');
    assert.doesNotMatch(text, privateText, e.id + ': privacy');
  }
  assert.ok(e.story.labels?.length === 3);
  assert.ok(prose(e.story).join(' ').split(/\s+/).length < 330, e.id + ': keep it short');
}
console.log('Guides and Catalog voice: PASS (6 paths, 15 rewrites, unchanged featured selection)');
