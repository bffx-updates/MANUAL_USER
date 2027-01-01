/* BFMiDi · Manual — PRINTS do editor (v17.4).
   Gerado por tools/capture_shots.mjs. NAO editar a mao: quando a tela
   do editor mudar, rode a captura de novo.
   { img, light?, w, h, kind?, hot: { seletor: [x, y, w, h] em fracao } } */
/* eslint-disable */
"use strict";

const MN_SHOTS = {
 "preset-tela": {
  "img": "img/shots/preset-tela.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-bank-tile": [
    0.0281,
    0.0422,
    0.1261,
    0.1534
   ],
   ".bf-bank-keys": [
    0.1605,
    0.0422,
    0.1645,
    0.1534
   ],
   ".bf-bank-name-pill": [
    0.0281,
    0.2045,
    0.1986,
    0.0467
   ],
   ".bf-studio-np-pill-l.is-pc": [
    0.3563,
    0.1878,
    0.0391,
    0.0489
   ],
   ".bf-np-sendsto": [
    0.3555,
    0.2489,
    0.2891,
    0.0401
   ],
   ".bf-save": [
    0.6641,
    0.9044,
    0.0469,
    0.0667
   ],
   ".bf-bank-console": [
    0.0187,
    0.0289,
    0.3156,
    0.8489
   ],
   ".bf-swlist": [
    0.0281,
    0.329,
    0.2969,
    0.3124
   ],
   ".bf-bank-center-stack": [
    0.3422,
    0.0289,
    0.3156,
    0.8489
   ],
   ".bf-bank-slot-display": [
    0.6656,
    0.0289,
    0.3156,
    0.8489
   ],
   ".bf-tabbar": [
    0.2813,
    0.8933,
    0.4375,
    0.0889
   ]
  },
  "light": "img/shots/preset-tela.light.webp"
 },
 "preset-console": {
  "img": "img/shots/preset-console.webp",
  "w": 404,
  "h": 764,
  "hot": {
   ".bf-bank-tile": [
    0.0297,
    0.0157,
    0.3995,
    0.1807
   ],
   ".bf-bank-keys": [
    0.449,
    0.0157,
    0.5213,
    0.1807
   ],
   ".bf-bank-name-pill": [
    0.0297,
    0.2069,
    0.6292,
    0.055
   ],
   ".bf-mobile-home-mode": [
    0.0297,
    0.2069,
    0.9406,
    0.055
   ],
   ".bf-mobile-home-layer": [
    0.6787,
    0.2069,
    0.2916,
    0.055
   ]
  },
  "light": "img/shots/preset-console.light.webp"
 },
 "preset-principal": {
  "img": "img/shots/preset-principal.webp",
  "w": 404,
  "h": 482,
  "hot": {
   ".bf-studio-np-pill-l.is-pc": [
    0.0446,
    0.2967,
    0.1238,
    0.0913
   ],
   ".bf-np-sendsto": [
    0.0421,
    0.4108,
    0.9158,
    0.0749
   ],
   ".bf-studio-np-extras-btn": [
    0.75,
    0.2946,
    0.2079,
    0.0954
   ],
   ".bf-np-shortcut.is-accent": [
    0.0668,
    0.5563,
    0.4233,
    0.2653
   ],
   ".bf-np-shortcut.is-device": [
    0.0668,
    0.8382,
    0.4233,
    0.0996
   ]
  },
  "light": "img/shots/preset-principal.light.webp"
 },
 "preset-display": {
  "img": "img/shots/preset-display.webp",
  "w": 404,
  "h": 737,
  "hot": {
   ".bf-grid-screen": [
    0.0347,
    0.019,
    0.9307,
    0.962
   ],
   ".bf-dcfg-open": [
    0.0347,
    0.4905,
    0.9307,
    0.0706
   ],
   ".bf-pcall": [
    0.0347,
    0.5773,
    0.9307,
    0.4037
   ]
  },
  "light": "img/shots/preset-display.light.webp"
 },
 "preset-tabbar": {
  "img": "img/shots/preset-tabbar.webp",
  "w": 576,
  "h": 96,
  "hot": {
   ".bf-tabbar-conn": [
    0.0313,
    0.1875,
    0.1042,
    0.625
   ],
   ".bf-nav-settings": [
    0.1563,
    0.1875,
    0.1042,
    0.625
   ],
   ".bf-nav-home": [
    0.2813,
    0.1875,
    0.4375,
    0.625
   ],
   ".bf-tabbar-plus": [
    0.7396,
    0.1875,
    0.1042,
    0.625
   ],
   ".bf-save": [
    0.8646,
    0.1875,
    0.1042,
    0.625
   ]
  },
  "light": "img/shots/preset-tabbar.light.webp"
 },
 "preset-sai": {
  "img": "img/shots/preset-sai.webp",
  "w": 388,
  "h": 310,
  "hot": {},
  "light": "img/shots/preset-sai.light.webp"
 },
 "preset-extras": {
  "img": "img/shots/preset-extras.webp",
  "w": 404,
  "h": 764,
  "hot": {},
  "light": "img/shots/preset-extras.light.webp"
 },
 "preset-bancos": {
  "img": "img/shots/preset-bancos.webp",
  "w": 420,
  "h": 396,
  "hot": {},
  "light": "img/shots/preset-bancos.light.webp"
 },
 "preset-acoes": {
  "img": "img/shots/preset-acoes.webp",
  "w": 576,
  "h": 597,
  "hot": {},
  "light": "img/shots/preset-acoes.light.webp"
 },
 "preset-configurar-display": {
  "img": "img/shots/preset-configurar-display.webp",
  "w": 1180,
  "h": 690,
  "hot": {},
  "light": "img/shots/preset-configurar-display.light.webp"
 },
 "stage-1": {
  "img": "img/shots/stage-1.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-stage-name-big": [
    0.0507,
    0.1623,
    0.3897,
    0.2507
   ],
   ".bf-stage-img": [
    0.4712,
    0.022,
    0.4512,
    0.5179
   ],
   ".bf-stage-sws": [
    0.0248,
    0.5712,
    0.9504,
    0.2244
   ],
   ".bf-stage-fsw": [
    0.02,
    0.8203,
    0.96,
    0.1577
   ],
   ".bf-stage-handle": [
    0.4641,
    0,
    0.0719,
    0.0289
   ]
  },
  "light": "img/shots/stage-1.light.webp"
 },
 "stage-1-barra": {
  "img": "img/shots/stage-1-barra.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-stage-top .bf-stage-pill:first-child": [
    0.1084,
    0.0153,
    0.0725,
    0.0467
   ],
   ".bf-stage-vseg": [
    0.1872,
    0.0153,
    0.291,
    0.0467
   ],
   ".bf-stage-pill.is-tag": [
    0.4844,
    0.0153,
    0.0832,
    0.0467
   ],
   ".bf-stage-top button[aria-haspopup='dialog']": [
    0.5739,
    0.0153,
    0.1447,
    0.0467
   ],
   ".bf-stage-status": [
    0.7249,
    0.0153,
    0.1667,
    0.0467
   ]
  },
  "light": "img/shots/stage-1-barra.light.webp"
 },
 "stage-set-p1": {
  "img": "img/shots/stage-set-p1.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-set-p1.light.webp"
 },
 "stage-set-geral": {
  "img": "img/shots/stage-set-geral.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-set-geral.light.webp"
 },
 "stage-set-visual": {
  "img": "img/shots/stage-set-visual.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-set-visual.light.webp"
 },
 "stage-set-p2": {
  "img": "img/shots/stage-set-p2.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-set-p2.light.webp"
 },
 "stage-set-perfis": {
  "img": "img/shots/stage-set-perfis.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-set-perfis.light.webp"
 },
 "stage-2": {
  "img": "img/shots/stage-2.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-stage-head": [
    0.02,
    0.022,
    0.96,
    0.2115
   ],
   ".bf-stage-chain": [
    0.02,
    0.2555,
    0.96,
    0.2765
   ],
   ".bf-stage-model": [
    0.02,
    0.5635,
    0.2496,
    0.2252
   ],
   ".bf-stage-knobs": [
    0.3426,
    0.5635,
    0.5645,
    0.2252
   ],
   ".bf-stage-fsw": [
    0.02,
    0.8203,
    0.96,
    0.1577
   ]
  },
  "light": "img/shots/stage-2.light.webp"
 },
 "stage-fav": {
  "img": "img/shots/stage-fav.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-fav.light.webp"
 },
 "ked": {
  "img": "img/shots/ked.webp",
  "w": 1260,
  "h": 880,
  "hot": {
   ".bf-deved-lcd": [
    0.0175,
    0.1011,
    0.2524,
    0.1
   ],
   ".bf-ked-notes": [
    0.0175,
    0.2148,
    0.2524,
    0.0949
   ],
   ".bf-deved-chain": [
    0.0175,
    0.3233,
    0.2524,
    0.5051
   ],
   ".bf-deved-actions": [
    0.0175,
    0.8568,
    0.2524,
    0.1182
   ]
  },
  "light": "img/shots/ked.light.webp"
 },
 "stage-kemper": {
  "img": "img/shots/stage-kemper.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-kemper.light.webp"
 },
 "cfg-afinador": {
  "img": "img/shots/cfg-afinador.webp",
  "w": 696,
  "h": 1041,
  "hot": {},
  "light": "img/shots/cfg-afinador.light.webp"
 },
 "cfg-kemper": {
  "img": "img/shots/cfg-kemper.webp",
  "w": 668,
  "h": 560,
  "hot": {},
  "light": "img/shots/cfg-kemper.light.webp"
 },
 "upd-host": {
  "img": "img/shots/upd-host.webp",
  "w": 1280,
  "h": 900,
  "hot": {}
 },
 "upd-identificada": {
  "img": "img/shots/upd-identificada.webp",
  "w": 1280,
  "h": 900,
  "hot": {}
 },
 "deved-gt1000": {
  "img": "img/shots/deved-gt1000.webp",
  "w": 1260,
  "h": 880,
  "hot": {},
  "light": "img/shots/deved-gt1000.light.webp"
 },
 "deved-ampero": {
  "img": "img/shots/deved-ampero.webp",
  "w": 1260,
  "h": 880,
  "hot": {},
  "light": "img/shots/deved-ampero.light.webp"
 },
 "deved-tankg": {
  "img": "img/shots/deved-tankg.webp",
  "w": 1260,
  "h": 880,
  "hot": {},
  "light": "img/shots/deved-tankg.light.webp"
 },
 "preset-minimal": {
  "img": "img/shots/preset-minimal.webp",
  "w": 404,
  "h": 737,
  "hot": {},
  "light": "img/shots/preset-minimal.light.webp"
 },
 "cfg-tela-mini": {
  "img": "img/shots/cfg-tela-mini.webp",
  "w": 668,
  "h": 1448,
  "hot": {},
  "light": "img/shots/cfg-tela-mini.light.webp"
 },
 "cfg-tela-extras": {
  "img": "img/shots/cfg-tela-extras.webp",
  "w": 668,
  "h": 1481,
  "hot": {},
  "light": "img/shots/cfg-tela-extras.light.webp"
 },
 "deved-nano": {
  "img": "img/shots/deved-nano.webp",
  "w": 1260,
  "h": 880,
  "hot": {},
  "light": "img/shots/deved-nano.light.webp"
 },
 "stage-2-nano": {
  "img": "img/shots/stage-2-nano.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-2-nano.light.webp"
 },
 "stage-set-img": {
  "img": "img/shots/stage-set-img.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-set-img.light.webp"
 },
 "stage-land": {
  "img": "img/shots/stage-land.webp",
  "w": 844,
  "h": 390,
  "hot": {},
  "kind": "landscape",
  "light": "img/shots/stage-land.light.webp"
 },
 "connect-popup": {
  "img": "img/shots/connect-popup.webp",
  "w": 420,
  "h": 658,
  "hot": {
   ".bf-cx-radar": [
    0.3214,
    0.1521,
    0.3571,
    0.228
   ],
   ".bf-cx-opt:nth-child(1)": [
    0.0548,
    0.4991,
    0.281,
    0.2736
   ],
   ".bf-cx-opt:nth-child(2)": [
    0.3595,
    0.4991,
    0.281,
    0.2736
   ],
   ".bf-cx-opt:nth-child(3)": [
    0.6643,
    0.4991,
    0.281,
    0.2736
   ],
   ".bf-cx-help-toggle": [
    0.3087,
    0.9103,
    0.3826,
    0.0669
   ]
  },
  "light": "img/shots/connect-popup.light.webp"
 },
 "tabbar-offline": {
  "img": "img/shots/tabbar-offline.webp",
  "w": 576,
  "h": 96,
  "hot": {
   ".bf-tabbar-conn": [
    0.0313,
    0.1875,
    0.1042,
    0.625
   ]
  },
  "light": "img/shots/tabbar-offline.light.webp"
 },
 "aviso-virtual": {
  "img": "img/shots/aviso-virtual.webp",
  "w": 544,
  "h": 62,
  "hot": {},
  "light": "img/shots/aviso-virtual.light.webp"
 },
 "tema-popup": {
  "img": "img/shots/tema-popup.webp",
  "w": 440,
  "h": 564,
  "hot": {},
  "light": "img/shots/tema-popup.light.webp"
 },
 "phone-preset": {
  "img": "img/shots/phone-preset.webp",
  "w": 390,
  "h": 844,
  "hot": {
   ".bf-bank-console": [
    0.0308,
    0.0071,
    0.9385,
    0.2956
   ],
   ".bf-studio-np-headbar": [
    0.0744,
    0.3418,
    0.8513,
    0.0699
   ],
   ".bf-np-shortcuts": [
    0.0744,
    0.6305,
    0.8513,
    0.2346
   ],
   ".bf-tabbar": [
    0.0359,
    0.9076,
    0.9282,
    0.0806
   ]
  },
  "kind": "phone",
  "light": "img/shots/phone-preset.light.webp"
 },
 "live-tela": {
  "img": "img/shots/live-tela.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-bank-tile": [
    0.0281,
    0.0422,
    0.1261,
    0.1534
   ],
   ".bf-bank-keys": [
    0.1605,
    0.0422,
    0.1645,
    0.1534
   ],
   ".bf-sw-mode-field": [
    0.3602,
    0.0544,
    0.2281,
    0.0622
   ],
   ".bf-sw-display-card": [
    0.6656,
    0.0289,
    0.3156,
    0.8489
   ]
  },
  "light": "img/shots/live-tela.light.webp"
 },
 "live-display": {
  "img": "img/shots/live-display.webp",
  "w": 404,
  "h": 573,
  "hot": {
   ".bf-sw-dcard.is-on .bf-sw-dcard-tile": [
    0.1399,
    0.0698,
    0.2624,
    0.185
   ],
   ".bf-sw-dname-font": [
    0.0941,
    0.8464,
    0.8119,
    0.0838
   ],
   ".bf-sw-dcard.is-on .bf-sw-dcard-rows": [
    0.0842,
    0.3396,
    0.3738,
    0.2897
   ]
  },
  "light": "img/shots/live-display.light.webp"
 },
 "sw-picker": {
  "img": "img/shots/sw-picker.webp",
  "w": 860,
  "h": 612,
  "hot": {},
  "light": "img/shots/sw-picker.light.webp"
 },
 "sw-stomp": {
  "img": "img/shots/sw-stomp.webp",
  "w": 404,
  "h": 835,
  "hot": {
   ".bf-sw-gest": [
    0.0569,
    0.1222,
    0.8861,
    0.1881
   ],
   ".bf-typebtn-row": [
    0.0866,
    0.3804,
    0.8267,
    0.0862
   ],
   ".bf-sw-acts": [
    0.0866,
    0.481,
    0.8267,
    0.0838
   ],
   ".bf-sw-opt-card": [
    0.0569,
    0.5984,
    0.8861,
    0.3274
   ]
  },
  "light": "img/shots/sw-stomp.light.webp"
 },
 "sw-spin": {
  "img": "img/shots/sw-spin.webp",
  "w": 404,
  "h": 1565,
  "hot": {},
  "light": "img/shots/sw-spin.light.webp"
 },
 "sw-ramp": {
  "img": "img/shots/sw-ramp.webp",
  "w": 404,
  "h": 1357,
  "hot": {},
  "light": "img/shots/sw-ramp.light.webp"
 },
 "sw-momentary": {
  "img": "img/shots/sw-momentary.webp",
  "w": 404,
  "h": 874,
  "hot": {},
  "light": "img/shots/sw-momentary.light.webp"
 },
 "sw-custom": {
  "img": "img/shots/sw-custom.webp",
  "w": 404,
  "h": 1089,
  "hot": {},
  "light": "img/shots/sw-custom.light.webp"
 },
 "auto-config": {
  "img": "img/shots/auto-config.webp",
  "w": 560,
  "h": 586,
  "hot": {},
  "light": "img/shots/auto-config.light.webp"
 },
 "auto-config-lista": {
  "img": "img/shots/auto-config-lista.webp",
  "w": 560,
  "h": 788,
  "hot": {},
  "light": "img/shots/auto-config-lista.light.webp"
 },
 "foco-preset": {
  "img": "img/shots/foco-preset.webp",
  "w": 420,
  "h": 634,
  "hot": {},
  "light": "img/shots/foco-preset.light.webp"
 },
 "foco-live": {
  "img": "img/shots/foco-live.webp",
  "w": 420,
  "h": 868,
  "hot": {},
  "light": "img/shots/foco-live.light.webp"
 },
 "sw-roda": {
  "img": "img/shots/sw-roda.webp",
  "w": 590,
  "h": 533,
  "hot": {},
  "light": "img/shots/sw-roda.light.webp"
 },
 "sw-sysex": {
  "img": "img/shots/sw-sysex.webp",
  "w": 404,
  "h": 1129,
  "hot": {},
  "light": "img/shots/sw-sysex.light.webp"
 },
 "cfg-suporte": {
  "img": "img/shots/cfg-suporte.webp",
  "w": 696,
  "h": 377,
  "hot": {},
  "light": "img/shots/cfg-suporte.light.webp"
 },
 "cfg-exp": {
  "img": "img/shots/cfg-exp.webp",
  "w": 668,
  "h": 1872,
  "hot": {},
  "light": "img/shots/cfg-exp.light.webp"
 },
 "stage-swedit": {
  "img": "img/shots/stage-swedit.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-swedit.light.webp"
 },
 "stage-sl-pe": {
  "img": "img/shots/stage-sl-pe.webp",
  "w": 610,
  "h": 611,
  "hot": {
   "[data-mn-mark=\"sl-call\"]": [
    0.0721,
    0.2397,
    0.6098,
    0.1191
   ],
   "[data-mn-mark=\"sl-next\"]": [
    0.0721,
    0.3653,
    0.6098,
    0.1191
   ],
   "[data-mn-mark=\"sl-song\"]": [
    0.0721,
    0.8679,
    0.6098,
    0.1191
   ]
  },
  "light": "img/shots/stage-sl-pe.light.webp"
 },
 "stage-sl-lista": {
  "img": "img/shots/stage-sl-lista.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-sl-e-pick": [
    0.0547,
    0.0111,
    0.1382,
    0.0333
   ],
   ".bf-sl-pane.is-list .bf-sl-e-li:nth-child(1) .bf-sl-e-lib": [
    0.0117,
    0.0799,
    0.3252,
    0.0844
   ],
   ".bf-sl-pane.is-list .bf-sl-e-li:nth-child(2) .bf-sl-e-lib": [
    0.0117,
    0.1643,
    0.3252,
    0.0844
   ],
   ".bf-sl-pane.is-list .bf-sl-e-li:nth-child(1) .bf-sl-e-grip": [
    0.337,
    0.0799,
    0.0359,
    0.0844
   ],
   ".bf-sl-pane.is-list .bf-sl-e-foot": [
    0,
    0.9133,
    0.3846,
    0.0867
   ],
   ".bf-sl-pane.is-list .bf-sl-e-topr .bf-sl-e-ib": [
    0.3393,
    0.0127,
    0.0344,
    0.0489
   ],
   ".bf-sl-pane.is-list .bf-sl-e-b.is-stage": [
    0.2548,
    0.0138,
    0.0782,
    0.0467
   ]
  },
  "light": "img/shots/stage-sl-lista.light.webp"
 },
 "stage-sl-editor": {
  "img": "img/shots/stage-sl-editor.webp",
  "w": 788,
  "h": 900,
  "hot": {
   ".bf-sl-e-name": [
    0.082,
    0.0711,
    0.8376,
    0.0476
   ],
   ".bf-sl-e-facts .bf-sl-e-fact": [
    0.082,
    0.1209,
    0.1337,
    0.0444
   ],
   ".bf-sl-e-part:nth-child(2) .bf-sl-e-pn": [
    0.082,
    0.3053,
    0.679,
    0.0489
   ],
   ".bf-sl-e-part:nth-child(2) .bf-sl-e-snd": [
    0.7737,
    0.3076,
    0.1459,
    0.0444
   ],
   ".bf-sl-e-band .bf-sl-e-bandc": [
    0.082,
    0.7501,
    0.8376,
    0.161
   ],
   ".bf-sl-e-tools": [
    0.082,
    0.9244,
    0.8376,
    0.0667
   ],
   ".bf-sl-pane.is-song .bf-sl-e-topr .bf-sl-e-ib": [
    0.9264,
    0.0111,
    0.0558,
    0.0489
   ]
  },
  "light": "img/shots/stage-sl-editor.light.webp"
 },
 "stage-sl-menu": {
  "img": "img/shots/stage-sl-menu.webp",
  "w": 787,
  "h": 501,
  "hot": {},
  "light": "img/shots/stage-sl-menu.light.webp"
 },
 "stage-sl-parte": {
  "img": "img/shots/stage-sl-parte.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-sl-st-strip": [
    0.0094,
    0.0711,
    0.9812,
    0.0511
   ],
   ".bf-sl-st-part": [
    0.0094,
    0.1333,
    0.3687,
    0.2356
   ],
   ".bf-sl-st-card.is-text": [
    0.0094,
    0.38,
    0.3687,
    0.5444
   ],
   ".bf-sl-st-area": [
    0.389,
    0.1956,
    0.6016,
    0.6354
   ],
   ".bf-sl-st-opts": [
    0.389,
    0.8532,
    0.6016,
    0.1357
   ],
   ".bf-sl-disc": [
    0.0094,
    0.9356,
    0.3333,
    0.0533
   ]
  },
  "light": "img/shots/stage-sl-parte.light.webp"
 },
 "stage-sl-sons": {
  "img": "img/shots/stage-sl-sons.webp",
  "w": 788,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-sl-sons.light.webp"
 },
 "stage-sl-backup": {
  "img": "img/shots/stage-sl-backup.webp",
  "w": 493,
  "h": 900,
  "hot": {
   ".bf-sl-bk-sec:first-child .bf-sl-acts .bf-sl-btn.is-primary": [
    0.0527,
    0.1899,
    0.3324,
    0.0444
   ],
   ".bf-sl-bk-sec:first-child .bf-sl-acts .bf-sl-btn:not(.is-primary)": [
    0.4014,
    0.1899,
    0.2783,
    0.0444
   ],
   ".bf-sl-rows.is-snaps": [
    0.0527,
    0.4142,
    0.8931,
    0.0609
   ]
  },
  "light": "img/shots/stage-sl-backup.light.webp"
 },
 "stage-sl": {
  "img": "img/shots/stage-sl.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-sl-head": [
    0.02,
    0.022,
    0.96,
    0.1697
   ],
   ".bf-sl-parts": [
    0.0085,
    0.1917,
    0.983,
    0.2045
   ],
   ".bf-sl-notes": [
    0.02,
    0.3962,
    0.96,
    0.4594
   ],
   ".bf-sl-foot": [
    0.02,
    0.8728,
    0.96,
    0.1052
   ],
   ".bf-sl-head-acts .bf-sl-chip:last-child": [
    0.9263,
    0.1145,
    0.0422,
    0.06
   ],
   ".bf-stage-handle": [
    0.4641,
    0,
    0.0719,
    0.0289
   ]
  },
  "light": "img/shots/stage-sl.light.webp"
 },
 "stage-set-sl": {
  "img": "img/shots/stage-set-sl.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-stage-rail [data-cat=\"sl\"]": [
    0.6609,
    0.2744,
    0.0531,
    0.06
   ],
   "[data-k=\"slLay\"]": [
    0.7305,
    0.1171,
    0.2586,
    0.5177
   ],
   "[data-k=\"#slCur\"]": [
    0.7305,
    0.6504,
    0.2586,
    0.4274
   ],
   ".bf-sl-screen": [
    0.0221,
    0.1696,
    0.612,
    0.6095
   ]
  },
  "light": "img/shots/stage-set-sl.light.webp"
 },
 "stage-sl-nova": {
  "img": "img/shots/stage-sl-nova.webp",
  "w": 788,
  "h": 900,
  "hot": {
   ".bf-sl-e-news": [
    0.082,
    0.1787,
    0.8376,
    0.1433
   ],
   ".bf-sl-e-newsb .is-main": [
    0.0985,
    0.2575,
    0.2599,
    0.0489
   ],
   ".bf-sl-e-part:nth-child(2) .bf-sl-e-pn": [
    0.082,
    0.4797,
    0.7283,
    0.0489
   ],
   ".bf-sl-e-part:nth-child(2) .bf-sl-e-snd": [
    0.823,
    0.4819,
    0.0966,
    0.0444
   ]
  },
  "light": "img/shots/stage-sl-nova.light.webp"
 },
 "cfg-menu": {
  "img": "img/shots/cfg-menu.webp",
  "w": 760,
  "h": 597,
  "hot": {},
  "light": "img/shots/cfg-menu.light.webp"
 },
 "cfg-amigavel": {
  "img": "img/shots/cfg-amigavel.webp",
  "w": 696,
  "h": 663,
  "hot": {},
  "light": "img/shots/cfg-amigavel.light.webp"
 },
 "cfg-user": {
  "img": "img/shots/cfg-user.webp",
  "w": 696,
  "h": 929,
  "hot": {},
  "light": "img/shots/cfg-user.light.webp"
 },
 "cfg-footswitches": {
  "img": "img/shots/cfg-footswitches.webp",
  "w": 696,
  "h": 1490,
  "hot": {},
  "light": "img/shots/cfg-footswitches.light.webp"
 },
 "cfg-externos": {
  "img": "img/shots/cfg-externos.webp",
  "w": 696,
  "h": 1762,
  "hot": {},
  "light": "img/shots/cfg-externos.light.webp"
 },
 "cfg-perfis": {
  "img": "img/shots/cfg-perfis.webp",
  "w": 696,
  "h": 1404,
  "hot": {},
  "light": "img/shots/cfg-perfis.light.webp"
 },
 "cfg-bancos": {
  "img": "img/shots/cfg-bancos.webp",
  "w": 696,
  "h": 1381,
  "hot": {},
  "light": "img/shots/cfg-bancos.light.webp"
 },
 "cfg-chamada": {
  "img": "img/shots/cfg-chamada.webp",
  "w": 696,
  "h": 946,
  "hot": {},
  "light": "img/shots/cfg-chamada.light.webp"
 },
 "cfg-combos": {
  "img": "img/shots/cfg-combos.webp",
  "w": 696,
  "h": 1433,
  "hot": {},
  "light": "img/shots/cfg-combos.light.webp"
 },
 "cfg-tela": {
  "img": "img/shots/cfg-tela.webp",
  "w": 696,
  "h": 1617,
  "hot": {},
  "light": "img/shots/cfg-tela.light.webp"
 },
 "cfg-leds": {
  "img": "img/shots/cfg-leds.webp",
  "w": 696,
  "h": 560,
  "hot": {},
  "light": "img/shots/cfg-leds.light.webp"
 },
 "cfg-imagens": {
  "img": "img/shots/cfg-imagens.webp",
  "w": 696,
  "h": 762,
  "hot": {},
  "light": "img/shots/cfg-imagens.light.webp"
 },
 "cfg-hardware": {
  "img": "img/shots/cfg-hardware.webp",
  "w": 696,
  "h": 656,
  "hot": {},
  "light": "img/shots/cfg-hardware.light.webp"
 },
 "cfg-status": {
  "img": "img/shots/cfg-status.webp",
  "w": 696,
  "h": 1161,
  "hot": {},
  "light": "img/shots/cfg-status.light.webp"
 },
 "cfg-wifi": {
  "img": "img/shots/cfg-wifi.webp",
  "w": 696,
  "h": 751,
  "hot": {
   ".bf-wifi-state-grid, [class*='wifi-state']": [
    0.0503,
    0.4126,
    0.8994,
    0.1545
   ]
  },
  "light": "img/shots/cfg-wifi.light.webp"
 },
 "cfg-wifi-conectar": {
  "img": "img/shots/cfg-wifi-conectar.webp",
  "w": 696,
  "h": 965,
  "hot": {},
  "light": "img/shots/cfg-wifi-conectar.light.webp"
 },
 "cfg-wifi-redes": {
  "img": "img/shots/cfg-wifi-redes.webp",
  "w": 696,
  "h": 721,
  "hot": {},
  "light": "img/shots/cfg-wifi-redes.light.webp"
 },
 "cfg-host": {
  "img": "img/shots/cfg-host.webp",
  "w": 696,
  "h": 1138,
  "hot": {},
  "light": "img/shots/cfg-host.light.webp"
 },
 "cfg-host-aparelhos": {
  "img": "img/shots/cfg-host-aparelhos.webp",
  "w": 696,
  "h": 2359,
  "hot": {},
  "light": "img/shots/cfg-host-aparelhos.light.webp"
 },
 "cfg-bluetooth": {
  "img": "img/shots/cfg-bluetooth.webp",
  "w": 696,
  "h": 533,
  "hot": {},
  "light": "img/shots/cfg-bluetooth.light.webp"
 },
 "cfg-editor": {
  "img": "img/shots/cfg-editor.webp",
  "w": 696,
  "h": 1040,
  "hot": {},
  "light": "img/shots/cfg-editor.light.webp"
 },
 "cfg-atualizar": {
  "img": "img/shots/cfg-atualizar.webp",
  "w": 696,
  "h": 684,
  "hot": {},
  "light": "img/shots/cfg-atualizar.light.webp"
 },
 "cfg-backup": {
  "img": "img/shots/cfg-backup.webp",
  "w": 696,
  "h": 643,
  "hot": {},
  "light": "img/shots/cfg-backup.light.webp"
 },
 "cfg-testes": {
  "img": "img/shots/cfg-testes.webp",
  "w": 696,
  "h": 1016,
  "hot": {},
  "light": "img/shots/cfg-testes.light.webp"
 },
 "cfg-restaurar": {
  "img": "img/shots/cfg-restaurar.webp",
  "w": 696,
  "h": 399,
  "hot": {},
  "light": "img/shots/cfg-restaurar.light.webp"
 },
 "sw-macros": {
  "img": "img/shots/sw-macros.webp",
  "w": 404,
  "h": 1134,
  "hot": {},
  "light": "img/shots/sw-macros.light.webp"
 },
 "sw-tap": {
  "img": "img/shots/sw-tap.webp",
  "w": 404,
  "h": 983,
  "hot": {},
  "light": "img/shots/sw-tap.light.webp"
 },
 "sw-single": {
  "img": "img/shots/sw-single.webp",
  "w": 404,
  "h": 800,
  "hot": {},
  "light": "img/shots/sw-single.light.webp"
 },
 "sw-steps": {
  "img": "img/shots/sw-steps.webp",
  "w": 404,
  "h": 1631,
  "hot": {},
  "light": "img/shots/sw-steps.light.webp"
 },
 "sw-control": {
  "img": "img/shots/sw-control.webp",
  "w": 404,
  "h": 606,
  "hot": {},
  "light": "img/shots/sw-control.light.webp"
 },
 "sw-increment": {
  "img": "img/shots/sw-increment.webp",
  "w": 404,
  "h": 1330,
  "hot": {},
  "light": "img/shots/sw-increment.light.webp"
 },
 "sw-spring": {
  "img": "img/shots/sw-spring.webp",
  "w": 404,
  "h": 768,
  "hot": {},
  "light": "img/shots/sw-spring.light.webp"
 },
 "sw-wave": {
  "img": "img/shots/sw-wave.webp",
  "w": 404,
  "h": 1427,
  "hot": {},
  "light": "img/shots/sw-wave.light.webp"
 },
 "preset-lote": {
  "img": "img/shots/preset-lote.webp",
  "w": 460,
  "h": 581,
  "hot": {},
  "light": "img/shots/preset-lote.light.webp"
 },
 "cfg-busca": {
  "img": "img/shots/cfg-busca.webp",
  "w": 760,
  "h": 597,
  "hot": {},
  "light": "img/shots/cfg-busca.light.webp"
 },
 "cfg-notas": {
  "img": "img/shots/cfg-notas.webp",
  "w": 560,
  "h": 760,
  "hot": {},
  "light": "img/shots/cfg-notas.light.webp"
 },
 "host-avancado": {
  "img": "img/shots/host-avancado.webp",
  "w": 560,
  "h": 868,
  "hot": {},
  "light": "img/shots/host-avancado.light.webp"
 },
 "pedal-popup": {
  "img": "img/shots/pedal-popup.webp",
  "w": 440,
  "h": 419,
  "hot": {},
  "light": "img/shots/pedal-popup.light.webp"
 },
 "preset-atalhos": {
  "img": "img/shots/preset-atalhos.webp",
  "w": 386,
  "h": 220,
  "hot": {
   ".bf-np-shortcut.is-gp5": [
    0.0466,
    0.7001,
    0.443,
    0.2182
   ],
   ".bf-np-shortcut.is-tonex": [
    0.5104,
    0.7001,
    0.443,
    0.2182
   ]
  },
  "light": "img/shots/preset-atalhos.light.webp"
 },
 "deved-gp5": {
  "img": "img/shots/deved-gp5.webp",
  "w": 1260,
  "h": 880,
  "hot": {
   ".bf-deved-lcd": [
    0.0175,
    0.1011,
    0.2524,
    0.0789
   ],
   ".bf-deved-chain": [
    0.0175,
    0.1936,
    0.2524,
    0.5734
   ],
   ".bf-deved-block-head": [
    0.2929,
    0.3295,
    0.677,
    0.0614
   ],
   ".bf-deved-savename": [
    0.0175,
    0.7955,
    0.2524,
    0.05
   ],
   ".bf-deved-actions": [
    0.0175,
    0.8568,
    0.2524,
    0.1182
   ]
  },
  "light": "img/shots/deved-gp5.light.webp"
 },
 "deved-tonex": {
  "img": "img/shots/deved-tonex.webp",
  "w": 1260,
  "h": 880,
  "hot": {},
  "light": "img/shots/deved-tonex.light.webp"
 },
 "site-setlist": {
  "img": "img/shots/site-setlist.webp",
  "w": 1280,
  "h": 900,
  "hot": {}
 },
 "upd-gravar": {
  "img": "img/shots/upd-gravar.webp",
  "w": 1280,
  "h": 900,
  "hot": {}
 },
 "stage-sl-land": {
  "img": "img/shots/stage-sl-land.webp",
  "w": 844,
  "h": 390,
  "hot": {},
  "kind": "landscape",
  "light": "img/shots/stage-sl-land.light.webp"
 },
 "stage-sl-barra": {
  "img": "img/shots/stage-sl-barra.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-stage-top .bf-stage-pill:first-child": [
    0.113,
    0.0153,
    0.0725,
    0.0467
   ],
   ".bf-stage-vseg": [
    0.1917,
    0.0153,
    0.291,
    0.0467
   ],
   ".bf-stage-pill.is-tag": [
    0.489,
    0.0153,
    0.0863,
    0.0467
   ],
   ".bf-stage-top button[title='Configurações do palco']": [
    0.5815,
    0.0153,
    0.1447,
    0.0467
   ],
   ".bf-stage-slbadge": [
    0.7325,
    0.0153,
    0.1545,
    0.0467
   ],
   ".bf-stage-slbadge + .bf-stage-pill": [
    0.3448,
    0.0709,
    0.1373,
    0.0467
   ],
   ".bf-stage-status": [
    0.4884,
    0.0709,
    0.1667,
    0.0467
   ]
  },
  "light": "img/shots/stage-sl-barra.light.webp"
 },
 "stage-sl-foto": {
  "img": "img/shots/stage-sl-foto.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-sl-foto.light.webp"
 },
 "boot-abertura": {
  "img": "img/shots/boot-abertura.webp",
  "w": 480,
  "h": 320
 },
 "sw-sysex-pronto": {
  "img": "img/shots/sw-sysex-pronto.webp",
  "w": 590,
  "h": 533,
  "hot": {},
  "light": "img/shots/sw-sysex-pronto.light.webp"
 },
 "cfg-host-miniloop": {
  "img": "img/shots/cfg-host-miniloop.webp",
  "w": 668,
  "h": 467,
  "hot": {},
  "light": "img/shots/cfg-host-miniloop.light.webp"
 },
 "miniloop-lista": {
  "img": "img/shots/miniloop-lista.webp",
  "w": 590,
  "h": 533,
  "hot": {},
  "light": "img/shots/miniloop-lista.light.webp"
 },
 "cfg-midi-in": {
  "img": "img/shots/cfg-midi-in.webp",
  "w": 696,
  "h": 1010,
  "hot": {},
  "light": "img/shots/cfg-midi-in.light.webp"
 },
 "cfg-midi-out": {
  "img": "img/shots/cfg-midi-out.webp",
  "w": 696,
  "h": 1139,
  "hot": {},
  "light": "img/shots/cfg-midi-out.light.webp"
 }
};
