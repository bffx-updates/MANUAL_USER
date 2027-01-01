// PEDAL SIMULADO pra captura dos prints do manual.
//
// É o dispositivo virtual do próprio editor (webApp/offline_device.js — o
// MODO OFFLINE) rodando no Node e servido por HTTP, como se fosse uma
// BFMiDi de verdade na rede. O editor abre com `?api=http://127.0.0.1:8932`
// e não sabe a diferença: carrega presets, salva, troca de modo, mostra os
// aparelhos USB. Nada encosta em pedal nenhum.
//
// Por cima do dispositivo virtual vão três coisas:
//   . a IDENTIDADE de uma unidade online (/ping, /version, /wifi/status), com
//     valores neutros — o manual é público, então nada de rede de casa real;
//   . a SEMENTE de demonstração: o pacote de fábrica (production/
//     backup_padrao.json) com canal e CC nos footswitches — o de fábrica vem
//     com canal OFF, e SW sem canal não aparece na tela do pedal;
//   . os APARELHOS USB e os editores de preset (mock_devices.mjs): GP-5,
//     TONEX ONE, Nano Cortex e Kemper Player simulados.
//
// Uso isolado (pra abrir o editor na mão e olhar as telas):
//     node tools/mock_pedal.mjs
//     → http://127.0.0.1:8932   (abra o editor com ?api=http://127.0.0.1:8932)
// O tools/capture_shots.mjs importa startMockPedal() e faz isso sozinho.

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..');

// ── semente de demonstração ──────────────────────────────────────────
// CCs da Valeton GP-5 (o pedal escolhido no Modo Amigável da semente), pra
// os campos mostrarem nome em vez de número.
const DEMO_SW = [
  { num: 50, start: 1, color: 0 },  // ON/OFF Distortion
  { num: 55, start: 0, color: 4 },  // ON/OFF Modulation
  { num: 56, start: 1, color: 2 },  // ON/OFF Delay
  { num: 57, start: 1, color: 5 },  // ON/OFF Reverb
  { num: 49, start: 0, color: 3 },  // ON/OFF PRE
  { num: 48, start: 0, color: 1 },  // ON/OFF Noise Gate
];
export function buildDemoSeed(seedPath = path.join(REPO, 'production', 'backup_padrao.json')) {
  const b = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
  for (const tag of Object.keys(b.sw_params || {})) {
    let s = b.sw_params[tag];
    DEMO_SW.forEach((p, i) => {
      const n = i + 1;
      s = s.replace(new RegExp(`(sw${n}\\.fx1:)num=\\d+\\|ch=\\d+\\|(custom=\\d+\\|on=\\d+\\|off=\\d+\\|)start=\\d+(\\|at_preset=\\d+\\|)color=\\d+`),
        `$1num=${p.num}|ch=1|$2start=${p.start}$3color=${p.color}`);
    });
    b.sw_params[tag] = s;
  }
  const gc = b.global_config || (b.global_config = {});
  gc.match_mode = '6';            // Valeton GP-5 no Modo Amigável
  // alguns combos e o início automático, pra tela de BANCOS não sair vazia
  Object.assign(gc, {
    combo_1_2_tap: '11',          // SW_LIVE
    combo_2_3_tap: '10',          // LIGAR/DESLIGAR WI-FI
    combo_4_5_tap: '5',           // DESCER BANCO
    combo_5_6_tap: '4',           // SUBIR BANCO
    auto_start_enabled: '1',
    // chaves do firmware atual que o pacote de fábrica não traz: sem elas o
    // editor mostra "atualize o firmware" no card ENTRADA AUTOMÁTICA NO LIVE
    auto_live: '0', auto_live_ms: '2000',
    // idem no card BANK NA TROCA DE PRESET (GLOBAL > TELA > GERAL)
    preset_card: '0', preset_card_ms: '2000', usb_thru: '0', wifi_auto_off_sec: '90', dev_ctrl_enabled: '0', dev_ctrl_channel: '16', ext_foot_ctrl: 1,
    ampero_get_names: '0', ampero_follow: '0', nano_cortex_follow: '0', kemper_tuner_auto: '0',
    // idem no card GIRAR ÍCONES (GLOBAL > TELA)
    icon_rotation: '0',
    // DESIGN MINIMALISTA (v64): desligado, opcoes no padrao.
    min_ui: '0', min_theme: '0', min_accent: '0', min_bar_color: '0', min_bar: '0', min_on: '0',
    min_icon: '0', min_caption: '0', min_header: '0', min_corners: '1', min_preset_label: '0',
    min_gestures: '0', min_values: '0', min_press: '0', min_fit: '0', min_info: '0', min_big_name: '0',
    // idem no AJUSTE FINO do card BPM NO DISPLAY (GLOBAL > TELA)
    bpm_card_trim: '0',
    exp_enabled: '1', exp_cc: '7', exp_channel: '1',
    // idem na RESPOSTA DO PEDAL (curva do EXP, blob v58)
    exp_curve: '0', exp_curve_pts: '0,25,50,75,100',
    exp_rest: '0', exp_rest_ch: '1', exp_rest_cc: '10', exp_rest_off: '0', exp_rest_on: '127', exp_rest_ms: '500',
  });
  return b;
}

