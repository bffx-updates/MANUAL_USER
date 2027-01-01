/* BFMiDi · Manual do Usuário — conteúdo (v17.0)
   ------------------------------------------------------------------
   Escrito PARA a versão atual: descreve a controladora como ela é hoje,
   sem comparar com versões anteriores (a história mora na linha do tempo,
   js/releases.js, gerada por tools/gen_releases.mjs).

   MN_GROUPS  — os grupos do menu lateral (que capítulos vão em cada um).
   MN_HOME    — a página inicial: por onde começar e a lista "Eu quero…".
   MN_CONTENT — os capítulos (sections) e os tópicos (cards) de cada um.

   Tópico (card): id · title · nav (nome curto no menu) · group (subtítulo no
   menu; tópicos seguidos com o mesmo group ficam juntos) · sub (o sentido, ao lado
   do nome curto) · purpose · howto[] ·
   shot (print em img/shots/, tirado por tools/capture_shots.mjs) · fields[]
   (name, type, desc e, se quiser, um print próprio em shot) · notes[] ·
   examples[] · hot[] (marcadores: n = número do campo, sel = seletor CSS
   medido na captura) · see[] (Veja também) · words (palavras só da busca).
   O id é o endereço publicado do tópico: não renomeie.

   Os textos aceitam HTML simples (p, br, strong, em, code, a). Toda string
   visível é uma lang-map {pt, en, es}. */

/* eslint-disable */
"use strict";

const MN_ICONS = {
  home: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  intro: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg>',
  conexao: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9c5.5-5.3 14.5-5.3 20 0"/><path d="M5.5 12.5c3.6-3.4 9.4-3.4 13 0"/><path d="M9 16c1.7-1.6 4.3-1.6 6 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>',
  tela: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  preset: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
  modos: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="7"/><circle cx="12" cy="14" r="2.5"/><path d="M9 3h6M12 3v4"/></svg>',
  global: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9z"/></svg>',
  system: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg>',
  midiin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"/><path d="M3 12h11M10 8l4 4-4 4"/></svg>',
  avancado: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
  primeiro: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>',
  plug: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7V3M15 7V3"/><path d="M6 7h12v4a6 6 0 0 1-6 6 6 6 0 0 1-6-6z"/><path d="M12 17v4"/></svg>',
  palco: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 20l2-7h10l2 7"/><path d="M12 3v6"/><path d="M8.5 5.5L12 9l3.5-3.5"/></svg>',
  setlist: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h9M4 11h6M4 16h5"/><circle cx="15.5" cy="17" r="2.6"/><path d="M18.1 17V6.5l2.9 1.6"/></svg>',
  editores: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><path d="M12 13l3.5-3.5"/><path d="M12 3v1.5M3.5 13H5M19 13h1.5M6 7l1 1M18 7l-1 1"/></svg>'
};

const MN_LINKS = {
 "updater": "https://bffx-updates.github.io/Update_BFMiDi_v17/",
 "site": "https://bfmidi.com.br/"
};

const MN_GROUPS = [
 {
  "title": {
   "pt": "Começar",
   "en": "Get started",
   "es": "Empezar"
  },
  "sections": [
   "acesso",
   "primeiros",
   "primeiro-preset",
   "conexoes"
  ]
 },
 {
  "title": {
   "pt": "Usar a controladora",
   "en": "Using the controller",
   "es": "Usar la controladora"
  },
  "sections": [
   "tela-editor",
   "modo-live",
   "palco",
   "setlist"
  ]
 },
 {
  "title": {
   "pt": "Aparelhos e ajustes",
   "en": "Devices and settings",
   "es": "Aparatos y ajustes"
  },
  "sections": [
   "editores",
   "configuracoes",
   "midi-in",
   "avancado"
  ]
 }
];

const MN_HOME = {
 "title": {
  "pt": "Tudo sobre a sua BFMiDi, do primeiro preset ao palco",
  "en": "Everything about your BFMiDi, from the first preset to the stage",
  "es": "Todo sobre tu BFMiDi, del primer preset al escenario"
 },
 "lead": {
  "pt": "Escolha um assunto ou escreva o que você procura. Os prints são da tela real do editor, e cada número neles leva à explicação.",
  "en": "Pick a topic or type what you're looking for. The screenshots come from the real editor screen, and each number on them takes you to its explanation.",
  "es": "Elige un tema o escribe lo que buscas. Las capturas son de la pantalla real del editor, y cada número en ellas te lleva a la explicación."
 },
 "cta": {
  "pt": "Montar o primeiro preset",
  "en": "Build your first preset",
  "es": "Armar el primer preset"
 },
 "startTitle": {
  "pt": "Acabou de receber a controladora?",
  "en": "Just got your controller?",
  "es": "¿Acabas de recibir la controladora?"
 },
 "ask": [
  {
   "t": {
    "pt": "Conectar",
    "en": "Connect",
    "es": "Conectar"
   },
   "to": "acesso-wifi"
  },
  {
   "t": {
    "pt": "Kemper",
    "en": "Kemper",
    "es": "Kemper"
   },
   "to": "ed-kemper"
  },
  {
   "t": {
    "pt": "Cor do LED",
    "en": "LED color",
    "es": "Color del LED"
   },
   "to": "cfg-leds"
  },
  {
   "t": {
    "pt": "Atualizar",
    "en": "Update",
    "es": "Actualizar"
   },
   "to": "cfg-atualizar"
  },
  {
   "t": {
    "pt": "Algo não responde",
    "en": "Something won’t respond",
    "es": "Algo no responde"
   },
   "to": "adv-socorro"
  }
 ],
 "start": [
  {
   "t": {
    "pt": "Conecte o editor",
    "en": "Connect the editor",
    "es": "Conecta el editor"
   },
   "d": {
    "pt": "Pelo aplicativo, pelo Wi-Fi ou pelo cabo.",
    "en": "With the app, over Wi-Fi or over the cable.",
    "es": "Por la aplicación, por Wi-Fi o por cable."
   },
   "to": "acesso-apps"
  },
  {
   "t": {
    "pt": "Diga qual é o seu pedal",
    "en": "Say which pedal you have",
    "es": "Indica cuál es tu pedal"
   },
   "d": {
    "pt": "Os comandos passam a ter nome.",
    "en": "The commands get names.",
    "es": "Los comandos pasan a tener nombre."
   },
   "to": "cfg-amigavel"
  },
  {
   "t": {
    "pt": "Monte um preset",
    "en": "Build a preset",
    "es": "Arma un preset"
   },
   "d": {
    "pt": "Um toque do pé, um som do pedal.",
    "en": "One tap of your foot, one sound from the pedal.",
    "es": "Un toque del pie, un sonido del pedal."
   },
   "to": "pp-passos"
  },
  {
   "t": {
    "pt": "Dê função aos footswitches",
    "en": "Give the footswitches a job",
    "es": "Dales función a los footswitches"
   },
   "d": {
    "pt": "O AUTO CONFIG pergunta e monta.",
    "en": "AUTO CONFIG asks and sets it up.",
    "es": "AUTO CONFIG pregunta y arma."
   },
   "to": "live-autoconfig"
  }
 ],
 "tasksTitle": {
  "pt": "Eu quero…",
  "en": "I want to…",
  "es": "Quiero…"
 },
 "tasks": [
  {
   "t": {
    "pt": "ligar e desligar um efeito com o pé",
    "en": "turn an effect on and off with my foot",
    "es": "encender y apagar un efecto con el pie"
   },
   "to": "sw-stomp"
  },
  {
   "t": {
    "pt": "bater o tempo do delay",
    "en": "tap the delay tempo",
    "es": "marcar el tempo del delay"
   },
   "to": "sw-tap"
  },
  {
   "t": {
    "pt": "usar o afinador na tela",
    "en": "use the tuner on the screen",
    "es": "usar el afinador en la pantalla"
   },
   "to": "cfg-afinador"
  },
  {
   "t": {
    "pt": "ligar um pedal USB na controladora",
    "en": "connect a USB pedal to the controller",
    "es": "conectar un pedal USB a la controladora"
   },
   "to": "cfg-host"
  },
  {
   "t": {
    "pt": "usar um pedal de expressão",
    "en": "use an expression pedal",
    "es": "usar un pedal de expresión"
   },
   "to": "cfg-exp"
  },
  {
   "t": {
    "pt": "montar o setlist do show",
    "en": "build the setlist for the show",
    "es": "armar el setlist del show"
   },
   "to": "palco-setlist"
  },
  {
   "t": {
    "pt": "trocar os presets pelo computador",
    "en": "change presets from the computer",
    "es": "cambiar los presets desde la computadora"
   },
   "to": "midi-in-device"
  },
  {
   "t": {
    "pt": "atualizar a controladora",
    "en": "update the controller",
    "es": "actualizar la controladora"
   },
   "to": "cfg-atualizar"
  },
  {
   "t": {
    "pt": "fazer um backup de tudo",
    "en": "back up everything",
    "es": "hacer un backup de todo"
   },
   "to": "cfg-backup"
  },
  {
   "t": {
    "pt": "pôr a controladora na rede de casa",
    "en": "put the controller on my home network",
    "es": "poner la controladora en la red de casa"
   },
   "to": "cfg-wifi"
  },
  {
   "t": {
    "pt": "mudar o que aparece na tela do pedal",
    "en": "change what appears on the pedal screen",
    "es": "cambiar lo que aparece en la pantalla del pedal"
   },
   "to": "tela-posicionar"
  },
  {
   "t": {
    "pt": "resolver: nada acontece no aparelho",
    "en": "fix it: nothing happens on the device",
    "es": "resolver: no pasa nada en el equipo"
   },
   "to": "adv-socorro"
  }
 ]
};

const MN_CONTENT = {
 "title": {
  "pt": "Manual da BFMiDi",
  "en": "BFMiDi manual",
  "es": "Manual de la BFMiDi"
 },
 "tagline": {
  "pt": "Tudo o que você precisa para configurar e tocar com a sua controladora BFMiDi (versão 17.0): do primeiro acesso ao editor até os footswitches, o Modo Palco, o Modo Setlist e os editores de preset da Valeton GP-5 e GP-50, IK TONEX ONE, Neural DSP Nano Cortex, Hotone Ampero II Stomp, BOSS GT-1000 e Kemper. Os prints são da tela real do editor; os números neles casam com a lista de campos logo abaixo.",
  "en": "Everything you need to set up and play with your BFMiDi controller (version 17.0): from opening the editor for the first time to the footswitches, Stage Mode, Setlist Mode and the preset editors for the Valeton GP-5 and GP-50, IK TONEX ONE, Neural DSP Nano Cortex, Hotone Ampero II Stomp, BOSS GT-1000 and Kemper. The screenshots come from the real editor screen; the numbers on them match the list of fields right below.",
  "es": "Todo lo que necesitas para configurar y tocar con tu controladora BFMiDi (versión 17.0): del primer acceso al editor hasta los footswitches, el Modo Escenario, el Modo Setlist y los editores de preset de la Valeton GP-5 y GP-50, IK TONEX ONE, Neural DSP Nano Cortex, Hotone Ampero II Stomp, BOSS GT-1000 y Kemper. Las capturas son de la pantalla real del editor; los números en ellas corresponden a la lista de campos justo debajo."
 },
 "sections": [
  {
   "id": "acesso",
   "icon": "conexao",
   "page": 1,
   "title": {
    "pt": "Conectar ao editor",
    "en": "Connecting to the editor",
    "es": "Conectarse al editor"
   },
   "summary": {
    "pt": "Pelo aplicativo, pelo Wi-Fi da controladora, pela sua rede de casa ou por um cabo USB — e até sem pedal nenhum, no modo offline.",
    "en": "Through the app, the controller's Wi-Fi, your home network or a USB cable — and even with no pedal at all, in offline mode.",
    "es": "Por la aplicación, por el Wi-Fi de la controladora, por tu red de casa o con un cable USB — e incluso sin ningún pedal, en el modo offline."
   },
   "intro": {
    "pt": "<p>O editor é o mesmo em todo lugar: no celular, no tablet e no computador, dentro dos aplicativos BFMiDi ou no navegador. O que muda é o caminho até a controladora.</p><p>O jeito mais simples é instalar o aplicativo do seu aparelho: ele abre na hora, procura o pedal sozinho e, se não achar, deixa você editar mesmo assim, numa cópia guardada no próprio aparelho.</p>",
    "en": "<p>The editor is the same everywhere: on your phone, tablet and computer, inside the BFMiDi apps or in the browser. What changes is the path to the controller.</p><p>The simplest way is to install the app for your device: it opens right away, looks for the pedal on its own and, if it can't find one, lets you edit anyway, on a copy stored on the device itself.</p>",
    "es": "<p>El editor es el mismo en todas partes: en el celular, en la tablet y en la computadora, dentro de las aplicaciones BFMiDi o en el navegador. Lo que cambia es el camino hasta la controladora.</p><p>Lo más sencillo es instalar la aplicación de tu dispositivo: abre al instante, busca el pedal sola y, si no lo encuentra, te deja editar de todos modos, en una copia guardada en el propio dispositivo.</p>"
   },
   "cards": [
    {
     "id": "acesso-apps",
     "title": {
      "pt": "Os aplicativos BFMiDi",
      "en": "The BFMiDi apps",
      "es": "Las aplicaciones BFMiDi"
     },
     "chip": {
      "pt": "recomendado",
      "en": "recommended",
      "es": "recomendado"
     },
     "purpose": {
      "pt": "Há aplicativo oficial para Android, iPhone/iPad, Mac e Windows. É o mesmo editor do navegador, embutido — por isso abre na hora, em tela cheia, e se atualiza pela loja.",
      "en": "There's an official app for Android, iPhone/iPad, Mac and Windows. It's the same editor as in the browser, built in — so it opens instantly, in full screen, and updates through the store.",
      "es": "Hay aplicación oficial para Android, iPhone/iPad, Mac y Windows. Es el mismo editor del navegador, integrado — por eso abre al instante, en pantalla completa, y se actualiza por la tienda."
     },
     "howto": [
      {
       "pt": "<strong>Android</strong> (7 ou mais recente): <a href=\"https://play.google.com/store/apps/details?id=com.bffx.bfmidi\" target=\"_blank\" rel=\"noopener\">BFMiDi no Google Play</a>.",
       "en": "<strong>Android</strong> (7 or later): <a href=\"https://play.google.com/store/apps/details?id=com.bffx.bfmidi\" target=\"_blank\" rel=\"noopener\">BFMiDi on Google Play</a>.",
       "es": "<strong>Android</strong> (7 o más reciente): <a href=\"https://play.google.com/store/apps/details?id=com.bffx.bfmidi\" target=\"_blank\" rel=\"noopener\">BFMiDi en Google Play</a>."
      },
      {
       "pt": "<strong>iPhone, iPad</strong> (iOS/iPadOS 17+) <strong>e Mac</strong> (macOS 14+): <a href=\"https://apps.apple.com/br/app/bfmidi-editor/id6810756556\" target=\"_blank\" rel=\"noopener\">BFMiDi Editor na App Store</a>.",
       "en": "<strong>iPhone, iPad</strong> (iOS/iPadOS 17+) <strong>and Mac</strong> (macOS 14+): <a href=\"https://apps.apple.com/br/app/bfmidi-editor/id6810756556\" target=\"_blank\" rel=\"noopener\">BFMiDi Editor on the App Store</a>.",
       "es": "<strong>iPhone, iPad</strong> (iOS/iPadOS 17+) <strong>y Mac</strong> (macOS 14+): <a href=\"https://apps.apple.com/br/app/bfmidi-editor/id6810756556\" target=\"_blank\" rel=\"noopener\">BFMiDi Editor en la App Store</a>."
      },
      {
       "pt": "<strong>Windows 10 e 11</strong> (64 bits): <a href=\"https://apps.microsoft.com/detail/9N261RXBPLBM\" target=\"_blank\" rel=\"noopener\">BFMIDI Editor na Microsoft Store</a>. Quem prefere instalar sem a loja encontra o instalador na <a href=\"https://bffx-updates.github.io/Download_Apps/\" target=\"_blank\" rel=\"noopener\">página de downloads</a>.",
       "en": "<strong>Windows 10 and 11</strong> (64-bit): <a href=\"https://apps.microsoft.com/detail/9N261RXBPLBM\" target=\"_blank\" rel=\"noopener\">BFMIDI Editor on the Microsoft Store</a>. If you'd rather install without the store, the installer is on the <a href=\"https://bffx-updates.github.io/Download_Apps/\" target=\"_blank\" rel=\"noopener\">downloads page</a>.",
       "es": "<strong>Windows 10 y 11</strong> (64 bits): <a href=\"https://apps.microsoft.com/detail/9N261RXBPLBM\" target=\"_blank\" rel=\"noopener\">BFMIDI Editor en Microsoft Store</a>. Si prefieres instalar sin la tienda, el instalador está en la <a href=\"https://bffx-updates.github.io/Download_Apps/\" target=\"_blank\" rel=\"noopener\">página de descargas</a>."
      },
      {
       "pt": "Abra o aplicativo. Ele mostra o editor na hora e, enquanto isso, procura a controladora na sua rede e na rede dela. Achou, conecta sozinho.",
       "en": "Open the app. It shows the editor right away and, meanwhile, looks for the controller on your network and on the controller's own network. Once it finds it, it connects by itself.",
       "es": "Abre la aplicación. Muestra el editor al instante y, mientras tanto, busca la controladora en tu red y en la red de ella. Cuando la encuentra, se conecta sola."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Abre antes de achar o pedal",
        "en": "Opens before finding the pedal",
        "es": "Abre antes de encontrar el pedal"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>O aplicativo não espera a conexão para mostrar o editor: ele abre no <strong>modo offline</strong> (uma cópia guardada no aparelho) e troca para o pedal de verdade assim que o encontra. Você percebe a troca pelo indicador de conexão, no primeiro botão da barra de baixo.</p>",
        "en": "<p>The app doesn't wait for the connection to show the editor: it opens in <strong>offline mode</strong> (a copy stored on the device) and switches to the real pedal as soon as it finds it. You'll see the switch in the connection indicator, the first button on the bottom bar.</p>",
        "es": "<p>La aplicación no espera la conexión para mostrar el editor: abre en el <strong>modo offline</strong> (una copia guardada en el dispositivo) y cambia al pedal real en cuanto lo encuentra. Notas el cambio en el indicador de conexión, el primer botón de la barra inferior.</p>"
       }
      },
      {
       "name": {
        "pt": "Rede de casa primeiro",
        "en": "Home network first",
        "es": "Primero la red de casa"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Se a controladora estiver na sua rede de casa (modo STA), o aplicativo prefere esse caminho — você continua com internet no celular. Sem rede de casa, ele usa o Wi-Fi da própria controladora (modo AP).</p><p>O aplicativo também entra sozinho na rede <strong>BFMIDI_WIFI</strong> quando você pede, na janela <strong>Conectar ao pedal</strong>.</p>",
        "en": "<p>If the controller is on your home network (STA mode), the app prefers that path — your phone keeps its internet connection. Without a home network, it uses the controller's own Wi-Fi (AP mode).</p><p>The app can also join the <strong>BFMIDI_WIFI</strong> network by itself when you ask, in the <strong>Conectar ao pedal</strong> (Connect to the pedal) window.</p>",
        "es": "<p>Si la controladora está en tu red de casa (modo STA), la aplicación prefiere ese camino — sigues con internet en el celular. Sin red de casa, usa el Wi-Fi de la propia controladora (modo AP).</p><p>La aplicación también entra sola en la red <strong>BFMIDI_WIFI</strong> cuando se lo pides, en la ventana <strong>Conectar ao pedal</strong> (Conectar al pedal).</p>"
       }
      },
      {
       "name": {
        "pt": "Cabo USB nos apps de computador",
        "en": "USB cable in the desktop apps",
        "es": "Cable USB en las aplicaciones de computadora"
       },
       "type": {
        "pt": "Mac e Windows",
        "en": "Mac and Windows",
        "es": "Mac y Windows"
       },
       "desc": {
        "pt": "<p>Os aplicativos de Mac e Windows também conectam pelo <strong>cabo USB</strong> e são o caminho mais confortável para <strong>atualizar</strong> a controladora e o USB Host. No aplicativo de Android e no iPhone/iPad, a conexão é pelo Wi-Fi.</p>",
        "en": "<p>The Mac and Windows apps also connect over the <strong>USB cable</strong> and are the most comfortable way to <strong>update</strong> the controller and the USB Host. In the Android app and on iPhone/iPad, the connection is over Wi-Fi.</p>",
        "es": "<p>Las aplicaciones de Mac y Windows también se conectan por el <strong>cable USB</strong> y son el camino más cómodo para <strong>actualizar</strong> la controladora y el USB Host. En la aplicación de Android y en iPhone/iPad, la conexión es por Wi-Fi.</p>"
       }
      },
      {
       "name": {
        "pt": "Atualizações do aplicativo",
        "en": "App updates",
        "es": "Actualizaciones de la aplicación"
       },
       "type": {
        "pt": "manutenção",
        "en": "maintenance",
        "es": "mantenimiento"
       },
       "desc": {
        "pt": "<p>Os aplicativos instalados pela loja (Google Play, App Store e Microsoft Store) se atualizam por ela. Se você instalou no Windows pelo instalador da página de downloads, baixe o instalador novo e instale por cima — nada se perde. Pela Microsoft Store o Windows também deixa de mostrar o aviso “O Windows protegeu o seu PC”.</p><p>O <em>firmware</em> da controladora é outra coisa: ele se atualiza em <strong>CONFIGURAÇÕES › ATUALIZAR</strong>.</p>",
        "en": "<p>Apps installed from a store (Google Play, App Store and Microsoft Store) are updated by it. If you installed on Windows with the installer from the downloads page, download the new installer and install it over the old one — nothing is lost. With the Microsoft Store, Windows also stops showing the “Windows protected your PC” warning.</p><p>The controller's <em>firmware</em> is a different thing: it's updated in <strong>SETTINGS › UPDATES</strong>.</p>",
        "es": "<p>Las aplicaciones instaladas desde una tienda (Google Play, App Store y Microsoft Store) se actualizan por ella. Si instalaste en Windows con el instalador de la página de descargas, baja el instalador nuevo e instálalo encima — no se pierde nada. Con Microsoft Store, Windows además deja de mostrar el aviso “Windows protegió tu PC”.</p><p>El <em>firmware</em> de la controladora es otra cosa: se actualiza en <strong>CONFIGURACIÓN › ACTUALIZAR</strong>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Prefere não instalar nada? O navegador continua funcionando: veja os dois cards seguintes.",
       "en": "Rather not install anything? The browser still works: see the next two cards.",
       "es": "¿Prefieres no instalar nada? El navegador sigue funcionando: mira las dos tarjetas siguientes."
      }
     ],
     "see": [
      "acesso-wifi",
      "acesso-offline",
      "primeiros-checklist"
     ]
    },
    {
     "id": "acesso-janela",
     "title": {
      "pt": "A janela Conectar ao pedal",
      "en": "The Conectar ao pedal (Connect to the pedal) window",
      "es": "La ventana Conectar ao pedal (Conectar al pedal)"
     },
     "purpose": {
      "pt": "Quando o editor não encontra a controladora, esta janela abre sozinha depois de alguns segundos e oferece os caminhos possíveis naquele aparelho.",
      "en": "When the editor can't find the controller, this window opens by itself after a few seconds and offers the paths available on that device.",
      "es": "Cuando el editor no encuentra la controladora, esta ventana se abre sola después de unos segundos y ofrece los caminos posibles en ese dispositivo."
     },
     "howto": [
      {
       "pt": "Ligue a controladora e espere: enquanto o radar gira, o editor está procurando.",
       "en": "Turn the controller on and wait: while the radar spins, the editor is searching.",
       "es": "Enciende la controladora y espera: mientras el radar gira, el editor está buscando."
      },
      {
       "pt": "Escolha um caminho: <strong>WI-FI</strong> (entrar na rede do pedal), <strong>USB</strong> (pelo cabo — só no computador) ou <strong>OFFLINE</strong> (editar sem pedal).",
       "en": "Choose a path: <strong>WI-FI</strong> (join the pedal's network), <strong>USB</strong> (over the cable — computer only) or <strong>OFFLINE</strong> (edit without a pedal).",
       "es": "Elige un camino: <strong>WI-FI</strong> (entrar en la red del pedal), <strong>USB</strong> (por cable — solo en la computadora) u <strong>OFFLINE</strong> (editar sin pedal)."
      },
      {
       "pt": "Na dúvida, toque em <strong>Como conectar?</strong>, no rodapé da janela, para ver o passo a passo.",
       "en": "Not sure? Tap <strong>Como conectar?</strong> (How to connect?), at the bottom of the window, to see the step-by-step.",
       "es": "¿Tienes dudas? Toca <strong>Como conectar?</strong> (¿Cómo conectar?), al pie de la ventana, para ver el paso a paso."
      }
     ],
     "shot": "connect-popup",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-cx-radar",
       "at": "c",
       "label": {
        "pt": "procurando o pedal",
        "en": "searching for the pedal",
        "es": "buscando el pedal"
       }
      },
      {
       "n": 2,
       "sel": ".bf-cx-opt:nth-child(1)",
       "label": {
        "pt": "Wi-Fi",
        "en": "Wi-Fi",
        "es": "Wi-Fi"
       }
      },
      {
       "n": 3,
       "sel": ".bf-cx-opt:nth-child(2)",
       "label": {
        "pt": "cabo USB",
        "en": "USB cable",
        "es": "cable USB"
       }
      },
      {
       "n": 4,
       "sel": ".bf-cx-opt:nth-child(3)",
       "label": {
        "pt": "offline",
        "en": "offline",
        "es": "offline"
       }
      },
      {
       "n": 5,
       "sel": ".bf-cx-help-toggle",
       "label": {
        "pt": "como conectar",
        "en": "how to connect",
        "es": "cómo conectar"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O radar",
        "en": "The radar",
        "es": "El radar"
       },
       "type": {
        "pt": "status",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p>Gira enquanto o editor procura a controladora, fecha em verde quando conecta e fica vermelho se a tentativa falhar. Conectou, a janela fecha sozinha.</p>",
        "en": "<p>It spins while the editor looks for the controller, closes in green when it connects and turns red if the attempt fails. Once connected, the window closes by itself.</p>",
        "es": "<p>Gira mientras el editor busca la controladora, se cierra en verde cuando conecta y se pone rojo si el intento falla. Al conectar, la ventana se cierra sola.</p>"
       }
      },
      {
       "name": {
        "pt": "WI-FI — Conectar à rede do pedal",
        "en": "WI-FI — Conectar à rede do pedal (join the pedal's network)",
        "es": "WI-FI — Conectar à rede do pedal (entrar en la red del pedal)"
       },
       "type": {
        "pt": "caminho",
        "en": "path",
        "es": "camino"
       },
       "desc": {
        "pt": "<p>Procura a controladora primeiro na rede em que o aparelho já está. Só se ela não responder ali é que entra na rede dela, a <strong>BFMIDI_WIFI</strong>: nos aplicativos, sozinho (o sistema pede permissão na primeira vez); no navegador, mostrando a rede e a senha para você entrar pelos ajustes do aparelho.</p>",
        "en": "<p>It first looks for the controller on the network the device is already on. Only if nothing answers there does it join the controller’s own network, <strong>BFMIDI_WIFI</strong>: by itself in the apps (the system asks for permission the first time); in the browser, by showing the network and password so you can join through your device’s settings.</p>",
        "es": "<p>Busca primero la controladora en la red en la que ya está el dispositivo. Solo si no responde ahí entra en la red de ella, la <strong>BFMIDI_WIFI</strong>: en las aplicaciones, sola (el sistema pide permiso la primera vez); en el navegador, mostrando la red y la contraseña para que entres desde los ajustes del dispositivo.</p>"
       }
      },
      {
       "name": {
        "pt": "USB — Conectar pelo cabo",
        "en": "USB — Conectar pelo cabo (connect over the cable)",
        "es": "USB — Conectar pelo cabo (conectar por cable)"
       },
       "type": {
        "pt": "caminho",
        "en": "path",
        "es": "camino"
       },
       "desc": {
        "pt": "<p>Só aparece onde existe acesso à porta USB: no Chrome ou Edge do computador e nos aplicativos de Mac e Windows. O navegador pede para você autorizar a porta da controladora.</p>",
        "en": "<p>It only appears where USB port access exists: in Chrome or Edge on a computer and in the Mac and Windows apps. The browser asks you to authorize the controller's port.</p>",
        "es": "<p>Solo aparece donde hay acceso al puerto USB: en Chrome o Edge en la computadora y en las aplicaciones de Mac y Windows. El navegador te pide autorizar el puerto de la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "OFFLINE — Usar sem conexão",
        "en": "OFFLINE — Usar sem conexão (use without a connection)",
        "es": "OFFLINE — Usar sem conexão (usar sin conexión)"
       },
       "type": {
        "pt": "caminho",
        "en": "path",
        "es": "camino"
       },
       "desc": {
        "pt": "<p>Fecha a janela e deixa você editar uma cópia guardada no aparelho. Veja o card <strong>Sem pedal: o modo offline</strong>.</p>",
        "en": "<p>Closes the window and lets you edit a copy stored on the device. See the <strong>No pedal: offline mode</strong> card.</p>",
        "es": "<p>Cierra la ventana y te deja editar una copia guardada en el dispositivo. Mira la tarjeta <strong>Sin pedal: el modo offline</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Reabrir a janela",
        "en": "Reopening the window",
        "es": "Volver a abrir la ventana"
       },
       "type": {
        "pt": "atalho",
        "en": "shortcut",
        "es": "atajo"
       },
       "desc": {
        "pt": "<p>Fechou sem querer? Toque no primeiro botão da barra de baixo (o indicador de conexão): ele abre esta janela de novo.</p>",
        "en": "<p>Closed it by accident? Tap the first button on the bottom bar (the connection indicator): it opens this window again.</p>",
        "es": "<p>¿La cerraste sin querer? Toca el primer botón de la barra inferior (el indicador de conexión): vuelve a abrir esta ventana.</p>"
       }
      },
      {
       "name": {
        "pt": "Trocar de conexão",
        "en": "Switching connection",
        "es": "Cambiar de conexión"
       },
       "type": {
        "pt": "atalho",
        "en": "shortcut",
        "es": "atajo"
       },
       "desc": {
        "pt": "<p>A janela também abre com o editor já conectado — inclusive pelo cabo USB. Ela marca o caminho em uso, e tocar em outro troca: escolher WI-FI ou OFFLINE com o cabo conectado solta o cabo antes.</p>",
        "en": "<p>The window also opens with the editor already connected — including over the USB cable. It highlights the path in use, and tapping another one switches: choosing WI-FI or OFFLINE while the cable is connected releases the cable first.</p>",
        "es": "<p>La ventana también se abre con el editor ya conectado — incluso por el cable USB. Marca el camino en uso, y tocar otro lo cambia: elegir WI-FI u OFFLINE con el cable conectado suelta el cable antes.</p>"
       }
      },
      {
       "name": {
        "pt": "COPIAR DIAGNÓSTICO",
        "en": "COPY DIAGNOSTICS (COPIAR DIAGNÓSTICO)",
        "es": "COPIAR DIAGNÓSTICO"
       },
       "type": {
        "pt": "suporte",
        "en": "support",
        "es": "soporte"
       },
       "desc": {
        "pt": "<p>Não conectou? Este botão copia o que o aplicativo tentou e o que aconteceu em cada tentativa. Cole na conversa com o suporte. Não leva senha nem nome de rede.</p>",
        "en": "<p>Didn’t connect? This button copies what the app tried and what happened each time. Paste it in the chat with support. It carries no password and no network name.</p>",
        "es": "<p>¿No conectó? Este botón copia lo que la aplicación intentó y lo que pasó en cada intento. Pégalo en el chat con el soporte. No lleva contraseña ni nombre de red.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Fechou a janela sem conectar? O editor continua aberto no modo offline: nada trava.",
       "en": "Closed the window without connecting? The editor stays open in offline mode: nothing locks up.",
       "es": "¿Cerraste la ventana sin conectar? El editor sigue abierto en modo offline: nada se bloquea."
      }
     ],
     "see": [
      "acesso-caiu",
      "acesso-wifi",
      "acesso-usb"
     ]
    },
    {
     "id": "acesso-wifi",
     "title": {
      "pt": "Pelo Wi-Fi da controladora",
      "en": "Over the controller's Wi-Fi",
      "es": "Por el Wi-Fi de la controladora"
     },
     "purpose": {
      "pt": "A controladora cria a própria rede Wi-Fi. É o caminho que funciona em qualquer lugar, sem roteador e sem internet.",
      "en": "The controller creates its own Wi-Fi network. It's the path that works anywhere, with no router and no internet.",
      "es": "La controladora crea su propia red Wi-Fi. Es el camino que funciona en cualquier lugar, sin router y sin internet."
     },
     "howto": [
      {
       "pt": "<strong>Ligue a controladora.</strong> O Wi-Fi sobe sozinho e fica no ar por <span class=\"range\">90 segundos</span> esperando alguém conectar. O tempo se muda em CONFIGURAÇÕES › WIFI › CONECTAR.",
       "en": "<strong>Turn the controller on.</strong> The Wi-Fi comes up by itself and stays on for <span class=\"range\">90 seconds</span> waiting for someone to connect. You can change the time in SETTINGS › WIFI › CONNECT.",
       "es": "<strong>Enciende la controladora.</strong> El Wi-Fi se activa solo y queda al aire durante <span class=\"range\">90 segundos</span> esperando que alguien se conecte. El tiempo se cambia en CONFIGURACIÓN › WIFI › CONECTAR."
      },
      {
       "pt": "No celular, abra <strong>Ajustes › Wi-Fi</strong> e entre na rede <strong>BFMIDI_WIFI</strong>. A senha é <code>bfmidi@editor</code> — a mesma em todas as controladoras.",
       "en": "On your phone, open <strong>Settings › Wi-Fi</strong> and join the <strong>BFMIDI_WIFI</strong> network. The password is <code>bfmidi@editor</code> — the same on every controller.",
       "es": "En el celular, abre <strong>Ajustes › Wi-Fi</strong> y entra en la red <strong>BFMIDI_WIFI</strong>. La contraseña es <code>bfmidi@editor</code> — la misma en todas las controladoras."
      },
      {
       "pt": "Se o aparelho avisar que a rede <em>“não tem internet”</em>, está certo: <strong>continue conectado</strong>. O editor mora no pedal.",
       "en": "If your device warns that the network <em>“has no internet”</em>, that's expected: <strong>stay connected</strong>. The editor lives in the pedal.",
       "es": "Si el dispositivo avisa que la red <em>“no tiene internet”</em>, es normal: <strong>sigue conectado</strong>. El editor vive en el pedal."
      },
      {
       "pt": "Abra o aplicativo, ou o navegador no endereço <code>http://192.168.4.1</code> (ou <code>http://bfmidi.local</code>).",
       "en": "Open the app, or open the browser at <code>http://192.168.4.1</code> (or <code>http://bfmidi.local</code>).",
       "es": "Abre la aplicación, o el navegador en la dirección <code>http://192.168.4.1</code> (o <code>http://bfmidi.local</code>)."
      }
     ],
     "shot": "cfg-wifi",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-wifi-state-grid, [class*='wifi-state']",
       "label": {
        "pt": "estado da conexão",
        "en": "connection status",
        "es": "estado de la conexión"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Rede BFMIDI_WIFI, senha bfmidi@editor",
        "en": "BFMIDI_WIFI network, password bfmidi@editor",
        "es": "Red BFMIDI_WIFI, contraseña bfmidi@editor"
       },
       "type": {
        "pt": "Wi-Fi",
        "en": "Wi-Fi",
        "es": "Wi-Fi"
       },
       "desc": {
        "pt": "<p>Nome e senha são <strong>fixos e iguais em todas as unidades</strong> — estão impressos aqui de propósito, para você nunca depender de ler a tela do pedal.</p><p>Com duas controladoras ligadas no mesmo lugar, as duas redes têm o mesmo nome; desligue uma enquanto configura a outra, ou coloque as duas na sua rede de casa.</p>",
        "en": "<p>The name and password are <strong>fixed and the same on every unit</strong> — they're printed here on purpose, so you never have to rely on reading the pedal's display.</p><p>With two controllers turned on in the same place, both networks have the same name; turn one off while you set up the other, or put both on your home network.</p>",
        "es": "<p>El nombre y la contraseña son <strong>fijos e iguales en todas las unidades</strong> — están impresos aquí a propósito, para que nunca dependas de leer la pantalla del pedal.</p><p>Con dos controladoras encendidas en el mismo lugar, las dos redes tienen el mismo nombre; apaga una mientras configuras la otra, o pon las dos en tu red de casa.</p>"
       }
      },
      {
       "name": {
        "pt": "Os endereços",
        "en": "The addresses",
        "es": "Las direcciones"
       },
       "type": {
        "pt": "navegador",
        "en": "browser",
        "es": "navegador"
       },
       "desc": {
        "pt": "<p><code>http://192.168.4.1</code> funciona sempre na rede do pedal. <code>http://bfmidi.local</code> funciona na rede do pedal <em>e</em> na sua rede de casa.</p><p>Digite <strong>com o <code>http://</code> na frente</strong>: sem ele, o Safari e o Chrome fazem uma busca no Google em vez de abrir o editor.</p>",
        "en": "<p><code>http://192.168.4.1</code> always works on the pedal's network. <code>http://bfmidi.local</code> works on the pedal's network <em>and</em> on your home network.</p><p>Type it <strong>with <code>http://</code> in front</strong>: without it, Safari and Chrome run a Google search instead of opening the editor.</p>",
        "es": "<p><code>http://192.168.4.1</code> funciona siempre en la red del pedal. <code>http://bfmidi.local</code> funciona en la red del pedal <em>y</em> en tu red de casa.</p><p>Escríbela <strong>con el <code>http://</code> adelante</strong>: sin él, Safari y Chrome hacen una búsqueda en Google en lugar de abrir el editor.</p>"
       }
      },
      {
       "name": {
        "pt": "Usar a sua rede de casa",
        "en": "Using your home network",
        "es": "Usar tu red de casa"
       },
       "type": {
        "pt": "opcional",
        "en": "optional",
        "es": "opcional"
       },
       "desc": {
        "pt": "<p>Em <strong>CONFIGURAÇÕES › WIFI</strong>, aba <strong>CONECTAR</strong>, toque em <strong>BUSCAR</strong>; na aba <strong>REDES</strong>, toque na sua rede (o editor volta para CONECTAR com o nome preenchido), digite a senha e toque em <strong>CONECTAR</strong>. A partir daí o pedal fica alcançável em <code>http://bfmidi.local</code> de qualquer aparelho da casa, e você não perde a internet enquanto edita.</p><p>Só redes de <strong>2,4 GHz</strong> aparecem: é limitação do chip.</p>",
        "en": "<p>In <strong>SETTINGS › WIFI</strong>, on the <strong>CONNECT</strong> tab, tap <strong>SCAN</strong>; on the <strong>NETWORKS</strong> tab, tap your network (the editor goes back to CONNECT with the name filled in), type the password and tap <strong>CONNECT</strong>. From then on the pedal can be reached at <code>http://bfmidi.local</code> from any device in the house, and you keep your internet while you edit.</p><p>Only <strong>2.4 GHz</strong> networks show up: it's a limitation of the chip.</p>",
        "es": "<p>En <strong>CONFIGURACIÓN › WIFI</strong>, pestaña <strong>CONECTAR</strong>, toca <strong>BUSCAR</strong>; en la pestaña <strong>REDES</strong>, toca tu red (el editor vuelve a CONECTAR con el nombre ya escrito), escribe la contraseña y toca <strong>CONECTAR</strong>. A partir de ahí el pedal queda accesible en <code>http://bfmidi.local</code> desde cualquier dispositivo de la casa, y no pierdes internet mientras editas.</p><p>Solo aparecen redes de <strong>2,4 GHz</strong>: es una limitación del chip.</p>"
       }
      },
      {
       "name": {
        "pt": "O Wi-Fi desligou sozinho",
        "en": "The Wi-Fi turned itself off",
        "es": "El Wi-Fi se apagó solo"
       },
       "type": {
        "pt": "socorro",
        "en": "help",
        "es": "ayuda"
       },
       "desc": {
        "pt": "<p>Sem ninguém conectado, o rádio desliga depois de <span class=\"range\">90 segundos</span> (dá para escolher 5 minutos ou nunca). Para trazer de volta: desligue e ligue a controladora, ou use um <strong>combo</strong> de footswitches configurado com <strong>LIGAR/DESLIGAR WI-FI</strong> (em CONFIGURAÇÕES › BANCOS › COMBOS). Ao ligar pelo combo, a tela do pedal mostra a rede, a senha e o endereço por alguns segundos.</p>",
        "en": "<p>With nobody connected, the radio turns off after <span class=\"range\">90 seconds</span> (you can choose 5 minutes or never). To bring it back: turn the controller off and on again, or use a footswitch <strong>combo</strong> set to <strong>WI-FI ON/OFF</strong> (in SETTINGS › BANKS › COMBOS). When you turn it on with the combo, the pedal's display shows the network, the password and the address for a few seconds.</p>",
        "es": "<p>Sin nadie conectado, la radio se apaga después de <span class=\"range\">90 segundos</span> (puedes elegir 5 minutos o nunca). Para recuperarla: apaga y enciende la controladora, o usa un <strong>combo</strong> de footswitches configurado con <strong>ENCENDER/APAGAR WI-FI</strong> (en CONFIGURACIÓN › BANCOS › COMBOS). Al encenderlo con el combo, la pantalla del pedal muestra la red, la contraseña y la dirección durante unos segundos.</p>"
       }
      },
      {
       "name": {
        "pt": "Voltar para a internet no iPhone e no iPad",
        "en": "Back to the internet on iPhone and iPad",
        "es": "Volver a internet en el iPhone y el iPad"
       },
       "type": {
        "pt": "aplicativo",
        "en": "app",
        "es": "aplicación"
       },
       "desc": {
        "pt": "<p>Terminou? Toque em <strong>SAIR DA REDE DO PEDAL</strong>, em CONFIGURAÇÕES › WIFI › ESTADO. O aparelho sai da BFMIDI_WIFI e volta para a sua rede com internet. Se ainda houver algo gravando, o botão pede para esperar.</p>",
        "en": "<p>Finished? Tap <strong>LEAVE THE PEDAL NETWORK</strong> in SETTINGS › WIFI › STATUS. The device leaves BFMIDI_WIFI and goes back to your network with internet. If something is still being saved, the button asks you to wait.</p>",
        "es": "<p>¿Terminaste? Toca <strong>SALIR DE LA RED DEL PEDAL</strong>, en CONFIGURACIÓN › WIFI › ESTADO. El dispositivo sale de BFMIDI_WIFI y vuelve a tu red con internet. Si todavía hay algo guardándose, el botón pide esperar.</p>"
       }
      },
      {
       "name": {
        "pt": "Mac: permissão de Rede local",
        "en": "Mac: Local Network permission",
        "es": "Mac: permiso de Red local"
       },
       "type": {
        "pt": "socorro",
        "en": "help",
        "es": "ayuda"
       },
       "desc": {
        "pt": "<p>No macOS 15 ou mais recente, o navegador precisa de permissão de <strong>Rede local</strong> (Ajustes do Sistema › Privacidade e Segurança › Rede local). Sem ela, o Mac entra no Wi-Fi do pedal mas a página fica carregando para sempre. No aplicativo de Mac, o sistema pede a mesma permissão na primeira vez: responda <strong>Permitir</strong>.</p>",
        "en": "<p>On macOS 15 or later, the browser needs <strong>Local Network</strong> permission (System Settings › Privacy & Security › Local Network). Without it, the Mac joins the pedal's Wi-Fi but the page keeps loading forever. In the Mac app, the system asks for the same permission the first time: answer <strong>Allow</strong>.</p>",
        "es": "<p>En macOS 15 o más reciente, el navegador necesita el permiso de <strong>Red local</strong> (Ajustes del Sistema › Privacidad y seguridad › Red local). Sin él, la Mac entra en el Wi-Fi del pedal pero la página se queda cargando para siempre. En la aplicación de Mac, el sistema pide el mismo permiso la primera vez: responde <strong>Permitir</strong>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "A senha do Wi-Fi do pedal não é a senha da sua rede de casa e não muda.",
       "en": "The pedal's Wi-Fi password isn't your home network's password, and it never changes.",
       "es": "La contraseña del Wi-Fi del pedal no es la de tu red de casa y no cambia."
      }
     ],
     "see": [
      "cfg-wifi",
      "acesso-caiu",
      "adv-socorro"
     ]
    },
    {
     "id": "acesso-usb",
     "title": {
      "pt": "Pelo cabo USB (computador)",
      "en": "Over the USB cable (computer)",
      "es": "Por el cable USB (computadora)"
     },
     "purpose": {
      "pt": "No computador dá para falar com a controladora pelo cabo, sem rádio nenhum: é o caminho mais estável para mexer em muita coisa.",
      "en": "On a computer you can talk to the controller over the cable, with no radio at all: it's the most stable path for making lots of changes.",
      "es": "En la computadora puedes hablar con la controladora por cable, sin radio alguna: es el camino más estable para cambiar muchas cosas."
     },
     "howto": [
      {
       "pt": "Use o <strong>aplicativo de Mac ou de Windows</strong>, ou abra o <a href=\"https://bffx-updates.github.io/Editor_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">editor online</a> no <strong>Chrome</strong> ou no <strong>Edge</strong>.",
       "en": "Use the <strong>Mac or Windows app</strong>, or open the <a href=\"https://bffx-updates.github.io/Editor_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">online editor</a> in <strong>Chrome</strong> or <strong>Edge</strong>.",
       "es": "Usa la <strong>aplicación de Mac o de Windows</strong>, o abre el <a href=\"https://bffx-updates.github.io/Editor_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">editor online</a> en <strong>Chrome</strong> o en <strong>Edge</strong>."
      },
      {
       "pt": "Ligue o cabo USB na porta <strong>DEVICE</strong> da controladora.",
       "en": "Plug the USB cable into the controller's <strong>DEVICE</strong> port.",
       "es": "Conecta el cable USB en el puerto <strong>DEVICE</strong> de la controladora."
      },
      {
       "pt": "Na janela <strong>Conectar ao pedal</strong>, escolha <strong>USB</strong> e autorize a porta da controladora. Na primeira vez o editor recarrega a página uma vez — é normal.",
       "en": "In the <strong>Conectar ao pedal</strong> window, choose <strong>USB</strong> and authorize the controller's port. The first time, the editor reloads the page once — that's normal.",
       "es": "En la ventana <strong>Conectar ao pedal</strong>, elige <strong>USB</strong> y autoriza el puerto de la controladora. La primera vez el editor recarga la página una vez — es normal."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Onde o cabo não existe",
        "en": "Where the cable isn't available",
        "es": "Donde el cable no está disponible"
       },
       "type": {
        "pt": "limitação",
        "en": "limitation",
        "es": "limitación"
       },
       "desc": {
        "pt": "<p>O editor aberto pelo próprio pedal (<code>192.168.4.1</code> ou <code>bfmidi.local</code>) não oferece USB — ali você já está conectado pelo Wi-Fi. O Safari também não dá acesso à porta USB, e no celular e no tablet a conexão é sempre por Wi-Fi.</p>",
        "en": "<p>The editor opened from the pedal itself (<code>192.168.4.1</code> or <code>bfmidi.local</code>) doesn't offer USB — there you're already connected over Wi-Fi. Safari doesn't give access to the USB port either, and on phones and tablets the connection is always over Wi-Fi.</p>",
        "es": "<p>El editor abierto desde el propio pedal (<code>192.168.4.1</code> o <code>bfmidi.local</code>) no ofrece USB — ahí ya estás conectado por Wi-Fi. Safari tampoco da acceso al puerto USB, y en el celular y en la tablet la conexión es siempre por Wi-Fi.</p>"
       }
      },
      {
       "name": {
        "pt": "O editor online",
        "en": "The online editor",
        "es": "El editor online"
       },
       "type": {
        "pt": "endereço",
        "en": "address",
        "es": "dirección"
       },
       "desc": {
        "pt": "<p>O endereço <code>https://bffx-updates.github.io/Editor_BFMiDi_v17/</code> funciona <strong>só pelo cabo</strong>: por ser um site seguro (https), o navegador não deixa ele falar com o Wi-Fi local do pedal.</p>",
        "en": "<p>The address <code>https://bffx-updates.github.io/Editor_BFMiDi_v17/</code> works <strong>over the cable only</strong>: because it's a secure site (https), the browser won't let it talk to the pedal over the local Wi-Fi.</p>",
        "es": "<p>La dirección <code>https://bffx-updates.github.io/Editor_BFMiDi_v17/</code> funciona <strong>solo por cable</strong>: como es un sitio seguro (https), el navegador no lo deja hablar con el pedal por el Wi-Fi local.</p>"
       }
      },
      {
       "name": {
        "pt": "Quando o cabo é melhor",
        "en": "When the cable is better",
        "es": "Cuándo conviene el cable"
       },
       "type": {
        "pt": "quando usar",
        "en": "when to use",
        "es": "cuándo usar"
       },
       "desc": {
        "pt": "<p>Wi-Fi da casa instável, muitas mudanças de uma vez e envio de muitas imagens e ícones. O <strong>atualizador online</strong> também usa este cabo: é por ele que a controladora e o USB Host são gravados.</p>",
        "en": "<p>Unstable home Wi-Fi, lots of changes at once and uploading many images and icons. The <strong>online updater</strong> also uses this cable: it's how the controller and the USB Host are flashed.</p>",
        "es": "<p>Wi-Fi de casa inestable, muchos cambios a la vez y envío de muchas imágenes e íconos. El <strong>actualizador online</strong> también usa este cable: por él se graban la controladora y el USB Host.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Conectado pelo cabo, o primeiro botão da barra de baixo mostra <strong>USB</strong> em azul.",
       "en": "When connected over the cable, the first button on the bottom bar shows <strong>USB</strong> in blue.",
       "es": "Conectado por cable, el primer botón de la barra inferior muestra <strong>USB</strong> en azul."
      }
     ],
     "see": [
      "cfg-atualizar",
      "acesso-janela"
     ]
    },
    {
     "id": "acesso-offline",
     "title": {
      "pt": "Sem pedal: o modo offline",
      "en": "No pedal: offline mode",
      "es": "Sin pedal: el modo offline"
     },
     "purpose": {
      "pt": "Dá para abrir o editor e montar presets longe da controladora. O editor trabalha numa cópia guardada no próprio aparelho, que responde como se fosse o pedal.",
      "en": "You can open the editor and build presets away from the controller. The editor works on a copy stored on the device itself, which responds as if it were the pedal.",
      "es": "Puedes abrir el editor y armar presets lejos de la controladora. El editor trabaja sobre una copia guardada en el propio dispositivo, que responde como si fuera el pedal."
     },
     "howto": [
      {
       "pt": "Nos aplicativos, o modo offline é automático: eles abrem nele e trocam para o pedal quando o encontram.",
       "en": "In the apps, offline mode is automatic: they open in it and switch to the pedal when they find it.",
       "es": "En las aplicaciones, el modo offline es automático: abren en él y cambian al pedal cuando lo encuentran."
      },
      {
       "pt": "No navegador, escolha <strong>OFFLINE</strong> na janela <strong>Conectar ao pedal</strong>.",
       "en": "In the browser, choose <strong>OFFLINE</strong> in the <strong>Conectar ao pedal</strong> window.",
       "es": "En el navegador, elige <strong>OFFLINE</strong> en la ventana <strong>Conectar ao pedal</strong>."
      },
      {
       "pt": "Para levar o trabalho para a controladora: <strong>BACKUP › FAZER CÓPIA</strong> no modo offline, conecte no pedal e use <strong>RESTAURAR</strong> com o mesmo arquivo.",
       "en": "To bring your work to the controller: <strong>BACKUP › BACK UP</strong> in offline mode, connect to the pedal and use <strong>RESTORE</strong> with the same file.",
       "es": "Para llevar el trabajo a la controladora: <strong>BACKUP › HACER COPIA</strong> en el modo offline, conéctate al pedal y usa <strong>RESTAURAR</strong> con el mismo archivo."
      }
     ],
     "shot": "tabbar-offline",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-tabbar-conn",
       "at": "c",
       "label": {
        "pt": "indicador OFFLINE",
        "en": "OFFLINE indicator",
        "es": "indicador OFFLINE"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O que fica guardado",
        "en": "What gets stored",
        "es": "Qué se guarda"
       },
       "type": {
        "pt": "cópia local",
        "en": "local copy",
        "es": "copia local"
       },
       "desc": {
        "pt": "<p>A cópia começa com o pacote de fábrica e guarda tudo o que você editar: presets, configurações e imagens. Ela fica <strong>só neste aparelho</strong> — não vai para a controladora sozinha.</p>",
        "en": "<p>The copy starts with the factory pack and keeps everything you edit: presets, settings and images. It stays <strong>on this device only</strong> — it doesn't go to the controller by itself.</p>",
        "es": "<p>La copia empieza con el paquete de fábrica y guarda todo lo que edites: presets, configuraciones e imágenes. Queda <strong>solo en este dispositivo</strong> — no pasa a la controladora por sí sola.</p>"
       }
      },
      {
       "name": {
        "pt": "Indicador OFFLINE",
        "en": "OFFLINE indicator",
        "es": "Indicador OFFLINE"
       },
       "type": {
        "pt": "status",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p>O primeiro botão da barra de baixo fica com o Wi-Fi riscado em vermelho. Tocar nele abre a janela de conexão.</p>",
        "en": "<p>The first button on the bottom bar shows the Wi-Fi icon crossed out in red. Tapping it opens the connection window.</p>",
        "es": "<p>El primer botón de la barra inferior muestra el Wi-Fi tachado en rojo. Al tocarlo se abre la ventana de conexión.</p>"
       }
      },
      {
       "name": {
        "pt": "A faixa do pedal virtual",
        "en": "The virtual pedal strip",
        "es": "La franja del pedal virtual"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Enquanto você edita sem a controladora, uma faixa lembra: <strong>Você está editando o pedal virtual. Isto não vai para a sua BFMiDi.</strong> O botão CONECTAR, na própria faixa, abre a janela de conexão.</p>",
        "en": "<p>While you edit without the controller, a strip reminds you: <strong>You are editing the virtual pedal. This does not go to your BFMiDi.</strong> The CONNECT button on the strip opens the connection window.</p>",
        "es": "<p>Mientras editas sin la controladora, una franja te recuerda: <strong>Estás editando el pedal virtual. Esto no va a tu BFMiDi.</strong> El botón CONECTAR, en la propia franja, abre la ventana de conexión.</p>"
       },
       "shot": "aviso-virtual"
      },
      {
       "name": {
        "pt": "Escolheu OFFLINE? Fica offline",
        "en": "Chose OFFLINE? It stays offline",
        "es": "¿Elegiste OFFLINE? Queda offline"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Quando é você que escolhe OFFLINE, o aplicativo não troca sozinho para a controladora, mesmo que ela apareça. Para voltar, toque no indicador de conexão e escolha WI-FI ou USB.</p>",
        "en": "<p>When you choose OFFLINE yourself, the app does not switch to the controller on its own, even if it shows up. To go back, tap the connection indicator and choose WI-FI or USB.</p>",
        "es": "<p>Cuando eres tú quien elige OFFLINE, la aplicación no cambia sola a la controladora, aunque aparezca. Para volver, toca el indicador de conexión y elige WI-FI o USB.</p>"
       }
      },
      {
       "name": {
        "pt": "Zerar a cópia",
        "en": "Resetting the copy",
        "es": "Reiniciar la copia"
       },
       "type": {
        "pt": "manutenção",
        "en": "maintenance",
        "es": "mantenimiento"
       },
       "desc": {
        "pt": "<p>Em <strong>CONFIGURAÇÕES › RESTAURAR › VIRTUAL</strong> (aba que só aparece no modo offline), o card <strong>MODO OFFLINE</strong> tem o botão <strong>ZERAR CÓPIA LOCAL</strong>: volta a cópia ao pacote de fábrica. A controladora não é tocada.</p>",
        "en": "<p>In <strong>SETTINGS › FACTORY RESET › VIRTUAL</strong> (a tab that only shows up in offline mode), the <strong>OFFLINE MODE</strong> card has the <strong>RESET LOCAL COPY</strong> button: it takes the copy back to the factory pack. The controller isn't touched.</p>",
        "es": "<p>En <strong>CONFIGURACIÓN › RESTAURAR › VIRTUAL</strong> (pestaña que solo aparece en el modo offline), la tarjeta <strong>MODO OFFLINE</strong> tiene el botón <strong>REINICIAR COPIA LOCAL</strong>: devuelve la copia al paquete de fábrica. La controladora no se toca.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "O que depende do hardware (testes, atualização, aparelhos USB, editores de preset) fica indisponível no modo offline e diz o motivo na tela.",
       "en": "Anything that depends on the hardware (tests, updates, USB devices, preset editors) is unavailable in offline mode, and the screen says why.",
       "es": "Lo que depende del hardware (pruebas, actualización, dispositivos USB, editores de preset) no está disponible en el modo offline, y la pantalla indica el motivo."
      }
     ]
    },
    {
     "id": "acesso-caiu",
     "title": {
      "pt": "Quando a conexão cai",
      "en": "When the connection drops",
      "es": "Cuando se cae la conexión"
     },
     "nav": {
      "pt": "A conexão caiu",
      "en": "Connection dropped",
      "es": "Se cayó la conexión"
     },
     "purpose": {
      "pt": "O editor volta sozinho e não perde o que você fez. Aqui está o que cada aviso quer dizer e o que responder.",
      "en": "The editor comes back by itself and doesn’t lose what you did. Here is what each notice means and how to answer it.",
      "es": "El editor vuelve solo y no pierde lo que hiciste. Aquí está lo que quiere decir cada aviso y qué responder."
     },
     "howto": [
      {
       "pt": "<strong>Espere um instante.</strong> Uma falha curta aparece só como <strong>RECONECTANDO</strong> no indicador de conexão, e o editor volta sozinho.",
       "en": "<strong>Wait a moment.</strong> A short failure only shows as <strong>RECONECTANDO</strong> (reconnecting) in the connection indicator, and the editor comes back by itself.",
       "es": "<strong>Espera un instante.</strong> Una falla corta aparece solo como <strong>RECONECTANDO</strong> en el indicador de conexión, y el editor vuelve solo."
      },
      {
       "pt": "<strong>Caiu de vez?</strong> A faixa diz <strong>A BFMiDi saiu do ar</strong>. Confira se ela está ligada e toque em CONECTAR.",
       "en": "<strong>Really gone?</strong> The strip says <strong>The BFMiDi went offline</strong>. Check that it is on and tap CONNECT.",
       "es": "<strong>¿Se cayó del todo?</strong> La franja dice <strong>La BFMiDi se desconectó</strong>. Revisa que esté encendida y toca CONECTAR."
      },
      {
       "pt": "<strong>Ela voltou.</strong> Com o salvamento automático ligado, o que você acabou de mudar vai para ela sozinho. Se já faz tempo, a faixa pergunta: <strong>ENVIAR AGORA</strong> ou <strong>DESCARTAR</strong>.",
       "en": "<strong>It’s back.</strong> With automatic saving on, what you just changed goes to it by itself. If it has been a while, the strip asks: <strong>SEND NOW</strong> or <strong>DISCARD</strong>.",
       "es": "<strong>Volvió.</strong> Con el guardado automático activado, lo que acabas de cambiar va solo a ella. Si pasó un buen rato, la franja pregunta: <strong>ENVIAR AHORA</strong> o <strong>DESCARTAR</strong>."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O que não chegou fica guardado",
        "en": "What didn’t arrive is kept",
        "es": "Lo que no llegó queda guardado"
       },
       "type": {
        "pt": "segurança",
        "en": "safety",
        "es": "seguridad"
       },
       "desc": {
        "pt": "<p>A conexão caiu antes de salvar? O editor guarda a mudança neste aparelho e oferece quando a <strong>mesma</strong> controladora volta. O aviso diz o que ficou por enviar, por exemplo <strong>preset A1</strong> ou <strong>LIVE do A1</strong>.</p>",
        "en": "<p>Did the connection drop before saving? The editor keeps the change on this device and offers it when the <strong>same</strong> controller comes back. The notice says what is waiting, for example <strong>preset A1</strong> or <strong>LIVE of A1</strong>.</p>",
        "es": "<p>¿La conexión se cortó antes de guardar? El editor guarda el cambio en este dispositivo y lo ofrece cuando vuelve la <strong>misma</strong> controladora. El aviso dice qué quedó por enviar, por ejemplo <strong>preset A1</strong> o <strong>LIVE de A1</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "USAR A MINHA ou FICAR COM A DELA",
        "en": "USE MINE or KEEP ITS OWN",
        "es": "USAR LA MÍA o DEJAR LA DE ELLA"
       },
       "type": {
        "pt": "pergunta",
        "en": "question",
        "es": "pregunta"
       },
       "desc": {
        "pt": "<p>Aparece quando a controladora também mudou depois, no mesmo ponto. <strong>USAR A MINHA</strong> grava o que você fez aqui; <strong>FICAR COM A DELA</strong> mantém o que está nela.</p>",
        "en": "<p>It appears when the controller also changed afterwards, at the same spot. <strong>USE MINE</strong> saves what you did here; <strong>KEEP ITS OWN</strong> keeps what is on it.</p>",
        "es": "<p>Aparece cuando la controladora también cambió después, en el mismo punto. <strong>USAR LA MÍA</strong> guarda lo que hiciste aquí; <strong>DEJAR LA DE ELLA</strong> mantiene lo que hay en ella.</p>"
       }
      },
      {
       "name": {
        "pt": "O cabo USB",
        "en": "The USB cable",
        "es": "El cable USB"
       },
       "type": {
        "pt": "RECONECTAR O CABO",
        "en": "RECONNECT CABLE",
        "es": "RECONECTAR EL CABLE"
       },
       "desc": {
        "pt": "<p>Tirou e pôs o cabo, ou reiniciou a controladora? O editor reconecta sozinho em segundos. Se não voltar, a faixa mostra o botão <strong>RECONECTAR O CABO</strong>. O aviso de que outro programa está usando a controladora quer dizer isso mesmo: feche o outro programa.</p>",
        "en": "<p>Unplugged and replugged the cable, or restarted the controller? The editor reconnects by itself within seconds. If it doesn’t, the strip shows the <strong>RECONNECT CABLE</strong> button. The notice that another program is using the controller means exactly that: close the other program.</p>",
        "es": "<p>¿Quitaste y pusiste el cable, o reiniciaste la controladora? El editor se reconecta solo en segundos. Si no vuelve, la franja muestra el botón <strong>RECONECTAR EL CABLE</strong>. El aviso de que otro programa está usando la controladora quiere decir eso mismo: cierra el otro programa.</p>"
       }
      },
      {
       "name": {
        "pt": "Outra controladora",
        "en": "Another controller",
        "es": "Otra controladora"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Quem respondeu não é a de antes? O aviso diz o nome dela, e a tela passa a mostrar os presets dela. O que era da outra continua guardado para a outra: nada é gravado na controladora errada.</p>",
        "en": "<p>The one that answered isn’t the previous one? The notice says its name, and the screen now shows its presets. What belonged to the other one stays kept for the other one: nothing is saved to the wrong controller.</p>",
        "es": "<p>¿La que respondió no es la de antes? El aviso dice su nombre, y la pantalla pasa a mostrar sus presets. Lo que era de la otra sigue guardado para la otra: nada se graba en la controladora equivocada.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "O que está esperando fica guardado por 30 dias, só neste aparelho.",
       "en": "What is waiting is kept for 30 days, only on this device.",
       "es": "Lo que está esperando queda guardado por 30 días, solo en este dispositivo."
      }
     ],
     "see": [
      "acesso-dois",
      "acesso-janela",
      "adv-socorro"
     ],
     "words": {
      "pt": "caiu queda reconectar perdeu sumiu saiu do ar não salvou",
      "en": "drop lost reconnect offline not saved",
      "es": "cayó caída reconectar perdió desconectó no guardó"
     }
    },
    {
     "id": "acesso-dois",
     "title": {
      "pt": "Dois aparelhos na mesma controladora",
      "en": "Two devices on the same controller",
      "es": "Dos dispositivos en la misma controladora"
     },
     "nav": {
      "pt": "Dois aparelhos juntos",
      "en": "Two devices together",
      "es": "Dos dispositivos juntos"
     },
     "purpose": {
      "pt": "Celular no palco e computador na mesa, ou você e um amigo editando juntos: o que um muda aparece no outro.",
      "en": "Phone on stage and computer at the desk, or you and a friend editing together: what one changes shows up on the other.",
      "es": "Celular en el escenario y computadora en la mesa, o tú y un amigo editando juntos: lo que uno cambia aparece en el otro."
     },
     "howto": [
      {
       "pt": "Conecte os dois à controladora: pela rede de casa, os dois pela rede dela, ou um pelo cabo e outro pelo Wi-Fi.",
       "en": "Connect both to the controller: over the home network, both over its own network, or one by cable and the other by Wi-Fi.",
       "es": "Conecta los dos a la controladora: por la red de casa, los dos por la red de ella, o uno por cable y otro por Wi-Fi."
      },
      {
       "pt": "Edite normalmente. Em poucos segundos a tela do outro acompanha, sem recarregar.",
       "en": "Edit as usual. Within seconds the other screen follows, without reloading.",
       "es": "Edita normalmente. En pocos segundos la pantalla del otro acompaña, sin recargar."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O que você ainda não salvou",
        "en": "What you haven’t saved yet",
        "es": "Lo que aún no guardaste"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Continua na sua tela. O editor grava só o que <strong>você</strong> mudou, então um não apaga o trabalho do outro.</p>",
        "en": "<p>It stays on your screen. The editor saves only what <strong>you</strong> changed, so one doesn’t erase the other’s work.</p>",
        "es": "<p>Sigue en tu pantalla. El editor guarda solo lo que <strong>tú</strong> cambiaste, así que uno no borra el trabajo del otro.</p>"
       }
      },
      {
       "name": {
        "pt": "Os dois no mesmo footswitch",
        "en": "Both on the same footswitch",
        "es": "Los dos en el mismo footswitch"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>Vale quem salvar por último. Quando isso pode acontecer, uma faixa avisa: <strong>Outro aparelho também está mudando esta controladora.</strong></p>",
        "en": "<p>The last one to save wins. When that can happen, a strip warns you: <strong>Another device is also changing this controller.</strong></p>",
        "es": "<p>Vale quien guarde último. Cuando eso puede pasar, una franja avisa: <strong>Otro dispositivo también está cambiando esta controladora.</strong></p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Precisa da controladora na versão 17.0 ou mais nova.",
       "en": "Needs the controller on version 17.0 or newer.",
       "es": "Necesita la controladora en la versión 17.0 o más nueva."
      }
     ],
     "see": [
      "acesso-caiu",
      "cfg-suporte"
     ],
     "words": {
      "pt": "dois celulares tablet computador ao mesmo tempo amigo",
      "en": "two phones tablet computer same time",
      "es": "dos celulares tableta computadora al mismo tiempo"
     }
    }
   ]
  },
  {
   "id": "primeiros",
   "icon": "primeiro",
   "page": 1,
   "title": {
    "pt": "Primeiros passos",
    "en": "Getting started",
    "es": "Primeros pasos"
   },
   "summary": {
    "pt": "Os ajustes que valem a pena fazer uma vez, logo no começo, antes de montar o repertório.",
    "en": "The settings worth making once, right at the start, before you build your setlist.",
    "es": "Los ajustes que vale la pena hacer una vez, al principio, antes de armar el repertorio."
   },
   "intro": {
    "pt": "<p>A controladora sai de fábrica pronta para ligar e tocar, mas cinco minutos de ajuste no começo poupam muito trabalho depois — principalmente dizer qual é a sua placa e qual é a sua pedaleira.</p>",
    "en": "<p>The controller leaves the factory ready to plug in and play, but five minutes of setup at the start save a lot of work later — especially telling it which controller model you have and which effects unit you use.</p>",
    "es": "<p>La controladora sale de fábrica lista para encender y tocar, pero cinco minutos de ajuste al principio ahorran mucho trabajo después — sobre todo indicar cuál es tu placa y cuál es tu pedalera.</p>"
   },
   "cards": [
    {
     "id": "primeiros-checklist",
     "title": {
      "pt": "Cinco ajustes antes de tocar",
      "en": "Five settings before you play",
      "es": "Cinco ajustes antes de tocar"
     },
     "purpose": {
      "pt": "Na ordem: conferir a placa, dizer qual é o seu aparelho, montar o primeiro preset, configurar um footswitch no LIVE e guardar uma cópia.",
      "en": "In order: check the model, tell it which gear you use, build your first preset, set up a footswitch in LIVE and keep a copy.",
      "es": "En orden: revisar el modelo, indicar cuál es tu equipo, armar el primer preset, configurar un footswitch en LIVE y guardar una copia."
     },
     "howto": [
      {
       "pt": "<strong>Confira o modelo</strong> em <strong>CONFIGURAÇÕES › HARDWARE › MODELO</strong>. Ele tem que ser o que está escrito na sua controladora.",
       "en": "<strong>Check the model</strong> in <strong>SETTINGS › HARDWARE › MODEL</strong>. It must match what's written on your controller.",
       "es": "<strong>Revisa el modelo</strong> en <strong>CONFIGURACIÓN › HARDWARE › MODELO</strong>. Tiene que ser el que está escrito en tu controladora."
      },
      {
       "pt": "<strong>Diga qual é o seu aparelho.</strong> Na primeira conexão o editor pergunta <strong>SELECIONE O PEDAL QUE VOCÊ QUER CONTROLAR</strong>; dá para mudar depois em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL</strong>. A partir daí os comandos aparecem pelo nome (“Delay”, “Reverb”) em vez de números.",
       "en": "<strong>Tell it which gear you use.</strong> The first time you connect, the editor asks you to <strong>SELECT THE PEDAL YOU WANT TO CONTROL</strong>; you can change it later in <strong>SETTINGS › FRIENDLY MODE</strong>. From then on, commands show up by name (“Delay”, “Reverb”) instead of numbers.",
       "es": "<strong>Indica cuál es tu equipo.</strong> En la primera conexión el editor pide <strong>SELECCIONA EL PEDAL QUE QUIERES CONTROLAR</strong>; puedes cambiarlo después en <strong>CONFIGURACIÓN › MODO AMIGABLE</strong>. A partir de ahí los comandos aparecen por nombre (“Delay”, “Reverb”) en lugar de números."
      },
      {
       "pt": "<strong>Monte o primeiro preset</strong>: o próximo tópico mostra o caminho.",
       "en": "<strong>Build your first preset</strong>: the next topic shows you how.",
       "es": "<strong>Arma el primer preset</strong>: el próximo tema muestra el camino."
      },
      {
       "pt": "<strong>Configure um footswitch no modo LIVE.</strong> O botão <strong>AUTO CONFIG</strong>, ao lado do nome do modo, faz isso com perguntas simples: o que ele faz, qual efeito, que cor.",
       "en": "<strong>Set up a footswitch in LIVE mode.</strong> The <strong>AUTO CONFIG</strong> button, next to the mode name, does it with simple questions: what it does, which effect, what color.",
       "es": "<strong>Configura un footswitch en el modo LIVE.</strong> El botón <strong>AUTO CONFIG</strong>, junto al nombre del modo, lo hace con preguntas simples: qué hace, qué efecto, qué color."
      },
      {
       "pt": "<strong>Faça um backup</strong> em <strong>CONFIGURAÇÕES › BACKUP › COMPLETO</strong>. É um arquivo só, e traz tudo de volta.",
       "en": "<strong>Make a backup</strong> in <strong>SETTINGS › BACKUP › FULL</strong>. It's a single file, and it brings everything back.",
       "es": "<strong>Haz un backup</strong> en <strong>CONFIGURACIÓN › BACKUP › COMPLETO</strong>. Es un solo archivo, y trae todo de vuelta."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "A tela de abertura",
        "en": "The startup screen",
        "es": "La pantalla de inicio"
       },
       "type": {
        "pt": "ao ligar",
        "en": "at power-on",
        "es": "al encender"
       },
       "desc": {
        "pt": "<p>Enquanto os presets carregam, o círculo em volta da versão se fecha. Quando aparece <strong>SELECT PRESET</strong>, a controladora está pronta: pise num footswitch e o preset entra. Com o <strong>INÍCIO AUTOMÁTICO</strong> ligado, ela vai direto para o preset escolhido.</p><p>No centro ficam a versão e, em letra pequena, a revisão: a 17.3 aparece como 17 e Rev3. Em volta ficam o modelo, quantos presets estão em uso, o aparelho ligado na porta HOST e a rede Wi-Fi.</p>",
        "en": "<p>While the presets load, the circle around the version closes. When <strong>SELECT PRESET</strong> appears, the controller is ready: step on a footswitch and the preset comes in. With <strong>AUTO START</strong> on, it goes straight to the preset you chose.</p><p>In the center are the version and, in small letters, the revision: 17.3 shows as 17 and Rev3. Around it are the model, how many presets are in use, the device connected to the HOST port and the Wi-Fi network.</p>",
        "es": "<p>Mientras se cargan los presets, el círculo alrededor de la versión se cierra. Cuando aparece <strong>SELECT PRESET</strong>, la controladora está lista: pisa un footswitch y entra el preset. Con el <strong>INICIO AUTOMÁTICO</strong> encendido, va directo al preset elegido.</p><p>En el centro están la versión y, en letra pequeña, la revisión: la 17.3 aparece como 17 y Rev3. Alrededor están el modelo, cuántos presets están en uso, el aparato conectado al puerto HOST y la red Wi-Fi.</p>"
       },
       "shot": "boot-abertura"
      },
      {
       "name": {
        "pt": "Por que o modelo importa",
        "en": "Why the model matters",
        "es": "Por qué importa el modelo"
       },
       "type": {
        "pt": "atenção",
        "en": "attention",
        "es": "atención"
       },
       "desc": {
        "pt": "<p>O modelo diz à controladora quais pinos existem: tela, LEDs e footswitches. Modelo errado deixa a tela apagada ou footswitches sem resposta.</p><p>Nas placas <strong>S3</strong>, uma unidade zerada sobe como <strong>BFMIDI-S3 8SW+</strong>: se a sua é NANO+, MICRO ou 6SW+, troque o modelo antes de qualquer outra coisa.</p>",
        "en": "<p>The model tells the controller which pins exist: display, LEDs and footswitches. The wrong model leaves the display dark or footswitches unresponsive.</p><p>On <strong>S3</strong> boards, a blank unit starts up as <strong>BFMIDI-S3 8SW+</strong>: if yours is a NANO+, MICRO or 6SW+, change the model before anything else.</p>",
        "es": "<p>El modelo le dice a la controladora qué pines existen: pantalla, LEDs y footswitches. Un modelo equivocado deja la pantalla apagada o footswitches sin respuesta.</p><p>En las placas <strong>S3</strong>, una unidad en blanco arranca como <strong>BFMIDI-S3 8SW+</strong>: si la tuya es NANO+, MICRO o 6SW+, cambia el modelo antes que cualquier otra cosa.</p>"
       }
      },
      {
       "name": {
        "pt": "O salvamento é automático",
        "en": "Saving is automatic",
        "es": "El guardado es automático"
       },
       "type": {
        "pt": "padrão",
        "en": "default",
        "es": "predeterminado"
       },
       "desc": {
        "pt": "<p>O editor grava sozinho menos de um segundo depois de cada alteração. O botão de salvar, à direita da barra de baixo, muda de cor para mostrar o estado. Se preferir salvar na mão, desligue em <strong>CONFIGURAÇÕES › EDITOR › GERAL</strong>.</p>",
        "en": "<p>The editor saves by itself less than a second after each change. The save button, on the right of the bottom bar, changes color to show the status. If you'd rather save manually, turn it off in <strong>SETTINGS › EDITOR › GENERAL</strong>.</p>",
        "es": "<p>El editor guarda solo menos de un segundo después de cada cambio. El botón de guardar, a la derecha de la barra inferior, cambia de color para mostrar el estado. Si prefieres guardar a mano, desactívalo en <strong>CONFIGURACIÓN › EDITOR › GENERAL</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Experimente sem pedal",
        "en": "Try it without a pedal",
        "es": "Pruébalo sin pedal"
       },
       "type": {
        "pt": "dica",
        "en": "tip",
        "es": "consejo"
       },
       "desc": {
        "pt": "<p>Os aplicativos abrem no modo offline: dá para conhecer o editor e montar presets antes mesmo de ligar a controladora.</p>",
        "en": "<p>The apps open in offline mode: you can get to know the editor and build presets even before turning the controller on.</p>",
        "es": "<p>Las aplicaciones abren en el modo offline: puedes conocer el editor y armar presets incluso antes de encender la controladora.</p>"
       }
      }
     ],
     "shot": "pedal-popup",
     "see": [
      "pp-passos",
      "live-autoconfig",
      "cfg-amigavel",
      "cfg-backup"
     ]
    }
   ]
  },
  {
   "id": "primeiro-preset",
   "icon": "preset",
   "page": 1,
   "title": {
    "pt": "Meu primeiro preset",
    "en": "My first preset",
    "es": "Mi primer preset"
   },
   "summary": {
    "pt": "O que é um preset, como dizer qual som a pedaleira deve carregar e testar com o pé.",
    "en": "What a preset is, how to tell your effects unit which sound to load, and how to test it with your foot.",
    "es": "Qué es un preset, cómo indicarle a la pedalera qué sonido cargar y cómo probarlo con el pie."
   },
   "intro": {
    "pt": "<p>Pense assim: a sua pedaleira já tem vários sons salvos; a BFMiDi é o controle remoto que, com um toque do pé, manda ela pular para o som que você quiser. Um preset da BFMiDi é um desses atalhos.</p><p>São <strong>10 bancos (A a J) com 6 presets cada</strong> — 60 atalhos no total.</p>",
    "en": "<p>Think of it this way: your effects unit already has lots of saved sounds; the BFMiDi is the remote control that, with a tap of your foot, makes it jump to the sound you want. A BFMiDi preset is one of those shortcuts.</p><p>There are <strong>10 banks (A to J) with 6 presets each</strong> — 60 shortcuts in total.</p>",
    "es": "<p>Piénsalo así: tu pedalera ya tiene varios sonidos guardados; la BFMiDi es el control remoto que, con un toque del pie, la hace saltar al sonido que quieras. Un preset de la BFMiDi es uno de esos atajos.</p><p>Son <strong>10 bancos (A a J) con 6 presets cada uno</strong> — 60 atajos en total.</p>"
   },
   "cards": [
    {
     "id": "pp-passos",
     "title": {
      "pt": "Os quatro passos",
      "en": "The four steps",
      "es": "Los cuatro pasos"
     },
     "purpose": {
      "pt": "Escolher o preset, dizer qual som ele chama, dar um nome e pisar. O salvamento é automático.",
      "en": "Choose the preset, say which sound it calls, give it a name and step on it. Saving is automatic.",
      "es": "Elegir el preset, indicar qué sonido llama, ponerle un nombre y pisar. El guardado es automático."
     },
     "howto": [
      {
       "pt": "No console, à esquerda, toque no mostrador <strong>A1</strong> para escolher o banco e numa das teclas <strong>1 a 6</strong> para escolher o preset. A controladora vai junto.",
       "en": "On the console, on the left, tap the <strong>A1</strong> readout to choose the bank and one of the keys <strong>1 to 6</strong> to choose the preset. The controller follows along.",
       "es": "En la consola, a la izquierda, toca el visor <strong>A1</strong> para elegir el banco y una de las teclas <strong>1 a 6</strong> para elegir el preset. La controladora acompaña."
      },
      {
       "pt": "No card <strong>PRINCIPAL</strong>, escolha o <strong>PC</strong> (o som da sua pedaleira). Com um aparelho só, o editor já sabe o canal; com mais de um, aparece também o campo <strong>CANAL</strong>.",
       "en": "On the <strong>MAIN</strong> card, choose the <strong>PC</strong> (the sound on your effects unit). With a single device, the editor already knows the channel; with more than one, the <strong>CHANNEL</strong> field shows up too.",
       "es": "En la tarjeta <strong>PRINCIPAL</strong>, elige el <strong>PC</strong> (el sonido de tu pedalera). Con un solo equipo, el editor ya sabe el canal; con más de uno, aparece también el campo <strong>CANAL</strong>."
      },
      {
       "pt": "Escreva o nome na <strong>pílula do nome</strong>, logo abaixo das teclas — é o que aparece na tela da controladora.",
       "en": "Type the name in the <strong>name pill</strong>, right below the keys — it's what shows on the controller's display.",
       "es": "Escribe el nombre en la <strong>píldora del nombre</strong>, justo debajo de las teclas — es lo que aparece en la pantalla de la controladora."
      },
      {
       "pt": "Pise no footswitch do preset: a pedaleira pula para o som escolhido.",
       "en": "Step on the preset's footswitch: your effects unit jumps to the chosen sound.",
       "es": "Pisa el footswitch del preset: la pedalera salta al sonido elegido."
      }
     ],
     "shot": "preset-tela",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-bank-tile",
       "label": {
        "pt": "banco",
        "en": "bank",
        "es": "banco"
       }
      },
      {
       "n": 2,
       "sel": ".bf-bank-keys",
       "label": {
        "pt": "presets 1 a 6",
        "en": "presets 1 to 6",
        "es": "presets 1 a 6"
       }
      },
      {
       "n": 3,
       "sel": ".bf-bank-name-pill",
       "label": {
        "pt": "nome",
        "en": "name",
        "es": "nombre"
       }
      },
      {
       "n": 4,
       "sel": ".bf-studio-np-pill-l.is-pc",
       "label": {
        "pt": "PC",
        "en": "PC",
        "es": "PC"
       }
      },
      {
       "n": 5,
       "sel": ".bf-np-sendsto",
       "label": {
        "pt": "para onde vai",
        "en": "where it goes",
        "es": "a dónde va"
       }
      },
      {
       "n": 6,
       "sel": ".bf-save",
       "at": "c",
       "label": {
        "pt": "salvar",
        "en": "save",
        "es": "guardar"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "PC — o som da pedaleira",
        "en": "PC — the effects unit's sound",
        "es": "PC — el sonido de la pedalera"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>PC quer dizer <em>Program Change</em>: é o número do som na sua pedaleira. Com o Modo Amigável ligado, a lista mostra o nome que a pedaleira usa (por exemplo <em>A01-1</em>) em vez do número.</p><p>Acima de 127 a BFMiDi manda junto o <strong>Bank Select</strong> que cada aparelho espera — você só escolhe o som.</p>",
        "en": "<p>PC stands for <em>Program Change</em>: it's the number of the sound on your effects unit. With Friendly Mode on, the list shows the name your effects unit uses (for example <em>A01-1</em>) instead of the number.</p><p>Above 127, the BFMiDi also sends the <strong>Bank Select</strong> each device expects — you just choose the sound.</p>",
        "es": "<p>PC significa <em>Program Change</em>: es el número del sonido en tu pedalera. Con el Modo Amigable activado, la lista muestra el nombre que usa la pedalera (por ejemplo <em>A01-1</em>) en lugar del número.</p><p>Por encima de 127 la BFMiDi envía también el <strong>Bank Select</strong> que espera cada aparato — tú solo eliges el sonido.</p>"
       }
      },
      {
       "name": {
        "pt": "CANAL",
        "en": "CHANNEL",
        "es": "CANAL"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>O canal MIDI é “qual aparelho escuta”. Com um aparelho só no Modo Amigável (ou nenhum — aí vale o canal 1, de onde a maioria sai de fábrica), o editor usa esse canal sozinho e o campo CANAL nem aparece: no lugar, a linha <strong>Vai para</strong> diz o aparelho e o canal. Com mais de um aparelho na corrente, cada um fica num canal e o campo aparece.</p><p>Para o preset não mandar PC nenhum, escolha <strong>NENHUM</strong> no topo da lista do PC (com o campo CANAL à vista, é o <strong>OFF</strong>) — útil quando ele só serve para preparar o modo LIVE.</p>",
        "en": "<p>The MIDI channel is “which device listens”. With a single device in Friendly Mode (or none — then channel 1 applies, which is where most devices come set from the factory), the editor uses that channel on its own and the CHANNEL field doesn't even show up: instead, the <strong>Goes to</strong> line tells you the device and the channel. With more than one device in the chain, each one goes on its own channel and the field appears.</p><p>To keep the preset from sending any PC, pick <strong>NONE</strong> at the top of the PC list (with the CHANNEL field visible, that's <strong>OFF</strong>) — useful when it's only there to set up LIVE mode.</p>",
        "es": "<p>El canal MIDI es “qué aparato escucha”. Con un solo equipo en el Modo Amigable (o ninguno — entonces vale el canal 1, en el que viene la mayoría de fábrica), el editor usa ese canal solo y el campo CANAL ni aparece: en su lugar, la línea <strong>Va a</strong> dice el equipo y el canal. Con más de un aparato en la cadena, cada uno va en un canal y el campo aparece.</p><p>Para que el preset no envíe ningún PC, elige <strong>NINGUNO</strong> arriba en la lista del PC (con el campo CANAL a la vista, es el <strong>OFF</strong>) — útil cuando solo sirve para preparar el modo LIVE.</p>"
       }
      },
      {
       "name": {
        "pt": "Nome do preset",
        "en": "Preset name",
        "es": "Nombre del preset"
       },
       "type": {
        "pt": "texto",
        "en": "text",
        "es": "texto"
       },
       "desc": {
        "pt": "<p>Até 16 caracteres. Serve de etiqueta para a tela da controladora; a pedaleira não vê esse nome. Normalmente é o nome da música.</p>",
        "en": "<p>Up to 16 characters. It works as a label for the controller's display; your effects unit doesn't see this name. Usually it's the song's name.</p>",
        "es": "<p>Hasta 16 caracteres. Sirve de etiqueta para la pantalla de la controladora; la pedalera no ve ese nombre. Normalmente es el nombre de la canción.</p>"
       }
      },
      {
       "name": {
        "pt": "Pisou de novo e mudou de banco?",
        "en": "Stepped on it again and the bank changed?",
        "es": "¿Pisaste de nuevo y cambió el banco?"
       },
       "type": {
        "pt": "atenção",
        "en": "attention",
        "es": "atención"
       },
       "desc": {
        "pt": "<p>Pisar outra vez no footswitch do preset que <em>já está tocando</em> sobe um banco (A1 → B1). É uma regra fixa da ação <strong>CHAMAR PRESET</strong>. Não quer que suba? Em <strong>CONFIGURAÇÕES › BANCOS › CHAMADA</strong>, troque a ação do footswitch por <strong>CHAMAR PRESET (BANCO ATUAL)</strong>.</p><p>Segurar o footswitch do preset ativo entra no modo LIVE.</p>",
        "en": "<p>Stepping again on the footswitch of the preset that's <em>already playing</em> moves up one bank (A1 → B1). It's a fixed rule of the <strong>CALL PRESET</strong> action. Don't want it to move up? In <strong>SETTINGS › BANKS › PRESET CALL</strong>, change the footswitch's action to <strong>CALL PRESET (CURRENT BANK)</strong>.</p><p>Holding the active preset's footswitch enters LIVE mode.</p>",
        "es": "<p>Pisar otra vez el footswitch del preset que <em>ya está sonando</em> sube un banco (A1 → B1). Es una regla fija de la acción <strong>LLAMAR PRESET</strong>. ¿No quieres que suba? En <strong>CONFIGURACIÓN › BANCOS › LLAMADA</strong>, cambia la acción del footswitch a <strong>LLAMAR PRESET (BANCO ACTUAL)</strong>.</p><p>Mantener pisado el footswitch del preset activo entra en el modo LIVE.</p>"
       }
      },
      {
       "name": {
        "pt": "Não trocou o som?",
        "en": "The sound didn't change?",
        "es": "¿No cambió el sonido?"
       },
       "type": {
        "pt": "socorro",
        "en": "help",
        "es": "ayuda"
       },
       "desc": {
        "pt": "<p>Confira nesta ordem: (1) o cabo vai da BFMiDi para a pedaleira (MIDI OUT → MIDI IN); (2) o canal do preset é o que a pedaleira escuta; (3) o PC existe na pedaleira.</p><p>Ainda nada? Use o <strong>DISPARO MIDI</strong> em <strong>CONFIGURAÇÕES › TESTES › DISPARO</strong>: ele manda um comando na hora e mostra se a pedaleira responde.</p>",
        "en": "<p>Check in this order: (1) the cable goes from the BFMiDi to the effects unit (MIDI OUT → MIDI IN); (2) the preset's channel is the one the effects unit listens to; (3) the PC exists on the effects unit.</p><p>Still nothing? Use <strong>MIDI SEND</strong> in <strong>SETTINGS › TESTS › SEND</strong>: it sends a command right away and shows whether the effects unit responds.</p>",
        "es": "<p>Revisa en este orden: (1) el cable va de la BFMiDi a la pedalera (MIDI OUT → MIDI IN); (2) el canal del preset es el que escucha la pedalera; (3) el PC existe en la pedalera.</p><p>¿Todavía nada? Usa el <strong>DISPARO MIDI</strong> en <strong>CONFIGURACIÓN › PRUEBAS › ENVÍO</strong>: envía un comando al instante y muestra si la pedalera responde.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "O botão de salvar (o disquete, à direita da barra de baixo) fica verde quando tudo está gravado.",
       "en": "The save button (the floppy disk, on the right of the bottom bar) turns green when everything is saved.",
       "es": "El botón de guardar (el disquete, a la derecha de la barra inferior) se pone verde cuando todo está guardado."
      },
      {
       "pt": "Repita para os presets 2, 3, 4… e depois para os outros bancos. Um banco costuma ser um show; um preset, uma música.",
       "en": "Repeat for presets 2, 3, 4… and then for the other banks. A bank is usually a show; a preset, a song.",
       "es": "Repite con los presets 2, 3, 4… y después con los otros bancos. Un banco suele ser un show; un preset, una canción."
      }
     ],
     "see": [
      "tela-principal",
      "cfg-chamada",
      "live-visao"
     ]
    }
   ]
  },
  {
   "id": "conexoes",
   "icon": "plug",
   "page": 1,
   "title": {
    "pt": "Hardware",
    "en": "Hardware",
    "es": "Hardware"
   },
   "summary": {
    "pt": "As conexões físicas de cada modelo: portas USB, MIDI, expressão, footswitches externos e alimentação.",
    "en": "Each model's physical connections: USB and MIDI ports, expression, external footswitches and power.",
    "es": "Las conexiones físicas de cada modelo: puertos USB, MIDI, expresión, footswitches externos y alimentación."
   },
   "cards": [
    {
     "id": "conexoes-fisicas",
     "title": {
      "pt": "O que liga onde",
      "en": "What plugs in where",
      "es": "Qué se conecta dónde"
     },
     "mockType": "connections-hardware",
     "purpose": {
      "pt": "Escolha a família e o modelo da sua controladora para ver o painel e as portas. As portas variam conforme a versão.",
      "en": "Choose your controller's family and model to see its panel and ports. The ports vary by version.",
      "es": "Elige la familia y el modelo de tu controladora para ver el panel y los puertos. Los puertos varían según la versión."
     },
     "fields": [
      {
       "name": {
        "pt": "Modelo da controladora",
        "en": "Controller model",
        "es": "Modelo de la controladora"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>Escolha a família e a variante da sua BFMiDi. A família <strong>S3</strong> é a linha atual, com processador novo e mais memória para imagens e ícones: <strong>8SW+</strong>, <strong>NANO+</strong>, <strong>MICRO</strong> e <strong>6SW+</strong>.</p><p>No editor, o mesmo seletor fica em <strong>CONFIGURAÇÕES › HARDWARE › MODELO</strong>, e ele só oferece os modelos do processador do pedal conectado.</p>",
        "en": "<p>Choose your BFMiDi's family and variant. The <strong>S3</strong> family is the current line, with a new processor and more memory for images and icons: <strong>8SW+</strong>, <strong>NANO+</strong>, <strong>MICRO</strong> and <strong>6SW+</strong>.</p><p>In the editor, the same selector is in <strong>SETTINGS › HARDWARE › MODEL</strong>, and it only offers the models for the processor of the connected pedal.</p>",
        "es": "<p>Elige la familia y la variante de tu BFMiDi. La familia <strong>S3</strong> es la línea actual, con procesador nuevo y más memoria para imágenes e íconos: <strong>8SW+</strong>, <strong>NANO+</strong>, <strong>MICRO</strong> y <strong>6SW+</strong>.</p><p>En el editor, el mismo selector está en <strong>CONFIGURACIÓN › HARDWARE › MODELO</strong>, y solo ofrece los modelos del procesador del pedal conectado.</p>"
       }
      },
      {
       "name": {
        "pt": "Vista de cima",
        "en": "Top view",
        "es": "Vista superior"
       },
       "type": {
        "pt": "imagem",
        "en": "image",
        "es": "imagen"
       },
       "desc": {
        "pt": "<p>A posição dos footswitches (1 a 6, LIVE e GLOBAL, quando existem), da tela e dos rótulos das portas.</p>",
        "en": "<p>Where the footswitches (1 to 6, LIVE and GLOBAL, when present), the display and the port labels are.</p>",
        "es": "<p>La posición de los footswitches (1 a 6, LIVE y GLOBAL, cuando existen), de la pantalla y de las etiquetas de los puertos.</p>"
       }
      },
      {
       "name": {
        "pt": "Vista de trás",
        "en": "Rear view",
        "es": "Vista trasera"
       },
       "type": {
        "pt": "imagem",
        "en": "image",
        "es": "imagen"
       },
       "desc": {
        "pt": "<p>O painel com as portas físicas daquele modelo. Cada tipo de porta está explicado nos itens abaixo.</p>",
        "en": "<p>The panel with that model's physical ports. Each port type is explained in the items below.</p>",
        "es": "<p>El panel con los puertos físicos de ese modelo. Cada tipo de puerto se explica en los puntos de abajo.</p>"
       }
      },
      {
       "name": {
        "pt": "USB DEVICE",
        "en": "USB DEVICE",
        "es": "USB DEVICE"
       },
       "type": {
        "pt": "porta",
        "en": "port",
        "es": "puerto"
       },
       "desc": {
        "pt": "<p>A porta USB principal. Ligada no computador, a controladora aparece como aparelho MIDI USB, abre o editor pelo cabo e recebe atualizações (dela e do USB Host). Ligada na porta USB de um <strong>Kemper</strong> (Player ou Stage), é por ela que funcionam o nome do rig, o afinador e o editor do Kemper.</p><p>Nas placas S3 ela é USB-B (o conector quadrado).</p>",
        "en": "<p>The main USB port. Connected to a computer, the controller shows up as a USB MIDI device, opens the editor over the cable and receives updates (its own and the USB Host's). Connected to the USB port of a <strong>Kemper</strong> (Player or Stage), it's what makes the rig name, the tuner and the Kemper editor work.</p><p>On S3 boards it's USB-B (the square connector).</p>",
        "es": "<p>El puerto USB principal. Conectada a la computadora, la controladora aparece como dispositivo MIDI USB, abre el editor por cable y recibe actualizaciones (las suyas y las del USB Host). Conectada al puerto USB de un <strong>Kemper</strong> (Player o Stage), por ahí funcionan el nombre del rig, el afinador y el editor del Kemper.</p><p>En las placas S3 es USB-B (el conector cuadrado).</p>"
       }
      },
      {
       "name": {
        "pt": "USB HOST",
        "en": "USB HOST",
        "es": "USB HOST"
       },
       "type": {
        "pt": "porta",
        "en": "port",
        "es": "puerto"
       },
       "desc": {
        "pt": "<p>O inverso da DEVICE: aqui você pluga aparelhos <em>na</em> controladora — pedaleiras USB como a Valeton GP-5, a IK TONEX ONE, a Neural DSP Nano Cortex, a Hotone Ampero II Stomp e o BOSS GT-1000, teclados MIDI, outra BFMiDi.</p><p>Nas BFMIDI-3 e S3 ela reconhece sozinha o que foi plugado e ainda traz o <strong>Bluetooth</strong>. Configuração em <strong>CONFIGURAÇÕES › HOST</strong> e <strong>CONFIGURAÇÕES › BLUETOOTH</strong>.</p>",
        "en": "<p>The opposite of DEVICE: here you plug devices <em>into</em> the controller — USB effects units like the Valeton GP-5, the IK TONEX ONE, the Neural DSP Nano Cortex, the Hotone Ampero II Stomp and the BOSS GT-1000, MIDI keyboards, another BFMiDi.</p><p>On the BFMIDI-3 and S3, it recognizes what was plugged in by itself and also includes <strong>Bluetooth</strong>. Setup in <strong>SETTINGS › HOST</strong> and <strong>SETTINGS › BLUETOOTH</strong>.</p>",
        "es": "<p>Lo contrario de DEVICE: aquí conectas aparatos <em>a</em> la controladora — pedaleras USB como la Valeton GP-5, la IK TONEX ONE, la Neural DSP Nano Cortex, la Hotone Ampero II Stomp y el BOSS GT-1000, teclados MIDI, otra BFMiDi.</p><p>En las BFMIDI-3 y S3 reconoce sola lo que se conectó y además trae <strong>Bluetooth</strong>. Configuración en <strong>CONFIGURACIÓN › HOST</strong> y <strong>CONFIGURACIÓN › BLUETOOTH</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "MIDI TRS e MIDI DIN5",
        "en": "MIDI TRS and MIDI DIN5",
        "es": "MIDI TRS y MIDI DIN5"
       },
       "type": {
        "pt": "porta",
        "en": "port",
        "es": "puerto"
       },
       "desc": {
        "pt": "<p>Saídas MIDI para pedaleiras e equipamentos tradicionais: minijack (TRS) e o clássico conector de 5 pinos. As duas levam o mesmo sinal — use o cabo ou adaptador do seu aparelho.</p>",
        "en": "<p>MIDI outputs for effects units and traditional gear: a mini jack (TRS) and the classic 5-pin connector. Both carry the same signal — use the cable or adapter that fits your device.</p>",
        "es": "<p>Salidas MIDI para pedaleras y equipos tradicionales: minijack (TRS) y el clásico conector de 5 pines. Las dos llevan la misma señal — usa el cable o adaptador de tu aparato.</p>"
       }
      },
      {
       "name": {
        "pt": "EXP (pedal de expressão)",
        "en": "EXP (expression pedal)",
        "es": "EXP (pedal de expresión)"
       },
       "type": {
        "pt": "porta",
        "en": "port",
        "es": "puerto"
       },
       "desc": {
        "pt": "<p>Nos modelos “+”. Entrada para um pedal de expressão (TRS): o movimento vira um CC contínuo. Configuração, calibração e faixa de saída em <strong>CONFIGURAÇÕES › FOOTSWITCHES › EXTERNOS</strong>.</p>",
        "en": "<p>On the “+” models. Input for an expression pedal (TRS): the movement becomes a continuous CC. Setup, calibration and output range in <strong>SETTINGS › FOOTSWITCHES › EXTERNAL</strong>.</p>",
        "es": "<p>En los modelos “+”. Entrada para un pedal de expresión (TRS): el movimiento se convierte en un CC continuo. Configuración, calibración y rango de salida en <strong>CONFIGURACIÓN › FOOTSWITCHES › EXTERNOS</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "2SW (dois footswitches externos)",
        "en": "2SW (two external footswitches)",
        "es": "2SW (dos footswitches externos)"
       },
       "type": {
        "pt": "porta",
        "en": "port",
        "es": "puerto"
       },
       "desc": {
        "pt": "<p>Nos modelos “+”. Entrada para um pedal duplo (dois footswitches simples, sem LED). Cada botão ganha uma função própria em <strong>CONFIGURAÇÕES › FOOTSWITCHES › EXTERNOS</strong>, e pode ter um indicador na tela.</p>",
        "en": "<p>On the “+” models. Input for a dual pedal (two simple footswitches, no LEDs). Each button gets its own function in <strong>SETTINGS › FOOTSWITCHES › EXTERNAL</strong>, and can have an indicator on the display.</p>",
        "es": "<p>En los modelos “+”. Entrada para un pedal doble (dos footswitches simples, sin LED). Cada botón recibe su propia función en <strong>CONFIGURACIÓN › FOOTSWITCHES › EXTERNOS</strong>, y puede tener un indicador en la pantalla.</p>"
       }
      },
      {
       "name": {
        "pt": "9V (alimentação)",
        "en": "9V (power)",
        "es": "9V (alimentación)"
       },
       "type": {
        "pt": "porta",
        "en": "port",
        "es": "puerto"
       },
       "desc": {
        "pt": "<p>Fonte de 9 V de pedal, <strong>centro negativo</strong>. No palco, use sempre a fonte.</p><p>A controladora também liga só pelo cabo USB, mas alguns aparelhos na porta HOST precisam da fonte: a Nano Cortex, por exemplo, pode recusar a edição quando a controladora está só no cabo.</p>",
        "en": "<p>A 9 V pedal power supply, <strong>center negative</strong>. On stage, always use the power supply.</p><p>The controller also turns on with just the USB cable, but some devices on the HOST port need the power supply: the Nano Cortex, for example, may refuse editing when the controller is running on the cable alone.</p>",
        "es": "<p>Fuente de 9 V de pedal, <strong>centro negativo</strong>. En el escenario, usa siempre la fuente.</p><p>La controladora también enciende solo con el cable USB, pero algunos aparatos en el puerto HOST necesitan la fuente: la Nano Cortex, por ejemplo, puede rechazar la edición cuando la controladora está solo con el cable.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "As portas variam por modelo: USB HOST com Bluetooth nas BFMIDI-3 e S3; EXP e 2SW só nas variantes “+”.",
       "en": "Ports vary by model: USB HOST with Bluetooth on the BFMIDI-3 and S3; EXP and 2SW only on the “+” variants.",
       "es": "Los puertos varían según el modelo: USB HOST con Bluetooth en las BFMIDI-3 y S3; EXP y 2SW solo en las variantes “+”."
      }
     ],
     "see": [
      "cfg-hardware",
      "cfg-host",
      "cfg-externos"
     ]
    }
   ]
  },
  {
   "id": "tela-editor",
   "icon": "tela",
   "page": 2,
   "title": {
    "pt": "A tela do editor",
    "en": "The editor screen",
    "es": "La pantalla del editor"
   },
   "summary": {
    "pt": "O console onde você escolhe banco e preset, o card PRINCIPAL com o que o preset manda, a tela do pedal e a barra de baixo.",
    "en": "The console where you pick the bank and preset, the MAIN card with what the preset sends, the pedal screen and the bottom bar.",
    "es": "La consola donde eliges banco y preset, la tarjeta PRINCIPAL con lo que envía el preset, la pantalla del pedal y la barra inferior."
   },
   "intro": {
    "pt": "<p>É a tela onde você passa a maior parte do tempo. No computador ela tem três colunas lado a lado; no celular as mesmas peças aparecem uma embaixo da outra, e a tela do pedal fica atrás do botão <strong>DISPLAY</strong>.</p>",
    "en": "<p>This is where you'll spend most of your time. On a computer it has three columns side by side; on a phone the same pieces are stacked one below the other, and the pedal screen sits behind the <strong>DISPLAY</strong> button.</p>",
    "es": "<p>Es la pantalla donde pasas la mayor parte del tiempo. En la computadora tiene tres columnas lado a lado; en el celular las mismas piezas aparecen una debajo de otra, y la pantalla del pedal queda detrás del botón <strong>DISPLAY</strong>.</p>"
   },
   "cards": [
    {
     "id": "tela-geral",
     "title": {
      "pt": "Visão geral (computador e tablet)",
      "en": "Overview (computer and tablet)",
      "es": "Vista general (computadora y tablet)"
     },
     "purpose": {
      "pt": "A partir de uma janela larga — computador, apps de Mac e Windows, tablet deitado — o editor mostra três colunas: o console, o card do meio e a tela do pedal.",
      "en": "In a wide window — a computer, the Mac and Windows apps, a tablet in landscape — the editor shows three columns: the console, the middle card and the pedal screen.",
      "es": "En una ventana ancha — computadora, apps de Mac y Windows, tablet en horizontal — el editor muestra tres columnas: la consola, la tarjeta del medio y la pantalla del pedal."
     },
     "shot": "preset-tela",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-bank-console",
       "label": {
        "pt": "console",
        "en": "console",
        "es": "consola"
       }
      },
      {
       "n": 2,
       "sel": ".bf-swlist",
       "label": {
        "pt": "grade dos footswitches",
        "en": "footswitch grid",
        "es": "cuadrícula de footswitches"
       }
      },
      {
       "n": 3,
       "sel": ".bf-bank-center-stack",
       "label": {
        "pt": "card PRINCIPAL",
        "en": "MAIN card",
        "es": "tarjeta PRINCIPAL"
       }
      },
      {
       "n": 4,
       "sel": ".bf-bank-slot-display",
       "label": {
        "pt": "tela do pedal",
        "en": "pedal screen",
        "es": "pantalla del pedal"
       }
      },
      {
       "n": 5,
       "sel": ".bf-tabbar",
       "label": {
        "pt": "barra de baixo",
        "en": "bottom bar",
        "es": "barra inferior"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Coluna 1 — o console",
        "en": "Column 1 — the console",
        "es": "Columna 1 — la consola"
       },
       "type": {
        "pt": "navegação",
        "en": "navigation",
        "es": "navegación"
       },
       "desc": {
        "pt": "<p>O mostrador do banco, as teclas dos seis presets, o nome do preset com o botão de <strong>LAYER</strong>, a fileira <strong>PRESET · FOCO · LIVE</strong> e a grade dos footswitches.</p>",
        "en": "<p>The bank readout, the keys for the six presets, the preset name with the <strong>LAYER</strong> button, the <strong>PRESET · FOCUS · LIVE</strong> row and the footswitch grid.</p>",
        "es": "<p>El visor del banco, las teclas de los seis presets, el nombre del preset con el botón de <strong>LAYER</strong>, la fila <strong>PRESET · FOCO · LIVE</strong> y la cuadrícula de footswitches.</p>"
       }
      },
      {
       "name": {
        "pt": "A grade dos footswitches",
        "en": "The footswitch grid",
        "es": "La cuadrícula de footswitches"
       },
       "type": {
        "pt": "resumo",
        "en": "summary",
        "es": "resumen"
       },
       "desc": {
        "pt": "<p>Só no computador: os footswitches na mesma posição do pedal (4, 5 e 6 em cima; 1, 2 e 3 embaixo). Cada cartão mostra o ícone, o modo e uma luz na cor do LED: forte quando ele começa ligado, fraca quando começa desligado. No design minimalista, um footswitch sem comando mostra <strong>SEM FUNÇÃO</strong>.</p><p>Tocar num cartão leva direto ao modo LIVE, com aquele footswitch aberto para editar.</p>",
        "en": "<p>Computer only: the footswitches in the same position as on the pedal (4, 5 and 6 on top; 1, 2 and 3 below). Each card shows the icon, the mode and a light in the LED color: bright when it starts on, dim when it starts off. In the minimalist design, a footswitch with no command shows <strong>NO FUNCTION</strong>.</p><p>Tapping a card takes you straight to LIVE mode, with that footswitch open for editing.</p>",
        "es": "<p>Solo en la computadora: los footswitches en la misma posición que en el pedal (4, 5 y 6 arriba; 1, 2 y 3 abajo). Cada tarjeta muestra el ícono, el modo y una luz con el color del LED: fuerte cuando empieza encendido, débil cuando empieza apagado. En el diseño minimalista, un footswitch sin comando muestra <strong>SIN FUNCIÓN</strong>.</p><p>Tocar una tarjeta te lleva directo al modo LIVE, con ese footswitch abierto para editar.</p>"
       }
      },
      {
       "name": {
        "pt": "Coluna 2 — o card do meio",
        "en": "Column 2 — the middle card",
        "es": "Columna 2 — la tarjeta del medio"
       },
       "type": {
        "pt": "edição",
        "en": "editing",
        "es": "edición"
       },
       "desc": {
        "pt": "<p>No modo PRESET é o card <strong>PRINCIPAL</strong> (o que o preset manda e os atalhos). No modo LIVE vira o card do footswitch escolhido.</p>",
        "en": "<p>In PRESET mode it's the <strong>MAIN</strong> card (what the preset sends, plus the shortcuts). In LIVE mode it becomes the card for the selected footswitch.</p>",
        "es": "<p>En el modo PRESET es la tarjeta <strong>PRINCIPAL</strong> (lo que envía el preset y los atajos). En el modo LIVE pasa a ser la tarjeta del footswitch elegido.</p>"
       }
      },
      {
       "name": {
        "pt": "Coluna 3 — a tela do pedal",
        "en": "Column 3 — the pedal screen",
        "es": "Columna 3 — la pantalla del pedal"
       },
       "type": {
        "pt": "visual",
        "en": "visual",
        "es": "visual"
       },
       "desc": {
        "pt": "<p>A prévia fiel do que a controladora vai mostrar, com os ajustes de aparência logo abaixo. Quando você abre um atalho do card PRINCIPAL, a configuração aparece aqui, sem sair da tela.</p>",
        "en": "<p>An accurate preview of what the controller will show, with the appearance settings right below it. When you open a shortcut from the MAIN card, its settings appear here, without leaving the screen.</p>",
        "es": "<p>La vista previa fiel de lo que mostrará la controladora, con los ajustes de apariencia justo debajo. Cuando abres un atajo de la tarjeta PRINCIPAL, la configuración aparece aquí, sin salir de la pantalla.</p>"
       }
      },
      {
       "name": {
        "pt": "Barra de baixo",
        "en": "Bottom bar",
        "es": "Barra inferior"
       },
       "type": {
        "pt": "navegação",
        "en": "navigation",
        "es": "navegación"
       },
       "desc": {
        "pt": "<p>Conexão, configurações, início, copiar/colar e salvar. Detalhes no card <strong>A barra de baixo</strong>.</p>",
        "en": "<p>Connection, settings, home, copy/paste and save. Details in the card <strong>The bottom bar</strong>.</p>",
        "es": "<p>Conexión, configuración, inicio, copiar/pegar y guardar. Detalles en la tarjeta <strong>La barra inferior</strong>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Os prints deste manual são da tela real do editor. Toque num número para ir à explicação dele, ou em <strong>Ampliar</strong> para ver o print maior. Eles acompanham o tema claro ou escuro da página.",
       "en": "The screenshots in this manual come from the real editor screen. Tap a number to go to its explanation, or <strong>Enlarge</strong> to see the screenshot bigger. They follow the page's light or dark theme.",
       "es": "Las capturas de este manual son de la pantalla real del editor. Toca un número para ir a su explicación, o <strong>Ampliar</strong> para ver la captura más grande. Siguen el tema claro u oscuro de la página."
      }
     ],
     "group": {
      "pt": "A tela",
      "en": "The screen",
      "es": "La pantalla"
     },
     "nav": {
      "pt": "Visão geral",
      "en": "Overview",
      "es": "Vista general"
     }
    },
    {
     "id": "tela-celular",
     "title": {
      "pt": "No celular",
      "en": "On a phone",
      "es": "En el celular"
     },
     "purpose": {
      "pt": "No celular as peças vêm empilhadas: o console em cima e o card PRINCIPAL embaixo. Os dois discos no alto do card trocam entre a configuração e a tela do pedal.",
      "en": "On a phone the pieces are stacked: the console on top and the MAIN card below. The two round buttons at the top of the card switch between the settings and the pedal screen.",
      "es": "En el celular las piezas vienen apiladas: la consola arriba y la tarjeta PRINCIPAL abajo. Los dos botones redondos de arriba de la tarjeta alternan entre la configuración y la pantalla del pedal."
     },
     "shot": "phone-preset",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-bank-console",
       "label": {
        "pt": "console",
        "en": "console",
        "es": "consola"
       }
      },
      {
       "n": 2,
       "sel": ".bf-studio-np-headbar",
       "at": "tr",
       "label": {
        "pt": "CONFIG e DISPLAY",
        "en": "CONFIG and DISPLAY",
        "es": "CONFIG y DISPLAY"
       }
      },
      {
       "n": 3,
       "sel": ".bf-np-shortcuts",
       "label": {
        "pt": "atalhos",
        "en": "shortcuts",
        "es": "atajos"
       }
      },
      {
       "n": 4,
       "sel": ".bf-tabbar",
       "label": {
        "pt": "barra de baixo",
        "en": "bottom bar",
        "es": "barra inferior"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "CONFIG e DISPLAY",
        "en": "CONFIG and DISPLAY",
        "es": "CONFIG y DISPLAY"
       },
       "type": {
        "pt": "discos",
        "en": "round buttons",
        "es": "botones redondos"
       },
       "desc": {
        "pt": "<p><strong>CONFIG</strong> mostra o que o preset manda (PC, canal, extras) e os atalhos. <strong>DISPLAY</strong> troca o conteúdo do card pela prévia da tela do pedal; o botão <strong>CONFIGURAR DISPLAY</strong> embaixo da prévia abre a janela com layout, ícones, nome, fonte, cores e fundo.</p>",
        "en": "<p><strong>CONFIG</strong> shows what the preset sends (PC, channel, extras) and the shortcuts. <strong>DISPLAY</strong> replaces the card's content with the preview of the pedal screen; the <strong>CONFIGURE DISPLAY</strong> button below the preview opens the window with the layout, icons, name, font, colors and background.</p>",
        "es": "<p><strong>CONFIG</strong> muestra lo que envía el preset (PC, canal, extras) y los atajos. <strong>DISPLAY</strong> cambia el contenido de la tarjeta por la vista previa de la pantalla del pedal; el botón <strong>CONFIGURAR PANTALLA</strong> debajo de la vista previa abre la ventana con el layout, los íconos, el nombre, la fuente, los colores y el fondo.</p>"
       }
      },
      {
       "name": {
        "pt": "No modo LIVE",
        "en": "In LIVE mode",
        "es": "En el modo LIVE"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>O card do footswitch tem os mesmos dois discos: um para a configuração do modo, outro para a aparência do ícone na tela.</p>",
        "en": "<p>The footswitch card has the same two round buttons: one for the mode settings, the other for how the icon looks on the screen.</p>",
        "es": "<p>La tarjeta del footswitch tiene los mismos dos botones redondos: uno para la configuración del modo y otro para la apariencia del ícono en la pantalla.</p>"
       }
      }
     ],
     "group": {
      "pt": "A tela",
      "en": "The screen",
      "es": "La pantalla"
     }
    },
    {
     "id": "tela-console",
     "title": {
      "pt": "O console: banco, preset, nome e modo",
      "en": "The console: bank, preset, name and mode",
      "es": "La consola: banco, preset, nombre y modo"
     },
     "purpose": {
      "pt": "O console é o mapa da controladora: dez bancos, seis presets em cada um. É por ele que você anda pelo repertório e troca entre PRESET e LIVE.",
      "en": "The console is the controller's map: ten banks, six presets in each. It's how you move through your setlist and switch between PRESET and LIVE.",
      "es": "La consola es el mapa de la controladora: diez bancos, seis presets en cada uno. Con ella recorres tu repertorio y cambias entre PRESET y LIVE."
     },
     "howto": [
      {
       "pt": "Toque no mostrador <strong>A1 · SET BANK</strong> para escolher outro banco.",
       "en": "Tap the <strong>A1 · SET BANK</strong> readout to pick another bank.",
       "es": "Toca el visor <strong>A1 · SET BANK</strong> para elegir otro banco."
      },
      {
       "pt": "Toque numa das teclas <strong>1 a 6</strong> para escolher o preset. A controladora vai junto.",
       "en": "Tap one of the <strong>1 to 6</strong> keys to pick the preset. The controller follows along.",
       "es": "Toca una de las teclas <strong>1 a 6</strong> para elegir el preset. La controladora cambia junto."
      },
      {
       "pt": "Use os botões <strong>PRESET</strong> e <strong>LIVE</strong> do console para trocar de modo. O botão redondo entre eles é o <strong>FOCO</strong>.",
       "en": "Use the <strong>PRESET</strong> and <strong>LIVE</strong> buttons on the console to switch modes. The round button between them is <strong>FOCUS</strong>.",
       "es": "Usa los botones <strong>PRESET</strong> y <strong>LIVE</strong> de la consola para cambiar de modo. El botón redondo entre ellos es el <strong>FOCO</strong>."
      }
     ],
     "shot": "preset-console",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-bank-tile",
       "label": {
        "pt": "banco",
        "en": "bank",
        "es": "banco"
       }
      },
      {
       "n": 2,
       "sel": ".bf-bank-keys",
       "label": {
        "pt": "presets",
        "en": "presets",
        "es": "presets"
       }
      },
      {
       "n": 3,
       "sel": ".bf-bank-name-pill",
       "label": {
        "pt": "nome",
        "en": "name",
        "es": "nombre"
       }
      },
      {
       "n": 4,
       "sel": ".bf-mobile-home-mode",
       "label": {
        "pt": "PRESET | LIVE",
        "en": "PRESET | LIVE",
        "es": "PRESET | LIVE"
       }
      },
      {
       "n": 5,
       "sel": ".bf-mobile-home-layer",
       "label": {
        "pt": "layer",
        "en": "layer",
        "es": "layer"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O mostrador",
        "en": "The readout",
        "es": "El visor"
       },
       "type": {
        "pt": "banco",
        "en": "bank",
        "es": "banco"
       },
       "desc": {
        "pt": "<p>Mostra o banco e o preset ativos (A1). Tocar abre <strong>ESCOLHER BANCO</strong>, a grade com as dez letras. Bancos desligados em <strong>CONFIGURAÇÕES › BANCOS</strong> aparecem apagados.</p><p>No modo LIVE o mostrador vira <strong>FX · SWITCH n</strong> e as teclas escolhem o footswitch que você está editando.</p>",
        "en": "<p>Shows the active bank and preset (A1). Tapping it opens <strong>CHOOSE BANK</strong>, the grid with the ten letters. Banks turned off in <strong>SETTINGS › BANKS</strong> appear dimmed.</p><p>In LIVE mode the readout becomes <strong>FX · SWITCH n</strong> and the keys pick the footswitch you're editing.</p>",
        "es": "<p>Muestra el banco y el preset activos (A1). Al tocarlo se abre <strong>ELEGIR BANCO</strong>, la cuadrícula con las diez letras. Los bancos desactivados en <strong>CONFIGURACIÓN › BANCOS</strong> aparecen apagados.</p><p>En el modo LIVE el visor pasa a <strong>FX · SWITCH n</strong> y las teclas eligen el footswitch que estás editando.</p>"
       }
      },
      {
       "name": {
        "pt": "As teclas 1 a 6",
        "en": "Keys 1 to 6",
        "es": "Las teclas 1 a 6"
       },
       "type": {
        "pt": "preset",
        "en": "preset",
        "es": "preset"
       },
       "desc": {
        "pt": "<p>A tecla acesa é o preset em edição — e o que a controladora está tocando. Nas placas de quatro footswitches as teclas 5 e 6 ficam apagadas: esses presets existem na memória, mas o pé não os alcança.</p>",
        "en": "<p>The lit key is the preset you're editing — and the one the controller is playing. On four-footswitch boards keys 5 and 6 stay dimmed: those presets exist in memory, but your foot can't reach them.</p>",
        "es": "<p>La tecla encendida es el preset en edición — y el que está sonando en la controladora. En las placas de cuatro footswitches las teclas 5 y 6 quedan apagadas: esos presets existen en la memoria, pero el pie no los alcanza.</p>"
       }
      },
      {
       "name": {
        "pt": "A pílula do nome",
        "en": "The name pill",
        "es": "La píldora del nombre"
       },
       "type": {
        "pt": "texto",
        "en": "text",
        "es": "texto"
       },
       "desc": {
        "pt": "<p>É o campo do nome do preset (até 16 caracteres) — toque e escreva.</p>",
        "en": "<p>This is the preset name field (up to 16 characters) — tap it and type.</p>",
        "es": "<p>Es el campo del nombre del preset (hasta 16 caracteres) — tócalo y escribe.</p>"
       }
      },
      {
       "name": {
        "pt": "PRESET | LIVE",
        "en": "PRESET | LIVE",
        "es": "PRESET | LIVE"
       },
       "type": {
        "pt": "modo",
        "en": "mode",
        "es": "modo"
       },
       "desc": {
        "pt": "<p>A escolha mais importante da tela. Em <strong>PRESET</strong> você edita o que o preset chama; em <strong>LIVE</strong>, o que cada footswitch faz dentro dele. Ela troca o modo da controladora de verdade, e o pedal muda de tela junto. O botão grande do meio, na barra de baixo, alterna entre os dois também.</p>",
        "en": "<p>The most important choice on the screen. In <strong>PRESET</strong> you edit what the preset calls; in <strong>LIVE</strong>, what each footswitch does inside it. It really changes the controller's mode, and the pedal's screen changes with it. The big button in the middle of the bottom bar also switches between the two.</p>",
        "es": "<p>La elección más importante de la pantalla. En <strong>PRESET</strong> editas lo que llama el preset; en <strong>LIVE</strong>, lo que hace cada footswitch dentro de él. Cambia el modo de la controladora de verdad, y el pedal cambia de pantalla a la vez. El botón grande del centro, en la barra inferior, también alterna entre los dos.</p>"
       }
      },
      {
       "name": {
        "pt": "FOCO",
        "en": "FOCUS",
        "es": "FOCO"
       },
       "type": {
        "pt": "botão redondo",
        "en": "round button",
        "es": "botón redondo"
       },
       "desc": {
        "pt": "<p>O botão redondo entre PRESET e LIVE. Toque nele e <strong>pise em qualquer footswitch da controladora</strong>: a janela mostra em letras grandes qual foi pisado (FS1, FS2…) e o que ele faz.</p><p>Em <strong>PRESET</strong> aparece o preset daquele footswitch, com o campo para escolher o preset do seu pedal que ele chama. Em <strong>LIVE</strong> aparecem o modo do footswitch e o ícone da tela (tocar em cada um abre a escolha) e as opções dele: o comando, o LED, DISPARA e COMEÇA no STOMP, e o editor completo nos outros modos. No modo HÍBRIDO cada footswitch abre a visão do papel dele.</p><p>A controladora continua funcionando normal com a janela aberta: a pisada troca de preset e manda MIDI como sempre. Sem a controladora conectada, toque num dos footswitches desenhados na janela. Veja <a href=\"#modo-live/live-foco\">FOCO</a>.</p>",
        "en": "<p>The round button between PRESET and LIVE. Tap it and <strong>press any footswitch on the controller</strong>: the window shows in large letters which one was pressed (FS1, FS2…) and what it does.</p><p>In <strong>PRESET</strong> you see that footswitch's preset, with the field to choose which preset of your pedal it calls. In <strong>LIVE</strong> you see the footswitch mode and the display icon (tapping each one opens the picker) and its options: the command, the LED, FIRES and STARTS in STOMP, and the full editor in the other modes. In HYBRID mode each footswitch opens the view for its own role.</p><p>The controller keeps working normally while the window is open: the press changes preset and sends MIDI as always. Without the controller connected, tap one of the footswitches drawn in the window. See <a href=\"#modo-live/live-foco\">FOCUS</a>.</p>",
        "es": "<p>El botón redondo entre PRESET y LIVE. Tócalo y <strong>pisa cualquier footswitch de la controladora</strong>: la ventana muestra en letras grandes cuál fue pisado (FS1, FS2…) y qué hace.</p><p>En <strong>PRESET</strong> aparece el preset de ese footswitch, con el campo para elegir el preset de tu pedal que llama. En <strong>LIVE</strong> aparecen el modo del footswitch y el ícono de la pantalla (al tocar cada uno se abre la elección) y sus opciones: el comando, el LED, DISPARA y EMPIEZA en el STOMP, y el editor completo en los otros modos. En el modo HÍBRIDO cada footswitch abre la vista de su papel.</p><p>La controladora sigue funcionando normal con la ventana abierta: la pisada cambia de preset y envía MIDI como siempre. Sin la controladora conectada, toca uno de los footswitches dibujados en la ventana. Mira <a href=\"#modo-live/live-foco\">FOCO</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "SINGLE LAYER / DUAL LAYER",
        "en": "SINGLE LAYER / DUAL LAYER",
        "es": "SINGLE LAYER / DUAL LAYER"
       },
       "type": {
        "pt": "layer",
        "en": "layer",
        "es": "layer"
       },
       "desc": {
        "pt": "<p>No modo PRESET, liga ou desliga a <strong>segunda camada</strong> de funções do LIVE neste preset (os seis pés ganham uma segunda página). No modo LIVE, o mesmo botão vira <strong>LAYER 1 / LAYER 2</strong> e escolhe qual camada você está editando.</p>",
        "en": "<p>In PRESET mode, it turns the <strong>second layer</strong> of LIVE functions on or off for this preset (the six footswitches get a second page). In LIVE mode, the same button becomes <strong>LAYER 1 / LAYER 2</strong> and picks which layer you're editing.</p>",
        "es": "<p>En el modo PRESET, activa o desactiva la <strong>segunda capa</strong> de funciones del LIVE en este preset (los seis footswitches ganan una segunda página). En el modo LIVE, el mismo botón pasa a <strong>LAYER 1 / LAYER 2</strong> y elige qué capa estás editando.</p>"
       }
      }
     ],
     "group": {
      "pt": "A tela",
      "en": "The screen",
      "es": "La pantalla"
     },
     "nav": {
      "pt": "O console",
      "en": "The console",
      "es": "La consola"
     }
    },
    {
     "id": "tela-bancos",
     "title": {
      "pt": "Escolher o banco",
      "en": "Choosing the bank",
      "es": "Elegir el banco"
     },
     "purpose": {
      "pt": "A grade com as dez letras abre ao tocar no mostrador. Um toque na letra leva direto ao banco, sem passar pelos do meio.",
      "en": "The grid with the ten letters opens when you tap the readout. One tap on a letter takes you straight to that bank, without stepping through the ones in between.",
      "es": "La cuadrícula con las diez letras se abre al tocar el visor. Un toque en la letra te lleva directo al banco, sin pasar por los del medio."
     },
     "shot": "preset-bancos",
     "fields": [
      {
       "name": {
        "pt": "Letras apagadas",
        "en": "Dimmed letters",
        "es": "Letras apagadas"
       },
       "type": {
        "pt": "bancos desligados",
        "en": "banks turned off",
        "es": "bancos desactivados"
       },
       "desc": {
        "pt": "<p>São os bancos desligados em <strong>CONFIGURAÇÕES › BANCOS › BANCOS ATIVOS</strong>. Desligar os que você não usa faz a navegação pelo pé pular direto por cima deles.</p>",
        "en": "<p>These are the banks turned off in <strong>SETTINGS › BANKS › ACTIVE BANKS</strong>. Turning off the ones you don't use makes footswitch navigation skip right over them.</p>",
        "es": "<p>Son los bancos desactivados en <strong>CONFIGURACIÓN › BANCOS › BANCOS ACTIVOS</strong>. Desactivar los que no usas hace que la navegación con el pie los salte directamente.</p>"
       }
      },
      {
       "name": {
        "pt": "Bancos e repertório",
        "en": "Banks and setlist",
        "es": "Bancos y repertorio"
       },
       "type": {
        "pt": "dica",
        "en": "tip",
        "es": "consejo"
       },
       "desc": {
        "pt": "<p>Um banco costuma ser um show, um set ou uma banda; os seis presets dentro dele, as músicas.</p>",
        "en": "<p>A bank is usually a show, a set or a band; the six presets inside it, the songs.</p>",
        "es": "<p>Un banco suele ser un show, un set o una banda; los seis presets dentro de él, las canciones.</p>"
       }
      }
     ],
     "group": {
      "pt": "A tela",
      "en": "The screen",
      "es": "La pantalla"
     }
    },
    {
     "id": "tela-barra",
     "title": {
      "pt": "A barra de baixo",
      "en": "The bottom bar",
      "es": "La barra inferior"
     },
     "purpose": {
      "pt": "Cinco botões que valem para o editor inteiro: conexão, configurações, início, copiar/colar e salvar.",
      "en": "Five buttons that work across the whole editor: connection, settings, home, copy/paste and save.",
      "es": "Cinco botones que valen para todo el editor: conexión, configuración, inicio, copiar/pegar y guardar."
     },
     "shot": "preset-tabbar",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-tabbar-conn",
       "at": "c",
       "label": {
        "pt": "conexão",
        "en": "connection",
        "es": "conexión"
       }
      },
      {
       "n": 2,
       "sel": ".bf-nav-settings",
       "at": "c",
       "label": {
        "pt": "configurações",
        "en": "settings",
        "es": "configuración"
       }
      },
      {
       "n": 3,
       "sel": ".bf-nav-home",
       "at": "c",
       "label": {
        "pt": "início",
        "en": "home",
        "es": "inicio"
       }
      },
      {
       "n": 4,
       "sel": ".bf-tabbar-plus",
       "at": "c",
       "label": {
        "pt": "copiar e colar",
        "en": "copy and paste",
        "es": "copiar y pegar"
       }
      },
      {
       "n": 5,
       "sel": ".bf-save",
       "at": "c",
       "label": {
        "pt": "salvar",
        "en": "save",
        "es": "guardar"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Conexão",
        "en": "Connection",
        "es": "Conexión"
       },
       "type": {
        "pt": "status",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p>A cor diz como você está ligado: <strong>STA</strong> verde (rede de casa), <strong>AP</strong> amarelo (Wi-Fi do pedal), <strong>USB</strong> azul (cabo) e <strong>OFFLINE</strong> com o Wi-Fi riscado em vermelho. Tocar abre a janela <strong>Conectar ao pedal</strong>.</p>",
        "en": "<p>The color tells you how you're connected: green <strong>STA</strong> (home network), yellow <strong>AP</strong> (the pedal's Wi-Fi), blue <strong>USB</strong> (cable) and <strong>OFFLINE</strong> with the Wi-Fi icon crossed out in red. Tapping it opens the <strong>Conectar ao pedal</strong> (Connect to the pedal) window.</p>",
        "es": "<p>El color indica cómo estás conectado: <strong>STA</strong> verde (red de casa), <strong>AP</strong> amarillo (Wi-Fi del pedal), <strong>USB</strong> azul (cable) y <strong>OFFLINE</strong> con el Wi-Fi tachado en rojo. Al tocarlo se abre la ventana <strong>Conectar ao pedal</strong> (Conectar al pedal).</p>"
       }
      },
      {
       "name": {
        "pt": "Configurações",
        "en": "Settings",
        "es": "Configuración"
       },
       "type": {
        "pt": "navegação",
        "en": "navigation",
        "es": "navegación"
       },
       "desc": {
        "pt": "<p>A engrenagem abre o menu <strong>CONFIGURAÇÕES</strong>, com busca e todos os destinos, de MODO AMIGÁVEL a RESTAURAR.</p>",
        "en": "<p>The gear opens the <strong>SETTINGS</strong> menu, with a search and every destination, from FRIENDLY MODE to FACTORY RESET.</p>",
        "es": "<p>El engranaje abre el menú <strong>CONFIGURACIÓN</strong>, con búsqueda y todos los destinos, de MODO AMIGABLE a RESTAURAR.</p>"
       }
      },
      {
       "name": {
        "pt": "Início",
        "en": "Home",
        "es": "Inicio"
       },
       "type": {
        "pt": "navegação",
        "en": "navigation",
        "es": "navegación"
       },
       "desc": {
        "pt": "<p>O botão azul grande. Fora da tela inicial ele é a <strong>casa</strong>: volta para o preset, venha de onde vier. Já na tela inicial, ele mostra o modo atual e <strong>alterna entre PRESET e LIVE</strong>.</p>",
        "en": "<p>The big blue button. Away from the home screen it's the <strong>home</strong> button: it takes you back to the preset, wherever you are. On the home screen, it shows the current mode and <strong>switches between PRESET and LIVE</strong>.</p>",
        "es": "<p>El botón azul grande. Fuera de la pantalla inicial es la <strong>casa</strong>: vuelve al preset, vengas de donde vengas. Ya en la pantalla inicial, muestra el modo actual y <strong>alterna entre PRESET y LIVE</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "O menu de ações",
        "en": "The actions menu",
        "es": "El menú de acciones"
       },
       "type": {
        "pt": "ações",
        "en": "actions",
        "es": "acciones"
       },
       "desc": {
        "pt": "<p>O botão de controles deslizantes abre o menu para copiar, colar, trocar de lugar e apagar, separado por <strong>SWITCH</strong>, <strong>PRESET</strong>, <strong>LAYER</strong>, <strong>BANCO</strong> e <strong>CANAL MIDI</strong>.</p>",
        "en": "<p>The sliders button opens the menu to copy, paste, swap and erase, split into <strong>SWITCH</strong>, <strong>PRESET</strong>, <strong>LAYER</strong>, <strong>BANK</strong> and <strong>MIDI CHANNEL</strong>.</p>",
        "es": "<p>El botón de controles deslizantes abre el menú para copiar, pegar, cambiar de lugar y borrar, separado por <strong>SWITCH</strong>, <strong>PRESET</strong>, <strong>LAYER</strong>, <strong>BANCO</strong> y <strong>CANAL MIDI</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Salvar",
        "en": "Save",
        "es": "Guardar"
       },
       "type": {
        "pt": "status e ação",
        "en": "status and action",
        "es": "estado y acción"
       },
       "desc": {
        "pt": "<p>Com o salvamento automático (o padrão), o editor grava sozinho menos de um segundo depois de cada mudança, e o disquete muda de cor: <strong>vermelho</strong> = há alteração pendente, <strong>amarelo</strong> = gravando, <strong>verde</strong> = tudo gravado. Com o salvamento automático desligado, toque nele para gravar.</p>",
        "en": "<p>With auto save on (the default), the editor saves on its own less than a second after each change, and the floppy disk changes color: <strong>red</strong> = there's a pending change, <strong>yellow</strong> = saving, <strong>green</strong> = everything saved. With auto save turned off, tap it to save.</p>",
        "es": "<p>Con el guardado automático (el predeterminado), el editor guarda solo menos de un segundo después de cada cambio, y el disquete cambia de color: <strong>rojo</strong> = hay un cambio pendiente, <strong>amarillo</strong> = guardando, <strong>verde</strong> = todo guardado. Con el guardado automático desactivado, tócalo para guardar.</p>"
       }
      }
     ],
     "group": {
      "pt": "A tela",
      "en": "The screen",
      "es": "La pantalla"
     }
    },
    {
     "id": "tela-principal",
     "title": {
      "pt": "O card PRINCIPAL",
      "en": "The MAIN card",
      "es": "La tarjeta PRINCIPAL"
     },
     "purpose": {
      "pt": "O que o preset manda quando é chamado — o PC e os envios extras (e o canal, quando você usa mais de um aparelho) — e a fileira de atalhos para o resto do editor.",
      "en": "What the preset sends when it's called up — the PC and the extra messages (and the channel, when you use more than one device) — and the row of shortcuts to the rest of the editor.",
      "es": "Lo que envía el preset cuando se llama — el PC y los envíos extra (y el canal, cuando usas más de un equipo) — y la fila de atajos al resto del editor."
     },
     "shot": "preset-principal",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-studio-np-pill-l.is-pc",
       "label": {
        "pt": "PC",
        "en": "PC",
        "es": "PC"
       }
      },
      {
       "n": 2,
       "sel": ".bf-np-sendsto",
       "label": {
        "pt": "VAI PARA",
        "en": "GOES TO",
        "es": "VA A"
       }
      },
      {
       "n": 3,
       "sel": ".bf-studio-np-extras-btn",
       "at": "tr",
       "label": {
        "pt": "EXTRAS",
        "en": "EXTRAS",
        "es": "EXTRAS"
       }
      },
      {
       "n": 4,
       "sel": ".bf-np-shortcut.is-accent",
       "label": {
        "pt": "MODO PALCO e SETLIST",
        "en": "STAGE MODE and SETLIST",
        "es": "MODO ESCENARIO y SETLIST"
       }
      },
      {
       "n": 5,
       "sel": ".bf-np-shortcut.is-device",
       "label": {
        "pt": "editores dos aparelhos",
        "en": "device editors",
        "es": "editores de los equipos"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "PC",
        "en": "PC",
        "es": "PC"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>O som que a pedaleira carrega quando o preset é chamado. Vai até 600: acima de 127 a BFMiDi manda junto o <em>Bank Select</em> no formato do aparelho escolhido no Modo Amigável.</p><p>Com um aparelho só, o topo da lista tem <strong>NENHUM</strong>: o preset não manda PC.</p>",
        "en": "<p>The sound your multi-effects unit loads when the preset is called up. It goes up to 600: above 127 the BFMiDi also sends <em>Bank Select</em> in the format of the device chosen in Friendly Mode.</p><p>With a single device, the top of the list has <strong>NONE</strong>: the preset sends no PC.</p>",
        "es": "<p>El sonido que carga la pedalera cuando se llama el preset. Llega hasta 600: por encima de 127 la BFMiDi envía también el <em>Bank Select</em> en el formato del equipo elegido en el Modo Amigable.</p><p>Con un solo equipo, arriba en la lista está <strong>NINGUNO</strong>: el preset no envía PC.</p>"
       }
      },
      {
       "name": {
        "pt": "VAI PARA",
        "en": "GOES TO",
        "es": "VA A"
       },
       "type": {
        "pt": "aviso",
        "en": "note",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Com um aparelho só no Modo Amigável, o editor usa o canal dele sozinho: o campo CANAL não aparece e esta linha diz para onde o PC vai — por exemplo <em>Vai para: Valeton GP-5 (canal 1)</em>. Sem aparelho escolhido, tudo vai no canal 1 e a linha não aparece.</p>",
        "en": "<p>With a single device in Friendly Mode, the editor uses that device's channel on its own: the CHANNEL field doesn't show up and this line tells you where the PC goes — for example <em>Goes to: Valeton GP-5 (channel 1)</em>. With no device chosen, everything goes on channel 1 and the line doesn't show up.</p>",
        "es": "<p>Con un solo equipo en el Modo Amigable, el editor usa el canal de ese equipo solo: el campo CANAL no aparece y esta línea dice a dónde va el PC — por ejemplo <em>Va a: Valeton GP-5 (canal 1)</em>. Sin equipo elegido, todo va en el canal 1 y la línea no aparece.</p>"
       }
      },
      {
       "name": {
        "pt": "EXTRAS",
        "en": "EXTRAS",
        "es": "EXTRAS"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Cada toque acrescenta um envio extra: uma mensagem a mais que sai junto com o PC (começa como PC no mesmo canal do preset). Com pelo menos um extra, a lista aparece logo embaixo. Veja o card seguinte.</p>",
        "en": "<p>Each tap adds an extra message that goes out together with the PC (it starts as a PC on the preset's own channel). Once there is at least one extra, the list shows up right below. See the next card.</p>",
        "es": "<p>Cada toque agrega un envío extra: un mensaje más que sale junto con el PC (empieza como PC en el mismo canal del preset). Con al menos un extra, la lista aparece justo abajo. Mira la tarjeta siguiente.</p>"
       }
      },
      {
       "name": {
        "pt": "MODO PALCO e SETLIST",
        "en": "STAGE MODE and SETLIST",
        "es": "MODO ESCENARIO y SETLIST"
       },
       "type": {
        "pt": "atalhos",
        "en": "shortcuts",
        "es": "atajos"
       },
       "desc": {
        "pt": "<p>Os dois botões grandes, nos aplicativos e no site. <strong>MODO PALCO</strong> abre o painel do show em tela cheia. <strong>SETLIST</strong> abre a lista do show, onde você monta as músicas. Cada um tem o seu capítulo neste manual: <a href=\"#palco\">Modo Palco</a> e <a href=\"#setlist\">Modo Setlist</a>.</p>",
        "en": "<p>The two big buttons, in the apps and on the website. <strong>STAGE MODE</strong> opens the show panel in full screen. <strong>SETLIST</strong> opens the show list, where you build the songs. Each one has its own chapter in this manual: <a href=\"#palco\">Stage Mode</a> and <a href=\"#setlist\">Setlist Mode</a>.</p>",
        "es": "<p>Los dos botones grandes, en las aplicaciones y en el sitio. <strong>MODO ESCENARIO</strong> abre el panel del show en pantalla completa. <strong>SETLIST</strong> abre la lista del show, donde armas las canciones. Cada uno tiene su capítulo en este manual: <a href=\"#palco\">Modo Escenario</a> y <a href=\"#setlist\">Modo Setlist</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "Editores dos aparelhos",
        "en": "Device editors",
        "es": "Editores de los equipos"
       },
       "type": {
        "pt": "atalhos automáticos",
        "en": "automatic shortcuts",
        "es": "atajos automáticos"
       },
       "desc": {
        "pt": "<p>Quando uma <strong>Valeton GP-5 ou GP-50</strong>, <strong>IK TONEX ONE</strong>, <strong>Neural DSP Nano Cortex</strong>, <strong>Hotone Ampero II Stomp</strong> ou <strong>BOSS GT-1000</strong> ou <strong>M-VAVE Tank-G</strong> está plugada no USB Host — ou quando o Modo Amigável tem um <strong>Kemper</strong> —, aparece um botão com a cor do aparelho que abre o editor de preset dele.</p>",
        "en": "<p>When a <strong>Valeton GP-5 or GP-50</strong>, <strong>IK TONEX ONE</strong>, <strong>Neural DSP Nano Cortex</strong>, <strong>Hotone Ampero II Stomp</strong> or <strong>BOSS GT-1000</strong> is plugged into the USB Host — or when Friendly Mode has a <strong>Kemper</strong> — a button in the device's color appears that opens its preset editor.</p>",
        "es": "<p>Cuando una <strong>Valeton GP-5 o GP-50</strong>, <strong>IK TONEX ONE</strong>, <strong>Neural DSP Nano Cortex</strong>, <strong>Hotone Ampero II Stomp</strong> o <strong>BOSS GT-1000</strong> está conectada al USB Host — o cuando el Modo Amigable tiene un <strong>Kemper</strong> —, aparece un botón con el color del equipo que abre su editor de presets.</p>"
       }
      },
      {
       "name": {
        "pt": "Os seus atalhos",
        "en": "Your shortcuts",
        "es": "Tus atajos"
       },
       "type": {
        "pt": "atalhos",
        "en": "shortcuts",
        "es": "atajos"
       },
       "desc": {
        "pt": "<p>Só no editor aberto pela própria controladora (<code>bfmidi.local</code>): botões para as telas de configuração que você mais usa, escolhidos em <strong>CONFIGURAÇÕES › EDITOR › ATALHOS</strong>. Nos aplicativos e no site a fileira tem só o MODO PALCO, o SETLIST e os editores dos aparelhos.</p>",
        "en": "<p>Only in the editor opened from the controller itself (<code>bfmidi.local</code>): buttons for the settings screens you use most, chosen in <strong>SETTINGS › EDITOR › SHORTCUTS</strong>. In the apps and on the website the row only has STAGE MODE, SETLIST and the device editors.</p>",
        "es": "<p>Solo en el editor abierto desde la propia controladora (<code>bfmidi.local</code>): botones para las pantallas de configuración que más usas, elegidos en <strong>CONFIGURACIÓN › EDITOR › ATAJOS</strong>. En las aplicaciones y en el sitio la fila tiene solo el MODO ESCENARIO, el SETLIST y los editores de los equipos.</p>"
       }
      },
      {
       "name": {
        "pt": "CANAL",
        "en": "CHANNEL",
        "es": "CANAL"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>Só aparece quando o Modo Amigável tem mais de um canal em uso (dois aparelhos, ou um canal acrescentado com <strong>+ ADICIONAR CANAL</strong>). O campo mostra o número, ou o nome do aparelho quando o canal está no Modo Amigável. <strong>OFF</strong> = o preset não manda PC, e o card avisa isso logo embaixo.</p><p>Um preset antigo que manda o PC num canal fora do Modo Amigável também mostra o campo, com um aviso e dois botões: <strong>USAR O CANAL n</strong> passa o preset para o seu canal; <strong>ADICIONAR O CANAL n</strong> passa a usar os dois.</p>",
        "en": "<p>Only shows up when Friendly Mode has more than one channel in use (two devices, or a channel added with <strong>+ ADD CHANNEL</strong>). The field shows the number, or the device’s name when the channel is in Friendly Mode. <strong>OFF</strong> = the preset sends no PC, and the card says so right below.</p><p>An older preset that sends its PC on a channel outside Friendly Mode also shows the field, with a warning and two buttons: <strong>USE CHANNEL n</strong> moves the preset to your channel; <strong>ADD CHANNEL n</strong> starts using both.</p>",
        "es": "<p>Solo aparece cuando el Modo Amigable tiene más de un canal en uso (dos equipos, o un canal añadido con <strong>+ AÑADIR CANAL</strong>). El campo muestra el número, o el nombre del equipo cuando el canal está en el Modo Amigable. <strong>OFF</strong> = el preset no envía PC, y la tarjeta lo avisa justo abajo.</p><p>Un preset antiguo que envía el PC en un canal fuera del Modo Amigable también muestra el campo, con un aviso y dos botones: <strong>USAR EL CANAL n</strong> pasa el preset a tu canal; <strong>AGREGAR EL CANAL n</strong> pasa a usar los dos.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "O título do card diz o que ele faz: <strong>O A1 CHAMA ESTE PRESET DO PEDAL</strong>. A seta aponta o campo do PC.",
       "en": "The card title says what it does: <strong>A1 CALLS THIS PEDAL PRESET</strong>. The arrow points to the PC field.",
       "es": "El título de la tarjeta dice lo que hace: <strong>A1 LLAMA ESTE PRESET DEL PEDAL</strong>. La flecha señala el campo del PC."
      },
      {
       "pt": "Os atalhos só aparecem no modo PRESET. No modo LIVE o card do meio é o do footswitch.",
       "en": "Shortcuts only appear in PRESET mode. In LIVE mode the middle card is the footswitch card.",
       "es": "Los atajos solo aparecen en el modo PRESET. En el modo LIVE la tarjeta del medio es la del footswitch."
      }
     ],
     "group": {
      "pt": "O preset",
      "en": "The preset",
      "es": "El preset"
     }
    },
    {
     "id": "tela-extras",
     "title": {
      "pt": "Envios extras",
      "en": "Extra messages",
      "es": "Envíos extra"
     },
     "purpose": {
      "pt": "Além do PC principal, o preset pode mandar até mais 12 mensagens ao ser chamado — e é assim que você prepara a cena inteira num toque.",
      "en": "Besides the main PC, the preset can send up to 12 more messages when it's called up — that's how you set up the whole scene in one tap.",
      "es": "Además del PC principal, el preset puede enviar hasta 12 mensajes más al ser llamado — y así preparas toda la escena con un solo toque."
     },
     "howto": [
      {
       "pt": "Toque em <strong>EXTRAS</strong>, ao lado do PC (ou do CANAL, quando ele aparece): cada toque acrescenta uma linha, que começa como PC no mesmo canal do preset.",
       "en": "Tap <strong>EXTRAS</strong>, next to the PC (or to CHANNEL, when it shows up): each tap adds a line, which starts as a PC on the preset's own channel.",
       "es": "Toca <strong>EXTRAS</strong>, junto al PC (o al CANAL, cuando aparece): cada toque agrega una línea, que empieza como PC en el mismo canal del preset."
      },
      {
       "pt": "Em cada linha, o disco ao lado do número troca entre PC e CC.",
       "en": "On each line, the round button next to the number switches between PC and CC.",
       "es": "En cada línea, el botón redondo junto al número cambia entre PC y CC."
      },
      {
       "pt": "Escolha número, valor (no CC) e canal de cada linha.",
       "en": "Choose the number, value (for a CC) and channel of each line.",
       "es": "Elige número, valor (en el CC) y canal de cada línea."
      }
     ],
     "shot": "preset-extras",
     "fields": [
      {
       "name": {
        "pt": "Até 12 envios",
        "en": "Up to 12 messages",
        "es": "Hasta 12 envíos"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p>Cada linha é um PC ou um CC, com o seu canal. Trocar o som da pedaleira, ligar o delay, ajustar o volume de outro aparelho e mudar a cena da mesa — tudo no mesmo preset.</p><p>Os extras sempre mostram o canal, mesmo quando o card esconde o do PC: muitas vezes eles existem justamente para falar com outro aparelho.</p>",
        "en": "<p>Each row is a PC or a CC, with its own channel. Change the sound on your multi-effects unit, turn on the delay, set the volume of another device and change the mixer scene — all in the same preset.</p><p>Extras always show their channel, even when the card hides the PC's: they are often there precisely to talk to another device.</p>",
        "es": "<p>Cada fila es un PC o un CC, con su propio canal. Cambiar el sonido de la pedalera, activar el delay, ajustar el volumen de otro equipo y cambiar la escena de la mezcladora — todo en el mismo preset.</p><p>Los extras siempre muestran el canal, aunque la tarjeta oculte el del PC: muchas veces existen justamente para hablar con otro equipo.</p>"
       }
      },
      {
       "name": {
        "pt": "Valor EXP — o pedal de expressão neste preset",
        "en": "EXP value — the expression pedal in this preset",
        "es": "Valor EXP — el pedal de expresión en este preset"
       },
       "type": {
        "pt": "valor especial",
        "en": "special value",
        "es": "valor especial"
       },
       "desc": {
        "pt": "<p>Nas placas com entrada de expressão, a lista de valores de uma linha CC termina com <strong>EXP (PEDAL DE EXPRESSÃO)</strong>. Essa linha não manda MIDI: ela diz para onde o pedal de expressão aponta enquanto este preset estiver ativo. Escolhido o EXP, uma linha logo embaixo explica isso na tela.</p><p>O destino do preset substitui o CC e o canal do card de expressão (que viram só o padrão) e funciona mesmo com aquele card desligado. Pode ter mais de uma linha EXP, para o mesmo pedal controlar dois destinos.</p>",
        "en": "<p>On boards with an expression input, the value list of a CC row ends with <strong>EXP (PEDAL DE EXPRESSÃO)</strong> (expression pedal). That row doesn't send MIDI: it tells the expression pedal where to point while this preset is active. Once EXP is chosen, a line right below explains this on screen.</p><p>The preset's target replaces the CC and channel from the expression card (which become just the default) and works even with that card turned off. You can have more than one EXP row, so the same pedal controls two targets.</p>",
        "es": "<p>En las placas con entrada de expresión, la lista de valores de una fila CC termina con <strong>EXP (PEDAL DE EXPRESSÃO)</strong> (pedal de expresión). Esa fila no envía MIDI: indica hacia dónde apunta el pedal de expresión mientras este preset esté activo. Elegido el EXP, una línea justo abajo lo explica en pantalla.</p><p>El destino del preset reemplaza el CC y el canal de la tarjeta de expresión (que pasan a ser solo el valor predeterminado) y funciona aun con esa tarjeta desactivada. Puede haber más de una fila EXP, para que el mismo pedal controle dos destinos.</p>"
       }
      },
      {
       "name": {
        "pt": "A ordem do envio",
        "en": "The sending order",
        "es": "El orden de envío"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>Ao chamar o preset, sai primeiro o PC e os extras; depois o estado inicial dos footswitches do LIVE; e só então o LED e a tela. Aparelhos lentos que perdem as primeiras mensagens podem ganhar uma pausa em <strong>CONFIGURAÇÕES › HARDWARE › OUT</strong>.</p>",
        "en": "<p>When the preset is called up, the PC and the extras go out first; then the initial state of the LIVE footswitches; and only then the LED and the screen. Slow devices that miss the first messages can get a pause in <strong>SETTINGS › HARDWARE › OUT</strong>.</p>",
        "es": "<p>Al llamar el preset, salen primero el PC y los extras; después el estado inicial de los footswitches del LIVE; y solo entonces el LED y la pantalla. A los equipos lentos que pierden los primeros mensajes puedes darles una pausa en <strong>CONFIGURACIÓN › HARDWARE › OUT</strong>.</p>"
       }
      }
     ],
     "group": {
      "pt": "O preset",
      "en": "The preset",
      "es": "El preset"
     }
    },
    {
     "id": "tela-display",
     "title": {
      "pt": "A tela do pedal e a aparência do preset",
      "en": "The pedal screen and the preset's look",
      "es": "La pantalla del pedal y la apariencia del preset"
     },
     "purpose": {
      "pt": "Ver, antes de pisar, exatamente o que a controladora vai mostrar — chamando o preset e tocando em LIVE. Os ajustes da tela ficam no botão CONFIGURAR DISPLAY.",
      "en": "See exactly what the controller will show before you step on anything — when calling up the preset and when playing in LIVE. The screen settings are behind the CONFIGURE DISPLAY button.",
      "es": "Ver, antes de pisar, exactamente lo que mostrará la controladora — al llamar el preset y al tocar en LIVE. Los ajustes de la pantalla están en el botón CONFIGURAR PANTALLA."
     },
     "howto": [
      {
       "pt": "Use as abas <strong>PRESET</strong> e <strong>LIVE</strong> no alto da prévia para ver as duas telas.",
       "en": "Use the <strong>PRESET</strong> and <strong>LIVE</strong> tabs at the top of the preview to see both screens.",
       "es": "Usa las pestañas <strong>PRESET</strong> y <strong>LIVE</strong> arriba de la vista previa para ver las dos pantallas."
      },
      {
       "pt": "Toque na prévia ou em <strong>CONFIGURAR DISPLAY</strong> para ajustar layout, ícones, nome e fundo.",
       "en": "Tap the preview or <strong>CONFIGURE DISPLAY</strong> to adjust the layout, icons, name and background.",
       "es": "Toca la vista previa o <strong>CONFIGURAR PANTALLA</strong> para ajustar el layout, los íconos, el nombre y el fondo."
      },
      {
       "pt": "No celular, o resumo embaixo do botão diz como a tela está, e tocar numa linha abre a janela naquele ponto. No computador, no lugar dele fica a lista <strong>O que sai ao pisar</strong>.",
       "en": "On the phone, the summary under the button says how the screen is set, and tapping a line opens the window at that point. On the computer, its place is taken by the list <strong>What A1 sends when pressed</strong>.",
       "es": "En el celular, el resumen debajo del botón dice cómo está la pantalla, y tocar una línea abre la ventana en ese punto. En la computadora, en su lugar está la lista <strong>Qué sale al pisar</strong>."
      }
     ],
     "shot": "preset-display",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-grid-screen",
       "label": {
        "pt": "prévia",
        "en": "preview",
        "es": "vista previa"
       }
      },
      {
       "n": 2,
       "sel": ".bf-dcfg-open",
       "label": {
        "pt": "CONFIGURAR DISPLAY",
        "en": "CONFIGURE DISPLAY",
        "es": "CONFIGURAR PANTALLA"
       }
      },
      {
       "n": 3,
       "sel": ".bf-pcall",
       "label": {
        "pt": "o que sai ao pisar",
        "en": "what goes out",
        "es": "qué sale al pisar"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "A prévia",
        "en": "The preview",
        "es": "La vista previa"
       },
       "type": {
        "pt": "visual",
        "en": "visual",
        "es": "visual"
       },
       "desc": {
        "pt": "<p>Desenha o que a controladora mostra, com fundo, nome e ícones. Footswitches cuja função não tem canal MIDI <strong>não aparecem</strong> — igual à tela do pedal.</p>",
        "en": "<p>Draws what the controller shows, with the background, name and icons. Footswitches whose function has no MIDI channel <strong>don't appear</strong> — just like on the pedal screen.</p>",
        "es": "<p>Dibuja lo que muestra la controladora, con el fondo, el nombre y los íconos. Los footswitches cuya función no tiene canal MIDI <strong>no aparecen</strong> — igual que en la pantalla del pedal.</p>"
       }
      },
      {
       "name": {
        "pt": "CONFIGURAR DISPLAY",
        "en": "CONFIGURE DISPLAY",
        "es": "CONFIGURAR PANTALLA"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Abre a janela com tudo o que muda a tela deste preset: layout, posição e tamanho dos ícones, nome, fonte, cores, fundo e FS externos.</p>",
        "en": "<p>Opens the window with everything that changes this preset's screen: layout, icon position and size, name, font, colors, background and external switches.</p>",
        "es": "<p>Abre la ventana con todo lo que cambia la pantalla de este preset: layout, posición y tamaño de los íconos, nombre, fuente, colores, fondo y FS externos.</p>"
       }
      },
      {
       "name": {
        "pt": "O que sai ao pisar",
        "en": "What it sends when pressed",
        "es": "Qué sale al pisar"
       },
       "type": {
        "pt": "no computador",
        "en": "on the computer",
        "es": "en la computadora"
       },
       "desc": {
        "pt": "<p>Tudo o que a controladora manda quando você chama este preset, na ordem: o PC, os envios extras e os footswitches que disparam na chamada, com os nomes do seu aparelho.</p><p>O botão <strong>LIGA / DESLIGA</strong> de uma linha muda como aquele footswitch começa. <strong>ENVIAR DE NOVO</strong> manda tudo outra vez, para você conferir no aparelho sem pisar.</p>",
        "en": "<p>Everything the controller sends when you call this preset, in order: the PC, the extra messages and the footswitches that fire on the call, with your device’s names.</p><p>The <strong>ON / OFF</strong> button on a line changes how that footswitch starts. <strong>SEND AGAIN</strong> sends everything once more, so you can check it on the device without stepping.</p>",
        "es": "<p>Todo lo que manda la controladora cuando llamas este preset, en orden: el PC, los envíos extra y los footswitches que disparan en la llamada, con los nombres de tu aparato.</p><p>El botón <strong>ACTIVA / DESACTIVA</strong> de una línea cambia cómo empieza ese footswitch. <strong>ENVIAR DE NUEVO</strong> manda todo otra vez, para que lo compruebes en el aparato sin pisar.</p>"
       },
       "shot": "preset-sai"
      },
      {
       "name": {
        "pt": "O resumo",
        "en": "The summary",
        "es": "El resumen"
       },
       "type": {
        "pt": "no celular",
        "en": "on the phone",
        "es": "en el celular"
       },
       "desc": {
        "pt": "<p>Linhas só de leitura: o visual (padrão, minimalista ou híbrido), o layout, o tamanho e o estilo do nome, e o fundo. Tocar numa linha abre o CONFIGURAR DISPLAY já naquela parte.</p>",
        "en": "<p>Read-only lines: the look (standard, minimalist or hybrid), the layout, the name size and style, and the background. Tapping a line opens CONFIGURE DISPLAY right at that part.</p>",
        "es": "<p>Líneas solo de lectura: el visual (estándar, minimalista o híbrido), el layout, el tamaño y el estilo del nombre, y el fondo. Tocar una línea abre CONFIGURAR PANTALLA justo en esa parte.</p>"
       }
      }
     ],
     "group": {
      "pt": "O preset",
      "en": "The preset",
      "es": "El preset"
     },
     "nav": {
      "pt": "A tela do pedal",
      "en": "The pedal screen",
      "es": "La pantalla del pedal"
     },
     "words": {
      "pt": " comandos lista enviar de novo o que sai",
      "en": " commands list send again what it sends",
      "es": " comandos lista enviar de nuevo qué sale"
     }
    },
    {
     "id": "tela-posicionar",
     "title": {
      "pt": "CONFIGURAR DISPLAY: layout, ícones, nome e fundo",
      "en": "CONFIGURE DISPLAY: layout, icons, name and background",
      "es": "CONFIGURAR PANTALLA: layout, íconos, nombre y fondo"
     },
     "purpose": {
      "pt": "Tudo o que muda a tela deste preset numa janela só: o arranjo e o tamanho dos ícones, onde fica o nome, a fonte, as cores e o fundo. No computador ela abre grande e na horizontal.",
      "en": "Everything that changes this preset's screen in a single window: the arrangement and size of the icons, where the name goes, the font, the colors and the background. On a computer it opens large and landscape.",
      "es": "Todo lo que cambia la pantalla de este preset en una sola ventana: la disposición y el tamaño de los íconos, dónde va el nombre, la fuente, los colores y el fondo. En la computadora se abre grande y en horizontal."
     },
     "howto": [
      {
       "pt": "A janela tem o palco grande de um lado e três abas do outro: <strong>TELA</strong> (visual, layout e fundo), <strong>NOME</strong> e <strong>ÍCONES</strong>. Tocar no nome ou num ícone do palco já abre a aba dele.",
       "en": "The window has the big stage on one side and three tabs on the other: <strong>SCREEN</strong> (look, layout and background), <strong>NAME</strong> and <strong>ICONS</strong>. Tapping the name or an icon on the stage opens its tab.",
       "es": "La ventana tiene el escenario grande de un lado y tres pestañas del otro: <strong>PANTALLA</strong> (visual, layout y fondo), <strong>NOMBRE</strong> e <strong>ÍCONOS</strong>. Tocar el nombre o un ícono del escenario ya abre su pestaña."
      },
      {
       "pt": "Arraste o nome e os ícones no palco. Arrastar um ícone num layout fixo (L1 a L4) passa a tela para Custom, com a mesma aparência.",
       "en": "Drag the name and the icons on the stage. Dragging an icon in a fixed layout (L1 to L4) switches the screen to Custom, with the same look.",
       "es": "Arrastra el nombre y los íconos en el escenario. Arrastrar un ícono en un layout fijo (L1 a L4) pasa la pantalla a Custom, con el mismo aspecto."
      },
      {
       "pt": "Escolha o layout na aba TELA. Ele vale só para este preset.",
       "en": "Pick the layout in the SCREEN tab. It applies only to this preset.",
       "es": "Elige el layout en la pestaña PANTALLA. Vale solo para este preset."
      },
      {
       "pt": "Use <strong>PRESET</strong> e <strong>LIVE</strong> no alto da janela para ajustar as duas telas sem fechar.",
       "en": "Use <strong>PRESET</strong> and <strong>LIVE</strong> at the top of the window to adjust both screens without closing it.",
       "es": "Usa <strong>PRESET</strong> y <strong>LIVE</strong> arriba de la ventana para ajustar las dos pantallas sin cerrarla."
      },
      {
       "pt": "Com o <strong>salvamento automático</strong> ligado (o padrão), cada mudança vale na hora e <strong>DESFAZER TUDO</strong> volta ao que era quando a janela abriu; <strong>CONCLUIR</strong> fecha. Com ele desligado, nada muda até <strong>APLICAR</strong>, e <strong>CANCELAR</strong> descarta tudo, perguntando antes.",
       "en": "With <strong>auto-save</strong> on (the default), every change applies right away and <strong>UNDO ALL</strong> brings back what it was when the window opened; <strong>DONE</strong> closes it. With auto-save off, nothing changes until <strong>APPLY</strong>, and <strong>CANCEL</strong> discards everything, asking first.",
       "es": "Con el <strong>guardado automático</strong> activado (el predeterminado), cada cambio se aplica al instante y <strong>DESHACER TODO</strong> vuelve a lo que era al abrir la ventana; <strong>LISTO</strong> la cierra. Con él desactivado, nada cambia hasta <strong>APLICAR</strong>, y <strong>CANCELAR</strong> descarta todo, preguntando antes."
      }
     ],
     "shot": "preset-configurar-display",
     "fields": [
      {
       "name": {
        "pt": "Visual da tela",
        "en": "Screen look",
        "es": "Visual de la pantalla"
       },
       "type": {
        "pt": "cartões",
        "en": "cards",
        "es": "tarjetas"
       },
       "desc": {
        "pt": "<p>Três visuais, que valem para todos os presets: <strong>PADRÃO</strong> (com os ícones, o fundo e o layout que você escolher), <strong>MINIMALISTA</strong> (blocos lisos com o desenho do modo, o nome e o que o footswitch está fazendo) e <strong>HÍBRIDO</strong> (os mesmos blocos, com o seu ícone). No minimalista e no híbrido, as opções de cor, bloco e tamanho aparecem aqui mesmo.</p>",
        "en": "<p>Three looks, which apply to every preset: <strong>STANDARD</strong> (with the icons, background and layout you choose), <strong>MINIMALIST</strong> (flat blocks with the mode drawing, the name and what the footswitch is doing) and <strong>HYBRID</strong> (the same blocks, with your icon). In minimalist and hybrid, the color, block and size options appear right here.</p>",
        "es": "<p>Tres visuales, que valen para todos los presets: <strong>ESTÁNDAR</strong> (con los íconos, el fondo y el layout que elijas), <strong>MINIMALISTA</strong> (bloques lisos con el dibujo del modo, el nombre y lo que está haciendo el footswitch) e <strong>HÍBRIDO</strong> (los mismos bloques, con tu ícono). En el minimalista y en el híbrido, las opciones de color, bloque y tamaño aparecen aquí mismo.</p>"
       },
       "shot": "preset-minimal"
      },
      {
       "name": {
        "pt": "Os layouts",
        "en": "The layouts",
        "es": "Los layouts"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p><strong>L1 a L4</strong> são arranjos fixos de ícones e <strong>Custom</strong> deixa você arrastar cada ícone e escolher o tamanho. Na tela PRESET existem ainda <strong>Nenhum</strong> (só o nome grande) e <strong>Lista</strong> (os presets em sequência).</p><p>Arrastar um ícone num layout L1–L4 converte a tela para Custom. Um preset que nunca escolheu layout mostra aceso o que o pedal desenha hoje.</p>",
        "en": "<p><strong>L1 to L4</strong> are fixed icon arrangements and <strong>Custom</strong> lets you drag each icon and choose its size. The PRESET screen also has <strong>Nenhum</strong> (None — just the big name) and <strong>Lista</strong> (List — the presets in sequence).</p><p>Dragging an icon in an L1–L4 layout turns the screen into Custom. A preset that never picked a layout shows lit the one the pedal draws today.</p>",
        "es": "<p><strong>L1 a L4</strong> son arreglos fijos de íconos y <strong>Custom</strong> te deja arrastrar cada ícono y elegir el tamaño. En la pantalla PRESET existen además <strong>Nenhum</strong> (Ninguno — solo el nombre grande) y <strong>Lista</strong> (los presets en secuencia).</p><p>Arrastrar un ícono en un layout L1–L4 convierte la pantalla en Custom. Un preset que nunca eligió layout muestra encendido el que el pedal dibuja hoy.</p>"
       }
      },
      {
       "name": {
        "pt": "Ícones",
        "en": "Icons",
        "es": "Íconos"
       },
       "type": {
        "pt": "Custom",
        "en": "Custom",
        "es": "Custom"
       },
       "desc": {
        "pt": "<p>No Custom, escolha o ícone (no palco ou nas fichas FS1 a G2), se ele aparece e o tamanho.</p><p>Na mesma aba, <strong>Aparência dos ícones · todos os presets</strong> traz as opções que valem para todos: o <strong>formato do ícone</strong> (padrão, círculo ou octógono, um para cada tela), na tela PRESET os <strong>nomes dos presets do banco</strong> no lugar dos ícones (com as cores e o tamanho), e na LIVE o <strong>Somente atual</strong>: no Custom, a tela mostra só o ícone do último footswitch pisado, na posição e no tamanho do quadro ATUAL do palco.</p>",
        "en": "<p>In Custom, pick the icon (on the stage or in the FS1 to G2 tiles), whether it shows and its size.</p><p>In the same tab, <strong>Icon appearance · all presets</strong> holds the options that apply to every preset: the <strong>icon shape</strong> (default, circle or octagon, one for each screen), on the PRESET screen the <strong>bank preset names</strong> in place of the icons (with their colors and size), and on LIVE <strong>Current only</strong>: in Custom, the screen shows only the icon of the last footswitch pressed, at the position and size of the CURRENT tile on the stage.</p>",
        "es": "<p>En Custom, elige el ícono (en el escenario o en las fichas FS1 a G2), si aparece y el tamaño.</p><p>En la misma pestaña, <strong>Apariencia de los íconos · todos los presets</strong> trae las opciones que valen para todos: la <strong>forma del ícono</strong> (estándar, círculo u octógono, una para cada pantalla), en la pantalla PRESET los <strong>nombres de los presets del banco</strong> en lugar de los íconos (con sus colores y tamaño), y en LIVE <strong>Solo el actual</strong>: en Custom, la pantalla muestra solo el ícono del último footswitch pisado, en la posición y el tamaño del cuadro ACTUAL del escenario.</p>"
       }
      },
      {
       "name": {
        "pt": "Nome do preset",
        "en": "Preset name",
        "es": "Nombre del preset"
       },
       "type": {
        "pt": "texto e cores",
        "en": "text and colors",
        "es": "texto y colores"
       },
       "desc": {
        "pt": "<p>O interruptor <strong>Mostrar</strong> vale para a tela escolhida no alto (PRESET ou LIVE); a etiqueta <strong>GLOBAL</strong> diz que o preset ainda segue o padrão. Fonte e cores ficam apagadas quando o nome não aparece.</p>",
        "en": "<p>The <strong>Show</strong> switch applies to the screen picked at the top (PRESET or LIVE); the <strong>GLOBAL</strong> tag means the preset still follows the default. Font and colors are dimmed when the name is hidden.</p>",
        "es": "<p>El interruptor <strong>Mostrar</strong> vale para la pantalla elegida arriba (PRESET o LIVE); la etiqueta <strong>GLOBAL</strong> dice que el preset aún sigue el predeterminado. La fuente y los colores quedan atenuados cuando el nombre no aparece.</p>"
       }
      },
      {
       "name": {
        "pt": "Fundo da tela",
        "en": "Screen background",
        "es": "Fondo de pantalla"
       },
       "type": {
        "pt": "fundos",
        "en": "backgrounds",
        "es": "fondos"
       },
       "desc": {
        "pt": "<p>Na aba TELA fica o fundo da tela que está no palco; troque PRESET e LIVE no alto da janela para ajustar o outro. Pode ser cor, degradê ou uma imagem enviada em <strong>CONFIGURAÇÕES › IMAGENS</strong>.</p>",
        "en": "<p>The SCREEN tab has the background of the screen shown on the stage; switch PRESET and LIVE at the top of the window to set the other one. It can be a color, a gradient or an image uploaded in <strong>SETTINGS › IMAGES</strong>.</p>",
        "es": "<p>En la pestaña PANTALLA está el fondo de la pantalla que se ve en el escenario; cambia PRESET y LIVE arriba de la ventana para ajustar el otro. Puede ser un color, un degradado o una imagen subida en <strong>CONFIGURACIÓN › IMÁGENES</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "FS externos",
        "en": "External switches",
        "es": "FS externos"
       },
       "type": {
        "pt": "liga/desliga",
        "en": "on/off",
        "es": "activar/desactivar"
       },
       "desc": {
        "pt": "<p>Só nas placas com entrada de switch externo. Liga ou desliga ESW1 e ESW2 neste preset; as caixas aparecem no palco só como referência — posição e cores ficam em <strong>CONFIGURAÇÕES › FOOTSWITCHES</strong>.</p>",
        "en": "<p>Only on boards with external switch inputs. Turns ESW1 and ESW2 on or off for this preset; the boxes show on the stage for reference only — position and colors are in <strong>SETTINGS › FOOTSWITCHES</strong>.</p>",
        "es": "<p>Solo en las placas con entrada de switch externo. Activa o desactiva ESW1 y ESW2 en este preset; las cajas aparecen en el escenario solo como referencia — la posición y los colores están en <strong>CONFIGURACIÓN › FOOTSWITCHES</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Por que por preset",
        "en": "Why per preset",
        "es": "Por qué por preset"
       },
       "type": {
        "pt": "uso",
        "en": "use",
        "es": "uso"
       },
       "desc": {
        "pt": "<p>Uma música que precisa de quatro efeitos grandes pode ter o seu layout enquanto as outras usam a lista. Quem não mexe aqui continua seguindo o global.</p>",
        "en": "<p>A song that needs four big effects can have its own layout while the others use the list. If you don't change anything here, the preset keeps following the global layout.</p>",
        "es": "<p>Una canción que necesita cuatro efectos grandes puede tener su propio layout mientras las demás usan la lista. Si no cambias nada aquí, el preset sigue el layout global.</p>"
       }
      },
      {
       "name": {
        "pt": "BFMiDi 1 e 2: margem livre",
        "en": "BFMiDi 1 and 2: safe margin",
        "es": "BFMiDi 1 y 2: margen libre"
       },
       "type": {
        "pt": "tela 2.4",
        "en": "2.4 screen",
        "es": "pantalla 2.4"
       },
       "desc": {
        "pt": "<p>Nas telas de 2,4 polegadas o desenho respeita uma margem nas bordas, para nada ficar atrás da moldura do display. A prévia do editor mostra a mesma margem.</p>",
        "en": "<p>On 2.4-inch screens the drawing keeps a margin at the edges, so nothing ends up behind the display frame. The editor preview shows the same margin.</p>",
        "es": "<p>En las pantallas de 2,4 pulgadas el dibujo respeta un margen en los bordes, para que nada quede detrás del marco de la pantalla. La vista previa del editor muestra el mismo margen.</p>"
       }
      },
      {
       "name": {
        "pt": "FS6 como FS GLOBAL",
        "en": "FS6 as GLOBAL FS",
        "es": "FS6 como FS GLOBAL"
       },
       "type": {
        "pt": "NANO e 6SW+",
        "en": "NANO and 6SW+",
        "es": "NANO y 6SW+"
       },
       "desc": {
        "pt": "<p>Quando o FS6 vira FS GLOBAL, a tela mostra o FS GLOBAL no lugar dele. O que aparece ali se escolhe em <strong>FOOTSWITCHES › FS GLOBAL › DISPLAY</strong>.</p>",
        "en": "<p>When FS6 becomes GLOBAL FS, the screen shows the GLOBAL FS in its place. You choose what appears there in <strong>FOOTSWITCHES › GLOBAL FS › DISPLAY</strong>.</p>",
        "es": "<p>Cuando el FS6 pasa a ser FS GLOBAL, la pantalla muestra el FS GLOBAL en su lugar. Lo que aparece ahí se elige en <strong>FOOTSWITCHES › FS GLOBAL › DISPLAY</strong>.</p>"
       }
      }
     ],
     "group": {
      "pt": "O preset",
      "en": "The preset",
      "es": "El preset"
     },
     "nav": {
      "pt": "CONFIGURAR DISPLAY",
      "en": "CONFIGURE DISPLAY",
      "es": "CONFIGURAR PANTALLA"
     }
    },
    {
     "id": "tela-acoes",
     "title": {
      "pt": "Copiar e colar",
      "en": "Copy and paste",
      "es": "Copiar y pegar"
     },
     "purpose": {
      "pt": "Evita reconfigurar do zero uma música parecida com outra: copie, vá ao destino e cole.",
      "en": "Saves you from setting up a song from scratch when it's similar to another one: copy, go to the destination and paste.",
      "es": "Evita configurar desde cero una canción parecida a otra: copia, ve al destino y pega."
     },
     "howto": [
      {
       "pt": "No preset de origem, toque no botão de controles deslizantes da barra de baixo e escolha <strong>COPIAR PRESET</strong>, <strong>COPIAR LAYER</strong> ou <strong>COPIAR BANCO</strong>.",
       "en": "In the source preset, tap the sliders button on the bottom bar and choose <strong>COPY PRESET</strong>, <strong>COPY LAYER</strong> or <strong>COPY BANK</strong>.",
       "es": "En el preset de origen, toca el botón de controles deslizantes de la barra inferior y elige <strong>COPIAR PRESET</strong>, <strong>COPIAR LAYER</strong> o <strong>COPIAR BANCO</strong>."
      },
      {
       "pt": "Vá ao destino e abra o mesmo menu: agora ele oferece <strong>COLAR</strong>.",
       "en": "Go to the destination and open the same menu: now it offers <strong>PASTE</strong>.",
       "es": "Ve al destino y abre el mismo menú: ahora ofrece <strong>PEGAR</strong>."
      }
     ],
     "shot": "preset-acoes",
     "fields": [
      {
       "name": {
        "pt": "Preset, layer ou banco",
        "en": "Preset, layer or bank",
        "es": "Preset, layer o banco"
       },
       "type": {
        "pt": "recorte",
        "en": "scope",
        "es": "alcance"
       },
       "desc": {
        "pt": "<p><strong>Preset</strong> leva tudo o que ele manda e os footswitches do LIVE. <strong>Layer</strong> leva só os seis footswitches de uma camada (L1 ou L2). <strong>Banco</strong> leva os seis presets de uma letra.</p>",
        "en": "<p><strong>Preset</strong> takes everything it sends plus the LIVE footswitches. <strong>Layer</strong> takes only the six footswitches of one layer (L1 or L2). <strong>Bank</strong> takes the six presets of one letter.</p>",
        "es": "<p><strong>Preset</strong> lleva todo lo que envía y los footswitches del LIVE. <strong>Layer</strong> lleva solo los seis footswitches de una capa (L1 o L2). <strong>Banco</strong> lleva los seis presets de una letra.</p>"
       }
      },
      {
       "name": {
        "pt": "Footswitch",
        "en": "Footswitch",
        "es": "Footswitch"
       },
       "type": {
        "pt": "modo LIVE",
        "en": "LIVE mode",
        "es": "modo LIVE"
       },
       "desc": {
        "pt": "<p>No modo LIVE o menu copia e cola a configuração de um footswitch — modo, comandos e aparência — para outro.</p>",
        "en": "<p>In LIVE mode the menu copies and pastes a footswitch's settings — mode, commands and look — to another footswitch.</p>",
        "es": "<p>En el modo LIVE el menú copia y pega la configuración de un footswitch — modo, comandos y apariencia — a otro.</p>"
       }
      },
      {
       "name": {
        "pt": "Apagar dados",
        "en": "Erase data",
        "es": "Borrar datos"
       },
       "type": {
        "pt": "cuidado",
        "en": "careful",
        "es": "cuidado"
       },
       "desc": {
        "pt": "<p><strong>APAGAR DADOS DO PRESET</strong> volta o preset atual ao padrão: nome, cores, extras e os footswitches dos dois layers. <strong>APAGAR DADOS DO FS</strong>, no modo LIVE, faz o mesmo com o footswitch escolhido. Os dois pedem um segundo toque para confirmar.</p>",
        "en": "<p><strong>ERASE PRESET DATA</strong> returns the current preset to its defaults: name, colors, extras and the footswitches on both layers. <strong>ERASE FS DATA</strong>, in LIVE mode, does the same for the chosen footswitch. Both ask for a second tap to confirm.</p>",
        "es": "<p><strong>BORRAR DATOS DEL PRESET</strong> devuelve el preset actual a los valores de fábrica: nombre, colores, extras y los footswitches de los dos layers. <strong>BORRAR DATOS DEL FS</strong>, en el modo LIVE, hace lo mismo con el footswitch elegido. Los dos piden un segundo toque para confirmar.</p>"
       }
      }
     ],
     "see": [
      "tela-lote",
      "cfg-backup"
     ],
     "group": {
      "pt": "Reaproveitar",
      "en": "Reusing your work",
      "es": "Reutilizar"
     }
    },
    {
     "id": "tela-lote",
     "title": {
      "pt": "Mudar muita coisa de uma vez",
      "en": "Change a lot at once",
      "es": "Cambiar muchas cosas a la vez"
     },
     "purpose": {
      "pt": "Operações em lote: colar um footswitch em vários lugares, trocar presets e bancos de lugar e trocar um canal MIDI em todos os presets.",
      "en": "Batch operations: paste a footswitch in several places, swap presets and banks, and replace a MIDI channel in every preset.",
      "es": "Operaciones en lote: pegar un footswitch en varios lugares, cambiar presets y bancos de lugar y cambiar un canal MIDI en todos los presets."
     },
     "howto": [
      {
       "pt": "Abra o menu de ações, na barra de baixo.",
       "en": "Open the actions menu, on the bottom bar.",
       "es": "Abre el menú de acciones, en la barra inferior."
      },
      {
       "pt": "Escolha uma opção que termina em <strong>…</strong>: ela abre uma janela para você dizer o destino.",
       "en": "Choose an option that ends in <strong>…</strong>: it opens a window where you set the destination.",
       "es": "Elige una opción que termina en <strong>…</strong>: abre una ventana para que indiques el destino."
      },
      {
       "pt": "Confira o resumo e toque no botão de confirmar.",
       "en": "Check the summary and tap the confirm button.",
       "es": "Revisa el resumen y toca el botón de confirmar."
      }
     ],
     "shot": "preset-lote",
     "fields": [
      {
       "name": {
        "pt": "COLAR FS EM VÁRIOS",
        "en": "PASTE FS INTO MANY",
        "es": "PEGAR FS EN VARIOS"
       },
       "type": {
        "pt": "switch",
        "en": "switch",
        "es": "switch"
       },
       "desc": {
        "pt": "<p>Com um footswitch copiado, grava o modo, os comandos e o visual dele nos footswitches, bancos e layers que você marcar.</p>",
        "en": "<p>With a footswitch copied, it writes its mode, commands and look to the footswitches, banks and layers you select.</p>",
        "es": "<p>Con un footswitch copiado, graba su modo, sus comandos y su visual en los footswitches, bancos y layers que marques.</p>"
       }
      },
      {
       "name": {
        "pt": "TROCAR DE LUGAR",
        "en": "SWAP",
        "es": "CAMBIAR DE LUGAR"
       },
       "type": {
        "pt": "switch, preset ou banco",
        "en": "switch, preset or bank",
        "es": "switch, preset o banco"
       },
       "desc": {
        "pt": "<p>Dois footswitches, dois presets ou dois bancos trocam de posição. Nenhum se perde: é assim que você reordena o repertório.</p>",
        "en": "<p>Two footswitches, two presets or two banks trade places. Nothing gets lost: this is how you reorder your repertoire.</p>",
        "es": "<p>Dos footswitches, dos presets o dos bancos intercambian su posición. Ninguno se pierde: así reordenas el repertorio.</p>"
       }
      },
      {
       "name": {
        "pt": "COLAR LAYER EM VÁRIOS",
        "en": "PASTE LAYER INTO MANY",
        "es": "PEGAR LAYER EN VARIOS"
       },
       "type": {
        "pt": "layer",
        "en": "layer",
        "es": "layer"
       },
       "desc": {
        "pt": "<p>Leva os seis footswitches de um layer para todos os presets dos bancos escolhidos.</p>",
        "en": "<p>Takes the six footswitches of one layer to every preset in the chosen banks.</p>",
        "es": "<p>Lleva los seis footswitches de un layer a todos los presets de los bancos elegidos.</p>"
       }
      },
      {
       "name": {
        "pt": "SUBSTITUIR CANAL",
        "en": "REPLACE CHANNEL",
        "es": "SUSTITUIR CANAL"
       },
       "type": {
        "pt": "canal MIDI",
        "en": "MIDI channel",
        "es": "canal MIDI"
       },
       "desc": {
        "pt": "<p>Troca um canal por outro no PC do preset, nos extras e nos footswitches. A <strong>PRÉVIA</strong> lê os presets e conta quantos envios mudam antes de gravar. Use quando mudar um aparelho de canal.</p>",
        "en": "<p>Replaces one channel with another in the preset's PC, the extras and the footswitches. <strong>PREVIEW</strong> reads the presets and counts how many messages change before saving. Use it when you move a device to another channel.</p>",
        "es": "<p>Cambia un canal por otro en el PC del preset, en los extras y en los footswitches. La <strong>VISTA PREVIA</strong> lee los presets y cuenta cuántos envíos cambian antes de grabar. Úsalo cuando cambies un equipo de canal.</p>"
       }
      }
     ],
     "see": [
      "tela-acoes",
      "cfg-amigavel"
     ],
     "words": "lote reordenar mover duplicar",
     "group": {
      "pt": "Reaproveitar",
      "en": "Reusing your work",
      "es": "Reutilizar"
     },
     "nav": {
      "pt": "Mudanças em lote",
      "en": "Batch changes",
      "es": "Cambios en lote"
     }
    }
   ]
  },
  {
   "id": "modo-live",
   "icon": "modos",
   "page": 3,
   "title": {
    "pt": "O modo LIVE",
    "en": "LIVE mode",
    "es": "El modo LIVE"
   },
   "summary": {
    "pt": "Dentro de cada preset, os footswitches viram pedais de efeito. É aqui que a controladora deixa de ser só um seletor de sons.",
    "en": "Inside each preset, the footswitches become effect pedals. This is where the controller stops being just a sound selector.",
    "es": "Dentro de cada preset, los footswitches se convierten en pedales de efecto. Aquí es donde la controladora deja de ser solo un selector de sonidos."
   },
   "intro": {
    "pt": "<p>Existem dois momentos na controladora. No modo <strong>PRESET</strong>, pisar num footswitch chama uma música. No modo <strong>LIVE</strong>, você já está dentro de uma música e cada footswitch controla alguma coisa dela: liga o drive, bate o tempo do delay, sobe o volume do solo.</p><p>O modo LIVE é configurado por preset: os mesmos pés fazem coisas diferentes em cada música. E cada preset ainda pode ter duas camadas (L1 e L2) — doze funções por música numa placa de seis footswitches.</p>",
    "en": "<p>The controller works in two modes. In <strong>PRESET</strong> mode, stepping on a footswitch calls up a song. In <strong>LIVE</strong> mode, you're already inside a song and each footswitch controls something in it: turns on the drive, taps the delay time, raises the volume for the solo.</p><p>LIVE mode is set up per preset: the same footswitches do different things in each song. And each preset can also have two layers (L1 and L2) — twelve functions per song on a six-footswitch board.</p>",
    "es": "<p>La controladora tiene dos momentos. En el modo <strong>PRESET</strong>, pisar un footswitch llama una canción. En el modo <strong>LIVE</strong>, ya estás dentro de una canción y cada footswitch controla algo de ella: enciende el drive, marca el tempo del delay, sube el volumen para el solo.</p><p>El modo LIVE se configura por preset: los mismos footswitches hacen cosas distintas en cada canción. Y además cada preset puede tener dos capas (L1 y L2) — doce funciones por canción en una placa de seis footswitches.</p>"
   },
   "cards": [
    {
     "id": "live-visao",
     "title": {
      "pt": "Como configurar um footswitch",
      "en": "How to set up a footswitch",
      "es": "Cómo configurar un footswitch"
     },
     "purpose": {
      "pt": "Passar para LIVE, escolher o footswitch e dizer o que ele faz. Sempre nessa ordem.",
      "en": "Switch to LIVE, pick the footswitch and tell it what to do. Always in that order.",
      "es": "Pasar a LIVE, elegir el footswitch y decirle qué hace. Siempre en ese orden."
     },
     "howto": [
      {
       "pt": "Na barra do console, toque em <strong>LIVE</strong>. (No computador, tocar num footswitch da lista também leva ao LIVE.)",
       "en": "On the console bar, tap <strong>LIVE</strong>. (On a computer, clicking a footswitch in the list also takes you to LIVE.)",
       "es": "En la barra de la consola, toca <strong>LIVE</strong>. (En la computadora, tocar un footswitch de la lista también te lleva a LIVE.)"
      },
      {
       "pt": "Nas teclas <strong>1 a 6</strong>, escolha o footswitch. O mostrador vira <strong>FX · SWITCH n</strong> e o card do meio mostra <strong>FS n</strong> e o modo dele.",
       "en": "Use keys <strong>1 to 6</strong> to pick the footswitch. The readout changes to <strong>FX · SWITCH n</strong> and the middle card shows <strong>FS n</strong> and its mode.",
       "es": "Con las teclas <strong>1 a 6</strong>, elige el footswitch. El visor cambia a <strong>FX · SWITCH n</strong> y la tarjeta del medio muestra <strong>FS n</strong> y su modo."
      },
      {
       "pt": "Toque em <strong>AUTO CONFIG</strong> (o raio) para montar com perguntas simples, ou no nome do modo para escolher um dos doze modos na mão.",
       "en": "Tap <strong>AUTO CONFIG</strong> (the lightning bolt) to set it up with simple questions, or tap the mode name to choose one of the twelve modes yourself.",
       "es": "Toca <strong>AUTO CONFIG</strong> (el rayo) para armarlo con preguntas simples, o el nombre del modo para elegir a mano uno de los doce modos."
      },
      {
       "pt": "Preencha os campos do modo. Na terceira coluna (no celular, no disco <strong>DISPLAY</strong>) ajuste o ícone e as cores na tela.",
       "en": "Fill in the mode's fields. In the third column (on a phone, the round <strong>DISPLAY</strong> button), set the icon and the screen colors.",
       "es": "Completa los campos del modo. En la tercera columna (en el celular, en el botón redondo <strong>DISPLAY</strong>) ajusta el ícono y los colores en pantalla."
      }
     ],
     "shot": "live-tela",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-bank-tile",
       "label": {
        "pt": "FX · SWITCH",
        "en": "FX · SWITCH",
        "es": "FX · SWITCH"
       }
      },
      {
       "n": 2,
       "sel": ".bf-bank-keys",
       "label": {
        "pt": "footswitches",
        "en": "footswitches",
        "es": "footswitches"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sw-mode-field",
       "label": {
        "pt": "modo",
        "en": "mode",
        "es": "modo"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sw-display-card",
       "label": {
        "pt": "aparência na tela",
        "en": "on-screen look",
        "es": "apariencia en pantalla"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Escolher o footswitch",
        "en": "Choosing the footswitch",
        "es": "Elegir el footswitch"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>No LIVE as teclas do console deixam de ser presets e passam a ser os footswitches deste preset. A tecla acesa é a que você está configurando.</p>",
        "en": "<p>In LIVE, the console keys stop being presets and become this preset's footswitches. The lit key is the one you're setting up.</p>",
        "es": "<p>En LIVE, las teclas de la consola dejan de ser presets y pasan a ser los footswitches de este preset. La tecla encendida es la que estás configurando.</p>"
       }
      },
      {
       "name": {
        "pt": "L1 e L2 — as duas camadas",
        "en": "L1 and L2 — the two layers",
        "es": "L1 y L2 — las dos capas"
       },
       "type": {
        "pt": "camadas",
        "en": "layers",
        "es": "capas"
       },
       "desc": {
        "pt": "<p>Ligue a segunda camada no botão <strong>SINGLE LAYER / DUAL LAYER</strong> da barra do console (no modo PRESET). No LIVE, o mesmo botão escolhe se você edita a <strong>LAYER 1</strong> ou a <strong>LAYER 2</strong>.</p><p>No palco, você troca de camada com o botão LIVE nas placas que têm um, ou com um footswitch configurado com o comando <strong>» TO LAYER</strong>.</p>",
        "en": "<p>Turn on the second layer with the <strong>SINGLE LAYER / DUAL LAYER</strong> button on the console bar (in PRESET mode). In LIVE, the same button picks whether you're editing <strong>LAYER 1</strong> or <strong>LAYER 2</strong>.</p><p>On stage, you switch layers with the LIVE button on boards that have one, or with a footswitch set to the <strong>» TO LAYER</strong> command.</p>",
        "es": "<p>Activa la segunda capa con el botón <strong>SINGLE LAYER / DUAL LAYER</strong> de la barra de la consola (en el modo PRESET). En LIVE, el mismo botón elige si editas la <strong>LAYER 1</strong> o la <strong>LAYER 2</strong>.</p><p>En el escenario, cambias de capa con el botón LIVE en las placas que lo tienen, o con un footswitch configurado con el comando <strong>» TO LAYER</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Entrar e sair do LIVE com o pé",
        "en": "Entering and leaving LIVE with your foot",
        "es": "Entrar y salir de LIVE con el pie"
       },
       "type": {
        "pt": "no palco",
        "en": "on stage",
        "es": "en el escenario"
       },
       "desc": {
        "pt": "<p>De fábrica, <strong>segurar o footswitch do preset que está tocando</strong> entra no LIVE (CONFIGURAÇÕES › BANCOS › CHAMADA, coluna LONG CLICK).</p><p>Placas com botão <strong>LIVE MODE</strong>: um toque entra (e alterna a camada), segurar sai. Placas sem esse botão: use um combo de dois footswitches com a ação <strong>ENTRAR/SAIR DO LIVE</strong> — e, dentro do LIVE, <strong>segurar o combo meio segundo</strong> sai direto para o modo PRESET. Também dá para deixar um footswitch com o comando <strong>» OUT LIVE MODE</strong>.</p>",
        "en": "<p>Out of the box, <strong>holding the footswitch of the preset that's playing</strong> enters LIVE (SETTINGS › BANKS › PRESET CALL, LONG CLICK column).</p><p>Boards with a <strong>LIVE MODE</strong> button: one tap enters (and switches the layer), holding exits. Boards without that button: use a two-footswitch combo with the <strong>ENTER/EXIT LIVE</strong> action — and, inside LIVE, <strong>holding the combo for half a second</strong> goes straight back to PRESET mode. You can also set a footswitch to the <strong>» OUT LIVE MODE</strong> command.</p>",
        "es": "<p>De fábrica, <strong>mantener pisado el footswitch del preset que está sonando</strong> entra en LIVE (CONFIGURACIÓN › BANCOS › LLAMADA, columna LONG CLICK).</p><p>Placas con botón <strong>LIVE MODE</strong>: un toque entra (y alterna la capa), mantenerlo sale. Placas sin ese botón: usa un combo de dos footswitches con la acción <strong>ENTRAR/SALIR DEL LIVE</strong> — y, dentro de LIVE, <strong>mantener el combo medio segundo</strong> sale directo al modo PRESET. También puedes dejar un footswitch con el comando <strong>» OUT LIVE MODE</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Sem canal, sem ícone",
        "en": "No channel, no icon",
        "es": "Sin canal, sin ícono"
       },
       "type": {
        "pt": "tela do pedal",
        "en": "pedal screen",
        "es": "pantalla del pedal"
       },
       "desc": {
        "pt": "<p>Um footswitch cuja função não tem canal MIDI <strong>não aparece na tela da controladora</strong> (nem na prévia do editor). Por isso, com o pacote de fábrica — footswitches em STOMP sem canal — a tela LIVE começa vazia: ela vai se preenchendo conforme você escolhe os comandos.</p><p>As exceções são o FAVORITO, que navega em vez de mandar MIDI, e o MUTE (só em presets antigos), que nunca aparece.</p>",
        "en": "<p>A footswitch whose function has no MIDI channel <strong>doesn't show up on the controller's screen</strong> (or in the editor preview). That's why, with the factory pack — footswitches in STOMP with no channel — the LIVE screen starts out empty: it fills in as you choose the commands.</p><p>The exceptions are FAVORITE, which navigates instead of sending MIDI, and MUTE (only in older presets), which never shows up.</p>",
        "es": "<p>Un footswitch cuya función no tiene canal MIDI <strong>no aparece en la pantalla de la controladora</strong> (ni en la vista previa del editor). Por eso, con el paquete de fábrica — footswitches en STOMP sin canal — la pantalla LIVE empieza vacía: se va llenando a medida que eliges los comandos.</p><p>Las excepciones son el FAVORITO, que navega en vez de enviar MIDI, y el MUTE (solo en presets antiguos), que nunca aparece.</p>"
       }
      },
      {
       "name": {
        "pt": "O CANAL dos comandos",
        "en": "The commands' CHANNEL",
        "es": "El CANAL de los comandos"
       },
       "type": {
        "pt": "canal",
        "en": "channel",
        "es": "canal"
       },
       "desc": {
        "pt": "<p>Com um aparelho só no Modo Amigável (ou nenhum, e aí vale o canal 1), os editores dos modos <strong>não mostram o campo CANAL</strong>: escolher o comando já o manda no canal desse aparelho, e <strong>NENHUM</strong>, no topo da lista do comando, deixa o gesto sem função. Com dois ou mais canais em uso, o campo CANAL aparece em cada comando.</p><p>Se um footswitch manda num canal que não está no Modo Amigável (de um preset antigo, por exemplo), o campo daquele comando aparece e o card avisa no topo, com <strong>USAR O CANAL n</strong> (passa tudo para o seu canal) e <strong>ADICIONAR O CANAL n</strong> (passa a usar os dois). O mesmo vale nos cards FS GLOBAL e External FS e no editor que abre ao segurar um footswitch no MODO PALCO.</p>",
        "en": "<p>With a single device in Friendly Mode (or none, and then channel 1 applies), the mode editors <strong>don't show the CHANNEL field</strong>: choosing the command already sends it on that device's channel, and <strong>NONE</strong>, at the top of the command list, leaves the gesture with no function. With two or more channels in use, the CHANNEL field shows up on each command.</p><p>If a footswitch sends on a channel that isn't in Friendly Mode (from an older preset, for example), that command's field shows up and the card warns at the top, with <strong>USE CHANNEL n</strong> (moves everything to your channel) and <strong>ADD CHANNEL n</strong> (starts using both). The same goes for the GLOBAL FS and External FS cards and for the editor that opens when you hold a footswitch in STAGE MODE.</p>",
        "es": "<p>Con un solo equipo en el Modo Amigable (o ninguno, y entonces vale el canal 1), los editores de los modos <strong>no muestran el campo CANAL</strong>: elegir el comando ya lo envía en el canal de ese equipo, y <strong>NINGUNO</strong>, arriba en la lista del comando, deja el gesto sin función. Con dos o más canales en uso, el campo CANAL aparece en cada comando.</p><p>Si un footswitch envía en un canal que no está en el Modo Amigable (de un preset antiguo, por ejemplo), el campo de ese comando aparece y la tarjeta avisa arriba, con <strong>USAR EL CANAL n</strong> (pasa todo a tu canal) y <strong>AGREGAR EL CANAL n</strong> (pasa a usar los dos). Lo mismo vale en las tarjetas FS GLOBAL y External FS y en el editor que se abre al mantener un footswitch en el MODO ESCENARIO.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Configurar o LIVE é opcional: um preset que só chama o som já é útil e já toca.",
       "en": "Setting up LIVE is optional: a preset that just calls up the sound is already useful and ready to play.",
       "es": "Configurar LIVE es opcional: un preset que solo llama el sonido ya es útil y ya suena."
      }
     ],
     "see": [
      "live-autoconfig",
      "live-foco",
      "live-comando",
      "live-picker"
     ],
     "group": {
      "pt": "Por onde começar",
      "en": "Where to start",
      "es": "Por dónde empezar"
     },
     "nav": {
      "pt": "Como configurar",
      "en": "How to set up",
      "es": "Cómo configurar"
     }
    },
    {
     "id": "live-autoconfig",
     "title": {
      "pt": "AUTO CONFIG — monte o footswitch respondendo perguntas",
      "en": "AUTO CONFIG — set up the footswitch by answering questions",
      "es": "AUTO CONFIG — arma el footswitch respondiendo preguntas"
     },
     "purpose": {
      "pt": "Você diz o que o footswitch vai fazer, em linguagem de músico, e o editor monta o modo, o comando MIDI, o LED e o ícone da tela sozinho.",
      "en": "You say what the footswitch will do, in a musician's words, and the editor sets the mode, the MIDI command, the LED and the screen icon by itself.",
      "es": "Dices qué va a hacer el footswitch, en lenguaje de músico, y el editor arma solo el modo, el comando MIDI, el LED y el ícono de la pantalla."
     },
     "howto": [
      {
       "pt": "No modo LIVE, escolha o footswitch e toque no botão com o <strong>raio</strong>, ao lado do nome do modo.",
       "en": "In LIVE mode, pick the footswitch and tap the button with the <strong>lightning bolt</strong>, next to the mode name.",
       "es": "En el modo LIVE, elige el footswitch y toca el botón con el <strong>rayo</strong>, junto al nombre del modo."
      },
      {
       "pt": "Escolha o que ele vai fazer: <strong>ligar e desligar um efeito</strong>, <strong>alternar entre 3 valores</strong>, <strong>bater o tempo</strong> ou <strong>chamar um preset do aparelho</strong>. Em <strong>MAIS…</strong> estão os outros.",
       "en": "Choose what it will do: <strong>turn an effect on and off</strong>, <strong>cycle between 3 values</strong>, <strong>tap the tempo</strong> or <strong>call a device preset</strong>. The others are under <strong>MORE…</strong>.",
       "es": "Elige qué va a hacer: <strong>encender y apagar un efecto</strong>, <strong>alternar entre 3 valores</strong>, <strong>marcar el tempo</strong> o <strong>llamar un preset del aparato</strong>. En <strong>MÁS…</strong> están los demás."
      },
      {
       "pt": "Escolha o efeito ou o parâmetro na lista do seu aparelho.",
       "en": "Choose the effect or the parameter from your device's list.",
       "es": "Elige el efecto o el parámetro en la lista de tu equipo."
      },
      {
       "pt": "Responda o que faltar (os valores, se começa ligado), escolha a cor do LED e toque em <strong>CONCLUIR</strong>.",
       "en": "Answer what's left (the values, whether it starts on), choose the LED color and tap <strong>DONE</strong>.",
       "es": "Responde lo que falte (los valores, si empieza encendido), elige el color del LED y toca <strong>CONCLUIR</strong>."
      }
     ],
     "shot": "auto-config",
     "fields": [
      {
       "name": {
        "pt": "A lista do seu aparelho",
        "en": "Your device's list",
        "es": "La lista de tu equipo"
       },
       "type": {
        "pt": "efeitos e parâmetros",
        "en": "effects and parameters",
        "es": "efectos y parámetros"
       },
       "desc": {
        "pt": "<p>Vem do aparelho escolhido no <strong>MODO AMIGÁVEL</strong>: os efeitos numa aba, os parâmetros na outra, com busca. Em aparelhos com centenas de comandos, como o BOSS GT-1000, a lista mostra até 150 por vez: use a busca para achar os outros.</p>",
        "en": "<p>It comes from the device chosen in <strong>FRIENDLY MODE</strong>: effects on one tab, parameters on the other, with a search. On devices with hundreds of commands, like the BOSS GT-1000, the list shows up to 150 at a time: use the search to find the others.</p>",
        "es": "<p>Viene del equipo elegido en el <strong>MODO AMIGABLE</strong>: los efectos en una pestaña, los parámetros en la otra, con búsqueda. En equipos con cientos de comandos, como el BOSS GT-1000, la lista muestra hasta 150 por vez: usa la búsqueda para encontrar los demás.</p>"
       },
       "shot": "auto-config-lista"
      },
      {
       "name": {
        "pt": "O que tem em MAIS…",
        "en": "What's under MORE…",
        "es": "Qué hay en MÁS…"
       },
       "type": {
        "pt": "outros comportamentos",
        "en": "other behaviors",
        "es": "otros comportamientos"
       },
       "desc": {
        "pt": "<p>Ligar só enquanto piso, subir e descer aos poucos, escolher entre dois efeitos, navegar na controladora, subir um número a cada pisada, um valor ao pisar e outro ao soltar. <strong>OUTRO…</strong> abre a lista completa de modos.</p>",
        "en": "<p>On only while you hold, go up and down gradually, switch between two effects, navigate the controller, step up a number each press, one value on press and another on release. <strong>OTHER…</strong> opens the full list of modes.</p>",
        "es": "<p>Encender solo mientras piso, subir y bajar de a poco, elegir entre dos efectos, navegar en la controladora, subir un número en cada pisada, un valor al pisar y otro al soltar. <strong>OTRO…</strong> abre la lista completa de modos.</p>"
       }
      },
      {
       "name": {
        "pt": "Dá para ajustar depois?",
        "en": "Can I adjust it later?",
        "es": "¿Se puede ajustar después?"
       },
       "type": {
        "pt": "sim",
        "en": "yes",
        "es": "sí"
       },
       "desc": {
        "pt": "<p>O AUTO CONFIG só preenche o card. Tudo o que ele montou continua editável: comando, valores, cor e ícone.</p>",
        "en": "<p>AUTO CONFIG only fills in the card. Everything it sets up can still be edited: command, values, color and icon.</p>",
        "es": "<p>AUTO CONFIG solo completa la tarjeta. Todo lo que armó sigue siendo editable: comando, valores, color e ícono.</p>"
       }
      }
     ],
     "see": [
      "live-picker",
      "cfg-amigavel",
      "sw-stomp"
     ],
     "chip": {
      "pt": "comece por aqui",
      "en": "start here",
      "es": "empieza aquí"
     },
     "words": "automatico assistente facil iniciante raio",
     "group": {
      "pt": "Por onde começar",
      "en": "Where to start",
      "es": "Por dónde empezar"
     },
     "nav": {
      "pt": "AUTO CONFIG",
      "en": "AUTO CONFIG",
      "es": "AUTO CONFIG"
     }
    },
    {
     "id": "live-foco",
     "title": {
      "pt": "FOCO — pise e veja o que o footswitch faz",
      "en": "FOCUS — step and see what the footswitch does",
      "es": "FOCO — pisa y mira qué hace el footswitch"
     },
     "purpose": {
      "pt": "Em vez de procurar o footswitch no editor, pise nele. A janela mostra qual foi pisado e o que ele faz, com as configurações ali mesmo.",
      "en": "Instead of looking for the footswitch in the editor, step on it. The window shows which one was pressed and what it does, with the settings right there.",
      "es": "En vez de buscar el footswitch en el editor, písalo. La ventana muestra cuál fue pisado y qué hace, con los ajustes ahí mismo."
     },
     "howto": [
      {
       "pt": "No console, toque no botão redondo entre <strong>PRESET</strong> e <strong>LIVE</strong>.",
       "en": "On the console, tap the round button between <strong>PRESET</strong> and <strong>LIVE</strong>.",
       "es": "En la consola, toca el botón redondo entre <strong>PRESET</strong> y <strong>LIVE</strong>."
      },
      {
       "pt": "Pise em qualquer footswitch da controladora.",
       "en": "Step on any footswitch on the controller.",
       "es": "Pisa cualquier footswitch de la controladora."
      },
      {
       "pt": "Mude o que quiser na própria janela, ou pise em outro para ver o dele.",
       "en": "Change what you want in the window itself, or step on another one to see its settings.",
       "es": "Cambia lo que quieras en la propia ventana, o pisa otro para ver el suyo."
      }
     ],
     "shot": "foco-live",
     "fields": [
      {
       "name": {
        "pt": "No modo PRESET",
        "en": "In PRESET mode",
        "es": "En el modo PRESET"
       },
       "type": {
        "pt": "preset",
        "en": "preset",
        "es": "preset"
       },
       "desc": {
        "pt": "<p>Aparece o preset daquele footswitch e o campo para escolher <strong>qual preset do seu pedal ele chama</strong>.</p>",
        "en": "<p>You see that footswitch's preset and the field to choose <strong>which preset of your pedal it calls</strong>.</p>",
        "es": "<p>Aparece el preset de ese footswitch y el campo para elegir <strong>qué preset de tu pedal llama</strong>.</p>"
       },
       "shot": "foco-preset"
      },
      {
       "name": {
        "pt": "No modo LIVE",
        "en": "In LIVE mode",
        "es": "En el modo LIVE"
       },
       "type": {
        "pt": "footswitch",
        "en": "footswitch",
        "es": "footswitch"
       },
       "desc": {
        "pt": "<p>Aparecem o modo e o ícone (tocar num deles abre a escolha), o que ele liga, se começa ligado e as opções de LED. Nos modos além do STOMP, o editor completo do modo.</p>",
        "en": "<p>You see the mode and the icon (tapping either one opens the picker), what it turns on, whether it starts on and the LED options. In modes other than STOMP, the mode's full editor.</p>",
        "es": "<p>Aparecen el modo y el ícono (tocar uno de ellos abre la elección), qué enciende, si empieza encendido y las opciones de LED. En los modos distintos del STOMP, el editor completo del modo.</p>"
       }
      },
      {
       "name": {
        "pt": "A controladora não para",
        "en": "The controller doesn't stop",
        "es": "La controladora no se detiene"
       },
       "type": {
        "pt": "ao vivo",
        "en": "live",
        "es": "en vivo"
       },
       "desc": {
        "pt": "<p>Com a janela aberta ela funciona normal: a pisada troca de preset e manda MIDI como sempre. No modo HÍBRIDO, cada footswitch abre a visão do papel dele.</p>",
        "en": "<p>With the window open it works normally: the press changes preset and sends MIDI as always. In HYBRID mode, each footswitch opens the view for its own role.</p>",
        "es": "<p>Con la ventana abierta funciona normal: la pisada cambia de preset y envía MIDI como siempre. En el modo HÍBRIDO, cada footswitch abre la vista de su papel.</p>"
       }
      },
      {
       "name": {
        "pt": "Sem a controladora por perto",
        "en": "Without the controller nearby",
        "es": "Sin la controladora cerca"
       },
       "type": {
        "pt": "offline",
        "en": "offline",
        "es": "offline"
       },
       "desc": {
        "pt": "<p>Toque num dos footswitches desenhados na janela.</p>",
        "en": "<p>Tap one of the footswitches drawn in the window.</p>",
        "es": "<p>Toca uno de los footswitches dibujados en la ventana.</p>"
       }
      }
     ],
     "see": [
      "tela-console",
      "live-visao"
     ],
     "words": "auto detect detectar pisar",
     "group": {
      "pt": "Por onde começar",
      "en": "Where to start",
      "es": "Por dónde empezar"
     },
     "nav": {
      "pt": "FOCO",
      "en": "FOCUS",
      "es": "FOCO"
     }
    },
    {
     "id": "live-comando",
     "title": {
      "pt": "Escolher o comando: a lista, CC, PC e PC(NB)",
      "en": "Choosing the command: the list, CC, PC and PC(NB)",
      "es": "Elegir el comando: la lista, CC, PC y PC(NB)"
     },
     "purpose": {
      "pt": "Todo modo começa pela mesma pergunta: o que este pé manda? A lista mostra número, tipo e nome de cada comando do seu aparelho.",
      "en": "Every mode starts with the same question: what does this footswitch send? The list shows the number, type and name of each command on your device.",
      "es": "Todo modo empieza con la misma pregunta: ¿qué envía este pie? La lista muestra número, tipo y nombre de cada comando de tu equipo."
     },
     "howto": [
      {
       "pt": "Toque no campo azul do comando.",
       "en": "Tap the blue command field.",
       "es": "Toca el campo azul del comando."
      },
      {
       "pt": "Role a lista ou escreva na busca: pode ser o número (<em>50</em>), o nome (<em>delay</em>) ou o tipo (<em>liga</em>, <em>parâmetro</em>).",
       "en": "Scroll the list or type in the search: it can be the number (<em>50</em>), the name (<em>delay</em>) or the type (<em>on/off</em>, <em>parameter</em>).",
       "es": "Desplaza la lista o escribe en la búsqueda: puede ser el número (<em>50</em>), el nombre (<em>delay</em>) o el tipo (<em>encender</em>, <em>parámetro</em>)."
      },
      {
       "pt": "Toque no item e confirme no ✓.",
       "en": "Tap the item and confirm with ✓.",
       "es": "Toca el ítem y confirma en el ✓."
      }
     ],
     "shot": "sw-roda",
     "fields": [
      {
       "name": {
        "pt": "Os três atalhos da lista",
        "en": "The list's three shortcuts",
        "es": "Los tres atajos de la lista"
       },
       "type": {
        "pt": "navegação",
        "en": "navigation",
        "es": "navegación"
       },
       "desc": {
        "pt": "<p><strong>MIDI PADRÃO</strong> vai aos CCs de 0 a 127. <strong>COMANDOS / NAVEGAÇÃO</strong> vai aos comandos da própria controladora: trocar banco, preset, layer, entrar no LIVE, setlist. <strong>ESPECIAIS</strong> vai aos parâmetros internos de alguns aparelhos (Kemper, GP-5, Nano Cortex, Ampero II Stomp, Zoom e BOSS GT-1000).</p>",
        "en": "<p><strong>STANDARD MIDI</strong> goes to CCs 0 to 127. <strong>COMMANDS / NAVIGATION</strong> goes to the controller's own commands: change bank, preset or layer, enter LIVE, setlist. <strong>SPECIAL</strong> goes to the internal parameters of some devices (Kemper, GP-5, Nano Cortex, Ampero II Stomp, Zoom and BOSS GT-1000).</p>",
        "es": "<p><strong>MIDI ESTÁNDAR</strong> va a los CCs de 0 a 127. <strong>COMANDOS / NAVEGACIÓN</strong> va a los comandos de la propia controladora: cambiar banco, preset, layer, entrar en LIVE, setlist. <strong>ESPECIALES</strong> va a los parámetros internos de algunos equipos (Kemper, GP-5, Nano Cortex, Ampero II Stomp, Zoom y BOSS GT-1000).</p>"
       }
      },
      {
       "name": {
        "pt": "Os ícones",
        "en": "The icons",
        "es": "Los íconos"
       },
       "type": {
        "pt": "tipo do comando",
        "en": "command type",
        "es": "tipo de comando"
       },
       "desc": {
        "pt": "<p>O desenho ao lado do número diz o tipo: liga/desliga, parâmetro (knob), escolha, afinador, tap tempo, expressão, navegação…</p>",
        "en": "<p>The drawing next to the number tells you the type: on/off, parameter (knob), selection, tuner, tap tempo, expression, navigation…</p>",
        "es": "<p>El dibujo junto al número indica el tipo: encender/apagar, parámetro (knob), selección, afinador, tap tempo, expresión, navegación…</p>"
       }
      },
      {
       "name": {
        "pt": "COMANDO: CC, PC ou PC(NB)",
        "en": "COMMAND: CC, PC or PC(NB)",
        "es": "COMANDO: CC, PC o PC(NB)"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>O botão COMANDO alterna o tipo da mensagem. <strong>CC</strong> liga efeitos e mexe em parâmetros. <strong>PC</strong> chama um som do aparelho, com o Bank Select que ele espera. <strong>PC(NB)</strong> manda só o Program Change, sem Bank Select, para aparelhos que reagem mal ao banco.</p>",
        "en": "<p>The COMMAND button switches the message type. <strong>CC</strong> turns effects on and changes parameters. <strong>PC</strong> calls a sound on the device, with the Bank Select it expects. <strong>PC(NB)</strong> sends only the Program Change, with no Bank Select, for devices that react badly to the bank.</p>",
        "es": "<p>El botón COMANDO alterna el tipo de mensaje. <strong>CC</strong> enciende efectos y mueve parámetros. <strong>PC</strong> llama un sonido del equipo, con el Bank Select que él espera. <strong>PC(NB)</strong> envía solo el Program Change, sin Bank Select, para equipos que reaccionan mal al banco.</p>"
       }
      },
      {
       "name": {
        "pt": "NENHUM",
        "en": "NONE",
        "es": "NINGUNO"
       },
       "type": {
        "pt": "sem função",
        "en": "no function",
        "es": "sin función"
       },
       "desc": {
        "pt": "<p>No topo da lista. O gesto não manda nada e, no CLICK, o ícone do footswitch some da tela da controladora.</p>",
        "en": "<p>At the top of the list. The gesture sends nothing and, on CLICK, the footswitch's icon disappears from the controller's screen.</p>",
        "es": "<p>Al principio de la lista. El gesto no envía nada y, en el CLICK, el ícono del footswitch desaparece de la pantalla de la controladora.</p>"
       }
      }
     ],
     "see": [
      "sw-custom",
      "sw-sysex",
      "adv-comandos",
      "adv-aparelhos"
     ],
     "words": "program change control change bank select msb lsb roda",
     "group": {
      "pt": "O comando",
      "en": "The command",
      "es": "El comando"
     },
     "nav": {
      "pt": "Comando: CC, PC, PC(NB)",
      "en": "Command: CC, PC, PC(NB)",
      "es": "Comando: CC, PC, PC(NB)"
     }
    },
    {
     "id": "sw-custom",
     "title": {
      "pt": "Valores custom",
      "en": "Custom values",
      "es": "Valores custom"
     },
     "purpose": {
      "pt": "Para aparelhos que não usam 127 para ligar e 0 para desligar. Cada valor tem campo, porcentagem e slider — os três mexem no mesmo número.",
      "en": "For devices that don't use 127 for on and 0 for off. Each value has a field, a percentage and a slider — all three change the same number.",
      "es": "Para equipos que no usan 127 para encender y 0 para apagar. Cada valor tiene campo, porcentaje y slider — los tres cambian el mismo número."
     },
     "howto": [
      {
       "pt": "Toque em <strong>AJUSTES</strong>, na fileira logo abaixo do comando.",
       "en": "Tap <strong>ADJUST</strong>, in the row right below the command.",
       "es": "Toca <strong>AJUSTES</strong>, en la fila justo debajo del comando."
      },
      {
       "pt": "Ajuste o <strong>VALOR OFF</strong> (em cima) e o <strong>VALOR ON</strong> (embaixo): digitando, arrastando o slider ou arrastando o próprio número.",
       "en": "Set <strong>VALUE OFF</strong> (top) and <strong>VALUE ON</strong> (bottom) by typing, dragging the slider or dragging the number itself.",
       "es": "Ajusta el <strong>VALOR OFF</strong> (arriba) y el <strong>VALOR ON</strong> (abajo): escribiendo, arrastrando el slider o arrastrando el propio número."
      }
     ],
     "shot": "sw-custom",
     "fields": [
      {
       "name": {
        "pt": "Quando usar",
        "en": "When to use it",
        "es": "Cuándo usarlo"
       },
       "type": {
        "pt": "uso",
        "en": "use",
        "es": "uso"
       },
       "desc": {
        "pt": "<p>Aparelhos que ligam com 64, parâmetros que você quer em 30% e 80%, ou um volume que sobe só até onde o solo pede. Os mesmos valores custom existem em MACROS, MOMENTARY, SPIN, RAMP, TAP TEMPO, SINGLE e RETORNO. Alguns aparelhos já entram com os valores certos: nos pedais Soran e no Freqlux, por exemplo, o editor preenche sozinho o par de ligar e desligar.</p>",
        "en": "<p>Devices that turn on at 64, parameters you want at 30% and 80%, or a volume that only goes as high as the solo needs. The same custom values exist in MACROS, MOMENTARY, SPIN, RAMP, TAP TEMPO, SINGLE and RETORNO. Some devices come with the right values already set: on the Soran pedals and the Freqlux, for example, the editor fills in the on and off pair by itself.</p>",
        "es": "<p>Equipos que encienden con 64, parámetros que quieres en 30% y 80%, o un volumen que sube solo hasta donde el solo lo pide. Los mismos valores custom existen en MACROS, MOMENTARY, SPIN, RAMP, TAP TEMPO, SINGLE y RETORNO. Algunos equipos ya entran con los valores correctos: en los pedales Soran y en el Freqlux, por ejemplo, el editor completa solo el par de encender y apagar.</p>"
       }
      }
     ],
     "group": {
      "pt": "O comando",
      "en": "The command",
      "es": "El comando"
     }
    },
    {
     "id": "sw-sysex",
     "title": {
      "pt": "SYSEX — mandar uma mensagem do manual do aparelho",
      "en": "SYSEX — send a message from the device's manual",
      "es": "SYSEX — enviar un mensaje del manual del equipo"
     },
     "purpose": {
      "pt": "Para o que o seu aparelho só entende por SysEx: digite a mensagem e o footswitch a manda no lugar do CC. Vale no STOMP e no SINGLE.",
      "en": "For what your device only understands over SysEx: type the message and the footswitch sends it instead of the CC. Works in STOMP and SINGLE.",
      "es": "Para lo que tu equipo solo entiende por SysEx: escribe el mensaje y el footswitch lo envía en lugar del CC. Vale en STOMP y en SINGLE."
     },
     "howto": [
      {
       "pt": "Na lista do comando, toque em <strong>COMANDOS / NAVEGAÇÃO</strong> e escolha <strong>SYSEX</strong>.",
       "en": "In the command list, tap <strong>COMMANDS / NAVIGATION</strong> and choose <strong>SYSEX</strong>.",
       "es": "En la lista del comando, toca <strong>COMANDOS / NAVEGACIÓN</strong> y elige <strong>SYSEX</strong>."
      },
      {
       "pt": "Digite a mensagem em hexadecimal, começando em <code>F0</code> e terminando em <code>F7</code>.",
       "en": "Type the message in hexadecimal, starting with <code>F0</code> and ending with <code>F7</code>.",
       "es": "Escribe el mensaje en hexadecimal, empezando en <code>F0</code> y terminando en <code>F7</code>."
      },
      {
       "pt": "Confira a linha embaixo do campo: ela diz <strong>Mensagem válida</strong> ou o que está errado.",
       "en": "Check the line below the field: it says <strong>Valid message</strong> or what's wrong.",
       "es": "Revisa la línea debajo del campo: dice <strong>Mensaje válido</strong> o qué está mal."
      }
     ],
     "shot": "sw-sysex",
     "fields": [
      {
       "name": {
        "pt": "No STOMP",
        "en": "In STOMP",
        "es": "En STOMP"
       },
       "type": {
        "pt": "duas mensagens",
        "en": "two messages",
        "es": "dos mensajes"
       },
       "desc": {
        "pt": "<p>Uma ao <strong>LIGAR</strong> e outra, opcional, ao <strong>DESLIGAR</strong>, em cada gesto (CLICK, LONG CLICK e RECLICK).</p>",
        "en": "<p>One when turning <strong>ON</strong> and another, optional, when turning <strong>OFF</strong>, for each gesture (CLICK, LONG CLICK and RECLICK).</p>",
        "es": "<p>Uno al <strong>ENCENDER</strong> y otro, opcional, al <strong>APAGAR</strong>, en cada gesto (CLICK, LONG CLICK y RECLICK).</p>"
       }
      },
      {
       "name": {
        "pt": "No SINGLE",
        "en": "In SINGLE",
        "es": "En SINGLE"
       },
       "type": {
        "pt": "uma por comando",
        "en": "one per command",
        "es": "uno por comando"
       },
       "desc": {
        "pt": "<p>Cada comando de cada gesto pode ser um SysEx. Vale também no FS GLOBAL e nos footswitches externos.</p>",
        "en": "<p>Each command of each gesture can be a SysEx. It also works on the GLOBAL FS and on the external footswitches.</p>",
        "es": "<p>Cada comando de cada gesto puede ser un SysEx. Vale también en el FS GLOBAL y en los footswitches externos.</p>"
       }
      },
      {
       "name": {
        "pt": "Mensagens prontas (Livtra)",
        "en": "Ready-made messages (Livtra)",
        "es": "Mensajes listos (Livtra)"
       },
       "shot": "sw-sysex-pronto",
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p>Com um AETHER, CORVEN, ZENITH ou VELRIX no canal do comando, a lista mostra um grupo com o nome do pedal e as mensagens dele já prontas: ligar e desligar, tipos, slots, tap tempo. Escolha pelo nome e o app preenche o SysEx.</p><p>Nesses pedais o CC 20 só alterna, e o footswitch pode ficar trocado com o pedal. Pelo SysEx, ligar e desligar vão separados.</p><p>Eles obedecem em todos os canais: dois ligados ao mesmo tempo respondem ao mesmo comando. Precisa da controladora e do app 17.2.</p>",
        "en": "<p>With an AETHER, CORVEN, ZENITH or VELRIX on the command's channel, the list shows a group with the pedal's name and its messages ready to use: on and off, types, slots, tap tempo. Choose one by name and the app fills in the SysEx.</p><p>On these pedals CC 20 only toggles, so the footswitch can get out of step with the pedal. With SysEx, on and off are sent separately.</p><p>They respond on every channel: two connected at the same time obey the same command. It needs controller and app 17.2.</p>",
        "es": "<p>Con un AETHER, CORVEN, ZENITH o VELRIX en el canal del comando, la lista muestra un grupo con el nombre del pedal y sus mensajes ya listos: encender y apagar, tipos, slots, tap tempo. Elige por el nombre y la app completa el SysEx.</p><p>En estos pedales el CC 20 solo alterna, y el footswitch puede quedar al revés del pedal. Por SysEx, encender y apagar van separados.</p><p>Responden en todos los canales: dos conectados a la vez obedecen al mismo comando. Necesita la controladora y la app 17.2.</p>"
       }
      },
      {
       "name": {
        "pt": "Por onde sai",
        "en": "Where it goes out",
        "es": "Por dónde sale"
       },
       "type": {
        "pt": "saídas",
        "en": "outputs",
        "es": "salidas"
       },
       "desc": {
        "pt": "<p>Pelo <strong>MIDI OUT</strong> e pela <strong>USB DEVICE</strong>. Com o USB Host 4.13 ou mais novo, chega também aos pedais USB MIDI da porta HOST, menos a Nano Cortex e a TONEX ONE, que não recebem SysEx por esse caminho.</p>",
        "en": "<p>Through <strong>MIDI OUT</strong> and <strong>USB DEVICE</strong>. With USB Host 4.13 or newer, it also reaches the USB MIDI pedals on the HOST port, except the Nano Cortex and the TONEX ONE, which don't receive SysEx that way.</p>",
        "es": "<p>Por el <strong>MIDI OUT</strong> y por la <strong>USB DEVICE</strong>. Con el USB Host 4.13 o más nuevo, llega también a los pedales USB MIDI del puerto HOST, menos la Nano Cortex y la TONEX ONE, que no reciben SysEx por ese camino.</p>"
       }
      },
      {
       "name": {
        "pt": "Limite",
        "en": "Limit",
        "es": "Límite"
       },
       "type": {
        "pt": "tamanho",
        "en": "size",
        "es": "tamaño"
       },
       "desc": {
        "pt": "<p>Até 64 bytes por mensagem. Mensagem inválida não é enviada.</p>",
        "en": "<p>Up to 64 bytes per message. An invalid message is not sent.</p>",
        "es": "<p>Hasta 64 bytes por mensaje. Un mensaje inválido no se envía.</p>"
       }
      }
     ],
     "see": [
      "live-comando",
      "sw-stomp",
      "sw-single"
     ],
     "chip": {
      "pt": "avançado",
      "en": "advanced",
      "es": "avanzado"
     },
     "words": "sysex system exclusive hexadecimal F0 F7 roland boss",
     "group": {
      "pt": "O comando",
      "en": "The command",
      "es": "El comando"
     },
     "nav": {
      "pt": "SYSEX",
      "en": "SYSEX",
      "es": "SYSEX"
     }
    },
    {
     "id": "live-picker",
     "title": {
      "pt": "Os doze modos de operação",
      "en": "The twelve operating modes",
      "es": "Los doce modos de operación"
     },
     "purpose": {
      "pt": "Cada footswitch roda um modo. O modo decide o que acontece quando você pisa — e muda todos os outros campos.",
      "en": "Each footswitch runs one mode. The mode decides what happens when you step on it — and changes all the other fields.",
      "es": "Cada footswitch funciona en un modo. El modo decide qué pasa cuando lo pisas — y cambia todos los demás campos."
     },
     "howto": [
      {
       "pt": "Toque no nome do modo, no alto do card do footswitch, para abrir esta lista.",
       "en": "Tap the mode name at the top of the footswitch card to open this list.",
       "es": "Toca el nombre del modo, arriba de la tarjeta del footswitch, para abrir esta lista."
      }
     ],
     "shot": "sw-picker",
     "fields": [
      {
       "name": {
        "pt": "Qual modo escolher",
        "en": "Which mode to choose",
        "es": "Qué modo elegir"
       },
       "type": {
        "pt": "resumo",
        "en": "summary",
        "es": "resumen"
       },
       "desc": {
        "pt": "<p><strong>STOMP</strong> — liga e desliga um efeito. O que a maioria das pessoas usa.<br><strong>SPIN</strong> — cicla entre três valores.<br><strong>RAMP</strong> — varre suavemente de um valor a outro.<br><strong>MOMENT</strong> (momentary) — vale só enquanto o pé está em cima.<br><strong>MACROS</strong> — vários comandos num toque.<br><strong>TAP TEMPO</strong> — bater o tempo com o pé.<br><strong>SINGLE</strong> — um comando fixo por gesto.<br><strong>STEPS</strong> — sequenciador de quatro valores em loop.<br><strong>CONTROL</strong> — seletor A/B entre dois destinos.<br><strong>INCREM</strong> (incremento) — cada pisada sobe (ou desce) um número: o valor de um CC, o número do CC ou o PC.<br><strong>RETORNO</strong> — pisar manda um valor, soltar devolve outro, como uma chave com mola.<br><strong>ONDA</strong> — o CC sobe e desce sozinho, no tempo da música (um LFO).</p>",
        "en": "<p><strong>STOMP</strong> — turns an effect on and off. What most people use.<br><strong>SPIN</strong> — cycles through three values.<br><strong>RAMP</strong> — sweeps smoothly from one value to another.<br><strong>MOMENT</strong> (momentary) — only while your foot is down.<br><strong>MACROS</strong> — several commands in one tap.<br><strong>TAP TEMPO</strong> — tap the tempo with your foot.<br><strong>SINGLE</strong> — one fixed command per gesture.<br><strong>STEPS</strong> — sequencer of four values in a loop.<br><strong>CONTROL</strong> — A/B selector between two targets.<br><strong>INCREM</strong> (increment) — each press raises (or lowers) a number: a CC value, the CC number or the PC.<br><strong>RETORNO</strong> (return) — pressing sends one value, releasing sends another back, like a spring-loaded switch.<br><strong>ONDA</strong> (wave) — the CC moves up and down by itself, in time with the music (an LFO).</p>",
        "es": "<p><strong>STOMP</strong> — enciende y apaga un efecto. Lo que usa la mayoría.<br><strong>SPIN</strong> — recorre tres valores.<br><strong>RAMP</strong> — barre suavemente de un valor a otro.<br><strong>MOMENT</strong> (momentary) — vale solo mientras el pie está encima.<br><strong>MACROS</strong> — varios comandos en un toque.<br><strong>TAP TEMPO</strong> — marcar el tempo con el pie.<br><strong>SINGLE</strong> — un comando fijo por gesto.<br><strong>STEPS</strong> — secuenciador de cuatro valores en bucle.<br><strong>CONTROL</strong> — selector A/B entre dos destinos.<br><strong>INCREM</strong> (incremento) — cada pisada sube (o baja) un número: el valor de un CC, el número del CC o el PC.<br><strong>RETORNO</strong> — pisar envía un valor y soltar devuelve otro, como una llave con resorte.<br><strong>ONDA</strong> — el CC sube y baja solo, al tempo de la música (un LFO).</p>"
       }
      },
      {
       "name": {
        "pt": "Trocar de modo apaga o que eu tinha?",
        "en": "Does changing modes erase what I had?",
        "es": "¿Cambiar de modo borra lo que tenía?"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>Não. Os parâmetros de cada modo ficam guardados separadamente: se você experimentar o SPIN e voltar para o STOMP, o STOMP continua como estava.</p>",
        "en": "<p>No. Each mode's parameters are stored separately: if you try SPIN and go back to STOMP, STOMP is just as you left it.</p>",
        "es": "<p>No. Los parámetros de cada modo se guardan por separado: si pruebas el SPIN y vuelves al STOMP, el STOMP sigue como estaba.</p>"
       }
      },
      {
       "name": {
        "pt": "E o MUTE?",
        "en": "What about MUTE?",
        "es": "¿Y el MUTE?"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>O MUTE saiu da lista. Para deixar um footswitch sem função, use qualquer modo com <strong>NENHUM</strong> na lista do comando (ou o <strong>CANAL em OFF</strong>, quando o campo CANAL aparece): ele não manda MIDI e some da tela da controladora. Footswitches novos já nascem assim, em STOMP sem canal.</p>",
        "en": "<p>MUTE is no longer on the list. To leave a footswitch with no function, use any mode with <strong>NONE</strong> in the command list (or the <strong>CHANNEL set to OFF</strong>, when the CHANNEL field shows up): it sends no MIDI and disappears from the controller's screen. New footswitches already start that way, in STOMP with no channel.</p>",
        "es": "<p>El MUTE salió de la lista. Para dejar un footswitch sin función, usa cualquier modo con <strong>NINGUNO</strong> en la lista del comando (o el <strong>CANAL en OFF</strong>, cuando aparece el campo CANAL): no envía MIDI y desaparece de la pantalla de la controladora. Los footswitches nuevos ya nacen así, en STOMP sin canal.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "STEPS vale só para os footswitches do preset. O FS GLOBAL usa todos os outros menos o CONTROL; os footswitches externos usam todos os outros, inclusive o CONTROL.",
       "en": "STEPS is only for the preset's footswitches. GLOBAL FS uses all the others except CONTROL; the external footswitches use all the others, CONTROL included.",
       "es": "STEPS vale solo para los footswitches del preset. El FS GLOBAL usa todos los demás menos el CONTROL; los footswitches externos usan todos los demás, incluido el CONTROL."
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "Qual modo escolher",
      "en": "Which mode to pick",
      "es": "Qué modo elegir"
     }
    },
    {
     "id": "sw-stomp",
     "title": {
      "pt": "STOMP — liga e desliga",
      "en": "STOMP — on and off",
      "es": "STOMP — enciende y apaga"
     },
     "purpose": {
      "pt": "O modo clássico: o pé liga e desliga um efeito, como um pedal de verdade. Um mesmo STOMP pode ter até três seções, cada uma num gesto do pé.",
      "en": "The classic mode: your foot turns an effect on and off, like a real pedal. A single STOMP can have up to three sections, each on a different foot gesture.",
      "es": "El modo clásico: el pie enciende y apaga un efecto, como un pedal de verdad. Un mismo STOMP puede tener hasta tres secciones, cada una en un gesto del pie."
     },
     "howto": [
      {
       "pt": "Na aba <strong>CLICK</strong>, escolha o CC do efeito (e o CANAL, quando você usa mais de um aparelho).",
       "en": "On the <strong>CLICK</strong> tab, choose the effect's CC (and the CHANNEL, when you use more than one device).",
       "es": "En la pestaña <strong>CLICK</strong>, elige el CC del efecto (y el CANAL, cuando usas más de un equipo)."
      },
      {
       "pt": "Quer mais funções no mesmo pé? Configure também <strong>LONG CLICK</strong> e <strong>RECLICK</strong>.",
       "en": "Want more functions on the same footswitch? Also set up <strong>LONG CLICK</strong> and <strong>RECLICK</strong>.",
       "es": "¿Quieres más funciones en el mismo pie? Configura también <strong>LONG CLICK</strong> y <strong>RECLICK</strong>."
      },
      {
       "pt": "Ajuste a cor do LED e o comportamento na faixa de opções, embaixo.",
       "en": "Set the LED color and the behavior in the options strip below.",
       "es": "Ajusta el color del LED y el comportamiento en la franja de opciones, abajo."
      }
     ],
     "shot": "sw-stomp",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sw-gest",
       "label": {
        "pt": "gestos",
        "en": "gestures",
        "es": "gestos"
       }
      },
      {
       "n": 2,
       "sel": ".bf-typebtn-row",
       "label": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sw-acts",
       "label": {
        "pt": "AJUSTES, ALTERAR COMANDO e FAVORITO",
        "en": "ADJUST, CHANGE COMMAND and FAVORITE",
        "es": "AJUSTES, CAMBIAR COMANDO y FAVORITO"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sw-opt-card",
       "label": {
        "pt": "opções",
        "en": "options",
        "es": "opciones"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "CLICK / LONG CLICK / RECLICK",
        "en": "CLICK / LONG CLICK / RECLICK",
        "es": "CLICK / LONG CLICK / RECLICK"
       },
       "type": {
        "pt": "seções",
        "en": "sections",
        "es": "secciones"
       },
       "desc": {
        "pt": "<p>Três funções no mesmo footswitch: toque rápido (<strong>CLICK</strong>), pé segurado (<strong>LONG CLICK</strong>) e toque duplo (<strong>RECLICK</strong>). Só o CLICK preenchido é um stomp clássico; com dois ou três, são dois ou três efeitos no mesmo pé.</p><p>Com o RECLICK preenchido, o toque espera cerca de um terço de segundo para saber se vem o segundo.</p><p>Cada gesto é um bloco no quadro <strong>Gestos</strong>. O escolhido acende em azul, e o tracejado ainda não tem função.</p>",
        "en": "<p>Three functions on the same footswitch: quick press (<strong>CLICK</strong>), held press (<strong>LONG CLICK</strong>) and double press (<strong>RECLICK</strong>). With only CLICK filled in, it's a classic stomp; with two or three, it's two or three effects on the same footswitch.</p><p>With RECLICK filled in, the tap waits about a third of a second to see whether a second one is coming.</p><p>Each gesture is a block in the <strong>Gestures</strong> box. The chosen one lights up in blue, and a dashed one has no function yet.</p>",
        "es": "<p>Tres funciones en el mismo footswitch: toque rápido (<strong>CLICK</strong>), pie mantenido (<strong>LONG CLICK</strong>) y doble toque (<strong>RECLICK</strong>). Solo con el CLICK completado es un stomp clásico; con dos o tres, son dos o tres efectos en el mismo pie.</p><p>Con el RECLICK completado, el toque espera cerca de un tercio de segundo para saber si viene el segundo.</p><p>Cada gesto es un bloque en el cuadro <strong>Gestos</strong>. El elegido se enciende en azul, y el de borde punteado todavía no tiene función.</p>"
       }
      },
      {
       "name": {
        "pt": "COMANDO — CC, PC ou PC(NB)",
        "en": "COMMAND — CC, PC or PC(NB)",
        "es": "COMANDO — CC, PC o PC(NB)"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>O tipo da mensagem: <strong>CC</strong> para ligar e desligar efeitos, <strong>PC</strong> ou <strong>PC(NB)</strong> para chamar um som. Veja <a href=\"#modo-live/live-comando\">Escolher o comando</a>.</p>",
        "en": "<p>The message type: <strong>CC</strong> to turn effects on and off, <strong>PC</strong> or <strong>PC(NB)</strong> to call up a sound. See <a href=\"#modo-live/live-comando\">Choosing the command</a>.</p>",
        "es": "<p>El tipo de mensaje: <strong>CC</strong> para encender y apagar efectos, <strong>PC</strong> o <strong>PC(NB)</strong> para llamar un sonido. Mira <a href=\"#modo-live/live-comando\">Elegir el comando</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "AJUSTES — valores próprios",
        "en": "ADJUST — your own values",
        "es": "AJUSTES — valores propios"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Normalmente ligado manda 127 e desligado manda 0. O botão <strong>AJUSTES</strong>, na fileira logo abaixo do comando, abre <strong>VALORES CUSTOM</strong> para escolher outros valores — veja o card seguinte.</p>",
        "en": "<p>Normally, on sends 127 and off sends 0. The <strong>ADJUST</strong> button, in the row right below the command, opens <strong>CUSTOM VALUES</strong> so you can pick other values — see the next card.</p>",
        "es": "<p>Normalmente, encendido envía 127 y apagado envía 0. El botón <strong>AJUSTES</strong>, en la fila justo debajo del comando, abre <strong>VALORES CUSTOM</strong> para elegir otros valores — mira la tarjeta siguiente.</p>"
       }
      },
      {
       "name": {
        "pt": "FAVORITO",
        "en": "FAVORITE",
        "es": "FAVORITO"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>A estrela transforma a seção num atalho: em vez de mandar MIDI, pisar leva a outro banco e preset, chegando no modo PRESET ou LIVE (e, no LIVE, na layer 1 ou 2). Serve para “pular para a próxima música” sem sair do LIVE.</p>",
        "en": "<p>The star turns the section into a shortcut: instead of sending MIDI, stepping on it takes you to another bank and preset, landing in PRESET or LIVE mode (and, in LIVE, on layer 1 or 2). Use it to “jump to the next song” without leaving LIVE.</p>",
        "es": "<p>La estrella convierte la sección en un atajo: en vez de enviar MIDI, pisar te lleva a otro banco y preset, llegando al modo PRESET o LIVE (y, en LIVE, a la layer 1 o 2). Sirve para “saltar a la siguiente canción” sin salir de LIVE.</p>"
       }
      },
      {
       "name": {
        "pt": "Opções",
        "en": "Options",
        "es": "Opciones"
       },
       "type": {
        "pt": "faixa",
        "en": "strip",
        "es": "franja"
       },
       "desc": {
        "pt": "<p><strong>LED</strong> — a cor do anel deste footswitch.<br><strong>DISPARA</strong> — manda o comando já na chamada do preset, sem esperar você pisar.<br><strong>COMEÇA</strong> — o efeito entra ligado ou desligado.<br><strong>INVERTE</strong> — o LED acende no desligado em vez de no ligado.<br><strong>TIMER</strong> — o efeito volta sozinho para desligado depois de 250 ms, 500 ms, 1 s, 2 s ou 3 s, mandando o MIDI de desligar. Cada toque no botão passa para o próximo tempo.<br>No LONG CLICK e no RECLICK há ainda <strong>VOLTA</strong>: ao desligar, a tela volta a mostrar o ícone do CLICK.</p><p>O botão <strong>INFO</strong>, no pé do card, explica cada opção na própria tela.</p>",
        "en": "<p><strong>LED</strong> — the ring color for this footswitch.<br><strong>FIRES</strong> — sends the command as soon as the preset is called, without waiting for you to step on it.<br><strong>STARTS</strong> — the effect starts on or off.<br><strong>INVERT</strong> — the LED lights when off instead of when on.<br><strong>TIMER</strong> — the effect turns itself off after 250 ms, 500 ms, 1 s, 2 s or 3 s, sending the MIDI off message. Each tap on the button moves to the next time.<br>LONG CLICK and RECLICK also have <strong>BACK</strong>: when turned off, the screen goes back to showing the CLICK icon.</p><p>The <strong>INFO</strong> button at the bottom of the card explains each option on screen.</p>",
        "es": "<p><strong>LED</strong> — el color del anillo de este footswitch.<br><strong>DISPARA</strong> — envía el comando ya al llamar el preset, sin esperar a que pises.<br><strong>EMPIEZA</strong> — el efecto arranca encendido o apagado.<br><strong>INVIERTE</strong> — el LED se enciende en apagado en vez de en encendido.<br><strong>TIMER</strong> — el efecto vuelve solo a apagado después de 250 ms, 500 ms, 1 s, 2 s o 3 s, enviando el MIDI de apagar. Cada toque en el botón pasa al siguiente tiempo.<br>En LONG CLICK y RECLICK también está <strong>VUELVE</strong>: al apagar, la pantalla vuelve a mostrar el ícono del CLICK.</p><p>El botón <strong>INFO</strong>, al pie de la tarjeta, explica cada opción en la propia pantalla.</p>"
       }
      },
      {
       "name": {
        "pt": "ANEL ÚNICO",
        "en": "SINGLE RING",
        "es": "ANILLO ÚNICO"
       },
       "type": {
        "pt": "interruptor",
        "en": "switch",
        "es": "interruptor"
       },
       "desc": {
        "pt": "<p>Com duas ou três seções, o anel de LED se reparte — uma cor por seção. Ligando o <strong>ANEL ÚNICO</strong> (só na aba CLICK), os três LEDs acendem juntos, na cor da última seção que você tocou.</p>",
        "en": "<p>With two or three sections, the LED ring is split — one color per section. Turning on <strong>SINGLE RING</strong> (only on the CLICK tab) lights all three LEDs together, in the color of the last section you triggered.</p>",
        "es": "<p>Con dos o tres secciones, el anillo de LED se reparte — un color por sección. Al activar <strong>ANILLO ÚNICO</strong> (solo en la pestaña CLICK), los tres LEDs se encienden juntos, en el color de la última sección que tocaste.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Na dúvida, comece só com o CLICK. As outras seções podem ser acrescentadas depois, sem refazer nada.",
       "en": "When in doubt, start with just CLICK. You can add the other sections later without redoing anything.",
       "es": "Si tienes dudas, empieza solo con el CLICK. Las otras secciones se pueden agregar después, sin rehacer nada."
      }
     ],
     "see": [
      "live-comando",
      "sw-custom",
      "sw-display"
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "STOMP",
      "en": "STOMP",
      "es": "STOMP"
     },
     "sub": {
      "pt": "liga e desliga",
      "en": "on and off",
      "es": "enciende y apaga"
     }
    },
    {
     "id": "sw-tap",
     "title": {
      "pt": "TAP TEMPO — bater o tempo com o pé",
      "en": "TAP TEMPO — tap the tempo with your foot",
      "es": "TAP TEMPO — marca el tempo con el pie"
     },
     "purpose": {
      "pt": "Você bate o tempo da música com o pé e a controladora manda o andamento para o delay — ou para até três destinos.",
      "en": "You tap the song's tempo with your foot and the controller sends it to the delay — or to up to three targets.",
      "es": "Marcas el tempo de la canción con el pie y la controladora lo envía al delay — o hasta a tres destinos."
     },
     "howto": [
      {
       "pt": "Escolha o CC de tap do seu aparelho. <strong>ADICIONAR TAP</strong> acrescenta até três destinos.",
       "en": "Choose your device's tap CC. <strong>ADD TAP</strong> adds up to three targets.",
       "es": "Elige el CC de tap de tu equipo. <strong>AÑADIR TAP</strong> agrega hasta tres destinos."
      },
      {
       "pt": "Para cada um, escolha <strong>MODO 1</strong> (manda CC + 127) ou <strong>MODO 2</strong> (CC + 127 seguido de CC + 0) — depende do que o seu aparelho espera.",
       "en": "For each one, choose <strong>MODE 1</strong> (sends CC + 127) or <strong>MODE 2</strong> (CC + 127 followed by CC + 0) — it depends on what your device expects.",
       "es": "Para cada uno, elige <strong>MODO 1</strong> (envía CC + 127) o <strong>MODO 2</strong> (CC + 127 seguido de CC + 0) — depende de lo que espera tu equipo."
      },
      {
       "pt": "Bata o tempo com o pé no ritmo da música. O LED pisca no tempo batido.",
       "en": "Tap the tempo with your foot in time with the song. The LED blinks at the tapped tempo.",
       "es": "Marca el tempo con el pie al ritmo de la canción. El LED parpadea al tempo marcado."
      }
     ],
     "shot": "sw-tap",
     "fields": [
      {
       "name": {
        "pt": "LONG CLICK",
        "en": "LONG CLICK",
        "es": "LONG CLICK"
       },
       "type": {
        "pt": "gesto",
        "en": "gesture",
        "es": "gesto"
       },
       "desc": {
        "pt": "<p>Segurar o footswitch manda outro comando: ligar o afinador, por exemplo. Aceita até <strong>três comandos</strong>, cada um em CC, PC ou comando da controladora, com valores próprios de ligar e desligar. Sem comando no LONG CLICK, segurar não faz nada.</p>",
        "en": "<p>Holding the footswitch sends another command: turning on the tuner, for example. It takes up to <strong>three commands</strong>, each one a CC, a PC or a controller command, with its own on and off values. With no command on LONG CLICK, holding does nothing.</p>",
        "es": "<p>Mantener pisado el footswitch envía otro comando: encender el afinador, por ejemplo. Acepta hasta <strong>tres comandos</strong>, cada uno en CC, PC o comando de la controladora, con valores propios de encender y apagar. Sin comando en LONG CLICK, mantenerlo pisado no hace nada.</p>"
       }
      },
      {
       "name": {
        "pt": "BPM no lugar do ícone",
        "en": "BPM instead of the icon",
        "es": "BPM en lugar del ícono"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p>Ligando <strong>BPM</strong> no quadro de opções, o quadradinho deste footswitch na tela mostra o tempo batido (<em>BPM 120</em>) em vez do ícone.</p>",
        "en": "<p>With <strong>BPM</strong> turned on in the options box, this footswitch's tile on the screen shows the tapped tempo (<em>BPM 120</em>) instead of the icon.</p>",
        "es": "<p>Al activar <strong>BPM</strong> en el cuadro de opciones, el cuadrito de este footswitch en la pantalla muestra el tempo marcado (<em>BPM 120</em>) en vez del ícono.</p>"
       }
      },
      {
       "name": {
        "pt": "O BPM na tela",
        "en": "BPM on the screen",
        "es": "El BPM en la pantalla"
       },
       "type": {
        "pt": "visual",
        "en": "visual",
        "es": "visual"
       },
       "desc": {
        "pt": "<p>Ao bater o tempo, a controladora mostra o BPM num card temporário. Quanto tempo ele fica, se mostra a média ou os dois últimos toques e o <strong>AJUSTE FINO</strong> (de −5 a +5 BPM, para bater com o número do seu pedal) se escolhem em <strong>CONFIGURAÇÕES › TELA</strong>. Desligar o card não apaga o tempo.</p>",
        "en": "<p>When you tap the tempo, the controller shows the BPM on a temporary card. How long it stays up, whether it shows the average or the last two taps, and the <strong>FINE TUNE</strong> (from −5 to +5 BPM, to match the number on your pedal) are set in <strong>SETTINGS › DISPLAY</strong>. Turning the card off doesn't erase the tempo.</p>",
        "es": "<p>Al marcar el tempo, la controladora muestra el BPM en una tarjeta temporal. Cuánto tiempo se queda, si muestra el promedio o los dos últimos toques y el <strong>AJUSTE FINO</strong> (de −5 a +5 BPM, para coincidir con el número de tu pedal) se eligen en <strong>CONFIGURACIÓN › PANTALLA</strong>. Apagar la tarjeta no borra el tempo.</p>"
       }
      },
      {
       "name": {
        "pt": "Quem mais usa a batida",
        "en": "What else uses the beat",
        "es": "Quién más usa el pulso"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>O STEPS e a ONDA em <strong>NO TEMPO</strong> seguem o tempo batido, e o <strong>MODO PALCO</strong> mostra o BPM na barra de cima. Com uma Valeton GP-5 no USB Host, um destino <strong>CC 119</strong> manda o tempo do delay em milissegundos. Na <strong>GP-50</strong>, o tap manda o próprio BPM (CC 73 + CC 74), que é como ela recebe o tempo.</p>",
        "en": "<p>STEPS and ONDA in <strong>IN TIME</strong> follow the tapped tempo, and <strong>STAGE MODE</strong> shows the BPM on the top bar. With a Valeton GP-5 on the USB Host, a <strong>CC 119</strong> target sends the delay time in milliseconds. On the <strong>GP-50</strong>, the tap sends the BPM itself (CC 73 + CC 74), which is how it receives the tempo.</p>",
        "es": "<p>El STEPS y la ONDA en <strong>A TEMPO</strong> siguen el tempo marcado, y el <strong>MODO ESCENARIO</strong> muestra el BPM en la barra de arriba. Con una Valeton GP-5 en el USB Host, un destino <strong>CC 119</strong> envía el tiempo del delay en milisegundos. En la <strong>GP-50</strong>, el tap envía el propio BPM (CC 73 + CC 74), que es como ella recibe el tempo.</p>"
       }
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "TAP TEMPO",
      "en": "TAP TEMPO",
      "es": "TAP TEMPO"
     },
     "sub": {
      "pt": "bate o tempo",
      "en": "taps the tempo",
      "es": "marca el tempo"
     }
    },
    {
     "id": "sw-single",
     "title": {
      "pt": "SINGLE — um comando por gesto",
      "en": "SINGLE — one command per gesture",
      "es": "SINGLE — un comando por gesto"
     },
     "purpose": {
      "pt": "Cada gesto manda sempre a mesma coisa. Sem liga/desliga — é um botão de comando puro, com até quatro mensagens por gesto.",
      "en": "Each gesture always sends the same thing. No on/off — it's a pure command button, with up to four messages per gesture.",
      "es": "Cada gesto envía siempre lo mismo. Sin encendido/apagado — es un botón de comando puro, con hasta cuatro mensajes por gesto."
     },
     "howto": [
      {
       "pt": "Escolha a aba do gesto: <strong>CLICK</strong>, <strong>LONG CLICK</strong> ou <strong>RECLICK</strong> (dois toques rápidos).",
       "en": "Choose the gesture tab: <strong>CLICK</strong>, <strong>LONG CLICK</strong> or <strong>RECLICK</strong> (two quick taps).",
       "es": "Elige la pestaña del gesto: <strong>CLICK</strong>, <strong>LONG CLICK</strong> o <strong>RECLICK</strong> (dos toques rápidos)."
      },
      {
       "pt": "Preencha até quatro slots, cada um CC ou PC, com o seu valor.",
       "en": "Fill in up to four slots, each one CC or PC, with its value.",
       "es": "Completa hasta cuatro slots, cada uno CC o PC, con su valor."
      }
     ],
     "shot": "sw-single",
     "fields": [
      {
       "name": {
        "pt": "Quando usar",
        "en": "When to use it",
        "es": "Cuándo usarlo"
       },
       "type": {
        "pt": "uso",
        "en": "use",
        "es": "uso"
       },
       "desc": {
        "pt": "<p>Para comandos que não têm dois estados: chamar uma cena, disparar um sample, avançar a partitura, zerar um looper. E para os comandos de navegação da própria controladora (trocar banco ou preset sem sair do LIVE), que ficam no fim da lista de CC, marcados com <strong>»</strong>.</p>",
        "en": "<p>For commands that don't have two states: calling up a scene, firing a sample, advancing the sheet music, clearing a looper. And for the controller's own navigation commands (changing bank or preset without leaving LIVE), which are at the end of the CC list, marked with <strong>»</strong>.</p>",
        "es": "<p>Para comandos que no tienen dos estados: llamar una escena, disparar un sample, avanzar la partitura, borrar un looper. Y para los comandos de navegación de la propia controladora (cambiar de banco o preset sin salir de LIVE), que están al final de la lista de CC, marcados con <strong>»</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Os SINGLE andam em grupo — opção GRUPO",
        "en": "SINGLEs work as a group — GROUP option",
        "es": "Los SINGLE funcionan en grupo — opción GRUPO"
       },
       "type": {
        "pt": "LED e tela",
        "en": "LED and screen",
        "es": "LED y pantalla"
       },
       "desc": {
        "pt": "<p>Só o último SINGLE pisado fica aceso, como botões de rádio. Na tela, os outros usam as cores de <strong>INATIVO</strong>.</p><p>A opção <strong>GRUPO</strong> (1 a 4) separa essas turmas: dentro de cada grupo só o último fica aceso. Exemplo: FS1, FS2 e FS3 no grupo 1 escolhem o canal do amp, e FS4, FS5 e FS6 no grupo 2 escolhem a cena.</p>",
        "en": "<p>Only the last SINGLE you stepped on stays lit, like radio buttons. On the screen, the others use the <strong>INACTIVE</strong> colors.</p><p>The <strong>GROUP</strong> option (1 to 4) splits them into sets: within each group only the last one stays lit. Example: FS1, FS2 and FS3 in group 1 choose the amp channel, and FS4, FS5 and FS6 in group 2 choose the scene.</p>",
        "es": "<p>Solo el último SINGLE pisado queda encendido, como botones de radio. En la pantalla, los demás usan los colores de <strong>INACTIVO</strong>.</p><p>La opción <strong>GRUPO</strong> (1 a 4) los separa: dentro de cada grupo solo el último queda encendido. Ejemplo: FS1, FS2 y FS3 en el grupo 1 eligen el canal del amp, y FS4, FS5 y FS6 en el grupo 2 eligen la escena.</p>"
       }
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "SINGLE",
      "en": "SINGLE",
      "es": "SINGLE"
     },
     "sub": {
      "pt": "um comando só",
      "en": "one command",
      "es": "un solo comando"
     }
    },
    {
     "id": "sw-momentary",
     "title": {
      "pt": "MOMENTARY — só enquanto o pé está em cima",
      "en": "MOMENTARY — only while your foot is down",
      "es": "MOMENTARY — solo mientras el pie está encima"
     },
     "purpose": {
      "pt": "Liga ao pisar e desliga ao soltar: é um botão de campainha, não um interruptor. Até quatro mensagens por toque.",
      "en": "On when you press, off when you let go: it's a doorbell button, not a switch. Up to four messages per press.",
      "es": "Enciende al pisar y apaga al soltar: es un botón de timbre, no un interruptor. Hasta cuatro mensajes por toque."
     },
     "howto": [
      {
       "pt": "Preencha até quatro slots com o CC de cada um; use os valores custom se o aparelho não usar 127/0.",
       "en": "Fill in up to four slots with a CC each; use custom values if the device doesn't use 127/0.",
       "es": "Completa hasta cuatro slots con el CC de cada uno; usa los valores custom si el equipo no usa 127/0."
      },
      {
       "pt": "Se quiser, ajuste o comportamento do LED em <strong>TRAVA</strong> e <strong>Fade do LED</strong>.",
       "en": "If you like, adjust the LED behavior in <strong>LATCH</strong> and <strong>LED fade</strong>.",
       "es": "Si quieres, ajusta el comportamiento del LED en <strong>TRABA</strong> y <strong>Fade del LED</strong>."
      }
     ],
     "shot": "sw-momentary",
     "fields": [
      {
       "name": {
        "pt": "Para que serve",
        "en": "What it's for",
        "es": "Para qué sirve"
       },
       "type": {
        "pt": "uso",
        "en": "use",
        "es": "uso"
       },
       "desc": {
        "pt": "<p>Efeitos que você quer durante um trecho: um kill switch, um freeze, um boost de duas notas. Soltou o pé, acabou.</p>",
        "en": "<p>Effects you want for just one passage: a kill switch, a freeze, a two-note boost. Lift your foot and it's over.</p>",
        "es": "<p>Efectos que quieres durante un pasaje: un kill switch, un freeze, un boost de dos notas. Levantas el pie y se acabó.</p>"
       }
      },
      {
       "name": {
        "pt": "TRAVA e COMEÇA",
        "en": "LATCH and STARTS",
        "es": "TRABA y EMPIEZA"
       },
       "type": {
        "pt": "LED",
        "en": "LED",
        "es": "LED"
       },
       "desc": {
        "pt": "<p><strong>TRAVA</strong> faz o LED ficar aceso até o próximo toque, simulando um liga/desliga — útil quando o aparelho alterna sozinho a cada pulso. Com a trava, <strong>COMEÇA</strong> decide se o LED já nasce aceso ao chamar o preset (só o LED, sem MIDI).</p>",
        "en": "<p><strong>LATCH</strong> keeps the LED lit until the next press, simulating an on/off — useful when the device toggles by itself on each pulse. With latch on, <strong>STARTS</strong> decides whether the LED is already lit when the preset is called (just the LED, no MIDI).</p>",
        "es": "<p><strong>TRABA</strong> hace que el LED quede encendido hasta el siguiente toque, simulando un encendido/apagado — útil cuando el equipo alterna solo con cada pulso. Con la traba, <strong>EMPIEZA</strong> decide si el LED ya arranca encendido al llamar el preset (solo el LED, sin MIDI).</p>"
       }
      },
      {
       "name": {
        "pt": "Fade do LED",
        "en": "LED fade",
        "es": "Fade del LED"
       },
       "type": {
        "pt": "LED",
        "en": "LED",
        "es": "LED"
       },
       "desc": {
        "pt": "<p><strong>FADE ON</strong> e <strong>FADE OFF</strong> (em milissegundos) fazem o LED acender e apagar devagar; a animação pode ser <strong>JUNTOS</strong> (os três LEDs ao mesmo tempo) ou <strong>BARRA</strong> (enchendo em sequência). Só o LED: o MIDI e a tela trocam na hora.</p>",
        "en": "<p><strong>FADE ON</strong> and <strong>FADE OFF</strong> (in milliseconds) make the LED light up and go dark slowly; the animation can be <strong>TOGETHER</strong> (all three LEDs at once) or <strong>BAR</strong> (filling up in sequence). Only the LED: MIDI and the screen change instantly.</p>",
        "es": "<p><strong>FADE ON</strong> y <strong>FADE OFF</strong> (en milisegundos) hacen que el LED se encienda y se apague despacio; la animación puede ser <strong>JUNTOS</strong> (los tres LEDs al mismo tiempo) o <strong>BARRA</strong> (llenándose en secuencia). Solo el LED: el MIDI y la pantalla cambian al instante.</p>"
       }
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "MOMENTARY",
      "en": "MOMENTARY",
      "es": "MOMENTARY"
     },
     "sub": {
      "pt": "enquanto piso",
      "en": "while pressed",
      "es": "mientras piso"
     }
    },
    {
     "id": "sw-macros",
     "title": {
      "pt": "MACROS — vários comandos num toque",
      "en": "MACROS — several commands in one press",
      "es": "MACROS — varios comandos en un toque"
     },
     "purpose": {
      "pt": "Um pé manda várias mensagens de uma vez — e manda os valores de desligado quando você pisa de novo.",
      "en": "One footswitch sends several messages at once — and sends the off values when you step on it again.",
      "es": "Un pie envía varios mensajes a la vez — y envía los valores de apagado cuando vuelves a pisar."
     },
     "howto": [
      {
       "pt": "Preencha até seis comandos que devem sair juntos (<strong>ADICIONAR SLOT</strong>), cada um com o seu valor ON e OFF.",
       "en": "Fill in up to six commands that should go out together (<strong>ADD SLOT</strong>), each with its own ON and OFF value.",
       "es": "Completa hasta seis comandos que deben salir juntos (<strong>AÑADIR SLOT</strong>), cada uno con su valor ON y OFF."
      },
      {
       "pt": "Se quiser, use as três seções de gesto, como no STOMP.",
       "en": "If you like, use the three gesture sections, just like in STOMP.",
       "es": "Si quieres, usa las tres secciones de gesto, como en el STOMP."
      }
     ],
     "shot": "sw-macros",
     "fields": [
      {
       "name": {
        "pt": "O caso típico",
        "en": "The typical case",
        "es": "El caso típico"
       },
       "type": {
        "pt": "exemplo",
        "en": "example",
        "es": "ejemplo"
       },
       "desc": {
        "pt": "<p>O “pedalzão do refrão”: um toque liga o drive, sobe o delay, tira o chorus e aumenta o volume — quatro mensagens, um pé só. Ao desligar, tudo volta como estava.</p>",
        "en": "<p>The “big refrain pedal”: one press turns on the drive, raises the delay, cuts the chorus effect and turns up the volume — four messages, a single footswitch. Turn it off and everything goes back to how it was.</p>",
        "es": "<p>El “pedalazo del estribillo”: un toque enciende el drive, sube el delay, quita el chorus y aumenta el volumen — cuatro mensajes, un solo pie. Al apagarlo, todo vuelve a como estaba.</p>"
       }
      },
      {
       "name": {
        "pt": "Diferenças para o STOMP",
        "en": "Differences from STOMP",
        "es": "Diferencias con el STOMP"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>MACROS tem ANEL ÚNICO e VOLTA, como o STOMP, mas não tem FAVORITO.</p>",
        "en": "<p>MACROS has SINGLE RING and BACK, like STOMP, but no FAVORITE.</p>",
        "es": "<p>MACROS tiene ANILLO ÚNICO y VUELVE, como el STOMP, pero no tiene FAVORITO.</p>"
       }
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "MACROS",
      "en": "MACROS",
      "es": "MACROS"
     },
     "sub": {
      "pt": "vários juntos",
      "en": "several at once",
      "es": "varios juntos"
     }
    },
    {
     "id": "sw-spin",
     "title": {
      "pt": "SPIN — ciclar entre três valores",
      "en": "SPIN — cycle through three values",
      "es": "SPIN — recorre tres valores en ciclo"
     },
     "purpose": {
      "pt": "Cada toque avança para o próximo de três valores, em ciclo. O anel de LED mostra em qual você está.",
      "en": "Each press moves on to the next of three values, in a cycle. The LED ring shows which one you're on.",
      "es": "Cada toque avanza al siguiente de tres valores, en ciclo. El anillo de LED muestra en cuál estás."
     },
     "howto": [
      {
       "pt": "Escolha o CC e defina os três valores. Até três slots mandam juntos a cada toque.",
       "en": "Choose the CC and set the three values. Up to three slots send together on each press.",
       "es": "Elige el CC y define los tres valores. Hasta tres slots envían juntos con cada toque."
      },
      {
       "pt": "Se quiser, use o <strong>LONG CLICK</strong> para mandar um comando diferente ao segurar o pé: CC, PC ou um comando da própria controladora.",
       "en": "If you like, use <strong>LONG CLICK</strong> to send a different command when you hold the footswitch down: CC, PC or one of the controller's own commands.",
       "es": "Si quieres, usa <strong>LONG CLICK</strong> para enviar un comando distinto al mantener pisado el footswitch: CC, PC o un comando de la propia controladora."
      }
     ],
     "shot": "sw-spin",
     "fields": [
      {
       "name": {
        "pt": "Os três estados",
        "en": "The three states",
        "es": "Los tres estados"
       },
       "type": {
        "pt": "ciclo",
        "en": "cycle",
        "es": "ciclo"
       },
       "desc": {
        "pt": "<p>Cada toque cicla 1 → 2 → 3 → 1. Serve para três níveis de ganho, três tempos de delay, três posições de um parâmetro.</p>",
        "en": "<p>Each press cycles 1 → 2 → 3 → 1. Great for three gain levels, three delay times, three positions of a parameter.</p>",
        "es": "<p>Cada toque recorre 1 → 2 → 3 → 1. Sirve para tres niveles de ganancia, tres tiempos de delay, tres posiciones de un parámetro.</p>"
       }
      },
      {
       "name": {
        "pt": "3 CORES",
        "en": "3 COLORS",
        "es": "3 COLORES"
       },
       "type": {
        "pt": "LED",
        "en": "LED",
        "es": "LED"
       },
       "desc": {
        "pt": "<p>Normalmente o anel acende um LED por posição, na mesma cor. Ligando <strong>3 CORES</strong>, os três LEDs acendem juntos e cada posição tem a sua cor — mais fácil de ler de longe.</p>",
        "en": "<p>Normally the ring lights one LED per position, all in the same color. With <strong>3 COLORS</strong> on, all three LEDs light together and each position has its own color — easier to read from a distance.</p>",
        "es": "<p>Normalmente el anillo enciende un LED por posición, en el mismo color. Al activar <strong>3 COLORES</strong>, los tres LEDs se encienden juntos y cada posición tiene su propio color — más fácil de leer de lejos.</p>"
       }
      },
      {
       "name": {
        "pt": "Na chamada do preset",
        "en": "When the preset is called",
        "es": "Al llamar el preset"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>Com <strong>DISPARA</strong> ligado, o SPIN já entra na posição 1 mandando o primeiro valor. Desligado, o LED pisca esperando o primeiro toque.</p>",
        "en": "<p>With <strong>FIRES</strong> turned on, SPIN starts at position 1 and sends the first value right away. With it off, the LED blinks while it waits for the first press.</p>",
        "es": "<p>Con <strong>DISPARA</strong> activado, el SPIN ya entra en la posición 1 enviando el primer valor. Desactivado, el LED parpadea esperando el primer toque.</p>"
       }
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "SPIN",
      "en": "SPIN",
      "es": "SPIN"
     },
     "sub": {
      "pt": "alterna 3 valores",
      "en": "cycles 3 values",
      "es": "alterna 3 valores"
     }
    },
    {
     "id": "sw-ramp",
     "title": {
      "pt": "RAMP — varrer suavemente",
      "en": "RAMP — sweep smoothly",
      "es": "RAMP — barrido suave"
     },
     "purpose": {
      "pt": "Em vez de saltar de um valor a outro, a controladora percorre o caminho inteiro — como se você girasse o knob com a mão.",
      "en": "Instead of jumping from one value to another, the controller travels the whole way — as if you were turning the knob by hand.",
      "es": "En vez de saltar de un valor a otro, la controladora recorre todo el camino — como si giraras la perilla con la mano."
     },
     "howto": [
      {
       "pt": "Defina a faixa (mínimo e máximo) e os tempos de <strong>SUBIDA</strong> e <strong>DESCIDA</strong>.",
       "en": "Set the range (minimum and maximum) and the <strong>RISE</strong> and <strong>FALL</strong> times.",
       "es": "Define el rango (mínimo y máximo) y los tiempos de <strong>SUBIDA</strong> y <strong>BAJADA</strong>."
      },
      {
       "pt": "Escolha a <strong>CURVA</strong> e o <strong>COMPORTAMENTO</strong>.",
       "en": "Choose the <strong>CURVE</strong> and the <strong>BEHAVIOR</strong>.",
       "es": "Elige la <strong>CURVA</strong> y el <strong>COMPORTAMIENTO</strong>."
      }
     ],
     "shot": "sw-ramp",
     "fields": [
      {
       "name": {
        "pt": "TOGGLE, HOLD e LOOP",
        "en": "TOGGLE, HOLD and LOOP",
        "es": "TOGGLE, HOLD y LOOP"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p><strong>TOGGLE</strong>: cada toque inverte o sentido. <strong>HOLD</strong>: sobe enquanto o pé está em cima e volta ao soltar. <strong>LOOP</strong>: vai e volta sozinho, sem parar.</p>",
        "en": "<p><strong>TOGGLE</strong>: each press reverses the direction. <strong>HOLD</strong>: rises while your foot is down and comes back when you let go. <strong>LOOP</strong>: goes back and forth by itself, nonstop.</p>",
        "es": "<p><strong>TOGGLE</strong>: cada toque invierte el sentido. <strong>HOLD</strong>: sube mientras el pie está encima y vuelve al soltar. <strong>LOOP</strong>: va y vuelve solo, sin parar.</p>"
       }
      },
      {
       "name": {
        "pt": "A curva",
        "en": "The curve",
        "es": "La curva"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p><strong>LINEAR</strong> em velocidade constante, <strong>EXP</strong> devagar no começo, <strong>LOG</strong> rápido no começo, <strong>SINE</strong> suave nas duas pontas. Faz diferença real em volume e filtro.</p>",
        "en": "<p><strong>LINEAR</strong> at constant speed, <strong>EXP</strong> slow at the start, <strong>LOG</strong> fast at the start, <strong>SINE</strong> smooth at both ends. It makes a real difference on volume and filter.</p>",
        "es": "<p><strong>LINEAR</strong> a velocidad constante, <strong>EXP</strong> lento al principio, <strong>LOG</strong> rápido al principio, <strong>SINE</strong> suave en los dos extremos. Marca una diferencia real en volumen y filtro.</p>"
       }
      },
      {
       "name": {
        "pt": "LIGAR EFEITO",
        "en": "TURN EFFECT ON",
        "es": "ENCENDER EFECTO"
       },
       "type": {
        "pt": "opcional",
        "en": "optional",
        "es": "opcional"
       },
       "desc": {
        "pt": "<p>Liga um efeito junto com a rampa: escolha o <strong>CC do efeito</strong> e o canal, e antes de a rampa subir a controladora manda esse CC com <strong>127</strong> (ou o valor que você definir em <strong>AJUSTES</strong>). Em <strong>DESLIGAR O EFEITO</strong> você escolhe quando ele desliga: <strong>NO FIM DA SUBIDA</strong> (ao chegar no máximo) ou <strong>NO FIM DA DESCIDA</strong> (ao voltar ao mínimo). Voltar ao mínimo e parar o LOOP sempre desligam. Com o canal em OFF (NENHUM), nada é enviado. Exemplo: ligar o wah, abrir com a rampa e desligá-lo quando ela volta.</p>",
        "en": "<p>Turns an effect on together with the ramp: choose the <strong>effect CC</strong> and channel, and before the ramp goes up the controller sends that CC with <strong>127</strong> (or the value you set in <strong>ADJUST</strong>). In <strong>TURN THE EFFECT OFF</strong> you choose when it turns off: <strong>AT THE TOP</strong> (on reaching the maximum) or <strong>AT THE BOTTOM</strong> (on returning to the minimum). Returning to the minimum and stopping the LOOP always turn it off. With the channel at OFF (NONE), nothing is sent. Example: turn the wah on, open it with the ramp and turn it off when the ramp comes back.</p>",
        "es": "<p>Enciende un efecto junto con la rampa: elige el <strong>CC del efecto</strong> y el canal, y antes de que la rampa suba la controladora envía ese CC con <strong>127</strong> (o el valor que definas en <strong>AJUSTES</strong>). En <strong>APAGAR EL EFECTO</strong> eliges cuándo se apaga: <strong>AL FINAL DE LA SUBIDA</strong> (al llegar al máximo) o <strong>AL FINAL DE LA BAJADA</strong> (al volver al mínimo). Volver al mínimo y parar el LOOP siempre lo apagan. Con el canal en OFF (NINGUNO), no se envía nada. Ejemplo: encender el wah, abrirlo con la rampa y apagarlo cuando vuelve.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "A RAMP só funciona dentro do modo LIVE — ela não dispara na chamada do preset.",
       "en": "RAMP only works inside LIVE mode — it doesn't fire when the preset is called.",
       "es": "El RAMP solo funciona dentro del modo LIVE — no se dispara al llamar el preset."
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "RAMP",
      "en": "RAMP",
      "es": "RAMP"
     },
     "sub": {
      "pt": "sobe e desce",
      "en": "up and down",
      "es": "sube y baja"
     }
    },
    {
     "id": "sw-steps",
     "title": {
      "pt": "STEPS — sequenciador de CC",
      "en": "STEPS — CC sequencer",
      "es": "STEPS — secuenciador de CC"
     },
     "purpose": {
      "pt": "Ligado, o footswitch varre quatro valores num mesmo CC, em loop, sozinho — como se você girasse um knob no ritmo da música.",
      "en": "When it's on, the footswitch steps through four values on the same CC, in a loop, by itself — as if you were turning a knob in time with the song.",
      "es": "Encendido, el footswitch recorre cuatro valores en un mismo CC, en loop, solo — como si giraras una perilla al ritmo de la canción."
     },
     "howto": [
      {
       "pt": "Em <strong>SEQUÊNCIA</strong>, escolha o CC e preencha os quatro valores.",
       "en": "In <strong>SEQUENCE</strong>, choose the CC and fill in the four values.",
       "es": "En <strong>SECUENCIA</strong>, elige el CC y completa los cuatro valores."
      },
      {
       "pt": "Escolha o ritmo: <strong>MS</strong> (um tempo em milissegundos por step) ou <strong>NO TEMPO</strong> (uma figura musical por step, sobre a batida).",
       "en": "Choose the timing: <strong>MS</strong> (a time in milliseconds per step) or <strong>IN TIME</strong> (a note value per step, based on the beat).",
       "es": "Elige el ritmo: <strong>MS</strong> (un tiempo en milisegundos por step) o <strong>A TEMPO</strong> (una figura musical por step, sobre el pulso)."
      },
      {
       "pt": "Se quiser, preencha <strong>LIGAR EFEITO</strong>: um segundo CC que recebe ON ao começar e OFF ao parar.",
       "en": "If you like, fill in <strong>TURN EFFECT ON</strong>: a second CC that gets ON when the sequence starts and OFF when it stops.",
       "es": "Si quieres, completa <strong>ENCENDER EFECTO</strong>: un segundo CC que recibe ON al empezar y OFF al parar."
      },
      {
       "pt": "Escolha como o footswitch aciona: <strong>ON/OFF</strong> ou <strong>MOMENTÂNEO</strong>.",
       "en": "Choose how the footswitch triggers it: <strong>ON/OFF</strong> or <strong>MOMENTARY</strong>.",
       "es": "Elige cómo lo acciona el footswitch: <strong>ON/OFF</strong> o <strong>MOMENTÁNEO</strong>."
      }
     ],
     "shot": "sw-steps",
     "fields": [
      {
       "name": {
        "pt": "Os quatro valores",
        "en": "The four values",
        "es": "Los cuatro valores"
       },
       "type": {
        "pt": "sequência",
        "en": "sequence",
        "es": "secuencia"
       },
       "desc": {
        "pt": "<p>A sequência percorre os valores em ordem, em loop. Ao ligar, o primeiro step sai na hora; ao desligar, para imediatamente. Religar recomeça do primeiro.</p>",
        "en": "<p>The sequence goes through the values in order, in a loop. When you turn it on, the first step goes out right away; when you turn it off, it stops immediately. Turning it back on starts over from the first one.</p>",
        "es": "<p>La secuencia recorre los valores en orden, en loop. Al encenderla, el primer step sale al instante; al apagarla, se detiene de inmediato. Volver a encenderla empieza de nuevo desde el primero.</p>"
       }
      },
      {
       "name": {
        "pt": "MS × NO TEMPO",
        "en": "MS × IN TIME",
        "es": "MS × A TEMPO"
       },
       "type": {
        "pt": "ritmo",
        "en": "timing",
        "es": "ritmo"
       },
       "desc": {
        "pt": "<p>No <strong>MS</strong>, cada step tem o seu tempo (até 2 s) — dá para fazer ritmos irregulares.</p><p>No <strong>NO TEMPO</strong>, cada step recebe uma figura musical sobre a batida. A batida pode vir do <strong>Tap</strong> (bateu um tempo novo, a sequência acompanha) ou de um <strong>BPM fixo</strong> (20 a 300) — com BPM fixo este footswitch ignora o tap, o que permite ritmo fixo aqui enquanto outro pé bate o tempo do delay.</p>",
        "en": "<p>In <strong>MS</strong>, each step has its own time (up to 2 s) — so you can make irregular rhythms.</p><p>In <strong>IN TIME</strong>, each step gets a note value based on the beat. The beat can come from <strong>Tap</strong> (tap a new tempo and the sequence follows) or from a <strong>Fixed BPM</strong> (20 to 300) — with a fixed BPM this footswitch ignores the tap, so you can keep a fixed rhythm here while another footswitch taps the delay tempo.</p>",
        "es": "<p>En <strong>MS</strong>, cada step tiene su propio tiempo (hasta 2 s) — puedes hacer ritmos irregulares.</p><p>En <strong>A TEMPO</strong>, cada step recibe una figura musical sobre el pulso. El pulso puede venir del <strong>Tap</strong> (marcas un tempo nuevo y la secuencia lo sigue) o de un <strong>BPM fijo</strong> (20 a 300) — con BPM fijo este footswitch ignora el tap, lo que permite un ritmo fijo aquí mientras otro pie marca el tempo del delay.</p>"
       }
      },
      {
       "name": {
        "pt": "ON/OFF × MOMENTÂNEO",
        "en": "ON/OFF × MOMENTARY",
        "es": "ON/OFF × MOMENTÁNEO"
       },
       "type": {
        "pt": "acionamento",
        "en": "triggering",
        "es": "accionamiento"
       },
       "desc": {
        "pt": "<p><strong>ON/OFF</strong>: um toque liga, outro desliga, e a sequência continua com o pé fora. <strong>MOMENTÂNEO</strong>: roda só enquanto o footswitch está pisado; soltou, para e manda o OFF do efeito.</p>",
        "en": "<p><strong>ON/OFF</strong>: one press turns it on, another turns it off, and the sequence keeps running with your foot off. <strong>MOMENTARY</strong>: runs only while the footswitch is held down; let go and it stops and sends the effect's OFF.</p>",
        "es": "<p><strong>ON/OFF</strong>: un toque enciende, otro apaga, y la secuencia sigue con el pie afuera. <strong>MOMENTÁNEO</strong>: funciona solo mientras el footswitch está pisado; al soltarlo, se detiene y envía el OFF del efecto.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Como a RAMP, o STEPS só opera no modo LIVE (ou no HÍBRIDO). Trocar de preset também para a sequência.",
       "en": "Like RAMP, STEPS only runs in LIVE mode (or in HYBRID). Changing presets also stops the sequence.",
       "es": "Como RAMP, STEPS solo funciona en el modo LIVE (o en el HÍBRIDO). Cambiar de preset también detiene la secuencia."
      },
      {
       "pt": "O LED pisca no ritmo da sequência.",
       "en": "The LED blinks in time with the sequence.",
       "es": "El LED parpadea al ritmo de la secuencia."
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "STEPS",
      "en": "STEPS",
      "es": "STEPS"
     },
     "sub": {
      "pt": "sequência",
      "en": "sequence",
      "es": "secuencia"
     }
    },
    {
     "id": "sw-control",
     "title": {
      "pt": "CONTROL — seletor A/B",
      "en": "CONTROL — A/B selector",
      "es": "CONTROL — selector A/B"
     },
     "purpose": {
      "pt": "Um clique revezando dois destinos: quem entra recebe 127, quem sai recebe 0. Nunca ficam os dois ligados nem os dois desligados.",
      "en": "One click alternates between two targets: the one coming in gets 127, the one going out gets 0. They're never both on or both off.",
      "es": "Un clic alterna entre dos destinos: el que entra recibe 127, el que sale recibe 0. Nunca quedan los dos encendidos ni los dos apagados."
     },
     "howto": [
      {
       "pt": "Na aba <strong>FX 1</strong>, escolha o CC e a cor do LED do primeiro destino.",
       "en": "On the <strong>FX 1</strong> tab, choose the CC and the LED color for the first target.",
       "es": "En la pestaña <strong>FX 1</strong>, elige el CC y el color del LED del primer destino."
      },
      {
       "pt": "Na aba <strong>FX 2</strong>, faça o mesmo para o segundo.",
       "en": "On the <strong>FX 2</strong> tab, do the same for the second one.",
       "es": "En la pestaña <strong>FX 2</strong>, haz lo mismo para el segundo."
      },
      {
       "pt": "Em <strong>COMEÇA EM</strong>, escolha qual dos dois entra ativo quando o preset é chamado.",
       "en": "In <strong>STARTS ON</strong>, choose which of the two is active when the preset is called.",
       "es": "En <strong>EMPIEZA EN</strong>, elige cuál de los dos entra activo cuando se llama el preset."
      }
     ],
     "shot": "sw-control",
     "fields": [
      {
       "name": {
        "pt": "CONTROL ou STOMP de duas seções?",
        "en": "CONTROL or a two-section STOMP?",
        "es": "¿CONTROL o STOMP de dos secciones?"
       },
       "type": {
        "pt": "conceito",
        "en": "concept",
        "es": "concepto"
       },
       "desc": {
        "pt": "<p>Use CONTROL quando os dois efeitos são alternativas: dois amplificadores, dois canais, duas cabines. Use um STOMP de duas seções quando eles são independentes e podem estar ligados juntos.</p>",
        "en": "<p>Use CONTROL when the two effects are alternatives: two amps, two channels, two cabs. Use a two-section STOMP when they're independent and can be on at the same time.</p>",
        "es": "<p>Usa CONTROL cuando los dos efectos son alternativas: dos amplificadores, dos canales, dos gabinetes. Usa un STOMP de dos secciones cuando son independientes y pueden estar encendidos juntos.</p>"
       }
      },
      {
       "name": {
        "pt": "As cores e a tela",
        "en": "Colors and the screen",
        "es": "Los colores y la pantalla"
       },
       "type": {
        "pt": "visual",
        "en": "visual",
        "es": "visual"
       },
       "desc": {
        "pt": "<p>Cada destino tem a sua cor de LED e o seu ícone e cor de nome na tela. Como não existe “desligado”, o anel nunca apaga — ele troca de cor.</p>",
        "en": "<p>Each target has its own LED color, plus its own icon and name color on the screen. Since there's no “off”, the ring never goes dark — it changes color.</p>",
        "es": "<p>Cada destino tiene su propio color de LED y su propio ícono y color de nombre en la pantalla. Como no existe “apagado”, el anillo nunca se apaga — cambia de color.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Os valores são fixos (127 e 0). Para valores próprios, use o STOMP.",
       "en": "The values are fixed (127 and 0). For your own values, use STOMP.",
       "es": "Los valores son fijos (127 y 0). Para valores propios, usa el STOMP."
      },
      {
       "pt": "O 0 do destino que sai vai primeiro: assim os dois nunca ficam ligados ao mesmo tempo, nem por um instante.",
       "en": "The 0 for the outgoing target goes first: that way the two are never on at the same time, not even for an instant.",
       "es": "El 0 del destino que sale va primero: así los dos nunca quedan encendidos al mismo tiempo, ni por un instante."
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "CONTROL",
      "en": "CONTROL",
      "es": "CONTROL"
     },
     "sub": {
      "pt": "um ou outro",
      "en": "one or the other",
      "es": "uno u otro"
     }
    },
    {
     "id": "sw-increment",
     "title": {
      "pt": "INCREMENTO — sobe ou desce a cada pisada",
      "en": "INCREMENTO — goes up or down on each press",
      "es": "INCREMENTO — sube o baja con cada pisada"
     },
     "purpose": {
      "pt": "Cada pisada manda o próximo número de uma sequência: o valor de um CC, o número do CC ou o PC. Serve para avançar presets um a um, subir o volume em degraus ou percorrer as cenas de um aparelho — para cima ou para baixo.",
      "en": "Each press sends the next number in a sequence: a CC value, the CC number or the PC. Use it to step through presets one by one, raise the volume in steps or walk through a device's scenes — up or down.",
      "es": "Cada pisada envía el siguiente número de una secuencia: el valor de un CC, el número del CC o el PC. Sirve para avanzar presets uno a uno, subir el volumen por escalones o recorrer las escenas de un equipo — hacia arriba o hacia abajo."
     },
     "howto": [
      {
       "pt": "Escolha <strong>o que sobe</strong>: VALOR (um CC fixo, o valor sobe), Nº DO CC (o número do CC sobe, com um valor fixo) ou PC.",
       "en": "Choose <strong>what goes up</strong>: VALUE (a fixed CC, the value rises), CC NUMBER (the CC number rises, with a fixed value) or PC.",
       "es": "Elige <strong>qué sube</strong>: VALOR (un CC fijo, el valor sube), Nº DEL CC (el número del CC sube, con un valor fijo) o PC."
      },
      {
       "pt": "Em <strong>Sequência</strong>, ajuste o <strong>Início</strong> e o <strong>Passo</strong>: quanto muda por pisada. Um passo <strong>negativo</strong> (−1, −5…) faz a sequência descer até o 0.",
       "en": "In <strong>Sequence</strong>, set the <strong>Start</strong> and the <strong>Step</strong>: how much it changes per press. A <strong>negative</strong> step (−1, −5…) makes the sequence go down to 0.",
       "es": "En <strong>Secuencia</strong>, ajusta el <strong>Inicio</strong> y el <strong>Paso</strong>: cuánto cambia por pisada. Un paso <strong>negativo</strong> (−1, −5…) hace que la secuencia baje hasta el 0."
      },
      {
       "pt": "Em <strong>Até onde</strong>, escolha ATÉ 127 (e se ao chegar lá ele VOLTA AO INÍCIO ou PARA NO 127) ou N PISADAS (quantas pisadas até voltar ao início).",
       "en": "In <strong>How far</strong>, choose UP TO 127 (and whether on reaching it it goes BACK TO START or STOPS AT 127) or N PRESSES (how many presses before going back to the start).",
       "es": "En <strong>Hasta dónde</strong>, elige HASTA 127 (y si al llegar VUELVE AL INICIO o SE QUEDA EN 127) o N PISADAS (cuántas pisadas hasta volver al inicio)."
      },
      {
       "pt": "Confira a prévia: ela mostra cada número que vai sair, na ordem, com o atual aceso.",
       "en": "Check the preview: it shows every number that will be sent, in order, with the current one lit.",
       "es": "Revisa la vista previa: muestra cada número que va a salir, en orden, con el actual encendido."
      }
     ],
     "shot": "sw-increment",
     "fields": [
      {
       "name": {
        "pt": "LONG CLICK e RECLICK",
        "en": "LONG CLICK and RECLICK",
        "es": "LONG CLICK y RECLICK"
       },
       "type": {
        "pt": "gestos",
        "en": "gestures",
        "es": "gestos"
       },
       "desc": {
        "pt": "<p>O toque sempre sobe. Os outros dois gestos podem ganhar uma ação: <strong>VOLTAR AO INÍCIO</strong>, <strong>SOBE</strong>, <strong>DESCE</strong>, <strong>VAI AO FIM</strong> ou <strong>ZERA SEM ENVIAR</strong> (volta ao início em silêncio; a próxima pisada manda o início).</p><p>Com tudo em NENHUMA o número sai no momento em que você pisa. Com LONG CLICK configurado ele sai ao soltar o pé; com RECLICK, espera cerca de 0,35 s para saber se vem a segunda pisada.</p>",
        "en": "<p>A tap always goes up. The other two gestures can get an action: <strong>BACK TO START</strong>, <strong>UP</strong>, <strong>DOWN</strong>, <strong>GO TO END</strong> or <strong>RESET SILENTLY</strong> (goes back to the start without sending; the next press sends the start).</p><p>With everything on NONE the number goes out the moment you press. With LONG CLICK set it goes out when you lift your foot; with RECLICK it waits about 0.35 s to see whether a second press is coming.</p>",
        "es": "<p>El toque siempre sube. Los otros dos gestos pueden tener una acción: <strong>VOLVER AL INICIO</strong>, <strong>SUBE</strong>, <strong>BAJA</strong>, <strong>VA AL FINAL</strong> o <strong>REINICIA SIN ENVIAR</strong> (vuelve al inicio en silencio; la próxima pisada envía el inicio).</p><p>Con todo en NINGUNA el número sale en el momento en que pisas. Con LONG CLICK configurado sale al levantar el pie; con RECLICK espera unos 0,35 s para saber si viene la segunda pisada.</p>"
       }
      },
      {
       "name": {
        "pt": "DISPARA",
        "en": "FIRES",
        "es": "DISPARA"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p>Ligado (padrão), o número de início sai na chamada do preset e a primeira pisada já sobe. Desligado, nada sai na chamada e a primeira pisada manda o início. Trocar de preset sempre volta a sequência ao início.</p>",
        "en": "<p>On (default), the start number is sent when the preset is called and the first press already goes up. Off, nothing is sent on preset call and the first press sends the start. Changing preset always takes the sequence back to the start.</p>",
        "es": "<p>Activado (por defecto), el número de inicio sale al llamar el preset y la primera pisada ya sube. Desactivado, no sale nada al llamar y la primera pisada envía el inicio. Cambiar de preset siempre vuelve la secuencia al inicio.</p>"
       }
      },
      {
       "name": {
        "pt": "Modo do LED",
        "en": "LED mode",
        "es": "Modo del LED"
       },
       "type": {
        "pt": "visual",
        "en": "visual",
        "es": "visual"
       },
       "desc": {
        "pt": "<p>O botão do LED alterna três jeitos de mostrar onde você está na sequência: <strong>PROGRESSO</strong> (acende 1, 2 ou 3 pontos do anel), <strong>BRILHO</strong> (o anel fica mais forte conforme o número sobe) e <strong>DEGRADÊ</strong> (a cor vai da cor do INÍCIO até a cor do FIM).</p>",
        "en": "<p>The LED button cycles through three ways of showing where you are in the sequence: <strong>PROGRESS</strong> (lights 1, 2 or 3 points of the ring), <strong>BRIGHTNESS</strong> (the ring gets brighter as the number rises) and <strong>FADE</strong> (the color goes from the START color to the END color).</p>",
        "es": "<p>El botón del LED alterna tres maneras de mostrar dónde estás en la secuencia: <strong>PROGRESO</strong> (enciende 1, 2 o 3 puntos del anillo), <strong>BRILLO</strong> (el anillo se vuelve más fuerte a medida que sube el número) y <strong>DEGRADÉ</strong> (el color va del color de INICIO al color de FINAL).</p>"
       }
      },
      {
       "name": {
        "pt": "DIVIDIR — dois pés, o mesmo número",
        "en": "SHARE — two footswitches, the same number",
        "es": "DIVIDIR — dos pies, el mismo número"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p>Ligado, este footswitch parte do <strong>número atual</strong>, e não da própria contagem. É o que faz um par PC + e PC −: um sobe até o 14, e o outro, com passo −1, desce a partir do 14.</p>",
        "en": "<p>When on, this footswitch starts from the <strong>current number</strong>, not from its own count. It's what makes a PC + and PC − pair work: one goes up to 14, and the other, with step −1, goes down from 14.</p>",
        "es": "<p>Activado, este footswitch parte del <strong>número actual</strong>, y no de su propia cuenta. Es lo que hace un par PC + y PC −: uno sube hasta el 14, y el otro, con paso −1, baja a partir del 14.</p>"
       }
      },
      {
       "name": {
        "pt": "BANCOS — a controladora acompanha",
        "en": "BANKS — the controller follows",
        "es": "BANCOS — la controladora acompaña"
       },
       "type": {
        "pt": "opção, só em PC",
        "en": "option, PC only",
        "es": "opción, solo en PC"
       },
       "desc": {
        "pt": "<p>Quando o PC que sai é o de um preset da controladora no mesmo canal, ela vai para esse preset, em PRESET ou em LIVE, como estiver. Ideal para PC + e PC − nos footswitches externos.</p>",
        "en": "<p>When the PC being sent belongs to one of the controller's presets on the same channel, the controller goes to that preset, in PRESET or in LIVE, whichever it's in. Ideal for PC + and PC − on external footswitches.</p>",
        "es": "<p>Cuando el PC que sale es el de un preset de la controladora en el mismo canal, ella va a ese preset, en PRESET o en LIVE, según como esté. Ideal para PC + y PC − en los footswitches externos.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "No FS GLOBAL e nos footswitches externos nada sai na chamada de preset: a primeira pisada manda o início. Para voltar ao início a cada troca de preset, ligue VOLTAR AO INÍCIO AO TROCAR DE PRESET.",
       "en": "On GLOBAL FS and the external footswitches nothing is sent on preset call: the first press sends the start. To go back to the start on every preset change, turn on RETURN TO START ON PRESET CHANGE.",
       "es": "En el FS GLOBAL y en los footswitches externos no sale nada al llamar un preset: la primera pisada envía el inicio. Para volver al inicio en cada cambio de preset, activa VOLVER AL INICIO AL CAMBIAR DE PRESET."
      },
      {
       "pt": "No Modo Palco, tocar no ícone sobe o número, como uma pisada.",
       "en": "In Stage Mode, tapping the icon raises the number, like a press.",
       "es": "En el Modo Escenario, tocar el ícono sube el número, como una pisada."
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "INCREMENTO",
      "en": "INCREMENTO",
      "es": "INCREMENTO"
     },
     "sub": {
      "pt": "sobe a cada pisada",
      "en": "one up per press",
      "es": "sube con cada pisada"
     }
    },
    {
     "id": "sw-spring",
     "title": {
      "pt": "RETORNO — ação ao pisar, repouso ao soltar",
      "en": "RETORNO — action on press, rest on release",
      "es": "RETORNO — acción al pisar, reposo al soltar"
     },
     "purpose": {
      "pt": "Uma chave com mola: pisar manda o valor de AÇÃO e soltar devolve o valor de REPOUSO, num destino só (CC ou PC). Para um boost de solo enquanto o pé está em cima, um freeze, um kill switch.",
      "en": "A spring-loaded switch: pressing sends the ACTION value and releasing sends back the REST value, to a single target (CC or PC). For a solo boost while your foot is down, a freeze, a kill switch.",
      "es": "Una llave con resorte: pisar envía el valor de ACCIÓN y soltar devuelve el valor de REPOSO, a un solo destino (CC o PC). Para un boost de solo mientras el pie está encima, un freeze, un kill switch."
     },
     "howto": [
      {
       "pt": "Escolha o CC (ou troque para PC no botão <strong>COMANDO</strong>).",
       "en": "Choose the CC (or switch to PC with the <strong>COMMAND</strong> button).",
       "es": "Elige el CC (o cambia a PC con el botón <strong>COMANDO</strong>)."
      },
      {
       "pt": "Em <strong>Valores</strong>, ajuste o <strong>Repouso</strong> (sai ao soltar) e a <strong>Ação</strong> (sai ao pisar).",
       "en": "In <strong>Values</strong>, set <strong>Rest</strong> (sent on release) and <strong>Action</strong> (sent on press).",
       "es": "En <strong>Valores</strong>, ajusta el <strong>Reposo</strong> (sale al soltar) y la <strong>Acción</strong> (sale al pisar)."
      },
      {
       "pt": "Escolha a cor do LED: ele acende enquanto o pé está pisado.",
       "en": "Pick the LED color: it lights while your foot is down.",
       "es": "Elige el color del LED: se enciende mientras el pie está pisado."
      }
     ],
     "shot": "sw-spring",
     "fields": [
      {
       "name": {
        "pt": "RETORNO ou MOMENTARY?",
        "en": "RETORNO or MOMENTARY?",
        "es": "¿RETORNO o MOMENTARY?"
       },
       "type": {
        "pt": "conceito",
        "en": "concept",
        "es": "concepto"
       },
       "desc": {
        "pt": "<p>Os dois agem enquanto o pé está em cima. O RETORNO é o mais simples: um destino só, e ele mostra o pé pisado no LED e na tela. O MOMENTARY manda vários comandos de uma vez. O RETORNO também pode deixar o aparelho em repouso logo na chamada do preset (DISPARA).</p>",
        "en": "<p>Both act while your foot is down. RETORNO is the simpler one: a single target, and it shows the pressed foot on the LED and on the screen. MOMENTARY sends several commands at once. RETORNO can also put the device at rest right when the preset is called (FIRES).</p>",
        "es": "<p>Los dos actúan mientras el pie está encima. El RETORNO es el más simple: un solo destino, y muestra el pie pisado en el LED y en la pantalla. El MOMENTARY envía varios comandos a la vez. El RETORNO también puede dejar el equipo en reposo ya al llamar el preset (DISPARA).</p>"
       }
      },
      {
       "name": {
        "pt": "DISPARA e INVERTE",
        "en": "FIRES and INVERT",
        "es": "DISPARA e INVIERTE"
       },
       "type": {
        "pt": "opções",
        "en": "options",
        "es": "opciones"
       },
       "desc": {
        "pt": "<p><strong>DISPARA</strong> (ligado por padrão) manda o valor de REPOUSO na chamada do preset, para o aparelho começar no lugar certo. <strong>INVERTE</strong> faz o LED acender em repouso e apagar ao pisar.</p>",
        "en": "<p><strong>FIRES</strong> (on by default) sends the REST value when the preset is called, so the device starts in the right place. <strong>INVERT</strong> makes the LED light at rest and go off when you press.</p>",
        "es": "<p><strong>DISPARA</strong> (activado por defecto) envía el valor de REPOSO al llamar el preset, para que el equipo empiece en el lugar correcto. <strong>INVIERTE</strong> hace que el LED se encienda en reposo y se apague al pisar.</p>"
       }
      },
      {
       "name": {
        "pt": "Em PC",
        "en": "With PC",
        "es": "En PC"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>Com PC, Ação e Repouso são números de programa. OFF num dos dois pula aquela fase: por exemplo, trocar de som ao pisar e não fazer nada ao soltar.</p>",
        "en": "<p>With PC, Action and Rest are program numbers. OFF on either one skips that phase: for example, change sound on press and do nothing on release.</p>",
        "es": "<p>Con PC, Acción y Reposo son números de programa. OFF en uno de los dos omite esa fase: por ejemplo, cambiar de sonido al pisar y no hacer nada al soltar.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Trocar de preset com o pé ainda em cima manda o REPOUSO antes — o aparelho nunca fica preso na AÇÃO.",
       "en": "Changing preset with your foot still down sends the REST value first — the device never gets stuck on the ACTION.",
       "es": "Cambiar de preset con el pie todavía encima envía el REPOSO antes — el equipo nunca queda trabado en la ACCIÓN."
      },
      {
       "pt": "No Modo Palco, tocar no ícone não aciona o RETORNO: ele depende de pisar e soltar.",
       "en": "In Stage Mode, tapping the icon doesn't trigger RETORNO: it depends on pressing and releasing.",
       "es": "En el Modo Escenario, tocar el ícono no acciona el RETORNO: depende de pisar y soltar."
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "RETORNO",
      "en": "RETORNO",
      "es": "RETORNO"
     },
     "sub": {
      "pt": "volta ao soltar",
      "en": "returns on release",
      "es": "vuelve al soltar"
     }
    },
    {
     "id": "sw-wave",
     "title": {
      "pt": "ONDA — o CC se mexe sozinho",
      "en": "ONDA — the CC moves by itself",
      "es": "ONDA — el CC se mueve solo"
     },
     "purpose": {
      "pt": "Enquanto ligada, a onda manda o CC sozinha entre o MÍNIMO e o MÁXIMO, na forma escolhida — tremolo, filtro ou pan automático no tempo da música.",
      "en": "While it's on, the wave sends the CC by itself between MINIMUM and MAXIMUM, in the shape you choose — automatic tremolo, filter or pan in time with the music.",
      "es": "Mientras está encendida, la onda envía el CC sola entre el MÍNIMO y el MÁXIMO, en la forma elegida — trémolo, filtro o paneo automático al tempo de la música."
     },
     "howto": [
      {
       "pt": "Escolha o CC que a onda vai mexer.",
       "en": "Choose the CC the wave will move.",
       "es": "Elige el CC que la onda va a mover."
      },
      {
       "pt": "Toque numa <strong>Forma</strong>: Senoide, Triângulo, Quadrada, Serra ↑, Serra ↓, Aleatória, Suave ou Pulso.",
       "en": "Tap a <strong>Shape</strong>: Sine, Triangle, Square, Saw ↑, Saw ↓, Random, Smooth or Pulse.",
       "es": "Toca una <strong>Forma</strong>: Senoide, Triángulo, Cuadrada, Sierra ↑, Sierra ↓, Aleatoria, Suave o Pulso."
      },
      {
       "pt": "Ajuste o <strong>Mínimo</strong> e o <strong>Máximo</strong>.",
       "en": "Set the <strong>Minimum</strong> and <strong>Maximum</strong>.",
       "es": "Ajusta el <strong>Mínimo</strong> y el <strong>Máximo</strong>."
      },
      {
       "pt": "Em <strong>Velocidade</strong>, escolha NO TEMPO (o ciclo dura uma figura musical) ou MS (um tempo fixo).",
       "en": "In <strong>Speed</strong>, choose IN TIME (the cycle lasts a musical note value) or MS (a fixed time).",
       "es": "En <strong>Velocidad</strong>, elige A TEMPO (el ciclo dura una figura musical) o MS (un tiempo fijo)."
      }
     ],
     "shot": "sw-wave",
     "fields": [
      {
       "name": {
        "pt": "NO TEMPO",
        "en": "IN TIME",
        "es": "A TEMPO"
       },
       "type": {
        "pt": "velocidade",
        "en": "speed",
        "es": "velocidad"
       },
       "desc": {
        "pt": "<p>Um ciclo dura a figura escolhida — de 4 compassos a 1/16, com pontuadas e tercinas. A batida vem do <strong>Tap</strong> (o último TAP TEMPO batido na BFMiDi) ou de um <strong>BPM fixo</strong>. Com Tap, bater um tempo novo muda a velocidade da onda na hora, sem ela dar um pulo.</p>",
        "en": "<p>One cycle lasts the chosen note value — from 4 bars to 1/16, including dotted and triplet values. The beat comes from <strong>Tap</strong> (the last TAP TEMPO tapped on the BFMiDi) or from a <strong>Fixed BPM</strong>. With Tap, tapping a new tempo changes the wave speed right away, without a jump.</p>",
        "es": "<p>Un ciclo dura la figura elegida — de 4 compases a 1/16, con puntillos y tresillos. El pulso viene del <strong>Tap</strong> (el último TAP TEMPO marcado en la BFMiDi) o de un <strong>BPM fijo</strong>. Con Tap, marcar un tempo nuevo cambia la velocidad de la onda al instante, sin saltos.</p>"
       }
      },
      {
       "name": {
        "pt": "On/Off ou Momentâneo",
        "en": "On/Off or Momentary",
        "es": "On/Off o Momentáneo"
       },
       "type": {
        "pt": "acionamento",
        "en": "trigger",
        "es": "accionamiento"
       },
       "desc": {
        "pt": "<p><strong>On/Off</strong>: pisar liga a onda, pisar de novo para. <strong>Momentâneo</strong>: a onda só roda enquanto o pé está pisado.</p>",
        "en": "<p><strong>On/Off</strong>: pressing starts the wave, pressing again stops it. <strong>Momentary</strong>: the wave only runs while your foot is down.</p>",
        "es": "<p><strong>On/Off</strong>: pisar enciende la onda, pisar de nuevo la detiene. <strong>Momentáneo</strong>: la onda solo corre mientras el pie está pisado.</p>"
       }
      },
      {
       "name": {
        "pt": "DISPARA e MÍNIMO",
        "en": "FIRES and MINIMUM",
        "es": "DISPARA y MÍNIMO"
       },
       "type": {
        "pt": "opções",
        "en": "options",
        "es": "opciones"
       },
       "desc": {
        "pt": "<p><strong>DISPARA</strong> (desligado por padrão, só no On/Off) faz a onda já começar ao chamar o preset. <strong>MÍNIMO</strong> (ligado) manda o valor mínimo ao parar; desligado, o CC fica onde a onda parou.</p>",
        "en": "<p><strong>FIRES</strong> (off by default, On/Off only) starts the wave as soon as the preset is called. <strong>MINIMUM</strong> (on) sends the minimum value when it stops; off, the CC stays where the wave stopped.</p>",
        "es": "<p><strong>DISPARA</strong> (desactivado por defecto, solo en On/Off) hace que la onda empiece al llamar el preset. <strong>MÍNIMO</strong> (activado) envía el valor mínimo al detenerse; desactivado, el CC queda donde paró la onda.</p>"
       }
      },
      {
       "name": {
        "pt": "LED",
        "en": "LED",
        "es": "LED"
       },
       "type": {
        "pt": "visual",
        "en": "visual",
        "es": "visual"
       },
       "desc": {
        "pt": "<p>Enquanto a onda roda, o brilho do anel acompanha o valor que está saindo — dá para ver o ritmo no pé.</p>",
        "en": "<p>While the wave runs, the ring brightness follows the value being sent — you can see the rhythm at your feet.</p>",
        "es": "<p>Mientras la onda corre, el brillo del anillo sigue el valor que sale — se ve el ritmo en el pie.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "A onda continua rodando na tela de PRESET. Ela manda no máximo uma mensagem a cada 15 ms, e só quando o valor muda.",
       "en": "The wave keeps running on the PRESET screen. It sends at most one message every 15 ms, and only when the value changes.",
       "es": "La onda sigue corriendo en la pantalla de PRESET. Envía como máximo un mensaje cada 15 ms, y solo cuando cambia el valor."
      },
      {
       "pt": "No Modo Palco, tocar no ícone liga e desliga a onda (no On/Off).",
       "en": "In Stage Mode, tapping the icon starts and stops the wave (in On/Off).",
       "es": "En el Modo Escenario, tocar el ícono enciende y apaga la onda (en On/Off)."
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "ONDA",
      "en": "ONDA",
      "es": "ONDA"
     },
     "sub": {
      "pt": "oscila sozinha",
      "en": "moves by itself",
      "es": "oscila sola"
     }
    },
    {
     "id": "sw-mute",
     "title": {
      "pt": "MUTE — só em presets antigos",
      "en": "MUTE — only in older presets",
      "es": "MUTE — solo en presets antiguos"
     },
     "purpose": {
      "pt": "O MUTE não aparece mais na lista de modos. Um footswitch que já estava em MUTE continua assim — sem MIDI, sem LED e sem ícone na tela — até você escolher outro modo.",
      "en": "MUTE no longer appears in the list of modes. A footswitch that was already in MUTE stays that way — no MIDI, no LED and no icon on the screen — until you pick another mode.",
      "es": "El MUTE ya no aparece en la lista de modos. Un footswitch que ya estaba en MUTE sigue así — sin MIDI, sin LED y sin ícono en la pantalla — hasta que elijas otro modo."
     },
     "fields": [
      {
       "name": {
        "pt": "Como deixar um footswitch sem função",
        "en": "How to leave a footswitch with no function",
        "es": "Cómo dejar un footswitch sin función"
       },
       "type": {
        "pt": "uso",
        "en": "use",
        "es": "uso"
       },
       "desc": {
        "pt": "<p>Use qualquer modo com <strong>NENHUM</strong> na lista do comando (ou o <strong>CANAL em OFF</strong>, quando o campo CANAL aparece). O resultado é o mesmo do MUTE — o pé não manda nada e some da tela da controladora —, mas o footswitch fica pronto para ganhar uma função quando você quiser. É assim que os footswitches novos já vêm: STOMP sem canal.</p>",
        "en": "<p>Use any mode with <strong>NONE</strong> in the command list (or the <strong>CHANNEL set to OFF</strong>, when the CHANNEL field shows up). The result is the same as MUTE — the foot sends nothing and disappears from the controller's screen — but the footswitch is ready to get a function whenever you want. That's how new footswitches already come: STOMP with no channel.</p>",
        "es": "<p>Usa cualquier modo con <strong>NINGUNO</strong> en la lista del comando (o el <strong>CANAL en OFF</strong>, cuando aparece el campo CANAL). El resultado es el mismo del MUTE — el pie no envía nada y desaparece de la pantalla de la controladora —, pero el footswitch queda listo para tener una función cuando quieras. Así vienen los footswitches nuevos: STOMP sin canal.</p>"
       }
      }
     ],
     "group": {
      "pt": "Os modos",
      "en": "The modes",
      "es": "Los modos"
     },
     "nav": {
      "pt": "MUTE",
      "en": "MUTE",
      "es": "MUTE"
     }
    },
    {
     "id": "sw-display",
     "title": {
      "pt": "A aparência de cada footswitch",
      "en": "How each footswitch looks",
      "es": "La apariencia de cada footswitch"
     },
     "purpose": {
      "pt": "Ícone, sigla e cores do quadradinho que representa o footswitch na tela da controladora — ligado e desligado.",
      "en": "Icon, label and colors of the little tile that represents the footswitch on the controller's screen — on and off.",
      "es": "Ícono, sigla y colores del cuadrito que representa al footswitch en la pantalla de la controladora — encendido y apagado."
     },
     "howto": [
      {
       "pt": "No computador, use a terceira coluna; no celular, o disco <strong>DISPLAY</strong> do card do footswitch.",
       "en": "On a computer, use the third column; on a phone, the round <strong>DISPLAY</strong> button on the footswitch card.",
       "es": "En la computadora, usa la tercera columna; en el celular, el botón redondo <strong>DISPLAY</strong> de la tarjeta del footswitch."
      },
      {
       "pt": "Toque em <strong>PRÉVIA ON</strong> ou <strong>PRÉVIA OFF</strong> para escolher o ícone (ou a opção <strong>TEXTO</strong>).",
       "en": "Tap <strong>PREVIEW ON</strong> or <strong>PREVIEW OFF</strong> to choose the icon (or the <strong>TEXT</strong> option).",
       "es": "Toca <strong>VISTA ON</strong> o <strong>VISTA OFF</strong> para elegir el ícono (o la opción <strong>TEXTO</strong>)."
      },
      {
       "pt": "Ajuste <strong>FUNDO</strong> e <strong>BORDA</strong> (cada um com OFF e ON), a sigla e a cor do nome.",
       "en": "Adjust <strong>BACK</strong> and <strong>BORDER</strong> (each with OFF and ON), the label and the name color.",
       "es": "Ajusta <strong>FONDO</strong> y <strong>BORDE</strong> (cada uno con OFF y ON), la sigla y el color del nombre."
      }
     ],
     "shot": "live-display",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sw-dcard.is-on .bf-sw-dcard-tile",
       "label": {
        "pt": "prévia e ícone",
        "en": "preview and icon",
        "es": "vista previa e ícono"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sw-dname-font",
       "label": {
        "pt": "tamanho da fonte",
        "en": "font size",
        "es": "tamaño de la fuente"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sw-dcard.is-on .bf-sw-dcard-rows",
       "label": {
        "pt": "cores",
        "en": "colors",
        "es": "colores"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Ícone e sigla",
        "en": "Icon and label",
        "es": "Ícono y sigla"
       },
       "type": {
        "pt": "conteúdo",
        "en": "content",
        "es": "contenido"
       },
       "desc": {
        "pt": "<p>O ícone vem de uma biblioteca embutida (pedais, efeitos, símbolos) ou dos ícones que você enviou em <strong>CONFIGURAÇÕES › IMAGENS › ÍCONES</strong>. A sigla é o texto curto — “DRIVE”, “DLY”, “SOLO” —, com até 8 caracteres (6 por estado no SPIN, no SINGLE e no CONTROL).</p><p>Ícones coloridos (fotos de pedais) aparecem como são; os de traço levam a cor que você escolher.</p>",
        "en": "<p>The icon comes from a built-in library (pedals, effects, symbols) or from the icons you uploaded in <strong>SETTINGS › IMAGES › ICONS</strong>. The label is the short text — “DRIVE”, “DLY”, “SOLO” —, up to 8 characters (6 per state in SPIN, SINGLE and CONTROL).</p><p>Color icons (pedal photos) show as they are; line icons take the color you choose.</p>",
        "es": "<p>El ícono viene de una biblioteca integrada (pedales, efectos, símbolos) o de los íconos que subiste en <strong>CONFIGURACIÓN › IMÁGENES › ÍCONOS</strong>. La sigla es el texto corto — “DRIVE”, “DLY”, “SOLO” —, de hasta 8 caracteres (6 por estado en SPIN, SINGLE y CONTROL).</p><p>Los íconos a color (fotos de pedales) se ven tal cual; los de trazo toman el color que elijas.</p>"
       }
      },
      {
       "name": {
        "pt": "TAMANHO DA FONTE",
        "en": "FONT SIZE",
        "es": "TAMAÑO DE FUENTE"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p><strong>AUTO</strong> deixa a controladora escolher pelo espaço; ou fixe em 9, 12, 18 ou 24 pt. Se o texto não couber, a controladora desce um degrau por vez até caber. O tamanho é do footswitch inteiro, não de cada estado.</p>",
        "en": "<p><strong>AUTO</strong> lets the controller choose based on the available space; or set it to 9, 12, 18 or 24 pt. If the text doesn't fit, the controller steps down one size at a time until it does. The size applies to the whole footswitch, not to each state.</p>",
        "es": "<p><strong>AUTO</strong> deja que la controladora elija según el espacio; o fíjalo en 9, 12, 18 o 24 pt. Si el texto no cabe, la controladora baja un escalón a la vez hasta que quepa. El tamaño es del footswitch entero, no de cada estado.</p>"
       }
      },
      {
       "name": {
        "pt": "Cores OFF e ON",
        "en": "OFF and ON colors",
        "es": "Colores OFF y ON"
       },
       "type": {
        "pt": "cores",
        "en": "colors",
        "es": "colores"
       },
       "desc": {
        "pt": "<p>Fundo, borda e cor do nome, cada um com um valor para desligado e outro para ligado. Bem escolhidas, deixam o estado do efeito legível de longe.</p>",
        "en": "<p>Background, border and name color, each with one value for off and another for on. Well chosen, they make the effect's state readable from a distance.</p>",
        "es": "<p>Fondo, borde y color del nombre, cada uno con un valor para apagado y otro para encendido. Bien elegidos, hacen que el estado del efecto se lea de lejos.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Nos modos com abas (seções do STOMP e MACROS, FX 1/FX 2 do CONTROL, posições do SPIN, gestos do SINGLE), a aba escolhida no card do modo é a mesma aqui — cada seção tem o seu ícone e as suas cores.",
       "en": "In modes with tabs (STOMP and MACROS sections, CONTROL's FX 1/FX 2, SPIN positions, SINGLE gestures), the tab you pick on the mode card is the same one here — each section has its own icon and colors.",
       "es": "En los modos con pestañas (secciones del STOMP y MACROS, FX 1/FX 2 del CONTROL, posiciones del SPIN, gestos del SINGLE), la pestaña elegida en la tarjeta del modo es la misma aquí — cada sección tiene su propio ícono y sus propios colores."
      }
     ],
     "see": [
      "tela-posicionar",
      "cfg-imagens",
      "cfg-tela"
     ],
     "group": {
      "pt": "Na tela da controladora",
      "en": "On the controller screen",
      "es": "En la pantalla de la controladora"
     },
     "nav": {
      "pt": "Ícone e cores",
      "en": "Icon and colors",
      "es": "Ícono y colores"
     }
    }
   ]
  },
  {
   "id": "palco",
   "icon": "palco",
   "page": 4,
   "title": {
    "pt": "Modo Palco",
    "en": "Stage Mode",
    "es": "Modo Escenario"
   },
   "summary": {
    "pt": "O preset que está tocando em letra grande, os footswitches e o aparelho plugado, em tela cheia, para deixar o celular ou o tablet na estante.",
    "en": "The preset that's playing in big letters, the footswitches and the plugged-in device, in full screen, to leave your phone or tablet on the stand.",
    "es": "El preset que está sonando en letras grandes, los footswitches y el aparato conectado, en pantalla completa, para dejar el celular o la tablet en el atril."
   },
   "intro": {
    "pt": "<p>O <strong>MODO PALCO</strong> transforma o editor num painel para o show, com duas telas. O <strong>PALCO BFMIDI</strong> mostra a BFMiDi: o nome do preset em letra enorme, a imagem de fundo e os footswitches, que você pode ligar e desligar com o dedo. O <strong>PALCO ESPECIAL</strong> mostra o pedal plugado na controladora: a cadeia de efeitos e os knobs da GP-5, da GP-50, da TONEX ONE, da Nano Cortex, da Ampero II Stomp ou do rig do Kemper, editáveis ao vivo.</p><p>O Modo Palco existe nos <strong>aplicativos</strong> da BFMiDi (Android, iPhone/iPad, Mac e Windows) e no <strong>editor do site</strong>, inclusive instalado como ícone. O único lugar onde ele não aparece é o editor aberto pela própria controladora (<code>http://192.168.4.1</code> ou <code>http://bfmidi.local</code>). No site, o palco fala com o pedal pelo <strong>cabo USB</strong> (Chrome ou Edge no computador); sem cabo, abre no modo offline.</p><p>As configurações do palco (cores, letra, imagens) ficam só no aparelho onde você abriu: nada disso vai para a controladora.</p><p>As músicas, as partes e as cifras do show ficam no <a href=\"#setlist\">Modo Setlist</a>, que tem capítulo próprio.</p>",
    "en": "<p><strong>STAGE MODE</strong> turns the editor into a panel for the show, with two screens. The <strong>BFMIDI STAGE</strong> shows the BFMiDi: the preset name in huge letters, the background image and the footswitches, which you can turn on and off with your finger. The <strong>SPECIAL STAGE</strong> shows the pedal plugged into the controller: the effect chain and the knobs of the GP-5, the GP-50, the TONEX ONE, the Nano Cortex, the Ampero II Stomp or the Kemper rig, editable live.</p><p>Stage Mode exists in the BFMiDi <strong>apps</strong> (Android, iPhone/iPad, Mac and Windows) and in the <strong>website editor</strong>, installed as an icon or not. The only place it does not appear is the editor opened from the controller itself (<code>http://192.168.4.1</code> or <code>http://bfmidi.local</code>). On the website, the stage talks to the pedal over the <strong>USB cable</strong> (Chrome or Edge on a computer); without the cable, it opens in offline mode.</p><p>The stage settings (colors, font, images) stay only on the device where you opened it: none of it goes to the controller.</p><p>The songs, parts and chords of the show live in <a href=\"#setlist\">Setlist Mode</a>, which has its own chapter.</p>",
    "es": "<p>El <strong>MODO ESCENARIO</strong> convierte el editor en un panel para el show, con dos pantallas. El <strong>ESCENARIO BFMIDI</strong> muestra la BFMiDi: el nombre del preset en letras enormes, la imagen de fondo y los footswitches, que puedes encender y apagar con el dedo. El <strong>ESCENARIO ESPECIAL</strong> muestra el pedal conectado a la controladora: la cadena de efectos y los knobs de la GP-5, la GP-50, la TONEX ONE, la Nano Cortex, la Ampero II Stomp o el rig del Kemper, editables en vivo.</p><p>El Modo Escenario existe en las <strong>apps</strong> de la BFMiDi (Android, iPhone/iPad, Mac y Windows) y en el <strong>editor del sitio web</strong>, también instalado como icono. El único lugar donde no aparece es el editor abierto desde la propia controladora (<code>http://192.168.4.1</code> o <code>http://bfmidi.local</code>). En el sitio, el escenario habla con el pedal por el <strong>cable USB</strong> (Chrome o Edge en la computadora); sin cable, abre en modo offline.</p><p>La configuración del escenario (colores, letra, imágenes) queda solo en el aparato donde lo abriste: nada de esto va a la controladora.</p><p>Las canciones, las partes y los acordes del show están en el <a href=\"#setlist\">Modo Setlist</a>, que tiene su propio capítulo.</p>"
   },
   "cards": [
    {
     "id": "palco-abrir",
     "title": {
      "pt": "Abrir o Modo Palco e o PALCO BFMIDI",
      "en": "Opening Stage Mode and the BFMIDI STAGE",
      "es": "Abrir el Modo Escenario y el ESCENARIO BFMIDI"
     },
     "purpose": {
      "pt": "O PALCO BFMIDI é o painel genérico: o preset da BFMiDi em letra grande, a imagem do preset e os ícones dos footswitches — iguais aos da tela da controladora.",
      "en": "The BFMIDI STAGE is the general-purpose panel: the BFMiDi preset in big letters, the preset image and the footswitch icons — the same ones shown on the controller's screen.",
      "es": "El ESCENARIO BFMIDI es el panel general: el preset de la BFMiDi en letras grandes, la imagen del preset y los íconos de los footswitches — iguales a los de la pantalla de la controladora."
     },
     "howto": [
      {
       "pt": "Na tela PRESET, toque em <strong>MODO PALCO</strong>, um dos dois botões grandes do card PRINCIPAL.",
       "en": "On the PRESET screen, tap <strong>STAGE MODE</strong>, one of the two big buttons on the MAIN card.",
       "es": "En la pantalla PRESET, toca <strong>MODO ESCENARIO</strong>, uno de los dos botones grandes de la tarjeta PRINCIPAL."
      },
      {
       "pt": "O palco ocupa a tela inteira; no celular, fica deitado. Para ele abrir no PALCO ESPECIAL ou no último usado, e para o app já iniciar no palco, vá em <strong>CONFIGURAÇÕES › EDITOR › GERAL</strong>, card <strong>TELA ESTENDIDA</strong> (é o nome que o app dá ao palco e ao setlist juntos).",
       "en": "The stage fills the whole screen; on a phone, in landscape. To make it open on the SPECIAL STAGE or the last one used, and to have the app start on the stage, go to <strong>SETTINGS › EDITOR › GENERAL</strong>, <strong>EXTENDED SCREEN</strong> card (that is the name the app gives the stage and the setlist together).",
       "es": "El escenario ocupa toda la pantalla; en el celular, en horizontal. Para que abra en el ESCENARIO ESPECIAL o en el último usado, y para que la app ya inicie en el escenario, ve a <strong>CONFIGURACIÓN › EDITOR › GENERAL</strong>, tarjeta <strong>PANTALLA EXTENDIDA</strong> (es el nombre que la app da al escenario y al setlist juntos)."
      },
      {
       "pt": "Toque num ícone de footswitch para ligar ou desligar o efeito; toque num preset da fileira de baixo para trocar de música.",
       "en": "Tap a footswitch icon to turn the effect on or off; tap a preset in the bottom row to switch songs.",
       "es": "Toca un ícono de footswitch para encender o apagar el efecto; toca un preset de la fila de abajo para cambiar de canción."
      }
     ],
     "shot": "stage-1",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-stage-name-big",
       "label": {
        "pt": "nome do preset",
        "en": "preset name",
        "es": "nombre del preset"
       }
      },
      {
       "n": 2,
       "sel": ".bf-stage-img",
       "label": {
        "pt": "imagem",
        "en": "image",
        "es": "imagen"
       }
      },
      {
       "n": 3,
       "sel": ".bf-stage-sws",
       "label": {
        "pt": "footswitches",
        "en": "footswitches",
        "es": "footswitches"
       }
      },
      {
       "n": 4,
       "sel": ".bf-stage-fsw",
       "label": {
        "pt": "presets do banco",
        "en": "bank presets",
        "es": "presets del banco"
       }
      },
      {
       "n": 5,
       "sel": ".bf-stage-handle",
       "at": "c",
       "label": {
        "pt": "barra de controles",
        "en": "control bar",
        "es": "barra de controles"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O letreiro",
        "en": "The marquee",
        "es": "El letrero"
       },
       "type": {
        "pt": "nome do preset",
        "en": "preset name",
        "es": "nombre del preset"
       },
       "desc": {
        "pt": "<p>O nome do preset no maior tamanho que cabe, em até duas linhas. Em cima, o banco e o preset (<strong>A1</strong>) e se a controladora está em <strong>MODO PRESET</strong> ou <strong>MODO LIVE</strong>; embaixo, o aparelho do Modo Amigável.</p>",
        "en": "<p>The preset name at the largest size that fits, on up to two lines. Above it, the bank and preset (<strong>A1</strong>) and whether the controller is in <strong>PRESET MODE</strong> or <strong>LIVE MODE</strong>; below it, the Friendly Mode device.</p>",
        "es": "<p>El nombre del preset en el mayor tamaño que cabe, en hasta dos líneas. Arriba, el banco y el preset (<strong>A1</strong>) y si la controladora está en <strong>MODO PRESET</strong> o <strong>MODO LIVE</strong>; abajo, el aparato del Modo Amigable.</p>"
       }
      },
      {
       "name": {
        "pt": "A imagem",
        "en": "The image",
        "es": "La imagen"
       },
       "type": {
        "pt": "fundo",
        "en": "background",
        "es": "fondo"
       },
       "desc": {
        "pt": "<p>Por padrão é o <strong>mesmo fundo da tela PRESET da controladora</strong> naquele preset — mesmo com o pedal em LIVE. Desligando <strong>Imagem sempre do PRESET</strong>, em LIVE aparece o fundo da tela LIVE. Nos aplicativos você também pode usar a galeria do app ou uma foto sua — veja <strong>As imagens do palco</strong>.</p>",
        "en": "<p>By default it's the <strong>same background as the controller's PRESET screen</strong> for that preset — even with the pedal in LIVE. Turning off <strong>Always the PRESET image</strong> shows the LIVE screen background while in LIVE. In the apps you can also use the app gallery or one of your own photos — see <strong>Stage images</strong>.</p>",
        "es": "<p>Por defecto es el <strong>mismo fondo de la pantalla PRESET de la controladora</strong> en ese preset — incluso con el pedal en LIVE. Al desactivar <strong>Imagen siempre del PRESET</strong>, en LIVE aparece el fondo de la pantalla LIVE. En las apps también puedes usar la galería de la app o una foto tuya — mira <strong>Las imágenes del escenario</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Os footswitches",
        "en": "The footswitches",
        "es": "Los footswitches"
       },
       "type": {
        "pt": "ícones",
        "en": "icons",
        "es": "íconos"
       },
       "desc": {
        "pt": "<p>Os mesmos ícones da tela do pedal, com o número e uma barrinha na cor do LED. Footswitches sem canal MIDI ficam em branco, como na controladora.</p><p><strong>Tocar no ícone</strong> faz o mesmo que um toque no pé: liga ou desliga o efeito e manda o MIDI. Vale para STOMP, MACROS, CONTROL, INCREMENTO (sobe o número), ONDA (no On/Off) e STEPS (este no LIVE ou no HÍBRIDO); nos outros aparece o aviso “Este modo não liga/desliga”.</p><p><strong>Segurar o ícone</strong> abre as configurações MIDI daquele footswitch ao lado do palco — veja o card seguinte.</p>",
        "en": "<p>The same icons as on the pedal screen, with the number and a small bar in the LED color. Footswitches with no MIDI channel stay blank, just like on the controller.</p><p><strong>Tapping the icon</strong> does the same as a tap with your foot: it turns the effect on or off and sends the MIDI. This works for STOMP, MACROS, CONTROL, INCREMENTO (raises the number), ONDA (in On/Off) and STEPS (the last one only in LIVE); in the other modes you'll see the message “This mode has no on/off”.</p><p><strong>Holding the icon</strong> opens that footswitch's MIDI settings next to the stage — see the next card.</p>",
        "es": "<p>Los mismos íconos de la pantalla del pedal, con el número y una barrita en el color del LED. Los footswitches sin canal MIDI quedan en blanco, como en la controladora.</p><p><strong>Tocar el ícono</strong> hace lo mismo que un toque con el pie: enciende o apaga el efecto y envía el MIDI. Vale para STOMP, MACROS, CONTROL, INCREMENTO (sube el número), ONDA (en On/Off) y STEPS (este en LIVE o en el HÍBRIDO); en los demás aparece el aviso “Este modo no enciende/apaga”.</p><p><strong>Mantener el ícono</strong> abre la configuración MIDI de ese footswitch al lado del escenario — mira la tarjeta siguiente.</p>"
       }
      },
      {
       "name": {
        "pt": "Presets do banco",
        "en": "Bank presets",
        "es": "Presets del banco"
       },
       "type": {
        "pt": "fileira",
        "en": "row",
        "es": "fila"
       },
       "desc": {
        "pt": "<p>Os seis presets do banco atual, com número e nome. Tocar chama o preset na controladora, exatamente como pisar no footswitch dele.</p>",
        "en": "<p>The six presets of the current bank, with number and name. Tapping one calls that preset on the controller, exactly like stepping on its footswitch.</p>",
        "es": "<p>Los seis presets del banco actual, con número y nombre. Tocar uno llama ese preset en la controladora, exactamente como pisar su footswitch.</p>"
       }
      },
      {
       "name": {
        "pt": "A alcinha do topo e os botões do canto",
        "en": "The top handle and the corner buttons",
        "es": "La lengüeta superior y los botones de la esquina"
       },
       "type": {
        "pt": "barra escondida",
        "en": "hidden bar",
        "es": "barra oculta"
       },
       "desc": {
        "pt": "<p>A barra de controles fica escondida para não roubar espaço. Toque na alcinha do topo — ou em qualquer área vazia da tela — para mostrá-la. Ela some sozinha depois de alguns segundos. No canto direito ficam três botões redondos, sem precisar abrir a barra: <strong>PALCO ↔ SETLIST</strong> (troca entre o palco e a tela do setlist), a <strong>engrenagem</strong> (as configurações do palco) e <strong>VOLTAR AO APLICATIVO</strong> (fecha o palco). Eles aparecem nos dois palcos e no setlist, e somem com a barra aberta e com a trava de toque fechada.</p>",
        "en": "<p>The control bar stays hidden so it doesn't take up space. Tap the handle at the top — or any empty area of the screen — to show it. It hides again on its own after a few seconds. In the right corner there are three round buttons, no need to open the bar: <strong>STAGE ↔ SETLIST</strong> (switches between the stage and the setlist screen), the <strong>gear</strong> (the stage settings) and <strong>BACK TO THE APP</strong> (closes the stage). They show on both stages and on the setlist, and hide while the bar is open and while the touch lock is closed.</p>",
        "es": "<p>La barra de controles queda oculta para no robar espacio. Toca la lengüeta de arriba — o cualquier área vacía de la pantalla — para mostrarla. Se oculta sola después de unos segundos. En la esquina derecha hay tres botones redondos, sin necesidad de abrir la barra: <strong>ESCENARIO ↔ SETLIST</strong> (cambia entre el escenario y la pantalla del setlist), el <strong>engranaje</strong> (la configuración del escenario) y <strong>VOLVER A LA APP</strong> (cierra el escenario). Aparecen en los dos escenarios y en el setlist, y se ocultan con la barra abierta y con el bloqueo táctil cerrado.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Ligar e desligar footswitches pelo palco exige a controladora atualizada. Com firmware antigo o ícone avisa “Atualize a controladora para usar”.",
       "en": "Turning footswitches on and off from the stage requires an up-to-date controller. With older firmware the icon shows “Update the controller to use this”.",
       "es": "Encender y apagar footswitches desde el escenario requiere la controladora actualizada. Con firmware antiguo el ícono avisa “Actualice la controladora para usarlo”."
      },
      {
       "pt": "Sem pedal conectado o palco mostra a marca <strong>OFFLINE</strong>; a conexão na barra de cima vira um botão que abre a janela de conexão.",
       "en": "With no pedal connected, the stage shows the <strong>OFFLINE</strong> tag; the connection item in the top bar becomes a button that opens the connection window.",
       "es": "Sin pedal conectado, el escenario muestra la etiqueta <strong>OFFLINE</strong>; la conexión en la barra de arriba se convierte en un botón que abre la ventana de conexión."
      }
     ],
     "see": [
      "cfg-editor",
      "palco-2",
      "palco-setlist"
     ],
     "group": {
      "pt": "O palco",
      "en": "The stage",
      "es": "El escenario"
     },
     "nav": {
      "pt": "Abrir e PALCO BFMIDI",
      "en": "Opening it",
      "es": "Abrir y ESCENARIO BFMIDI"
     },
     "words": "modo palco stage mode"
    },
    {
     "id": "palco-swedit",
     "title": {
      "pt": "Editar um footswitch sem sair do palco",
      "en": "Editing a footswitch without leaving the stage",
      "es": "Editar un footswitch sin salir del escenario"
     },
     "purpose": {
      "pt": "Segure o ícone de um footswitch e as configurações MIDI dele abrem num painel ao lado do palco — o mesmo card do modo LIVE do editor. O palco fica reduzido ao lado, e continua funcionando.",
      "en": "Hold a footswitch icon and its MIDI settings open in a panel next to the stage — the same card as the editor's LIVE mode. The stage shrinks beside it and keeps working.",
      "es": "Mantén el ícono de un footswitch y su configuración MIDI se abre en un panel al lado del escenario — la misma tarjeta del modo LIVE del editor. El escenario queda reducido al lado y sigue funcionando."
     },
     "howto": [
      {
       "pt": "No PALCO BFMIDI, segure o dedo num ícone de footswitch até a barrinha branca encher. No computador, o botão direito do mouse faz o mesmo.",
       "en": "On the BFMIDI STAGE, hold your finger on a footswitch icon until the white bar fills. On a computer, the right mouse button does the same.",
       "es": "En el ESCENARIO BFMIDI, mantén el dedo en un ícono de footswitch hasta que la barrita blanca se llene. En la computadora, el botón derecho del mouse hace lo mismo."
      },
      {
       "pt": "Mude o modo, o canal, o CC ou a aparência (CONFIG e DISPLAY) como no editor.",
       "en": "Change the mode, channel, CC or appearance (CONFIG and DISPLAY) just like in the editor.",
       "es": "Cambia el modo, el canal, el CC o la apariencia (CONFIG y DISPLAY) como en el editor."
      },
      {
       "pt": "Para editar outro footswitch, segure o ícone dele. Para fechar, toque no X ou aperte ESC.",
       "en": "To edit another footswitch, hold its icon. To close, tap the X or press ESC.",
       "es": "Para editar otro footswitch, mantén su ícono. Para cerrar, toca la X o pulsa ESC."
      }
     ],
     "shot": "stage-swedit",
     "fields": [
      {
       "name": {
        "pt": "Salvar",
        "en": "Saving",
        "es": "Guardar"
       },
       "type": {
        "pt": "gravação",
        "en": "saving",
        "es": "guardado"
       },
       "desc": {
        "pt": "<p>Com o <strong>salvamento automático</strong> ligado (padrão), cada mudança é gravada no preset sozinha, como no editor. Sem ele, o card mostra EDITADO, NÃO SALVO e o botão <strong>SALVAR</strong>.</p>",
        "en": "<p>With <strong>auto-save</strong> on (default), every change is saved to the preset by itself, as in the editor. Without it, the card shows EDITED, NOT SAVED and the <strong>SAVE</strong> button.</p>",
        "es": "<p>Con el <strong>guardado automático</strong> activado (por defecto), cada cambio se graba en el preset solo, como en el editor. Sin él, la tarjeta muestra EDITADO, SIN GUARDAR y el botón <strong>GUARDAR</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "O palco continua tocável",
        "en": "The stage stays usable",
        "es": "El escenario sigue utilizable"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Com o painel aberto, tocar num ícone ainda liga e desliga o efeito — dá para ouvir a mudança na hora. O footswitch que está sendo editado ganha um contorno.</p>",
        "en": "<p>With the panel open, tapping an icon still turns the effect on and off — you can hear the change right away. The footswitch being edited gets an outline.</p>",
        "es": "<p>Con el panel abierto, tocar un ícono todavía enciende y apaga el efecto — se oye el cambio al instante. El footswitch que se está editando tiene un contorno.</p>"
       }
      },
      {
       "name": {
        "pt": "Segurar o ícone (opção)",
        "en": "Hold the icon (option)",
        "es": "Mantener el ícono (opción)"
       },
       "type": {
        "pt": "configuração",
        "en": "setting",
        "es": "configuración"
       },
       "desc": {
        "pt": "<p>Em CONFIGURAÇÕES do palco › AJUSTES › Acionar com, <strong>Segurar o ícone</strong> vem em EDITAR O FOOTSWITCH. Com os footswitches acionados por SEGURAR, o segurar já é do footswitch e esta opção fica apagada.</p>",
        "en": "<p>In the stage SETTINGS › SETTINGS › Trigger by, <strong>Hold the icon</strong> is set to EDIT THE FOOTSWITCH. With the footswitches triggered by HOLD, holding already belongs to the footswitch and this option is greyed out.</p>",
        "es": "<p>En CONFIGURACIÓN del escenario › AJUSTES › Activar con, <strong>Mantener el ícono</strong> viene en EDITAR EL FOOTSWITCH. Con los footswitches activados por MANTENER, mantener ya es del footswitch y esta opción queda apagada.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "No PALCO ESPECIAL do Kemper os blocos são os do rig, não os footswitches: lá, segurar um bloco liga ou desliga o efeito.",
       "en": "On the Kemper SPECIAL STAGE the blocks are the rig's, not the footswitches: there, holding a block turns the effect on or off.",
       "es": "En el ESCENARIO ESPECIAL del Kemper los bloques son los del rig, no los footswitches: allí, mantener un bloque enciende o apaga el efecto."
      }
     ],
     "group": {
      "pt": "O palco",
      "en": "The stage",
      "es": "El escenario"
     },
     "nav": {
      "pt": "Editar sem sair do palco",
      "en": "Editing from the stage",
      "es": "Editar desde el escenario"
     }
    },
    {
     "id": "palco-barra",
     "title": {
      "pt": "A barra de controles",
      "en": "The control bar",
      "es": "La barra de controles"
     },
     "purpose": {
      "pt": "Sair, trocar de tela, ver o preset, abrir as configurações e acompanhar a conexão e o BPM.",
      "en": "Exit, switch screens, see the preset, open the settings and keep an eye on the connection and the BPM.",
      "es": "Salir, cambiar de pantalla, ver el preset, abrir los ajustes y seguir la conexión y el BPM."
     },
     "shot": "stage-1-barra",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-stage-top .bf-stage-pill:first-child",
       "at": "c",
       "label": {
        "pt": "SAIR",
        "en": "EXIT",
        "es": "SALIR"
       }
      },
      {
       "n": 2,
       "sel": ".bf-stage-vseg",
       "at": "c",
       "label": {
        "pt": "trocar de tela",
        "en": "switch screens",
        "es": "cambiar de pantalla"
       }
      },
      {
       "n": 3,
       "sel": ".bf-stage-pill.is-tag",
       "at": "c",
       "label": {
        "pt": "preset",
        "en": "preset",
        "es": "preset"
       }
      },
      {
       "n": 4,
       "sel": ".bf-stage-top button[aria-haspopup='dialog']",
       "at": "c",
       "label": {
        "pt": "configurações",
        "en": "settings",
        "es": "ajustes"
       }
      },
      {
       "n": 5,
       "sel": ".bf-stage-status",
       "at": "c",
       "label": {
        "pt": "conexão e BPM",
        "en": "connection and BPM",
        "es": "conexión y BPM"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "SAIR",
        "en": "EXIT",
        "es": "SALIR"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Fecha o palco e volta ao editor. O ESC do teclado faz o mesmo.</p>",
        "en": "<p>Closes the stage and goes back to the editor. The ESC key on the keyboard does the same.</p>",
        "es": "<p>Cierra el escenario y vuelve al editor. La tecla ESC del teclado hace lo mismo.</p>"
       }
      },
      {
       "name": {
        "pt": "PALCO BFMIDI · PALCO ESPECIAL · SETLIST",
        "en": "BFMIDI STAGE · SPECIAL STAGE · SETLIST",
        "es": "ESCENARIO BFMIDI · ESCENARIO ESPECIAL · SETLIST"
       },
       "type": {
        "pt": "seletor",
        "en": "selector",
        "es": "selector"
       },
       "desc": {
        "pt": "<p>Três posições, e a tela atual fica acesa. O PALCO ESPECIAL só abre com um aparelho compatível no Modo Amigável; sem ele, tocar mostra o motivo. SETLIST vai para a tela do <a href=\"#setlist\">Modo Setlist</a>.</p>",
        "en": "<p>Three positions, and the current screen is lit. The SPECIAL STAGE only opens with a compatible device in Friendly Mode; without one, tapping shows the reason. SETLIST goes to the <a href=\"#setlist\">Setlist Mode</a> screen.</p>",
        "es": "<p>Tres posiciones, y la pantalla actual queda encendida. El ESCENARIO ESPECIAL solo abre con un aparato compatible en el Modo Amigable; sin él, tocar muestra el motivo. SETLIST va a la pantalla del <a href=\"#setlist\">Modo Setlist</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "PRESET A1",
        "en": "PRESET A1",
        "es": "PRESET A1"
       },
       "type": {
        "pt": "informação",
        "en": "info",
        "es": "información"
       },
       "desc": {
        "pt": "<p>O banco e o preset que estão tocando na controladora.</p>",
        "en": "<p>The bank and preset currently playing on the controller.</p>",
        "es": "<p>El banco y el preset que están sonando en la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "CONFIGURAÇÕES",
        "en": "SETTINGS",
        "es": "AJUSTES"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Abre as configurações do palco, num painel lateral com sete abas. A engrenagem do canto direito do palco faz o mesmo sem abrir a barra, ao lado dos botões PALCO ↔ SETLIST e VOLTAR AO APLICATIVO. Veja os cards seguintes.</p>",
        "en": "<p>Opens the stage settings, in a side panel with seven tabs. The gear in the right corner of the stage does the same without opening the bar, next to the STAGE ↔ SETLIST and BACK TO THE APP buttons. See the following cards.</p>",
        "es": "<p>Abre la configuración del escenario, en un panel lateral con siete pestañas. El engranaje de la esquina derecha del escenario hace lo mismo sin abrir la barra, junto a los botones ESCENARIO ↔ SETLIST y VOLVER A LA APP. Mira las tarjetas siguientes.</p>"
       }
      },
      {
       "name": {
        "pt": "Perfil e setlist",
        "en": "Profile and setlist",
        "es": "Perfil y setlist"
       },
       "type": {
        "pt": "quando existem",
        "en": "when they exist",
        "es": "cuando existen"
       },
       "desc": {
        "pt": "<p>Com dois perfis ou mais, uma pílula mostra o nome do perfil, e tocar passa para o próximo. Com um setlist carregado, outra pílula mostra a parte atual, e tocar volta para ele.</p>",
        "en": "<p>With two or more profiles, a pill shows the profile name, and tapping moves to the next one. With a setlist loaded, another pill shows the current part, and tapping goes back to it.</p>",
        "es": "<p>Con dos perfiles o más, una píldora muestra el nombre del perfil, y tocarla pasa al siguiente. Con un setlist cargado, otra píldora muestra la parte actual, y tocarla vuelve a él.</p>"
       }
      },
      {
       "name": {
        "pt": "Conexão, BPM e relógio",
        "en": "Connection, BPM and clock",
        "es": "Conexión, BPM y reloj"
       },
       "type": {
        "pt": "status",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p>Como você está conectado (STA, AP ou USB), o BPM do último TAP TEMPO batido na BFMiDi e, se você ligar, o relógio. Sem pedal, a conexão vira o botão <strong>OFFLINE</strong>.</p>",
        "en": "<p>How you're connected (STA, AP or USB), the BPM of the last TAP TEMPO tapped on the BFMiDi and, if you turn it on, the clock. With no pedal, the connection turns into the <strong>OFFLINE</strong> button.</p>",
        "es": "<p>Cómo estás conectado (STA, AP o USB), el BPM del último TAP TEMPO marcado en la BFMiDi y, si lo activas, el reloj. Sin pedal, la conexión se convierte en el botón <strong>OFFLINE</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "No PALCO ESPECIAL",
        "en": "On the SPECIAL STAGE",
        "es": "En el ESCENARIO ESPECIAL"
       },
       "type": {
        "pt": "extras",
        "en": "extras",
        "es": "extras"
       },
       "desc": {
        "pt": "<p>Aparecem também o seletor do aparelho (<strong>GP-5</strong> ou <strong>GP-50</strong>, <strong>TONEX</strong>, <strong>NANO CORTEX</strong>, <strong>AMPERO</strong>, <strong>KEMPER</strong>) e o botão <strong>EDITOR</strong>, que abre o editor de preset completo por cima do palco.</p>",
        "en": "<p>You'll also see the device selector (<strong>GP-5</strong> or <strong>GP-50</strong>, <strong>TONEX</strong>, <strong>NANO CORTEX</strong>, <strong>AMPERO</strong>, <strong>KEMPER</strong>) and the <strong>EDITOR</strong> button, which opens the full preset editor on top of the stage.</p>",
        "es": "<p>También aparecen el selector de aparato (<strong>GP-5</strong> o <strong>GP-50</strong>, <strong>TONEX</strong>, <strong>NANO CORTEX</strong>, <strong>AMPERO</strong>, <strong>KEMPER</strong>) y el botón <strong>EDITOR</strong>, que abre el editor de preset completo encima del escenario.</p>"
       }
      }
     ],
     "group": {
      "pt": "O palco",
      "en": "The stage",
      "es": "El escenario"
     }
    },
    {
     "id": "palco-celular",
     "title": {
      "pt": "No celular e no tablet",
      "en": "On phones and tablets",
      "es": "En el celular y la tablet"
     },
     "purpose": {
      "pt": "No celular o palco ocupa a tela inteira e fica deitado, mesmo com a rotação automática desligada.",
      "en": "On a phone the stage fills the whole screen in landscape, even with auto-rotate turned off.",
      "es": "En el celular el escenario ocupa toda la pantalla y queda en horizontal, incluso con la rotación automática desactivada."
     },
     "shot": "stage-land",
     "fields": [
      {
       "name": {
        "pt": "Tela cheia",
        "en": "Full screen",
        "es": "Pantalla completa"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Nos aplicativos de Android, iPhone e iPad o palco ocupa a tela inteira e fica deitado. No Android, deslizar da borda mostra as barras do sistema por um instante, e o gesto de voltar fecha só o que está por cima.</p>",
        "en": "<p>In the Android, iPhone and iPad apps the stage fills the screen and stays in landscape. On Android, swiping in from the edge shows the system bars for a moment, and the back gesture closes only what is on top.</p>",
        "es": "<p>En las aplicaciones de Android, iPhone y iPad el escenario ocupa toda la pantalla y queda en horizontal. En Android, deslizar desde el borde muestra las barras del sistema por un instante, y el gesto de volver cierra solo lo que está encima.</p>"
       }
      },
      {
       "name": {
        "pt": "Onde não dá para girar",
        "en": "Where it can't rotate",
        "es": "Donde no se puede girar"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Se o aparelho não deixa travar a orientação (no navegador do iPhone, por exemplo) e você está segurando em pé, o palco é desenhado girado 90° — basta virar o aparelho. Os arrastos dos knobs acompanham.</p>",
        "en": "<p>If the device doesn't allow locking the orientation (in the iPhone browser, for example) and you're holding it upright, the stage is drawn rotated 90° — just turn the device sideways. Knob drags follow along.</p>",
        "es": "<p>Si el aparato no permite bloquear la orientación (en el navegador del iPhone, por ejemplo) y lo sostienes en vertical, el escenario se dibuja girado 90° — solo gira el aparato. Los arrastres de los knobs se ajustan solos.</p>"
       }
      },
      {
       "name": {
        "pt": "Tela sempre acesa",
        "en": "Screen always on",
        "es": "Pantalla siempre encendida"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Com <strong>Manter a tela ligada</strong> ativado (padrão), o aparelho não apaga a tela no meio da música.</p>",
        "en": "<p>With <strong>Keep the screen on</strong> enabled (default), the device won't turn off the screen in the middle of a song.</p>",
        "es": "<p>Con <strong>Mantener la pantalla encendida</strong> activado (predeterminado), el aparato no apaga la pantalla en medio de la canción.</p>"
       }
      }
     ],
     "group": {
      "pt": "O palco",
      "en": "The stage",
      "es": "El escenario"
     }
    },
    {
     "id": "palco-2",
     "title": {
      "pt": "PALCO ESPECIAL — o pedal dedicado",
      "en": "SPECIAL STAGE — the dedicated pedal",
      "es": "ESCENARIO ESPECIAL — el pedal dedicado"
     },
     "purpose": {
      "pt": "Mostra o preset do aparelho ligado no USB Host da controladora, com a cadeia de efeitos e os knobs — e deixa você mexer neles ao vivo.",
      "en": "Shows the preset of the device connected to the controller's USB Host, with the effect chain and the knobs — and lets you tweak them live.",
      "es": "Muestra el preset del aparato conectado al USB Host de la controladora, con la cadena de efectos y los knobs — y te deja ajustarlos en vivo."
     },
     "howto": [
      {
       "pt": "Abra a barra de controles e toque em <strong>PALCO BFMIDI</strong> para trocar para o <strong>PALCO ESPECIAL</strong>.",
       "en": "Open the control bar and tap <strong>BFMIDI STAGE</strong> to switch to the <strong>SPECIAL STAGE</strong>.",
       "es": "Abre la barra de controles y toca <strong>ESCENARIO BFMIDI</strong> para cambiar al <strong>ESCENARIO ESPECIAL</strong>."
      },
      {
       "pt": "<strong>Toque</strong> num bloco da cadeia para ver os knobs dele.",
       "en": "<strong>Tap</strong> a block in the chain to see its knobs.",
       "es": "<strong>Toca</strong> un bloque de la cadena para ver sus knobs."
      },
      {
       "pt": "<strong>Segure</strong> o bloco por meio segundo para ligar ou desligar o efeito.",
       "en": "<strong>Hold</strong> the block for half a second to turn the effect on or off.",
       "es": "<strong>Mantén presionado</strong> el bloque medio segundo para encender o apagar el efecto."
      },
      {
       "pt": "Arraste um knob para cima ou para baixo para mudar o valor. O som muda na hora.",
       "en": "Drag a knob up or down to change the value. The sound changes right away.",
       "es": "Arrastra un knob hacia arriba o hacia abajo para cambiar el valor. El sonido cambia al instante."
      }
     ],
     "shot": "stage-2",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-stage-head",
       "label": {
        "pt": "preset do aparelho",
        "en": "device preset",
        "es": "preset del aparato"
       }
      },
      {
       "n": 2,
       "sel": ".bf-stage-chain",
       "label": {
        "pt": "cadeia",
        "en": "chain",
        "es": "cadena"
       }
      },
      {
       "n": 3,
       "sel": ".bf-stage-model",
       "label": {
        "pt": "modelo do bloco",
        "en": "block model",
        "es": "modelo del bloque"
       }
      },
      {
       "n": 4,
       "sel": ".bf-stage-knobs",
       "label": {
        "pt": "knobs",
        "en": "knobs",
        "es": "knobs"
       }
      },
      {
       "n": 5,
       "sel": ".bf-stage-fsw",
       "label": {
        "pt": "presets da BFMiDi",
        "en": "BFMiDi presets",
        "es": "presets de la BFMiDi"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Quais aparelhos",
        "en": "Which devices",
        "es": "Qué aparatos"
       },
       "type": {
        "pt": "compatibilidade",
        "en": "compatibility",
        "es": "compatibilidad"
       },
       "desc": {
        "pt": "<p><strong>Valeton GP-5</strong> ou <strong>GP-50</strong>, <strong>IK TONEX ONE</strong>, <strong>Neural DSP Nano Cortex</strong> e <strong>Hotone Ampero II Stomp</strong> plugadas no USB Host da controladora. O palco abre no primeiro aparelho conectado; os outros aparecem no seletor como “não conectado”. O <strong>Kemper</strong> tem uma tela própria (card seguinte).</p>",
        "en": "<p><strong>Valeton GP-5</strong> or <strong>GP-50</strong>, <strong>IK TONEX ONE</strong>, <strong>Neural DSP Nano Cortex</strong> and <strong>Hotone Ampero II Stomp</strong> plugged into the controller's USB Host. The stage opens on the first connected device; the others appear in the selector as “not connected”. The <strong>Kemper</strong> has its own screen (next card).</p>",
        "es": "<p><strong>Valeton GP-5</strong> o <strong>GP-50</strong>, <strong>IK TONEX ONE</strong>, <strong>Neural DSP Nano Cortex</strong> y <strong>Hotone Ampero II Stomp</strong> conectadas al USB Host de la controladora. El escenario se abre en el primer aparato conectado; los demás aparecen en el selector como “no conectado”. El <strong>Kemper</strong> tiene su propia pantalla (tarjeta siguiente).</p>"
       }
      },
      {
       "name": {
        "pt": "Só com aparelho no Modo Amigável",
        "en": "Only with a device in Friendly Mode",
        "es": "Solo con un equipo en el Modo Amigable"
       },
       "type": {
        "pt": "condição",
        "en": "condition",
        "es": "condición"
       },
       "desc": {
        "pt": "<p>O PALCO ESPECIAL existe quando algum canal do <strong>MODO AMIGÁVEL</strong> tem GP-5, GP-50, TONEX ONE, NANO CORTEX, AMPERO ou um KEMPER. Sem nenhum, o botão PALCO ESPECIAL fica apagado e diz o que falta. O seletor de aparelho mostra só os que estão no Modo Amigável ou conectados.</p>",
        "en": "<p>The SPECIAL STAGE is available when some <strong>FRIENDLY MODE</strong> channel has a GP-5, GP-50, TONEX ONE, NANO CORTEX, AMPERO or a KEMPER. With none, the SPECIAL STAGE button is greyed out and says what's missing. The device selector only shows the ones in Friendly Mode or connected.</p>",
        "es": "<p>El ESCENARIO ESPECIAL existe cuando algún canal del <strong>MODO AMIGABLE</strong> tiene GP-5, GP-50, TONEX ONE, NANO CORTEX, AMPERO o un KEMPER. Sin ninguno, el botón ESCENARIO ESPECIAL queda apagado y dice qué falta. El selector de equipo muestra solo los que están en el Modo Amigable o conectados.</p>"
       }
      },
      {
       "name": {
        "pt": "O cabeçalho",
        "en": "The header",
        "es": "El encabezado"
       },
       "type": {
        "pt": "preset do aparelho",
        "en": "device preset",
        "es": "preset del aparato"
       },
       "desc": {
        "pt": "<p>Número e nome do preset do aparelho e, embaixo, qual preset da BFMiDi está tocando. Com edição feita aparece <strong>EDITADO, NÃO SALVO</strong>. O disquete (GP-5, Nano Cortex e Ampero) grava a edição no aparelho; a TONEX ONE grava sozinha.</p>",
        "en": "<p>The device preset's number and name and, below them, which BFMiDi preset is playing. Once you've edited something, <strong>EDITED, NOT SAVED</strong> appears. The floppy-disk icon (GP-5, Nano Cortex and Ampero) saves the edit to the device; the TONEX ONE saves on its own.</p>",
        "es": "<p>Número y nombre del preset del aparato y, abajo, qué preset de la BFMiDi está sonando. Cuando editas algo aparece <strong>EDITADO, SIN GUARDAR</strong>. El disquete (GP-5, Nano Cortex y Ampero) graba la edición en el aparato; la TONEX ONE graba sola.</p>"
       }
      },
      {
       "name": {
        "pt": "A cadeia de efeitos",
        "en": "The effect chain",
        "es": "La cadena de efectos"
       },
       "type": {
        "pt": "blocos",
        "en": "blocks",
        "es": "bloques"
       },
       "desc": {
        "pt": "<p>Cada bloco tem o LED de ligado, o ícone e a sigla, na cor da categoria. Na GP-5 a cadeia segue a ordem real do patch. Tocar mostra os knobs; <strong>segurar</strong> liga e desliga — de propósito, para um toque sem querer no palco não desligar o efeito.</p>",
        "en": "<p>Each block has its on LED, icon and short label, in the category color. On the GP-5 the chain follows the patch's real order. Tapping shows the knobs; <strong>holding</strong> turns it on and off — on purpose, so an accidental tap on stage doesn't turn the effect off.</p>",
        "es": "<p>Cada bloque tiene el LED de encendido, el ícono y la sigla, en el color de la categoría. En la GP-5 la cadena sigue el orden real del patch. Tocar muestra los knobs; <strong>mantener presionado</strong> enciende y apaga — a propósito, para que un toque accidental en el escenario no apague el efecto.</p>"
       }
      },
      {
       "name": {
        "pt": "O modelo e os knobs",
        "en": "The model and the knobs",
        "es": "El modelo y los knobs"
       },
       "type": {
        "pt": "edição ao vivo",
        "en": "live editing",
        "es": "edición en vivo"
       },
       "desc": {
        "pt": "<p>Tocar no nome do modelo abre a lista para trocar o amplificador, o drive ou o delay. Os knobs se arrastam na vertical; liga/desliga vira chave, e listas avançam a cada toque. As setas aparecem quando há mais knobs do que cabem.</p>",
        "en": "<p>Tapping the model name opens the list to change the amp, drive or delay. Knobs are dragged vertically; on/off settings become a switch, and lists step forward with each tap. The arrows show up when there are more knobs than fit on screen.</p>",
        "es": "<p>Tocar el nombre del modelo abre la lista para cambiar el amplificador, el drive o el delay. Los knobs se arrastran en vertical; lo que enciende/apaga se vuelve un interruptor, y las listas avanzan con cada toque. Las flechas aparecen cuando hay más knobs de los que caben.</p>"
       }
      },
      {
       "name": {
        "pt": "Trocar o preset do aparelho",
        "en": "Changing the device preset",
        "es": "Cambiar el preset del aparato"
       },
       "type": {
        "pt": "como funciona",
        "en": "how it works",
        "es": "cómo funciona"
       },
       "desc": {
        "pt": "<p>O palco mostra e edita o preset que já está tocando no aparelho; quem troca o preset é a própria BFMiDi, pelo PC de cada preset. Pise ou toque num preset da fileira de baixo e o palco relê o aparelho.</p>",
        "en": "<p>The stage shows and edits the preset that's already playing on the device; the BFMiDi itself is what changes the preset, through each preset's PC. Step on or tap a preset in the bottom row and the stage reads the device again.</p>",
        "es": "<p>El escenario muestra y edita el preset que ya está sonando en el aparato; quien cambia el preset es la propia BFMiDi, mediante el PC de cada preset. Pisa o toca un preset de la fila de abajo y el escenario vuelve a leer el aparato.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "No modo offline o PALCO ESPECIAL avisa que precisa do pedal e oferece <strong>CONECTAR AO PEDAL</strong>.",
       "en": "In offline mode, the SPECIAL STAGE tells you it needs the pedal and offers <strong>CONNECT TO THE PEDAL</strong>.",
       "es": "En el modo offline, el ESCENARIO ESPECIAL avisa que necesita el pedal y ofrece <strong>CONECTAR AL PEDAL</strong>."
      }
     ],
     "see": [
      "ed-abrir",
      "palco-nano",
      "palco-kemper"
     ],
     "group": {
      "pt": "O pedal dedicado",
      "en": "The dedicated pedal",
      "es": "El pedal dedicado"
     },
     "nav": {
      "pt": "PALCO ESPECIAL",
      "en": "SPECIAL STAGE",
      "es": "ESCENARIO ESPECIAL"
     }
    },
    {
     "id": "palco-nano",
     "title": {
      "pt": "PALCO ESPECIAL com a Nano Cortex",
      "en": "SPECIAL STAGE with the Nano Cortex",
      "es": "ESCENARIO ESPECIAL con la Nano Cortex"
     },
     "purpose": {
      "pt": "Com a Neural DSP Nano Cortex, os slots de efeito mudam de cor conforme o efeito carregado, e o preset aparece no formato da Nano (A1 a H8).",
      "en": "With the Neural DSP Nano Cortex, the effect slots change color according to the loaded effect, and the preset is shown in the Nano's format (A1 to H8).",
      "es": "Con la Neural DSP Nano Cortex, los slots de efecto cambian de color según el efecto cargado, y el preset aparece en el formato de la Nano (A1 a H8)."
     },
     "shot": "stage-2-nano",
     "fields": [
      {
       "name": {
        "pt": "Visual do aparelho",
        "en": "Device look",
        "es": "Aspecto del aparato"
       },
       "type": {
        "pt": "tema",
        "en": "theme",
        "es": "tema"
       },
       "desc": {
        "pt": "<p>Com a opção <strong>Visual do aparelho</strong> ligada (padrão), o PALCO ESPECIAL veste as cores e o estilo de cada pedal: a tela azul da GP-5, o preto com âmbar da TONEX, o grafite da Nano Cortex e o verde do Kemper.</p>",
        "en": "<p>With the <strong>Device look</strong> option on (default), the SPECIAL STAGE takes on each pedal's colors and style: the blue screen of the GP-5, the black and amber of the TONEX, the graphite of the Nano Cortex and the green of the Kemper.</p>",
        "es": "<p>Con la opción <strong>Aspecto del aparato</strong> encendida (predeterminado), el ESCENARIO ESPECIAL adopta los colores y el estilo de cada pedal: la pantalla azul de la GP-5, el negro con ámbar de la TONEX, el grafito de la Nano Cortex y el verde del Kemper.</p>"
       }
      },
      {
       "name": {
        "pt": "Cortex Cloud",
        "en": "Cortex Cloud",
        "es": "Cortex Cloud"
       },
       "type": {
        "pt": "limitação",
        "en": "limitation",
        "es": "limitación"
       },
       "desc": {
        "pt": "<p>Enquanto o app Cortex Cloud estiver conectado à Nano por Bluetooth, a Nano recusa a edição pelo USB. Desconecte o Cortex Cloud para editar pelo palco ou pelo editor.</p>",
        "en": "<p>While the Cortex Cloud app is connected to the Nano over Bluetooth, the Nano refuses editing over USB. Disconnect Cortex Cloud to edit from the stage or the editor.</p>",
        "es": "<p>Mientras la app Cortex Cloud esté conectada a la Nano por Bluetooth, la Nano rechaza la edición por USB. Desconecta Cortex Cloud para editar desde el escenario o desde el editor.</p>"
       }
      },
      {
       "name": {
        "pt": "AFINADOR",
        "en": "TUNER",
        "es": "AFINADOR"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Com a Nano Cortex, a barra de cima ganha o botão <strong>AFINADOR</strong>: a tela vira um afinador grande, com a nota e o ponteiro. Ele também abre sozinho quando o afinador da Nano é ligado pelo pé ou na própria Nano. FECHAR (ou ESC) desliga o afinador. Precisa da controladora atualizada.</p>",
        "en": "<p>With the Nano Cortex, the top bar gets a <strong>TUNER</strong> button: the screen becomes a large tuner, with the note and the needle. It also opens by itself when the Nano's tuner is turned on by foot or on the Nano itself. CLOSE (or ESC) turns the tuner off. Requires an updated controller.</p>",
        "es": "<p>Con la Nano Cortex, la barra de arriba tiene el botón <strong>AFINADOR</strong>: la pantalla se convierte en un afinador grande, con la nota y la aguja. También se abre solo cuando el afinador de la Nano se activa con el pie o en la propia Nano. CERRAR (o ESC) apaga el afinador. Requiere la controladora actualizada.</p>"
       }
      }
     ],
     "group": {
      "pt": "O pedal dedicado",
      "en": "The dedicated pedal",
      "es": "El pedal dedicado"
     },
     "nav": {
      "pt": "Com a Nano Cortex",
      "en": "With the Nano Cortex",
      "es": "Con la Nano Cortex"
     }
    },
    {
     "id": "palco-kemper",
     "title": {
      "pt": "PALCO ESPECIAL com o Kemper",
      "en": "SPECIAL STAGE with the Kemper",
      "es": "ESCENARIO ESPECIAL con el Kemper"
     },
     "purpose": {
      "pt": "Com o Modo Amigável num Kemper (Player ou Stage), o PALCO ESPECIAL mostra o rig que está tocando: o nome, os blocos do rig e os knobs do bloco tocado. Os footswitches da BFMiDi ficam no PALCO BFMIDI.",
      "en": "With Friendly Mode set to a Kemper (Player or Stage), the SPECIAL STAGE shows the rig that is playing: its name, the rig's blocks and the knobs of the block you tap. The BFMiDi footswitches stay on the BFMIDI STAGE.",
      "es": "Con el Modo Amigable en un Kemper (Player o Stage), el ESCENARIO ESPECIAL muestra el rig que está sonando: el nombre, los bloques del rig y los knobs del bloque tocado. Los footswitches de la BFMiDi quedan en el ESCENARIO BFMIDI."
     },
     "shot": "stage-kemper",
     "fields": [
      {
       "name": {
        "pt": "O rig",
        "en": "The rig",
        "es": "El rig"
       },
       "type": {
        "pt": "letreiro",
        "en": "marquee",
        "es": "letrero"
       },
       "desc": {
        "pt": "<p>O nome do rig, com o amplificador e o gabinete embaixo, lidos do próprio Kemper pela controladora. Para isso o cabo da controladora fica na porta USB-A do Kemper e o app conversa com a controladora pelo Wi‑Fi. Enquanto essa leitura não existe, aparece o nome do <strong>GET NAMES</strong>, se ele estiver ligado em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL › AVANÇADO</strong>.</p>",
        "en": "<p>The rig name, with the amp and cab below it, read from the Kemper itself by the controller. For that, the controller cable goes into the Kemper's USB-A port and the app talks to the controller over Wi‑Fi. While there is no reading, the name from <strong>GET NAMES</strong> shows instead, if it is on in <strong>SETTINGS › FRIENDLY MODE › ADVANCED</strong>.</p>",
        "es": "<p>El nombre del rig, con el amplificador y el gabinete debajo, leídos del propio Kemper por la controladora. Para eso el cable de la controladora va en el puerto USB-A del Kemper y la app habla con la controladora por Wi‑Fi. Mientras no hay lectura, aparece el nombre del <strong>GET NAMES</strong>, si está activado en <strong>CONFIGURACIÓN › MODO AMIGABLE › AVANZADO</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Os blocos do rig",
        "en": "The rig blocks",
        "es": "Los bloques del rig"
       },
       "type": {
        "pt": "cadeia",
        "en": "chain",
        "es": "cadena"
       },
       "desc": {
        "pt": "<p>Os blocos do rig na ordem do Kemper (STOMPS A a D, AMP, EQ, CAB, EFEITOS X e MOD, DLY e REV), cada um com o ícone e a cor do efeito carregado; apagado é desligado. Quantos aparecem depende do <strong>NÍVEL DO PLAYER</strong>, em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL › AVANÇADO</strong>: nos níveis I e II, A, B, AMP, EQ, CAB, DLY e REV; no nível III, também C, D, X e MOD. Com um Kemper Stage aparecem sempre todos. <strong>Tocar</strong> num bloco mostra os knobs dele; <strong>segurar</strong> liga ou desliga o efeito.</p>",
        "en": "<p>The rig blocks in the Kemper's order (STOMPS A to D, AMP, EQ, CAB, EFFECTS X and MOD, DLY and REV), each with the icon and color of the effect loaded; dimmed means off. How many show up depends on the <strong>PLAYER LEVEL</strong>, in <strong>SETTINGS › FRIENDLY MODE › ADVANCED</strong>: at levels I and II, A, B, AMP, EQ, CAB, DLY and REV; at level III, also C, D, X and MOD. With a Kemper Stage they all show. <strong>Tap</strong> a block to see its knobs; <strong>hold</strong> it to turn the effect on or off.</p>",
        "es": "<p>Los bloques del rig en el orden del Kemper (STOMPS A a D, AMP, EQ, CAB, EFECTOS X y MOD, DLY y REV), cada uno con el ícono y el color del efecto cargado; apagado significa desactivado. Cuántos aparecen depende del <strong>NIVEL DEL PLAYER</strong>, en <strong>CONFIGURACIÓN › MODO AMIGABLE › AVANZADO</strong>: en los niveles I y II, A, B, AMP, EQ, CAB, DLY y REV; en el nivel III, también C, D, X y MOD. Con un Kemper Stage aparecen siempre todos. <strong>Toca</strong> un bloque para ver sus knobs; <strong>mantenlo</strong> para encender o apagar el efecto.</p>"
       }
      },
      {
       "name": {
        "pt": "Os knobs",
        "en": "The knobs",
        "es": "Los knobs"
       },
       "type": {
        "pt": "controles",
        "en": "controls",
        "es": "controles"
       },
       "desc": {
        "pt": "<p>Os parâmetros do bloco tocado. Arrastar pra cima ou pra baixo muda o Kemper na hora, e o valor aparece no formato do próprio Kemper. A mudança não fica salva sozinha: salve no Kemper (no Player, segure o botão do rig até piscar e aperte de novo; no Stage, botão STORE). Trocar de rig antes disso descarta.</p>",
        "en": "<p>The parameters of the block you tapped. Dragging up or down changes the Kemper right away, and the value shows in the Kemper's own format. The change is not saved on its own: save it on the Kemper (on the Player, hold the rig button until it blinks and press it again; on the Stage, the STORE button). Changing rig before that discards it.</p>",
        "es": "<p>Los parámetros del bloque tocado. Arrastrar hacia arriba o hacia abajo cambia el Kemper al instante, y el valor aparece en el formato del propio Kemper. El cambio no se guarda solo: guárdalo en el Kemper (en el Player, mantén el botón del rig hasta que parpadee y púlsalo de nuevo; en el Stage, el botón STORE). Cambiar de rig antes lo descarta.</p>"
       }
      },
      {
       "name": {
        "pt": "EDITAR RIG",
        "en": "EDIT RIG",
        "es": "EDITAR RIG"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Abre o editor completo do Kemper por cima do palco; ao fechar, o palco volta a ler o rig. Os footswitches da controladora continuam funcionando — trocar de preset pelo pé troca o rig no Kemper e a tela relê sozinha. Ao lado, a seta circular relê o rig na hora.</p>",
        "en": "<p>Opens the full Kemper editor on top of the stage; when you close it, the stage reads the rig again. The controller's footswitches keep working — changing preset by foot changes the rig on the Kemper and the screen reloads on its own. Next to it, the circular arrow re-reads the rig right away.</p>",
        "es": "<p>Abre el editor completo del Kemper encima del escenario; al cerrarlo, el escenario vuelve a leer el rig. Los footswitches de la controladora siguen funcionando — cambiar de preset con el pie cambia el rig en el Kemper y la pantalla lo vuelve a leer sola. Al lado, la flecha circular vuelve a leer el rig al instante.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Os layouts do Kemper ficam em CONFIGURAÇÕES do palco › PALCO ESPECIAL: COMPLETO, SÓ A CADEIA, SÓ OS KNOBS (tocar no cartão do bloco passa para o próximo; segurar liga ou desliga) e SÓ O RIG.",
       "en": "The Kemper layouts are in the stage SETTINGS › SPECIAL STAGE: FULL, CHAIN ONLY, KNOBS ONLY (tap the block card to go to the next one; hold to turn it on or off) and RIG ONLY.",
       "es": "Los diseños del Kemper están en CONFIGURACIÓN del escenario › ESCENARIO ESPECIAL: COMPLETO, SOLO LA CADENA, SOLO LOS KNOBS (tocar la tarjeta del bloque pasa al siguiente; mantener enciende o apaga) y SOLO EL RIG."
      },
      {
       "pt": "Com o afinador do Kemper aberto pelo pé, a leitura do rig pausa e volta quando ele fecha.",
       "en": "With the Kemper tuner opened by foot, the rig reading pauses and comes back when it closes.",
       "es": "Con el afinador del Kemper abierto con el pie, la lectura del rig se pausa y vuelve cuando se cierra."
      }
     ],
     "group": {
      "pt": "O pedal dedicado",
      "en": "The dedicated pedal",
      "es": "El pedal dedicado"
     },
     "nav": {
      "pt": "Com o Kemper",
      "en": "With the Kemper",
      "es": "Con el Kemper"
     }
    },
    {
     "id": "palco-favoritos",
     "title": {
      "pt": "Favoritos do PALCO ESPECIAL",
      "en": "SPECIAL STAGE favorites",
      "es": "Favoritos del ESCENARIO ESPECIAL"
     },
     "purpose": {
      "pt": "Uma tela só com os controles que você mais usa: até oito, escolhidos de qualquer bloco do aparelho, sempre no mesmo lugar.",
      "en": "A screen with just the controls you use most: up to eight, picked from any block of the device, always in the same place.",
      "es": "Una pantalla solo con los controles que más usas: hasta ocho, elegidos de cualquier bloque del aparato, siempre en el mismo lugar."
     },
     "howto": [
      {
       "pt": "Em <strong>CONFIGURAÇÕES</strong>, categoria <strong>PALCO ESPECIAL</strong>, escolha o layout <strong>FAVORITOS</strong>.",
       "en": "In <strong>SETTINGS</strong>, <strong>SPECIAL STAGE</strong> category, choose the <strong>FAVORITES</strong> layout.",
       "es": "En <strong>AJUSTES</strong>, categoría <strong>ESCENARIO ESPECIAL</strong>, elige el diseño <strong>FAVORITOS</strong>."
      },
      {
       "pt": "No palco, toque em <strong>+ ADICIONAR</strong> e escolha o controle na lista (bloco · parâmetro). Repita até oito.",
       "en": "On the stage, tap <strong>+ ADD</strong> and choose the control from the list (block · parameter). Repeat up to eight.",
       "es": "En el escenario, toca <strong>+ AÑADIR</strong> y elige el control en la lista (bloque · parámetro). Repite hasta ocho."
      },
      {
       "pt": "Mexa nos knobs como no layout Completo: o aparelho responde na hora.",
       "en": "Turn the knobs as in the Full layout: the device responds right away.",
       "es": "Mueve los knobs como en el diseño Completo: el aparato responde al instante."
      },
      {
       "pt": "Para tirar um favorito, toque em <strong>REMOVER</strong>, no <strong>×</strong> do controle e depois em <strong>PRONTO</strong>.",
       "en": "To remove a favorite, tap <strong>REMOVE</strong>, the <strong>×</strong> on the control and then <strong>DONE</strong>.",
       "es": "Para quitar un favorito, toca <strong>QUITAR</strong>, la <strong>×</strong> del control y luego <strong>LISTO</strong>."
      }
     ],
     "shot": "stage-fav",
     "fields": [
      {
       "name": {
        "pt": "O que pode ser favorito",
        "en": "What can be a favorite",
        "es": "Qué puede ser favorito"
       },
       "type": {
        "pt": "controles",
        "en": "controls",
        "es": "controles"
       },
       "desc": {
        "pt": "<p>Qualquer knob, chave ou lista do preset atual, e também o <strong>liga/desliga</strong> de cada bloco. Cada favorito aparece com a sigla e a cor do bloco de onde veio. Os de um bloco desligado ficam mais apagados, mas continuam funcionando.</p>",
        "en": "<p>Any knob, switch or list of the current preset, plus the <strong>on/off</strong> of each block. Each favorite shows the label and the color of the block it comes from. Those from a block that is off look dimmer, but still work.</p>",
        "es": "<p>Cualquier knob, llave o lista del preset actual, y también el <strong>encendido/apagado</strong> de cada bloque. Cada favorito aparece con la sigla y el color del bloque del que viene. Los de un bloque apagado se ven más tenues, pero siguen funcionando.</p>"
       }
      },
      {
       "name": {
        "pt": "Uma lista por aparelho",
        "en": "One list per device",
        "es": "Una lista por aparato"
       },
       "type": {
        "pt": "TONEX ONE, Nano Cortex, GP-5",
        "en": "TONEX ONE, Nano Cortex, GP-5",
        "es": "TONEX ONE, Nano Cortex, GP-5"
       },
       "desc": {
        "pt": "<p>Cada aparelho guarda os seus favoritos, neste aplicativo e neste celular ou tablet. Eles valem para todos os perfis. O Kemper não tem esta tela.</p>",
        "en": "<p>Each device keeps its own favorites, in this app and on this phone or tablet. They apply to all profiles. The Kemper does not have this screen.</p>",
        "es": "<p>Cada aparato guarda sus favoritos, en esta app y en este celular o tablet. Valen para todos los perfiles. El Kemper no tiene esta pantalla.</p>"
       }
      },
      {
       "name": {
        "pt": "Quando o modelo do bloco muda",
        "en": "When the block model changes",
        "es": "Cuando cambia el modelo del bloque"
       },
       "type": {
        "pt": "aviso",
        "en": "note",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>O favorito é a posição do controle dentro do bloco. Se o preset carregar outro modelo naquele bloco (outro delay, por exemplo), o nome do knob acompanha o modelo novo; se o modelo novo não tiver aquele controle, o lugar dele mostra <strong>Não existe neste modelo</strong> e volta sozinho quando o controle existir de novo.</p>",
        "en": "<p>A favorite is the position of the control inside the block. If the preset loads another model in that block (a different delay, for example), the knob name follows the new model; if the new model does not have that control, its place shows <strong>Not in this model</strong> and comes back by itself when the control exists again.</p>",
        "es": "<p>El favorito es la posición del control dentro del bloque. Si el preset carga otro modelo en ese bloque (otro delay, por ejemplo), el nombre del knob sigue al modelo nuevo; si el modelo nuevo no tiene ese control, su lugar muestra <strong>No existe en este modelo</strong> y vuelve solo cuando el control exista de nuevo.</p>"
       }
      }
     ],
     "group": {
      "pt": "O pedal dedicado",
      "en": "The dedicated pedal",
      "es": "El pedal dedicado"
     },
     "nav": {
      "pt": "Favoritos",
      "en": "Favorites",
      "es": "Favoritos"
     }
    },
    {
     "id": "palco-visual",
     "title": {
      "pt": "Configurações do palco — APARÊNCIA",
      "en": "Stage settings — LOOK",
      "es": "Configuración del escenario — APARIENCIA"
     },
     "purpose": {
      "pt": "As configurações abrem num painel ao lado do palco, em sete abas: APARÊNCIA, BFMIDI, ESPECIAL, SETLIST, IMAGENS, AJUSTES e PERFIS. Cada opção é um cartão com o desenho do palco: a peça que ela muda fica acesa, com um contorno, e o resto fica apagado. A prévia ao lado mostra a mudança na hora, e tocar numa área da prévia abre as opções dela. DESFAZER volta a última mudança, o ⓘ mostra mais detalhes e MAIS OPÇÕES guarda as menos usadas. A APARÊNCIA é a cara do palco. A aba SETLIST é da tela do Modo Setlist e está explicada lá.",
      "en": "The settings open in a panel beside the stage, in seven tabs: LOOK, BFMIDI, SPECIAL, SETLIST, IMAGES, SETTINGS and PROFILES. Each option is a card with a drawing of the stage: the piece it changes is lit, with an outline, and the rest is dimmed. The preview beside it shows the change right away, and tapping an area of the preview opens its options. UNDO reverts the last change, the ⓘ shows more details and MORE OPTIONS keeps the less used ones. LOOK is how the stage looks. The SETLIST tab belongs to the Setlist Mode screen and is explained there.",
      "es": "La configuración abre en un panel al lado del escenario, en siete pestañas: APARIENCIA, BFMIDI, ESPECIAL, SETLIST, IMÁGENES, AJUSTES y PERFILES. Cada opción es una tarjeta con el dibujo del escenario: la pieza que cambia queda encendida, con un contorno, y el resto queda apagado. La vista previa al lado muestra el cambio al instante, y tocar un área de la vista previa abre sus opciones. DESHACER revierte el último cambio, el ⓘ muestra más detalles y MÁS OPCIONES guarda las menos usadas. APARIENCIA es la cara del escenario. La pestaña SETLIST es de la pantalla del Modo Setlist y está explicada allí."
     },
     "shot": "stage-set-visual",
     "fields": [
      {
       "name": {
        "pt": "Metal, couro e luz",
        "en": "Metal, leather and light",
        "es": "Metal, cuero y luz"
       },
       "type": {
        "pt": "interruptor",
        "en": "switch",
        "es": "interruptor"
       },
       "desc": {
        "pt": "<p>O palco nasce com chapa escovada, couro, tela de amplificador e LEDs acesos. Desligado, ele fica liso. Em celular mais fraco, o próprio aplicativo tira o desfoque e o movimento e mantém o visual.</p>",
        "en": "<p>The stage comes with brushed metal, leather, grille cloth and glowing LEDs. Turned off, it looks flat. On a weaker phone the app itself drops the blur and the motion and keeps the look.</p>",
        "es": "<p>El escenario nace con chapa cepillada, cuero, tela de amplificador y LEDs encendidos. Desactivado, queda liso. En un celular más débil, la propia aplicación quita el desenfoque y el movimiento y mantiene el visual.</p>"
       }
      },
      {
       "name": {
        "pt": "Visuais prontos",
        "en": "Ready-made looks",
        "es": "Visuales listos"
       },
       "type": {
        "pt": "cartões",
        "en": "cards",
        "es": "tarjetas"
       },
       "desc": {
        "pt": "<p><strong>PADRÃO</strong>, <strong>ALTO CONTRASTE</strong>, <strong>OLED PRETO</strong>, <strong>ÂMBAR</strong>, <strong>NEON</strong>, <strong>AÇO</strong>, <strong>COR DO PRESET</strong> e <strong>LIMPO</strong>. Um toque troca fundo, destaque, fonte, cantos e painéis de uma vez; layouts e imagens não mudam, e o DESFAZER volta.</p>",
        "en": "<p><strong>DEFAULT</strong>, <strong>HIGH CONTRAST</strong>, <strong>OLED BLACK</strong>, <strong>AMBER</strong>, <strong>NEON</strong>, <strong>STEEL</strong>, <strong>PRESET COLOR</strong> and <strong>CLEAN</strong>. One tap changes background, accent, font, corners and panels at once; layouts and images do not change, and UNDO brings it back.</p>",
        "es": "<p><strong>PREDETERMINADO</strong>, <strong>ALTO CONTRASTE</strong>, <strong>OLED NEGRO</strong>, <strong>ÁMBAR</strong>, <strong>NEÓN</strong>, <strong>ACERO</strong>, <strong>COLOR DEL PRESET</strong> y <strong>LIMPIO</strong>. Un toque cambia fondo, acento, fuente, esquinas y paneles de una vez; los layouts y las imágenes no cambian, y DESHACER lo revierte.</p>"
       }
      },
      {
       "name": {
        "pt": "Quem manda no visual do PALCO ESPECIAL?",
        "en": "Who sets the look of the SPECIAL STAGE?",
        "es": "¿Quién define el aspecto del ESCENARIO ESPECIAL?"
       },
       "type": {
        "pt": "cartões",
        "en": "cards",
        "es": "tarjetas"
       },
       "desc": {
        "pt": "<p><strong>O PEDAL</strong>: cada aparelho com as cores e o estilo dele. <strong>EU</strong>: o fundo, o destaque e a letra escolhidos nesta aba. Ou um painel que imita aparelho de verdade, feito só com desenho: <strong>ALUMÍNIO</strong> (pedal boutique), <strong>VINTAGE</strong> (amplificador com painel dourado) ou <strong>RACK</strong> (alumínio preto, display âmbar). Em PERSONALIZAR fica “o pedal com o meu fundo e destaque”.</p>",
        "en": "<p><strong>THE PEDAL</strong>: each device with its own colors and style. <strong>ME</strong>: the background, accent and font chosen in this tab. Or a panel that looks like real gear, made only with drawing: <strong>ALUMINUM</strong> (boutique pedal), <strong>VINTAGE</strong> (amplifier with a gold panel) or <strong>RACK</strong> (black aluminum, amber display). CUSTOMIZE has “the pedal with my background and accent”.</p>",
        "es": "<p><strong>EL PEDAL</strong>: cada aparato con sus colores y su estilo. <strong>YO</strong>: el fondo, el acento y la letra elegidos en esta pestaña. O un panel que imita un aparato de verdad, hecho solo con dibujo: <strong>ALUMINIO</strong> (pedal boutique), <strong>VINTAGE</strong> (amplificador con panel dorado) o <strong>RACK</strong> (aluminio negro, display ámbar). En PERSONALIZAR está “el pedal con mi fondo y acento”.</p>"
       }
      },
      {
       "name": {
        "pt": "Fundo e escurecer a imagem",
        "en": "Background and dimming the image",
        "es": "Fondo y oscurecer la imagen"
       },
       "type": {
        "pt": "cores",
        "en": "colors",
        "es": "colores"
       },
       "desc": {
        "pt": "<p>Oito fundos prontos, <strong>LIVRE</strong> (duas cores à sua escolha) e <strong>IMAGEM</strong> (a imagem do palco na tela inteira, escolhida na aba IMAGENS). Com imagem, <strong>Escurecer a imagem</strong>: NÃO, UM POUCO, MÉDIO ou BASTANTE — a mesma escala da imagem do cabeçalho do PALCO BFMIDI (em MAIS OPÇÕES).</p>",
        "en": "<p>Eight ready-made backgrounds, <strong>FREE</strong> (two colors of your choice) and <strong>IMAGE</strong> (the stage image on the whole screen, chosen in the IMAGES tab). With an image, <strong>Dim the image</strong>: NO, A LITTLE, MEDIUM or A LOT — the same scale as the BFMIDI STAGE header image (under MORE OPTIONS).</p>",
        "es": "<p>Ocho fondos listos, <strong>LIBRE</strong> (dos colores a elección) e <strong>IMAGEN</strong> (la imagen del escenario en toda la pantalla, elegida en la pestaña IMÁGENES). Con imagen, <strong>Oscurecer la imagen</strong>: NO, UN POCO, MEDIO o MUCHO — la misma escala de la imagen del encabezado del ESCENARIO BFMIDI (en MÁS OPCIONES).</p>"
       }
      },
      {
       "name": {
        "pt": "Cor de destaque e cores do LED",
        "en": "Accent color and LED colors",
        "es": "Color de acento y colores del LED"
       },
       "type": {
        "pt": "cores",
        "en": "colors",
        "es": "colores"
       },
       "desc": {
        "pt": "<p>Nove cores e a livre (matiz, saturação e brilho). <strong>Cores seguem o LED do preset</strong>: <strong>NÃO</strong>, <strong>SÓ O DESTAQUE</strong> ou <strong>FUNDO E DESTAQUE</strong> — a tela muda de cor junto com o anel a cada troca de preset.</p>",
        "en": "<p>Nine colors and a free one (hue, saturation and brightness). <strong>Colors follow the preset LED</strong>: <strong>NO</strong>, <strong>ACCENT ONLY</strong> or <strong>BACKGROUND AND ACCENT</strong> — the screen changes color with the ring at each preset change.</p>",
        "es": "<p>Nueve colores y el libre (tono, saturación y brillo). <strong>Los colores siguen el LED del preset</strong>: <strong>NO</strong>, <strong>SOLO EL ACENTO</strong> o <strong>FONDO Y ACENTO</strong> — la pantalla cambia de color junto con el anillo en cada cambio de preset.</p>"
       }
      },
      {
       "name": {
        "pt": "Letra, tamanho e nome do preset",
        "en": "Font, size and preset name",
        "es": "Letra, tamaño y nombre del preset"
       },
       "type": {
        "pt": "texto",
        "en": "text",
        "es": "texto"
       },
       "desc": {
        "pt": "<p>Fontes do próprio sistema (Padrão, Arredondada, Estreita, Mono, Serifada) e duas que vêm dentro dos aplicativos: <strong>BIG SHOULDERS</strong> (condensada) e <strong>LED (DSEG14)</strong>, que imita um display de segmentos e vale só para os nomes e números grandes. Nada é baixado: o palco abre sem internet; VER AS LICENÇAS DAS FONTES mostra a licença de cada uma. <strong>Tamanho dos textos</strong>: P, M, G, GG. <strong>Nome do preset</strong>: tamanho, alinhamento e a animação ao trocar de preset (NENHUMA, SUAVE ou LETREIRO).</p>",
        "en": "<p>System fonts (Default, Rounded, Narrow, Mono, Serif) and two that come inside the apps: <strong>BIG SHOULDERS</strong> (condensed) and <strong>LED (DSEG14)</strong>, which imitates a segment display and applies only to big names and numbers. Nothing is downloaded: the stage opens without internet; SEE THE FONT LICENSES shows each license. <strong>Text size</strong>: S, M, L, XL. <strong>Preset name</strong>: size, alignment and the animation when the preset changes (NONE, SOFT or MARQUEE).</p>",
        "es": "<p>Fuentes del propio sistema (Predeterminada, Redondeada, Estrecha, Mono, Serif) y dos que vienen dentro de las apps: <strong>BIG SHOULDERS</strong> (condensada) y <strong>LED (DSEG14)</strong>, que imita un display de segmentos y vale solo para los nombres y números grandes. No se descarga nada: el escenario abre sin internet; VER LAS LICENCIAS DE LAS FUENTES muestra la licencia de cada una. <strong>Tamaño de los textos</strong>: P, M, G, GG. <strong>Nombre del preset</strong>: tamaño, alineación y la animación al cambiar de preset (NINGUNA, SUAVE o MARQUESINA).</p>"
       }
      },
      {
       "name": {
        "pt": "Alto contraste e mais opções",
        "en": "High contrast and more options",
        "es": "Alto contraste y más opciones"
       },
       "type": {
        "pt": "estilo",
        "en": "style",
        "es": "estilo"
       },
       "desc": {
        "pt": "<p><strong>Alto contraste</strong> deixa tudo em preto e branco fortes, para palco aberto e sol. Em <strong>MAIS OPÇÕES</strong>: painéis (SÓLIDOS, de VIDRO ou SEM PAINEL), cantos, brilho dos itens ativos e a cor dos blocos do PALCO ESPECIAL (a do aparelho ou a de destaque).</p>",
        "en": "<p><strong>High contrast</strong> makes everything strong black and white, for open-air stages and sunlight. Under <strong>MORE OPTIONS</strong>: panels (SOLID, GLASS or NO PANEL), corners, the glow of active items and the color of the SPECIAL STAGE blocks (the device color or the accent).</p>",
        "es": "<p><strong>Alto contraste</strong> deja todo en blanco y negro fuertes, para escenario abierto y sol. En <strong>MÁS OPCIONES</strong>: paneles (SÓLIDOS, de VIDRIO o SIN PANEL), esquinas, brillo de los elementos activos y el color de los bloques del ESCENARIO ESPECIAL (el del aparato o el de acento).</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Peso da letra, maiúsculas, contorno, espaçamento e linhas do nome saíram da tela: os visuais prontos ainda os usam, e quem tinha mudado algum deles o encontra em <strong>MAIS OPÇÕES</strong>, com o aviso de que está fora do padrão.",
       "en": "Font weight, uppercase, outline, spacing and name lines left the screen: the ready-made looks still use them, and if you had changed one of them you will find it under <strong>MORE OPTIONS</strong>, with a note that it is not on the default.",
       "es": "Peso de la letra, mayúsculas, contorno, espaciado y líneas del nombre salieron de la pantalla: los visuales listos todavía los usan, y quien había cambiado alguno lo encuentra en <strong>MÁS OPCIONES</strong>, con el aviso de que no está en el valor estándar."
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba APARÊNCIA",
      "en": "LOOK tab",
      "es": "Pestaña APARIENCIA"
     }
    },
    {
     "id": "palco-p1",
     "title": {
      "pt": "Configurações do palco — BFMIDI",
      "en": "Stage settings — BFMIDI",
      "es": "Configuración del escenario — BFMIDI"
     },
     "purpose": {
      "pt": "Como o PALCO BFMIDI arruma o nome, a imagem e os footswitches.",
      "en": "How the BFMIDI STAGE arranges the name, the image and the footswitches.",
      "es": "Cómo el ESCENARIO BFMIDI organiza el nombre, la imagen y los footswitches."
     },
     "shot": "stage-set-p1",
     "fields": [
      {
       "name": {
        "pt": "Layout da tela",
        "en": "Screen layout",
        "es": "Layout de la pantalla"
       },
       "type": {
        "pt": "layout",
        "en": "layout",
        "es": "layout"
       },
       "desc": {
        "pt": "<p>Seis jeitos de arrumar o palco: <strong>CLÁSSICO</strong> (nome e imagem em cima, footswitches e presets embaixo), <strong>LETREIRO</strong> (o nome ocupa a tela; os footswitches viram uma faixa de LEDs), <strong>PEDALEIRA</strong> (footswitches grandes em duas fileiras, na ordem do pedal), <strong>SEQUÊNCIA</strong> (o preset anterior e o próximo ao lado do atual; tocar chama), <strong>TEMPO</strong> (o BPM em letra grande e o relógio) e <strong>MÍNIMO</strong> (só o preset). Os presets em lista na lateral são o CLÁSSICO com a barra de presets <strong>NA LATERAL</strong> (aba AJUSTES), e a imagem na tela inteira é o fundo <strong>IMAGEM</strong> da APARÊNCIA.</p>",
        "en": "<p>Six ways to arrange the stage: <strong>CLASSIC</strong> (name and image on top, footswitches and presets below), <strong>MARQUEE</strong> (the name fills the screen; the footswitches become a strip of LEDs), <strong>PEDALBOARD</strong> (big footswitches in two rows, in the pedal order), <strong>SEQUENCE</strong> (the previous and next presets beside the current one; tap to call), <strong>TEMPO</strong> (the BPM in big type and the clock) and <strong>MINIMAL</strong> (only the preset). Presets listed on the side are CLASSIC with the preset bar <strong>ON THE SIDE</strong> (SETTINGS tab), and the image on the whole screen is the <strong>IMAGE</strong> background in LOOK.</p>",
        "es": "<p>Seis formas de organizar el escenario: <strong>CLÁSICO</strong> (nombre e imagen arriba, footswitches y presets abajo), <strong>MARQUESINA</strong> (el nombre ocupa la pantalla; los footswitches se vuelven una franja de LEDs), <strong>PEDALERA</strong> (footswitches grandes en dos filas, en el orden del pedal), <strong>SECUENCIA</strong> (el preset anterior y el siguiente al lado del actual; tocar lo llama), <strong>TEMPO</strong> (el BPM en letra grande y el reloj) y <strong>MÍNIMO</strong> (solo el preset). Los presets en lista al costado son el CLÁSICO con la barra de presets <strong>AL COSTADO</strong> (pestaña AJUSTES), y la imagen en toda la pantalla es el fondo <strong>IMAGEN</strong> de APARIENCIA.</p>"
       }
      },
      {
       "name": {
        "pt": "Imagem do cabeçalho",
        "en": "Header image",
        "es": "Imagen del encabezado"
       },
       "type": {
        "pt": "imagem",
        "en": "image",
        "es": "imagen"
       },
       "desc": {
        "pt": "<p><strong>À DIREITA</strong>, <strong>À ESQUERDA</strong>, <strong>ATRÁS DO NOME</strong> ou <strong>SEM IMAGEM</strong>. Com a imagem ao lado, <strong>Espaço do nome</strong> divide o cabeçalho de 25 a 75%. Escurecer a imagem do cabeçalho fica na APARÊNCIA, em MAIS OPÇÕES.</p>",
        "en": "<p><strong>RIGHT</strong>, <strong>LEFT</strong>, <strong>BEHIND THE NAME</strong> or <strong>NO IMAGE</strong>. With the image on the side, <strong>Name space</strong> splits the header from 25 to 75%. Dimming the header image is in LOOK, under MORE OPTIONS.</p>",
        "es": "<p><strong>A LA DERECHA</strong>, <strong>A LA IZQUIERDA</strong>, <strong>DETRÁS DEL NOMBRE</strong> o <strong>SIN IMAGEN</strong>. Con la imagen al costado, <strong>Espacio del nombre</strong> divide el encabezado de 25 a 75%. Oscurecer la imagen del encabezado está en APARIENCIA, en MÁS OPCIONES.</p>"
       }
      },
      {
       "name": {
        "pt": "O que os footswitches mostram",
        "en": "What the footswitches show",
        "es": "Qué muestran los footswitches"
       },
       "type": {
        "pt": "escolha",
        "en": "choice",
        "es": "opción"
       },
       "desc": {
        "pt": "<p><strong>ÍCONES DO LIVE</strong>, como o display, ou <strong>FUNDOS DOS PRESETS</strong>: cada footswitch mostra o fundo do preset de mesmo número, e tocar nele chama aquele preset.</p>",
        "en": "<p><strong>LIVE ICONS</strong>, like the display, or <strong>PRESET BACKGROUNDS</strong>: each footswitch shows the background of the preset with the same number, and tapping it calls that preset.</p>",
        "es": "<p><strong>ÍCONOS DEL LIVE</strong>, como el display, o <strong>FONDOS DE LOS PRESETS</strong>: cada footswitch muestra el fondo del preset del mismo número, y tocarlo llama ese preset.</p>"
       }
      },
      {
       "name": {
        "pt": "Footswitches",
        "en": "Footswitches",
        "es": "Footswitches"
       },
       "type": {
        "pt": "arranjo e forma",
        "en": "arrangement and shape",
        "es": "disposición y forma"
       },
       "desc": {
        "pt": "<p>Arranjo: <strong>UMA LINHA</strong> (1 a 6), <strong>COMO NO PEDAL</strong> (duas fileiras) ou <strong>EM COLUNA</strong> (ao lado do nome). Tamanho P, M, G. Forma: <strong>COMO NO DISPLAY</strong>, <strong>CÍRCULO</strong> ou <strong>SÓ LED</strong>. Desligados: <strong>NORMAIS</strong>, <strong>ESCURECIDOS</strong> (o que está ligado salta aos olhos) ou <strong>OCULTOS</strong>.</p>",
        "en": "<p>Arrangement: <strong>ONE ROW</strong> (1 to 6), <strong>LIKE THE PEDAL</strong> (two rows) or <strong>IN A COLUMN</strong> (beside the name). Size S, M, L. Shape: <strong>LIKE THE DISPLAY</strong>, <strong>CIRCLE</strong> or <strong>LED ONLY</strong>. Off footswitches: <strong>NORMAL</strong>, <strong>DIMMED</strong> (what is on stands out) or <strong>HIDDEN</strong>.</p>",
        "es": "<p>Disposición: <strong>UNA FILA</strong> (1 a 6), <strong>COMO EN EL PEDAL</strong> (dos filas) o <strong>EN COLUMNA</strong> (al lado del nombre). Tamaño P, M, G. Forma: <strong>COMO EN EL DISPLAY</strong>, <strong>CÍRCULO</strong> o <strong>SOLO LED</strong>. Apagados: <strong>NORMALES</strong>, <strong>OSCURECIDOS</strong> (lo que está encendido resalta) u <strong>OCULTOS</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Mostrar na tela",
        "en": "Show on screen",
        "es": "Mostrar en pantalla"
       },
       "type": {
        "pt": "chips numerados",
        "en": "numbered chips",
        "es": "chips numerados"
       },
       "desc": {
        "pt": "<p>O número dos footswitches, a barra do LED, <strong>MODO PRESET / LIVE</strong> e o modo amigável. Cada número do chip aponta a peça no desenho; desligada, a peça fica tracejada. Em MAIS OPÇÕES: a legenda embaixo de cada ícone (o MODO ou o COMANDO) e a etiqueta A1 (pequena ou oculta).</p>",
        "en": "<p>The footswitch numbers, the LED bar, <strong>PRESET / LIVE MODE</strong> and the friendly mode. Each chip number points to the piece in the drawing; when off, the piece is dashed. Under MORE OPTIONS: the caption under each icon (the MODE or the COMMAND) and the A1 tag (small or hidden).</p>",
        "es": "<p>El número de los footswitches, la barra del LED, <strong>MODO PRESET / LIVE</strong> y el modo amigable. Cada número del chip señala la pieza en el dibujo; apagada, la pieza queda punteada. En MÁS OPCIONES: la leyenda debajo de cada ícono (el MODO o el COMANDO) y la etiqueta A1 (pequeña u oculta).</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Acionar o footswitch com um toque ou segurando, e segurar o ícone para editar, estão na aba <strong>AJUSTES</strong>, em Acionar com.",
       "en": "Triggering the footswitch with a tap or by holding, and holding the icon to edit it, are in the <strong>SETTINGS</strong> tab, under Trigger by.",
       "es": "Activar el footswitch con un toque o manteniendo, y mantener el ícono para editarlo, están en la pestaña <strong>AJUSTES</strong>, en Activar con."
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba BFMIDI",
      "en": "BFMIDI tab",
      "es": "Pestaña BFMIDI"
     }
    },
    {
     "id": "palco-p2",
     "title": {
      "pt": "Configurações do palco — ESPECIAL",
      "en": "Stage settings — SPECIAL",
      "es": "Configuración del escenario — ESPECIAL"
     },
     "purpose": {
      "pt": "Como o PALCO ESPECIAL mostra a cadeia e os knobs do aparelho.",
      "en": "How the SPECIAL STAGE shows the device's chain and knobs.",
      "es": "Cómo el ESCENARIO ESPECIAL muestra la cadena y los knobs del aparato."
     },
     "shot": "stage-set-p2",
     "fields": [
      {
       "name": {
        "pt": "Layout da tela",
        "en": "Screen layout",
        "es": "Layout de la pantalla"
       },
       "type": {
        "pt": "layout",
        "en": "layout",
        "es": "layout"
       },
       "desc": {
        "pt": "<p><strong>COMPLETO</strong> (preset, cadeia de efeitos e knobs), <strong>SÓ A CADEIA</strong> (blocos grandes; segurar liga e desliga), <strong>SÓ O PRESET</strong> (o nome em letra gigante), <strong>CADEIA LATERAL</strong> (a cadeia em coluna e os knobs ao lado — pede tela de tablet ou computador) e <strong>FAVORITOS</strong> (até oito controles de qualquer bloco, fixos na tela). O Kemper segue a mesma escolha; nele, CADEIA LATERAL e FAVORITOS viram COMPLETO.</p>",
        "en": "<p><strong>FULL</strong> (preset, effects chain and knobs), <strong>CHAIN ONLY</strong> (big blocks; hold to turn on and off), <strong>PRESET ONLY</strong> (the name in giant type), <strong>SIDE CHAIN</strong> (the chain in a column and the knobs beside it — needs a tablet or computer screen) and <strong>FAVORITES</strong> (up to eight controls from any block, fixed on screen). The Kemper follows the same choice; on it, SIDE CHAIN and FAVORITES become FULL.</p>",
        "es": "<p><strong>COMPLETO</strong> (preset, cadena de efectos y knobs), <strong>SOLO LA CADENA</strong> (bloques grandes; mantener enciende y apaga), <strong>SOLO EL PRESET</strong> (el nombre en letra gigante), <strong>CADENA LATERAL</strong> (la cadena en columna y los knobs al lado — pide pantalla de tablet o computadora) y <strong>FAVORITOS</strong> (hasta ocho controles de cualquier bloque, fijos en la pantalla). El Kemper sigue la misma elección; en él, CADENA LATERAL y FAVORITOS pasan a COMPLETO.</p>"
       }
      },
      {
       "name": {
        "pt": "Knobs",
        "en": "Knobs",
        "es": "Knobs"
       },
       "type": {
        "pt": "tamanho, estilo e arranjo",
        "en": "size, style and arrangement",
        "es": "tamaño, estilo y disposición"
       },
       "desc": {
        "pt": "<p>Tamanho P, M, G. Estilo: <strong>ARCO</strong>, <strong>PONTEIRO</strong>, <strong>CHICKEN HEAD</strong>, <strong>BARRA</strong> vertical ou <strong>NÚMERO</strong> grande. Valor <strong>EMBAIXO</strong> ou <strong>DENTRO</strong> do knob. Os que não cabem: <strong>EM LINHA</strong> (páginas com setas) ou <strong>TODOS À VISTA</strong>.</p>",
        "en": "<p>Size S, M, L. Style: <strong>ARC</strong>, <strong>POINTER</strong>, <strong>CHICKEN HEAD</strong>, vertical <strong>BAR</strong> or big <strong>NUMBER</strong>. Value <strong>BELOW</strong> or <strong>INSIDE</strong> the knob. Those that do not fit: <strong>IN A ROW</strong> (pages with arrows) or <strong>ALL IN VIEW</strong>.</p>",
        "es": "<p>Tamaño P, M, G. Estilo: <strong>ARCO</strong>, <strong>PUNTERO</strong>, <strong>CHICKEN HEAD</strong>, <strong>BARRA</strong> vertical o <strong>NÚMERO</strong> grande. Valor <strong>DEBAJO</strong> o <strong>DENTRO</strong> del knob. Los que no caben: <strong>EN FILA</strong> (páginas con flechas) o <strong>TODOS A LA VISTA</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Mostrar na tela",
        "en": "Show on screen",
        "es": "Mostrar en pantalla"
       },
       "type": {
        "pt": "chips numerados",
        "en": "numbered chips",
        "es": "chips numerados"
       },
       "desc": {
        "pt": "<p>O número do preset do aparelho, o botão <strong>SALVAR</strong> (quem não quer correr o risco de gravar no palco pode tirá-lo) e as siglas dos blocos.</p>",
        "en": "<p>The device preset number, the <strong>SAVE</strong> button (if you do not want the risk of saving on stage, remove it) and the block labels.</p>",
        "es": "<p>El número del preset del aparato, el botón <strong>GUARDAR</strong> (quien no quiere arriesgarse a grabar en el escenario puede quitarlo) y las siglas de los bloques.</p>"
       }
      },
      {
       "name": {
        "pt": "Mais opções",
        "en": "More options",
        "es": "Más opciones"
       },
       "type": {
        "pt": "ajustes",
        "en": "adjustments",
        "es": "ajustes"
       },
       "desc": {
        "pt": "<p><strong>Imagem atrás do preset</strong> (a imagem do palco atrás do nome do preset do aparelho); <strong>bloco aberto ao entrar</strong> (o AMP, O ÚLTIMO que você abriu ou O PRIMEIRO LIGADO); <strong>sensibilidade do arraste</strong> dos knobs (fino, normal, rápido); e <strong>ajustes por aparelho</strong> — o layout e os knobs guardados para cada pedal (a dica de cada opção diz para qual aparelho ela vale).</p>",
        "en": "<p><strong>Image behind the preset</strong> (the stage image behind the device preset name); <strong>block open on entry</strong> (the AMP, THE LAST one you opened or THE FIRST ONE ON); knob <strong>drag sensitivity</strong> (fine, normal, fast); and <strong>per-device settings</strong> — the layout and knobs saved for each pedal (each option hint says which device it applies to).</p>",
        "es": "<p><strong>Imagen detrás del preset</strong> (la imagen del escenario detrás del nombre del preset del aparato); <strong>bloque abierto al entrar</strong> (el AMP, EL ÚLTIMO que abriste o EL PRIMERO ENCENDIDO); <strong>sensibilidad del arrastre</strong> de los knobs (fino, normal, rápido); y <strong>ajustes por aparato</strong> — el layout y los knobs guardados para cada pedal (la pista de cada opción dice a qué aparato vale).</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "O visual do PALCO ESPECIAL (as cores do aparelho, as suas ou um painel realista) está na <strong>APARÊNCIA</strong>, em Quem manda no visual. O tempo de segurar para ligar e desligar um bloco está em <strong>AJUSTES</strong>, em Acionar com.",
       "en": "The SPECIAL STAGE look (the device colors, yours or a realistic panel) is in <strong>LOOK</strong>, under Who sets the look. The hold time to turn a block on and off is in <strong>SETTINGS</strong>, under Trigger by.",
       "es": "El aspecto del ESCENARIO ESPECIAL (los colores del aparato, los tuyos o un panel realista) está en <strong>APARIENCIA</strong>, en Quién define el aspecto. El tiempo para mantener y encender o apagar un bloque está en <strong>AJUSTES</strong>, en Activar con."
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba ESPECIAL",
      "en": "SPECIAL tab",
      "es": "Pestaña ESPECIAL"
     }
    },
    {
     "id": "palco-imagens",
     "title": {
      "pt": "As imagens do palco",
      "en": "Stage images",
      "es": "Las imágenes del escenario"
     },
     "purpose": {
      "pt": "Nos aplicativos e no site, a imagem do palco pode ser a da controladora, uma da galeria do app ou uma foto sua. O recorte vale em qualquer caso. A mesma imagem é a do cabeçalho do PALCO BFMIDI, a do fundo de tela cheia (APARÊNCIA › Fundo: IMAGEM) e a da opção Imagem atrás do preset.",
      "en": "In the apps and on the website, the stage image can be the controller one, one from the app gallery or a photo of yours. Cropping works in every case. The same image is the BFMIDI STAGE header image, the full-screen background (LOOK › Background: IMAGE) and the Image behind the preset option.",
      "es": "En las apps y en el sitio, la imagen del escenario puede ser la de la controladora, una de la galería de la app o una foto tuya. El recorte vale en cualquier caso. La misma imagen es la del encabezado del ESCENARIO BFMIDI, la del fondo de pantalla completa (APARIENCIA › Fondo: IMAGEN) y la de la opción Imagen detrás del preset."
     },
     "howto": [
      {
       "pt": "Em <strong>CONFIGURAÇÕES</strong>, abra a categoria <strong>IMAGENS</strong>.",
       "en": "In <strong>SETTINGS</strong>, open the <strong>IMAGES</strong> category.",
       "es": "En <strong>AJUSTES</strong>, abre la categoría <strong>IMÁGENES</strong>."
      },
      {
       "pt": "Escolha se vale para <strong>TODOS OS PRESETS</strong> ou <strong>SÓ O A1</strong> (o preset atual).",
       "en": "Choose whether it applies to <strong>ALL PRESETS</strong> or <strong>ONLY A1</strong> (the current preset).",
       "es": "Elige si vale para <strong>TODOS LOS PRESETS</strong> o <strong>SOLO A1</strong> (el preset actual)."
      },
      {
       "pt": "Toque em <strong>Do display</strong>, numa imagem da galeria ou em <strong>ENVIAR FOTO</strong>.",
       "en": "Tap <strong>From display</strong>, an image from the gallery or <strong>UPLOAD PHOTO</strong>.",
       "es": "Toca <strong>Del display</strong>, una imagen de la galería o <strong>SUBIR FOTO</strong>."
      },
      {
       "pt": "Em <strong>RECORTE DA IMAGEM</strong>, arraste para escolher a parte que aparece e ajuste o <strong>ZOOM</strong>.",
       "en": "In <strong>IMAGE CROP</strong>, drag to choose which part shows and adjust the <strong>ZOOM</strong>.",
       "es": "En <strong>RECORTE DE LA IMAGEN</strong>, arrastra para elegir la parte que aparece y ajusta el <strong>ZOOM</strong>."
      }
     ],
     "shot": "stage-set-img",
     "fields": [
      {
       "name": {
        "pt": "Fotos suas",
        "en": "Your photos",
        "es": "Tus fotos"
       },
       "type": {
        "pt": "apps",
        "en": "apps",
        "es": "apps"
       },
       "desc": {
        "pt": "<p>As fotos enviadas são reduzidas e guardadas só no aplicativo, neste aparelho — <strong>nunca vão para a controladora</strong> e não ocupam a memória de imagens dela. O X no canto apaga a foto.</p>",
        "en": "<p>Uploaded photos are scaled down and stored only in the app, on this device — <strong>they never go to the controller</strong> and don't use up its image memory. The X in the corner deletes the photo.</p>",
        "es": "<p>Las fotos subidas se reducen y se guardan solo en la app, en este aparato — <strong>nunca van a la controladora</strong> y no ocupan su memoria de imágenes. La X de la esquina borra la foto.</p>"
       }
      },
      {
       "name": {
        "pt": "Galeria do app",
        "en": "App gallery",
        "es": "Galería de la app"
       },
       "type": {
        "pt": "apps",
        "en": "apps",
        "es": "apps"
       },
       "desc": {
        "pt": "<p>Fundos prontos (aço, luzes, fumaça, galáxia, holofotes, neon, pôr do sol, tablado) que vêm com o editor, nos aplicativos e no site.</p>",
        "en": "<p>Ready-made backgrounds (steel, lights, smoke, galaxy, spotlights, neon, sunset, stage floor) that come with the editor, in the apps and on the website.</p>",
        "es": "<p>Fondos listos (acero, luces, humo, galaxia, reflectores, neón, atardecer, tarima) que vienen con el editor, en las apps y en el sitio.</p>"
       }
      },
      {
       "name": {
        "pt": "Fora da controladora",
        "en": "Outside the controller",
        "es": "Fuera de la controladora"
       },
       "type": {
        "pt": "limitação",
        "en": "limitation",
        "es": "limitación"
       },
       "desc": {
        "pt": "<p>O Modo Palco não aparece no editor aberto pela própria controladora. Nos aplicativos e no site ele está completo, com a galeria e as suas fotos.</p>",
        "en": "<p>Stage Mode does not appear in the editor opened from the controller itself. In the apps and on the website it is complete, with the gallery and your photos.</p>",
        "es": "<p>El Modo Escenario no aparece en el editor abierto desde la propia controladora. En las apps y en el sitio está completo, con la galería y tus fotos.</p>"
       }
      },
      {
       "name": {
        "pt": "Recorte",
        "en": "Crop",
        "es": "Recorte"
       },
       "type": {
        "pt": "ajuste",
        "en": "adjustment",
        "es": "ajuste"
       },
       "desc": {
        "pt": "<p>Cada imagem guarda o seu enquadramento: arraste para escolher o ponto, use o zoom (100 a 300%) e <strong>CENTRALIZAR</strong> para voltar ao meio.</p>",
        "en": "<p>Each image keeps its own framing: drag to choose the focus point, use the zoom (100 to 300%) and <strong>CENTER</strong> to go back to the middle.</p>",
        "es": "<p>Cada imagen guarda su propio encuadre: arrastra para elegir el punto, usa el zoom (100 a 300%) y <strong>CENTRAR</strong> para volver al centro.</p>"
       }
      },
      {
       "name": {
        "pt": "Sempre a imagem da tela PRESET",
        "en": "Always the PRESET screen image",
        "es": "Siempre la imagen de la pantalla PRESET"
       },
       "type": {
        "pt": "interruptor",
        "en": "switch",
        "es": "interruptor"
       },
       "desc": {
        "pt": "<p>Ligada (padrão), a imagem do palco é o fundo da tela PRESET mesmo com o pedal em LIVE. Desligada, em LIVE aparece o fundo da tela LIVE. Só vale quando a imagem vem do display da controladora.</p>",
        "en": "<p>On (default), the stage image is the PRESET screen background even with the pedal in LIVE. Off, in LIVE the LIVE screen background shows. Only applies when the image comes from the controller display.</p>",
        "es": "<p>Activada (predeterminado), la imagen del escenario es el fondo de la pantalla PRESET aun con el pedal en LIVE. Desactivada, en LIVE aparece el fondo de la pantalla LIVE. Solo vale cuando la imagen viene del display de la controladora.</p>"
       }
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba IMAGENS",
      "en": "IMAGES tab",
      "es": "Pestaña IMÁGENES"
     }
    },
    {
     "id": "palco-geral",
     "title": {
      "pt": "Configurações do palco — AJUSTES",
      "en": "Stage settings — SETTINGS",
      "es": "Configuración del escenario — AJUSTES"
     },
     "purpose": {
      "pt": "Como a tela se comporta e como se toca nela, nos dois palcos.",
      "en": "How the screen behaves and how you touch it, on both stages.",
      "es": "Cómo se comporta la pantalla y cómo se toca, en los dos escenarios."
     },
     "shot": "stage-set-geral",
     "fields": [
      {
       "name": {
        "pt": "Barra de presets da BFMIDI",
        "en": "BFMIDI preset bar",
        "es": "Barra de presets de la BFMIDI"
       },
       "type": {
        "pt": "barra",
        "en": "bar",
        "es": "barra"
       },
       "desc": {
        "pt": "<p>A fileira para trocar de preset, nos dois palcos. Ligada, escolha o que os botões mostram (<strong>NÚMERO + NOME</strong>, <strong>SÓ NÚMERO</strong> ou <strong>SÓ NOME</strong>), a posição (<strong>EMBAIXO</strong>, <strong>EM CIMA</strong> ou <strong>NA LATERAL</strong>) e o tamanho (P, M, G).</p>",
        "en": "<p>The row used to change presets, on both stages. When on, choose what the buttons show (<strong>NUMBER + NAME</strong>, <strong>NUMBER ONLY</strong> or <strong>NAME ONLY</strong>), the position (<strong>BOTTOM</strong>, <strong>TOP</strong> or <strong>SIDE</strong>) and the size (S, M, L).</p>",
        "es": "<p>La fila para cambiar de preset, en los dos escenarios. Activada, elige qué muestran los botones (<strong>NÚMERO + NOMBRE</strong>, <strong>SOLO NÚMERO</strong> o <strong>SOLO NOMBRE</strong>), la posición (<strong>ABAJO</strong>, <strong>ARRIBA</strong> o <strong>AL COSTADO</strong>) y el tamaño (P, M, G).</p>"
       }
      },
      {
       "name": {
        "pt": "Acionar com",
        "en": "Trigger by",
        "es": "Activar con"
       },
       "type": {
        "pt": "segurança",
        "en": "safety",
        "es": "seguridad"
       },
       "desc": {
        "pt": "<p><strong>UM TOQUE</strong> ou <strong>SEGURAR</strong>, para não trocar de preset nem acionar um footswitch sem querer — vale para a barra de presets e para os footswitches da tela (PERSONALIZAR separa os dois e tem DESLIGADO, em que os footswitches só mostram o estado). <strong>Tempo de segurar</strong>: 0,3 s, 0,45 s (padrão), 0,7 s ou 1 s — o mesmo para presets, footswitches e o liga/desliga dos blocos do PALCO ESPECIAL. <strong>Segurar o ícone</strong>: EDITAR O FOOTSWITCH abre as configurações MIDI dele ao lado do palco.</p>",
        "en": "<p><strong>ONE TAP</strong> or <strong>HOLD</strong>, to avoid changing preset or triggering a footswitch by accident — applies to the preset bar and to the screen footswitches (CUSTOMIZE separates the two and has OFF, where the footswitches only show their state). <strong>Hold time</strong>: 0.3 s, 0.45 s (default), 0.7 s or 1 s — the same for presets, footswitches and turning SPECIAL STAGE blocks on and off. <strong>Hold the icon</strong>: EDIT THE FOOTSWITCH opens its MIDI settings beside the stage.</p>",
        "es": "<p><strong>UN TOQUE</strong> o <strong>MANTENER</strong>, para no cambiar de preset ni activar un footswitch sin querer — vale para la barra de presets y para los footswitches de la pantalla (PERSONALIZAR separa los dos y tiene DESACTIVADO, en el que los footswitches solo muestran el estado). <strong>Tiempo para mantener</strong>: 0,3 s, 0,45 s (predeterminado), 0,7 s o 1 s — el mismo para presets, footswitches y encender/apagar los bloques del ESCENARIO ESPECIAL. <strong>Mantener el ícono</strong>: EDITAR EL FOOTSWITCH abre su configuración MIDI al lado del escenario.</p>"
       }
      },
      {
       "name": {
        "pt": "Trava de toque",
        "en": "Touch lock",
        "es": "Bloqueo táctil"
       },
       "type": {
        "pt": "segurança",
        "en": "safety",
        "es": "seguridad"
       },
       "desc": {
        "pt": "<p>Em <strong>SEGURAR PARA DESTRAVAR</strong> o palco abre travado: toques em footswitch, preset, bloco e knob não fazem nada. Segure o cadeado no canto para destravar; 8 segundos depois do último toque ele trava de novo (uma linha embaixo mostra o tempo).</p>",
        "en": "<p>With <strong>HOLD TO UNLOCK</strong> the stage opens locked: touches on footswitches, presets, blocks and knobs do nothing. Hold the padlock in the corner to unlock; 8 seconds after the last touch it locks again (a line at the bottom shows the time left).</p>",
        "es": "<p>En <strong>MANTENER PARA DESBLOQUEAR</strong> el escenario abre bloqueado: los toques en footswitch, preset, bloque y knob no hacen nada. Mantén el candado de la esquina para desbloquear; 8 segundos después del último toque se bloquea de nuevo (una línea abajo muestra el tiempo).</p>"
       }
      },
      {
       "name": {
        "pt": "Barra de cima",
        "en": "Top bar",
        "es": "Barra superior"
       },
       "type": {
        "pt": "chips e tempo",
        "en": "chips and time",
        "es": "chips y tiempo"
       },
       "desc": {
        "pt": "<p>O que a barra de cima mostra: conexão, BPM e relógio (o relógio vem desligado). E quanto tempo ela fica à mostra: 2, 4 ou 8 segundos, ou FIXA (sempre visível, com o palco começando embaixo dela).</p>",
        "en": "<p>What the top bar shows: connection, BPM and clock (the clock is off by default). And how long it stays visible: 2, 4 or 8 seconds, or FIXED (always visible, with the stage starting below it).</p>",
        "es": "<p>Lo que muestra la barra superior: conexión, BPM y reloj (el reloj viene apagado). Y cuánto tiempo queda a la vista: 2, 4 u 8 segundos, o FIJA (siempre visible, con el escenario empezando debajo de ella).</p>"
       }
      },
      {
       "name": {
        "pt": "Aparelho",
        "en": "Device",
        "es": "Aparato"
       },
       "type": {
        "pt": "interruptores",
        "en": "switches",
        "es": "interruptores"
       },
       "desc": {
        "pt": "<p><strong>Manter a tela acesa</strong> (ligado por padrão, nos aparelhos e navegadores que permitem), <strong>Vibrar ao tocar</strong> e <strong>Desempenho</strong>: AUTOMÁTICO (padrão) escolhe pelo aparelho; LEVE tira desfoque, brilhos e animações, para celular mais fraco ou para poupar bateria; COMPLETO mantém tudo.</p>",
        "en": "<p><strong>Keep the screen on</strong> (on by default, on devices and browsers that allow it), <strong>Vibrate on touch</strong> and <strong>Performance</strong>: AUTO (default) decides by device; LIGHT removes blur, glows and animations, for slower phones or to save battery; FULL keeps everything.</p>",
        "es": "<p><strong>Mantener la pantalla encendida</strong> (activado por defecto, en los equipos y navegadores que lo permiten), <strong>Vibrar al tocar</strong> y <strong>Rendimiento</strong>: AUTOMÁTICO (predeterminado) elige según el aparato; LIGERO quita desenfoque, brillos y animaciones, para celulares más lentos o para ahorrar batería; COMPLETO mantiene todo.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Tudo nas configurações do palco fica salvo só neste aplicativo, neste aparelho. <strong>RESTAURAR PADRÃO</strong> volta os ajustes de fábrica sem apagar as imagens escolhidas.",
       "en": "Everything in the stage settings is saved only in this app, on this device. <strong>RESTORE DEFAULTS</strong> brings back the factory settings without erasing the images you chose.",
       "es": "Todo en la configuración del escenario se guarda solo en esta app, en este aparato. <strong>RESTAURAR PREDETERMINADO</strong> vuelve a los ajustes de fábrica sin borrar las imágenes elegidas."
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba AJUSTES",
      "en": "SETTINGS tab",
      "es": "Pestaña AJUSTES"
     }
    },
    {
     "id": "palco-perfis",
     "title": {
      "pt": "Perfis e visuais prontos",
      "en": "Profiles and ready-made looks",
      "es": "Perfiles y visuales listos"
     },
     "purpose": {
      "pt": "Guarde até seis jeitos de deixar o palco (Ensaio, Show, Estúdio) e passe de um para o outro com um toque. Os visuais prontos ficam na APARÊNCIA.",
      "en": "Save up to six ways of setting the stage (Rehearsal, Show, Studio) and switch between them with one tap. The ready-made looks are in LOOK.",
      "es": "Guarda hasta seis formas de dejar el escenario (Ensayo, Show, Estudio) y pasa de una a otra con un toque. Los visuales listos están en APARIENCIA."
     },
     "howto": [
      {
       "pt": "Em <strong>CONFIGURAÇÕES</strong>, abra a categoria <strong>PERFIS</strong>.",
       "en": "In <strong>SETTINGS</strong>, open the <strong>PROFILES</strong> category.",
       "es": "En <strong>AJUSTES</strong>, abre la categoría <strong>PERFILES</strong>."
      },
      {
       "pt": "Toque em <strong>NOVO</strong> (começa do padrão) ou em <strong>DUPLICAR</strong> (cópia do perfil marcado) e depois em <strong>RENOMEAR</strong> para dar um nome.",
       "en": "Tap <strong>NEW</strong> (starts from the default) or <strong>DUPLICATE</strong> (a copy of the selected profile), then <strong>RENAME</strong> to give it a name.",
       "es": "Toca <strong>NUEVO</strong> (empieza del predeterminado) o <strong>DUPLICAR</strong> (copia del perfil marcado) y luego <strong>RENOMBRAR</strong> para darle un nombre."
      },
      {
       "pt": "Ajuste o palco como quiser: tudo o que você mudar fica guardado no perfil marcado.",
       "en": "Set the stage up the way you want: everything you change is kept in the selected profile.",
       "es": "Ajusta el escenario como quieras: todo lo que cambies queda guardado en el perfil marcado."
      },
      {
       "pt": "Para trocar, toque no perfil na lista — ou, com as configurações fechadas, na pílula com o nome do perfil na barra de cima (ela aparece quando há dois perfis ou mais).",
       "en": "To switch, tap the profile in the list — or, with the settings closed, the pill with the profile name on the top bar (it shows up when there are two or more profiles).",
       "es": "Para cambiar, toca el perfil en la lista — o, con los ajustes cerrados, la píldora con el nombre del perfil en la barra de arriba (aparece cuando hay dos perfiles o más)."
      }
     ],
     "shot": "stage-set-perfis",
     "fields": [
      {
       "name": {
        "pt": "Seus perfis",
        "en": "Your profiles",
        "es": "Tus perfiles"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p>Até <strong>seis</strong>. Cada perfil guarda todas as opções do palco: layouts, cores, tamanhos, o que mostrar e o jeito de tocar. As fotos enviadas, os recortes e a escolha de em qual palco abrir valem para todos.</p>",
        "en": "<p>Up to <strong>six</strong>. Each profile keeps all the stage options: layouts, colors, sizes, what to show and how touch works. Uploaded photos, crops and the choice of which stage to open apply to all of them.</p>",
        "es": "<p>Hasta <strong>seis</strong>. Cada perfil guarda todas las opciones del escenario: diseños, colores, tamaños, qué mostrar y la forma de tocar. Las fotos subidas, los recortes y la elección de en qué escenario abrir valen para todos.</p>"
       }
      },
      {
       "name": {
        "pt": "Exportar e importar",
        "en": "Export and import",
        "es": "Exportar e importar"
       },
       "type": {
        "pt": "arquivo",
        "en": "file",
        "es": "archivo"
       },
       "desc": {
        "pt": "<p><strong>EXPORTAR</strong> salva o perfil marcado num arquivo; <strong>IMPORTAR</strong> lê esse arquivo em outro aparelho — do celular para o tablet, por exemplo. As fotos não vão no arquivo: no outro aparelho, escolha a imagem de novo.</p>",
        "en": "<p><strong>EXPORT</strong> saves the selected profile to a file; <strong>IMPORT</strong> reads that file on another device — from the phone to the tablet, for example. Photos are not included in the file: choose the image again on the other device.</p>",
        "es": "<p><strong>EXPORTAR</strong> guarda el perfil marcado en un archivo; <strong>IMPORTAR</strong> lee ese archivo en otro aparato — del celular a la tablet, por ejemplo. Las fotos no van en el archivo: en el otro aparato, elige la imagen de nuevo.</p>"
       }
      },
      {
       "name": {
        "pt": "Apagar",
        "en": "Delete",
        "es": "Borrar"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Pede um segundo toque (<strong>APAGAR MESMO?</strong>) e apaga o perfil marcado. O último perfil não pode ser apagado.</p>",
        "en": "<p>Asks for a second tap (<strong>REALLY DELETE?</strong>) and deletes the selected profile. The last profile cannot be deleted.</p>",
        "es": "<p>Pide un segundo toque (<strong>¿BORRAR DE VERDAD?</strong>) y borra el perfil marcado. El último perfil no se puede borrar.</p>"
       }
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba PERFIS",
      "en": "PROFILES tab",
      "es": "Pestaña PERFILES"
     }
    }
   ]
  },
  {
   "id": "setlist",
   "icon": "setlist",
   "page": 4,
   "title": {
    "pt": "Modo Setlist",
    "en": "Setlist Mode",
    "es": "Modo Setlist"
   },
   "summary": {
    "pt": "As músicas do show em ordem, com as partes, as cifras e o som de cada parte, na tela e no pé.",
    "en": "The songs of the show in order, with their parts, chords and the sound of each part, on screen and under your foot.",
    "es": "Las canciones del show en orden, con las partes, los acordes y el sonido de cada parte, en la pantalla y en el pie."
   },
   "intro": {
    "pt": "<p>No <strong>MODO SETLIST</strong> você monta o show música por música: cola a cifra, separa as partes e diz qual preset cada parte chama. Na hora de tocar, a tela mostra a música em letra grande, e um toque ou uma pisada passa para a próxima parte, já com o som dela.</p><p>Ele existe nos <strong>aplicativos</strong> da BFMiDi (Android, iPhone/iPad, Mac e Windows) e no <strong>editor do site</strong>, inclusive instalado como ícone. O único lugar onde ele não aparece é o editor aberto pela própria controladora (<code>http://192.168.4.1</code> ou <code>http://bfmidi.local</code>). No site, a tela fala com o pedal pelo <strong>cabo USB</strong> (Chrome ou Edge no computador). Sem pedal, serve para montar, ler e ensaiar.</p><p>As músicas e os setlists ficam <strong>no aparelho onde você montou</strong>, não na controladora. Para levar a outro aparelho, ou só para não perder, use o <a href=\"#setlist/palco-setlist-backup\">backup do setlist</a>.</p><p>O preset e os footswitches em tela cheia, sem músicas, ficam no <a href=\"#palco\">Modo Palco</a>, que tem capítulo próprio.</p>",
    "en": "<p>In <strong>SETLIST MODE</strong> you build the show song by song: paste the chords, split the parts and say which preset each part calls. When it's time to play, the screen shows the song in big letters, and one tap or one stomp moves to the next part, already with its sound.</p><p>It exists in the BFMiDi <strong>apps</strong> (Android, iPhone/iPad, Mac and Windows) and in the <strong>website editor</strong>, installed as an icon or not. The only place it does not appear is the editor opened from the controller itself (<code>http://192.168.4.1</code> or <code>http://bfmidi.local</code>). On the website, the screen talks to the pedal over the <strong>USB cable</strong> (Chrome or Edge on a computer). Without a pedal, it is for building, reading and rehearsing.</p><p>Songs and setlists stay <strong>on the device where you built them</strong>, not on the controller. To take them to another device, or just not to lose them, use the <a href=\"#setlist/palco-setlist-backup\">setlist backup</a>.</p><p>The preset and the footswitches in full screen, without songs, are in <a href=\"#palco\">Stage Mode</a>, which has its own chapter.</p>",
    "es": "<p>En el <strong>MODO SETLIST</strong> armas el show canción por canción: pegas los acordes, separas las partes y dices qué preset llama cada parte. A la hora de tocar, la pantalla muestra la canción en letras grandes, y un toque o una pisada pasa a la parte siguiente, ya con su sonido.</p><p>Existe en las <strong>apps</strong> de la BFMiDi (Android, iPhone/iPad, Mac y Windows) y en el <strong>editor del sitio web</strong>, también instalado como icono. El único lugar donde no aparece es el editor abierto desde la propia controladora (<code>http://192.168.4.1</code> o <code>http://bfmidi.local</code>). En el sitio, la pantalla habla con el pedal por el <strong>cable USB</strong> (Chrome o Edge en la computadora). Sin pedal, sirve para armar, leer y ensayar.</p><p>Las canciones y los setlists quedan <strong>en el aparato donde los armaste</strong>, no en la controladora. Para llevarlos a otro aparato, o solo para no perderlos, usa el <a href=\"#setlist/palco-setlist-backup\">backup del setlist</a>.</p><p>El preset y los footswitches en pantalla completa, sin canciones, están en el <a href=\"#palco\">Modo Escenario</a>, que tiene su propio capítulo.</p>"
   },
   "cards": [
    {
     "id": "palco-setlist",
     "title": {
      "pt": "Abrir o setlist: a música, as partes e as cifras",
      "en": "Opening the setlist: the song, its parts and chords",
      "es": "Abrir el setlist: la canción, las partes y los acordes"
     },
     "purpose": {
      "pt": "A música atual em letra grande, as partes dela em ordem (INTRO, VERSO, REFRÃO…) com o preset que cada uma chama, e as cifras ou as anotações da parte que está tocando.",
      "en": "The current song in big letters, its parts in order (INTRO, VERSE, CHORUS…) with the preset each one calls, and the chords or notes of the part that is playing.",
      "es": "La canción actual en letras grandes, sus partes en orden (INTRO, ESTROFA, ESTRIBILLO…) con el preset que llama cada una, y los acordes o las notas de la parte que está sonando."
     },
     "howto": [
      {
       "pt": "Na tela PRESET, toque em <strong>SETLIST</strong>: abre a lista do show, onde você monta as músicas. O botão <strong>Palco</strong> entra nesta tela. Já está no palco? Use o botão <strong>PALCO ↔ SETLIST</strong>, no canto direito.",
       "en": "On the PRESET screen, tap <strong>SETLIST</strong>: the show list opens, where you build the songs. The <strong>Stage</strong> button enters this screen. Already on the stage? Use the <strong>STAGE ↔ SETLIST</strong> button in the right corner.",
       "es": "En la pantalla PRESET, toca <strong>SETLIST</strong>: se abre la lista del show, donde armas las canciones. El botón <strong>Escenario</strong> entra en esta pantalla. ¿Ya estás en el escenario? Usa el botón <strong>ESCENARIO ↔ SETLIST</strong>, en la esquina derecha."
      },
      {
       "pt": "Primeira vez? A lista começa vazia: <strong>+ Música</strong> recebe a cifra colada e <strong>Nota</strong> guarda um lembrete. O primeiro setlist se chama <strong>Meu setlist</strong>, e você pode mudar o nome.",
       "en": "First time? The list starts empty: <strong>+ Song</strong> takes the pasted chords and <strong>Note</strong> keeps a reminder. The first setlist is called <strong>My setlist</strong>, and you can rename it.",
       "es": "¿Primera vez? La lista empieza vacía: <strong>+ Canción</strong> recibe los acordes pegados y <strong>Nota</strong> guarda un recordatorio. El primer setlist se llama <strong>Mi setlist</strong>, y puedes cambiarle el nombre."
      },
      {
       "pt": "Toque numa parte para ver as cifras (ou as anotações) dela e chamar o preset, se ela tiver um. As setas do rodapé trocam de música <strong>sem</strong> chamar preset — pela tela você pode só estar olhando a próxima.",
       "en": "Tap a part to see its chords (or notes) and call its preset, if it has one. The footer arrows change songs <strong>without</strong> calling a preset — on screen you may just be looking at the next one.",
       "es": "Toca una parte para ver sus acordes (o notas) y llamar su preset, si tiene uno. Las flechas del pie cambian de canción <strong>sin</strong> llamar preset — en la pantalla puede que solo estés mirando la próxima."
      },
      {
       "pt": "<strong>EDITAR</strong>, no cabeçalho, abre a página da música na parte que está na tela. O botão <strong>☰</strong> ao lado leva a MINHAS MÚSICAS e MEUS SETLISTS, ou cria uma música, uma nota ou um setlist.",
       "en": "<strong>EDIT</strong>, in the header, opens the song page at the part shown on screen. The <strong>☰</strong> button next to it takes you to MY SONGS and MY SETLISTS, or creates a song, a note or a setlist.",
       "es": "<strong>EDITAR</strong>, en el encabezado, abre la página de la canción en la parte que está en la pantalla. El botón <strong>☰</strong> de al lado lleva a MIS CANCIONES y MIS SETLISTS, o crea una canción, una nota o un setlist."
      }
     ],
     "shot": "stage-sl",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-head",
       "label": {
        "pt": "música atual",
        "en": "current song",
        "es": "canción actual"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-parts",
       "label": {
        "pt": "partes",
        "en": "parts",
        "es": "partes"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-notes",
       "label": {
        "pt": "cifras ou anotações",
        "en": "chords or notes",
        "es": "acordes o notas"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-foot",
       "label": {
        "pt": "músicas vizinhas",
        "en": "nearby songs",
        "es": "canciones vecinas"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-head-acts .bf-sl-chip:last-child",
       "label": {
        "pt": "EDITAR esta música",
        "en": "EDIT this song",
        "es": "EDITAR esta canción"
       }
      },
      {
       "n": 6,
       "sel": ".bf-stage-handle",
       "at": "c",
       "label": {
        "pt": "barra: selo e EDITAR SETLIST",
        "en": "bar: badge and EDIT SETLIST",
        "es": "barra: sello y EDITAR SETLIST"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O selo da barra",
        "en": "The bar badge",
        "es": "El sello de la barra"
       },
       "type": {
        "pt": "estado",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p><strong>NA CONTROLADORA</strong>: a controladora recebeu as partes da música e os comandos do pé funcionam. <strong>SÓ NO APP</strong>: sem conexão, modo offline ou firmware antigo — a tela acompanha o preset que está tocando, mas o pé não sabe do setlist. Toque no selo para ver a explicação.</p>",
        "en": "<p><strong>ON THE CONTROLLER</strong>: the controller received the song’s parts and the foot commands work. <strong>APP ONLY</strong>: no connection, offline mode or old firmware — the screen follows the preset that is playing, but your foot doesn’t know about the setlist. Tap the badge for the explanation.</p>",
        "es": "<p><strong>EN LA CONTROLADORA</strong>: la controladora recibió las partes de la canción y los comandos del pie funcionan. <strong>SOLO EN LA APP</strong>: sin conexión, modo offline o firmware antiguo — la pantalla sigue al preset que está sonando, pero el pie no sabe del setlist. Toca el sello para ver la explicación.</p>"
       }
      },
      {
       "name": {
        "pt": "Acompanhamento automático",
        "en": "Automatic following",
        "es": "Seguimiento automático"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Trocou de preset por fora (um footswitch comum, o editor)? A tela marca sozinha a parte cujo preset é o que está tocando. Preset que nenhuma parte usa aparece como <strong>FORA DO SETLIST</strong>, e PRÓXIMA PARTE continua da última parte conhecida.</p><p>Numa música em que nenhuma parte chama preset (só cifras), não existe FORA DO SETLIST: a tela fica na parte que você tocou por último.</p>",
        "en": "<p>Changed presets some other way (a regular footswitch, the editor)? The screen marks on its own the part whose preset is the one playing. A preset no part uses shows <strong>OUT OF THE SETLIST</strong>, and NEXT PART continues from the last known part.</p><p>In a song where no part calls a preset (chords only), there is no OUT OF THE SETLIST: the screen stays on the part you tapped last.</p>",
        "es": "<p>¿Cambiaste de preset por otro lado (un footswitch común, el editor)? La pantalla marca sola la parte cuyo preset es el que está sonando. Un preset que ninguna parte usa aparece como <strong>FUERA DEL SETLIST</strong>, y PRÓXIMA PARTE sigue desde la última parte conocida.</p><p>En una canción en la que ninguna parte llama preset (solo acordes), no existe FUERA DEL SETLIST: la pantalla queda en la parte que tocaste por último.</p>"
       }
      },
      {
       "name": {
        "pt": "Dicas da primeira vez",
        "en": "First-time tips",
        "es": "Consejos de la primera vez"
       },
       "type": {
        "pt": "ajuda",
        "en": "help",
        "es": "ayuda"
       },
       "desc": {
        "pt": "<p>Na primeira música aberta no palco, três dicas curtas aparecem uma de cada vez (<strong>PULAR</strong> fecha). Elas não voltam sozinhas: estão em <strong>AJUDA</strong>, no menu ⋯ da lista do show, junto com os comandos do pé.</p>",
        "en": "<p>On the first song opened on stage, three short tips show up one at a time (<strong>SKIP</strong> closes them). They don’t come back on their own: they are in <strong>HELP</strong>, in the ⋯ menu of the show list, together with the foot commands.</p>",
        "es": "<p>En la primera canción abierta en el escenario, tres consejos cortos aparecen uno a la vez (<strong>SALTAR</strong> los cierra). No vuelven solos: están en <strong>AYUDA</strong>, en el menú ⋯ de la lista del show, junto con los comandos del pie.</p>"
       }
      },
      {
       "name": {
        "pt": "Só com o app aberto",
        "en": "Only with the app open",
        "es": "Solo con la app abierta"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>A controladora guarda só a música atual e as vizinhas, na memória, e <strong>esquece tudo</strong> ao fechar o palco ou depois de 15 s sem notícia do app (segundo plano, tela apagada, conexão caída). Nada se perde: o setlist mora no app, e ao reconectar ele é mandado de novo. A tela fica acesa enquanto o setlist estiver aberto.</p><p>Trocar para o PALCO BFMIDI ou o ESPECIAL no meio da música não desliga o setlist: só fechar o palco.</p>",
        "en": "<p>The controller keeps only the current song and its neighbors, in memory, and <strong>forgets everything</strong> when you close the stage or after 15 s without hearing from the app (background, screen off, lost connection). Nothing is lost: the setlist lives in the app, and on reconnecting it is sent again. The screen stays on while the setlist is open.</p><p>Switching to the BFMIDI or SPECIAL stage in the middle of a song doesn’t turn the setlist off: only closing the stage does.</p>",
        "es": "<p>La controladora guarda solo la canción actual y las vecinas, en la memoria, y <strong>olvida todo</strong> al cerrar el escenario o después de 15 s sin noticias de la app (segundo plano, pantalla apagada, conexión caída). Nada se pierde: el setlist vive en la app, y al reconectar se envía de nuevo. La pantalla queda encendida mientras el setlist esté abierto.</p><p>Cambiar al escenario BFMIDI o ESPECIAL en medio de la canción no apaga el setlist: solo cerrar el escenario.</p>"
       }
      },
      {
       "name": {
        "pt": "O nome da parte na controladora",
        "en": "The part name on the controller",
        "es": "El nombre de la parte en la controladora"
       },
       "type": {
        "pt": "tela do pedal",
        "en": "pedal screen",
        "es": "pantalla del pedal"
       },
       "desc": {
        "pt": "<p>Com <strong>Bank na troca de preset</strong> ligado (CONFIGURAÇÕES › TELA), o card que aparece na tela da controladora mostra o nome da parte em cima do preset — por exemplo <strong>REFRAO</strong> sobre <strong>D4</strong> — também quando duas partes usam o mesmo preset. O nome vai sem acento e com até 12 letras.</p>",
        "en": "<p>With <strong>Bank on preset change</strong> on (SETTINGS › SCREEN), the card that appears on the controller’s screen shows the part name above the preset — for example <strong>CHORUS</strong> over <strong>D4</strong> — also when two parts use the same preset. The name goes without accents and with up to 12 letters.</p>",
        "es": "<p>Con <strong>Bank al cambiar de preset</strong> activado (CONFIGURACIÓN › PANTALLA), la tarjeta que aparece en la pantalla de la controladora muestra el nombre de la parte encima del preset — por ejemplo <strong>ESTRIBILLO</strong> sobre <strong>D4</strong> — también cuando dos partes usan el mismo preset. El nombre va sin acentos y con hasta 12 letras.</p>"
       }
      }
     ],
     "group": {
      "pt": "A tela do show",
      "en": "The show screen",
      "es": "La pantalla del show"
     },
     "nav": {
      "pt": "A tela do setlist",
      "en": "The setlist screen",
      "es": "La pantalla del setlist"
     },
     "see": [
      "palco-setlist-editor",
      "palco-setlist-pe",
      "cfg-editor"
     ]
    },
    {
     "id": "palco-setlist-pe",
     "title": {
      "pt": "Controlar o setlist com o pé",
      "en": "Controlling the setlist with your foot",
      "es": "Controlar el setlist con el pie"
     },
     "purpose": {
      "pt": "Os footswitches nunca mudam sozinhos: você escolhe em qual gesto de qual footswitch põe cada comando de setlist — ou não põe nenhum.",
      "en": "The footswitches never change on their own: you choose which gesture of which footswitch gets each setlist command — or none at all.",
      "es": "Los footswitches nunca cambian solos: tú eliges en qué gesto de qué footswitch pones cada comando de setlist — o ninguno."
     },
     "howto": [
      {
       "pt": "Nos footswitches do BANK: <strong>CONFIGURAÇÕES › BANCOS › CHAMADA</strong>, ações <strong>SETLIST: …</strong> no CLICK ou no LONG CLICK.",
       "en": "On the BANK footswitches: <strong>SETTINGS › BANKS › PRESET CALL</strong>, the <strong>SETLIST: …</strong> actions on CLICK or LONG CLICK.",
       "es": "En los footswitches del BANK: <strong>CONFIGURACIÓN › BANCOS › LLAMADA</strong>, acciones <strong>SETLIST: …</strong> en el CLICK o en LONG CLICK."
      },
      {
       "pt": "Num footswitch do LIVE, do FS GLOBAL ou num externo: nas listas de CC, depois dos comandos de navegação, vem o grupo <strong>── SETLIST ──</strong>.",
       "en": "On a LIVE, GLOBAL FS or external footswitch: in the CC lists, after the navigation commands, comes the <strong>── SETLIST ──</strong> group.",
       "es": "En un footswitch del LIVE, del FS GLOBAL o externo: en las listas de CC, después de los comandos de navegación, viene el grupo <strong>── SETLIST ──</strong>."
      },
      {
       "pt": "No mesmo grupo, <strong>STAGE / SETLIST SCREEN</strong> troca a tela do app entre o PALCO e o SETLIST a cada toque — pra ir das letras e cifras aos knobs sem tirar a mão do instrumento.",
       "en": "In the same group, <strong>STAGE / SETLIST SCREEN</strong> switches the app screen between the STAGE and the SETLIST with each tap — to go from lyrics and chords to the knobs without taking your hands off the instrument.",
       "es": "En el mismo grupo, <strong>STAGE / SETLIST SCREEN</strong> cambia la pantalla de la app entre el ESCENARIO y el SETLIST con cada toque — para ir de las letras y acordes a los knobs sin soltar el instrumento."
      }
     ],
     "shot": "stage-sl-pe",
     "hot": [
      {
       "n": 1,
       "sel": "[data-mn-mark=\"sl-call\"]",
       "label": {
        "pt": "chamar parte",
        "en": "call part",
        "es": "llamar parte"
       }
      },
      {
       "n": 2,
       "sel": "[data-mn-mark=\"sl-next\"]",
       "label": {
        "pt": "próxima / anterior parte",
        "en": "next / previous part",
        "es": "próxima / anterior parte"
       }
      },
      {
       "n": 3,
       "sel": "[data-mn-mark=\"sl-song\"]",
       "label": {
        "pt": "próxima / anterior música",
        "en": "next / previous song",
        "es": "próxima / anterior canción"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "CHAMAR PARTE",
        "en": "CALL PART",
        "es": "LLAMAR PARTE"
       },
       "type": {
        "pt": "ação",
        "en": "action",
        "es": "acción"
       },
       "desc": {
        "pt": "<p>Na CHAMADA DE PRESETS: o footswitch 3 chama a parte 3, e assim por diante. Sem setlist aberto ele age como CHAMAR PRESET — o pé nunca fica sem trocar de preset. Com o setlist aberto, o anel aceso é o do footswitch da parte atual.</p>",
        "en": "<p>In PRESET CALL: footswitch 3 calls part 3, and so on. Without a setlist open it acts as CALL PRESET — your foot never loses the ability to change presets. With the setlist open, the lit ring is the one on the current part’s footswitch.</p>",
        "es": "<p>En la LLAMADA DE PRESETS: el footswitch 3 llama la parte 3, y así sucesivamente. Sin setlist abierto actúa como LLAMAR PRESET — el pie nunca se queda sin cambiar de preset. Con el setlist abierto, el anillo encendido es el del footswitch de la parte actual.</p>"
       }
      },
      {
       "name": {
        "pt": "PRÓXIMA / ANTERIOR",
        "en": "NEXT / PREVIOUS",
        "es": "PRÓXIMA / ANTERIOR"
       },
       "type": {
        "pt": "partes e músicas",
        "en": "parts and songs",
        "es": "partes y canciones"
       },
       "desc": {
        "pt": "<p>PRÓXIMA PARTE e PARTE ANTERIOR andam dentro da música e param nas pontas. PRÓXIMA MÚSICA e MÚSICA ANTERIOR trocam de música e chamam a 1ª parte dela, na hora, sem esperar o app. Comando disparado no LIVE fica no LIVE.</p><p>Uma <strong>nota</strong> do setlist conta como uma música: o pé para nela, e o próximo toque segue adiante.</p>",
        "en": "<p>NEXT PART and PREVIOUS PART move within the song and stop at the ends. NEXT SONG and PREVIOUS SONG change the song and call its 1st part, right away, without waiting for the app. A command fired in LIVE stays in LIVE.</p><p>A setlist <strong>note</strong> counts as a song: your foot stops on it, and the next tap moves on.</p>",
        "es": "<p>PRÓXIMA PARTE y PARTE ANTERIOR avanzan dentro de la canción y se detienen en los extremos. PRÓXIMA CANCIÓN y CANCIÓN ANTERIOR cambian de canción y llaman su 1ª parte, al instante, sin esperar la app. Un comando disparado en el LIVE se queda en el LIVE.</p><p>Una <strong>nota</strong> del setlist cuenta como una canción: el pie se detiene en ella, y el siguiente toque sigue adelante.</p>"
       }
      },
      {
       "name": {
        "pt": "PARTE 1 a PARTE 8",
        "en": "PART 1 to PART 8",
        "es": "PARTE 1 a PARTE 8"
       },
       "type": {
        "pt": "comandos",
        "en": "commands",
        "es": "comandos"
       },
       "desc": {
        "pt": "<p>Chamam a parte com aquele número; numa música com menos partes, não fazem nada. Chamar a parte que já está tocando não reenvia o preset (só os disparos extras dela).</p>",
        "en": "<p>Call the part with that number; in a song with fewer parts, they do nothing. Calling the part that is already playing doesn’t resend the preset (only its extra messages).</p>",
        "es": "<p>Llaman la parte con ese número; en una canción con menos partes, no hacen nada. Llamar la parte que ya está sonando no reenvía el preset (solo sus disparos extra).</p>"
       }
      }
     ],
     "group": {
      "pt": "A tela do show",
      "en": "The show screen",
      "es": "La pantalla del show"
     },
     "nav": {
      "pt": "Controlar com o pé",
      "en": "Foot control",
      "es": "Controlar con el pie"
     }
    },
    {
     "id": "setlist-barra",
     "title": {
      "pt": "A barra de controles e os botões do canto",
      "en": "The control bar and the corner buttons",
      "es": "La barra de controles y los botones de la esquina"
     },
     "nav": {
      "pt": "Barra de controles",
      "en": "Control bar",
      "es": "Barra de controles"
     },
     "purpose": {
      "pt": "Sair, trocar de tela, saber se a controladora recebeu a música, editar o setlist e abrir as configurações.",
      "en": "Exit, switch screens, know whether the controller received the song, edit the setlist and open the settings.",
      "es": "Salir, cambiar de pantalla, saber si la controladora recibió la canción, editar el setlist y abrir los ajustes."
     },
     "howto": [
      {
       "pt": "A barra fica escondida para sobrar tela para a cifra. Toque na alcinha do topo, ou numa área vazia, para mostrar; ela some sozinha depois de alguns segundos.",
       "en": "The bar stays hidden to leave more room for the chords. Tap the handle at the top, or an empty area, to show it; it hides again on its own after a few seconds.",
       "es": "La barra queda oculta para dejar más lugar a los acordes. Toca la lengüeta de arriba, o un área vacía, para mostrarla; se oculta sola después de unos segundos."
      }
     ],
     "shot": "stage-sl-barra",
     "fields": [
      {
       "name": {
        "pt": "SAIR",
        "en": "EXIT",
        "es": "SALIR"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Fecha o setlist e volta. A tecla ESC do teclado faz o mesmo. Fechar também faz a controladora esquecer a música; o setlist continua guardado no app.</p>",
        "en": "<p>Closes the setlist and goes back. The ESC key on the keyboard does the same. Closing also makes the controller forget the song; the setlist stays saved in the app.</p>",
        "es": "<p>Cierra el setlist y vuelve. La tecla ESC del teclado hace lo mismo. Cerrar también hace que la controladora olvide la canción; el setlist sigue guardado en la app.</p>"
       }
      },
      {
       "name": {
        "pt": "PALCO BFMIDI · PALCO ESPECIAL · SETLIST",
        "en": "BFMIDI STAGE · SPECIAL STAGE · SETLIST",
        "es": "ESCENARIO BFMIDI · ESCENARIO ESPECIAL · SETLIST"
       },
       "type": {
        "pt": "seletor",
        "en": "selector",
        "es": "selector"
       },
       "desc": {
        "pt": "<p>Vai para as telas do Modo Palco sem desligar o setlist: os comandos do pé continuam valendo. Lá, uma pílula com o nome da parte traz você de volta.</p>",
        "en": "<p>Goes to the Stage Mode screens without turning the setlist off: the foot commands keep working. There, a pill with the part name brings you back.</p>",
        "es": "<p>Va a las pantallas del Modo Escenario sin apagar el setlist: los comandos del pie siguen valiendo. Allí, una píldora con el nombre de la parte te trae de vuelta.</p>"
       }
      },
      {
       "name": {
        "pt": "PRESET A1",
        "en": "PRESET A1",
        "es": "PRESET A1"
       },
       "type": {
        "pt": "informação",
        "en": "info",
        "es": "información"
       },
       "desc": {
        "pt": "<p>O banco e o preset que estão tocando na controladora.</p>",
        "en": "<p>The bank and preset currently playing on the controller.</p>",
        "es": "<p>El banco y el preset que están sonando en la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "CONFIGURAÇÕES",
        "en": "SETTINGS",
        "es": "AJUSTES"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Abre as configurações num painel ao lado da tela; escolha a aba SETLIST no trilho da esquerda. Com dois perfis ou mais, aparece também uma pílula com o nome do perfil, e tocar passa para o próximo.</p>",
        "en": "<p>Opens the settings in a panel beside the screen; choose the SETLIST tab on the left rail. With two or more profiles, a pill with the profile name also appears, and tapping moves to the next one.</p>",
        "es": "<p>Abre los ajustes en un panel al lado de la pantalla; elige la pestaña SETLIST en el carril de la izquierda. Con dos perfiles o más, aparece también una píldora con el nombre del perfil, y tocarla pasa al siguiente.</p>"
       }
      },
      {
       "name": {
        "pt": "NA CONTROLADORA / SÓ NO APP",
        "en": "ON THE CONTROLLER / APP ONLY",
        "es": "EN LA CONTROLADORA / SOLO EN LA APP"
       },
       "type": {
        "pt": "selo",
        "en": "badge",
        "es": "sello"
       },
       "desc": {
        "pt": "<p>Diz se a controladora recebeu a música, ou seja, se os comandos do pé funcionam. Toque nele para ver a explicação.</p>",
        "en": "<p>Tells you whether the controller received the song, that is, whether the foot commands work. Tap it to see the explanation.</p>",
        "es": "<p>Indica si la controladora recibió la canción, es decir, si los comandos del pie funcionan. Tócalo para ver la explicación.</p>"
       }
      },
      {
       "name": {
        "pt": "EDITAR SETLIST",
        "en": "EDIT SETLIST",
        "es": "EDITAR SETLIST"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Abre a lista do show por cima da tela, para trocar a ordem, acrescentar uma música ou uma nota.</p>",
        "en": "<p>Opens the show list on top of the screen, to change the order or add a song or a note.</p>",
        "es": "<p>Abre la lista del show encima de la pantalla, para cambiar el orden o agregar una canción o una nota.</p>"
       }
      },
      {
       "name": {
        "pt": "Conexão, BPM e relógio",
        "en": "Connection, BPM and clock",
        "es": "Conexión, BPM y reloj"
       },
       "type": {
        "pt": "status",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p>Como você está conectado (STA, AP ou USB), o BPM do último TAP TEMPO batido na BFMiDi e, se você ligar, o relógio. Sem pedal, a conexão vira o botão <strong>OFFLINE</strong>, que abre a janela de conexão.</p>",
        "en": "<p>How you're connected (STA, AP or USB), the BPM of the last TAP TEMPO tapped on the BFMiDi and, if you turn it on, the clock. With no pedal, the connection turns into the <strong>OFFLINE</strong> button, which opens the connection window.</p>",
        "es": "<p>Cómo estás conectado (STA, AP o USB), el BPM del último TAP TEMPO marcado en la BFMiDi y, si lo activas, el reloj. Sin pedal, la conexión se convierte en el botón <strong>OFFLINE</strong>, que abre la ventana de conexión.</p>"
       }
      },
      {
       "name": {
        "pt": "Os três botões do canto direito",
        "en": "The three buttons in the right corner",
        "es": "Los tres botones de la esquina derecha"
       },
       "type": {
        "pt": "sempre à mão",
        "en": "always at hand",
        "es": "siempre a mano"
       },
       "desc": {
        "pt": "<p>Não precisam da barra: <strong>PALCO ↔ SETLIST</strong> alterna entre as duas telas, a <strong>engrenagem</strong> abre as configurações e <strong>VOLTAR AO APLICATIVO</strong> fecha o setlist. Eles somem enquanto a barra está aberta e com a trava de toque fechada.</p>",
        "en": "<p>They don't need the bar: <strong>STAGE ↔ SETLIST</strong> switches between the two screens, the <strong>gear</strong> opens the settings and <strong>BACK TO THE APP</strong> closes the setlist. They hide while the bar is open and while the touch lock is closed.</p>",
        "es": "<p>No necesitan la barra: <strong>ESCENARIO ↔ SETLIST</strong> alterna entre las dos pantallas, el <strong>engranaje</strong> abre los ajustes y <strong>VOLVER A LA APP</strong> cierra el setlist. Se ocultan con la barra abierta y con el bloqueo táctil cerrado.</p>"
       }
      }
     ],
     "hot": [
      {
       "n": 1,
       "sel": ".bf-stage-top .bf-stage-pill:first-child",
       "at": "c",
       "label": {
        "pt": "SAIR",
        "en": "EXIT",
        "es": "SALIR"
       }
      },
      {
       "n": 2,
       "sel": ".bf-stage-vseg",
       "at": "c",
       "label": {
        "pt": "trocar de tela",
        "en": "switch screens",
        "es": "cambiar de pantalla"
       }
      },
      {
       "n": 3,
       "sel": ".bf-stage-pill.is-tag",
       "at": "c",
       "label": {
        "pt": "preset",
        "en": "preset",
        "es": "preset"
       }
      },
      {
       "n": 4,
       "sel": ".bf-stage-top button[title='Configurações do palco']",
       "at": "c",
       "label": {
        "pt": "configurações",
        "en": "settings",
        "es": "ajustes"
       }
      },
      {
       "n": 5,
       "sel": ".bf-stage-slbadge",
       "at": "c",
       "label": {
        "pt": "selo",
        "en": "badge",
        "es": "sello"
       }
      },
      {
       "n": 6,
       "sel": ".bf-stage-slbadge + .bf-stage-pill",
       "at": "c",
       "label": {
        "pt": "EDITAR SETLIST",
        "en": "EDIT SETLIST",
        "es": "EDITAR SETLIST"
       }
      },
      {
       "n": 7,
       "sel": ".bf-stage-status",
       "at": "c",
       "label": {
        "pt": "conexão e BPM",
        "en": "connection and BPM",
        "es": "conexión y BPM"
       }
      }
     ],
     "group": {
      "pt": "A tela do show",
      "en": "The show screen",
      "es": "La pantalla del show"
     }
    },
    {
     "id": "setlist-celular",
     "title": {
      "pt": "O setlist no celular e no tablet",
      "en": "The setlist on phones and tablets",
      "es": "El setlist en el celular y la tablet"
     },
     "nav": {
      "pt": "No celular e no tablet",
      "en": "On phones and tablets",
      "es": "En el celular y la tablet"
     },
     "purpose": {
      "pt": "Você monta as músicas com o aparelho em pé e toca com ele deitado, em tela cheia.",
      "en": "You build the songs holding the device upright and play with it in landscape, in full screen.",
      "es": "Armas las canciones con el aparato en vertical y tocas con él en horizontal, en pantalla completa."
     },
     "shot": "stage-sl-land",
     "fields": [
      {
       "name": {
        "pt": "Montar em pé",
        "en": "Build upright",
        "es": "Armar en vertical"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>O botão SETLIST abre a lista do show em pé, com o teclado à mão. Só o botão <strong>Palco</strong> vira a tela. No tablet e no computador, a lista e a música aparecem lado a lado.</p>",
        "en": "<p>The SETLIST button opens the show list upright, with the keyboard at hand. Only the <strong>Stage</strong> button turns the screen. On a tablet or computer, the list and the song appear side by side.</p>",
        "es": "<p>El botón SETLIST abre la lista del show en vertical, con el teclado a mano. Solo el botón <strong>Escenario</strong> gira la pantalla. En la tablet y en la computadora, la lista y la canción aparecen lado a lado.</p>"
       }
      },
      {
       "name": {
        "pt": "Tela cheia e deitada",
        "en": "Full screen, landscape",
        "es": "Pantalla completa y horizontal"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Nos aplicativos de Android, iPhone e iPad o setlist ocupa a tela inteira, mesmo com a rotação automática desligada. No Android, o gesto de voltar fecha só o que está por cima. Onde o aparelho não deixa girar (no navegador do iPhone, por exemplo), a tela é desenhada virada: basta deitar o aparelho.</p>",
        "en": "<p>In the Android, iPhone and iPad apps the setlist fills the whole screen, even with auto-rotate turned off. On Android, the back gesture closes only what is on top. Where the device doesn't allow rotating (in the iPhone browser, for example), the screen is drawn turned: just lay the device sideways.</p>",
        "es": "<p>En las aplicaciones de Android, iPhone y iPad el setlist ocupa toda la pantalla, incluso con la rotación automática desactivada. En Android, el gesto de volver cierra solo lo que está encima. Donde el aparato no permite girar (en el navegador del iPhone, por ejemplo), la pantalla se dibuja girada: basta con poner el aparato de lado.</p>"
       }
      },
      {
       "name": {
        "pt": "Letra maior sozinha",
        "en": "Bigger lyrics on its own",
        "es": "Letra más grande sola"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>No celular deitado, com o layout <strong>COMPLETO</strong> escolhido, uma música com letra abre sozinha no <strong>LETRA E CIFRA</strong>: a folha fica com quase toda a tela. A sua escolha não muda.</p>",
        "en": "<p>On a phone in landscape, with the <strong>FULL</strong> layout chosen, a song with lyrics opens in <strong>LYRICS + CHORDS</strong> on its own: the sheet takes almost the whole screen. Your choice does not change.</p>",
        "es": "<p>En el celular en horizontal, con el diseño <strong>COMPLETO</strong> elegido, una canción con letra abre sola en <strong>LETRA Y CIFRA</strong>: la hoja ocupa casi toda la pantalla. Tu elección no cambia.</p>"
       }
      },
      {
       "name": {
        "pt": "Tela sempre acesa",
        "en": "Screen always on",
        "es": "Pantalla siempre encendida"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Com o setlist aberto, a tela não apaga, para a música não sumir no meio do show.</p>",
        "en": "<p>With the setlist open, the screen does not turn off, so the song doesn't vanish in the middle of the show.</p>",
        "es": "<p>Con el setlist abierto, la pantalla no se apaga, para que la canción no desaparezca en medio del show.</p>"
       }
      }
     ],
     "group": {
      "pt": "A tela do show",
      "en": "The show screen",
      "es": "La pantalla del show"
     }
    },
    {
     "id": "palco-setlist-editor",
     "title": {
      "pt": "A lista do show, setlists e minhas músicas",
      "en": "The show list, setlists and my songs",
      "es": "La lista del show, setlists y mis canciones"
     },
     "purpose": {
      "pt": "O setlist é a lista do que acontece no show: as músicas e as notas, na ordem. É a primeira tela que abre, em pé e sem precisar da controladora.",
      "en": "A setlist is the list of what happens in the show: the songs and the notes, in order. It is the first screen to open, upright and with no need for the controller.",
      "es": "El setlist es la lista de lo que pasa en el show: las canciones y las notas, en orden. Es la primera pantalla que se abre, en vertical y sin necesitar la controladora."
     },
     "howto": [
      {
       "pt": "Na tela PRESET, toque em <strong>SETLIST</strong>. No palco, <strong>EDITAR SETLIST</strong> (na barra de cima) abre a mesma lista.",
       "en": "On the PRESET screen, tap <strong>SETLIST</strong>. On the stage, <strong>EDIT SETLIST</strong> (in the top bar) opens the same list.",
       "es": "En la pantalla PRESET, toca <strong>SETLIST</strong>. En el escenario, <strong>EDITAR SETLIST</strong> (en la barra de arriba) abre la misma lista."
      },
      {
       "pt": "<strong>+ Música</strong> põe uma música nova; <strong>Nota</strong> põe um lembrete entre uma música e outra.",
       "en": "<strong>+ Song</strong> adds a new song; <strong>Note</strong> adds a reminder between songs.",
       "es": "<strong>+ Canción</strong> pone una canción nueva; <strong>Nota</strong> pone un recordatorio entre una canción y otra."
      },
      {
       "pt": "Arraste pelos pontinhos à direita para mudar a ordem. Toque numa música para abrir a página dela.",
       "en": "Drag by the dots on the right to change the order. Tap a song to open its page.",
       "es": "Arrastra por los puntitos de la derecha para cambiar el orden. Toca una canción para abrir su página."
      },
      {
       "pt": "Toque no <strong>nome do setlist</strong>, no alto, para trocar de setlist ou criar outro.",
       "en": "Tap the <strong>setlist name</strong>, at the top, to switch setlists or create another.",
       "es": "Toca el <strong>nombre del setlist</strong>, arriba, para cambiar de setlist o crear otro."
      },
      {
       "pt": "Na hora do show, <strong>Palco</strong> abre a tela do setlist.",
       "en": "At show time, <strong>Stage</strong> opens the setlist screen.",
       "es": "A la hora del show, <strong>Escenario</strong> abre la pantalla del setlist."
      }
     ],
     "shot": "stage-sl-lista",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-e-pick",
       "label": {
        "pt": "nome do setlist: trocar ou criar",
        "en": "setlist name: switch or create",
        "es": "nombre del setlist: cambiar o crear"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-pane.is-list .bf-sl-e-li:nth-child(1) .bf-sl-e-lib",
       "label": {
        "pt": "música, com as partes em cores",
        "en": "song, with its parts in color",
        "es": "canción, con las partes en colores"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-pane.is-list .bf-sl-e-li:nth-child(2) .bf-sl-e-lib",
       "label": {
        "pt": "nota",
        "en": "note",
        "es": "nota"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-pane.is-list .bf-sl-e-li:nth-child(1) .bf-sl-e-grip",
       "label": {
        "pt": "arrastar",
        "en": "drag",
        "es": "arrastrar"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-pane.is-list .bf-sl-e-foot",
       "label": {
        "pt": "nova música ou nota",
        "en": "new song or note",
        "es": "nueva canción o nota"
       }
      },
      {
       "n": 6,
       "sel": ".bf-sl-pane.is-list .bf-sl-e-topr .bf-sl-e-ib",
       "label": {
        "pt": "opções do setlist",
        "en": "setlist options",
        "es": "opciones del setlist"
       }
      },
      {
       "n": 7,
       "sel": ".bf-sl-pane.is-list .bf-sl-e-b.is-stage",
       "label": {
        "pt": "abrir o palco",
        "en": "open the stage",
        "es": "abrir el escenario"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "A nota",
        "en": "The note",
        "es": "La nota"
       },
       "type": {
        "pt": "lembrete no show",
        "en": "reminder in the show",
        "es": "recordatorio en el show"
       },
       "desc": {
        "pt": "<p>“Afinar em Ré”, “falar com o público”, “trocar de guitarra”: a nota ocupa um lugar na lista, como uma música. No palco ela aparece em letra grande, e a <strong>PRÓXIMA MÚSICA</strong> do pé para nela.</p>",
        "en": "<p>“Tune to D”, “talk to the crowd”, “change guitars”: the note takes a place in the list, like a song. On stage it shows in large type, and your foot’s <strong>NEXT SONG</strong> stops on it.</p>",
        "es": "<p>“Afinar en Re”, “hablar con el público”, “cambiar de guitarra”: la nota ocupa un lugar en la lista, como una canción. En el escenario aparece en letra grande, y la <strong>PRÓXIMA CANCIÓN</strong> del pie se detiene en ella.</p>"
       }
      },
      {
       "name": {
        "pt": "Celular ou tela grande",
        "en": "Phone or big screen",
        "es": "Celular o pantalla grande"
       },
       "type": {
        "pt": "arranjo",
        "en": "layout",
        "es": "disposición"
       },
       "desc": {
        "pt": "<p>No celular, a lista e a música são telas separadas; a seta ‹ volta. No tablet deitado e no computador, a lista fica à esquerda e a música aberta à direita.</p>",
        "en": "<p>On a phone, the list and the song are separate screens; the ‹ arrow goes back. On a tablet in landscape and on a computer, the list stays on the left and the open song on the right.</p>",
        "es": "<p>En el celular, la lista y la canción son pantallas separadas; la flecha ‹ vuelve. En la tableta en horizontal y en la computadora, la lista queda a la izquierda y la canción abierta a la derecha.</p>"
       }
      },
      {
       "name": {
        "pt": "O menu ⋯ do setlist",
        "en": "The setlist’s ⋯ menu",
        "es": "El menú ⋯ del setlist"
       },
       "type": {
        "pt": "opções",
        "en": "options",
        "es": "opciones"
       },
       "desc": {
        "pt": "<p><strong>Mudar o nome</strong>, <strong>Tirar músicas</strong> (elas continuam guardadas), <strong>Duplicar</strong>, <strong>Mandar a lista em texto</strong> (com o tom de cada música, para a banda) e <strong>Salvar em arquivo</strong>. Embaixo, <strong>Minhas músicas</strong>, <strong>Backup</strong>, <strong>Ajuda</strong> (as dicas do palco e os comandos do pé) e <strong>Apagar setlist</strong>, que apaga só a lista: as músicas ficam.</p>",
        "en": "<p><strong>Rename</strong>, <strong>Remove songs</strong> (they stay saved), <strong>Duplicate</strong>, <strong>Share the list as text</strong> (with each song’s key, for the band) and <strong>Save to a file</strong>. Below, <strong>My songs</strong>, <strong>Backup</strong>, <strong>Help</strong> (the stage tips and the foot commands) and <strong>Delete setlist</strong>, which deletes only the list: the songs stay.</p>",
        "es": "<p><strong>Cambiar el nombre</strong>, <strong>Quitar canciones</strong> (siguen guardadas), <strong>Duplicar</strong>, <strong>Enviar la lista en texto</strong> (con el tono de cada canción, para la banda) y <strong>Guardar en un archivo</strong>. Abajo, <strong>Mis canciones</strong>, <strong>Backup</strong>, <strong>Ayuda</strong> (los consejos del escenario y los comandos del pie) y <strong>Borrar setlist</strong>, que borra solo la lista: las canciones quedan.</p>"
       }
      },
      {
       "name": {
        "pt": "Minhas músicas",
        "en": "My songs",
        "es": "Mis canciones"
       },
       "type": {
        "pt": "no menu ⋯",
        "en": "in the ⋯ menu",
        "es": "en el menú ⋯"
       },
       "desc": {
        "pt": "<p>Todas as músicas guardadas neste aparelho, em ordem alfabética, com busca por nome, artista, tom ou etiqueta e o filtro <strong>Fora dos setlists</strong>. Cada música é guardada uma vez só: a mesma pode estar em vários setlists, e o que muda nela muda em todos. O ⋯ de cada uma abre só ela no palco, duplica ou apaga.</p>",
        "en": "<p>All the songs saved on this device, in alphabetical order, with a search by name, artist, key or tag and the <strong>Not in any setlist</strong> filter. Each song is stored only once: the same one can be in several setlists, and a change to it shows in all of them. The ⋯ of each one opens only that song on stage, duplicates it or deletes it.</p>",
        "es": "<p>Todas las canciones guardadas en este dispositivo, en orden alfabético, con búsqueda por nombre, artista, tono o etiqueta y el filtro <strong>Fuera de los setlists</strong>. Cada canción se guarda una sola vez: la misma puede estar en varios setlists, y lo que cambia en ella cambia en todos. El ⋯ de cada una abre solo esa en el escenario, la duplica o la borra.</p>"
       }
      },
      {
       "name": {
        "pt": "Abrir um arquivo",
        "en": "Opening a file",
        "es": "Abrir un archivo"
       },
       "type": {
        "pt": "setlist ou música",
        "en": "setlist or song",
        "es": "setlist o canción"
       },
       "desc": {
        "pt": "<p>Em <strong>Seus setlists</strong> (toque no nome do setlist) ou em <strong>Minhas músicas</strong>, <strong>Abrir arquivo</strong> recebe o que outra pessoa mandou ou o que você fez no computador. O app mostra um resumo antes de juntar.</p>",
        "en": "<p>In <strong>Your setlists</strong> (tap the setlist name) or in <strong>My songs</strong>, <strong>Open a file</strong> takes what someone sent you or what you made on the computer. The app shows a summary before merging.</p>",
        "es": "<p>En <strong>Sus setlists</strong> (toca el nombre del setlist) o en <strong>Mis canciones</strong>, <strong>Abrir un archivo</strong> recibe lo que otra persona te mandó o lo que hiciste en la computadora. La app muestra un resumen antes de juntar.</p>"
       }
      },
      {
       "name": {
        "pt": "Montar não mexe no pé",
        "en": "Building doesn’t change your feet",
        "es": "Armar no cambia el pie"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>Com a lista aberta, os footswitches da controladora continuam como sempre. Os comandos de setlist só passam a valer quando você entra no palco.</p>",
        "en": "<p>With the list open, the controller’s footswitches work as always. The setlist commands only take effect once you enter the stage.</p>",
        "es": "<p>Con la lista abierta, los footswitches de la controladora siguen como siempre. Los comandos de setlist solo empiezan a valer cuando entras al escenario.</p>"
       }
      }
     ],
     "group": {
      "pt": "Montar o show",
      "en": "Building the show",
      "es": "Armar el show"
     },
     "nav": {
      "pt": "A lista do show",
      "en": "The show list",
      "es": "La lista del show"
     },
     "see": [
      "palco-setlist-assistente",
      "palco-setlist-ficha",
      "palco-setlist"
     ],
     "words": "nota lembrete ordem minhas músicas"
    },
    {
     "id": "palco-setlist-assistente",
     "title": {
      "pt": "Criar uma música: cole a cifra",
      "en": "Creating a song: paste the chords",
      "es": "Crear una canción: pega los acordes"
     },
     "purpose": {
      "pt": "Copie a cifra inteira de qualquer lugar e cole: o app separa as partes, acha o tom e põe cada acorde em cima da sílaba dele. Se preferir, escreva você mesmo ou comece só pelas partes.",
      "en": "Copy the whole chord sheet from anywhere and paste it: the app splits the parts, finds the key and puts each chord over its syllable. If you prefer, write it yourself or start with just the parts.",
      "es": "Copia los acordes completos de cualquier lugar y pégalos: la app separa las partes, encuentra el tono y pone cada acorde sobre su sílaba. Si prefieres, escríbela tú mismo o empieza solo con las partes."
     },
     "howto": [
      {
       "pt": "Na lista do show, toque em <strong>+ Música</strong>. No palco, use <strong>☰ › CRIAR MÚSICA</strong>.",
       "en": "In the show list, tap <strong>+ Song</strong>. On the stage, use <strong>☰ › NEW SONG</strong>.",
       "es": "En la lista del show, toca <strong>+ Canción</strong>. En el escenario, usa <strong>☰ › CREAR CANCIÓN</strong>."
      },
      {
       "pt": "Escreva o nome, se quiser. Se a cifra colada tiver o nome da música, ele vem junto.",
       "en": "Type the name if you want. If the pasted sheet has the song name, it comes along.",
       "es": "Escribe el nombre, si quieres. Si los acordes pegados traen el nombre de la canción, viene incluido."
      },
      {
       "pt": "Copie a cifra de um site ou do WhatsApp e, em <strong>Cole a cifra aqui</strong>, toque em <strong>Colar</strong>.",
       "en": "Copy the chords from a website or a message and, in <strong>Paste the chords here</strong>, tap <strong>Paste</strong>.",
       "es": "Copia los acordes de un sitio o de WhatsApp y, en <strong>Pegue los acordes aquí</strong>, toca <strong>Pegar</strong>."
      },
      {
       "pt": "Confira: a música abre já separada, com um aviso dizendo quantas partes vieram e qual é o tom.",
       "en": "Check it: the song opens already split, with a message saying how many parts came in and what the key is.",
       "es": "Revisa: la canción se abre ya separada, con un aviso que dice cuántas partes vinieron y cuál es el tono."
      },
      {
       "pt": "Toque em <strong>Escolher os sons</strong> para dizer qual preset toca em cada parte. É opcional.",
       "en": "Tap <strong>Choose the sounds</strong> to say which preset plays in each part. It’s optional.",
       "es": "Toca <strong>Elegir los sonidos</strong> para decir qué preset suena en cada parte. Es opcional."
      }
     ],
     "shot": "stage-sl-nova",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-e-news",
       "label": {
        "pt": "o que o app entendeu",
        "en": "what the app understood",
        "es": "lo que la app entendió"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-e-newsb .is-main",
       "label": {
        "pt": "escolher os sons",
        "en": "choose the sounds",
        "es": "elegir los sonidos"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-e-part:nth-child(2) .bf-sl-e-pn",
       "label": {
        "pt": "o nome da parte: toque para corrigir",
        "en": "the part name: tap to correct",
        "es": "el nombre de la parte: toca para corregir"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-e-part:nth-child(2) .bf-sl-e-snd",
       "label": {
        "pt": "o som da parte",
        "en": "the part’s sound",
        "es": "el sonido de la parte"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Separar as partes",
        "en": "Splitting the parts",
        "es": "Separar las partes"
       },
       "type": {
        "pt": "automático",
        "en": "automatic",
        "es": "automático"
       },
       "desc": {
        "pt": "<p>O app reconhece os nomes escritos na cifra (Intro, Verso, Refrão, Ponte, Solo…) e as linhas em branco. Um refrão que volta não é copiado: é a <strong>mesma parte</strong> tocando de novo, então o que você muda nela muda em todas as vezes.</p><p>Algo veio errado? Toque no nome da parte: dá para trocar o nome, dividir, juntar e mover. Uma parte comprida ganha o aviso de letra pequena, com o botão <strong>Dividir</strong>.</p>",
        "en": "<p>The app recognizes the names written in the sheet (Intro, Verse, Chorus, Bridge, Solo…) and the blank lines. A chorus that comes back is not copied: it is the <strong>same part</strong> playing again, so whatever you change in it changes every time.</p><p>Something came out wrong? Tap the part name: you can rename, split, join and move it. A long part gets a small-text warning, with a <strong>Split</strong> button.</p>",
        "es": "<p>La app reconoce los nombres escritos en los acordes (Intro, Verso, Coro, Puente, Solo…) y las líneas en blanco. Un coro que vuelve no se copia: es la <strong>misma parte</strong> sonando otra vez, así que lo que cambias en ella cambia en todas las veces.</p><p>¿Algo salió mal? Toca el nombre de la parte: puedes cambiarle el nombre, dividirla, unirla y moverla. Una parte larga recibe el aviso de letra pequeña, con el botón <strong>Dividir</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "O botão + Som",
        "en": "The + Sound button",
        "es": "El botón + Sonido"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>A linha tracejada no lugar do preset quer dizer que ninguém escolheu o som daquela parte. Na lista do show, a música aparece com <strong>falta som</strong> até você escolher um preset ou <strong>Manter o som de antes</strong>.</p>",
        "en": "<p>The dashed box in place of the preset means nobody has chosen the sound for that part. In the show list the song shows <strong>needs a sound</strong> until you choose a preset or <strong>Keep the previous sound</strong>.</p>",
        "es": "<p>El recuadro punteado en lugar del preset quiere decir que nadie eligió el sonido de esa parte. En la lista del show, la canción aparece con <strong>falta sonido</strong> hasta que elijas un preset o <strong>Mantener el sonido anterior</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Escrever eu mesmo",
        "en": "Write it myself",
        "es": "Escribirla yo mismo"
       },
       "type": {
        "pt": "sem colar",
        "en": "without pasting",
        "es": "sin pegar"
       },
       "desc": {
        "pt": "<p>Abre uma página em branco. Escreva a letra; o nome de uma parte sozinho na linha (Refrão, Ponte) começa aquela parte. Uma linha só de acordes (<code>G  D  Em</code>) sobe para cima da letra que vier embaixo.</p>",
        "en": "<p>Opens a blank page. Write the lyrics; a part name alone on a line (Chorus, Bridge) starts that part. A line with only chords (<code>G  D  Em</code>) moves over the lyrics that come below it.</p>",
        "es": "<p>Abre una página en blanco. Escribe la letra; el nombre de una parte solo en la línea (Coro, Puente) empieza esa parte. Una línea solo de acordes (<code>G  D  Em</code>) sube encima de la letra que venga abajo.</p>"
       }
      },
      {
       "name": {
        "pt": "Só as partes, sem letra",
        "en": "Only the parts, no lyrics",
        "es": "Solo las partes, sin letra"
       },
       "type": {
        "pt": "para trocar de som",
        "en": "to change sounds",
        "es": "para cambiar de sonido"
       },
       "desc": {
        "pt": "<p>Já começa com as partes de uma música comum e vai direto para a escolha dos sons. Serve para quem só quer que o pé troque de preset na hora certa.</p>",
        "en": "<p>Starts with the parts of a common song and goes straight to choosing the sounds. It’s for when you just want your foot to change presets at the right time.</p>",
        "es": "<p>Empieza con las partes de una canción común y va directo a elegir los sonidos. Es para quien solo quiere que el pie cambie de preset en el momento justo.</p>"
       }
      },
      {
       "name": {
        "pt": "Escolher das minhas músicas",
        "en": "Choose from my songs",
        "es": "Elegir de mis canciones"
       },
       "type": {
        "pt": "já guardadas",
        "en": "already saved",
        "es": "ya guardadas"
       },
       "desc": {
        "pt": "<p>Aparece quando há música guardada que não está neste setlist. Toque em <strong>+</strong> em cada uma que entra no show.</p>",
        "en": "<p>Shows up when there is a saved song that is not in this setlist. Tap <strong>+</strong> on each one that goes into the show.</p>",
        "es": "<p>Aparece cuando hay una canción guardada que no está en este setlist. Toca <strong>+</strong> en cada una que entra en el show.</p>"
       }
      }
     ],
     "group": {
      "pt": "Montar o show",
      "en": "Building the show",
      "es": "Armar el show"
     },
     "nav": {
      "pt": "Criar uma música",
      "en": "Create a song",
      "es": "Crear una canción"
     },
     "see": [
      "palco-setlist-ficha",
      "palco-setlist-editor",
      "palco-setlist-pe"
     ],
     "words": "colar cifra club letra whatsapp importar paste chords pegar acordes"
    },
    {
     "id": "palco-setlist-ficha",
     "title": {
      "pt": "A página da música: partes, acordes e sons",
      "en": "The song page: parts, chords and sounds",
      "es": "La página de la canción: partes, acordes y sonidos"
     },
     "purpose": {
      "pt": "A música inteira numa página só, como num caderno. Você escreve direto nela e usa os botões de baixo para pôr uma parte, um acorde ou um som.",
      "en": "The whole song on a single page, like a notebook. You write right on it and use the buttons at the bottom to add a part, a chord or a sound.",
      "es": "La canción entera en una sola página, como en un cuaderno. Escribes directo en ella y usas los botones de abajo para poner una parte, un acorde o un sonido."
     },
     "howto": [
      {
       "pt": "Na lista do show, toque na música. No palco, <strong>EDITAR</strong> abre a página já na parte que está na tela.",
       "en": "In the show list, tap the song. On the stage, <strong>EDIT</strong> opens the page right at the part shown on screen.",
       "es": "En la lista del show, toca la canción. En el escenario, <strong>EDITAR</strong> abre la página ya en la parte que está en la pantalla."
      },
      {
       "pt": "Toque na letra e escreva, como em qualquer texto.",
       "en": "Tap the lyrics and type, as in any text.",
       "es": "Toca la letra y escribe, como en cualquier texto."
      },
      {
       "pt": "<strong>Acorde</strong>: toque na sílaba e depois no acorde. Os do tom da música vêm primeiro.",
       "en": "<strong>Chord</strong>: tap the syllable and then the chord. The ones in the song’s key come first.",
       "es": "<strong>Acorde</strong>: toca la sílaba y luego el acorde. Los del tono de la canción vienen primero."
      },
      {
       "pt": "<strong>Parte</strong>: toque na linha onde a parte começa e escolha o tipo.",
       "en": "<strong>Part</strong>: tap the line where the part starts and choose the type.",
       "es": "<strong>Parte</strong>: toca la línea donde empieza la parte y elige el tipo."
      },
      {
       "pt": "<strong>Som</strong>: escolha o preset da parte. Com a controladora ligada, é só <strong>pisar</strong> no preset.",
       "en": "<strong>Sound</strong>: choose the part’s preset. With the controller connected, just <strong>step</strong> on the preset.",
       "es": "<strong>Sonido</strong>: elige el preset de la parte. Con la controladora conectada, basta con <strong>pisar</strong> el preset."
      }
     ],
     "shot": "stage-sl-editor",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-e-name",
       "label": {
        "pt": "nome da música",
        "en": "song name",
        "es": "nombre de la canción"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-e-facts .bf-sl-e-fact",
       "label": {
        "pt": "tom",
        "en": "key",
        "es": "tono"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-e-part:nth-child(2) .bf-sl-e-pn",
       "label": {
        "pt": "a parte (toque para mudar)",
        "en": "the part (tap to change)",
        "es": "la parte (toca para cambiar)"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-e-part:nth-child(2) .bf-sl-e-snd",
       "label": {
        "pt": "o som da parte",
        "en": "the part’s sound",
        "es": "el sonido de la parte"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-e-band .bf-sl-e-bandc",
       "label": {
        "pt": "os acordes do tom",
        "en": "the chords of the key",
        "es": "los acordes del tono"
       }
      },
      {
       "n": 6,
       "sel": ".bf-sl-e-tools",
       "label": {
        "pt": "Parte, Acorde, Som e Desfazer",
        "en": "Part, Chord, Sound and Undo",
        "es": "Parte, Acorde, Sonido y Deshacer"
       }
      },
      {
       "n": 7,
       "sel": ".bf-sl-pane.is-song .bf-sl-e-topr .bf-sl-e-ib",
       "label": {
        "pt": "opções da música",
        "en": "song options",
        "es": "opciones de la canción"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O tom",
        "en": "The key",
        "es": "El tono"
       },
       "type": {
        "pt": "no alto da página",
        "en": "at the top of the page",
        "es": "en lo alto de la página"
       },
       "desc": {
        "pt": "<p>Toque em <strong>Tom</strong>: aparecem <strong>−</strong> e <strong>+</strong>, que sobem ou descem meio tom <strong>todos os acordes</strong> da música. Tocar de novo no nome do tom abre a lista, para corrigir só o nome quando o app achou o tom errado.</p><p>Para mudar só o que aparece no palco numa noite, sem mexer na música guardada, use o <strong>Tom no palco</strong> (nos detalhes da música, ou a cápsula <strong>TOM</strong> na tela do setlist).</p>",
        "en": "<p>Tap <strong>Key</strong>: <strong>−</strong> and <strong>+</strong> appear, moving <strong>every chord</strong> of the song down or up half a step. Tapping the key name again opens the list, to correct only the name when the app found the wrong key.</p><p>To change only what shows on stage for one night, without touching the saved song, use <strong>Key on stage</strong> (in the song details, or the <strong>KEY</strong> capsule on the setlist screen).</p>",
        "es": "<p>Toca <strong>Tono</strong>: aparecen <strong>−</strong> y <strong>+</strong>, que bajan o suben medio tono <strong>todos los acordes</strong> de la canción. Tocar otra vez el nombre del tono abre la lista, para corregir solo el nombre cuando la app encontró el tono equivocado.</p><p>Para cambiar solo lo que aparece en el escenario una noche, sin tocar la canción guardada, usa el <strong>Tono en el escenario</strong> (en los detalles de la canción, o la cápsula <strong>TONO</strong> en la pantalla del setlist).</p>"
       }
      },
      {
       "name": {
        "pt": "O nome da parte",
        "en": "The part name",
        "es": "El nombre de la parte"
       },
       "type": {
        "pt": "toque para mudar",
        "en": "tap to change",
        "es": "toca para cambiar"
       },
       "desc": {
        "pt": "<p>Abre tudo o que se faz com uma parte: trocar o tipo (Intro, Verso, Pré-refrão, Refrão, Ponte, Solo, Interlúdio, Break, Final ou um nome seu), as <strong>Vezes seguidas</strong> (o ×2 que aparece no palco), <strong>Dividir em duas</strong>, <strong>Juntar com a de cima</strong>, <strong>Mover</strong>, <strong>Tocar de novo no fim</strong>, <strong>Apagar</strong> e <strong>Mais opções</strong>.</p><p>Numa parte que está tocando de novo aparece <strong>Deixar esta vez diferente</strong>: a partir daí, ela muda sozinha. São até 32 partes por música.</p>",
        "en": "<p>Opens everything you can do with a part: change the type (Intro, Verse, Pre-chorus, Chorus, Bridge, Solo, Interlude, Break, Ending or a name of yours), the <strong>Times in a row</strong> (the ×2 shown on stage), <strong>Split in two</strong>, <strong>Join with the one above</strong>, <strong>Move</strong>, <strong>Play again at the end</strong>, <strong>Delete</strong> and <strong>More options</strong>.</p><p>On a part that is playing again you also get <strong>Make this time different</strong>: from then on it changes on its own. Up to 32 parts per song.</p>",
        "es": "<p>Abre todo lo que se hace con una parte: cambiar el tipo (Intro, Verso, Pre-coro, Coro, Puente, Solo, Interludio, Break, Final o un nombre tuyo), las <strong>Veces seguidas</strong> (el ×2 que aparece en el escenario), <strong>Dividir en dos</strong>, <strong>Unir con la de arriba</strong>, <strong>Mover</strong>, <strong>Tocar otra vez al final</strong>, <strong>Borrar</strong> y <strong>Más opciones</strong>.</p><p>En una parte que suena otra vez aparece <strong>Hacer diferente esta vez</strong>: desde ahí, cambia sola. Hasta 32 partes por canción.</p>"
       },
       "shot": "stage-sl-menu"
      },
      {
       "name": {
        "pt": "Pise no som",
        "en": "Step on the sound",
        "es": "Pise el sonido"
       },
       "type": {
        "pt": "escolher os sons",
        "en": "choosing the sounds",
        "es": "elegir los sonidos"
       },
       "desc": {
        "pt": "<p>Uma parte por vez, com o nome em letra grande: pise na controladora no preset que toca ali, ou toque nele na tela, e o app passa para a próxima. Um refrão que volta é perguntado uma vez só. <strong>Manter o som de antes</strong> deixa a parte sem troca de preset.</p><p>Enquanto essa escolha está aberta os footswitches chamam os presets normalmente. Sem controladora ligada (e no editor do site), escolha só na tela.</p>",
        "en": "<p>One part at a time, with its name in big type: step on the preset that plays there, or tap it on screen, and the app moves to the next one. A chorus that comes back is asked only once. <strong>Keep the previous sound</strong> leaves the part without a preset change.</p><p>While this is open the footswitches call presets as usual. With no controller connected (and in the website editor), choose on screen only.</p>",
        "es": "<p>Una parte a la vez, con el nombre en letra grande: pisa en la controladora el preset que suena ahí, o tócalo en la pantalla, y la app pasa a la siguiente. Un coro que vuelve se pregunta una sola vez. <strong>Mantener el sonido anterior</strong> deja la parte sin cambio de preset.</p><p>Mientras esta elección está abierta los footswitches llaman los presets normalmente. Sin controladora conectada (y en el editor del sitio), elige solo en la pantalla.</p>"
       },
       "shot": "stage-sl-sons"
      },
      {
       "name": {
        "pt": "Mais acordes",
        "en": "More chords",
        "es": "Más acordes"
       },
       "type": {
        "pt": "botão Outro",
        "en": "Other button",
        "es": "botón Otro"
       },
       "desc": {
        "pt": "<p><strong>Outro</strong> monta qualquer acorde: nota, tipo e baixo, ou digite direto (<code>F#m7(b5)</code>, <code>D/F#</code>). <strong>Tirar</strong> remove o acorde da sílaba escolhida.</p>",
        "en": "<p><strong>Other</strong> builds any chord: root, type and bass, or type it in (<code>F#m7(b5)</code>, <code>D/F#</code>). <strong>Clear</strong> removes the chord from the chosen syllable.</p>",
        "es": "<p><strong>Otro</strong> arma cualquier acorde: nota, tipo y bajo, o escríbelo directo (<code>F#m7(b5)</code>, <code>D/F#</code>). <strong>Quitar</strong> elimina el acorde de la sílaba elegida.</p>"
       }
      },
      {
       "name": {
        "pt": "O menu ⋯ da música",
        "en": "The song’s ⋯ menu",
        "es": "El menú ⋯ de la canción"
       },
       "type": {
        "pt": "opções",
        "en": "options",
        "es": "opciones"
       },
       "desc": {
        "pt": "<p><strong>Detalhes da música</strong> (artista, BPM, etiquetas, tom no palco e anotações), <strong>Escolher os sons</strong>, <strong>Duplicar</strong>, <strong>Salvar em arquivo</strong>, <strong>Tirar deste setlist</strong> (ela continua em Minhas músicas) e <strong>Apagar música</strong>, que diz em quais setlists ela está e pede um segundo toque.</p>",
        "en": "<p><strong>Song details</strong> (artist, BPM, tags, key on stage and notes), <strong>Choose the sounds</strong>, <strong>Duplicate</strong>, <strong>Save to a file</strong>, <strong>Remove from this setlist</strong> (it stays in My songs) and <strong>Delete song</strong>, which says which setlists it is in and asks for a second tap.</p>",
        "es": "<p><strong>Detalles de la canción</strong> (artista, BPM, etiquetas, tono en el escenario y notas), <strong>Elegir los sonidos</strong>, <strong>Duplicar</strong>, <strong>Guardar en un archivo</strong>, <strong>Quitar de este setlist</strong> (sigue en Mis canciones) y <strong>Borrar canción</strong>, que dice en qué setlists está y pide un segundo toque.</p>"
       }
      },
      {
       "name": {
        "pt": "Tudo grava sozinho",
        "en": "Everything saves by itself",
        "es": "Todo se guarda solo"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>Não existe botão de salvar. O <strong>Desfazer</strong>, na barra de baixo, volta as últimas mudanças da música.</p>",
        "en": "<p>There is no save button. <strong>Undo</strong>, in the bottom bar, takes back the latest changes to the song.</p>",
        "es": "<p>No existe un botón de guardar. <strong>Deshacer</strong>, en la barra de abajo, revierte los últimos cambios de la canción.</p>"
       }
      }
     ],
     "group": {
      "pt": "Montar o show",
      "en": "Building the show",
      "es": "Armar el show"
     },
     "see": [
      "palco-setlist-assistente",
      "palco-setlist-parte",
      "palco-setlist-pe"
     ],
     "nav": {
      "pt": "A página da música",
      "en": "The song page",
      "es": "La página de la canción"
     },
     "words": "dividir juntar refrão tom transpor pisar"
    },
    {
     "id": "palco-setlist-parte",
     "title": {
      "pt": "Mais opções da parte: o Editor da música",
      "en": "More options for a part: the Song editor",
      "es": "Más opciones de la parte: el Editor de la canción"
     },
     "purpose": {
      "pt": "Para o ajuste fino: uma parte por vez, com a prévia do palco ao lado. Aqui ficam o que a página da música não mostra, como a cor, as cifras em quadros e as mensagens para outros aparelhos.",
      "en": "For fine tuning: one part at a time, with the stage preview beside it. This is where you find what the song page doesn’t show, such as the color, the chords in boxes and the messages to other devices.",
      "es": "Para el ajuste fino: una parte a la vez, con la vista previa del escenario al lado. Aquí está lo que la página de la canción no muestra, como el color, los acordes en recuadros y los mensajes para otros equipos."
     },
     "howto": [
      {
       "pt": "Na página da música, toque no nome da parte e em <strong>Mais opções</strong>.",
       "en": "On the song page, tap the part name and then <strong>More options</strong>.",
       "es": "En la página de la canción, toca el nombre de la parte y luego <strong>Más opciones</strong>."
      },
      {
       "pt": "Na faixa <strong>Bloco</strong>, escolha a parte. O <strong>+</strong> no fim acrescenta uma.",
       "en": "In the <strong>Block</strong> strip, choose the part. The <strong>+</strong> at the end adds one.",
       "es": "En la franja <strong>Bloque</strong>, elige la parte. El <strong>+</strong> del final agrega una."
      },
      {
       "pt": "Ajuste e confira na prévia. No celular, o botão <strong>VER</strong> abre os ajustes dela.",
       "en": "Adjust it and check the preview. On a phone, the <strong>VIEW</strong> button opens its settings.",
       "es": "Ajusta y revisa la vista previa. En el celular, el botón <strong>VER</strong> abre sus ajustes."
      },
      {
       "pt": "<strong>CONCLUIR</strong> volta para a página da música.",
       "en": "<strong>DONE</strong> goes back to the song page.",
       "es": "<strong>LISTO</strong> vuelve a la página de la canción."
      }
     ],
     "shot": "stage-sl-parte",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-st-strip",
       "label": {
        "pt": "blocos da música",
        "en": "the song’s blocks",
        "es": "bloques de la canción"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-st-part",
       "label": {
        "pt": "som, tom, letra e o que mostra",
        "en": "sound, key, lyrics and what it shows",
        "es": "sonido, tono, letra y lo que muestra"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-st-card.is-text",
       "label": {
        "pt": "os acordes do bloco",
        "en": "the block’s chords",
        "es": "los acordes del bloque"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-st-area",
       "label": {
        "pt": "a prévia do palco",
        "en": "the stage preview",
        "es": "la vista previa del escenario"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-st-opts",
       "label": {
        "pt": "ajustes da prévia",
        "en": "preview settings",
        "es": "ajustes de la vista previa"
       }
      },
      {
       "n": 6,
       "sel": ".bf-sl-disc",
       "label": {
        "pt": "mais opções",
        "en": "more options",
        "es": "más opciones"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "A faixa de blocos",
        "en": "The block strip",
        "es": "La franja de bloques"
       },
       "type": {
        "pt": "navegação",
        "en": "navigation",
        "es": "navegación"
       },
       "desc": {
        "pt": "<p>As partes da música em ordem, com o número e a cor de cada uma; a que você está editando fica acesa. Uma parte que toca mais de uma vez é a mesma: mudou aqui, mudou em todas.</p>",
        "en": "<p>The song’s parts in order, each with its number and color; the one you are editing is lit. A part that plays more than once is the same one: change it here and it changes everywhere.</p>",
        "es": "<p>Las partes de la canción en orden, con el número y el color de cada una; la que estás editando queda encendida. Una parte que suena más de una vez es la misma: si la cambias aquí, cambia en todas.</p>"
       }
      },
      {
       "name": {
        "pt": "Som, Tom, Letra, Bloco e Mostra",
        "en": "Sound, Key, Lyrics, Block and Shows",
        "es": "Sonido, Tono, Letra, Bloque y Muestra"
       },
       "type": {
        "pt": "cartão do bloco",
        "en": "block card",
        "es": "tarjeta del bloque"
       },
       "desc": {
        "pt": "<p><strong>Som</strong> é o preset da controladora que o bloco chama. Nasce em <strong>SEM TROCA</strong>: o som continua o que estava. <strong>Tom</strong> vale para a música inteira.</p><p><strong>Letra</strong> guarda uma linha que marca onde o bloco começa: aparece grande em cima dos acordes e é a sua deixa (não existe em CIFRAS + NOTAS, onde a letra já está na tela). <strong>Bloco</strong> acrescenta outro ou apaga este. <strong>Mostra</strong> escolhe entre CIFRAS, CIFRAS + NOTAS e NOTAS.</p>",
        "en": "<p><strong>Sound</strong> is the controller preset the block calls. It starts as <strong>NO CHANGE</strong>: the sound stays as it was. <strong>Key</strong> applies to the whole song.</p><p><strong>Lyrics</strong> holds one line that marks where the block starts: it appears big above the chords and is your cue (it doesn’t exist in CHORDS + NOTES, where the lyrics are already on screen). <strong>Block</strong> adds another or deletes this one. <strong>Shows</strong> chooses between CHORDS, CHORDS + NOTES and NOTES.</p>",
        "es": "<p><strong>Sonido</strong> es el preset de la controladora que el bloque llama. Nace en <strong>SIN CAMBIO</strong>: el sonido sigue como estaba. <strong>Tono</strong> vale para toda la canción.</p><p><strong>Letra</strong> guarda una línea que marca dónde empieza el bloque: aparece grande encima de los acordes y es tu señal (no existe en ACORDES + NOTAS, donde la letra ya está en la pantalla). <strong>Bloque</strong> agrega otro o borra este. <strong>Muestra</strong> elige entre ACORDES, ACORDES + NOTAS y NOTAS.</p>"
       }
      },
      {
       "name": {
        "pt": "Os acordes",
        "en": "The chords",
        "es": "Los acordes"
       },
       "type": {
        "pt": "em CIFRAS",
        "en": "in CHORDS",
        "es": "en ACORDES"
       },
       "desc": {
        "pt": "<p>Toque nos acordes de <strong>Toque para acrescentar</strong>, que já são os do tom, para pôr no fim da lista. Para trocar, mover ou tirar, toque num acorde de <strong>Seus acordes</strong>; o ⌫ apaga o último. <strong>Mais acordes</strong> traz os tipos (m, 7, 7M, sus4…), as 12 notas e um campo para digitar qualquer cifra: D/F#, N.C., %.</p>",
        "en": "<p>Tap the chords in <strong>Tap to add</strong>, already the ones in the song’s key, to put them at the end of the list. To change, move or remove one, tap a chord in <strong>Your chords</strong>; ⌫ deletes the last one. <strong>More chords</strong> has the types (m, 7, 7M, sus4…), the 12 notes and a field to type any chord: D/F#, N.C., %.</p>",
        "es": "<p>Toca los acordes de <strong>Toca para agregar</strong>, que ya son los del tono, para ponerlos al final de la lista. Para cambiar, mover o quitar, toca un acorde de <strong>Tus acordes</strong>; el ⌫ borra el último. <strong>Más acordes</strong> trae los tipos (m, 7, 7M, sus4…), las 12 notas y un campo para escribir cualquier acorde: D/F#, N.C., %.</p>"
       }
      },
      {
       "name": {
        "pt": "A prévia do palco",
        "en": "The stage preview",
        "es": "La vista previa del escenario"
       },
       "type": {
        "pt": "CELULAR ou TABLET",
        "en": "PHONE or TABLET",
        "es": "MÓVIL o TABLET"
       },
       "desc": {
        "pt": "<p>Mostra o bloco do jeito que vai sair no palco. Se a letra encolher para caber ou ficar pequena para ler de longe, um aviso aparece embaixo.</p>",
        "en": "<p>Shows the block just as it will look on stage. If the type shrinks to fit or gets too small to read from a distance, a warning appears below.</p>",
        "es": "<p>Muestra el bloque tal como va a salir en el escenario. Si la letra se encoge para caber o queda pequeña para leer de lejos, aparece un aviso abajo.</p>"
       }
      },
      {
       "name": {
        "pt": "Ajustes da prévia",
        "en": "Preview settings",
        "es": "Ajustes de la vista previa"
       },
       "type": {
        "pt": "tela do palco, cifras e linhas de apoio",
        "en": "stage screen, chords and helper lines",
        "es": "pantalla del escenario, acordes y líneas de apoyo"
       },
       "desc": {
        "pt": "<p><strong>Tela do palco</strong> compara os layouts LETRA E CIFRA e COMPLETO. As <strong>linhas de apoio</strong> aparecem só aqui, nunca no palco.</p><p><strong>Cifras</strong> muda o desenho da folha: em <strong>LIVRES</strong> a letra cresce até encher a tela; em <strong>NA GRADE</strong> o tamanho é fixo e cada acorde fica preso a uma casa acima da letra. No celular deitado, um bloco na grade usa sozinho o layout LETRA E CIFRA.</p>",
        "en": "<p><strong>Stage screen</strong> compares the LYRICS & CHORDS and FULL layouts. The <strong>helper lines</strong> appear only here, never on stage.</p><p><strong>Chords</strong> changes how the sheet is drawn: with <strong>FREE</strong>, the type grows until it fills the screen; with <strong>ON THE GRID</strong>, the size is fixed and each chord is locked to a slot above the lyrics. On a phone in landscape, a block on the grid switches to the LYRICS & CHORDS layout by itself.</p>",
        "es": "<p><strong>Pantalla del escenario</strong> compara los diseños LETRA Y ACORDES y COMPLETO. Las <strong>líneas de apoyo</strong> aparecen solo aquí, nunca en el escenario.</p><p><strong>Acordes</strong> cambia el dibujo de la hoja: en <strong>LIBRES</strong> la letra crece hasta llenar la pantalla; en <strong>EN LA CUADRÍCULA</strong> el tamaño es fijo y cada acorde queda sujeto a una casilla encima de la letra. En el celular en horizontal, un bloque en la cuadrícula usa solo el diseño LETRA Y ACORDES.</p>"
       }
      },
      {
       "name": {
        "pt": "MAIS OPÇÕES",
        "en": "MORE OPTIONS",
        "es": "MÁS OPCIONES"
       },
       "type": {
        "pt": "tipo, nome, repetições, cor",
        "en": "type, name, repeats, color",
        "es": "tipo, nombre, repeticiones, color"
       },
       "desc": {
        "pt": "<p>O tipo do bloco, o nome na tela (em branco, vale o automático), as repetições (o ×2 aparece no palco), a cor, <strong>−½ / +½</strong> para reescrever as cifras deste bloco em outro tom, <strong>MANDAR TAMBÉM</strong> e <strong>DUPLICAR</strong>.</p>",
        "en": "<p>The block’s type, its name on screen (left blank, the automatic one is used), the repeats (the ×2 shows on stage), the color, <strong>−½ / +½</strong> to rewrite this block’s chords in another key, <strong>ALSO SEND</strong> and <strong>DUPLICATE</strong>.</p>",
        "es": "<p>El tipo del bloque, el nombre en la pantalla (en blanco, vale el automático), las repeticiones (el ×2 aparece en el escenario), el color, <strong>−½ / +½</strong> para reescribir los acordes de este bloque en otro tono, <strong>ENVIAR TAMBIÉN</strong> y <strong>DUPLICAR</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Folha de cifra e letra",
        "en": "Chord and lyric sheet",
        "es": "Hoja de acordes y letra"
       },
       "type": {
        "pt": "em CIFRAS + NOTAS",
        "en": "in CHORDS + NOTES",
        "es": "en ACORDES + NOTAS"
       },
       "desc": {
        "pt": "<p>O jeito de escrever a música como numa folha. Cada linha tem um ícone à esquerda: a nota musical é linha de <strong>cifra</strong>, as linhas de texto são <strong>letra</strong>; toque no ícone para trocar. Enter cria a próxima linha, <strong>+ CIFRA E LETRA</strong> acrescenta um par, e tocar numa linha mostra os botões de mover e apagar.</p><p>Em <strong>TEXTO</strong> você digita ou cola tudo de uma vez, com a linha de acordes em cima da linha da letra. Pode colar direto de um site de cifra: os caracteres invisíveis que vêm junto são tirados. No palco, cada acorde vira uma etiqueta em cima da sílaba onde cai.</p>",
        "en": "<p>The way to write the song like a chord sheet. Each line has an icon on the left: the music note is a <strong>chord</strong> line, the text lines are <strong>lyrics</strong>; tap the icon to switch. Enter creates the next line, <strong>+ CHORDS AND LYRICS</strong> adds a pair, and tapping a line shows the buttons to move and delete it.</p><p>In <strong>TEXT</strong> you type or paste everything at once, with the chord line above the lyric line. You can paste straight from a chord site: the invisible characters that come along are removed. On stage, each chord becomes a tag above the syllable where it falls.</p>",
        "es": "<p>La forma de escribir la canción como en una hoja. Cada línea tiene un ícono a la izquierda: la nota musical es línea de <strong>acordes</strong>, las líneas de texto son <strong>letra</strong>; toca el ícono para cambiar. Enter crea la línea siguiente, <strong>+ ACORDES Y LETRA</strong> agrega un par, y tocar una línea muestra los botones de mover y borrar.</p><p>En <strong>TEXTO</strong> escribes o pegas todo de una vez, con la línea de acordes encima de la línea de la letra. Puedes pegar directo de un sitio de acordes: los caracteres invisibles que vienen junto se quitan. En el escenario, cada acorde se vuelve una etiqueta encima de la sílaba donde cae.</p>"
       }
      },
      {
       "name": {
        "pt": "MANDAR TAMBÉM",
        "en": "ALSO SEND",
        "es": "ENVIAR TAMBIÉN"
       },
       "type": {
        "pt": "até 3 mensagens",
        "en": "up to 3 messages",
        "es": "hasta 3 mensajes"
       },
       "desc": {
        "pt": "<p>Mensagens PC ou CC que a controladora manda junto com o bloco, para um VS, a luz ou outro aparelho. Saem toda vez que ele é chamado. Cada uma escolhe a saída: <strong>BLUETOOTH DO HOST</strong> (nas placas com USB host) ou <strong>TODAS AS SAÍDAS</strong>.</p>",
        "en": "<p>PC or CC messages the controller sends along with the block, for backing tracks, lights or another device. They go out every time the block is called. Each one chooses its output: <strong>HOST BLUETOOTH</strong> (on boards with USB host) or <strong>ALL OUTPUTS</strong>.</p>",
        "es": "<p>Mensajes PC o CC que la controladora envía junto con el bloque, para pistas, luces u otro equipo. Salen cada vez que se lo llama. Cada uno elige la salida: <strong>BLUETOOTH DEL HOST</strong> (en las placas con USB host) o <strong>TODAS LAS SALIDAS</strong>.</p>"
       }
      }
     ],
     "group": {
      "pt": "Montar o show",
      "en": "Building the show",
      "es": "Armar el show"
     },
     "nav": {
      "pt": "Mais opções da parte",
      "en": "More options",
      "es": "Más opciones de la parte"
     },
     "see": [
      "palco-setlist-ficha",
      "palco-setlist-tela"
     ],
     "words": "folha estudio cifra letra acordes parte bloco transpor vs playback"
    },
    {
     "id": "palco-setlist-tela",
     "title": {
      "pt": "Ajustar a tela do setlist",
      "en": "Adjusting the setlist screen",
      "es": "Ajustar la pantalla del setlist"
     },
     "purpose": {
      "pt": "Nas configurações, a aba SETLIST muda o arranjo e o tamanho das peças da tela, com a prévia ao lado.",
      "en": "In the settings, the SETLIST tab changes the arrangement and the size of the screen pieces, with the preview beside it.",
      "es": "En los ajustes, la pestaña SETLIST cambia la disposición y el tamaño de las piezas de la pantalla, con la vista previa al lado."
     },
     "howto": [
      {
       "pt": "Abra a barra de cima, toque em <strong>CONFIGURAÇÕES</strong> e escolha <strong>SETLIST</strong> no trilho da esquerda. Sem setlist com música, a prévia mostra um exemplo.",
       "en": "Open the top bar, tap <strong>SETTINGS</strong> and choose <strong>SETLIST</strong> on the left rail. Without a setlist with songs, the preview shows an example.",
       "es": "Abre la barra superior, toca <strong>CONFIGURACIÓN</strong> y elige <strong>SETLIST</strong> en el carril de la izquierda. Sin setlist con canciones, la vista previa muestra un ejemplo."
      },
      {
       "pt": "A faixa da <strong>LETRA · REFERÊNCIA</strong> (a linha da letra em cima dos acordes) tem tamanho próprio, fundo (claro, cor da parte, destaque, escuro ou sem fundo) e, em MAIS OPÇÕES, a cor do texto.",
       "en": "The <strong>LYRICS · CUE</strong> band (the lyrics line above the chords) has its own size, band color (light, part color, accent, dark or none) and, under MORE OPTIONS, the text color.",
       "es": "La franja de <strong>LETRA · REFERENCIA</strong> (la línea de la letra sobre los acordes) tiene tamaño propio, fondo (claro, color de la parte, destaque, oscuro o sin fondo) y, en MÁS OPCIONES, el color del texto."
      }
     ],
     "shot": "stage-set-sl",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-stage-rail [data-cat=\"sl\"]",
       "label": {
        "pt": "categoria SETLIST",
        "en": "SETLIST category",
        "es": "categoría SETLIST"
       }
      },
      {
       "n": 2,
       "sel": "[data-k=\"slLay\"]",
       "label": {
        "pt": "layout da tela",
        "en": "screen layout",
        "es": "diseño de la pantalla"
       }
      },
      {
       "n": 3,
       "sel": "[data-k=\"#slCur\"]",
       "label": {
        "pt": "parte que está tocando",
        "en": "part that is playing",
        "es": "parte que está sonando"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-screen",
       "label": {
        "pt": "prévia",
        "en": "preview",
        "es": "vista previa"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "PRÓXIMA TELA e TELA ANTERIOR",
        "en": "NEXT PAGE and PREVIOUS PAGE",
        "es": "PRÓXIMA PANTALLA y PANTALLA ANTERIOR"
       },
       "type": {
        "pt": "pé ou teclado",
        "en": "foot or keyboard",
        "es": "pie o teclado"
       },
       "desc": {
        "pt": "<p>Cada bloco é uma tela, então <strong>PRÓXIMA TELA</strong> chama o bloco seguinte, com o som dele, e <strong>TELA ANTERIOR</strong> volta. Num bloco em NOTAS com texto comprido, o mesmo comando rola o texto antes de passar. Pelo pé, escolha a ação na <strong>CHAMADA</strong> (CONFIGURAÇÕES › BANCOS) ou nos COMBOS; num footswitch em LIVE, os comandos <strong>SETLIST NEXT PAGE</strong> e <strong>SETLIST PREV PAGE</strong>. No teclado, <strong>Page Down / Page Up</strong> ou <strong>→ / ←</strong>: um pedal Bluetooth de virar página manda essas teclas.</p>",
        "en": "<p>Each block is one screen, so <strong>NEXT PAGE</strong> calls the next block, with its sound, and <strong>PREVIOUS PAGE</strong> goes back. In a NOTES block with long text, the same command scrolls the text before moving on. With your foot, pick the action in <strong>PRESET CALL</strong> (SETTINGS › BANKS) or in COMBOS; on a LIVE footswitch, the <strong>SETLIST NEXT PAGE</strong> and <strong>SETLIST PREV PAGE</strong> commands. On the keyboard, <strong>Page Down / Page Up</strong> or <strong>→ / ←</strong>: a Bluetooth page-turner pedal sends those keys.</p>",
        "es": "<p>Cada bloque es una pantalla, así que <strong>PRÓXIMA PANTALLA</strong> llama al bloque siguiente, con su sonido, y <strong>PANTALLA ANTERIOR</strong> vuelve. En un bloque de NOTAS con texto largo, el mismo comando desplaza el texto antes de pasar. Con el pie, elige la acción en la <strong>LLAMADA</strong> (CONFIGURACIÓN › BANCOS) o en los COMBOS; en un footswitch en LIVE, los comandos <strong>SETLIST NEXT PAGE</strong> y <strong>SETLIST PREV PAGE</strong>. En el teclado, <strong>Page Down / Page Up</strong> o <strong>→ / ←</strong>: un pedal Bluetooth de pasar página envía esas teclas.</p>"
       }
      },
      {
       "name": {
        "pt": "TOM (tom no palco)",
        "en": "KEY (key on stage)",
        "es": "TONO (tono en el escenario)"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>No cabeçalho, a cápsula <strong>− TOM +</strong>: cada toque em − ou + sobe ou desce meio tom o que a tela mostra (os quadros de cifras, as linhas de acordes da folha e o tom do cabeçalho, que passa a dizer por exemplo “Tom G (+2)”). <strong>A música gravada não muda</strong>: é para a noite em que a banda toca em outro tom. Tocar no TOM abre a janela com VOLTAR AO ORIGINAL, que desfaz. O mesmo ajuste está na página da música, em <strong>⋯ › Detalhes da música › Tom no palco</strong>. Para mudar os acordes de vez, use o <strong>−</strong> e o <strong>+</strong> do <strong>Tom</strong>, no alto da página da música.</p>",
        "en": "<p>In the header, the <strong>− KEY +</strong> capsule: each tap on − or + moves what the screen shows a half step up or down (the chord boxes, the chord lines of the sheet and the key in the header, which then reads for example “Key G (+2)”). <strong>The saved song does not change</strong>: it is for the night the band plays in another key. Tapping KEY opens the window with BACK TO ORIGINAL, which undoes it. The same setting is on the song page, under <strong>⋯ › Song details › Key on stage</strong>. To change the chords for good, use the <strong>−</strong> and <strong>+</strong> of the <strong>Key</strong>, at the top of the song page.</p>",
        "es": "<p>En el encabezado, la cápsula <strong>− TONO +</strong>: cada toque en − o + sube o baja medio tono lo que muestra la pantalla (los cuadros de acordes, las líneas de acordes de la hoja y el tono del encabezado, que pasa a decir por ejemplo “Tono G (+2)”). <strong>La canción guardada no cambia</strong>: es para la noche en que la banda toca en otro tono. Tocar en TONO abre la ventana con VOLVER AL ORIGINAL, que lo deshace. El mismo ajuste está en la página de la canción, en <strong>⋯ › Detalles de la canción › Tono en el escenario</strong>. Para cambiar los acordes de verdad, usa el <strong>−</strong> y el <strong>+</strong> del <strong>Tono</strong>, en lo alto de la página de la canción.</p>"
       }
      },
      {
       "name": {
        "pt": "Cartão Folha",
        "en": "Sheet card",
        "es": "Tarjeta Hoja"
       },
       "type": {
        "pt": "tamanho da letra e da cifra",
        "en": "lyrics and chord size",
        "es": "tamaño de la letra y de los acordes"
       },
       "desc": {
        "pt": "<p>Na categoria SETLIST das configurações do palco. <strong>Tamanho da letra</strong> e <strong>Tamanho da cifra</strong> vão de PP a GG e valem para as folhas com as cifras LIVRES. O app escolhe sozinho a maior letra que cabe: divide a parte em até três colunas e quebra a linha comprida em duas, sem cortar nada.</p>",
        "en": "<p>In the SETLIST category of the stage settings. <strong>Lyrics size</strong> and <strong>Chord size</strong> go from XS to XL and apply to sheets with FREE chords. The app picks the largest type that fits by itself: it splits the part into up to three columns and breaks a long line in two, without cutting anything.</p>",
        "es": "<p>En la categoría SETLIST de los ajustes del escenario. <strong>Tamaño de la letra</strong> y <strong>Tamaño de la cifra</strong> van de PP a GG y valen para las hojas con los acordes LIBRES. La aplicación elige sola la letra más grande que cabe: divide la parte en hasta tres columnas y parte la línea larga en dos, sin cortar nada.</p>"
       }
      },
      {
       "name": {
        "pt": "Layout da tela",
        "en": "Screen layout",
        "es": "Diseño de la pantalla"
       },
       "type": {
        "pt": "5 opções",
        "en": "5 options",
        "es": "5 opciones"
       },
       "desc": {
        "pt": "<p><strong>COMPLETO</strong> (música, faixa de partes, anotações e rodapé), <strong>PARTES AO LADO</strong> (as partes numa coluna, as anotações à direita — precisa de tela larga), <strong>ANOTAÇÕES GRANDES</strong> (a música numa linha só e as anotações com a maior parte da tela) , <strong>SÓ AS PARTES</strong> (os cartões das partes ocupam a tela, sem anotações) e <strong>LETRA E CIFRA</strong> (a música numa linha, a folha com a maior parte da tela e as partes numa barra baixa embaixo — feito para a FOLHA). No celular deitado, uma música com letra já abre assim.</p>",
        "en": "<p><strong>FULL</strong> (song, parts strip, notes and footer), <strong>PARTS ON THE SIDE</strong> (the parts in a column, the notes on the right — needs a wide screen), <strong>BIG NOTES</strong> (the song on a single line and the notes taking most of the screen) <strong>PARTS ONLY</strong> (the part cards fill the screen, no notes) and <strong>LYRICS + CHORDS</strong> (the song on one line, the sheet taking most of the screen and the parts in a low bar below — made for the SHEET). On a phone held sideways, a song with lyrics already opens this way.</p>",
        "es": "<p><strong>COMPLETO</strong> (canción, franja de partes, notas y pie), <strong>PARTES AL LADO</strong> (las partes en una columna, las notas a la derecha — necesita pantalla ancha), <strong>NOTAS GRANDES</strong> (la canción en una sola línea y las notas ocupando la mayor parte de la pantalla) , <strong>SOLO LAS PARTES</strong> (las tarjetas de las partes ocupan la pantalla, sin notas) y <strong>LETRA Y CIFRA</strong> (la canción en una línea, la hoja ocupando la mayor parte de la pantalla y las partes en una barra baja abajo — hecho para la HOJA). En el celular en horizontal, una canción con letra ya se abre así.</p>"
       }
      },
      {
       "name": {
        "pt": "Parte que está tocando",
        "en": "Part that is playing",
        "es": "Parte que está sonando"
       },
       "type": {
        "pt": "animação, velocidade e marcas",
        "en": "animation, speed and tags",
        "es": "animación, velocidad y marcas"
       },
       "desc": {
        "pt": "<p>Quatro jeitos prontos de deixar a parte atual evidente de longe: <strong>SEM</strong>, <strong>DISCRETO</strong> (brilho lento), <strong>DESTACADO</strong> (o padrão: o halo acende e apaga, com a marca AGORA) e <strong>SHOW</strong> (um traço de luz corre em volta, poucas barras de VU no canto e as outras partes apagadas). <strong>PERSONALIZAR</strong> abre cada peça: o efeito (BRILHO, CONTORNO, VARREDURA ou SEM), a velocidade, o VU (no canto ou no bloco todo), a marca AGORA e apagar as outras partes. Com “reduzir movimento” ligado no aparelho, a parte só fica acesa.</p>",
        "en": "<p>Four ready-made ways to make the current part easy to see from afar: <strong>NONE</strong>, <strong>SUBTLE</strong> (slow glow), <strong>HIGHLIGHTED</strong> (the default: the halo fades in and out, with the NOW tag) and <strong>SHOW</strong> (a line of light runs around it, a few VU bars in the corner and the other parts dimmed). <strong>CUSTOMIZE</strong> opens each piece: the effect (GLOW, OUTLINE, SWEEP or NONE), the speed, the VU (in the corner or across the whole block), the NOW tag and dimming the other parts. With “reduce motion” on in the device, the part just stays lit.</p>",
        "es": "<p>Cuatro formas listas de dejar la parte actual evidente de lejos: <strong>SIN</strong>, <strong>DISCRETO</strong> (brillo lento), <strong>DESTACADO</strong> (el predeterminado: el halo se enciende y se apaga, con la marca AHORA) y <strong>SHOW</strong> (un trazo de luz corre alrededor, pocas barras de VU en la esquina y las otras partes apagadas). <strong>PERSONALIZAR</strong> abre cada pieza: el efecto (BRILLO, CONTORNO, BARRIDO o SIN), la velocidad, el VU (en la esquina o en todo el bloque), la marca AHORA y apagar las otras partes. Con “reducir movimiento” activado en el aparato, la parte solo queda encendida.</p>"
       }
      },
      {
       "name": {
        "pt": "Tamanho da letra e o que aparece",
        "en": "Text size and what shows",
        "es": "Tamaño de la letra y lo que aparece"
       },
       "type": {
        "pt": "opções",
        "en": "options",
        "es": "opciones"
       },
       "desc": {
        "pt": "<p><strong>Tamanho da letra</strong>: um só para as anotações, a letra e os acordes da folha e a faixa da letra. <strong>Mostrar na tela</strong> (chips numerados): artista, tom e BPM; o preset de cada parte; a marca A SEGUIR; o número da música e o nome do setlist; e o rodapé com as músicas vizinhas (desligado, a lista do setlist vai para o cabeçalho). O fundo da faixa da letra é claro, da cor da parte, escuro ou sem fundo — a cor do texto acompanha sozinha. Em MAIS OPÇÕES, o tamanho dos cartões das partes.</p>",
        "en": "<p><strong>Text size</strong>: one for the notes, the lyrics and chords of the sheet and the lyric strip. <strong>Show on screen</strong> (numbered chips): artist, key and BPM; the preset of each part; the UP NEXT tag; the song number and the setlist name; and the footer with the neighbouring songs (when off, the setlist list goes to the header). The lyric strip background is light, the part color, dark or none — the text color follows by itself. Under MORE OPTIONS, the size of the part cards.</p>",
        "es": "<p><strong>Tamaño de la letra</strong>: uno solo para las notas, la letra y los acordes de la hoja y la franja de la letra. <strong>Mostrar en pantalla</strong> (chips numerados): artista, tono y BPM; el preset de cada parte; la marca A CONTINUACIÓN; el número de la canción y el nombre del setlist; y el pie con las canciones vecinas (desactivado, la lista del setlist va al encabezado). El fondo de la franja de la letra es claro, del color de la parte, oscuro o sin fondo — el color del texto acompaña solo. En MÁS OPCIONES, el tamaño de las tarjetas de las partes.</p>"
       }
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba SETLIST",
      "en": "SETLIST tab",
      "es": "Pestaña SETLIST"
     }
    },
    {
     "id": "setlist-visual",
     "title": {
      "pt": "A aparência do setlist — aba APARÊNCIA",
      "en": "The look of the setlist — LOOK tab",
      "es": "El aspecto del setlist — pestaña APARIENCIA"
     },
     "purpose": {
      "pt": "Fundo, cores e letra da tela do setlist. São as mesmas escolhas do Modo Palco: mudou aqui, muda lá. A prévia desta aba mostra o PALCO BFMIDI; ao fechar as configurações, você volta ao setlist com o visual novo.",
      "en": "Background, colors and font of the setlist screen. They are the same choices as in Stage Mode: change them here and they change there. The preview in this tab shows the BFMIDI STAGE; when you close the settings, you go back to the setlist with the new look.",
      "es": "Fondo, colores y letra de la pantalla del setlist. Son las mismas opciones del Modo Escenario: si cambias aquí, cambia allí. La vista previa de esta pestaña muestra el ESCENARIO BFMIDI; al cerrar los ajustes, vuelves al setlist con el aspecto nuevo."
     },
     "shot": "stage-set-visual",
     "fields": [
      {
       "name": {
        "pt": "Metal, couro e luz",
        "en": "Metal, leather and light",
        "es": "Metal, cuero y luz"
       },
       "type": {
        "pt": "interruptor",
        "en": "switch",
        "es": "interruptor"
       },
       "desc": {
        "pt": "<p>O palco nasce com chapa escovada, couro, tela de amplificador e LEDs acesos. Desligado, ele fica liso. Em celular mais fraco, o próprio aplicativo tira o desfoque e o movimento e mantém o visual.</p>",
        "en": "<p>The stage comes with brushed metal, leather, grille cloth and glowing LEDs. Turned off, it looks flat. On a weaker phone the app itself drops the blur and the motion and keeps the look.</p>",
        "es": "<p>El escenario nace con chapa cepillada, cuero, tela de amplificador y LEDs encendidos. Desactivado, queda liso. En un celular más débil, la propia aplicación quita el desenfoque y el movimiento y mantiene el visual.</p>"
       }
      },
      {
       "name": {
        "pt": "Visuais prontos",
        "en": "Ready-made looks",
        "es": "Visuales listos"
       },
       "type": {
        "pt": "cartões",
        "en": "cards",
        "es": "tarjetas"
       },
       "desc": {
        "pt": "<p><strong>PADRÃO</strong>, <strong>ALTO CONTRASTE</strong>, <strong>OLED PRETO</strong>, <strong>ÂMBAR</strong>, <strong>NEON</strong>, <strong>AÇO</strong>, <strong>COR DO PRESET</strong> e <strong>LIMPO</strong>. Um toque troca fundo, destaque, fonte, cantos e painéis de uma vez; layouts e imagens não mudam, e o DESFAZER volta.</p>",
        "en": "<p><strong>DEFAULT</strong>, <strong>HIGH CONTRAST</strong>, <strong>OLED BLACK</strong>, <strong>AMBER</strong>, <strong>NEON</strong>, <strong>STEEL</strong>, <strong>PRESET COLOR</strong> and <strong>CLEAN</strong>. One tap changes background, accent, font, corners and panels at once; layouts and images do not change, and UNDO brings it back.</p>",
        "es": "<p><strong>PREDETERMINADO</strong>, <strong>ALTO CONTRASTE</strong>, <strong>OLED NEGRO</strong>, <strong>ÁMBAR</strong>, <strong>NEÓN</strong>, <strong>ACERO</strong>, <strong>COLOR DEL PRESET</strong> y <strong>LIMPIO</strong>. Un toque cambia fondo, acento, fuente, esquinas y paneles de una vez; los layouts y las imágenes no cambian, y DESHACER lo revierte.</p>"
       }
      },
      {
       "name": {
        "pt": "Fundo e escurecer a imagem",
        "en": "Background and dimming the image",
        "es": "Fondo y oscurecer la imagen"
       },
       "type": {
        "pt": "cores",
        "en": "colors",
        "es": "colores"
       },
       "desc": {
        "pt": "<p>Oito fundos prontos, <strong>LIVRE</strong> (duas cores à escolha) e <strong>IMAGEM</strong> (uma imagem na tela inteira, atrás da cifra). Com imagem, <strong>Escurecer a imagem</strong> ajuda a ler: NÃO, POUCO, MÉDIO ou MUITO.</p>",
        "en": "<p>Eight ready-made backgrounds, <strong>FREE</strong> (two colors of your choice) and <strong>IMAGE</strong> (an image on the whole screen, behind the chords). With an image, <strong>Dim the image</strong> helps you read: NO, A LITTLE, MEDIUM or A LOT.</p>",
        "es": "<p>Ocho fondos listos, <strong>LIBRE</strong> (dos colores a elección) e <strong>IMAGEN</strong> (una imagen en toda la pantalla, detrás de los acordes). Con imagen, <strong>Oscurecer la imagen</strong> ayuda a leer: NO, UN POCO, MEDIO o MUCHO.</p>"
       }
      },
      {
       "name": {
        "pt": "Cor de destaque e cores do LED",
        "en": "Accent color and LED colors",
        "es": "Color de acento y colores del LED"
       },
       "type": {
        "pt": "cores",
        "en": "colors",
        "es": "colores"
       },
       "desc": {
        "pt": "<p>Nove cores e a livre (matiz, saturação e brilho). <strong>Cores seguem o LED do preset</strong>: <strong>NÃO</strong>, <strong>SÓ O DESTAQUE</strong> ou <strong>FUNDO E DESTAQUE</strong> — a tela muda de cor junto com o anel a cada troca de preset.</p>",
        "en": "<p>Nine colors and a free one (hue, saturation and brightness). <strong>Colors follow the preset LED</strong>: <strong>NO</strong>, <strong>ACCENT ONLY</strong> or <strong>BACKGROUND AND ACCENT</strong> — the screen changes color with the ring at each preset change.</p>",
        "es": "<p>Nueve colores y el libre (tono, saturación y brillo). <strong>Los colores siguen el LED del preset</strong>: <strong>NO</strong>, <strong>SOLO EL ACENTO</strong> o <strong>FONDO Y ACENTO</strong> — la pantalla cambia de color junto con el anillo en cada cambio de preset.</p>"
       }
      },
      {
       "name": {
        "pt": "Letra e tamanho",
        "en": "Font and size",
        "es": "Letra y tamaño"
       },
       "type": {
        "pt": "texto",
        "en": "text",
        "es": "texto"
       },
       "desc": {
        "pt": "<p>Letras do próprio sistema (Padrão, Arredondada, Estreita, Mono, Serifada) e duas que vêm dentro dos aplicativos: <strong>BIG SHOULDERS</strong> (condensada) e <strong>LED (DSEG14)</strong>, que vale só para os nomes grandes. Nada é baixado: funciona sem internet. O tamanho da letra e da cifra da folha fica na aba <strong>SETLIST</strong>.</p>",
        "en": "<p>System fonts (Default, Rounded, Narrow, Mono, Serif) and two that come inside the apps: <strong>BIG SHOULDERS</strong> (condensed) and <strong>LED (DSEG14)</strong>, which applies only to the big names. Nothing is downloaded: it works without internet. The size of the sheet's lyrics and chords is in the <strong>SETLIST</strong> tab.</p>",
        "es": "<p>Fuentes del propio sistema (Predeterminada, Redondeada, Estrecha, Mono, Serif) y dos que vienen dentro de las apps: <strong>BIG SHOULDERS</strong> (condensada) y <strong>LED (DSEG14)</strong>, que vale solo para los nombres grandes. No se descarga nada: funciona sin internet. El tamaño de la letra y de los acordes de la hoja está en la pestaña <strong>SETLIST</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Alto contraste e mais opções",
        "en": "High contrast and more options",
        "es": "Alto contraste y más opciones"
       },
       "type": {
        "pt": "estilo",
        "en": "style",
        "es": "estilo"
       },
       "desc": {
        "pt": "<p><strong>Alto contraste</strong> deixa tudo em preto e branco fortes, para palco aberto e sol. Em <strong>MAIS OPÇÕES</strong>: painéis (SÓLIDOS, de VIDRO ou SEM PAINEL), cantos e o brilho dos itens ativos.</p>",
        "en": "<p><strong>High contrast</strong> makes everything strong black and white, for open-air stages and sunlight. Under <strong>MORE OPTIONS</strong>: panels (SOLID, GLASS or NO PANEL), corners and the glow of active items.</p>",
        "es": "<p><strong>Alto contraste</strong> deja todo en blanco y negro fuertes, para escenario abierto y sol. En <strong>MÁS OPCIONES</strong>: paneles (SÓLIDOS, de VIDRIO o SIN PANEL), esquinas y el brillo de los elementos activos.</p>"
       }
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba APARÊNCIA",
      "en": "LOOK tab",
      "es": "Pestaña APARIENCIA"
     },
     "howto": [
      {
       "pt": "Toque na <strong>engrenagem</strong>, no canto direito, e escolha <strong>APARÊNCIA</strong> no trilho da esquerda.",
       "en": "Tap the <strong>gear</strong> in the right corner and choose <strong>LOOK</strong> on the left rail.",
       "es": "Toca el <strong>engranaje</strong>, en la esquina derecha, y elige <strong>APARIENCIA</strong> en el carril de la izquierda."
      },
      {
       "pt": "Cada opção é um cartão com o desenho da peça que ela muda. <strong>DESFAZER</strong> volta a última mudança e <strong>MAIS OPÇÕES</strong> guarda as menos usadas.",
       "en": "Each option is a card with a drawing of the piece it changes. <strong>UNDO</strong> reverts the last change and <strong>MORE OPTIONS</strong> keeps the less used ones.",
       "es": "Cada opción es una tarjeta con el dibujo de la pieza que cambia. <strong>DESHACER</strong> revierte el último cambio y <strong>MÁS OPCIONES</strong> guarda las menos usadas."
      }
     ]
    },
    {
     "id": "setlist-imagens",
     "title": {
      "pt": "Uma imagem atrás do setlist",
      "en": "An image behind the setlist",
      "es": "Una imagen detrás del setlist"
     },
     "purpose": {
      "pt": "A tela do setlist pode ter uma imagem no fundo: a do preset na controladora, uma da galeria do app ou uma foto sua. É a mesma imagem do Modo Palco.",
      "en": "The setlist screen can have an image in the background: the preset image from the controller, one from the app gallery or a photo of yours. It is the same image as in Stage Mode.",
      "es": "La pantalla del setlist puede tener una imagen de fondo: la del preset en la controladora, una de la galería de la app o una foto tuya. Es la misma imagen del Modo Escenario."
     },
     "howto": [
      {
       "pt": "Nas configurações, aba <strong>APARÊNCIA</strong>, escolha <strong>Fundo: IMAGEM</strong>. Sem isso, a imagem não aparece no setlist.",
       "en": "In the settings, <strong>LOOK</strong> tab, choose <strong>Background: IMAGE</strong>. Without it, the image does not appear on the setlist.",
       "es": "En los ajustes, pestaña <strong>APARIENCIA</strong>, elige <strong>Fondo: IMAGEN</strong>. Sin eso, la imagen no aparece en el setlist."
      },
      {
       "pt": "Abra a aba <strong>IMAGENS</strong>.",
       "en": "Open the <strong>IMAGES</strong> tab.",
       "es": "Abre la pestaña <strong>IMÁGENES</strong>."
      },
      {
       "pt": "Escolha se vale para <strong>TODOS OS PRESETS</strong> ou <strong>SÓ O A1</strong> (o preset atual).",
       "en": "Choose whether it applies to <strong>ALL PRESETS</strong> or <strong>ONLY A1</strong> (the current preset).",
       "es": "Elige si vale para <strong>TODOS LOS PRESETS</strong> o <strong>SOLO A1</strong> (el preset actual)."
      },
      {
       "pt": "Toque em <strong>Do display</strong>, numa imagem da galeria ou em <strong>ENVIAR FOTO</strong>.",
       "en": "Tap <strong>From display</strong>, an image from the gallery or <strong>UPLOAD PHOTO</strong>.",
       "es": "Toca <strong>Del display</strong>, una imagen de la galería o <strong>SUBIR FOTO</strong>."
      },
      {
       "pt": "Em <strong>RECORTE DA IMAGEM</strong>, arraste para escolher a parte que aparece e ajuste o <strong>ZOOM</strong>.",
       "en": "In <strong>IMAGE CROP</strong>, drag to choose which part shows and adjust the <strong>ZOOM</strong>.",
       "es": "En <strong>RECORTE DE LA IMAGEN</strong>, arrastra para elegir la parte que aparece y ajusta el <strong>ZOOM</strong>."
      }
     ],
     "shot": "stage-sl-foto",
     "fields": [
      {
       "name": {
        "pt": "Fotos suas",
        "en": "Your photos",
        "es": "Tus fotos"
       },
       "type": {
        "pt": "apps",
        "en": "apps",
        "es": "apps"
       },
       "desc": {
        "pt": "<p>As fotos enviadas são reduzidas e guardadas só no aplicativo, neste aparelho — <strong>nunca vão para a controladora</strong> e não ocupam a memória de imagens dela. O X no canto apaga a foto.</p>",
        "en": "<p>Uploaded photos are scaled down and stored only in the app, on this device — <strong>they never go to the controller</strong> and don't use up its image memory. The X in the corner deletes the photo.</p>",
        "es": "<p>Las fotos subidas se reducen y se guardan solo en la app, en este aparato — <strong>nunca van a la controladora</strong> y no ocupan su memoria de imágenes. La X de la esquina borra la foto.</p>"
       }
      },
      {
       "name": {
        "pt": "Galeria do app",
        "en": "App gallery",
        "es": "Galería de la app"
       },
       "type": {
        "pt": "apps",
        "en": "apps",
        "es": "apps"
       },
       "desc": {
        "pt": "<p>Fundos prontos (aço, luzes, fumaça, galáxia, holofotes, neon, pôr do sol, tablado) que vêm com o editor, nos aplicativos e no site.</p>",
        "en": "<p>Ready-made backgrounds (steel, lights, smoke, galaxy, spotlights, neon, sunset, stage floor) that come with the editor, in the apps and on the website.</p>",
        "es": "<p>Fondos listos (acero, luces, humo, galaxia, reflectores, neón, atardecer, tarima) que vienen con el editor, en las apps y en el sitio.</p>"
       }
      },
      {
       "name": {
        "pt": "Recorte",
        "en": "Crop",
        "es": "Recorte"
       },
       "type": {
        "pt": "ajuste",
        "en": "adjustment",
        "es": "ajuste"
       },
       "desc": {
        "pt": "<p>Cada imagem guarda o seu enquadramento: arraste para escolher o ponto, use o zoom (100 a 300%) e <strong>CENTRALIZAR</strong> para voltar ao meio.</p>",
        "en": "<p>Each image keeps its own framing: drag to choose the focus point, use the zoom (100 to 300%) and <strong>CENTER</strong> to go back to the middle.</p>",
        "es": "<p>Cada imagen guarda su propio encuadre: arrastra para elegir el punto, usa el zoom (100 a 300%) y <strong>CENTRAR</strong> para volver al centro.</p>"
       }
      },
      {
       "name": {
        "pt": "Sempre a imagem da tela PRESET",
        "en": "Always the PRESET screen image",
        "es": "Siempre la imagen de la pantalla PRESET"
       },
       "type": {
        "pt": "interruptor",
        "en": "switch",
        "es": "interruptor"
       },
       "desc": {
        "pt": "<p>Ligada (padrão), a imagem do palco é o fundo da tela PRESET mesmo com o pedal em LIVE. Desligada, em LIVE aparece o fundo da tela LIVE. Só vale quando a imagem vem do display da controladora.</p>",
        "en": "<p>On (default), the stage image is the PRESET screen background even with the pedal in LIVE. Off, in LIVE the LIVE screen background shows. Only applies when the image comes from the controller display.</p>",
        "es": "<p>Activada (predeterminado), la imagen del escenario es el fondo de la pantalla PRESET aun con el pedal en LIVE. Desactivada, en LIVE aparece el fondo de la pantalla LIVE. Solo vale cuando la imagen viene del display de la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "Uma imagem por preset",
        "en": "One image per preset",
        "es": "Una imagen por preset"
       },
       "type": {
        "pt": "dica",
        "en": "tip",
        "es": "consejo"
       },
       "desc": {
        "pt": "<p>Escolhendo a imagem em <strong>SÓ O A1</strong>, ela vale só naquele preset. Como cada parte da música chama um preset, o fundo muda junto com a parte.</p>",
        "en": "<p>If you choose the image under <strong>ONLY A1</strong>, it applies only to that preset. Since each part of the song calls a preset, the background changes along with the part.</p>",
        "es": "<p>Si eliges la imagen en <strong>SOLO A1</strong>, vale solo en ese preset. Como cada parte de la canción llama un preset, el fondo cambia junto con la parte.</p>"
       }
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Imagem de fundo",
      "en": "Background image",
      "es": "Imagen de fondo"
     }
    },
    {
     "id": "setlist-geral",
     "title": {
      "pt": "Como a tela se comporta — aba AJUSTES",
      "en": "How the screen behaves — SETTINGS tab",
      "es": "Cómo se comporta la pantalla — pestaña AJUSTES"
     },
     "purpose": {
      "pt": "Trava de toque, barra de cima e desempenho. Valem no setlist e no Modo Palco.",
      "en": "Touch lock, top bar and performance. They apply to the setlist and to Stage Mode.",
      "es": "Bloqueo táctil, barra superior y rendimiento. Valen en el setlist y en el Modo Escenario."
     },
     "shot": "stage-set-geral",
     "fields": [
      {
       "name": {
        "pt": "Trava de toque",
        "en": "Touch lock",
        "es": "Bloqueo táctil"
       },
       "type": {
        "pt": "segurança",
        "en": "safety",
        "es": "seguridad"
       },
       "desc": {
        "pt": "<p>Em <strong>SEGURAR PARA DESTRAVAR</strong> a tela abre travada: encostar numa parte, numa seta ou num botão não faz nada. Segure o cadeado para destravar; 8 segundos depois do último toque ela trava de novo (uma linha embaixo mostra o tempo). O pé continua funcionando com a tela travada.</p>",
        "en": "<p>With <strong>HOLD TO UNLOCK</strong> the screen opens locked: touching a part, an arrow or a button does nothing. Hold the padlock to unlock; 8 seconds after the last touch it locks again (a line at the bottom shows the time left). Your foot keeps working with the screen locked.</p>",
        "es": "<p>En <strong>MANTENER PARA DESBLOQUEAR</strong> la pantalla abre bloqueada: rozar una parte, una flecha o un botón no hace nada. Mantén el candado para desbloquear; 8 segundos después del último toque se bloquea de nuevo (una línea abajo muestra el tiempo). El pie sigue funcionando con la pantalla bloqueada.</p>"
       }
      },
      {
       "name": {
        "pt": "Barra de cima",
        "en": "Top bar",
        "es": "Barra superior"
       },
       "type": {
        "pt": "chips e tempo",
        "en": "chips and time",
        "es": "chips y tiempo"
       },
       "desc": {
        "pt": "<p>O que a barra de cima mostra: conexão, BPM e relógio (o relógio vem desligado). E quanto tempo ela fica à mostra: 2, 4 ou 8 segundos, ou FIXA (sempre visível, com o palco começando embaixo dela).</p>",
        "en": "<p>What the top bar shows: connection, BPM and clock (the clock is off by default). And how long it stays visible: 2, 4 or 8 seconds, or FIXED (always visible, with the stage starting below it).</p>",
        "es": "<p>Lo que muestra la barra superior: conexión, BPM y reloj (el reloj viene apagado). Y cuánto tiempo queda a la vista: 2, 4 u 8 segundos, o FIJA (siempre visible, con el escenario empezando debajo de ella).</p>"
       }
      },
      {
       "name": {
        "pt": "Desempenho",
        "en": "Performance",
        "es": "Rendimiento"
       },
       "type": {
        "pt": "cartões",
        "en": "cards",
        "es": "tarjetas"
       },
       "desc": {
        "pt": "<p><strong>AUTOMÁTICO</strong> (padrão) escolhe pelo aparelho; <strong>LEVE</strong> tira desfoque, brilhos e animações, para celular mais fraco ou para poupar bateria; <strong>COMPLETO</strong> mantém tudo.</p>",
        "en": "<p><strong>AUTO</strong> (default) decides by device; <strong>LIGHT</strong> removes blur, glows and animations, for slower phones or to save battery; <strong>FULL</strong> keeps everything.</p>",
        "es": "<p><strong>AUTOMÁTICO</strong> (predeterminado) elige según el aparato; <strong>LIGERO</strong> quita desenfoque, brillos y animaciones, para celulares más lentos o para ahorrar batería; <strong>COMPLETO</strong> mantiene todo.</p>"
       }
      },
      {
       "name": {
        "pt": "Só no Modo Palco",
        "en": "Only in Stage Mode",
        "es": "Solo en el Modo Escenario"
       },
       "type": {
        "pt": "limitação",
        "en": "limitation",
        "es": "limitación"
       },
       "desc": {
        "pt": "<p><strong>Barra de presets</strong> e <strong>Acionar com</strong>, na mesma aba, não mudam o setlist: nele, um toque na parte sempre chama a parte. Para não tocar sem querer, use a trava.</p>",
        "en": "<p><strong>Preset bar</strong> and <strong>Trigger by</strong>, in the same tab, do not change the setlist: there, one tap on a part always calls it. To avoid accidental touches, use the lock.</p>",
        "es": "<p><strong>Barra de presets</strong> y <strong>Activar con</strong>, en la misma pestaña, no cambian el setlist: en él, un toque en la parte siempre llama la parte. Para no tocar sin querer, usa el bloqueo.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Tudo nas configurações do palco fica salvo só neste aplicativo, neste aparelho. <strong>RESTAURAR PADRÃO</strong> volta os ajustes de fábrica sem apagar as imagens escolhidas.",
       "en": "Everything in the stage settings is saved only in this app, on this device. <strong>RESTORE DEFAULTS</strong> brings back the factory settings without erasing the images you chose.",
       "es": "Todo en la configuración del escenario se guarda solo en esta app, en este aparato. <strong>RESTAURAR PREDETERMINADO</strong> vuelve a los ajustes de fábrica sin borrar las imágenes elegidas."
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba AJUSTES",
      "en": "SETTINGS tab",
      "es": "Pestaña AJUSTES"
     }
    },
    {
     "id": "setlist-perfis",
     "title": {
      "pt": "Perfis: um visual para cada show",
      "en": "Profiles: one look for each show",
      "es": "Perfiles: un aspecto para cada show"
     },
     "purpose": {
      "pt": "Guarde até seis jeitos de deixar a tela (Ensaio, Show, Estúdio) e passe de um para o outro com um toque. O perfil guarda a aparência do setlist e a do Modo Palco juntas; as músicas não fazem parte dele.",
      "en": "Save up to six ways of setting the screen (Rehearsal, Show, Studio) and switch between them with one tap. A profile keeps the look of the setlist and of Stage Mode together; the songs are not part of it.",
      "es": "Guarda hasta seis formas de dejar la pantalla (Ensayo, Show, Estudio) y pasa de una a otra con un toque. El perfil guarda juntos el aspecto del setlist y el del Modo Escenario; las canciones no forman parte de él."
     },
     "howto": [
      {
       "pt": "Em <strong>CONFIGURAÇÕES</strong>, abra a categoria <strong>PERFIS</strong>.",
       "en": "In <strong>SETTINGS</strong>, open the <strong>PROFILES</strong> category.",
       "es": "En <strong>AJUSTES</strong>, abre la categoría <strong>PERFILES</strong>."
      },
      {
       "pt": "Toque em <strong>NOVO</strong> (começa do padrão) ou em <strong>DUPLICAR</strong> (cópia do perfil marcado) e depois em <strong>RENOMEAR</strong> para dar um nome.",
       "en": "Tap <strong>NEW</strong> (starts from the default) or <strong>DUPLICATE</strong> (a copy of the selected profile), then <strong>RENAME</strong> to give it a name.",
       "es": "Toca <strong>NUEVO</strong> (empieza del predeterminado) o <strong>DUPLICAR</strong> (copia del perfil marcado) y luego <strong>RENOMBRAR</strong> para darle un nombre."
      },
      {
       "pt": "Ajuste o palco como quiser: tudo o que você mudar fica guardado no perfil marcado.",
       "en": "Set the stage up the way you want: everything you change is kept in the selected profile.",
       "es": "Ajusta el escenario como quieras: todo lo que cambies queda guardado en el perfil marcado."
      },
      {
       "pt": "Para trocar, toque no perfil na lista — ou, com as configurações fechadas, na pílula com o nome do perfil na barra de cima (ela aparece quando há dois perfis ou mais).",
       "en": "To switch, tap the profile in the list — or, with the settings closed, the pill with the profile name on the top bar (it shows up when there are two or more profiles).",
       "es": "Para cambiar, toca el perfil en la lista — o, con los ajustes cerrados, la píldora con el nombre del perfil en la barra de arriba (aparece cuando hay dos perfiles o más)."
      }
     ],
     "shot": "stage-set-perfis",
     "fields": [
      {
       "name": {
        "pt": "Seus perfis",
        "en": "Your profiles",
        "es": "Tus perfiles"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p>Até <strong>seis</strong>. Cada perfil guarda todas as opções do palco: layouts, cores, tamanhos, o que mostrar e o jeito de tocar. As fotos enviadas, os recortes e a escolha de em qual palco abrir valem para todos.</p>",
        "en": "<p>Up to <strong>six</strong>. Each profile keeps all the stage options: layouts, colors, sizes, what to show and how touch works. Uploaded photos, crops and the choice of which stage to open apply to all of them.</p>",
        "es": "<p>Hasta <strong>seis</strong>. Cada perfil guarda todas las opciones del escenario: diseños, colores, tamaños, qué mostrar y la forma de tocar. Las fotos subidas, los recortes y la elección de en qué escenario abrir valen para todos.</p>"
       }
      },
      {
       "name": {
        "pt": "Exportar e importar",
        "en": "Export and import",
        "es": "Exportar e importar"
       },
       "type": {
        "pt": "arquivo",
        "en": "file",
        "es": "archivo"
       },
       "desc": {
        "pt": "<p><strong>EXPORTAR</strong> salva o perfil marcado num arquivo; <strong>IMPORTAR</strong> lê esse arquivo em outro aparelho — do celular para o tablet, por exemplo. As fotos não vão no arquivo: no outro aparelho, escolha a imagem de novo.</p>",
        "en": "<p><strong>EXPORT</strong> saves the selected profile to a file; <strong>IMPORT</strong> reads that file on another device — from the phone to the tablet, for example. Photos are not included in the file: choose the image again on the other device.</p>",
        "es": "<p><strong>EXPORTAR</strong> guarda el perfil marcado en un archivo; <strong>IMPORTAR</strong> lee ese archivo en otro aparato — del celular a la tablet, por ejemplo. Las fotos no van en el archivo: en el otro aparato, elige la imagen de nuevo.</p>"
       }
      },
      {
       "name": {
        "pt": "Apagar",
        "en": "Delete",
        "es": "Borrar"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Pede um segundo toque (<strong>APAGAR MESMO?</strong>) e apaga o perfil marcado. O último perfil não pode ser apagado.</p>",
        "en": "<p>Asks for a second tap (<strong>REALLY DELETE?</strong>) and deletes the selected profile. The last profile cannot be deleted.</p>",
        "es": "<p>Pide un segundo toque (<strong>¿BORRAR DE VERDAD?</strong>) y borra el perfil marcado. El último perfil no se puede borrar.</p>"
       }
      }
     ],
     "group": {
      "pt": "Deixar do seu jeito",
      "en": "Make it yours",
      "es": "A tu manera"
     },
     "nav": {
      "pt": "Aba PERFIS",
      "en": "PROFILES tab",
      "es": "Pestaña PERFILES"
     }
    },
    {
     "id": "palco-setlist-backup",
     "title": {
      "pt": "Backup do setlist",
      "en": "Setlist backup",
      "es": "Backup del setlist"
     },
     "purpose": {
      "pt": "Suas músicas e setlists moram só no aparelho, então têm um backup próprio, separado do backup da controladora.",
      "en": "Your songs and setlists live only on the device, so they have their own backup, separate from the controller backup.",
      "es": "Tus canciones y setlists viven solo en el aparato, así que tienen un backup propio, separado del backup de la controladora."
     },
     "howto": [
      {
       "pt": "Na lista do show, toque em <strong>⋯ › Backup</strong>. Nos aplicativos e no app aberto pelo navegador ele também está em <strong>CONFIGURAÇÕES › BACKUP › SETLIST</strong>.",
       "en": "In the show list, tap <strong>⋯ › Backup</strong>. In the apps and in the app opened in a browser it is also under <strong>SETTINGS › BACKUP › SETLIST</strong>.",
       "es": "En la lista del show, toca <strong>⋯ › Backup</strong>. En las apps y en la app abierta en el navegador también está en <strong>CONFIGURACIÓN › BACKUP › SETLIST</strong>."
      },
      {
       "pt": "Toque em <strong>BACKUP COMPLETO</strong> e guarde o arquivo.",
       "en": "Tap <strong>FULL BACKUP</strong> and keep the file.",
       "es": "Toca <strong>BACKUP COMPLETO</strong> y guarda el archivo."
      },
      {
       "pt": "Para voltar, <strong>ABRIR ARQUIVO</strong>: o app mostra um resumo (músicas e setlists novos, iguais e diferentes) antes de mexer em qualquer coisa. Escolha <strong>SOMAR AO QUE JÁ TENHO</strong> ou <strong>SUBSTITUIR TUDO</strong> e toque em <strong>RESTAURAR AGORA</strong>; no fim aparece <strong>DESFAZER RESTAURAÇÃO</strong>. O mesmo botão recebe os arquivos feitos no editor do site (último card).",
       "en": "To bring it back, <strong>OPEN FILE</strong>: the app shows a summary (new, same and different songs and setlists) before touching anything. Choose <strong>ADD TO WHAT I HAVE</strong> or <strong>REPLACE EVERYTHING</strong> and tap <strong>RESTORE NOW</strong>; at the end, <strong>UNDO RESTORE</strong> shows up. The same button takes the files made in the site editor (last card).",
       "es": "Para volver, <strong>ABRIR ARCHIVO</strong>: la app muestra un resumen (canciones y setlists nuevos, iguales y diferentes) antes de tocar nada. Elige <strong>SUMAR A LO QUE YA TENGO</strong> o <strong>REEMPLAZAR TODO</strong> y toca <strong>RESTAURAR AHORA</strong>; al final aparece <strong>DESHACER RESTAURACIÓN</strong>. El mismo botón recibe los archivos hechos en el editor del sitio (última tarjeta)."
      }
     ],
     "shot": "stage-sl-backup",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-bk-sec:first-child .bf-sl-acts .bf-sl-btn.is-primary",
       "label": {
        "pt": "backup completo",
        "en": "full backup",
        "es": "backup completo"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-bk-sec:first-child .bf-sl-acts .bf-sl-btn:not(.is-primary)",
       "label": {
        "pt": "abrir arquivo",
        "en": "open file",
        "es": "abrir archivo"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-rows.is-snaps",
       "label": {
        "pt": "cópias automáticas",
        "en": "automatic copies",
        "es": "copias automáticas"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Cópias automáticas",
        "en": "Automatic copies",
        "es": "Copias automáticas"
       },
       "type": {
        "pt": "proteção",
        "en": "protection",
        "es": "protección"
       },
       "desc": {
        "pt": "<p>O app guarda sozinho até 20 cópias de tudo (uma por dia de uso, e antes de restaurar ou apagar). Elas protegem contra erro de edição — <strong>não</strong> contra desinstalar o app ou trocar de aparelho. Para isso, só o arquivo de backup.</p>",
        "en": "<p>The app keeps up to 20 copies of everything on its own (one per day of use, and before restoring or deleting). They protect against editing mistakes — <strong>not</strong> against uninstalling the app or changing devices. For that, only the backup file.</p>",
        "es": "<p>La app guarda sola hasta 20 copias de todo (una por día de uso, y antes de restaurar o borrar). Protegen contra errores de edición — <strong>no</strong> contra desinstalar la app o cambiar de aparato. Para eso, solo el archivo de backup.</p>"
       }
      },
      {
       "name": {
        "pt": "Somar ou substituir",
        "en": "Add or replace",
        "es": "Sumar o reemplazar"
       },
       "type": {
        "pt": "restauração",
        "en": "restore",
        "es": "restauración"
       },
       "desc": {
        "pt": "<p><strong>SOMAR AO QUE JÁ TENHO</strong> acrescenta o que é novo e nunca apaga nada. Numa música (ou setlist) que existe dos dois lados com diferenças, fica <strong>A MAIS RECENTE</strong> — ou escolha <strong>MANTER AS DUAS</strong>. <strong>SUBSTITUIR TUDO</strong> (só com um backup completo) deixa o aparelho igual ao arquivo, e o resumo diz quantas músicas deixam de existir. Antes de gravar, o app guarda uma cópia automática de como estava.</p>",
        "en": "<p><strong>ADD TO WHAT I HAVE</strong> adds what is new and never deletes anything. For a song (or setlist) that exists on both sides with differences, <strong>THE NEWEST</strong> stays — or choose <strong>KEEP BOTH</strong>. <strong>REPLACE EVERYTHING</strong> (only with a full backup) makes the device the same as the file, and the summary tells you how many songs will no longer exist. Before writing, the app keeps an automatic copy of how things were.</p>",
        "es": "<p><strong>SUMAR A LO QUE YA TENGO</strong> agrega lo que es nuevo y nunca borra nada. En una canción (o setlist) que existe de los dos lados con diferencias, queda <strong>LA MÁS RECIENTE</strong> — o elige <strong>MANTENER LAS DOS</strong>. <strong>REEMPLAZAR TODO</strong> (solo con un backup completo) deja el aparato igual al archivo, y el resumen dice cuántas canciones dejan de existir. Antes de grabar, la app guarda una copia automática de cómo estaba.</p>"
       }
      },
      {
       "name": {
        "pt": "Arquivos separados",
        "en": "Separate files",
        "es": "Archivos separados"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>O backup do setlist não leva presets da controladora, e o backup da controladora não leva o setlist. Cada RESTAURAR recusa o arquivo do outro, dizendo onde ele deve ser restaurado.</p>",
        "en": "<p>The setlist backup doesn’t carry controller presets, and the controller backup doesn’t carry the setlist. Each RESTORE refuses the other’s file, saying where it should be restored.</p>",
        "es": "<p>El backup del setlist no lleva presets de la controladora, y el backup de la controladora no lleva el setlist. Cada RESTAURAR rechaza el archivo del otro, diciendo dónde debe restaurarse.</p>"
       }
      }
     ],
     "group": {
      "pt": "Guardar e levar",
      "en": "Save and carry",
      "es": "Guardar y llevar"
     }
    },
    {
     "id": "palco-setlist-site",
     "title": {
      "pt": "Editar o setlist no computador (site)",
      "en": "Editing the setlist on a computer (website)",
      "es": "Editar el setlist en la computadora (sitio)"
     },
     "purpose": {
      "pt": "O mesmo editor do setlist, no navegador: monte suas músicas e setlists com teclado e tela grande e leve para o app por um arquivo — e o contrário também.",
      "en": "The same setlist editor, in the browser: build your songs and setlists with a keyboard and a big screen and take them to the app with a file — and the other way around.",
      "es": "El mismo editor del setlist, en el navegador: arma tus canciones y setlists con teclado y pantalla grande y llévalos a la app con un archivo — y al revés también."
     },
     "howto": [
      {
       "pt": "Abra <a href=\"https://bfmidi.com.br/setlist/\" target=\"_blank\" rel=\"noopener\">bfmidi.com.br/setlist</a> em qualquer navegador (computador, tablet ou celular). Não precisa de conta nem da controladora. Sem nada salvo, a página oferece <strong>Criar a primeira música</strong>, <strong>Abrir arquivo do app</strong>, o <strong>Banco de músicas</strong> e <strong>Ver um exemplo</strong>.",
       "en": "Open <a href=\"https://bfmidi.com.br/setlist/\" target=\"_blank\" rel=\"noopener\">bfmidi.com.br/setlist</a> in any browser (computer, tablet or phone). You don’t need an account or the controller. With nothing saved yet, the page offers <strong>Create the first song</strong>, <strong>Open a file from the app</strong>, the <strong>Song bank</strong> and <strong>See an example</strong>.",
       "es": "Abre <a href=\"https://bfmidi.com.br/setlist/\" target=\"_blank\" rel=\"noopener\">bfmidi.com.br/setlist</a> en cualquier navegador (computadora, tableta o celular). No necesitas cuenta ni la controladora. Sin nada guardado, la página ofrece <strong>Crear la primera canción</strong>, <strong>Abrir un archivo de la app</strong>, el <strong>Banco de canciones</strong> y <strong>Ver un ejemplo</strong>."
      },
      {
       "pt": "Para trazer o que já está no app: no app, <strong>CONFIGURAÇÕES › BACKUP › SETLIST › BACKUP COMPLETO</strong>; no site, <strong>Abrir arquivo</strong>, confira o resumo e toque em <strong>Restaurar agora</strong>.",
       "en": "To bring what is already in the app: in the app, <strong>SETTINGS › BACKUP › SETLIST › FULL BACKUP</strong>; on the site, <strong>Open file</strong>, check the summary and tap <strong>Restore now</strong>.",
       "es": "Para traer lo que ya está en la app: en la app, <strong>CONFIGURACIÓN › BACKUP › SETLIST › BACKUP COMPLETO</strong>; en el sitio, <strong>Abrir archivo</strong>, revisa el resumen y toca <strong>Restaurar ahora</strong>."
      },
      {
       "pt": "Edite como no app: cole a cifra, ajuste as partes e escolha os sons na tela. No computador a lista do show fica à esquerda e a música aberta à direita.",
       "en": "Edit just like in the app: paste the chords, adjust the parts and choose the sounds on screen. On a computer the show list is on the left and the open song on the right.",
       "es": "Edita como en la app: pega los acordes, ajusta las partes y elige los sonidos en la pantalla. En la computadora la lista del show queda a la izquierda y la canción abierta a la derecha."
      },
      {
       "pt": "Para levar ao app: no site, <strong>Baixar</strong> (no celular, <strong>Compartilhar</strong>); no app, <strong>CONFIGURAÇÕES › BACKUP › SETLIST › ABRIR ARQUIVO</strong>. Com <strong>SOMAR AO QUE JÁ TENHO</strong>, fica a versão mais recente de cada música e de cada setlist.",
       "en": "To take it to the app: on the site, <strong>Download</strong> (on a phone, <strong>Share</strong>); in the app, <strong>SETTINGS › BACKUP › SETLIST › OPEN FILE</strong>. With <strong>ADD TO WHAT I HAVE</strong>, the newest version of each song and each setlist stays.",
       "es": "Para llevarlo a la app: en el sitio, <strong>Descargar</strong> (en el celular, <strong>Compartir</strong>); en la app, <strong>CONFIGURACIÓN › BACKUP › SETLIST › ABRIR ARCHIVO</strong>. Con <strong>SUMAR A LO QUE YA TENGO</strong>, queda la versión más reciente de cada canción y de cada setlist."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Fica neste navegador",
        "en": "It stays in this browser",
        "es": "Queda en este navegador"
       },
       "type": {
        "pt": "armazenamento",
        "en": "storage",
        "es": "almacenamiento"
       },
       "desc": {
        "pt": "<p>O que você edita no site fica só no navegador em que editou: outro navegador, outro computador e o app começam sem isso até você levar o arquivo. Não há conta nem servidor — nada do que você digita sai do navegador. No <strong>Safari</strong>, os dados somem se a página ficar 7 dias sem ser aberta: baixe o arquivo antes.</p>",
        "en": "<p>What you edit on the site stays only in the browser you used: another browser, another computer and the app start without it until you take the file there. There is no account and no server — nothing you type leaves the browser. In <strong>Safari</strong>, the data is erased if the page goes 7 days without being opened: download the file first.</p>",
        "es": "<p>Lo que editas en el sitio queda solo en el navegador donde editaste: otro navegador, otra computadora y la app empiezan sin eso hasta que lleves el archivo. No hay cuenta ni servidor — nada de lo que escribes sale del navegador. En <strong>Safari</strong>, los datos se borran si la página pasa 7 días sin abrirse: descarga el archivo antes.</p>"
       }
      },
      {
       "name": {
        "pt": "Edições dos dois lados",
        "en": "Edits on both sides",
        "es": "Ediciones de los dos lados"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>Se a mesma música (ou o mesmo setlist) foi editada no site e no app, uma das versões ganha — a mais recente, por padrão. Para não perder nada, escolha <strong>MANTER AS DUAS</strong> no resumo. <strong>SOMAR AO QUE JÁ TENHO</strong> nunca apaga: o que foi apagado de um lado continua no outro. Para deixar os dois iguais, use <strong>SUBSTITUIR TUDO</strong> com um backup completo.</p>",
        "en": "<p>If the same song (or the same setlist) was edited on the site and in the app, one version wins — the newest, by default. To lose nothing, choose <strong>KEEP BOTH</strong> in the summary. <strong>ADD TO WHAT I HAVE</strong> never deletes: what was deleted on one side stays on the other. To make both the same, use <strong>REPLACE EVERYTHING</strong> with a full backup.</p>",
        "es": "<p>Si la misma canción (o el mismo setlist) se editó en el sitio y en la app, una versión gana — la más reciente, por defecto. Para no perder nada, elige <strong>MANTENER LAS DOS</strong> en el resumen. <strong>SUMAR A LO QUE YA TENGO</strong> nunca borra: lo que se borró de un lado sigue en el otro. Para dejar los dos iguales, usa <strong>REEMPLAZAR TODO</strong> con un backup completo.</p>"
       }
      },
      {
       "name": {
        "pt": "Nomes dos presets",
        "en": "Preset names",
        "es": "Nombres de los presets"
       },
       "type": {
        "pt": "seletor de preset",
        "en": "preset picker",
        "es": "selector de preset"
       },
       "desc": {
        "pt": "<p>Sem a controladora, o seletor de preset mostra os nomes que vieram no arquivo do app. Um backup da controladora (o de <strong>CONFIGURAÇÕES › BACKUP › COMPLETO</strong>) também serve: ao abri-lo, o site oferece <strong>Usar os nomes dos presets</strong>. O preset de cada parte é só a posição (B3): ele chama o B3 da controladora em que o setlist for tocado.</p>",
        "en": "<p>Without the controller, the preset picker shows the names that came in the app file. A controller backup (the one from <strong>SETTINGS › BACKUP › FULL</strong>) also works: when you open it, the site offers <strong>Use the preset names</strong>. Each part's preset is just a position (B3): it calls B3 on the controller where the setlist is played.</p>",
        "es": "<p>Sin la controladora, el selector de preset muestra los nombres que vinieron en el archivo de la app. Un backup de la controladora (el de <strong>CONFIGURACIÓN › BACKUP › COMPLETO</strong>) también sirve: al abrirlo, el sitio ofrece <strong>Usar los nombres de los presets</strong>. El preset de cada parte es solo la posición (B3): llama al B3 de la controladora donde se toque el setlist.</p>"
       }
      },
      {
       "name": {
        "pt": "A sua controladora",
        "en": "Your controller",
        "es": "Tu controladora"
       },
       "type": {
        "pt": "ajuste",
        "en": "setting",
        "es": "ajuste"
       },
       "desc": {
        "pt": "<p>O arquivo do app diz quantos presets o pé alcança em cada banco e se a placa tem USB host (para o MANDAR TAMBÉM pelo Bluetooth do host); o site se acerta sozinho ao abri-lo. Para mudar à mão, toque em <strong>Como levar para o app</strong>.</p>",
        "en": "<p>The app file says how many presets the foot reaches in each bank and whether the board has a USB host (for ALSO SEND over the host Bluetooth); the site sets itself when you open it. To change it by hand, tap <strong>How to take it to the app</strong>.</p>",
        "es": "<p>El archivo de la app dice cuántos presets alcanza el pie en cada banco y si la placa tiene USB host (para el ENVIAR TAMBIÉN por el Bluetooth del host); el sitio se ajusta solo al abrirlo. Para cambiarlo a mano, toca <strong>Cómo llevarlo a la app</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Banco de músicas",
        "en": "Song bank",
        "es": "Banco de canciones"
       },
       "type": {
        "pt": "só no site",
        "en": "website only",
        "es": "solo en el sitio"
       },
       "desc": {
        "pt": "<p>Músicas já montadas por outros músicos, com partes e acordes: abra uma, veja e pegue para editar como quiser. Quem quiser pode mandar uma sua, em <strong>⋯ › Enviar ao banco de músicas</strong>: ela passa por aprovação antes de aparecer. Os sons (presets) e as mensagens para outros aparelhos não vão junto.</p>",
        "en": "<p>Songs already built by other musicians, with parts and chords: open one, look and take it to edit as you like. You can also send one of yours, under <strong>⋯ › Send to the song bank</strong>: it goes through approval before showing up. The sounds (presets) and the messages to other devices don’t go along.</p>",
        "es": "<p>Canciones ya armadas por otros músicos, con partes y acordes: abre una, mírala y tómala para editarla como quieras. Quien quiera puede mandar una suya, en <strong>⋯ › Enviar al banco de canciones</strong>: pasa por aprobación antes de aparecer. Los sonidos (presets) y los mensajes para otros equipos no van incluidos.</p>"
       }
      }
     ],
     "group": {
      "pt": "Guardar e levar",
      "en": "Save and carry",
      "es": "Guardar y llevar"
     },
     "nav": {
      "pt": "Editar no computador",
      "en": "Editing on a computer",
      "es": "Editar en la computadora"
     },
     "shot": "site-setlist"
    }
   ]
  },
  {
   "id": "editores",
   "icon": "editores",
   "page": 4,
   "title": {
    "pt": "Editores de preset dos aparelhos",
    "en": "Device preset editors",
    "es": "Editores de preset de los aparatos"
   },
   "summary": {
    "pt": "Edite ao vivo o timbre da Valeton GP-5 e GP-50, da IK TONEX ONE, da Neural DSP Nano Cortex, da Hotone Ampero II Stomp, do BOSS GT-1000 e do Kemper — pela própria BFMiDi, sem o computador do fabricante.",
    "en": "Edit the tone of the Valeton GP-5 and GP-50, the IK TONEX ONE, the Neural DSP Nano Cortex, the Hotone Ampero II Stomp, the BOSS GT-1000 and the Kemper live — right from the BFMiDi, without the manufacturer's computer software.",
    "es": "Edita en vivo el sonido de la Valeton GP-5 y GP-50, la IK TONEX ONE, la Neural DSP Nano Cortex, la Hotone Ampero II Stomp, el BOSS GT-1000 y el Kemper — desde la propia BFMiDi, sin el software de computadora del fabricante."
   },
   "intro": {
    "pt": "<p>Com o aparelho ligado na controladora, o editor da BFMiDi mostra o <strong>preset que está tocando no aparelho</strong> — blocos, modelos e parâmetros — e manda cada ajuste na hora, como os apps dos fabricantes.</p><p>O editor tem a cara de um aparelho: um visor com o preset, a cadeia de efeitos em teclas com LED (aceso = ligado) e cada efeito numa placa própria. No computador e no tablet ele abre numa janela, com o visor e a cadeia à esquerda e os efeitos à direita; no celular ocupa a tela inteira.</p><p>A GP-5, a TONEX ONE, a Nano Cortex, a Ampero II Stomp e o GT-1000 se ligam na porta <strong>USB HOST</strong> da controladora (BFMIDI-3 e BFMIDI-S3). O Kemper é ligado ao contrário: a porta <strong>DEVICE</strong> da controladora na porta USB do Kemper.</p>",
    "en": "<p>With the device connected to the controller, the BFMiDi editor shows the <strong>preset playing on the device</strong> — blocks, models and parameters — and sends each change instantly, just like the manufacturers' apps.</p><p>The editor looks like a device: a display with the preset, the effect chain as keys with LEDs (lit = on) and each effect on its own plate. On a computer or tablet it opens in a window, with the display and the chain on the left and the effects on the right; on a phone it fills the whole screen.</p><p>The GP-5, the TONEX ONE, the Nano Cortex, the Ampero II Stomp and the GT-1000 plug into the controller's <strong>USB HOST</strong> port (BFMIDI-3 and BFMIDI-S3). The Kemper connects the other way around: the controller's <strong>DEVICE</strong> port goes into the Kemper's USB port.</p>",
    "es": "<p>Con el aparato conectado a la controladora, el editor de la BFMiDi muestra el <strong>preset que está sonando en el aparato</strong> — bloques, modelos y parámetros — y envía cada ajuste al instante, como las apps de los fabricantes.</p><p>El editor tiene cara de aparato: un visor con el preset, la cadena de efectos en teclas con LED (encendido = activo) y cada efecto en su propia placa. En la computadora y en la tablet se abre en una ventana, con el visor y la cadena a la izquierda y los efectos a la derecha; en el celular ocupa toda la pantalla.</p><p>La GP-5, la TONEX ONE, la Nano Cortex, la Ampero II Stomp y el GT-1000 se conectan al puerto <strong>USB HOST</strong> de la controladora (BFMIDI-3 y BFMIDI-S3). El Kemper se conecta al revés: el puerto <strong>DEVICE</strong> de la controladora va al puerto USB del Kemper.</p>"
   },
   "cards": [
    {
     "id": "ed-abrir",
     "title": {
      "pt": "Onde abrir",
      "en": "Where to open it",
      "es": "Dónde abrirlo"
     },
     "purpose": {
      "pt": "Aparelho plugado e reconhecido, o editor dele aparece sozinho como um botão colorido no card PRINCIPAL.",
      "en": "Once the device is plugged in and recognized, its editor shows up on its own as a colored button in the MAIN card.",
      "es": "Con el aparato conectado y reconocido, su editor aparece solo como un botón de color en la tarjeta PRINCIPAL."
     },
     "howto": [
      {
       "pt": "Plugue o aparelho e espere alguns segundos.",
       "en": "Plug in the device and wait a few seconds.",
       "es": "Conecta el aparato y espera unos segundos."
      },
      {
       "pt": "Na tela PRESET, toque no botão do aparelho no card PRINCIPAL (<strong>GP-5</strong> ou <strong>GP-50</strong>, <strong>TONEX ONE</strong>, <strong>NANO CORTEX</strong>, <strong>AMPERO</strong>, <strong>GT-1000</strong>, <strong>TANK-G</strong> ou <strong>KEMPER</strong>).",
       "en": "On the PRESET screen, tap the device's button on the MAIN card (<strong>GP-5</strong> or <strong>GP-50</strong>, <strong>TONEX ONE</strong>, <strong>NANO CORTEX</strong>, <strong>AMPERO</strong>, <strong>GT-1000</strong>, <strong>TANK-G</strong> or <strong>KEMPER</strong>).",
       "es": "En la pantalla PRESET, toca el botón del aparato en la tarjeta PRINCIPAL (<strong>GP-5</strong> o <strong>GP-50</strong>, <strong>TONEX ONE</strong>, <strong>NANO CORTEX</strong>, <strong>AMPERO</strong>, <strong>GT-1000</strong>, <strong>TANK-G</strong> o <strong>KEMPER</strong>)."
      },
      {
       "pt": "Ou: <strong>CONFIGURAÇÕES › HOST › APARELHOS</strong> → card do aparelho → <strong>EDITAR PRESET</strong>. No Modo Palco, o botão <strong>EDITOR</strong> do PALCO ESPECIAL.",
       "en": "Or: <strong>SETTINGS › HOST › DEVICES</strong> → the device's card → <strong>EDIT PRESET</strong>. In Stage Mode, the <strong>EDITOR</strong> button on the SPECIAL STAGE.",
       "es": "O: <strong>CONFIGURACIÓN › HOST › APARATOS</strong> → tarjeta del aparato → <strong>EDITAR PRESET</strong>. En el Modo Escenario, el botón <strong>EDITOR</strong> del ESCENARIO ESPECIAL."
      }
     ],
     "shot": "preset-atalhos",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-np-shortcut.is-gp5",
       "at": "c",
       "label": {
        "pt": "GP-5",
        "en": "GP-5",
        "es": "GP-5"
       }
      },
      {
       "n": 2,
       "sel": ".bf-np-shortcut.is-tonex",
       "at": "c",
       "label": {
        "pt": "TONEX ONE",
        "en": "TONEX ONE",
        "es": "TONEX ONE"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Os botões dos aparelhos",
        "en": "The device buttons",
        "es": "Los botones de los aparatos"
       },
       "type": {
        "pt": "atalhos automáticos",
        "en": "automatic shortcuts",
        "es": "atajos automáticos"
       },
       "desc": {
        "pt": "<p>Aparecem antes dos seus atalhos, na cor de cada marca, e não tiram nenhum deles do lugar. Com duas TONEX ONE no hub, os botões viram <strong>TONEX 1</strong> e <strong>TONEX 2</strong> (a 1 é a da porta de menor número).</p>",
        "en": "<p>They appear before your own shortcuts, in each brand's color, and don't push any of them out. With two TONEX ONE units on the hub, the buttons become <strong>TONEX 1</strong> and <strong>TONEX 2</strong> (1 is the one on the lowest-numbered port).</p>",
        "es": "<p>Aparecen antes de tus atajos, en el color de cada marca, y no quitan ninguno de su lugar. Con dos TONEX ONE en el hub, los botones pasan a ser <strong>TONEX 1</strong> y <strong>TONEX 2</strong> (la 1 es la del puerto de menor número).</p>"
       }
      },
      {
       "name": {
        "pt": "Requisitos",
        "en": "Requirements",
        "es": "Requisitos"
       },
       "type": {
        "pt": "antes de tudo",
        "en": "first things first",
        "es": "antes que nada"
       },
       "desc": {
        "pt": "<p>Controladora com USB Host (BFMIDI-3 ou BFMIDI-S3), firmware da controladora e do USB Host atualizados, e o editor conectado à controladora (o modo offline não alcança o aparelho). Com USB Host antigo, o botão <strong>EDITAR PRESET</strong> fica apagado e diz para atualizar.</p>",
        "en": "<p>A controller with USB Host (BFMIDI-3 or BFMIDI-S3), up-to-date controller and USB Host firmware, and the editor connected to the controller (offline mode can't reach the device). With an older USB Host, the <strong>EDIT PRESET</strong> button is grayed out and tells you to update.</p>",
        "es": "<p>Controladora con USB Host (BFMIDI-3 o BFMIDI-S3), firmware de la controladora y del USB Host actualizados, y el editor conectado a la controladora (el modo offline no llega al aparato). Con un USB Host antiguo, el botón <strong>EDITAR PRESET</strong> queda deshabilitado e indica que actualices.</p>"
       }
      },
      {
       "name": {
        "pt": "Dois aparelhos ao mesmo tempo",
        "en": "Two devices at once",
        "es": "Dos aparatos a la vez"
       },
       "type": {
        "pt": "limite",
        "en": "limit",
        "es": "límite"
       },
       "desc": {
        "pt": "<p>Num hub USB cabem dois aparelhos — por exemplo GP-5 + TONEX ONE. A <strong>Hotone Ampero II Stomp</strong> pode ir direto na porta HOST ou no hub. A <strong>Nano Cortex</strong> precisa de mais canais USB e funciona <strong>sozinha</strong> no USB Host. Em CONFIGURAÇÕES › HOST › STATUS, uma barra mostra quantos canais cada aparelho ocupa.</p>",
        "en": "<p>A USB hub fits two devices — for example GP-5 + TONEX ONE. The <strong>Hotone Ampero II Stomp</strong> can go straight into the HOST port or into the hub. The <strong>Nano Cortex</strong> needs more USB channels and works <strong>on its own</strong> on the USB Host. In SETTINGS › HOST › STATUS, a bar shows how many channels each device takes.</p>",
        "es": "<p>En un hub USB caben dos aparatos — por ejemplo GP-5 + TONEX ONE. La <strong>Hotone Ampero II Stomp</strong> puede ir directo al puerto HOST o al hub. La <strong>Nano Cortex</strong> necesita más canales USB y funciona <strong>sola</strong> en el USB Host. En CONFIGURACIÓN › HOST › ESTADO, una barra muestra cuántos canales ocupa cada equipo.</p>"
       }
      }
     ]
    },
    {
     "id": "ed-gp5",
     "title": {
      "pt": "Valeton GP-5 e GP-50",
      "en": "Valeton GP-5 and GP-50",
      "es": "Valeton GP-5 y GP-50"
     },
     "purpose": {
      "pt": "Os dez blocos do patch da GP-5 — noise gate, pré, drive, amp, cab, EQ, modulação, delay, reverb e NS — com troca de modelo e todos os parâmetros. A edição só fica gravada quando você salva. A <strong>GP-50</strong> usa o mesmo editor: a lista de modelos ganha os que só ela tem (AC Sim, C-Wah e Dreadnought 1), e a tela relê o pedal a cada segundo, para acompanhar o que você mexe nele. Nas duas, o CAB também oferece os 20 slots de User IR.",
      "en": "The ten blocks of the GP-5 patch — noise gate, pre, drive, amp, cab, EQ, modulation, delay, reverb and NS — with model switching and every parameter. The edit is only stored when you save. The <strong>GP-50</strong> uses the same editor: the model list gains the ones only it has (AC Sim, C-Wah and Dreadnought 1), and the screen re-reads the pedal every second to follow what you change on it. On both, the CAB also offers the 20 User IR slots.",
      "es": "Los diez bloques del patch de la GP-5 — noise gate, pre, drive, amp, cab, EQ, modulación, delay, reverb y NS — con cambio de modelo y todos los parámetros. La edición solo queda grabada cuando guardas. La <strong>GP-50</strong> usa el mismo editor: la lista de modelos gana los que solo ella tiene (AC Sim, C-Wah y Dreadnought 1), y la pantalla relee el pedal cada segundo, para acompañar lo que cambias en él. En las dos, el CAB también ofrece los 20 slots de User IR."
     },
     "howto": [
      {
       "pt": "Toque num bloco da cadeia (a lista à esquerda no computador; no celular, a fileira no alto) para ir até ele.",
       "en": "Tap a block in the chain (the list on the left on a computer; the row at the top on a phone) to jump to it.",
       "es": "Toca un bloque de la cadena (la lista a la izquierda en la computadora; en el celular, la fila de arriba) para ir hasta él."
      },
      {
       "pt": "Ligue ou desligue o bloco pela chave à direita do nome; toque no nome do modelo para trocá-lo.",
       "en": "Turn the block on or off with the switch to the right of its name; tap the model name to change it.",
       "es": "Enciende o apaga el bloque con el interruptor a la derecha del nombre; toca el nombre del modelo para cambiarlo."
      },
      {
       "pt": "Arraste o knob para cima ou para baixo, ou toque no valor para digitar.",
       "en": "Drag the knob up or down, or tap the value to type it.",
       "es": "Arrastra el knob hacia arriba o hacia abajo, o toca el valor para escribirlo."
      },
      {
       "pt": "Quando o som estiver bom, toque em <strong>SALVAR NO PEDAL</strong>. Para voltar ao que estava gravado, <strong>DESCARTAR</strong>.",
       "en": "When it sounds right, tap <strong>SAVE TO PEDAL</strong>. To go back to what was stored, tap <strong>DISCARD</strong>.",
       "es": "Cuando el sonido esté bien, toca <strong>GUARDAR EN EL PEDAL</strong>. Para volver a lo que estaba grabado, <strong>DESCARTAR</strong>."
      }
     ],
     "shot": "deved-gp5",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-deved-lcd",
       "label": {
        "pt": "preset",
        "en": "preset",
        "es": "preset"
       }
      },
      {
       "n": 2,
       "sel": ".bf-deved-chain",
       "label": {
        "pt": "cadeia",
        "en": "chain",
        "es": "cadena"
       }
      },
      {
       "n": 3,
       "sel": ".bf-deved-block-head",
       "label": {
        "pt": "bloco",
        "en": "block",
        "es": "bloque"
       }
      },
      {
       "n": 4,
       "sel": ".bf-deved-savename",
       "label": {
        "pt": "nome",
        "en": "name",
        "es": "nombre"
       }
      },
      {
       "n": 5,
       "sel": ".bf-deved-actions",
       "label": {
        "pt": "salvar e descartar",
        "en": "save and discard",
        "es": "guardar y descartar"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Volume do patch",
        "en": "Patch volume",
        "es": "Volumen del patch"
       },
       "type": {
        "pt": "parâmetro",
        "en": "parameter",
        "es": "parámetro"
       },
       "desc": {
        "pt": "<p>O volume geral do preset, no topo, de 0 a 100.</p>",
        "en": "<p>The preset's overall volume, at the top, from 0 to 100.</p>",
        "es": "<p>El volumen general del preset, arriba, de 0 a 100.</p>"
       }
      },
      {
       "name": {
        "pt": "Os blocos",
        "en": "The blocks",
        "es": "Los bloques"
       },
       "type": {
        "pt": "cadeia",
        "en": "chain",
        "es": "cadena"
       },
       "desc": {
        "pt": "<p>Cada bloco tem a cor da categoria, o modelo em destaque e os parâmetros agrupados por função (GAIN, TONE, OUTPUT, TIME, FEEDBACK…). No celular, pouse o dedo no knob por um instante antes de arrastar: assim, passar o dedo pela lista não muda o som.</p>",
        "en": "<p>Each block has its category color, the model highlighted and the parameters grouped by function (GAIN, TONE, OUTPUT, TIME, FEEDBACK…). On the phone, rest your finger on the knob for a moment before dragging: that way, scrolling the list doesn’t change the sound.</p>",
        "es": "<p>Cada bloque tiene el color de la categoría, el modelo destacado y los parámetros agrupados por función (GAIN, TONE, OUTPUT, TIME, FEEDBACK…). En el celular, apoya el dedo en el knob un instante antes de arrastrar: así, pasar el dedo por la lista no cambia el sonido.</p>"
       }
      },
      {
       "name": {
        "pt": "NOME",
        "en": "NAME",
        "es": "NOMBRE"
       },
       "type": {
        "pt": "texto",
        "en": "text",
        "es": "texto"
       },
       "desc": {
        "pt": "<p>Até 10 caracteres, como na GP-5. Nome maior é cortado ao salvar — o editor avisa.</p>",
        "en": "<p>Up to 10 characters, as on the GP-5. A longer name gets cut when saving — the editor warns you.</p>",
        "es": "<p>Hasta 10 caracteres, como en la GP-5. Un nombre más largo se corta al guardar — el editor avisa.</p>"
       }
      },
      {
       "name": {
        "pt": "SALVAR NO PEDAL e DESCARTAR",
        "en": "SAVE TO PEDAL and DISCARD",
        "es": "GUARDAR EN EL PEDAL y DESCARTAR"
       },
       "type": {
        "pt": "ações",
        "en": "actions",
        "es": "acciones"
       },
       "desc": {
        "pt": "<p>A GP-5 só grava com <strong>SALVAR NO PEDAL</strong>; o editor confirma com “Preset salvo no pedal.”. Trocar de preset antes disso perde a edição. <strong>DESCARTAR</strong> recarrega o preset gravado.</p><p>Fechar com edição pendente pergunta o que fazer: salvar, descartar, <strong>FECHAR SEM SALVAR</strong> (a edição continua tocando até a próxima troca de preset) ou continuar editando.</p>",
        "en": "<p>The GP-5 only stores with <strong>SAVE TO PEDAL</strong>; the editor confirms with “Preset saved to the pedal.”. Changing presets before that loses the edit. <strong>DISCARD</strong> reloads the stored preset.</p><p>Closing with an unsaved edit asks what to do: save, discard, <strong>CLOSE WITHOUT SAVING</strong> (the edit keeps playing until the next preset change) or keep editing.</p>",
        "es": "<p>La GP-5 solo graba con <strong>GUARDAR EN EL PEDAL</strong>; el editor lo confirma con “Preset guardado en el pedal.”. Cambiar de preset antes de eso pierde la edición. <strong>DESCARTAR</strong> recarga el preset grabado.</p><p>Cerrar con una edición pendiente pregunta qué hacer: guardar, descartar, <strong>CERRAR SIN GUARDAR</strong> (la edición sigue sonando hasta el próximo cambio de preset) o seguir editando.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Num USB Host antigo que ainda tenha o <strong>Modo transmissão</strong> ligado, o editor da GP-5 fica indisponível: CONFIGURAÇÕES › HOST › STATUS avisa e tem o botão para desligá-lo. A partir do USB Host 4.0 esse modo não existe mais.",
       "en": "On an older USB Host that still has <strong>Transmit-only mode</strong> on, the GP-5 editor is unavailable: SETTINGS › HOST › STATUS warns you and has the button to turn it off. From USB Host 4.0 on, that mode no longer exists.",
       "es": "En un USB Host antiguo que todavía tenga el <strong>Modo transmisión</strong> activado, el editor de la GP-5 no está disponible: CONFIGURACIÓN › HOST › ESTADO lo avisa y tiene el botón para apagarlo. Desde el USB Host 4.0 ese modo ya no existe."
      }
     ],
     "nav": {
      "pt": "Valeton GP-5 / GP-50",
      "en": "Valeton GP-5 / GP-50",
      "es": "Valeton GP-5 / GP-50"
     }
    },
    {
     "id": "ed-tonex",
     "title": {
      "pt": "IK Multimedia TONEX ONE",
      "en": "IK Multimedia TONEX ONE",
      "es": "IK Multimedia TONEX ONE"
     },
     "purpose": {
      "pt": "O preset que está tocando na TONEX ONE, em blocos: noise gate, amp, EQ, cabine, compressor, modulação, delay e reverb. A TONEX grava sozinha cada ajuste.",
      "en": "The preset playing on the TONEX ONE, in blocks: noise gate, amp, EQ, cabinet, compressor, modulation, delay and reverb. The TONEX saves every change on its own.",
      "es": "El preset que está sonando en la TONEX ONE, en bloques: noise gate, amp, EQ, gabinete, compresor, modulación, delay y reverb. La TONEX graba sola cada ajuste."
     },
     "shot": "deved-tonex",
     "fields": [
      {
       "name": {
        "pt": "Grava sozinha",
        "en": "Saves on its own",
        "es": "Graba sola"
       },
       "type": {
        "pt": "atenção",
        "en": "heads-up",
        "es": "atención"
       },
       "desc": {
        "pt": "<p>A TONEX ONE não tem “salvar”: cada mudança já fica no pedal. Por isso existe o <strong>VOLTAR AO ORIGINAL</strong>, que devolve o preset ao que era quando você abriu o editor.</p>",
        "en": "<p>The TONEX ONE has no “save”: every change is already stored in the pedal. That's why there's <strong>REVERT TO ORIGINAL</strong>, which takes the preset back to how it was when you opened the editor.</p>",
        "es": "<p>La TONEX ONE no tiene “guardar”: cada cambio ya queda en el pedal. Por eso existe <strong>VOLVER AL ORIGINAL</strong>, que devuelve el preset a como estaba cuando abriste el editor.</p>"
       }
      },
      {
       "name": {
        "pt": "Os blocos",
        "en": "The blocks",
        "es": "Los bloques"
       },
       "type": {
        "pt": "cadeia",
        "en": "chain",
        "es": "cadena"
       },
       "desc": {
        "pt": "<p><strong>NOISE GATE</strong>, <strong>AMP</strong> (gain, presence, depth, volume, mix), <strong>EQ</strong> de três bandas, <strong>CAB</strong> (tone model, VIR ou desligada), <strong>COMPRESSOR</strong>, <strong>MODULATION</strong>, <strong>DELAY</strong> e <strong>REVERB</strong> — alguns com a posição na cadeia (antes ou depois do amp).</p>",
        "en": "<p><strong>NOISE GATE</strong>, <strong>AMP</strong> (gain, presence, depth, volume, mix), a three-band <strong>EQ</strong>, <strong>CAB</strong> (tone model, VIR or off), <strong>COMPRESSOR</strong>, <strong>MODULATION</strong>, <strong>DELAY</strong> and <strong>REVERB</strong> — some with their position in the chain (before or after the amp).</p>",
        "es": "<p><strong>NOISE GATE</strong>, <strong>AMP</strong> (gain, presence, depth, volume, mix), <strong>EQ</strong> de tres bandas, <strong>CAB</strong> (tone model, VIR o apagado), <strong>COMPRESSOR</strong>, <strong>MODULATION</strong>, <strong>DELAY</strong> y <strong>REVERB</strong> — algunos con su posición en la cadena (antes o después del amp).</p>"
       }
      },
      {
       "name": {
        "pt": "SYNC: delay e modulação no tempo",
        "en": "SYNC: delay and modulation in time",
        "es": "SYNC: delay y modulación a tempo"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p>No delay e na modulação, ligue <strong>SYNC</strong> e escolha a <strong>NOTA</strong> (de 1/32 a 1/1, com pontuadas e tercinas): o efeito passa a seguir o BPM. É o que faz o <strong>TAP TEMPO</strong> da controladora mexer no delay da TONEX, com o Tempo em GLOBAL.</p>",
        "en": "<p>On the delay and the modulation, turn on <strong>SYNC</strong> and choose the <strong>NOTA</strong> (note: from 1/32 to 1/1, with dotted notes and triplets): the effect now follows the BPM. It's what lets the controller's <strong>TAP TEMPO</strong> change the TONEX delay, with Tempo set to GLOBAL.</p>",
        "es": "<p>En el delay y en la modulación, enciende <strong>SYNC</strong> y elige la <strong>NOTA</strong> (de 1/32 a 1/1, con puntillos y tresillos): el efecto pasa a seguir el BPM. Es lo que hace que el <strong>TAP TEMPO</strong> de la controladora actúe en el delay de la TONEX, con el Tempo en GLOBAL.</p>"
       }
      },
      {
       "name": {
        "pt": "Duas TONEX",
        "en": "Two TONEX units",
        "es": "Dos TONEX"
       },
       "type": {
        "pt": "hub",
        "en": "hub",
        "es": "hub"
       },
       "desc": {
        "pt": "<p>Com duas TONEX ONE plugadas, cada uma tem o seu editor e o seu canal MIDI (CONFIGURAÇÕES › HOST › APARELHOS). A TONEX 1 é a que está na porta de menor número do hub.</p>",
        "en": "<p>With two TONEX ONE units plugged in, each one has its own editor and its own MIDI channel (SETTINGS › HOST › DEVICES). TONEX 1 is the one on the hub's lowest-numbered port.</p>",
        "es": "<p>Con dos TONEX ONE conectadas, cada una tiene su propio editor y su propio canal MIDI (CONFIGURACIÓN › HOST › APARATOS). La TONEX 1 es la que está en el puerto de menor número del hub.</p>"
       }
      },
      {
       "name": {
        "pt": "Ajustes do pedal",
        "en": "Pedal settings",
        "es": "Ajustes del pedal"
       },
       "type": {
        "pt": "faixa do alto",
        "en": "top strip",
        "es": "franja de arriba"
       },
       "desc": {
        "pt": "<p>No alto do editor ficam os ajustes que valem para <strong>todos os presets</strong>: <strong>Volume</strong> geral, <strong>Input Trim</strong> (de −15 a +15 dB), <strong>Afinador</strong> (a referência, de 415 a 465 Hz), <strong>Cab Sim</strong> (simulador de gabinete), <strong>Tempo</strong> (GLOBAL ou do PRESET), <strong>TAP</strong> e o <strong>BPM</strong>.</p><p>O VOLTAR AO ORIGINAL não mexe neles. Se aparecerem apagados, atualize o USB Host.</p>",
        "en": "<p>At the top of the editor are the settings that apply to <strong>every preset</strong>: overall <strong>Volume</strong>, <strong>Input Trim</strong> (from −15 to +15 dB), <strong>Tuning</strong> (the tuner reference, from 415 to 465 Hz), <strong>Cab Sim</strong> (cabinet simulator), <strong>Tempo</strong> (GLOBAL or per PRESET), <strong>TAP</strong> and the <strong>BPM</strong>.</p><p>REVERT TO ORIGINAL does not touch them. If they appear greyed out, update the USB Host.</p>",
        "es": "<p>En la parte de arriba del editor están los ajustes que valen para <strong>todos los presets</strong>: <strong>Volumen</strong> general, <strong>Input Trim</strong> (de −15 a +15 dB), <strong>Afinador</strong> (la referencia, de 415 a 465 Hz), <strong>Cab Sim</strong> (simulador de gabinete), <strong>Tempo</strong> (GLOBAL o del PRESET), <strong>TAP</strong> y el <strong>BPM</strong>.</p><p>VOLVER AL ORIGINAL no los toca. Si aparecen apagados, actualiza el USB Host.</p>"
       }
      },
      {
       "name": {
        "pt": "Comandos para o footswitch",
        "en": "Footswitch commands",
        "es": "Comandos para el footswitch"
       },
       "type": {
        "pt": "CC",
        "en": "CC",
        "es": "CC"
       },
       "desc": {
        "pt": "<p>Além de ligar efeitos, a TONEX ONE atende comandos de navegação: preset anterior e próximo (CC 86 e 87), banco anterior e próximo (89 e 90), carregar um preset no A ou no B sem trocar (120 e 121) e o volume geral (122).</p>",
        "en": "<p>Besides turning effects on, the TONEX ONE takes navigation commands: previous and next preset (CC 86 and 87), previous and next bank (89 and 90), load a preset into A or B without switching (120 and 121) and the overall volume (122).</p>",
        "es": "<p>Además de encender efectos, la TONEX ONE responde a comandos de navegación: preset anterior y siguiente (CC 86 y 87), banco anterior y siguiente (89 y 90), cargar un preset en A o en B sin cambiar (120 y 121) y el volumen general (122).</p>"
       }
      }
     ],
     "howto": [
      {
       "pt": "Toque num <strong>bloco</strong> da cadeia para abrir os controles dele embaixo. A luz do bloco liga e desliga o efeito.",
       "en": "Tap a <strong>block</strong> in the chain to open its controls below. The block's light turns the effect on and off.",
       "es": "Toca un <strong>bloque</strong> de la cadena para abrir sus controles abajo. La luz del bloque enciende y apaga el efecto."
      },
      {
       "pt": "Arraste o <strong>knob</strong> para cima e para baixo. No computador, a roda do mouse e as setas também mexem nele, e Shift deixa mais fino.",
       "en": "Drag the <strong>knob</strong> up and down. On a computer, the mouse wheel and the arrow keys move it too, and Shift makes it finer.",
       "es": "Arrastra el <strong>knob</strong> hacia arriba y hacia abajo. En la computadora, la rueda del mouse y las flechas también lo mueven, y Shift lo hace más fino."
      },
      {
       "pt": "Não gostou? <strong>VOLTAR AO ORIGINAL</strong>, no alto, desfaz tudo o que você mudou desde que abriu.",
       "en": "Don't like it? <strong>REVERT TO ORIGINAL</strong>, at the top, undoes everything you've changed since you opened the editor.",
       "es": "¿No te gustó? <strong>VOLVER AL ORIGINAL</strong>, arriba, deshace todo lo que cambiaste desde que abriste."
      }
     ],
     "nav": {
      "pt": "IK TONEX ONE",
      "en": "IK TONEX ONE",
      "es": "IK TONEX ONE"
     }
    },
    {
     "id": "ed-nano",
     "title": {
      "pt": "Neural DSP Nano Cortex",
      "en": "Neural DSP Nano Cortex",
      "es": "Neural DSP Nano Cortex"
     },
     "purpose": {
      "pt": "Gate, dois efeitos antes da captura, a captura (com gain, nível e EQ) e três efeitos depois — trocando modelos e ajustando cada parâmetro.",
      "en": "Gate, two effects before the capture, the capture itself (with gain, level and EQ) and three effects after it — switching models and adjusting every parameter.",
      "es": "Gate, dos efectos antes de la captura, la captura (con gain, nivel y EQ) y tres efectos después — cambiando modelos y ajustando cada parámetro."
     },
     "shot": "deved-nano",
     "fields": [
      {
       "name": {
        "pt": "A cadeia",
        "en": "The chain",
        "es": "La cadena"
       },
       "type": {
        "pt": "blocos",
        "en": "blocks",
        "es": "bloques"
       },
       "desc": {
        "pt": "<p><strong>GATE</strong> (redução em %) → <strong>PRE FX 1</strong> e <strong>2</strong> → <strong>CAPTURA</strong> → <strong>POST FX 1</strong>, <strong>2</strong> e <strong>3</strong>. A cor de cada slot de efeito segue o tipo do efeito carregado.</p><p>A captura tem dois quadros: <strong>AMP</strong> (Gain, Bass, Mid, Treble e Volume do amp) e <strong>CAPTURE</strong> (Volume da captura). A lista de capturas mostra o número e o <strong>nome</strong> de cada uma, como no Cortex Cloud.</p>",
        "en": "<p><strong>GATE</strong> (reduction in %) → <strong>PRE FX 1</strong> and <strong>2</strong> → <strong>CAPTURE</strong> → <strong>POST FX 1</strong>, <strong>2</strong> and <strong>3</strong>. Each effect slot's color follows the type of effect loaded in it.</p><p>The capture has two frames: <strong>AMP</strong> (Gain, Bass, Mid, Treble and Amp volume) and <strong>CAPTURE</strong> (Capture volume). The capture list shows each capture's number and <strong>name</strong>, as in Cortex Cloud.</p>",
        "es": "<p><strong>GATE</strong> (reducción en %) → <strong>PRE FX 1</strong> y <strong>2</strong> → <strong>CAPTURA</strong> → <strong>POST FX 1</strong>, <strong>2</strong> y <strong>3</strong>. El color de cada slot de efecto sigue el tipo del efecto cargado.</p><p>La captura tiene dos cuadros: <strong>AMP</strong> (Gain, Bass, Mid, Treble y Volumen del amp) y <strong>CAPTURE</strong> (Volumen de la captura). La lista de capturas muestra el número y el <strong>nombre</strong> de cada una, como en Cortex Cloud.</p>"
       }
      },
      {
       "name": {
        "pt": "Efeito desligado",
        "en": "Effect turned off",
        "es": "Efecto apagado"
       },
       "type": {
        "pt": "ligar para ver",
        "en": "turn it on to see",
        "es": "encender para ver"
       },
       "desc": {
        "pt": "<p>Os ajustes de um efeito desligado só aparecem quando você o liga: com ele desligado, a Nano Cortex não os informa. Precisa do USB Host 4.15.</p>",
        "en": "<p>The settings of an effect that's off only appear when you turn it on: while it's off, the Nano Cortex doesn't report them. Needs USB Host 4.15.</p>",
        "es": "<p>Los ajustes de un efecto apagado solo aparecen cuando lo enciendes: con él apagado, la Nano Cortex no los informa. Necesita el USB Host 4.15.</p>"
       }
      },
      {
       "name": {
        "pt": "Salvar",
        "en": "Saving",
        "es": "Guardar"
       },
       "type": {
        "pt": "ações",
        "en": "actions",
        "es": "acciones"
       },
       "desc": {
        "pt": "<p>Como na GP-5: <strong>SALVAR NO PEDAL</strong> grava, <strong>DESCARTAR</strong> volta ao gravado. O nome aceita até 32 caracteres (mínimo 4).</p>",
        "en": "<p>Same as the GP-5: <strong>SAVE TO PEDAL</strong> stores, <strong>DISCARD</strong> goes back to what's stored. The name takes up to 32 characters (minimum 4).</p>",
        "es": "<p>Como en la GP-5: <strong>GUARDAR EN EL PEDAL</strong> graba, <strong>DESCARTAR</strong> vuelve a lo grabado. El nombre acepta hasta 32 caracteres (mínimo 4).</p>"
       }
      },
      {
       "name": {
        "pt": "Cortex Cloud por Bluetooth",
        "en": "Cortex Cloud over Bluetooth",
        "es": "Cortex Cloud por Bluetooth"
       },
       "type": {
        "pt": "limitação",
        "en": "limitation",
        "es": "limitación"
       },
       "desc": {
        "pt": "<p>Enquanto o app Cortex Cloud estiver conectado à Nano por Bluetooth, a Nano não aceita edição pelo USB. Desconecte o Cortex Cloud e o editor volta a ler o preset.</p>",
        "en": "<p>While the Cortex Cloud app is connected to the Nano over Bluetooth, the Nano won't accept editing over USB. Disconnect Cortex Cloud and the editor reads the preset again.</p>",
        "es": "<p>Mientras la app Cortex Cloud esté conectada a la Nano por Bluetooth, la Nano no acepta edición por USB. Desconecta Cortex Cloud y el editor vuelve a leer el preset.</p>"
       }
      },
      {
       "name": {
        "pt": "Sozinha no USB Host",
        "en": "Alone on the USB Host",
        "es": "Sola en el USB Host"
       },
       "type": {
        "pt": "limitação",
        "en": "limitation",
        "es": "limitación"
       },
       "desc": {
        "pt": "<p>A Nano Cortex usa mais canais USB que os outros aparelhos e não cabe num hub junto com outro. Ligue-a sozinha na porta USB HOST.</p>",
        "en": "<p>The Nano Cortex uses more USB channels than the other devices and doesn't fit on a hub together with another one. Plug it into the USB HOST port on its own.</p>",
        "es": "<p>La Nano Cortex usa más canales USB que los otros aparatos y no cabe en un hub junto con otro. Conéctala sola al puerto USB HOST.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "A Nano Cortex também mostra o afinador e o nome do preset na tela da controladora — veja <strong>Integrações com aparelhos</strong>.",
       "en": "The Nano Cortex also shows the tuner and the preset name on the controller's screen — see <strong>Device integrations</strong>.",
       "es": "La Nano Cortex también muestra el afinador y el nombre del preset en la pantalla de la controladora — mira <strong>Integraciones con equipos</strong>."
      }
     ]
    },
    {
     "id": "ed-ampero",
     "title": {
      "pt": "Hotone Ampero II Stomp",
      "en": "Hotone Ampero II Stomp",
      "es": "Hotone Ampero II Stomp"
     },
     "purpose": {
      "pt": "O preset inteiro da Ampero: os doze slots, a cena, a ordem da cadeia e todos os knobs. Precisa salvar para guardar.",
      "en": "The whole Ampero preset: the twelve slots, the scene, the chain order and every knob. You need to save to keep the changes.",
      "es": "El preset completo de la Ampero: los doce slots, la escena, el orden de la cadena y todos los knobs. Hay que guardar para conservar los cambios."
     },
     "howto": [
      {
       "pt": "Ligue a Ampero na porta <strong>USB HOST</strong>, direto ou num hub.",
       "en": "Connect the Ampero to the <strong>USB HOST</strong> port, directly or through a hub.",
       "es": "Conecta la Ampero al puerto <strong>USB HOST</strong>, directo o en un hub."
      },
      {
       "pt": "Toque num slot da cadeia para ir até ele. A chave liga e desliga; tocar no nome troca o efeito.",
       "en": "Tap a slot in the chain to go to it. The switch turns it on and off; tapping the name changes the effect.",
       "es": "Toca un slot de la cadena para ir a él. El interruptor enciende y apaga; tocar el nombre cambia el efecto."
      },
      {
       "pt": "Terminou? <strong>SALVAR NO PEDAL</strong>. Para voltar ao gravado, <strong>DESCARTAR</strong>.",
       "en": "Finished? <strong>SAVE TO PEDAL</strong>. To go back to what was saved, <strong>DISCARD</strong>.",
       "es": "¿Terminaste? <strong>GUARDAR EN EL PEDAL</strong>. Para volver a lo grabado, <strong>DESCARTAR</strong>."
      }
     ],
     "shot": "deved-ampero",
     "fields": [
      {
       "name": {
        "pt": "Cenas",
        "en": "Scenes",
        "es": "Escenas"
       },
       "type": {
        "pt": "1 a 3",
        "en": "1 to 3",
        "es": "1 a 3"
       },
       "desc": {
        "pt": "<p>Escolha a cena no alto e ajuste o volume e o tempo dela. As cenas 4 e 5 só existem pelo footswitch da Ampero: se o pedal estiver numa delas, o editor espera você voltar para a 1, 2 ou 3.</p>",
        "en": "<p>Choose the scene at the top and set its volume and tempo. Scenes 4 and 5 can only be reached with the Ampero's footswitch: if the pedal is on one of them, the editor waits for you to go back to 1, 2 or 3.</p>",
        "es": "<p>Elige la escena arriba y ajusta su volumen y su tempo. Las escenas 4 y 5 solo existen por el footswitch de la Ampero: si el pedal está en una de ellas, el editor espera a que vuelvas a la 1, 2 o 3.</p>"
       }
      },
      {
       "name": {
        "pt": "Knobs no footswitch",
        "en": "Knobs on the footswitch",
        "es": "Knobs en el footswitch"
       },
       "type": {
        "pt": "comandos",
        "en": "commands",
        "es": "comandos"
       },
       "desc": {
        "pt": "<p>Os parâmetros dos efeitos também aparecem na lista de comandos do LIVE, em <strong>ESPECIAIS</strong>, separados pelo tipo (DRIVE, DELAY, REVERB…). O footswitch age no primeiro efeito daquele tipo que estiver na cadeia.</p>",
        "en": "<p>The effect parameters also appear in the LIVE command list, under <strong>SPECIAL</strong>, split by type (DRIVE, DELAY, REVERB…). The footswitch acts on the first effect of that type in the chain.</p>",
        "es": "<p>Los parámetros de los efectos también aparecen en la lista de comandos del LIVE, en <strong>ESPECIALES</strong>, separados por tipo (DRIVE, DELAY, REVERB…). El footswitch actúa en el primer efecto de ese tipo que esté en la cadena.</p>"
       }
      },
      {
       "name": {
        "pt": "Nome e troca de preset",
        "en": "Preset name and changes",
        "es": "Nombre y cambio de preset"
       },
       "type": {
        "pt": "MODO AMIGÁVEL › AVANÇADO",
        "en": "FRIENDLY MODE › ADVANCED",
        "es": "MODO AMIGABLE › AVANZADO"
       },
       "desc": {
        "pt": "<p><strong>GET NAMES · AMPERO</strong> mostra o nome do preset da Ampero na tela da controladora. <strong>SEGUIR A AMPERO</strong> leva a controladora ao preset certo quando você troca no pé da Ampero.</p>",
        "en": "<p><strong>GET NAMES · AMPERO</strong> shows the Ampero preset name on the controller's screen. <strong>FOLLOW THE AMPERO</strong> takes the controller to the matching preset when you change presets with the Ampero's footswitches.</p>",
        "es": "<p><strong>GET NAMES · AMPERO</strong> muestra el nombre del preset de la Ampero en la pantalla de la controladora. <strong>SEGUIR LA AMPERO</strong> lleva la controladora al preset correcto cuando cambias con el pie en la Ampero.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Se a leitura não chegar, a tela mostra uma linha de diagnóstico: mande ao suporte.",
       "en": "If the reading doesn't arrive, the screen shows a diagnostic line: send it to support.",
       "es": "Si la lectura no llega, la pantalla muestra una línea de diagnóstico: envíala a soporte."
      }
     ],
     "see": [
      "cfg-kemper",
      "cfg-host",
      "palco-2"
     ],
     "words": "ampero hotone",
     "nav": {
      "pt": "Hotone Ampero II Stomp",
      "en": "Hotone Ampero II Stomp",
      "es": "Hotone Ampero II Stomp"
     }
    },
    {
     "id": "ed-gt1000",
     "title": {
      "pt": "BOSS GT-1000 e GT-1000CORE",
      "en": "BOSS GT-1000 and GT-1000CORE",
      "es": "BOSS GT-1000 y GT-1000CORE"
     },
     "purpose": {
      "pt": "Os 31 blocos do patch que está tocando — compressor, distorções, preamps, EQs, FX 1 a 3, delays, reverb, pedal, divisores, caixas e master — com cada ajuste soando na hora.",
      "en": "The 31 blocks of the patch that's playing — compressor, distortions, preamps, EQs, FX 1 to 3, delays, reverb, pedal, dividers, speakers and master — with every change heard right away.",
      "es": "Los 31 bloques del patch que está sonando — compresor, distorsiones, preamps, EQs, FX 1 a 3, delays, reverb, pedal, divisores, altavoces y master — con cada ajuste sonando al instante."
     },
     "howto": [
      {
       "pt": "Ligue o GT-1000 na porta <strong>USB HOST</strong>.",
       "en": "Connect the GT-1000 to the <strong>USB HOST</strong> port.",
       "es": "Conecta el GT-1000 al puerto <strong>USB HOST</strong>."
      },
      {
       "pt": "Na lista, toque no bloco. Os controles dele aparecem ao lado.",
       "en": "In the list, tap the block. Its controls appear next to it.",
       "es": "En la lista, toca el bloque. Sus controles aparecen al lado."
      },
      {
       "pt": "Para guardar o patch, use o <strong>WRITE</strong> do próprio GT-1000.",
       "en": "To keep the patch, use <strong>WRITE</strong> on the GT-1000 itself.",
       "es": "Para guardar el patch, usa el <strong>WRITE</strong> del propio GT-1000."
      }
     ],
     "shot": "deved-gt1000",
     "fields": [
      {
       "name": {
        "pt": "Guardar é no pedal",
        "en": "Saving is done on the pedal",
        "es": "Se guarda en el pedal"
       },
       "type": {
        "pt": "WRITE",
        "en": "WRITE",
        "es": "WRITE"
       },
       "desc": {
        "pt": "<p>A BOSS não tem comando para gravar o patch por aqui. As mudanças valem até você trocar de patch; <strong>VOLTAR AO ORIGINAL</strong> desfaz o que mudou desde que abriu.</p>",
        "en": "<p>BOSS has no command for saving the patch from here. The changes last until you change patches; <strong>REVERT TO ORIGINAL</strong> undoes what has changed since you opened the editor.</p>",
        "es": "<p>BOSS no tiene un comando para grabar el patch desde aquí. Los cambios valen hasta que cambies de patch; <strong>VOLVER AL ORIGINAL</strong> deshace lo que cambió desde que abriste.</p>"
       }
      },
      {
       "name": {
        "pt": "Os controles seguem o tipo",
        "en": "The controls follow the type",
        "es": "Los controles siguen el tipo"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Ao trocar o TYPE de um bloco, aparecem só os controles daquele tipo, com os valores escritos como no visor do GT.</p>",
        "en": "<p>When you change a block's TYPE, only that type's controls appear, with the values written as on the GT's display.</p>",
        "es": "<p>Al cambiar el TYPE de un bloque, aparecen solo los controles de ese tipo, con los valores escritos como en el visor del GT.</p>"
       }
      },
      {
       "name": {
        "pt": "No footswitch",
        "en": "On the footswitch",
        "es": "En el footswitch"
       },
       "type": {
        "pt": "comandos",
        "en": "commands",
        "es": "comandos"
       },
       "desc": {
        "pt": "<p>Com o GT-1000 no Modo Amigável, a lista de comandos ganha todos os parâmetros do patch em <strong>ESPECIAIS</strong> — mais de mil, com busca — e o PATCH NUMBER. Eles saem por SysEx pelo MIDI OUT, pela USB DEVICE e, com o USB Host 4.13 ou mais novo, pela porta HOST.</p>",
        "en": "<p>With the GT-1000 in Friendly Mode, the command list gains every patch parameter under <strong>SPECIAL</strong> — more than a thousand, with a search — and PATCH NUMBER. They go out as SysEx through MIDI OUT, USB DEVICE and, with USB Host 4.13 or newer, the HOST port.</p>",
        "es": "<p>Con el GT-1000 en el Modo Amigable, la lista de comandos gana todos los parámetros del patch en <strong>ESPECIALES</strong> — más de mil, con búsqueda — y el PATCH NUMBER. Salen por SysEx por el MIDI OUT, por la USB DEVICE y, con el USB Host 4.13 o más nuevo, por el puerto HOST.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Precisa do USB Host 4.14 ou mais novo. É a primeira versão deste editor: se algum valor não bater com o visor do pedal, avise o suporte.",
       "en": "Needs USB Host 4.14 or newer. This is the first version of this editor: if a value doesn't match the pedal's display, let support know.",
       "es": "Necesita el USB Host 4.14 o más nuevo. Es la primera versión de este editor: si algún valor no coincide con el visor del pedal, avisa a soporte."
      }
     ],
     "see": [
      "live-comando",
      "adv-integracoes"
     ],
     "words": "boss roland gt1000 core patch",
     "nav": {
      "pt": "BOSS GT-1000",
      "en": "BOSS GT-1000",
      "es": "BOSS GT-1000"
     }
    },
    {
     "id": "ed-tankg",
     "title": {
      "pt": "M-VAVE Tank-G",
      "en": "M-VAVE Tank-G",
      "es": "M-VAVE Tank-G"
     },
     "purpose": {
      "pt": "O preset que está tocando na Tank-G: amplificador, caixa, noise gate, MOD, delay e reverb, com cada ajuste soando na hora.",
      "en": "The preset playing on the Tank-G: amp, cabinet, noise gate, MOD, delay and reverb, with every change heard right away.",
      "es": "El preset que está sonando en la Tank-G: amplificador, caja, noise gate, MOD, delay y reverb, con cada ajuste sonando al instante."
     },
     "howto": [
      {
       "pt": "Feche o aplicativo da M-VAVE e ligue a Tank-G na porta <strong>USB HOST</strong>, com um cabo USB que passe dados.",
       "en": "Close the M-VAVE app and connect the Tank-G to the <strong>USB HOST</strong> port with a USB cable that carries data.",
       "es": "Cierra la aplicación de M-VAVE y conecta la Tank-G al puerto <strong>USB HOST</strong> con un cable USB que transmita datos."
      },
      {
       "pt": "Na tela PRESET, toque no botão <strong>TANK-G</strong> do card PRINCIPAL.",
       "en": "On the PRESET screen, tap the <strong>TANK-G</strong> button on the MAIN card.",
       "es": "En la pantalla PRESET, toca el botón <strong>TANK-G</strong> de la tarjeta PRINCIPAL."
      },
      {
       "pt": "Mexa nos controles e toque em <strong>SALVAR NO PEDAL</strong> para guardar, ou em <strong>DESCARTAR</strong> para voltar ao que estava gravado.",
       "en": "Change the controls and tap <strong>SAVE TO PEDAL</strong> to keep them, or <strong>DISCARD</strong> to go back to what was stored.",
       "es": "Ajusta los controles y toca <strong>GUARDAR EN EL PEDAL</strong> para conservarlos, o <strong>DESCARTAR</strong> para volver a lo que estaba grabado."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Amplificadores e caixas por número",
        "en": "Amps and cabinets by number",
        "es": "Amplificadores y cajas por número"
       },
       "type": {
        "pt": "AMP 1 a 9 · CAB 1 a 8",
        "en": "AMP 1 to 9 · CAB 1 to 8",
        "es": "AMP 1 a 9 · CAB 1 a 8"
       },
       "desc": {
        "pt": "<p>Os nomes mudam de um firmware para o outro, e você pode carregar os seus. Por isso a tela mostra o número, na mesma ordem do pedal.</p>",
        "en": "<p>The names change from one firmware to another, and you can load your own. So the screen shows the number, in the same order as the pedal.</p>",
        "es": "<p>Los nombres cambian de un firmware a otro, y puedes cargar los tuyos. Por eso la pantalla muestra el número, en el mismo orden del pedal.</p>"
       }
      },
      {
       "name": {
        "pt": "Firmware conferido",
        "en": "Checked firmware",
        "es": "Firmware verificado"
       },
       "type": {
        "pt": "segurança",
        "en": "safety",
        "es": "seguridad"
       },
       "desc": {
        "pt": "<p>A edição foi preparada para o firmware <strong>96</strong>. Com outro número, a tela mostra os ajustes sem mexer no pedal, e o botão <strong>LIBERAR EDIÇÃO PARA TESTE</strong> liga a edição até você desplugar a Tank-G.</p>",
        "en": "<p>Editing was prepared for firmware <strong>96</strong>. With another number, the screen shows the settings without touching the pedal, and <strong>ENABLE TEST EDITING</strong> turns editing on until you unplug the Tank-G.</p>",
        "es": "<p>La edición fue preparada para el firmware <strong>96</strong>. Con otro número, la pantalla muestra los ajustes sin tocar el pedal, y <strong>HABILITAR EDICIÓN DE PRUEBA</strong> activa la edición hasta que desconectes la Tank-G.</p>"
       }
      },
      {
       "name": {
        "pt": "No Modo Amigável",
        "en": "In Friendly Mode",
        "es": "En el Modo Amigable"
       },
       "type": {
        "pt": "presets 1A a 9D",
        "en": "presets 1A to 9D",
        "es": "presets 1A a 9D"
       },
       "desc": {
        "pt": "<p>Escolha <strong>M-VAVE Tank-G</strong> no canal dela para chamar os presets pelo nome do visor. Se a sua Tank-G usa o firmware alternativo UltraRig, escolha <strong>Tank-G (UltraRig)</strong>: ele troca presets e aceita os comandos dele, mas não tem este editor.</p>",
        "en": "<p>Choose <strong>M-VAVE Tank-G</strong> on its channel to call presets by the name on the display. If your Tank-G runs the alternative UltraRig firmware, choose <strong>Tank-G (UltraRig)</strong>: it changes presets and takes its own commands, but it does not have this editor.</p>",
        "es": "<p>Elige <strong>M-VAVE Tank-G</strong> en su canal para llamar los presets por el nombre de la pantalla. Si tu Tank-G usa el firmware alternativo UltraRig, elige <strong>Tank-G (UltraRig)</strong>: cambia presets y acepta sus propios comandos, pero no tiene este editor.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Editor em teste. Precisa do USB Host 4.16 ou mais novo.",
       "en": "This editor is being tested. It needs USB Host 4.16 or newer.",
       "es": "Editor en prueba. Necesita el USB Host 4.16 o más nuevo."
      }
     ],
     "see": [
      "cfg-amigavel"
     ],
     "words": "mvave m-vave tank g tankg ultrarig",
     "nav": {
      "pt": "M-VAVE Tank-G",
      "en": "M-VAVE Tank-G",
      "es": "M-VAVE Tank-G"
     },
     "shot": "deved-tankg"
    },
    {
     "id": "ed-kemper",
     "title": {
      "pt": "Kemper Player e Stage — EDITAR RIG",
      "en": "Kemper Player and Stage — EDIT RIG",
      "es": "Kemper Player y Stage — EDITAR RIG"
     },
     "purpose": {
      "pt": "Edite ao vivo o rig que está tocando no Kemper: stomps, amp, EQ, cabine, efeitos e os Fixed FX — pelo mesmo cabo USB da controladora. Vale para o Player e para o Stage (MK1 e MK2).",
      "en": "Edit the rig playing on the Kemper live: stomps, amp, EQ, cabinet, effects and the Fixed FX — over the controller's own USB cable. Works with the Player and the Stage (MK1 and MK2).",
      "es": "Edita en vivo el rig que está sonando en el Kemper: stomps, amp, EQ, gabinete, efectos y los Fixed FX — por el mismo cable USB de la controladora. Vale para el Player y para el Stage (MK1 y MK2)."
     },
     "howto": [
      {
       "pt": "Ligue a porta <strong>DEVICE</strong> da controladora na porta USB do Kemper e escolha <strong>KEMPER PLAYER</strong>, <strong>KEMPER STAGE MK1</strong> ou <strong>MK2</strong> em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL</strong>.",
       "en": "Connect the controller's <strong>DEVICE</strong> port to the Kemper's USB port and choose <strong>KEMPER PLAYER</strong>, <strong>KEMPER STAGE MK1</strong> or <strong>MK2</strong> in <strong>SETTINGS › FRIENDLY MODE</strong>.",
       "es": "Conecta el puerto <strong>DEVICE</strong> de la controladora al puerto USB del Kemper y elige <strong>KEMPER PLAYER</strong>, <strong>KEMPER STAGE MK1</strong> o <strong>MK2</strong> en <strong>CONFIGURACIÓN › MODO AMIGABLE</strong>."
      },
      {
       "pt": "Conecte o editor à controladora pelo <strong>Wi-Fi</strong> (o cabo USB dela está ocupado com o Player).",
       "en": "Connect the editor to the controller over <strong>Wi-Fi</strong> (its USB cable is busy with the Player).",
       "es": "Conecta el editor a la controladora por <strong>Wi-Fi</strong> (su cable USB está ocupado con el Player)."
      },
      {
       "pt": "Toque no botão <strong>KEMPER</strong> do card PRINCIPAL ou em <strong>EDITAR RIG</strong>, no card do Kemper Player.",
       "en": "Tap the <strong>KEMPER</strong> button in the MAIN card, or <strong>EDIT RIG</strong> in the Kemper Player card.",
       "es": "Toca el botón <strong>KEMPER</strong> de la tarjeta PRINCIPAL o <strong>EDITAR RIG</strong>, en la tarjeta del Kemper Player."
      }
     ],
     "shot": "ked",
     "hot": [
      {
       "n": 1,
       "sel": ".bf-deved-lcd",
       "label": {
        "pt": "rig atual",
        "en": "current rig",
        "es": "rig actual"
       }
      },
      {
       "n": 2,
       "sel": ".bf-ked-notes",
       "label": {
        "pt": "aviso de pausa",
        "en": "pause notice",
        "es": "aviso de pausa"
       }
      },
      {
       "n": 3,
       "sel": ".bf-deved-chain",
       "label": {
        "pt": "módulos",
        "en": "modules",
        "es": "módulos"
       }
      },
      {
       "n": 4,
       "sel": ".bf-deved-actions",
       "label": {
        "pt": "RELER e VOLTAR",
        "en": "RE-READ and REVERT",
        "es": "RELEER y VOLVER"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "A controladora continua funcionando",
        "en": "The controller keeps working",
        "es": "La controladora sigue funcionando"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Com o editor aberto, os footswitches, a tela, o SEGUIR O KEMPER e o nome do rig continuam normais. Trocar de preset pelo pé troca o rig no Player — a edição não salva se perde — e o editor relê o rig novo. Se o <strong>afinador do Kemper</strong> abrir na controladora, o editor espera ele fechar e manda depois o que você mudou. Fechar o editor (ou deixá-lo 20 segundos sem falar com a controladora) não troca o rig nem manda PC ou CC.</p>",
        "en": "<p>With the editor open, the footswitches, the screen, FOLLOW THE KEMPER and the rig name keep working normally. Changing preset by foot changes the rig on the Player — any unsaved edit is lost — and the editor reloads the new rig. If the <strong>Kemper tuner</strong> opens on the controller, the editor waits for it to close and then sends what you changed. Closing the editor (or leaving it 20 seconds without talking to the controller) doesn't change the rig or send a PC or CC.</p>",
        "es": "<p>Con el editor abierto, los footswitches, la pantalla, SEGUIR EL KEMPER y el nombre del rig siguen normales. Cambiar de preset con el pie cambia el rig en el Player — la edición sin guardar se pierde — y el editor lee el rig nuevo. Si el <strong>afinador del Kemper</strong> se abre en la controladora, el editor espera a que se cierre y envía después lo que cambiaste. Cerrar el editor (o dejarlo 20 segundos sin hablar con la controladora) no cambia el rig ni envía PC o CC.</p>"
       }
      },
      {
       "name": {
        "pt": "Salvar no Kemper",
        "en": "Saving on the Kemper",
        "es": "Guardar en el Kemper"
       },
       "type": {
        "pt": "atenção",
        "en": "heads-up",
        "es": "atención"
       },
       "desc": {
        "pt": "<p>O Kemper não aceita “salvar” por MIDI. No <strong>Player</strong>, segure o botão do rig até os LEDs piscarem e aperte o mesmo botão. No <strong>Stage</strong>, use o botão <strong>STORE</strong>. Trocar de rig antes disso descarta a edição.</p>",
        "en": "<p>The Kemper doesn't accept “save” over MIDI. On the <strong>Player</strong>, hold the rig button until the LEDs blink, then press the same button. On the <strong>Stage</strong>, use the <strong>STORE</strong> button. Changing rigs before that discards the edit.</p>",
        "es": "<p>El Kemper no acepta “guardar” por MIDI. En el <strong>Player</strong>, mantén presionado el botón del rig hasta que los LEDs parpadeen y pulsa el mismo botón. En el <strong>Stage</strong>, usa el botón <strong>STORE</strong>. Cambiar de rig antes de eso descarta la edición.</p>"
       }
      },
      {
       "name": {
        "pt": "RELER e VOLTAR AO ORIGINAL",
        "en": "RE-READ and REVERT TO ORIGINAL",
        "es": "RELEER y VOLVER AL ORIGINAL"
       },
       "type": {
        "pt": "ações",
        "en": "actions",
        "es": "acciones"
       },
       "desc": {
        "pt": "<p>Knob girado no próprio Player não aparece no editor sozinho — toque em <strong>RELER</strong>. <strong>VOLTAR AO ORIGINAL</strong> desfaz o que você mexeu desde que abriu. Trocou de rig no Player? O editor percebe e relê.</p>",
        "en": "<p>A knob turned on the Player itself doesn't show up in the editor on its own — tap <strong>RE-READ</strong>. <strong>REVERT TO ORIGINAL</strong> undoes whatever you changed since you opened it. Changed rigs on the Player? The editor notices and reads it again.</p>",
        "es": "<p>Un knob girado en el propio Player no aparece solo en el editor — toca <strong>RELEER</strong>. <strong>VOLVER AL ORIGINAL</strong> deshace lo que cambiaste desde que lo abriste. ¿Cambiaste de rig en el Player? El editor lo detecta y vuelve a leer.</p>"
       }
      },
      {
       "name": {
        "pt": "Nível do Player",
        "en": "Player level",
        "es": "Nivel del Player"
       },
       "type": {
        "pt": "ajuste",
        "en": "setting",
        "es": "ajuste"
       },
       "desc": {
        "pt": "<p>Em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL › AVANÇADO</strong>, card do Kemper Player, escolha o <strong>NÍVEL DO PLAYER</strong> (I, II ou III) igual ao do seu Player: o nível III mostra também os módulos C, D, X e MOD.</p>",
        "en": "<p>In <strong>SETTINGS › FRIENDLY MODE › ADVANCED</strong>, Kemper Player card, set the <strong>PLAYER LEVEL</strong> (I, II or III) to match your Player: level III also shows modules C, D, X and MOD.</p>",
        "es": "<p>En <strong>CONFIGURACIÓN › MODO AMIGABLE › AVANZADO</strong>, tarjeta del Kemper Player, elige el <strong>NIVEL DEL PLAYER</strong> (I, II o III) igual al de tu Player: el nivel III también muestra los módulos C, D, X y MOD.</p>"
       }
      },
      {
       "name": {
        "pt": "Valores com o texto do Kemper",
        "en": "Values in the Kemper's own text",
        "es": "Valores con el texto del Kemper"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>A caixa de valor mostra o texto que o próprio Kemper usa (“2.5 dB”, “361 ms”). Enquanto ele não chega, aparece uma estimativa em itálico.</p>",
        "en": "<p>The value box shows the text the Kemper itself uses (“2.5 dB”, “361 ms”). Until it arrives, an estimate is shown in italics.</p>",
        "es": "<p>La casilla de valor muestra el texto que usa el propio Kemper (“2.5 dB”, “361 ms”). Mientras no llega, aparece una estimación en cursiva.</p>"
       }
      },
      {
       "name": {
        "pt": "Ligou tudo junto?",
        "en": "Turned everything on together?",
        "es": "¿Encendiste todo junto?"
       },
       "type": {
        "pt": "ao ligar",
        "en": "at power-on",
        "es": "al encender"
       },
       "desc": {
        "pt": "<p>A controladora espera o Kemper terminar de iniciar (até 20 segundos) antes de mandar comandos pela USB, para ele não travar. O que você pisar nesse tempo é enviado quando ele fica pronto.</p>",
        "en": "<p>The controller waits for the Kemper to finish starting up (up to 20 seconds) before sending commands over USB, so it doesn't freeze. Whatever you press during that time is sent when it's ready.</p>",
        "es": "<p>La controladora espera a que el Kemper termine de iniciar (hasta 20 segundos) antes de enviar comandos por USB, para que no se cuelgue. Lo que pises en ese tiempo se envía cuando esté listo.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "O editor do Kemper não abre pelo editor online (site https) nem com o editor ligado pelo cabo no computador: a tela explica o que falta e oferece o caminho.",
       "en": "The Kemper editor doesn't open from the online editor (https website) or with the editor connected to the computer by cable: the screen explains what's missing and shows you the way.",
       "es": "El editor del Kemper no abre desde el editor online (sitio https) ni con el editor conectado por cable a la computadora: la pantalla explica lo que falta y te indica el camino."
      }
     ],
     "nav": {
      "pt": "Kemper Player / Stage",
      "en": "Kemper Player / Stage",
      "es": "Kemper Player / Stage"
     }
    },
    {
     "id": "ed-dicas",
     "title": {
      "pt": "Quando o editor não abre",
      "en": "When the editor won't open",
      "es": "Cuando el editor no abre"
     },
     "purpose": {
      "pt": "Um roteiro curto, do mais comum ao mais raro.",
      "en": "A short checklist, from the most common case to the rarest.",
      "es": "Una guía corta, de lo más común a lo más raro."
     },
     "fields": [
      {
       "name": {
        "pt": "O botão do aparelho não aparece",
        "en": "The device button doesn't appear",
        "es": "El botón del aparato no aparece"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Confira: (1) a tela PRESET está em modo PRESET (os atalhos não aparecem no LIVE); (2) o editor está conectado à controladora, não no modo offline; (3) o aparelho aparece em <strong>CONFIGURAÇÕES › HOST › APARELHOS</strong> como conectado; (4) o modelo da placa é BFMIDI-3 ou BFMIDI-S3; (5) na GP-5 com um USB Host antigo, o <strong>Modo transmissão</strong> está desligado (CONFIGURAÇÕES › HOST › STATUS avisa).</p>",
        "en": "<p>Check: (1) the PRESET screen is in PRESET mode (shortcuts don’t show in LIVE); (2) the editor is connected to the controller, not in offline mode; (3) the device shows up as connected in <strong>SETTINGS › HOST › DEVICES</strong>; (4) the board model is BFMIDI-3 or BFMIDI-S3; (5) for the GP-5 with an older USB Host, <strong>Transmit-only mode</strong> is off (SETTINGS › HOST › STATUS warns you).</p>",
        "es": "<p>Revisa: (1) la pantalla PRESET está en modo PRESET (los atajos no aparecen en LIVE); (2) el editor está conectado a la controladora, no en el modo offline; (3) el equipo aparece como conectado en <strong>CONFIGURACIÓN › HOST › APARATOS</strong>; (4) el modelo de la placa es BFMIDI-3 o BFMIDI-S3; (5) en la GP-5 con un USB Host antiguo, el <strong>Modo transmisión</strong> está apagado (CONFIGURACIÓN › HOST › ESTADO lo avisa).</p>"
       }
      },
      {
       "name": {
        "pt": "Fica “lendo” e não carrega",
        "en": "It stays on “reading” and won't load",
        "es": "Se queda “leyendo” y no carga"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Atualize o USB Host pelo <a href=\"https://bffx-updates.github.io/Update_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">atualizador online</a>. Confira se a controladora está na fonte de 9 V. Na Nano Cortex, desconecte o Cortex Cloud.</p>",
        "en": "<p>Update the USB Host with the <a href=\"https://bffx-updates.github.io/Update_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">online updater</a>. Check that the controller is on the 9 V power supply. On the Nano Cortex, disconnect Cortex Cloud.</p>",
        "es": "<p>Actualiza el USB Host con el <a href=\"https://bffx-updates.github.io/Update_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">actualizador online</a>. Revisa que la controladora esté conectada a la fuente de 9 V. En la Nano Cortex, desconecta Cortex Cloud.</p>"
       }
      },
      {
       "name": {
        "pt": "O preset mudou sozinho no editor",
        "en": "The preset changed by itself in the editor",
        "es": "El preset cambió solo en el editor"
       },
       "type": {
        "pt": "normal",
        "en": "normal",
        "es": "normal"
       },
       "desc": {
        "pt": "<p>Se você troca de preset (pela BFMiDi ou no aparelho), o editor relê o preset novo e avisa. Na GP-5 e na Nano, uma edição não salva se perde nessa troca.</p>",
        "en": "<p>If you change presets (from the BFMiDi or on the device), the editor reads the new preset and lets you know. On the GP-5 and the Nano, an unsaved edit is lost when that happens.</p>",
        "es": "<p>Si cambias de preset (desde la BFMiDi o en el aparato), el editor lee el preset nuevo y avisa. En la GP-5 y la Nano, una edición sin guardar se pierde con ese cambio.</p>"
       }
      }
     ]
    }
   ],
   "nav": {
    "pt": "Editores de preset",
    "en": "Preset editors",
    "es": "Editores de preset"
   }
  },
  {
   "id": "configuracoes",
   "icon": "system",
   "page": 5,
   "title": {
    "pt": "Configurações",
    "en": "Settings",
    "es": "Configuración"
   },
   "summary": {
    "pt": "Do Modo Amigável à restauração de fábrica. O que está aqui vale para a controladora inteira — não para um preset.",
    "en": "From Friendly Mode to factory reset. What's here applies to the whole controller — not to a single preset.",
    "es": "Del Modo Amigable a la restauración de fábrica. Lo que está aquí vale para toda la controladora — no para un preset."
   },
   "intro": {
    "pt": "<p>A engrenagem da barra de baixo abre o menu <strong>CONFIGURAÇÕES</strong>. Cada quadrado leva a uma tela, e quase todas são divididas em <strong>abas</strong> no topo. Não sabe onde fica? O menu tem <strong>busca</strong>.</p><p>Neste manual o caminho até cada ajuste aparece assim: <strong>CONFIGURAÇÕES › BANCOS › COMBOS</strong> quer dizer o item BANCOS do menu, aba COMBOS.</p><p>Quase tudo aqui fica guardado numa memória protegida da controladora, que sobrevive às atualizações. As preferências do próprio editor (tema, idioma, salvamento automático e atalhos) ficam no aparelho onde você abriu.</p>",
    "en": "<p>The gear on the bottom bar opens the <strong>SETTINGS</strong> menu. Each square takes you to a screen, and almost all of them are split into <strong>tabs</strong> at the top. Don't know where something is? The menu has a <strong>search</strong>.</p><p>In this manual, the path to each setting is written like this: <strong>SETTINGS › BANKS › COMBOS</strong> means the BANKS item on the menu, COMBOS tab.</p><p>Almost everything here is stored in a protected memory on the controller that survives updates. The editor's own preferences (theme, language, auto save and shortcuts) stay on the device where you opened the editor.</p>",
    "es": "<p>El engranaje de la barra inferior abre el menú <strong>CONFIGURACIÓN</strong>. Cada cuadro te lleva a una pantalla, y casi todas están divididas en <strong>pestañas</strong> arriba. ¿No sabes dónde está? El menú tiene <strong>búsqueda</strong>.</p><p>En este manual, el camino hasta cada ajuste aparece así: <strong>CONFIGURACIÓN › BANCOS › COMBOS</strong> significa el ítem BANCOS del menú, pestaña COMBOS.</p><p>Casi todo aquí se guarda en una memoria protegida de la controladora, que sobrevive a las actualizaciones. Las preferencias del propio editor (tema, idioma, guardado automático y atajos) quedan en el dispositivo donde lo abriste.</p>"
   },
   "cards": [
    {
     "id": "cfg-menu",
     "title": {
      "pt": "O menu de configurações",
      "en": "The settings menu",
      "es": "El menú de configuración"
     },
     "purpose": {
      "pt": "Saber onde procurar cada coisa. Aqui os destinos estão agrupados por assunto, com as abas de cada tela entre parênteses.",
      "en": "Know where to look for each thing. Here the destinations are grouped by topic, with each screen's tabs in parentheses.",
      "es": "Saber dónde buscar cada cosa. Aquí los destinos están agrupados por tema, con las pestañas de cada pantalla entre paréntesis."
     },
     "howto": [
      {
       "pt": "Toque na engrenagem, na barra de baixo, em qualquer tela.",
       "en": "Tap the gear, on the bottom bar, on any screen.",
       "es": "Toca el engranaje, en la barra inferior, en cualquier pantalla."
      },
      {
       "pt": "Escolha o destino ou escreva na <strong>busca</strong> o que procura: “afinador”, “canal”, “brilho”.",
       "en": "Choose the destination or type what you're looking for in the <strong>search</strong>: “tuner”, “channel”, “brightness”.",
       "es": "Elige el destino o escribe en la <strong>búsqueda</strong> lo que necesitas: “afinador”, “canal”, “brillo”."
      },
      {
       "pt": "Dentro de cada tela, toque nas abas do topo para trocar de página.",
       "en": "Inside each screen, tap the tabs at the top to change pages.",
       "es": "Dentro de cada pantalla, toca las pestañas de arriba para cambiar de página."
      }
     ],
     "shot": "cfg-menu",
     "fields": [
      {
       "name": {
        "pt": "A busca",
        "en": "The search",
        "es": "La búsqueda"
       },
       "type": {
        "pt": "campo do topo",
        "en": "field at the top",
        "es": "campo de arriba"
       },
       "desc": {
        "pt": "<p>Escreva uma palavra e o menu mostra os cards que casam, com o caminho. Tocar num resultado abre a tela já na aba certa e pisca o card.</p>",
        "en": "<p>Type a word and the menu shows the cards that match, with the path. Tapping a result opens the screen on the right tab and flashes the card.</p>",
        "es": "<p>Escribe una palabra y el menú muestra las tarjetas que coinciden, con el camino. Tocar un resultado abre la pantalla ya en la pestaña correcta y la tarjeta parpadea.</p>"
       },
       "shot": "cfg-busca"
      },
      {
       "name": {
        "pt": "Som e comportamento",
        "en": "Sound and behavior",
        "es": "Sonido y comportamiento"
       },
       "type": {
        "pt": "grupo",
        "en": "group",
        "es": "grupo"
       },
       "desc": {
        "pt": "<p><strong>MODO AMIGÁVEL</strong> (AMIGÁVEL · PERFIS · AFINADOR · AVANÇADO) — qual é o seu aparelho, para o editor falar por nomes; conjuntos de aparelhos por banco; o afinador na tela; os recursos extras.<br><strong>FOOTSWITCHES</strong> (OPERAÇÃO · FS GLOBAL · EXTERNOS) — o que não pertence a preset: modo de operação, FS GLOBAL, expressão e footswitches externos.<br><strong>BANCOS</strong> (BANCOS · CHAMADA · COMBOS) — como a controladora liga, o que cada footswitch faz no modo PRESET e os combos.</p>",
        "en": "<p><strong>FRIENDLY MODE</strong> (FRIENDLY · PROFILES · TUNER · ADVANCED) — which device you have, so the editor can speak in names; sets of devices per bank; the on-screen tuner; the extra features.<br><strong>FOOTSWITCHES</strong> (OPERATION · GLOBAL FS · EXTERNAL) — what doesn't belong to a preset: operating mode, GLOBAL FS, expression and external footswitches.<br><strong>BANKS</strong> (BANKS · PRESET CALL · COMBOS) — how the controller starts up, what each footswitch does in PRESET mode, and the combos.</p>",
        "es": "<p><strong>MODO AMIGABLE</strong> (AMIGABLE · PERFILES · AFINADOR · AVANZADO) — cuál es tu equipo, para que el editor hable con nombres; conjuntos de equipos por banco; el afinador en pantalla; las funciones extra.<br><strong>FOOTSWITCHES</strong> (OPERACIÓN · FS GLOBAL · EXTERNOS) — lo que no pertenece a un preset: modo de operación, FS GLOBAL, expresión y footswitches externos.<br><strong>BANCOS</strong> (BANCOS · LLAMADA · COMBOS) — cómo arranca la controladora, qué hace cada footswitch en el modo PRESET y los combos.</p>"
       }
      },
      {
       "name": {
        "pt": "Aparência",
        "en": "Appearance",
        "es": "Apariencia"
       },
       "type": {
        "pt": "grupo",
        "en": "group",
        "es": "grupo"
       },
       "desc": {
        "pt": "<p><strong>TELA</strong> — design minimalista, Gig View, card de BPM, aviso de troca de preset e giro dos ícones (o layout de cada preset fica no CONFIGURAR DISPLAY).<br><strong>LEDS</strong> (BRILHO · CORES · LIVE) — brilho e cores dos anéis.<br><strong>IMAGENS</strong> (IMAGENS · ÍCONES · MEMÓRIA) — os seus fundos e ícones e a memória que eles ocupam.</p>",
        "en": "<p><strong>DISPLAY</strong> — minimalist design, Gig View, the BPM card, the preset change notice and icon rotation (each preset's layout is in CONFIGURE DISPLAY).<br><strong>LEDS</strong> (BRIGHTNESS · COLORS · LIVE) — brightness and ring colors.<br><strong>IMAGES</strong> (IMAGES · ICONS · MEMORY) — your own backgrounds and icons and the memory they take up.</p>",
        "es": "<p><strong>PANTALLA</strong> — diseño minimalista, Gig View, tarjeta de BPM, aviso de cambio de preset y giro de los íconos (el layout de cada preset está en CONFIGURAR PANTALLA).<br><strong>LEDS</strong> (BRILLO · COLORES · LIVE) — brillo y colores de los anillos.<br><strong>IMÁGENES</strong> (IMÁGENES · ÍCONOS · MEMORIA) — tus propios fondos e íconos y la memoria que ocupan.</p>"
       }
      },
      {
       "name": {
        "pt": "Máquina e conexões",
        "en": "Machine and connections",
        "es": "Máquina y conexiones"
       },
       "type": {
        "pt": "grupo",
        "en": "group",
        "es": "grupo"
       },
       "desc": {
        "pt": "<p><strong>HARDWARE</strong> (MODELO · IN · OUT · MEMÓRIA · STATUS) — a placa, o MIDI que entra, o MIDI que sai e a saúde da controladora.<br><strong>WIFI</strong> (ESTADO · CONECTAR · REDES), <strong>HOST</strong> (STATUS · APARELHOS · MIDI) e <strong>BLUETOOTH</strong> (STATUS · FUNÇÃO · FILTRO) — cada conexão com a sua tela.</p>",
        "en": "<p><strong>HARDWARE</strong> (MODEL · IN · OUT · MEMORY · STATUS) — the board, the MIDI coming in, the MIDI going out and the controller's health.<br><strong>WIFI</strong> (STATUS · CONNECT · NETWORKS), <strong>HOST</strong> (STATUS · DEVICES · MIDI) and <strong>BLUETOOTH</strong> (STATUS · FUNCTION · FILTER) — each connection with its own screen.</p>",
        "es": "<p><strong>HARDWARE</strong> (MODELO · IN · OUT · MEMORIA · ESTADO) — la placa, el MIDI que entra, el MIDI que sale y la salud de la controladora.<br><strong>WIFI</strong> (ESTADO · CONECTAR · REDES), <strong>HOST</strong> (ESTADO · APARATOS · MIDI) y <strong>BLUETOOTH</strong> (ESTADO · FUNCIÓN · FILTRO) — cada conexión con su propia pantalla.</p>"
       }
      },
      {
       "name": {
        "pt": "Manutenção",
        "en": "Maintenance",
        "es": "Mantenimiento"
       },
       "type": {
        "pt": "grupo",
        "en": "group",
        "es": "grupo"
       },
       "desc": {
        "pt": "<p><strong>EDITOR</strong> — salvamento automático, Tela Estendida, tema e idioma.<br><strong>ATUALIZAR</strong> — confere as versões e abre o atualizador online.<br><strong>BACKUP</strong> (COMPLETO · BANCO · PRESET · SETLIST) — cópias em arquivo.<br><strong>TESTES</strong> (HARDWARE · DISPARO · MONITOR) — diagnóstico e monitor MIDI.<br><strong>SUPORTE</strong> (aplicativos e site) — deixar o suporte ajustar a controladora com você.<br><strong>RESTAURAR</strong> (PRESETS · GLOBAL) — apagar e voltar ao padrão, por isso em vermelho.</p>",
        "en": "<p><strong>EDITOR</strong> — auto save, Extended Screen, theme and language.<br><strong>UPDATES</strong> — checks the versions and opens the online updater.<br><strong>BACKUP</strong> (FULL · BANK · PRESET · SETLIST) — copies to a file.<br><strong>TESTS</strong> (HARDWARE · SEND · MONITOR) — diagnostics and MIDI monitor.<br><strong>SUPPORT</strong> (apps and website) — let support adjust the controller with you.<br><strong>FACTORY RESET</strong> (PRESETS · GLOBAL) — erase and go back to defaults, that's why it's in red.</p>",
        "es": "<p><strong>EDITOR</strong> — guardado automático, Pantalla Extendida, tema e idioma.<br><strong>ACTUALIZAR</strong> — revisa las versiones y abre el actualizador online.<br><strong>BACKUP</strong> (COMPLETO · BANCO · PRESET · SETLIST) — copias en archivo.<br><strong>PRUEBAS</strong> (HARDWARE · ENVÍO · MONITOR) — diagnóstico y monitor MIDI.<br><strong>SOPORTE</strong> (aplicaciones y sitio) — dejar que el soporte ajuste la controladora contigo.<br><strong>RESTAURAR</strong> (PRESETS · GLOBAL) — borrar y volver a los valores de fábrica, por eso está en rojo.</p>"
       }
      },
      {
       "name": {
        "pt": "As abas",
        "en": "The tabs",
        "es": "Las pestañas"
       },
       "type": {
        "pt": "navegação",
        "en": "navigation",
        "es": "navegación"
       },
       "desc": {
        "pt": "<p>A barra de abas fica no topo da tela: toque num ícone para trocar de página. Entrando por um item do menu ou por um atalho, a tela abre sempre na primeira aba.</p><p>As abas aparecem mesmo quando não há nada para mostrar: uma aba que depende de outro ajuste ou do modelo da placa explica o que falta em vez de sumir — por exemplo, o AFINADOR sem nenhum aparelho com afinador, ou EXTERNOS numa placa sem as entradas.</p>",
        "en": "<p>The tab bar sits at the top of the screen: tap an icon to switch pages. When you come in from a menu item or a shortcut, the screen always opens on the first tab.</p><p>Tabs show up even when there's nothing to display: a tab that depends on another setting or on the board model explains what's missing instead of disappearing — for example, TUNER without any device that has a tuner, or EXTERNAL on a board without those inputs.</p>",
        "es": "<p>La barra de pestañas está arriba en la pantalla: toca un ícono para cambiar de página. Al entrar por un ítem del menú o por un atajo, la pantalla siempre abre en la primera pestaña.</p><p>Las pestañas aparecen incluso cuando no hay nada que mostrar: una pestaña que depende de otro ajuste o del modelo de la placa explica lo que falta en lugar de desaparecer — por ejemplo, AFINADOR sin ningún equipo con afinador, o EXTERNOS en una placa sin esas entradas.</p>"
       }
      },
      {
       "name": {
        "pt": "Como ler um card",
        "en": "How to read a card",
        "es": "Cómo leer una tarjeta"
       },
       "type": {
        "pt": "guia",
        "en": "guide",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Todo card começa pelo título e por uma frase do que ele faz. No canto, um <strong>selo colorido</strong> diz o estado quando há um (LIGADO, DESLIGADO, SALVE PARA LER…); quando é um valor, aparece o valor. Avisos que pedem algo de você — salvar, escolher um canal, atualizar — ficam sempre à vista, numa faixa com ícone.</p><p>Onde a ordem importa, o card vem em <strong>passos numerados</strong>; o que poucos usam fica recolhido (como o <strong>Ajuste fino</strong> do pedal de expressão); e o botão <strong>INFO</strong>, no pé do card, mostra a explicação de cada campo.</p>",
        "en": "<p>Every card starts with its title and a sentence about what it does. In the corner, a <strong>colored badge</strong> shows the state when there is one (ON, OFF, SAVE TO READ…); when it’s a value, the value shows. Notices that need something from you — saving, picking a channel, updating — always stay in view, in a strip with an icon.</p><p>Where order matters, the card comes in <strong>numbered steps</strong>; what few people use stays folded away (like the expression pedal’s <strong>Fine tuning</strong>); and the <strong>INFO</strong> button at the bottom of the card shows the explanation of each field.</p>",
        "es": "<p>Toda tarjeta empieza con el título y una frase de lo que hace. En la esquina, un <strong>sello de color</strong> dice el estado cuando lo hay (ACTIVO, INACTIVO, GUARDA PARA LEER…); cuando es un valor, aparece el valor. Los avisos que piden algo de ti — guardar, elegir un canal, actualizar — quedan siempre a la vista, en una franja con ícono.</p><p>Donde el orden importa, la tarjeta viene en <strong>pasos numerados</strong>; lo que pocos usan queda plegado (como el <strong>Ajuste fino</strong> del pedal de expresión); y el botón <strong>INFO</strong>, al pie de la tarjeta, muestra la explicación de cada campo.</p>"
       }
      }
     ],
     "group": {
      "pt": "O menu",
      "en": "The menu",
      "es": "El menú"
     },
     "nav": {
      "pt": "O menu e a busca",
      "en": "The menu and search",
      "es": "El menú y la búsqueda"
     }
    },
    {
     "id": "cfg-amigavel",
     "title": {
      "pt": "MODO AMIGÁVEL — MIDI com nomes",
      "en": "FRIENDLY MODE — MIDI with names",
      "es": "MODO AMIGABLE — MIDI con nombres"
     },
     "purpose": {
      "pt": "Dizer qual aparelho está em cada canal, para o editor mostrar “Delay”, “Reverb” e o nome dos sons em vez de números.",
      "en": "Tell the editor which device is on each channel, so it shows “Delay”, “Reverb” and the names of your sounds instead of numbers.",
      "es": "Indicar qué equipo está en cada canal, para que el editor muestre “Delay”, “Reverb” y el nombre de los sonidos en lugar de números."
     },
     "howto": [
      {
       "pt": "Na linha <strong>CH 1</strong>, escolha o seu aparelho na lista (ela é organizada por marca e tem busca).",
       "en": "On the <strong>CH 1</strong> row, choose your device from the list (it's organized by brand and has a search).",
       "es": "En la fila <strong>CH 1</strong>, elige tu equipo en la lista (está organizada por marca y tiene búsqueda)."
      },
      {
       "pt": "Manda MIDI para mais de um aparelho? Toque em <strong>+ ADICIONAR CANAL</strong> e escolha o aparelho de cada canal.",
       "en": "Sending MIDI to more than one device? Tap <strong>+ ADD CHANNEL</strong> and choose the device on each channel.",
       "es": "¿Envías MIDI a más de un equipo? Toca <strong>+ AÑADIR CANAL</strong> y elige el equipo de cada canal."
      },
      {
       "pt": "A partir daí, todo seletor de PC e CC do editor mostra os nomes daquele aparelho, conforme o canal do comando.",
       "en": "From then on, every PC and CC selector in the editor shows that device's names, based on the command's channel.",
       "es": "A partir de ahí, todos los selectores de PC y CC del editor muestran los nombres de ese equipo, según el canal del comando."
      }
     ],
     "shot": "cfg-amigavel",
     "fields": [
      {
       "name": {
        "pt": "As quatro abas",
        "en": "The four tabs",
        "es": "Las cuatro pestañas"
       },
       "type": {
        "pt": "abas",
        "en": "tabs",
        "es": "pestañas"
       },
       "desc": {
        "pt": "<p><strong>AMIGÁVEL</strong> é o mapa de aparelhos por canal (esta aba). <strong>PERFIS</strong> guarda até quatro mapas e diz qual vale em cada banco. <strong>AFINADOR</strong> ajusta o afinador na tela da controladora. <strong>AVANÇADO</strong> reúne os recursos extras de cada aparelho e o aparelho personalizado.</p>",
        "en": "<p><strong>FRIENDLY</strong> is the per-channel device map (this tab). <strong>PROFILES</strong> stores up to four maps and sets which one applies in each bank. <strong>TUNER</strong> sets up the tuner on the controller's screen. <strong>ADVANCED</strong> gathers each device's extra features and the custom device.</p>",
        "es": "<p><strong>AMIGABLE</strong> es el mapa de equipos por canal (esta pestaña). <strong>PERFILES</strong> guarda hasta cuatro mapas y dice cuál vale en cada banco. <strong>AFINADOR</strong> ajusta el afinador en la pantalla de la controladora. <strong>AVANZADO</strong> reúne las funciones extra de cada equipo y el aparato personalizado.</p>"
       }
      },
      {
       "name": {
        "pt": "Um aparelho por canal",
        "en": "One device per channel",
        "es": "Un equipo por canal"
       },
       "type": {
        "pt": "mapa",
        "en": "map",
        "es": "mapa"
       },
       "desc": {
        "pt": "<p>Cada linha é um canal MIDI (CH 1 a CH 16) com o aparelho que escuta nele. <strong>GLOBAL</strong> quer dizer “sem aparelho”: os comandos aparecem só por número.</p>",
        "en": "<p>Each row is a MIDI channel (CH 1 to CH 16) with the device that listens on it. <strong>GLOBAL</strong> means “no device”: commands show up by number only.</p>",
        "es": "<p>Cada fila es un canal MIDI (CH 1 a CH 16) con el equipo que escucha en él. <strong>GLOBAL</strong> significa “sin equipo”: los comandos aparecen solo por número.</p>"
       }
      },
      {
       "name": {
        "pt": "Um canal ou vários",
        "en": "One channel or several",
        "es": "Un canal o varios"
       },
       "type": {
        "pt": "frase do topo",
        "en": "sentence at the top",
        "es": "frase de arriba"
       },
       "desc": {
        "pt": "<p>A frase logo abaixo do título diz como o editor está trabalhando. Com <strong>um canal em uso</strong> — um aparelho só, ou nenhum (aí vale o canal 1) —, ela diz para onde tudo vai, e o editor <strong>não pergunta o canal</strong> no card PRINCIPAL nem nos footswitches do LIVE: cada comando sai sozinho nesse canal. Com <strong>dois ou mais</strong>, ela diz quantos, e o campo CANAL aparece em cada comando.</p><p>Conta como canal em uso: ter um aparelho, ter o CC no LIVE ligado ou ter sido acrescentado com <strong>+ ADICIONAR CANAL</strong> — mesmo em GLOBAL. Esse é o jeito de dizer “mando MIDI para mais de um equipamento” sem escolher aparelho. <strong>− CANAL</strong> tira a última linha.</p>",
        "en": "<p>The sentence right below the title tells you how the editor is working. With <strong>one channel in use</strong> — a single device, or none (then channel 1 applies) —, it tells you where everything goes, and the editor <strong>doesn't ask for the channel</strong> on the MAIN card or on the LIVE footswitches: every command goes out on that channel on its own. With <strong>two or more</strong>, it tells you how many, and the CHANNEL field shows up on each command.</p><p>A channel counts as in use when it has a device, has LIVE CC turned on or was added with <strong>+ ADD CHANNEL</strong> — even on GLOBAL. That's how you say “I send MIDI to more than one piece of gear” without choosing a device. <strong>− CHANNEL</strong> removes the last row.</p>",
        "es": "<p>La frase justo debajo del título dice cómo está trabajando el editor. Con <strong>un canal en uso</strong> — un solo equipo, o ninguno (entonces vale el canal 1) —, dice a dónde va todo, y el editor <strong>no pregunta el canal</strong> en la tarjeta PRINCIPAL ni en los footswitches del LIVE: cada comando sale solo en ese canal. Con <strong>dos o más</strong>, dice cuántos, y el campo CANAL aparece en cada comando.</p><p>Cuenta como canal en uso: tener un equipo, tener el CC en LIVE activado o haber sido añadido con <strong>+ AÑADIR CANAL</strong> — aunque esté en GLOBAL. Es la forma de decir “envío MIDI a más de un equipo” sin elegir aparato. <strong>− CANAL</strong> quita la última fila.</p>"
       }
      },
      {
       "name": {
        "pt": "Mover os presets de canal",
        "en": "Moving presets to another channel",
        "es": "Mover los presets de canal"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Trocou o aparelho de canal (do CH 1 para o CH 2, por exemplo)? Os presets que já existem continuam mandando no canal antigo, e o card avisa. <strong>MOVER OS PRESETS PARA O CANAL n</strong> abre uma janela que conta quantos envios mudam e, ao confirmar, passa para o canal novo o PC dos presets, os extras e os footswitches de todos os bancos. O pedal de expressão e os footswitches de fora dos presets (FS GLOBAL, externos), se mandavam no canal antigo, vão junto já no toque em MOVER. <strong>AGORA NÃO</strong> deixa tudo como está.</p>",
        "en": "<p>Moved your device to another channel (from CH 1 to CH 2, for example)? The presets you already have keep sending on the old channel, and the card tells you so. <strong>MOVE PRESETS TO CHANNEL n</strong> opens a window that counts how many messages change and, once you confirm, moves the presets' PC, the extras and the footswitches of every bank to the new channel. The expression pedal and the footswitches outside the presets (GLOBAL FS, external), if they sent on the old channel, move along as soon as you tap MOVE. <strong>NOT NOW</strong> leaves everything as it is.</p>",
        "es": "<p>¿Cambiaste el equipo de canal (del CH 1 al CH 2, por ejemplo)? Los presets que ya existen siguen enviando en el canal anterior, y la tarjeta lo avisa. <strong>MOVER LOS PRESETS AL CANAL n</strong> abre una ventana que cuenta cuántos envíos cambian y, al confirmar, pasa al canal nuevo el PC de los presets, los extras y los footswitches de todos los bancos. El pedal de expresión y los footswitches fuera de los presets (FS GLOBAL, externos), si enviaban en el canal anterior, van junto ya al tocar MOVER. <strong>AHORA NO</strong> deja todo como está.</p>"
       }
      },
      {
       "name": {
        "pt": "A lista de aparelhos",
        "en": "The device list",
        "es": "La lista de equipos"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>Organizada por marca (Valeton, Hotone, Line 6, Fractal, IK, Neural DSP, Kemper, BOSS, Strymon, Universal Audio, Soran, ZOOM…), com busca por marca ou modelo. Os aparelhos que você mesmo cadastrou (<strong>USER 1</strong> a <strong>3</strong>) ficam logo abaixo de GLOBAL. A relação completa está em <a href=\"#avancado/adv-aparelhos\">Aparelhos do Modo Amigável</a>.</p>",
        "en": "<p>Organized by brand (Valeton, Hotone, Line 6, Fractal, IK, Neural DSP, Kemper, BOSS, Strymon, Universal Audio, Soran, ZOOM…), with search by brand or model. The devices you registered yourself (<strong>USER 1</strong> to <strong>3</strong>) are right below GLOBAL. The full list is in <a href=\"#avancado/adv-aparelhos\">Friendly Mode devices</a>.</p>",
        "es": "<p>Organizada por marca (Valeton, Hotone, Line 6, Fractal, IK, Neural DSP, Kemper, BOSS, Strymon, Universal Audio, Soran, ZOOM…), con búsqueda por marca o modelo. Los equipos que registraste tú mismo (<strong>USER 1</strong> a <strong>3</strong>) quedan justo debajo de GLOBAL. La lista completa está en <a href=\"#avancado/adv-aparelhos\">Equipos del Modo Amigable</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "BFX MiniLoop: loops prontos",
        "en": "BFX MiniLoop: ready-made loops",
        "es": "BFX MiniLoop: loops listos"
       },
       "type": {
        "pt": "16 combinações",
        "en": "16 combinations",
        "es": "16 combinaciones"
       },
       "desc": {
        "pt": "<p>Escolha <strong>BFX MiniLoop</strong> no canal dele, e a lista de PC traz as <strong>16 combinações</strong> dos quatro loops pelo nome: <em>Loop 1</em>, <em>Loops 1 + 3</em>, <em>Todos os loops ligados</em>, <em>Todos os loops desligados</em>. O preset da BFMiDi aciona os loops direto, sem criar nem mudar preset no MiniLoop.</p><p>Para ligar e desligar um loop só, no LIVE, use os comandos <em>Loop 1 On/Off</em> a <em>Loop 4 On/Off</em>. As combinações precisam do MiniLoop com firmware <strong>1.5.0</strong> ou mais novo.</p>",
        "en": "<p>Choose <strong>BFX MiniLoop</strong> on its channel, and the PC list shows the <strong>16 combinations</strong> of the four loops by name: <em>Loop 1</em>, <em>Loops 1 + 3</em>, all loops on, all loops off. The BFMiDi preset switches the loops directly, without creating or changing presets on the MiniLoop.</p><p>To turn a single loop on and off in LIVE, use the commands <em>Loop 1 On/Off</em> to <em>Loop 4 On/Off</em>. The combinations need a MiniLoop with firmware <strong>1.5.0</strong> or newer.</p>",
        "es": "<p>Elige <strong>BFX MiniLoop</strong> en su canal, y la lista de PC muestra las <strong>16 combinaciones</strong> de los cuatro loops por nombre: <em>Loop 1</em>, <em>Loops 1 + 3</em>, todos los loops encendidos, todos los loops apagados. El preset de la BFMiDi activa los loops directamente, sin crear ni cambiar presets en el MiniLoop.</p><p>Para encender y apagar un solo loop en LIVE, usa los comandos <em>Loop 1 On/Off</em> a <em>Loop 4 On/Off</em>. Las combinaciones necesitan el MiniLoop con firmware <strong>1.5.0</strong> o más nuevo.</p>"
       },
       "shot": "miniloop-lista"
      },
      {
       "name": {
        "pt": "CC no LIVE",
        "en": "LIVE CC",
        "es": "CC en LIVE"
       },
       "type": {
        "pt": "engrenagem",
        "en": "gear",
        "es": "engranaje"
       },
       "desc": {
        "pt": "<p>A engrenagem no fim de cada linha manda um CC naquele canal <strong>AO ENTRAR</strong> e <strong>AO SAIR</strong> do modo LIVE (valores ajustáveis). Serve para aparelhos com “modo cena” e “modo stomp” acompanharem a controladora. A lista de CC mostra os nomes do aparelho escolhido naquele canal.</p>",
        "en": "<p>The gear at the end of each row sends a CC on that channel when entering (<strong>ON ENTER</strong>) and leaving (<strong>ON EXIT</strong>) LIVE mode (adjustable values). It lets devices with a “scene mode” and a “stomp mode” follow the controller. The CC list shows the names of the device chosen on that channel.</p>",
        "es": "<p>El engranaje al final de cada fila envía un CC en ese canal <strong>AL ENTRAR</strong> y <strong>AL SALIR</strong> del modo LIVE (valores ajustables). Sirve para que los equipos con “modo escena” y “modo stomp” acompañen a la controladora. La lista de CC muestra los nombres del equipo elegido en ese canal.</p>"
       }
      },
      {
       "name": {
        "pt": "Omitir PC/CC sem nome",
        "en": "Omit unnamed PC/CC",
        "es": "Omitir PC/CC sin nombre"
       },
       "type": {
        "pt": "interruptor",
        "en": "switch",
        "es": "interruptor"
       },
       "desc": {
        "pt": "<p>Esconde dos seletores os números que o aparelho não usa: a lista fica só com o que existe. Sem aparelho escolhido em canal nenhum, fica inativo: não há nomes para mostrar.</p>",
        "en": "<p>Hides the numbers the device doesn't use from the selectors: the list keeps only what actually exists. With no device chosen on any channel, it stays inactive: there are no names to show.</p>",
        "es": "<p>Oculta de los selectores los números que el equipo no usa: la lista queda solo con lo que existe. Sin equipo elegido en ningún canal, queda inactivo: no hay nombres que mostrar.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Não achou o seu aparelho? Toque em <strong>CRIAR APARELHO</strong>, no fim do card: ele leva à aba <strong>AVANÇADO</strong>, onde fica o <strong>APARELHO PERSONALIZADO</strong>.",
       "en": "Can't find your device? Tap <strong>CREATE DEVICE</strong> at the end of the card: it takes you to the <strong>ADVANCED</strong> tab, where the <strong>CUSTOM DEVICE</strong> card is.",
       "es": "¿No encuentras tu equipo? Toca <strong>CREAR APARATO</strong>, al final de la tarjeta: te lleva a la pestaña <strong>AVANZADO</strong>, donde está el <strong>APARATO PERSONALIZADO</strong>."
      }
     ],
     "see": [
      "adv-aparelhos",
      "cfg-perfis",
      "cfg-user",
      "tela-lote"
     ],
     "group": {
      "pt": "Aparelhos e MIDI",
      "en": "Devices and MIDI",
      "es": "Aparatos y MIDI"
     },
     "nav": {
      "pt": "MODO AMIGÁVEL",
      "en": "FRIENDLY MODE",
      "es": "MODO AMIGABLE"
     }
    },
    {
     "id": "cfg-perfis",
     "title": {
      "pt": "PERFIS — um conjunto de aparelhos por banco",
      "en": "PROFILES — one set of devices per bank",
      "es": "PERFILES — un conjunto de equipos por banco"
     },
     "purpose": {
      "pt": "Usa a controladora em setups diferentes? Guarde até quatro modos amigáveis e diga qual vale em cada banco. Exemplo: A, B e C para o Kemper; D, E e F para a GP-5.",
      "en": "Do you use the controller with different rigs? Store up to four friendly modes and set which one applies in each bank. Example: A, B and C for the Kemper; D, E and F for the GP-5.",
      "es": "¿Usas la controladora en setups diferentes? Guarda hasta cuatro modos amigables y di cuál vale en cada banco. Ejemplo: A, B y C para el Kemper; D, E y F para la GP-5."
     },
     "howto": [
      {
       "pt": "Em <strong>MODO AMIGÁVEL › PERFIS</strong>, ligue <strong>USAR PERFIS</strong>.",
       "en": "In <strong>FRIENDLY MODE › PROFILES</strong>, turn on <strong>USE PROFILES</strong>.",
       "es": "En <strong>MODO AMIGABLE › PERFILES</strong>, activa <strong>USAR PERFILES</strong>."
      },
      {
       "pt": "Dê um nome a cada perfil e toque em <strong>EDITAR</strong> para escolher os aparelhos dele.",
       "en": "Give each profile a name and tap <strong>EDIT</strong> to choose its devices.",
       "es": "Ponle un nombre a cada perfil y toca <strong>EDITAR</strong> para elegir sus equipos."
      },
      {
       "pt": "Em <strong>Perfil de cada banco</strong>, toque no número do perfil embaixo da letra.",
       "en": "Under <strong>Each bank’s profile</strong>, tap the profile number below the letter.",
       "es": "En <strong>Perfil de cada banco</strong>, toca el número del perfil debajo de la letra."
      }
     ],
     "shot": "cfg-perfis",
     "fields": [
      {
       "name": {
        "pt": "O que muda no palco",
        "en": "What changes on stage",
        "es": "Lo que cambia en el escenario"
       },
       "type": {
        "pt": "comportamento",
        "en": "behavior",
        "es": "comportamiento"
       },
       "desc": {
        "pt": "<p>Entrar num banco de outro perfil troca o conjunto inteiro: nomes, canais, afinador e recursos do aparelho. Subir e descer banco pelo pé fica <strong>dentro do perfil</strong>.</p>",
        "en": "<p>Entering a bank that belongs to another profile switches the whole set: names, channels, tuner and device features. Going up and down banks by foot stays <strong>inside the profile</strong>.</p>",
        "es": "<p>Entrar en un banco de otro perfil cambia el conjunto entero: nombres, canales, afinador y funciones del equipo. Subir y bajar de banco con el pie queda <strong>dentro del perfil</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Trocar de perfil pelo pé",
        "en": "Changing profiles by foot",
        "es": "Cambiar de perfil con el pie"
       },
       "type": {
        "pt": "combo",
        "en": "combo",
        "es": "combo"
       },
       "desc": {
        "pt": "<p>Escolha <strong>CARREGAR</strong> (o nome do perfil) num par em <strong>BANCOS › COMBOS</strong>. A tela mostra o nome do perfil, e a controladora volta ao último preset que você usou nele. Chamar um preset de outro perfil, por um FAVORITO por exemplo, também troca.</p>",
        "en": "<p>Choose <strong>LOAD</strong> (the profile name) on a pair in <strong>BANKS › COMBOS</strong>. The screen shows the profile name, and the controller goes back to the last preset you used in it. Calling a preset from another profile, with a FAVORITE for example, also switches.</p>",
        "es": "<p>Elige <strong>CARGAR</strong> (el nombre del perfil) en un par de <strong>BANCOS › COMBOS</strong>. La pantalla muestra el nombre del perfil, y la controladora vuelve al último preset que usaste en él. Llamar un preset de otro perfil, por ejemplo con un FAVORITO, también cambia de perfil.</p>"
       }
      },
      {
       "name": {
        "pt": "Perfis desligados",
        "en": "Profiles off",
        "es": "Perfiles desactivados"
       },
       "type": {
        "pt": "padrão",
        "en": "default",
        "es": "predeterminado"
       },
       "desc": {
        "pt": "<p>Um modo amigável só vale para todos os bancos, como sempre foi.</p>",
        "en": "<p>A single friendly mode applies to every bank, as it always has.</p>",
        "es": "<p>Un solo modo amigable vale para todos los bancos, como siempre.</p>"
       }
      }
     ],
     "see": [
      "cfg-amigavel",
      "cfg-combos"
     ],
     "words": "setup dois pedais conjunto",
     "group": {
      "pt": "Aparelhos e MIDI",
      "en": "Devices and MIDI",
      "es": "Aparatos y MIDI"
     },
     "nav": {
      "pt": "PERFIS",
      "en": "PROFILES",
      "es": "PERFILES"
     }
    },
    {
     "id": "cfg-afinador",
     "title": {
      "pt": "AFINADOR — o afinador na tela",
      "en": "TUNER — the on-screen tuner",
      "es": "AFINADOR — el afinador en pantalla"
     },
     "purpose": {
      "pt": "Com um Kemper, a Nano Cortex ou o WillTone num canal do Modo Amigável, a controladora mostra o afinador na tela e nos anéis de LED. Esta aba decide como ele aparece.",
      "en": "With a Kemper, the Nano Cortex or WillTone on a Friendly Mode channel, the controller shows the tuner on its screen and on the LED rings. This tab decides how it looks.",
      "es": "Con un Kemper, la Nano Cortex o el WillTone en un canal del Modo Amigable, la controladora muestra el afinador en la pantalla y en los anillos de LED. Esta pestaña decide cómo aparece."
     },
     "howto": [
      {
       "pt": "Na aba <strong>AMIGÁVEL</strong>, escolha o <strong>Kemper</strong>, a <strong>NANO CORTEX</strong> ou o <strong>WILLTONE</strong> num canal.",
       "en": "On the <strong>FRIENDLY</strong> tab, choose the <strong>Kemper</strong>, the <strong>NANO CORTEX</strong> or <strong>WILLTONE</strong> on a channel.",
       "es": "En la pestaña <strong>AMIGABLE</strong>, elige el <strong>Kemper</strong>, la <strong>NANO CORTEX</strong> o el <strong>WILLTONE</strong> en un canal."
      },
      {
       "pt": "Abra a aba <strong>AFINADOR</strong> e escolha a tela, a velocidade e os LEDs.",
       "en": "Open the <strong>TUNER</strong> tab and choose the screen, the speed and the LEDs.",
       "es": "Abre la pestaña <strong>AFINADOR</strong> y elige la pantalla, la velocidad y los LEDs."
      },
      {
       "pt": "Num preset, configure um footswitch com o comando de afinador (CC 31 no Kemper e no WillTone, CC 43 na Nano Cortex). Pisar nele abre o afinador; pisar em outro footswitch fecha.",
       "en": "In a preset, set up a footswitch with the tuner command (CC 31 on the Kemper and WillTone, CC 43 on the Nano Cortex). Stepping on it opens the tuner; stepping on another footswitch closes it.",
       "es": "En un preset, configura un footswitch con el comando de afinador (CC 31 en el Kemper y en el WillTone, CC 43 en la Nano Cortex). Pisarlo abre el afinador; pisar otro footswitch lo cierra."
      }
     ],
     "shot": "cfg-afinador",
     "fields": [
      {
       "name": {
        "pt": "ABRIR SOZINHO PELO KEMPER",
        "en": "OPEN FROM THE KEMPER",
        "es": "ABRIR SOLO DESDE EL KEMPER"
       },
       "type": {
        "pt": "liga/desliga",
        "en": "on/off",
        "es": "encendido/apagado"
       },
       "desc": {
        "pt": "<p>Só com um Kemper no Modo Amigável. Ligado, a tela do afinador abre na controladora também quando você liga o afinador no próprio Kemper, e fecha quando ele é desligado lá. Pisar em qualquer footswitch também fecha. Controladora sem esta opção no firmware mostra o interruptor apagado, pedindo para atualizar.</p>",
        "en": "<p>Only with a Kemper in Friendly Mode. When on, the tuner screen also opens on the controller when you turn the tuner on in the Kemper itself, and closes when it is turned off there. Stepping on any footswitch also closes it. A controller whose firmware lacks this option shows the switch greyed out, asking for an update.</p>",
        "es": "<p>Solo con un Kemper en el Modo Amigable. Encendido, la pantalla del afinador también se abre en la controladora cuando enciendes el afinador en el propio Kemper, y se cierra cuando se apaga allí. Pisar cualquier footswitch también la cierra. Una controladora sin esta opción en el firmware muestra el interruptor apagado, pidiendo actualizar.</p>"
       }
      },
      {
       "name": {
        "pt": "TELA DO AFINADOR",
        "en": "TUNER SCREEN",
        "es": "PANTALLA DEL AFINADOR"
       },
       "type": {
        "pt": "estilo",
        "en": "style",
        "es": "estilo"
       },
       "desc": {
        "pt": "<p><strong>ARCO</strong>, <strong>BARRA</strong> ou <strong>LEDS</strong>: o desenho do afinador na tela da controladora.</p>",
        "en": "<p><strong>ARC</strong>, <strong>BAR</strong> or <strong>LEDS</strong>: how the tuner is drawn on the controller's screen.</p>",
        "es": "<p><strong>ARCO</strong>, <strong>BARRA</strong> o <strong>LEDS</strong>: el dibujo del afinador en la pantalla de la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "AQUISIÇÃO DE DADOS",
        "en": "DATA ACQUISITION",
        "es": "ADQUISICIÓN DE DATOS"
       },
       "type": {
        "pt": "velocidade",
        "en": "speed",
        "es": "velocidad"
       },
       "desc": {
        "pt": "<p>Quão rápido o ponteiro acompanha a leitura, de <strong>Suave</strong> (mais calmo) a <strong>Rápido</strong> (segue tudo).</p>",
        "en": "<p>How fast the needle follows the reading, from <strong>Smooth</strong> (calmer) to <strong>Fast</strong> (follows everything).</p>",
        "es": "<p>Qué tan rápido la aguja sigue la lectura, de <strong>Suave</strong> (más calma) a <strong>Rápido</strong> (sigue todo).</p>"
       }
      },
      {
       "name": {
        "pt": "INDICADOR DE LEDS",
        "en": "LED INDICATOR",
        "es": "INDICADOR DE LEDS"
       },
       "type": {
        "pt": "anéis",
        "en": "rings",
        "es": "anillos"
       },
       "desc": {
        "pt": "<p>Acende os anéis enquanto o afinador está na tela. <strong>ALCANCE DO INDICADOR</strong>: <strong>TODOS OS LEDS</strong> ou só o <strong>FS DO AFINADOR</strong> (o footswitch que abriu o afinador). <strong>CORES DO INDICADOR</strong>: uma cor para <strong>AFINADO</strong>, <strong>PERTO</strong> e <strong>LONGE</strong>.</p>",
        "en": "<p>Lights the rings while the tuner is on screen. <strong>INDICATOR SCOPE</strong>: <strong>ALL LEDS</strong> or only the <strong>TUNER FS</strong> (the footswitch that opened the tuner). <strong>INDICATOR COLORS</strong>: one color for <strong>IN TUNE</strong>, <strong>CLOSE</strong> and <strong>FAR</strong>.</p>",
        "es": "<p>Enciende los anillos mientras el afinador está en pantalla. <strong>ALCANCE DEL INDICADOR</strong>: <strong>TODOS LOS LEDS</strong> o solo el <strong>FS DEL AFINADOR</strong> (el footswitch que abrió el afinador). <strong>COLORES DEL INDICADOR</strong>: un color para <strong>AFINADO</strong>, <strong>CERCA</strong> y <strong>LEJOS</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Sem aparelho com afinador",
        "en": "No device with a tuner",
        "es": "Sin equipo con afinador"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Sem nenhum desses aparelhos no Modo Amigável, a aba mostra <strong>AFINADOR · SEM APARELHO</strong> e o botão <strong>ESCOLHER APARELHO</strong>, que volta para a primeira aba.</p>",
        "en": "<p>With none of these devices in Friendly Mode, the tab shows <strong>TUNER · NO DEVICE</strong> and the <strong>PICK A DEVICE</strong> button, which goes back to the first tab.</p>",
        "es": "<p>Sin ninguno de esos equipos en el Modo Amigable, la pestaña muestra <strong>AFINADOR · SIN APARATO</strong> y el botón <strong>ELEGIR APARATO</strong>, que vuelve a la primera pestaña.</p>"
       }
      },
      {
       "name": {
        "pt": "WillTone",
        "en": "WillTone",
        "es": "WillTone"
       },
       "type": {
        "pt": "app de afinação",
        "en": "tuner app",
        "es": "app de afinación"
       },
       "desc": {
        "pt": "<p>O <strong>WillTone</strong> é um app para Mac, iPad e iPhone. Ligado na porta USB DEVICE da controladora e escolhido num canal do Modo Amigável, o afinador dele aparece na tela da BFMiDi, inclusive quando você o abre pelo app.</p>",
        "en": "<p><strong>WillTone</strong> is an app for Mac, iPad and iPhone. When it's connected to the controller's USB DEVICE port and chosen on a Friendly Mode channel, its tuner appears on the BFMiDi screen, even when you open it from the app.</p>",
        "es": "<p><strong>WillTone</strong> es una app para Mac, iPad y iPhone. Conectada al puerto USB DEVICE de la controladora y elegida en un canal del Modo Amigable, su afinador aparece en la pantalla de la BFMiDi, incluso cuando lo abres desde la app.</p>"
       }
      }
     ],
     "group": {
      "pt": "Aparelhos e MIDI",
      "en": "Devices and MIDI",
      "es": "Aparatos y MIDI"
     },
     "nav": {
      "pt": "AFINADOR",
      "en": "TUNER",
      "es": "AFINADOR"
     }
    },
    {
     "id": "cfg-kemper",
     "title": {
      "pt": "AVANÇADO — Kemper, Nano Cortex e Ampero",
      "en": "ADVANCED — Kemper, Nano Cortex and Ampero",
      "es": "AVANZADO — Kemper, Nano Cortex y Ampero"
     },
     "purpose": {
      "pt": "Com um desses aparelhos no Modo Amigável, a aba AVANÇADO ganha um card com recursos que só existem para ele, logo acima do aparelho personalizado.",
      "en": "With one of these devices in Friendly Mode, the ADVANCED tab gets a card with features that only exist for it, right above the custom device.",
      "es": "Con uno de esos equipos en el Modo Amigable, la pestaña AVANZADO recibe una tarjeta con funciones que solo existen para él, justo encima del aparato personalizado."
     },
     "shot": "cfg-kemper",
     "fields": [
      {
       "name": {
        "pt": "EDITAR RIG e NÍVEL DO PLAYER",
        "en": "EDIT RIG and PLAYER LEVEL",
        "es": "EDITAR RIG y NIVEL DEL PLAYER"
       },
       "type": {
        "pt": "Kemper",
        "en": "Kemper",
        "es": "Kemper"
       },
       "desc": {
        "pt": "<p>Abre o editor do rig que está tocando (veja <a href=\"#editores/ed-kemper\">EDITAR RIG</a>). No Player, o nível (I, II ou III) decide quais módulos o editor mostra; o Stage não tem níveis.</p>",
        "en": "<p>Opens the editor for the rig that's playing (see <a href=\"#editores/ed-kemper\">EDIT RIG</a>). On the Player, the level (I, II or III) decides which modules the editor shows; the Stage has no levels.</p>",
        "es": "<p>Abre el editor del rig que está sonando (mira <a href=\"#editores/ed-kemper\">EDITAR RIG</a>). En el Player, el nivel (I, II o III) decide qué módulos muestra el editor; el Stage no tiene niveles.</p>"
       }
      },
      {
       "name": {
        "pt": "GET NAMES",
        "en": "GET NAMES",
        "es": "GET NAMES"
       },
       "type": {
        "pt": "nome na tela",
        "en": "on-screen name",
        "es": "nombre en pantalla"
       },
       "desc": {
        "pt": "<p>Mostra na tela da controladora o nome do rig do Kemper, ou do preset da Nano Cortex ou da Ampero II Stomp, em vez do nome do preset da BFMiDi. Na Nano, o Cortex Cloud precisa estar desconectado.</p>",
        "en": "<p>Shows the Kemper rig name, or the Nano Cortex or Ampero II Stomp preset name, on the controller's screen instead of the BFMiDi preset name. On the Nano, Cortex Cloud must be disconnected.</p>",
        "es": "<p>Muestra en la pantalla de la controladora el nombre del rig del Kemper, o del preset de la Nano Cortex o de la Ampero II Stomp, en lugar del nombre del preset de la BFMiDi. En la Nano, Cortex Cloud tiene que estar desconectado.</p>"
       }
      },
      {
       "name": {
        "pt": "SEGUIR O KEMPER",
        "en": "FOLLOW THE KEMPER",
        "es": "SEGUIR EL KEMPER"
       },
       "type": {
        "pt": "Kemper",
        "en": "Kemper",
        "es": "Kemper"
       },
       "desc": {
        "pt": "<p>Quando você troca o rig no próprio Kemper, a controladora pula para o preset que casa.</p>",
        "en": "<p>When you change the rig on the Kemper itself, the controller jumps to the matching preset.</p>",
        "es": "<p>Cuando cambias el rig en el propio Kemper, la controladora salta al preset que coincide.</p>"
       }
      },
      {
       "name": {
        "pt": "SEGUIR A NANO CORTEX",
        "en": "FOLLOW THE NANO CORTEX",
        "es": "SEGUIR LA NANO CORTEX"
       },
       "type": {
        "pt": "Nano Cortex",
        "en": "Nano Cortex",
        "es": "Nano Cortex"
       },
       "desc": {
        "pt": "<p>Quando você troca de preset no pé da Nano Cortex (no USB Host), a controladora vai para o preset cujo PC chama aquele preset da Nano. O Cortex Cloud precisa estar desconectado.</p>",
        "en": "<p>When you change presets on the Nano Cortex's footswitches (on the USB Host), the controller goes to the preset whose PC calls that Nano preset. Cortex Cloud must be disconnected.</p>",
        "es": "<p>Cuando cambias de preset en el pie de la Nano Cortex (en el USB Host), la controladora va al preset cuyo PC llama ese preset de la Nano. Cortex Cloud tiene que estar desconectado.</p>"
       }
      },
      {
       "name": {
        "pt": "SEGUIR A AMPERO",
        "en": "FOLLOW THE AMPERO",
        "es": "SEGUIR LA AMPERO"
       },
       "type": {
        "pt": "Ampero II Stomp",
        "en": "Ampero II Stomp",
        "es": "Ampero II Stomp"
       },
       "desc": {
        "pt": "<p>Trocou de preset no pé da Ampero (no USB Host)? A controladora vai para o preset cujo PC chama aquele número.</p>",
        "en": "<p>Changed presets on the Ampero's footswitches (on the USB Host)? The controller goes to the preset whose PC calls that number.</p>",
        "es": "<p>¿Cambiaste de preset en el pie de la Ampero (en el USB Host)? La controladora va al preset cuyo PC llama a ese número.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "O afinador desses aparelhos (tela, velocidade e LEDs) se ajusta na aba <strong>AFINADOR</strong>.",
       "en": "These devices' tuner (screen, speed and LEDs) is set up on the <strong>TUNER</strong> tab.",
       "es": "El afinador de estos equipos (pantalla, velocidad y LEDs) se ajusta en la pestaña <strong>AFINADOR</strong>."
      }
     ],
     "group": {
      "pt": "Aparelhos e MIDI",
      "en": "Devices and MIDI",
      "es": "Aparatos y MIDI"
     },
     "nav": {
      "pt": "AVANÇADO",
      "en": "ADVANCED",
      "es": "AVANZADO"
     }
    },
    {
     "id": "cfg-user",
     "title": {
      "pt": "Aparelho personalizado (USER 1, 2 e 3)",
      "en": "Custom device (USER 1, 2 and 3)",
      "es": "Aparato personalizado (USER 1, 2 y 3)"
     },
     "purpose": {
      "pt": "Para equipamento fora da lista: dê um nome ao aparelho e aos comandos e presets dele, e o editor passa a usar esses nomes.",
      "en": "For gear that isn't on the list: give a name to the device, its commands and its presets, and the editor starts using those names.",
      "es": "Para equipos que no están en la lista: ponle nombre al equipo, a sus comandos y a sus presets, y el editor pasa a usar esos nombres."
     },
     "howto": [
      {
       "pt": "Em <strong>MODO AMIGÁVEL › AVANÇADO</strong> (ou pelo botão <strong>CRIAR APARELHO</strong> da primeira aba), no card <strong>APARELHO PERSONALIZADO</strong>, escolha <strong>USER 1</strong>, <strong>2</strong> ou <strong>3</strong>. Passo <strong>1</strong>: escreva o <strong>NOME DO APARELHO</strong>.",
       "en": "In <strong>FRIENDLY MODE › ADVANCED</strong> (or through the <strong>CREATE DEVICE</strong> button on the first tab), on the <strong>CUSTOM DEVICE</strong> card, choose <strong>USER 1</strong>, <strong>2</strong> or <strong>3</strong>. Step <strong>1</strong>: type the <strong>DEVICE NAME</strong>.",
       "es": "En <strong>MODO AMIGABLE › AVANZADO</strong> (o con el botón <strong>CREAR APARATO</strong> de la primera pestaña), en la tarjeta <strong>APARATO PERSONALIZADO</strong>, elige <strong>USER 1</strong>, <strong>2</strong> o <strong>3</strong>. Paso <strong>1</strong>: escribe el <strong>NOMBRE DEL APARATO</strong>."
      },
      {
       "pt": "Passo <strong>2 Nomes dos comandos</strong>: na aba <strong>COMANDOS (CC)</strong>, toque em <strong>+ ADICIONAR</strong> e diga o número e o que ele faz. Faça o mesmo em <strong>PRESETS (PC)</strong>.",
       "en": "Step <strong>2 Command names</strong>: on the <strong>COMMANDS (CC)</strong> tab, tap <strong>+ ADD</strong> and enter the number and what it does. Do the same in <strong>PRESETS (PC)</strong>.",
       "es": "Paso <strong>2 Nombres de los comandos</strong>: en la pestaña <strong>COMANDOS (CC)</strong>, toca <strong>+ AÑADIR</strong> e indica el número y lo que hace. Haz lo mismo en <strong>PRESETS (PC)</strong>."
      },
      {
       "pt": "Passo <strong>3 Usar num canal</strong>: o card mostra em qual canal do Modo Amigável o aparelho está. Se ainda não está em nenhum, toque em <strong>ESCOLHER O CANAL</strong> — sem canal, os nomes não aparecem.",
       "en": "Step <strong>3 Use on a channel</strong>: the card shows which Friendly Mode channel the device is on. If it isn’t on any yet, tap <strong>PICK THE CHANNEL</strong> — without a channel, the names don’t show up.",
       "es": "Paso <strong>3 Usar en un canal</strong>: la tarjeta muestra en qué canal del Modo Amigable está el equipo. Si todavía no está en ninguno, toca <strong>ELEGIR EL CANAL</strong> — sin canal, los nombres no aparecen."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Limites",
        "en": "Limits",
        "es": "Límites"
       },
       "type": {
        "pt": "detalhe",
        "en": "detail",
        "es": "detalle"
       },
       "desc": {
        "pt": "<p>Nome do aparelho até 24 caracteres; até 128 nomes por lista (um para cada número, de 0 a 127), de até 20 caracteres. Letras acentuadas contam como duas. Número repetido não é aceito. Com o firmware antigo da controladora, o limite é de 32 nomes por lista.</p>",
        "en": "<p>Device name up to 24 characters; up to 128 names per list (one for each number, 0 to 127), up to 20 characters each. Accented letters count as two. Duplicate numbers aren't accepted. With older controller firmware, the limit is 32 names per list.</p>",
        "es": "<p>Nombre del equipo de hasta 24 caracteres; hasta 128 nombres por lista (uno para cada número, de 0 a 127), de hasta 20 caracteres cada uno. Las letras con tilde cuentan como dos. No se aceptan números repetidos. Con el firmware antiguo de la controladora, el límite es de 32 nombres por lista.</p>"
       }
      },
      {
       "name": {
        "pt": "Onde fica guardado",
        "en": "Where it's stored",
        "es": "Dónde se guarda"
       },
       "type": {
        "pt": "memória",
        "en": "memory",
        "es": "memoria"
       },
       "desc": {
        "pt": "<p>Na memória da controladora, salvo pelo botão de salvar (ou pelo salvamento automático). Vai junto no backup completo quando você inclui as configurações globais.</p>",
        "en": "<p>In the controller's memory, saved with the save button (or by auto save). It's included in the full backup when you include the global settings.</p>",
        "es": "<p>En la memoria de la controladora, guardado con el botón de guardar (o por el guardado automático). Va incluido en el backup completo cuando incluyes la configuración global.</p>"
       }
      }
     ],
     "shot": "cfg-user",
     "group": {
      "pt": "Aparelhos e MIDI",
      "en": "Devices and MIDI",
      "es": "Aparatos y MIDI"
     },
     "nav": {
      "pt": "Aparelho personalizado",
      "en": "Custom device",
      "es": "Aparato personalizado"
     }
    },
    {
     "id": "cfg-footswitches",
     "title": {
      "pt": "FOOTSWITCHES — modo de operação e FS GLOBAL",
      "en": "FOOTSWITCHES — operating mode and GLOBAL FS",
      "es": "FOOTSWITCHES — modo de operación y FS GLOBAL"
     },
     "purpose": {
      "pt": "Os controles que não pertencem a preset nenhum: como os pés se dividem entre PRESET e LIVE, e o <strong>FS GLOBAL</strong>, um footswitch que faz a mesma coisa em qualquer lugar.",
      "en": "The controls that don't belong to any preset: how your feet are split between PRESET and LIVE, and the <strong>GLOBAL FS</strong>, a footswitch that does the same thing everywhere.",
      "es": "Los controles que no pertenecen a ningún preset: cómo se reparten los pies entre PRESET y LIVE, y el <strong>FS GLOBAL</strong>, un footswitch que hace lo mismo en cualquier lugar."
     },
     "shot": "cfg-footswitches",
     "fields": [
      {
       "name": {
        "pt": "MODO DE OPERAÇÃO",
        "en": "OPERATING MODE",
        "es": "MODO DE OPERACIÓN"
       },
       "type": {
        "pt": "aba OPERAÇÃO",
        "en": "OPERATION tab",
        "es": "pestaña OPERACIÓN"
       },
       "desc": {
        "pt": "<p><strong>PRESET–LIVE</strong> é o padrão: no modo PRESET os pés escolhem presets; no LIVE, controlam funções. No <strong>HÍBRIDO</strong> a controladora divide os footswitches: uma parte sempre chama presets e a outra sempre controla efeitos, sem trocar de modo.</p>",
        "en": "<p><strong>PRESET–LIVE</strong> is the default: in PRESET mode your feet pick presets; in LIVE, they control functions. In <strong>HYBRID</strong> the controller splits the footswitches: some always call presets and the rest always control effects, with no mode switching.</p>",
        "es": "<p><strong>PRESET–LIVE</strong> es el predeterminado: en el modo PRESET los pies eligen presets; en LIVE, controlan funciones. En <strong>HÍBRIDO</strong> la controladora divide los footswitches: una parte siempre llama presets y la otra siempre controla efectos, sin cambiar de modo.</p>"
       }
      },
      {
       "name": {
        "pt": "BOTÃO LIVE",
        "en": "LIVE BUTTON",
        "es": "BOTÓN LIVE"
       },
       "type": {
        "pt": "aba FS GLOBAL",
        "en": "GLOBAL FS tab",
        "es": "pestaña FS GLOBAL"
       },
       "desc": {
        "pt": "<p>Nas placas com botão LIVE dedicado, <strong>Usar como FS GLOBAL 2</strong> aposenta a função de LIVE desse botão e o transforma num segundo FS GLOBAL.</p>",
        "en": "<p>On boards with a dedicated LIVE button, <strong>Use as GLOBAL FS 2</strong> retires that button's LIVE function and turns it into a second GLOBAL FS.</p>",
        "es": "<p>En las placas con botón LIVE dedicado, <strong>Usar como FS GLOBAL 2</strong> retira la función de LIVE de ese botón y lo convierte en un segundo FS GLOBAL.</p>"
       }
      },
      {
       "name": {
        "pt": "FS6 = FS GLOBAL",
        "en": "FS6 = GLOBAL FS",
        "es": "FS6 = FS GLOBAL"
       },
       "type": {
        "pt": "aba FS GLOBAL",
        "en": "GLOBAL FS tab",
        "es": "pestaña FS GLOBAL"
       },
       "desc": {
        "pt": "<p>Nas placas NANO e 6SW+ (que não têm FS GLOBAL dedicado) e na BFMIDI-2 6S, transforma o FS6 num FS GLOBAL. Ele deixa de chamar o preset 6 e sai também da chamada de presets e dos combos. Reinicia a controladora ao salvar. Na tela, o FS GLOBAL aparece no lugar do FS6.</p>",
        "en": "<p>On the NANO and 6SW+ boards (which have no dedicated GLOBAL FS) and on the BFMIDI-2 6S, turns FS6 into a GLOBAL FS. It stops calling preset 6 and is also removed from preset call and from the combos. The controller restarts when you save. On the screen, the GLOBAL FS appears in place of FS6.</p>",
        "es": "<p>En las placas NANO y 6SW+ (que no tienen FS GLOBAL dedicado) y en la BFMIDI-2 6S, convierte el FS6 en un FS GLOBAL. Deja de llamar al preset 6 y también sale de la llamada de presets y de los combos. Reinicia la controladora al guardar. En la pantalla, el FS GLOBAL aparece en el lugar del FS6.</p>"
       }
      },
      {
       "name": {
        "pt": "FS GLOBAL",
        "en": "GLOBAL FS",
        "es": "FS GLOBAL"
       },
       "type": {
        "pt": "aba FS GLOBAL",
        "en": "GLOBAL FS tab",
        "es": "pestaña FS GLOBAL"
       },
       "desc": {
        "pt": "<p>Um footswitch que vale em qualquer banco, preset ou modo, com os modos dos footswitches do preset, menos STEPS e CONTROL. O uso clássico é o tap tempo geral, o afinador ou um mute.</p><p><strong>VOLTAR AO INÍCIO AO TROCAR DE PRESET</strong> devolve o LED e a tela ao estado inicial a cada troca, sem mandar MIDI.</p><p>No <strong>SINGLE</strong> ele tem os três gestos — CLICK, LONG CLICK e RECLICK —, cada um com os seus comandos e a sua cor do anel.</p>",
        "en": "<p>A footswitch that works in any bank, preset or mode, with the same modes as the preset footswitches, except STEPS and CONTROL. The classic use is a global tap tempo, the tuner or a mute.</p><p><strong>RETURN TO START ON PRESET CHANGE</strong> returns the LED and the screen to their initial state on every change, without sending MIDI.</p><p>In <strong>SINGLE</strong> it has all three gestures — CLICK, LONG CLICK and RECLICK —, each with its own commands and ring color.</p>",
        "es": "<p>Un footswitch que vale en cualquier banco, preset o modo, con los modos de los footswitches del preset, menos STEPS y CONTROL. El uso clásico es el tap tempo general, el afinador o un mute.</p><p><strong>VOLVER AL INICIO AL CAMBIAR DE PRESET</strong> devuelve el LED y la pantalla al estado inicial en cada cambio, sin enviar MIDI.</p><p>En <strong>SINGLE</strong> tiene los tres gestos — CLICK, LONG CLICK y RECLICK —, cada uno con sus comandos y su color del anillo.</p>"
       }
      }
     ],
     "notes": [],
     "group": {
      "pt": "Footswitches e expressão",
      "en": "Footswitches and expression",
      "es": "Footswitches y expresión"
     },
     "nav": {
      "pt": "FS GLOBAL e operação",
      "en": "GLOBAL FS and operation",
      "es": "FS GLOBAL y operación"
     }
    },
    {
     "id": "cfg-externos",
     "title": {
      "pt": "EXTERNOS — dois footswitches a mais",
      "en": "EXTERNAL — two more footswitches",
      "es": "EXTERNOS — dos footswitches más"
     },
     "purpose": {
      "pt": "Um pedal duplo ligado na entrada 2SW ganha duas funções que valem em qualquer preset. É também a aba do pedal de expressão.",
      "en": "A dual footswitch pedal plugged into the 2SW input gets two functions that work in any preset. This is also the expression pedal's tab.",
      "es": "Un pedal doble conectado en la entrada 2SW gana dos funciones que valen en cualquier preset. Es también la pestaña del pedal de expresión."
     },
     "howto": [],
     "shot": "cfg-externos",
     "fields": [
      {
       "name": {
        "pt": "EXTERNAL FS1 e FS2",
        "en": "EXTERNAL FS1 and FS2",
        "es": "EXTERNAL FS1 y FS2"
       },
       "type": {
        "pt": "um card para cada",
        "en": "one card for each",
        "es": "una tarjeta para cada uno"
       },
       "desc": {
        "pt": "<p>Os dois footswitches externos, sem LED, com os modos do FS GLOBAL e também o CONTROL. No <strong>SINGLE</strong> eles têm CLICK, LONG CLICK e RECLICK.</p>",
        "en": "<p>The two external footswitches, with no LED, have the GLOBAL FS modes plus CONTROL. In <strong>SINGLE</strong> they have CLICK, LONG CLICK and RECLICK.</p>",
        "es": "<p>Los dos footswitches externos, sin LED, con los modos del FS GLOBAL y también CONTROL. En <strong>SINGLE</strong> tienen CLICK, LONG CLICK y RECLICK.</p>"
       }
      },
      {
       "name": {
        "pt": "Indicador na tela",
        "en": "On-screen indicator",
        "es": "Indicador en la pantalla"
       },
       "type": {
        "pt": "opcional",
        "en": "optional",
        "es": "opcional"
       },
       "desc": {
        "pt": "<p>Cada um pode ter um quadradinho na tela da controladora, com sigla, cores e posição. Em cada preset dá para esconder os dois, no CONFIGURAR DISPLAY.</p>",
        "en": "<p>Each one can have a small box on the controller's screen, with its own label, colors and position. In each preset you can hide both, in CONFIGURE DISPLAY.</p>",
        "es": "<p>Cada uno puede tener un cuadrito en la pantalla de la controladora, con sigla, colores y posición. En cada preset puedes ocultar los dos, en CONFIGURAR PANTALLA.</p>"
       }
      },
      {
       "name": {
        "pt": "Navegar com eles",
        "en": "Navigating with them",
        "es": "Navegar con ellos"
       },
       "type": {
        "pt": "usos comuns",
        "en": "common uses",
        "es": "usos comunes"
       },
       "desc": {
        "pt": "<p>PC + e PC − com o modo <strong>INCREMENTO</strong> (DIVIDIR e BANCOS ligados), subir e descer banco, ou os dois comandos que só eles têm: subir e descer banco <strong>em prévia</strong>, sem trocar o som.</p>",
        "en": "<p>PC + and PC − with the <strong>INCREMENTO</strong> mode (SHARE and BANKS on), bank up and down, or the two commands that only they have: bank up and down <strong>in preview</strong>, without changing the sound.</p>",
        "es": "<p>PC + y PC − con el modo <strong>INCREMENTO</strong> (DIVIDIR y BANCOS activados), subir y bajar de banco, o los dos comandos que solo ellos tienen: subir y bajar de banco <strong>en vista previa</strong>, sin cambiar el sonido.</p>"
       }
      },
      {
       "name": {
        "pt": "Voltar ao início",
        "en": "Return to start",
        "es": "Volver al inicio"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p><strong>VOLTAR AO INÍCIO AO TROCAR DE PRESET</strong> zera o indicador a cada troca, sem mandar MIDI.</p>",
        "en": "<p><strong>RETURN TO START ON PRESET CHANGE</strong> resets the indicator on every change, without sending MIDI.</p>",
        "es": "<p><strong>VOLVER AL INICIO AL CAMBIAR DE PRESET</strong> reinicia el indicador en cada cambio, sin enviar MIDI.</p>"
       }
      }
     ],
     "see": [
      "sw-increment",
      "cfg-exp",
      "conexoes-fisicas"
     ],
     "words": "2sw ext sw pedal duplo",
     "notes": [
      {
       "pt": "Os cards que dependem de hardware (botão LIVE, expressão, footswitches externos) só aparecem nos modelos que têm essas entradas; numa placa sem elas, a aba EXTERNOS explica isso.",
       "en": "The cards that depend on hardware (LIVE button, expression, external footswitches) only show up on models that have those inputs; on a board without them, the EXTERNAL tab says so.",
       "es": "Las tarjetas que dependen del hardware (botón LIVE, expresión, footswitches externos) solo aparecen en los modelos que tienen esas entradas; en una placa sin ellas, la pestaña EXTERNOS lo explica."
      }
     ],
     "group": {
      "pt": "Footswitches e expressão",
      "en": "Footswitches and expression",
      "es": "Footswitches y expresión"
     },
     "nav": {
      "pt": "EXTERNOS",
      "en": "EXTERNAL",
      "es": "EXTERNOS"
     }
    },
    {
     "id": "cfg-exp",
     "title": {
      "pt": "Expressão externa",
      "en": "External expression",
      "es": "Expresión externa"
     },
     "purpose": {
      "pt": "O pedal de expressão em passos: ligar, escolher para onde ele manda, calibrar e, se quiser, ajustar a resposta e o repouso.",
      "en": "The expression pedal in steps: turn it on, choose where it sends, calibrate it and, if you want, adjust the response and the rest position.",
      "es": "El pedal de expresión paso a paso: encenderlo, elegir adónde envía, calibrarlo y, si quieres, ajustar la respuesta y el reposo."
     },
     "howto": [
      {
       "pt": "Em <strong>FOOTSWITCHES › EXTERNOS</strong>, toque em <strong>EDITAR</strong> no card <strong>EXPRESSÃO EXTERNA</strong>. Fechado, o card já diz numa frase para onde o pedal manda e mostra o valor ao vivo.",
       "en": "In <strong>FOOTSWITCHES › EXTERNAL</strong>, tap <strong>EDIT</strong> on the <strong>EXTERNAL EXPRESSION</strong> card. When closed, the card already says in one sentence where the pedal sends and shows the live value.",
       "es": "En <strong>FOOTSWITCHES › EXTERNOS</strong>, toca <strong>EDITAR</strong> en la tarjeta <strong>EXPRESIÓN EXTERNA</strong>. Cerrada, la tarjeta ya dice en una frase adónde envía el pedal y muestra el valor en vivo."
      },
      {
       "pt": "Passo <strong>1 Ligar</strong>: ligue o pedal e salve. Só depois de salvar a BFMiDi começa a ler.",
       "en": "Step <strong>1 Turn on</strong>: turn the pedal on and save. The BFMiDi only starts reading it after you save.",
       "es": "Paso <strong>1 Encender</strong>: enciende el pedal y guarda. Solo después de guardar la BFMiDi empieza a leerlo."
      },
      {
       "pt": "Passo <strong>2 Para onde vai</strong>: escolha o parâmetro (volume, wah, mix do delay…). Com mais de um aparelho, escolha antes o aparelho (o canal).",
       "en": "Step <strong>2 Where it goes</strong>: choose the parameter (volume, wah, delay mix…). With more than one device, choose the device (the channel) first.",
       "es": "Paso <strong>2 Adónde va</strong>: elige el parámetro (volumen, wah, mix del delay…). Con más de un equipo, elige antes el equipo (el canal)."
      },
      {
       "pt": "Passo <strong>3 Calibração</strong>: recolha o pedal e toque em <strong>GRAVAR CALCANHAR</strong>; pise até o fim e toque em <strong>GRAVAR PONTA</strong>.",
       "en": "Step <strong>3 Calibration</strong>: pull the pedal back and tap <strong>SAVE HEEL</strong>; press it all the way down and tap <strong>SAVE TOE</strong>.",
       "es": "Paso <strong>3 Calibración</strong>: recoge el pedal y toca <strong>GRABAR TALÓN</strong>; pisa hasta el fondo y toca <strong>GRABAR PUNTA</strong>."
      }
     ],
     "shot": "cfg-exp",
     "fields": [
      {
       "name": {
        "pt": "Os avisos do card",
        "en": "The card’s notices",
        "es": "Los avisos de la tarjeta"
       },
       "type": {
        "pt": "estado",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p>O card diz o que falta, sempre à vista: <strong>SALVE PARA LER</strong> (ligou e ainda não salvou), <strong>SEM LEITURA</strong> (a BFMiDi não está lendo o pedal: confira o cabo na entrada EXP) e, antes de calibrar, até onde o seu pedal vai de verdade — por exemplo “Seu pedal vai de 6 a 120” —, para você saber que vale a pena calibrar.</p>",
        "en": "<p>The card tells you what’s missing, always in view: <strong>SAVE TO READ</strong> (you turned it on and haven’t saved yet), <strong>NO READING</strong> (the BFMiDi isn’t reading the pedal: check the cable in the EXP input) and, before calibration, how far your pedal really goes — for example “Your pedal goes from 6 to 120” — so you know it’s worth calibrating.</p>",
        "es": "<p>La tarjeta dice lo que falta, siempre a la vista: <strong>GUARDA PARA LEER</strong> (lo encendiste y aún no guardaste), <strong>SIN LECTURA</strong> (la BFMiDi no está leyendo el pedal: revisa el cable en la entrada EXP) y, antes de calibrar, hasta dónde llega tu pedal de verdad — por ejemplo “Tu pedal va de 6 a 120” —, para que sepas que vale la pena calibrar.</p>"
       }
      },
      {
       "name": {
        "pt": "O canal do pedal",
        "en": "The pedal's channel",
        "es": "El canal del pedal"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Quando você usa um canal só (veja o MODO AMIGÁVEL), o campo do aparelho não aparece: o pedal manda nesse canal, e o card diz <strong>Vai para: …</strong> com o nome do aparelho. Se o pedal estiver gravado em outro canal, o campo volta e o card avisa no topo, mesmo fechado, com <strong>USAR O CANAL n</strong> (traz o pedal para o seu canal) e <strong>ADICIONAR O CANAL n</strong> (passa a usar os dois). O editor nunca troca esse canal sozinho.</p>",
        "en": "<p>When you use a single channel (see FRIENDLY MODE), the device field doesn't show: the pedal sends on that channel, and the card says <strong>Goes to: …</strong> with the device's name. If the pedal is saved on another channel, the field comes back and the card warns at the top, even when closed, with <strong>USE CHANNEL n</strong> (brings the pedal to your channel) and <strong>ADD CHANNEL n</strong> (you start using both). The editor never changes this channel on its own.</p>",
        "es": "<p>Cuando usas un solo canal (mira el MODO AMIGABLE), el campo del equipo no aparece: el pedal envía en ese canal, y la tarjeta dice <strong>Va a: …</strong> con el nombre del equipo. Si el pedal está grabado en otro canal, el campo vuelve y la tarjeta avisa arriba, incluso cerrada, con <strong>USAR EL CANAL n</strong> (trae el pedal a tu canal) y <strong>AGREGAR EL CANAL n</strong> (pasas a usar los dos). El editor nunca cambia este canal solo.</p>"
       }
      },
      {
       "name": {
        "pt": "Passo 4: resposta do pedal",
        "en": "Step 4: pedal response",
        "es": "Paso 4: respuesta del pedal"
       },
       "type": {
        "pt": "curva",
        "en": "curve",
        "es": "curva"
       },
       "desc": {
        "pt": "<p>Como o valor anda ao longo do curso. <strong>LIN</strong> anda igual do começo ao fim, <strong>EXP</strong> começa devagar e acelera, <strong>LOG</strong> sobe rápido e assenta, e <strong>CUSTOM</strong> deixa você desenhar a curva com cinco pontos. O gráfico mostra ao vivo onde o seu pé está.</p>",
        "en": "<p>How the value moves along the pedal's travel. <strong>LIN</strong> moves evenly from start to end, <strong>EXP</strong> starts slowly and speeds up, <strong>LOG</strong> rises fast and settles, and <strong>CUSTOM</strong> lets you draw the curve with five points. The graph shows live where your foot is.</p>",
        "es": "<p>Cómo avanza el valor a lo largo del recorrido. <strong>LIN</strong> avanza igual de principio a fin, <strong>EXP</strong> empieza lento y acelera, <strong>LOG</strong> sube rápido y se asienta, y <strong>CUSTOM</strong> te deja dibujar la curva con cinco puntos. El gráfico muestra en vivo dónde está tu pie.</p>"
       }
      },
      {
       "name": {
        "pt": "Passo 5: repouso no calcanhar",
        "en": "Step 5: rest at the heel",
        "es": "Paso 5: reposo en el talón"
       },
       "type": {
        "pt": "liga e desliga sozinho",
        "en": "turns on and off by itself",
        "es": "enciende y apaga solo"
       },
       "desc": {
        "pt": "<p>Para um wah que liga quando você pisa: parado no calcanhar pelo tempo escolhido, o pedal manda um CC de desligar; ao mexer, manda o de ligar e depois o CC normal. Você escolhe o canal, o CC, os dois valores e o tempo.</p>",
        "en": "<p>For a wah that turns on when you step on it: resting at the heel for the chosen time, the pedal sends an off CC; when you move it, it sends the on CC and then the normal CC. You choose the channel, the CC, the two values and the time.</p>",
        "es": "<p>Para un wah que se enciende cuando pisas: quieto en el talón durante el tiempo elegido, el pedal envía un CC de apagar; al moverlo, envía el de encender y después el CC normal. Tú eliges el canal, el CC, los dos valores y el tiempo.</p>"
       }
      },
      {
       "name": {
        "pt": "Ajuste fino",
        "en": "Fine tuning",
        "es": "Ajuste fino"
       },
       "type": {
        "pt": "recolhido",
        "en": "folded",
        "es": "plegado"
       },
       "desc": {
        "pt": "<p>Embaixo dos passos, recolhido. <strong>No calcanhar manda</strong> e <strong>Na ponta manda</strong>: quanto do MIDI o pedal percorre, em porcentagem (50% = 64). <strong>Inverter o sentido</strong> troca os dois. Os números do sensor também ficam aqui. Vale também para os destinos EXP dos presets.</p>",
        "en": "<p>Below the steps, folded away. <strong>At the heel it sends</strong> and <strong>At the toe it sends</strong>: how much of the MIDI range the pedal covers, in percent (50% = 64). <strong>Reverse direction</strong> swaps the two. The sensor numbers are here too. It also applies to the presets’ EXP targets.</p>",
        "es": "<p>Debajo de los pasos, plegado. <strong>En el talón envía</strong> y <strong>En la punta envía</strong>: cuánto del MIDI recorre el pedal, en porcentaje (50% = 64). <strong>Invertir el sentido</strong> intercambia los dos. Los números del sensor también están aquí. Vale también para los destinos EXP de los presets.</p>"
       }
      },
      {
       "name": {
        "pt": "O padrão e o preset",
        "en": "The default and the preset",
        "es": "El predeterminado y el preset"
       },
       "type": {
        "pt": "destino",
        "en": "target",
        "es": "destino"
       },
       "desc": {
        "pt": "<p>O CC e o canal deste card são o padrão. Um preset com uma linha <strong>EXP</strong> nos envios extras tem o seu próprio destino — e liga o pedal mesmo com este card desligado.</p>",
        "en": "<p>This card's CC and channel are the default. A preset with an <strong>EXP</strong> row in its extra messages has its own target — and turns the pedal on even with this card turned off.</p>",
        "es": "<p>El CC y el canal de esta tarjeta son el predeterminado. Un preset con una fila <strong>EXP</strong> en los envíos extra tiene su propio destino — y activa el pedal incluso con esta tarjeta desactivada.</p>"
       }
      }
     ],
     "see": [
      "tela-extras",
      "cfg-externos"
     ],
     "group": {
      "pt": "Footswitches e expressão",
      "en": "Footswitches and expression",
      "es": "Footswitches y expresión"
     }
    },
    {
     "id": "cfg-bancos",
     "title": {
      "pt": "BANCOS — bancos ativos e como a controladora liga",
      "en": "BANKS — active banks and how the controller starts",
      "es": "BANCOS — bancos activos y cómo arranca la controladora"
     },
     "purpose": {
      "pt": "Quais bancos o pé percorre e como a controladora acorda. A tela tem três abas: <strong>BANCOS</strong> (esta), <strong>CHAMADA</strong> (o que cada footswitch faz no modo PRESET) e <strong>COMBOS</strong> (dois footswitches juntos).",
      "en": "Which banks your foot goes through and how the controller wakes up. The screen has three tabs: <strong>BANKS</strong> (this one), <strong>PRESET CALL</strong> (what each footswitch does in PRESET mode) and <strong>COMBOS</strong> (two footswitches together).",
      "es": "Qué bancos recorre el pie y cómo arranca la controladora. La pantalla tiene tres pestañas: <strong>BANCOS</strong> (esta), <strong>LLAMADA</strong> (qué hace cada footswitch en el modo PRESET) y <strong>COMBOS</strong> (dos footswitches juntos)."
     },
     "shot": "cfg-bancos",
     "fields": [
      {
       "name": {
        "pt": "BANCOS ATIVOS",
        "en": "ACTIVE BANKS",
        "es": "BANCOS ACTIVOS"
       },
       "type": {
        "pt": "seleção",
        "en": "selection",
        "es": "selección"
       },
       "desc": {
        "pt": "<p>Desligue as letras que você não usa: a navegação passa a pulá-las. Pelo menos uma precisa continuar ligada.</p>",
        "en": "<p>Turn off the letters you don't use: navigation then skips over them. At least one has to stay on.</p>",
        "es": "<p>Desactiva las letras que no usas: la navegación pasa a saltarlas. Al menos una tiene que seguir activada.</p>"
       }
      },
      {
       "name": {
        "pt": "INÍCIO AUTOMÁTICO",
        "en": "AUTO START",
        "es": "INICIO AUTOMÁTICO"
       },
       "type": {
        "pt": "grupo",
        "en": "group",
        "es": "grupo"
       },
       "desc": {
        "pt": "<p>Com <strong>INICIAR COM PRESET</strong> ligado, a controladora acorda no banco e preset escolhidos, no modo PRESET ou LIVE, mandando todo o MIDI dele. Você liga a fonte e está pronto para tocar.</p>",
        "en": "<p>With <strong>START WITH PRESET</strong> on, the controller wakes up in the chosen bank and preset, in PRESET or LIVE mode, sending all of its MIDI. You plug in the power and you're ready to play.</p>",
        "es": "<p>Con <strong>INICIAR CON PRESET</strong> activado, la controladora arranca en el banco y el preset elegidos, en el modo PRESET o LIVE, enviando todo su MIDI. Conectas la fuente y estás listo para tocar.</p>"
       }
      },
      {
       "name": {
        "pt": "ENTRADA AUTOMÁTICA NO LIVE",
        "en": "AUTOMATIC LIVE ENTRY",
        "es": "ENTRADA AUTOMÁTICA EN LIVE"
       },
       "type": {
        "pt": "grupo",
        "en": "group",
        "es": "grupo"
       },
       "desc": {
        "pt": "<p>Ligada, cada preset chamado pela controladora (pelo pé, pelo SEGUIR do Kemper, da Nano ou da Ampero, pelo computador ou por um aparelho no USB Host) entra sozinho no modo LIVE depois do tempo escolhido, de 0,5 a 30 s. Chamar outro preset antes recomeça a contagem; trocar de preset pelo editor não conta.</p>",
        "en": "<p>When it's on, every preset the controller calls (by foot, by FOLLOW for the Kemper, the Nano or the Ampero, by the computer or by a device on the USB Host) enters LIVE mode by itself after the chosen time, from 0.5 to 30 s. Calling another preset before that restarts the count; changing presets from the editor doesn't count.</p>",
        "es": "<p>Activada, cada preset que llama la controladora (con el pie, con el SEGUIR del Kemper, de la Nano o de la Ampero, desde la computadora o desde un equipo en el USB Host) entra solo en el modo LIVE después del tiempo elegido, de 0,5 a 30 s. Llamar otro preset antes reinicia la cuenta; cambiar de preset desde el editor no cuenta.</p>"
       }
      }
     ],
     "group": {
      "pt": "Bancos",
      "en": "Banks",
      "es": "Bancos"
     },
     "nav": {
      "pt": "BANCOS",
      "en": "BANKS",
      "es": "BANCOS"
     }
    },
    {
     "id": "cfg-chamada",
     "title": {
      "pt": "CHAMADA — o que cada footswitch faz no modo PRESET",
      "en": "PRESET CALL — what each footswitch does in PRESET mode",
      "es": "LLAMADA — qué hace cada footswitch en el modo PRESET"
     },
     "purpose": {
      "pt": "Para cada footswitch e cada gesto, uma ação: chamar o preset, navegar pelos bancos, entrar no LIVE ou ir direto para um favorito.",
      "en": "For each footswitch and each gesture, one action: call the preset, browse the banks, enter LIVE or jump straight to a favorite.",
      "es": "Para cada footswitch y cada gesto, una acción: llamar el preset, recorrer los bancos, entrar en LIVE o ir directo a un favorito."
     },
     "shot": "cfg-chamada",
     "fields": [
      {
       "name": {
        "pt": "CHAMADA DE PRESETS",
        "en": "PRESET CALL",
        "es": "LLAMADA DE PRESETS"
       },
       "type": {
        "pt": "tabela",
        "en": "table",
        "es": "tabla"
       },
       "desc": {
        "pt": "<p>Uma tabela: uma linha por footswitch e uma coluna por gesto, <strong>CLICK</strong> e <strong>LONG CLICK</strong>. Toque numa célula e escolha a ação na janela, separada por assunto: PRESET, BANCO, PRÉVIA, LIVE, SETLIST e NENHUM.</p><p>De fábrica: toque = <strong>CHAMAR PRESET</strong> e segurar = <strong>ENTRAR EM MODO LIVE</strong>. Pisar de novo no footswitch do preset que <em>já está tocando</em> sobe um banco: é uma regra fixa do CHAMAR PRESET. Um aviso no card diz se o pé consegue trocar de preset.</p>",
        "en": "<p>A table: one row per footswitch and one column per gesture, <strong>CLICK</strong> and <strong>LONG CLICK</strong>. Tap a cell and pick the action in the window, grouped by subject: PRESET, BANK, PREVIEW, LIVE, SETLIST and NONE.</p><p>Factory defaults: tap = <strong>CALL PRESET</strong> and hold = <strong>ENTER LIVE MODE</strong>. Pressing the footswitch of the preset that’s <em>already playing</em> again goes up a bank: this is a fixed rule of CALL PRESET. A notice on the card tells you whether your foot can change presets.</p>",
        "es": "<p>Una tabla: una fila por footswitch y una columna por gesto, <strong>CLICK</strong> y <strong>LONG CLICK</strong>. Toca una celda y elige la acción en la ventana, separada por tema: PRESET, BANCO, VISTA PREVIA, LIVE, SETLIST y NINGUNO.</p><p>De fábrica: toque = <strong>LLAMAR PRESET</strong> y mantener = <strong>ENTRAR EN MODO LIVE</strong>. Pisar de nuevo el footswitch del preset que <em>ya está sonando</em> sube un banco: es una regla fija de LLAMAR PRESET. Un aviso en la tarjeta dice si el pie puede cambiar de preset.</p>"
       }
      },
      {
       "name": {
        "pt": "As ações",
        "en": "The actions",
        "es": "Las acciones"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p><strong>CHAMAR PRESET</strong> (pisar de novo no preset que já toca sobe de banco), <strong>CHAMAR PRESET (BANCO ATUAL)</strong> (pisar de novo não faz nada), <strong>CHAMAR PRESET (BANCO ATUAL) RELOAD</strong> (pisar de novo recarrega o mesmo preset), <strong>PRÉVIA (STANDBY)</strong> (mostra o destino na tela sem trocar o som, e você confirma depois), <strong>SUBIR/DESCER BANCO</strong> (também <strong>EM PRÉVIA</strong>), <strong>SUBIR/DESCER PRESET</strong>, <strong>ENTRAR EM MODO LIVE</strong> (só no footswitch do preset ativo) e <strong>NENHUM</strong>. As ações <strong>SETLIST: …</strong> (PRÓXIMA/ANTERIOR PARTE, PRÓXIMA/ANTERIOR TELA, PRÓXIMA/ANTERIOR MÚSICA e CHAMAR PARTE) controlam o setlist aberto no app — CHAMAR PARTE conta como trocar de preset. Em LONG CLICK existe ainda o <strong>FAVORITO</strong>: ir direto para um banco e preset fixos, chegando em PRESET ou LIVE.</p><p>Pelo menos um gesto precisa trocar de preset (CHAMAR PRESET ou SUBIR/DESCER BANCO EM PRÉVIA) — senão não sobraria como trocar de preset com o pé. Por isso, quando só um gesto faz isso, a lista mostra as outras ações bloqueadas, com o motivo: ponha CHAMAR PRESET em outro gesto antes.</p>",
        "en": "<p><strong>CALL PRESET</strong> (pressing again on the preset already playing goes up a bank), <strong>CALL PRESET (CURRENT BANK)</strong> (pressing again does nothing), <strong>CALL PRESET (CURRENT BANK) RELOAD</strong> (pressing again reloads the same preset), <strong>PREVIEW (STANDBY)</strong> (shows the destination on screen without changing the sound, and you confirm afterward), <strong>BANK UP/DOWN</strong> (also <strong>IN PREVIEW</strong>), <strong>PRESET UP/DOWN</strong>, <strong>ENTER LIVE MODE</strong> (only on the active preset’s footswitch) and <strong>NONE</strong>. The <strong>SETLIST: …</strong> actions (NEXT/PREVIOUS PART, NEXT/PREVIOUS PAGE, NEXT/PREVIOUS SONG and CALL PART) control the setlist open in the app — CALL PART counts as changing presets. On LONG CLICK there’s also <strong>FAVORITE</strong>: go straight to a fixed bank and preset, arriving in PRESET or LIVE.</p><p>At least one gesture must change presets (CALL PRESET or BANK UP/DOWN IN PREVIEW) — otherwise there’d be no way left to change presets with your foot. That’s why, when only one gesture does it, the list shows the other actions locked, with the reason: put CALL PRESET on another gesture first.</p>",
        "es": "<p><strong>LLAMAR PRESET</strong> (pisar de nuevo en el preset que ya suena sube de banco), <strong>LLAMAR PRESET (BANCO ACTUAL)</strong> (pisar de nuevo no hace nada), <strong>LLAMAR PRESET (BANCO ACTUAL) RELOAD</strong> (pisar de nuevo recarga el mismo preset), <strong>VISTA PREVIA (STANDBY)</strong> (muestra el destino en pantalla sin cambiar el sonido, y confirmas después), <strong>SUBIR/BAJAR BANCO</strong> (también <strong>EN VISTA PREVIA</strong>), <strong>SUBIR/BAJAR PRESET</strong>, <strong>ENTRAR EN MODO LIVE</strong> (solo en el footswitch del preset activo) y <strong>NINGUNO</strong>. Las acciones <strong>SETLIST: …</strong> (PRÓXIMA/ANTERIOR PARTE, PRÓXIMA/ANTERIOR PANTALLA, PRÓXIMA/ANTERIOR CANCIÓN y LLAMAR PARTE) controlan el setlist abierto en la app — LLAMAR PARTE cuenta como cambiar de preset. En LONG CLICK existe además el <strong>FAVORITO</strong>: ir directo a un banco y preset fijos, llegando en PRESET o en LIVE.</p><p>Al menos un gesto tiene que cambiar de preset (LLAMAR PRESET o SUBIR/BAJAR BANCO EN VISTA PREVIA) — si no, no quedaría forma de cambiar de preset con el pie. Por eso, cuando solo un gesto lo hace, la lista muestra las otras acciones bloqueadas, con el motivo: pon LLAMAR PRESET en otro gesto antes.</p>"
       }
      },
      {
       "name": {
        "pt": "PRÉVIA (STANDBY) — passear sem trocar o som",
        "en": "PREVIEW (STANDBY) — browse without changing the sound",
        "es": "VISTA PREVIA (STANDBY) — recorrer sin cambiar el sonido"
       },
       "type": {
        "pt": "ação",
        "en": "action",
        "es": "acción"
       },
       "desc": {
        "pt": "<p>Com a PRÉVIA você anda pelos bancos e presets enquanto a música toca, vendo na tela para onde vai, e o som só troca quando você confirma. É como procurar a próxima música no meio da anterior, sem ninguém ouvir.</p>",
        "en": "<p>With PREVIEW you move through banks and presets while the song plays, seeing on screen where you're headed, and the sound only changes when you confirm. It's like finding the next song in the middle of the current one, without anyone hearing it.</p>",
        "es": "<p>Con la VISTA PREVIA recorres bancos y presets mientras suena la música, viendo en pantalla a dónde vas, y el sonido solo cambia cuando confirmas. Es como buscar la siguiente canción en medio de la anterior, sin que nadie lo escuche.</p>"
       }
      }
     ],
     "group": {
      "pt": "Bancos",
      "en": "Banks",
      "es": "Bancos"
     },
     "nav": {
      "pt": "CHAMADA",
      "en": "CALL",
      "es": "LLAMADA"
     }
    },
    {
     "id": "cfg-combos",
     "title": {
      "pt": "COMBOS — dois footswitches juntos",
      "en": "COMBOS — two footswitches together",
      "es": "COMBOS — dos footswitches juntos"
     },
     "purpose": {
      "pt": "Pisar dois footswitches ao mesmo tempo dispara um atalho: navegar, ligar o Wi-Fi ou entrar e sair do LIVE.",
      "en": "Stepping on two footswitches at the same time triggers a shortcut: browse, turn on the Wi-Fi or enter and exit LIVE.",
      "es": "Pisar dos footswitches al mismo tiempo dispara un atajo: navegar, encender el Wi-Fi o entrar y salir del LIVE."
     },
     "shot": "cfg-combos",
     "fields": [
      {
       "name": {
        "pt": "COMBOS DE FOOTSWITCH",
        "en": "FOOTSWITCH COMBOS",
        "es": "COMBOS DE FOOTSWITCH"
       },
       "type": {
        "pt": "pares",
        "en": "pairs",
        "es": "pares"
       },
       "desc": {
        "pt": "<p>Pisar dois footswitches juntos dispara uma ação. São dez pares — 1+2, 1+3, 1+4, 2+3, 2+4, 2+5, 3+4, 3+6, 4+5 e 5+6 —, cada um numa linha com o par desenhado no mapa dos footswitches da sua placa e uma frase do que a ação faz. A ação pode ser de navegação, PRÉVIA, <strong>LIGAR/DESLIGAR WI-FI</strong>, <strong>CARREGAR</strong> um perfil do Modo Amigável ou <strong>ENTRAR/SAIR DO LIVE</strong>.</p><p>Combos valem no modo PRESET; o ENTRAR/SAIR DO LIVE continua valendo dentro do LIVE. E dentro do LIVE, <strong>segurar esse par meio segundo</strong> sai direto para o modo PRESET — mesmo com a layer 2 ligada.</p>",
        "en": "<p>Stepping on two footswitches together triggers an action. There are ten pairs — 1+2, 1+3, 1+4, 2+3, 2+4, 2+5, 3+4, 3+6, 4+5 and 5+6 —, each on its own row with the pair drawn on your board’s footswitch map and a sentence saying what the action does. The action can be navigation, PREVIEW, <strong>WI-FI ON/OFF</strong>, <strong>LOAD</strong> a Friendly Mode profile or <strong>ENTER/EXIT LIVE</strong>.</p><p>Combos work in PRESET mode; ENTER/EXIT LIVE keeps working inside LIVE. And inside LIVE, <strong>holding that pair for half a second</strong> goes straight back to PRESET mode — even with layer 2 on.</p>",
        "es": "<p>Pisar dos footswitches juntos dispara una acción. Son diez pares — 1+2, 1+3, 1+4, 2+3, 2+4, 2+5, 3+4, 3+6, 4+5 y 5+6 —, cada uno en una fila con el par dibujado en el mapa de footswitches de tu placa y una frase de lo que hace la acción. La acción puede ser de navegación, VISTA PREVIA, <strong>ENCENDER/APAGAR WI-FI</strong>, <strong>CARGAR</strong> un perfil del Modo Amigable o <strong>ENTRAR/SALIR DEL LIVE</strong>.</p><p>Los combos valen en el modo PRESET; el ENTRAR/SALIR DEL LIVE sigue valiendo dentro del LIVE. Y dentro del LIVE, <strong>mantener ese par medio segundo</strong> sale directo al modo PRESET — incluso con la capa 2 activada.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Num footswitch que participa de um combo ativo, o LONG CLICK demora um pouco mais — é a folga para você montar o par com os dois pés.",
       "en": "On a footswitch that’s part of an active combo, LONG CLICK takes a little longer — that’s the slack that lets you land the pair with both feet.",
       "es": "En un footswitch que participa en un combo activo, el LONG CLICK tarda un poco más — es el margen para que armes el par con los dos pies."
      },
      {
       "pt": "Os combos vêm vazios de fábrica: o LIGAR/DESLIGAR WI-FI, por exemplo, precisa ser configurado aqui.",
       "en": "Combos come empty from the factory: WI-FI ON/OFF, for example, has to be set up here.",
       "es": "Los combos vienen vacíos de fábrica: ENCENDER/APAGAR WI-FI, por ejemplo, tiene que configurarse aquí."
      }
     ],
     "group": {
      "pt": "Bancos",
      "en": "Banks",
      "es": "Bancos"
     },
     "nav": {
      "pt": "COMBOS",
      "en": "COMBOS",
      "es": "COMBOS"
     }
    },
    {
     "id": "cfg-tela",
     "title": {
      "pt": "TELA — design minimalista, Gig View, BPM e giro dos ícones",
      "en": "DISPLAY — minimalist design, Gig View, BPM and icon rotation",
      "es": "PANTALLA — diseño minimalista, Gig View, BPM y giro de los íconos"
     },
     "purpose": {
      "pt": "O que a tela da controladora mostra em qualquer preset: as telas de cada modo, o card de BPM, o aviso de troca de preset e o giro dos ícones. O layout, as posições, o formato dos ícones e os nomes dos presets nos ícones ficam no <strong>CONFIGURAR DISPLAY</strong> de cada preset.",
      "en": "What the controller's screen shows in any preset: the screens of each mode, the BPM card, the preset change notice and the icon rotation. Layout, positions, icon shape and preset names on the icons are in each preset's <strong>CONFIGURE DISPLAY</strong>.",
      "es": "Lo que la pantalla de la controladora muestra en cualquier preset: las pantallas de cada modo, la tarjeta de BPM, el aviso de cambio de preset y el giro de los íconos. El layout, las posiciones, la forma de los íconos y los nombres de los presets en los íconos están en el <strong>CONFIGURAR PANTALLA</strong> de cada preset."
     },
     "shot": "cfg-tela",
     "fields": [
      {
       "name": {
        "pt": "DESIGN MINIMALISTA",
        "en": "MINIMALIST DESIGN",
        "es": "DISEÑO MINIMALISTA"
       },
       "type": {
        "pt": "TELA",
        "en": "DISPLAY",
        "es": "PANTALLA"
       },
       "desc": {
        "pt": "<p>Troca o visual da tela do pedal por blocos lisos: cada footswitch mostra o desenho do modo, o nome e o que ele está fazendo. As opções ficam em quatro abas — <strong>CORES</strong> (tema, cor de destaque, inclusive a <strong>COR DO LED</strong> de cada footswitch, e cor da barra), <strong>BLOCOS</strong> (bloco aceso, barra, ícone, legenda, cantos, tamanho do ícone e do texto), <strong>TEXTOS</strong> (cabeçalho e tela PRESET) e <strong>EXTRAS</strong> —, cada uma com um exemplo do resultado. O mesmo grupo aparece no <strong>CONFIGURAR DISPLAY</strong>, em VISUAL DA TELA: <strong>PADRÃO</strong>, <strong>MINIMALISTA</strong> ou <strong>HÍBRIDO</strong> (o minimalista com o ícone que você escolheu para cada footswitch).</p>",
        "en": "<p>Switches the pedal screen to flat blocks: each footswitch shows its mode drawing, its name and what it is doing. The options are in four tabs — <strong>COLORS</strong> (theme, accent color, including each footswitch's <strong>LED COLOR</strong>, and bar color), <strong>BLOCKS</strong> (lit block, bar, icon, caption, corners, icon and text size), <strong>TEXTS</strong> (header and PRESET screen) and <strong>EXTRAS</strong> —, each with a preview of the result. The same group is in <strong>CONFIGURE DISPLAY</strong>, under SCREEN LOOK: <strong>DEFAULT</strong>, <strong>MINIMALIST</strong> or <strong>HYBRID</strong> (minimalist with the icon you chose for each footswitch).</p>",
        "es": "<p>Cambia la pantalla del pedal por bloques lisos: cada footswitch muestra el dibujo del modo, el nombre y lo que está haciendo. Las opciones están en cuatro pestañas — <strong>COLORES</strong> (tema, color de acento, incluso el <strong>COLOR DEL LED</strong> de cada footswitch, y color de la barra), <strong>BLOQUES</strong> (bloque encendido, barra, ícono, leyenda, esquinas, tamaño del ícono y del texto), <strong>TEXTOS</strong> (encabezado y pantalla PRESET) y <strong>EXTRAS</strong> —, cada una con un ejemplo del resultado. El mismo grupo aparece en <strong>CONFIGURAR PANTALLA</strong>, en VISUAL DE LA PANTALLA: <strong>ESTÁNDAR</strong>, <strong>MINIMALISTA</strong> o <strong>HÍBRIDO</strong> (el minimalista con el ícono que elegiste para cada footswitch).</p>"
       },
       "shot": "cfg-tela-mini"
      },
      {
       "name": {
        "pt": "EXTRAS do minimalista",
        "en": "Minimalist EXTRAS",
        "es": "EXTRAS del minimalista"
       },
       "type": {
        "pt": "aba EXTRAS",
        "en": "EXTRAS tab",
        "es": "pestaña EXTRAS"
       },
       "desc": {
        "pt": "<p>Seis ajudas para o palco, todas desligadas de fábrica: <strong>Aviso grande ao pisar</strong> (no LIVE, por menos de um segundo, a tela inteira diz o que você ligou ou desligou), <strong>Bolinhas dos gestos</strong> (o que está ligado no toque, no segurar e no pisar de novo), <strong>Valor desenhado</strong> (a barra mostra a posição do SPIN, o quanto do RAMP e o passo do STEPS), <strong>Fileira vazia cede o lugar</strong> (os blocos que têm função ocupam a tela toda), <strong>Faixa de informações</strong> (o BPM batido e, com o setlist aberto, a próxima parte da música) e <strong>Nome grande no PRESET</strong>.</p>",
        "en": "<p>Six helpers for the stage, all off from the factory: <strong>Big notice on press</strong> (in LIVE, for less than a second, the whole screen says what you turned on or off), <strong>Gesture dots</strong> (what is on for tap, hold and press again), <strong>Drawn value</strong> (the bar shows the SPIN position, the RAMP amount and the STEPS step), <strong>Empty row gives way</strong> (the blocks that have a function fill the screen), <strong>Info strip</strong> (the tapped BPM and, with the setlist open, the next part of the song) and <strong>Big name in PRESET</strong>.</p>",
        "es": "<p>Seis ayudas para el escenario, todas apagadas de fábrica: <strong>Aviso grande al pisar</strong> (en LIVE, por menos de un segundo, toda la pantalla dice lo que encendiste o apagaste), <strong>Puntos de los gestos</strong> (lo que está encendido en el toque, al mantener y al pisar de nuevo), <strong>Valor dibujado</strong> (la barra muestra la posición del SPIN, cuánto va el RAMP y el paso del STEPS), <strong>La fila vacía cede el lugar</strong> (los bloques que tienen función ocupan toda la pantalla), <strong>Franja de información</strong> (el BPM marcado y, con el setlist abierto, la próxima parte de la canción) y <strong>Nombre grande en PRESET</strong>.</p>"
       },
       "shot": "cfg-tela-extras"
      },
      {
       "name": {
        "pt": "GIG VIEW",
        "en": "GIG VIEW",
        "es": "GIG VIEW"
       },
       "type": {
        "pt": "TELA",
        "en": "DISPLAY",
        "es": "PANTALLA"
       },
       "desc": {
        "pt": "<p><strong>PADRÃO</strong> (as duas telas), <strong>SÓ PRESET</strong> ou <strong>SÓ LIVE</strong>. O nome do preset na tela se liga por preset, no CONFIGURAR DISPLAY.</p>",
        "en": "<p><strong>DEFAULT</strong> (both screens), <strong>ONLY PRESET</strong> or <strong>ONLY LIVE</strong>. The preset name on screen is turned on per preset, in CONFIGURE DISPLAY.</p>",
        "es": "<p><strong>ESTÁNDAR</strong> (las dos pantallas), <strong>SOLO PRESET</strong> o <strong>SOLO LIVE</strong>. El nombre del preset en pantalla se activa por preset, en CONFIGURAR PANTALLA.</p>"
       }
      },
      {
       "name": {
        "pt": "BPM NO DISPLAY",
        "en": "BPM ON DISPLAY",
        "es": "BPM EN PANTALLA"
       },
       "type": {
        "pt": "TELA",
        "en": "DISPLAY",
        "es": "PANTALLA"
       },
       "desc": {
        "pt": "<p>Por quanto tempo o card de BPM fica na tela ao bater o tap tempo (<strong>OFF</strong>, 2, 5 ou 10 s) e se o número é o <strong>ABSOLUTO</strong> (dois últimos toques) ou o <strong>MÉDIO</strong> (média da sequência). OFF só esconde o card; o tempo continua valendo. O <strong>AJUSTE FINO</strong> soma de −5 a +5 BPM ao tempo batido, pra o número da BFMiDi bater com o do pedal: se você bate 80 e o pedal mostra 81, coloque +1. Vale também para o tempo que o editor mostra e para os modos sincronizados; o MIDI do tap não muda.</p>",
        "en": "<p>How long the BPM card stays on screen when you tap the tempo (<strong>OFF</strong>, 2, 5 or 10 s) and whether the number is the <strong>ABSOLUTE</strong> (last two taps) or the <strong>AVERAGE</strong> (average of the sequence). OFF only hides the card; the tempo still applies. <strong>FINE TUNE</strong> adds −5 to +5 BPM to the tapped tempo, so the BFMiDi number matches the pedal: if you tap 80 and the pedal shows 81, set +1. It also applies to the tempo the editor shows and to the synced modes; the tap MIDI does not change.</p>",
        "es": "<p>Cuánto tiempo queda la tarjeta de BPM en pantalla al marcar el tap tempo (<strong>OFF</strong>, 2, 5 o 10 s) y si el número es el <strong>ABSOLUTO</strong> (los dos últimos toques) o el <strong>PROMEDIO</strong> (promedio de la secuencia). OFF solo oculta la tarjeta; el tempo sigue valiendo. El <strong>AJUSTE FINO</strong> suma de −5 a +5 BPM al tempo marcado, para que el número de la BFMiDi coincida con el del pedal: si marcas 80 y el pedal muestra 81, pon +1. También vale para el tempo que muestra el editor y para los modos sincronizados; el MIDI del tap no cambia.</p>"
       }
      },
      {
       "name": {
        "pt": "BANK NA TROCA DE PRESET",
        "en": "BANK ON PRESET CHANGE",
        "es": "BANK AL CAMBIAR DE PRESET"
       },
       "type": {
        "pt": "TELA",
        "en": "DISPLAY",
        "es": "PANTALLA"
       },
       "desc": {
        "pt": "<p>Ligado, a cada troca de preset a tela mostra a letra e o número do preset novo (ex.: A1) no meio, pelo tempo escolhido.</p>",
        "en": "<p>When on, every preset change shows the new preset's letter and number (e.g. A1) in the middle of the screen, for the time you pick.</p>",
        "es": "<p>Activado, en cada cambio de preset la pantalla muestra la letra y el número del preset nuevo (ej.: A1) en el centro, durante el tiempo elegido.</p>"
       }
      },
      {
       "name": {
        "pt": "GIRAR ÍCONES",
        "en": "ROTATE ICONS",
        "es": "GIRAR ÍCONOS"
       },
       "type": {
        "pt": "TELA",
        "en": "DISPLAY",
        "es": "PANTALLA"
       },
       "desc": {
        "pt": "<p>Para quem usa a controladora na vertical ou de cabeça pra baixo: o ícone e o nome de cada footswitch giram no próprio eixo, sem girar a tela. <strong>90°</strong> (controladora em pé, com o lado esquerdo para baixo), <strong>180°</strong> (de cabeça pra baixo) ou <strong>270°</strong> (em pé, com o lado direito para baixo). O fundo e a borda de cada ícone, o nome do preset e os avisos da tela continuam na posição normal. Vale para todos os presets, nas telas PRESET e LIVE.</p>",
        "en": "<p>For when the controller sits vertically or upside down: each footswitch icon and name turns on its own axis, without turning the screen. <strong>90°</strong> (controller standing on its left side), <strong>180°</strong> (upside down) or <strong>270°</strong> (standing on its right side). Each icon's background and border, the preset name and the screen cards stay in the normal position. Applies to every preset, on the PRESET and LIVE screens.</p>",
        "es": "<p>Para quien usa la controladora en vertical o al revés: el ícono y el nombre de cada footswitch giran sobre su propio eje, sin girar la pantalla. <strong>90°</strong> (controladora de pie, con el lado izquierdo abajo), <strong>180°</strong> (al revés) o <strong>270°</strong> (de pie, con el lado derecho abajo). El fondo y el borde de cada ícono, el nombre del preset y los avisos de la pantalla siguen en la posición normal. Vale para todos los presets, en las pantallas PRESET y LIVE.</p>"
       }
      }
     ],
     "group": {
      "pt": "Aparência",
      "en": "Appearance",
      "es": "Apariencia"
     },
     "nav": {
      "pt": "TELA",
      "en": "DISPLAY",
      "es": "PANTALLA"
     }
    },
    {
     "id": "cfg-leds",
     "title": {
      "pt": "LEDS — brilho e cores dos anéis",
      "en": "LEDS — brightness and ring colors",
      "es": "LEDS — brillo y colores de los anillos"
     },
     "purpose": {
      "pt": "Os anéis em volta dos footswitches são o que você lê com o canto do olho no palco. Três abas: <strong>BRILHO</strong>, <strong>CORES</strong> e <strong>LIVE</strong>.",
      "en": "The rings around the footswitches are what you read out of the corner of your eye on stage. Three tabs: <strong>BRIGHTNESS</strong>, <strong>COLORS</strong> and <strong>LIVE</strong>.",
      "es": "Los anillos alrededor de los footswitches son lo que lees con el rabillo del ojo en el escenario. Tres pestañas: <strong>BRILLO</strong>, <strong>COLORES</strong> y <strong>LIVE</strong>."
     },
     "shot": "cfg-leds",
     "fields": [
      {
       "name": {
        "pt": "Brilho dos LEDs",
        "en": "LED Brightness",
        "es": "Brillo de LEDs"
       },
       "type": {
        "pt": "aba BRILHO",
        "en": "BRIGHTNESS tab",
        "es": "pestaña BRILLO"
       },
       "desc": {
        "pt": "<p>Vale para todos os anéis. Palco escuro pede brilho baixo; luz do dia, alto.</p>",
        "en": "<p>Applies to all the rings. A dark stage calls for low brightness; daylight, high.</p>",
        "es": "<p>Vale para todos los anillos. Un escenario oscuro pide brillo bajo; la luz del día, alto.</p>"
       }
      },
      {
       "name": {
        "pt": "BANCOS & PRESETS",
        "en": "BANKS & PRESETS",
        "es": "BANCOS Y PRESETS"
       },
       "type": {
        "pt": "aba CORES",
        "en": "COLORS tab",
        "es": "pestaña COLORES"
       },
       "desc": {
        "pt": "<p>O que a cor significa no modo PRESET. <strong>POR LETRA</strong>: cada banco tem a sua cor. <strong>POR SWITCH</strong>: cada footswitch tem a sua. <strong>CUSTOM</strong>: uma cor para cada preset, de A1 a J6.</p>",
        "en": "<p>What the color means in PRESET mode. <strong>BY LETTER</strong>: each bank has its own color. <strong>BY SWITCH</strong>: each footswitch has its own. <strong>CUSTOM</strong>: one color for each preset, from A1 to J6.</p>",
        "es": "<p>Lo que significa el color en el modo PRESET. <strong>POR LETRA</strong>: cada banco tiene su color. <strong>POR SWITCH</strong>: cada footswitch tiene el suyo. <strong>CUSTOM</strong>: un color para cada preset, de A1 a J6.</p>"
       }
      },
      {
       "name": {
        "pt": "Prévia do LED no LIVE",
        "en": "LED Preview Live Mode",
        "es": "Vista previa del LED en LIVE"
       },
       "type": {
        "pt": "aba LIVE",
        "en": "LIVE tab",
        "es": "pestaña LIVE"
       },
       "desc": {
        "pt": "<p>Deixa os footswitches desligados com um brilho fraquinho (ajustável) em vez de apagados, para você enxergar onde estão os efeitos no escuro.</p>",
        "en": "<p>Gives the footswitches that are off a faint glow (adjustable) instead of leaving them dark, so you can see where your effects are in the dark.</p>",
        "es": "<p>Deja los footswitches apagados con un brillo tenue (ajustable) en lugar de totalmente apagados, para que veas dónde están los efectos en la oscuridad.</p>"
       }
      },
      {
       "name": {
        "pt": "LEDS DEDICADOS",
        "en": "DEDICATED LEDS",
        "es": "LEDS DEDICADOS"
       },
       "type": {
        "pt": "aba LIVE",
        "en": "LIVE tab",
        "es": "pestaña LIVE"
       },
       "desc": {
        "pt": "<p>As cores que avisam <strong>MODO LIVE</strong> e <strong>LAYER 2</strong>. Escolha cores bem diferentes: é o aviso de que todos os pés mudaram de função.</p>",
        "en": "<p>The colors that signal <strong>LIVE MODE</strong> and <strong>LAYER 2</strong>. Pick very different colors: they warn you that every footswitch has changed function.</p>",
        "es": "<p>Los colores que avisan <strong>MODO LIVE</strong> y <strong>LAYER 2</strong>. Elige colores bien distintos: es el aviso de que todos los footswitches cambiaron de función.</p>"
       }
      }
     ],
     "group": {
      "pt": "Aparência",
      "en": "Appearance",
      "es": "Apariencia"
     },
     "nav": {
      "pt": "LEDS",
      "en": "LEDS",
      "es": "LEDS"
     }
    },
    {
     "id": "cfg-imagens",
     "title": {
      "pt": "IMAGENS — fundos e ícones seus",
      "en": "IMAGES — your own backgrounds and icons",
      "es": "IMÁGENES — tus propios fondos e íconos"
     },
     "purpose": {
      "pt": "Envie as suas imagens de fundo e os seus ícones para a tela da controladora. Três abas: <strong>IMAGENS</strong> (fundos de tela cheia), <strong>ÍCONES</strong> (os desenhos dos footswitches) e <strong>MEMÓRIA</strong>.",
      "en": "Upload your own background images and icons to the controller's screen. Three tabs: <strong>IMAGES</strong> (full-screen backgrounds), <strong>ICONS</strong> (the footswitch artwork) and <strong>MEMORY</strong>.",
      "es": "Sube tus propias imágenes de fondo e íconos a la pantalla de la controladora. Tres pestañas: <strong>IMÁGENES</strong> (fondos de pantalla completa), <strong>ÍCONOS</strong> (los dibujos de los footswitches) y <strong>MEMORIA</strong>."
     },
     "howto": [
      {
       "pt": "Abra a aba <strong>IMAGENS</strong> (fundos de tela cheia) ou <strong>ÍCONES</strong> (os desenhos dos footswitches).",
       "en": "Open the <strong>IMAGES</strong> tab (full-screen backgrounds) or the <strong>ICONS</strong> tab (the footswitch artwork).",
       "es": "Abre la pestaña <strong>IMÁGENES</strong> (fondos de pantalla completa) o <strong>ÍCONOS</strong> (los dibujos de los footswitches)."
      },
      {
       "pt": "Toque no <strong>+</strong> e escolha um arquivo. Ajuste o recorte e salve.",
       "en": "Tap the <strong>+</strong> and choose a file. Adjust the crop and save.",
       "es": "Toca el <strong>+</strong> y elige un archivo. Ajusta el recorte y guarda."
      },
      {
       "pt": "Depois escolha a imagem em <strong>CORES DA TELA</strong> (fundo do preset) ou no ícone de um footswitch.",
       "en": "Then pick the image in <strong>SCREEN COLORS</strong> (preset background) or in a footswitch's icon.",
       "es": "Después elige la imagen en <strong>COLORES DE PANTALLA</strong> (fondo del preset) o en el ícono de un footswitch."
      }
     ],
     "shot": "cfg-imagens",
     "fields": [
      {
       "name": {
        "pt": "LIMITE DE IMAGENS E ÍCONES",
        "en": "IMAGE & ICON LIMIT",
        "es": "LÍMITE DE IMÁGENES E ÍCONOS"
       },
       "type": {
        "pt": "abas IMAGENS e ÍCONES",
        "en": "IMAGES and ICONS tabs",
        "es": "pestañas IMÁGENES e ÍCONOS"
       },
       "desc": {
        "pt": "<p>Imagens e ícones dividem a mesma cota: cerca de 2,4 MB nas placas S3 e cerca de 490 KB nas anteriores. A barra <strong>LIMITE DE IMAGENS E ÍCONES</strong>, nas duas abas, mostra quanto está usado — e apagar um ícone libera espaço para um fundo, e vice-versa.</p><p>Cabem até 40 imagens e 60 ícones; cada imagem pode ter até 50 KB e cada ícone até 30 KB.</p>",
        "en": "<p>Images and icons share the same quota: about 2.4 MB on S3 boards and about 490 KB on earlier ones. The <strong>IMAGE &amp; ICON LIMIT</strong> bar, on both tabs, shows how much is in use — and deleting an icon frees up room for a background, and vice versa.</p><p>Up to 40 images and 60 icons fit; each image can be up to 50 KB and each icon up to 30 KB.</p>",
        "es": "<p>Las imágenes y los íconos comparten la misma cuota: unos 2,4 MB en las placas S3 y unos 490 KB en las anteriores. La barra <strong>LÍMITE DE IMÁGENES E ÍCONOS</strong>, en las dos pestañas, muestra cuánto está en uso — y borrar un ícono libera espacio para un fondo, y viceversa.</p><p>Caben hasta 40 imágenes y 60 íconos; cada imagen puede tener hasta 50 KB y cada ícono hasta 30 KB.</p>"
       }
      },
      {
       "name": {
        "pt": "O editor de imagem",
        "en": "The image editor",
        "es": "El editor de imagen"
       },
       "type": {
        "pt": "ferramenta",
        "en": "tool",
        "es": "herramienta"
       },
       "desc": {
        "pt": "<p>Antes de gravar você recorta, dá zoom, ajusta brilho e contraste e pode escrever um texto por cima. Vale escurecer um pouco os fundos: imagem clara demais come a legibilidade do nome do preset.</p>",
        "en": "<p>Before saving, you crop, zoom, adjust brightness and contrast, and can write text on top. It's worth darkening backgrounds a little: an image that's too bright hurts the readability of the preset name.</p>",
        "es": "<p>Antes de grabar, recortas, haces zoom, ajustas brillo y contraste y puedes escribir un texto encima. Vale la pena oscurecer un poco los fondos: una imagen demasiado clara le quita legibilidad al nombre del preset.</p>"
       }
      },
      {
       "name": {
        "pt": "Em lote",
        "en": "In batches",
        "es": "En lote"
       },
       "type": {
        "pt": "ações",
        "en": "actions",
        "es": "acciones"
       },
       "desc": {
        "pt": "<p><strong>Carregar em lote</strong> manda várias imagens de uma vez; <strong>Selecionar</strong> permite apagar várias. Pelo cabo USB o envio é mais rápido e estável que pelo Wi-Fi.</p>",
        "en": "<p><strong>Batch upload</strong> sends several images at once; <strong>Select</strong> lets you delete several. Over the USB cable, uploading is faster and more stable than over Wi-Fi.</p>",
        "es": "<p><strong>Subir en lote</strong> envía varias imágenes de una vez; <strong>Seleccionar</strong> permite borrar varias. Por el cable USB el envío es más rápido y estable que por Wi-Fi.</p>"
       }
      },
      {
       "name": {
        "pt": "MEMÓRIA",
        "en": "MEMORY",
        "es": "MEMORIA"
       },
       "type": {
        "pt": "aba MEMÓRIA",
        "en": "MEMORY tab",
        "es": "pestaña MEMORIA"
       },
       "desc": {
        "pt": "<p>A memória inteira da controladora numa barra só: <strong>Editor e sistema</strong>, <strong>Presets</strong>, <strong>Imagens e ícones</strong> e o que está <strong>Livre</strong>. Presets, imagens e ícones dividem esse espaço: com a memória cheia, apagar imagens ou ícones abre espaço para presets. É o mesmo card de <strong>HARDWARE › MEMÓRIA</strong>.</p>",
        "en": "<p>The controller's whole memory in a single bar: <strong>Editor and system</strong>, <strong>Presets</strong>, <strong>Images and icons</strong> and what's <strong>Free</strong>. Presets, images and icons share that space: when memory is full, deleting images or icons makes room for presets. It's the same card as <strong>HARDWARE › MEMORY</strong>.</p>",
        "es": "<p>Toda la memoria de la controladora en una sola barra: <strong>Editor y sistema</strong>, <strong>Presets</strong>, <strong>Imágenes e iconos</strong> y lo que está <strong>Libre</strong>. Los presets, las imágenes y los íconos comparten ese espacio: con la memoria llena, borrar imágenes o íconos deja espacio para presets. Es la misma tarjeta de <strong>HARDWARE › MEMORIA</strong>.</p>"
       }
      }
     ],
     "group": {
      "pt": "Aparência",
      "en": "Appearance",
      "es": "Apariencia"
     },
     "nav": {
      "pt": "IMAGENS",
      "en": "IMAGES",
      "es": "IMÁGENES"
     }
    },
    {
     "id": "cfg-hardware",
     "title": {
      "pt": "HARDWARE — modelo da placa e memória",
      "en": "HARDWARE — board model and memory",
      "es": "HARDWARE — modelo de la placa y memoria"
     },
     "purpose": {
      "pt": "Dizer à controladora qual placa ela é e acompanhar a memória. É a primeira coisa a conferir numa controladora nova.",
      "en": "Tell the controller which board it is and keep an eye on memory. It's the first thing to check on a new controller.",
      "es": "Decirle a la controladora qué placa es y seguir el uso de la memoria. Es lo primero que hay que revisar en una controladora nueva."
     },
     "shot": "cfg-hardware",
     "fields": [
      {
       "name": {
        "pt": "MODELO",
        "en": "MODEL",
        "es": "MODELO"
       },
       "type": {
        "pt": "aba MODELO",
        "en": "MODEL tab",
        "es": "pestaña MODELO"
       },
       "desc": {
        "pt": "<p>Primeiro a família (<strong>1</strong>, <strong>2</strong>, <strong>3</strong> ou <strong>3 S3</strong>), depois a variante (NANO, MICRO, 6SW+, 7S, 8SW+…). Não é enfeite: é o que diz à controladora quais pinos existem. O editor só oferece os modelos do processador do pedal conectado. Trocar o modelo reinicia a controladora.</p>",
        "en": "<p>First the family (<strong>1</strong>, <strong>2</strong>, <strong>3</strong> or <strong>3 S3</strong>), then the variant (NANO, MICRO, 6SW+, 7S, 8SW+…). It's not decoration: it's what tells the controller which pins exist. The editor only offers the models for the connected pedal's processor. Changing the model restarts the controller.</p>",
        "es": "<p>Primero la familia (<strong>1</strong>, <strong>2</strong>, <strong>3</strong> o <strong>3 S3</strong>), después la variante (NANO, MICRO, 6SW+, 7S, 8SW+…). No es un adorno: es lo que le dice a la controladora qué pines existen. El editor solo ofrece los modelos del procesador del pedal conectado. Cambiar el modelo reinicia la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "Cards especiais",
        "en": "Special cards",
        "es": "Tarjetas especiales"
       },
       "type": {
        "pt": "aba MODELO",
        "en": "MODEL tab",
        "es": "pestaña MODELO"
       },
       "desc": {
        "pt": "<p>Nas placas MICRO, <strong>REMAPPING</strong> gira a tela e reorganiza os quatro footswitches. Na BFMIDI-1 7S, <strong>INVERTER TELA</strong> gira a tela 180°. Os dois reiniciam a controladora.</p>",
        "en": "<p>On MICRO boards, <strong>REMAPPING</strong> rotates the screen and rearranges the four footswitches. On the BFMIDI-1 7S, <strong>INVERT SCREEN</strong> rotates the screen 180°. Both restart the controller.</p>",
        "es": "<p>En las placas MICRO, <strong>REMAPPING</strong> gira la pantalla y reorganiza los cuatro footswitches. En la BFMIDI-1 7S, <strong>INVERTIR PANTALLA</strong> gira la pantalla 180°. Las dos reinician la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "MEMÓRIA",
        "en": "MEMORY",
        "es": "MEMORIA"
       },
       "type": {
        "pt": "aba MEMÓRIA",
        "en": "MEMORY tab",
        "es": "pestaña MEMORIA"
       },
       "desc": {
        "pt": "<p>Quanto da memória da controladora está em uso, numa barra só: <strong>Editor e sistema</strong>, <strong>Presets</strong>, <strong>Imagens e ícones</strong> e <strong>Livre</strong>. É o mesmo card de <strong>IMAGENS › MEMÓRIA</strong>. As configurações globais ficam numa memória à parte e não entram na barra (o INFO do card diz quanto ocupam).</p>",
        "en": "<p>How much of the controller's memory is in use, in a single bar: <strong>Editor and system</strong>, <strong>Presets</strong>, <strong>Images and icons</strong> and <strong>Free</strong>. It's the same card as <strong>IMAGES › MEMORY</strong>. The global settings live in a separate memory and aren't part of the bar (the card's INFO says how much they take).</p>",
        "es": "<p>Cuánta memoria de la controladora está en uso, en una sola barra: <strong>Editor y sistema</strong>, <strong>Presets</strong>, <strong>Imágenes e iconos</strong> y <strong>Libre</strong>. Es la misma tarjeta de <strong>IMÁGENES › MEMORIA</strong>. La configuración global está en una memoria aparte y no entra en la barra (el INFO de la tarjeta dice cuánto ocupa).</p>"
       }
      }
     ],
     "group": {
      "pt": "Placa e conexões",
      "en": "Board and connections",
      "es": "Placa y conexiones"
     },
     "nav": {
      "pt": "HARDWARE",
      "en": "HARDWARE",
      "es": "HARDWARE"
     }
    },
    {
     "id": "cfg-tempos",
     "title": {
      "pt": "IN e OUT — o MIDI que entra e o que sai",
      "en": "IN and OUT — MIDI coming in and going out",
      "es": "IN y OUT — el MIDI que entra y el que sale"
     },
     "purpose": {
      "pt": "A aba <strong>IN</strong> reúne o que comanda a controladora: o computador e outros aparelhos MIDI. A aba <strong>OUT</strong> reúne o que sai dela: o ritmo do envio e o MIDI que ela repassa.",
      "en": "The <strong>IN</strong> tab gathers what controls the controller: the computer and other MIDI devices. The <strong>OUT</strong> tab gathers what goes out of it: the sending pace and the MIDI it passes along.",
      "es": "La pestaña <strong>IN</strong> reúne lo que controla la controladora: el ordenador y otros equipos MIDI. La pestaña <strong>OUT</strong> reúne lo que sale de ella: el ritmo del envío y el MIDI que reenvía."
     },
     "howto": [],
     "shot": "cfg-midi-in",
     "fields": [
      {
       "name": {
        "pt": "CONTROLE PELO COMPUTADOR",
        "en": "CONTROL FROM THE COMPUTER",
        "es": "CONTROL DESDE EL ORDENADOR"
       },
       "type": {
        "pt": "aba IN",
        "en": "IN tab",
        "es": "pestaña IN"
       },
       "desc": {
        "pt": "<p>O DAW (Reaper, Ableton…) chama os presets da controladora pela porta USB. Ligue <strong>O computador comanda a BFMiDi</strong> e escolha o canal que ela ouve; de fábrica é o <strong>16</strong>. Vem desligado.</p><p><strong>PC 0</strong> = A1, PC 1 = A2 … PC 5 = A6, <strong>PC 6</strong> = B1 … PC 59 = J6. <strong>CC 81 e 82</strong> sobem e descem o banco, <strong>CC 83 e 84</strong> o preset (com valor 127), e o <strong>CC 85</strong> entra (127) e sai (0) do LIVE.</p><p>Os footswitches do LIVE também: <strong>CC 102 a 107</strong> são o pé no FS1 a FS6 (127 pisa, 0 solta; segurar e pisar de novo valem), e <strong>CC 108 a 113</strong> deixam o FS1 a FS6 ligado (127) ou desligado (0). Repetir o mesmo valor não muda nada, então os CCs 108 a 113 são os melhores para gravar no projeto. Na tela PRESET eles só agem nos modos que ligam e desligam (STOMP, MACROS, CONTROL…); para os outros, entre antes no LIVE com o CC 85.</p><p>Deixe um canal só para o DAW: a controladora manda o MIDI dos presets pela mesma porta.</p>",
        "en": "<p>The DAW (Reaper, Ableton…) calls the controller's presets through the USB port. Turn on <strong>The computer controls the BFMiDi</strong> and choose the channel it listens to; the factory setting is <strong>16</strong>. It is off by default.</p><p><strong>PC 0</strong> = A1, PC 1 = A2 … PC 5 = A6, <strong>PC 6</strong> = B1 … PC 59 = J6. <strong>CC 81 and 82</strong> go up and down banks, <strong>CC 83 and 84</strong> presets (with value 127), and <strong>CC 85</strong> enters (127) and exits (0) LIVE.</p><p>The LIVE footswitches too: <strong>CC 102 to 107</strong> are the foot on FS1 to FS6 (127 presses, 0 releases; hold and press again work), and <strong>CC 108 to 113</strong> leave FS1 to FS6 on (127) or off (0). Repeating the same value changes nothing, so CC 108 to 113 are the best ones to write in the project. On the PRESET screen they only act on modes that turn on and off (STOMP, MACROS, CONTROL…); for the others, enter LIVE first with CC 85.</p><p>Keep one channel just for the DAW: the controller sends the presets' MIDI through the same port.</p>",
        "es": "<p>El DAW (Reaper, Ableton…) llama los presets de la controladora por el puerto USB. Activa <strong>El ordenador controla la BFMiDi</strong> y elige el canal que ella escucha; de fábrica es el <strong>16</strong>. Viene desactivado.</p><p><strong>PC 0</strong> = A1, PC 1 = A2 … PC 5 = A6, <strong>PC 6</strong> = B1 … PC 59 = J6. <strong>CC 81 y 82</strong> suben y bajan el banco, <strong>CC 83 y 84</strong> el preset (con valor 127), y el <strong>CC 85</strong> entra (127) y sale (0) del LIVE.</p><p>Los footswitches del LIVE también: <strong>CC 102 a 107</strong> son el pie en el FS1 a FS6 (127 pisa, 0 suelta; mantener y pisar de nuevo valen), y <strong>CC 108 a 113</strong> dejan el FS1 a FS6 encendido (127) o apagado (0). Repetir el mismo valor no cambia nada, así que los CC 108 a 113 son los mejores para grabar en el proyecto. En la pantalla PRESET solo actúan en los modos que encienden y apagan (STOMP, MACROS, CONTROL…); para los demás, entra antes en el LIVE con el CC 85.</p><p>Deja un canal solo para el DAW: la controladora envía el MIDI de los presets por el mismo puerto.</p>"
       }
      },
      {
       "name": {
        "pt": "CONTROLE POR OUTRO APARELHO",
        "en": "CONTROL FROM ANOTHER DEVICE",
        "es": "CONTROL DESDE OTRO APARATO"
       },
       "type": {
        "pt": "aba IN",
        "en": "IN tab",
        "es": "pestaña IN"
       },
       "desc": {
        "pt": "<p>Ligue <strong>MIDI Control Host BFMiDi</strong> para um teclado, uma pedaleira ou um controlador na porta <strong>USB HOST</strong>, ou pelo Bluetooth, chamar os presets e acionar os footswitches. Os números são os mesmos do CONTROLE PELO COMPUTADOR, em qualquer canal. Vem desligado. Passo a passo em <a href=\"#midi-in/midi-in-host\">USB HOST e Bluetooth</a>.</p>",
        "en": "<p>Turn on <strong>BFMiDi MIDI Control Host</strong> so a keyboard, a pedalboard or a controller on the <strong>USB HOST</strong> port, or over Bluetooth, can call presets and work the footswitches. The numbers are the same as for CONTROL FROM THE COMPUTER, on any channel. It is off by default. Step by step in <a href=\"#midi-in/midi-in-host\">USB HOST and Bluetooth</a>.</p>",
        "es": "<p>Activa <strong>MIDI Control Host BFMiDi</strong> para que un teclado, una pedalera o un controlador en el puerto <strong>USB HOST</strong>, o por Bluetooth, llame los presets y accione los footswitches. Los números son los mismos del CONTROL DESDE EL ORDENADOR, en cualquier canal. Viene desactivado. Paso a paso en <a href=\"#midi-in/midi-in-host\">USB HOST y Bluetooth</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "TEMPOS DE DISPARO",
        "en": "SEND TIMING",
        "es": "TIEMPOS DE ENVÍO"
       },
       "type": {
        "pt": "aba OUT",
        "en": "OUT tab",
        "es": "pestaña OUT"
       },
       "desc": {
        "pt": "<p>Para aparelhos que perdem mensagens chegando rápido demais. <strong>Pausa entre HEADER e LIVE</strong>: espera entre o PC/extras do preset e o estado inicial dos footswitches. <strong>Pausa por canal</strong>: intervalo mínimo entre duas mensagens para um canal (um Bank Select + PC conta como uma só).</p><p>Use o mínimo que resolver: durante a pausa a controladora espera, e um pedal de expressão nesse canal fica “degrau”.</p>",
        "en": "<p>For devices that miss messages arriving too fast. <strong>Pause between HEADER and LIVE</strong>: a wait between the preset's PC/extras and the initial state of the footswitches. <strong>Per-channel pause</strong>: the minimum interval between two messages to one channel (a Bank Select + PC counts as one).</p><p>Use the smallest value that fixes it: during the pause the controller waits, and an expression pedal on that channel becomes “steppy”.</p>",
        "es": "<p>Para equipos que pierden mensajes que llegan demasiado rápido. <strong>Pausa entre HEADER y LIVE</strong>: espera entre el PC/extras del preset y el estado inicial de los footswitches. <strong>Pausa por canal</strong>: intervalo mínimo entre dos mensajes para un canal (un Bank Select + PC cuenta como uno solo).</p><p>Usa el mínimo que lo resuelva: durante la pausa la controladora espera, y un pedal de expresión en ese canal queda “escalonado”.</p>"
       },
       "shot": "cfg-midi-out"
      },
      {
       "name": {
        "pt": "USB PARA MIDI OUT",
        "en": "USB TO MIDI OUT",
        "es": "USB A MIDI OUT"
       },
       "type": {
        "pt": "aba OUT",
        "en": "OUT tab",
        "es": "pestaña OUT"
       },
       "desc": {
        "pt": "<p>Ligado, o MIDI que o computador manda pela porta USB da controladora (Reaper, Ableton ou outro DAW) sai pelo <strong>MIDI OUT</strong> (TRS/DIN5) e chega também aos pedais do <strong>USB HOST</strong>, pelo filtro de canal de cada um. Passam PC, CC, notas e clock; SysEx não passa. Vem desligado. Uma rajada de até umas 300 mensagens mandadas de uma vez sai inteira, na ordem; se o computador mandar sem parar mais rápido do que o fio do MIDI leva (umas 1.000 por segundo), o resto espera na própria USB, e a controladora continua respondendo aos footswitches.</p><p>Aqui a controladora só repassa. Para o computador trocar o preset dela, use o CONTROLE PELO COMPUTADOR, na aba IN. No DAW, não devolva para a BFMiDi o que ela mesma envia, senão as mensagens saem em dobro. Com um Kemper no MODO AMIGÁVEL o repasse fica parado, porque a porta USB é do Kemper.</p>",
        "en": "<p>When on, the MIDI the computer sends through the controller's USB port (Reaper, Ableton or another DAW) goes out on <strong>MIDI OUT</strong> (TRS/DIN5) and also reaches the <strong>USB HOST</strong> pedals, through each pedal's channel filter. PC, CC, notes and clock pass; SysEx does not. It is off by default. A burst of up to about 300 messages sent at once goes out whole and in order; if the computer keeps sending faster than the MIDI cable carries (about 1,000 per second), the rest waits on the USB itself, and the controller keeps answering the footswitches.</p><p>Here the controller only passes it along. For the computer to change its preset, use CONTROL FROM THE COMPUTER, on the IN tab. In the DAW, do not send back to the BFMiDi what it sends itself, or messages go out twice. With a Kemper in FRIENDLY MODE the pass-through is paused, because the USB port belongs to the Kemper.</p>",
        "es": "<p>Activado, el MIDI que el ordenador envía por el puerto USB de la controladora (Reaper, Ableton u otro DAW) sale por <strong>MIDI OUT</strong> (TRS/DIN5) y llega también a los pedales del <strong>USB HOST</strong>, por el filtro de canal de cada uno. Pasan PC, CC, notas y clock; SysEx no pasa. Viene desactivado. Una ráfaga de hasta unos 300 mensajes enviados de una vez sale entera y en orden; si el ordenador envía sin parar más rápido de lo que lleva el cable MIDI (unos 1.000 por segundo), el resto espera en el propio USB, y la controladora sigue respondiendo a los footswitches.</p><p>Aquí la controladora solo reenvía. Para que el ordenador cambie su preset, usa el CONTROL DESDE EL ORDENADOR, en la pestaña IN. En el DAW, no devuelvas a la BFMiDi lo que ella misma envía, o los mensajes salen duplicados. Con un Kemper en MODO AMIGABLE el reenvío queda parado, porque el puerto USB es del Kemper.</p>"
       }
      },
      {
       "name": {
        "pt": "MIDI REVERSO",
        "en": "REVERSE MIDI",
        "es": "MIDI INVERSO"
       },
       "type": {
        "pt": "aba OUT",
        "en": "OUT tab",
        "es": "pestaña OUT"
       },
       "desc": {
        "pt": "<p>Ligado, o MIDI dos aparelhos da porta <strong>USB HOST</strong> e do Bluetooth sai também pela <strong>USB DEVICE</strong> e pelo <strong>MIDI OUT</strong>. Serve para gravar um teclado no DAW. Vem desligado. Veja <a href=\"#midi-in/midi-in-reverso\">MIDI reverso</a>.</p>",
        "en": "<p>When on, the MIDI from the devices on the <strong>USB HOST</strong> port and over Bluetooth also goes out through <strong>USB DEVICE</strong> and <strong>MIDI OUT</strong>. Use it to record a keyboard in the DAW. It is off by default. See <a href=\"#midi-in/midi-in-reverso\">Reverse MIDI</a>.</p>",
        "es": "<p>Activado, el MIDI de los equipos del puerto <strong>USB HOST</strong> y del Bluetooth sale también por la <strong>USB DEVICE</strong> y por el <strong>MIDI OUT</strong>. Sirve para grabar un teclado en el DAW. Viene desactivado. Mira <a href=\"#midi-in/midi-in-reverso\">MIDI inverso</a>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "CONTROLE POR OUTRO APARELHO e MIDI REVERSO só aparecem nos modelos com USB Host: BFMIDI-3 e BFMIDI-S3.",
       "en": "CONTROL FROM ANOTHER DEVICE and REVERSE MIDI only show up on models with USB Host: BFMIDI-3 and BFMIDI-S3.",
       "es": "CONTROL DESDE OTRO APARATO y MIDI INVERSO solo aparecen en los modelos con USB Host: BFMIDI-3 y BFMIDI-S3."
      },
      {
       "pt": "Seu app ainda mostra <strong>TEMPOS</strong> no lugar de IN e OUT? É uma versão anterior: as opções do computador estão em HARDWARE › TEMPOS, e as dos aparelhos em HOST › MIDI.",
       "en": "Does your app still show <strong>TIMING</strong> instead of IN and OUT? It is an earlier version: the computer options are in HARDWARE › TIMING, and the device ones in HOST › MIDI.",
       "es": "¿Tu app todavía muestra <strong>TIEMPOS</strong> en lugar de IN y OUT? Es una versión anterior: las opciones del ordenador están en HARDWARE › TIEMPOS, y las de los equipos en HOST › MIDI."
      },
      {
       "pt": "Com um Kemper no Modo Amigável, os dois recursos do computador ficam parados: a porta USB é dele.",
       "en": "With a Kemper in Friendly Mode, both computer features are paused: the USB port belongs to it.",
       "es": "Con un Kemper en el Modo Amigable, las dos funciones del ordenador quedan paradas: el puerto USB es de él."
      }
     ],
     "see": [
      "midi-in-device",
      "midi-in-host",
      "midi-in-mensagens",
      "tela-extras",
      "cfg-hardware"
     ],
     "words": "in out entrada saida tempos midi reverso control host daw reaper ableton logic pro tools computador usb thru pausa atraso",
     "group": {
      "pt": "Placa e conexões",
      "en": "Board and connections",
      "es": "Placa y conexiones"
     },
     "nav": {
      "pt": "IN e OUT",
      "en": "IN and OUT",
      "es": "IN y OUT"
     }
    },
    {
     "id": "cfg-status",
     "title": {
      "pt": "STATUS — saúde e últimos movimentos",
      "en": "STATUS — health and recent changes",
      "es": "ESTADO — salud y últimos cambios"
     },
     "purpose": {
      "pt": "Como a controladora está passando e o que foi mudado nela, do mais novo para o mais antigo. É a primeira tela que o suporte vai pedir.",
      "en": "How the controller is doing and what was changed on it, from newest to oldest. It's the first screen support will ask for.",
      "es": "Cómo está la controladora y qué se cambió en ella, de lo más nuevo a lo más antiguo. Es la primera pantalla que te va a pedir el soporte."
     },
     "howto": [],
     "shot": "cfg-status",
     "fields": [
      {
       "name": {
        "pt": "SAÚDE",
        "en": "HEALTH",
        "es": "SALUD"
       },
       "type": {
        "pt": "aba STATUS",
        "en": "STATUS tab",
        "es": "pestaña ESTADO"
       },
       "desc": {
        "pt": "<p>Memória livre, Wi-Fi, travamentos, reinícios e a resposta dos footswitches, em perguntas e respostas curtas. O selo diz <strong>Tudo certo</strong>, <strong>Atenção</strong> ou <strong>Tem problema</strong>. Atualiza sozinho a cada 5 segundos.</p>",
        "en": "<p>Free memory, Wi-Fi, freezes, restarts and footswitch response, in short questions and answers. The badge says <strong>All good</strong>, <strong>Attention</strong> or <strong>There is a problem</strong>. It refreshes by itself every 5 seconds.</p>",
        "es": "<p>Memoria libre, Wi-Fi, bloqueos, reinicios y la respuesta de los footswitches, en preguntas y respuestas cortas. El sello dice <strong>Todo bien</strong>, <strong>Atención</strong> o <strong>Hay un problema</strong>. Se actualiza solo cada 5 segundos.</p>"
       }
      },
      {
       "name": {
        "pt": "ÚLTIMOS MOVIMENTOS",
        "en": "RECENT CHANGES",
        "es": "ÚLTIMOS CAMBIOS"
       },
       "type": {
        "pt": "aba STATUS",
        "en": "STATUS tab",
        "es": "pestaña ESTADO"
       },
       "desc": {
        "pt": "<p>“Alterou o preset A1”, “Trocou o modo do FS3”, “Salvou a configuração global”: até 80 registros, com a hora e o caminho (Wi-Fi ou cabo). Ficam guardados mesmo desligando.</p>",
        "en": "<p>“Changed preset A1”, “Changed the mode of FS3”, “Saved the global settings”: up to 80 entries, with the time and the path (Wi-Fi or cable). They are kept even after you turn the controller off.</p>",
        "es": "<p>“Cambió el preset A1”, “Cambió el modo del FS3”, “Guardó la configuración global”: hasta 80 registros, con la hora y el camino (Wi-Fi o cable). Quedan guardados aunque la apagues.</p>"
       }
      },
      {
       "name": {
        "pt": "Vai junto no backup",
        "en": "Included in the backup",
        "es": "Va junto en el backup"
       },
       "type": {
        "pt": "suporte",
        "en": "support",
        "es": "soporte"
       },
       "desc": {
        "pt": "<p>O arquivo de backup leva a saúde e os movimentos. Por isso ele é o que você manda ao suporte quando algo estranho acontece.</p>",
        "en": "<p>The backup file carries the health and the recent changes. That's why it's what you send to support when something strange happens.</p>",
        "es": "<p>El archivo de backup lleva la salud y los cambios. Por eso es lo que le mandas al soporte cuando pasa algo raro.</p>"
       }
      }
     ],
     "see": [
      "adv-backup-view",
      "cfg-suporte",
      "cfg-backup"
     ],
     "words": "diagnostico travou lento memoria heap historico log blackbox",
     "group": {
      "pt": "Placa e conexões",
      "en": "Board and connections",
      "es": "Placa y conexiones"
     },
     "nav": {
      "pt": "STATUS",
      "en": "STATUS",
      "es": "STATUS"
     }
    },
    {
     "id": "cfg-wifi",
     "title": {
      "pt": "WIFI — rede e conexão",
      "en": "WIFI — network and connection",
      "es": "WIFI — red y conexión"
     },
     "purpose": {
      "pt": "Ver como você está conectado e, se quiser, colocar a controladora na sua rede de casa. Três abas: <strong>ESTADO</strong>, <strong>CONECTAR</strong> e <strong>REDES</strong>.",
      "en": "See how you're connected and, if you like, put the controller on your home network. Three tabs: <strong>STATUS</strong>, <strong>CONNECT</strong> and <strong>NETWORKS</strong>.",
      "es": "Ver cómo estás conectado y, si quieres, poner la controladora en tu red de casa. Tres pestañas: <strong>ESTADO</strong>, <strong>CONECTAR</strong> y <strong>REDES</strong>."
     },
     "howto": [
      {
       "pt": "Conectado pela rede do pedal (AP) ou pelo cabo, abra a aba <strong>CONECTAR</strong>. Passo <strong>1 SELECIONAR REDE</strong>: toque em <strong>BUSCAR</strong> e escolha a sua rede na lista (ou toque nela na aba <strong>REDES</strong>).",
       "en": "While connected through the pedal’s network (AP) or the cable, open the <strong>CONNECT</strong> tab. Step <strong>1 SELECT NETWORK</strong>: tap <strong>SCAN</strong> and pick your network from the list (or tap it on the <strong>NETWORKS</strong> tab).",
       "es": "Conectado por la red del pedal (AP) o por el cable, abre la pestaña <strong>CONECTAR</strong>. Paso <strong>1 SELECCIONAR RED</strong>: toca <strong>BUSCAR</strong> y elige tu red en la lista (o tócala en la pestaña <strong>REDES</strong>)."
      },
      {
       "pt": "Passo <strong>2 Senha</strong>: digite a senha da sua rede.",
       "en": "Step <strong>2 Password</strong>: type your network’s password.",
       "es": "Paso <strong>2 Contraseña</strong>: escribe la contraseña de tu red."
      },
      {
       "pt": "Passo <strong>3 CONECTAR</strong>: toque em <strong>CONECTAR</strong>. A tentativa acontece sem travar o pedal.",
       "en": "Step <strong>3 CONNECT</strong>: tap <strong>CONNECT</strong>. The attempt happens without freezing the pedal.",
       "es": "Paso <strong>3 CONECTAR</strong>: toca <strong>CONECTAR</strong>. El intento ocurre sin bloquear el pedal."
      }
     ],
     "shot": "cfg-wifi-conectar",
     "fields": [
      {
       "name": {
        "pt": "ESTADO DA CONEXÃO",
        "en": "CONNECTION STATE",
        "es": "ESTADO DE LA CONEXIÓN"
       },
       "type": {
        "pt": "aba ESTADO",
        "en": "STATUS tab",
        "es": "pestaña ESTADO"
       },
       "desc": {
        "pt": "<p>Quatro quadrados — <strong>OFF</strong>, <strong>USB</strong>, <strong>AP</strong> e <strong>STA</strong> — com o seu em destaque. Na rede de casa, o card <strong>CONEXÃO</strong> (aba CONECTAR) mostra a rede e o endereço.</p>",
        "en": "<p>Four squares — <strong>OFF</strong>, <strong>USB</strong>, <strong>AP</strong> and <strong>STA</strong> — with yours highlighted. On your home network, the <strong>CONNECTION</strong> card (CONNECT tab) shows the network and the address.</p>",
        "es": "<p>Cuatro cuadros — <strong>OFF</strong>, <strong>USB</strong>, <strong>AP</strong> y <strong>STA</strong> — con el tuyo resaltado. En la red de casa, la tarjeta <strong>CONEXIÓN</strong> (pestaña CONECTAR) muestra la red y la dirección.</p>"
       }
      },
      {
       "name": {
        "pt": "A rede do pedal",
        "en": "The pedal's network",
        "es": "La red del pedal"
       },
       "type": {
        "pt": "fixa",
        "en": "fixed",
        "es": "fija"
       },
       "desc": {
        "pt": "<p><strong>BFMIDI_WIFI</strong>, senha <code>bfmidi@editor</code>, endereço <code>http://192.168.4.1</code> ou <code>http://bfmidi.local</code>. É igual em todas as unidades.</p>",
        "en": "<p><strong>BFMIDI_WIFI</strong>, password <code>bfmidi@editor</code>, address <code>http://192.168.4.1</code> or <code>http://bfmidi.local</code>. It's the same on every unit.</p>",
        "es": "<p><strong>BFMIDI_WIFI</strong>, contraseña <code>bfmidi@editor</code>, dirección <code>http://192.168.4.1</code> o <code>http://bfmidi.local</code>. Es igual en todas las unidades.</p>"
       }
      },
      {
       "name": {
        "pt": "BUSCAR e CONECTAR",
        "en": "SCAN and CONNECT",
        "es": "BUSCAR y CONECTAR"
       },
       "type": {
        "pt": "abas CONECTAR e REDES",
        "en": "CONNECT and NETWORKS tabs",
        "es": "pestañas CONECTAR y REDES"
       },
       "desc": {
        "pt": "<p>O BUSCAR só funciona pela rede do pedal ou pelo cabo — na rede de casa ele derrubaria a própria conexão. Só redes de 2,4 GHz aparecem; redes ocultas podem ser digitadas à mão. A senha só é guardada depois de conectar de verdade: se falhar, a configuração anterior continua.</p>",
        "en": "<p>SCAN only works through the pedal's network or the cable — on your home network it would drop its own connection. Only 2.4 GHz networks show up; hidden networks can be typed in by hand. The password is only stored after it actually connects: if it fails, the previous setup stays.</p>",
        "es": "<p>BUSCAR solo funciona por la red del pedal o por el cable — en la red de casa tumbaría su propia conexión. Solo aparecen redes de 2,4 GHz; las redes ocultas se pueden escribir a mano. La contraseña solo se guarda después de conectar de verdad: si falla, la configuración anterior se mantiene.</p>"
       }
      },
      {
       "name": {
        "pt": "Redes salvas",
        "en": "Saved networks",
        "es": "Redes guardadas"
       },
       "type": {
        "pt": "aba REDES",
        "en": "NETWORKS tab",
        "es": "pestaña REDES"
       },
       "desc": {
        "pt": "<p>A controladora guarda até <span class=\"range\">4 redes</span> e entra sozinha na que encontrar: a de casa, a do estúdio, a do ensaio. Tocar numa salva conecta sem digitar a senha de novo. <strong>ESQUECER</strong> tira a rede da lista.</p>",
        "en": "<p>The controller keeps up to <span class=\"range\">4 networks</span> and joins by itself the one it finds: home, studio, rehearsal room. Tapping a saved one connects without typing the password again. <strong>FORGET</strong> removes the network from the list.</p>",
        "es": "<p>La controladora guarda hasta <span class=\"range\">4 redes</span> y entra sola en la que encuentre: la de casa, la del estudio, la del ensayo. Tocar una guardada conecta sin escribir la contraseña de nuevo. <strong>OLVIDAR</strong> quita la red de la lista.</p>"
       },
       "shot": "cfg-wifi-redes"
      },
      {
       "name": {
        "pt": "Desligar o Wi-Fi sozinho",
        "en": "Turn Wi-Fi off by itself",
        "es": "Apagar el Wi-Fi solo"
       },
       "type": {
        "pt": "aba CONECTAR",
        "en": "CONNECT tab",
        "es": "pestaña CONECTAR"
       },
       "desc": {
        "pt": "<p>Quanto tempo o Wi-Fi espera alguém conectar antes de desligar: <strong>90 S</strong> (o padrão), <strong>5 MIN</strong> ou <strong>NUNCA</strong>. Enquanto procura uma rede salva, ele espera um pouco mais. Para ligar de novo, use o combo de Wi-Fi nos footswitches ou desligue e ligue a BFMiDi.</p>",
        "en": "<p>How long the Wi-Fi waits for someone to connect before turning off: <strong>90 S</strong> (the default), <strong>5 MIN</strong> or <strong>NEVER</strong>. While looking for a saved network it waits a little longer. To turn it back on, use the Wi-Fi footswitch combo or power the BFMiDi off and on.</p>",
        "es": "<p>Cuánto tiempo espera el Wi-Fi a que alguien se conecte antes de apagarse: <strong>90 S</strong> (el predeterminado), <strong>5 MIN</strong> o <strong>NUNCA</strong>. Mientras busca una red guardada espera un poco más. Para encenderlo de nuevo, usa el combo de Wi-Fi en los footswitches o apaga y enciende la BFMiDi.</p>"
       }
      },
      {
       "name": {
        "pt": "Por que usar a sua rede",
        "en": "Why use your own network",
        "es": "Por qué usar tu red"
       },
       "type": {
        "pt": "vantagem",
        "en": "advantage",
        "es": "ventaja"
       },
       "desc": {
        "pt": "<p>O celular não precisa trocar de rede para editar, e você continua com internet.</p>",
        "en": "<p>Your phone doesn't have to switch networks to edit, and you keep your internet connection.</p>",
        "es": "<p>El celular no necesita cambiar de red para editar, y sigues con internet.</p>"
       }
      },
      {
       "name": {
        "pt": "WPA antigo (TKIP)",
        "en": "Legacy WPA (TKIP)",
        "es": "WPA antiguo (TKIP)"
       },
       "type": {
        "pt": "aba CONECTAR",
        "en": "CONNECT tab",
        "es": "pestaña CONECTAR"
       },
       "desc": {
        "pt": "<p>Deixe desligado em redes atuais. Ligue só se um roteador antigo realmente não conectar.</p>",
        "en": "<p>Leave it off on current networks. Only turn it on if an old router really won't connect.</p>",
        "es": "<p>Déjalo desactivado en redes actuales. Actívalo solo si un router antiguo realmente no conecta.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "A senha da sua rede fica na memória protegida da controladora e sobrevive às atualizações.",
       "en": "Your network's password is kept in the controller's protected memory and survives updates.",
       "es": "La contraseña de tu red queda en la memoria protegida de la controladora y sobrevive a las actualizaciones."
      }
     ],
     "group": {
      "pt": "Placa e conexões",
      "en": "Board and connections",
      "es": "Placa y conexiones"
     },
     "nav": {
      "pt": "WIFI",
      "en": "WIFI",
      "es": "WIFI"
     },
     "see": [
      "acesso-wifi",
      "acesso-caiu"
     ]
    },
    {
     "id": "cfg-host",
     "title": {
      "pt": "HOST — o USB Host e os aparelhos plugados",
      "en": "HOST — the USB Host and plugged-in devices",
      "es": "HOST — el USB Host y los equipos conectados"
     },
     "purpose": {
      "pt": "Os aparelhos ligados na porta USB HOST da controladora, em três abas: <strong>STATUS</strong> (o módulo e as opções dele), <strong>APARELHOS</strong> (um card para cada aparelho, com o canal MIDI e o editor de preset) e <strong>MIDI</strong> (o que volta dos aparelhos para a controladora).",
      "en": "The devices connected to the controller's USB HOST port, in three tabs: <strong>STATUS</strong> (the module and its options), <strong>DEVICES</strong> (one card for each device, with its MIDI channel and the preset editor) and <strong>MIDI</strong> (what comes back from the devices to the controller).",
      "es": "Los equipos conectados al puerto USB HOST de la controladora, en tres pestañas: <strong>ESTADO</strong> (el módulo y sus opciones), <strong>APARATOS</strong> (una tarjeta para cada equipo, con el canal MIDI y el editor de preset) y <strong>MIDI</strong> (lo que vuelve de los equipos a la controladora)."
     },
     "shot": "cfg-host",
     "fields": [
      {
       "name": {
        "pt": "USB HOST",
        "en": "USB HOST",
        "es": "USB HOST"
       },
       "type": {
        "pt": "aba STATUS",
        "en": "STATUS tab",
        "es": "pestaña ESTADO"
       },
       "desc": {
        "pt": "<p>Quantos aparelhos estão conectados, se o módulo está respondendo e a versão do firmware dele.</p>",
        "en": "<p>How many devices are connected, whether the module is responding and its firmware version.</p>",
        "es": "<p>Cuántos equipos están conectados, si el módulo está respondiendo y la versión de su firmware.</p>"
       }
      },
      {
       "name": {
        "pt": "Detecção automática",
        "en": "Automatic detection",
        "es": "Detección automática"
       },
       "type": {
        "pt": "aba STATUS",
        "en": "STATUS tab",
        "es": "pestaña ESTADO"
       },
       "desc": {
        "pt": "<p>O USB Host reconhece sozinho o que foi plugado: pedais MIDI USB comuns e a IK TONEX ONE funcionam juntos, até <strong>dois aparelhos</strong> num hub. Não há modo para escolher. O <strong>BOSS MS-3</strong> também é reconhecido sozinho, e o host traduz os comandos para o formato da Boss.</p>",
        "en": "<p>The USB Host recognizes what you plugged in on its own: regular USB MIDI pedals and the IK TONEX ONE work together, up to <strong>two devices</strong> on a hub. There's no mode to choose. The <strong>BOSS MS-3</strong> is recognized on its own too, and the host translates the commands into Boss's format.</p>",
        "es": "<p>El USB Host reconoce solo lo que conectaste: los pedales MIDI USB comunes y la IK TONEX ONE funcionan juntos, hasta <strong>dos equipos</strong> en un hub. No hay modo que elegir. El <strong>BOSS MS-3</strong> también se reconoce solo, y el host traduce los comandos al formato de Boss.</p>"
       }
      },
      {
       "name": {
        "pt": "Canais USB",
        "en": "USB channels",
        "es": "Canales USB"
       },
       "type": {
        "pt": "aba STATUS",
        "en": "STATUS tab",
        "es": "pestaña ESTADO"
       },
       "desc": {
        "pt": "<p>Uma barra com os <strong>8 canais USB</strong> do host e quanto cada aparelho ocupa: o hub 2, um pedal comum ou uma TONEX ONE 3, a Nano Cortex 4. Embaixo, os canais livres e o que ainda cabe. É por isso que num hub cabem dois aparelhos de 3 canais.</p>",
        "en": "<p>A bar with the host's <strong>8 USB channels</strong> and how many each device takes: the hub 2, a regular pedal or a TONEX ONE 3, the Nano Cortex 4. Below it, the free channels and what still fits. That's why a hub fits two 3-channel devices.</p>",
        "es": "<p>Una barra con los <strong>8 canales USB</strong> del host y cuántos ocupa cada equipo: el hub 2, un pedal común o una TONEX ONE 3, la Nano Cortex 4. Debajo, los canales libres y lo que todavía cabe. Por eso en un hub caben dos equipos de 3 canales.</p>"
       }
      },
      {
       "name": {
        "pt": "Um card por aparelho",
        "en": "One card per device",
        "es": "Una tarjeta por equipo"
       },
       "type": {
        "pt": "aba APARELHOS",
        "en": "DEVICES tab",
        "es": "pestaña APARATOS"
       },
       "desc": {
        "pt": "<p>Fabricante, produto, porta do hub, ID USB, status e o <strong>canal</strong> que aquele aparelho escuta. <strong>Cada aparelho tem o seu canal</strong>: mudar o da GP-5 não mexe no de outro pedal. O canal fica guardado pelo modelo do aparelho — dois pedais iguais dividem o mesmo canal —, e o pedal que nunca teve um canal escolhido segue o filtro padrão. Desde o USB Host 4.12 o filtro padrão vem <strong>desligado</strong>: o pedal recebe todos os canais, com o canal original, e quem escolhe o canal é o próprio pedal. Ligue o <strong>FILTRO DO USB HOST</strong> no card só nos aparelhos que não têm canal MIDI próprio, como GP-5, GP-50 e TONEX ONE. Com o filtro ligado num canal, o MIDI que esse pedal devolve sai na controladora nesse mesmo canal. Com um USB Host anterior ao 4.0, os pedais MIDI comuns dividem um filtro só, e o card avisa. GP-5, GP-50, TONEX ONE, Nano Cortex, Ampero II Stomp e GT-1000 ganham o botão <strong>EDITAR PRESET</strong>. No card da TONEX ONE há ainda o <strong>SIMULADOR DE GABINETE</strong>.</p><p>Se o filtro deixa passar só um canal e o aparelho está em outro no Modo Amigável (ou os seus comandos saem em outro), o card avisa que nada chega a ele e oferece <strong>AJUSTAR O FILTRO PARA O CANAL n</strong>.</p>",
        "en": "<p>Manufacturer, product, hub port, USB ID, status and the <strong>channel</strong> that device listens on. <strong>Each device has its own channel</strong>: changing the GP-5's doesn't touch another pedal's. The channel is kept by device model — two identical pedals share the same channel —, and a pedal that never had a channel chosen follows the default filter. Since USB Host 4.12 the default filter is <strong>off</strong>: the pedal gets every channel, with the original channel, and the pedal itself picks its channel. Turn on <strong>USB HOST FILTER</strong> in the card only for devices without a MIDI channel of their own, like the GP-5, GP-50 and TONEX ONE. With the filter on one channel, the MIDI that pedal sends back comes out of the controller on that same channel. With a USB Host older than 4.0, regular MIDI pedals share a single filter, and the card says so. GP-5, GP-50, TONEX ONE, Nano Cortex, Ampero II Stomp and GT-1000 get the <strong>EDIT PRESET</strong> button. The TONEX ONE card also has the <strong>CAB SIMULATOR</strong>.</p><p>If the filter only lets one channel through and the device is on another one in Friendly Mode (or your commands go out on another one), the card warns that nothing reaches it and offers <strong>SET THE FILTER TO CHANNEL n</strong>.</p>",
        "es": "<p>Fabricante, producto, puerto del hub, ID USB, estado y el <strong>canal</strong> que escucha ese equipo. <strong>Cada equipo tiene su propio canal</strong>: cambiar el de la GP-5 no toca el de otro pedal. El canal se guarda por modelo del equipo — dos pedales iguales comparten el mismo canal —, y el pedal que nunca tuvo un canal elegido sigue el filtro predeterminado. Desde el USB Host 4.12 el filtro predeterminado viene <strong>desactivado</strong>: el pedal recibe todos los canales, con el canal original, y el propio pedal elige su canal. Activa el <strong>FILTRO DEL USB HOST</strong> en la tarjeta solo en los equipos que no tienen canal MIDI propio, como GP-5, GP-50 y TONEX ONE. Con el filtro en un canal, el MIDI que ese pedal devuelve sale de la controladora en ese mismo canal. Con un USB Host anterior a la 4.0, los pedales MIDI comunes comparten un solo filtro, y la tarjeta lo avisa. GP-5, GP-50, TONEX ONE, Nano Cortex, Ampero II Stomp y GT-1000 tienen el botón <strong>EDITAR PRESET</strong>. En la tarjeta de la TONEX ONE está además el <strong>SIMULADOR DE GABINETE</strong>.</p><p>Si el filtro deja pasar un solo canal y el equipo está en otro en el Modo Amigable (o tus comandos salen en otro), la tarjeta avisa que no le llega nada y ofrece <strong>AJUSTAR EL FILTRO AL CANAL n</strong>.</p>"
       },
       "shot": "cfg-host-aparelhos"
      },
      {
       "name": {
        "pt": "Enviar aos outros aparelhos",
        "en": "Send to the other devices",
        "es": "Enviar a los otros aparatos"
       },
       "type": {
        "pt": "teclado tocando sintetizador",
        "en": "a keyboard playing a synth",
        "es": "un teclado tocando un sintetizador"
       },
       "desc": {
        "pt": "<p>Faz um aparelho USB tocar outro, os dois na porta USB HOST. Serve, por exemplo, para um teclado MIDI USB tocar um sintetizador USB, sem computador:</p><ol><li>Ligue os dois na porta USB HOST, por um hub USB.</li><li>Em <strong>HOST › APARELHOS</strong>, abra o card <strong>de quem toca</strong> (o teclado) e ligue <strong>Enviar aos outros aparelhos</strong>.</li><li>Deixe os dois no mesmo canal MIDI e toque.</li></ol><p>Passam notas, sustain, pitch bend, aftertouch, CC, PC e clock. SysEx não passa. O que o teclado manda vai a <strong>todos</strong> os outros aparelhos da porta HOST, cada um com o filtro de canal dele, e nunca volta para o próprio teclado.</p><p>A opção vem desligada e fica guardada no USB Host pelo modelo do aparelho. Deixe ligada só em quem toca: com ela ligada em dois aparelhos, um pode devolver ao outro o que recebeu, e as notas se repetem sem parar. O card avisa quando isso pode acontecer. O card da TONEX ONE não tem a opção, porque ela só recebe.</p><p>Precisa da controladora e do app 17.1 e do USB Host 4.17. Sem eles, o interruptor fica apagado ou não aparece.</p>",
        "en": "<p>Lets one USB device play another, both on the USB HOST port. For example, a USB MIDI keyboard can play a USB synth, with no computer:</p><ol><li>Connect both to the USB HOST port through a USB hub.</li><li>In <strong>HOST › DEVICES</strong>, open the card of <strong>the one you play</strong> (the keyboard) and turn on <strong>Send to the other devices</strong>.</li><li>Set both to the same MIDI channel and play.</li></ol><p>Notes, sustain, pitch bend, aftertouch, CC, PC and clock go through. SysEx does not. What the keyboard sends goes to <strong>all</strong> the other devices on the HOST port, each with its own channel filter, and never back to the keyboard itself.</p><p>The option is off by default and is stored in the USB Host by device model. Leave it on only for the one you play: with it on for two devices, one may send back to the other what it received, and notes repeat endlessly. The card warns you when that can happen. The TONEX ONE card doesn't have the option, because it only receives.</p><p>It needs controller and app 17.1 and USB Host 4.17. Without them, the switch is greyed out or doesn't show up.</p>",
        "es": "<p>Hace que un equipo USB toque otro, los dos en el puerto USB HOST. Sirve, por ejemplo, para que un teclado MIDI USB toque un sintetizador USB, sin computadora:</p><ol><li>Conecta los dos al puerto USB HOST con un hub USB.</li><li>En <strong>HOST › APARATOS</strong>, abre la tarjeta <strong>del que tocas</strong> (el teclado) y activa <strong>Enviar a los otros aparatos</strong>.</li><li>Deja los dos en el mismo canal MIDI y toca.</li></ol><p>Pasan notas, sustain, pitch bend, aftertouch, CC, PC y clock. SysEx no pasa. Lo que envía el teclado va a <strong>todos</strong> los otros equipos del puerto HOST, cada uno con su filtro de canal, y nunca vuelve al propio teclado.</p><p>La opción viene desactivada y se guarda en el USB Host por modelo del equipo. Déjala activada solo en el que tocas: con ella activada en dos equipos, uno puede devolverle al otro lo que recibió, y las notas se repiten sin parar. La tarjeta avisa cuando eso puede pasar. La tarjeta de la TONEX ONE no tiene la opción, porque solo recibe.</p><p>Necesita la controladora y la app 17.1 y el USB Host 4.17. Sin ellos, el interruptor queda apagado o no aparece.</p>"
       }
      },
      {
       "name": {
        "pt": "BFX MiniLoop",
        "en": "BFX MiniLoop",
        "es": "BFX MiniLoop"
       },
       "type": {
        "pt": "aba APARELHOS",
        "en": "DEVICES tab",
        "es": "pestaña APARATOS"
       },
       "desc": {
        "pt": "<p>Mostra os <strong>MiniLoops</strong> conectados, até <strong>três por Bluetooth</strong> ao mesmo tempo, sem cabo:</p><ol><li>Ligue o MiniLoop na energia, perto da controladora.</li><li>No card BFX MiniLoop, toque em <strong>LIGAR O BLUETOOTH</strong>. Se o Bluetooth estiver em outra função, o botão é <strong>USAR COM O MINILOOP</strong>: ele passa para PEDAL, e a outra função para.</li><li>Em alguns segundos o nome aparece no card.</li></ol><p>Todos os MiniLoops recebem os mesmos comandos. Para comandar cada um separado, escolha um canal MIDI diferente na página de cada MiniLoop. Para usar mais de um, o USB Host precisa ser o <strong>4.19</strong> ou mais novo; com um anterior, conecta um por vez.</p>",
        "en": "<p>Shows the connected <strong>MiniLoops</strong>, up to <strong>three over Bluetooth</strong> at the same time, with no cable:</p><ol><li>Power the MiniLoop on near the controller.</li><li>In the BFX MiniLoop card, tap <strong>TURN BLUETOOTH ON</strong>. If Bluetooth is set to another function, the button is <strong>USE WITH THE MINILOOP</strong>: it switches to PEDAL, and the other function stops.</li><li>In a few seconds the name shows up in the card.</li></ol><p>All MiniLoops receive the same commands. To control each one separately, set a different MIDI channel on each MiniLoop's page. To use more than one, the USB Host must be <strong>4.19</strong> or newer; an older one connects one at a time.</p>",
        "es": "<p>Muestra los <strong>MiniLoops</strong> conectados, hasta <strong>tres por Bluetooth</strong> al mismo tiempo, sin cable:</p><ol><li>Enciende el MiniLoop cerca de la controladora.</li><li>En la tarjeta BFX MiniLoop, toca <strong>ENCENDER EL BLUETOOTH</strong>. Si el Bluetooth está en otra función, el botón es <strong>USAR CON EL MINILOOP</strong>: pasa a PEDAL, y la otra función se detiene.</li><li>En unos segundos el nombre aparece en la tarjeta.</li></ol><p>Todos los MiniLoops reciben los mismos comandos. Para controlar cada uno por separado, elige un canal MIDI diferente en la página de cada MiniLoop. Para usar más de uno, el USB Host debe ser el <strong>4.19</strong> o más nuevo; con uno anterior, se conecta uno a la vez.</p>"
       },
       "shot": "cfg-host-miniloop"
      },
      {
       "name": {
        "pt": "MIDI do USB HOST",
        "en": "USB HOST MIDI",
        "es": "MIDI del USB HOST"
       },
       "type": {
        "pt": "aba MIDI",
        "en": "MIDI tab",
        "es": "pestaña MIDI"
       },
       "desc": {
        "pt": "<p>Mostra se as duas opções do MIDI que vem dos aparelhos estão ligadas e leva até elas, em <a href=\"#configuracoes/cfg-tempos\">HARDWARE › IN e OUT</a>: <strong>Controle por outro aparelho</strong> (IN) e <strong>MIDI reverso</strong> (OUT). As duas estão explicadas no capítulo <a href=\"#midi-in\">MIDI IN</a>.</p>",
        "en": "<p>Shows whether the two options for MIDI coming from the devices are on, and takes you to them, in <a href=\"#configuracoes/cfg-tempos\">HARDWARE › IN and OUT</a>: <strong>Control from another device</strong> (IN) and <strong>Reverse MIDI</strong> (OUT). Both are explained in the <a href=\"#midi-in\">MIDI IN</a> chapter.</p>",
        "es": "<p>Muestra si las dos opciones del MIDI que viene de los equipos están activadas y te lleva a ellas, en <a href=\"#configuracoes/cfg-tempos\">HARDWARE › IN y OUT</a>: <strong>Control desde otro aparato</strong> (IN) y <strong>MIDI inverso</strong> (OUT). Las dos están explicadas en el capítulo <a href=\"#midi-in\">MIDI IN</a>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "A tela HOST só funciona nos modelos com USB Host: BFMIDI-3 e BFMIDI-S3.",
       "en": "The HOST screen only works on models with USB Host: BFMIDI-3 and BFMIDI-S3.",
       "es": "La pantalla HOST solo funciona en los modelos con USB Host: BFMIDI-3 y BFMIDI-S3."
      },
      {
       "pt": "A Nano Cortex funciona sozinha no USB Host: ela não cabe num hub junto com outro aparelho.",
       "en": "The Nano Cortex works on its own on the USB Host: it doesn't fit on a hub alongside another device.",
       "es": "La Nano Cortex funciona sola en el USB Host: no cabe en un hub junto con otro equipo."
      },
      {
       "pt": "Desde o USB Host 4.0, a <strong>Hotone Ampero II Stomp</strong> funciona ligada direto na porta USB HOST, sem hub.",
       "en": "Since USB Host 4.0, the <strong>Hotone Ampero II Stomp</strong> works plugged straight into the USB HOST port, without a hub.",
       "es": "Desde el USB Host 4.0, la <strong>Hotone Ampero II Stomp</strong> funciona conectada directo al puerto USB HOST, sin hub."
      }
     ],
     "group": {
      "pt": "Placa e conexões",
      "en": "Board and connections",
      "es": "Placa y conexiones"
     },
     "nav": {
      "pt": "HOST",
      "en": "HOST",
      "es": "HOST"
     }
    },
    {
     "id": "cfg-host-avancado",
     "title": {
      "pt": "HOST › AVANÇADO — quando o pedal USB não obedece",
      "en": "HOST › ADVANCED — when the USB pedal doesn't obey",
      "es": "HOST › AVANZADO — cuando el pedal USB no obedece"
     },
     "purpose": {
      "pt": "O aparelho aparece na lista e não reage? Esta janela mostra tudo o que o USB Host sabe dele e testa cada caminho possível.",
      "en": "The device shows up in the list but doesn't react? This window shows everything the USB Host knows about it and tests every possible path.",
      "es": "¿El equipo aparece en la lista y no reacciona? Esta ventana muestra todo lo que el USB Host sabe de él y prueba cada camino posible."
     },
     "howto": [
      {
       "pt": "Em <strong>HOST › APARELHOS</strong>, toque em <strong>AVANÇADO</strong> no card do aparelho.",
       "en": "In <strong>HOST › DEVICES</strong>, tap <strong>ADVANCED</strong> on the device card.",
       "es": "En <strong>HOST › APARATOS</strong>, toca <strong>AVANZADO</strong> en la tarjeta del equipo."
      },
      {
       "pt": "Leia os avisos do alto: eles dizem, em linguagem simples, o que chamou atenção.",
       "en": "Read the notices at the top: they say, in plain language, what stood out.",
       "es": "Lee los avisos de arriba: dicen, en lenguaje simple, qué llamó la atención."
      },
      {
       "pt": "Rode os testes olhando para o aparelho. Quando um deles funcionar, grave o ajuste.",
       "en": "Run the tests while watching the device. When one of them works, save the setting.",
       "es": "Haz las pruebas mirando el equipo. Cuando una funcione, guarda el ajuste."
      }
     ],
     "shot": "host-avancado",
     "fields": [
      {
       "name": {
        "pt": "Primeiro, o canal",
        "en": "First, the channel",
        "es": "Primero, el canal"
       },
       "type": {
        "pt": "a causa mais comum",
        "en": "the most common cause",
        "es": "la causa más común"
       },
       "desc": {
        "pt": "<p>Com o <strong>FILTRO DO USB HOST</strong> desligado (o padrão), o aparelho recebe cada comando no canal original: confira se ele escuta o canal em que os seus comandos saem. Com o filtro ligado, tudo chega no <strong>canal 1</strong>.</p>",
        "en": "<p>With the <strong>USB HOST FILTER</strong> off (the default), the device gets each command on its original channel: check that it listens to the channel your commands go out on. With the filter on, everything arrives on <strong>channel 1</strong>.</p>",
        "es": "<p>Con el <strong>FILTRO DEL USB HOST</strong> desactivado (lo predeterminado), el equipo recibe cada comando en el canal original: revisa si escucha el canal en el que salen tus comandos. Con el filtro activado, todo llega en el <strong>canal 1</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Os números",
        "en": "The numbers",
        "es": "Los números"
       },
       "type": {
        "pt": "tráfego",
        "en": "traffic",
        "es": "tráfico"
       },
       "desc": {
        "pt": "<p>Quantas mensagens o aparelho <strong>aceitou</strong>, quantas deram <strong>erro</strong> e quantas ele mandou de volta. Aceitou sem erro e não reagiu? O problema está no que ele faz com elas: canal, porta ou configuração.</p>",
        "en": "<p>How many messages the device <strong>accepted</strong>, how many gave an <strong>error</strong> and how many it sent back. Accepted with no error and didn't react? The problem is in what it does with them: channel, port or settings.</p>",
        "es": "<p>Cuántos mensajes el equipo <strong>aceptó</strong>, cuántos dieron <strong>error</strong> y cuántos mandó de vuelta. ¿Aceptó sin error y no reaccionó? El problema está en lo que hace con ellos: canal, puerto o configuración.</p>"
       }
      },
      {
       "name": {
        "pt": "Os testes",
        "en": "The tests",
        "es": "Las pruebas"
       },
       "type": {
        "pt": "só para aquele aparelho",
        "en": "only for that device",
        "es": "solo para ese equipo"
       },
       "desc": {
        "pt": "<p><strong>ENVIAR</strong> um PC ou CC, <strong>VARRER AS 16 PORTAS</strong>, <strong>VARRER OS 16 CANAIS</strong>, <strong>PEDIR IDENTIDADE</strong>, <strong>ESCUTAR 10 s</strong> e, em aparelhos com mais de uma interface MIDI, <strong>TESTAR ESTA INTERFACE</strong>. O preset ou o efeito do aparelho pode mudar durante os testes.</p>",
        "en": "<p><strong>SEND</strong> a PC or CC, <strong>SWEEP THE 16 PORTS</strong>, <strong>SWEEP THE 16 CHANNELS</strong>, <strong>ASK IDENTITY</strong>, <strong>LISTEN 10 s</strong> and, on devices with more than one MIDI interface, <strong>TEST THIS INTERFACE</strong>. The device's preset or effect may change during the tests.</p>",
        "es": "<p><strong>ENVIAR</strong> un PC o CC, <strong>RECORRER LOS 16 PUERTOS</strong>, <strong>RECORRER LOS 16 CANALES</strong>, <strong>PEDIR IDENTIDAD</strong>, <strong>ESCUCHAR 10 s</strong> y, en equipos con más de una interfaz MIDI, <strong>PROBAR ESTA INTERFAZ</strong>. El preset o el efecto del equipo puede cambiar durante las pruebas.</p>"
       }
      },
      {
       "name": {
        "pt": "Ajuste gravado",
        "en": "Saved setting",
        "es": "Ajuste guardado"
       },
       "type": {
        "pt": "por modelo",
        "en": "per model",
        "es": "por modelo"
       },
       "desc": {
        "pt": "<p>Grave a porta MIDI, a interface ou <em>não mandar Bank Select</em>. Fica guardado no USB Host para aquele modelo. <strong>APAGAR AJUSTE</strong> volta ao padrão.</p>",
        "en": "<p>Save the MIDI port, the interface or <em>do not send Bank Select</em>. It's stored in the USB Host for that model. <strong>ERASE SETTING</strong> goes back to the default.</p>",
        "es": "<p>Guarda el puerto MIDI, la interfaz o <em>no enviar Bank Select</em>. Queda guardado en el USB Host para ese modelo. <strong>BORRAR AJUSTE</strong> vuelve al valor predeterminado.</p>"
       }
      },
      {
       "name": {
        "pt": "COPIAR RELATÓRIO",
        "en": "COPY REPORT",
        "es": "COPIAR INFORME"
       },
       "type": {
        "pt": "para o suporte",
        "en": "for support",
        "es": "para el soporte"
       },
       "desc": {
        "pt": "<p>Copia tudo em texto. O relatório dos aparelhos que você abriu também vai no backup feito em seguida.</p>",
        "en": "<p>Copies everything as text. The reports for the devices you opened are also included in the next backup you make.</p>",
        "es": "<p>Copia todo en texto. El informe de los equipos que abriste también va en el backup que hagas enseguida.</p>"
       }
      }
     ],
     "see": [
      "cfg-host",
      "cfg-suporte"
     ],
     "chip": {
      "pt": "suporte",
      "en": "support",
      "es": "soporte"
     },
     "words": "nao funciona nao obedece interface endpoint porta cabo identidade",
     "group": {
      "pt": "Placa e conexões",
      "en": "Board and connections",
      "es": "Placa y conexiones"
     },
     "nav": {
      "pt": "Pedal USB não obedece",
      "en": "USB pedal won’t respond",
      "es": "El pedal USB no obedece"
     }
    },
    {
     "id": "cfg-bluetooth",
     "title": {
      "pt": "BLUETOOTH — sem fio",
      "en": "BLUETOOTH — wireless",
      "es": "BLUETOOTH — inalámbrico"
     },
     "purpose": {
      "pt": "O Bluetooth mora no módulo USB Host e tem três funções — a diferença entre elas é quem procura quem. Três abas: <strong>STATUS</strong>, <strong>FUNÇÃO</strong> (liga, desliga e escolhe o papel) e <strong>FILTRO</strong>.",
      "en": "Bluetooth lives in the USB Host module and has three functions — the difference between them is who looks for whom. Three tabs: <strong>STATUS</strong>, <strong>FUNCTION</strong> (turns it on or off and picks its role) and <strong>FILTER</strong>.",
      "es": "El Bluetooth vive en el módulo USB Host y tiene tres funciones — la diferencia entre ellas es quién busca a quién. Tres pestañas: <strong>ESTADO</strong>, <strong>FUNCIÓN</strong> (lo enciende, lo apaga y elige el papel) y <strong>FILTRO</strong>."
     },
     "shot": "cfg-bluetooth",
     "fields": [
      {
       "name": {
        "pt": "TECLADO",
        "en": "KEYBOARD",
        "es": "TECLADO"
       },
       "type": {
        "pt": "aba FUNÇÃO",
        "en": "FUNCTION tab",
        "es": "pestaña FUNCIÓN"
       },
       "desc": {
        "pt": "<p>A controladora vira um teclado Bluetooth: os CCs viram teclas e atalhos, para controlar programas que não entendem MIDI (partitura, gravador, slides).</p>",
        "en": "<p>The controller becomes a Bluetooth keyboard: CCs become keys and shortcuts, to control programs that don't understand MIDI (sheet music, recorders, slides).</p>",
        "es": "<p>La controladora se convierte en un teclado Bluetooth: los CC se convierten en teclas y atajos, para controlar programas que no entienden MIDI (partituras, grabadores, diapositivas).</p>"
       }
      },
      {
       "name": {
        "pt": "MIDI",
        "en": "MIDI",
        "es": "MIDI"
       },
       "type": {
        "pt": "aba FUNÇÃO",
        "en": "FUNCTION tab",
        "es": "pestaña FUNCIÓN"
       },
       "desc": {
        "pt": "<p>Vira uma interface MIDI sem fio chamada BFMiDi e espera: use quando quem procura é o outro aparelho (celular, tablet, computador).</p>",
        "en": "<p>It becomes a wireless MIDI interface called BFMiDi and waits: use it when the other device is the one doing the searching (phone, tablet, computer).</p>",
        "es": "<p>Se convierte en una interfaz MIDI inalámbrica llamada BFMiDi y espera: úsala cuando quien busca es el otro equipo (celular, tablet, computadora).</p>"
       }
      },
      {
       "name": {
        "pt": "PEDAL",
        "en": "PEDAL",
        "es": "PEDAL"
       },
       "type": {
        "pt": "aba FUNÇÃO",
        "en": "FUNCTION tab",
        "es": "pestaña FUNCIÓN"
       },
       "desc": {
        "pt": "<p>A controladora procura um pedal Bluetooth MIDI que esteja anunciando e conecta nele, para ganhar footswitches sem fio. Também é a função que conecta os <strong>MiniLoops</strong>, até três ao mesmo tempo.</p>",
        "en": "<p>The controller looks for a Bluetooth MIDI pedal that's advertising and connects to it, so you get wireless footswitches. It is also the function that connects the <strong>MiniLoops</strong>, up to three at the same time.</p>",
        "es": "<p>La controladora busca un pedal Bluetooth MIDI que se esté anunciando y se conecta a él, para sumar footswitches inalámbricos. También es la función que conecta los <strong>MiniLoops</strong>, hasta tres al mismo tiempo.</p>"
       }
      },
      {
       "name": {
        "pt": "Filtro MIDI do Bluetooth",
        "en": "Bluetooth MIDI filter",
        "es": "Filtro MIDI del Bluetooth"
       },
       "type": {
        "pt": "aba FILTRO",
        "en": "FILTER tab",
        "es": "pestaña FILTRO"
       },
       "desc": {
        "pt": "<p>O Bluetooth tem o próprio filtro de canal (OMNI deixa passar todos), separado do filtro dos aparelhos USB.</p>",
        "en": "<p>Bluetooth has its own channel filter (OMNI lets everything through), separate from the USB devices' filter.</p>",
        "es": "<p>El Bluetooth tiene su propio filtro de canal (OMNI deja pasar todos), separado del filtro de los equipos USB.</p>"
       }
      }
     ],
     "group": {
      "pt": "Placa e conexões",
      "en": "Board and connections",
      "es": "Placa y conexiones"
     },
     "nav": {
      "pt": "BLUETOOTH",
      "en": "BLUETOOTH",
      "es": "BLUETOOTH"
     }
    },
    {
     "id": "cfg-editor",
     "title": {
      "pt": "EDITOR — salvamento, Tela Estendida, tema e idioma",
      "en": "EDITOR — saving, Extended Screen, theme and language",
      "es": "EDITOR — guardado, Pantalla Extendida, tema e idioma"
     },
     "purpose": {
      "pt": "Ajustes do editor, não da controladora: eles ficam no aparelho onde você abriu.",
      "en": "Settings for the editor, not the controller: they stay on the device where you opened it.",
      "es": "Ajustes del editor, no de la controladora: quedan en el dispositivo donde lo abriste."
     },
     "shot": "cfg-editor",
     "fields": [
      {
       "name": {
        "pt": "SALVAMENTO AUTOMÁTICO",
        "en": "AUTO SAVE",
        "es": "GUARDADO AUTOMÁTICO"
       },
       "type": {
        "pt": "aba GERAL",
        "en": "GENERAL tab",
        "es": "pestaña GENERAL"
       },
       "desc": {
        "pt": "<p>Ligado (o padrão), o editor grava sozinho menos de um segundo depois de cada alteração. Desligado, nada é gravado até você tocar em salvar — e sair do preset descarta a alteração.</p>",
        "en": "<p>On (the default), the editor saves on its own less than a second after each change. Off, nothing is saved until you tap save — and leaving the preset discards the change.</p>",
        "es": "<p>Activado (el predeterminado), el editor graba solo menos de un segundo después de cada cambio. Desactivado, nada se graba hasta que tocas guardar — y salir del preset descarta el cambio.</p>"
       }
      },
      {
       "name": {
        "pt": "TELA ESTENDIDA",
        "en": "EXTENDED SCREEN",
        "es": "PANTALLA EXTENDIDA"
       },
       "type": {
        "pt": "aba GERAL",
        "en": "GENERAL tab",
        "es": "pestaña GENERAL"
       },
       "desc": {
        "pt": "<p>Nos aplicativos e no site. <strong>INICIAR TELA ESTENDIDA AUTOMATICAMENTE</strong>: ligado, o app já abre no palco; para voltar ao editor, é só sair dele. <strong>ABRIR EM</strong> diz em qual tela: <strong>PERGUNTAR AO ABRIR</strong> (o padrão), <strong>PALCO BFMIDI</strong>, <strong>PALCO ESPECIAL</strong>, <strong>SETLIST</strong> ou <strong>O ÚLTIMO USADO</strong>.</p><p>Os botões MODO PALCO e SETLIST da tela PRESET abrem direto, sem perguntar. O MODO PALCO segue daqui só o PALCO ESPECIAL e O ÚLTIMO USADO.</p>",
        "en": "<p>In the apps and on the website. <strong>START EXTENDED SCREEN AUTOMATICALLY</strong>: when on, the app opens straight on the stage; to get back to the editor, just leave it. <strong>OPEN ON</strong> says which screen: <strong>ASK WHEN OPENING</strong> (the default), <strong>BFMIDI STAGE</strong>, <strong>SPECIAL STAGE</strong>, <strong>SETLIST</strong> or <strong>LAST USED</strong>.</p><p>The STAGE MODE and SETLIST buttons on the PRESET screen open right away, without asking. From here, STAGE MODE only follows SPECIAL STAGE and LAST USED.</p>",
        "es": "<p>En las apps y en el sitio. <strong>INICIAR PANTALLA EXTENDIDA AUTOMÁTICAMENTE</strong>: encendido, la app abre directo en el escenario; para volver al editor, solo sal de él. <strong>ABRIR EN</strong> dice en qué pantalla: <strong>PREGUNTAR AL ABRIR</strong> (el predeterminado), <strong>ESCENARIO BFMIDI</strong>, <strong>ESCENARIO ESPECIAL</strong>, <strong>SETLIST</strong> o <strong>EL ÚLTIMO USADO</strong>.</p><p>Los botones MODO ESCENARIO y SETLIST de la pantalla PRESET abren directo, sin preguntar. El MODO ESCENARIO sigue de aquí solo el ESCENARIO ESPECIAL y EL ÚLTIMO USADO.</p>"
       }
      },
      {
       "name": {
        "pt": "TEMA",
        "en": "THEME",
        "es": "TEMA"
       },
       "type": {
        "pt": "aba APARÊNCIA",
        "en": "APPEARANCE tab",
        "es": "pestaña APARIENCIA"
       },
       "desc": {
        "pt": "<p><strong>CLARO</strong> ou <strong>ESCURO</strong>, com o mesmo acabamento de aço e vidro. O aplicativo pergunta qual você prefere ao abrir; marque <strong>Não mostrar novamente</strong> para ele parar de perguntar.</p>",
        "en": "<p><strong>LIGHT</strong> or <strong>DARK</strong>, with the same steel and glass finish. The app asks which one you prefer when it opens; tick <strong>Don’t show this again</strong> to stop it from asking.</p>",
        "es": "<p><strong>CLARO</strong> u <strong>OSCURO</strong>, con el mismo acabado de acero y vidrio. La aplicación pregunta cuál prefieres al abrir; marca <strong>No volver a mostrar</strong> para que deje de preguntar.</p>"
       },
       "shot": "tema-popup"
      },
      {
       "name": {
        "pt": "IDIOMA DA INTERFACE",
        "en": "INTERFACE LANGUAGE",
        "es": "IDIOMA DE LA INTERFAZ"
       },
       "type": {
        "pt": "aba APARÊNCIA",
        "en": "APPEARANCE tab",
        "es": "pestaña APARIENCIA"
       },
       "desc": {
        "pt": "<p>Português, English ou Español. A tela da controladora permanece em inglês. O editor aberto pela própria controladora (<code>bfmidi.local</code>) tem só português, para sobrar memória; os aplicativos e o site têm os três.</p>",
        "en": "<p>Português, English or Español. The controller's screen stays in English. The editor opened from the controller itself (<code>bfmidi.local</code>) is in Portuguese only, to save memory; the apps and the website have all three.</p>",
        "es": "<p>Português, English o Español. La pantalla de la controladora permanece en inglés. El editor que se abre desde la propia controladora (<code>bfmidi.local</code>) solo tiene portugués, para ahorrar memoria; las aplicaciones y el sitio tienen los tres.</p>"
       }
      },
      {
       "name": {
        "pt": "ATALHOS",
        "en": "SHORTCUTS",
        "es": "ATAJOS"
       },
       "type": {
        "pt": "aba ATALHOS",
        "en": "SHORTCUTS tab",
        "es": "pestaña ATAJOS"
       },
       "desc": {
        "pt": "<p>Só no editor aberto pela própria controladora: um interruptor para cada destino do menu, e os ligados viram botões no card PRINCIPAL.</p>",
        "en": "<p>Only in the editor opened from the controller itself: one switch for each menu destination, and the ones that are on become buttons on the MAIN card.</p>",
        "es": "<p>Solo en el editor que se abre desde la propia controladora: un interruptor para cada destino del menú, y los activados se convierten en botones en la tarjeta PRINCIPAL.</p>"
       }
      }
     ],
     "group": {
      "pt": "Manutenção",
      "en": "Maintenance",
      "es": "Mantenimiento"
     },
     "nav": {
      "pt": "EDITOR",
      "en": "EDITOR",
      "es": "EDITOR"
     }
    },
    {
     "id": "cfg-atualizar",
     "title": {
      "pt": "ATUALIZAR — a controladora e o USB Host",
      "en": "UPDATES — the controller and the USB Host",
      "es": "ACTUALIZAR — la controladora y el USB Host"
     },
     "purpose": {
      "pt": "Uma página só atualiza tudo: a controladora, o editor que mora nela e o USB Host. Ela guarda os seus presets antes e devolve no fim. Leva poucos minutos.",
      "en": "A single page updates everything: the controller, the editor that lives in it and the USB Host. It saves your presets first and puts them back at the end. It takes a few minutes.",
      "es": "Una sola página actualiza todo: la controladora, el editor que vive en ella y el USB Host. Guarda tus presets antes y los devuelve al final. Lleva pocos minutos."
     },
     "howto": [
      {
       "pt": "No computador, abra o <a href=\"https://bffx-updates.github.io/Update_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">atualizador online</a> no <strong>Chrome</strong> ou no <strong>Edge</strong>. (No editor, <strong>CONFIGURAÇÕES › ATUALIZAR</strong> confere as versões e tem o botão que abre essa página.)",
       "en": "On a computer, open the <a href=\"https://bffx-updates.github.io/Update_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">online updater</a> in <strong>Chrome</strong> or <strong>Edge</strong>. (In the editor, <strong>SETTINGS › UPDATES</strong> checks the versions and has the button that opens this page.)",
       "es": "En la computadora, abre el <a href=\"https://bffx-updates.github.io/Update_BFMiDi_v17/\" target=\"_blank\" rel=\"noopener\">actualizador online</a> en <strong>Chrome</strong> o en <strong>Edge</strong>. (En el editor, <strong>CONFIGURACIÓN › ACTUALIZAR</strong> revisa las versiones y tiene el botón que abre esa página.)"
      },
      {
       "pt": "Ligue o cabo USB na porta <strong>DEVICE</strong> da controladora, com a fonte de 9 V ligada. Feche o editor, se ele estiver usando o cabo.",
       "en": "Plug the USB cable into the controller's <strong>DEVICE</strong> port, with the 9 V power supply on. Close the editor if it's using the cable.",
       "es": "Conecta el cable USB en el puerto <strong>DEVICE</strong> de la controladora, con la fuente de 9 V conectada. Cierra el editor, si está usando el cable."
      },
      {
       "pt": "Clique em <strong>Procurar a controladora</strong>. Na janela do navegador, escolha a <strong>BFMiDi</strong> e clique em <strong>Conectar</strong>. A página mostra o modelo e as versões.",
       "en": "Click <strong>Procurar a controladora</strong> (Find the controller). In the browser window, choose the <strong>BFMiDi</strong> and click <strong>Connect</strong>. The page shows the model and the versions.",
       "es": "Haz clic en <strong>Procurar a controladora</strong> (buscar la controladora). En la ventana del navegador, elige la <strong>BFMiDi</strong> y haz clic en <strong>Conectar</strong>. La página muestra el modelo y las versiones."
      },
      {
       "pt": "Clique no botão azul (<strong>Atualizar tudo</strong>) e não tire o cabo. No meio do caminho o navegador pode pedir uma confirmação: clique em <strong>Abrir a janela</strong>, escolha a linha que aparece e clique em <strong>Conectar</strong>.",
       "en": "Click the blue button (<strong>Atualizar tudo</strong>, Update everything) and don't unplug the cable. Halfway through, the browser may ask for a confirmation: click <strong>Abrir a janela</strong> (Open the window), choose the line that appears and click <strong>Connect</strong>.",
       "es": "Haz clic en el botón azul (<strong>Atualizar tudo</strong>, actualizar todo) y no quites el cable. A mitad de camino el navegador puede pedir una confirmación: haz clic en <strong>Abrir a janela</strong> (abrir la ventana), elige la línea que aparece y haz clic en <strong>Conectar</strong>."
      },
      {
       "pt": "Espere a página chegar em <strong>Pronto</strong>: a controladora já ligou de novo, com os seus presets.",
       "en": "Wait until the page reaches <strong>Pronto</strong> (Done): the controller has already restarted, with your presets.",
       "es": "Espera a que la página llegue a <strong>Pronto</strong> (listo): la controladora ya se encendió de nuevo, con tus presets."
      }
     ],
     "shot": "upd-identificada",
     "fields": [
      {
       "name": {
        "pt": "Os passos na tela",
        "en": "The steps on screen",
        "es": "Los pasos en la pantalla"
       },
       "type": {
        "pt": "conectar → pronto",
        "en": "connect → done",
        "es": "conectar → listo"
       },
       "desc": {
        "pt": "<p><strong>Conectar</strong>, <strong>Identificar</strong> (lê o modelo e as versões), <strong>Preparar</strong> (baixa e confere os arquivos e guarda os seus dados), <strong>Gravar</strong>, <strong>USB Host</strong> (quando ele também tem versão nova) e <strong>Pronto</strong>. Uma única barra mostra o andamento da atualização inteira, e as novidades da versão passam na tela enquanto você espera. Durante a gravação a tela da controladora pode ficar parada ou apagada: é normal.</p>",
        "en": "<p><strong>Conectar</strong> (connect), <strong>Identificar</strong> (identify: reads the model and the versions), <strong>Preparar</strong> (prepare: downloads and checks the files and saves your data), <strong>Gravar</strong> (write), <strong>USB Host</strong> (when it also has a new version) and <strong>Pronto</strong> (done). A single bar shows the progress of the whole update, and what's new in the version plays on screen while you wait. While it's writing, the controller's screen may freeze or go dark: that's normal.</p>",
        "es": "<p><strong>Conectar</strong>, <strong>Identificar</strong> (lee el modelo y las versiones), <strong>Preparar</strong> (descarga y verifica los archivos y guarda tus datos), <strong>Gravar</strong> (grabar), <strong>USB Host</strong> (cuando también tiene versión nueva) y <strong>Pronto</strong> (listo). Una sola barra muestra el avance de toda la actualización, y las novedades de la versión pasan en la pantalla mientras esperas. Durante la grabación la pantalla de la controladora puede quedar congelada o apagada: es normal.</p>"
       },
       "shot": "upd-gravar"
      },
      {
       "name": {
        "pt": "Os seus presets",
        "en": "Your presets",
        "es": "Tus presets"
       },
       "type": {
        "pt": "backup automático",
        "en": "automatic backup",
        "es": "backup automático"
       },
       "desc": {
        "pt": "<p>A página copia presets, imagens, ícones e aparelhos personalizados antes de gravar e devolve tudo no fim. As configurações globais e a sua rede Wi-Fi nem são tocadas. Se a devolução falhar, ela baixa a cópia em arquivo, para você usar em <strong>BACKUP › RESTAURAR</strong>.</p>",
        "en": "<p>The page copies presets, images, icons and custom devices before writing and puts everything back at the end. The global settings and your Wi-Fi network aren't touched at all. If putting them back fails, it downloads the copy as a file, for you to use in <strong>BACKUP › RESTORE</strong>.</p>",
        "es": "<p>La página copia presets, imágenes, íconos y aparatos personalizados antes de grabar y devuelve todo al final. La configuración global y tu red Wi-Fi ni se tocan. Si la devolución falla, descarga la copia en un archivo, para que lo uses en <strong>BACKUP › RESTAURAR</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "O USB Host vai junto",
        "en": "The USB Host goes along",
        "es": "El USB Host va junto"
       },
       "type": {
        "pt": "BFMIDI-3 e BFMIDI-S3",
        "en": "BFMIDI-3 and BFMIDI-S3",
        "es": "BFMIDI-3 y BFMIDI-S3"
       },
       "desc": {
        "pt": "<p>Pelo mesmo cabo, sem trocar nada de lugar: depois da controladora, clique em <strong>Atualizar o USB Host</strong>. Se houver um cabo no <strong>MIDI OUT</strong>, tire durante essa parte.</p>",
        "en": "<p>Through the same cable, without moving anything: after the controller, click <strong>Atualizar o USB Host</strong> (Update the USB Host). If there's a cable in <strong>MIDI OUT</strong>, unplug it during this part.</p>",
        "es": "<p>Por el mismo cable, sin mover nada de lugar: después de la controladora, haz clic en <strong>Atualizar o USB Host</strong> (actualizar el USB Host). Si hay un cable en el <strong>MIDI OUT</strong>, quítalo durante esa parte.</p>"
       }
      },
      {
       "name": {
        "pt": "Atualizar um item só",
        "en": "Update just one item",
        "es": "Actualizar un solo ítem"
       },
       "type": {
        "pt": "ao lado das versões",
        "en": "next to the versions",
        "es": "al lado de las versiones"
       },
       "desc": {
        "pt": "<p>Na tela de identificação, use <strong>Só a controladora</strong> ou <strong>Só o USB Host</strong>, ao lado das versões. Com tudo em dia, no mesmo lugar aparecem <strong>Reinstalar</strong> e <strong>Regravar</strong>.</p>",
        "en": "<p>On the identification screen, use <strong>Só a controladora</strong> (Controller only) or <strong>Só o USB Host</strong> (USB Host only), next to the versions. When everything is up to date, <strong>Reinstalar</strong> (Reinstall) and <strong>Regravar</strong> (Rewrite) appear in the same place.</p>",
        "es": "<p>En la pantalla de identificación, usa <strong>Só a controladora</strong> (solo la controladora) o <strong>Só o USB Host</strong> (solo el USB Host), al lado de las versiones. Con todo al día, en el mismo lugar aparecen <strong>Reinstalar</strong> y <strong>Regravar</strong> (regrabar).</p>"
       }
      },
      {
       "name": {
        "pt": "A tela do editor",
        "en": "The editor screen",
        "es": "La pantalla del editor"
       },
       "type": {
        "pt": "CONFIGURAÇÕES › ATUALIZAR",
        "en": "SETTINGS › UPDATES",
        "es": "CONFIGURACIÓN › ACTUALIZAR"
       },
       "desc": {
        "pt": "<p>Mostra a versão instalada e a publicada da controladora e do USB Host. <strong>ABRIR O ATUALIZADOR</strong> leva à página, <strong>COPIAR LINK</strong> serve para abrir no computador, e <strong>NOTAS DE VERSÃO</strong> lista o que mudou em cada versão.</p>",
        "en": "<p>Shows the installed and the published version of the controller and the USB Host. <strong>OPEN THE UPDATER</strong> takes you to the page, <strong>COPY LINK</strong> is for opening it on a computer, and <strong>RELEASE NOTES</strong> lists what changed in each version.</p>",
        "es": "<p>Muestra la versión instalada y la publicada de la controladora y del USB Host. <strong>ABRIR EL ACTUALIZADOR</strong> lleva a la página, <strong>COPIAR ENLACE</strong> sirve para abrirla en la computadora, y <strong>NOTAS DE VERSIÓN</strong> muestra lo que cambió en cada versión.</p>"
       },
       "shot": "cfg-atualizar"
      },
      {
       "name": {
        "pt": "Notas de versão",
        "en": "Release notes",
        "es": "Notas de versión"
       },
       "type": {
        "pt": "histórico",
        "en": "history",
        "es": "historial"
       },
       "desc": {
        "pt": "<p>A mesma lista da <a href=\"#novidades\">linha do tempo deste manual</a>, com a versão instalada marcada.</p>",
        "en": "<p>The same list as <a href=\"#novidades\">this manual's timeline</a>, with the installed version marked.</p>",
        "es": "<p>La misma lista de la <a href=\"#novidades\">línea de tiempo de este manual</a>, con la versión instalada marcada.</p>"
       },
       "shot": "cfg-notas"
      },
      {
       "name": {
        "pt": "Os aplicativos",
        "en": "The apps",
        "es": "Las aplicaciones"
       },
       "type": {
        "pt": "lojas",
        "en": "stores",
        "es": "tiendas"
       },
       "desc": {
        "pt": "<p>Quem atualiza o aplicativo é a loja (Google Play, App Store, Microsoft Store). Mantenha o aplicativo e a controladora em dia: um recurso novo costuma precisar dos dois.</p>",
        "en": "<p>The store updates the app (Google Play, App Store, Microsoft Store). Keep both the app and the controller up to date: a new feature usually needs both.</p>",
        "es": "<p>La aplicación la actualiza la tienda (Google Play, App Store, Microsoft Store). Mantén la aplicación y la controladora al día: una función nueva suele necesitar las dos.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "No celular e no Safari a página só avisa onde abrir: a atualização precisa do cabo e do Chrome ou Edge num computador.",
       "en": "On a phone and in Safari the page only tells you where to open it: the update needs the cable and Chrome or Edge on a computer.",
       "es": "En el celular y en Safari la página solo avisa dónde abrirla: la actualización necesita el cable y Chrome o Edge en una computadora."
      }
     ],
     "see": [
      "cfg-atualizar-host",
      "cfg-backup",
      "acesso-usb"
     ],
     "group": {
      "pt": "Manutenção",
      "en": "Maintenance",
      "es": "Mantenimiento"
     },
     "nav": {
      "pt": "ATUALIZAR",
      "en": "UPDATE",
      "es": "ACTUALIZAR"
     }
    },
    {
     "id": "cfg-atualizar-host",
     "title": {
      "pt": "A atualização parou no meio — e outras saídas",
      "en": "The update stopped halfway — and other ways out",
      "es": "La actualización se detuvo a la mitad — y otras salidas"
     },
     "purpose": {
      "pt": "Quase tudo se resolve tentando de novo na mesma página. Aqui está o que fazer em cada caso, inclusive sem internet e no Windows que não abre a porta.",
      "en": "Almost everything is solved by trying again on the same page. Here's what to do in each case, including without internet and on a Windows PC that won't open the port.",
      "es": "Casi todo se resuelve intentando de nuevo en la misma página. Aquí está qué hacer en cada caso, incluso sin internet y en el Windows que no abre el puerto."
     },
     "howto": [],
     "shot": "upd-host",
     "fields": [
      {
       "name": {
        "pt": "Parou no meio",
        "en": "Stopped halfway",
        "es": "Se detuvo a la mitad"
       },
       "type": {
        "pt": "socorro",
        "en": "help",
        "es": "rescate"
       },
       "desc": {
        "pt": "<p>Não desligue a controladora. Toque em <strong>Tentar de novo</strong>: a página retoma de onde dá. A cópia dos seus dados fica guardada no navegador até ser devolvida.</p>",
        "en": "<p>Don't turn off the controller. Click <strong>Tentar de novo</strong> (Try again): the page picks up from where it can. The copy of your data stays in the browser until it's put back.</p>",
        "es": "<p>No apagues la controladora. Toca <strong>Tentar de novo</strong> (intentar de nuevo): la página retoma desde donde se pueda. La copia de tus datos queda guardada en el navegador hasta que se devuelva.</p>"
       }
      },
      {
       "name": {
        "pt": "A porta não aparece ou não abre",
        "en": "The port doesn't appear or won't open",
        "es": "El puerto no aparece o no abre"
       },
       "type": {
        "pt": "porta USB",
        "en": "USB port",
        "es": "puerto USB"
       },
       "desc": {
        "pt": "<p>Feche o editor e qualquer programa que use a porta. Troque a porta USB ou o cabo (precisa ser cabo de dados) e ligue direto no computador, sem hub. No Windows, reinicie o navegador inteiro.</p>",
        "en": "<p>Close the editor and any program using the port. Try another USB port or cable (it must be a data cable) and plug straight into the computer, without a hub. On Windows, restart the whole browser.</p>",
        "es": "<p>Cierra el editor y cualquier programa que use el puerto. Cambia el puerto USB o el cable (tiene que ser un cable de datos) y conéctalo directo a la computadora, sin hub. En Windows, reinicia el navegador entero.</p>"
       }
      },
      {
       "name": {
        "pt": "“Apareceram duas linhas?”",
        "en": "“Apareceram duas linhas?” (Did two lines appear?)",
        "es": "“Apareceram duas linhas?” (¿Aparecieron dos líneas?)"
       },
       "type": {
        "pt": "dois aparelhos",
        "en": "two devices",
        "es": "dos equipos"
       },
       "desc": {
        "pt": "<p>Com o USB Host ligado por outro cabo aparecem duas linhas parecidas. A página confere o aparelho antes de gravar e pede de novo se for o errado: nada é gravado no lugar errado.</p>",
        "en": "<p>With the USB Host connected by another cable, two similar lines appear. The page checks the device before writing and asks again if it's the wrong one: nothing is written to the wrong place.</p>",
        "es": "<p>Con el USB Host conectado por otro cable aparecen dos líneas parecidas. La página verifica el equipo antes de grabar y vuelve a pedirlo si es el equivocado: nada se graba en el lugar equivocado.</p>"
       }
      },
      {
       "name": {
        "pt": "Ferramentas",
        "en": "Ferramentas (Tools)",
        "es": "Ferramentas (Herramientas)"
       },
       "type": {
        "pt": "botão do topo",
        "en": "button at the top",
        "es": "botón de arriba"
       },
       "desc": {
        "pt": "<p>Reúne o que o suporte pode pedir: regravar, reiniciar, colocar em modo de gravação, gravar o USB Host direto pela porta HOST, baixar o backup guardado e <strong>Por que não liga?</strong>, que descobre por que uma controladora não inicia.</p>",
        "en": "<p>Gathers what support may ask for: rewrite, restart, put into write mode, write the USB Host directly through the HOST port, download the saved backup and <strong>Por que não liga?</strong> (Why won't it start?), which finds out why a controller doesn't start.</p>",
        "es": "<p>Reúne lo que el soporte puede pedir: regrabar, reiniciar, poner en modo de grabación, grabar el USB Host directo por el puerto HOST, descargar el backup guardado y <strong>Por que não liga?</strong> (¿Por qué no enciende?), que descubre por qué una controladora no inicia.</p>"
       }
      },
      {
       "name": {
        "pt": "Instalador para Windows",
        "en": "Installer for Windows",
        "es": "Instalador para Windows"
       },
       "type": {
        "pt": "sem internet no palco",
        "en": "no internet at the venue",
        "es": "sin internet en el escenario"
       },
       "desc": {
        "pt": "<p>Em <strong>Ferramentas</strong> há também um programa que leva os arquivos dentro dele e atualiza sem navegador e sem internet. <strong>Ele apaga tudo antes de gravar</strong>: presets, imagens, configurações e a rede Wi-Fi. Faça antes um backup no editor (<strong>CONFIGURAÇÕES › BACKUP</strong>) e restaure depois.</p>",
        "en": "<p>In <strong>Ferramentas</strong> (Tools) there's also a program that carries the files inside it and updates without a browser and without internet. <strong>It erases everything before writing</strong>: presets, images, settings and the Wi-Fi network. Make a backup in the editor first (<strong>SETTINGS › BACKUP</strong>) and restore it afterwards.</p>",
        "es": "<p>En <strong>Ferramentas</strong> (Herramientas) hay también un programa que lleva los archivos adentro y actualiza sin navegador y sin internet. <strong>Borra todo antes de grabar</strong>: presets, imágenes, configuración y la red Wi-Fi. Haz antes un backup en el editor (<strong>CONFIGURACIÓN › BACKUP</strong>) y restáuralo después.</p>"
       }
      },
      {
       "name": {
        "pt": "Conferir se entrou",
        "en": "Check that it worked",
        "es": "Verificar si entró"
       },
       "type": {
        "pt": "tela de abertura",
        "en": "startup screen",
        "es": "pantalla de inicio"
       },
       "desc": {
        "pt": "<p>Ao ligar, a controladora mostra o modelo e, no centro da tela, a versão do firmware: a 17.0 aparece como 17. É o jeito mais rápido de conferir.</p>",
        "en": "<p>When it turns on, the controller shows the model and, in the center of the screen, the firmware version: 17.0 appears as 17. It's the quickest way to check.</p>",
        "es": "<p>Al encender, la controladora muestra el modelo y, en el centro de la pantalla, la versión del firmware: la 17.0 aparece como 17. Es la forma más rápida de verificar.</p>"
       }
      }
     ],
     "notes": [],
     "see": [
      "cfg-atualizar",
      "cfg-suporte",
      "adv-socorro"
     ],
     "group": {
      "pt": "Manutenção",
      "en": "Maintenance",
      "es": "Mantenimiento"
     },
     "nav": {
      "pt": "Se a atualização parar",
      "en": "If the update stops",
      "es": "Si la actualización se detiene"
     }
    },
    {
     "id": "cfg-backup",
     "title": {
      "pt": "BACKUP — cópia e restauração",
      "en": "BACKUP — copy and restore",
      "es": "BACKUP — copia y restauración"
     },
     "purpose": {
      "pt": "Guardar o seu trabalho num arquivo e trazer de volta quando precisar — uma aba para cada tamanho: <strong>COMPLETO</strong> (o pedal inteiro), <strong>BANCO</strong> e <strong>PRESET</strong>.",
      "en": "Save your work to a file and bring it back when you need it — one tab for each size: <strong>FULL</strong> (the whole pedal), <strong>BANK</strong> and <strong>PRESET</strong>.",
      "es": "Guardar tu trabajo en un archivo y traerlo de vuelta cuando lo necesites — una pestaña para cada tamaño: <strong>COMPLETO</strong> (el pedal entero), <strong>BANCO</strong> y <strong>PRESET</strong>."
     },
     "shot": "cfg-backup",
     "fields": [
      {
       "name": {
        "pt": "BACKUP COMPLETO",
        "en": "FULL BACKUP",
        "es": "BACKUP COMPLETO"
       },
       "type": {
        "pt": "aba COMPLETO",
        "en": "FULL tab",
        "es": "pestaña COMPLETO"
       },
       "desc": {
        "pt": "<p>Todos os presets. Escolha incluir imagens e ícones (o arquivo fica bem maior, mas é a cópia de verdade) e as configurações globais (placa, cores, controles, aparelhos personalizados). <strong>FAZER CÓPIA</strong> baixa o arquivo; <strong>RESTAURAR</strong> traz de volta. O arquivo leva também a saúde da controladora e os últimos movimentos.</p>",
        "en": "<p>All the presets. Choose whether to include images and icons (the file gets much bigger, but it's the real copy) and the global settings (board, colors, controls, custom devices). <strong>BACK UP</strong> downloads the file; <strong>RESTORE</strong> brings it back. The file also carries the controller's health and the recent changes.</p>",
        "es": "<p>Todos los presets. Elige si incluir imágenes e íconos (el archivo queda bastante más grande, pero es la copia de verdad) y la configuración global (placa, colores, controles, aparatos personalizados). <strong>HACER COPIA</strong> descarga el archivo; <strong>RESTAURAR</strong> lo trae de vuelta. El archivo lleva también la salud de la controladora y los últimos cambios.</p>"
       }
      },
      {
       "name": {
        "pt": "EXPORTAR PERFORMANCE",
        "en": "EXPORT PERFORMANCE",
        "es": "EXPORTAR PERFORMANCE"
       },
       "type": {
        "pt": "aba BANCO",
        "en": "BANK tab",
        "es": "pestaña BANCO"
       },
       "desc": {
        "pt": "<p>Exporta ou importa um banco inteiro — os seis presets de um show — levando só as imagens e ícones que ele usa. Ao importar você escolhe o banco de destino, que é substituído.</p>",
        "en": "<p>Exports or imports a whole bank — the six presets of a show — taking along only the images and icons it uses. When importing, you choose the destination bank, which gets replaced.</p>",
        "es": "<p>Exporta o importa un banco entero — los seis presets de un show — llevando solo las imágenes e íconos que usa. Al importar, eliges el banco de destino, que se reemplaza.</p>"
       }
      },
      {
       "name": {
        "pt": "PRESET ÚNICO",
        "en": "SINGLE PRESET",
        "es": "PRESET ÚNICO"
       },
       "type": {
        "pt": "aba PRESET",
        "en": "PRESET tab",
        "es": "pestaña PRESET"
       },
       "desc": {
        "pt": "<p>Exporta ou importa um preset só (sem imagens), para levar uma música de um pedal para outro.</p>",
        "en": "<p>Exports or imports a single preset (no images), to take a song from one pedal to another.</p>",
        "es": "<p>Exporta o importa un solo preset (sin imágenes), para llevar una canción de un pedal a otro.</p>"
       }
      },
      {
       "name": {
        "pt": "SETLIST",
        "en": "SETLIST",
        "es": "SETLIST"
       },
       "type": {
        "pt": "aba SETLIST",
        "en": "SETLIST tab",
        "es": "pestaña SETLIST"
       },
       "desc": {
        "pt": "<p>Nos aplicativos e no site: a cópia das suas músicas e setlists, que moram no aparelho e não na controladora. Veja <a href=\"#setlist/palco-setlist-backup\">Backup do setlist</a>.</p>",
        "en": "<p>In the apps and on the website: the copy of your songs and setlists, which live on your device and not on the controller. See <a href=\"#setlist/palco-setlist-backup\">Setlist backup</a>.</p>",
        "es": "<p>En las aplicaciones y en el sitio: la copia de tus canciones y setlists, que viven en el dispositivo y no en la controladora. Mira <a href=\"#setlist/palco-setlist-backup\">Backup del setlist</a>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Guarde os arquivos fora do celular (nuvem, computador). Um backup que mora só no aparelho que pode quebrar não é um backup.",
       "en": "Keep your files somewhere other than your phone (cloud, computer). A backup that lives only on the device that can break isn't a backup.",
       "es": "Guarda los archivos fuera del celular (nube, computadora). Un backup que vive solo en el aparato que se puede romper no es un backup."
      }
     ],
     "see": [
      "adv-backup-view",
      "cfg-restaurar"
     ],
     "group": {
      "pt": "Manutenção",
      "en": "Maintenance",
      "es": "Mantenimiento"
     },
     "nav": {
      "pt": "BACKUP",
      "en": "BACKUP",
      "es": "BACKUP"
     }
    },
    {
     "id": "cfg-testes",
     "title": {
      "pt": "TESTES — diagnóstico e monitor MIDI",
      "en": "TESTS — diagnostics and MIDI monitor",
      "es": "PRUEBAS — diagnóstico y monitor MIDI"
     },
     "purpose": {
      "pt": "Descobrir se o problema é o cabo, o canal ou o comando — sem montar preset nenhum. Três abas: <strong>HARDWARE</strong>, <strong>DISPARO</strong> e <strong>MONITOR</strong>.",
      "en": "Find out whether the problem is the cable, the channel or the command — without setting up any preset. Three tabs: <strong>HARDWARE</strong>, <strong>SEND</strong> and <strong>MONITOR</strong>.",
      "es": "Descubrir si el problema es el cable, el canal o el comando — sin armar ningún preset. Tres pestañas: <strong>HARDWARE</strong>, <strong>ENVÍO</strong> y <strong>MONITOR</strong>."
     },
     "shot": "cfg-testes",
     "fields": [
      {
       "name": {
        "pt": "TESTE DE HARDWARE",
        "en": "HARD TEST",
        "es": "PRUEBA DE HARDWARE"
       },
       "type": {
        "pt": "aba HARDWARE",
        "en": "HARDWARE tab",
        "es": "pestaña HARDWARE"
       },
       "desc": {
        "pt": "<p>Testes de dez segundos para <strong>LEDS</strong>, <strong>DISPLAY</strong> e <strong>MIDI</strong>. Se os LEDs acendem no teste, o problema está na configuração, não no hardware.</p><p><strong>BOTÕES</strong>: pise em cada footswitch e veja o nome dele aparecer — enquanto o teste está aberto o pedal não manda MIDI nem troca de preset. <strong>RX</strong> (nas placas com USB Host): mostra o MIDI que sai pela saída MIDI da controladora; se as mensagens aparecem ali e o aparelho não responde, o problema está do cabo para fora. <strong>CABO</strong> (nas placas com entrada EXT SW): testa um cabo TRS — veja <strong>TESTE DE CABO TRS</strong>, logo abaixo.</p>",
        "en": "<p>Ten-second tests for <strong>LEDS</strong>, <strong>DISPLAY</strong> and <strong>MIDI</strong>. If the LEDs light up in the test, the problem is in the setup, not the hardware.</p><p><strong>BUTTONS</strong>: step on each footswitch and see its name show up — while the test is open the pedal doesn't send MIDI or change presets. <strong>RX</strong> (on boards with USB Host): shows the MIDI going out of the controller's MIDI output; if the messages show up there and the device doesn't respond, the problem is from the cable onward. <strong>CABLE</strong> (on boards with an EXT SW input): tests a TRS cable — see <strong>TRS CABLE TEST</strong>, just below.</p>",
        "es": "<p>Pruebas de diez segundos para <strong>LEDS</strong>, <strong>DISPLAY</strong> y <strong>MIDI</strong>. Si los LEDs se encienden en la prueba, el problema está en la configuración, no en el hardware.</p><p><strong>BOTONES</strong>: pisa cada footswitch y verás aparecer su nombre — mientras la prueba está abierta el pedal no envía MIDI ni cambia de preset. <strong>RX</strong> (en las placas con USB Host): muestra el MIDI que sale por la salida MIDI de la controladora; si los mensajes aparecen ahí y el equipo no responde, el problema está del cable hacia afuera. <strong>CABLE</strong> (en las placas con entrada EXT SW): prueba un cable TRS — mira <strong>PRUEBA DE CABLE TRS</strong>, justo abajo.</p>"
       }
      },
      {
       "name": {
        "pt": "TESTE DE CABO TRS",
        "en": "TRS CABLE TEST",
        "es": "PRUEBA DE CABLE TRS"
       },
       "type": {
        "pt": "aba HARDWARE · botão CABO",
        "en": "HARDWARE tab · CABLE button",
        "es": "pestaña HARDWARE · botón CABLE"
       },
       "desc": {
        "pt": "<p>Só nas placas com entrada <strong>EXT SW</strong> (a dos dois footswitches externos). A controladora vira um testador de cabo: ligue um cabo TRS (estéreo, de três contatos) da <strong>saída MIDI TRS</strong> na <strong>entrada EXT SW</strong> e toque em <strong>CABO</strong>. O resultado aparece no editor e no display do pedal.</p><p><strong>PASSOU</strong>, <strong>FALHOU</strong> ou <strong>SEM CABO</strong> (nada passa: confira os dois plugues) — o anel de LEDs fica verde, vermelho ou âmbar. Passando, diz se o cabo é <strong>reto</strong> (sai tipo A) ou <strong>cruzado</strong> (ponta e anel trocados: sai tipo B) — use o reto com aparelho tipo A e o cruzado com aparelho tipo B. O editor mostra também a <strong>ponta</strong> e o <strong>anel</strong>, cada um com OK, aberto ou em curto, e, falhando, diz o defeito.</p><p>Com o cabo aprovado, mexa nele e nos plugues: cada falha rápida conta como uma <strong>queda</strong> (mau contato). O display do pedal mostra o total em QUEDAS.</p><p>O <strong>corpo</strong> (a malha) não é testado: as duas pontas usam o mesmo terra da placa. Enquanto o teste roda, os footswitches, o pedal de expressão e o MIDI de saída ficam parados.</p><p><strong>Cabo mono</strong> (o anel aparece em curto): tire o cabo, porque assim a saída MIDI fica forçando corrente. Com a <strong>ponta em curto</strong>, a saída MIDI é desligada até o cabo sair (o pedal mostra TX DESLIGADO - TIRE O CABO). Ao concluir, tire o cabo da entrada EXT SW.</p>",
        "en": "<p>Only on boards with an <strong>EXT SW</strong> input (the one for the two external footswitches). The controller becomes a cable tester: plug a TRS cable (stereo, three contacts) from the <strong>TRS MIDI output</strong> into the <strong>EXT SW input</strong> and tap <strong>CABLE</strong>. The result shows in the editor and on the pedal's display.</p><p><strong>Passed</strong>, <strong>Failed</strong> or <strong>No cable</strong> (nothing gets through: check both plugs) — the pedal's display shows them in Portuguese: <strong>PASSOU</strong>, <strong>FALHOU</strong>, <strong>SEM CABO</strong> — and the LED ring turns green, red or amber. When it passes, it tells whether the cable is <strong>straight</strong> (outputs type A; RETO on the pedal) or <strong>crossed</strong> (tip and ring swapped: outputs type B; CRUZADO on the pedal) — use the straight one with a type A device and the crossed one with a type B device. The editor also shows the <strong>tip</strong> and the <strong>ring</strong>, each one OK, open or shorted, and, when it fails, says what's wrong.</p><p>With the cable approved, wiggle it and the plugs: each brief failure counts as a <strong>dropout</strong> (bad contact). The pedal's display shows the total as QUEDAS (dropouts).</p><p>The <strong>sleeve</strong> (the shield) isn't tested: both ends share the board ground. While the test runs, the footswitches, the expression pedal and the MIDI output are paused.</p><p><strong>Mono cable</strong> (the ring shows as shorted): unplug the cable, because that way the MIDI output keeps driving current. With the <strong>tip shorted</strong>, the MIDI output is turned off until the cable comes out (the pedal shows TX DESLIGADO - TIRE O CABO, “TX off – unplug the cable”). When you're done, unplug the cable from the EXT SW input.</p>",
        "es": "<p>Solo en las placas con entrada <strong>EXT SW</strong> (la de los dos footswitches externos). La controladora se convierte en un probador de cables: conecta un cable TRS (estéreo, de tres contactos) de la <strong>salida MIDI TRS</strong> a la <strong>entrada EXT SW</strong> y toca <strong>CABLE</strong>. El resultado aparece en el editor y en el display del pedal.</p><p><strong>Aprobado</strong>, <strong>Falló</strong> o <strong>Sin cable</strong> (no pasa nada: revisa los dos conectores) — el display del pedal los muestra en portugués: <strong>PASSOU</strong>, <strong>FALHOU</strong>, <strong>SEM CABO</strong> — y el anillo de LEDs se pone verde, rojo o ámbar. Si aprueba, dice si el cable es <strong>recto</strong> (sale tipo A; RETO en el pedal) o <strong>cruzado</strong> (punta y anillo invertidos: sale tipo B; CRUZADO en el pedal) — usa el recto con un equipo tipo A y el cruzado con un equipo tipo B. El editor muestra también la <strong>punta</strong> y el <strong>anillo</strong>, cada uno con OK, abierto o en corto, y, si falla, dice cuál es el defecto.</p><p>Con el cable aprobado, mueve el cable y los conectores: cada falla breve cuenta como una <strong>caída</strong> (mal contacto). El display del pedal muestra el total en QUEDAS (caídas).</p><p>El <strong>cuerpo</strong> (la malla) no se prueba: los dos extremos usan la misma tierra de la placa. Mientras la prueba corre, los footswitches, el pedal de expresión y la salida MIDI quedan detenidos.</p><p><strong>Cable mono</strong> (el anillo aparece en corto): desconecta el cable, porque así la salida MIDI sigue forzando corriente. Con la <strong>punta en corto</strong>, la salida MIDI se apaga hasta que el cable salga (el pedal muestra TX DESLIGADO - TIRE O CABO, “TX apagado – quita el cable”). Al terminar, desconecta el cable de la entrada EXT SW.</p>"
       }
      },
      {
       "name": {
        "pt": "DISPARO MIDI",
        "en": "MIDI SEND",
        "es": "DISPARO MIDI"
       },
       "type": {
        "pt": "aba DISPARO",
        "en": "SEND tab",
        "es": "pestaña ENVÍO"
       },
       "desc": {
        "pt": "<p>Manda um <strong>PC</strong> ou um <strong>CC</strong> na hora, no canal escolhido. Com <strong>DISPARO AUTOMÁTICO</strong>, cada + ou − já manda — é a forma mais rápida de descobrir a que número o seu aparelho responde.</p>",
        "en": "<p>Sends a <strong>PC</strong> or a <strong>CC</strong> right away, on the chosen channel. With <strong>AUTO SEND</strong>, every + or − sends immediately — it's the fastest way to find out which number your device responds to.</p>",
        "es": "<p>Envía un <strong>PC</strong> o un <strong>CC</strong> al instante, en el canal elegido. Con <strong>DISPARO AUTOMÁTICO</strong>, cada + o − ya envía — es la forma más rápida de descubrir a qué número responde tu equipo.</p>"
       }
      },
      {
       "name": {
        "pt": "MONITOR MIDI",
        "en": "MONITOR MIDI",
        "es": "MONITOR MIDI"
       },
       "type": {
        "pt": "aba MONITOR",
        "en": "MONITOR tab",
        "es": "pestaña MONITOR"
       },
       "desc": {
        "pt": "<p>Mostra o que a controladora manda na <strong>chamada de preset</strong> e nos <strong>disparos ao vivo</strong> do LIVE, em ordem, com a opção de copiar.</p>",
        "en": "<p>Shows what the controller sends on <strong>preset recall</strong> and on LIVE's <strong>live triggers</strong>, in order, with an option to copy.</p>",
        "es": "<p>Muestra lo que envía la controladora en la <strong>llamada de preset</strong> y en los <strong>disparos en vivo</strong> del LIVE, en orden, con la opción de copiar.</p>"
       }
      },
      {
       "name": {
        "pt": "CERTIFICADO DE TESTE",
        "en": "TEST CERTIFICATE",
        "es": "CERTIFICADO DE PRUEBA"
       },
       "type": {
        "pt": "aba HARDWARE",
        "en": "HARDWARE tab",
        "es": "pestaña HARDWARE"
       },
       "desc": {
        "pt": "<p>Mostra se a sua controladora passou no teste de fábrica: quando, o que foi conferido (tela, LEDs, botões, expressão, MIDI, Wi-Fi, USB e USB Host) e o <strong>número de série</strong>. Unidades mais antigas aparecem como <strong>SEM CERTIFICADO</strong>, o que não é defeito.</p>",
        "en": "<p>Shows whether your controller passed the factory test: when, what was checked (screen, LEDs, buttons, expression, MIDI, Wi-Fi, USB and USB Host) and the <strong>serial number</strong>. Older units show <strong>NO CERTIFICATE</strong>, which is not a fault.</p>",
        "es": "<p>Muestra si tu controladora pasó la prueba de fábrica: cuándo, qué se verificó (pantalla, LEDs, botones, expresión, MIDI, Wi-Fi, USB y USB Host) y el <strong>número de serie</strong>. Las unidades más antiguas aparecen como <strong>SIN CERTIFICADO</strong>, lo que no es un defecto.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Se o disparo manual funciona e o preset não, o problema está no preset (canal ou valor) — não no cabo nem no aparelho.",
       "en": "If the manual send works and the preset doesn't, the problem is in the preset (channel or value) — not the cable or the device.",
       "es": "Si el disparo manual funciona y el preset no, el problema está en el preset (canal o valor) — no en el cable ni en el equipo."
      }
     ],
     "group": {
      "pt": "Manutenção",
      "en": "Maintenance",
      "es": "Mantenimiento"
     },
     "nav": {
      "pt": "TESTES",
      "en": "TESTS",
      "es": "PRUEBAS"
     }
    },
    {
     "id": "cfg-suporte",
     "title": {
      "pt": "SUPORTE — alguém ajusta a controladora com você",
      "en": "SUPPORT — someone adjusts the controller with you",
      "es": "SOPORTE — alguien ajusta la controladora contigo"
     },
     "purpose": {
      "pt": "O suporte da BFX entra na sua controladora pela internet e mexe nela enquanto você acompanha. Só com um código que você gera na hora.",
      "en": "BFX support connects to your controller over the internet and works on it while you watch. Only with a code you generate on the spot.",
      "es": "El soporte de BFX entra en tu controladora por internet y la ajusta mientras tú lo ves. Solo con un código que generas en el momento."
     },
     "howto": [
      {
       "pt": "Conecte o editor à controladora, num aparelho com internet: o computador pelo cabo, ou o celular com a controladora na sua rede de casa.",
       "en": "Connect the editor to the controller, on a device with internet: a computer through the cable, or a phone with the controller on your home network.",
       "es": "Conecta el editor a la controladora, en un dispositivo con internet: la computadora por el cable, o el celular con la controladora en la red de tu casa."
      },
      {
       "pt": "Em <strong>CONFIGURAÇÕES › SUPORTE</strong>, toque em <strong>GERAR CÓDIGO</strong> e passe os 6 números ao suporte.",
       "en": "In <strong>SETTINGS › SUPPORT</strong>, tap <strong>GENERATE CODE</strong> and give the 6 digits to support.",
       "es": "En <strong>CONFIGURACIÓN › SOPORTE</strong>, toca <strong>GENERAR CÓDIGO</strong> y pasa los 6 números al soporte."
      },
      {
       "pt": "Acompanhe: a tela segue o que ele faz e mostra a última ação. Toque em <strong>ENCERRAR SUPORTE</strong> quando quiser.",
       "en": "Watch: the screen follows what they do and shows the last action. Tap <strong>END SUPPORT</strong> whenever you want.",
       "es": "Sigue lo que pasa: la pantalla acompaña lo que él hace y muestra la última acción. Toca <strong>TERMINAR SOPORTE</strong> cuando quieras."
      }
     ],
     "shot": "cfg-suporte",
     "fields": [
      {
       "name": {
        "pt": "O código",
        "en": "The code",
        "es": "El código"
       },
       "type": {
        "pt": "segurança",
        "en": "security",
        "es": "seguridad"
       },
       "desc": {
        "pt": "<p>Vale 10 minutos e serve uma vez só. A conversa entre os dois lados é cifrada.</p>",
        "en": "<p>It's valid for 10 minutes and works only once. The connection between the two sides is encrypted.</p>",
        "es": "<p>Vale 10 minutos y sirve una sola vez. La comunicación entre los dos lados está cifrada.</p>"
       }
      },
      {
       "name": {
        "pt": "O que ele não pode fazer",
        "en": "What they can't do",
        "es": "Lo que no puede hacer"
       },
       "type": {
        "pt": "bloqueado",
        "en": "blocked",
        "es": "bloqueado"
       },
       "desc": {
        "pt": "<p>Restaurar backup, apagar dados, atualizar o firmware e trocar o Wi-Fi ficam bloqueados no atendimento remoto.</p>",
        "en": "<p>Restoring a backup, erasing data, updating the firmware and changing the Wi-Fi are blocked in remote support.</p>",
        "es": "<p>Restaurar backup, borrar datos, actualizar el firmware y cambiar el Wi-Fi quedan bloqueados en la atención remota.</p>"
       }
      },
      {
       "name": {
        "pt": "Durante o atendimento",
        "en": "During the session",
        "es": "Durante la atención"
       },
       "type": {
        "pt": "cuidado",
        "en": "careful",
        "es": "cuidado"
       },
       "desc": {
        "pt": "<p>Não edite nada enquanto o suporte trabalha: as duas edições se misturariam.</p>",
        "en": "<p>Don't edit anything while support is working: the two sets of edits would get mixed up.</p>",
        "es": "<p>No edites nada mientras el soporte trabaja: las dos ediciones se mezclarían.</p>"
       }
      }
     ],
     "see": [
      "cfg-status",
      "cfg-backup"
     ],
     "chip": {
      "pt": "aplicativos e site",
      "en": "apps and website",
      "es": "aplicaciones y sitio"
     },
     "words": "ajuda remoto tecnico codigo atendimento",
     "group": {
      "pt": "Manutenção",
      "en": "Maintenance",
      "es": "Mantenimiento"
     },
     "nav": {
      "pt": "SUPORTE",
      "en": "SUPPORT",
      "es": "SOPORTE"
     }
    },
    {
     "id": "cfg-restaurar",
     "title": {
      "pt": "RESTAURAR — apagar e voltar ao padrão",
      "en": "FACTORY RESET — erase and go back to defaults",
      "es": "RESTAURAR — borrar y volver a los valores de fábrica"
     },
     "purpose": {
      "pt": "Apagar os presets ou as configurações globais e recomeçar. É o item vermelho do menu, e por um bom motivo. Uma ação por aba: <strong>PRESETS</strong> e <strong>GLOBAL</strong> (e <strong>VIRTUAL</strong>, no modo offline).",
      "en": "Erase the presets or the global settings and start over. It's the red item on the menu, and for good reason. One action per tab: <strong>PRESETS</strong> and <strong>GLOBAL</strong> (and <strong>VIRTUAL</strong>, in offline mode).",
      "es": "Borrar los presets o la configuración global y empezar de nuevo. Es el ítem rojo del menú, y por una buena razón. Una acción por pestaña: <strong>PRESETS</strong> y <strong>GLOBAL</strong> (y <strong>VIRTUAL</strong>, en el modo offline)."
     },
     "howto": [
      {
       "pt": "Faça um backup completo antes. Não há como desfazer.",
       "en": "Make a full backup first. There's no undo.",
       "es": "Haz un backup completo antes. No hay forma de deshacerlo."
      }
     ],
     "shot": "cfg-restaurar",
     "fields": [
      {
       "name": {
        "pt": "APAGAR TODOS OS PRESETS",
        "en": "ERASE ALL PRESETS",
        "es": "BORRAR TODOS LOS PRESETS"
       },
       "type": {
        "pt": "aba PRESETS",
        "en": "PRESETS tab",
        "es": "pestaña PRESETS"
       },
       "desc": {
        "pt": "<p>Os 60 presets voltam ao padrão em branco: footswitches em STOMP sem canal (por isso não aparecem na tela) e a layer 2 desligada. Imagens, ícones e aparelhos personalizados não são apagados.</p>",
        "en": "<p>All 60 presets go back to a blank default: footswitches in STOMP with no channel (so they don’t show on the screen) and layer 2 off. Images, icons and custom devices are not erased.</p>",
        "es": "<p>Los 60 presets vuelven al estado en blanco: footswitches en STOMP sin canal (por eso no aparecen en la pantalla) y la capa 2 apagada. Las imágenes, los íconos y los equipos personalizados no se borran.</p>"
       }
      },
      {
       "name": {
        "pt": "APAGAR CONFIG GLOBAL",
        "en": "ERASE GLOBAL CONFIG",
        "es": "BORRAR CONFIG GLOBAL"
       },
       "type": {
        "pt": "aba GLOBAL",
        "en": "GLOBAL tab",
        "es": "pestaña GLOBAL"
       },
       "desc": {
        "pt": "<p>Volta cores, brilho, início automático, bancos, combos e controles ao padrão. A rede Wi-Fi de casa não é apagada. Depois, confira o modelo da placa em <strong>HARDWARE › MODELO</strong>.</p>",
        "en": "<p>Resets colors, brightness, auto start, banks, combos and controls to the defaults. Your home Wi-Fi network is not erased. Afterward, check the board model in <strong>HARDWARE › MODEL</strong>.</p>",
        "es": "<p>Vuelve colores, brillo, inicio automático, bancos, combos y controles a los valores de fábrica. La red Wi-Fi de tu casa no se borra. Después, revisa el modelo de la placa en <strong>HARDWARE › MODELO</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "MODO OFFLINE",
        "en": "OFFLINE MODE",
        "es": "MODO OFFLINE"
       },
       "type": {
        "pt": "aba VIRTUAL",
        "en": "VIRTUAL tab",
        "es": "pestaña VIRTUAL"
       },
       "desc": {
        "pt": "<p>No modo offline aparece também a aba <strong>VIRTUAL</strong>, com o botão <strong>ZERAR CÓPIA LOCAL</strong>: volta a cópia guardada no aparelho ao pacote de fábrica sem tocar na controladora.</p>",
        "en": "<p>In offline mode, the <strong>VIRTUAL</strong> tab also appears, with the <strong>RESET LOCAL COPY</strong> button: it returns the copy stored on your device to the factory package without touching the controller.</p>",
        "es": "<p>En el modo offline aparece también la pestaña <strong>VIRTUAL</strong>, con el botón <strong>REINICIAR COPIA LOCAL</strong>: devuelve la copia guardada en el dispositivo al paquete de fábrica sin tocar la controladora.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Não é preciso restaurar antes de atualizar.",
       "en": "You don't need to reset before updating.",
       "es": "No hace falta restaurar antes de actualizar."
      }
     ],
     "group": {
      "pt": "Manutenção",
      "en": "Maintenance",
      "es": "Mantenimiento"
     },
     "nav": {
      "pt": "RESTAURAR",
      "en": "RESTORE",
      "es": "RESTAURAR"
     }
    }
   ]
  },
  {
   "id": "midi-in",
   "icon": "midiin",
   "page": 5,
   "title": {
    "pt": "MIDI IN",
    "en": "MIDI IN",
    "es": "MIDI IN"
   },
   "summary": {
    "pt": "O MIDI que entra na controladora: o computador ou outro aparelho comandando a BFMiDi, e o MIDI que passa por ela.",
    "en": "MIDI coming into the controller: the computer or another device controlling the BFMiDi, and the MIDI that passes through it.",
    "es": "El MIDI que entra en la controladora: el ordenador u otro equipo controlando la BFMiDi, y el MIDI que pasa por ella."
   },
   "intro": {
    "pt": "<p>A BFMiDi também recebe MIDI. Um DAW pode trocar os presets e acionar os footswitches na hora certa, um teclado na porta USB HOST pode fazer o mesmo, e o MIDI pode só passar por ela até o computador ou os pedais.</p>",
    "en": "<p>The BFMiDi also receives MIDI. A DAW can change presets and work the footswitches at the right moment, a keyboard on the USB HOST port can do the same, and MIDI can simply pass through to the computer or the pedals.</p>",
    "es": "<p>La BFMiDi también recibe MIDI. Un DAW puede cambiar los presets y accionar los footswitches en el momento justo, un teclado en el puerto USB HOST puede hacer lo mismo, y el MIDI puede solo pasar por ella hasta el ordenador o los pedales.</p>"
   },
   "cards": [
    {
     "id": "midi-in-visao",
     "title": {
      "pt": "MIDI IN: por onde o MIDI entra e o que ele faz",
      "en": "MIDI IN: where MIDI comes in and what it does",
      "es": "MIDI IN: por dónde entra el MIDI y qué hace"
     },
     "purpose": {
      "pt": "O MIDI que chega pode comandar a BFMiDi ou só passar por ela até os seus pedais. Escolha primeiro qual dos dois você quer.",
      "en": "Incoming MIDI can control the BFMiDi or just pass through it to your pedals. First decide which of the two you want.",
      "es": "El MIDI que llega puede controlar la BFMiDi o solo pasar por ella hasta tus pedales. Primero elige cuál de los dos quieres."
     },
     "howto": [],
     "fields": [
      {
       "name": {
        "pt": "As três entradas",
        "en": "The three inputs",
        "es": "Las tres entradas"
       },
       "desc": {
        "pt": "<table><thead><tr><th>Entrada</th><th>Quem liga nela</th><th>Canal que ela ouve</th></tr></thead><tbody><tr><th>USB DEVICE</th><td>Computador, tablet ou outro aparelho que receba USB MIDI</td><td>O que você escolher. De fábrica, 16</td></tr><tr><th>USB HOST</th><td>Teclado, pedaleira ou controlador USB MIDI</td><td>Todos</td></tr><tr><th>Bluetooth</th><td>Celular, tablet ou pedal com MIDI por Bluetooth</td><td>O do filtro do Bluetooth</td></tr></tbody></table><p>USB HOST e Bluetooth só existem nos modelos BFMIDI-3 e BFMIDI-S3 com USB Host. O conector <strong>MIDI OUT</strong> (DIN5/TRS) é só saída: nenhum MIDI entra por ele.</p>",
        "en": "<table><thead><tr><th>Input</th><th>What connects to it</th><th>Channel it listens to</th></tr></thead><tbody><tr><th>USB DEVICE</th><td>Computer, tablet or another device that takes USB MIDI</td><td>The one you choose. Factory setting: 16</td></tr><tr><th>USB HOST</th><td>USB MIDI keyboard, pedalboard or controller</td><td>All</td></tr><tr><th>Bluetooth</th><td>Phone, tablet or pedal with Bluetooth MIDI</td><td>The one in the Bluetooth filter</td></tr></tbody></table><p>USB HOST and Bluetooth only exist on BFMIDI-3 and BFMIDI-S3 models with USB Host. The <strong>MIDI OUT</strong> connector (DIN5/TRS) is output only: no MIDI comes in through it.</p>",
        "es": "<table><thead><tr><th>Entrada</th><th>Qué se conecta</th><th>Canal que escucha</th></tr></thead><tbody><tr><th>USB DEVICE</th><td>Ordenador, tablet u otro equipo que reciba USB MIDI</td><td>El que elijas. De fábrica, 16</td></tr><tr><th>USB HOST</th><td>Teclado, pedalera o controlador USB MIDI</td><td>Todos</td></tr><tr><th>Bluetooth</th><td>Celular, tablet o pedal con MIDI por Bluetooth</td><td>El del filtro del Bluetooth</td></tr></tbody></table><p>USB HOST y Bluetooth solo existen en los modelos BFMIDI-3 y BFMIDI-S3 con USB Host. El conector <strong>MIDI OUT</strong> (DIN5/TRS) es solo salida: por él no entra MIDI.</p>"
       }
      },
      {
       "name": {
        "pt": "Comandar ou repassar?",
        "en": "Control or pass through?",
        "es": "¿Controlar o reenviar?"
       },
       "desc": {
        "pt": "<table><thead><tr><th>Eu quero…</th><th>Pela USB DEVICE</th><th>Pela USB HOST ou Bluetooth</th></tr></thead><tbody><tr><th>Comandar a BFMiDi</th><td>Controle pelo computador</td><td>Controle por outro aparelho (MIDI Control Host)</td></tr><tr><th>Repassar o MIDI</th><td>USB para MIDI OUT</td><td>MIDI reverso</td></tr></tbody></table><p>As duas de comandar ficam em <strong>HARDWARE › IN</strong>, e as duas de repassar em <strong>HARDWARE › OUT</strong>. Todas vêm desligadas, e cada uma tem a sua página neste capítulo. Você pode ligar as duas coisas juntas: o que a BFMiDi usa fica com ela, e o resto segue.</p>",
        "en": "<table><thead><tr><th>I want to…</th><th>Through USB DEVICE</th><th>Through USB HOST or Bluetooth</th></tr></thead><tbody><tr><th>Control the BFMiDi</th><td>Control from the computer</td><td>Control from another device (MIDI Control Host)</td></tr><tr><th>Pass the MIDI along</th><td>USB to MIDI OUT</td><td>Reverse MIDI</td></tr></tbody></table><p>The two control options are in <strong>HARDWARE › IN</strong>, and the two pass-through ones in <strong>HARDWARE › OUT</strong>. They are all off by default, and each has its own page in this chapter. You can turn both kinds on together: what the BFMiDi uses stays with it, and the rest goes on.</p>",
        "es": "<table><thead><tr><th>Quiero…</th><th>Por USB DEVICE</th><th>Por USB HOST o Bluetooth</th></tr></thead><tbody><tr><th>Controlar la BFMiDi</th><td>Control desde el ordenador</td><td>Control desde otro aparato (MIDI Control Host)</td></tr><tr><th>Reenviar el MIDI</th><td>USB a MIDI OUT</td><td>MIDI inverso</td></tr></tbody></table><p>Las dos de controlar están en <strong>HARDWARE › IN</strong>, y las dos de reenviar en <strong>HARDWARE › OUT</strong>. Todas vienen desactivadas, y cada una tiene su página en este capítulo. Puedes activar las dos cosas a la vez: lo que usa la BFMiDi se queda en ella, y el resto sigue.</p>"
       }
      }
     ],
     "see": [
      "midi-in-mensagens",
      "conexoes-fisicas"
     ],
     "words": "midi in input entrada midi receber daw reaper ableton control host reverso inverso reverse thru",
     "nav": {
      "pt": "Visão geral",
      "en": "Overview",
      "es": "Visión general"
     }
    },
    {
     "id": "midi-in-device",
     "title": {
      "pt": "USB DEVICE: o computador comandando a BFMiDi",
      "en": "USB DEVICE: the computer controlling the BFMiDi",
      "es": "USB DEVICE: el ordenador controlando la BFMiDi"
     },
     "purpose": {
      "pt": "O DAW chama os presets, entra no LIVE e aciona os footswitches na hora certa da música, pelo cabo USB.",
      "en": "The DAW calls presets, enters LIVE and works the footswitches at the right moment of the song, over the USB cable.",
      "es": "El DAW llama los presets, entra en LIVE y acciona los footswitches en el momento justo de la canción, por el cable USB."
     },
     "howto": [
      {
       "pt": "Ligue o cabo USB entre a porta <strong>DEVICE</strong> da controladora e o computador.",
       "en": "Connect the USB cable between the controller’s <strong>DEVICE</strong> port and the computer.",
       "es": "Conecta el cable USB entre el puerto <strong>DEVICE</strong> de la controladora y el ordenador."
      },
      {
       "pt": "Em <strong>CONFIGURAÇÕES › HARDWARE › IN</strong>, no card <strong>Controle pelo computador</strong>, ligue <strong>O computador comanda a BFMiDi</strong>.",
       "en": "In <strong>SETTINGS › HARDWARE › IN</strong>, on the <strong>Control from the computer</strong> card, turn on <strong>The computer controls the BFMiDi</strong>.",
       "es": "En <strong>CONFIGURACIÓN › HARDWARE › IN</strong>, en la tarjeta <strong>Control desde el ordenador</strong>, activa <strong>El ordenador controla la BFMiDi</strong>."
      },
      {
       "pt": "Escolha o <strong>Canal que a controladora ouve</strong>. De fábrica é o 16.",
       "en": "Choose the <strong>Channel the controller listens to</strong>. The factory setting is 16.",
       "es": "Elige el <strong>Canal que escucha la controladora</strong>. De fábrica es el 16."
      },
      {
       "pt": "No DAW, crie uma trilha MIDI com a saída <strong>BFMiDi</strong> nesse mesmo canal.",
       "en": "In the DAW, create a MIDI track with <strong>BFMiDi</strong> as the output, on that same channel.",
       "es": "En el DAW, crea una pista MIDI con la salida <strong>BFMiDi</strong> en ese mismo canal."
      },
      {
       "pt": "Para testar, mande <strong>PC 1</strong>: a controladora vai para o A2.",
       "en": "To test it, send <strong>PC 1</strong>: the controller goes to A2.",
       "es": "Para probar, envía <strong>PC 1</strong>: la controladora va al A2."
      }
     ],
     "shot": "cfg-midi-in",
     "fields": [
      {
       "name": {
        "pt": "O que dá para mandar",
        "en": "What you can send",
        "es": "Qué puedes enviar"
       },
       "desc": {
        "pt": "<p><strong>PC 0 a 59</strong> chama o preset A1 a J6. <strong>CC 81 a 85</strong> trocam o banco e o preset e entram e saem do LIVE. <strong>CC 102 a 113</strong> acionam o FS1 a FS6. A lista completa está em <a href=\"#midi-in/midi-in-mensagens\">Tabela de mensagens</a>.</p>",
        "en": "<p><strong>PC 0 to 59</strong> calls preset A1 to J6. <strong>CC 81 to 85</strong> change bank and preset and enter and exit LIVE. <strong>CC 102 to 113</strong> work FS1 to FS6. The full list is in <a href=\"#midi-in/midi-in-mensagens\">Message table</a>.</p>",
        "es": "<p><strong>PC 0 a 59</strong> llama el preset A1 a J6. <strong>CC 81 a 85</strong> cambian el banco y el preset y entran y salen del LIVE. <strong>CC 102 a 113</strong> accionan el FS1 a FS6. La lista completa está en <a href=\"#midi-in/midi-in-mensagens\">Tabla de mensajes</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "Um canal só para o DAW",
        "en": "One channel just for the DAW",
        "es": "Un canal solo para el DAW"
       },
       "desc": {
        "pt": "<p>A controladora manda o MIDI dos presets pela mesma porta USB. Com um canal só para o DAW, as mensagens dela nunca se misturam com as que o DAW manda. <strong>OMNI</strong> ouve todos os canais: use só se nada mais estiver passando por essa porta.</p>",
        "en": "<p>The controller sends the presets’ MIDI through the same USB port. With a channel just for the DAW, its messages never mix with the ones the DAW sends. <strong>OMNI</strong> listens to every channel: use it only if nothing else goes through that port.</p>",
        "es": "<p>La controladora envía el MIDI de los presets por el mismo puerto USB. Con un canal solo para el DAW, sus mensajes nunca se mezclan con los que envía el DAW. <strong>OMNI</strong> escucha todos los canales: úsalo solo si nada más pasa por ese puerto.</p>"
       }
      },
      {
       "name": {
        "pt": "O preset que já está tocando",
        "en": "The preset already playing",
        "es": "El preset que ya está sonando"
       },
       "desc": {
        "pt": "<p>Pela USB DEVICE, o PC do preset que já está tocando não faz nada. Assim o DAW pode repetir o PC no começo de cada trecho sem recarregar o preset.</p>",
        "en": "<p>Over USB DEVICE, the PC of the preset already playing does nothing. So the DAW can repeat the PC at the start of each part without reloading the preset.</p>",
        "es": "<p>Por USB DEVICE, el PC del preset que ya está sonando no hace nada. Así el DAW puede repetir el PC al comienzo de cada parte sin recargar el preset.</p>"
       }
      }
     ],
     "examples": [
      {
       "pt": "<strong>Música no Reaper, canal 16:</strong> no início, PC 6 (preset B1) e CC 85 = 127 (entra no LIVE). No refrão, CC 108 = 127 liga o FS1. No fim do refrão, CC 108 = 0 desliga.",
       "en": "<strong>A song in Reaper, channel 16:</strong> at the start, PC 6 (preset B1) and CC 85 = 127 (enters LIVE). In the chorus, CC 108 = 127 turns FS1 on. At the end of the chorus, CC 108 = 0 turns it off.",
       "es": "<strong>Una canción en Reaper, canal 16:</strong> al inicio, PC 6 (preset B1) y CC 85 = 127 (entra en LIVE). En el estribillo, CC 108 = 127 enciende el FS1. Al final del estribillo, CC 108 = 0 lo apaga."
      }
     ],
     "notes": [
      {
       "pt": "Com um Kemper no Modo Amigável, este recurso fica parado: a porta USB é dele.",
       "en": "With a Kemper in Friendly Mode, this feature is paused: the USB port belongs to it.",
       "es": "Con un Kemper en el Modo Amigable, esta función queda parada: el puerto USB es de él."
      }
     ],
     "see": [
      "midi-in-mensagens",
      "midi-in-usb-out",
      "cfg-tempos"
     ],
     "words": "daw reaper ableton logic cubase pro tools computador automatizar automação presets",
     "group": {
      "pt": "Comandar a BFMiDi",
      "en": "Control the BFMiDi",
      "es": "Controlar la BFMiDi"
     },
     "nav": {
      "pt": "USB DEVICE",
      "en": "USB DEVICE",
      "es": "USB DEVICE"
     },
     "sub": {
      "pt": "computador",
      "en": "computer",
      "es": "ordenador"
     }
    },
    {
     "id": "midi-in-host",
     "title": {
      "pt": "USB HOST e Bluetooth: outro aparelho comandando a BFMiDi",
      "en": "USB HOST and Bluetooth: another device controlling the BFMiDi",
      "es": "USB HOST y Bluetooth: otro equipo controlando la BFMiDi"
     },
     "purpose": {
      "pt": "Um teclado, uma pedaleira ou um controlador MIDI chama os presets e aciona os footswitches, sem computador.",
      "en": "A keyboard, a pedalboard or a MIDI controller calls presets and works the footswitches, with no computer.",
      "es": "Un teclado, una pedalera o un controlador MIDI llama los presets y acciona los footswitches, sin ordenador."
     },
     "howto": [
      {
       "pt": "Ligue o aparelho USB MIDI na porta <strong>HOST</strong>, ou conecte pelo Bluetooth na função MIDI ou PEDAL.",
       "en": "Connect the USB MIDI device to the <strong>HOST</strong> port, or connect over Bluetooth in the MIDI or PEDAL function.",
       "es": "Conecta el equipo USB MIDI al puerto <strong>HOST</strong>, o conéctalo por Bluetooth en la función MIDI o PEDAL."
      },
      {
       "pt": "Em <strong>CONFIGURAÇÕES › HARDWARE</strong>, abra a aba <strong>IN</strong>.",
       "en": "In <strong>SETTINGS › HARDWARE</strong>, open the <strong>IN</strong> tab.",
       "es": "En <strong>CONFIGURACIÓN › HARDWARE</strong>, abre la pestaña <strong>IN</strong>."
      },
      {
       "pt": "No card <strong>Controle por outro aparelho</strong>, ligue <strong>MIDI Control Host BFMiDi</strong>.",
       "en": "On the <strong>Control from another device</strong> card, turn on <strong>BFMiDi MIDI Control Host</strong>.",
       "es": "En la tarjeta <strong>Control desde otro aparato</strong>, activa <strong>MIDI Control Host BFMiDi</strong>."
      },
      {
       "pt": "No aparelho, mande <strong>PC 1</strong> para testar: a controladora vai para o A2.",
       "en": "On the device, send <strong>PC 1</strong> to test it: the controller goes to A2.",
       "es": "En el equipo, envía <strong>PC 1</strong> para probar: la controladora va al A2."
      }
     ],
     "shot": "cfg-midi-in",
     "fields": [
      {
       "name": {
        "pt": "Os mesmos números",
        "en": "The same numbers",
        "es": "Los mismos números"
       },
       "desc": {
        "pt": "<p>Os comandos são os mesmos da USB DEVICE. Veja a <a href=\"#midi-in/midi-in-mensagens\">Tabela de mensagens</a>.</p>",
        "en": "<p>The commands are the same as for USB DEVICE. See the <a href=\"#midi-in/midi-in-mensagens\">Message table</a>.</p>",
        "es": "<p>Los comandos son los mismos que por USB DEVICE. Mira la <a href=\"#midi-in/midi-in-mensagens\">Tabla de mensajes</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "Canal",
        "en": "Channel",
        "es": "Canal"
       },
       "desc": {
        "pt": "<p>Não há canal para escolher aqui: a controladora obedece aos aparelhos da porta HOST em <strong>qualquer canal</strong>.</p><p>Pelo Bluetooth, só passa o canal escolhido em <strong>BLUETOOTH › FILTRO</strong>.</p>",
        "en": "<p>There’s no channel to choose here: the controller obeys the devices on the HOST port on <strong>any channel</strong>.</p><p>Over Bluetooth, only the channel chosen in <strong>BLUETOOTH › FILTER</strong> gets through.</p>",
        "es": "<p>Aquí no hay canal que elegir: la controladora obedece a los equipos del puerto HOST en <strong>cualquier canal</strong>.</p><p>Por Bluetooth, solo pasa el canal elegido en <strong>BLUETOOTH › FILTRO</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "O preset que já está tocando",
        "en": "The preset already playing",
        "es": "El preset que ya está sonando"
       },
       "desc": {
        "pt": "<p>Por aqui, o PC do preset que já está tocando chama o preset de novo, com todo o MIDI dele. Na USB DEVICE, ele é ignorado.</p>",
        "en": "<p>Here, the PC of the preset already playing calls the preset again, with all its MIDI. Over USB DEVICE, it’s ignored.</p>",
        "es": "<p>Por aquí, el PC del preset que ya está sonando vuelve a llamar el preset, con todo su MIDI. Por USB DEVICE, se ignora.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Com esta opção ligada, um pedal que avise a própria troca de preset por PC também troca o preset da BFMiDi. Se isso acontecer sem você querer, desligue o envio de PC nesse pedal.",
       "en": "With this option on, a pedal that reports its own preset change with a PC also changes the BFMiDi preset. If that happens when you don’t want it, turn off PC sending on that pedal.",
       "es": "Con esta opción activada, un pedal que avise su propio cambio de preset con un PC también cambia el preset de la BFMiDi. Si pasa sin que lo quieras, desactiva el envío de PC en ese pedal."
      }
     ],
     "see": [
      "midi-in-mensagens",
      "midi-in-reverso",
      "cfg-host",
      "cfg-bluetooth"
     ],
     "words": "midi control host teclado pedaleira controlador externo usb host bluetooth ble",
     "group": {
      "pt": "Comandar a BFMiDi",
      "en": "Control the BFMiDi",
      "es": "Controlar la BFMiDi"
     },
     "nav": {
      "pt": "USB HOST e Bluetooth",
      "en": "USB HOST and Bluetooth",
      "es": "USB HOST y Bluetooth"
     },
     "sub": {
      "pt": "outro aparelho",
      "en": "another device",
      "es": "otro equipo"
     }
    },
    {
     "id": "midi-in-reverso",
     "title": {
      "pt": "MIDI reverso: do USB HOST para o computador e o MIDI OUT",
      "en": "Reverse MIDI: from USB HOST to the computer and MIDI OUT",
      "es": "MIDI inverso: del USB HOST al ordenador y al MIDI OUT"
     },
     "purpose": {
      "pt": "O MIDI que os aparelhos da porta HOST mandam sai pelas saídas da controladora. Serve para gravar um teclado no DAW ou para um aparelho USB comandar um pedal com MIDI IN.",
      "en": "The MIDI sent by devices on the HOST port goes out through the controller’s outputs. Use it to record a keyboard in the DAW or to let a USB device control a pedal with MIDI IN.",
      "es": "El MIDI que envían los equipos del puerto HOST sale por las salidas de la controladora. Sirve para grabar un teclado en el DAW o para que un equipo USB controle un pedal con MIDI IN."
     },
     "howto": [
      {
       "pt": "Ligue o aparelho que manda MIDI na porta <strong>HOST</strong> (ou pelo Bluetooth).",
       "en": "Connect the device that sends MIDI to the <strong>HOST</strong> port (or over Bluetooth).",
       "es": "Conecta el equipo que envía MIDI al puerto <strong>HOST</strong> (o por Bluetooth)."
      },
      {
       "pt": "Em <strong>CONFIGURAÇÕES › HARDWARE › OUT</strong>, ligue <strong>Habilitar MIDI reverso</strong>.",
       "en": "In <strong>SETTINGS › HARDWARE › OUT</strong>, turn on <strong>Enable reverse MIDI</strong>.",
       "es": "En <strong>CONFIGURACIÓN › HARDWARE › OUT</strong>, activa <strong>Habilitar MIDI inverso</strong>."
      },
      {
       "pt": "No computador, escolha a entrada MIDI <strong>BFMiDi</strong>. No outro caso, ligue o pedal no <strong>MIDI OUT</strong>.",
       "en": "On the computer, choose the <strong>BFMiDi</strong> MIDI input. Otherwise, connect the pedal to <strong>MIDI OUT</strong>.",
       "es": "En el ordenador, elige la entrada MIDI <strong>BFMiDi</strong>. En el otro caso, conecta el pedal al <strong>MIDI OUT</strong>."
      }
     ],
     "shot": "cfg-midi-out",
     "fields": [
      {
       "name": {
        "pt": "Por onde sai",
        "en": "Where it goes out",
        "es": "Por dónde sale"
       },
       "desc": {
        "pt": "<p>Pela <strong>USB DEVICE</strong> e pelo <strong>MIDI OUT</strong> (DIN5/TRS), ao mesmo tempo.</p><p>Não volta para os outros aparelhos da porta HOST. Para um teclado USB tocar um sintetizador USB, use <strong>Enviar aos outros aparelhos</strong>, em <a href=\"#configuracoes/cfg-host\">HOST › APARELHOS</a>.</p>",
        "en": "<p>Through <strong>USB DEVICE</strong> and <strong>MIDI OUT</strong> (DIN5/TRS), at the same time.</p><p>It doesn’t go back to the other devices on the HOST port. For a USB keyboard to play a USB synth, use <strong>Send to the other devices</strong>, in <a href=\"#configuracoes/cfg-host\">HOST › DEVICES</a>.</p>",
        "es": "<p>Por <strong>USB DEVICE</strong> y por <strong>MIDI OUT</strong> (DIN5/TRS), al mismo tiempo.</p><p>No vuelve a los otros equipos del puerto HOST. Para que un teclado USB toque un sintetizador USB, usa <strong>Enviar a los otros aparatos</strong>, en <a href=\"#configuracoes/cfg-host\">HOST › APARATOS</a>.</p>"
       }
      },
      {
       "name": {
        "pt": "O que passa",
        "en": "What gets through",
        "es": "Qué pasa"
       },
       "desc": {
        "pt": "<p>Passam notas, CC, PC, pitch bend, aftertouch e clock. <strong>SysEx não passa.</strong></p><p>Muito MIDI de uma vez pode encher a ligação. Nesse caso a controladora abre mão primeiro de pitch bend, aftertouch e knobs, para as notas chegarem.</p>",
        "en": "<p>Notes, CC, PC, pitch bend, aftertouch and clock get through. <strong>SysEx doesn’t.</strong></p><p>A lot of MIDI at once can fill the link. When that happens the controller drops pitch bend, aftertouch and knobs first, so the notes get there.</p>",
        "es": "<p>Pasan notas, CC, PC, pitch bend, aftertouch y clock. <strong>SysEx no pasa.</strong></p><p>Mucho MIDI de golpe puede llenar la conexión. En ese caso la controladora descarta primero pitch bend, aftertouch y perillas, para que lleguen las notas.</p>"
       }
      },
      {
       "name": {
        "pt": "Canal",
        "en": "Channel",
        "es": "Canal"
       },
       "desc": {
        "pt": "<p>Com o filtro do aparelho <strong>desligado</strong> ou em <strong>OMNI</strong>, o MIDI sai no canal em que veio. Com o filtro num canal, sai sempre <strong>nesse canal</strong>. O filtro fica no card do aparelho, em <strong>HOST › APARELHOS</strong>.</p><p>Pelo Bluetooth é diferente: o filtro deixa passar só o canal escolhido.</p>",
        "en": "<p>With the device’s filter <strong>off</strong> or on <strong>OMNI</strong>, the MIDI goes out on the channel it came in on. With the filter set to a channel, it always goes out on <strong>that channel</strong>. The filter is on the device’s card, in <strong>HOST › DEVICES</strong>.</p><p>Bluetooth is different: the filter only lets the chosen channel through.</p>",
        "es": "<p>Con el filtro del equipo <strong>desactivado</strong> o en <strong>OMNI</strong>, el MIDI sale en el canal en que llegó. Con el filtro en un canal, sale siempre <strong>en ese canal</strong>. El filtro está en la tarjeta del equipo, en <strong>HOST › APARATOS</strong>.</p><p>Por Bluetooth es diferente: el filtro deja pasar solo el canal elegido.</p>"
       }
      },
      {
       "name": {
        "pt": "Junto com o MIDI Control Host",
        "en": "Together with MIDI Control Host",
        "es": "Junto con el MIDI Control Host"
       },
       "desc": {
        "pt": "<p>Os dois podem ficar ligados. O que comanda a BFMiDi (PC 0 a 59 e os CCs da tabela) fica com ela e não é repassado. Todo o resto passa.</p>",
        "en": "<p>Both can be on. What controls the BFMiDi (PC 0 to 59 and the CCs in the table) stays with it and isn’t passed along. Everything else goes through.</p>",
        "es": "<p>Los dos pueden estar activados. Lo que controla la BFMiDi (PC 0 a 59 y los CC de la tabla) se queda en ella y no se reenvía. Todo lo demás pasa.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Se o DAW devolver pela saída BFMiDi o que recebe dela, e o <strong>USB para MIDI OUT</strong> também estiver ligado, as mensagens saem em dobro. Na trilha de gravação, deixe a saída MIDI desligada.",
       "en": "If the DAW sends back to the BFMiDi output what it receives from it, and <strong>USB to MIDI OUT</strong> is also on, messages go out twice. On the recording track, leave the MIDI output off.",
       "es": "Si el DAW devuelve por la salida BFMiDi lo que recibe de ella, y <strong>USB a MIDI OUT</strong> también está activado, los mensajes salen duplicados. En la pista de grabación, deja la salida MIDI desactivada."
      }
     ],
     "see": [
      "midi-in-host",
      "midi-in-usb-out",
      "cfg-host"
     ],
     "words": "midi reverso inverso reverse merge thru teclado gravar daw clock",
     "group": {
      "pt": "Repassar o MIDI",
      "en": "Pass the MIDI along",
      "es": "Reenviar el MIDI"
     },
     "nav": {
      "pt": "MIDI reverso",
      "en": "Reverse MIDI",
      "es": "MIDI inverso"
     },
     "sub": {
      "pt": "HOST para as saídas",
      "en": "HOST to the outputs",
      "es": "HOST a las salidas"
     }
    },
    {
     "id": "midi-in-usb-out",
     "title": {
      "pt": "USB para MIDI OUT: do computador para os pedais",
      "en": "USB to MIDI OUT: from the computer to the pedals",
      "es": "USB a MIDI OUT: del ordenador a los pedales"
     },
     "purpose": {
      "pt": "O caminho contrário do MIDI reverso: o que o DAW manda pela USB DEVICE chega aos seus pedais, e a controladora vira a interface MIDI do computador.",
      "en": "The opposite of reverse MIDI: what the DAW sends over USB DEVICE reaches your pedals, and the controller becomes the computer’s MIDI interface.",
      "es": "El camino contrario al MIDI inverso: lo que el DAW envía por USB DEVICE llega a tus pedales, y la controladora se vuelve la interfaz MIDI del ordenador."
     },
     "howto": [
      {
       "pt": "Em <strong>CONFIGURAÇÕES › HARDWARE › OUT</strong>, no card <strong>USB para MIDI OUT</strong>, ligue <strong>Repassar o MIDI do computador</strong>.",
       "en": "In <strong>SETTINGS › HARDWARE › OUT</strong>, on the <strong>USB to MIDI OUT</strong> card, turn on <strong>Pass computer MIDI through</strong>.",
       "es": "En <strong>CONFIGURACIÓN › HARDWARE › OUT</strong>, en la tarjeta <strong>USB a MIDI OUT</strong>, activa <strong>Reenviar el MIDI del ordenador</strong>."
      },
      {
       "pt": "No DAW, mande para a saída <strong>BFMiDi</strong> no canal do pedal.",
       "en": "In the DAW, send to the <strong>BFMiDi</strong> output on the pedal’s channel.",
       "es": "En el DAW, envía a la salida <strong>BFMiDi</strong> en el canal del pedal."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Por onde sai",
        "en": "Where it goes out",
        "es": "Por dónde sale"
       },
       "desc": {
        "pt": "<p>Pelo <strong>MIDI OUT</strong> (DIN5/TRS) e para os aparelhos da porta <strong>HOST</strong>, com o filtro de canal de cada um.</p>",
        "en": "<p>Through <strong>MIDI OUT</strong> (DIN5/TRS) and to the devices on the <strong>HOST</strong> port, with each one’s channel filter.</p>",
        "es": "<p>Por <strong>MIDI OUT</strong> (DIN5/TRS) y a los equipos del puerto <strong>HOST</strong>, con el filtro de canal de cada uno.</p>"
       }
      },
      {
       "name": {
        "pt": "O que passa",
        "en": "What gets through",
        "es": "Qué pasa"
       },
       "desc": {
        "pt": "<p>Passam notas, CC, PC e clock. <strong>SysEx não passa.</strong> Com o <strong>Controle pelo computador</strong> ligado, o que comanda a BFMiDi no canal dela também não é repassado.</p>",
        "en": "<p>Notes, CC, PC and clock get through. <strong>SysEx doesn’t.</strong> With <strong>Control from the computer</strong> on, what controls the BFMiDi on its channel isn’t passed along either.</p>",
        "es": "<p>Pasan notas, CC, PC y clock. <strong>SysEx no pasa.</strong> Con el <strong>Control desde el ordenador</strong> activado, lo que controla la BFMiDi en su canal tampoco se reenvía.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Com um Kemper no Modo Amigável, este recurso fica parado: a porta USB é dele.",
       "en": "With a Kemper in Friendly Mode, this feature is paused: the USB port belongs to it.",
       "es": "Con un Kemper en el Modo Amigable, esta función queda parada: el puerto USB es de él."
      }
     ],
     "see": [
      "midi-in-device",
      "midi-in-reverso",
      "cfg-tempos"
     ],
     "words": "usb para midi out interface midi daw thru repassar",
     "group": {
      "pt": "Repassar o MIDI",
      "en": "Pass the MIDI along",
      "es": "Reenviar el MIDI"
     },
     "nav": {
      "pt": "USB para MIDI OUT",
      "en": "USB to MIDI OUT",
      "es": "USB a MIDI OUT"
     },
     "sub": {
      "pt": "computador para os pedais",
      "en": "computer to the pedals",
      "es": "ordenador a los pedales"
     }
    },
    {
     "id": "midi-in-mensagens",
     "title": {
      "pt": "Tabela de mensagens: PC e CC que a BFMiDi entende",
      "en": "Message table: the PCs and CCs the BFMiDi understands",
      "es": "Tabla de mensajes: los PC y CC que entiende la BFMiDi"
     },
     "purpose": {
      "pt": "Os mesmos números valem para o Controle pelo computador (USB DEVICE) e para o MIDI Control Host (USB HOST e Bluetooth).",
      "en": "The same numbers apply to Control from the computer (USB DEVICE) and to MIDI Control Host (USB HOST and Bluetooth).",
      "es": "Los mismos números valen para el Control desde el ordenador (USB DEVICE) y para el MIDI Control Host (USB HOST y Bluetooth)."
     },
     "howto": [],
     "fields": [
      {
       "name": {
        "pt": "Chamar um preset",
        "en": "Call a preset",
        "es": "Llamar un preset"
       },
       "type": {
        "pt": "PC 0 a 59",
        "en": "PC 0 to 59",
        "es": "PC 0 a 59"
       },
       "desc": {
        "pt": "<table class=\"is-num\"><thead><tr><th>Banco</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>B</th><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr><tr><th>C</th><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td></tr><tr><th>D</th><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td></tr><tr><th>E</th><td>24</td><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td></tr><tr><th>F</th><td>30</td><td>31</td><td>32</td><td>33</td><td>34</td><td>35</td></tr><tr><th>G</th><td>36</td><td>37</td><td>38</td><td>39</td><td>40</td><td>41</td></tr><tr><th>H</th><td>42</td><td>43</td><td>44</td><td>45</td><td>46</td><td>47</td></tr><tr><th>I</th><td>48</td><td>49</td><td>50</td><td>51</td><td>52</td><td>53</td></tr><tr><th>J</th><td>54</td><td>55</td><td>56</td><td>57</td><td>58</td><td>59</td></tr></tbody></table><p>Alguns DAWs contam os programas de 1 a 128. Neles, some 1: o A1 é o programa 1, e o B1 é o 7. PC 60 a 127 não chamam preset.</p>",
        "en": "<table class=\"is-num\"><thead><tr><th>Bank</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>B</th><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr><tr><th>C</th><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td></tr><tr><th>D</th><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td></tr><tr><th>E</th><td>24</td><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td></tr><tr><th>F</th><td>30</td><td>31</td><td>32</td><td>33</td><td>34</td><td>35</td></tr><tr><th>G</th><td>36</td><td>37</td><td>38</td><td>39</td><td>40</td><td>41</td></tr><tr><th>H</th><td>42</td><td>43</td><td>44</td><td>45</td><td>46</td><td>47</td></tr><tr><th>I</th><td>48</td><td>49</td><td>50</td><td>51</td><td>52</td><td>53</td></tr><tr><th>J</th><td>54</td><td>55</td><td>56</td><td>57</td><td>58</td><td>59</td></tr></tbody></table><p>Some DAWs count programs from 1 to 128. In those, add 1: A1 is program 1, and B1 is 7. PC 60 to 127 don’t call a preset.</p>",
        "es": "<table class=\"is-num\"><thead><tr><th>Banco</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>B</th><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr><tr><th>C</th><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td></tr><tr><th>D</th><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td></tr><tr><th>E</th><td>24</td><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td></tr><tr><th>F</th><td>30</td><td>31</td><td>32</td><td>33</td><td>34</td><td>35</td></tr><tr><th>G</th><td>36</td><td>37</td><td>38</td><td>39</td><td>40</td><td>41</td></tr><tr><th>H</th><td>42</td><td>43</td><td>44</td><td>45</td><td>46</td><td>47</td></tr><tr><th>I</th><td>48</td><td>49</td><td>50</td><td>51</td><td>52</td><td>53</td></tr><tr><th>J</th><td>54</td><td>55</td><td>56</td><td>57</td><td>58</td><td>59</td></tr></tbody></table><p>Algunos DAW cuentan los programas de 1 a 128. En ellos, suma 1: el A1 es el programa 1, y el B1 es el 7. PC 60 a 127 no llaman presets.</p>"
       }
      },
      {
       "name": {
        "pt": "Andar pelos bancos, presets e LIVE",
        "en": "Move through banks, presets and LIVE",
        "es": "Moverte por bancos, presets y LIVE"
       },
       "type": {
        "pt": "CC 81 a 85",
        "en": "CC 81 to 85",
        "es": "CC 81 a 85"
       },
       "desc": {
        "pt": "<table><thead><tr><th>CC</th><th>Valor</th><th>O que faz</th></tr></thead><tbody><tr><th>81</th><td>127</td><td>Sobe o banco</td></tr><tr><th>82</th><td>127</td><td>Desce o banco</td></tr><tr><th>83</th><td>127</td><td>Sobe o preset</td></tr><tr><th>84</th><td>127</td><td>Desce o preset</td></tr><tr><th>85</th><td>127</td><td>Entra no LIVE</td></tr><tr><th>85</th><td>0</td><td>Sai do LIVE</td></tr></tbody></table><p>Aqui o valor precisa ser exatamente esse.</p>",
        "en": "<table><thead><tr><th>CC</th><th>Value</th><th>What it does</th></tr></thead><tbody><tr><th>81</th><td>127</td><td>Bank up</td></tr><tr><th>82</th><td>127</td><td>Bank down</td></tr><tr><th>83</th><td>127</td><td>Preset up</td></tr><tr><th>84</th><td>127</td><td>Preset down</td></tr><tr><th>85</th><td>127</td><td>Enters LIVE</td></tr><tr><th>85</th><td>0</td><td>Exits LIVE</td></tr></tbody></table><p>Here the value must be exactly that one.</p>",
        "es": "<table><thead><tr><th>CC</th><th>Valor</th><th>Qué hace</th></tr></thead><tbody><tr><th>81</th><td>127</td><td>Sube el banco</td></tr><tr><th>82</th><td>127</td><td>Baja el banco</td></tr><tr><th>83</th><td>127</td><td>Sube el preset</td></tr><tr><th>84</th><td>127</td><td>Baja el preset</td></tr><tr><th>85</th><td>127</td><td>Entra en LIVE</td></tr><tr><th>85</th><td>0</td><td>Sale del LIVE</td></tr></tbody></table><p>Aquí el valor debe ser exactamente ese.</p>"
       }
      },
      {
       "name": {
        "pt": "Pisar num footswitch do LIVE",
        "en": "Press a LIVE footswitch",
        "es": "Pisar un footswitch del LIVE"
       },
       "type": {
        "pt": "CC 102 a 107",
        "en": "CC 102 to 107",
        "es": "CC 102 a 107"
       },
       "desc": {
        "pt": "<table class=\"is-num\"><thead><tr><th>FS1</th><th>FS2</th><th>FS3</th><th>FS4</th><th>FS5</th><th>FS6</th></tr></thead><tbody><tr><th>102</th><td>103</td><td>104</td><td>105</td><td>106</td><td>107</td></tr></tbody></table><p><strong>127 pisa e 0 solta</strong>, como o seu pé. O tempo entre os dois decide o gesto: curto é o toque, longo é o segurar, e dois toques seguidos são o pisar de novo. Vale em todos os modos do LIVE.</p><p>Mande sempre o 0 no fim, senão o footswitch fica pisado.</p>",
        "en": "<table class=\"is-num\"><thead><tr><th>FS1</th><th>FS2</th><th>FS3</th><th>FS4</th><th>FS5</th><th>FS6</th></tr></thead><tbody><tr><th>102</th><td>103</td><td>104</td><td>105</td><td>106</td><td>107</td></tr></tbody></table><p><strong>127 presses and 0 releases</strong>, like your foot. The time between them decides the gesture: short is the tap, long is the hold, and two quick taps are press again. It works in every LIVE mode.</p><p>Always send the 0 at the end, or the footswitch stays pressed.</p>",
        "es": "<table class=\"is-num\"><thead><tr><th>FS1</th><th>FS2</th><th>FS3</th><th>FS4</th><th>FS5</th><th>FS6</th></tr></thead><tbody><tr><th>102</th><td>103</td><td>104</td><td>105</td><td>106</td><td>107</td></tr></tbody></table><p><strong>127 pisa y 0 suelta</strong>, como tu pie. El tiempo entre los dos decide el gesto: corto es el toque, largo es mantener, y dos toques seguidos son pisar de nuevo. Vale en todos los modos del LIVE.</p><p>Envía siempre el 0 al final, si no el footswitch queda pisado.</p>"
       }
      },
      {
       "name": {
        "pt": "Deixar um footswitch ligado ou desligado",
        "en": "Set a footswitch on or off",
        "es": "Dejar un footswitch encendido o apagado"
       },
       "type": {
        "pt": "CC 108 a 113",
        "en": "CC 108 to 113",
        "es": "CC 108 a 113"
       },
       "desc": {
        "pt": "<table class=\"is-num\"><thead><tr><th>FS1</th><th>FS2</th><th>FS3</th><th>FS4</th><th>FS5</th><th>FS6</th></tr></thead><tbody><tr><th>108</th><td>109</td><td>110</td><td>111</td><td>112</td><td>113</td></tr></tbody></table><p><strong>127 liga e 0 desliga</strong>. Repetir o mesmo valor não muda nada, então a música fica certa mesmo começando pelo meio. É a melhor escolha para gravar no projeto do DAW.</p><p>Vale para o toque de STOMP, MACROS, CONTROL (127 é o FX 2, 0 é o FX 1), STEPS e ONDA. Não vale com o FAVORITO no toque.</p>",
        "en": "<table class=\"is-num\"><thead><tr><th>FS1</th><th>FS2</th><th>FS3</th><th>FS4</th><th>FS5</th><th>FS6</th></tr></thead><tbody><tr><th>108</th><td>109</td><td>110</td><td>111</td><td>112</td><td>113</td></tr></tbody></table><p><strong>127 turns on and 0 turns off</strong>. Repeating the same value changes nothing, so the song comes out right even if you start in the middle. It’s the best choice for a DAW project.</p><p>It works for the tap of STOMP, MACROS, CONTROL (127 is FX 2, 0 is FX 1), STEPS and WAVE. It doesn’t work with FAVORITE on the tap.</p>",
        "es": "<table class=\"is-num\"><thead><tr><th>FS1</th><th>FS2</th><th>FS3</th><th>FS4</th><th>FS5</th><th>FS6</th></tr></thead><tbody><tr><th>108</th><td>109</td><td>110</td><td>111</td><td>112</td><td>113</td></tr></tbody></table><p><strong>127 enciende y 0 apaga</strong>. Repetir el mismo valor no cambia nada, así que la canción queda bien aunque empieces por la mitad. Es la mejor opción para grabar en el proyecto del DAW.</p><p>Vale para el toque de STOMP, MACROS, CONTROL (127 es el FX 2, 0 es el FX 1), STEPS y ONDA. No vale con el FAVORITO en el toque.</p>"
       }
      },
      {
       "name": {
        "pt": "Regras dos footswitches",
        "en": "Footswitch rules",
        "es": "Reglas de los footswitches"
       },
       "type": {
        "pt": "CC 102 a 113",
        "en": "CC 102 to 113",
        "es": "CC 102 a 113"
       },
       "desc": {
        "pt": "<ul><li>De 64 a 127 conta como 127. De 0 a 63 conta como 0.</li><li>Na tela PRESET, eles só agem nos modos que ligam e desligam. Para os outros, mande antes CC 85 = 127.</li><li>Trocar de preset, de layer ou de modo solta o footswitch que ficou pisado. O All Notes Off (CC 123) também.</li><li>Nas controladoras de 4 footswitches, valem só os números do FS1 ao FS4.</li><li>O FS GLOBAL e os footswitches externos não têm número.</li><li>Se o card <strong>Controle pelo computador</strong> pedir para atualizar o firmware, a sua controladora ainda não conhece os CCs 102 a 113. Abra o atualizador online e, se ela já aparecer em dia, use Reinstalar.</li></ul>",
        "en": "<ul><li>64 to 127 counts as 127. 0 to 63 counts as 0.</li><li>On the PRESET screen, they only act on modes that turn on and off. For the others, send CC 85 = 127 first.</li><li>Changing preset, layer or mode releases a footswitch left pressed. So does All Notes Off (CC 123).</li><li>On 4-footswitch controllers, only the numbers for FS1 to FS4 work.</li><li>FS GLOBAL and the external footswitches have no number.</li><li>If the <strong>Control from the computer</strong> card asks you to update the firmware, your controller doesn’t know CC 102 to 113 yet. Open the online updater and, if it already shows as up to date, use Reinstalar (Reinstall).</li></ul>",
        "es": "<ul><li>De 64 a 127 cuenta como 127. De 0 a 63 cuenta como 0.</li><li>En la pantalla PRESET, solo actúan en los modos que encienden y apagan. Para los demás, envía antes CC 85 = 127.</li><li>Cambiar de preset, de layer o de modo suelta el footswitch que quedó pisado. El All Notes Off (CC 123) también.</li><li>En las controladoras de 4 footswitches, valen solo los números del FS1 al FS4.</li><li>El FS GLOBAL y los footswitches externos no tienen número.</li><li>Si la tarjeta <strong>Control desde el ordenador</strong> pide actualizar el firmware, tu controladora aún no conoce los CC 102 a 113. Abre el actualizador online y, si ya aparece al día, usa Reinstalar.</li></ul>"
       }
      }
     ],
     "see": [
      "midi-in-device",
      "midi-in-host",
      "midi-in-problemas"
     ],
     "words": "tabela pc cc program change control change implementação midi chart footswitch 102 108 113 81 85",
     "group": {
      "pt": "Consulta",
      "en": "Reference",
      "es": "Consulta"
     },
     "nav": {
      "pt": "Tabela de mensagens",
      "en": "Message table",
      "es": "Tabla de mensajes"
     },
     "sub": {
      "pt": "PC e CC",
      "en": "PC and CC",
      "es": "PC y CC"
     }
    },
    {
     "id": "midi-in-problemas",
     "title": {
      "pt": "Mandei MIDI e a BFMiDi não respondeu",
      "en": "I sent MIDI and the BFMiDi didn’t respond",
      "es": "Envié MIDI y la BFMiDi no respondió"
     },
     "purpose": {
      "pt": "Confira nesta ordem: quase sempre é o canal ou a opção desligada.",
      "en": "Check in this order: it’s almost always the channel or the option being off.",
      "es": "Revisa en este orden: casi siempre es el canal o la opción desactivada."
     },
     "howto": [
      {
       "pt": "A opção está ligada? USB DEVICE: <strong>Controle pelo computador</strong>. USB HOST e Bluetooth: <strong>MIDI Control Host BFMiDi</strong>.",
       "en": "Is the option on? USB DEVICE: <strong>Control from the computer</strong>. USB HOST and Bluetooth: <strong>BFMiDi MIDI Control Host</strong>.",
       "es": "¿La opción está activada? USB DEVICE: <strong>Control desde el ordenador</strong>. USB HOST y Bluetooth: <strong>MIDI Control Host BFMiDi</strong>."
      },
      {
       "pt": "O canal é o mesmo nos dois lados? Na USB DEVICE, a controladora ouve o canal 16 de fábrica.",
       "en": "Is the channel the same on both sides? Over USB DEVICE, the controller listens to channel 16 by default.",
       "es": "¿El canal es el mismo en los dos lados? Por USB DEVICE, la controladora escucha el canal 16 de fábrica."
      },
      {
       "pt": "No DAW, a trilha está com a saída <strong>BFMiDi</strong>? Muitos DAWs pedem para habilitar essa saída nas preferências de MIDI.",
       "en": "In the DAW, is the track’s output set to <strong>BFMiDi</strong>? Many DAWs need that output enabled in the MIDI preferences.",
       "es": "En el DAW, ¿la pista tiene la salida <strong>BFMiDi</strong>? Muchos DAW piden habilitar esa salida en las preferencias de MIDI."
      },
      {
       "pt": "Há um Kemper no Modo Amigável? Ele fica com a porta USB DEVICE, e o controle pelo computador para.",
       "en": "Is there a Kemper in Friendly Mode? It takes the USB DEVICE port, and control from the computer stops.",
       "es": "¿Hay un Kemper en el Modo Amigable? Se queda con el puerto USB DEVICE, y el control desde el ordenador se detiene."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Veio o preset vizinho",
        "en": "I got the preset next door",
        "es": "Salió el preset de al lado"
       },
       "desc": {
        "pt": "<p>O seu DAW conta os programas de 1 a 128. Some 1 ao número da tabela: para chamar o A1, mande o programa 1.</p>",
        "en": "<p>Your DAW counts programs from 1 to 128. Add 1 to the number in the table: to call A1, send program 1.</p>",
        "es": "<p>Tu DAW cuenta los programas de 1 a 128. Suma 1 al número de la tabla: para llamar el A1, envía el programa 1.</p>"
       }
      },
      {
       "name": {
        "pt": "Os presets mudam, mas os footswitches não",
        "en": "Presets change, but the footswitches don’t",
        "es": "Los presets cambian, pero los footswitches no"
       },
       "desc": {
        "pt": "<p>Veja se o card <strong>Controle pelo computador</strong> pede para atualizar o firmware. Depois, mande <strong>CC 85 = 127</strong> antes, para a controladora estar no LIVE, e confira se aquele footswitch tem função no preset.</p>",
        "en": "<p>See whether the <strong>Control from the computer</strong> card asks you to update the firmware. Then send <strong>CC 85 = 127</strong> first, so the controller is in LIVE, and check that the footswitch has a function in that preset.</p>",
        "es": "<p>Mira si la tarjeta <strong>Control desde el ordenador</strong> pide actualizar el firmware. Después, envía antes <strong>CC 85 = 127</strong>, para que la controladora esté en LIVE, y revisa que ese footswitch tenga función en el preset.</p>"
       }
      },
      {
       "name": {
        "pt": "O footswitch ficou pisado",
        "en": "The footswitch stayed pressed",
        "es": "El footswitch quedó pisado"
       },
       "desc": {
        "pt": "<p>Faltou o valor 0 depois do 127 nos CCs 102 a 107. Trocar de preset também solta. Se você só quer ligar e desligar, use os CCs 108 a 113.</p>",
        "en": "<p>The value 0 is missing after the 127 on CC 102 to 107. Changing the preset also releases it. If you only want to turn on and off, use CC 108 to 113.</p>",
        "es": "<p>Faltó el valor 0 después del 127 en los CC 102 a 107. Cambiar de preset también lo suelta. Si solo quieres encender y apagar, usa los CC 108 a 113.</p>"
       }
      },
      {
       "name": {
        "pt": "As mensagens saem em dobro",
        "en": "Messages go out twice",
        "es": "Los mensajes salen duplicados"
       },
       "desc": {
        "pt": "<p>O DAW está devolvendo para a BFMiDi o que recebe dela. Desligue a saída MIDI na trilha que grava, ou desligue o <strong>USB para MIDI OUT</strong>.</p>",
        "en": "<p>The DAW is sending back to the BFMiDi what it receives from it. Turn off the MIDI output on the track that records, or turn off <strong>USB to MIDI OUT</strong>.</p>",
        "es": "<p>El DAW está devolviendo a la BFMiDi lo que recibe de ella. Desactiva la salida MIDI en la pista que graba, o desactiva <strong>USB a MIDI OUT</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "O teclado na porta HOST não chega ao DAW",
        "en": "The keyboard on the HOST port doesn’t reach the DAW",
        "es": "El teclado del puerto HOST no llega al DAW"
       },
       "desc": {
        "pt": "<p>Ligue o <strong>MIDI reverso</strong> em <strong>HARDWARE › OUT</strong> e escolha a entrada <strong>BFMiDi</strong> no DAW. Com o <strong>MIDI Control Host</strong> ligado, PC 0 a 59 e os CCs da tabela ficam com a controladora.</p>",
        "en": "<p>Turn on <strong>reverse MIDI</strong> in <strong>HARDWARE › OUT</strong> and choose the <strong>BFMiDi</strong> input in the DAW. With <strong>MIDI Control Host</strong> on, PC 0 to 59 and the CCs in the table stay with the controller.</p>",
        "es": "<p>Activa el <strong>MIDI inverso</strong> en <strong>HARDWARE › OUT</strong> y elige la entrada <strong>BFMiDi</strong> en el DAW. Con el <strong>MIDI Control Host</strong> activado, PC 0 a 59 y los CC de la tabla se quedan en la controladora.</p>"
       }
      }
     ],
     "see": [
      "midi-in-mensagens",
      "midi-in-reverso",
      "adv-socorro"
     ],
     "words": "não funciona não responde dobrado duplicado preset errado offset",
     "group": {
      "pt": "Consulta",
      "en": "Reference",
      "es": "Consulta"
     },
     "nav": {
      "pt": "Não respondeu",
      "en": "Didn’t respond",
      "es": "No respondió"
     }
    }
   ]
  },
  {
   "id": "avancado",
   "icon": "avancado",
   "page": 6,
   "title": {
    "pt": "Avançado e solução de problemas",
    "en": "Advanced and troubleshooting",
    "es": "Avanzado y solución de problemas"
   },
   "summary": {
    "pt": "Comandos que a controladora manda para ela mesma, as integrações com aparelhos específicos e o que fazer quando algo não responde.",
    "en": "Commands the controller sends to itself, integrations with specific devices, and what to do when something doesn't respond.",
    "es": "Comandos que la controladora se envía a sí misma, las integraciones con equipos específicos y qué hacer cuando algo no responde."
   },
   "intro": {
    "pt": "<p>Nada nesta página é necessário para tocar. São recursos para quem já domina o básico e quer arrancar mais da controladora — ou precisa resolver um problema específico.</p>",
    "en": "<p>Nothing on this page is required to play. These features are for those who have already mastered the basics and want to get more out of the controller — or need to solve a specific problem.</p>",
    "es": "<p>Nada en esta página es necesario para tocar. Son funciones para quien ya domina lo básico y quiere sacarle más provecho a la controladora — o necesita resolver un problema específico.</p>"
   },
   "cards": [
    {
     "id": "adv-comandos",
     "title": {
      "pt": "Comandos de navegação (a controladora falando com ela mesma)",
      "en": "Navigation commands (the controller talking to itself)",
      "es": "Comandos de navegación (la controladora hablando consigo misma)"
     },
     "purpose": {
      "pt": "Além de mandar MIDI para fora, um footswitch pode mandar um comando para a própria controladora — trocar de banco, de preset ou de camada sem sair do LIVE.",
      "en": "Besides sending MIDI out, a footswitch can send a command to the controller itself — change bank, preset or layer without leaving LIVE.",
      "es": "Además de enviar MIDI hacia afuera, un footswitch puede enviarle un comando a la propia controladora — cambiar de banco, de preset o de capa sin salir del LIVE."
     },
     "howto": [
      {
       "pt": "Na lista de comandos de um footswitch, toque em <strong>COMANDOS / NAVEGAÇÃO</strong>: a lista pula para os comandos da própria controladora, marcados com <strong>»</strong>. Eles não precisam de canal e funcionam em qualquer gesto.",
       "en": "In a footswitch's command list, tap <strong>COMMANDS / NAVIGATION</strong>: the list jumps to the controller's own commands, marked with <strong>»</strong>. They don’t need a channel and work on any gesture.",
       "es": "En la lista de comandos de un footswitch, toca <strong>COMANDOS / NAVEGACIÓN</strong>: la lista salta a los comandos de la propia controladora, marcados con <strong>»</strong>. No necesitan canal y funcionan en cualquier gesto."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "» UP BANK e » DOWN BANK",
        "en": "» UP BANK and » DOWN BANK",
        "es": "» UP BANK y » DOWN BANK"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>Sobem e descem uma letra, chamando o preset do banco novo. Bancos desligados em BANCOS ATIVOS são pulados.</p>",
        "en": "<p>Move up or down one letter, calling up the preset in the new bank. Banks turned off in ACTIVE BANKS are skipped.</p>",
        "es": "<p>Suben y bajan una letra, llamando el preset del banco nuevo. Los bancos desactivados en BANCOS ACTIVOS se saltan.</p>"
       }
      },
      {
       "name": {
        "pt": "» UP PRESET e » DOWN PRESET",
        "en": "» UP PRESET and » DOWN PRESET",
        "es": "» UP PRESET y » DOWN PRESET"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>Andam para o preset vizinho dentro do banco, em ciclo (nas placas de quatro footswitches, só entre os quatro). É o “próxima música” com o pé, sem sair do LIVE.</p>",
        "en": "<p>Step to the neighboring preset within the bank, cycling around (on four-footswitch boards, only among those four). It's “next song” with your foot, without leaving LIVE.</p>",
        "es": "<p>Pasan al preset vecino dentro del banco, en ciclo (en las placas de cuatro footswitches, solo entre esos cuatro). Es la “próxima canción” con el pie, sin salir del LIVE.</p>"
       }
      },
      {
       "name": {
        "pt": "» OUT LIVE MODE e » ENTER/EXIT LIVE",
        "en": "» OUT LIVE MODE and » ENTER/EXIT LIVE",
        "es": "» OUT LIVE MODE y » ENTER/EXIT LIVE"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>OUT LIVE MODE sai do LIVE e volta à navegação de presets; ENTER/EXIT LIVE é o interruptor: entra e sai. Nas placas sem botão LIVE, ter um destes num footswitch é o que garante a volta.</p>",
        "en": "<p>OUT LIVE MODE leaves LIVE and goes back to preset navigation; ENTER/EXIT LIVE is the toggle: it goes in and out. On boards without a LIVE button, having one of these on a footswitch is what guarantees your way back.</p>",
        "es": "<p>OUT LIVE MODE sale del LIVE y vuelve a la navegación de presets; ENTER/EXIT LIVE es el interruptor: entra y sale. En las placas sin botón LIVE, tener uno de estos en un footswitch es lo que garantiza la vuelta.</p>"
       }
      },
      {
       "name": {
        "pt": "» TO LAYER",
        "en": "» TO LAYER",
        "es": "» TO LAYER"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>Alterna entre a Layer 1 e a Layer 2 do preset. Só faz sentido dentro do LIVE, com a Layer 2 ligada.</p>",
        "en": "<p>Switches between the preset's Layer 1 and Layer 2. It only makes sense inside LIVE, with Layer 2 turned on.</p>",
        "es": "<p>Alterna entre la Layer 1 y la Layer 2 del preset. Solo tiene sentido dentro del LIVE, con la Layer 2 activada.</p>"
       }
      },
      {
       "name": {
        "pt": "» SETLIST (NEXT/PREV PART, NEXT/PREV SONG, PART 1–8)",
        "en": "» SETLIST (NEXT/PREV PART, NEXT/PREV SONG, PART 1–8)",
        "es": "» SETLIST (NEXT/PREV PART, NEXT/PREV SONG, PART 1–8)"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>No fim da lista, sob <strong>── SETLIST ──</strong>: andam pelas partes e músicas do setlist aberto no app. Sem setlist aberto, não fazem nada. Não precisam de canal. Veja <strong>Controlar o setlist com o pé</strong> no capítulo Modo Setlist.</p>",
        "en": "<p>At the end of the list, under <strong>── SETLIST ──</strong>: move through the parts and songs of the setlist open in the app. With no setlist open, they do nothing. They don’t need a channel. See <strong>Controlling the setlist with your foot</strong> in the Setlist Mode chapter.</p>",
        "es": "<p>Al final de la lista, bajo <strong>── SETLIST ──</strong>: avanzan por las partes y canciones del setlist abierto en la app. Sin setlist abierto, no hacen nada. No necesitan canal. Mira <strong>Controlar el setlist con el pie</strong> en el capítulo Modo Setlist.</p>"
       }
      },
      {
       "name": {
        "pt": "» SETLIST NEXT PAGE / PREV PAGE",
        "en": "» SETLIST NEXT PAGE / PREV PAGE",
        "es": "» SETLIST NEXT PAGE / PREV PAGE"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>Chamam o bloco seguinte ou o anterior da música aberta no setlist do app; num bloco de NOTAS com texto comprido, rolam o texto antes. A controladora só avisa o app: sem o Modo Setlist aberto, não fazem nada. Não precisam de canal.</p>",
        "en": "<p>They call the next or the previous block of the song open in the app’s setlist; in a NOTES block with long text, they scroll the text first. The controller only tells the app: without Setlist Mode open, they do nothing. They don’t need a channel.</p>",
        "es": "<p>Llaman al bloque siguiente o al anterior de la canción abierta en el setlist de la app; en un bloque de NOTAS con texto largo, primero desplazan el texto. La controladora solo avisa a la app: sin el Modo Setlist abierto, no hacen nada. No necesitan canal.</p>"
       }
      },
      {
       "name": {
        "pt": "» STAGE / SETLIST SCREEN",
        "en": "» STAGE / SETLIST SCREEN",
        "es": "» STAGE / SETLIST SCREEN"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>Também sob <strong>── SETLIST ──</strong>: troca a tela do app entre o <strong>PALCO</strong> e o <strong>SETLIST</strong> — cada toque alterna. Com o palco fechado, não faz nada. Não precisa de canal.</p>",
        "en": "<p>Also under <strong>── SETLIST ──</strong>: switches the app screen between the <strong>STAGE</strong> and the <strong>SETLIST</strong> — each tap toggles. With the stage closed, it does nothing. It doesn’t need a channel.</p>",
        "es": "<p>También bajo <strong>── SETLIST ──</strong>: cambia la pantalla de la app entre el <strong>ESCENARIO</strong> y el <strong>SETLIST</strong> — cada toque alterna. Con el escenario cerrado, no hace nada. No necesita canal.</p>"
       }
      },
      {
       "name": {
        "pt": "Navegação em prévia (footswitches externos)",
        "en": "Preview navigation (external footswitches)",
        "es": "Navegación en vista previa (footswitches externos)"
       },
       "type": {
        "pt": "comando",
        "en": "command",
        "es": "comando"
       },
       "desc": {
        "pt": "<p>Os footswitches externos têm dois comandos exclusivos — <strong>» UP BANK PREVIEW</strong> e <strong>» DOWN BANK PREVIEW</strong> —: sobem e descem banco em prévia, sem trocar o som, esperando um footswitch do preset confirmar.</p>",
        "en": "<p>The external footswitches have two commands of their own, <strong>» UP BANK PREVIEW</strong> and <strong>» DOWN BANK PREVIEW</strong>: they move up and down through banks in preview, without changing the sound, and wait for a preset footswitch to confirm.</p>",
        "es": "<p>Los footswitches externos tienen dos comandos exclusivos, <strong>» UP BANK PREVIEW</strong> y <strong>» DOWN BANK PREVIEW</strong>: suben y bajan de banco en vista previa, sin cambiar el sonido, y esperan a que un footswitch del preset confirme.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Estes comandos não saem pelo cabo MIDI: são consumidos pela própria controladora. RAMP, STEPS e ONDA não os oferecem.",
       "en": "These commands don't go out over the MIDI cable: the controller itself uses them. RAMP, STEPS and ONDA don't offer them.",
       "es": "Estos comandos no salen por el cable MIDI: los consume la propia controladora. RAMP, STEPS y ONDA no los ofrecen."
      }
     ],
     "nav": {
      "pt": "Comandos de navegação",
      "en": "Navigation commands",
      "es": "Comandos de navegación"
     }
    },
    {
     "id": "adv-integracoes",
     "title": {
      "pt": "Integrações com aparelhos",
      "en": "Device integrations",
      "es": "Integraciones con equipos"
     },
     "purpose": {
      "pt": "Alguns aparelhos conversam com a controladora além do MIDI comum. Escolha o aparelho no Modo Amigável para ligar esses recursos.",
      "en": "Some devices talk to the controller beyond regular MIDI. Choose the device in Friendly Mode to turn these features on.",
      "es": "Algunos equipos se comunican con la controladora más allá del MIDI común. Elige el equipo en el Modo Amigable para activar estas funciones."
     },
     "fields": [
      {
       "name": {
        "pt": "Kemper Player e Stage",
        "en": "Kemper Player and Stage",
        "es": "Kemper Player y Stage"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p><strong>Kemper Player</strong>, <strong>Stage MK1</strong> e <strong>Stage MK2</strong>, pela porta DEVICE da controladora ligada no USB do Kemper: o <strong>nome do rig</strong> na tela (GET NAMES), o <strong>afinador</strong> (um footswitch mandando CC 31, ou abrindo sozinho quando você o liga no Kemper), o <strong>SEGUIR O KEMPER</strong> e o <strong>editor do rig</strong>.</p><p>Em <strong>ESPECIAIS</strong>, a lista de comandos tem os parâmetros internos do Kemper por nome, inclusive o pitch de cada slot (Voice 1, Voice 2, Detune e Mix, de −3 a +3 oitavas).</p><p>A controladora espera o Kemper terminar de iniciar, até 20 segundos, antes de mandar qualquer coisa.</p>",
        "en": "<p><strong>Kemper Player</strong>, <strong>Stage MK1</strong> and <strong>Stage MK2</strong>, with the controller's DEVICE port connected to the Kemper's USB: the <strong>rig name</strong> on the screen (GET NAMES), the <strong>tuner</strong> (a footswitch sending CC 31, or opening by itself when you turn it on at the Kemper), <strong>FOLLOW THE KEMPER</strong> and the <strong>rig editor</strong>.</p><p>Under <strong>SPECIAL</strong>, the command list has the Kemper's internal parameters by name, including each slot's pitch (Voice 1, Voice 2, Detune and Mix, from −3 to +3 octaves).</p><p>The controller waits for the Kemper to finish starting up, for up to 20 seconds, before sending anything.</p>",
        "es": "<p><strong>Kemper Player</strong>, <strong>Stage MK1</strong> y <strong>Stage MK2</strong>, con el puerto DEVICE de la controladora conectado al USB del Kemper: el <strong>nombre del rig</strong> en la pantalla (GET NAMES), el <strong>afinador</strong> (un footswitch enviando CC 31, o abriéndose solo cuando lo enciendes en el Kemper), el <strong>SEGUIR EL KEMPER</strong> y el <strong>editor del rig</strong>.</p><p>En <strong>ESPECIALES</strong>, la lista de comandos tiene los parámetros internos del Kemper por nombre, incluso el pitch de cada slot (Voice 1, Voice 2, Detune y Mix, de −3 a +3 octavas).</p><p>La controladora espera a que el Kemper termine de iniciar, hasta 20 segundos, antes de enviar cualquier cosa.</p>"
       }
      },
      {
       "name": {
        "pt": "Valeton GP-5",
        "en": "Valeton GP-5",
        "es": "Valeton GP-5"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>Plugada no USB Host: a lista de comandos ganha os <strong>parâmetros internos</strong> da GP-5 por nome — o mesmo que girar os knobs dela pela controladora. No TAP TEMPO, um destino <strong>CC 119</strong> manda o tempo do delay em milissegundos (até 1 s), acertando na primeira batida. E o <strong>editor de preset</strong> completo. A <strong>GP-50</strong> usa os CCs dela e recebe o BPM batido no tap.</p>",
        "en": "<p>Plugged into the USB Host: the command list gains the GP-5's <strong>internal parameters</strong> by name — the same as turning its knobs from the controller. In TAP TEMPO, a <strong>CC 119</strong> target sends the delay time in milliseconds (up to 1 s), so the tempo is right from the first beat. Plus the full <strong>preset editor</strong>. The <strong>GP-50</strong> uses its own CCs and receives the BPM you tap.</p>",
        "es": "<p>Conectada al USB Host: la lista de comandos incorpora los <strong>parámetros internos</strong> de la GP-5 por nombre — lo mismo que girar sus knobs desde la controladora. En el TAP TEMPO, un destino <strong>CC 119</strong> envía el tiempo del delay en milisegundos (hasta 1 s), así el tiempo queda exacto desde el primer golpe. Y el <strong>editor de preset</strong> completo. La <strong>GP-50</strong> usa sus propios CC y recibe el BPM marcado en el tap.</p>"
       }
      },
      {
       "name": {
        "pt": "IK TONEX ONE",
        "en": "IK TONEX ONE",
        "es": "IK TONEX ONE"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>Plugada no USB Host, é reconhecida sozinha: troca de preset pelo PC de cada preset da BFMiDi, canal próprio para cada TONEX (até duas no hub) o <strong>editor de preset</strong>, o simulador de gabinete pela tela e comandos de navegação pelo pé.</p>",
        "en": "<p>Plugged into the USB Host, it's recognized automatically: preset changes through each BFMiDi preset's PC, a channel of its own for each TONEX (up to two on a hub), the <strong>preset editor</strong>, the cab simulator on screen and navigation commands by foot.</p>",
        "es": "<p>Conectada al USB Host, se reconoce sola: cambio de preset por el PC de cada preset de la BFMiDi, canal propio para cada TONEX (hasta dos en el hub), el <strong>editor de preset</strong>, el simulador de gabinete desde la pantalla y comandos de navegación con el pie.</p>"
       }
      },
      {
       "name": {
        "pt": "Neural DSP Nano Cortex",
        "en": "Neural DSP Nano Cortex",
        "es": "Neural DSP Nano Cortex"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>Plugada sozinha no USB Host: o <strong>afinador</strong> na tela da controladora (um footswitch mandando CC 43 no canal da Nano) e no Modo Palco, o <strong>nome do preset</strong> da Nano na tela (GET NAMES, ligado no card do Modo Amigável) e o <strong>editor de preset</strong>. Os <strong>knobs</strong> da Nano (amp, volume da captura, gate e os parâmetros dos FX) também aparecem por nome na lista de comandos de qualquer modo, em ESPECIAIS — o footswitch mexe no knob ao vivo, sem gravar na Nano. Com o Cortex Cloud conectado por Bluetooth, a Nano recusa a conversa pelo USB.</p>",
        "en": "<p>Plugged into the USB Host on its own: the <strong>tuner</strong> on the controller's screen (a footswitch sending CC 43 on the Nano's channel) and in Stage Mode, the Nano's <strong>preset name</strong> on the screen (GET NAMES, turned on in the Friendly Mode card) and the <strong>preset editor</strong>. The Nano's <strong>knobs</strong> (amp, capture volume, gate and FX parameters) also appear by name in the command list of any mode, under SPECIAL — the footswitch moves the knob live, without saving on the Nano. With Cortex Cloud connected over Bluetooth, the Nano refuses to talk over USB.</p>",
        "es": "<p>Conectada sola al USB Host: el <strong>afinador</strong> en la pantalla de la controladora (un footswitch enviando CC 43 en el canal de la Nano) y en el Modo Escenario, el <strong>nombre del preset</strong> de la Nano en la pantalla (GET NAMES, activado en la tarjeta del Modo Amigable) y el <strong>editor de preset</strong>. Los <strong>knobs</strong> de la Nano (amp, volumen de la captura, gate y parámetros de los FX) también aparecen por nombre en la lista de comandos de cualquier modo, en ESPECIALES — el footswitch mueve el knob en vivo, sin grabar en la Nano. Con el Cortex Cloud conectado por Bluetooth, la Nano rechaza la comunicación por USB.</p>"
       }
      },
      {
       "name": {
        "pt": "Hotone Ampero II Stomp",
        "en": "Hotone Ampero II Stomp",
        "es": "Hotone Ampero II Stomp"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>Plugada no USB Host: o <strong>editor de preset</strong> (trocar efeito, ligar e desligar blocos, mexer nos knobs, salvar) e o <strong>palco especial</strong> da Ampero no Modo Palco. Os <strong>parâmetros de cada efeito</strong> aparecem na lista de comandos de qualquer modo, agrupados pelo tipo de efeito (DRIVE, DELAY, REVERB…) e com o nome de cada knob; o footswitch age no primeiro efeito daquele tipo que estiver na cadeia do preset. Em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL › AVANÇADO</strong>, o <strong>GET NAMES · AMPERO</strong> mostra o nome do preset da Ampero na tela, e o <strong>SEGUIR A AMPERO</strong> leva a controladora ao preset cujo PC chama o preset trocado no pé da Ampero.</p>",
        "en": "<p>Plugged into the USB Host: the <strong>preset editor</strong> (change effects, turn blocks on and off, move the knobs, save) and the Ampero's <strong>special stage</strong> in Stage Mode. Each effect's <strong>parameters</strong> appear in the command list of any mode, grouped by effect type (DRIVE, DELAY, REVERB…) and with each knob's name; the footswitch acts on the first effect of that type in the preset's chain. In <strong>SETTINGS › FRIENDLY MODE › ADVANCED</strong>, <strong>GET NAMES · AMPERO</strong> shows the Ampero preset name on the screen, and <strong>FOLLOW THE AMPERO</strong> takes the controller to the preset whose PC calls the preset changed on the Ampero's footswitches.</p>",
        "es": "<p>Conectada al USB Host: el <strong>editor de preset</strong> (cambiar efectos, encender y apagar bloques, mover los knobs, guardar) y el <strong>escenario especial</strong> de la Ampero en el Modo Escenario. Los <strong>parámetros de cada efecto</strong> aparecen en la lista de comandos de cualquier modo, agrupados por tipo de efecto (DRIVE, DELAY, REVERB…) y con el nombre de cada knob; el footswitch actúa sobre el primer efecto de ese tipo en la cadena del preset. En <strong>CONFIGURACIÓN › MODO AMIGABLE › AVANZADO</strong>, <strong>GET NAMES · AMPERO</strong> muestra el nombre del preset de la Ampero en la pantalla, y <strong>SEGUIR LA AMPERO</strong> lleva la controladora al preset cuyo PC llama al preset cambiado en el pie de la Ampero.</p>"
       }
      },
      {
       "name": {
        "pt": "BOSS GT-1000 e GT-1000CORE",
        "en": "BOSS GT-1000 and GT-1000CORE",
        "es": "BOSS GT-1000 y GT-1000CORE"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>No Modo Amigável, todos os parâmetros do patch entram na lista de comandos (em ESPECIAIS), e saem por SysEx. No USB Host, o <strong>editor de preset</strong> com os 31 blocos.</p>",
        "en": "<p>In Friendly Mode, every patch parameter goes into the command list (under SPECIAL), and is sent by SysEx. On the USB Host, the <strong>preset editor</strong> with all 31 blocks.</p>",
        "es": "<p>En el Modo Amigable, todos los parámetros del patch entran en la lista de comandos (en ESPECIALES) y salen por SysEx. En el USB Host, el <strong>editor de preset</strong> con los 31 bloques.</p>"
       }
      },
      {
       "name": {
        "pt": "ZOOM MS-70CDR, MS-50G e MS-60B",
        "en": "ZOOM MS-70CDR, MS-50G and MS-60B",
        "es": "ZOOM MS-70CDR, MS-50G y MS-60B"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>Esses MultiStomp só têm MIDI pela USB: ligue-os no USB Host. A lista ganha os presets (PC, PRESET 1 a 50), o afinador (CC 74: 127 liga, 0 desliga) e, sob <strong>ZOOM EFEITOS</strong>, os comandos <strong>FX 1</strong>, <strong>FX 2</strong> e <strong>FX 3 Liga/Desliga</strong> — os três primeiros efeitos da cadeia, que a controladora liga e desliga pelo protocolo da própria Zoom (valor 64 ou mais liga).</p>",
        "en": "<p>These MultiStomps only have MIDI over USB: plug them into the USB Host. The list gets the presets (PC, PRESET 1 to 50), the tuner (CC 74: 127 on, 0 off) and, under <strong>ZOOM EFEITOS</strong>, the <strong>FX 1</strong>, <strong>FX 2</strong> and <strong>FX 3 Liga/Desliga</strong> (on/off) commands — the first three effects in the chain, which the controller turns on and off using Zoom's own protocol (value 64 or more turns on).</p>",
        "es": "<p>Estos MultiStomp solo tienen MIDI por USB: conéctalos al USB Host. La lista gana los presets (PC, PRESET 1 a 50), el afinador (CC 74: 127 enciende, 0 apaga) y, bajo <strong>ZOOM EFEITOS</strong>, los comandos <strong>FX 1</strong>, <strong>FX 2</strong> y <strong>FX 3 Liga/Desliga</strong> (encender/apagar) — los tres primeros efectos de la cadena, que la controladora enciende y apaga con el protocolo de la propia Zoom (valor 64 o más enciende).</p>"
       }
      },
      {
       "name": {
        "pt": "BOSS MS-3",
        "en": "BOSS MS-3",
        "es": "BOSS MS-3"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>O MS-3 não entende CC de parâmetro comum. Plugado no USB Host, ele é reconhecido sozinho e o host converte os comandos para o formato próprio da Boss — não há chave para ligar. Outros aparelhos Roland e BOSS, como a Katana, recebem os CC e PC como qualquer pedal comum. Exige o USB Host 4.0.</p>",
        "en": "<p>The MS-3 doesn't understand regular parameter CCs. Plugged into the USB Host, it's recognized on its own and the host converts the commands into Boss's own format — there's no switch to turn on. Other Roland and BOSS devices, such as the Katana, get CCs and PCs like any regular pedal. Requires USB Host 4.0.</p>",
        "es": "<p>El MS-3 no entiende los CC de parámetro comunes. Conectado al USB Host, se reconoce solo y el host convierte los comandos al formato propio de Boss — no hay interruptor que activar. Otros equipos Roland y BOSS, como el Katana, reciben los CC y PC como cualquier pedal común. Requiere el USB Host 4.0.</p>"
       }
      },
      {
       "name": {
        "pt": "WillTone",
        "en": "WillTone",
        "es": "WillTone"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>O app de afinação ligado na porta USB DEVICE: o afinador dele aparece na tela da controladora.</p>",
        "en": "<p>The tuner app connected to the USB DEVICE port: its tuner appears on the controller's screen.</p>",
        "es": "<p>La app de afinación conectada al puerto USB DEVICE: su afinador aparece en la pantalla de la controladora.</p>"
       }
      },
      {
       "name": {
        "pt": "Um DAW no computador",
        "en": "A DAW on the computer",
        "es": "Un DAW en la computadora"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>Repassar o MIDI do computador aos pedais e deixar o DAW trocar os presets: veja <a href=\"#configuracoes/cfg-tempos\">IN e OUT</a>.</p>",
        "en": "<p>Pass the computer's MIDI along to the pedals and let the DAW change the presets: see <a href=\"#configuracoes/cfg-tempos\">IN and OUT</a>.</p>",
        "es": "<p>Reenviar el MIDI de la computadora a los pedales y dejar que el DAW cambie los presets: mira <a href=\"#configuracoes/cfg-tempos\">IN y OUT</a>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Os editores de preset estão explicados no capítulo <strong>Editores de preset dos aparelhos</strong>.",
       "en": "The preset editors are explained in the <strong>Device preset editors</strong> chapter.",
       "es": "Los editores de preset se explican en el capítulo <strong>Editores de preset de los aparatos</strong>."
      }
     ]
    },
    {
     "id": "adv-aparelhos",
     "title": {
      "pt": "Aparelhos do Modo Amigável",
      "en": "Friendly Mode devices",
      "es": "Equipos del Modo Amigable"
     },
     "purpose": {
      "pt": "Os aparelhos que já vêm com os nomes prontos. Escolhendo um deles, o editor troca números por nomes. O seu não está aqui? Crie um aparelho personalizado.",
      "en": "The devices that come with their names ready. When you choose one of them, the editor swaps numbers for names. Yours isn't here? Create a custom device.",
      "es": "Los equipos que ya vienen con los nombres listos. Al elegir uno de ellos, el editor cambia números por nombres. ¿El tuyo no está aquí? Crea un aparato personalizado."
     },
     "howto": [],
     "fields": [
      {
       "name": {
        "pt": "Pedaleiras e modeladores",
        "en": "Multi-effects and modelers",
        "es": "Pedaleras y modeladores"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p><strong>BFX</strong> MiniLoop · <strong>BOSS</strong> GT-1000 / CORE, MS-3 · <strong>Darkglass</strong> Anagram · <strong>Fractal</strong> VP4, VP4+ · <strong>HeadRush</strong> MX5, Flex Prime · <strong>Hotone</strong> Ampero II Stomp, Ampero II Stage, Ampero Mini, Ampero MP350 · <strong>IK Multimedia</strong> TONEX ONE, ONE+, Pedal, Board · <strong>Kemper</strong> Player, Stage MK1, Stage MK2 · <strong>Line 6</strong> HX Stomp, HX One, M5, M9 · <strong>Livtra</strong> NANOCORE, NANOCORE PRO, MOSAIC, AETHER, CORVEN, ZENITH, VELRIX · <strong>Neural DSP</strong> Nano Cortex, Quad Cortex · <strong>Sonicake</strong> Pocket Master · <strong>Soran</strong> Dual Stomp, Dual Stomp Lite, Tiny Stomp · <strong>Synergy</strong> · <strong>TC Electronic</strong> Plethora X5/X3 · <strong>Valeton</strong> GP-5, GP-50, GP-150, GP-180, GP-200LT · <strong>Zoom</strong> MS-50G, MS-60B, MS-70CDR</p>",
        "en": "<p><strong>BFX</strong> MiniLoop · <strong>BOSS</strong> GT-1000 / CORE, MS-3 · <strong>Darkglass</strong> Anagram · <strong>Fractal</strong> VP4, VP4+ · <strong>HeadRush</strong> MX5, Flex Prime · <strong>Hotone</strong> Ampero II Stomp, Ampero II Stage, Ampero Mini, Ampero MP350 · <strong>IK Multimedia</strong> TONEX ONE, ONE+, Pedal, Board · <strong>Kemper</strong> Player, Stage MK1, Stage MK2 · <strong>Line 6</strong> HX Stomp, HX One, M5, M9 · <strong>Livtra</strong> NANOCORE, NANOCORE PRO, MOSAIC, AETHER, CORVEN, ZENITH, VELRIX · <strong>Neural DSP</strong> Nano Cortex, Quad Cortex · <strong>Sonicake</strong> Pocket Master · <strong>Soran</strong> Dual Stomp, Dual Stomp Lite, Tiny Stomp · <strong>Synergy</strong> · <strong>TC Electronic</strong> Plethora X5/X3 · <strong>Valeton</strong> GP-5, GP-50, GP-150, GP-180, GP-200LT · <strong>Zoom</strong> MS-50G, MS-60B, MS-70CDR</p>",
        "es": "<p><strong>BFX</strong> MiniLoop · <strong>BOSS</strong> GT-1000 / CORE, MS-3 · <strong>Darkglass</strong> Anagram · <strong>Fractal</strong> VP4, VP4+ · <strong>HeadRush</strong> MX5, Flex Prime · <strong>Hotone</strong> Ampero II Stomp, Ampero II Stage, Ampero Mini, Ampero MP350 · <strong>IK Multimedia</strong> TONEX ONE, ONE+, Pedal, Board · <strong>Kemper</strong> Player, Stage MK1, Stage MK2 · <strong>Line 6</strong> HX Stomp, HX One, M5, M9 · <strong>Livtra</strong> NANOCORE, NANOCORE PRO, MOSAIC, AETHER, CORVEN, ZENITH, VELRIX · <strong>Neural DSP</strong> Nano Cortex, Quad Cortex · <strong>Sonicake</strong> Pocket Master · <strong>Soran</strong> Dual Stomp, Dual Stomp Lite, Tiny Stomp · <strong>Synergy</strong> · <strong>TC Electronic</strong> Plethora X5/X3 · <strong>Valeton</strong> GP-5, GP-50, GP-150, GP-180, GP-200LT · <strong>Zoom</strong> MS-50G, MS-60B, MS-70CDR</p>"
       }
      },
      {
       "name": {
        "pt": "Delays, reverbs e efeitos",
        "en": "Delays, reverbs and effects",
        "es": "Delays, reverbs y efectos"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p><strong>Alexander</strong> Wavelength · <strong>BOSS</strong> SL-2 · <strong>Eventide</strong> H90 · <strong>Hotone</strong> Freqlux · Sepia Delay e Cosmos Reverb · <strong>Selah</strong> Scarlett Love OD · <strong>Strymon</strong> BigSky, BlueSky, TimeLine, El Capistan, Flint, Mobius · <strong>Universal Audio</strong> UAFX Ruby, Enigmatic, Lion, Dream, Astra, Starlight, Golden, OX Stomp · <strong>VTR</strong> Narciso, Loki, Kailani, Ignis, Helios, Venator, Sanctum, Imago · <strong>Wampler</strong> Pantheon Deluxe</p>",
        "en": "<p><strong>Alexander</strong> Wavelength · <strong>BOSS</strong> SL-2 · <strong>Eventide</strong> H90 · <strong>Hotone</strong> Freqlux · Sepia Delay and Cosmos Reverb · <strong>Selah</strong> Scarlett Love OD · <strong>Strymon</strong> BigSky, BlueSky, TimeLine, El Capistan, Flint, Mobius · <strong>Universal Audio</strong> UAFX Ruby, Enigmatic, Lion, Dream, Astra, Starlight, Golden, OX Stomp · <strong>VTR</strong> Narciso, Loki, Kailani, Ignis, Helios, Venator, Sanctum, Imago · <strong>Wampler</strong> Pantheon Deluxe</p>",
        "es": "<p><strong>Alexander</strong> Wavelength · <strong>BOSS</strong> SL-2 · <strong>Eventide</strong> H90 · <strong>Hotone</strong> Freqlux · Sepia Delay y Cosmos Reverb · <strong>Selah</strong> Scarlett Love OD · <strong>Strymon</strong> BigSky, BlueSky, TimeLine, El Capistan, Flint, Mobius · <strong>Universal Audio</strong> UAFX Ruby, Enigmatic, Lion, Dream, Astra, Starlight, Golden, OX Stomp · <strong>VTR</strong> Narciso, Loki, Kailani, Ignis, Helios, Venator, Sanctum, Imago · <strong>Wampler</strong> Pantheon Deluxe</p>"
       }
      },
      {
       "name": {
        "pt": "Aplicativos",
        "en": "Apps",
        "es": "Aplicaciones"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p><strong>WillTone</strong> (afinador)</p>",
        "en": "<p><strong>WillTone</strong> (tuner)</p>",
        "es": "<p><strong>WillTone</strong> (afinador)</p>"
       }
      },
      {
       "name": {
        "pt": "Não achou?",
        "en": "Didn't find it?",
        "es": "¿No lo encontraste?"
       },
       "type": {
        "pt": "USER 1, 2 e 3",
        "en": "USER 1, 2 and 3",
        "es": "USER 1, 2 y 3"
       },
       "desc": {
        "pt": "<p>Em <strong>MODO AMIGÁVEL › AVANÇADO</strong> você dá nome ao aparelho, aos comandos e aos presets dele. Veja <a href=\"#configuracoes/cfg-user\">Aparelho personalizado</a>. E lembre: qualquer aparelho com MIDI funciona pelos números, mesmo fora desta lista.</p>",
        "en": "<p>In <strong>FRIENDLY MODE › ADVANCED</strong> you name the device, its commands and its presets. See <a href=\"#configuracoes/cfg-user\">Custom device</a>. And remember: any device with MIDI works by numbers, even if it's not on this list.</p>",
        "es": "<p>En <strong>MODO AMIGABLE › AVANZADO</strong> le pones nombre al equipo, a sus comandos y a sus presets. Mira <a href=\"#configuracoes/cfg-user\">Aparato personalizado</a>. Y recuerda: cualquier equipo con MIDI funciona por los números, aunque no esté en esta lista.</p>"
       }
      }
     ],
     "see": [
      "cfg-amigavel",
      "cfg-user",
      "adv-integracoes"
     ],
     "words": "compativel compatibilidade marcas pedais lista"
    },
    {
     "id": "adv-backup-view",
     "title": {
      "pt": "Backup View — ler um backup no navegador",
      "en": "Backup View — read a backup in the browser",
      "es": "Backup View — leer un backup en el navegador"
     },
     "purpose": {
      "pt": "Uma página que abre o arquivo de backup e mostra os presets, o que cada footswitch faz, conflitos de MIDI e a saúde da controladora. Nada sai do seu computador.",
      "en": "A page that opens the backup file and shows the presets, what each footswitch does, MIDI conflicts and the controller's health. Nothing leaves your computer.",
      "es": "Una página que abre el archivo de backup y muestra los presets, lo que hace cada footswitch, los conflictos de MIDI y la salud de la controladora. Nada sale de tu computadora."
     },
     "howto": [
      {
       "pt": "Faça uma cópia em <strong>CONFIGURAÇÕES › BACKUP › COMPLETO</strong>.",
       "en": "Make a copy in <strong>SETTINGS › BACKUP › FULL</strong>.",
       "es": "Haz una copia en <strong>CONFIGURACIÓN › BACKUP › COMPLETO</strong>."
      },
      {
       "pt": "Abra o <a href=\"https://bffx-updates.github.io/Backup_View/\" target=\"_blank\" rel=\"noopener\">Backup View</a> e arraste o arquivo para a página.",
       "en": "Open <a href=\"https://bffx-updates.github.io/Backup_View/\" target=\"_blank\" rel=\"noopener\">Backup View</a> and drag the file onto the page.",
       "es": "Abre <a href=\"https://bffx-updates.github.io/Backup_View/\" target=\"_blank\" rel=\"noopener\">Backup View</a> y arrastra el archivo a la página."
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Presets",
        "en": "Presets",
        "es": "Presets"
       },
       "type": {
        "pt": "o repertório todo",
        "en": "your whole repertoire",
        "es": "todo el repertorio"
       },
       "desc": {
        "pt": "<p>Cada preset com o PC, os extras e os footswitches, já com os nomes do seu aparelho.</p>",
        "en": "<p>Each preset with its PC, extras and footswitches, already with your device's names.</p>",
        "es": "<p>Cada preset con el PC, los extras y los footswitches, ya con los nombres de tu equipo.</p>"
       }
      },
      {
       "name": {
        "pt": "Conflitos",
        "en": "Conflicts",
        "es": "Conflictos"
       },
       "type": {
        "pt": "aba dos presets",
        "en": "presets tab",
        "es": "pestaña de los presets"
       },
       "desc": {
        "pt": "<p>Aponta o que provavelmente está errado: o mesmo aparelho trocando de som duas vezes na chamada, dois footswitches no mesmo CC, um preset que não existe no aparelho.</p>",
        "en": "<p>Points out what's probably wrong: the same device changing sounds twice when the preset is called, two footswitches on the same CC, a preset that doesn't exist on the device.</p>",
        "es": "<p>Señala lo que probablemente está mal: el mismo equipo cambiando de sonido dos veces en la llamada, dos footswitches en el mismo CC, un preset que no existe en el equipo.</p>"
       }
      },
      {
       "name": {
        "pt": "Saúde",
        "en": "Health",
        "es": "Salud"
       },
       "type": {
        "pt": "diagnóstico",
        "en": "diagnostics",
        "es": "diagnóstico"
       },
       "desc": {
        "pt": "<p>Memória, Wi-Fi, travamentos e lentidão registrados pela controladora, com o que fazer em cada caso.</p>",
        "en": "<p>Memory, Wi-Fi, freezes and slowdowns recorded by the controller, with what to do in each case.</p>",
        "es": "<p>Memoria, Wi-Fi, bloqueos y lentitud registrados por la controladora, con lo que hay que hacer en cada caso.</p>"
       }
      }
     ],
     "see": [
      "cfg-backup",
      "cfg-status"
     ],
     "words": "conflito analisar arquivo json",
     "nav": {
      "pt": "Backup View",
      "en": "Backup View",
      "es": "Backup View"
     }
    },
    {
     "id": "adv-socorro",
     "title": {
      "pt": "Quando alguma coisa não responde",
      "en": "When something doesn't respond",
      "es": "Cuando algo no responde"
     },
     "purpose": {
      "pt": "Um roteiro curto para achar o problema na ordem certa, do mais provável ao mais raro.",
      "en": "A short checklist to find the problem in the right order, from the most likely to the rarest.",
      "es": "Una guía corta para encontrar el problema en el orden correcto, de lo más probable a lo más raro."
     },
     "fields": [
      {
       "name": {
        "pt": "A pedaleira não troca de som",
        "en": "The effects unit doesn't change sound",
        "es": "La pedalera no cambia de sonido"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>1. O cabo vai da BFMiDi para a pedaleira (MIDI OUT → MIDI IN)?<br>2. O canal do preset é o que a pedaleira escuta?<br>3. Use o <strong>DISPARO MIDI</strong> em CONFIGURAÇÕES › TESTES › DISPARO: se ali funciona, o problema está no preset; se nem ali, no cabo ou no aparelho. Cabo TRS? Nas placas com entrada EXT SW, teste o cabo em CONFIGURAÇÕES › TESTES › HARDWARE › <strong>CABO</strong>.<br>4. A pedaleira perde as primeiras mensagens depois de trocar de preset? Use os <strong>TEMPOS DE DISPARO</strong> em CONFIGURAÇÕES › HARDWARE › OUT.<br>5. Pedaleira ligada no USB HOST? Confira o card do aparelho em CONFIGURAÇÕES › HOST › APARELHOS e, se ele não obedece, o botão <strong>AVANÇADO</strong>.</p>",
        "en": "<p>1. Does the cable go from the BFMiDi to the effects unit (MIDI OUT → MIDI IN)?<br>2. Is the preset's channel the one the effects unit listens to?<br>3. Use <strong>MIDI SEND</strong> in SETTINGS › TESTS › SEND: if it works there, the problem is in the preset; if it doesn't work even there, it's the cable or the device. TRS cable? On boards with an EXT SW input, test the cable in SETTINGS › TESTS › HARDWARE › <strong>CABLE</strong>.<br>4. Does the effects unit miss the first messages after a preset change? Use <strong>SEND TIMING</strong> in SETTINGS › HARDWARE › OUT.<br>5. Effects unit plugged into the USB HOST? Check the device card in SETTINGS › HOST › DEVICES and, if it doesn't obey, the <strong>ADVANCED</strong> button.</p>",
        "es": "<p>1. ¿El cable va de la BFMiDi a la pedalera (MIDI OUT → MIDI IN)?<br>2. ¿El canal del preset es el que escucha la pedalera?<br>3. Usa el <strong>DISPARO MIDI</strong> en CONFIGURACIÓN › PRUEBAS › ENVÍO: si ahí funciona, el problema está en el preset; si ni ahí funciona, está en el cable o en el equipo. ¿Cable TRS? En las placas con entrada EXT SW, prueba el cable en CONFIGURACIÓN › PRUEBAS › HARDWARE › <strong>CABLE</strong>.<br>4. ¿La pedalera pierde los primeros mensajes después de cambiar de preset? Usa los <strong>TIEMPOS DE ENVÍO</strong> en CONFIGURACIÓN › HARDWARE › OUT.<br>5. ¿La pedalera está en el USB HOST? Revisa la tarjeta del equipo en CONFIGURACIÓN › HOST › APARATOS y, si no obedece, el botón <strong>AVANZADO</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Não consigo abrir o editor",
        "en": "I can't open the editor",
        "es": "No puedo abrir el editor"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>1. O Wi-Fi do pedal desliga sozinho 90 segundos depois de ligar se ninguém conectar (o tempo se muda em CONFIGURAÇÕES › WIFI): desligue e ligue a controladora.<br>2. A rede é <strong>BFMIDI_WIFI</strong>, senha <code>bfmidi@editor</code>.<br>3. Digite o endereço <strong>com</strong> <code>http://</code> (<code>http://192.168.4.1</code> ou <code>http://bfmidi.local</code>) — sem ele o navegador pesquisa no Google.<br>4. No Mac (macOS 15+), dê ao navegador a permissão de <strong>Rede local</strong>.<br>5. Último recurso: cabo USB + Chrome/Edge, ou os aplicativos de Mac e Windows.</p>",
        "en": "<p>1. The pedal's Wi-Fi turns itself off 90 seconds after power-on if nobody connects (change the time in SETTINGS › WIFI): turn the controller off and on again.<br>2. The network is <strong>BFMIDI_WIFI</strong>, password <code>bfmidi@editor</code>.<br>3. Type the address <strong>with</strong> <code>http://</code> (<code>http://192.168.4.1</code> or <code>http://bfmidi.local</code>) — without it, the browser searches Google.<br>4. On a Mac (macOS 15+), give the browser <strong>Local Network</strong> permission.<br>5. Last resort: USB cable + Chrome/Edge, or the Mac and Windows apps.</p>",
        "es": "<p>1. El Wi-Fi del pedal se apaga solo 90 segundos después de encender si nadie se conecta (el tiempo se cambia en CONFIGURACIÓN › WIFI): apaga y enciende la controladora.<br>2. La red es <strong>BFMIDI_WIFI</strong>, contraseña <code>bfmidi@editor</code>.<br>3. Escribe la dirección <strong>con</strong> <code>http://</code> (<code>http://192.168.4.1</code> o <code>http://bfmidi.local</code>) — sin eso, el navegador busca en Google.<br>4. En la Mac (macOS 15+), dale al navegador el permiso de <strong>Red local</strong>.<br>5. Último recurso: cable USB + Chrome/Edge, o las aplicaciones de Mac y Windows.</p>"
       }
      },
      {
       "name": {
        "pt": "Vou falar com o suporte: o que mando?",
        "en": "I’m contacting support: what do I send?",
        "es": "Voy a hablar con el soporte: ¿qué mando?"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Problema de conexão: abra a janela <strong>Conectar ao pedal</strong>, toque em <strong>COPIAR DIAGNÓSTICO</strong> e cole na conversa. Qualquer outro problema: mande o arquivo do <strong>FAZER CÓPIA</strong> (CONFIGURAÇÕES › BACKUP), que leva também a saúde da controladora e o histórico da conexão.</p>",
        "en": "<p>Connection problem: open the <strong>Conectar ao pedal</strong> (Connect to the pedal) window, tap <strong>COPIAR DIAGNÓSTICO</strong> (copy diagnostics) and paste it in the chat. Any other problem: send the <strong>BACK UP</strong> file (SETTINGS › BACKUP), which also carries the controller’s health and the connection history.</p>",
        "es": "<p>Problema de conexión: abre la ventana <strong>Conectar ao pedal</strong> (Conectar al pedal), toca <strong>COPIAR DIAGNÓSTICO</strong> y pégalo en el chat. Cualquier otro problema: manda el archivo de <strong>HACER COPIA</strong> (CONFIGURACIÓN › BACKUP), que lleva también la salud de la controladora y el historial de la conexión.</p>"
       }
      },
      {
       "name": {
        "pt": "Um footswitch não faz nada",
        "en": "A footswitch does nothing",
        "es": "Un footswitch no hace nada"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Confira se o canal do comando não está em OFF (ou o modo em MUTE, nos presets antigos) e se você está no modo certo (PRESET × LIVE). No modo PRESET, veja a <strong>CHAMADA DE PRESETS</strong>: o gesto pode estar em NENHUM, e ENTRAR EM MODO LIVE só funciona no footswitch do preset ativo. Confira também o modelo em HARDWARE.</p>",
        "en": "<p>Check that the command's channel isn't OFF (or the mode set to MUTE, in older presets) and that you're in the right mode (PRESET × LIVE). In PRESET mode, look at <strong>PRESET CALL</strong>: the gesture may be set to NONE, and ENTER LIVE MODE only works on the active preset's footswitch. Also check the model in HARDWARE.</p>",
        "es": "<p>Verifica que el canal del comando no esté en OFF (o el modo en MUTE, en los presets antiguos) y que estés en el modo correcto (PRESET × LIVE). En el modo PRESET, revisa la <strong>LLAMADA DE PRESETS</strong>: el gesto puede estar en NINGUNO, y ENTRAR EN MODO LIVE solo funciona en el footswitch del preset activo. Revisa también el modelo en HARDWARE.</p>"
       }
      },
      {
       "name": {
        "pt": "O ícone do footswitch sumiu da tela",
        "en": "The footswitch icon disappeared from the screen",
        "es": "El ícono del footswitch desapareció de la pantalla"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>A função dele não tem canal MIDI: footswitch sem canal não aparece na tela da controladora. Dê um canal ao comando (ou use o FAVORITO, que aparece mesmo sem canal).</p>",
        "en": "<p>Its function has no MIDI channel: a footswitch without a channel doesn't show up on the controller's screen. Give the command a channel (or use FAVORITE, which shows up even without a channel).</p>",
        "es": "<p>Su función no tiene canal MIDI: un footswitch sin canal no aparece en la pantalla de la controladora. Asígnale un canal al comando (o usa el FAVORITO, que aparece incluso sin canal).</p>"
       }
      },
      {
       "name": {
        "pt": "Não consigo enviar imagens",
        "en": "I can't upload images",
        "es": "No puedo enviar imágenes"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Veja a barra <strong>LIMITE DE IMAGENS E ÍCONES</strong> em CONFIGURAÇÕES › IMAGENS: imagens e ícones dividem o mesmo espaço. Apague o que não usa, confira o tamanho do arquivo (até 50 KB por imagem, 30 KB por ícone) e prefira o cabo USB.</p>",
        "en": "<p>Check the <strong>IMAGE &amp; ICON LIMIT</strong> bar in SETTINGS › IMAGES: images and icons share the same space. Delete what you don't use, check the file size (up to 50 KB per image, 30 KB per icon) and use the USB cable when you can.</p>",
        "es": "<p>Mira la barra <strong>LÍMITE DE IMÁGENES E ÍCONOS</strong> en CONFIGURACIÓN › IMÁGENES: las imágenes y los íconos comparten el mismo espacio. Borra lo que no usas, revisa el tamaño del archivo (hasta 50 KB por imagen, 30 KB por ícono) y prefiere el cable USB.</p>"
       }
      },
      {
       "name": {
        "pt": "MEMÓRIA CHEIA ao salvar",
        "en": "MEMORY FULL when saving",
        "es": "MEMORIA LLENA al guardar"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Quando a controladora recusa uma gravação por falta de espaço, o editor abre a janela <strong>MEMÓRIA CHEIA</strong>. Presets, imagens e ícones dividem a mesma memória: toque no botão da janela, apague imagens ou ícones que não usa e faça a alteração de novo — a que foi recusada não ficou gravada.</p>",
        "en": "<p>When the controller refuses to save for lack of space, the editor opens the <strong>MEMORY FULL</strong> window. Presets, images and icons share the same memory: tap the window's button, delete images or icons you don't use and make the change again — the refused one wasn't saved.</p>",
        "es": "<p>Cuando la controladora rechaza una grabación por falta de espacio, el editor abre la ventana <strong>MEMORIA LLENA</strong>. Presets, imágenes e íconos comparten la misma memoria: toca el botón de la ventana, borra imágenes o íconos que no usas y vuelve a hacer el cambio — el rechazado no quedó grabado.</p>"
       }
      },
      {
       "name": {
        "pt": "O editor ficou na versão antiga depois de atualizar",
        "en": "The editor stayed on the old version after updating",
        "es": "El editor quedó en la versión antigua después de actualizar"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Abrindo o editor pelo pedal (<code>http://192.168.4.1</code> ou <code>http://bfmidi.local</code>), ele confere sozinho a versão e recarrega se o celular guardou a antiga. Se mesmo assim continuar igual, recarregue a página uma vez. Nos aplicativos, quem atualiza o editor é a loja.</p>",
        "en": "<p>When you open the editor from the pedal (<code>http://192.168.4.1</code> or <code>http://bfmidi.local</code>), it checks the version by itself and reloads if the phone kept the old one. If it still looks the same, reload the page once. In the apps, the store updates the editor.</p>",
        "es": "<p>Al abrir el editor desde el pedal (<code>http://192.168.4.1</code> o <code>http://bfmidi.local</code>), comprueba la versión solo y recarga si el celular guardó la antigua. Si aun así sigue igual, recarga la página una vez. En las apps, quien actualiza el editor es la tienda.</p>"
       }
      },
      {
       "name": {
        "pt": "A tela do pedal ficou apagada depois de mexer no modelo",
        "en": "The pedal's screen went dark after changing the model",
        "es": "La pantalla del pedal quedó apagada después de cambiar el modelo"
       },
       "type": {
        "pt": "roteiro",
        "en": "checklist",
        "es": "guía"
       },
       "desc": {
        "pt": "<p>Modelo errado deixa a tela e os footswitches sem resposta. Conecte pelo Wi-Fi ou pelo cabo e escolha o modelo certo em CONFIGURAÇÕES › HARDWARE › MODELO — inclusive depois de <strong>APAGAR CONFIG GLOBAL</strong>, que volta o modelo ao padrão.</p>",
        "en": "<p>The wrong model leaves the screen and the footswitches unresponsive. Connect over Wi-Fi or the cable and choose the right model in SETTINGS › HARDWARE › MODEL — including after <strong>ERASE GLOBAL CONFIG</strong>, which resets the model to the default.</p>",
        "es": "<p>Un modelo equivocado deja la pantalla y los footswitches sin respuesta. Conéctate por Wi-Fi o por cable y elige el modelo correcto en CONFIGURACIÓN › HARDWARE › MODELO — incluso después de <strong>BORRAR CONFIG GLOBAL</strong>, que devuelve el modelo al predeterminado.</p>"
       }
      },
      {
       "name": {
        "pt": "O Kemper trava ao ligar tudo junto",
        "en": "The Kemper freezes when everything is turned on together",
        "es": "El Kemper se bloquea al encender todo junto"
       },
       "type": {
        "pt": "roteiro",
        "en": "steps",
        "es": "paso a paso"
       },
       "desc": {
        "pt": "<p>Atualize a controladora: ela passou a esperar o Kemper terminar de iniciar antes de mandar comandos. Se ainda acontecer, ligue o Kemper primeiro e avise o suporte.</p>",
        "en": "<p>Update the controller: it now waits for the Kemper to finish starting up before sending commands. If it still happens, turn on the Kemper first and let support know.</p>",
        "es": "<p>Actualiza la controladora: ahora espera a que el Kemper termine de iniciar antes de enviar comandos. Si vuelve a pasar, enciende el Kemper primero y avisa al soporte.</p>"
       }
      },
      {
       "name": {
        "pt": "Ainda não resolveu?",
        "en": "Still not solved?",
        "es": "¿Todavía no se resolvió?"
       },
       "type": {
        "pt": "roteiro",
        "en": "steps",
        "es": "paso a paso"
       },
       "desc": {
        "pt": "<p>Faça um <strong>backup completo</strong> sem desligar a controladora (ele leva o diagnóstico) e mande ao suporte. Ou use o <a href=\"#configuracoes/cfg-suporte\">SUPORTE</a>, para alguém ver com você.</p>",
        "en": "<p>Make a <strong>full backup</strong> without turning off the controller (it carries the diagnostics) and send it to support. Or use <a href=\"#configuracoes/cfg-suporte\">SUPPORT</a>, for someone to look at it with you.</p>",
        "es": "<p>Haz un <strong>backup completo</strong> sin apagar la controladora (lleva el diagnóstico) y mándalo al soporte. O usa el <a href=\"#configuracoes/cfg-suporte\">SOPORTE</a>, para que alguien lo vea contigo.</p>"
       }
      },
      {
       "name": {
        "pt": "O aplicativo diz que outro programa está usando a porta",
        "en": "The app says another program is using the port",
        "es": "La aplicación dice que otro programa está usando el puerto"
       },
       "type": {
        "pt": "computador",
        "en": "computer",
        "es": "computadora"
       },
       "desc": {
        "pt": "<p>Escolha <strong>Tentar de novo</strong> depois de fechar o outro programa ou a outra janela do BFMiDi Editor. Abrindo mesmo assim, os seus setlists não aparecem naquela vez, mas nada se perde: na próxima abertura normal, se você criou algo ali, o app oferece <strong>TRAZER</strong>.</p>",
        "en": "<p>Choose <strong>Tentar de novo</strong> (try again) after closing the other program or the other BFMiDi Editor window. If you open it anyway, your setlists don’t show up that time, but nothing is lost: next time it opens normally, if you created something there, the app offers to <strong>BRING THEM</strong>.</p>",
        "es": "<p>Elige <strong>Tentar de novo</strong> (intentar de nuevo) después de cerrar el otro programa o la otra ventana del BFMiDi Editor. Si lo abres de todos modos, tus setlists no aparecen esa vez, pero no se pierde nada: en la próxima apertura normal, si creaste algo ahí, la aplicación ofrece <strong>TRAER</strong>.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Antes de mexer em qualquer coisa grande, faça um backup. É o que transforma um erro em cinco minutos perdidos, e não numa noite.",
       "en": "Before changing anything big, make a backup. It's what turns a mistake into five lost minutes instead of a lost night.",
       "es": "Antes de cambiar algo importante, haz un backup. Es lo que convierte un error en cinco minutos perdidos, y no en una noche."
      }
     ],
     "see": [
      "acesso-caiu",
      "cfg-status",
      "cfg-suporte",
      "cfg-host-avancado",
      "cfg-atualizar-host"
     ],
     "nav": {
      "pt": "Algo não responde",
      "en": "Something won’t respond",
      "es": "Algo no responde"
     }
    }
   ],
   "nav": {
    "pt": "Avançado e problemas",
    "en": "Advanced and fixes",
    "es": "Avanzado y problemas"
   }
  }
 ]
};
