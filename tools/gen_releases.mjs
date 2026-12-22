// BFMiDi · Manual — gera js/releases.js (a linha do tempo, tela NOVIDADES).
//
//   node tools/gen_releases.mjs            (rodar a cada release)
//
// Fontes:
//   ../production/release_history.json   a lista oficial (a mesma do atualizador), em português
//   tools/releases_i18n.json             { "<texto em português>": { en, es } }
//   tools/releases_links.json            { "<versão>": ["id-do-card", …] } = "No manual" de cada versão
//
// Texto sem tradução sai em português nos três idiomas (com aviso aqui);
// link para card que não existe para o script.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const { releases } = read('../production/release_history.json');
const i18n = read('tools/releases_i18n.json');
const links = read('tools/releases_links.json');
const content = new Function(fs.readFileSync(path.join(ROOT, 'js/content.js'), 'utf8') + ';return MN_CONTENT;')();
const cards = new Set(content.sections.flatMap((s) => s.cards.map((c) => c.id)));

const missing = [], bad = [];
const L = (pt) => {
  if (!pt) return null;
  const x = i18n[pt];
  if (!x) { missing.push(pt); return { pt }; }
  return { pt, en: x.en, es: x.es };
};
const out = releases.map((r) => {
  const l = (links[r.version] || []).filter((id) => cards.has(id) || (bad.push(`${r.version}: ${id}`), false));
  return { v: r.version, d: r.date || '', t: L(r.title), i: r.items.map(L), l };
});
if (bad.length) { console.error('Card inexistente em releases_links.json:\n  ' + bad.join('\n  ')); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'js/releases.js'),
  '/* GERADO por tools/gen_releases.mjs — não edite. */\n"use strict";\nconst MN_RELEASES = ' + JSON.stringify(out, null, 1) + ';\n');
console.log(`js/releases.js: ${out.length} versões, da ${out[0].v} à ${out[out.length - 1].v}`);
if (missing.length) console.log(`SEM TRADUÇÃO (${missing.length}):\n  ` + missing.map((t) => t.slice(0, 90)).join('\n  '));
