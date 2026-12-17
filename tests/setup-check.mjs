// Static contract for /setup/: schema, voice, privacy, links, navigation, and build sync.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { areas, entries, statuses, promptFor } from "../setup/setup-data.mjs";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const [html, catalogSource, home, work, contributions, ops, sms] = await Promise.all([
  read("setup/index.html"), read("work/catalog-data.js"), read("index.html"), read("work/index.html"),
  read("contributions/index.html"), read("ops/index.html"), read("sms/index.html")
]);

// The generated page must match the data.
execFileSync(process.execPath, [fileURLToPath(new URL("../tools/build-setup.mjs", import.meta.url)), "--check"], { stdio: "pipe" });

const catalogContext = { window: {} };
vm.runInNewContext(catalogSource, catalogContext);
const catalogIds = new Set(catalogContext.window.SEAN_CATALOG.map((entry) => entry.id));

const areaIds = new Set(areas.map((area) => area.id));
const forms = new Set(["command", "system", "workflow", "skill", "integration", "practice"]);
const allowedHosts = new Set(["github.com", "chat.jpop.cloud", "media.jpop.cloud", "inboxisland.jpop.cloud"]);
const ids = new Set();

// Voice: the habits that make copy read as generated. Extend this list when a new one shows up.
const bannedWords = /\b(seamless(ly)?|robust|leverag\w*|empower\w*|unlock\w*|effortless(ly)?|cutting-edge|game-chang\w*|supercharg\w*|boundar(y|ies)|bounded|canonical|fail-closed|deterministic|explicit(ly)?|durable|actually|honest(ly)?|deliberate(ly)?|posture|harness the|delve|tapestry)\b/i;
const bannedShapes = [/—/, /\bnot (just|only|merely)\b/i, /\bisn['’]t just\b/i, /\bmore than just\b/i, /\bwithout (the|any) (hassle|fuss|friction)\b/i];
const privacy = /(\/Users\/|\.ts\.net|\b100\.\d{1,3}\.\d{1,3}\.\d{1,3}\b|op:\/\/|@edge\.app|BEGIN [A-Z ]*PRIVATE KEY|telegram:-?\d{6,}|\+1\s?\d{3}[\s-]?\d{3}[\s-]?\d{4})/;

const checkVoice = (text, where) => {
  assert.doesNotMatch(text, bannedWords, `${where}: uses a banned word`);
  for (const shape of bannedShapes) assert.doesNotMatch(text, shape, `${where}: uses a banned construction (${shape})`);
};
const checkHref = (href, where) => {
  if (href.startsWith("/")) return assert.match(href, /^\/(work|sms|contributions|ops|setup)\//, `${where}: unknown site path ${href}`);
  const url = new URL(href);
  assert.equal(url.protocol, "https:", `${where}: links must be https`);
  assert.ok(allowedHosts.has(url.hostname), `${where}: ${url.hostname} is not an approved public host`);
};

assert.ok(entries.length >= 40, "the setup should show real breadth");
for (const area of areas) {
  checkVoice(area.blurb, `area ${area.id}`);
  assert.ok(entries.some((entry) => entry.area === area.id), `area ${area.id} has no entries`);
}

for (const entry of entries) {
  const where = `entry ${entry.id}`;
  assert.match(entry.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${where}: id must be kebab-case`);
  assert.ok(!ids.has(entry.id) && !areaIds.has(entry.id), `${where}: duplicate id`);
  ids.add(entry.id);
  assert.ok(areaIds.has(entry.area), `${where}: unknown area`);
  assert.ok(forms.has(entry.form), `${where}: unknown form`);
  assert.ok(entry.status in statuses, `${where}: unknown status`);
  assert.ok(entry.name && entry.line, `${where}: name and one-line summary are required`);
  assert.ok(entry.line.length <= 110, `${where}: the one-liner is ${entry.line.length} characters; keep it to 110`);
  assert.ok(entry.body.length >= 1 && entry.body.length <= 3, `${where}: one to three short paragraphs`);
  const words = entry.body.join(" ").split(/\s+/).length;
  assert.ok(words <= (entry.form === "command" ? 70 : 95), `${where}: ${words} words is too long for a ${entry.form}`);
  if (entry.form === "command") assert.ok(entry.name.startsWith("/"), `${where}: commands are named by their slash command`);
  const prompt = promptFor(entry);
  assert.ok(entry.source || entry.prompt, `${where}: needs a public source or a hand-written prompt`);
  assert.ok(prompt.length >= 60 && prompt.length <= 520, `${where}: prompt length ${prompt.length}`);
  for (const text of [entry.line, ...entry.body, prompt, entry.example?.you || "", entry.example?.me || ""]) {
    checkVoice(text, where);
    assert.doesNotMatch(text, privacy, `${where}: contains something private`);
  }
  if (entry.source) {
    checkHref(entry.source, where);
    assert.match(entry.source, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/, `${where}: source must be a repository URL`);
  }
  if (entry.catalogId) assert.ok(catalogIds.has(entry.catalogId), `${where}: catalogId ${entry.catalogId} is not in the Catalog`);
  for (const link of entry.links || []) {
    assert.ok(link.label, `${where}: links need labels`);
    checkHref(link.href, where);
  }
  assert.equal((html.match(new RegExp(`<details class="setup-entry" id="${entry.id}"`, "g")) || []).length, 1, `${where}: must render exactly once`);
}

// Every Catalog build should also be findable from the Setup page.
for (const id of catalogIds) assert.ok(entries.some((entry) => entry.catalogId === id), `Catalog entry ${id} is missing from the Setup page`);

assert.doesNotMatch(html, privacy, "the built page contains something private");
assert.match(html, /data-total="\d+"/, "the count is generated from data");
assert.doesNotMatch(html, /<script[^>]+src="https?:/, "no third-party scripts");
for (const [name, source] of [["home", home], ["catalog", work], ["contributions", contributions], ["ops", ops], ["sms", sms], ["setup", html]]) {
  assert.match(source, /href="\/setup\/"/, `${name}: navigation must link to /setup/`);
}
assert.match(home, /<strong>The Setup<\/strong>/, "homepage routes include The Setup");

console.log(`Setup checks: PASS (${entries.length} entries, ${entries.filter((entry) => entry.source).length} with public source)`);
