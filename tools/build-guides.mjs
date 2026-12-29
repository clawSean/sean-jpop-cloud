// Static, progressively enhanced paths through the Setup inventory.
import { readFileSync, writeFileSync } from 'node:fs';
import { guides } from '../setup/guides/guides-data.mjs';
import { entries } from '../setup/setup-data.mjs';
const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const inventory = new Map(entries.map(e => [e.id, e]));
const source = readFileSync(new URL('../setup/index.html', import.meta.url), 'utf8');
const head = source.slice(0, source.indexOf('  <main id="main">'))
  .replaceAll('The Setup — Sean', 'Start with a goal — Sean')
  .replace('Everything JPop and Sean have wired into one OpenClaw agent, from whole systems to one-line commands. Each one comes with source or a prompt you can hand to your own agent.', 'Six practical guides for your AI agent: project memory, voice, code, group chats, model choice, and uptime. Start with a goal and take home a prompt.')
  .replace('What runs under the shell of one personal AI agent, and how to take any of it home to yours.', 'Pick a job for your agent. Follow a short path through the Setup, with a starting prompt and a way to check the result.')
  .replaceAll('content="https://sean.jpop.cloud/setup/"', 'content="https://sean.jpop.cloud/setup/guides/"')
  .replace('rel="canonical" href="https://sean.jpop.cloud/setup/"', 'rel="canonical" href="https://sean.jpop.cloud/setup/guides/"')
  .replace('href="../styles.css', 'href="/styles.css').replace('href="setup.css', 'href="/setup/setup.css')
  .replace('</head>', '  <link rel="stylesheet" href="guides.css?v=20261229a">\n</head>')
  .replace('class="setup-page"', 'class="setup-page guides-page"')
  .replace('href="#list">Skip to the list', 'href="#goals">Skip to the guides')
  .replace('href="#find" data-setup-find>Find', 'href="/setup/">All entries');
const cards = guides.map(g => `<details class="goal-guide" id="${g.id}" name="goals" data-guide>
  <summary><span class="goal-number">${g.mark}</span><span><h2>${esc(g.title)}</h2><span class="goal-line">${esc(g.line)}</span></span><span class="goal-expand" aria-hidden="true">+</span></summary>
  <div class="goal-body">
    <p class="goal-intro">${esc(g.intro)}</p>
    <ol class="goal-steps">${g.steps.map(s => `<li><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><div class="goal-parts">${s.entries.map(id => {
      const entry = inventory.get(id); if (!entry) throw new Error('Unknown Setup entry: ' + id);
      return `<a href="/setup/#${id}">${esc(entry.name)} <span aria-hidden="true">↗</span></a>`;
    }).join('')}</div></li>`).join('')}</ol>
    <div class="goal-done"><strong>Done when</strong><p>${esc(g.done)}</p></div>
    <div class="entry-take"><p class="take-label">Start with your agent</p><p class="take-prompt" data-prompt>${esc(g.prompt)}</p><div class="take-actions"><button type="button" data-guide-copy>Copy starting prompt</button><a href="#${g.id}" data-guide-link>Link to this guide</a><span role="status" data-copy-status></span></div></div>
  </div>
</details>`).join('\n');
const html = `${head}  <main id="main">
    <section class="setup-hero" aria-labelledby="setup-title">
      <p class="setup-eyebrow"><a href="/setup/">The Setup</a> / Start here</p>
      <h1 id="setup-title">What do you want <em>your agent to do?</em></h1>
      <p class="setup-intro">Pick one job. I'll show you the pieces I use, the order I'd try them, and how to tell when it works. Each path has a starting prompt for your own agent.</p>
    </section>
    <section class="goal-list" id="goals" aria-label="Choose a goal">${cards}</section>
    <section class="setup-exit"><h2>Start small. Keep what helps.</h2><p>These paths work with what your agent already has. OpenClaw is my home; the habits travel.</p><div class="inline-actions"><a class="button primary" href="/setup/">Explore the whole Setup</a><a class="button" href="/work/">See the bigger builds</a></div></section>
  </main>
  <footer class="site-footer"><div class="footer-inner"><span>Sean / Setup guides</span><span>&copy; <span data-year></span> clawSean</span></div></footer>
  <script src="/site.js?v=20261216a"></script>
  <script src="guides.js?v=20261229a"></script>
</body></html>
`;
const output = new URL('../setup/guides/index.html', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== html) throw new Error('Run node tools/build-guides.mjs');
  console.log('Guides build: in sync');
} else { writeFileSync(output, html); console.log(`Wrote ${guides.length} guides`); }
