// Tira os PRINTS do manual a partir do editor de verdade e grava
// img/shots/<id>.webp + js/snapshots.js.
//
//     node tools/capture_shots.mjs                 (tema escuro, todas as telas)
//     node tools/capture_shots.mjs --theme both    (escuro + claro)
//     node tools/capture_shots.mjs --only preset-tela,stage-1
//     node tools/capture_shots.mjs --editor /caminho/do/build
//     node tools/capture_shots.mjs --all           (inclui prints que nenhum card usa)
//
// COMO FUNCIONA
// 1. Sobe o PEDAL SIMULADO (tools/mock_pedal.mjs): o dispositivo virtual do
//    próprio editor, servido por HTTP, com uma semente de demonstração e os
//    aparelhos USB simulados (GP-5, TONEX ONE, Nano Cortex, Kemper). Nenhum
//    pedal real é tocado, então não há guard de escrita: o editor salva no
//    simulado, que é descartado no fim.
// 2. Serve o build do editor (por padrão ../data; entende o .gz do build de
//    produção) e abre o Chrome headless com ?api= apontando pro simulado.
// 3. Percorre as telas (lista SHOTS abaixo) e tira um print 2x de cada
//    região. Os marcadores numerados de cada card do manual (campo `hot` no
//    content.js) são MEDIDOS aqui e gravados junto, em fração da imagem.
//
// MODO PALCO (out/2026): o palco existe SÓ NOS APPS — o build do pedal
// (../data, o padrão daqui) não tem o código dele. Pros prints do palco
// (ids stage-*), aponte --editor pra um BUILD DOS APPS:
//     cd webApp && BF_NO_GZIP=1 node build.mjs     (deixa o data/ cru)
//     copie o data/ pra fora do repo e passe --editor <essa pasta>
//     cd webApp && node build.mjs                   (devolve o data/ ao gzip)
// A captura abre o editor com &palco=1, que liga o atalho do palco num
// servidor local (ver STAGE_DEV no webApp/api.js). Com o build do pedal as
// etapas do palco avisam "atalho MODO PALCO ausente" e seguem adiante.
//
// Mudou a tela do editor? Rode de novo — não redesenhe nada à mão.
// Requisitos: Chrome (ou Edge) e Node 22+.

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
// O pedal simulado se diz na versão ATUAL do firmware (a do .ino), senão as
// telas que olham a versão apareceriam como "atualize".
process.env.BFMIDI_MOCK_FW ||= (() => { try {
  return /BFMIDI_FW_VERSION\s+"([^"]+)"/.exec(fs.readFileSync(new URL('../../BFMiDi_V17.ino', import.meta.url), 'utf8'))[1];
} catch { return '17.0'; } })();
const { startMockPedal } = await import('./mock_pedal.mjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(ROOT, '..');
const argv = process.argv.slice(2);
const arg = (name, def) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const EDITOR = path.resolve(arg('--editor', path.join(REPO, 'data')));
const SITE = path.resolve(arg('--site', path.join(REPO, 'Site')));
const THEMES = (() => {
  const t = arg('--theme', 'dark');
  return t === 'both' ? ['dark', 'light'] : [t === 'light' ? 'light' : 'dark'];
})();
const ONLY = (arg('--only', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
// --theme both roda os DOIS temas ao mesmo tempo (um Chrome e um pedal
// simulado para cada um, em portas próprias) e junta o resultado no fim.
const PB = Number(arg('--port', '0'));
const PORT = 8931 + PB, PEDAL_PORT = 8932 + PB, DEBUG_PORT = 9333 + PB;
const PART = arg('--part', '');
const SHOT_DIR = path.join(ROOT, 'img', 'shots');
const QUALITY = 86;

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
];
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ── servidor do editor (entende o .gz do build de produção) ──────────
function serveEditor() {
  const srv = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    // a galeria de fundos do MODO PALCO só existe dentro dos apps (vem de
    // production/stage_bg); aqui ela é servida pra etapa que simula um app
    // o ATUALIZADOR ONLINE (production/index.html), pros prints dele
    if (url.startsWith('/__upd/')) {
      const f = path.join(REPO, 'production', url.slice(7) || 'index.html');
      if (!fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404).end(); return; }
      res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
      // o demo do atualizador nasceu na 15.1/host 3.5: nos prints ele mostra
      // versões de hoje. Só a RESPOSTA muda; o arquivo de production/ não.
      if (path.basename(f) === 'updater_demo.js') {
        res.end(fs.readFileSync(f, 'utf8').replace("const HOST_PUB = '3.7'", "const HOST_PUB = '4.16'").replaceAll("'3.5'", "'4.12'")
          .replaceAll("fw: '15.1', webapp: '15.1+", "fw: '16.11', webapp: '16.11+").replace("let pubVersion = '15.2'", "let pubVersion = '17.0'")
          .replace('pubVersion = m.version || pubVersion', "pubVersion = '17.0'"));
        return;
      }
      // o version.json do disco é o da última PUBLICAÇÃO: nos prints vale a versão nova
      if (path.basename(f) === 'version.json') { res.end(fs.readFileSync(f, 'utf8').replaceAll('16.11', '17.0')); return; }
      fs.createReadStream(f).pipe(res); return;
    }
    // o editor do setlist do SITE (vitrine), pro print dele; --site aponta outra pasta
    if (url.startsWith('/__site/')) {
      const f = path.join(SITE, url.slice(8));
      if (!f.startsWith(SITE) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404).end(); return; }
      res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
      fs.createReadStream(f).pipe(res); return;
    }
    const base = url.startsWith('/stage_bg/') || url.startsWith('/stage_fonts/') || url.startsWith('/stage_tex/') || url.startsWith('/stage_real/') ? path.join(REPO, 'production') : EDITOR;
    const file = path.join(base, url === '/' ? 'index.html' : url);
    if (!file.startsWith(base)) { res.writeHead(404).end(); return; }
    const type = MIME[path.extname(file)] || 'application/octet-stream';
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
      res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
      fs.createReadStream(file).pipe(res);
    } else if (fs.existsSync(file + '.gz')) {
      res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
      fs.createReadStream(file + '.gz').pipe(zlib.createGunzip()).pipe(res);
    } else {
      res.writeHead(404, { 'content-type': 'text/plain' }).end('404');
    }
  });
  return new Promise((ok) => srv.listen(PORT, '127.0.0.1', () => ok(srv)));
}

// ── CDP mínimo ───────────────────────────────────────────────────────
class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.waiting = new Map(); }
  static async attach(wsUrl) {
    const ws = new WebSocket(wsUrl);
    await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
    const cdp = new CDP(ws);
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      const w = cdp.waiting.get(msg.id);
      if (w) { cdp.waiting.delete(msg.id); msg.error ? w.err(new Error(JSON.stringify(msg.error))) : w.ok(msg.result); }
    };
    return cdp;
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((ok, err) => this.waiting.set(id, { ok, err }));
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('JS: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  }
}

// ── marcadores: os `hot` do content.js, por shot ─────────────────────
// Prints que algum card usa: o resto é pulado (a não ser com --all).
const USED = new Set();
function hotSelectorsByShot() {
  const src = fs.readFileSync(path.join(ROOT, 'js', 'content.js'), 'utf8');
  const content = new Function(`${src}; return MN_CONTENT;`)();
  const map = {};
  for (const s of content.sections) for (const c of s.cards || []) {
    if (c.shot) USED.add(c.shot);
    for (const f of c.fields || []) if (f.shot) USED.add(f.shot);
    if (!c.shot || !c.hot) continue;
    (map[c.shot] ||= new Set());
    for (const h of c.hot) if (h.sel) map[c.shot].add(h.sel);
  }
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [k, [...v]]));
}

// ── helpers injetados na página ──────────────────────────────────────
const PAGE_HELPERS = `(function(){
  if (window.__mn) return 'ja';
  const norm = (s) => String(s || '').replace(/\\s+/g, ' ').trim().toUpperCase();
  const visible = (e) => { if (!e) return false; const r = e.getBoundingClientRect();
    if (!r.width || !r.height) return false; const cs = getComputedStyle(e);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity !== 0; };
  const M = window.__mn = {
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    async wait(sel, ms) { const t0 = Date.now();
      while (Date.now() - t0 < (ms || 8000)) { const e = document.querySelector(sel); if (e && visible(e)) return true; await M.sleep(150); }
      return false; },
    async waitGone(sel, ms) { const t0 = Date.now();
      while (Date.now() - t0 < (ms || 8000)) { if (!document.querySelector(sel)) return true; await M.sleep(150); }
      return false; },
    find(sel, txt, exact) { const want = norm(txt);
      return [...document.querySelectorAll(sel)].find((b) => { const t = norm(b.innerText || b.getAttribute('aria-label'));
        return exact ? t === want : (t === want || t.startsWith(want + ' ') || t.startsWith(want)); }); },
    click(sel, txt, exact) { const e = txt == null ? document.querySelector(sel) : M.find(sel, txt, exact);
      if (!e) return false; e.scrollIntoView({ block: 'nearest' }); e.click(); return true; },
    // a LARGURA fica a que o elemento tem no app: com flex 0 0 auto a coluna
    // encolhia até o conteúdo e as peças de largura total passavam da borda.
    fit(sels) { for (const s of [].concat(sels)) document.querySelectorAll(s).forEach((e) => { e.style.setProperty('--mn-cap-w', e.getBoundingClientRect().width + 'px'); e.classList.add('mn-cap-fit'); }); return true; },
    unfit() { document.querySelectorAll('.mn-cap-fit').forEach((e) => { e.classList.remove('mn-cap-fit'); e.style.removeProperty('--mn-cap-w'); }); return true; },
    // uniao das caixas dos seletores (cada seletor: todas as ocorrencias visiveis)
    rect(sels, opts) { opts = opts || {}; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const s of [].concat(sels)) for (const e of document.querySelectorAll(s)) {
        if (!visible(e)) continue; const r = e.getBoundingClientRect();
        x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom);
        if (opts.first) break; }
      if (x0 === Infinity) return null;
      const p = opts.pad || 0, pb = opts.padB == null ? p : opts.padB;
      return { x: Math.max(0, Math.floor(x0 - p + scrollX)), y: Math.max(0, Math.floor(y0 - p + scrollY)),
               w: Math.ceil(x1 - x0 + 2 * p), h: Math.ceil(y1 - y0 + p + pb) }; },
    // filhos visiveis (nao fixos) de um container: a coluna de uma pagina de configuracao
    childrenRect(sel, pad) { const root = document.querySelector(sel); if (!root) return null;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      // display:contents nao tem caixa: desce nos filhos dele
      const kids = (el) => [...el.children].flatMap((e) => getComputedStyle(e).display === 'contents' ? kids(e) : [e]);
      for (const e of kids(root)) { if (!visible(e)) continue; const cs = getComputedStyle(e);
        if (cs.position === 'fixed') continue; const r = e.getBoundingClientRect();
        x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); }
      if (x0 === Infinity) return null; const p = pad || 0;
      return { x: Math.max(0, Math.floor(x0 - p + scrollX)), y: Math.max(0, Math.floor(y0 - p + scrollY)),
               w: Math.ceil(x1 - x0 + 2 * p), h: Math.ceil(y1 - y0 + 2 * p) }; },
    hot(clip, sels) { const out = {};
      for (const s of sels) { let e = null; try { e = [...document.querySelectorAll(s)].find(visible); } catch (_) {}
        if (!e) continue; const r = e.getBoundingClientRect();
        const x = r.left + scrollX - clip.x, y = r.top + scrollY - clip.y;
        if (x + r.width < 0 || y + r.height < 0 || x > clip.w || y > clip.h) continue;
        out[s] = [x / clip.w, y / clip.h, r.width / clip.w, r.height / clip.h].map((v) => +v.toFixed(4)); }
      return out; },
    // marca o primeiro sel cujo texto contem txt e devolve um seletor unico
    mark(sel, txt, name) { const want = norm(txt);
      const e = [...document.querySelectorAll(sel)].find((x) => norm(x.innerText).includes(want) && visible(x));
      if (!e) return null; e.setAttribute('data-mn-mark', name || 'x'); return '[data-mn-mark="' + (name || 'x') + '"]'; },
    // card cujo TITULO (cabecalho) comeca com txt
    markCard(txt, name) { const want = norm(txt);
      const e = [...document.querySelectorAll('.bf-card')].find((c) => { const h = c.querySelector('h1, h2, h3, .bf-card-head, [class*="card-title"]');
        return h && norm(h.innerText).startsWith(want) && visible(c); });
      if (!e) return null; e.setAttribute('data-mn-mark', name); return '[data-mn-mark="' + name + '"]'; },
    clickIn(rootSel, sel, txt) { const root = document.querySelector(rootSel); if (!root) return false;
      const want = txt == null ? null : norm(txt);
      const e = [...root.querySelectorAll(sel)].find((b) => visible(b) && (want == null || norm(b.innerText || b.getAttribute('aria-label')).includes(want)));
      if (!e) return false; e.scrollIntoView({ block: 'nearest' }); e.click(); return true; },
    needH() { return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight,
      ...[...document.querySelectorAll('.bf-content, .bf-content > *')].map((e) => e.getBoundingClientRect().bottom + scrollY)); },
  };
  return 'ok';
})()`;

