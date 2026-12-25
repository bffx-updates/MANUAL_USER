/* BFMiDi · Manual do Usuário — o motor da página.
   ------------------------------------------------------------------
   Uma página por tópico, com endereço próprio (os mesmos de sempre):
     #                    início
     #<secao>             capítulo (grade de tópicos)
     #<secao>/<card>      tópico
     #<card>              atalho: leva ao tópico
     #novidades[/<versão>] linha do tempo das atualizações

   Conteúdo: js/content.js (MN_CONTENT, MN_HOME, MN_GROUPS). Prints:
   js/snapshots.js (MN_SHOTS). Atualizações: js/releases.js (MN_RELEASES,
   gerado). Hardware: js/hardware.js (MN_HW). */
"use strict";
(function () {
  /* ─────────── Idioma e textos da casca ─────────── */
  const LANGS = { pt: "Português", en: "English", es: "Español" };
  const LOCALE = { pt: "pt-BR", en: "en", es: "es" };
  const UI = {
    manual: { pt: "Manual", en: "Manual", es: "Manual" },
    docTitle: { pt: "Manual do Usuário", en: "User Manual", es: "Manual del Usuario" },
    skip: { pt: "Ir para o conteúdo", en: "Skip to content", es: "Ir al contenido" },
    index: { pt: "Índice", en: "Contents", es: "Índice" },
    openIndex: { pt: "Abrir o índice", en: "Open contents", es: "Abrir el índice" },
    search: { pt: "Buscar no manual", en: "Search the manual", es: "Buscar en el manual" },
    searchPh: { pt: "TAP TEMPO, nome do rig, SysEx…", en: "TAP TEMPO, rig name, SysEx…", es: "TAP TEMPO, nombre del rig, SysEx…" },
    noRes: { pt: "Nada encontrado para", en: "Nothing found for", es: "Nada encontrado para" },
    topics: { pt: "Tópicos", en: "Topics", es: "Temas" },
    items: { pt: "Dentro dos tópicos", en: "Inside the topics", es: "Dentro de los temas" },
    news: { pt: "Novidades", en: "What's new", es: "Novedades" },
    newsLong: { pt: "Linha do tempo das atualizações", en: "Update timeline", es: "Línea de tiempo de las actualizaciones" },
    newsLead: {
      pt: "Tudo o que mudou na controladora, no editor e no USB Host, da versão mais nova para a mais antiga. Cada versão aponta o tópico do manual que explica a novidade.",
      en: "Everything that changed in the controller, the editor and the USB Host, newest first. Each version links to the manual topic that explains it.",
      es: "Todo lo que cambió en la controladora, el editor y el USB Host, de la versión más nueva a la más antigua. Cada versión enlaza el tema del manual que explica la novedad." },
    updateNow: { pt: "Abrir o atualizador online", en: "Open the online updater", es: "Abrir el actualizador en línea" },
    howUpdate: { pt: "Como atualizar", en: "How to update", es: "Cómo actualizar" },
    filter: { pt: "Filtrar: FOCO, Kemper, setlist…", en: "Filter: Kemper, setlist, timer…", es: "Filtrar: Kemper, setlist, timer…" },
    all: { pt: "Todas", en: "All", es: "Todas" },
    versions: { pt: "Versões", en: "Versions", es: "Versiones" },
    current: { pt: "atual", en: "current", es: "actual" },
    inManual: { pt: "No manual:", en: "In the manual:", es: "En el manual:" },
    showItems: { pt: "Ver as {n} mudanças", en: "Show all {n} changes", es: "Ver los {n} cambios" },
    showItem: { pt: "Ver a mudança", en: "Show the change", es: "Ver el cambio" },
    noRel: { pt: "Nenhuma versão com esse texto.", en: "No version matches that text.", es: "Ninguna versión con ese texto." },
    onPage: { pt: "Nesta página", en: "On this page", es: "En esta página" },
    steps: { pt: "Passo a passo", en: "Step by step", es: "Paso a paso" },
    parts: { pt: "O que cada parte faz", en: "What each part does", es: "Qué hace cada parte" },
    examples: { pt: "Exemplos", en: "Examples", es: "Ejemplos" },
    notes: { pt: "Bom saber", en: "Good to know", es: "Bueno saber" },
    see: { pt: "Veja também", en: "See also", es: "Ver también" },
    zoom: { pt: "Ampliar", en: "Enlarge", es: "Ampliar" },
    close: { pt: "Fechar", en: "Close", es: "Cerrar" },
    figHint: { pt: "Toque num número", en: "Tap a number", es: "Toca un número" },
    prev: { pt: "Anterior", en: "Previous", es: "Anterior" },
    next: { pt: "Próximo", en: "Next", es: "Siguiente" },
    updatedIn: { pt: "Atualizado na {v}", en: "Updated in {v}", es: "Actualizado en la {v}" },
    lang: { pt: "Idioma", en: "Language", es: "Idioma" },
    theme: { pt: "Trocar entre tema claro e escuro", en: "Switch light or dark theme", es: "Cambiar entre tema claro y oscuro" },
    version: { pt: "Versão", en: "Version", es: "Versión" },
    footText: { pt: "Manual em texto", en: "Manual as plain text", es: "Manual en texto" },
    footSite: { pt: "Site da BFMiDi", en: "BFMiDi website", es: "Sitio de BFMiDi" },
    footUpd: { pt: "Atualizador online", en: "Online updater", es: "Actualizador en línea" },
    toTop: { pt: "Início do manual", en: "Manual home", es: "Inicio del manual" },
    seeAll: { pt: "Ver todas", en: "See all", es: "Ver todas" },
    chapters: { pt: "Todos os capítulos", en: "All chapters", es: "Todos los capítulos" },
    hwFamily: { pt: "Família", en: "Family", es: "Familia" },
    hwModel: { pt: "Modelo", en: "Model", es: "Modelo" },
    hwTop: { pt: "Vista de cima", en: "Top view", es: "Vista superior" },
    hwRear: { pt: "Vista de trás", en: "Rear view", es: "Vista trasera" },
    hwSw: { pt: "{n} footswitches", en: "{n} footswitches", es: "{n} footswitches" },
    notFound: { pt: "Este tópico mudou de lugar. Escolha um capítulo no índice ou use a busca.", en: "This topic has moved. Pick a chapter or use search.", es: "Este tema cambió de lugar. Elige un capítulo o usa la búsqueda." }
  };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* aba anônima: vale só nesta página */ } }
  };
  let lang = (store.get("mn-lang") || "").toLowerCase();
  if (!LANGS[lang]) {
    const n = (navigator.language || "pt").slice(0, 2).toLowerCase();
    lang = LANGS[n] ? n : (n === "pt" ? "pt" : "en");
  }
  /* L: texto de um mapa {pt,en,es}; sem a língua, cai no português. */
  const L = (m) => (m == null ? "" : typeof m === "string" ? m : (m[lang] || m.pt || ""));
  const u = (k, vars) => { let s = L(UI[k]); for (const v in vars || {}) s = s.replace("{" + v + "}", vars[v]); return s; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const plain = (h) => String(h).replace(/<\/(p|li|div)>/g, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const fold = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;

  /* ─────────── Ícones da casca ─────────── */
  const P = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M4.5 4.5l1.7 1.7M17.8 17.8l1.7 1.7M2 12h2.4M19.6 12H22M4.5 19.5l1.7-1.7M17.8 6.2l1.7-1.7"/>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9s1.2-6.4 3.8-9z"/>',
    chev: '<path d="m9 5 7 7-7 7"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    zoom: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    check: '<path d="m5 13 4 4L19 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    bolt: '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>'
  };
  const ic = (k) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const secIcon = (s) => (MN_ICONS[s.icon] || MN_ICONS.intro).replace("<svg ", '<svg aria-hidden="true" ');

  /* ─────────── Índices ─────────── */
  const S = MN_CONTENT.sections;
  const bySec = new Map(S.map((s) => [s.id, s]));
  const byCard = new Map();
  const order = [];
  S.forEach((s) => s.cards.forEach((c) => { byCard.set(c.id, { s, c }); order.push({ s, c }); }));
  const href = (id) => { const x = byCard.get(id); return x ? `#${x.s.id}/${id}` : bySec.has(id) ? `#${id}` : "#"; };
  let releases = MN_RELEASES.slice();
  const CUR = releases[0].v;
  /* A versão mais nova que mexeu em cada tópico (de releases_links.json). */
  const touched = new Map();
  releases.forEach((r) => r.l.forEach((id) => { if (!touched.has(id)) touched.set(id, r.v); }));
  const recent = new Set(releases.slice(0, 14).map((r) => r.v));

  /* ─────────── Barra do topo e menu ─────────── */
  function paintBar() {
    const dark = root.dataset.theme !== "light";
    $("mnSkip").textContent = u("skip");
    $("mnBar").innerHTML = `
      <button class="mn-btn mn-burger" id="mnBurger" aria-label="${u("openIndex")}" aria-controls="mnSide" aria-expanded="false">${ic("menu")}</button>
      <a class="mn-brand" href="#" aria-label="${u("toTop")}"><img src="img/favicon.svg" alt="" width="34" height="34"><span>BFMiDi <span>${u("manual")}</span></span></a>
      <button class="mn-find" id="mnFind" aria-label="${u("search")}">${ic("search")}<span>${u("search")}</span><kbd aria-hidden="true">/</kbd></button>
      <div class="mn-tools">
        <a class="mn-btn is-ver" href="#novidades" title="${u("newsLong")}">${u("news")} <b>${CUR}</b></a>
        <label class="mn-btn mn-lang" title="${u("lang")}">${ic("globe")}<span aria-hidden="true">${lang.toUpperCase()}</span>
          <select id="mnLang" aria-label="${u("lang")}">${Object.keys(LANGS).map((k) => `<option value="${k}"${k === lang ? " selected" : ""}>${LANGS[k]}</option>`).join("")}</select></label>
        <button class="mn-btn" id="mnTheme" aria-label="${u("theme")}" title="${u("theme")}">${ic(dark ? "sun" : "moon")}</button>
      </div>`;
    $("mnBurger").onclick = () => menu(!root.classList.contains("is-menu"));
    $("mnFind").onclick = () => openPal();
    $("mnTheme").onclick = () => setTheme(dark ? "light" : "dark");
    $("mnLang").onchange = (e) => { lang = e.target.value; store.set("mn-lang", lang); searchIdx = null; paintAll(true); };
  }
  function setTheme(t) {
    root.dataset.theme = t; store.set("mn-theme", t);
    document.querySelector('meta[name="theme-color"]').content = t === "light" ? "#E9EDF3" : "#0E1116";
    document.querySelectorAll("img[data-shot]").forEach((im) => { im.src = shotSrc(im.dataset.shot); });
    paintBar();
    $("mnTheme").focus();
  }
  function menu(on) {
    root.classList.toggle("is-menu", on);
    $("mnBurger").setAttribute("aria-expanded", on);
    if (on) { const a = $("mnSide").querySelector("[aria-current]") || $("mnSide").querySelector("a"); a && a.focus({ preventScroll: true }); if (a) { const b = $("mnSide"); b.scrollTop += a.getBoundingClientRect().top - b.getBoundingClientRect().top - b.clientHeight / 2; } }
  }
  $("mnVeil").onclick = () => menu(false);

  const opened = new Set();
  function groupsOf(s) {
    /* Cards seguidos com o mesmo `group` viram um bloco com título. */
    const out = [];
    s.cards.forEach((c) => {
      const g = c.group ? L(c.group) : "";
      const last = out[out.length - 1];
      if (last && last.g === g) last.cards.push(c); else out.push({ g, cards: [c] });
    });
    return out;
  }
  function paintSide(r) {
    const sec = r.sec && r.sec.id;
    const news = r.page === "news";
    $("mnSide").setAttribute("aria-label", u("index"));
    $("mnSide").innerHTML = `<div class="mn-side-top"><button class="mn-find" data-find>${ic("search")}<span>${u("search")}</span></button><button class="mn-btn" data-close aria-label="${u("close")}">${ic("x")}</button></div>` + MN_GROUPS.map((g) => `<h2>${esc(L(g.title))}</h2><ul>${g.sections.map((id) => {
      const s = bySec.get(id);
      const open = sec === id || opened.has(id);
      /* Capítulo de um tópico só: o link já é o tópico, sem lista embaixo. */
      const solo = s.cards.length === 1;
      const here = sec === id && (!r.card || solo);
      return `<li><div class="mn-sec${sec === id ? " is-on" : ""}${here ? " is-cur" : ""}">
          <a href="#${id}"${here ? ' aria-current="page"' : ""}>${secIcon(s)}${esc(L(s.nav || s.title))}</a>
          ${solo ? "" : `<button data-open="${id}" aria-expanded="${open}" aria-label="${esc(L(s.title))}: ${u("topics")}">${ic("chev")}</button>`}</div>
        ${solo ? "</li>" : `<div class="mn-topics"${open ? "" : " hidden"}>${groupsOf(s).map((b) => (b.g ? `<h3>${esc(b.g)}</h3>` : "") + b.cards.map((c) =>
          `<a href="#${id}/${c.id}"${r.card === c ? ' aria-current="page"' : ""}>${esc(L(c.nav || c.title))}${c.sub ? ` <small>${esc(L(c.sub))}</small>` : ""}</a>`).join("")).join("")}</div></li>`}`;
    }).join("")}</ul>`).join("") + `<h2>${esc(u("versions"))}</h2><ul><li><div class="mn-sec${news ? " is-on is-cur" : ""}">
      <a href="#novidades"${news ? ' aria-current="page"' : ""}>${ic("clock")}${u("news")}</a></div></li></ul>`;
  }
  $("mnSide").addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (e.target.closest("[data-close]")) { menu(false); $("mnBurger").focus(); }
    else if (e.target.closest("[data-find]")) menu(false);
    else if (b) {
      const on = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", on);
      b.closest("li").querySelector(".mn-topics").hidden = !on;
      on ? opened.add(b.dataset.open) : opened.delete(b.dataset.open);
    } else if (e.target.closest("a")) menu(false);
  });

  /* ─────────── Prints ─────────── */
  const shotSrc = (id) => { const d = MN_SHOTS[id]; return root.dataset.theme === "light" && d.light ? d.light : d.img; };
  function marksOf(card, d) {
    const pts = [];
    (card.hot || []).forEach((h) => {
      const r = h.sel && d.hot && d.hot[h.sel];
      if (!r) return;
      let [x, y] = r;
      const at = h.at || "";
      if (at === "c" || at === "t") x += r[2] / 2;
      if (at === "c" || at === "l") y += r[3] / 2;
      if (at === "tr" || at === "br") x += r[2];
      if (at === "bl" || at === "br") y += r[3];
      /* Nunca sai da figura. */
      const px = 16 / d.w, py = 16 / d.h;
      pts.push({ n: h.n, x: Math.min(1 - px, Math.max(px, x)), y: Math.min(1 - py, Math.max(py, y)), label: L(h.label) });
    });
    return pts;
  }
  function pic(card, id, zoom) {
    const d = MN_SHOTS[id];
    const marks = card && card.shot === id ? marksOf(card, d) : [];
    return `<div class="mn-fig-pic" style="width:${d.w}px;max-width:100%;aspect-ratio:${d.w}/${d.h}">
      <img src="${shotSrc(id)}" data-shot="${id}" width="${d.w}" height="${d.h}" alt="${esc(card ? L(card.title) : "")}"${zoom ? "" : ' decoding="async"'}>
      ${marks.map((m) => { const f = (card.fields || [])[m.n - 1]; const t = f ? L(f.name) : m.label;
        return `<button class="mn-mark" data-n="${m.n}" style="left:${(m.x * 100).toFixed(2)}%;top:${(m.y * 100).toFixed(2)}%" title="${esc(plain(t))}" aria-label="${m.n}: ${esc(plain(t))}">${m.n}</button>`; }).join("")}
    </div>`;
  }
  const isTall = (d) => d.w <= 560 && d.kind !== "landscape";
  function figure(card, id) {
    const d = MN_SHOTS[id];
    if (!d) return `<!-- print ausente: ${id} -->`;
    const has = card.shot === id && marksOf(card, d).length > 0;
    return `<figure class="mn-fig ${isTall(d) ? "is-tall" : "is-wide"}${d.kind === "phone" ? " is-phone" : ""}" style="max-width:${d.w + (d.kind === "phone" ? 20 : 2)}px" data-fig="${id}">
      <div class="mn-fig-view"${isTall(d) ? ' tabindex="0" role="group" aria-label="' + esc(L(card.title)) + '"' : ""}>${pic(card, id)}</div>
      <figcaption class="mn-fig-bar"><span>${has ? u("figHint") : ""}</span><button data-zoom="${id}">${ic("zoom")}${u("zoom")}</button></figcaption></figure>`;
  }

  /* ─────────── Páginas ─────────── */
  const crumb = (...parts) => `<nav class="mn-crumb" aria-label="${u("index")}"><a href="#">${u("manual")}</a>${parts.map((p) => `<span aria-hidden="true">/</span>${p}`).join("")}</nav>`;
  const h1 = (t) => `<h1 tabindex="-1">${esc(t)}</h1>`;

  function pageHome() {
    const H = MN_HOME;
    return `<div class="mn-page mn-home">
      <div class="mn-hero"><div>${h1(L(H.title))}<p class="mn-lead">${L(H.lead)}</p>
        <div class="mn-hero-act"><a class="mn-cta is-main" href="${href("pp-passos")}">${esc(L(H.cta))}${ic("arrow")}</a>
</div>
        <button class="mn-ask" data-find>${ic("search")}<span>${u("search")}</span></button>
        <div class="mn-ask-ex">${H.ask.map((x) => `<a href="${href(x.to)}">${esc(L(x.t))}</a>`).join("")}</div></div>
        <div class="mn-hero-pic"><img src="img/hw/8sw-hero.webp" width="1400" height="1004" alt="BFMiDi 8SW+ S3"></div></div>
      <section><h2>${esc(L(H.startTitle))}</h2><ol class="mn-start">${H.start.map((x) => `<li><a href="${href(x.to)}"><b>${esc(L(x.t))}</b><p>${L(x.d)}</p></a></li>`).join("")}</ol></section>
      <section><h2>${esc(L(H.tasksTitle))}</h2><ul class="mn-tasks">${H.tasks.map((x) => `<li><a href="${href(x.to)}">${esc(L(x.t))}${ic("chev")}</a></li>`).join("")}</ul></section>
      <section><h2>${u("chapters")}</h2><div class="mn-chapters">${MN_GROUPS.flatMap((g) => g.sections).map((id) => { const s = bySec.get(id);
        return `<a class="mn-chapter" href="#${id}"><span>${secIcon(s)}</span><span><b>${esc(L(s.title))}</b><p>${L(s.summary)}</p></span></a>`; }).join("")}</div></section>
      <section><div class="mn-home-head"><h2>${u("news")}</h2><a href="#novidades">${u("seeAll")}</a></div>${timeline(releases.slice(0, 3), "", false)}</section>
    </div>`;
  }

  function thumb(s, c) {
    const id = c.thumb || c.shot;
    const d = id && MN_SHOTS[id];
    if (!d) return `<div class="mn-topic-pic is-ico">${secIcon(s)}</div>`;
    return `<div class="mn-topic-pic"><img src="${shotSrc(id)}" data-shot="${id}" alt="" loading="lazy" decoding="async"></div>`;
  }
  function pageSection(s) {
    return `<div class="mn-page">${crumb(`<span>${esc(L(s.title))}</span>`)}${h1(L(s.title))}
      <div class="mn-lead mn-body">${s.intro ? L(s.intro) : `<p>${L(s.summary)}</p>`}</div>
      <div class="mn-cols"><div class="mn-text">${groupsOf(s).map((b) => `<section class="mn-block is-group">${b.g ? `<h2>${esc(b.g)}</h2>` : ""}<div class="mn-grid">${b.cards.map((c) =>
        `<a class="mn-topic" href="#${s.id}/${c.id}">${thumb(s, c)}<div class="mn-topic-txt"><b>${esc(L(c.title))}</b><p>${plain(L(c.purpose))}</p></div></a>`).join("")}</div></section>`).join("")}</div></div>
      ${pager(null, s.cards[0] && { s, c: s.cards[0] })}</div>`;
  }

  function pager(p, n) {
    const a = (x, r) => (x ? `<a href="#${x.s.id}/${x.c.id}" rel="${r ? "next" : "prev"}"${r ? ' class="is-r"' : ""}><small>${u(r ? "next" : "prev")}</small><b>${esc(L(x.c.title))}</b></a>` : "");
    return `<nav class="mn-next" aria-label="${u("prev")} / ${u("next")}">${a(p, false)}${a(n, true)}</nav>`;
  }

  function hardware() {
    return `<div class="mn-hw" id="mnHw"></div>`;
  }
  let hwModel = "BFMIDI-S3 8SW+";
  function paintHw() {
    const el = $("mnHw");
    if (!el) return;
    const cur = MN_HW.models.find((m) => m.id === hwModel);
    const v = MN_HW.views(cur.id, { top: u("hwTop"), rear: u("hwRear") });
    const btn = (id, txt, on) => `<button data-hw="${esc(id)}" aria-pressed="${on}">${esc(txt)}</button>`;
    el.innerHTML = `<div class="mn-hw-pick">
        <div class="mn-segs" role="group" aria-label="${u("hwFamily")}">${MN_HW.families.map((f) => btn(MN_HW.models.find((m) => m.tag === f).id, f.replace("BFMIDI-", "BFMiDi "), f === cur.tag)).join("")}</div>
        <div class="mn-segs" role="group" aria-label="${u("hwModel")}">${MN_HW.models.filter((m) => m.tag === cur.tag).map((m) => btn(m.id, m.id.replace(/^BFMIDI-S?\d+\s*/, ""), m === cur)).join("")}</div></div>
      <div class="mn-hw-views">${[["hwTop", v.top], ["hwRear", v.rear]].map(([k, h]) => `<figure><figcaption><b>${u(k)}</b>${esc(cur.id)}${k === "hwTop" ? " · " + u("hwSw", { n: cur.switches }) : ""}</figcaption>${h}</figure>`).join("")}</div>`;
    el.querySelectorAll("[data-hw]").forEach((b) => { b.onclick = () => { hwModel = b.dataset.hw; paintHw(); el.querySelector(`[data-hw="${CSS.escape(hwModel)}"][aria-pressed="true"]`).focus({ preventScroll: true }); }; });
  }

  function pageCard(s, c) {
    const i = order.findIndex((x) => x.c === c);
    const d = c.shot && MN_SHOTS[c.shot];
    const tall = d && isTall(d);
    const v = touched.get(c.id);
    const marked = d ? new Set(marksOf(c, d).map((m) => m.n)) : new Set();
    const blocks = [];
    if (c.howto && c.howto.length) blocks.push(["passos", u("steps"), `<ol class="mn-steps mn-body">${c.howto.map((x) => `<li>${L(x)}</li>`).join("")}</ol>`]);
    if (c.fields && c.fields.length) blocks.push(["partes", u("parts"), `<div class="mn-fields">${c.fields.map((f, k) => {
      const n = marked.has(k + 1) ? k + 1 : 0;
      return `<section class="mn-field${n ? " has-n" : ""}" id="i-${k + 1}"${n ? ` data-n="${n}"` : ""}>${n ? `<span class="mn-field-n" aria-hidden="true">${n}</span>` : ""}
        <h3>${esc(L(f.name))}${f.type ? `<small>${esc(L(f.type))}</small>` : ""}</h3><div class="mn-body">${L(f.desc)}</div>${f.shot ? `<div class="mn-field-fig">${figure({ title: f.name }, f.shot)}</div>` : ""}</section>`;
    }).join("")}${(d ? marksOf(c, d) : []).filter((m) => m.n > c.fields.length).map((m) => `<section class="mn-field has-n is-short" id="i-${m.n}" data-n="${m.n}"><span class="mn-field-n" aria-hidden="true">${m.n}</span><h3>${esc(cap(m.label))}</h3></section>`).join("")}</div>`]);
    if (c.examples && c.examples.length) blocks.push(["exemplos", u("examples"), c.examples.map((x) => `<div class="mn-note is-ex">${ic("check")}<div class="mn-body">${L(x)}</div></div>`).join("")]);
    if (c.notes && c.notes.length) blocks.push(["notas", u("notes"), c.notes.map((x) => `<div class="mn-note">${ic("bulb")}<div class="mn-body">${L(x)}</div></div>`).join("")]);
    const see = (c.see || []).filter((id) => byCard.has(id) || bySec.has(id));
    if (see.length) blocks.push(["veja", u("see"), `<div class="mn-see">${see.map((id) => `<a class="mn-tag" href="${href(id)}">${esc(L((byCard.get(id) ? byCard.get(id).c : bySec.get(id)).title))}</a>`).join("")}</div>`]);
    /* Print largo: o passo a passo vem antes da imagem, como na coluna. */
    const block = ([id, t, h]) => `<section class="mn-block" id="b-${id}"><h2>${t}</h2>${h}</section>`;
    const first = d && !tall && blocks[0] && blocks[0][0] === "passos" ? blocks.shift() : null;
    const toc = !tall && (c.fields || []).length > 2;
    const tags = [c.chip ? `<span class="mn-tag">${esc(L(c.chip))}</span>` : "", v && recent.has(v) ? `<a class="mn-tag" href="#novidades/${v}">${ic("clock")}${u("updatedIn", { v })}</a>` : ""].join("");
    return `<div class="mn-page">${crumb(...(s.cards.length > 1 ? [`<a href="#${s.id}">${esc(L(s.title))}</a>`] : [`<span>${esc(L(s.title))}</span>`]), ...(c.group ? [`<span>${esc(L(c.group))}</span>`] : []))}
      ${h1(L(c.title))}<div class="mn-lead mn-body">${L(c.purpose)}</div>${tags ? `<div class="mn-tags">${tags}</div>` : ""}
      ${d && !tall ? `${first ? `<div class="mn-cols"><div class="mn-text">${block(first)}</div></div>` : ""}<div class="mn-cols">${figure(c, c.shot)}</div>` : ""}
      ${c.mockType === "connections-hardware" ? `<div class="mn-cols">${hardware()}</div>` : ""}
      <div class="mn-cols${tall ? " has-aside" : toc ? " has-toc" : ""}"><div class="mn-text">${blocks.map(block).join("")}</div>
        ${tall ? `<div class="mn-aside">${figure(c, c.shot)}</div>` : toc ? `<nav class="mn-toc" aria-label="${u("onPage")}"><h2>${u("onPage")}</h2>${c.howto && c.howto.length ? `<a href="#b-passos" data-jump="b-passos">${u("steps")}</a>` : ""}${c.fields.map((f, k) => `<a href="#i-${k + 1}" data-jump="i-${k + 1}">${esc(L(f.name))}</a>`).join("")}</nav>` : ""}</div>
      ${pager(order[i - 1], order[i + 1])}</div>`;
  }

  /* ─────────── Linha do tempo ─────────── */
  const fmtDate = (d) => {
    if (!d) return "";
    const p = d.split("-").map(Number);
    return new Intl.DateTimeFormat(LOCALE[lang], p.length > 2 ? { day: "numeric", month: "short", year: "numeric" } : { month: "short", year: "numeric" }).format(new Date(p[0], p[1] - 1, p[2] || 1));
  };
  /* Realça o que casa com a busca, sem quebrar o HTML escapado nem os acentos. */
  function hi(text, q) {
    if (!q) return esc(text);
    const f = fold(text);
    if (f.length !== text.length) return esc(text);
    let out = "", i = 0, j;
    while ((j = f.indexOf(q, i)) >= 0) { out += esc(text.slice(i, j)) + "<mark>" + esc(text.slice(j, j + q.length)) + "</mark>"; i = j + q.length; }
    return out + esc(text.slice(i));
  }
  function relItem(m, q) {
    const s = L(m);
    const k = s.match(/^([^:]{3,70}):\s/);
    return `<li>${k && (k[1] === k[1].toUpperCase() || k[1].length < 34 || /^[A-Z0-9][A-Z0-9 -]{4,}, /.test(k[1])) ? `<strong>${hi(k[1], q)}</strong>: ${hi(s.slice(k[0].length), q)}` : hi(s, q)}</li>`;
  }
  function timeline(list, q, full) {
    return `<ol class="mn-tl">${list.map((r) => {
      const cur = r.v === releases[0].v;
      const open = !full || cur || q || r.v === relFocus || releases.indexOf(r) < 3;
      const items = full ? r.i : r.i.slice(0, 2);
      const ul = `<ul>${items.map((m) => relItem(m, q)).join("")}</ul>`;
      return `<li class="mn-rel${cur ? " is-new" : ""}" id="v-${r.v}"><div class="mn-rel-v"><a href="#novidades/${r.v}">${r.v}</a>${r.d ? `<time datetime="${r.d}">${fmtDate(r.d)}</time>` : ""}</div>
        <div class="mn-rel-b"><h2>${r.t ? hi(L(r.t), q) : u("version") + " " + r.v}${cur ? `<em>${u("current")}</em>` : ""}</h2>
        ${open ? ul : `<details><summary>${ic("chev")}${r.i.length > 1 ? u("showItems", { n: r.i.length }) : u("showItem")}</summary>${ul}</details>`}
        ${full && r.l.length ? `<div class="mn-rel-links" aria-label="${u("inManual")}">${r.l.map((id) => `<a class="mn-tag" href="${href(id)}">${esc(L(byCard.get(id).c.nav || byCard.get(id).c.title))}</a>`).join("")}</div>` : ""}</div></li>`;
    }).join("")}</ol>`;
  }
  let relFocus = "", relMajor = "", relQ = "";
  function pageNews() {
    const majors = [...new Set(releases.map((r) => r.v.split(".")[0]))];
    return `<div class="mn-page">${crumb(`<span>${u("news")}</span>`)}${h1(u("newsLong"))}<p class="mn-lead">${u("newsLead")}</p>
      <div class="mn-hero-act"><a class="mn-cta is-main" href="${MN_LINKS.updater}" target="_blank" rel="noopener">${ic("bolt")}${u("updateNow")}</a><a class="mn-cta" href="${href("cfg-atualizar")}">${u("howUpdate")}</a></div>
      <div class="mn-tl-bar"><input type="search" id="mnRelQ" value="${esc(relQ)}" placeholder="${u("filter")}" aria-label="${u("filter")}">
        <div class="mn-segs" role="group" aria-label="${u("versions")}">${["", ...majors].map((m) => `<button data-major="${m}" aria-pressed="${m === relMajor}">${m ? "v" + m : u("all")}</button>`).join("")}</div></div>
      <div id="mnRel" aria-live="polite"></div></div>`;
  }
  function paintRel() {
    const el = $("mnRel");
    if (!el) return;
    const q = fold(relQ.trim());
    const list = releases.filter((r) => (!relMajor || r.v.split(".")[0] === relMajor) && (!q || r.v.startsWith(q) || fold([L(r.t), ...r.i.map(L)].join(" ")).includes(q)));
    el.innerHTML = list.length ? timeline(list, q, true) : `<p class="mn-empty">${u("noRel")}</p>`;
  }
  /* A lista publicada pode já ter versão mais nova que a embutida: soma as que faltam. */
  let fetched = false;
  async function fetchNewer() {
    if (fetched) return;
    fetched = true;
    try {
      const j = await (await fetch("https://bffx-updates.github.io/Update_BFMiDi_v16/release_history.json", { cache: "no-cache" })).json();
      const have = new Set(releases.map((r) => r.v));
      const add = j.releases.filter((r) => !have.has(r.version)).map((r) => ({ v: r.version, d: r.date || "", t: r.title ? { pt: r.title } : null, i: r.items.map((x) => ({ pt: x })), l: [] }));
      if (!add.length) return;
      const n = (v) => v.split(".").map(Number);
      releases = [...add, ...releases].sort((a, b) => n(b.v)[0] - n(a.v)[0] || n(b.v)[1] - n(a.v)[1]);
      paintRel();
    } catch (e) { /* sem internet: fica a lista embutida */ }
  }

  /* ─────────── Busca ─────────── */
  let searchIdx = null, sel = 0, hits = [];
  function buildIdx() {
    searchIdx = [];
    order.forEach(({ s, c }) => {
      const body = [L(c.purpose), ...(c.howto || []).map(L), ...(c.notes || []).map(L), ...(c.examples || []).map(L)].map(plain).join(" ");
      searchIdx.push({ kind: "t", to: `#${s.id}/${c.id}`, title: L(c.title), where: L(s.title), text: body, words: c.words || "" });
      (c.fields || []).forEach((f, k) => searchIdx.push({ kind: "f", to: `#${s.id}/${c.id}`, item: "i-" + (k + 1), title: L(f.name), where: L(c.title), text: plain(L(f.desc)), words: "" }));
    });
    releases.forEach((r) => searchIdx.push({ kind: "n", to: "#novidades/" + r.v, title: r.v + (r.t ? " · " + L(r.t) : ""), where: u("news"), text: r.i.map(L).join(" "), words: "" }));
    searchIdx.forEach((x) => { x.ft = fold(x.title); x.fw = fold(x.words + " " + x.where); x.fb = fold(x.text); });
  }
  function find(q) {
    if (!searchIdx) buildIdx();
    const terms = fold(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const res = [];
    for (const x of searchIdx) {
      let sc = 0;
      for (const w of terms) {
        const p = x.ft.indexOf(w);
        const s1 = p === 0 ? 60 : p > 0 ? (/\W/.test(x.ft[p - 1]) ? 46 : 26) : 0;
        const s2 = x.fw.includes(w) ? 14 : 0;
        const s3 = x.fb.includes(w) ? 9 : 0;
        if (!s1 && !s2 && !s3) { sc = 0; break; }
        sc += Math.max(s1, s2, s3) + (s1 ? s3 / 3 : 0);
      }
      if (sc) res.push({ x, sc: sc + (x.kind === "t" ? 12 : x.kind === "n" ? -16 : 0) });
    }
    return res.sort((a, b) => b.sc - a.sc).map((r) => r.x);
  }
  function snip(x, q) {
    const w = fold(q).split(/\s+/).filter(Boolean)[0] || "";
    const p = x.fb.length === x.text.length ? x.fb.indexOf(w) : -1;
    const from = p > 60 ? x.text.lastIndexOf(" ", p - 40) + 1 : 0;
    const cut = x.text.slice(from, from + 130);
    return (from ? "…" : "") + hi(cut, w) + (from + 130 < x.text.length ? "…" : "");
  }
  const pal = $("mnPal");
  function openPal() {
    menu(false);
    pal.setAttribute("aria-label", u("search"));
    pal.innerHTML = `<div class="mn-pal-in">${ic("search")}<input type="search" id="mnQ" placeholder="${u("searchPh")}" aria-label="${u("search")}" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="mnHits">
      <button class="mn-btn" id="mnPalX" aria-label="${u("close")}">${ic("x")}</button></div><div class="mn-pal-list" id="mnHits" role="listbox"></div>`;
    pal.showModal();
    const q = $("mnQ");
    q.oninput = () => paintHits(q.value);
    q.onkeydown = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, Math.min(hits.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1))); markHit(true); }
      else if (e.key === "Enter" && hits[sel]) { e.preventDefault(); goHit(hits[sel]); }
    };
    $("mnPalX").onclick = () => pal.close();
    paintHits("");
    q.focus();
  }
  function paintHits(q) {
    const el = $("mnHits");
    sel = 0;
    if (!q.trim()) {
      hits = MN_HOME.tasks.slice(0, 9).map((t) => ({ to: href(t.to), title: L(t.t), quick: 1 }));
      el.innerHTML = `<h2>${esc(L(MN_HOME.tasksTitle))}</h2>` + hits.map((h, i) => `<a class="mn-res" role="option" data-i="${i}" href="${h.to}"><b>${esc(h.title)}</b></a>`).join("");
      return markHit();
    }
    const all = find(q);
    const pick = (k, n) => all.filter((x) => x.kind === k).slice(0, n);
    const groups = [["topics", pick("t", 7)], ["items", pick("f", 9)], ["news", pick("n", 5)]].filter((g) => g[1].length);
    /* O grupo com o melhor resultado vem primeiro. */
    groups.sort((a, b) => all.indexOf(a[1][0]) - all.indexOf(b[1][0]));
    hits = groups.flatMap((g) => g[1]);
    const w = fold(q.trim());
    el.innerHTML = hits.length ? groups.map(([k, list]) => `<h2>${u(k)}</h2>` + list.map((x) => `<a class="mn-res" role="option" data-i="${hits.indexOf(x)}" href="${x.to}"><b>${hi(x.title, w)} ${k === "news" ? "" : `<i>${esc(x.where)}</i>`}</b><small>${snip(x, q)}</small></a>`).join("")).join("")
      : `<p class="mn-empty" style="padding:26px 14px">${u("noRes")} “${esc(q)}”.</p>`;
    el.scrollTop = 0;
    markHit();
  }
  function markHit(scroll) {
    pal.querySelectorAll(".mn-res").forEach((a) => { const on = +a.dataset.i === sel; a.classList.toggle("is-sel", on); a.setAttribute("aria-selected", on); if (on && scroll) a.scrollIntoView({ block: "nearest" }); });
  }
  let jumpTo = "";
  function goHit(x) {
    pal.close();
    jumpTo = x.item || "";
    if (location.hash === x.to) { render(true); } else location.hash = x.to;
  }
  pal.addEventListener("click", (e) => {
    if (e.target === pal) return pal.close();
    const a = e.target.closest(".mn-res");
    if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); goHit(hits[+a.dataset.i]); }
  });

  /* ─────────── Ampliar o print ─────────── */
  const zoom = $("mnZoom");
  function openZoom(id) {
    const c = cur.card && cur.card.shot === id ? cur.card : null;
    zoom.setAttribute("aria-label", u("zoom"));
    zoom.innerHTML = `<button class="mn-btn mn-zoom-x" aria-label="${u("close")}">${ic("x")}${u("close")}</button><div class="mn-zoom-in">${pic(c, id, true)}</div>`;
    const d = MN_SHOTS[id];
    const p = zoom.querySelector(".mn-fig-pic");
    /* Print estreito cresce até 1,5×; o largo ocupa a janela. No celular, tamanho real com rolagem. */
    const w = isTall(d) ? d.w * Math.min(1.5, Math.max(1, (innerWidth - 40) / d.w)) : Math.max(Math.min(innerWidth - 40, d.w * 1.35), Math.min(d.w, 900));
    p.style.width = w + "px"; p.style.maxWidth = "none";
    zoom.showModal();
    if (w > innerWidth) zoom.scrollLeft = 0;
  }
  zoom.addEventListener("click", (e) => {
    const m = e.target.closest(".mn-mark");
    if (m) { zoom.close(); return focusField(+m.dataset.n, true); }
    if (!e.target.closest("img")) zoom.close();
  });

  /* ─────────── Marcador ⇄ item ─────────── */
  function lightMark(n, bring) {
    document.querySelectorAll(".mn-main .mn-mark, .mn-field[data-n]").forEach((e) => e.classList.toggle("is-on", +e.dataset.n === n));
    if (!bring) return;
    const m = document.querySelector(`.mn-main .mn-mark[data-n="${n}"]`);
    const v = m && m.closest(".mn-fig.is-tall .mn-fig-view");
    if (v) v.scrollTo({ top: m.offsetTop - v.clientHeight / 2, behavior: "smooth" });
  }
  function focusField(n, scroll) {
    lightMark(n, false);
    const f = $("i-" + n);
    if (f && scroll) f.scrollIntoView({ block: "center" });
  }
  const main = $("mnMain");
  main.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (z) return openZoom(z.dataset.zoom);
    const m = e.target.closest(".mn-mark");
    if (m) return focusField(+m.dataset.n, true);
    const j = e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); $(j.dataset.jump).scrollIntoView(); return; }
    if (e.target.closest("[data-find]")) return openPal();
    const mj = e.target.closest("[data-major]");
    if (mj) { relMajor = mj.dataset.major; document.querySelectorAll("[data-major]").forEach((b) => b.setAttribute("aria-pressed", b === mj)); return paintRel(); }
    if (e.target.matches(".mn-fig-pic img")) { const fg = e.target.closest("[data-fig]"); if (fg) return openZoom(fg.dataset.fig); }
    const fl = e.target.closest(".mn-field[data-n]");
    if (fl && !e.target.closest("a") && !String(getSelection())) lightMark(+fl.dataset.n, true);
  });
  main.addEventListener("input", (e) => { if (e.target.id === "mnRelQ") { relQ = e.target.value; paintRel(); } });
  main.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const x = e.target.closest(".mn-field[data-n], .mn-mark");
    if (x) lightMark(+x.dataset.n, false);
  });

  /* "Nesta página": acende o item que está na tela. */
  let spy = null;
  function watchToc() {
    if (spy) spy.disconnect();
    const links = [...document.querySelectorAll(".mn-toc [data-jump]")];
    if (!links.length) return;
    const seen = new Set();
    spy = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
      const on = links.find((a) => seen.has(a.dataset.jump));
      if (on) links.forEach((a) => a.classList.toggle("is-on", a === on));
    }, { rootMargin: "-90px 0px -55% 0px" });
    links.forEach((a) => { const t = $(a.dataset.jump); t && spy.observe(t); });
  }

  /* ─────────── Rotas ─────────── */
  let cur = { page: "home" };
  function route() {
    const [a, b] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (!a) return { page: "home" };
    if (a === "novidades") return { page: "news", v: b || "" };
    const sec = bySec.get(a);
    if (sec) { const c = b && sec.cards.find((x) => x.id === b); return c ? { page: "card", sec, card: c } : b && byCard.has(b) ? moved(b) : sec.cards.length === 1 ? { page: "card", sec, card: sec.cards[0] } : { page: "sec", sec }; }
    if (byCard.has(a)) return moved(a);
    return { page: "none" };
  }
  function moved(id) { const x = byCard.get(id); history.replaceState(null, "", `#${x.s.id}/${id}`); return { page: "card", sec: x.s, card: x.c }; }

  function render(keepFocus) {
    cur = route();
    const r = cur;
    if (r.page === "news") { relFocus = r.v; if (r.v) { relMajor = ""; relQ = ""; } }
    main.innerHTML = (r.page === "home" ? pageHome() : r.page === "news" ? pageNews() : r.page === "sec" ? pageSection(r.sec) : r.page === "card" ? pageCard(r.sec, r.card)
      : `<div class="mn-page">${h1(u("docTitle"))}<p class="mn-lead">${u("notFound")}</p></div>`)
      + `<footer class="mn-foot"><span>BFX Technologies · ${u("version")} ${CUR}</span><a href="${MN_LINKS.site}" target="_blank" rel="noopener">${u("footSite")}</a><a href="${MN_LINKS.updater}" target="_blank" rel="noopener">${u("footUpd")}</a><a href="Manual_BFMiDi_completo_por_topicos${lang === "pt" ? "" : "_" + lang}.txt" target="_blank">${u("footText")}</a></footer>`;
    paintSide(r);
    const side = $("mnSide").querySelector("[aria-current]");
    if (side && innerWidth > 1000) { const b = side.getBoundingClientRect(), h = $("mnSide"); if (b.top < 90 || b.bottom > innerHeight - 40) h.scrollTop += b.top - innerHeight / 2; }
    const name = r.card ? L(r.card.title) : r.sec ? L(r.sec.title) : r.page === "news" ? u("newsLong") : "";
    document.title = (name ? name + " · " : "") + "BFMiDi · " + u("docTitle");
    if (r.page === "news") { paintRel(); fetchNewer(); }
    paintHw();
    watchToc();
    if (!keepFocus) { const h = main.querySelector("h1"); h && h.focus({ preventScroll: true }); }
    const el = jumpTo ? $(jumpTo) : r.v ? $("v-" + r.v) : null;
    const f = jumpTo.match(/^i-(\d+)$/);
    jumpTo = "";
    if (el) { el.scrollIntoView({ behavior: "instant", block: f ? "center" : "start" }); if (f) lightMark(+f[1], true); }
    else if (!keepFocus) scrollTo({ top: 0, behavior: "instant" });
  }
  function paintAll(keep) {
    root.lang = LOCALE[lang];
    paintBar();
    render(keep);
  }

  addEventListener("hashchange", () => { menu(false); render(); });
  addEventListener("keydown", (e) => {
    const typing = /^(input|textarea|select)$/i.test(e.target.tagName);
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { if (!pal.open && !zoom.open) { e.preventDefault(); openPal(); } }
    else if (e.key === "Escape" && root.classList.contains("is-menu")) { menu(false); $("mnBurger").focus(); }
  });
  $("mnSkip").onclick = (e) => { e.preventDefault(); main.focus(); };
  if ("scrollRestoration" in history) history.scrollRestoration = "auto";
  paintAll(true);
})();
