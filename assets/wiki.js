(() => {
  const input = document.getElementById("wiki-search");
  const results = document.getElementById("search-results");
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }

  if (toggle && nav) {
    toggle.setAttribute("aria-controls", nav.id);
    setMenu(false);
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true" &&
          (!input || !results || results.hidden || (event.target !== input && !results.contains(event.target)))) {
        event.preventDefault();
        setMenu(false);
        toggle.focus();
      }
    });
  }

  if (!input || !results) return;

  function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  const index = (Array.isArray(window.wikiSearch) ? window.wikiSearch : []).flatMap(entry => {
    if (!entry || typeof entry.title !== "string" || typeof entry.url !== "string") return [];
    const url = entry.url.trim();
    if (!url || /^[a-z][a-z\d+.-]*:/i.test(url) || /^[/\\]/.test(url) || url.includes("\\")) return [];
    const title = entry.title.trim();
    const section = String(entry.section || "").trim();
    const text = String(entry.text || "").replace(/\s+/g, " ").trim();
    return [{url, title, section, text, name: normalize(title), heading: normalize(section), body: normalize(text)}];
  });

  function rank(entry, query, words) {
    let score = 0;
    for (const word of words) {
      if (entry.name.includes(word)) score += 5;
      else if (entry.heading.includes(word)) score += 4;
      else if (entry.body.includes(word)) score += 1;
      else return 0;
    }
    if (entry.name === query || entry.heading === query) score += 20;
    if (entry.name.startsWith(query) || entry.heading.startsWith(query)) score += 6;
    if (entry.body.includes(query)) score += 2;
    return score;
  }

  function excerpt(entry, words) {
    const matches = words.map(word => entry.body.indexOf(word)).filter(at => at >= 0);
    let start = matches.length ? Math.max(0, Math.min(...matches) - 34) : 0;
    if (start > 0) {
      const nextSpace = entry.text.indexOf(" ", start);
      if (nextSpace >= 0 && nextSpace - start < 20) start = nextSpace + 1;
    }
    let end = Math.min(start + 138, entry.text.length);
    if (end < entry.text.length) {
      const previousSpace = entry.text.lastIndexOf(" ", end);
      if (previousSpace > end - 20) end = previousSpace;
    }
    return (start ? "…" : "") + entry.text.slice(start, end) + (end < entry.text.length ? "…" : "");
  }

  function line(link, name, value) {
    const span = document.createElement("span");
    span.className = name;
    span.textContent = value;
    link.append(span);
  }

  function render() {
    const query = normalize(input.value.trim().replace(/\s+/g, " "));
    results.replaceChildren();
    results.hidden = !query;
    if (!query) return;
    const words = [...new Set(query.split(" "))];
    const matches = index.map(entry => ({entry, score: rank(entry, query, words)}))
      .filter(match => match.score > 0)
      .sort((first, second) => second.score - first.score);
    const list = document.createElement("ul");
    const shown = new Set();
    for (const {entry} of matches) {
      if (shown.has(entry.url)) continue;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = entry.url;
      line(link, "search-title", entry.title);
      if (entry.section && entry.section !== entry.title) line(link, "search-section", entry.section);
      if (entry.text) line(link, "search-excerpt", excerpt(entry, words));
      item.append(link);
      list.append(item);
      shown.add(entry.url);
      if (shown.size === 7) break;
    }
    if (shown.size) results.append(list);
    else {
      const empty = document.createElement("p");
      empty.setAttribute("role", "status");
      empty.textContent = "No matching pages or sections.";
      results.append(empty);
    }
  }

  input.setAttribute("aria-controls", results.id);
  input.setAttribute("aria-keyshortcuts", "/");
  results.hidden = true;
  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  input.addEventListener("click", () => { if (results.hidden) render(); });
  results.addEventListener("click", event => {
    if (event.target.closest("a")) results.hidden = true;
  });

  function outside(target) {
    return target !== input && !results.contains(target);
  }
  document.addEventListener("pointerdown", event => { if (outside(event.target)) results.hidden = true; });
  document.addEventListener("focusin", event => { if (outside(event.target)) results.hidden = true; });
  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (event.key === "/" && !target.isContentEditable && !target.closest("input, textarea, select, [role='textbox']")) {
      event.preventDefault();
      input.focus();
      input.select();
      return;
    }
    if (outside(target)) return;
    if (event.key === "Escape") {
      event.preventDefault();
      input.focus();
      results.hidden = true;
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (results.hidden) render();
      const links = [...results.querySelectorAll("a")];
      if (!links.length) return;
      event.preventDefault();
      if (target === input) {
        links[event.key === "ArrowDown" ? 0 : links.length - 1].focus();
        return;
      }
      const next = links.indexOf(target) + (event.key === "ArrowDown" ? 1 : -1);
      (links[next] || input).focus();
    } else if (event.key === "Enter" && target === input && !results.hidden) {
      event.preventDefault();
      results.querySelector("a")?.click();
    }
  });
})();

/* Leave the still in place until the reader asks for motion. */
for(const link of document.querySelectorAll('.footage a')){
  const poster=link.querySelector('img'), src=poster.getAttribute('src'), label=link.querySelector('span')
  const toggle=play=>{
    poster.src=play?link.href:src
    label.textContent=play?'■ Stop clip':'▶ Play clip'
    link.setAttribute('aria-label',(play?'Stop ':'Play ')+poster.alt)
  }
  link.addEventListener('click',e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
    e.preventDefault()
    const play=poster.getAttribute('src')===src
    document.dispatchEvent(new Event('aura-stop'))
    toggle(play)
  })
  document.addEventListener('aura-stop',()=>{if(poster.getAttribute('src')!==src)toggle(false)})
  poster.addEventListener('error',()=>{if(poster.getAttribute('src')!==src)toggle(false)})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.dispatchEvent(new Event('aura-stop'))})