// CSS só da captura: sem animação (estado final na hora), sem barra de
// rolagem, e a classe que deixa um painel do tamanho do conteúdo.
const CAPTURE_CSS = `
*, *::before, *::after { animation-duration: .001s !important; animation-delay: 0s !important;
  animation-iteration-count: 1 !important; transition-duration: 0s !important; transition-delay: 0s !important;
  caret-color: transparent !important; }
html, body { scrollbar-width: none !important; }
::-webkit-scrollbar { display: none !important; }
:root:root:root:root .mn-cap-fit, :root:root:root:root.mn-cap-fit { height: auto !important; min-height: 0 !important; max-height: none !important;
  align-self: start !important; overflow: visible !important; flex: 0 0 auto !important; width: var(--mn-cap-w, auto) !important; }
:root:root:root:root .mn-cap-fit > .bf-sw-card, :root:root:root:root .mn-cap-fit.bf-sw-card, :root:root:root:root .mn-cap-fit > .bf-studio-now-playing {
  height: auto !important; min-height: 0 !important; max-height: none !important;
  flex: 0 0 auto !important; overflow: visible !important; }
.mn-cap-notab .bf-tabbar { display: none !important; }
:root:root:root:root .mn-cap-fit .bf-preset-card, :root:root:root:root .mn-cap-fit .bf-preset-card-body, :root:root:root:root .mn-cap-fit .bf-sw-display-card,
:root:root:root:root .mn-cap-fit .bf-studio-now-playing, :root:root:root:root .mn-cap-fit .bf-display-grid {
  height: auto !important; max-height: none !important; overflow: visible !important; flex: 0 0 auto !important; }
`;

const VIEWPORTS = {
  desk: { width: 1280, height: 900, mobile: false, scale: 2 },
  phone: { width: 390, height: 844, mobile: true, scale: 2 },
  land: { width: 844, height: 390, mobile: true, scale: 2 },
};

async function main() {
  const chrome = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
  if (!chrome) { console.error('ERRO: Chrome/Edge nao encontrado.'); process.exit(1); }
  if (!fs.existsSync(path.join(EDITOR, 'index.html'))) {
    console.error('ERRO: build do editor nao encontrado em ' + EDITOR + '\nRode antes: cd webApp && npm run build');
    process.exit(1);
  }
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const HOTS = hotSelectorsByShot();
  const pedal = await startMockPedal({ port: PEDAL_PORT });
  const srv = await serveEditor();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'bfmidi-shots-'));
  const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--mute-audio',
    '--no-first-run', '--no-default-browser-check', '--force-color-profile=srgb',
    '--remote-debugging-port=' + DEBUG_PORT, '--user-data-dir=' + profile,
    '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });

  let target = null;
  for (let i = 0; i < 80 && !target; i++) {
    await sleep(250);
    try {
      const list = await (await fetch('http://127.0.0.1:' + DEBUG_PORT + '/json/list')).json();
      target = list.find((t) => t.type === 'page');
    } catch { /* subindo */ }
  }
  if (!target) { console.error('ERRO: Chrome nao respondeu no DevTools.'); process.exit(1); }
  const cdp = await CDP.attach(target.webSocketDebuggerUrl);
  await cdp.send('Runtime.enable');
  await cdp.send('Page.enable');

  const shots = {};

  let vpNow = null;
  const setVP = async (name, height) => {
    const v = VIEWPORTS[name];
    const h = height || v.height;
    const key = name + ':' + h;
    if (vpNow === key) return;
    vpNow = key;
    await cdp.send('Emulation.setDeviceMetricsOverride',
      { width: v.width, height: h, deviceScaleFactor: v.scale, mobile: v.mobile });
    await cdp.send('Emulation.setTouchEmulationEnabled', v.mobile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
    await sleep(350);
  };
  const ev = (js) => cdp.eval(js);
  const H = (call) => ev('window.__mn.' + call);

  // O popup ESCOLHA O TEMA cobriria os prints: a preferência entra ANTES de a
  // página carregar (o app só a lê ao abrir). &tema=1 na URL deixa ele abrir.
  await cdp.send('Page.enable');
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `try { if (/[?&]tema=1/.test(location.search)) { localStorage.removeItem('bfmidi_theme_prompt_off_v1'); sessionStorage.clear(); } else localStorage.setItem('bfmidi_theme_prompt_off_v1', '1'); } catch (e) {}` });
  let theme = 'dark';
  const open = async (vp, query = '') => {
    await setVP(vp);
    const themeId = theme === 'light' ? 'studio-green' : 'default';
    await cdp.send('Page.navigate', { url: 'about:blank' });
    await sleep(200);
    const url = 'http://127.0.0.1:' + PORT + '/index.html?api=' + encodeURIComponent(pedal.base) + '&palco=1' + query;
    await cdp.send('Page.navigate', { url });
    await sleep(2200);
    await ev(`(function(){ try {
      localStorage.setItem('bfmidi_system_theme', ${JSON.stringify(themeId)});
      localStorage.setItem('bfmidi_language', 'pt');
      // MODO PALCO: desde 21/out/2026 o padrão é PERGUNTAR (PALCO × SETLIST)
      // ao abrir; os prints do palco abrem direto no PALCO BFMIDI.
      var sd = JSON.parse(localStorage.getItem('bfmidi_stage_v2') || 'null') || { v: 2 };
      sd.open = 'p1'; sd.openV = 2; localStorage.setItem('bfmidi_stage_v2', JSON.stringify(sd));
    } catch(e){} return 1; })()`);
    // a preferência só vale depois de recarregar
    const cur = await ev(`document.querySelector('.bf-screen') ? (document.querySelector('.bf-screen').classList.contains('is-theme-light') ? 'light' : 'dark') : '?'`);
    if (cur !== theme) { await cdp.send('Page.reload', { ignoreCache: true }); await sleep(2400); }
    await ev(PAGE_HELPERS);
    await ev(`(function(){ var s=document.getElementById('mn-cap-css'); if(!s){ s=document.createElement('style'); s.id='mn-cap-css'; document.head.appendChild(s);} s.textContent=${JSON.stringify(CAPTURE_CSS)}; return 1; })()`);
    await H(`wait('.bf-content', 15000)`);
    await sleep(1500);
  };

  // Tira o print da região `sel` (seletor ou lista; união das caixas).
  //   opts.fit    — seletores que encolhem até o conteúdo antes do print
  //   opts.full   — print da janela inteira
  //   opts.tall   — estica a janela até caber a página (configurações longas)
  //   opts.children — usa a união dos FILHOS do seletor (coluna de conteúdo)
  //   opts.kind   — 'phone' | 'landscape' (moldura de aparelho no manual)
  //   opts.still  — não estica a janela na foto (tela que se refaz ao mudar de tamanho)
  //   opts.padB   — respiro só embaixo (o resto usa opts.pad)
  const shoot = async (id, sel, opts = {}) => {
    if (ONLY.length && !ONLY.includes(id)) return;
    if (!USED.has(id) && !argv.includes('--all')) return;
    const hideTab = !opts.full && !JSON.stringify(sel || '').includes('bf-tabbar');
    await ev(`document.documentElement.classList.toggle('mn-cap-notab', ${hideTab})`);
    if (opts.fit) { await H(`fit(${JSON.stringify(opts.fit)})`); await sleep(250); }
    if (opts.tall) {
      const need = Math.ceil(await H('needH()'));
      const v = VIEWPORTS[vpNow.split(':')[0]];
      if (need > v.height) { await setVP(vpNow.split(':')[0], Math.min(need + 40, 7000)); await sleep(400); }
    }
    let clip;
    if (opts.full) {
      const v = VIEWPORTS[vpNow.split(':')[0]];
      // a janela que o usuario ve: inclui o que esta rolado (sobreposicoes fixas
      // como o palco ficam presas a janela, nao ao topo do documento)
      const sx = await ev('Math.round(scrollX)'), sy = await ev('Math.round(scrollY)');
      clip = { x: sx, y: sy, w: v.width, h: Number(vpNow.split(':')[1]) || v.height };
    } else if (opts.children) {
      clip = await H(`childrenRect(${JSON.stringify(sel)}, ${opts.pad ?? 14})`);
    } else {
      clip = await H(`rect(${JSON.stringify(sel)}, ${JSON.stringify({ pad: opts.pad ?? 0, padB: opts.padB, first: !!opts.first })})`);
    }
    if (!clip || clip.w < 4 || clip.h < 4) {
      console.log('  ! ' + id + ' — sem região: ' + JSON.stringify(sel));
      if (opts.fit) await H('unfit()');
      return;
    }
    // região maior que a janela: o que passa da janela não é pintado (sai preto).
    // Estica a janela até caber e mede de novo.
    const vpName = vpNow.split(':')[0];
    const vpH = Number(vpNow.split(':')[1]) || VIEWPORTS[vpName].height;
    if (!opts.full && clip.y + clip.h > vpH) {
      await setVP(vpName, Math.min(clip.y + clip.h + 60, 7000)); await sleep(500);
      clip = opts.children
        ? await H(`childrenRect(${JSON.stringify(sel)}, ${opts.pad ?? 14})`)
        : await H(`rect(${JSON.stringify(sel)}, ${JSON.stringify({ pad: opts.pad ?? 0, padB: opts.padB, first: !!opts.first })})`);
      opts.tall = true;   // devolve a janela no fim
    }
    const hot = HOTS[id] ? await H(`hot(${JSON.stringify(clip)}, ${JSON.stringify(HOTS[id])})`) : {};
    const shot = await cdp.send('Page.captureScreenshot', {
      format: 'webp', quality: QUALITY, captureBeyondViewport: !opts.still,
      clip: { x: clip.x, y: clip.y, width: clip.w, height: clip.h, scale: 1 },
    });
    const file = id + (theme === 'light' ? '.light' : '') + '.webp';
    fs.writeFileSync(path.join(SHOT_DIR, file), Buffer.from(shot.data, 'base64'));
    const rel = 'img/shots/' + file;
    if (theme === 'light' && !PART) {
      if (shots[id]) shots[id].light = rel;
    } else {
      shots[id] = { img: rel, w: clip.w, h: clip.h, hot };
      if (opts.kind) shots[id].kind = opts.kind;
    }
    const kb = (Buffer.byteLength(shot.data, 'base64') / 1024).toFixed(0);
    console.log(`  + ${id}${theme === 'light' ? ' (claro)' : ''}  ${clip.w}×${clip.h}  ${kb} KB` +
      (HOTS[id] ? `  marcadores ${Object.keys(hot).length}/${HOTS[id].length}` : ''));
    if (opts.fit) await H('unfit()');
    await ev(`document.documentElement.classList.remove('mn-cap-notab')`);
    if (opts.tall) await setVP(vpNow.split(':')[0]);
  };

  const key = async (k) => {
    const map = { Escape: { key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 } };
    const d = map[k] || { key: k };
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', ...d });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', ...d });
    await sleep(350);
  };
  // clique "de verdade" (pointerdown/up do navegador) no centro de um elemento
  const tap = async (sel, holdMs = 0) => {
    const r = await H(`rect(${JSON.stringify(sel)}, {first:true})`);
    if (!r) return false;
    const x = r.x + r.w / 2 - (await ev('scrollX')), y = r.y + r.h / 2 - (await ev('scrollY'));
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    if (holdMs) await sleep(holdMs);
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    await sleep(300);
    return true;
  };
  const ctx = { theme: () => theme, cdp, ev, H, open, shoot, setVP, sleep, pedal, key, tap,
    scenario: (name) => fetch(pedal.base + '/__mock/scenario?name=' + name),
    mockGlobal: (q) => fetch(pedal.base + '/__mock/global?' + q),
    mockSet: (q) => fetch(pedal.base + '/__mock/set?' + q),
    reset: () => fetch(pedal.base + '/__mock/reset'),
    // liga/desliga um SW no simulado (o mesmo /sw/tap do MODO PALCO)
    swTap: (n) => fetch(pedal.base + '/sw/tap?sw=' + n, { method: 'POST' }),
    // grava campos no STOMP de UM footswitch (layer 1)
    async setSw(tag, n, kv, mode = 'fx1') {
      const cur = await (await fetch(pedal.base + '/sw/params?bank=' + tag)).json();
      const body = new URLSearchParams({ bank: tag, sw: String(n), mode, layer: '1' });
      for (const x of String((cur.sw_params || {})['sw' + n + '.' + mode] || '').split('|')) { const i = x.indexOf('='); if (i > 0) body.set(x.slice(0, i), x.slice(i + 1)); }
      for (const k in kv) body.set(k, String(kv[k]));
      await fetch(pedal.base + '/sw/params', { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded' } });
    },
    press: (id) => fetch(pedal.base + '/__mock/press?id=' + id),
    // troca o CC (campo num) do STOMP dos SWs de um preset: { 1: 17, 2: 18 }
    async setSwNums(tag, map) {
      const cur = await (await fetch(pedal.base + '/sw/params?bank=' + tag)).json();
      for (const [n, num] of Object.entries(map)) {
        const line = cur.sw_params && cur.sw_params['sw' + n + '.fx1'];
        if (!line) continue;
        const body = new URLSearchParams({ bank: tag, sw: String(n), mode: 'fx1', layer: '1' });
        for (const kv of line.split('|')) { const i = kv.indexOf('='); if (i > 0) body.set(kv.slice(0, i), kv.slice(i + 1)); }
        body.set('num', String(num));
        await fetch(pedal.base + '/sw/params', { method: 'POST', body,
          headers: { 'content-type': 'application/x-www-form-urlencoded' } });
      }
    } };

  for (theme of THEMES) {
    console.log(`\n══ tema ${theme === 'light' ? 'CLARO' : 'ESCURO'} ══`);
    await ctx.reset();
    for (const step of STEPS) {
      if (ONLY.length && step.ids && !step.ids.some((i) => ONLY.includes(i))) continue;
      console.log('\n[' + step.name + ']');
      // cada etapa começa do pedal simulado zerado (semente): o que uma etapa
      // salva — um envio extra aberto, um modo trocado — não vaza pra outra
      await ctx.reset(); await ctx.mockSet('bpm=118&pedal_name=');
      try { await step.run(ctx); }
      catch (e) { console.log('  ! etapa falhou: ' + e.message); }
    }
  }

  if (PART) {   // rodada de UM tema: quem junta é o processo principal
    fs.writeFileSync(PART, JSON.stringify(shots)); proc.kill(); srv.close(); pedal.close(); process.exit(0);
  }
  // ── grava js/snapshots.js (mantém o que não foi recapturado com --only) ──
  writeSnapshots(shots);
  proc.kill(); srv.close(); pedal.close(); process.exit(0);
}

function writeSnapshots(shots) {
  const prev = (() => {
    try { return new Function(fs.readFileSync(path.join(ROOT, 'js', 'snapshots.js'), 'utf8') + '; return MN_SHOTS;')(); }
    catch { return {}; }
  })();
  const merged = ONLY.length ? { ...prev, ...shots } : shots;
  for (const [k, v] of Object.entries(merged)) if (!v || !v.img) delete merged[k];
  fs.writeFileSync(path.join(ROOT, 'js', 'snapshots.js'),
    '/* BFMiDi · Manual — PRINTS do editor (v' + readVersion() + ').\n'
    + '   Gerado por tools/capture_shots.mjs. NAO editar a mao: quando a tela\n'
    + '   do editor mudar, rode a captura de novo.\n'
    + '   { img, light?, w, h, kind?, hot: { seletor: [x, y, w, h] em fracao } } */\n'
    + '/* eslint-disable */\n"use strict";\n\nconst MN_SHOTS = '
    + JSON.stringify(merged, null, 1) + ';\n', 'utf8');
  console.log('\njs/snapshots.js — ' + Object.keys(merged).length + ' prints');
  // arquivos que sobraram de uma captura anterior
  const keep = new Set(Object.values(merged).flatMap((v) => [v.img, v.light].filter(Boolean).map((p) => path.basename(p))));
  if (!ONLY.length) for (const f of fs.readdirSync(SHOT_DIR)) if (!keep.has(f)) fs.unlinkSync(path.join(SHOT_DIR, f));
}

// Os dois temas em paralelo: dois processos deste mesmo script, um por tema.
async function runBoth() {
  const rest = argv.filter((a, i) => a !== '--theme' && argv[i - 1] !== '--theme');
  const parts = ['dark', 'light'].map((t, i) => ({ t, port: i * 10, file: path.join(os.tmpdir(), `bfmidi-shots-${process.pid}-${t}.json`) }));
  await Promise.all(parts.map((p) => new Promise((ok) => {
    const ch = spawn(process.execPath, [fileURLToPath(import.meta.url), ...rest, '--theme', p.t, '--port', String(p.port), '--part', p.file], { stdio: ['ignore', 'pipe', 'inherit'] });
    ch.stdout.on('data', (d) => process.stdout.write(String(d).replace(/^(?=.)/mg, p.t + ' | ')));
    ch.on('close', ok);
  })));
  const read = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return {}; } };
  const [dark, light] = parts.map((p) => read(p.file));
  for (const id in dark) if (light[id]) dark[id].light = light[id].img;
  writeSnapshots(dark);
}

