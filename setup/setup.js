// The Setup: search, the "installable" filter, deep links, and copy buttons.
// The page is complete without this file; it only adds finding and copying.
(() => {
  const search = document.querySelector("[data-setup-search]");
  const toggle = document.querySelector("[data-setup-installable]");
  const count = document.querySelector("[data-setup-count]");
  const empty = document.querySelector("[data-setup-empty]");
  const entries = [...document.querySelectorAll("[data-entry]")];
  const areas = [...document.querySelectorAll("[data-area]")];
  if (!search || !toggle || !count || !empty || !entries.length) return;

  document.documentElement.classList.add("js");
  const total = entries.length;
  const restingCount = `${total} things`;

  const apply = ({ syncUrl = true } = {}) => {
    const query = search.value.trim();
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    const only = toggle.checked;
    let shown = 0;

    for (const entry of entries) {
      const haystack = entry.dataset.search;
      const visible = (!only || entry.dataset.installable === "true") && tokens.every((token) => haystack.includes(token));
      entry.hidden = !visible;
      if (visible) shown += 1;
    }

    for (const area of areas) {
      const visible = area.querySelectorAll("[data-entry]:not([hidden])").length;
      area.hidden = visible === 0;
      const badge = document.querySelector(`[data-area-count="${area.id}"]`);
      if (badge) {
        badge.textContent = String(visible);
        badge.closest("a").classList.toggle("is-empty", visible === 0);
      }
    }

    empty.hidden = shown !== 0;
    count.textContent = tokens.length || only ? `${shown} of ${total}` : restingCount;

    if (syncUrl) {
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      if (only) params.set("take", "1");
      const qs = params.toString();
      history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
    }
  };

  const reset = () => {
    search.value = "";
    toggle.checked = false;
    apply();
  };

  const reveal = (id) => {
    const entry = id ? document.getElementById(id) : null;
    if (!entry || !entry.matches("[data-entry]")) return false;
    if (entry.hidden) reset();
    entry.open = true;
    entry.scrollIntoView({ behavior: "instant", block: "start" });
    entry.classList.add("is-arrived");
    setTimeout(() => entry.classList.remove("is-arrived"), 1800);
    return true;
  };

  const hashId = () => {
    try { return decodeURIComponent(location.hash.slice(1)); } catch { return ""; }
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      area.remove();
      return ok;
    }
  };

  search.addEventListener("input", () => apply());
  toggle.addEventListener("change", () => apply());
  document.querySelector("[data-setup-reset]")?.addEventListener("click", () => {
    reset();
    search.focus();
  });

  document.querySelector("[data-setup-find]")?.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#find").scrollIntoView({ behavior: "instant", block: "start" });
    search.focus({ preventScroll: true });
  });

  for (const entry of entries) {
    entry.addEventListener("toggle", () => {
      const base = `${location.pathname}${location.search}`;
      if (entry.open) history.replaceState(null, "", `${base}#${entry.id}`);
      else if (location.hash === `#${entry.id}`) history.replaceState(null, "", base);
    });
  }

  document.addEventListener("click", async (event) => {
    const promptButton = event.target.closest("[data-copy-prompt]");
    const linkButton = event.target.closest("[data-copy-link]");
    const button = promptButton || linkButton;
    if (!button) return;
    const entry = button.closest("[data-entry]");
    const text = promptButton
      ? entry.querySelector("[data-prompt]").textContent
      : `${location.origin}${location.pathname}#${entry.id}`;
    if (!button.dataset.label) button.dataset.label = button.textContent;
    const ok = await copyText(text);
    button.textContent = ok ? "Copied" : "Copy it from the text above";
    setTimeout(() => { button.textContent = button.dataset.label; }, 1600);
  });

  const params = new URLSearchParams(location.search);
  if (params.get("q")) search.value = params.get("q");
  if (params.get("take") === "1") toggle.checked = true;
  apply({ syncUrl: false });
  if (location.hash.length > 1) reveal(hashId());
  window.addEventListener("hashchange", () => reveal(hashId()));
})();