// ── shims de navegador pro offline_device ────────────────────────────
function installShims(seed) {
  const mem = new Map();
  globalThis.localStorage = {
    get length() { return mem.size; },
    key(i) { return [...mem.keys()][i] ?? null; },
    getItem(k) { return mem.has(k) ? mem.get(k) : null; },
    setItem(k, v) { mem.set(k, String(v)); },
    removeItem(k) { mem.delete(k); },
    clear() { mem.clear(); },
  };
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).includes('offline_seed.json')) {
      return new Response(JSON.stringify(seed), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return realFetch(url, init);
  };
}

// STATUS / ULTIMOS MOVIMENTOS (ver /diag/status e /activity abaixo).
const MOCK_T0 = Date.now() - 2 * 3600 * 1000;
let mockActivity = null;
// Teste de botoes / AUTO DETECT do pedal simulado (ver /__mock/press).
let btnTest = { active: false, quiet: false, seq: 0, events: [] };
// Certificado de teste do pedal simulado (ver /hardtest/cert abaixo).
let mockSerial = process.env.BFMIDI_MOCK_NOCERT === '1' ? '' : 'BFX-261023-143207';
let mockCert = process.env.BFMIDI_MOCK_NOCERT === '1' ? null : {
  supported: 1, present: 1, serial: 'BFX-261023-143207', date: '2026-10-23 14:32 -03:00', fw: '15.3', board: 'BFMIDI-S3 8SW+',
  by: 'ADM BFX', id: 'A1B2C3', items: { screen: 1, leds: 1, buttons: 1, exp: 1, midi: 1, wifi: 1, usb: 1, usbhost: 1 },
};

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'Content-Type, X-BFMIDI-Token',
  'access-control-max-age': '600',
  'cache-control': 'no-store',
};