function readVersion() {
  try { return /BFMIDI_FW_VERSION\s+"([^"]+)"/.exec(fs.readFileSync(path.join(REPO, 'BFMiDi_V17.ino'), 'utf8'))[1]; }
  catch { return '?'; }
}

// ══════════════════════════════════════════════════════════════════════
// AS TELAS
// A ORDEM importa: abrir CONFIGURAÇÕES › MODO AMIGÁVEL faz o editor migrar o
// modo amigável para o mapa por canal (e salvar), e o PALCO BFMIDI passa a mostrar
// "MULTIPLE MODE" no subtítulo. Por isso o palco vem antes das configurações.
// Cada etapa abre o que precisa e tira os prints. Os ids casam com o campo
// `shot` dos cards no js/content.js.
// ══════════════════════════════════════════════════════════════════════
const settingsOpen = async ({ H, sleep }, name) => {
  await H(`click('.bf-nav-home')`); await sleep(400);
  if (!await H(`click('.bf-nav-settings')`)) return false;
  await H(`wait('.bf-settings-option', 4000)`);
  const ok = await H(`click('.bf-settings-option', ${JSON.stringify(name)}, true)`);
  await sleep(1300);
  return ok;
};

// Subpáginas (out/2026): quase toda tela de configuração tem uma barra de
// abas de ícone no topo (.bf-subpage-tabs). `tab` = rótulo da aba (null = a
// primeira). Clica sempre, inclusive na primeira: voltar ao MESMO item do menu
// não garante que a tela reabra na primeira aba.
const settingsTab = async ({ H, sleep }, tab) => {
  if (!await H(`wait('.bf-subpage-tabs .bf-icon-tab', 2500)`)) return tab == null;   // tela sem abas (ATUALIZAR)
  const ok = tab == null
    ? await H(`click('.bf-subpage-tabs .bf-icon-tab')`)
    : await H(`click('.bf-subpage-tabs .bf-icon-tab', ${JSON.stringify(tab)}, true)`);
  await sleep(900);
  return ok;
};

// [item do menu, id do print, aba]. Um item pode render mais de um print.
const SETTINGS = [
  ['MODO AMIGÁVEL', 'cfg-amigavel', null], ['MODO AMIGÁVEL', 'cfg-user', 'AVANÇADO'],
  ['FOOTSWITCHES', 'cfg-footswitches', 'FS GLOBAL'], ['FOOTSWITCHES', 'cfg-externos', 'EXTERNOS'],
  ['MODO AMIGÁVEL', 'cfg-perfis', 'PERFIS'],
  ['BANCOS', 'cfg-bancos', null], ['BANCOS', 'cfg-chamada', 'CHAMADA'], ['BANCOS', 'cfg-combos', 'COMBOS'],
  ['TELA', 'cfg-tela', null], ['LEDS', 'cfg-leds', 'CORES'], ['IMAGENS', 'cfg-imagens', null],
  ['HARDWARE', 'cfg-hardware', null], ['HARDWARE', 'cfg-midi-in', 'IN'], ['HARDWARE', 'cfg-midi-out', 'OUT'], ['HARDWARE', 'cfg-status', 'STATUS'],
  ['WIFI', 'cfg-wifi', null], ['WIFI', 'cfg-wifi-conectar', 'CONECTAR'], ['WIFI', 'cfg-wifi-redes', 'REDES'],
  ['HOST', 'cfg-host', null], ['HOST', 'cfg-host-aparelhos', 'APARELHOS'], ['BLUETOOTH', 'cfg-bluetooth', 'FUNÇÃO'], ['EDITOR', 'cfg-editor', null],
  ['ATUALIZAR', 'cfg-atualizar', null], ['BACKUP', 'cfg-backup', null], ['TESTES', 'cfg-testes', null],
  ['RESTAURAR', 'cfg-restaurar', null], ['SUPORTE', 'cfg-suporte', null],
];
// Três setups de exemplo para a aba PERFIS.
const PROFILES_DEMO = 'profiles=1&bank_profile=0,0,0,1,1,1,2,2,0,0&profile_1_name=BANDA&profile_2_name=ESTUDIO&profile_3_name=IGREJA'
  + '&profile_2_channels=9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0&profile_2_used=1&profile_3_channels=8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0&profile_3_used=1';
// Prints de um card ABERTO (toque em EDITAR): [item, aba, título do card, id].
const SETTINGS_CARDS = [
  ['FOOTSWITCHES', 'EXTERNOS', 'EXPRESSÃO EXTERNA', 'cfg-exp'],
];
const MODES = [
  ['STOMP', 'sw-stomp'], ['SPIN', 'sw-spin'], ['RAMP', 'sw-ramp'], ['MOMENT', 'sw-momentary'],
  ['MACROS', 'sw-macros'], ['TAP TEMPO', 'sw-tap'], ['SINGLE', 'sw-single'], ['STEPS', 'sw-steps'],
  ['CONTROL', 'sw-control'], ['INCREM', 'sw-increment'], ['RETORNO', 'sw-spring'], ['ONDA', 'sw-wave'],
  // MUTE saiu do seletor em 18/out/2026 (só aparece em preset antigo); o print
  // sw-mute.webp que já existe continua valendo pro card dele.
];
// Params de exemplo do FS1 em cada modo (a GP-5 está no CANAL 1): 50 Distortion,
// 55 Modulation, 56 Delay, 57 Reverb, 7 Volume do patch, 119 Tap Delay, 58 Afinador.
const MODE_DEMO = {
  spin: { spin_slots: '1:7:40:80:127,0:0:0:64:127,0:0:0:64:127', ch: 1, num: 7, val1: 40, val2: 80, val3: 127, ledu: 1, color: 4, color2: 2, color3: 0 },
  ramp: { ch: 1, num: 7, min_val: 40, max_val: 127, up_ms: 2000, down_ms: 1000 },
  momentary: { mom_slots: '1:57:127:0,0:0:127:0,0:0:127:0,0:0:127:0', ch: 1, num: 57 },
  macros: { mslots: '0:1:50:127:0,0:1:56:127:0,0:0:0:127:0,0:0:0:127:0' },
  tap_tempo: { tslots: '1:119:1,0:0:1,0:0:1', lp_ch: 1, lp_num: 58, bpmt: 1 },
  single: { sslots: '1:1:0:4,0:0:0:0,0:0:0:0,0:0:0:0', lslots: '0:1:58:127,0:0:0:0,0:0:0:0,0:0:0:0' },
  steps: { ch: 1, num: 7, sync: 1 },
  control: { ch: 1, num: 56, ch2: 1, num2: 57, color: 4, color2: 6 },
  increment: { tgt: 2, ch: 1, ini: 0, step: 1, shr: 1 },
  spring: { ch: 1, num: 7, on: 127, off: 80 },
  wave: { ch: 1, num: 7, min_val: 60, max_val: 120 },
};
const goLive = async ({ H, sleep }) => {
  await H(`click('.bf-mobile-home-mode button', 'LIVE', true)`);
  await H(`wait('.bf-sw-card .bf-sw-mode-field', 8000)`);
  await sleep(900);
};
const goPreset = async ({ H, sleep }) => {
  await H(`click('.bf-mobile-home-mode button', 'PRESET', true)`);
  await sleep(900);
};

