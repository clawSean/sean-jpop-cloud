// Native details work with JS off. JS adds deep-link opening and prompt copying.
(() => {
  const guides = [...document.querySelectorAll('[data-guide]')];
  const reveal = () => {
    let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const guide = guides.find(g => g.id === id);
    if (!guide) return;
    guides.forEach(g => { g.open = g === guide; });
    requestAnimationFrame(() => guide.scrollIntoView({ behavior: 'instant', block: 'start' }));
  };
  guides.forEach(guide => {
    guide.addEventListener('toggle', () => {
      const base = location.pathname + location.search;
      if (guide.open) history.replaceState(null, '', base + '#' + guide.id);
      else if (location.hash === '#' + guide.id) history.replaceState(null, '', base);
    });
    guide.querySelector('[data-guide-copy]').addEventListener('click', async () => {
      const text = guide.querySelector('[data-prompt]').textContent;
      let copied = false;
      try { await navigator.clipboard.writeText(text); copied = true; } catch {
        const input = document.createElement('textarea');
        input.value = text; input.style.position = 'fixed'; input.style.opacity = '0';
        document.body.append(input); input.select();
        try { copied = document.execCommand('copy'); } catch {}
        input.remove(); guide.querySelector('[data-guide-copy]').focus({ preventScroll: true });
      }
      guide.querySelector('[data-copy-status]').textContent = copied ? 'Copied. Take it to your agent.' : 'Select and copy the prompt above.';
    });
  });
  window.addEventListener('hashchange', reveal);
  reveal();
})();