export async function startMockPedal({ port = 8932, seedPath, quiet = false } = {}) {
  installShims(buildDemoSeed(seedPath));
  const off = await import(pathToFileURL(path.join(REPO, 'webApp', 'offline_device.js')).href);
  let mock = null;
  try { mock = await import(pathToFileURL(path.join(HERE, 'mock_devices.mjs')).href); }
  catch (e) { if (!quiet) console.log('mock_devices.mjs ausente — sem aparelhos USB simulados'); }
  const mockState = mock ? mock.createMockDevices() : null;

  // valores de demonstração que o dispositivo virtual não tem
  const live = { bpm: 120, pedalName: '' };
  // Redes salvas (a primeira é a preferida). BFMIDI_MOCK_OLDFW=1 = firmware até a
  // 16.11: sem os contadores de mudança, sem a lista de redes e sem o tempo do Wi-Fi.
  const oldFw = process.env.BFMIDI_MOCK_OLDFW === '1';
  let nets = ['MINHA REDE', 'ESTUDIO 2.4G'];
  const identity = {
    // mac + device_id_legacy: o firmware publica desde out/2026 (o ID antigo era o
    // prefixo da MAC, repetido entre placas). BFMIDI_MOCK_OLDID=1 imita o de antes.
    '/ping': () => (process.env.BFMIDI_MOCK_OLDID === '1'
      ? { ok: true, product: 'BFMIDI', device_id: 'A0ED30', mdns: 'bfmidi.local', mdns_short: 'bfmidi.local', via_ap: false }
      : { ok: true, product: 'BFMIDI', device_id: 'A1B2C3', mdns: 'bfmidi.local',
          mdns_short: 'bfmidi.local', via_ap: false, mac: '30EDA0A1B2C3', device_id_legacy: 'A0ED30' }),
    // BFMIDI_MOCK_FW=14.9 faz o pedal simulado se dizer em dia (pra testar a aba
    // USB HOST do card ATUALIZACAO, que espera a controladora atualizada).
    '/version': () => ({ fw: process.env.BFMIDI_MOCK_FW || '14.5', webapp: process.env.BFMIDI_MOCK_FW || '14.5', chip: 's3', board: 'BFMIDI-S3 8SW+',
      ota: true, usb_ota: true, usb_fs_write: true, running: 'ota_0', ota_max: 3670016,
      fs_total: 5242880, fs_used: 1182000 }),
    '/wifi/status': () => ({ product: 'BFMIDI', device_id: 'A1B2C3', mdns: 'bfmidi.local',
      mdns_short: 'bfmidi.local', ap_ssid: 'BFMIDI_WIFI', ap_ip: '192.168.4.1', sta_connected: true,
      sta_ssid: nets[0] || '', sta_ip: '192.168.0.100', rssi: -54, status_code: 3, reason: 0,
      saved: true, sta_state: 'connected', attempt: 1, legacy: false,
      ...(oldFw ? {} : { nets_max: 4, nets }),
      mac: '30EDA0A1B2C3', device_id_legacy: 'A0ED30' }),
    '/wifi/scan': () => ({ scanning: false, networks: [
      { ssid: 'MINHA REDE', rssi: -54, secure: true, enc: 3 },
      { ssid: 'ESTUDIO 2.4G', rssi: -68, secure: true, enc: 3 },
      { ssid: 'VIZINHO', rssi: -80, secure: true, enc: 4 }] }),
    '/exp/live': () => ({ enabled: 1, raw: 2240, value: 70, out: 70 }),
  };

  const readBody = (req) => new Promise((ok) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => ok(Buffer.concat(chunks)));
  });

  const server = http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') { res.writeHead(204, CORS).end(); return; }
    const u = new URL(req.url, 'http://127.0.0.1');
    const raw = await readBody(req);
    const ctype = String(req.headers['content-type'] || '');
    const bodyText = raw.length ? raw.toString('utf8') : '';
    let bodyObj = {};
    try {
      if (ctype.includes('json')) bodyObj = JSON.parse(bodyText || '{}');
      else if (!ctype.includes('multipart')) bodyObj = Object.fromEntries(new URLSearchParams(bodyText));
    } catch { bodyObj = {}; }
    const send = (status, obj) => {
      res.writeHead(status, { ...CORS, 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(obj));
    };
    try {
      // ── controle da captura (não existe no pedal) ──
      if (u.pathname === '/__mock/scenario') {
        if (mock) mock.setScenario(mockState, u.searchParams.get('name') || 'default');
        return send(200, { ok: true, scenario: u.searchParams.get('name') });
      }
      if (u.pathname === '/__mock/set') {
        if (u.searchParams.has('bpm')) live.bpm = +u.searchParams.get('bpm') || 120;
        if (u.searchParams.has('pedal_name')) live.pedalName = u.searchParams.get('pedal_name');
        // SETLIST: um "pé" de mentira nos comandos PRÓXIMA / ANTERIOR TELA (CC 150/151).
        if (u.searchParams.has('page')) {
          if (+u.searchParams.get('page') < 0) live.pgp = ((live.pgp || 0) + 1) & 255;
          else live.pgn = ((live.pgn || 0) + 1) & 255;
        }
        return send(200, { ok: true });
      }
      if (!oldFw && u.pathname === '/wifi/forget') {
        nets = nets.filter((n) => n !== bodyObj.ssid);
        return send(200, identity['/wifi/status']());
      }
      if (!oldFw && u.pathname === '/wifi/connect') {
        nets = [bodyObj.ssid, ...nets.filter((n) => n !== bodyObj.ssid)].slice(0, 4);
        return send(202, identity['/wifi/status']());
      }
      if (u.pathname === '/__mock/global') {
        const p = new URLSearchParams(u.search);
        return send(200, await off.offlineRoute('POST', '/config/global', p));
      }
      // TESTE DE BOTOES / AUTO DETECT: um "pe" de mentira (13/dez/2026).
      // /__mock/press?id=sw3 = pisa e solta o FS3 (so com o teste ligado).
      if (u.pathname === '/__mock/press') {
        const id = String(u.searchParams.get('id') || 'sw1');
        if (btnTest.active) {
          btnTest.events.push({ seq: ++btnTest.seq, id, down: 1 });
          btnTest.events.push({ seq: ++btnTest.seq, id, down: 0 });
          btnTest.events = btnTest.events.slice(-16);
        }
        return send(200, { ok: true, active: btnTest.active ? 1 : 0 });
      }
      if (u.pathname === '/__mock/reset') {
        await off.offlineResetToSeed();
        if (mock) mock.setScenario(mockState, 'default');
        return send(200, { ok: true });
      }

      if (mock) {
        const r = mock.handleMock(mockState, req.method, u.pathname, u.searchParams,
          { ...Object.fromEntries(u.searchParams), ...bodyObj });
        if (r != null) return send((mock.MOCK_STATUS && r[mock.MOCK_STATUS]) || 200, r);
      }
      if (identity[u.pathname]) return send(200, identity[u.pathname]());
      if (u.pathname === '/hardtest' && req.method === 'POST') {
        const a = { ...Object.fromEntries(u.searchParams), ...bodyObj };
        const mode = String(a.mode || '').toLowerCase();
        if (mode === 'buttons') {
          btnTest = { active: true, quiet: Number(a.quiet) === 1, seq: 0, events: [] };
          if (!quiet) console.log(`[pe] teste de botoes ${btnTest.quiet ? 'QUIET' : ''} ligado`);
          return send(200, { mode: 'buttons', active: 4, pattern: 'auto', interval: 0, seq: 'pc', ch: 0, leds: 24, quiet: btnTest.quiet ? 1 : 0, v: 3 });
        }
        if (mode === 'stop' && btnTest.active) {
          btnTest = { active: false, quiet: false, seq: 0, events: [] };
          return send(200, { mode: 'stop', active: 0, pattern: 'auto', interval: 0, seq: 'pc', ch: 0, leds: 24, quiet: 0, v: 3 });
        }
      }
      if (u.pathname === '/hardtest/buttons') {
        const since = Number(u.searchParams.get('since') || 0);
        const ids = ['sw1', 'sw2', 'sw3', 'sw4', 'sw5', 'sw6', 'live', 'global', 'ext1', 'ext2'];
        return send(200, {
          active: btnTest.active ? 1 : 0, quiet: btnTest.active && btnTest.quiet ? 1 : 0, seq: btnTest.seq,
          buttons: btnTest.active ? ids.map((id) => ({ id, held: 0, ring: id.startsWith('ext') ? 0 : 1 })) : [],
          events: btnTest.active ? btnTest.events.filter((e) => e.seq > since) : [],
        });
      }
      // Tela "ATUALIZANDO" pedida pelo editor (POST /update/screen, 14.9+):
      // o pedal simulado só registra no console (serve pra conferir que o
      // editor chama a rota nos momentos certos).
      if (u.pathname === '/update/screen') {
        const a = { ...Object.fromEntries(u.searchParams), ...bodyObj };
        if (!quiet) console.log(`[tela] /update/screen text=${a.text || '?'} pct=${a.pct ?? '?'}`);
        return send(200, { ok: true });
      }
      if (u.pathname === '/log') {
        res.writeHead(200, { ...CORS, 'content-type': 'text/plain' }).end('');
        return;
      }
      // STATUS e ULTIMOS MOVIMENTOS (SYSTEM > HARDWARE > STATUS, 07/nov/2026):
      // numeros de mentira e uma lista de exemplo relativa a agora.
      if (u.pathname === '/diag/status') {
        const up = Date.now() - MOCK_T0;
        return send(200, { v: 1, fw: 'mock', boot: 1, up, rst: 'LIGOU',
          heap: 151000, heapMin: 138000, heapTot: 338000, heapBlk: 118000,
          psram: 7600000, psramMin: 7400000, psramBlk: 7300000, psramTot: 8388608,
          fsFreeKB: 3920, fsTotKB: 5120, fsFmt: 0, nvsUsed: 114, nvsTot: 756,
          wifi: 2, apSta: 1, apRssi: -48, staRssi: 0, loopMax: 92, loopPh: 'WEB', slowEp: 0,
          stalls: 0, stallMax: 0, nvsStalls: 0, crash: 0, heapLow: 0, staDown: 0, apLeave: 0,
          pressN: 37, pressAvg: 36, pressMax: 61, pressSlow: 0, httpN: 412, httpSlow: 1, httpDrops: 0, httpMax: 380,
          loopPct: 9, idle: 82, top: 'wifi', topPct: 6, allocFail: 0, heapCorrupt: 0, fsFail: 0, nvsFail: 0,
          stackMin: 2810, stackName: 'loopTask' });
      }
      if (u.pathname === '/clock') return send(200, { ok: true });
      if (u.pathname === '/activity/clear') { mockActivity = []; return send(200, { ok: true }); }
      if (u.pathname === '/activity') {
        const now = Math.floor(Date.now() / 1000), up = Math.floor((Date.now() - MOCK_T0) / 1000);
        if (!mockActivity) {
          const ago = (s) => [now - s, 3, Math.max(0, up - s)];
          mockActivity = [
            [now - 86400 * 2, 1, 120, 'u', 'upd', '', 0, -1, 1, 'fw'],
            [now - 86400 * 2 + 60, 2, 30, 'w', 'glb', '', 0, -1, 2, 'match_channels,brightness'],
            [now - 86400 + 300, 2, 900, 'w', 'img', '', 0, -1, 3, '+3,+4,+5'],
            [...ago(3600), 'w', 'pre', 'A1', 0, -1, 1, 'name,bank'],
            [...ago(3300), 'w', 'mode', 'A1', 3, 0, 1, '1>9'],
            [...ago(3290), 'w', 'par', 'A1', 3, 0, 4, 'tap_tempo:num,ch,color'],
            [...ago(3280), 'w', 'dsp', 'A1', 3, 0, 2, 'i,a,A'],
            [...ago(1200), 'u', 'dsp', 'B2', 1, 1, 1, 's,f'],
            [...ago(600), 'w', 'ico', '', 0, -1, 1, '-7'],
          ];
        }
        return send(200, { v: 1, ses: 3, up, clock: 1, now, max: 80, items: mockActivity });
      }
      // CERTIFICADO DE TESTE (HARD_TEST.h): o pedal simulado ja vem com um,
      // pra o card do editor aparecer (BFMIDI_MOCK_NOCERT=1 tira). O POST da
      // pagina TESTE_HARDWARE grava/apaga so na memoria.
      if (u.pathname === '/hardtest/cert') {
        if (req.method === 'POST') {
          const a = { ...Object.fromEntries(u.searchParams), ...bodyObj };
          if (Number(a.clear) === 1) { mockCert = null; return send(200, { ok: true, present: 0, persisted: true, serial: mockSerial }); }
          const items = {};
          for (const k of ['screen', 'leds', 'buttons', 'exp', 'midi', 'wifi', 'usb', 'usbhost']) items[k] = Number(a[k] || 0);
          // O serial e da unidade: como no firmware, so grava se ainda nao tem.
          if (!mockSerial && a.serial) mockSerial = String(a.serial).toUpperCase();
          mockCert = { supported: 1, present: 1, date: String(a.date || ''), fw: 'mock', board: 'BFMIDI-S3 8SW+', by: String(a.by || ''), id: 'A1B2C3', items };
        }
        return send(200, mockCert ? { ...mockCert, serial: mockSerial } : { supported: 1, present: 0, serial: mockSerial });
      }

      const init = { method: req.method };
      if (raw.length && !ctype.includes('multipart')) init.body = bodyText;
      const r = await off.offlineFetch(u.pathname + u.search, init);
      const ct = r.headers.get('content-type') || '';
      if (ct.includes('json')) {
        const j = await r.json();
        if (j && typeof j === 'object' && !Array.isArray(j)) {
          delete j.offline;   // o editor trataria a resposta como "sem pedal"
          if (oldFw) for (const k of ['rev', 'preset_rev', 'global_rev', 'wifi_auto_off_sec']) delete j[k];
          if (u.pathname === '/bank/live' || u.pathname === '/bank/current') {
            j.tap_bpm = live.bpm; j.tap_ms = Math.round(60000 / live.bpm);
            if (live.pedalName) j.pedal_name = live.pedalName;
            if (u.pathname === '/bank/live') { j.sl_pgn = live.pgn || 0; j.sl_pgp = live.pgp || 0; }
          }
        }
        return send(r.status, j);
      }
      const buf = Buffer.from(await r.arrayBuffer());
      res.writeHead(r.status, { ...CORS, 'content-type': ct || 'application/octet-stream' });
      res.end(buf);
    } catch (e) {
      send(e.status || 500, { error: String(e.message || e) });
    }
  });
  await new Promise((ok) => server.listen(port, '127.0.0.1', ok));
  if (!quiet) console.log(`pedal simulado em http://127.0.0.1:${port}` + (mock ? ' (com aparelhos USB)' : ''));
  return { server, base: `http://127.0.0.1:${port}`, close: () => server.close() };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  startMockPedal({ port: Number(process.env.PORT) || 8932 });
}