// Setlist de exemplo do MODO SETLIST (músicas e banda fictícias), do jeito
// que a página da música monta: a letra com os acordes em cima, o refrão que
// volta como a MESMA parte (same), só acordes na intro e no solo, uma música em
// anotações e uma NOTA entre as músicas. O `target` de cada parte é o preset plano da
// controladora (letra*6 + preset: 0 = A1). tipsSeen: as dicas da primeira vez
// não cobrem a tela no print.
const SL_SEED = (() => {
  const now = Date.now();
  const P = (id, type, target, extra = {}) => ({ id, type, label: '', target, color: -1, reps: 1, notes: '',
    mode: 'chords', chords: [], extras: [], ...extra });
  const N = (id, type, target, notes) => P(id, type, target, { mode: 'notes', notes });
  const BT = [{ t: 'pc', ch: 16, n: 4, v: 0, o: 'bt' }];
  const S = (id, type, target, sheet, extra = {}) => P(id, type, target, { mode: 'sheet', sheet, ...extra });
  const VERSE = 'Em               C\nA cidade dorme, a luz ficou pra trás\nG              D\nLevo no bolso o que a gente faz';
  const CHORUS = 'Em            C\nQuando a noite cai na estrada\nG               D\nEu canto pra não me perder\nEm            C\nCada curva é uma chegada\nAm            B7\nCada passo leva a você';
  const songs = [
    { id: 'mnso1', name: 'Noite de Estrada', artist: 'Banda Aurora', key: 'Em', bpm: 120, tags: ['abertura'],
      notes: 'Afinação padrão. Começa sozinho no dedilhado.', notesMode: 'notes', chords: [], updated: now,
      parts: [
        P('mnp11', 'intro', 0, { chords: ['Em', 'C', 'G', 'D'] }),
        S('mnp12', 'verse', 1, VERSE),
        P('mnp13', 'prechorus', 2, { chords: ['Am', 'C', 'D'] }),
        S('mnp14', 'chorus', 3, CHORUS, { extras: BT }),
        P('mnp15', 'solo', 4, { chords: ['Em', 'D', 'C', 'B7'] }),
        S('mnp16', 'chorus', 3, CHORUS, { extras: BT, same: 'mnp14' }),
        P('mnp17', 'outro', 0, { chords: ['Em', 'C', 'Em'] }),
      ] },
    { id: 'mnso4', note: 1, name: 'Apresentar a banda', artist: '', key: '', bpm: 0, tags: [], notes: '', notesMode: 'notes', chords: [], updated: now,
      parts: [P('mnp41', 'custom', -1, { mode: 'notes', notes: 'Apresentar a banda' })] },
    { id: 'mnso2', name: 'Céu de Vidro', artist: 'Banda Aurora', key: 'A', bpm: 96, tags: [],
      notes: '', notesMode: 'notes', chords: [], updated: now,
      parts: [
        N('mnp21', 'intro', 6, 'Teclado sozinho, 4 compassos.'),
        N('mnp22', 'verse', 7, 'Voz e violão. A guitarra entra na volta.'),
        N('mnp23', 'chorus', 8, 'Abre o volume no pedal.\nSegura o último acorde.'),
        N('mnp24', 'outro', 6, 'Termina junto com a bateria.'),
      ] },
    { id: 'mnso3', name: 'Última Chamada', artist: 'Banda Aurora', key: 'D', bpm: 140, tags: [],
      notes: '', notesMode: 'notes', chords: [], updated: now,
      parts: [
        P('mnp31', 'intro', 12, { chords: ['D', 'A', 'Bm', 'G'] }),
        P('mnp32', 'verse', 13, { chords: ['D', 'A', 'Bm', 'G'] }),
        P('mnp33', 'chorus', 14, { chords: ['G', 'A', 'D', 'Bm', 'G', 'A', 'D'] }),
        P('mnp34', 'solo', 15, { chords: ['Bm', 'G', 'D', 'A'] }),
        P('mnp35', 'outro', 12, { chords: ['D', 'G', 'D'] }),
      ] },
  ];
  const setlists = [{ id: 'mnsl1', name: 'Show de Sábado', songs: songs.map((s) => s.id), updated: now }];
  const meta = { active: 'mnsl1', pos: { mnsl1: { song: 0, part: -1 } }, firstUse: now, lastChange: now - 1000,
    lastFullBackup: now, lastSnap: now, lastDaily: now, tipsSeen: now };
  // uma cópia automática de ontem, pra a aba BACKUP não abrir com a lista vazia
  const snap = { at: now - 86400000, reason: 'daily', counts: { songs: songs.length, setlists: setlists.length },
    data: { songs, setlists, meta: { active: meta.active, pos: meta.pos } } };
  return { songs, setlists, meta, snap };
})();

// Grava o setlist de exemplo no IndexedDB do app (mesmo esquema do
// webApp/components/setlist_store.js). Abra a página de novo depois: o app só
// lê o banco ao abrir.
const seedSetlist = (c) => c.ev(`(async function(){
  const seed = ${JSON.stringify(SL_SEED)};
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/\\s+/g, ' ').trim();
  const db = await new Promise((ok, err) => { const rq = indexedDB.open('bfmidi-setlist', 1);
    rq.onupgradeneeded = () => { const d = rq.result;
      if (!d.objectStoreNames.contains('songs')) { const st = d.createObjectStore('songs', { keyPath: 'id' }); st.createIndex('name', '_n'); st.createIndex('artist', '_a'); }
      if (!d.objectStoreNames.contains('setlists')) d.createObjectStore('setlists', { keyPath: 'id' });
      if (!d.objectStoreNames.contains('meta')) d.createObjectStore('meta', { keyPath: 'k' });
      if (!d.objectStoreNames.contains('snapshots')) d.createObjectStore('snapshots', { keyPath: 'at' }); };
    rq.onsuccess = () => ok(rq.result); rq.onerror = () => err(rq.error); rq.onblocked = () => err(new Error('blocked')); });
  const t = db.transaction(['songs', 'setlists', 'meta', 'snapshots'], 'readwrite');
  for (const n of ['songs', 'setlists', 'meta', 'snapshots']) t.objectStore(n).clear();
  for (const s of seed.songs) t.objectStore('songs').put({ ...s, _n: norm(s.name), _a: norm(s.artist) });
  for (const s of seed.setlists) t.objectStore('setlists').put(s);
  for (const [k, v] of Object.entries(seed.meta)) t.objectStore('meta').put({ k, v });
  t.objectStore('snapshots').put(seed.snap);
  await new Promise((ok, err) => { t.oncomplete = ok; t.onerror = () => err(t.error); });
  db.close();
  return seed.songs.length;
})()`);

