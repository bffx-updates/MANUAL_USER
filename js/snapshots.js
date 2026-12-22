/* BFMiDi · Manual — PRINTS do editor (v16.11).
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
  "h": 466,
  "hot": {
   ".bf-studio-np-pill-l.is-pc": [
    0.0446,
    0.3069,
    0.1238,
    0.0944
   ],
   ".bf-np-sendsto": [
    0.0421,
    0.4249,
    0.9158,
    0.0775
   ],
   ".bf-studio-np-extras-btn": [
    0.75,
    0.3047,
    0.2079,
    0.0987
   ],
   ".bf-np-shortcut.is-accent": [
    0.0668,
    0.5754,
    0.8663,
    0.2403
   ],
   ".bf-np-shortcut.is-device": [
    0.0668,
    0.8329,
    0.4233,
    0.103
   ]
  },
  "light": "img/shots/preset-principal.light.webp"
 },
 "preset-display": {
  "img": "img/shots/preset-display.webp",
  "w": 404,
  "h": 616,
  "hot": {
   ".bf-grid-screen": [
    0.0347,
    0.0227,
    0.9307,
    0.9537
   ],
   ".bf-dcfg-open": [
    0.0347,
    0.5869,
    0.9307,
    0.0844
   ],
   ".bf-dcfg-sum": [
    0.0347,
    0.6875,
    0.9307,
    0.289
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
  "h": 577,
  "hot": {},
  "light": "img/shots/preset-acoes.light.webp"
 },
 "preset-configurar-display": {
  "img": "img/shots/preset-configurar-display.webp",
  "w": 1180,
  "h": 780,
  "hot": {},
  "light": "img/shots/preset-configurar-display.light.webp"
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
  "w": 440,
  "h": 627,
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
 "sw-custom": {
  "img": "img/shots/sw-custom.webp",
  "w": 404,
  "h": 1089,
  "hot": {},
  "light": "img/shots/sw-custom.light.webp"
 },
 "preset-atalhos": {
  "img": "img/shots/preset-atalhos.webp",
  "w": 386,
  "h": 204,
  "hot": {
   ".bf-np-shortcut.is-gp5": [
    0.0466,
    0.6771,
    0.443,
    0.2353
   ],
   ".bf-np-shortcut.is-tonex": [
    0.5104,
    0.6771,
    0.443,
    0.2353
   ]
  },
  "light": "img/shots/preset-atalhos.light.webp"
 },
 "deved-gp5": {
  "img": "img/shots/deved-gp5.webp",
  "w": 1180,
  "h": 820,
  "hot": {
   ".bf-deved-lcd": [
    0.0254,
    0.1024,
    0.239,
    0.0659
   ],
   ".bf-deved-chain": [
    0.022,
    0.1878,
    0.2458,
    0.5549
   ],
   ".bf-deved-block-head": [
    0.3034,
    0.2524,
    0.6525,
    0.0829
   ],
   ".bf-deved-savename": [
    0.022,
    0.7756,
    0.2458,
    0.0537
   ],
   ".bf-deved-actions": [
    0.022,
    0.8415,
    0.2458,
    0.1268
   ]
  },
  "light": "img/shots/deved-gp5.light.webp"
 },
 "deved-tonex": {
  "img": "img/shots/deved-tonex.webp",
  "w": 1180,
  "h": 820,
  "hot": {},
  "light": "img/shots/deved-tonex.light.webp"
 },
 "stage-1": {
  "img": "img/shots/stage-1.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-stage-name-big": [
    0.0507,
    0.1499,
    0.4186,
    0.2867
   ],
   ".bf-stage-img": [
    0.5,
    0.022,
    0.48,
    0.5279
   ],
   ".bf-stage-sws": [
    0.02,
    0.5719,
    0.96,
    0.2264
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
    0.2078
   ],
   ".bf-stage-chain": [
    0.02,
    0.2518,
    0.96,
    0.2801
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
 "stage-swedit": {
  "img": "img/shots/stage-swedit.webp",
  "w": 1280,
  "h": 900,
  "hot": {},
  "light": "img/shots/stage-swedit.light.webp"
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
    0.2581
   ],
   ".bf-sl-parts": [
    0.02,
    0.2973,
    0.96,
    0.1701
   ],
   ".bf-sl-notes": [
    0.02,
    0.4847,
    0.96,
    0.371
   ],
   ".bf-sl-foot": [
    0.02,
    0.8728,
    0.96,
    0.1052
   ],
   ".bf-sl-head-acts .bf-sl-chip:last-child": [
    0.9148,
    0.2029,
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
    0.4797
   ],
   "[data-k=\"#slCur\"]": [
    0.7305,
    0.6124,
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
 "deved-nano": {
  "img": "img/shots/deved-nano.webp",
  "w": 1180,
  "h": 820,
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
  "h": 586,
  "hot": {
   ".bf-cx-radar": [
    0.3214,
    0.1713,
    0.3571,
    0.256
   ],
   ".bf-cx-opt:nth-child(1)": [
    0.0548,
    0.5609,
    0.281,
    0.3072
   ],
   ".bf-cx-opt:nth-child(2)": [
    0.3595,
    0.5609,
    0.281,
    0.3072
   ],
   ".bf-cx-opt:nth-child(3)": [
    0.6643,
    0.5609,
    0.281,
    0.3072
   ],
   ".bf-cx-help-toggle": [
    0.3087,
    0.8988,
    0.3826,
    0.0751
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
    0.2133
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
 "ked": {
  "img": "img/shots/ked.webp",
  "w": 1180,
  "h": 820,
  "hot": {
   ".bf-deved-lcd": [
    0.0254,
    0.1024,
    0.239,
    0.0797
   ],
   ".bf-ked-notes": [
    0.022,
    0.2016,
    0.2458,
    0.1018
   ],
   ".bf-deved-chain": [
    0.022,
    0.3181,
    0.2458,
    0.4905
   ],
   ".bf-deved-actions": [
    0.022,
    0.8415,
    0.2458,
    0.1268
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
 "deved-gt1000": {
  "img": "img/shots/deved-gt1000.webp",
  "w": 1180,
  "h": 820,
  "hot": {},
  "light": "img/shots/deved-gt1000.light.webp"
 },
 "deved-ampero": {
  "img": "img/shots/deved-ampero.webp",
  "w": 1180,
  "h": 820,
  "hot": {},
  "light": "img/shots/deved-ampero.light.webp"
 },
 "preset-minimal": {
  "img": "img/shots/preset-minimal.webp",
  "w": 404,
  "h": 570,
  "hot": {},
  "light": "img/shots/preset-minimal.light.webp"
 },
 "cfg-tela-mini": {
  "img": "img/shots/cfg-tela-mini.webp",
  "w": 668,
  "h": 827,
  "hot": {},
  "light": "img/shots/cfg-tela-mini.light.webp"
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
  "w": 600,
  "h": 774,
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
  "h": 418,
  "hot": {},
  "light": "img/shots/pedal-popup.light.webp"
 },
 "upd-identificada": {
  "img": "img/shots/upd-identificada.webp",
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
 "cfg-menu": {
  "img": "img/shots/cfg-menu.webp",
  "w": 600,
  "h": 774,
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
  "h": 1595,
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
  "h": 653,
  "hot": {},
  "light": "img/shots/cfg-hardware.light.webp"
 },
 "cfg-tempos": {
  "img": "img/shots/cfg-tempos.webp",
  "w": 696,
  "h": 1130,
  "hot": {},
  "light": "img/shots/cfg-tempos.light.webp"
 },
 "cfg-status": {
  "img": "img/shots/cfg-status.webp",
  "w": 696,
  "h": 1154,
  "hot": {},
  "light": "img/shots/cfg-status.light.webp"
 },
 "cfg-wifi": {
  "img": "img/shots/cfg-wifi.webp",
  "w": 696,
  "h": 469,
  "hot": {
   ".bf-wifi-state-grid, [class*='wifi-state']": [
    0.0503,
    0.6607,
    0.8994,
    0.2473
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
  "h": 1927,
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
  "h": 1030,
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
    0.2911
   ],
   ".bf-sl-st-modebody": [
    0.0094,
    0.4356,
    0.3687,
    0.4889
   ],
   ".bf-sl-st-area": [
    0.389,
    0.1956,
    0.6016,
    0.6541
   ],
   ".bf-sl-st-opts": [
    0.389,
    0.8719,
    0.6016,
    0.117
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
 "stage-sl-editor": {
  "img": "img/shots/stage-sl-editor.webp",
  "w": 580,
  "h": 899,
  "hot": {
   ".bf-sl-sh-ttl": [
    0.0241,
    0.0834,
    0.8759,
    0.0571
   ],
   ".bf-sl-sh-mode .bf-sl-seg": [
    0.0241,
    0.1752,
    0.9517,
    0.0601
   ],
   ".bf-sl-blk-main": [
    0.0241,
    0.302,
    0.9517,
    0.069
   ],
   ".bf-sl-blk-pre": [
    0.8414,
    0.3226,
    0.069,
    0.0278
   ],
   ".bf-sl-sh-sub .bf-sl-btn": [
    0.8081,
    0.2508,
    0.1677,
    0.0378
   ],
   ".bf-sl-sh-addbtn": [
    0.0241,
    0.8618,
    0.1466,
    0.0445
   ],
   ".bf-sl-disc": [
    0.0241,
    0.9197,
    0.9517,
    0.0534
   ]
  },
  "light": "img/shots/stage-sl-editor.light.webp"
 },
 "stage-sl-lista": {
  "img": "img/shots/stage-sl-lista.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-sl-sh-head .bf-sl-sh-ttl": [
    0.5578,
    0.0833,
    0.3969,
    0.057
   ],
   ".bf-sl-rows.is-songs .bf-sl-row-main": [
    0.5859,
    0.1559,
    0.3234,
    0.052
   ],
   ".bf-sl-rows.is-songs .bf-sl-grip": [
    0.9141,
    0.1574,
    0.0344,
    0.0489
   ],
   ".bf-sl-rows.is-songs .bf-sl-rx": [
    0.9531,
    0.1597,
    0.0313,
    0.0444
   ],
   ".bf-sl-addsong": [
    0.5578,
    0.3585,
    0.4313,
    0.0533
   ],
   ".bf-sl-sh-head .bf-sl-more": [
    0.9594,
    0.0833,
    0.0297,
    0.0422
   ],
   ".bf-sl-dock-head .is-undo": [
    0.9219,
    0.0133,
    0.0313,
    0.0444
   ]
  },
  "light": "img/shots/stage-sl-lista.light.webp"
 },
 "stage-sl-backup": {
  "img": "img/shots/stage-sl-backup.webp",
  "w": 580,
  "h": 454,
  "hot": {
   ".bf-sl-bk-sec:first-child .bf-sl-acts .bf-sl-btn.is-primary": [
    0.0448,
    0.3918,
    0.2826,
    0.0881
   ],
   ".bf-sl-bk-sec:first-child .bf-sl-acts .bf-sl-btn:not(.is-primary)": [
    0.3412,
    0.3918,
    0.2366,
    0.0881
   ],
   ".bf-sl-rows.is-snaps": [
    0.0448,
    0.798,
    0.9103,
    0.1207
   ]
  },
  "light": "img/shots/stage-sl-backup.light.webp"
 },
 "stage-sl-nova": {
  "img": "img/shots/stage-sl-nova.webp",
  "w": 1280,
  "h": 900,
  "hot": {
   ".bf-sl-st-name": [
    0.0469,
    0.0116,
    0.7,
    0.0297
   ],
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
   ]
  },
  "light": "img/shots/stage-sl-nova.light.webp"
 },
 "upd-host": {
  "img": "img/shots/upd-host.webp",
  "w": 1280,
  "h": 900,
  "hot": {}
 }
};