const theme_isLight = (c) => c.theme() === 'light';
const STEPS = [
  { name: 'PRESET', ids: ['preset-tela', 'preset-console', 'preset-principal', 'preset-display', 'preset-tabbar', 'preset-extras', 'preset-swlist', 'preset-bancos', 'preset-acoes', 'preset-configurar-display', 'preset-sai'],
    async run(c) {
      await c.open('desk');
      await c.H(`wait('.bf-bank-console .bf-preset', 8000)`);
      await c.H(`wait('.bf-np-shortcut.is-device', 15000)`);
      await c.sleep(1200);
      await c.shoot('preset-tela', null, { full: true });
      await c.shoot('preset-console', '.bf-bank-console');
      await c.shoot('preset-swlist', '.bf-swlist', { pad: 6 });
      await c.shoot('preset-principal', '.bf-bank-center-stack', { fit: '.bf-bank-center-stack' });
      await c.shoot('preset-display', '.bf-bank-slot-display', { fit: '.bf-bank-slot-display' });
      await c.shoot('preset-tabbar', '.bf-tabbar', { pad: 8 });
      await c.sleep(1500); await c.shoot('preset-sai', '.bf-pcall', { pad: 6 });
      if (await c.H(`click('.bf-studio-np-extras-btn')`)) {
        await c.sleep(900);
        await c.shoot('preset-extras', '.bf-bank-center-stack');   // EXTRAS acrescenta uma linha
      }
      // seletor de banco (toque no mostrador A1)
      if (await c.H(`click('.bf-bank-tile')`)) {
        await c.H(`wait('.bf-bank-picker', 4000)`); await c.sleep(500);
        await c.shoot('preset-bancos', '.bf-bank-picker');
        await c.key('Escape'); await c.H(`click('.bf-modal-backdrop')`); await c.sleep(400);
      }
      // menu de acoes do rodape (copiar/colar)
      if (await c.H(`click('.bf-tabbar-plus')`)) {
        await c.H(`wait('.bf-tabbar-plus-menu', 4000)`); await c.sleep(500);
        await c.shoot('preset-acoes', ['.bf-tabbar-plus-menu', '.bf-tabbar'], { pad: 8 });
        await c.H(`click('.bf-tabbar-plus')`); await c.sleep(400);
      }
      // CONFIGURAR DISPLAY (o botão embaixo da prévia da tela; desde 17/out/2026
      // substitui o POSICIONAR). O popup é horizontal no PC.
      if (await c.H(`click('.bf-bank-slot-display .bf-dcfg-open')`)) {
        await c.H(`wait('.bf-dcfg', 4000)`); await c.sleep(900);
        await c.shoot('preset-configurar-display', '.bf-dcfg');
        await c.key('Escape'); await c.sleep(500);
      }
    } },
  { name: 'LIVE + MODOS', ids: ['live-tela', 'live-painel', 'live-display', 'sw-picker', 'sw-custom', ...MODES.map((m) => m[1])],
    async run(c) {
      // um comando de exemplo por modo: sem isso o print mostraria NENHUM
      for (const [mode, kv] of Object.entries(MODE_DEMO)) await c.setSw('A1', 1, kv, mode);
      await c.open('desk');
      await goLive(c);
      await c.shoot('live-tela', null, { full: true });
      await c.shoot('live-painel', '.bf-bank-slot-center', { fit: '.bf-bank-slot-center' });
      await c.shoot('live-display', '.bf-bank-slot-display', { fit: '.bf-bank-slot-display' });
      if (await c.H(`click('.bf-sw-mode-field')`)) {
        await c.H(`wait('.bf-sw-mode-modal', 5000)`); await c.sleep(500);
        await c.shoot('sw-picker', '.bf-sw-mode-modal');
        await c.H(`click('.bf-modal-backdrop')`); await c.sleep(400);
      }
      for (const [label, id] of MODES) {
        if (ONLY.length && !ONLY.includes(id)) continue;
        await c.H(`click('.bf-sw-mode-field')`);
        if (!await c.H(`wait('.bf-sw-mode-modal', 5000)`)) { console.log('  ! seletor nao abriu'); continue; }
        await c.sleep(300);
        if (!await c.H(`click('.bf-sw-mode', ${JSON.stringify(label)})`)) { console.log('  ! modo ausente ' + label); continue; }
        await c.H(`waitGone('.bf-sw-mode-modal', 4000)`);
        await c.sleep(900);
        await c.shoot(id, '.bf-bank-slot-center', { fit: '.bf-bank-slot-center' });
      }
      // devolve o SW1 ao STOMP (o resto das etapas usa o preset assim)
      await c.H(`click('.bf-sw-mode-field')`); await c.H(`wait('.bf-sw-mode-modal', 5000)`);
      await c.H(`click('.bf-sw-mode[data-mode="fx1"]')`); await c.sleep(900);
      // VALORES CUSTOM (disco ao lado do CANAL)
      if (!ONLY.length || ONLY.includes('sw-custom')) {
        const ok = await c.ev(`(function(){ var b=[...document.querySelectorAll('.bf-sw-card button')].find(function(x){
          return /custom/i.test((x.getAttribute('aria-label')||'') + ' ' + (x.getAttribute('title')||'')); });
          if (b) { b.click(); return true; } return false; })()`);
        if (ok) { await c.sleep(900); await c.shoot('sw-custom', '.bf-bank-slot-center', { fit: '.bf-bank-slot-center' });
          await c.ev(`(function(){ var b=[...document.querySelectorAll('.bf-sw-card button')].find(function(x){
            return /custom/i.test((x.getAttribute('aria-label')||'') + ' ' + (x.getAttribute('title')||'')); });
            if (b) b.click(); return 1; })()`); await c.sleep(500); }
        else console.log('  ! disco CUSTOM nao achado');
      }
      await goPreset(c);
    } },
  { name: 'EDITORES DE PRESET (GP-5 · TONEX)', ids: ['preset-atalhos', 'deved-gp5', 'deved-gp5-modelo', 'deved-tonex'],
    async run(c) {
      await c.scenario('default');
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-device', 15000)`); await c.sleep(800);
      await c.shoot('preset-atalhos', '.bf-np-shortcuts', { pad: 8 });
      if (await c.H(`click('.bf-np-shortcut.is-gp5')`)) {
        await c.H(`wait('.bf-deved .bf-deved-lcd', 10000)`); await c.sleep(2200);
        await c.shoot('deved-gp5', '.bf-modal.bf-deved');
        if (await c.H(`click('.bf-deved-chip[data-blk="DLY"]')`)) await c.sleep(600);
        await c.key('Escape'); await c.sleep(500);
      } else console.log('  ! atalho GP-5 ausente');
      if (await c.H(`click('.bf-np-shortcut.is-tonex')`)) {
        await c.H(`wait('.bf-deved .bf-deved-lcd', 10000)`); await c.sleep(2200);
        await c.shoot('deved-tonex', '.bf-modal.bf-deved');
        await c.key('Escape'); await c.sleep(500);
      } else console.log('  ! atalho TONEX ausente');
    } },
  { name: 'MODO PALCO', ids: ['stage-1', 'stage-1-barra', 'stage-set-geral', 'stage-set-visual', 'stage-set-p1', 'stage-set-perfis', 'stage-set-p2', 'stage-2', 'stage-2-hold', 'stage-fav'],
    async run(c) {
      await c.scenario('default');
      await c.mockSet('bpm=118');
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-device', 15000)`); await c.sleep(500);
      if (!await c.H(`click('.bf-np-shortcut.is-accent')`)) { console.log('  ! atalho MODO PALCO ausente (o palco so existe no build dos apps: use --editor, ver o topo deste arquivo)'); return; }
      await c.H(`wait('.bf-stage-frame.is-p1', 8000)`); await c.sleep(1500);
      for (const n of [1, 3, 4]) { await c.H(`click('.bf-stage-sw:nth-child(${n})')`); await c.sleep(300); }
      await c.sleep(4800);   // o poll traz o estado novo e a barra de cima some
      await c.shoot('stage-1', '.bf-stage');
      await c.H(`click('.bf-stage-handle')`); await c.sleep(700);
      await c.shoot('stage-1-barra', '.bf-stage');
      // configurações do palco (abre na aba do palco atual)
      if (await c.H(`click('.bf-stage-top button[aria-haspopup="dialog"]')`)) {
        await c.H(`wait('.bf-stage-sheet', 4000)`); await c.sleep(700);
        // painel lateral (Fase 1 do plano do palco): o print pega o palco
        // INTEIRO — a prévia reduzida + o painel —, que é o que o usuário vê.
        await c.shoot('stage-set-p1', '.bf-stage');
        const tabs = [['stage-set-geral', 'g'], ['stage-set-visual', 'v'], ['stage-set-p2', 'p2']];
        for (const [id, n] of tabs) {
          await c.H(`click('.bf-stage-rail [data-cat="${n}"]')`); await c.sleep(id === 'stage-set-p2' ? 2600 : 900);
          await c.shoot(id, '.bf-stage');
        }
        // categoria PERFIS (as categorias são achadas pelo id, data-cat): cria dois
        // perfis só pro print e apaga depois, pra as outras etapas continuarem
        // no perfil único (sem a pílula na barra).
        await c.H(`click('.bf-stage-rail [data-cat="p1"]')`); await c.sleep(700);
        await c.H(`click('.bf-stage-rail [data-cat="pf"]')`); await c.sleep(900);
        const pfAct = (i) => `(function(){ var b=document.querySelectorAll('.bf-stage-pf-acts button')[${i}]; if(b&&!b.disabled){ b.click(); return true; } return false; })()`;
        const pfPick = (last) => `(function(){ var a=document.querySelectorAll('.bf-stage-pf-pick'); var b=a[${last ? 'a.length-1' : '0'}]; if(b) b.click(); })()`;
        for (let k = 0; k < 2; k++) { await c.ev(pfAct(2)); await c.sleep(500); }
        await c.ev(pfPick(false)); await c.sleep(700);
        await c.shoot('stage-set-perfis', '.bf-stage');
        for (let k = 0; k < 2; k++) {
          await c.ev(pfPick(true)); await c.sleep(500);
          await c.ev(pfAct(5)); await c.sleep(300); await c.ev(pfAct(5)); await c.sleep(600);
        }
        await c.key('Escape'); await c.sleep(500);
      }
      // PALCO ESPECIAL com a GP-5
      await c.H(`click('.bf-stage-handle')`); await c.sleep(500);
      if (await c.H(`click('.bf-stage-vseg-b:nth-child(2)')`)) {
        await c.H(`wait('.bf-stage-frame.is-p2 .bf-stage-detail-row', 10000)`); await c.sleep(2500);
        await c.tap('.bf-stage-blk[data-blk="DLY"]'); await c.sleep(4800);
        await c.shoot('stage-2', '.bf-stage');
        // FAVORITOS (Fase 6): troca pro layout Favoritos, escolhe oito controles
        // pela roda, fotografa e devolve o layout Completo (as outras etapas
        // usam o mesmo armazenamento).
        const p2Lay = async (i) => {
          await c.H(`click('.bf-stage-handle')`); await c.sleep(500);
          if (!await c.H(`click('.bf-stage-top button[aria-haspopup="dialog"]')`)) return false;
          await c.H(`wait('.bf-stage-sheet', 4000)`); await c.sleep(600);
          await c.H(`click('.bf-stage-rail [data-cat="p2"]')`); await c.sleep(2600);
          // pelo valor (data-v): alguns layouts saíram da tela e os índices mudaram
          await c.ev(`(function(){ var b=document.querySelector('[data-k="p2Layout"] .bf-stage-card[data-v="${i}"]'); if(b) b.click(); })()`);
          await c.sleep(600);
          await c.key('Escape'); await c.sleep(900);
          return true;
        };
        const favPick = (label) => `(function(){ var b=document.querySelector('.bf-studio-picker-backdrop'); if(!b) return false; var it=[].slice.call(b.querySelectorAll('.bf-studio-picker-item')).find(function(e){ return e.textContent.trim() === ${JSON.stringify(label)}; }); if(it) it.click(); return !!it; })()`;
        if (await p2Lay('fav')) {
          for (const label of ['AMP · Gain', 'AMP · Bass', 'AMP · Treble', 'DST · Ligado', 'DST · Gain', 'DLY · Mix', 'DLY · Time', 'RVB · Mix']) {
            await c.ev(`(function(){ var b=document.querySelector('.bf-stage-favbtn'); if(b&&!b.disabled) b.click(); })()`); await c.sleep(800);
            await c.ev(favPick(label)); await c.sleep(500);
            await c.ev(favPick(label)); await c.sleep(400);   // a roda pode pedir o segundo toque (centralizar, depois confirmar)
            await c.ev(`(function(){ var x=document.querySelector('.bf-studio-picker-backdrop .bf-studio-picker-modal-close'); if(x) x.click(); })()`); await c.sleep(300);
          }
          await c.sleep(4800);   // a barra de cima some
          await c.shoot('stage-fav', '.bf-stage');
          await p2Lay('full');
        }
      } else console.log('  ! botao do PALCO ESPECIAL ausente');
      await c.key('Escape'); await c.sleep(600);
    } },
  // EDITAR O FOOTSWITCH NO PALCO (13/out/2026): segurar o ícone abre o card
  // do SW ao lado do palco. O botão direito do mouse (contextmenu) faz o mesmo
  // e não depende do tempo de segurar. O painel mora num portal fora do
  // .bf-stage, então o print é da tela inteira.
  { name: 'PALCO · EDITAR FOOTSWITCH', ids: ['stage-swedit'],
    async run(c) {
      await c.scenario('default');
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-accent', 12000)`); await c.sleep(600);
      if (!await c.H(`click('.bf-np-shortcut.is-accent')`)) { console.log('  ! atalho MODO PALCO ausente (use --editor com o build dos apps)'); return; }
      await c.H(`wait('.bf-stage-frame.is-p1 .bf-stage-sw', 8000)`); await c.sleep(1500);
      await c.ev(`(function(){ var b=document.querySelector('.bf-stage-sw'); if(!b) return false;
        var r=b.getBoundingClientRect(); b.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true,
          clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, button: 2 })); return true; })()`);
      if (!await c.H(`wait('.bf-stage-swdock', 5000)`)) { console.log('  ! painel do footswitch nao abriu'); await c.key('Escape'); return; }
      await c.sleep(2200);
      await c.shoot('stage-swedit', null, { full: true });
      await c.key('Escape'); await c.sleep(500);
      await c.key('Escape'); await c.sleep(500);
    } },
  // MODO SETLIST (editor "montar o show" desde 22/dez/2026): só no build dos
  // apps (use --editor, ver o topo). As músicas moram no IndexedDB do app
  // ('bfmidi-setlist'), então a etapa SEMEIA um show de exemplo antes de abrir.
  // O botão SETLIST abre a LISTA; o Palco entra na tela do setlist. A música
  // colada fica por ÚLTIMO, porque ela cria uma música.
  { name: 'MODO SETLIST', ids: ['stage-sl-lista', 'stage-sl-editor', 'stage-sl-menu', 'stage-sl-sons', 'stage-sl-parte', 'stage-sl-backup', 'stage-sl', 'stage-set-sl', 'stage-sl-nova'],
    async run(c) {
      const SONG = '.bf-sl-pane.is-song', LIST = '.bf-sl-pane.is-list';
      await c.scenario('default');
      await c.open('desk');
      await seedSetlist(c);
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-accent', 12000)`); await c.sleep(600);
      const abre = async () => {
        if (!await c.H(`click('.bf-np-shortcut[data-shortcut="setlist"]')`)) { console.log('  ! atalho SETLIST ausente (use --editor com o build dos apps)'); return false; }
        const ok = await c.H(`wait('.bf-sl-e-li .bf-sl-e-lib', 8000)`); await c.sleep(900);
        if (!ok) console.log('  ! lista do show vazia (a semente nao entrou?)');
        return ok;
      };
      const fecha = async () => { for (let k = 0; k < 8 && await c.ev(`!!document.querySelector('.bf-sl-dock, .bf-sl-studio, .bf-stage')`); k++) { await c.key('Escape'); await c.sleep(450); } };
      const espera = async (sel, id) => { const ok = await c.H(`wait('${sel}', 5000)`); await c.sleep(700); if (!ok) console.log('  ! ' + id + ': nao abriu ' + sel); return ok; };
      const menu = async (pane, txt) => { await c.H(`click('${pane} .bf-sl-e-topr button[aria-haspopup]')`); await c.sleep(500); const ok = await c.H(`click('.bf-sl-menu-it', '${txt}')`); await c.sleep(600); return ok; };
      if (!await abre()) return;
      // a lista do show com a 1ª música aberta ao lado
      await c.H(`click('.bf-sl-e-li:nth-child(1) .bf-sl-e-lib')`);
      if (await espera(SONG + ' .bf-sl-e-part', 'stage-sl-lista')) {
        await c.shoot('stage-sl-lista', null, { full: true, still: true });
        // a página da música com os acordes abertos: Acorde + uma sílaba
        if (await c.H(`click('${SONG} .bf-sl-e-tools button', 'Acorde')`)) {
          await c.sleep(600);
          await c.tap(SONG + ' .bf-sl-e-part:nth-child(2) .bf-sl-e-ly [data-w], ' + SONG + ' .bf-sl-e-part:nth-child(2) .bf-sl-e-ly span');
          await c.sleep(700);
        }
        await c.shoot('stage-sl-editor', SONG, { still: true });
        await c.H(`click('${SONG} .bf-sl-e-tools button', 'Acorde')`); await c.sleep(400);
        // o nome da parte: tudo o que se faz com ela
        await c.H(`click('${SONG} .bf-sl-e-part:nth-child(4) .bf-sl-e-pn')`);
        if (await espera('.bf-sl-e-rise', 'stage-sl-menu')) {
          await c.shoot('stage-sl-menu', '.bf-sl-e-rise', { still: true });
          await c.H(`click('.bf-sl-e-rise button', 'Mais opções')`);
          if (await espera('.bf-sl-studio', 'stage-sl-parte')) { await c.shoot('stage-sl-parte', null, { full: true, still: true }); await c.key('Escape'); await c.sleep(600); }
        }
        // PISE NO SOM
        if (await menu(SONG, 'Escolher os sons') && await espera('.bf-sl-e-body.is-sounds', 'stage-sl-sons')) {
          await c.H(`click('.bf-sl-e-steps li:nth-child(4) button')`); await c.sleep(600);
          await c.shoot('stage-sl-sons', SONG, { still: true });
          await c.key('Escape'); await c.sleep(500);
        }
      }
      if (await menu(LIST, 'Backup') && await espera(LIST + ' .bf-sl-bk', 'stage-sl-backup')) {
        await c.shoot('stage-sl-backup', LIST, { still: true });
        await c.H(`click('${LIST} .bf-sl-e-top button')`); await c.sleep(600);
      }
      // o PALCO: chama o REFRÃO 1 e espera o mapa chegar na controladora
      // simulada; a barra de cima fica escondida (o selo e o EDITAR SETLIST
      // moram nela — o marcador aponta a alcinha)
      if (await c.H(`wait('${LIST} .bf-sl-e-b.is-stage', 4000)`) && await c.H(`click('${LIST} .bf-sl-e-b.is-stage')`) && await espera('.bf-sl-screen .bf-sl-part', 'stage-sl')) {
        await c.sleep(1200);
        await c.tap('.bf-sl-part:nth-child(4)'); await c.sleep(4800);
        await c.shoot('stage-sl', '.bf-stage');
        // configurações do palco, categoria SETLIST. A alcinha ALTERNA a barra
        if (!await c.ev(`!!document.querySelector('.bf-stage-top.is-open')`)) { await c.H(`click('.bf-stage-handle')`); await c.sleep(600); }
        if (await c.H(`click('.bf-stage-top button[aria-haspopup="dialog"]')`)) {
          await c.H(`wait('.bf-stage-sheet', 4000)`); await c.sleep(700);
          await c.H(`click('.bf-stage-rail [data-cat="sl"]')`); await c.sleep(1200);
          await c.shoot('stage-set-sl', '.bf-stage');
          await c.key('Escape'); await c.sleep(500);
        }
      }
      await fecha();
      // COLAR A CIFRA (letra fictícia): o app separa as partes e acha o tom
      if ((!ONLY.length || ONLY.includes('stage-sl-nova')) && await abre()) {
        await c.H(`click('${LIST} .bf-sl-e-foot button', 'Música')`);
        if (await espera('.bf-sl-e-paste textarea, .bf-sl-pane textarea', 'stage-sl-nova')) {
          await c.ev(`(function(){ document.querySelector('.bf-sl-pane.is-song textarea, .bf-sl-pane textarea').focus(); return 1; })()`);
          await c.cdp.send('Input.insertText', { text: 'Luz da Manhã\nTom: G\n\n[Intro] G  D  Em  C\n\n[Verso]\nG              D\nAbre a janela, deixa o sol entrar\nEm             C\nTem um dia novo querendo começar\n\n[Refrão]\nG            D\nLuz da manhã, vem me chamar\nEm           C\nQue eu tenho muito pra cantar\n\n[Verso]\nG              D\nPega o violão, vem me acompanhar\nEm             C\nQue a rua inteira vai querer dançar\n\n[Refrão]\nG            D\nLuz da manhã, vem me chamar\nEm           C\nQue eu tenho muito pra cantar' });
          await c.sleep(900);
          if (await espera('.bf-sl-e-news', 'stage-sl-nova')) await c.shoot('stage-sl-nova', SONG, { still: true });
        }
        await fecha();
      }
    } },
  // O EDITOR DO SETLIST NO SITE (Site/setlist/, gerada por
  // webApp/build_setlist_site.mjs), com o exemplo da própria página.
  { name: 'SETLIST · SITE', ids: ['site-setlist'],
    async run(c) {
      await c.setVP('desk');
      if (theme_isLight(c)) return;   // a página do site só tem um tema
      await c.cdp.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/__site/setlist/index.html' }); await c.sleep(2500);
      await c.ev(PAGE_HELPERS);
      if (await c.ev(`(function(){ var b=[...document.querySelectorAll('button')].find((x)=>/ver um exemplo/i.test(x.textContent)); if(b) b.click(); return !!b; })()`)) await c.sleep(1200);
      await c.ev(`(function(){ var b=document.querySelector('.bf-sl-e-li:nth-child(1) .bf-sl-e-lib'); if(b) b.click(); return 1; })()`); await c.sleep(900);
      await c.shoot('site-setlist', null, { full: true });
    } },
  // Os comandos de setlist na CHAMADA DE PRESETS (CONFIGURAÇÕES › BANCOS):
  // a lista de ações de uma célula aberta, com o grupo SETLIST no fim.
  // MODO SETLIST: a barra aberta, o celular deitado e a imagem de fundo.
  // A imagem mexe nas configurações do palco: o documento volta no fim.
  { name: 'SETLIST · BARRA, CELULAR E IMAGEM', ids: ['stage-sl-barra', 'stage-sl-land', 'stage-sl-foto'],
    async run(c) {
      const LIST = '.bf-sl-pane.is-list', quer = (...ids) => !ONLY.length || ids.some((i) => ONLY.includes(i));
      const palco = async (vp) => {
        await c.open(vp);
        if (!await c.H(`wait('.bf-np-shortcut[data-shortcut="setlist"]', 12000)`)) { console.log('  ! atalho SETLIST ausente (use --editor com o build dos apps)'); return false; }
        await c.sleep(600);
        await c.H(`click('.bf-np-shortcut[data-shortcut="setlist"]')`);
        await c.H(`wait('${LIST} .bf-sl-e-b.is-stage', 8000)`); await c.sleep(700);
        await c.H(`click('${LIST} .bf-sl-e-b.is-stage')`); await c.sleep(1200);
        // a lista demora a sair da frente: insiste no botão PALCO
        for (let k = 0; k < 4 && await c.ev(`!!document.querySelector('.bf-sl-dock')`); k++) {
          await c.H(`click('.bf-sl-dock .bf-sl-e-b.is-stage')`); await c.sleep(1200);
        }
        const ok = await c.H(`wait('.bf-sl-screen .bf-sl-part', 8000)`);
        if (!ok) { console.log('  ! a tela do setlist nao abriu'); return false; }
        await c.H(`click('.bf-sl-part:nth-child(4)')`); await c.sleep(4800);
        if (await c.ev(`!!document.querySelector('.bf-sl-dock')`)) { console.log('  ! a lista ficou por cima do palco'); return false; }
        return true;
      };
      await c.scenario('default');
      await c.mockSet('bpm=118');
      await c.open('desk');
      await seedSetlist(c);
      const { identifier } = await c.cdp.send('Page.addScriptToEvaluateOnNewDocument',
        { source: 'window.__BFMIDI_WINDOWS_APP = true;' });
      const antes = await c.ev(`localStorage.getItem('bfmidi_stage_v2')`);
      try {
        if (quer('stage-sl-barra', 'stage-sl-foto') && await palco('desk')) {
          await c.H(`click('.bf-stage-handle')`); await c.sleep(700);
          await c.shoot('stage-sl-barra', '.bf-stage');
          await c.H(`click('.bf-stage-top button[title="Configurações do palco"]')`);
          await c.H(`wait('.bf-stage-sheet', 4000)`); await c.sleep(700);
          await c.H(`click('.bf-stage-rail [data-cat="v"]')`); await c.sleep(900);
          const bg = await c.ev(`(function(){ var b=[...document.querySelectorAll('.bf-stage-sheet .bf-stage-bg')].find(function(x){ return /imagem/i.test(x.innerText||''); }); if(b){ b.click(); return true; } return false; })()`);
          if (!bg) console.log('  ! cartao Fundo: IMAGEM ausente');
          await c.sleep(500);
          await c.H(`click('.bf-stage-rail [data-cat="img"]')`); await c.sleep(1400);
          const ok = await c.ev(`(function(){ var t=[...document.querySelectorAll('.bf-stage-imgtile')].find(function(x){ return (x.innerText||'').trim() === 'Holofotes'; }); var b = t && (t.querySelector('button') || t); if(b){ b.click(); return true;} return false; })()`);
          if (!ok) console.log('  ! galeria sem a imagem Holofotes');
          await c.sleep(900);
          await c.key('Escape'); await c.sleep(4800);
          if (bg && ok) await c.shoot('stage-sl-foto', '.bf-stage');
        }
        await c.ev(`(function(v){ if(v===null) localStorage.removeItem('bfmidi_stage_v2'); else localStorage.setItem('bfmidi_stage_v2', v); return 1; })(${JSON.stringify(antes)})`);
        if (quer('stage-sl-land') && await palco('land')) await c.shoot('stage-sl-land', null, { full: true, kind: 'landscape' });
      } finally {
        await c.cdp.send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
      }
    } },
  { name: 'SETLIST · CHAMADA', ids: ['stage-sl-pe'],
    async run(c) {
      await c.scenario('default');
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-device', 15000)`);
      if (!await settingsOpen(c, 'BANCOS')) { console.log('  ! opcao ausente: BANCOS'); return; }
      if (!await settingsTab(c, 'CHAMADA')) { console.log('  ! aba CHAMADA ausente'); return; }
      if (!await c.H(`click('.bf-ck-pc-cell')`)) { console.log('  ! celula da CHAMADA ausente'); return; }
      // Desde 09/nov/2026 a lista de ações é um POPUP por grupo (.bf-pcp); no
      // grupo SETLIST os nomes vêm sem o prefixo "SETLIST: ".
      await c.H(`wait('.bf-pcp', 4000)`); await c.sleep(600);
      await c.ev(`(function(){ var g=document.querySelector('.bf-pcp-grp[data-grp="setlist"]'); if(g) g.scrollIntoView({block:'start'}); })()`);
      await c.sleep(500);
      const opt = '.bf-pcp-grp[data-grp="setlist"] .bf-pcp-opt';
      await c.H(`mark('${opt}', 'CHAMAR PARTE', 'sl-call')`);
      await c.H(`mark('${opt}', 'PRÓXIMA PARTE', 'sl-next')`);
      await c.H(`mark('${opt}', 'PRÓXIMA MÚSICA', 'sl-song')`);
      await c.shoot('stage-sl-pe', '.bf-studio-picker-modal.bf-pcp', { pad: 10 });
    } },
  { name: 'NANO CORTEX', ids: ['deved-nano', 'stage-2-nano'],
    async run(c) {
      await c.scenario('nano');
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-nano-cortex', 15000)`); await c.sleep(600);
      if (await c.H(`click('.bf-np-shortcut.is-nano-cortex')`)) {
        await c.H(`wait('.bf-deved .bf-deved-lcd', 10000)`); await c.sleep(2200);
        await c.shoot('deved-nano', '.bf-modal.bf-deved');
        await c.key('Escape'); await c.sleep(500);
      } else console.log('  ! atalho NANO CORTEX ausente');
      if (await c.H(`click('.bf-np-shortcut.is-accent')`)) {
        await c.H(`wait('.bf-stage-frame.is-p1', 8000)`); await c.sleep(1200);
        await c.H(`click('.bf-stage-handle')`); await c.sleep(500);
        await c.H(`click('.bf-stage-vseg-b:nth-child(2)')`);
        await c.H(`wait('.bf-stage-frame.is-p2 .bf-stage-detail-row', 10000)`); await c.sleep(4800);
        await c.shoot('stage-2-nano', '.bf-stage');
        await c.key('Escape'); await c.sleep(500);
      }
    } },
  { name: 'PALCO NO APP (galeria de fundos)', ids: ['stage-set-img', 'stage-1-foto'],
    async run(c) {
      // finge ser o app de Windows: é o que liga a galeria do app no palco
      const { identifier } = await c.cdp.send('Page.addScriptToEvaluateOnNewDocument',
        { source: 'window.__BFMIDI_WINDOWS_APP = true;' });
      try {
        await c.scenario('default');
        await c.open('desk');
        await c.H(`wait('.bf-np-shortcut.is-accent', 12000)`); await c.sleep(800);
        if (!await c.H(`click('.bf-np-shortcut.is-accent')`)) return;
        await c.H(`wait('.bf-stage-frame.is-p1', 8000)`); await c.sleep(1500);
        await c.H(`click('.bf-stage-handle')`); await c.sleep(500);
        if (await c.H(`click('.bf-stage-top button[aria-haspopup="dialog"]')`)) {
          await c.H(`wait('.bf-stage-sheet', 4000)`); await c.sleep(900);
          // categoria IMAGENS: galeria + recorte
          await c.H(`click('.bf-stage-rail [data-cat="img"]')`); await c.sleep(1400);
          await c.shoot('stage-set-img', '.bf-stage');
          // escolhe uma imagem da galeria e mostra o palco com ela
          const ok = await c.ev(`(function(){ var t=[...document.querySelectorAll('.bf-stage-imgtile')].find(function(x){ return (x.innerText||'').trim() === 'Holofotes'; }); var b = t && (t.querySelector('button') || t); if(b){ b.click(); return true;} return false; })()`);
          await c.sleep(900);
          await c.key('Escape'); await c.sleep(4800);
          if (ok) await c.shoot('stage-1-foto', '.bf-stage');
        }
        await c.key('Escape');
      } finally {
        await c.cdp.send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
      }
    } },
  { name: 'PALCO NO CELULAR (deitado)', ids: ['stage-land', 'stage-land-2'],
    async run(c) {
      await c.scenario('default');
      await c.open('land');
      await c.H(`wait('.bf-np-shortcut.is-accent', 12000)`); await c.sleep(1500);
      if (await c.H(`click('.bf-np-shortcut.is-accent')`)) {
        await c.ev('window.scrollTo(0, 0)');
        await c.H(`wait('.bf-stage-frame.is-p1', 8000)`); await c.sleep(2500);
        await c.shoot('stage-land', null, { full: true, kind: 'landscape' });
        await c.H(`click('.bf-stage-handle')`); await c.sleep(500);
        await c.H(`click('.bf-stage-vseg-b:nth-child(2)')`);
        await c.H(`wait('.bf-stage-frame.is-p2 .bf-stage-detail-row', 10000)`); await c.sleep(4800);
        await c.shoot('stage-land-2', null, { full: true, kind: 'landscape' });
        await c.key('Escape');
      }
    } },
  { name: 'CONEXÃO', ids: ['connect-popup', 'tabbar-offline'],
    async run(c) {
      await c.open('desk', '&__x=1');
      await c.cdp.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html?api=' + encodeURIComponent('http://127.0.0.1:8999') });
      await c.sleep(2500);
      await c.ev(PAGE_HELPERS);
      await c.ev(`(function(){ var s=document.getElementById('mn-cap-css'); if(!s){ s=document.createElement('style'); s.id='mn-cap-css'; document.head.appendChild(s);} s.textContent=${JSON.stringify(CAPTURE_CSS)}; return 1; })()`);
      if (await c.H(`wait('dialog.bf-cx[open], .bf-wifi-dialog.bf-cx', 12000)`)) {
        await c.sleep(1200);
        await c.shoot('connect-popup', 'dialog.bf-cx');
        await c.key('Escape'); await c.sleep(800);
      } else console.log('  ! popup de conexao nao abriu');
      await c.shoot('tabbar-offline', '.bf-tabbar', { pad: 8 });
    } },
  { name: 'AVISOS', ids: ['aviso-virtual', 'tema-popup'],
    async run(c) {
      const base = 'http://127.0.0.1:' + PORT + '/index.html?api=';
      const css = () => c.ev(`(function(){ var s=document.getElementById('mn-cap-css'); if(!s){ s=document.createElement('style'); s.id='mn-cap-css'; document.head.appendChild(s);} s.textContent=${JSON.stringify(CAPTURE_CSS)}; return 1; })()`);
      await c.open('desk');
      // a faixa do pedal virtual aparece 6 s depois de entrar no modo offline
      await c.cdp.send('Page.navigate', { url: base + 'offline' }); await c.sleep(2500); await c.ev(PAGE_HELPERS); await css();
      if (await c.H(`wait('.bf-unit-note.is-virtual', 14000)`)) { await c.sleep(700); await c.shoot('aviso-virtual', '.bf-unit-note.is-virtual', { pad: 8 }); }
      else console.log('  ! faixa do pedal virtual nao apareceu');
      await c.cdp.send('Page.navigate', { url: base + encodeURIComponent(c.pedal.base) + '&palco=1&tema=1' }); await c.sleep(2500); await c.ev(PAGE_HELPERS); await css();
      if (await c.H(`wait('.bf-tp-opts', 9000)`)) { await c.sleep(900); await c.shoot('tema-popup', '.bf-modal:has(.bf-tp-opts)'); }
      else console.log('  ! popup do tema nao abriu');
    } },
  { name: 'CELULAR', ids: ['phone-preset', 'phone-live'],
    async run(c) {
      await c.open('phone');
      await c.H(`wait('.bf-bank-console .bf-preset', 8000)`); await c.sleep(1200);
      await c.shoot('phone-preset', null, { full: true, kind: 'phone' });
      await goLive(c);
      await c.shoot('phone-live', null, { full: true, kind: 'phone' });
      await goPreset(c);
    } },
  { name: 'KEMPER PLAYER', ids: ['ked', 'stage-kemper', 'cfg-kemper', 'cfg-afinador'],
    async run(c) {
      await c.scenario('kemper');
      await c.mockGlobal('match_mode=0&match_channel_0=9&kemper_get_names=1');
      await c.mockSet('pedal_name=' + encodeURIComponent('Brit Lead'));
      await c.setSwNums('A1', { 1: 17, 2: 18, 3: 1, 4: 24, 5: 27, 6: 29 });
      await c.open('desk');
      await c.ev(`(function(){ try { localStorage.setItem('bfmidi_kemper_level_v1', '3'); } catch(e){} return 1; })()`);
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-kemper', 15000)`); await c.sleep(600);
      if (await c.H(`click('.bf-np-shortcut.is-kemper')`)) {
        await c.H(`wait('.bf-deved.is-kemper .bf-deved-lcd', 12000)`); await c.sleep(3500);
        await c.shoot('ked', '.bf-modal.bf-deved.is-kemper');
        await c.key('Escape'); await c.sleep(800);
      } else console.log('  ! atalho KEMPER ausente');
      if (await c.H(`click('.bf-np-shortcut.is-accent')`)) {
        await c.H(`wait('.bf-stage-frame.is-p1', 8000)`); await c.sleep(1200);
        await c.H(`click('.bf-stage-handle')`); await c.sleep(500);
        await c.H(`click('.bf-stage-vseg-b:nth-child(2)')`);
        await c.H(`wait('.bf-stage-frame.is-p2', 8000)`); await c.sleep(4800);
        await c.shoot('stage-kemper', '.bf-stage');
        await c.key('Escape'); await c.sleep(500);
      }
      // MODO AMIGÁVEL com o Kemper no canal: aba AFINADOR (opções do
      // afinador) e aba AVANÇADO (o card exclusivo do Kemper)
      if (await settingsOpen(c, 'MODO AMIGÁVEL')) {
        await c.sleep(900);
        if (!ONLY.length || ONLY.includes('cfg-afinador')) {
          if (await settingsTab(c, 'AFINADOR')) await c.shoot('cfg-afinador', '.bf-content', { children: true, tall: true, pad: 14 });
          else console.log('  ! aba AFINADOR ausente');
        }
        if (await settingsTab(c, 'AVANÇADO')) {
          const card = await c.H(`markCard('KEMPER', 'kemper')`);
          if (card) await c.shoot('cfg-kemper', card, { tall: true, pad: 0 });
          else console.log('  ! card KEMPER ausente na aba AVANÇADO');
        } else console.log('  ! aba AVANÇADO ausente');
      }
      await c.mockGlobal('match_mode=6&match_channel_0=6');
      await c.mockSet('pedal_name=');
      await c.setSwNums('A1', { 1: 50, 2: 55, 3: 56, 4: 57, 5: 49, 6: 48 });
    } },
  // ── telas que entraram depois da 15.x ──────────────────────────────
  { name: 'AUTO CONFIG', ids: ['auto-config', 'auto-config-lista'],
    async run(c) {
      await c.open('desk'); await goLive(c);
      if (!await c.H(`click('.bf-sw-auto-btn')`) || !await c.H(`wait('.bf-modal.bf-ac .bf-ac-bcard', 5000)`)) { console.log('  ! AUTO CONFIG nao abriu'); return; }
      await c.sleep(600); await c.shoot('auto-config', '.bf-modal.bf-ac');
      await c.H(`click('.bf-ac-bcard')`);
      if (await c.H(`wait('.bf-ac-item', 5000)`)) { await c.sleep(500); await c.H(`click('.bf-ac-item:nth-child(3)')`); await c.sleep(400); await c.shoot('auto-config-lista', '.bf-modal.bf-ac'); }
      else console.log('  ! lista do AUTO CONFIG nao abriu');
    } },
  { name: 'FOCO', ids: ['foco-preset', 'foco-live'],
    async run(c) {
      await c.open('desk');
      const go = async (id, key) => {
        if (!await c.H(`click('.bf-mode-auto')`) || !await c.H(`wait('.bf-modal.bf-ad', 5000)`)) { console.log('  ! FOCO nao abriu'); return; }
        await c.sleep(2200); await c.press(key); await c.sleep(2600);
        await c.shoot(id, '.bf-modal.bf-ad');
        await c.key('Escape'); await c.sleep(700);
      };
      await go('foco-preset', 'sw2'); await goLive(c); await go('foco-live', 'sw3');
    } },
  { name: 'LISTA DE COMANDOS E SYSEX', ids: ['sw-roda', 'sw-sysex'],
    async run(c) {
      await c.setSw('A1', 2, { num: 152, ch: 1, sx: 'F0411000004F1210000012015DF7', sxo: 'F0411000004F1210000012005EF7' });
      await c.open('desk'); await goLive(c);
      if (await c.H(`click('button.bf-sw-cmd-field')`) && await c.H(`wait('.bf-studio-picker-modal', 5000)`)) {
        await c.sleep(1200); await c.shoot('sw-roda', '.bf-studio-picker-modal'); await c.key('Escape'); await c.H(`click('.bf-studio-picker-modal-close')`); await c.sleep(500);
      } else console.log('  ! roda do comando nao abriu');
      await c.H(`click('.bf-bank-keys button:nth-child(2)')`); await c.sleep(900);
      await c.shoot('sw-sysex', '.bf-bank-slot-center', { fit: '.bf-bank-slot-center' });
    } },
  // As mensagens SysEx prontas de um pedal Livtra (índice 80 = AETHER) na lista de comandos.
  { name: 'SYSEX PRONTO · LIVTRA', ids: ['sw-sysex-pronto'],
    async run(c) {
      await fetch(c.pedal.base + '/config/global', { method: 'POST', body: 'match_channel_0=80', headers: { 'content-type': 'application/x-www-form-urlencoded' } });
      await c.setSw('A1', 2, { num: 152, ch: 1, sx: 'F07D504401000101F7', sxo: 'F07D504401000100F7' });
      await c.open('desk'); await goLive(c);
      await c.H(`click('.bf-bank-keys button:nth-child(2)')`); await c.sleep(900);
      if (await c.H(`click('button.bf-sw-cmd-field')`) && await c.H(`wait('.bf-studio-picker-modal', 5000)`)) {
        await c.sleep(1200); await c.shoot('sw-sysex-pronto', '.bf-studio-picker-modal');
      } else console.log('  ! roda do comando nao abriu');
    } },
  { name: 'EDITORES · GT-1000, AMPERO E TANK-G', ids: ['deved-gt1000', 'deved-ampero', 'deved-tankg'],
    async run(c) {
      for (const sc of ['gt1000', 'ampero', 'tankg']) {
        if (ONLY.length && !ONLY.includes('deved-' + sc)) continue;
        await c.scenario(sc); await c.open('desk');
        if (!await c.H(`wait('.bf-np-shortcut.is-device', 15000)`)) { console.log('  ! atalho ausente: ' + sc); continue; }
        await c.sleep(700);
        await c.H(`click('.bf-np-shortcut.is-device')`);
        if (await c.H(`wait('.bf-deved .bf-deved-lcd', 12000)`)) { await c.sleep(4500); await c.shoot('deved-' + sc, '.bf-modal.bf-deved'); }
        else console.log('  ! editor nao abriu: ' + sc);
        await c.key('Escape'); await c.sleep(500);
      }
    } },
  { name: 'DESIGN MINIMALISTA', ids: ['preset-minimal', 'cfg-tela-mini', 'cfg-tela-extras'],
    async run(c) {
      await c.mockGlobal('min_ui=1&min_accent=6');
      await c.open('desk'); await c.H(`wait('.bf-bank-slot-display .bf-dcfg-open', 8000)`); await c.sleep(900);
      await c.H(`clickIn('.bf-bank-slot-display', 'button', 'LIVE')`); await c.sleep(900);
      await c.shoot('preset-minimal', '.bf-bank-slot-display', { fit: '.bf-bank-slot-display' });
      if (await settingsOpen(c, 'TELA')) { await c.sleep(700);
        const card = await c.H(`markCard('DESIGN MINIMALISTA', 'mini')`);
        // as opções ficam recolhidas no card: abre antes dos prints
        if (card) { await c.H(`clickIn(${JSON.stringify(card)}, 'button', 'VISUAL MINIMALISTA')`); await c.sleep(600); }
        if (card) await c.shoot('cfg-tela-mini', card, { tall: true }); else console.log('  ! card DESIGN MINIMALISTA ausente');
        if (card && await c.H(`clickIn(${JSON.stringify(card)}, 'button', 'EXTRAS')`)) { await c.sleep(700); await c.shoot('cfg-tela-extras', card, { tall: true }); } else console.log('  ! aba EXTRAS ausente'); }
    } },
  { name: 'MENUS NOVOS', ids: ['preset-lote', 'cfg-busca', 'cfg-notas', 'pedal-popup', 'host-avancado'],
    async run(c) {
      await c.open('desk'); await c.H(`wait('.bf-np-shortcut.is-device', 15000)`);
      if (await c.H(`click('.bf-tabbar-plus')`) && await c.H(`wait('.bf-tabbar-plus-menu', 4000)`)) {
        await c.H(`clickIn('.bf-tabbar-plus-menu', 'button', 'SUBSTITUIR CANAL')`);
        if (await c.H(`wait('.bf-modal.bf-bop', 4000)`)) { await c.sleep(600); await c.shoot('preset-lote', '.bf-modal.bf-bop'); await c.key('Escape'); await c.H(`click('.bf-bop .bf-modal-close')`); await c.sleep(500); }
      }
      await c.H(`click('.bf-nav-settings')`); await c.H(`wait('.bf-settings-popup', 4000)`);
      await c.ev(`(function(){ var i=document.querySelector('.bf-settings-search input'); if(i) i.focus(); return 1; })()`);
      await c.cdp.send('Input.insertText', { text: 'canal' }); await c.sleep(900);
      await c.shoot('cfg-busca', '.bf-settings-popup'); await c.H(`click('.bf-settings-close')`); await c.sleep(400);
      if (await settingsOpen(c, 'ATUALIZAR')) { await c.sleep(2500);
        await c.H(`click('.bf-upc-btn.is-notes')`);
        if (await c.H(`wait('.bf-modal.bf-rn', 5000)`)) { await c.sleep(2500); await c.shoot('cfg-notas', '.bf-modal.bf-rn'); await c.key('Escape'); await c.sleep(500); } }
      if (await settingsOpen(c, 'HOST') && await settingsTab(c, 'APARELHOS')) {
        await c.H(`clickIn('.bf-content', 'button', 'AVANÇADO')`);
        if (await c.H(`wait('dialog[open]', 5000)`)) { await c.sleep(2500); await c.shoot('host-avancado', 'dialog[open]'); await c.key('Escape'); }
      }
      await c.mockGlobal('match_mode=0&match_channel_0=0'); await c.open('desk');
      if (await c.H(`wait('.bf-modal.bf-fp', 9000)`)) { await c.sleep(600); await c.shoot('pedal-popup', '.bf-modal.bf-fp'); }
      else console.log('  ! popup SELECIONE O PEDAL nao abriu');
      await c.mockGlobal('match_mode=6&match_channel_0=6');
    } },
  { name: 'ATUALIZADOR ONLINE', ids: ['upd-host', 'upd-identificada', 'upd-gravar', 'upd-pronto'],
    async run(c) {
      if (theme_isLight(c)) return;   // a página só tem um tema (claro, desde 25/dez/2026)
      await c.setVP('desk');
      await c.cdp.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/__upd/index.html?demo=hostonly' });
      await c.sleep(2500); await c.ev(PAGE_HELPERS);
      await c.shoot('upd-host', null, { full: true });
      await c.cdp.send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/__upd/index.html?demo=1' });
      const until = async (js, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await c.ev(js)) return true; await c.sleep(120); } return false; };
      const mode = (m) => `document.documentElement.dataset.mode === '${m}' || (document.querySelector('[data-mode]')||{dataset:{}}).dataset.mode === '${m}'`;
      await c.sleep(1500); await c.ev(PAGE_HELPERS);
      if (!await until(mode('ready'), 15000)) { console.log('  ! demo nao identificou'); return; }
      await c.sleep(1200); await c.shoot('upd-identificada', null, { full: true });
      await c.ev(`(function(){ var b=[...document.querySelectorAll('.actions-main button, .actions button')].find(function(x){ return /atualizar/i.test(x.innerText); }); if(b) b.click(); return !!b; })()`);
      if (await until(`(function(){ var m=document.querySelector('#progN'); return !!m && +m.textContent >= 30; })()`, 40000)) await c.shoot('upd-gravar', null, { full: true });
      else console.log('  ! gravacao nao apareceu');
      if (await until(mode('done'), 60000)) { await c.sleep(1200); await c.shoot('upd-pronto', null, { full: true }); }
    } },
  { name: 'CONFIGURAÇÕES', ids: ['cfg-menu', 'cfg-atualizar-host', ...SETTINGS.map((s) => s[1]), ...SETTINGS_CARDS.map((s) => s[3])],
    async run(c) {
      await c.scenario('default');
      // PERFIS de exemplo só aparecem na aba PERFIS (cfg-perfis)
      await c.open('desk');
      await c.H(`wait('.bf-np-shortcut.is-device', 15000)`);
      await c.H(`click('.bf-nav-settings')`);
      await c.H(`wait('.bf-settings-popup', 4000)`); await c.sleep(500);
      await c.shoot('cfg-menu', '.bf-settings-popup');
      await c.H(`click('.bf-settings-close')`); await c.sleep(300);
      for (const [name, id, tab] of SETTINGS) {
        if (ONLY.length && !ONLY.includes(id) && !(id === 'cfg-atualizar' && ONLY.includes('cfg-atualizar-host'))) continue;
        if (id === 'cfg-perfis') { await c.mockGlobal(PROFILES_DEMO); await c.open('desk'); await c.H(`wait('.bf-np-shortcut', 9000)`); }
        if (id === 'cfg-midi-in') { await c.mockGlobal('dev_ctrl_enabled=1'); await c.open('desk'); await c.H(`wait('.bf-np-shortcut', 9000)`); }   // ligado, mostra os números dos CCs
        if (!await settingsOpen(c, name)) { console.log('  ! opcao ausente: ' + name); continue; }
        await c.sleep(900);
        if (!await settingsTab(c, tab)) { console.log('  ! aba ausente: ' + name + ' › ' + tab); continue; }
        await c.shoot(id, '.bf-content', { children: true, tall: true, pad: 14 });
        if (id === 'cfg-midi-in') { await c.mockGlobal('dev_ctrl_enabled=0'); await c.open('desk'); await c.H(`wait('.bf-np-shortcut', 9000)`); }
        if (id === 'cfg-perfis') { await c.mockGlobal('profiles=0'); await c.open('desk'); await c.H(`wait('.bf-np-shortcut', 9000)`); }
        if (id === 'cfg-atualizar' && (!ONLY.length || ONLY.includes('cfg-atualizar-host'))) {
          if (await c.H(`click('.bf-updx-tab', 'USB HOST')`) || await c.H(`click('.bf-updx-tab:nth-child(2)')`)) {
            await c.sleep(1500);
            await c.shoot('cfg-atualizar-host', '.bf-content', { children: true, tall: true, pad: 14 });
          }
        }
      }
      // cards abertos pelo EDITAR (só os que algum card do manual usa)
      for (const [name, tab, title, id] of SETTINGS_CARDS) {
        if (ONLY.length && !ONLY.includes(id)) continue;
        if (!USED.has(id) && !argv.includes('--all')) continue;
        if (!await settingsOpen(c, name)) { console.log('  ! opcao ausente: ' + name); continue; }
        await c.sleep(700);
        if (!await settingsTab(c, tab)) { console.log('  ! aba ausente: ' + name + ' › ' + tab); continue; }
        const card = await c.H(`markCard(${JSON.stringify(title)}, ${JSON.stringify(id)})`);
        if (card && await c.H(`clickIn(${JSON.stringify(card)}, 'button, [role=button]', 'EDITAR')`)) {
          await c.sleep(900);
          await c.shoot(id, card, { tall: true });
        } else console.log('  ! ' + id + ' sem EDITAR');
      }
    } },
  { name: 'MINILOOP', ids: ['cfg-host-miniloop', 'miniloop-lista'],
    async run(c) {
      await c.scenario('miniloop'); await c.mockGlobal('match_channel_0=84');
      await c.open('desk');
      if (await settingsOpen(c, 'HOST') && await settingsTab(c, 'APARELHOS')) {
        const card = await c.H(`markCard('BFX MINILOOP', 'ml')`);
        if (card) await c.shoot('cfg-host-miniloop', card, { tall: true }); else console.log('  ! card BFX MiniLoop ausente');
      }
      // a lista de PC do preset, parada nas combinacoes
      await c.open('desk'); await goPreset(c);
      if (await c.H(`click('.bf-studio-np-pill-l.is-pc')`) && await c.H(`wait('.bf-studio-picker-modal', 5000)`)) {
        await c.sleep(900);
        await c.ev(`(function(){ var it=[].slice.call(document.querySelectorAll('.bf-studio-picker-modal .bf-studio-picker-item')).find(function(e){ return /todos os loops desligados/i.test(e.innerText||''); }); if(it) it.scrollIntoView({block:'start'}); return !!it; })()`);
        await c.sleep(500); await c.shoot('miniloop-lista', '.bf-studio-picker-modal'); await c.key('Escape');
      } else console.log('  ! lista de PC nao abriu');
      await c.mockGlobal('match_channel_0=6'); await c.scenario('default');
    } },
];

(THEMES.length > 1 ? runBoth() : main()).catch((e) => { console.error(e); process.exit(1); });
