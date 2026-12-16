/* BFMiDi · Manual do Usuário — conteúdo (v16.0)
   ------------------------------------------------------------------
   Escrito PARA a versão atual: descreve a controladora como ela é hoje,
   sem comparar com versões anteriores.

   As prévias são PRINTS da tela real do editor: cada card aponta um
   `shot`, que é uma imagem em img/shots/ tirada por
   tools/capture_shots.mjs contra o pedal simulado (tools/mock_pedal.mjs).
   Os marcadores numerados (`hot`) são seletores CSS medidos na própria
   captura. Mudou a tela? Rode a captura de novo — não redesenhe nada.

   Campos com `desc` aceitam HTML simples (p, br, strong, em, code,
   span.range, a). Toda string visível é uma lang-map {pt, en, es}. */

/* eslint-disable */
"use strict";

const MN_ICONS = {
  home: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  intro: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg>',
  conexao: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9c5.5-5.3 14.5-5.3 20 0"/><path d="M5.5 12.5c3.6-3.4 9.4-3.4 13 0"/><path d="M9 16c1.7-1.6 4.3-1.6 6 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>',
  preset: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
  modos: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="7"/><circle cx="12" cy="14" r="2.5"/><path d="M9 3h6M12 3v4"/></svg>',
  global: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9z"/></svg>',
  system: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg>',
  avancado: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
  primeiro: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>',
  plug: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7V3M15 7V3"/><path d="M6 7h12v4a6 6 0 0 1-6 6 6 6 0 0 1-6-6z"/><path d="M12 17v4"/></svg>',
  palco: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 20l2-7h10l2 7"/><path d="M12 3v6"/><path d="M8.5 5.5L12 9l3.5-3.5"/></svg>',
  editores: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><path d="M12 13l3.5-3.5"/><path d="M12 3v1.5M3.5 13H5M19 13h1.5M6 7l1 1M18 7l-1 1"/></svg>'
};

const MN_CONTENT = {
 "title": {
  "pt": "Manual do Usuário",
  "en": "User Manual",
  "es": "Manual del Usuario"
 },
 "tagline": {
  "pt": "Tudo o que você precisa para configurar e tocar com a sua controladora BFMiDi (versão 16.0) — do primeiro acesso ao editor até os footswitches, a Tela Estendida e os editores de preset da Valeton GP-5 e GP-50, IK TONEX ONE, Neural DSP Nano Cortex e Kemper Player. Os prints deste manual são da tela real do editor; os números neles casam com a lista de campos logo abaixo.",
  "en": "Everything you need to set up and play with your BFMiDi controller (version 16.0) — from first access to the editor through the footswitches, Extended Screen and the preset editors for the Valeton GP-5 and GP-50, IK TONEX ONE, Neural DSP Nano Cortex and Kemper Player. The screenshots in this manual are the editor's real screen; their numbers match the field list right below.",
  "es": "Todo lo que necesitas para configurar y tocar con tu controladora BFMiDi (versión 16.0) — desde el primer acceso al editor hasta los footswitches, la Pantalla Extendida y los editores de preset de la Valeton GP-5 y GP-50, IK TONEX ONE, Neural DSP Nano Cortex y Kemper Player. Las capturas de este manual son la pantalla real del editor; sus números coinciden con la lista de campos justo abajo."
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
       "pt": "Abra o aplicativo. Ele mostra o editor na hora e, em paralelo, procura a controladora na sua rede e na rede dela. Achou, conecta sozinho.",
       "en": "Open the app. It shows the editor right away and, at the same time, looks for the controller on your network and on the controller's own network. Once it finds it, it connects by itself.",
       "es": "Abre la aplicación. Muestra el editor al instante y, al mismo tiempo, busca la controladora en tu red y en la red de ella. Cuando la encuentra, se conecta sola."
      }
     ],
     "noMock": true,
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
     "mockTitle": {
      "pt": "CONECTAR AO PEDAL",
      "en": "CONECTAR AO PEDAL",
      "es": "CONECTAR AO PEDAL"
     },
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
        "pt": "<p>Nos aplicativos, este cartão entra sozinho na rede <strong>BFMIDI_WIFI</strong> (o sistema pede permissão na primeira vez). No navegador, ele mostra a rede e a senha para você entrar pelos ajustes do aparelho.</p>",
        "en": "<p>In the apps, this card joins the <strong>BFMIDI_WIFI</strong> network by itself (the system asks for permission the first time). In the browser, it shows the network and password so you can join through your device's settings.</p>",
        "es": "<p>En las aplicaciones, esta tarjeta entra sola en la red <strong>BFMIDI_WIFI</strong> (el sistema pide permiso la primera vez). En el navegador, muestra la red y la contraseña para que entres desde los ajustes del dispositivo.</p>"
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
      }
     ],
     "notes": [
      {
       "pt": "Durante uma atualização a janela não abre, mesmo que a conexão caia — a queda faz parte da gravação.",
       "en": "During an update the window doesn't open, even if the connection drops — the drop is part of the flashing process.",
       "es": "Durante una actualización la ventana no se abre, aunque se caiga la conexión — la caída es parte de la grabación."
      }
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
       "pt": "<strong>Ligue a controladora.</strong> O Wi-Fi sobe sozinho e fica no ar por <span class=\"range\">90 segundos</span> esperando alguém conectar.",
       "en": "<strong>Turn the controller on.</strong> The Wi-Fi comes up by itself and stays on for <span class=\"range\">90 seconds</span> waiting for someone to connect.",
       "es": "<strong>Enciende la controladora.</strong> El Wi-Fi se activa solo y queda al aire durante <span class=\"range\">90 segundos</span> esperando que alguien se conecte."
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › WIFI",
      "en": "SETTINGS › WIFI",
      "es": "CONFIGURACIÓN › WIFI"
     },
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
        "pt": "<p>Sem ninguém conectado, o rádio desliga depois de <span class=\"range\">90 segundos</span>. Para trazer de volta: desligue e ligue a controladora, ou use um <strong>combo</strong> de footswitches configurado com <strong>LIGAR/DESLIGAR WI-FI</strong> (em CONFIGURAÇÕES › BANCOS › COMBOS). Ao ligar pelo combo, a tela do pedal mostra a rede, a senha e o endereço por alguns segundos.</p>",
        "en": "<p>With nobody connected, the radio turns off after <span class=\"range\">90 seconds</span>. To bring it back: turn the controller off and on again, or use a footswitch <strong>combo</strong> set to <strong>WI-FI ON/OFF</strong> (in SETTINGS › BANKS › COMBOS). When you turn it on with the combo, the pedal's display shows the network, the password and the address for a few seconds.</p>",
        "es": "<p>Sin nadie conectado, la radio se apaga después de <span class=\"range\">90 segundos</span>. Para recuperarla: apaga y enciende la controladora, o usa un <strong>combo</strong> de footswitches configurado con <strong>ENCENDER/APAGAR WI-FI</strong> (en CONFIGURACIÓN › BANCOS › COMBOS). Al encenderlo con el combo, la pantalla del pedal muestra la red, la contraseña y la dirección durante unos segundos.</p>"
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
      "pt": "No computador dá para falar com a controladora pelo cabo, sem rádio nenhum: é o caminho mais estável para mexer em muita coisa e para atualizar.",
      "en": "On a computer you can talk to the controller over the cable, with no radio at all: it's the most stable path for making lots of changes and for updating.",
      "es": "En la computadora puedes hablar con la controladora por cable, sin radio alguna: es el camino más estable para cambiar muchas cosas y para actualizar."
     },
     "howto": [
      {
       "pt": "Use o <strong>aplicativo de Mac ou de Windows</strong>, ou abra o <a href=\"https://bffx-updates.github.io/Editor_BFMiDi_v16/\" target=\"_blank\" rel=\"noopener\">editor online</a> no <strong>Chrome</strong> ou no <strong>Edge</strong>.",
       "en": "Use the <strong>Mac or Windows app</strong>, or open the <a href=\"https://bffx-updates.github.io/Editor_BFMiDi_v16/\" target=\"_blank\" rel=\"noopener\">online editor</a> in <strong>Chrome</strong> or <strong>Edge</strong>.",
       "es": "Usa la <strong>aplicación de Mac o de Windows</strong>, o abre el <a href=\"https://bffx-updates.github.io/Editor_BFMiDi_v16/\" target=\"_blank\" rel=\"noopener\">editor online</a> en <strong>Chrome</strong> o en <strong>Edge</strong>."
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
     "noMock": true,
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
        "pt": "<p>O endereço <code>https://bffx-updates.github.io/Editor_BFMiDi_v16/</code> funciona <strong>só pelo cabo</strong>: por ser um site seguro (https), o navegador não deixa ele falar com o Wi-Fi local do pedal.</p>",
        "en": "<p>The address <code>https://bffx-updates.github.io/Editor_BFMiDi_v16/</code> works <strong>over the cable only</strong>: because it's a secure site (https), the browser won't let it talk to the pedal over the local Wi-Fi.</p>",
        "es": "<p>La dirección <code>https://bffx-updates.github.io/Editor_BFMiDi_v16/</code> funciona <strong>solo por cable</strong>: como es un sitio seguro (https), el navegador no lo deja hablar con el pedal por el Wi-Fi local.</p>"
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
        "pt": "<p>Wi-Fi da casa instável, muitas mudanças de uma vez, envio de muitas imagens e ícones, e sempre que for <strong>atualizar</strong> uma controladora S2 ou o USB Host.</p>",
        "en": "<p>Unstable home Wi-Fi, lots of changes at once, uploading many images and icons, and whenever you <strong>update</strong> an S2 controller or the USB Host.</p>",
        "es": "<p>Wi-Fi de casa inestable, muchos cambios a la vez, envío de muchas imágenes e íconos, y siempre que vayas a <strong>actualizar</strong> una controladora S2 o el USB Host.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Conectado pelo cabo, o primeiro botão da barra de baixo mostra <strong>USB</strong> em azul.",
       "en": "When connected over the cable, the first button on the bottom bar shows <strong>USB</strong> in blue.",
       "es": "Conectado por cable, el primer botón de la barra inferior muestra <strong>USB</strong> en azul."
      }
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
     "mockTitle": {
      "pt": "BARRA DE BAIXO — SEM PEDAL",
      "en": "BOTTOM BAR — NO PEDAL",
      "es": "BARRA INFERIOR — SIN PEDAL"
     },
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
      "pt": "Na ordem: conferir a placa, dizer qual é o seu aparelho, montar o primeiro preset, configurar um footswitch no LIVE e escolher os seus atalhos.",
      "en": "In order: check the model, tell it which gear you use, build your first preset, set up a footswitch in LIVE and choose your shortcuts.",
      "es": "En orden: revisar el modelo, indicar cuál es tu equipo, armar el primer preset, configurar un footswitch en LIVE y elegir tus atajos."
     },
     "howto": [
      {
       "pt": "<strong>Confira o modelo</strong> em <strong>CONFIGURAÇÕES › HARDWARE › MODELO</strong>. Ele tem que ser o que está escrito na sua controladora.",
       "en": "<strong>Check the model</strong> in <strong>SETTINGS › HARDWARE › MODEL</strong>. It must match what's written on your controller.",
       "es": "<strong>Revisa el modelo</strong> en <strong>CONFIGURACIÓN › HARDWARE › MODELO</strong>. Tiene que ser el que está escrito en tu controladora."
      },
      {
       "pt": "<strong>Diga qual é o seu aparelho</strong> em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL</strong>: a partir daí os comandos aparecem pelo nome (“Delay”, “Reverb”) em vez de números.",
       "en": "<strong>Tell it which gear you use</strong> in <strong>SETTINGS › FRIENDLY MODE</strong>: from then on, commands show up by name (“Delay”, “Reverb”) instead of numbers.",
       "es": "<strong>Indica cuál es tu equipo</strong> en <strong>CONFIGURACIÓN › MODO AMIGABLE</strong>: a partir de ahí los comandos aparecen por nombre (“Delay”, “Reverb”) en lugar de números."
      },
      {
       "pt": "<strong>Monte o primeiro preset</strong>: o próximo tópico mostra o caminho.",
       "en": "<strong>Build your first preset</strong>: the next topic shows you how.",
       "es": "<strong>Arma el primer preset</strong>: el próximo tema muestra el camino."
      },
      {
       "pt": "<strong>Configure um footswitch no modo LIVE</strong>, por exemplo para ligar e desligar o drive.",
       "en": "<strong>Set up a footswitch in LIVE mode</strong>, for example to turn the drive on and off.",
       "es": "<strong>Configura un footswitch en el modo LIVE</strong>, por ejemplo para encender y apagar el drive."
      },
      {
       "pt": "<strong>Escolha os seus atalhos</strong> em <strong>CONFIGURAÇÕES › EDITOR › ATALHOS</strong>: eles aparecem como botões no card PRINCIPAL.",
       "en": "<strong>Choose your shortcuts</strong> in <strong>SETTINGS › EDITOR › SHORTCUTS</strong>: they appear as buttons on the MAIN card.",
       "es": "<strong>Elige tus atajos</strong> en <strong>CONFIGURACIÓN › EDITOR › ATAJOS</strong>: aparecen como botones en la tarjeta PRINCIPAL."
      }
     ],
     "noMock": true,
     "fields": [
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
     "mockTitle": {
      "pt": "TELA PRESET",
      "en": "PRESET SCREEN",
      "es": "PANTALLA PRESET"
     },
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
        "pt": "<p>De fábrica, pisar outra vez no footswitch do preset que <em>já está tocando</em> sobe um banco (A1 → B1). É o <strong>PISAR DE NOVO</strong>, configurável em <strong>CONFIGURAÇÕES › BANCOS › CHAMADA</strong>. E segurar o footswitch do preset ativo entra no modo LIVE.</p>",
        "en": "<p>By default, stepping again on the footswitch of the preset that's <em>already playing</em> moves up one bank (A1 → B1). That's <strong>PRESS AGAIN</strong>, configurable in <strong>SETTINGS › BANKS › PRESET CALL</strong>. And holding the active preset's footswitch enters LIVE mode.</p>",
        "es": "<p>De fábrica, pisar otra vez el footswitch del preset que <em>ya está sonando</em> sube un banco (A1 → B1). Es el <strong>PISAR DE NUEVO</strong>, configurable en <strong>CONFIGURACIÓN › BANCOS › LLAMADA</strong>. Y mantener pisado el footswitch del preset activo entra en el modo LIVE.</p>"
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
     "mockTitle": {
      "pt": "CONEXÕES FÍSICAS",
      "en": "PHYSICAL CONNECTIONS",
      "es": "CONEXIONES FÍSICAS"
     },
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
        "pt": "<p>A porta USB principal. Ligada no computador, a controladora aparece como aparelho MIDI USB, abre o editor pelo cabo e recebe atualizações. Ligada na porta USB de um <strong>Kemper Player</strong>, é por ela que funcionam o nome do rig, o afinador e o editor do Kemper.</p><p>Nas placas S3 ela é USB-B (o conector quadrado).</p>",
        "en": "<p>The main USB port. Plugged into a computer, the controller shows up as a USB MIDI device, opens the editor over the cable and receives updates. Plugged into the USB port of a <strong>Kemper Player</strong>, it's what makes the rig name, the tuner and the Kemper editor work.</p><p>On S3 boards it's USB-B (the square connector).</p>",
        "es": "<p>El puerto USB principal. Conectada a la computadora, la controladora aparece como dispositivo MIDI USB, abre el editor por cable y recibe actualizaciones. Conectada al puerto USB de un <strong>Kemper Player</strong>, es por él que funcionan el nombre del rig, el afinador y el editor del Kemper.</p><p>En las placas S3 es USB-B (el conector cuadrado).</p>"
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
        "pt": "<p>O inverso da DEVICE: aqui você pluga aparelhos <em>na</em> controladora — pedaleiras USB como a Valeton GP-5, a IK TONEX ONE e a Neural DSP Nano Cortex, teclados MIDI, outra BFMiDi.</p><p>Nas BFMIDI-3 e S3 ela reconhece sozinha o que foi plugado e ainda traz o <strong>Bluetooth</strong>. Configuração em <strong>CONFIGURAÇÕES › HOST</strong> e <strong>CONFIGURAÇÕES › BLUETOOTH</strong>.</p>",
        "en": "<p>The opposite of DEVICE: here you plug devices <em>into</em> the controller — USB effects units like the Valeton GP-5, the IK TONEX ONE and the Neural DSP Nano Cortex, MIDI keyboards, another BFMiDi.</p><p>On the BFMIDI-3 and S3, it recognizes what was plugged in by itself and also includes <strong>Bluetooth</strong>. Setup in <strong>SETTINGS › HOST</strong> and <strong>SETTINGS › BLUETOOTH</strong>.</p>",
        "es": "<p>Lo contrario de DEVICE: aquí conectas aparatos <em>a</em> la controladora — pedaleras USB como la Valeton GP-5, la IK TONEX ONE y la Neural DSP Nano Cortex, teclados MIDI, otra BFMiDi.</p><p>En las BFMIDI-3 y S3 reconoce sola lo que se conectó y además trae <strong>Bluetooth</strong>. Configuración en <strong>CONFIGURACIÓN › HOST</strong> y <strong>CONFIGURACIÓN › BLUETOOTH</strong>.</p>"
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
        "pt": "<p>Fonte de 9 V de pedal (centro negativo). A fonte é obrigatória para atualizar o USB Host, porque nessa hora o cabo USB sai da porta DEVICE.</p>",
        "en": "<p>A standard 9 V pedal power supply (center negative). The power supply is required to update the USB Host, because at that point the USB cable comes out of the DEVICE port.</p>",
        "es": "<p>Fuente de 9 V de pedal (centro negativo). La fuente es obligatoria para actualizar el USB Host, porque en ese momento el cable USB sale del puerto DEVICE.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "As portas variam por modelo: USB HOST com Bluetooth nas BFMIDI-3 e S3; EXP e 2SW só nas variantes “+”.",
       "en": "Ports vary by model: USB HOST with Bluetooth on the BFMIDI-3 and S3; EXP and 2SW only on the “+” variants.",
       "es": "Los puertos varían según el modelo: USB HOST con Bluetooth en las BFMIDI-3 y S3; EXP y 2SW solo en las variantes “+”."
      }
     ]
    }
   ]
  },
  {
   "id": "tela-editor",
   "icon": "preset",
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
     "mockTitle": {
      "pt": "TELA PRESET — COMPUTADOR",
      "en": "PRESET SCREEN — COMPUTER",
      "es": "PANTALLA PRESET — COMPUTADORA"
     },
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
        "pt": "lista dos footswitches",
        "en": "footswitch list",
        "es": "lista de footswitches"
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
        "pt": "<p>O mostrador do banco, as teclas dos seis presets, o nome do preset e a barra <strong>PRESET | LIVE | LAYER</strong>.</p>",
        "en": "<p>The bank readout, the keys for the six presets, the preset name and the <strong>PRESET | LIVE | LAYER</strong> bar.</p>",
        "es": "<p>El visor del banco, las teclas de los seis presets, el nombre del preset y la barra <strong>PRESET | LIVE | LAYER</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "A lista dos footswitches",
        "en": "The footswitch list",
        "es": "La lista de footswitches"
       },
       "type": {
        "pt": "resumo",
        "en": "summary",
        "es": "resumen"
       },
       "desc": {
        "pt": "<p>Só no computador: uma linha por footswitch com o ícone que ele mostra na tela, o modo, o comando MIDI (com o nome amigável) e o canal. A barra colorida é a cor do LED.</p><p>Tocar numa linha leva direto ao modo LIVE, com aquele footswitch aberto para editar.</p>",
        "en": "<p>Computer only: one row per footswitch with the icon it shows on the screen, the mode, the MIDI command (with its friendly name) and the channel. The colored bar is the LED color.</p><p>Tapping a row takes you straight to LIVE mode, with that footswitch open for editing.</p>",
        "es": "<p>Solo en la computadora: una fila por footswitch con el ícono que muestra en la pantalla, el modo, el comando MIDI (con su nombre amigable) y el canal. La barra de color es el color del LED.</p><p>Tocar una fila te lleva directo al modo LIVE, con ese footswitch abierto para editar.</p>"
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
       "pt": "Os prints deste manual são da tela real do editor na versão 15.0. Toque num print para vê-lo em tamanho real.",
       "en": "The screenshots in this manual come from the real editor screen in version 15.0. Tap a screenshot to see it at full size.",
       "es": "Las capturas de este manual son de la pantalla real del editor en la versión 15.0. Toca una captura para verla en tamaño real."
      }
     ]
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
     "mockTitle": {
      "pt": "TELA PRESET — CELULAR",
      "en": "PRESET SCREEN — PHONE",
      "es": "PANTALLA PRESET — CELULAR"
     },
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
     ]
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
     "mockTitle": {
      "pt": "CONSOLE",
      "en": "CONSOLE",
      "es": "CONSOLA"
     },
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
        "pt": "<p>A chave mais importante da tela. Em <strong>PRESET</strong> você edita o que o preset chama; em <strong>LIVE</strong>, o que cada footswitch faz dentro dele. A chave troca o modo da controladora de verdade, e o pedal muda de tela junto.</p>",
        "en": "<p>The most important switch on the screen. In <strong>PRESET</strong> you edit what the preset calls up; in <strong>LIVE</strong>, what each footswitch does inside it. The switch really changes the controller's mode, and the pedal changes screens along with it.</p>",
        "es": "<p>El interruptor más importante de la pantalla. En <strong>PRESET</strong> editas lo que el preset llama; en <strong>LIVE</strong>, lo que hace cada footswitch dentro de él. El interruptor cambia de verdad el modo de la controladora, y el pedal cambia de pantalla junto.</p>"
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
        "pt": "<p>O botão redondo entre PRESET e LIVE. Toque nele e <strong>pise em qualquer footswitch da controladora</strong>: a janela mostra em letras grandes qual foi pisado (FS1, FS2…) e o que ele faz.</p><p>Em <strong>PRESET</strong> aparece o preset daquele footswitch, com o campo para escolher o preset do seu pedal que ele chama. Em <strong>LIVE</strong> aparecem o modo do footswitch e o ícone da tela (tocar em cada um abre a escolha) e as opções dele: o comando, o LED, DISPARA e COMEÇA no STOMP, e o editor completo nos outros modos. No modo HÍBRIDO cada footswitch abre a visão do papel dele.</p><p>A controladora continua funcionando normal com a janela aberta: a pisada troca de preset e manda MIDI como sempre. Sem a controladora conectada, toque num dos footswitches desenhados na janela. Precisa do firmware 16.6 ou mais novo.</p>",
        "en": "<p>The round button between PRESET and LIVE. Tap it and <strong>press any footswitch on the controller</strong>: the window shows in large letters which one was pressed (FS1, FS2…) and what it does.</p><p>In <strong>PRESET</strong> you see that footswitch's preset, with the field to choose which preset of your pedal it calls. In <strong>LIVE</strong> you see the footswitch mode and the display icon (tapping each one opens the picker) and its options: the command, the LED, FIRES and STARTS in STOMP, and the full editor in the other modes. In HYBRID mode each footswitch opens the view for its own role.</p><p>The controller keeps working normally while the window is open: the press changes preset and sends MIDI as always. Without the controller connected, tap one of the footswitches drawn in the window. Needs firmware 16.6 or newer.</p>",
        "es": "<p>El botón redondo entre PRESET y LIVE. Tócalo y <strong>pisa cualquier footswitch de la controladora</strong>: la ventana muestra en letras grandes cuál fue pisado (FS1, FS2…) y qué hace.</p><p>En <strong>PRESET</strong> aparece el preset de ese footswitch, con el campo para elegir el preset de tu pedal que llama. En <strong>LIVE</strong> aparecen el modo del footswitch y el ícono de la pantalla (al tocar cada uno se abre la elección) y sus opciones: el comando, el LED, DISPARA y EMPIEZA en el STOMP, y el editor completo en los otros modos. En el modo HÍBRIDO cada footswitch abre la vista de su papel.</p><p>La controladora sigue funcionando normal con la ventana abierta: la pisada cambia de preset y envía MIDI como siempre. Sin la controladora conectada, toca uno de los footswitches dibujados en la ventana. Necesita el firmware 16.6 o más nuevo.</p>"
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
     ]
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
     "mockTitle": {
      "pt": "ESCOLHER BANCO",
      "en": "CHOOSE BANK",
      "es": "ELEGIR BANCO"
     },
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
     ]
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
     "mockTitle": {
      "pt": "CARD PRINCIPAL",
      "en": "MAIN CARD",
      "es": "TARJETA PRINCIPAL"
     },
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
        "pt": "TELA ESTENDIDA",
        "en": "EXTENDED SCREEN",
        "es": "PANTALLA EXTENDIDA"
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
      },
      {
       "n": 6,
       "sel": ".bf-np-shortcut:not(.is-accent):not(.is-device)",
       "label": {
        "pt": "atalhos",
        "en": "shortcuts",
        "es": "atajos"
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
        "pt": "TELA ESTENDIDA",
        "en": "EXTENDED SCREEN",
        "es": "PANTALLA EXTENDIDA"
       },
       "type": {
        "pt": "atalho",
        "en": "shortcut",
        "es": "atajo"
       },
       "desc": {
        "pt": "<p>Sempre o primeiro da fileira: abre a tela cheia de palco. Tem um tópico só para ele neste manual.</p>",
        "en": "<p>Always the first in the row: opens the full-screen stage view. It has its own topic in this manual.</p>",
        "es": "<p>Siempre el primero de la fila: abre la pantalla completa de escenario. Tiene su propio tema en este manual.</p>"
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
        "pt": "<p>Quando uma <strong>Valeton GP-5</strong>, uma <strong>IK TONEX ONE</strong> ou uma <strong>Neural DSP Nano Cortex</strong> está plugada no USB Host — ou quando o Modo Amigável está em <strong>KEMPER PLAYER</strong> —, aparece um botão com a cor do aparelho que abre o editor de preset dele. Esses botões não ocupam o lugar dos seus atalhos.</p>",
        "en": "<p>When a <strong>Valeton GP-5</strong>, an <strong>IK TONEX ONE</strong> or a <strong>Neural DSP Nano Cortex</strong> is plugged into the USB Host — or when Friendly Mode is set to <strong>KEMPER PLAYER</strong> — a button in the device's color appears that opens its preset editor. These buttons don't take the place of your shortcuts.</p>",
        "es": "<p>Cuando una <strong>Valeton GP-5</strong>, una <strong>IK TONEX ONE</strong> o una <strong>Neural DSP Nano Cortex</strong> está conectada al USB Host — o cuando el Modo Amigable está en <strong>KEMPER PLAYER</strong> —, aparece un botón con el color del equipo que abre su editor de presets. Estos botones no ocupan el lugar de tus atajos.</p>"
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
        "pt": "<p>Botões para as telas de configuração que você mais usa — só no editor aberto pela controladora (nos aplicativos e no site, a fileira tem a TELA ESTENDIDA e os editores dos aparelhos). Você escolhe quais aparecem em <strong>CONFIGURAÇÕES › EDITOR › ATALHOS</strong>. No computador o atalho abre a configuração na terceira coluna, ao lado do preset; no celular ele leva à tela de configuração.</p>",
        "en": "<p>Buttons for the settings screens you use most — only in the editor opened from the controller (in the apps and on the website, the row has EXTENDED SCREEN and the device editors). You choose which ones appear in <strong>SETTINGS › EDITOR › SHORTCUTS</strong>. On a computer the shortcut opens the settings in the third column, next to the preset; on a phone it takes you to the settings screen.</p>",
        "es": "<p>Botones para las pantallas de configuración que más usas — solo en el editor abierto desde la controladora (en las aplicaciones y en el sitio, la fila tiene la PANTALLA EXTENDIDA y los editores de los equipos). Eliges cuáles aparecen en <strong>CONFIGURACIÓN › EDITOR › ATAJOS</strong>. En la computadora el atajo abre la configuración en la tercera columna, junto al preset; en el celular te lleva a la pantalla de configuración.</p>"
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
       "pt": "No alto do card, uma frase resume o que sai ao chamar o preset: o PC e, logo depois, os extras na ordem da lista.",
       "en": "At the top of the card, a sentence sums up what goes out when the preset is called: the PC and, right after, the extras in list order.",
       "es": "Arriba de la tarjeta, una frase resume lo que sale al llamar el preset: el PC y, justo después, los extras en el orden de la lista."
      },
      {
       "pt": "Os atalhos só aparecem no modo PRESET. No modo LIVE o card do meio é o do footswitch.",
       "en": "Shortcuts only appear in PRESET mode. In LIVE mode the middle card is the footswitch card.",
       "es": "Los atajos solo aparecen en el modo PRESET. En el modo LIVE la tarjeta del medio es la del footswitch."
      }
     ]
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
     "mockTitle": {
      "pt": "ENVIOS EXTRAS ABERTOS",
      "en": "EXTRA MESSAGES OPEN",
      "es": "ENVÍOS EXTRA ABIERTOS"
     },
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
        "pt": "<p>Ao chamar o preset, sai primeiro o PC e os extras; depois o estado inicial dos footswitches do LIVE; e só então o LED e a tela. Aparelhos lentos que perdem as primeiras mensagens podem ganhar uma pausa em <strong>CONFIGURAÇÕES › HARDWARE › TEMPOS</strong>.</p>",
        "en": "<p>When the preset is called up, the PC and the extras go out first; then the initial state of the LIVE footswitches; and only then the LED and the screen. Slow devices that miss the first messages can get a pause in <strong>SETTINGS › HARDWARE › TIMING</strong>.</p>",
        "es": "<p>Al llamar el preset, salen primero el PC y los extras; después el estado inicial de los footswitches del LIVE; y solo entonces el LED y la pantalla. A los equipos lentos que pierden los primeros mensajes puedes darles una pausa en <strong>CONFIGURACIÓN › HARDWARE › TIEMPOS</strong>.</p>"
       }
      }
     ]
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
       "pt": "O resumo embaixo do botão diz como a tela está (layout, nome e fundo). Tocar numa linha abre a janela já naquele ponto.",
       "en": "The summary below the button tells you how the screen is set (layout, name and background). Tapping a line opens the window right at that spot.",
       "es": "El resumen debajo del botón dice cómo está la pantalla (layout, nombre y fondo). Tocar una línea abre la ventana justo en ese punto."
      }
     ],
     "shot": "preset-display",
     "mockTitle": {
      "pt": "TELA DO PEDAL — PRESET",
      "en": "PEDAL SCREEN — PRESET",
      "es": "PANTALLA DEL PEDAL — PRESET"
     },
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
       "sel": ".bf-dcfg-sum",
       "label": {
        "pt": "resumo",
        "en": "summary",
        "es": "resumen"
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
        "pt": "<p>Abre a janela com tudo o que muda a tela deste preset: layout, posição e tamanho dos ícones, nome, fonte, cores, fundo e SW externos.</p>",
        "en": "<p>Opens the window with everything that changes this preset's screen: layout, icon position and size, name, font, colors, background and external switches.</p>",
        "es": "<p>Abre la ventana con todo lo que cambia la pantalla de este preset: layout, posición y tamaño de los íconos, nombre, fuente, colores, fondo y SW externos.</p>"
       }
      },
      {
       "name": {
        "pt": "O resumo",
        "en": "The summary",
        "es": "El resumen"
       },
       "type": {
        "pt": "leitura",
        "en": "read-only",
        "es": "lectura"
       },
       "desc": {
        "pt": "<p>Três linhas só de leitura: o layout, o tamanho e o estilo do nome, e o fundo. Tocar numa linha abre o CONFIGURAR DISPLAY já naquela parte.</p>",
        "en": "<p>Three read-only lines: the layout, the name size and style, and the background. Tapping a line opens CONFIGURE DISPLAY right at that part.</p>",
        "es": "<p>Tres líneas solo de lectura: el layout, el tamaño y el estilo del nombre, y el fondo. Tocar una línea abre CONFIGURAR PANTALLA justo en esa parte.</p>"
       }
      }
     ]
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
       "pt": "Arraste o nome e os ícones no palco. Arrastar um ícone num layout fixo (L1 a L4) passa a tela para Custom, com a mesma aparência.",
       "en": "Drag the name and the icons on the stage. Dragging an icon in a fixed layout (L1 to L4) switches the screen to Custom, with the same look.",
       "es": "Arrastra el nombre y los íconos en el escenario. Arrastrar un ícono en un layout fijo (L1 a L4) pasa la pantalla a Custom, con el mismo aspecto."
      },
      {
       "pt": "Escolha o layout nas fichas embaixo do palco. Ele vale só para este preset.",
       "en": "Pick the layout in the tiles below the stage. It applies only to this preset.",
       "es": "Elige el layout en las fichas debajo del escenario. Vale solo para este preset."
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
     "mockTitle": {
      "pt": "CONFIGURAR DISPLAY · PRESET",
      "en": "CONFIGURE DISPLAY · PRESET",
      "es": "CONFIGURAR PANTALLA · PRESET"
     },
     "fields": [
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
        "pt": "<p>No Custom, escolha o ícone (no palco ou nas fichas SW1 a G2), se ele aparece e o tamanho.</p><p>O botão <strong>TODOS OS PRESETS</strong> abre as opções que valem para todos: o <strong>formato do ícone</strong> (padrão, círculo ou octógono, um para cada tela), na tela PRESET os <strong>nomes dos presets do banco</strong> no lugar dos ícones (com as cores e o tamanho), e na LIVE o <strong>Somente atual</strong>: no Custom, a tela mostra só o ícone do último footswitch pisado, na posição e no tamanho do quadro ATUAL do palco.</p>",
        "en": "<p>In Custom, pick the icon (on the stage or in the SW1 to G2 tiles), whether it shows and its size.</p><p>The <strong>ALL PRESETS</strong> button opens the options that apply to every preset: the <strong>icon shape</strong> (default, circle or octagon, one for each screen), on the PRESET screen the <strong>bank preset names</strong> in place of the icons (with their colors and size), and on LIVE <strong>Current only</strong>: in Custom, the screen shows only the icon of the last footswitch pressed, at the position and size of the CURRENT tile on the stage.</p>",
        "es": "<p>En Custom, elige el ícono (en el escenario o en las fichas SW1 a G2), si aparece y el tamaño.</p><p>El botón <strong>TODOS LOS PRESETS</strong> abre las opciones que valen para todos: la <strong>forma del ícono</strong> (estándar, círculo u octógono, una para cada pantalla), en la pantalla PRESET los <strong>nombres de los presets del banco</strong> en lugar de los íconos (con sus colores y tamaño), y en LIVE <strong>Solo el actual</strong>: en Custom, la pantalla muestra solo el ícono del último footswitch pisado, en la posición y el tamaño del cuadro ACTUAL del escenario.</p>"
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
        "pt": "<p>Os dois fundos de tela cheia, PRESET e LIVE, com a miniatura de cada um; o contorno laranja marca o da tela mostrada. Cada um pode ser cor, degradê ou uma imagem enviada em <strong>CONFIGURAÇÕES › IMAGENS</strong>.</p>",
        "en": "<p>The two full-screen backgrounds, PRESET and LIVE, each with its thumbnail; the orange outline marks the one for the screen shown. Each can be a color, a gradient or an image uploaded in <strong>SETTINGS › IMAGES</strong>.</p>",
        "es": "<p>Los dos fondos de pantalla completa, PRESET y LIVE, con la miniatura de cada uno; el contorno naranja marca el de la pantalla mostrada. Cada uno puede ser un color, un degradado o una imagen subida en <strong>CONFIGURACIÓN › IMÁGENES</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "SW externos",
        "en": "External switches",
        "es": "SW externos"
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
      }
     ]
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
     "mockTitle": {
      "pt": "BARRA DE BAIXO",
      "en": "BOTTOM BAR",
      "es": "BARRA INFERIOR"
     },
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
        "pt": "<p>A engrenagem abre o menu com os quinze destinos de configuração, de MODO AMIGÁVEL a RESTAURAR.</p>",
        "en": "<p>The gear opens the menu with the fifteen settings destinations, from FRIENDLY MODE to FACTORY RESET.</p>",
        "es": "<p>El engranaje abre el menú con los quince destinos de configuración, de MODO AMIGABLE a RESTAURAR.</p>"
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
        "pt": "<p>A pílula laranja volta para a tela do preset, venha de onde vier.</p>",
        "en": "<p>The orange pill takes you back to the preset screen, wherever you are.</p>",
        "es": "<p>La píldora naranja te devuelve a la pantalla del preset, vengas de donde vengas.</p>"
       }
      },
      {
       "name": {
        "pt": "Copiar e colar",
        "en": "Copy and paste",
        "es": "Copiar y pegar"
       },
       "type": {
        "pt": "ações",
        "en": "actions",
        "es": "acciones"
       },
       "desc": {
        "pt": "<p>O botão de controles deslizantes abre o menu para copiar e colar <strong>preset</strong>, <strong>layer</strong> e <strong>banco</strong> — e, no modo LIVE, a configuração de um footswitch para outro.</p>",
        "en": "<p>The sliders button opens the menu to copy and paste a <strong>preset</strong>, a <strong>layer</strong> or a <strong>bank</strong> — and, in LIVE mode, the settings from one footswitch to another.</p>",
        "es": "<p>El botón de controles deslizantes abre el menú para copiar y pegar <strong>preset</strong>, <strong>layer</strong> y <strong>banco</strong> — y, en el modo LIVE, la configuración de un footswitch a otro.</p>"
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
        "pt": "<p>Com o salvamento automático (o padrão), o editor grava sozinho menos de um segundo depois de cada mudança, e o disquete muda de cor: <strong>vermelho</strong> = há alteração pendente, <strong>laranja</strong> = gravando, <strong>verde</strong> = tudo gravado. Com o salvamento automático desligado, toque nele para gravar.</p>",
        "en": "<p>With auto save on (the default), the editor saves on its own less than a second after each change, and the floppy disk changes color: <strong>red</strong> = there's a pending change, <strong>orange</strong> = saving, <strong>green</strong> = everything saved. With auto save turned off, tap it to save.</p>",
        "es": "<p>Con el guardado automático (el predeterminado), el editor guarda solo menos de un segundo después de cada cambio, y el disquete cambia de color: <strong>rojo</strong> = hay un cambio pendiente, <strong>naranja</strong> = guardando, <strong>verde</strong> = todo guardado. Con el guardado automático desactivado, tócalo para guardar.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "MENU COPIAR E COLAR",
      "en": "COPY AND PASTE MENU",
      "es": "MENÚ COPIAR Y PEGAR"
     },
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
      }
     ]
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
       "pt": "Nas teclas <strong>1 a 6</strong>, escolha o footswitch. O mostrador vira <strong>FX · SWITCH n</strong>.",
       "en": "Use keys <strong>1 to 6</strong> to pick the footswitch. The readout changes to <strong>FX · SWITCH n</strong>.",
       "es": "Con las teclas <strong>1 a 6</strong>, elige el footswitch. El visor cambia a <strong>FX · SWITCH n</strong>."
      },
      {
       "pt": "No alto do card do meio, toque no nome do modo e escolha um dos doze modos.",
       "en": "At the top of the middle card, tap the mode name and choose one of the twelve modes.",
       "es": "Arriba de la tarjeta del medio, toca el nombre del modo y elige uno de los doce modos."
      },
      {
       "pt": "Preencha os campos do modo. Na terceira coluna (no celular, no disco <strong>DISPLAY</strong>) ajuste o ícone e as cores na tela.",
       "en": "Fill in the mode's fields. In the third column (on a phone, the round <strong>DISPLAY</strong> button), set the icon and the screen colors.",
       "es": "Completa los campos del modo. En la tercera columna (en el celular, en el botón redondo <strong>DISPLAY</strong>) ajusta el ícono y los colores en pantalla."
      }
     ],
     "shot": "live-tela",
     "mockTitle": {
      "pt": "TELA DO MODO LIVE — COMPUTADOR",
      "en": "LIVE MODE SCREEN — COMPUTER",
      "es": "PANTALLA DEL MODO LIVE — COMPUTADORA"
     },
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
        "pt": "<p>De fábrica, <strong>segurar o footswitch do preset que está tocando</strong> entra no LIVE (CONFIGURAÇÕES › BANCOS › CHAMADA › SEGURAR).</p><p>Placas com botão <strong>LIVE MODE</strong>: um toque entra (e alterna a camada), segurar sai. Placas sem esse botão: use um combo de dois footswitches com a ação <strong>ENTRAR/SAIR DO LIVE</strong> — e, dentro do LIVE, <strong>segurar o combo meio segundo</strong> sai direto para o modo PRESET. Também dá para deixar um footswitch com o comando <strong>» OUT LIVE MODE</strong>.</p>",
        "en": "<p>Out of the box, <strong>holding the footswitch of the preset that's playing</strong> enters LIVE (SETTINGS › BANKS › PRESET CALL › HOLD).</p><p>Boards with a <strong>LIVE MODE</strong> button: one tap enters (and switches the layer), holding exits. Boards without that button: use a two-footswitch combo with the <strong>ENTER/EXIT LIVE</strong> action — and, inside LIVE, <strong>holding the combo for half a second</strong> goes straight back to PRESET mode. You can also set a footswitch to the <strong>» OUT LIVE MODE</strong> command.</p>",
        "es": "<p>De fábrica, <strong>mantener pisado el footswitch del preset que está sonando</strong> entra en LIVE (CONFIGURACIÓN › BANCOS › LLAMADA › MANTENER).</p><p>Placas con botón <strong>LIVE MODE</strong>: un toque entra (y alterna la capa), mantenerlo sale. Placas sin ese botón: usa un combo de dos footswitches con la acción <strong>ENTRAR/SALIR DEL LIVE</strong> — y, dentro de LIVE, <strong>mantener el combo medio segundo</strong> sale directo al modo PRESET. También puedes dejar un footswitch con el comando <strong>» OUT LIVE MODE</strong>.</p>"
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
        "pt": "<p>Com um aparelho só no Modo Amigável (ou nenhum, e aí vale o canal 1), os editores dos modos <strong>não mostram o campo CANAL</strong>: escolher o comando já o manda no canal desse aparelho, e <strong>NENHUM</strong>, no topo da lista do comando, deixa o gesto sem função. Com dois ou mais canais em uso, o campo CANAL aparece em cada comando.</p><p>Se um footswitch manda num canal que não está no Modo Amigável (de um preset antigo, por exemplo), o campo daquele comando aparece e o card avisa no topo, com <strong>USAR O CANAL n</strong> (passa tudo para o seu canal) e <strong>ADICIONAR O CANAL n</strong> (passa a usar os dois). O mesmo vale nos cards SW GLOBAL e External SW e no editor que abre ao segurar um footswitch na TELA ESTENDIDA.</p>",
        "en": "<p>With a single device in Friendly Mode (or none, and then channel 1 applies), the mode editors <strong>don't show the CHANNEL field</strong>: choosing the command already sends it on that device's channel, and <strong>NONE</strong>, at the top of the command list, leaves the gesture with no function. With two or more channels in use, the CHANNEL field shows up on each command.</p><p>If a footswitch sends on a channel that isn't in Friendly Mode (from an older preset, for example), that command's field shows up and the card warns at the top, with <strong>USE CHANNEL n</strong> (moves everything to your channel) and <strong>ADD CHANNEL n</strong> (starts using both). The same goes for the SW GLOBAL and External SW cards and for the editor that opens when you hold a footswitch in EXTENDED SCREEN.</p>",
        "es": "<p>Con un solo equipo en el Modo Amigable (o ninguno, y entonces vale el canal 1), los editores de los modos <strong>no muestran el campo CANAL</strong>: elegir el comando ya lo envía en el canal de ese equipo, y <strong>NINGUNO</strong>, arriba en la lista del comando, deja el gesto sin función. Con dos o más canales en uso, el campo CANAL aparece en cada comando.</p><p>Si un footswitch envía en un canal que no está en el Modo Amigable (de un preset antiguo, por ejemplo), el campo de ese comando aparece y la tarjeta avisa arriba, con <strong>USAR EL CANAL n</strong> (pasa todo a tu canal) y <strong>AGREGAR EL CANAL n</strong> (pasa a usar los dos). Lo mismo vale en las tarjetas SW GLOBAL y External SW y en el editor que se abre al mantener un footswitch en la PANTALLA EXTENDIDA.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Configurar o LIVE é opcional: um preset que só chama o som já é útil e já toca.",
       "en": "Setting up LIVE is optional: a preset that just calls up the sound is already useful and ready to play.",
       "es": "Configurar LIVE es opcional: un preset que solo llama el sonido ya es útil y ya suena."
      }
     ]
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
     "mockTitle": {
      "pt": "MODO LIVE · SWITCH 1",
      "en": "LIVE MODE · SWITCH 1",
      "es": "MODO LIVE · SWITCH 1"
     },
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
        "pt": "<p><strong>STOMP</strong> — liga e desliga um efeito. O que a maioria das pessoas usa.<br><strong>SPIN</strong> — cicla entre três valores.<br><strong>RAMP</strong> — varre suavemente de um valor a outro.<br><strong>MOMENT</strong> (momentary) — vale só enquanto o pé está em cima.<br><strong>MACROS</strong> — vários comandos num toque.<br><strong>TAP TEMPO</strong> — bater o tempo com o pé.<br><strong>SINGLE</strong> — um comando fixo por gesto.<br><strong>STEPS</strong> — sequenciador de quatro valores em loop.<br><strong>CONTROL</strong> — seletor A/B entre dois destinos.<br><strong>INCREM</strong> (incremento) — cada pisada sobe um número: o valor de um CC, o número do CC ou o PC.<br><strong>RETORNO</strong> — pisar manda um valor, soltar devolve outro, como uma chave com mola.<br><strong>ONDA</strong> — o CC sobe e desce sozinho, no tempo da música (um LFO).</p>",
        "en": "<p><strong>STOMP</strong> — turns an effect on and off. What most people use.<br><strong>SPIN</strong> — cycles through three values.<br><strong>RAMP</strong> — sweeps smoothly from one value to another.<br><strong>MOMENT</strong> (momentary) — only while your foot is down.<br><strong>MACROS</strong> — several commands in one tap.<br><strong>TAP TEMPO</strong> — tap the tempo with your foot.<br><strong>SINGLE</strong> — one fixed command per gesture.<br><strong>STEPS</strong> — sequencer of four values in a loop.<br><strong>CONTROL</strong> — A/B selector between two targets.<br><strong>INCREM</strong> (increment) — each press raises a number: a CC value, the CC number or the PC.<br><strong>RETORNO</strong> (return) — pressing sends one value, releasing sends another back, like a spring-loaded switch.<br><strong>ONDA</strong> (wave) — the CC moves up and down by itself, in time with the music (an LFO).</p>",
        "es": "<p><strong>STOMP</strong> — enciende y apaga un efecto. Lo que usa la mayoría.<br><strong>SPIN</strong> — recorre tres valores.<br><strong>RAMP</strong> — barre suavemente de un valor a otro.<br><strong>MOMENT</strong> (momentary) — vale solo mientras el pie está encima.<br><strong>MACROS</strong> — varios comandos en un toque.<br><strong>TAP TEMPO</strong> — marcar el tempo con el pie.<br><strong>SINGLE</strong> — un comando fijo por gesto.<br><strong>STEPS</strong> — secuenciador de cuatro valores en bucle.<br><strong>CONTROL</strong> — selector A/B entre dos destinos.<br><strong>INCREM</strong> (incremento) — cada pisada sube un número: el valor de un CC, el número del CC o el PC.<br><strong>RETORNO</strong> — pisar envía un valor y soltar devuelve otro, como una llave con resorte.<br><strong>ONDA</strong> — el CC sube y baja solo, al tempo de la música (un LFO).</p>"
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
       "pt": "STEPS vale só para os footswitches do preset. O SW GLOBAL usa todos os outros menos o CONTROL; os footswitches externos usam todos os outros, inclusive o CONTROL.",
       "en": "STEPS is only for the preset's footswitches. SW GLOBAL uses all the others except CONTROL; the external footswitches use all the others, CONTROL included.",
       "es": "STEPS vale solo para los footswitches del preset. El SW GLOBAL usa todos los demás menos el CONTROL; los footswitches externos usan todos los demás, incluido el CONTROL."
      }
     ]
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
       "pt": "Na aba <strong>TOQUE</strong>, escolha o CC do efeito (e o CANAL, quando você usa mais de um aparelho).",
       "en": "On the <strong>TAP</strong> tab, choose the effect's CC (and the CHANNEL, when you use more than one device).",
       "es": "En la pestaña <strong>TOQUE</strong>, elige el CC del efecto (y el CANAL, cuando usas más de un equipo)."
      },
      {
       "pt": "Quer mais funções no mesmo pé? Configure também <strong>SEGURAR</strong> e <strong>PISAR DE NOVO</strong>.",
       "en": "Want more functions on the same footswitch? Also set up <strong>HOLD</strong> and <strong>PRESS AGAIN</strong>.",
       "es": "¿Quieres más funciones en el mismo pie? Configura también <strong>MANTENER</strong> y <strong>PISAR DE NUEVO</strong>."
      },
      {
       "pt": "Ajuste a cor do LED e o comportamento na faixa de opções, embaixo.",
       "en": "Set the LED color and the behavior in the options strip below.",
       "es": "Ajusta el color del LED y el comportamiento en la franja de opciones, abajo."
      }
     ],
     "shot": "sw-stomp",
     "mockTitle": {
      "pt": "SW — MODO STOMP",
      "en": "SW — STOMP MODE",
      "es": "SW — MODO STOMP"
     },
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
        "pt": "TOQUE / SEGURAR / PISAR DE NOVO",
        "en": "TAP / HOLD / PRESS AGAIN",
        "es": "TOQUE / MANTENER / PISAR DE NUEVO"
       },
       "type": {
        "pt": "seções",
        "en": "sections",
        "es": "secciones"
       },
       "desc": {
        "pt": "<p>Três funções no mesmo footswitch: toque rápido, toque segurado e toque duplo. O comportamento se adapta ao que você preencher: só a primeira seção = stomp clássico; duas ou três seções = dois ou três efeitos no mesmo pé.</p><p>Com o PISAR DE NOVO preenchido, o toque espera um instante (cerca de um terço de segundo) para saber se vem um segundo toque.</p><p>Os gestos ficam no quadro <strong>Gestos</strong>, um bloco grande para cada um (o escolhido acende em azul). Embaixo dele, um aviso mostra quando o gesto ainda não tem comando e por isso não manda nada. No TOQUE, sem canal, o ícone do footswitch some da tela do pedal.</p>",
        "en": "<p>Three functions on the same footswitch: quick press, held press and double press. The behavior adapts to what you fill in: only the first section = classic stomp; two or three sections = two or three effects on the same footswitch.</p><p>With PRESS AGAIN filled in, the tap waits a moment (about a third of a second) to see whether a second press is coming.</p><p>The gestures sit in the <strong>Gestures</strong> box, one large block for each (the chosen one lights up in blue). Below it, a notice shows when a gesture has no command yet and so sends nothing. On TAP, with no channel, the footswitch’s icon disappears from the pedal screen.</p>",
        "es": "<p>Tres funciones en el mismo footswitch: toque rápido, toque mantenido y doble toque. El comportamiento se adapta a lo que completes: solo la primera sección = stomp clásico; dos o tres secciones = dos o tres efectos en el mismo pie.</p><p>Con el PISAR DE NUEVO completado, el toque espera un instante (cerca de un tercio de segundo) para saber si viene un segundo toque.</p><p>Los gestos están en el cuadro <strong>Gestos</strong>, un bloque grande para cada uno (el elegido se enciende en azul). Debajo, un aviso muestra cuando el gesto todavía no tiene comando y por eso no envía nada. En el TOQUE, sin canal, el ícono del footswitch desaparece de la pantalla del pedal.</p>"
       }
      },
      {
       "name": {
        "pt": "ALTERAR COMANDO — CC ou PC",
        "en": "CHANGE COMMAND — CC or PC",
        "es": "CAMBIAR COMANDO — CC o PC"
       },
       "type": {
        "pt": "disco",
        "en": "round button",
        "es": "botón redondo"
       },
       "desc": {
        "pt": "<p>O botão <strong>ALTERAR COMANDO</strong>, na fileira logo abaixo do comando, troca o tipo da mensagem (a etiqueta verde do campo mostra qual está valendo): <strong>CC</strong> (o normal para ligar e desligar efeitos) ou <strong>PC</strong> (para chamar um som). Com o Modo Amigável, a lista mostra o nome de cada comando.</p>",
        "en": "<p>The <strong>CHANGE COMMAND</strong> button, in the row right below the command, switches the message type (the green tag on the field shows which one is in use): <strong>CC</strong> (the usual choice for turning effects on and off) or <strong>PC</strong> (to call up a sound). With Friendly Mode, the list shows the name of each command.</p>",
        "es": "<p>El botón <strong>CAMBIAR COMANDO</strong>, en la fila justo debajo del comando, cambia el tipo de mensaje (la etiqueta verde del campo muestra cuál está activo): <strong>CC</strong> (lo normal para encender y apagar efectos) o <strong>PC</strong> (para llamar un sonido). Con el Modo Amigable, la lista muestra el nombre de cada comando.</p>"
       }
      },
      {
       "name": {
        "pt": "AJUSTES — valores próprios",
        "en": "ADJUST — your own values",
        "es": "AJUSTES — valores propios"
       },
       "type": {
        "pt": "disco",
        "en": "round button",
        "es": "botón redondo"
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
        "pt": "disco",
        "en": "round button",
        "es": "botón redondo"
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
        "pt": "<p><strong>LED</strong> — a cor do anel deste footswitch.<br><strong>DISPARA</strong> — manda o comando já na chamada do preset, sem esperar você pisar.<br><strong>COMEÇA</strong> — o efeito entra ligado ou desligado.<br><strong>INVERTE</strong> — o LED acende no desligado em vez de no ligado.<br>Nas abas SEGURAR e PISAR DE NOVO há ainda <strong>VOLTA</strong>: ao desligar, a tela volta a mostrar o ícone do TOQUE.</p><p>O botão <strong>INFO</strong>, no pé do card, mostra essas explicações na própria tela, junto com uma frase do que o modo faz.</p>",
        "en": "<p><strong>LED</strong> — the ring color for this footswitch.<br><strong>FIRES</strong> — sends the command as soon as the preset is called, without waiting for you to step on it.<br><strong>STARTS</strong> — the effect starts on or off.<br><strong>INVERT</strong> — the LED lights when off instead of when on.<br>The HOLD and PRESS AGAIN tabs also have <strong>BACK</strong>: when turned off, the screen goes back to showing the TAP icon.</p><p>The <strong>INFO</strong> button at the bottom of the card shows these explanations on screen, along with a sentence about what the mode does.</p>",
        "es": "<p><strong>LED</strong> — el color del anillo de este footswitch.<br><strong>DISPARA</strong> — envía el comando ya al llamar el preset, sin esperar a que pises.<br><strong>EMPIEZA</strong> — el efecto arranca encendido o apagado.<br><strong>INVIERTE</strong> — el LED se enciende en apagado en vez de en encendido.<br>En las pestañas MANTENER y PISAR DE NUEVO también está <strong>VUELVE</strong>: al apagar, la pantalla vuelve a mostrar el ícono del TOQUE.</p><p>El botón <strong>INFO</strong>, al pie de la tarjeta, muestra estas explicaciones en la pantalla, junto con una frase de lo que hace el modo.</p>"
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
        "pt": "<p>Com duas ou três seções, o anel de LED se reparte — uma cor por seção. Ligando o <strong>ANEL ÚNICO</strong> (só na aba TOQUE), os três LEDs acendem juntos, na cor da última seção que você tocou.</p>",
        "en": "<p>With two or three sections, the LED ring is split — one color per section. Turning on <strong>SINGLE RING</strong> (only on the TAP tab) lights all three LEDs together, in the color of the last section you triggered.</p>",
        "es": "<p>Con dos o tres secciones, el anillo de LED se reparte — un color por sección. Al activar <strong>ANILLO ÚNICO</strong> (solo en la pestaña TOQUE), los tres LEDs se encienden juntos, en el color de la última sección que tocaste.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Na dúvida, comece só com o TOQUE. As outras seções podem ser acrescentadas depois, sem refazer nada.",
       "en": "When in doubt, start with just TAP. You can add the other sections later without redoing anything.",
       "es": "Si tienes dudas, empieza solo con el TOQUE. Las otras secciones se pueden agregar después, sin rehacer nada."
      }
     ]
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
     "mockTitle": {
      "pt": "VALORES CUSTOM",
      "en": "CUSTOM VALUES",
      "es": "VALORES CUSTOM"
     },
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
        "pt": "<p>Aparelhos que ligam com 64, parâmetros que você quer em 30% e 80%, ou um volume que sobe só até onde o solo pede. Os mesmos valores custom existem em MACROS, MOMENTARY, SPIN, RAMP, TAP TEMPO e SINGLE.</p>",
        "en": "<p>Devices that turn on at 64, parameters you want at 30% and 80%, or a volume that only goes as high as the solo needs. The same custom values exist in MACROS, MOMENTARY, SPIN, RAMP, TAP TEMPO and SINGLE.</p>",
        "es": "<p>Equipos que encienden con 64, parámetros que quieres en 30% y 80%, o un volumen que sube solo hasta donde el solo lo pide. Los mismos valores custom existen en MACROS, MOMENTARY, SPIN, RAMP, TAP TEMPO y SINGLE.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "SW — MODO TAP TEMPO",
      "en": "SW — TAP TEMPO MODE",
      "es": "SW — MODO TAP TEMPO"
     },
     "fields": [
      {
       "name": {
        "pt": "SEGURAR",
        "en": "LONG PRESS",
        "es": "MANTENER"
       },
       "type": {
        "pt": "gesto",
        "en": "gesture",
        "es": "gesto"
       },
       "desc": {
        "pt": "<p>Segurar o footswitch pode mandar outro comando, com CC, canal e valores próprios — por exemplo, ligar o afinador. Sem comando no SEGURAR (NENHUM, ou canal OFF), segurar não muda o ícone da tela.</p>",
        "en": "<p>Holding the footswitch can send another command, with its own CC, channel and values — for example, turning on the tuner. With no command on HOLD (NONE, or channel OFF), holding doesn't change the icon on the screen.</p>",
        "es": "<p>Mantener pisado el footswitch puede enviar otro comando, con CC, canal y valores propios — por ejemplo, encender el afinador. Sin comando en MANTENER (NINGUNO, o canal OFF), mantenerlo pisado no cambia el ícono de la pantalla.</p>"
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
        "pt": "<p>Ao bater o tempo, a controladora mostra o BPM num card temporário. O tempo que ele fica e se mostra a média ou os dois últimos toques se ajusta em <strong>CONFIGURAÇÕES › TELA › GERAL</strong>. Desligar o card não apaga o tempo.</p>",
        "en": "<p>When you tap the tempo, the controller shows the BPM on a temporary card. How long it stays up, and whether it shows the average or the last two taps, is set in <strong>SETTINGS › DISPLAY › GENERAL</strong>. Turning the card off doesn't erase the tempo.</p>",
        "es": "<p>Al marcar el tempo, la controladora muestra el BPM en una tarjeta temporal. Cuánto tiempo se queda y si muestra el promedio o los dos últimos toques se ajusta en <strong>CONFIGURACIÓN › PANTALLA › GENERAL</strong>. Apagar la tarjeta no borra el tempo.</p>"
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
        "pt": "<p>O STEPS em <strong>NO TEMPO</strong> segue o tempo batido, e a <strong>TELA ESTENDIDA</strong> mostra o BPM na barra de cima. Com uma Valeton GP-5 plugada no USB Host e no Modo Amigável, um destino <strong>CC 119</strong> manda o tempo do delay em milissegundos direto para ela.</p>",
        "en": "<p>STEPS in <strong>IN TIME</strong> follows the tapped tempo, and <strong>EXTENDED SCREEN</strong> shows the BPM on the top bar. With a Valeton GP-5 plugged into the USB Host and set up in Friendly Mode, a <strong>CC 119</strong> target sends the delay time in milliseconds straight to it.</p>",
        "es": "<p>El STEPS en <strong>A TEMPO</strong> sigue el tempo marcado, y la <strong>PANTALLA EXTENDIDA</strong> muestra el BPM en la barra de arriba. Con una Valeton GP-5 conectada al USB Host y en el Modo Amigable, un destino <strong>CC 119</strong> le envía directamente el tiempo del delay en milisegundos.</p>"
       }
      }
     ]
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
       "pt": "Escolha a aba do gesto: <strong>TOQUE</strong>, <strong>SEGURAR</strong> ou <strong>PISAR DE NOVO</strong> (dois toques rápidos).",
       "en": "Choose the gesture tab: <strong>TAP</strong>, <strong>HOLD</strong> or <strong>PRESS AGAIN</strong> (two quick taps).",
       "es": "Elige la pestaña del gesto: <strong>TOQUE</strong>, <strong>MANTENER</strong> o <strong>PISAR DE NUEVO</strong> (dos toques rápidos)."
      },
      {
       "pt": "Preencha até quatro slots, cada um CC ou PC, com o seu valor.",
       "en": "Fill in up to four slots, each one CC or PC, with its value.",
       "es": "Completa hasta cuatro slots, cada uno CC o PC, con su valor."
      }
     ],
     "shot": "sw-single",
     "mockTitle": {
      "pt": "SW — MODO SINGLE",
      "en": "SW — SINGLE MODE",
      "es": "SW — MODO SINGLE"
     },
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
        "pt": "Os SINGLE andam em grupo",
        "en": "SINGLEs work as a group",
        "es": "Los SINGLE funcionan en grupo"
       },
       "type": {
        "pt": "LED e tela",
        "en": "LED and screen",
        "es": "LED y pantalla"
       },
       "desc": {
        "pt": "<p>Só o último SINGLE pisado fica aceso, como botões de rádio. Na tela, os que não foram os últimos usam as cores de <strong>INATIVO</strong>.</p>",
        "en": "<p>Only the last SINGLE you stepped on stays lit, like radio buttons. On the screen, the ones that weren't the last use the <strong>INACTIVE</strong> colors.</p>",
        "es": "<p>Solo el último SINGLE pisado queda encendido, como botones de radio. En la pantalla, los que no fueron los últimos usan los colores de <strong>INACTIVO</strong>.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "SW — MODO MOMENTARY",
      "en": "SW — MOMENTARY MODE",
      "es": "SW — MODO MOMENTARY"
     },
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
     ]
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
       "pt": "Preencha até quatro slots com os comandos que devem sair juntos, cada um com o seu valor ON e OFF.",
       "en": "Fill in up to four slots with the commands that should go out together, each with its own ON and OFF value.",
       "es": "Completa hasta cuatro slots con los comandos que deben salir juntos, cada uno con su valor ON y OFF."
      },
      {
       "pt": "Se quiser, use as três seções de gesto, como no STOMP.",
       "en": "If you like, use the three gesture sections, just like in STOMP.",
       "es": "Si quieres, usa las tres secciones de gesto, como en el STOMP."
      }
     ],
     "shot": "sw-macros",
     "mockTitle": {
      "pt": "SW — MODO MACROS",
      "en": "SW — MACROS MODE",
      "es": "SW — MODO MACROS"
     },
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
     ]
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
       "pt": "Se quiser, use o <strong>SEGURAR</strong> para mandar um comando diferente ao segurar o pé.",
       "en": "If you like, use <strong>LONG PRESS</strong> to send a different command when you hold the footswitch down.",
       "es": "Si quieres, usa <strong>MANTENER</strong> para enviar un comando distinto al mantener pisado el footswitch."
      }
     ],
     "shot": "sw-spin",
     "mockTitle": {
      "pt": "SW — MODO SPIN",
      "en": "SW — SPIN MODE",
      "es": "SW — MODO SPIN"
     },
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
        "pt": "<p>Com o disparo ligado, o SPIN já entra na posição 1 mandando o primeiro valor. Desligado, o LED pisca esperando o primeiro toque.</p>",
        "en": "<p>With firing turned on, SPIN starts at position 1 and sends the first value right away. With it off, the LED blinks while it waits for the first press.</p>",
        "es": "<p>Con el disparo activado, el SPIN ya entra en la posición 1 enviando el primer valor. Desactivado, el LED parpadea esperando el primer toque.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "SW — MODO RAMP",
      "en": "SW — RAMP MODE",
      "es": "SW — MODO RAMP"
     },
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
     ]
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
     "mockTitle": {
      "pt": "SW — MODO STEPS",
      "en": "SW — STEPS MODE",
      "es": "SW — MODO STEPS"
     },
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
     ]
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
     "mockTitle": {
      "pt": "SW — MODO CONTROL",
      "en": "SW — CONTROL MODE",
      "es": "SW — MODO CONTROL"
     },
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
     ]
    },
    {
     "id": "sw-increment",
     "title": {
      "pt": "INCREMENTO — sobe a cada pisada",
      "en": "INCREMENTO — goes up on each press",
      "es": "INCREMENTO — sube con cada pisada"
     },
     "purpose": {
      "pt": "Cada pisada manda o próximo número de uma sequência: o valor de um CC, o número do CC ou o PC. Serve para avançar presets um a um, subir o volume em degraus ou percorrer as cenas de um aparelho.",
      "en": "Each press sends the next number in a sequence: a CC value, the CC number or the PC. Use it to step through presets one by one, raise the volume in steps or walk through a device's scenes.",
      "es": "Cada pisada envía el siguiente número de una secuencia: el valor de un CC, el número del CC o el PC. Sirve para avanzar presets uno a uno, subir el volumen por escalones o recorrer las escenas de un equipo."
     },
     "howto": [
      {
       "pt": "Escolha <strong>o que sobe</strong>: VALOR (um CC fixo, o valor sobe), Nº DO CC (o número do CC sobe, com um valor fixo) ou PC.",
       "en": "Choose <strong>what goes up</strong>: VALUE (a fixed CC, the value rises), CC NUMBER (the CC number rises, with a fixed value) or PC.",
       "es": "Elige <strong>qué sube</strong>: VALOR (un CC fijo, el valor sube), Nº DEL CC (el número del CC sube, con un valor fijo) o PC."
      },
      {
       "pt": "Em <strong>SEQUÊNCIA</strong>, ajuste o <strong>Início</strong> e o <strong>Passo</strong> (quanto sobe por pisada).",
       "en": "In <strong>SEQUENCE</strong>, set the <strong>Start</strong> and the <strong>Step</strong> (how much it rises per press).",
       "es": "En <strong>SECUENCIA</strong>, ajusta el <strong>Inicio</strong> y el <strong>Paso</strong> (cuánto sube por pisada)."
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
     "mockTitle": {
      "pt": "SW — MODO INCREMENTO",
      "en": "SW — INCREMENTO MODE",
      "es": "SW — MODO INCREMENTO"
     },
     "fields": [
      {
       "name": {
        "pt": "SEGURAR e PISAR DE NOVO",
        "en": "HOLD and PRESS AGAIN",
        "es": "MANTENER y PISAR DE NUEVO"
       },
       "type": {
        "pt": "gestos",
        "en": "gestures",
        "es": "gestos"
       },
       "desc": {
        "pt": "<p>O toque sempre sobe. Os outros dois gestos podem ganhar uma ação: <strong>VOLTAR AO INÍCIO</strong>, <strong>SOBE</strong>, <strong>DESCE</strong>, <strong>VAI AO FIM</strong> ou <strong>ZERA SEM ENVIAR</strong> (volta ao início em silêncio; a próxima pisada manda o início).</p><p>Com tudo em NENHUMA o número sai no momento em que você pisa. Com SEGURAR configurado ele sai ao soltar o pé; com PISAR DE NOVO, espera cerca de 0,35 s para saber se vem a segunda pisada.</p>",
        "en": "<p>A tap always goes up. The other two gestures can get an action: <strong>BACK TO START</strong>, <strong>UP</strong>, <strong>DOWN</strong>, <strong>GO TO END</strong> or <strong>RESET SILENTLY</strong> (goes back to the start without sending; the next press sends the start).</p><p>With everything on NONE the number goes out the moment you press. With HOLD set it goes out when you lift your foot; with PRESS AGAIN it waits about 0.35 s to see whether a second press is coming.</p>",
        "es": "<p>El toque siempre sube. Los otros dos gestos pueden tener una acción: <strong>VOLVER AL INICIO</strong>, <strong>SUBE</strong>, <strong>BAJA</strong>, <strong>VA AL FINAL</strong> o <strong>REINICIA SIN ENVIAR</strong> (vuelve al inicio en silencio; la próxima pisada envía el inicio).</p><p>Con todo en NINGUNA el número sale en el momento en que pisas. Con MANTENER configurado sale al levantar el pie; con PISAR DE NUEVO espera unos 0,35 s para saber si viene la segunda pisada.</p>"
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
      }
     ],
     "notes": [
      {
       "pt": "No SW GLOBAL e nos footswitches externos nada sai na chamada de preset: a primeira pisada manda o início. Para voltar ao início a cada troca de preset, ligue VOLTAR AO INÍCIO AO TROCAR DE PRESET.",
       "en": "On SW GLOBAL and the external footswitches nothing is sent on preset call: the first press sends the start. To go back to the start on every preset change, turn on RETURN TO START ON PRESET CHANGE.",
       "es": "En el SW GLOBAL y en los footswitches externos no sale nada al llamar un preset: la primera pisada envía el inicio. Para volver al inicio en cada cambio de preset, activa VOLVER AL INICIO AL CAMBIAR DE PRESET."
      },
      {
       "pt": "Na Tela Estendida, tocar no ícone sobe o número, como uma pisada.",
       "en": "In Extended Screen, tapping the icon raises the number, like a press.",
       "es": "En la Pantalla Extendida, tocar el ícono sube el número, como una pisada."
      }
     ]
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
       "pt": "Escolha o CC (ou troque para PC em <strong>ALTERAR COMANDO</strong>, logo abaixo).",
       "en": "Choose the CC (or switch to PC with <strong>CHANGE COMMAND</strong>, right below).",
       "es": "Elige el CC (o cambia a PC con <strong>CAMBIAR COMANDO</strong>, justo debajo)."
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
     "mockTitle": {
      "pt": "SW — MODO RETORNO",
      "en": "SW — RETORNO MODE",
      "es": "SW — MODO RETORNO"
     },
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
       "pt": "Na Tela Estendida, tocar no ícone não aciona o RETORNO: ele depende de pisar e soltar.",
       "en": "In Extended Screen, tapping the icon doesn't trigger RETORNO: it depends on pressing and releasing.",
       "es": "En la Pantalla Extendida, tocar el ícono no acciona el RETORNO: depende de pisar y soltar."
      }
     ]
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
     "mockTitle": {
      "pt": "SW — MODO ONDA",
      "en": "SW — ONDA MODE",
      "es": "SW — MODO ONDA"
     },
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
       "pt": "Na Tela Estendida, tocar no ícone liga e desliga a onda (no On/Off).",
       "en": "In Extended Screen, tapping the icon starts and stops the wave (in On/Off).",
       "es": "En la Pantalla Extendida, tocar el ícono enciende y apaga la onda (en On/Off)."
      }
     ]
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
     "shot": "sw-mute",
     "mockTitle": {
      "pt": "SW — MODO MUTE",
      "en": "SW — MUTE MODE",
      "es": "SW — MODO MUTE"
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
     ]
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
     "mockTitle": {
      "pt": "APARÊNCIA DO FOOTSWITCH",
      "en": "FOOTSWITCH APPEARANCE",
      "es": "APARIENCIA DEL FOOTSWITCH"
     },
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sw-disp-group-preview",
       "label": {
        "pt": "prévias e ícone",
        "en": "previews and icon",
        "es": "vistas e ícono"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sw-disp-colors",
       "label": {
        "pt": "fundo e borda",
        "en": "background and border",
        "es": "fondo y borde"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sw-disp-name-row",
       "label": {
        "pt": "sigla e cor do nome",
        "en": "label and name color",
        "es": "sigla y color del nombre"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sw-disp-font",
       "label": {
        "pt": "tamanho da fonte",
        "en": "font size",
        "es": "tamaño de fuente"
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
     ]
    }
   ]
  },
  {
   "id": "palco",
   "icon": "palco",
   "page": 4,
   "title": {
    "pt": "Tela Estendida",
    "en": "Extended Screen",
    "es": "Pantalla Extendida"
   },
   "summary": {
    "pt": "Uma tela cheia, deitada e de letra grande para deixar o celular ou o tablet na estante durante o show: o preset que está tocando, os footswitches e o aparelho plugado.",
    "en": "A full-screen landscape view with big lettering, so you can leave your phone or tablet on the stand during the show: the preset that's playing, the footswitches and the plugged-in device.",
    "es": "Una pantalla completa, en horizontal y con letras grandes para dejar el celular o la tablet en el atril durante el show: el preset que está sonando, los footswitches y el aparato conectado."
   },
   "intro": {
    "pt": "<p>A <strong>TELA ESTENDIDA</strong> transforma o editor num painel para o show. São três telas: o <strong>PALCO BFMIDI</strong> mostra a BFMiDi — o nome do preset em letra enorme, a imagem de fundo e os footswitches, que você pode ligar e desligar com o dedo — e o <strong>PALCO ESPECIAL</strong> mostra o pedal dedicado plugado na controladora — a cadeia de efeitos e os knobs da GP-5, da TONEX ONE, da Nano Cortex ou do rig do Kemper, editáveis ao vivo — e o <strong>SETLIST</strong> mostra a música do show, as partes dela e as cifras ou anotações de cada uma.</p><p>A Tela Estendida existe nos <strong>aplicativos</strong> da BFMiDi (Android, iPhone/iPad, Mac e Windows) e no <strong>editor do site</strong>, inclusive instalado como ícone. O único lugar onde ele não aparece é o editor aberto pela própria controladora (<code>http://192.168.4.1</code> ou <code>http://bfmidi.local</code>). No site, o palco fala com o pedal pelo <strong>cabo USB</strong> (Chrome ou Edge no computador); sem cabo, abre no modo offline.</p><p>As configurações do palco (cores, fonte, imagens) ficam só no aparelho onde você abriu: nada disso vai para a controladora.</p>",
    "en": "<p><strong>EXTENDED SCREEN</strong> turns the editor into a panel for the show. There are three screens: the <strong>BFMIDI STAGE</strong> shows the BFMiDi — the preset name in huge letters, the background image and the footswitches, which you can turn on and off with your finger — and the <strong>SPECIAL STAGE</strong> shows the dedicated pedal plugged into the controller — the effect chain and the knobs of the GP-5, the TONEX ONE, the Nano Cortex or the Kemper rig, editable live — and the <strong>SETLIST</strong> shows the song of the show, its parts and the chords or notes of each one.</p><p>Extended Screen exists in the BFMiDi <strong>apps</strong> (Android, iPhone/iPad, Mac and Windows) and in the <strong>website editor</strong>, installed as an icon or not. The only place it does not appear is the editor opened from the controller itself (<code>http://192.168.4.1</code> or <code>http://bfmidi.local</code>). On the website, the stage talks to the pedal over the <strong>USB cable</strong> (Chrome or Edge on a computer); without the cable, it opens in offline mode.</p><p>The stage settings (colors, font, images) stay only on the device where you opened it: none of it goes to the controller.</p>",
    "es": "<p>La <strong>PANTALLA EXTENDIDA</strong> convierte el editor en un panel para el show. Son tres pantallas: el <strong>ESCENARIO BFMIDI</strong> muestra la BFMiDi — el nombre del preset en letras enormes, la imagen de fondo y los footswitches, que puedes encender y apagar con el dedo — y el <strong>ESCENARIO ESPECIAL</strong> muestra el pedal dedicado conectado a la controladora — la cadena de efectos y los knobs de la GP-5, la TONEX ONE, la Nano Cortex o el rig del Kemper, editables en vivo — y el <strong>SETLIST</strong> muestra la canción del show, sus partes y los acordes o notas de cada una.</p><p>La Pantalla Extendida existe en las <strong>apps</strong> de la BFMiDi (Android, iPhone/iPad, Mac y Windows) y en el <strong>editor del sitio web</strong>, también instalado como icono. El único lugar donde no aparece es el editor abierto desde la propia controladora (<code>http://192.168.4.1</code> o <code>http://bfmidi.local</code>). En el sitio, el escenario habla con el pedal por el <strong>cable USB</strong> (Chrome o Edge en la computadora); sin cable, abre en modo offline.</p><p>La configuración del escenario (colores, fuente, imágenes) queda solo en el aparato donde lo abriste: nada de esto va a la controladora.</p>"
   },
   "cards": [
    {
     "id": "palco-abrir",
     "title": {
      "pt": "Abrir a Tela Estendida e o PALCO BFMIDI",
      "en": "Opening Extended Screen and the BFMIDI STAGE",
      "es": "Abrir la Pantalla Extendida y el ESCENARIO BFMIDI"
     },
     "purpose": {
      "pt": "O PALCO BFMIDI é o painel genérico: o preset da BFMiDi em letra grande, a imagem do preset e os ícones dos footswitches — iguais aos da tela da controladora.",
      "en": "The BFMIDI STAGE is the general-purpose panel: the BFMiDi preset in big letters, the preset image and the footswitch icons — the same ones shown on the controller's screen.",
      "es": "El ESCENARIO BFMIDI es el panel general: el preset de la BFMiDi en letras grandes, la imagen del preset y los íconos de los footswitches — iguales a los de la pantalla de la controladora."
     },
     "howto": [
      {
       "pt": "Na tela PRESET, toque em <strong>TELA ESTENDIDA</strong> — é sempre o primeiro botão da fileira de atalhos do card PRINCIPAL.",
       "en": "On the PRESET screen, tap <strong>EXTENDED SCREEN</strong> — it's always the first button in the shortcut row of the MAIN card.",
       "es": "En la pantalla PRESET, toca <strong>PANTALLA EXTENDIDA</strong> — siempre es el primer botón de la fila de atajos de la tarjeta PRINCIPAL."
      },
      {
       "pt": "O palco abre perguntando o que mostrar: <strong>PALCO</strong> ou <strong>SETLIST</strong> (ESC fica no PALCO). Para abrir sempre na mesma tela — PALCO BFMIDI, PALCO ESPECIAL, SETLIST ou o último usado — vá em <strong>CONFIGURAÇÕES › EDITOR › GERAL</strong>, card <strong>TELA ESTENDIDA</strong>. No celular ele ocupa a tela inteira e fica deitado.",
       "en": "The stage opens asking what to show: <strong>STAGE</strong> or <strong>SETLIST</strong> (ESC stays on the STAGE). To always open on the same screen — BFMIDI STAGE, SPECIAL STAGE, SETLIST or the last one used — go to <strong>SETTINGS › EDITOR › GENERAL</strong>, <strong>EXTENDED SCREEN</strong> card. On a phone it fills the whole screen in landscape.",
       "es": "El escenario abre preguntando qué mostrar: <strong>ESCENARIO</strong> o <strong>SETLIST</strong> (ESC se queda en el ESCENARIO). Para abrir siempre en la misma pantalla — ESCENARIO BFMIDI, ESCENARIO ESPECIAL, SETLIST o el último usado — ve a <strong>CONFIGURACIÓN › EDITOR › GENERAL</strong>, tarjeta <strong>PANTALLA EXTENDIDA</strong>. En el celular ocupa toda la pantalla y queda en horizontal."
      },
      {
       "pt": "Toque num ícone de footswitch para ligar ou desligar o efeito; toque num preset da fileira de baixo para trocar de música.",
       "en": "Tap a footswitch icon to turn the effect on or off; tap a preset in the bottom row to switch songs.",
       "es": "Toca un ícono de footswitch para encender o apagar el efecto; toca un preset de la fila de abajo para cambiar de canción."
      }
     ],
     "shot": "stage-1",
     "mockTitle": {
      "pt": "PALCO BFMIDI",
      "en": "BFMIDI STAGE",
      "es": "ESCENARIO BFMIDI"
     },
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
     ]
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
     "mockTitle": {
      "pt": "TELA ESTENDIDA — EDITAR FOOTSWITCH",
      "en": "EXTENDED SCREEN — EDIT FOOTSWITCH",
      "es": "PANTALLA EXTENDIDA — EDITAR FOOTSWITCH"
     },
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
     ]
    },
    {
     "id": "palco-barra",
     "title": {
      "pt": "A barra de controles",
      "en": "The control bar",
      "es": "La barra de controles"
     },
     "purpose": {
      "pt": "Sair, trocar entre PALCO BFMIDI e PALCO ESPECIAL, ver o preset, abrir as configurações e acompanhar a conexão e o BPM.",
      "en": "Exit, switch between the BFMIDI STAGE and the SPECIAL STAGE, see the preset, open the settings and keep an eye on the connection and the BPM.",
      "es": "Salir, cambiar entre ESCENARIO BFMIDI y ESCENARIO ESPECIAL, ver el preset, abrir los ajustes y seguir la conexión y el BPM."
     },
     "shot": "stage-1-barra",
     "mockTitle": {
      "pt": "PALCO BFMIDI — BARRA ABERTA",
      "en": "BFMIDI STAGE — BAR OPEN",
      "es": "ESCENARIO BFMIDI — BARRA ABIERTA"
     },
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
        "pt": "PALCO BFMIDI / ESPECIAL",
        "en": "BFMIDI / SPECIAL STAGE",
        "es": "ESCENARIO BFMIDI / ESPECIAL"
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
        "pt": "PALCO BFMIDI / PALCO ESPECIAL",
        "en": "BFMIDI STAGE / SPECIAL STAGE",
        "es": "ESCENARIO BFMIDI / ESCENARIO ESPECIAL"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Um botão só, que alterna entre as duas telas; os dois pontinhos dizem em qual você está.</p>",
        "en": "<p>A single button that toggles between the two screens; the two little dots tell you which one you're on.</p>",
        "es": "<p>Un solo botón, que alterna entre las dos pantallas; los dos puntitos indican en cuál estás.</p>"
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
        "pt": "<p>Aparecem também o seletor do aparelho (<strong>GP-5</strong> ou <strong>GP-50</strong>, <strong>TONEX</strong>, <strong>NANO CORTEX</strong>, <strong>KEMPER</strong>) e o botão <strong>EDITOR</strong>, que abre o editor de preset completo por cima do palco.</p>",
        "en": "<p>You'll also see the device selector (<strong>GP-5</strong> or <strong>GP-50</strong>, <strong>TONEX</strong>, <strong>NANO CORTEX</strong>, <strong>KEMPER</strong>) and the <strong>EDITOR</strong> button, which opens the full preset editor on top of the stage.</p>",
        "es": "<p>También aparecen el selector de aparato (<strong>GP-5</strong> o <strong>GP-50</strong>, <strong>TONEX</strong>, <strong>NANO CORTEX</strong>, <strong>KEMPER</strong>) y el botón <strong>EDITOR</strong>, que abre el editor de preset completo encima del escenario.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "PALCO ESPECIAL — VALETON GP-5",
      "en": "SPECIAL STAGE — VALETON GP-5",
      "es": "ESCENARIO ESPECIAL — VALETON GP-5"
     },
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
        "pt": "<p><strong>Valeton GP-5</strong> ou <strong>GP-50</strong>, <strong>IK TONEX ONE</strong> e <strong>Neural DSP Nano Cortex</strong> plugadas no USB Host da controladora. O palco abre no primeiro aparelho conectado; os outros aparecem no seletor como “não conectado”. O <strong>Kemper Player</strong> tem uma tela própria (card seguinte).</p>",
        "en": "<p><strong>Valeton GP-5</strong> or <strong>GP-50</strong>, <strong>IK TONEX ONE</strong> and <strong>Neural DSP Nano Cortex</strong> plugged into the controller's USB Host. The stage opens on the first connected device; the others appear in the selector as “not connected”. The <strong>Kemper Player</strong> has its own screen (next card).</p>",
        "es": "<p><strong>Valeton GP-5</strong> o <strong>GP-50</strong>, <strong>IK TONEX ONE</strong> y <strong>Neural DSP Nano Cortex</strong> conectadas al USB Host de la controladora. El escenario abre en el primer aparato conectado; los demás aparecen en el selector como “no conectado”. El <strong>Kemper Player</strong> tiene su propia pantalla (tarjeta siguiente).</p>"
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
        "pt": "<p>O PALCO ESPECIAL existe quando algum canal do <strong>MODO AMIGÁVEL</strong> tem GP-5, GP-50, TONEX ONE, KEMPER PLAYER ou NANO CORTEX. Sem nenhum, o botão PALCO ESPECIAL fica apagado e diz o que falta. O seletor de aparelho mostra só os que estão no Modo Amigável ou conectados.</p>",
        "en": "<p>The SPECIAL STAGE is available when some <strong>FRIENDLY MODE</strong> channel has a GP-5, GP-50, TONEX ONE, KEMPER PLAYER or NANO CORTEX. With none, the SPECIAL STAGE button is greyed out and says what's missing. The device selector only shows the ones in Friendly Mode or connected.</p>",
        "es": "<p>El ESCENARIO ESPECIAL existe cuando algún canal del <strong>MODO AMIGABLE</strong> tiene GP-5, GP-50, TONEX ONE, KEMPER PLAYER o NANO CORTEX. Sin ninguno, el botón ESCENARIO ESPECIAL queda apagado y dice qué falta. El selector de equipo muestra solo los que están en el Modo Amigable o conectados.</p>"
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
        "pt": "<p>Número e nome do preset do aparelho e, embaixo, qual preset da BFMiDi está tocando. Com edição feita aparece <strong>EDITADO, NÃO SALVO</strong>. O disquete (GP-5 e Nano Cortex) grava a edição no aparelho; a TONEX ONE grava sozinha.</p>",
        "en": "<p>The device preset's number and name and, below them, which BFMiDi preset is playing. Once you've edited something, <strong>EDITED, NOT SAVED</strong> appears. The floppy-disk icon (GP-5 and Nano Cortex) saves the edit to the device; the TONEX ONE saves on its own.</p>",
        "es": "<p>Número y nombre del preset del aparato y, abajo, qué preset de la BFMiDi está sonando. Cuando editas algo aparece <strong>EDITADO, SIN GUARDAR</strong>. El disquete (GP-5 y Nano Cortex) graba la edición en el aparato; la TONEX ONE graba sola.</p>"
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
     ]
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
     "mockTitle": {
      "pt": "PALCO ESPECIAL — NANO CORTEX",
      "en": "SPECIAL STAGE — NANO CORTEX",
      "es": "ESCENARIO ESPECIAL — NANO CORTEX"
     },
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
     ]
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
     "mockTitle": {
      "pt": "PALCO ESPECIAL — KEMPER",
      "en": "SPECIAL STAGE — KEMPER",
      "es": "ESCENARIO ESPECIAL — KEMPER"
     },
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
     ]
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
     "mockTitle": {
      "pt": "PALCO ESPECIAL — FAVORITOS",
      "en": "SPECIAL STAGE — FAVORITES",
      "es": "ESCENARIO ESPECIAL — FAVORITOS"
     },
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
        "pt": "<p>Cada aparelho guarda os seus favoritos, neste aplicativo e neste celular ou tablet. Eles valem para todos os perfis. O Kemper Player não tem esta tela.</p>",
        "en": "<p>Each device keeps its own favorites, in this app and on this phone or tablet. They apply to all profiles. The Kemper Player does not have this screen.</p>",
        "es": "<p>Cada aparato guarda sus favoritos, en esta app y en este celular o tablet. Valen para todos los perfiles. El Kemper Player no tiene esta pantalla.</p>"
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
     ]
    },
    {
     "id": "palco-visual",
     "title": {
      "pt": "Configurações do palco — APARÊNCIA",
      "en": "Stage settings — LOOK",
      "es": "Configuración del escenario — APARIENCIA"
     },
     "purpose": {
      "pt": "As configurações abrem num painel ao lado do palco, em sete abas: APARÊNCIA, BFMIDI, ESPECIAL, SETLIST, IMAGENS, AJUSTES e PERFIS. Cada opção é um cartão com o desenho do palco: a peça que ela muda fica acesa, com um contorno, e o resto fica apagado. A prévia ao lado mostra a mudança na hora, e tocar numa área da prévia abre as opções dela. DESFAZER volta a última mudança, o ⓘ mostra mais detalhes e MAIS OPÇÕES guarda as menos usadas. A APARÊNCIA é a cara do palco.",
      "en": "The settings open in a panel beside the stage, in seven tabs: LOOK, BFMIDI, SPECIAL, SETLIST, IMAGES, SETTINGS and PROFILES. Each option is a card with a drawing of the stage: the piece it changes is lit, with an outline, and the rest is dimmed. The preview beside it shows the change right away, and tapping an area of the preview opens its options. UNDO reverts the last change, the ⓘ shows more details and MORE OPTIONS keeps the less used ones. LOOK is how the stage looks.",
      "es": "La configuración abre en un panel al lado del escenario, en siete pestañas: APARIENCIA, BFMIDI, ESPECIAL, SETLIST, IMÁGENES, AJUSTES y PERFILES. Cada opción es una tarjeta con el dibujo del escenario: la pieza que cambia queda encendida, con un contorno, y el resto queda apagado. La vista previa al lado muestra el cambio al instante, y tocar un área de la vista previa abre sus opciones. DESHACER revierte el último cambio, el ⓘ muestra más detalles y MÁS OPCIONES guarda las menos usadas. APARIENCIA es la cara del escenario."
     },
     "shot": "stage-set-visual",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES DO PALCO — APARÊNCIA",
      "en": "STAGE SETTINGS — LOOK",
      "es": "CONFIGURACIÓN DEL ESCENARIO — APARIENCIA"
     },
     "fields": [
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES DO PALCO — BFMIDI",
      "en": "STAGE SETTINGS — BFMIDI",
      "es": "CONFIGURACIÓN DEL ESCENARIO — BFMIDI"
     },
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES DO PALCO — ESPECIAL",
      "en": "STAGE SETTINGS — SPECIAL",
      "es": "CONFIGURACIÓN DEL ESCENARIO — ESPECIAL"
     },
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
     ]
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
     "mockTitle": {
      "pt": "IMAGEM DO PALCO E RECORTE",
      "en": "STAGE IMAGE AND CROP",
      "es": "IMAGEN DEL ESCENARIO Y RECORTE"
     },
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
        "pt": "<p>A Tela Estendida não aparece no editor aberto pela própria controladora. Nos aplicativos e no site ele está completo, com a galeria e as suas fotos.</p>",
        "en": "<p>Extended Screen does not appear in the editor opened from the controller itself. In the apps and on the website it is complete, with the gallery and your photos.</p>",
        "es": "<p>La Pantalla Extendida no aparece en el editor abierto desde la propia controladora. En las apps y en el sitio está completo, con la galería y tus fotos.</p>"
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES DO PALCO — AJUSTES",
      "en": "STAGE SETTINGS — SETTINGS",
      "es": "CONFIGURACIÓN DEL ESCENARIO — AJUSTES"
     },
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
     ]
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
     "mockTitle": {
      "pt": "PERFIS E VISUAIS PRONTOS",
      "en": "PROFILES AND READY-MADE LOOKS",
      "es": "PERFILES Y VISUALES LISTOS"
     },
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
     ]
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
     "mockTitle": {
      "pt": "PALCO BFMIDI — CELULAR DEITADO",
      "en": "BFMIDI STAGE — PHONE IN LANDSCAPE",
      "es": "ESCENARIO BFMIDI — CELULAR EN HORIZONTAL"
     },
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
        "pt": "<p>No aplicativo de Android o palco esconde as barras do sistema e trava a tela deitada; deslizar da borda mostra as barras por um instante.</p>",
        "en": "<p>In the Android app the stage hides the system bars and locks the screen in landscape; swiping in from the edge shows the bars for a moment.</p>",
        "es": "<p>En la app de Android el escenario oculta las barras del sistema y bloquea la pantalla en horizontal; deslizar desde el borde muestra las barras por un instante.</p>"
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
        "pt": "<p>Se o aparelho não deixa travar a orientação (iPhone, por exemplo) e você está segurando em pé, o palco é desenhado girado 90° — basta virar o aparelho. Os arrastos dos knobs acompanham.</p>",
        "en": "<p>If the device doesn't allow locking the orientation (an iPhone, for example) and you're holding it upright, the stage is drawn rotated 90° — just turn the device sideways. Knob drags follow along.</p>",
        "es": "<p>Si el aparato no permite bloquear la orientación (iPhone, por ejemplo) y lo sostienes en vertical, el escenario se dibuja girado 90° — solo gira el aparato. Los arrastres de los knobs se ajustan solos.</p>"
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
        "pt": "<p>Com <strong>Manter a tela acesa</strong> ligado (padrão), o aparelho não apaga a tela no meio da música.</p>",
        "en": "<p>With <strong>Keep the screen on</strong> enabled (default), the device won't turn off the screen in the middle of a song.</p>",
        "es": "<p>Con <strong>Mantener la pantalla encendida</strong> activado (predeterminado), el aparato no apaga la pantalla en medio de la canción.</p>"
       }
      }
     ]
    },
    {
     "id": "palco-setlist",
     "title": {
      "pt": "SETLIST: a música, as partes e as cifras",
      "en": "SETLIST: the song, its parts and chords",
      "es": "SETLIST: la canción, las partes y los acordes"
     },
     "purpose": {
      "pt": "A terceira tela da Tela Estendida: a música atual em letra grande, as partes dela em ordem (INTRO, VERSO, REFRÃO…) com o preset que cada uma chama, e as cifras ou as anotações da parte que está tocando.",
      "en": "The third Extended Screen screen: the current song in big letters, its parts in order (INTRO, VERSE, CHORUS…) with the preset each one calls, and the chords or notes of the part that is playing.",
      "es": "La tercera pantalla de la Pantalla Extendida: la canción actual en letras grandes, sus partes en orden (INTRO, ESTROFA, ESTRIBILLO…) con el preset que llama cada una, y los acordes o las notas de la parte que está sonando."
     },
     "howto": [
      {
       "pt": "No card PRINCIPAL, toque em <strong>SETLIST</strong> (ao lado da TELA ESTENDIDA). Com o palco já aberto, escolha <strong>SETLIST</strong> no seletor <strong>BFMIDI · ESPECIAL · SETLIST</strong> da barra de cima.",
       "en": "On the MAIN card, tap <strong>SETLIST</strong> (next to EXTENDED SCREEN). With the stage already open, choose <strong>SETLIST</strong> in the <strong>BFMIDI · SPECIAL · SETLIST</strong> selector on the top bar.",
       "es": "En la tarjeta PRINCIPAL, toca <strong>SETLIST</strong> (al lado de la PANTALLA EXTENDIDA). Con el escenario ya abierto, elige <strong>SETLIST</strong> en el selector <strong>BFMIDI · ESPECIAL · SETLIST</strong> de la barra superior."
      },
      {
       "pt": "Primeira vez? O palco mostra dois blocos grandes, <strong>SETLISTS</strong> e <strong>MINHAS MÚSICAS</strong>. Em MINHAS MÚSICAS, <strong>NOVA MÚSICA</strong> abre o assistente (próximo card), que cria o setlist <strong>Meu setlist</strong>. Se você já tem setlists, escolha um.",
       "en": "First time? The stage shows two big blocks, <strong>SETLISTS</strong> and <strong>MY SONGS</strong>. In MY SONGS, <strong>NEW SONG</strong> opens the step-by-step setup (next card), which creates the setlist <strong>My setlist</strong>. If you already have setlists, pick one.",
       "es": "¿Primera vez? El escenario muestra dos bloques grandes, <strong>SETLISTS</strong> y <strong>MIS CANCIONES</strong>. En MIS CANCIONES, <strong>NUEVA CANCIÓN</strong> abre el asistente (próxima tarjeta), que crea el setlist <strong>Mi setlist</strong>. Si ya tienes setlists, elige uno."
      },
      {
       "pt": "Toque numa parte para ver as cifras (ou as anotações) dela e chamar o preset, se ela tiver um. As setas do rodapé trocam de música <strong>sem</strong> chamar preset — pela tela você pode só estar olhando a próxima.",
       "en": "Tap a part to see its chords (or notes) and call its preset, if it has one. The footer arrows change songs <strong>without</strong> calling a preset — on screen you may just be looking at the next one.",
       "es": "Toca una parte para ver sus acordes (o notas) y llamar su preset, si tiene uno. Las flechas del pie cambian de canción <strong>sin</strong> llamar preset — en la pantalla puede que solo estés mirando la próxima."
      },
      {
       "pt": "<strong>EDITAR</strong>, no cabeçalho, abre a ficha desta música no editor, ao lado do palco.",
       "en": "<strong>EDIT</strong>, in the header, opens this song’s page in the editor, beside the stage.",
       "es": "<strong>EDITAR</strong>, en la cabecera, abre la ficha de esta canción en el editor, al lado del escenario."
      }
     ],
     "shot": "stage-sl",
     "mockTitle": {
      "pt": "SETLIST — A TELA DO PALCO",
      "en": "SETLIST — THE STAGE SCREEN",
      "es": "SETLIST — LA PANTALLA DEL ESCENARIO"
     },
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
        "pt": "<p>Na primeira música aberta no palco, três dicas curtas aparecem uma de cada vez (<strong>PULAR</strong> fecha). Elas não voltam sozinhas: estão em <strong>AJUDA</strong>, no menu ⋯ do editor, junto com os comandos do pé.</p>",
        "en": "<p>On the first song opened on stage, three short tips show up one at a time (<strong>SKIP</strong> closes them). They don’t come back on their own: they are in <strong>HELP</strong>, in the editor’s ⋯ menu, together with the foot commands.</p>",
        "es": "<p>En la primera canción abierta en el escenario, tres consejos cortos aparecen uno a la vez (<strong>SALTAR</strong> los cierra). No vuelven solos: están en <strong>AYUDA</strong>, en el menú ⋯ del editor, junto con los comandos del pie.</p>"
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
     ]
    },
    {
     "id": "palco-setlist-assistente",
     "title": {
      "pt": "Criar uma música (passo a passo)",
      "en": "Creating a song (step by step)",
      "es": "Crear una canción (paso a paso)"
     },
     "purpose": {
      "pt": "Toda música nova nasce num assistente de poucos passos — o nome, o que aparece no palco, o tom, as partes, o preset de cada uma e o disparo do VS — e leva cerca de um minuto. Só o nome é obrigatório.",
      "en": "Every new song starts in a short step-by-step setup — the name, what shows on stage, the key, the parts, the preset of each one and the backing-track trigger — and it takes about a minute. Only the name is required.",
      "es": "Toda canción nueva nace en un asistente de pocos pasos — el nombre, lo que aparece en el escenario, el tono, las partes, el preset de cada una y el disparo del VS — y lleva cerca de un minuto. Solo el nombre es obligatorio."
     },
     "howto": [
      {
       "pt": "Abra pelo palco (<strong>CRIAR MÚSICA</strong>, num setlist vazio) ou pelo editor: <strong>+ ADICIONAR MÚSICA</strong> dentro de um setlist, ou o bloco <strong>NOVA MÚSICA</strong> em MINHAS MÚSICAS.",
       "en": "Open it from the stage (<strong>CREATE SONG</strong>, in an empty setlist) or from the editor: <strong>+ ADD SONG</strong> inside a setlist, or the <strong>NEW SONG</strong> block in MY SONGS.",
       "es": "Ábrelo desde el escenario (<strong>CREAR CANCIÓN</strong>, en un setlist vacío) o desde el editor: <strong>+ AGREGAR CANCIÓN</strong> dentro de un setlist, o el bloque <strong>NUEVA CANCIÓN</strong> en MIS CANCIONES."
      },
      {
       "pt": "Dê o nome e escolha o que aparece no palco: <strong>CIFRAS</strong> (os acordes em quadros grandes) ou <strong>NOTAS PESSOAIS</strong> (texto livre). Dá para trocar depois; as duas coisas ficam guardadas.",
       "en": "Give it a name and choose what shows on stage: <strong>CHORDS</strong> (the chords in big boxes) or <strong>PERSONAL NOTES</strong> (free text). You can change it later; both are kept.",
       "es": "Dale un nombre y elige lo que aparece en el escenario: <strong>ACORDES</strong> (los acordes en cuadros grandes) o <strong>NOTAS PERSONALES</strong> (texto libre). Se puede cambiar después; las dos cosas quedan guardadas."
      },
      {
       "pt": "Com cifras, escolha o tom — ou <strong>NÃO SEI · PULAR</strong>. Com o tom, os acordes da música aparecem primeiro na hora de montar.",
       "en": "With chords, choose the key — or <strong>DON’T KNOW · SKIP</strong>. With the key, the song’s chords come first when you build it.",
       "es": "Con acordes, elige el tono — o <strong>NO SÉ · SALTAR</strong>. Con el tono, los acordes de la canción aparecen primero al armarla."
      },
      {
       "pt": "As partes já vêm montadas pelo <strong>MODELO</strong>. Tire (×), acrescente (+ VERSO, + REFRÃO…) ou arraste pela alça para mudar a ordem.",
       "en": "The parts come already set up by the <strong>TEMPLATE</strong>. Remove (×), add (+ VERSE, + CHORUS…) or drag by the handle to change the order.",
       "es": "Las partes ya vienen armadas por el <strong>MODELO</strong>. Quita (×), agrega (+ ESTROFA, + ESTRIBILLO…) o arrastra por la manija para cambiar el orden."
      },
      {
       "pt": "Depois, parte por parte: o <strong>PRESET DA BFMIDI</strong> (o preset que a controladora chama quando a parte começa: toque em <strong>ESCOLHER PRESET</strong>; é opcional) e os acordes, tocando nos blocos. Partes repetidas (dois refrões) se preenchem uma vez só.",
       "en": "Then, part by part: the <strong>BFMIDI PRESET</strong> (the preset the controller calls when the part starts: tap <strong>CHOOSE PRESET</strong>; it is optional) and the chords, by tapping the blocks. Repeated parts (two choruses) are filled in only once.",
       "es": "Después, parte por parte: el <strong>PRESET DE LA BFMIDI</strong> (el preset que llama la controladora cuando empieza la parte: toca <strong>ELEGIR PRESET</strong>; es opcional) y los acordes, tocando los bloques. Las partes repetidas (dos estribillos) se llenan una sola vez."
      },
      {
       "pt": "O último passo é o <strong>DISPARO EXTERNO</strong>: se a música toca com VS ou playback, toque em <strong>SIM, DISPARAR</strong> e escolha a mensagem (<strong>PC</strong> ou <strong>CC</strong>), o canal e a saída (<strong>BLUETOOTH</strong> do host ou <strong>TODAS AS SAÍDAS</strong>). Em cada parte, o quadrado liga ou desliga o disparo e os botões − + mudam o número; <strong>NUMERAR EM ORDEM</strong> numera as partes seguidas. Sem VS, toque em <strong>NÃO</strong>.",
       "en": "The last step is the <strong>EXTERNAL TRIGGER</strong>: if the song plays with backing tracks (VS), tap <strong>YES, TRIGGER</strong> and choose the message (<strong>PC</strong> or <strong>CC</strong>), the channel and the output (host <strong>BLUETOOTH</strong> or <strong>ALL OUTPUTS</strong>). On each part, the box turns the trigger on or off and the − + buttons change the number; <strong>NUMBER IN ORDER</strong> numbers the parts one after another. Without backing tracks, tap <strong>NO</strong>.",
       "es": "El último paso es el <strong>DISPARO EXTERNO</strong>: si la canción suena con VS o playback, toca <strong>SÍ, DISPARAR</strong> y elige el mensaje (<strong>PC</strong> o <strong>CC</strong>), el canal y la salida (<strong>BLUETOOTH</strong> del host o <strong>TODAS LAS SALIDAS</strong>). En cada parte, el cuadro activa o desactiva el disparo y los botones − + cambian el número; <strong>NUMERAR EN ORDEN</strong> numera las partes seguidas. Sin VS, toca <strong>NO</strong>."
      },
      {
       "pt": "No fim, confira em qual setlist ela entrou (<strong>TROCAR</strong> muda) e escolha <strong>VER NO PALCO</strong>, <strong>CRIAR OUTRA MÚSICA</strong> ou <strong>AJUSTAR DETALHES</strong>.",
       "en": "At the end, check which setlist it went into (<strong>CHANGE</strong> moves it) and choose <strong>SEE ON STAGE</strong>, <strong>CREATE ANOTHER SONG</strong> or <strong>ADJUST DETAILS</strong>.",
       "es": "Al final, revisa en qué setlist entró (<strong>CAMBIAR</strong> lo mueve) y elige <strong>VER EN EL ESCENARIO</strong>, <strong>CREAR OTRA CANCIÓN</strong> o <strong>AJUSTAR DETALLES</strong>."
      }
     ],
     "shot": "stage-sl-wizard",
     "mockTitle": {
      "pt": "SETLIST — NOVA MÚSICA",
      "en": "SETLIST — NEW SONG",
      "es": "SETLIST — NUEVA CANCIÓN"
     },
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-wz-prog",
       "label": {
        "pt": "passos",
        "en": "steps",
        "es": "pasos"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-wz-rows",
       "label": {
        "pt": "as partes",
        "en": "the parts",
        "es": "las partes"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-adds",
       "label": {
        "pt": "acrescentar parte",
        "en": "add a part",
        "es": "agregar parte"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-wz-model",
       "label": {
        "pt": "modelo",
        "en": "template",
        "es": "modelo"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-wz-next",
       "label": {
        "pt": "próximo passo",
        "en": "next step",
        "es": "próximo paso"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Modelos",
        "en": "Templates",
        "es": "Modelos"
       },
       "type": {
        "pt": "4 opções",
        "en": "4 options",
        "es": "4 opciones"
       },
       "desc": {
        "pt": "<p><strong>COM PRÉ-REFRÃO</strong> (intro, verso, pré-refrão, refrão, final) é o que vem marcado; nas placas de 4 footswitches, <strong>SIMPLES</strong> (intro, verso, refrão, final). <strong>COM SOLO E PONTE</strong> tem 8 partes e <strong>EM BRANCO</strong> começa do zero. Trocar de modelo depois de preencher alguma parte pergunta antes de tirá-la.</p>",
        "en": "<p><strong>WITH PRE-CHORUS</strong> (intro, verse, pre-chorus, chorus, outro) comes selected; on 4-footswitch boards, <strong>SIMPLE</strong> (intro, verse, chorus, outro). <strong>WITH SOLO AND BRIDGE</strong> has 8 parts and <strong>BLANK</strong> starts from scratch. Switching templates after filling in a part asks before removing it.</p>",
        "es": "<p><strong>CON PRE-ESTRIBILLO</strong> (intro, estrofa, pre-estribillo, estribillo, final) viene marcado; en las placas de 4 footswitches, <strong>SIMPLE</strong> (intro, estrofa, estribillo, final). <strong>CON SOLO Y PUENTE</strong> tiene 8 partes y <strong>EN BLANCO</strong> empieza de cero. Cambiar de modelo después de llenar alguna parte pregunta antes de quitarla.</p>"
       }
      },
      {
       "name": {
        "pt": "Parar no meio",
        "en": "Stopping halfway",
        "es": "Parar a la mitad"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>A música passa a existir no primeiro <strong>PRÓXIMO</strong>. Fechar o assistente depois disso guarda o que já foi feito, e o resto se acerta na ficha da música (EDITAR). Sem nenhum setlist, a primeira música cria o <strong>Meu setlist</strong>.</p>",
        "en": "<p>The song exists from the first <strong>NEXT</strong>. Closing the setup after that keeps what was done, and the rest is finished on the song page (EDIT). With no setlist yet, the first song creates <strong>My setlist</strong>.</p>",
        "es": "<p>La canción existe desde el primer <strong>SIGUIENTE</strong>. Cerrar el asistente después de eso guarda lo que ya se hizo, y el resto se termina en la ficha de la canción (EDITAR). Sin ningún setlist, la primera canción crea <strong>Mi setlist</strong>.</p>"
       }
      }
     ]
    },
    {
     "id": "palco-setlist-ficha",
     "title": {
      "pt": "A ficha da música",
      "en": "The song page",
      "es": "La ficha de la canción"
     },
     "purpose": {
      "pt": "Onde se mexe numa música pronta: o nome, o que aparece no palco e as partes, cada uma num bloco com os acordes e o preset.",
      "en": "Where you change a finished song: the name, what shows on stage and the parts, each one in a block with its chords and preset.",
      "es": "Donde se cambia una canción lista: el nombre, lo que aparece en el escenario y las partes, cada una en un bloque con sus acordes y su preset."
     },
     "howto": [
      {
       "pt": "No palco, toque em <strong>EDITAR</strong> no cabeçalho da música. No editor, toque na música (num setlist ou em MINHAS MÚSICAS).",
       "en": "On stage, tap <strong>EDIT</strong> in the song header. In the editor, tap the song (in a setlist or in MY SONGS).",
       "es": "En el escenario, toca <strong>EDITAR</strong> en la cabecera de la canción. En el editor, toca la canción (en un setlist o en MIS CANCIONES)."
      },
      {
       "pt": "Toque no nome para renomear. Em <strong>NO PALCO</strong>, CIFRAS ou NOTAS PESSOAIS vale para a música inteira — nada se apaga ao trocar.",
       "en": "Tap the name to rename it. Under <strong>ON STAGE</strong>, CHORDS or PERSONAL NOTES applies to the whole song — nothing is erased when you switch.",
       "es": "Toca el nombre para cambiarlo. En <strong>EN EL ESCENARIO</strong>, ACORDES o NOTAS PERSONALES vale para toda la canción — nada se borra al cambiar."
      },
      {
       "pt": "Toque num bloco para abrir a parte (próximo card). <strong>+ PARTE</strong> acrescenta uma; <strong>ORGANIZAR</strong> mostra as alças para mudar a ordem e o × para tirar.",
       "en": "Tap a block to open the part (next card). <strong>+ PART</strong> adds one; <strong>ARRANGE</strong> shows the handles to change the order and the × to remove.",
       "es": "Toca un bloque para abrir la parte (próxima tarjeta). <strong>+ PARTE</strong> agrega una; <strong>ORGANIZAR</strong> muestra las manijas para cambiar el orden y la × para quitar."
      },
      {
       "pt": "<strong>DETALHES</strong> guarda o resto: artista, tom (com o TRANSPOR da música inteira), BPM, tags e as notas da música.",
       "en": "<strong>DETAILS</strong> holds the rest: artist, key (with the whole-song TRANSPOSE), BPM, tags and the song notes.",
       "es": "<strong>DETALLES</strong> guarda el resto: artista, tono (con el TRANSPONER de toda la canción), BPM, etiquetas y las notas de la canción."
      }
     ],
     "shot": "stage-sl-editor",
     "mockTitle": {
      "pt": "SETLIST — A FICHA DA MÚSICA",
      "en": "SETLIST — THE SONG PAGE",
      "es": "SETLIST — LA FICHA DE LA CANCIÓN"
     },
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-sh-ttl",
       "label": {
        "pt": "nome da música",
        "en": "song name",
        "es": "nombre de la canción"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-sh-mode .bf-sl-seg",
       "label": {
        "pt": "no palco: cifras ou notas",
        "en": "on stage: chords or notes",
        "es": "en el escenario: acordes o notas"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-blk-main",
       "label": {
        "pt": "uma parte (toque para abrir)",
        "en": "a part (tap to open)",
        "es": "una parte (toca para abrir)"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-blk-pre",
       "label": {
        "pt": "preset da parte",
        "en": "part preset",
        "es": "preset de la parte"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-sh-sub .bf-sl-btn",
       "label": {
        "pt": "organizar",
        "en": "arrange",
        "es": "organizar"
       }
      },
      {
       "n": 6,
       "sel": ".bf-sl-sh-addbtn",
       "label": {
        "pt": "+ parte",
        "en": "+ part",
        "es": "+ parte"
       }
      },
      {
       "n": 7,
       "sel": ".bf-sl-disc",
       "label": {
        "pt": "detalhes",
        "en": "details",
        "es": "detalles"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "O número da parte",
        "en": "The part number",
        "es": "El número de la parte"
       },
       "type": {
        "pt": "ordem",
        "en": "order",
        "es": "orden"
       },
       "desc": {
        "pt": "<p>É a posição da parte na música (1, 2, 3…), e é por ele que os comandos <strong>PARTE N</strong> e <strong>CHAMAR PARTE</strong> funcionam. Mudou a ordem, os números seguem a ordem nova. Partes repetidas ganham número na tela (REFRÃO 1, REFRÃO 2). Até 32 partes por música.</p>",
        "en": "<p>It’s the part’s position in the song (1, 2, 3…), and it’s what the <strong>PART N</strong> and <strong>CALL PART</strong> commands use. Change the order and the numbers follow the new order. Repeated parts get a number on screen (CHORUS 1, CHORUS 2). Up to 32 parts per song.</p>",
        "es": "<p>Es la posición de la parte en la canción (1, 2, 3…), y es por él que funcionan los comandos <strong>PARTE N</strong> y <strong>LLAMAR PARTE</strong>. Si cambias el orden, los números siguen el orden nuevo. Las partes repetidas ganan número en la pantalla (ESTRIBILLO 1, ESTRIBILLO 2). Hasta 32 partes por canción.</p>"
       }
      },
      {
       "name": {
        "pt": "Ícone antes do preset",
        "en": "Icon before the preset",
        "es": "Ícono antes del preset"
       },
       "type": {
        "pt": "MIDI extra",
        "en": "extra MIDI",
        "es": "MIDI extra"
       },
       "desc": {
        "pt": "<p>Aparece na parte que também manda mensagens MIDI para outro aparelho (<strong>MANDAR TAMBÉM</strong>, no próximo card).</p>",
        "en": "<p>It shows on a part that also sends MIDI messages to another device (<strong>ALSO SEND</strong>, in the next card).</p>",
        "es": "<p>Aparece en la parte que también envía mensajes MIDI a otro aparato (<strong>ENVIAR TAMBIÉN</strong>, en la próxima tarjeta).</p>"
       }
      },
      {
       "name": {
        "pt": "Música com cifras e notas",
        "en": "A song with chords and notes",
        "es": "Canción con acordes y notas"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Se cada parte estiver de um jeito, NO PALCO fica sem nada marcado e avisa: escolha um lado para deixar a música toda igual (nada se apaga), ou mude parte por parte em MAIS OPÇÕES.</p>",
        "en": "<p>If the parts are set differently, ON STAGE shows nothing selected and says so: pick one side to make the whole song the same (nothing is erased), or change part by part under MORE OPTIONS.</p>",
        "es": "<p>Si cada parte está de una forma, EN EL ESCENARIO queda sin nada marcado y lo avisa: elige un lado para dejar toda la canción igual (nada se borra), o cambia parte por parte en MÁS OPCIONES.</p>"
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
        "pt": "<p><strong>EXPORTAR MÚSICA</strong> (um arquivo só com ela), <strong>DUPLICAR</strong> e <strong>APAGAR MÚSICA</strong>. Apagar avisa em quais setlists ela está, e o DESFAZER (a seta curva) do cabeçalho traz de volta.</p>",
        "en": "<p><strong>EXPORT SONG</strong> (a file with just this song), <strong>DUPLICATE</strong> and <strong>DELETE SONG</strong>. Deleting tells you which setlists it is in, and the header’s UNDO (the curved arrow) brings it back.</p>",
        "es": "<p><strong>EXPORTAR CANCIÓN</strong> (un archivo solo con ella), <strong>DUPLICAR</strong> y <strong>BORRAR CANCIÓN</strong>. Borrar avisa en qué setlists está, y el DESHACER (la flecha curva) de la cabecera la trae de vuelta.</p>"
       }
      }
     ]
    },
    {
     "id": "palco-setlist-parte",
     "title": {
      "pt": "A tela da parte: preset e acordes",
      "en": "The part screen: preset and chords",
      "es": "La pantalla de la parte: preset y acordes"
     },
     "purpose": {
      "pt": "Uma parte por vez: o preset que ela chama e os acordes que aparecem no palco, montados com toques — sem digitar.",
      "en": "One part at a time: the preset it calls and the chords that show on stage, built with taps — no typing.",
      "es": "Una parte a la vez: el preset que llama y los acordes que aparecen en el escenario, armados con toques — sin escribir."
     },
     "howto": [
      {
       "pt": "Na ficha, toque num bloco. No topo, uma faixa mostra todas as partes da música em ordem, com a que você está editando acesa e o preset de cada uma; toque em outra para ir direto a ela. As setas ‹ › ao lado do nome passam para a anterior e a próxima.",
       "en": "On the song page, tap a block. At the top, a strip shows every part of the song in order, with the one you are editing lit and each one's preset; tap another to jump straight to it. The ‹ › arrows next to the name move to the previous and the next part.",
       "es": "En la ficha, toca un bloque. Arriba, una franja muestra todas las partes de la canción en orden, con la que estás editando encendida y el preset de cada una; toca otra para ir directo a ella. Las flechas ‹ › al lado del nombre pasan a la anterior y a la siguiente."
      },
      {
       "pt": "A tela tem três cards numerados. <strong>1 · Som</strong> é o preset da controladora que a parte chama: nasce em <strong>SEM TROCA</strong> (o som continua o que estava) e toque em ESCOLHER para apontar um preset — o card ganha um ✓ e mostra A2 · CRUNCH · TROCAR.",
       "en": "The screen has three numbered cards. <strong>1 · Sound</strong> is the controller preset the part calls: it starts as <strong>NO CHANGE</strong> (the sound stays as it was); tap CHOOSE to point to a preset — the card gets a ✓ and shows A2 · CRUNCH · CHANGE.",
       "es": "La pantalla tiene tres tarjetas numeradas. <strong>1 · Sonido</strong> es el preset de la controladora que llama la parte: nace en <strong>SIN CAMBIO</strong> (el sonido sigue como estaba); toca ELEGIR para apuntar a un preset — la tarjeta gana un ✓ y muestra A2 · CRUNCH · CAMBIAR."
      },
      {
       "pt": "<strong>2 · Letra</strong> guarda uma linha da letra que marca onde a parte começa. No palco ela aparece grande, numa faixa clara em cima dos acordes — é a sua deixa. Opcional.",
       "en": "<strong>2 · Lyrics</strong> holds one line of the lyrics marking where the part starts. On stage it shows big, on a light band above the chords — your cue. Optional.",
       "es": "<strong>2 · Letra</strong> guarda una línea de la letra que marca dónde empieza la parte. En el escenario aparece grande, en una franja clara sobre los acordes — es tu entrada. Opcional."
      },
      {
       "pt": "<strong>3 · Acordes</strong>: toque nos acordes de <strong>Toque para acrescentar</strong> (os do tom da música) para pôr no fim da lista. Para trocar, mover ou tirar um acorde, toque nele em <strong>Seus acordes</strong>. O ⌫ apaga o último.",
       "en": "<strong>3 · Chords</strong>: tap the chords under <strong>Tap to add</strong> (the ones in the song’s key) to put them at the end of the list. To replace, move or remove a chord, tap it under <strong>Your chords</strong>. ⌫ deletes the last one.",
       "es": "<strong>3 · Acordes</strong>: toca los acordes de <strong>Toca para agregar</strong> (los del tono de la canción) para ponerlos al final de la lista. Para cambiar, mover o quitar un acorde, tócalo en <strong>Tus acordes</strong>. El ⌫ borra el último."
      },
      {
       "pt": "<strong>Mais acordes</strong> traz os tipos (m, 7, 7M, sus4…), as 12 notas e um campo para digitar qualquer cifra — com baixo (D/F#), N.C. ou %.",
       "en": "<strong>More chords</strong> has the types (m, 7, 7M, sus4…), the 12 notes and a field to type any chord — with a bass note (D/F#), N.C. or %.",
       "es": "<strong>Más acordes</strong> trae los tipos (m, 7, 7M, sus4…), las 12 notas y un campo para escribir cualquier acorde — con bajo (D/F#), N.C. o %."
      }
     ],
     "shot": "stage-sl-parte",
     "mockTitle": {
      "pt": "SETLIST — A TELA DA PARTE",
      "en": "SETLIST — THE PART SCREEN",
      "es": "SETLIST — LA PANTALLA DE LA PARTE"
     },
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-pnav",
       "label": {
        "pt": "a parte e as setas",
        "en": "the part and the arrows",
        "es": "la parte y las flechas"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-qans",
       "label": {
        "pt": "card Som (SEM TROCA ou o preset)",
        "en": "Sound card (NO CHANGE or the preset)",
        "es": "tarjeta Sonido (SIN CAMBIO o el preset)"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-pad-stage",
       "label": {
        "pt": "os acordes no palco",
        "en": "the chords on stage",
        "es": "los acordes en el escenario"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-pad-bksp",
       "label": {
        "pt": "apagar o último",
        "en": "delete the last one",
        "es": "borrar el último"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-pad-keys",
       "label": {
        "pt": "acordes do tom",
        "en": "chords in the key",
        "es": "acordes del tono"
       }
      },
      {
       "n": 6,
       "sel": ".bf-sl-pad-more",
       "label": {
        "pt": "outros acordes",
        "en": "other chords",
        "es": "otros acordes"
       }
      },
      {
       "n": 7,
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
        "pt": "FOLHA (letra e cifra em linhas)",
        "en": "SHEET (lyrics and chords in lines)",
        "es": "HOJA (letra y acordes en líneas)"
       },
       "type": {
        "pt": "texto",
        "en": "text",
        "es": "texto"
       },
       "desc": {
        "pt": "<p>Em <strong>MAIS OPÇÕES › Esta parte mostra</strong> (ou na ficha, em NO PALCO, para a música toda) escolha <strong>FOLHA</strong>. O card 3 vira um campo de texto de largura fixa: escreva ou cole a parte em linhas, com a linha de acordes em cima da linha da letra, como numa folha de cifra. Pode colar direto de um site de cifra: os caracteres invisíveis que vêm junto são tirados. No palco a letra sai grande e cada acorde vira uma etiqueta em cima da sílaba onde ele cai (a primeira da tela, cheia); só as linhas de acordes acompanham a troca de tom. Uma linha só com <strong>---</strong> começa outra tela.</p><p>Quem vinha de CIFRAS já encontra os acordes da parte no começo da folha; os quadros de cifras continuam guardados.</p>",
        "en": "<p>Under <strong>MORE OPTIONS › This part shows</strong> (or on the song page, under ON STAGE, for the whole song) choose <strong>SHEET</strong>. Card 3 becomes a fixed-width text field: type or paste the part in lines, with the chord line above the lyric line, like a chord sheet. You can paste straight from a chord website: the invisible characters that come along are removed. On stage the lyrics are large and each chord becomes a tag above the syllable it falls on (the first one on the screen, filled); only the chord lines follow the key change. A line with only <strong>---</strong> starts another screen.</p><p>Coming from CHORDS, the part’s chords are already at the top of the sheet; the chord boxes stay saved.</p>",
        "es": "<p>En <strong>MÁS OPCIONES › Esta parte muestra</strong> (o en la ficha, en EN EL ESCENARIO, para toda la canción) elige <strong>HOJA</strong>. La tarjeta 3 pasa a ser un campo de texto de ancho fijo: escribe o pega la parte en líneas, con la línea de acordes sobre la línea de la letra, como una hoja de acordes. Puedes pegar directo desde un sitio de acordes: los caracteres invisibles que vienen junto se quitan. En el escenario la letra sale grande y cada acorde se vuelve una etiqueta sobre la sílaba donde cae (la primera de la pantalla, llena); solo las líneas de acordes siguen el cambio de tono. Una línea solo con <strong>---</strong> empieza otra pantalla.</p><p>Si venías de ACORDES, los acordes de la parte ya están al principio de la hoja; los cuadros de acordes siguen guardados.</p>"
       }
      },
      {
       "name": {
        "pt": "EDITAR NA TELA (estúdio da folha)",
        "en": "EDIT ON SCREEN (sheet studio)",
        "es": "EDITAR EN PANTALLA (estudio de la hoja)"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>No card da folha, <strong>EDITAR NA TELA</strong> abre o estúdio: em cima, a prévia da folha do jeito que vai sair no palco, no <strong>CELULAR</strong> ou no <strong>TABLET</strong> (botão <strong>VER</strong>, que também escolhe o layout da tela e as linhas de apoio); embaixo, as folhas do bloco, numeradas como as telas do palco. Cada linha tem um ícone à esquerda: a nota musical é linha de <strong>cifra</strong>, as linhas de texto são <strong>letra</strong> (toque no ícone para trocar). Toque numa linha para mover, dividir ou apagar; <strong>+ CIFRA E LETRA</strong> acrescenta um par, <strong>NOVA FOLHA</strong> começa outra tela e o menu ⋯ de cada folha a move ou apaga. A prévia avisa quanto ainda cabe na folha. A faixa de cima troca de bloco, e <strong>Próximo bloco</strong>, no fim da lista, passa para o seguinte. Quem prefere escrever usa <strong>TEXTO</strong>.</p><p><strong>Cifras NA GRADE</strong> prende cada acorde a uma casa acima da letra e deixa a letra num tamanho fixo por bloco (3 pares de cifra e letra por tela no tamanho M). No celular deitado, quando a parte do palco é uma folha na grade, a tela do setlist usa sozinha o layout LETRA E CIFRA, para a letra ficar legível.</p>",
        "en": "<p>On the sheet card, <strong>EDIT ON SCREEN</strong> opens the studio: at the top, a preview of the sheet as it will look on stage, on a <strong>PHONE</strong> or a <strong>TABLET</strong> (the <strong>VIEW</strong> button, which also picks the screen layout and the guide lines); below, the sheets of the block, numbered like the stage screens. Each line has an icon on the left: the music note is a <strong>chord</strong> line, the text lines are <strong>lyrics</strong> (tap the icon to switch). Tap a line to move, split or delete it; <strong>+ CHORDS AND LYRICS</strong> adds a pair, <strong>NEW SHEET</strong> starts another screen and each sheet's ⋯ menu moves or deletes it. The preview tells how much still fits on the sheet. The strip at the top switches blocks, and <strong>Next block</strong>, at the end of the list, goes to the next one. If you prefer typing, use <strong>TEXT</strong>.</p><p><strong>Chords ON THE GRID</strong> pins each chord to a slot above the lyrics and keeps the lyrics at a fixed size per block (3 chord and lyric pairs per screen at size M). On a phone held sideways, when the stage part is a sheet on the grid, the setlist screen switches by itself to the LYRICS AND CHORDS layout so the lyrics stay readable.</p>",
        "es": "<p>En la tarjeta de la hoja, <strong>EDITAR EN PANTALLA</strong> abre el estudio: arriba, la vista previa de la hoja tal como saldrá en el escenario, en el <strong>MÓVIL</strong> o la <strong>TABLET</strong> (botón <strong>VER</strong>, que también elige el diseño de la pantalla y las líneas de apoyo); abajo, las hojas del bloque, numeradas como las pantallas del escenario. Cada línea tiene un ícono a la izquierda: la nota musical es línea de <strong>acordes</strong>, las líneas de texto son <strong>letra</strong> (toca el ícono para cambiar). Toca una línea para moverla, dividirla o borrarla; <strong>+ ACORDES Y LETRA</strong> agrega un par, <strong>NUEVA HOJA</strong> empieza otra pantalla y el menú ⋯ de cada hoja la mueve o la borra. La vista previa avisa cuánto cabe todavía en la hoja. La franja de arriba cambia de bloque, y <strong>Siguiente bloque</strong>, al final de la lista, pasa al siguiente. Si prefieres escribir, usa <strong>TEXTO</strong>.</p><p><strong>Acordes EN LA CUADRÍCULA</strong> fija cada acorde a una casilla sobre la letra y deja la letra con un tamaño fijo por bloque (3 pares de acorde y letra por pantalla en el tamaño M). En el celular acostado, cuando la parte del escenario es una hoja en la cuadrícula, la pantalla del setlist usa sola el diseño LETRA Y ACORDES, para que la letra se lea.</p>"
       }
      },
      {
       "name": {
        "pt": "Linhas por tela",
        "en": "Lines per screen",
        "es": "Líneas por pantalla"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p>Quantas linhas da folha aparecem de cada vez no palco: 2, 3, 4, 6, 8, 10, 12 ou 16. A letra enche a altura da área, então <strong>menos linhas = letra maior e mais telas</strong>. Um refrão de 12 linhas com 4 por tela vira 3 telas, iguais em qualquer aparelho. O editor mostra quantas telas a parte tem. <strong>AUTO</strong> usa o número das configurações do palco (SETLIST › Linhas por tela).</p><p>A linha de acordes nunca se separa da linha de letra logo abaixo, e a letra encolhe sozinha se uma linha for comprida demais para a largura.</p>",
        "en": "<p>How many lines of the sheet show at a time on stage: 2, 3, 4, 6, 8, 10, 12 or 16. The text fills the height of the area, so <strong>fewer lines = bigger text and more screens</strong>. A 12-line chorus at 4 per screen becomes 3 screens, the same on every device. The editor shows how many screens the part has. <strong>AUTO</strong> uses the number from the stage settings (SETLIST › Lines per screen).</p><p>A chord line is never separated from the lyric line right below it, and the text shrinks by itself if a line is too long for the width.</p>",
        "es": "<p>Cuántas líneas de la hoja aparecen cada vez en el escenario: 2, 3, 4, 6, 8, 10, 12 o 16. La letra llena la altura del área, así que <strong>menos líneas = letra más grande y más pantallas</strong>. Un estribillo de 12 líneas con 4 por pantalla son 3 pantallas, iguales en cualquier aparato. El editor muestra cuántas pantallas tiene la parte. <strong>AUTO</strong> usa el número de los ajustes del escenario (SETLIST › Líneas por pantalla).</p><p>La línea de acordes nunca se separa de la línea de letra de abajo, y la letra se reduce sola si una línea es demasiado larga.</p>"
       }
      },
      {
       "name": {
        "pt": "Acordes por tela",
        "en": "Chords per screen",
        "es": "Acordes por pantalla"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p>Numa parte em CIFRAS, em MAIS OPÇÕES: 4, 8, 12, 16 ou 24 quadros por tela (AUTO = até 24). Menos acordes = quadros maiores e mais telas para passar. Parte com mais acordes do que cabe numa tela não rola mais: vira telas.</p>",
        "en": "<p>On a part set to CHORDS, under MORE OPTIONS: 4, 8, 12, 16 or 24 boxes per screen (AUTO = up to 24). Fewer chords = bigger boxes and more screens to turn. A part with more chords than fit on a screen no longer scrolls: it becomes screens.</p>",
        "es": "<p>En una parte en ACORDES, en MÁS OPCIONES: 4, 8, 12, 16 o 24 cuadros por pantalla (AUTO = hasta 24). Menos acordes = cuadros más grandes y más pantallas. Una parte con más acordes de los que caben ya no se desplaza: se divide en pantallas.</p>"
       }
      },
      {
       "name": {
        "pt": "Notas pessoais",
        "en": "Personal notes",
        "es": "Notas personales"
       },
       "type": {
        "pt": "texto",
        "en": "text",
        "es": "texto"
       },
       "desc": {
        "pt": "<p>Numa parte em NOTAS PESSOAIS, o teclado de acordes dá lugar a um campo de texto livre: letra, lembrete, entrada.</p>",
        "en": "<p>On a part set to PERSONAL NOTES, the chord keyboard gives way to a free-text field: lyrics, a reminder, a cue.</p>",
        "es": "<p>En una parte en NOTAS PERSONALES, el teclado de acordes da lugar a un campo de texto libre: letra, recordatorio, entrada.</p>"
       }
      },
      {
       "name": {
        "pt": "MAIS OPÇÕES",
        "en": "MORE OPTIONS",
        "es": "MÁS OPCIONES"
       },
       "type": {
        "pt": "a parte",
        "en": "the part",
        "es": "la parte"
       },
       "desc": {
        "pt": "<p>O tipo da parte, o nome na tela (em branco, vale o automático), as repetições (o ×2 aparece no palco), a cor, o que esta parte mostra (cifras ou notas, só nela), <strong>TRANSPOR</strong> estas cifras (−½ +½), <strong>MANDAR TAMBÉM</strong>, <strong>DUPLICAR</strong> e <strong>APAGAR PARTE</strong>. A música inteira se transpõe na ficha, em DETALHES.</p>",
        "en": "<p>The part type, the name on screen (left blank, the automatic one is used), the repeats (the ×2 shows on stage), the color, what this part shows (chords or notes, only for it), <strong>TRANSPOSE</strong> these chords (−½ +½), <strong>ALSO SEND</strong>, <strong>DUPLICATE</strong> and <strong>DELETE PART</strong>. The whole song is transposed on the song page, under DETAILS.</p>",
        "es": "<p>El tipo de la parte, el nombre en la pantalla (en blanco, vale el automático), las repeticiones (el ×2 aparece en el escenario), el color, lo que muestra esta parte (acordes o notas, solo en ella), <strong>TRANSPONER</strong> estos acordes (−½ +½), <strong>ENVIAR TAMBIÉN</strong>, <strong>DUPLICAR</strong> y <strong>BORRAR PARTE</strong>. Toda la canción se transpone en la ficha, en DETALLES.</p>"
       }
      },
      {
       "name": {
        "pt": "MANDAR TAMBÉM",
        "en": "ALSO SEND",
        "es": "ENVIAR TAMBIÉN"
       },
       "type": {
        "pt": "PC / CC",
        "en": "PC / CC",
        "es": "PC / CC"
       },
       "desc": {
        "pt": "<p>Até <strong>3 mensagens PC ou CC</strong> que a controladora manda junto com a parte — para um VS/playback, a luz ou outro aparelho. Saem toda vez que a parte é chamada. Cada uma escolhe a saída: <strong>BLUETOOTH DO HOST</strong> (nas placas com USB host) ou <strong>TODAS AS SAÍDAS</strong>.</p>",
        "en": "<p>Up to <strong>3 PC or CC messages</strong> the controller sends along with the part — for a backing track/VS, lights or another device. They go out every time the part is called. Each one picks the output: <strong>HOST BLUETOOTH</strong> (on boards with a USB host) or <strong>ALL OUTPUTS</strong>.</p>",
        "es": "<p>Hasta <strong>3 mensajes PC o CC</strong> que la controladora envía junto con la parte — para un VS/playback, la luz u otro aparato. Salen cada vez que se llama la parte. Cada uno elige la salida: <strong>BLUETOOTH DEL HOST</strong> (en las placas con USB host) o <strong>TODAS LAS SALIDAS</strong>.</p>"
       }
      }
     ]
    },
    {
     "id": "palco-setlist-editor",
     "title": {
      "pt": "Setlists e minhas músicas",
      "en": "Setlists and my songs",
      "es": "Setlists y mis canciones"
     },
     "purpose": {
      "pt": "Cada música é guardada uma vez, em MINHAS MÚSICAS; um setlist é uma lista dessas músicas na ordem do show. Tudo fica no aparelho, sem precisar do pedal.",
      "en": "Each song is stored once, in MY SONGS; a setlist is a list of those songs in show order. Everything stays on the device, with no pedal needed.",
      "es": "Cada canción se guarda una vez, en MIS CANCIONES; un setlist es una lista de esas canciones en el orden del show. Todo queda en el aparato, sin necesitar el pedal."
     },
     "howto": [
      {
       "pt": "Na tela SETLIST, abra a barra de cima e toque em <strong>EDITAR SETLIST</strong>: o editor abre ao lado do palco, no setlist que está na tela.",
       "en": "On the SETLIST screen, open the top bar and tap <strong>EDIT SETLIST</strong>: the editor opens beside the stage, on the setlist that is on screen.",
       "es": "En la pantalla SETLIST, abre la barra superior y toca <strong>EDITAR SETLIST</strong>: el editor se abre al lado del escenario, en el setlist que está en la pantalla."
      },
      {
       "pt": "Toque numa música para abrir a ficha dela; arraste pela alça para mudar a ordem; o × tira a música do setlist (ela continua em MINHAS MÚSICAS).",
       "en": "Tap a song to open its page; drag by the handle to change the order; the × removes the song from the setlist (it stays in MY SONGS).",
       "es": "Toca una canción para abrir su ficha; arrastra por la manija para cambiar el orden; la × quita la canción del setlist (sigue en MIS CANCIONES)."
      },
      {
       "pt": "<strong>+ ADICIONAR MÚSICA</strong> cria uma música nova ou escolhe uma das que você já tem.",
       "en": "<strong>+ ADD SONG</strong> creates a new song or picks one you already have.",
       "es": "<strong>+ AGREGAR CANCIÓN</strong> crea una canción nueva o elige una de las que ya tienes."
      },
      {
       "pt": "A seta ‹ do cabeçalho volta um passo; no começo do editor ficam dois blocos grandes, <strong>SETLISTS</strong> e <strong>MINHAS MÚSICAS</strong>. Dentro de cada um, os blocos <strong>NOVO SETLIST</strong> / <strong>NOVA MÚSICA</strong> e <strong>CARREGAR SETLIST</strong> / <strong>CARREGAR MÚSICA</strong> (de um arquivo, que abre o resumo do BACKUP pra você escolher como juntar), e embaixo a lista do que já existe. <strong>USAR NO PALCO</strong> (dentro de um setlist) põe esse na tela.",
       "en": "The header’s ‹ arrow goes back one step; the start of the editor has two big blocks, <strong>SETLISTS</strong> and <strong>MY SONGS</strong>. Inside each one, the <strong>NEW SETLIST</strong> / <strong>NEW SONG</strong> and <strong>LOAD SETLIST</strong> / <strong>LOAD SONG</strong> blocks (from a file, which opens the BACKUP summary so you choose how to merge), and below them the list of what already exists. <strong>USE ON STAGE</strong> (inside a setlist) puts it on screen.",
       "es": "La flecha ‹ de la cabecera vuelve un paso; el comienzo del editor tiene dos bloques grandes, <strong>SETLISTS</strong> y <strong>MIS CANCIONES</strong>. Dentro de cada uno, los bloques <strong>NUEVO SETLIST</strong> / <strong>NUEVA CANCIÓN</strong> y <strong>CARGAR SETLIST</strong> / <strong>CARGAR CANCIÓN</strong> (de un archivo, que abre el resumen del BACKUP para elegir cómo juntar), y debajo la lista de lo que ya existe. <strong>USAR EN EL ESCENARIO</strong> (dentro de un setlist) lo pone en la pantalla."
      }
     ],
     "shot": "stage-sl-lista",
     "mockTitle": {
      "pt": "SETLIST — O EDITOR AO LADO DO PALCO",
      "en": "SETLIST — THE EDITOR BESIDE THE STAGE",
      "es": "SETLIST — EL EDITOR AL LADO DEL ESCENARIO"
     },
     "hot": [
      {
       "n": 1,
       "sel": ".bf-sl-sh-head .bf-sl-sh-ttl",
       "label": {
        "pt": "nome do setlist",
        "en": "setlist name",
        "es": "nombre del setlist"
       }
      },
      {
       "n": 2,
       "sel": ".bf-sl-rows.is-songs .bf-sl-row-main",
       "label": {
        "pt": "música (abre a ficha)",
        "en": "song (opens its page)",
        "es": "canción (abre la ficha)"
       }
      },
      {
       "n": 3,
       "sel": ".bf-sl-rows.is-songs .bf-sl-grip",
       "label": {
        "pt": "arrastar",
        "en": "drag",
        "es": "arrastrar"
       }
      },
      {
       "n": 4,
       "sel": ".bf-sl-rows.is-songs .bf-sl-rx",
       "label": {
        "pt": "tirar do setlist",
        "en": "remove from the setlist",
        "es": "quitar del setlist"
       }
      },
      {
       "n": 5,
       "sel": ".bf-sl-addsong",
       "label": {
        "pt": "adicionar música",
        "en": "add song",
        "es": "agregar canción"
       }
      },
      {
       "n": 6,
       "sel": ".bf-sl-sh-head .bf-sl-more",
       "label": {
        "pt": "opções do setlist",
        "en": "setlist options",
        "es": "opciones del setlist"
       }
      },
      {
       "n": 7,
       "sel": ".bf-sl-dock-head .is-undo",
       "label": {
        "pt": "desfazer",
        "en": "undo",
        "es": "deshacer"
       }
      }
     ],
     "fields": [
      {
       "name": {
        "pt": "Tudo grava sozinho",
        "en": "Everything saves on its own",
        "es": "Todo se guarda solo"
       },
       "type": {
        "pt": "regra",
        "en": "rule",
        "es": "regla"
       },
       "desc": {
        "pt": "<p>Não existe botão de salvar: cada mudança fica guardada na hora. O DESFAZER (a seta curva) do cabeçalho volta as mudanças feitas desde que o editor abriu — inclusive apagar uma música ou um setlist.</p>",
        "en": "<p>There is no save button: every change is stored right away. The header’s UNDO (the curved arrow) takes back the changes made since the editor opened — including deleting a song or a setlist.</p>",
        "es": "<p>No hay botón de guardar: cada cambio queda guardado al instante. El DESHACER (la flecha curva) de la cabecera revierte los cambios hechos desde que se abrió el editor — incluso borrar una canción o un setlist.</p>"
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
        "pt": "<p><strong>DUPLICAR</strong>, <strong>EXPORTAR</strong> (um arquivo com o setlist e as músicas dele), <strong>COMPARTILHAR COMO TEXTO</strong> (a lista com o tom de cada música, para mandar para a banda) e <strong>APAGAR SETLIST</strong> — as músicas continuam em MINHAS MÚSICAS.</p>",
        "en": "<p><strong>DUPLICATE</strong>, <strong>EXPORT</strong> (a file with the setlist and its songs), <strong>SHARE AS TEXT</strong> (the list with each song’s key, to send to the band) and <strong>DELETE SETLIST</strong> — the songs stay in MY SONGS.</p>",
        "es": "<p><strong>DUPLICAR</strong>, <strong>EXPORTAR</strong> (un archivo con el setlist y sus canciones), <strong>COMPARTIR COMO TEXTO</strong> (la lista con el tono de cada canción, para enviar a la banda) y <strong>BORRAR SETLIST</strong> — las canciones siguen en MIS CANCIONES.</p>"
       }
      },
      {
       "name": {
        "pt": "MINHAS MÚSICAS",
        "en": "MY SONGS",
        "es": "MIS CANCIONES"
       },
       "type": {
        "pt": "aba",
        "en": "tab",
        "es": "pestaña"
       },
       "desc": {
        "pt": "<p>Todas as músicas em ordem alfabética, com busca por nome, artista, tom ou tag e o <strong>FILTRO</strong> (as que não estão em nenhum setlist, ou uma tag). O ⋯ de cada uma duplica ou apaga; apagar avisa em quais setlists ela está.</p>",
        "en": "<p>All the songs in alphabetical order, with search by name, artist, key or tag and the <strong>FILTER</strong> (those in no setlist, or a tag). Each one’s ⋯ duplicates or deletes it; deleting tells you which setlists it is in.</p>",
        "es": "<p>Todas las canciones en orden alfabético, con búsqueda por nombre, artista, tono o etiqueta y el <strong>FILTRO</strong> (las que no están en ningún setlist, o una etiqueta). El ⋯ de cada una la duplica o la borra; borrar avisa en qué setlists está.</p>"
       }
      },
      {
       "name": {
        "pt": "O menu ⋯ do editor",
        "en": "The editor’s ⋯ menu",
        "es": "El menú ⋯ del editor"
       },
       "type": {
        "pt": "backup e ajuda",
        "en": "backup and help",
        "es": "backup y ayuda"
       },
       "desc": {
        "pt": "<p>No começo do editor (onde ficam as abas), o ⋯ abre o <strong>BACKUP</strong> (card adiante) e a <strong>AJUDA</strong>, com as dicas do palco e os comandos do pé. <strong>ESC</strong> volta um nível e, no começo, fecha o editor.</p>",
        "en": "<p>At the start of the editor (where the tabs are), the ⋯ opens <strong>BACKUP</strong> (card further on) and <strong>HELP</strong>, with the stage tips and the foot commands. <strong>ESC</strong> goes back one level and, at the start, closes the editor.</p>",
        "es": "<p>Al comienzo del editor (donde están las pestañas), el ⋯ abre el <strong>BACKUP</strong> (tarjeta más adelante) y la <strong>AYUDA</strong>, con los consejos del escenario y los comandos del pie. <strong>ESC</strong> vuelve un nivel y, al comienzo, cierra el editor.</p>"
       }
      }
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
       "pt": "Nos footswitches do BANK: <strong>CONFIGURAÇÕES › BANCOS › CHAMADA</strong>, ações <strong>SETLIST: …</strong> no TOQUE ou no SEGURAR.",
       "en": "On the BANK footswitches: <strong>SETTINGS › BANKS › CALL</strong>, the <strong>SETLIST: …</strong> actions on TAP or HOLD.",
       "es": "En los footswitches del BANK: <strong>CONFIGURACIÓN › BANCOS › LLAMADA</strong>, acciones <strong>SETLIST: …</strong> en el TOQUE o en MANTENER."
      },
      {
       "pt": "Num footswitch do LIVE, do SW GLOBAL ou num externo: nas listas de CC, depois dos comandos de navegação, vem o grupo <strong>── SETLIST ──</strong>.",
       "en": "On a LIVE, SW GLOBAL or external footswitch: in the CC lists, after the navigation commands, comes the <strong>── SETLIST ──</strong> group.",
       "es": "En un footswitch del LIVE, del SW GLOBAL o externo: en las listas de CC, después de los comandos de navegación, viene el grupo <strong>── SETLIST ──</strong>."
      },
      {
       "pt": "No mesmo grupo, <strong>STAGE / SETLIST SCREEN</strong> troca a tela da Tela Estendida entre o PALCO e o SETLIST a cada toque — pra ir das letras e cifras aos knobs sem tirar a mão do instrumento.",
       "en": "In the same group, <strong>STAGE / SETLIST SCREEN</strong> switches the Extended Screen screen between the STAGE and the SETLIST with each tap — to go from lyrics and chords to the knobs without taking your hands off the instrument.",
       "es": "En el mismo grupo, <strong>STAGE / SETLIST SCREEN</strong> cambia la pantalla de la Pantalla Extendida entre el ESCENARIO y el SETLIST con cada toque — para ir de las letras y acordes a los knobs sin soltar el instrumento."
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
        "pt": "<p>PRÓXIMA PARTE e PARTE ANTERIOR andam dentro da música e param nas pontas. PRÓXIMA MÚSICA e MÚSICA ANTERIOR trocam de música e chamam a 1ª parte dela, na hora, sem esperar o app. Comando disparado no LIVE fica no LIVE.</p>",
        "en": "<p>NEXT PART and PREVIOUS PART move within the song and stop at the ends. NEXT SONG and PREVIOUS SONG change the song and call its 1st part, right away, without waiting for the app. A command fired in LIVE stays in LIVE.</p>",
        "es": "<p>PRÓXIMA PARTE y PARTE ANTERIOR avanzan dentro de la canción y se detienen en los extremos. PRÓXIMA CANCIÓN y CANCIÓN ANTERIOR cambian de canción y llaman su 1ª parte, al instante, sin esperar la app. Un comando disparado en el LIVE se queda en el LIVE.</p>"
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › BANCOS › CHAMADA",
      "en": "SETTINGS › BANKS › PRESET CALL",
      "es": "CONFIGURACIÓN › BANCOS › LLAMADA"
     }
    },
    {
     "id": "palco-setlist-tela",
     "title": {
      "pt": "Ajustar a tela do setlist",
      "en": "Adjusting the setlist screen",
      "es": "Ajustar la pantalla del setlist"
     },
     "purpose": {
      "pt": "Nas configurações do palco, a categoria SETLIST muda o arranjo e o tamanho das peças da tela do setlist, com a prévia ao lado.",
      "en": "In the stage settings, the SETLIST category changes the arrangement and the size of the setlist screen pieces, with the preview beside it.",
      "es": "En la configuración del escenario, la categoría SETLIST cambia la disposición y el tamaño de las piezas de la pantalla del setlist, con la vista previa al lado."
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
        "pt": "Telas da parte (‹ 2/3 ›)",
        "en": "Screens of the part (‹ 2/3 ›)",
        "es": "Pantallas de la parte (‹ 2/3 ›)"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Quando a parte não cabe numa tela (folha comprida, muitos acordes), aparece embaixo das anotações uma faixa com setas, pontinhos e o número da tela. Passe as telas pelas setas, pelas teclas <strong>Page Down / Page Up</strong> ou <strong>→ / ←</strong> (um pedal Bluetooth de virar página manda essas teclas) ou pelo pé: na CHAMADA DE PRESETS (BANCOS › CHAMADA) ou nos COMBOS, escolha <strong>SETLIST: PRÓXIMA TELA</strong> e <strong>SETLIST: TELA ANTERIOR</strong> num gesto; num footswitch em LIVE, SW GLOBAL ou externo, os comandos especiais <strong>SETLIST NEXT PAGE</strong> e <strong>SETLIST PREV PAGE</strong> (no fim da lista de CC). Numa parte em NOTAS PESSOAIS o mesmo comando rola o texto.</p><p>Trocar de parte volta para a primeira tela.</p>",
        "en": "<p>When the part does not fit on one screen (a long sheet, many chords), a strip with arrows, dots and the screen number appears below the notes. Turn the screens with the arrows, with the <strong>Page Down / Page Up</strong> or <strong>→ / ←</strong> keys (a Bluetooth page-turner pedal sends these keys) or with your foot: in PRESET CALLING (BANKS › CALLING) or in the COMBOS, pick <strong>SETLIST: NEXT PAGE</strong> and <strong>SETLIST: PREVIOUS PAGE</strong> for a gesture; on a footswitch in LIVE, GLOBAL FS or external, the special commands <strong>SETLIST NEXT PAGE</strong> and <strong>SETLIST PREV PAGE</strong> (at the end of the CC list). On a part set to PERSONAL NOTES the same command scrolls the text.</p><p>Changing parts goes back to the first screen.</p>",
        "es": "<p>Cuando la parte no cabe en una pantalla (hoja larga, muchos acordes), aparece debajo de las notas una franja con flechas, puntos y el número de pantalla. Pasa las pantallas con las flechas, con las teclas <strong>Page Down / Page Up</strong> o <strong>→ / ←</strong> (un pedal Bluetooth de pasar página envía esas teclas) o con el pie: en el LLAMADO DE PRESETS (BANCOS › LLAMADO) o en los COMBOS, elige <strong>SETLIST: PRÓXIMA PANTALLA</strong> y <strong>SETLIST: PANTALLA ANTERIOR</strong> en un gesto; en un footswitch en LIVE, FS GLOBAL o externo, los comandos especiales <strong>SETLIST NEXT PAGE</strong> y <strong>SETLIST PREV PAGE</strong> (al final de la lista de CC). En una parte en NOTAS PERSONALES el mismo comando desplaza el texto.</p><p>Cambiar de parte vuelve a la primera pantalla.</p>"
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
        "pt": "<p>No cabeçalho, a cápsula <strong>− TOM +</strong>: cada toque em − ou + sobe ou desce meio tom o que a tela mostra (os quadros de cifras, as linhas de acordes da folha e o tom do cabeçalho, que passa a dizer por exemplo “Tom G (+2)”). <strong>A música gravada não muda</strong>: é para a noite em que a banda toca em outro tom. Tocar no TOM abre a janela com VOLTAR AO ORIGINAL, que desfaz. O mesmo ajuste está na ficha, em DETALHES › Tom no palco; ali também ficam −½ e +½, que reescrevem a música de vez.</p>",
        "en": "<p>In the header, the <strong>− KEY +</strong> capsule: each tap on − or + moves what the screen shows a half step up or down (the chord boxes, the chord lines of the sheet and the key in the header, which then reads for example “Key G (+2)”). <strong>The saved song does not change</strong>: it is for the night the band plays in another key. Tapping KEY opens the window with BACK TO ORIGINAL, which undoes it. The same setting is on the song page, under DETAILS › Key on stage; −½ and +½, which rewrite the song for good, are there too.</p>",
        "es": "<p>En el encabezado, la cápsula <strong>− TONO +</strong>: cada toque en − o + sube o baja medio tono lo que muestra la pantalla (los cuadros de acordes, las líneas de acordes de la hoja y el tono del encabezado, que pasa a decir por ejemplo “Tono G (+2)”). <strong>La canción guardada no cambia</strong>: es para la noche en que la banda toca en otro tono. Tocar en TONO abre la ventana con VOLVER AL ORIGINAL, que lo deshace. El mismo ajuste está en la ficha, en DETALLES › Tono en el escenario; allí también están −½ y +½, que reescriben la canción.</p>"
       }
      },
      {
       "name": {
        "pt": "Cartão Folha: letra, cifra e linhas por tela",
        "en": "Sheet card: lyrics, chords and lines per screen",
        "es": "Tarjeta Hoja: letra, cifra y líneas por pantalla"
       },
       "type": {
        "pt": "opção",
        "en": "option",
        "es": "opción"
       },
       "desc": {
        "pt": "<p>Nas configurações do palco, categoria SETLIST, cartão <strong>Folha</strong>. <strong>Tamanho da letra (folha)</strong>: PP a GG; maior põe menos linhas em cada tela (a letra cresce e a parte ganha mais telas). <strong>Tamanho da cifra (folha)</strong>: PP a GG, só as etiquetas de acorde. <strong>Linhas por tela (folha)</strong>: 4 a 16, vale para as partes em AUTO.</p><p>PRÓXIMA TELA pelo pé percorre a música inteira: passa as telas da parte e, na última, chama a parte seguinte. TELA ANTERIOR, na primeira tela, volta à parte anterior (na última tela dela).</p><p>Cada tela da folha ocupa toda a altura da área; uma linha muito comprida para de crescer quando chega na largura.</p>",
        "en": "<p>In the stage settings, SETLIST category, <strong>Sheet</strong> card. <strong>Lyrics size (sheet)</strong>: PP to GG; bigger puts fewer lines on each screen (the lyrics grow and the part gets more screens). <strong>Chord size (sheet)</strong>: PP to GG, only the chord tags. <strong>Lines per screen (sheet)</strong>: 4 to 16, used by the parts set to AUTO.</p><p>NEXT PAGE on the footswitch walks the whole song: it turns the part's screens and, on the last one, calls the next part. PREVIOUS PAGE on the first screen goes back to the previous part (on its last screen).</p><p>Each sheet screen fills the whole height of the area; a very long line stops growing when it reaches the width.</p>",
        "es": "<p>En los ajustes del escenario, categoría SETLIST, tarjeta <strong>Hoja</strong>. <strong>Tamaño de la letra (hoja)</strong>: PP a GG; mayor pone menos líneas en cada pantalla (la letra crece y la parte gana más pantallas). <strong>Tamaño de la cifra (hoja)</strong>: PP a GG, solo las etiquetas de acorde. <strong>Líneas por pantalla (hoja)</strong>: 4 a 16, vale para las partes en AUTO.</p><p>SIGUIENTE PANTALLA con el pie recorre toda la canción: pasa las pantallas de la parte y, en la última, llama a la parte siguiente. PANTALLA ANTERIOR, en la primera pantalla, vuelve a la parte anterior (en su última pantalla).</p><p>Cada pantalla de la hoja ocupa toda la altura del área; una línea muy larga deja de crecer al llegar al ancho.</p>"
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
        "pt": "<p><strong>COMPLETO</strong> (música, faixa de partes, anotações e rodapé), <strong>PARTES AO LADO</strong> (as partes numa coluna, as anotações à direita — precisa de tela larga), <strong>ANOTAÇÕES GRANDES</strong> (a música numa linha só e as anotações com a maior parte da tela) , <strong>SÓ AS PARTES</strong> (os cartões das partes ocupam a tela, sem anotações) e <strong>LETRA E CIFRA</strong> (a música numa linha, a folha com a maior parte da tela e as partes numa barra baixa embaixo — feito para a FOLHA).</p>",
        "en": "<p><strong>FULL</strong> (song, parts strip, notes and footer), <strong>PARTS ON THE SIDE</strong> (the parts in a column, the notes on the right — needs a wide screen), <strong>BIG NOTES</strong> (the song on a single line and the notes taking most of the screen) <strong>PARTS ONLY</strong> (the part cards fill the screen, no notes) and <strong>LYRICS + CHORDS</strong> (the song on one line, the sheet taking most of the screen and the parts in a low bar below — made for the SHEET).</p>",
        "es": "<p><strong>COMPLETO</strong> (canción, franja de partes, notas y pie), <strong>PARTES AL LADO</strong> (las partes en una columna, las notas a la derecha — necesita pantalla ancha), <strong>NOTAS GRANDES</strong> (la canción en una sola línea y las notas ocupando la mayor parte de la pantalla) , <strong>SOLO LAS PARTES</strong> (las tarjetas de las partes ocupan la pantalla, sin notas) y <strong>LETRA Y CIFRA</strong> (la canción en una línea, la hoja ocupando la mayor parte de la pantalla y las partes en una barra baja abajo — hecho para la HOJA).</p>"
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES DO PALCO — SETLIST",
      "en": "STAGE SETTINGS — SETLIST",
      "es": "CONFIGURACIÓN DEL ESCENARIO — SETLIST"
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
       "pt": "No editor do setlist, volte ao começo (os blocos SETLISTS e MINHAS MÚSICAS) e toque em <strong>⋯ › BACKUP</strong>. Nos aplicativos e no site ele também está em <strong>CONFIGURAÇÕES › BACKUP › SETLIST</strong>.",
       "en": "In the setlist editor, go back to the start (the SETLISTS and MY SONGS blocks) and tap <strong>⋯ › BACKUP</strong>. In the apps and on the website it is also in <strong>SETTINGS › BACKUP › SETLIST</strong>.",
       "es": "En el editor del setlist, vuelve al comienzo (los bloques SETLISTS y MIS CANCIONES) y toca <strong>⋯ › BACKUP</strong>. En las apps y en el sitio también está en <strong>CONFIGURACIÓN › BACKUP › SETLIST</strong>."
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
     "mockTitle": {
      "pt": "SETLIST — BACKUP",
      "en": "SETLIST — BACKUP",
      "es": "SETLIST — BACKUP"
     },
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
     ]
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
       "pt": "Abra <a href=\"https://bfmidi.com.br/setlist/\" target=\"_blank\" rel=\"noopener\">bfmidi.com.br/setlist</a> em qualquer navegador (computador, tablet ou celular). Não precisa de conta nem da controladora. Sem nada salvo, a página oferece <strong>CRIAR A PRIMEIRA MÚSICA</strong> (o mesmo assistente do app) e <strong>VER UM EXEMPLO</strong>.",
       "en": "Open <a href=\"https://bfmidi.com.br/setlist/\" target=\"_blank\" rel=\"noopener\">bfmidi.com.br/setlist</a> in any browser (computer, tablet or phone). No account and no controller needed. With nothing saved, the page offers <strong>CREATE THE FIRST SONG</strong> (the same step-by-step setup as the app) and <strong>SEE AN EXAMPLE</strong>.",
       "es": "Abre <a href=\"https://bfmidi.com.br/setlist/\" target=\"_blank\" rel=\"noopener\">bfmidi.com.br/setlist</a> en cualquier navegador (computadora, tablet o celular). No hace falta cuenta ni la controladora. Sin nada guardado, la página ofrece <strong>CREAR LA PRIMERA CANCIÓN</strong> (el mismo asistente de la app) y <strong>VER UN EJEMPLO</strong>."
      },
      {
       "pt": "Para trazer o que já está no app: no app, <strong>CONFIGURAÇÕES › BACKUP › SETLIST › BACKUP COMPLETO</strong>; no site, <strong>ABRIR ARQUIVO</strong>, confira o resumo e toque em <strong>RESTAURAR AGORA</strong>.",
       "en": "To bring what is already in the app: in the app, <strong>SETTINGS › BACKUP › SETLIST › FULL BACKUP</strong>; on the site, <strong>OPEN FILE</strong>, check the summary and tap <strong>RESTORE NOW</strong>.",
       "es": "Para traer lo que ya está en la app: en la app, <strong>CONFIGURACIÓN › BACKUP › SETLIST › BACKUP COMPLETO</strong>; en el sitio, <strong>ABRIR ARCHIVO</strong>, revisa el resumen y toca <strong>RESTAURAR AHORA</strong>."
      },
      {
       "pt": "Edite como no app: setlists, músicas, partes, cifras e o MANDAR TAMBÉM. No computador a lista fica à esquerda e a música aberta à direita.",
       "en": "Edit as in the app: setlists, songs, parts, chords and ALSO SEND. On a computer the list stays on the left and the open song on the right.",
       "es": "Edita como en la app: setlists, canciones, partes, acordes y ENVIAR TAMBIÉN. En la computadora la lista queda a la izquierda y la canción abierta a la derecha."
      },
      {
       "pt": "Para levar ao app: no site, <strong>BAIXAR</strong> (no celular, <strong>COMPARTILHAR</strong>); no app, <strong>CONFIGURAÇÕES › BACKUP › SETLIST › ABRIR ARQUIVO</strong>. No <strong>SOMAR AO QUE JÁ TENHO</strong>, fica a versão mais recente de cada música e de cada setlist.",
       "en": "To take it to the app: on the site, <strong>DOWNLOAD</strong> (on a phone, <strong>SHARE</strong>); in the app, <strong>SETTINGS › BACKUP › SETLIST › OPEN FILE</strong>. With <strong>ADD TO WHAT I HAVE</strong>, the newest version of each song and each setlist stays.",
       "es": "Para llevarlo a la app: en el sitio, <strong>DESCARGAR</strong> (en el celular, <strong>COMPARTIR</strong>); en la app, <strong>CONFIGURACIÓN › BACKUP › SETLIST › ABRIR ARCHIVO</strong>. Con <strong>SUMAR A LO QUE YA TENGO</strong>, queda la versión más reciente de cada canción y de cada setlist."
      }
     ],
     "noMock": true,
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
        "pt": "<p>Sem a controladora, o seletor de preset mostra os nomes que vieram no arquivo do app. Um backup da controladora (o de <strong>CONFIGURAÇÕES › BACKUP › COMPLETO</strong>) também serve: ao abri-lo, o site oferece <strong>USAR OS NOMES DOS PRESETS</strong>. O preset de cada parte é só a posição (B3): ele chama o B3 da controladora em que o setlist for tocado.</p>",
        "en": "<p>Without the controller, the preset picker shows the names that came in the app file. A controller backup (the one from <strong>SETTINGS › BACKUP › FULL</strong>) also works: when you open it, the site offers <strong>USE THE PRESET NAMES</strong>. Each part's preset is just a position (B3): it calls B3 on the controller where the setlist is played.</p>",
        "es": "<p>Sin la controladora, el selector de preset muestra los nombres que vinieron en el archivo de la app. Un backup de la controladora (el de <strong>CONFIGURACIÓN › BACKUP › COMPLETO</strong>) también sirve: al abrirlo, el sitio ofrece <strong>USAR LOS NOMBRES DE LOS PRESETS</strong>. El preset de cada parte es solo la posición (B3): llama al B3 de la controladora donde se toque el setlist.</p>"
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
        "pt": "<p>O arquivo do app diz quantos presets o pé alcança em cada banco e se a placa tem USB host (para o MANDAR TAMBÉM pelo Bluetooth do host); o site se acerta sozinho ao abri-lo. Para mudar à mão, toque em <strong>COMO LEVAR PARA O APP</strong>.</p>",
        "en": "<p>The app file says how many presets the foot reaches in each bank and whether the board has a USB host (for ALSO SEND over the host Bluetooth); the site sets itself when you open it. To change it by hand, tap <strong>HOW TO TAKE IT TO THE APP</strong>.</p>",
        "es": "<p>El archivo de la app dice cuántos presets alcanza el pie en cada banco y si la placa tiene USB host (para el ENVIAR TAMBIÉN por el Bluetooth del host); el sitio se ajusta solo al abrirlo. Para cambiarlo a mano, toca <strong>CÓMO LLEVARLO A LA APP</strong>.</p>"
       }
      }
     ]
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
    "pt": "Edite ao vivo o timbre da Valeton GP-5 e GP-50, da IK TONEX ONE, da Neural DSP Nano Cortex e do Kemper Player — pela própria BFMiDi, sem o computador do fabricante.",
    "en": "Edit the tone of the Valeton GP-5 and GP-50, the IK TONEX ONE, the Neural DSP Nano Cortex and the Kemper Player live — right from the BFMiDi, without the manufacturer's computer software.",
    "es": "Edita en vivo el sonido de la Valeton GP-5 y GP-50, la IK TONEX ONE, la Neural DSP Nano Cortex y el Kemper Player — desde la propia BFMiDi, sin el software de computadora del fabricante."
   },
   "intro": {
    "pt": "<p>Com o aparelho ligado na controladora, o editor da BFMiDi mostra o <strong>preset que está tocando no aparelho</strong> — blocos, modelos e parâmetros — e manda cada ajuste na hora, como os apps dos fabricantes.</p><p>O editor tem a cara de um aparelho: um visor com o preset, a cadeia de efeitos em teclas com LED (aceso = ligado) e cada efeito numa placa própria. No computador e no tablet ele abre numa janela, com o visor e a cadeia à esquerda e os efeitos à direita; no celular ocupa a tela inteira.</p><p>A GP-5, a TONEX ONE e a Nano Cortex se ligam na porta <strong>USB HOST</strong> da controladora (BFMIDI-3 e BFMIDI-S3). O Kemper Player é ligado no contrário: a porta <strong>DEVICE</strong> da controladora na porta USB do Player.</p>",
    "en": "<p>With the device connected to the controller, the BFMiDi editor shows the <strong>preset playing on the device</strong> — blocks, models and parameters — and sends each change instantly, just like the manufacturers' apps.</p><p>The editor looks like a device: a display with the preset, the effect chain as keys with LEDs (lit = on) and each effect on its own plate. On a computer or tablet it opens in a window, with the display and the chain on the left and the effects on the right; on a phone it fills the whole screen.</p><p>The GP-5, the TONEX ONE and the Nano Cortex plug into the controller's <strong>USB HOST</strong> port (BFMIDI-3 and BFMIDI-S3). The Kemper Player connects the other way around: the controller's <strong>DEVICE</strong> port goes into the Player's USB port.</p>",
    "es": "<p>Con el aparato conectado a la controladora, el editor de la BFMiDi muestra el <strong>preset que está sonando en el aparato</strong> — bloques, modelos y parámetros — y envía cada ajuste al instante, como las apps de los fabricantes.</p><p>El editor tiene cara de aparato: un visor con el preset, la cadena de efectos en teclas con LED (encendido = activo) y cada efecto en su propia placa. En la computadora y en la tablet se abre en una ventana, con el visor y la cadena a la izquierda y los efectos a la derecha; en el celular ocupa toda la pantalla.</p><p>La GP-5, la TONEX ONE y la Nano Cortex se conectan al puerto <strong>USB HOST</strong> de la controladora (BFMIDI-3 y BFMIDI-S3). El Kemper Player se conecta al revés: el puerto <strong>DEVICE</strong> de la controladora va al puerto USB del Player.</p>"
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
       "pt": "Na tela PRESET, toque no botão do aparelho na fileira de atalhos (<strong>GP-5</strong> ou <strong>GP-50</strong>, <strong>TONEX ONE</strong>, <strong>NANO CORTEX</strong> ou <strong>KEMPER</strong>).",
       "en": "On the PRESET screen, tap the device's button in the shortcut row (<strong>GP-5</strong> or <strong>GP-50</strong>, <strong>TONEX ONE</strong>, <strong>NANO CORTEX</strong> or <strong>KEMPER</strong>).",
       "es": "En la pantalla PRESET, toca el botón del aparato en la fila de atajos (<strong>GP-5</strong> o <strong>GP-50</strong>, <strong>TONEX ONE</strong>, <strong>NANO CORTEX</strong> o <strong>KEMPER</strong>)."
      },
      {
       "pt": "Ou: <strong>CONFIGURAÇÕES › HOST › APARELHOS</strong> → card do aparelho → <strong>EDITAR PRESET</strong>. Na Tela Estendida, o botão <strong>EDITOR</strong> do PALCO ESPECIAL.",
       "en": "Or: <strong>SETTINGS › HOST › DEVICES</strong> → the device's card → <strong>EDIT PRESET</strong>. In Extended Screen, the <strong>EDITOR</strong> button on the SPECIAL STAGE.",
       "es": "O: <strong>CONFIGURACIÓN › HOST › APARATOS</strong> → tarjeta del aparato → <strong>EDITAR PRESET</strong>. En la Pantalla Extendida, el botón <strong>EDITOR</strong> del ESCENARIO ESPECIAL."
      }
     ],
     "shot": "preset-atalhos",
     "mockTitle": {
      "pt": "ATALHOS COM OS APARELHOS PLUGADOS",
      "en": "SHORTCUTS WITH THE DEVICES PLUGGED IN",
      "es": "ATAJOS CON LOS APARATOS CONECTADOS"
     },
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
        "pt": "<p>Num hub USB cabem dois aparelhos — por exemplo GP-5 + TONEX ONE. A <strong>Nano Cortex</strong> precisa de mais canais USB e funciona <strong>sozinha</strong> no USB Host. Em CONFIGURAÇÕES › HOST › STATUS, uma barra mostra quantos canais cada aparelho ocupa.</p>",
        "en": "<p>A USB hub fits two devices — for example GP-5 + TONEX ONE. The <strong>Nano Cortex</strong> needs more USB channels and works <strong>on its own</strong> on the USB Host. In SETTINGS › HOST › STATUS, a bar shows how many channels each device takes.</p>",
        "es": "<p>En un hub USB caben dos aparatos — por ejemplo GP-5 + TONEX ONE. La <strong>Nano Cortex</strong> necesita más canales USB y funciona <strong>sola</strong> en el USB Host. En CONFIGURACIÓN › HOST › ESTADO, una barra muestra cuántos canales ocupa cada equipo.</p>"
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
       "pt": "Ajuste os parâmetros pelo slider ou digitando o valor.",
       "en": "Adjust the parameters with the slider or by typing the value.",
       "es": "Ajusta los parámetros con el slider o escribiendo el valor."
      },
      {
       "pt": "Quando o som estiver bom, toque em <strong>SALVAR NO PEDAL</strong>. Para voltar ao que estava gravado, <strong>DESCARTAR</strong>.",
       "en": "When it sounds right, tap <strong>SAVE TO PEDAL</strong>. To go back to what was stored, tap <strong>DISCARD</strong>.",
       "es": "Cuando el sonido esté bien, toca <strong>GUARDAR EN EL PEDAL</strong>. Para volver a lo que estaba grabado, <strong>DESCARTAR</strong>."
      }
     ],
     "shot": "deved-gp5",
     "mockTitle": {
      "pt": "EDITOR DE PRESET — VALETON GP-5",
      "en": "PRESET EDITOR — VALETON GP-5",
      "es": "EDITOR DE PRESET — VALETON GP-5"
     },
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
        "pt": "<p>Cada bloco tem a cor da categoria, o modelo em destaque e os parâmetros agrupados por função (GAIN, TONE, OUTPUT, TIME, FEEDBACK…). O knob é só indicador: quem mexe é o slider embaixo dele ou a caixa de valor.</p>",
        "en": "<p>Each block has its category color, the model highlighted and the parameters grouped by function (GAIN, TONE, OUTPUT, TIME, FEEDBACK…). The knob is just an indicator: you change the value with the slider below it or the value box.</p>",
        "es": "<p>Cada bloque tiene el color de la categoría, el modelo destacado y los parámetros agrupados por función (GAIN, TONE, OUTPUT, TIME, FEEDBACK…). El knob es solo un indicador: el valor se cambia con el slider que está debajo o con la casilla de valor.</p>"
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
     ]
    },
    {
     "id": "ed-tonex",
     "title": {
      "pt": "IK TONEX ONE",
      "en": "IK TONEX ONE",
      "es": "IK TONEX ONE"
     },
     "purpose": {
      "pt": "O preset que está tocando na TONEX ONE: amp, cabine, noise gate, compressor, EQ, modulação, delay e reverb. A TONEX grava sozinha cada ajuste.",
      "en": "The preset playing on the TONEX ONE: amp, cabinet, noise gate, compressor, EQ, modulation, delay and reverb. The TONEX saves every change on its own.",
      "es": "El preset que está sonando en la TONEX ONE: amp, gabinete, noise gate, compresor, EQ, modulación, delay y reverb. La TONEX graba sola cada ajuste."
     },
     "shot": "deved-tonex",
     "mockTitle": {
      "pt": "EDITOR DE PRESET — IK TONEX ONE",
      "en": "PRESET EDITOR — IK TONEX ONE",
      "es": "EDITOR DE PRESET — IK TONEX ONE"
     },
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
        "pt": "<p><strong>AMP</strong> (gain, presence, depth, volume, mix), <strong>CAB</strong> (tone model, VIR ou desligada), <strong>NOISE GATE</strong>, <strong>COMPRESSOR</strong>, <strong>EQ</strong> de três bandas e os efeitos de <strong>MODULATION</strong>, <strong>DELAY</strong> e <strong>REVERB</strong> — alguns com a posição na cadeia (antes ou depois do amp).</p>",
        "en": "<p><strong>AMP</strong> (gain, presence, depth, volume, mix), <strong>CAB</strong> (tone model, VIR or off), <strong>NOISE GATE</strong>, <strong>COMPRESSOR</strong>, a three-band <strong>EQ</strong> and the <strong>MODULATION</strong>, <strong>DELAY</strong> and <strong>REVERB</strong> effects — some with their position in the chain (before or after the amp).</p>",
        "es": "<p><strong>AMP</strong> (gain, presence, depth, volume, mix), <strong>CAB</strong> (tone model, VIR o apagado), <strong>NOISE GATE</strong>, <strong>COMPRESSOR</strong>, <strong>EQ</strong> de tres bandas y los efectos de <strong>MODULATION</strong>, <strong>DELAY</strong> y <strong>REVERB</strong> — algunos con su posición en la cadena (antes o después del amp).</p>"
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
        "pt": "Ajustes do pedal (bloco GLOBAL)",
        "en": "Pedal settings (GLOBAL block)",
        "es": "Ajustes del pedal (bloque GLOBAL)"
       },
       "type": {
        "pt": "bloco",
        "en": "block",
        "es": "bloque"
       },
       "desc": {
        "pt": "<p>No fim da cadeia fica o bloco <strong>GLOBAL</strong>, com os ajustes que valem para <strong>todos os presets</strong> da TONEX ONE: <strong>Cab Sim</strong> (simulador de gabinete ligado ou desligado), <strong>Input Trim</strong> (ganho de entrada, de −15 a +15 dB), <strong>Tempo</strong> (GLOBAL ou do PRESET), <strong>BPM</strong> e <strong>Tuning Ref</strong> (a referência do afinador, de 415 a 465 Hz). Com o Tempo em PRESET, o BPM daqui é o do preset que está tocando. O VOLTAR AO ORIGINAL não mexe nesses ajustes. Precisa do USB Host 4.5 ou mais novo; antes disso o bloco aparece apagado, dizendo o que falta.</p>",
        "en": "<p>At the end of the chain is the <strong>GLOBAL</strong> block, with the settings that apply to <strong>every preset</strong> on the TONEX ONE: <strong>Cab Sim</strong> (cabinet simulator on or off), <strong>Input Trim</strong> (input gain, from −15 to +15 dB), <strong>Tempo</strong> (GLOBAL or per PRESET), <strong>BPM</strong> and <strong>Tuning Ref</strong> (the tuner reference, from 415 to 465 Hz). With Tempo set to PRESET, the BPM here is the one of the preset that is playing. REVERT TO ORIGINAL does not touch these settings. It needs USB Host 4.5 or newer; before that, the block appears greyed out and says what's missing.</p>",
        "es": "<p>Al final de la cadena está el bloque <strong>GLOBAL</strong>, con los ajustes que valen para <strong>todos los presets</strong> de la TONEX ONE: <strong>Cab Sim</strong> (simulador de gabinete encendido o apagado), <strong>Input Trim</strong> (ganancia de entrada, de −15 a +15 dB), <strong>Tempo</strong> (GLOBAL o del PRESET), <strong>BPM</strong> y <strong>Tuning Ref</strong> (la referencia del afinador, de 415 a 465 Hz). Con el Tempo en PRESET, el BPM de aquí es el del preset que está sonando. VOLVER AL ORIGINAL no toca estos ajustes. Necesita el USB Host 4.5 o más nuevo; antes de eso el bloque aparece apagado y dice qué falta.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "EDITOR DE PRESET — NANO CORTEX",
      "en": "PRESET EDITOR — NANO CORTEX",
      "es": "EDITOR DE PRESET — NANO CORTEX"
     },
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
     "id": "ed-kemper",
     "title": {
      "pt": "Kemper Player — EDITAR RIG",
      "en": "Kemper Player — EDIT RIG",
      "es": "Kemper Player — EDITAR RIG"
     },
     "purpose": {
      "pt": "Edite ao vivo o rig que está tocando no Kemper Player: stomps, amp, EQ, cabine, efeitos e os Fixed FX — pelo mesmo cabo USB da controladora.",
      "en": "Edit the rig playing on the Kemper Player live: stomps, amp, EQ, cabinet, effects and the Fixed FX — over the controller's own USB cable.",
      "es": "Edita en vivo el rig que está sonando en el Kemper Player: stomps, amp, EQ, gabinete, efectos y los Fixed FX — por el mismo cable USB de la controladora."
     },
     "howto": [
      {
       "pt": "Ligue a porta <strong>DEVICE</strong> da controladora na porta USB do Kemper Player e escolha <strong>KEMPER PLAYER</strong> em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL</strong>.",
       "en": "Connect the controller's <strong>DEVICE</strong> port to the Kemper Player's USB port and choose <strong>KEMPER PLAYER</strong> in <strong>SETTINGS › FRIENDLY MODE</strong>.",
       "es": "Conecta el puerto <strong>DEVICE</strong> de la controladora al puerto USB del Kemper Player y elige <strong>KEMPER PLAYER</strong> en <strong>CONFIGURACIÓN › MODO AMIGABLE</strong>."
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
     "mockTitle": {
      "pt": "EDITOR DE RIG — KEMPER PLAYER",
      "en": "RIG EDITOR — KEMPER PLAYER",
      "es": "EDITOR DE RIG — KEMPER PLAYER"
     },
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
        "pt": "Salvar no Player",
        "en": "Saving on the Player",
        "es": "Guardar en el Player"
       },
       "type": {
        "pt": "atenção",
        "en": "heads-up",
        "es": "atención"
       },
       "desc": {
        "pt": "<p>O Kemper não aceita “salvar” por MIDI. Para guardar a edição, no Player: <strong>segure o botão do rig até os LEDs piscarem e aperte o mesmo botão</strong>. Trocar de rig antes disso descarta a edição.</p>",
        "en": "<p>The Kemper doesn't accept “save” over MIDI. To keep the edit, on the Player: <strong>hold the rig button until the LEDs blink, then press the same button</strong>. Changing rigs before that discards the edit.</p>",
        "es": "<p>El Kemper no acepta “guardar” por MIDI. Para guardar la edición, en el Player: <strong>mantén presionado el botón del rig hasta que los LEDs parpadeen y pulsa el mismo botón</strong>. Cambiar de rig antes de eso descarta la edición.</p>"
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
      }
     ],
     "notes": [
      {
       "pt": "O editor do Kemper não abre pelo editor online (site https) nem com o editor ligado pelo cabo no computador: a tela explica o que falta e oferece o caminho.",
       "en": "The Kemper editor doesn't open from the online editor (https website) or with the editor connected to the computer by cable: the screen explains what's missing and shows you the way.",
       "es": "El editor del Kemper no abre desde el editor online (sitio https) ni con el editor conectado por cable a la computadora: la pantalla explica lo que falta y te indica el camino."
      }
     ]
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
     "noMock": true,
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
        "pt": "<p>Atualize o USB Host (<strong>CONFIGURAÇÕES › ATUALIZAR › USB HOST</strong>). Na Nano Cortex, desconecte o Cortex Cloud.</p>",
        "en": "<p>Update the USB Host (<strong>SETTINGS › UPDATES › USB HOST</strong>). On the Nano Cortex, disconnect Cortex Cloud.</p>",
        "es": "<p>Actualiza el USB Host (<strong>CONFIGURACIÓN › ACTUALIZAR › USB HOST</strong>). En la Nano Cortex, desconecta Cortex Cloud.</p>"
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
   ]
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
    "pt": "Quinze destinos, do Modo Amigável à restauração de fábrica. O que está aqui vale para a controladora inteira — não para um preset.",
    "en": "Fifteen destinations, from Friendly Mode to factory reset. What's here applies to the whole controller — not to a single preset.",
    "es": "Quince destinos, del Modo Amigable a la restauración de fábrica. Lo que está aquí vale para toda la controladora — no para un preset."
   },
   "intro": {
    "pt": "<p>A engrenagem da barra de baixo abre o menu <strong>CONFIGURAÇÕES</strong>, e cada quadrado leva a uma tela. Quase todas as telas são divididas em <strong>abas com ícone</strong> no topo — por exemplo, <strong>MODO AMIGÁVEL · AFINADOR · AVANÇADO</strong> — e abrem sempre na primeira aba. Os mesmos destinos podem virar atalhos no card PRINCIPAL (<strong>CONFIGURAÇÕES › EDITOR › ATALHOS</strong>).</p><p>Neste manual o caminho até cada ajuste aparece assim: <strong>CONFIGURAÇÕES › BANCOS › COMBOS</strong> quer dizer o item BANCOS do menu, aba COMBOS.</p><p>Quase tudo aqui fica guardado numa memória protegida da controladora, que sobrevive às atualizações. As exceções são as preferências do próprio editor (tema, idioma, salvamento automático, atalhos e o nível do Kemper Player), que ficam no aparelho onde você abriu.</p>",
    "en": "<p>The gear on the bottom bar opens the <strong>SETTINGS</strong> menu, and each square takes you to a screen. Almost every screen is split into <strong>icon tabs</strong> at the top — for example, <strong>FRIENDLY MODE · TUNER · ADVANCED</strong> — and always opens on the first tab. The same destinations can become shortcuts on the MAIN card (<strong>SETTINGS › EDITOR › SHORTCUTS</strong>).</p><p>In this manual, the path to each setting is written like this: <strong>SETTINGS › BANKS › COMBOS</strong> means the BANKS item on the menu, COMBOS tab.</p><p>Almost everything here is stored in a protected memory on the controller that survives updates. The exceptions are the editor's own preferences (theme, language, auto save, shortcuts and the Kemper Player level), which stay on the device where you opened the editor.</p>",
    "es": "<p>El engranaje de la barra inferior abre el menú <strong>CONFIGURACIÓN</strong>, y cada cuadro te lleva a una pantalla. Casi todas las pantallas están divididas en <strong>pestañas con ícono</strong> arriba — por ejemplo, <strong>MODO AMIGABLE · AFINADOR · AVANZADO</strong> — y siempre abren en la primera pestaña. Los mismos destinos pueden convertirse en atajos en la tarjeta PRINCIPAL (<strong>CONFIGURACIÓN › EDITOR › ATAJOS</strong>).</p><p>En este manual, el camino hasta cada ajuste aparece así: <strong>CONFIGURACIÓN › BANCOS › COMBOS</strong> significa el ítem BANCOS del menú, pestaña COMBOS.</p><p>Casi todo aquí se guarda en una memoria protegida de la controladora, que sobrevive a las actualizaciones. Las excepciones son las preferencias del propio editor (tema, idioma, guardado automático, atajos y el nivel del Kemper Player), que quedan en el dispositivo donde lo abriste.</p>"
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
      "pt": "Saber onde procurar cada coisa. O menu mostra os quinze destinos em três linhas de cinco; aqui eles estão agrupados por assunto, com as abas de cada tela entre parênteses.",
      "en": "Know where to look for each thing. The menu shows the fifteen destinations in three rows of five; here they are grouped by topic, with each screen's tabs in parentheses.",
      "es": "Saber dónde buscar cada cosa. El menú muestra los quince destinos en tres filas de cinco; aquí están agrupados por tema, con las pestañas de cada pantalla entre paréntesis."
     },
     "howto": [
      {
       "pt": "Toque na engrenagem, na barra de baixo, em qualquer tela.",
       "en": "Tap the gear on the bottom bar, on any screen.",
       "es": "Toca el engranaje de la barra inferior, en cualquier pantalla."
      },
      {
       "pt": "Dentro de cada tela, toque nas abas do topo para trocar de página.",
       "en": "Inside each screen, tap the tabs at the top to switch pages.",
       "es": "Dentro de cada pantalla, toca las pestañas de arriba para cambiar de página."
      }
     ],
     "shot": "cfg-menu",
     "mockTitle": {
      "pt": "MENU DE CONFIGURAÇÕES",
      "en": "SETTINGS MENU",
      "es": "MENÚ DE CONFIGURACIÓN"
     },
     "fields": [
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
        "pt": "<p><strong>MODO AMIGÁVEL</strong> (MODO AMIGÁVEL · AFINADOR · AVANÇADO) — qual é o seu aparelho, para o editor falar por nomes; o afinador na tela; os recursos extras de cada aparelho.<br><strong>FOOTSWITCHES</strong> (OPERAÇÃO · SW GLOBAL · EXTERNOS) — o que não pertence a preset: modo de operação, SW GLOBAL, expressão e footswitches externos.<br><strong>BANCOS</strong> (BANCOS · CHAMADA · COMBOS) — como a controladora liga, o que cada footswitch faz no modo PRESET e os combos.</p>",
        "en": "<p><strong>FRIENDLY MODE</strong> (FRIENDLY MODE · TUNER · ADVANCED) — which device you have, so the editor can speak in names; the on-screen tuner; each device's extra features.<br><strong>FOOTSWITCHES</strong> (OPERATION · GLOBAL SW · EXTERNAL) — what doesn't belong to a preset: operating mode, SW GLOBAL, expression and external footswitches.<br><strong>BANKS</strong> (BANKS · PRESET CALL · COMBOS) — how the controller starts up, what each footswitch does in PRESET mode, and the combos.</p>",
        "es": "<p><strong>MODO AMIGABLE</strong> (MODO AMIGABLE · AFINADOR · AVANZADO) — cuál es tu equipo, para que el editor hable con nombres; el afinador en pantalla; las funciones extra de cada equipo.<br><strong>FOOTSWITCHES</strong> (OPERACIÓN · SW GLOBAL · EXTERNOS) — lo que no pertenece a un preset: modo de operación, SW GLOBAL, expresión y footswitches externos.<br><strong>BANCOS</strong> (BANCOS · LLAMADA · COMBOS) — cómo arranca la controladora, qué hace cada footswitch en el modo PRESET y los combos.</p>"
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
        "pt": "<p><strong>TELA</strong> — Gig View, card de BPM e o aviso de troca de preset (o layout de cada preset fica no CONFIGURAR DISPLAY). <strong>LEDS</strong> (BRILHO · CORES · LIVE) — brilho e cores dos anéis. <strong>IMAGENS</strong> (IMAGENS · ÍCONES · MEMÓRIA) — os seus fundos e ícones e a memória que eles ocupam.</p>",
        "en": "<p><strong>DISPLAY</strong> — Gig View, the BPM card and the preset change notice (each preset's layout is in CONFIGURE DISPLAY). <strong>LEDS</strong> (BRIGHTNESS · COLORS · LIVE) — brightness and ring colors. <strong>IMAGES</strong> (IMAGES · ICONS · MEMORY) — your own backgrounds and icons and the memory they take up.</p>",
        "es": "<p><strong>PANTALLA</strong> — Gig View, la tarjeta de BPM y el aviso de cambio de preset (el layout de cada preset está en CONFIGURAR PANTALLA). <strong>LEDS</strong> (BRILLO · COLORES · LIVE) — brillo y colores de los anillos. <strong>IMÁGENES</strong> (IMÁGENES · ÍCONOS · MEMORIA) — tus propios fondos e íconos y la memoria que ocupan.</p>"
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
        "pt": "<p><strong>HARDWARE</strong> (MODELO · TEMPOS · MEMÓRIA) — modelo, tempos de disparo e memória. <strong>WIFI</strong> (ESTADO · CONECTAR · REDES), <strong>HOST</strong> (STATUS · APARELHOS · MIDI — o USB Host e os aparelhos plugados) e <strong>BLUETOOTH</strong> (STATUS · FUNÇÃO · FILTRO) — cada conexão com a sua tela.</p>",
        "en": "<p><strong>HARDWARE</strong> (MODEL · TIMING · MEMORY) — model, send timing and memory. <strong>WIFI</strong> (STATUS · CONNECT · NETWORKS), <strong>HOST</strong> (STATUS · DEVICES · MIDI — the USB Host and the devices plugged into it) and <strong>BLUETOOTH</strong> (STATUS · FUNCTION · FILTER) — each connection with its own screen.</p>",
        "es": "<p><strong>HARDWARE</strong> (MODELO · TIEMPOS · MEMORIA) — modelo, tiempos de envío y memoria. <strong>WIFI</strong> (ESTADO · CONECTAR · REDES), <strong>HOST</strong> (ESTADO · APARATOS · MIDI — el USB Host y los equipos conectados) y <strong>BLUETOOTH</strong> (ESTADO · FUNCIÓN · FILTRO) — cada conexión con su propia pantalla.</p>"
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
        "pt": "<p><strong>EDITOR</strong> (GERAL · APARÊNCIA · ATALHOS) — salvamento automático, tema, idioma e atalhos. <strong>ATUALIZAR</strong> — firmware da controladora e do USB Host (abas 1 BFMiDi e 2 USB HOST). <strong>BACKUP</strong> (COMPLETO · BANCO · PRESET) — cópias em arquivo. <strong>TESTES</strong> (HARDWARE · DISPARO · MONITOR) — diagnóstico e monitor MIDI. <strong>RESTAURAR</strong> (PRESETS · GLOBAL) — apagar e voltar ao padrão (por isso em vermelho).</p>",
        "en": "<p><strong>EDITOR</strong> (GENERAL · APPEARANCE · SHORTCUTS) — auto save, theme, language and shortcuts. <strong>UPDATES</strong> — firmware for the controller and the USB Host (tabs 1 BFMiDi and 2 USB HOST). <strong>BACKUP</strong> (FULL · BANK · PRESET) — copies to a file. <strong>TESTS</strong> (HARDWARE · SEND · MONITOR) — diagnostics and MIDI monitor. <strong>FACTORY RESET</strong> (PRESETS · GLOBAL) — erase and go back to defaults (that's why it's in red).</p>",
        "es": "<p><strong>EDITOR</strong> (GENERAL · APARIENCIA · ATAJOS) — guardado automático, tema, idioma y atajos. <strong>ACTUALIZAR</strong> — firmware de la controladora y del USB Host (pestañas 1 BFMiDi y 2 USB HOST). <strong>BACKUP</strong> (COMPLETO · BANCO · PRESET) — copias en archivo. <strong>PRUEBAS</strong> (HARDWARE · ENVÍO · MONITOR) — diagnóstico y monitor MIDI. <strong>RESTAURAR</strong> (PRESETS · GLOBAL) — borrar y volver a los valores de fábrica (por eso está en rojo).</p>"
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
        "pt": "<p>A barra de abas fica no topo da tela: toque num ícone para trocar de página. Entrando por um item do menu ou por um atalho, a tela abre sempre na primeira aba.</p><p>As abas aparecem mesmo quando não há nada para mostrar: uma aba que depende de outro ajuste ou do modelo da placa explica o que falta em vez de sumir — por exemplo, o AFINADOR sem Kemper Player nem Nano Cortex, ou EXTERNOS numa placa sem as entradas.</p>",
        "en": "<p>The tab bar sits at the top of the screen: tap an icon to switch pages. When you come in from a menu item or a shortcut, the screen always opens on the first tab.</p><p>Tabs show up even when there's nothing to display: a tab that depends on another setting or on the board model explains what's missing instead of disappearing — for example, TUNER without a Kemper Player or Nano Cortex, or EXTERNAL on a board without those inputs.</p>",
        "es": "<p>La barra de pestañas está arriba en la pantalla: toca un ícono para cambiar de página. Al entrar por un ítem del menú o por un atajo, la pantalla siempre abre en la primera pestaña.</p><p>Las pestañas aparecen incluso cuando no hay nada que mostrar: una pestaña que depende de otro ajuste o del modelo de la placa explica lo que falta en lugar de desaparecer — por ejemplo, AFINADOR sin Kemper Player ni Nano Cortex, o EXTERNOS en una placa sin esas entradas.</p>"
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › MODO AMIGÁVEL",
      "en": "SETTINGS › FRIENDLY MODE",
      "es": "CONFIGURACIÓN › MODO AMIGABLE"
     },
     "fields": [
      {
       "name": {
        "pt": "As três abas",
        "en": "The three tabs",
        "es": "Las tres pestañas"
       },
       "type": {
        "pt": "abas",
        "en": "tabs",
        "es": "pestañas"
       },
       "desc": {
        "pt": "<p><strong>MODO AMIGÁVEL</strong> é o mapa de aparelhos por canal (esta aba). <strong>AFINADOR</strong> ajusta o afinador na tela da controladora, quando algum canal tem Kemper Player ou Nano Cortex. <strong>AVANÇADO</strong> reúne os recursos extras desses aparelhos e o aparelho personalizado.</p>",
        "en": "<p><strong>FRIENDLY MODE</strong> is the per-channel device map (this tab). <strong>TUNER</strong> sets up the tuner on the controller's screen, when some channel has a Kemper Player or a Nano Cortex. <strong>ADVANCED</strong> gathers those devices' extra features and the custom device.</p>",
        "es": "<p><strong>MODO AMIGABLE</strong> es el mapa de equipos por canal (esta pestaña). <strong>AFINADOR</strong> ajusta el afinador en la pantalla de la controladora, cuando algún canal tiene Kemper Player o Nano Cortex. <strong>AVANZADO</strong> reúne las funciones extra de esos equipos y el aparato personalizado.</p>"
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
        "pt": "<p>Trocou o aparelho de canal (do CH 1 para o CH 2, por exemplo)? Os presets que já existem continuam mandando no canal antigo, e o card avisa. <strong>MOVER OS PRESETS PARA O CANAL n</strong> abre uma janela que conta quantos envios mudam e, ao confirmar, passa para o canal novo o PC dos presets, os extras e os footswitches de todos os bancos. O pedal de expressão e os footswitches de fora dos presets (SW GLOBAL, externos), se mandavam no canal antigo, vão junto já no toque em MOVER. <strong>AGORA NÃO</strong> deixa tudo como está.</p>",
        "en": "<p>Moved your device to another channel (from CH 1 to CH 2, for example)? The presets you already have keep sending on the old channel, and the card tells you so. <strong>MOVE PRESETS TO CHANNEL n</strong> opens a window that counts how many messages change and, once you confirm, moves the presets' PC, the extras and the footswitches of every bank to the new channel. The expression pedal and the footswitches outside the presets (SW GLOBAL, external), if they sent on the old channel, move along as soon as you tap MOVE. <strong>NOT NOW</strong> leaves everything as it is.</p>",
        "es": "<p>¿Cambiaste el equipo de canal (del CH 1 al CH 2, por ejemplo)? Los presets que ya existen siguen enviando en el canal anterior, y la tarjeta lo avisa. <strong>MOVER LOS PRESETS AL CANAL n</strong> abre una ventana que cuenta cuántos envíos cambian y, al confirmar, pasa al canal nuevo el PC de los presets, los extras y los footswitches de todos los bancos. El pedal de expresión y los footswitches fuera de los presets (SW GLOBAL, externos), si enviaban en el canal anterior, van junto ya al tocar MOVER. <strong>AHORA NO</strong> deja todo como está.</p>"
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
        "pt": "<p>Organizada por marca (Valeton, Hotone, Line 6, Fractal, IK, Neural DSP, Kemper, BOSS, Strymon, ZOOM…), com busca por marca ou modelo. Os aparelhos que você mesmo cadastrou (<strong>USER 1</strong> a <strong>3</strong>) ficam logo abaixo de GLOBAL.</p>",
        "en": "<p>Organized by brand (Valeton, Hotone, Line 6, Fractal, IK, Neural DSP, Kemper, BOSS, Strymon, ZOOM…), with search by brand or model. The devices you registered yourself (<strong>USER 1</strong> to <strong>3</strong>) are right below GLOBAL.</p>",
        "es": "<p>Organizada por marca (Valeton, Hotone, Line 6, Fractal, IK, Neural DSP, Kemper, BOSS, Strymon, ZOOM…), con búsqueda por marca o modelo. Los equipos que registraste tú mismo (<strong>USER 1</strong> a <strong>3</strong>) quedan justo debajo de GLOBAL.</p>"
       }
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
     ]
    },
    {
     "id": "cfg-afinador",
     "title": {
      "pt": "AFINADOR — o afinador na tela",
      "en": "TUNER — the on-screen tuner",
      "es": "AFINADOR — el afinador en pantalla"
     },
     "purpose": {
      "pt": "Com o Kemper Player ou a Nano Cortex num canal do Modo Amigável, a controladora mostra o afinador do aparelho na tela e nos anéis de LED. Esta aba decide como ele aparece.",
      "en": "With a Kemper Player or a Nano Cortex on a Friendly Mode channel, the controller shows the device's tuner on its screen and on the LED rings. This tab decides how it looks.",
      "es": "Con el Kemper Player o la Nano Cortex en un canal del Modo Amigable, la controladora muestra el afinador del equipo en la pantalla y en los anillos de LED. Esta pestaña decide cómo aparece."
     },
     "howto": [
      {
       "pt": "Na aba <strong>MODO AMIGÁVEL</strong>, escolha <strong>KEMPER PLAYER</strong> ou <strong>NANO CORTEX</strong> num canal.",
       "en": "On the <strong>FRIENDLY MODE</strong> tab, choose <strong>KEMPER PLAYER</strong> or <strong>NANO CORTEX</strong> on a channel.",
       "es": "En la pestaña <strong>MODO AMIGABLE</strong>, elige <strong>KEMPER PLAYER</strong> o <strong>NANO CORTEX</strong> en un canal."
      },
      {
       "pt": "Abra a aba <strong>AFINADOR</strong> e escolha a tela, a velocidade e os LEDs.",
       "en": "Open the <strong>TUNER</strong> tab and choose the screen, the speed and the LEDs.",
       "es": "Abre la pestaña <strong>AFINADOR</strong> y elige la pantalla, la velocidad y los LEDs."
      },
      {
       "pt": "Num preset, configure um footswitch com o comando de afinador do aparelho (CC 31 no Kemper, CC 43 na Nano Cortex). Pisar nele abre o afinador; pisar em outro footswitch fecha.",
       "en": "In a preset, set up a footswitch with the device's tuner command (CC 31 on the Kemper, CC 43 on the Nano Cortex). Stepping on it opens the tuner; stepping on another footswitch closes it.",
       "es": "En un preset, configura un footswitch con el comando de afinador del equipo (CC 31 en el Kemper, CC 43 en la Nano Cortex). Pisarlo abre el afinador; pisar otro footswitch lo cierra."
      }
     ],
     "shot": "cfg-afinador",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › MODO AMIGÁVEL › AFINADOR",
      "en": "SETTINGS › FRIENDLY MODE › TUNER",
      "es": "CONFIGURACIÓN › MODO AMIGABLE › AFINADOR"
     },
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
        "pt": "<p>Acende os anéis enquanto o afinador está na tela. <strong>ALCANCE DO INDICADOR</strong>: <strong>TODOS OS LEDS</strong> ou só o <strong>SW DO AFINADOR</strong> (o footswitch que abriu o afinador). <strong>CORES DO INDICADOR</strong>: uma cor para <strong>AFINADO</strong>, <strong>PERTO</strong> e <strong>LONGE</strong>.</p>",
        "en": "<p>Lights the rings while the tuner is on screen. <strong>INDICATOR SCOPE</strong>: <strong>ALL LEDS</strong> or only the <strong>TUNER SW</strong> (the footswitch that opened the tuner). <strong>INDICATOR COLORS</strong>: one color for <strong>IN TUNE</strong>, <strong>CLOSE</strong> and <strong>FAR</strong>.</p>",
        "es": "<p>Enciende los anillos mientras el afinador está en pantalla. <strong>ALCANCE DEL INDICADOR</strong>: <strong>TODOS LOS LEDS</strong> o solo el <strong>SW DEL AFINADOR</strong> (el footswitch que abrió el afinador). <strong>COLORES DEL INDICADOR</strong>: un color para <strong>AFINADO</strong>, <strong>CERCA</strong> y <strong>LEJOS</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "Sem Kemper nem Nano",
        "en": "No Kemper or Nano",
        "es": "Sin Kemper ni Nano"
       },
       "type": {
        "pt": "aviso",
        "en": "notice",
        "es": "aviso"
       },
       "desc": {
        "pt": "<p>Sem nenhum dos dois no Modo Amigável, a aba mostra <strong>AFINADOR · SEM APARELHO</strong> e o botão <strong>ESCOLHER APARELHO</strong>, que volta para a primeira aba.</p>",
        "en": "<p>With neither of them in Friendly Mode, the tab shows <strong>TUNER · NO DEVICE</strong> and the <strong>PICK A DEVICE</strong> button, which goes back to the first tab.</p>",
        "es": "<p>Sin ninguno de los dos en el Modo Amigable, la pestaña muestra <strong>AFINADOR · SIN APARATO</strong> y el botón <strong>ELEGIR APARATO</strong>, que vuelve a la primera pestaña.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › MODO AMIGÁVEL › AVANÇADO",
      "en": "SETTINGS › FRIENDLY MODE › ADVANCED",
      "es": "CONFIGURACIÓN › MODO AMIGABLE › AVANZADO"
     }
    },
    {
     "id": "cfg-kemper",
     "title": {
      "pt": "AVANÇADO — Kemper Player e Nano Cortex",
      "en": "ADVANCED — Kemper Player and Nano Cortex",
      "es": "AVANZADO — Kemper Player y Nano Cortex"
     },
     "purpose": {
      "pt": "Escolhendo KEMPER PLAYER ou NANO CORTEX num canal, a aba AVANÇADO ganha um card com recursos que só existem para eles (marcado EXCLUSIVO), logo acima do aparelho personalizado.",
      "en": "When you choose KEMPER PLAYER or NANO CORTEX on a channel, the ADVANCED tab gets a card with features that only exist for them (marked EXCLUSIVE), right above the custom device.",
      "es": "Al elegir KEMPER PLAYER o NANO CORTEX en un canal, la pestaña AVANZADO recibe una tarjeta con funciones que solo existen para ellos (marcada EXCLUSIVO), justo encima del aparato personalizado."
     },
     "shot": "cfg-kemper",
     "mockTitle": {
      "pt": "MODO AMIGÁVEL › AVANÇADO — CARD KEMPER PLAYER",
      "en": "FRIENDLY MODE › ADVANCED — KEMPER PLAYER CARD",
      "es": "MODO AMIGABLE › AVANZADO — TARJETA KEMPER PLAYER"
     },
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
        "pt": "<p>Abre o editor do rig que está tocando (veja <strong>Editores de preset dos aparelhos</strong>). O nível do Player (I, II ou III) decide quais módulos o editor mostra.</p>",
        "en": "<p>Opens the editor for the rig that's playing (see <strong>Device preset editors</strong>). The Player level (I, II or III) decides which modules the editor shows.</p>",
        "es": "<p>Abre el editor del rig que está sonando (mira <strong>Editores de preset de los aparatos</strong>). El nivel del Player (I, II o III) decide qué módulos muestra el editor.</p>"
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
        "pt": "<p>Mostra na tela da controladora o nome do rig do Kemper (ou do preset da Nano Cortex) em vez do nome do preset da BFMiDi. Na Nano, o Cortex Cloud precisa estar desconectado. Com a Hotone Ampero II Stomp no USB Host, o card <strong>Ampero II Stomp</strong> tem o <strong>GET NAMES · AMPERO</strong> e o <strong>SEGUIR A AMPERO</strong>, que leva a controladora ao preset que chama o preset trocado no pé da Ampero.</p>",
        "en": "<p>Shows the Kemper rig name (or the Nano Cortex preset name) on the controller's screen instead of the BFMiDi preset name. On the Nano, Cortex Cloud must be disconnected. With the Hotone Ampero II Stomp on the USB Host, the <strong>Ampero II Stomp</strong> card has <strong>GET NAMES · AMPERO</strong> and <strong>FOLLOW THE AMPERO</strong>, which takes the controller to the preset that calls the preset changed on the Ampero's footswitches.</p>",
        "es": "<p>Muestra en la pantalla de la controladora el nombre del rig del Kemper (o del preset de la Nano Cortex) en lugar del nombre del preset de la BFMiDi. En la Nano, Cortex Cloud tiene que estar desconectado. Con la Hotone Ampero II Stomp en el USB Host, la tarjeta <strong>Ampero II Stomp</strong> tiene <strong>GET NAMES · AMPERO</strong> y <strong>SEGUIR LA AMPERO</strong>, que lleva la controladora al preset que llama al preset cambiado en el pie de la Ampero.</p>"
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
      }
     ],
     "notes": [
      {
       "pt": "O afinador desses aparelhos (tela, velocidade e LEDs) se ajusta na aba <strong>AFINADOR</strong>.",
       "en": "These devices' tuner (screen, speed and LEDs) is set up on the <strong>TUNER</strong> tab.",
       "es": "El afinador de estos equipos (pantalla, velocidad y LEDs) se ajusta en la pestaña <strong>AFINADOR</strong>."
      }
     ]
    },
    {
     "id": "cfg-footswitches",
     "title": {
      "pt": "FOOTSWITCHES — o que vale em qualquer preset",
      "en": "FOOTSWITCHES — what applies in any preset",
      "es": "FOOTSWITCHES — lo que vale en cualquier preset"
     },
     "purpose": {
      "pt": "Os controles que não pertencem a preset nenhum, em três abas: <strong>OPERAÇÃO</strong> (o modo de operação), <strong>SW GLOBAL</strong> (o botão LIVE, o SW6 e o SW GLOBAL) e <strong>EXTERNOS</strong> (o pedal de expressão e os footswitches externos).",
      "en": "The controls that don't belong to any preset, in three tabs: <strong>OPERATION</strong> (the operating mode), <strong>GLOBAL SW</strong> (the LIVE button, SW6 and the SW GLOBAL) and <strong>EXTERNAL</strong> (the expression pedal and the external footswitches).",
      "es": "Los controles que no pertenecen a ningún preset, en tres pestañas: <strong>OPERACIÓN</strong> (el modo de operación), <strong>SW GLOBAL</strong> (el botón LIVE, el SW6 y el SW GLOBAL) y <strong>EXTERNOS</strong> (el pedal de expresión y los footswitches externos)."
     },
     "shot": "cfg-footswitches",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › FOOTSWITCHES › SW GLOBAL",
      "en": "SETTINGS › FOOTSWITCHES › GLOBAL SW",
      "es": "CONFIGURACIÓN › FOOTSWITCHES › SW GLOBAL"
     },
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
        "pt": "aba SW GLOBAL",
        "en": "GLOBAL SW tab",
        "es": "pestaña SW GLOBAL"
       },
       "desc": {
        "pt": "<p>Nas placas com botão LIVE dedicado, <strong>Usar como SW GLOBAL 2</strong> aposenta a função de LIVE desse botão e o transforma num segundo SW GLOBAL.</p>",
        "en": "<p>On boards with a dedicated LIVE button, <strong>Use as GLOBAL SW 2</strong> retires that button's LIVE function and turns it into a second SW GLOBAL.</p>",
        "es": "<p>En las placas con botón LIVE dedicado, <strong>Usar como SW GLOBAL 2</strong> retira la función de LIVE de ese botón y lo convierte en un segundo SW GLOBAL.</p>"
       }
      },
      {
       "name": {
        "pt": "SW6 = SW GLOBAL",
        "en": "SW6 = GLOBAL SW",
        "es": "SW6 = SW GLOBAL"
       },
       "type": {
        "pt": "aba SW GLOBAL",
        "en": "GLOBAL SW tab",
        "es": "pestaña SW GLOBAL"
       },
       "desc": {
        "pt": "<p>Nas placas NANO e 6SW+ (que não têm SW GLOBAL dedicado) e na BFMIDI-2 6S, transforma o SW6 num SW GLOBAL. Ele deixa de chamar o preset 6 e sai também da chamada de presets e dos combos. Reinicia a controladora ao salvar.</p>",
        "en": "<p>On the NANO and 6SW+ boards (which have no dedicated GLOBAL SW) and on the BFMIDI-2 6S, turns SW6 into a GLOBAL SW. It stops calling preset 6 and is also removed from preset call and from the combos. The controller restarts when you save.</p>",
        "es": "<p>En las placas NANO y 6SW+ (que no tienen SW GLOBAL dedicado) y en la BFMIDI-2 6S, convierte el SW6 en un SW GLOBAL. Deja de llamar al preset 6 y también sale de la llamada de presets y de los combos. Reinicia la controladora al guardar.</p>"
       }
      },
      {
       "name": {
        "pt": "SW GLOBAL",
        "en": "SW GLOBAL",
        "es": "SW GLOBAL"
       },
       "type": {
        "pt": "aba SW GLOBAL",
        "en": "GLOBAL SW tab",
        "es": "pestaña SW GLOBAL"
       },
       "desc": {
        "pt": "<p>Um footswitch que vale em qualquer banco, preset ou modo, com os modos dos footswitches do preset — menos STEPS e CONTROL. O uso clássico é o tap tempo geral, o afinador ou um mute. Fechado, o card diz numa frase o que o botão faz e para onde manda; sem canal, avisa que ele ainda não manda nada. Toque em <strong>EDITAR</strong> para abrir.</p><p><strong>VOLTAR AO INÍCIO AO TROCAR DE PRESET</strong> devolve o LED e a tela ao estado inicial a cada troca de preset, sem mandar MIDI.</p><p>No <strong>SINGLE</strong> ele tem os três gestos, como nos footswitches do preset: CLICK, LONG CLICK e RECLICK, cada um com os seus comandos e a sua cor do anel.</p>",
        "en": "<p>A footswitch that works in any bank, preset or mode, with the same modes as the preset footswitches — except STEPS and CONTROL. The classic use is a global tap tempo, the tuner or a mute. Closed, the card says in one sentence what the button does and where it sends; with no channel, it warns that it doesn’t send anything yet. Tap <strong>EDIT</strong> to open it.</p><p><strong>RETURN TO START ON PRESET CHANGE</strong> returns the LED and the screen to their initial state on every preset change, without sending MIDI.</p><p>In <strong>SINGLE</strong> it has all three gestures, like the preset footswitches: CLICK, LONG CLICK and RECLICK, each with its own commands and ring color.</p>",
        "es": "<p>Un footswitch que vale en cualquier banco, preset o modo, con los modos de los footswitches del preset — menos STEPS y CONTROL. El uso clásico es el tap tempo general, el afinador o un mute. Cerrada, la tarjeta dice en una frase qué hace el botón y adónde envía; sin canal, avisa que todavía no envía nada. Toca <strong>EDITAR</strong> para abrirlo.</p><p><strong>VOLVER AL INICIO AL CAMBIAR DE PRESET</strong> devuelve el LED y la pantalla al estado inicial en cada cambio de preset, sin enviar MIDI.</p><p>En <strong>SINGLE</strong> tiene los tres gestos, como los footswitches del preset: CLICK, LONG CLICK y RECLICK, cada uno con sus comandos y su color del anillo.</p>"
       }
      },
      {
       "name": {
        "pt": "EXTERNAL SW1 e SW2",
        "en": "EXTERNAL SW1 and SW2",
        "es": "EXTERNAL SW1 y SW2"
       },
       "type": {
        "pt": "aba EXTERNOS",
        "en": "EXTERNAL tab",
        "es": "pestaña EXTERNOS"
       },
       "desc": {
        "pt": "<p>Os dois footswitches externos (entrada 2SW), sem LED, com os modos do SW GLOBAL e também o CONTROL e valendo em qualquer preset. Cada um pode ter um <strong>indicador na tela</strong> (sigla, cores e posição) e a mesma volta ao início ao trocar de preset. Também têm dois comandos exclusivos para navegar bancos em prévia. No <strong>SINGLE</strong> têm CLICK, LONG CLICK e RECLICK.</p>",
        "en": "<p>The two external footswitches (2SW input), with no LED, with the GLOBAL SW modes plus CONTROL and working in any preset. Each one can have an <strong>on-screen indicator</strong> (label, colors and position) and the same return to start on preset change. They also have two exclusive commands for browsing banks in preview. In <strong>SINGLE</strong> they have CLICK, LONG CLICK and RECLICK.</p>",
        "es": "<p>Los dos footswitches externos (entrada 2SW), sin LED, con los modos del SW GLOBAL y también el CONTROL y válidos en cualquier preset. Cada uno puede tener un <strong>indicador en pantalla</strong> (sigla, colores y posición) y la misma vuelta al inicio al cambiar de preset. También tienen dos comandos exclusivos para recorrer bancos en vista previa. En <strong>SINGLE</strong> tienen CLICK, LONG CLICK y RECLICK.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Os cards que dependem de hardware (botão LIVE, expressão, footswitches externos) só aparecem nos modelos que têm essas entradas; numa placa sem elas, a aba EXTERNOS explica isso.",
       "en": "The cards that depend on hardware (LIVE button, expression, external footswitches) only show up on models that have those inputs; on a board without them, the EXTERNAL tab says so.",
       "es": "Las tarjetas que dependen del hardware (botón LIVE, expresión, footswitches externos) solo aparecen en los modelos que tienen esas entradas; en una placa sin ellas, la pestaña EXTERNOS lo explica."
      }
     ]
    },
    {
     "id": "cfg-exp",
     "title": {
      "pt": "Expressão externa",
      "en": "External expression",
      "es": "Expresión externa"
     },
     "purpose": {
      "pt": "O pedal de expressão em três passos: ligar, escolher para onde ele manda e calibrar.",
      "en": "The expression pedal in three steps: turn it on, choose where it sends and calibrate it.",
      "es": "El pedal de expresión en tres pasos: encenderlo, elegir adónde envía y calibrarlo."
     },
     "howto": [
      {
       "pt": "Em <strong>FOOTSWITCHES › EXTERNOS</strong>, toque em <strong>EDITAR</strong> no card <strong>EXPRESSÃO EXTERNA</strong>. Fechado, o card já diz numa frase para onde o pedal manda e mostra o valor ao vivo.",
       "en": "In <strong>FOOTSWITCHES › EXTERNAL</strong>, tap <strong>EDIT</strong> on the <strong>EXTERNAL EXPRESSION</strong> card. Closed, the card already says in one sentence where the pedal sends and shows the live value.",
       "es": "En <strong>FOOTSWITCHES › EXTERNOS</strong>, toca <strong>EDITAR</strong> en la tarjeta <strong>EXPRESIÓN EXTERNA</strong>. Cerrada, la tarjeta ya dice en una frase adónde envía el pedal y muestra el valor en vivo."
      },
      {
       "pt": "Passo <strong>1 Ligar</strong>: ligue o pedal e salve — só depois de salvar a BFMiDi começa a ler. Passo <strong>2 Para onde vai</strong>: escolha o parâmetro (volume, wah, mix do delay…). Quando você usa um canal só, o card já sabe o aparelho; com mais de um aparelho, escolha antes o aparelho (o canal).",
       "en": "Step <strong>1 Turn on</strong>: turn the pedal on and save — the BFMiDi only starts reading after you save. Step <strong>2 Where it goes</strong>: choose the parameter (volume, wah, delay mix…). When you use a single channel, the card already knows the device; with more than one device, choose the device (the channel) first.",
       "es": "Paso <strong>1 Encender</strong>: enciende el pedal y guarda — la BFMiDi solo empieza a leer después de guardar. Paso <strong>2 Adónde va</strong>: elige el parámetro (volumen, wah, mix del delay…). Cuando usas un solo canal, la tarjeta ya sabe el equipo; con más de un equipo, elige antes el equipo (el canal)."
      },
      {
       "pt": "Passo <strong>3 CALIBRAÇÃO</strong>: recolha o pedal e toque em <strong>GRAVAR CALCANHAR</strong>; pise até o fim e toque em <strong>GRAVAR PONTA</strong>. O passo da vez fica destacado.",
       "en": "Step <strong>3 CALIBRATION</strong>: rock the pedal back and tap <strong>SAVE HEEL</strong>; push it all the way and tap <strong>SAVE TOE</strong>. The current step is highlighted.",
       "es": "Paso <strong>3 CALIBRACIÓN</strong>: lleva el pedal atrás y toca <strong>GRABAR TALÓN</strong>; písalo hasta el final y toca <strong>GRABAR PUNTA</strong>. El paso de turno queda resaltado."
      }
     ],
     "shot": "cfg-exp",
     "mockTitle": {
      "pt": "FOOTSWITCHES › EXTERNOS — EXPRESSÃO EXTERNA",
      "en": "FOOTSWITCHES › EXTERNAL — EXTERNAL EXPRESSION",
      "es": "FOOTSWITCHES › EXTERNOS — EXPRESIÓN EXTERNA"
     },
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › BANCOS",
      "en": "SETTINGS › BANKS",
      "es": "CONFIGURACIÓN › BANCOS"
     },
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
        "pt": "<p>Ligada, cada preset chamado pela controladora (pelo pé, pelo SEGUIR O KEMPER ou por um aparelho no USB Host) entra sozinho no modo LIVE depois do tempo escolhido, de 0,5 a 30 s. Chamar outro preset antes recomeça a contagem; trocar de preset pelo editor não conta.</p>",
        "en": "<p>When it's on, every preset the controller calls (by foot, by FOLLOW THE KEMPER or by a device on the USB Host) enters LIVE mode by itself after the chosen time, from 0.5 to 30 s. Calling another preset before that restarts the count; changing presets from the editor doesn't count.</p>",
        "es": "<p>Activada, cada preset que llama la controladora (con el pie, con SEGUIR EL KEMPER o desde un equipo en el USB Host) entra solo en el modo LIVE después del tiempo elegido, de 0,5 a 30 s. Llamar otro preset antes reinicia la cuenta; cambiar de preset desde el editor no cuenta.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › BANCOS › CHAMADA",
      "en": "SETTINGS › BANKS › PRESET CALL",
      "es": "CONFIGURACIÓN › BANCOS › LLAMADA"
     },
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
        "pt": "<p>Uma tabela: uma linha por footswitch e uma coluna por gesto — <strong>TOQUE</strong>, <strong>SEGURAR</strong> e <strong>PISAR DE NOVO</strong>. Toque numa célula e escolha a ação na lista que abre embaixo, cada uma com uma frase do que faz. TOQUE e SEGURAR valem em qualquer footswitch; PISAR DE NOVO é pisar outra vez no footswitch do preset que <em>já está tocando</em>, e só existe onde o toque é CHAMAR PRESET (nos outros a célula fica apagada).</p><p>De fábrica: toque = <strong>CHAMAR PRESET</strong>, segurar = <strong>ENTRAR EM MODO LIVE</strong> e pisar de novo = <strong>SUBIR BANCO</strong>. Um aviso no card diz se o pé consegue trocar de preset.</p>",
        "en": "<p>A table: one row per footswitch and one column per gesture — <strong>TAP</strong>, <strong>HOLD</strong> and <strong>PRESS AGAIN</strong>. Tap a cell and pick the action in the list that opens below, each with a sentence saying what it does. TAP and HOLD work on any footswitch; PRESS AGAIN means stepping again on the footswitch of the preset that’s <em>already playing</em>, and it only exists where the tap is CALL PRESET (elsewhere the cell is grayed out).</p><p>Factory defaults: tap = <strong>CALL PRESET</strong>, hold = <strong>ENTER LIVE MODE</strong> and press again = <strong>BANK UP</strong>. A notice on the card tells you whether your foot can change presets.</p>",
        "es": "<p>Una tabla: una fila por footswitch y una columna por gesto — <strong>TOQUE</strong>, <strong>MANTENER</strong> y <strong>PISAR DE NUEVO</strong>. Toca una celda y elige la acción en la lista que se abre abajo, cada una con una frase de lo que hace. TOQUE y MANTENER valen en cualquier footswitch; PISAR DE NUEVO es pisar otra vez el footswitch del preset que <em>ya está sonando</em>, y solo existe donde el toque es LLAMAR PRESET (en los demás la celda queda apagada).</p><p>De fábrica: toque = <strong>LLAMAR PRESET</strong>, mantener = <strong>ENTRAR EN MODO LIVE</strong> y pisar de nuevo = <strong>SUBIR BANCO</strong>. Un aviso en la tarjeta dice si el pie puede cambiar de preset.</p>"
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
        "pt": "<p><strong>CHAMAR PRESET</strong> (pisar de novo no preset que já toca sobe de banco), <strong>CHAMAR PRESET (BANCO ATUAL)</strong> (pisar de novo não faz nada), <strong>CHAMAR PRESET (BANCO ATUAL) RELOAD</strong> (pisar de novo recarrega o mesmo preset), <strong>PRÉVIA (STANDBY)</strong> (mostra o destino na tela sem trocar o som, e você confirma depois), <strong>SUBIR/DESCER BANCO</strong> (também <strong>EM PRÉVIA</strong>), <strong>SUBIR/DESCER PRESET</strong>, <strong>ENTRAR EM MODO LIVE</strong> (só no footswitch do preset ativo) e <strong>NENHUM</strong>. As ações <strong>SETLIST: …</strong> (PRÓXIMA/ANTERIOR PARTE, PRÓXIMA/ANTERIOR MÚSICA e CHAMAR PARTE) controlam o setlist da Tela Estendida — CHAMAR PARTE conta como trocar de preset. Em SEGURAR e em PISAR DE NOVO existe ainda o <strong>FAVORITO</strong>: ir direto para um banco e preset fixos, chegando em PRESET ou LIVE.</p><p>Pelo menos um gesto precisa trocar de preset (CHAMAR PRESET ou SUBIR/DESCER BANCO EM PRÉVIA) — senão não sobraria como trocar de preset com o pé. Por isso, quando só um gesto faz isso, a lista mostra as outras ações bloqueadas, com o motivo: ponha CHAMAR PRESET em outro gesto antes.</p>",
        "en": "<p><strong>CALL PRESET</strong> (pressing again on the preset already playing goes up a bank), <strong>CALL PRESET (CURRENT BANK)</strong> (pressing again does nothing), <strong>CALL PRESET (CURRENT BANK) RELOAD</strong> (pressing again reloads the same preset), <strong>PREVIEW (STANDBY)</strong> (shows the destination on screen without changing the sound, and you confirm afterward), <strong>BANK UP/DOWN</strong> (also <strong>IN PREVIEW</strong>), <strong>PRESET UP/DOWN</strong>, <strong>ENTER LIVE MODE</strong> (only on the active preset’s footswitch) and <strong>NONE</strong>. The <strong>SETLIST: …</strong> actions (NEXT/PREVIOUS PART, NEXT/PREVIOUS SONG and CALL PART) control the Extended Screen setlist — CALL PART counts as changing presets. On HOLD and PRESS AGAIN there’s also <strong>FAVORITE</strong>: go straight to a fixed bank and preset, arriving in PRESET or LIVE.</p><p>At least one gesture must change presets (CALL PRESET or BANK UP/DOWN IN PREVIEW) — otherwise there’d be no way left to change presets with your foot. That’s why, when only one gesture does it, the list shows the other actions locked, with the reason: put CALL PRESET on another gesture first.</p>",
        "es": "<p><strong>LLAMAR PRESET</strong> (pisar de nuevo en el preset que ya suena sube de banco), <strong>LLAMAR PRESET (BANCO ACTUAL)</strong> (pisar de nuevo no hace nada), <strong>LLAMAR PRESET (BANCO ACTUAL) RELOAD</strong> (pisar de nuevo recarga el mismo preset), <strong>VISTA PREVIA (STANDBY)</strong> (muestra el destino en pantalla sin cambiar el sonido, y confirmas después), <strong>SUBIR/BAJAR BANCO</strong> (también <strong>EN VISTA PREVIA</strong>), <strong>SUBIR/BAJAR PRESET</strong>, <strong>ENTRAR EN MODO LIVE</strong> (solo en el footswitch del preset activo) y <strong>NINGUNO</strong>. Las acciones <strong>SETLIST: …</strong> (PRÓXIMA/ANTERIOR PARTE, PRÓXIMA/ANTERIOR CANCIÓN y LLAMAR PARTE) controlan el setlist de la Pantalla Extendida — LLAMAR PARTE cuenta como cambiar de preset. En MANTENER y en PISAR DE NUEVO existe además el <strong>FAVORITO</strong>: ir directo a un banco y preset fijos, llegando en PRESET o en LIVE.</p><p>Al menos un gesto tiene que cambiar de preset (LLAMAR PRESET o SUBIR/BAJAR BANCO EN VISTA PREVIA) — si no, no quedaría forma de cambiar de preset con el pie. Por eso, cuando solo un gesto lo hace, la lista muestra las otras acciones bloqueadas, con el motivo: pon LLAMAR PRESET en otro gesto antes.</p>"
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › BANCOS › COMBOS",
      "en": "SETTINGS › BANKS › COMBOS",
      "es": "CONFIGURACIÓN › BANCOS › COMBOS"
     },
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
        "pt": "<p>Pisar dois footswitches juntos dispara uma ação. São dez pares — 1+2, 1+3, 1+4, 2+3, 2+4, 2+5, 3+4, 3+6, 4+5 e 5+6 —, cada um numa linha com o par desenhado no mapa dos footswitches da sua placa e uma frase do que a ação faz. A ação pode ser de navegação, PRÉVIA, <strong>LIGAR/DESLIGAR WI-FI</strong> ou <strong>ENTRAR/SAIR DO LIVE</strong>.</p><p>Combos valem no modo PRESET; o ENTRAR/SAIR DO LIVE continua valendo dentro do LIVE. E dentro do LIVE, <strong>segurar esse par meio segundo</strong> sai direto para o modo PRESET — mesmo com a layer 2 ligada.</p>",
        "en": "<p>Stepping on two footswitches together triggers an action. There are ten pairs — 1+2, 1+3, 1+4, 2+3, 2+4, 2+5, 3+4, 3+6, 4+5 and 5+6 —, each on its own row with the pair drawn on your board’s footswitch map and a sentence saying what the action does. The action can be navigation, PREVIEW, <strong>WI-FI ON/OFF</strong> or <strong>ENTER/EXIT LIVE</strong>.</p><p>Combos work in PRESET mode; ENTER/EXIT LIVE keeps working inside LIVE. And inside LIVE, <strong>holding that pair for half a second</strong> goes straight back to PRESET mode — even with layer 2 on.</p>",
        "es": "<p>Pisar dos footswitches juntos dispara una acción. Son diez pares — 1+2, 1+3, 1+4, 2+3, 2+4, 2+5, 3+4, 3+6, 4+5 y 5+6 —, cada uno en una fila con el par dibujado en el mapa de footswitches de tu placa y una frase de lo que hace la acción. La acción puede ser de navegación, VISTA PREVIA, <strong>ENCENDER/APAGAR WI-FI</strong> o <strong>ENTRAR/SALIR DEL LIVE</strong>.</p><p>Los combos valen en el modo PRESET; el ENTRAR/SALIR DEL LIVE sigue valiendo dentro del LIVE. Y dentro del LIVE, <strong>mantener ese par medio segundo</strong> sale directo al modo PRESET — incluso con la capa 2 activada.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Num footswitch que participa de um combo ativo, o SEGURAR demora um pouco mais — é a folga para você montar o par com os dois pés.",
       "en": "On a footswitch that’s part of an active combo, HOLD takes a little longer — that’s the slack that lets you land the pair with both feet.",
       "es": "En un footswitch que participa en un combo activo, el MANTENER tarda un poco más — es el margen para que armes el par con los dos pies."
      },
      {
       "pt": "Os combos vêm vazios de fábrica: o LIGAR/DESLIGAR WI-FI, por exemplo, precisa ser configurado aqui.",
       "en": "Combos come empty from the factory: WI-FI ON/OFF, for example, has to be set up here.",
       "es": "Los combos vienen vacíos de fábrica: ENCENDER/APAGAR WI-FI, por ejemplo, tiene que configurarse aquí."
      }
     ]
    },
    {
     "id": "cfg-tela",
     "title": {
      "pt": "TELA — design minimalista, Gig View, BPM, troca de preset e giro dos ícones",
      "en": "DISPLAY — minimalist design, Gig View, BPM, preset change and icon rotation",
      "es": "PANTALLA — diseño minimalista, Gig View, BPM, cambio de preset y giro de los íconos"
     },
     "purpose": {
      "pt": "O que a tela da controladora mostra em qualquer preset: as telas de cada modo, o card de BPM, o aviso de troca de preset e o giro dos ícones. O layout, as posições, o formato dos ícones e os nomes dos presets nos ícones ficam no <strong>CONFIGURAR DISPLAY</strong> de cada preset.",
      "en": "What the controller's screen shows in any preset: the screens of each mode, the BPM card, the preset change notice and the icon rotation. Layout, positions, icon shape and preset names on the icons are in each preset's <strong>CONFIGURE DISPLAY</strong>.",
      "es": "Lo que la pantalla de la controladora muestra en cualquier preset: las pantallas de cada modo, la tarjeta de BPM, el aviso de cambio de preset y el giro de los íconos. El layout, las posiciones, la forma de los íconos y los nombres de los presets en los íconos están en el <strong>CONFIGURAR PANTALLA</strong> de cada preset."
     },
     "shot": "cfg-tela",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › TELA",
      "en": "SETTINGS › DISPLAY",
      "es": "CONFIGURACIÓN › PANTALLA"
     },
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
        "pt": "<p>Troca o visual da tela do pedal por blocos lisos: cada footswitch mostra o desenho do modo, o nome e o que ele está fazendo. As opções ficam em três abas — <strong>CORES</strong> (tema, cor de destaque, inclusive a <strong>COR DO LED</strong> de cada footswitch, e cor da barra), <strong>BLOCOS</strong> (bloco aceso, barra, ícone, legenda, cantos, tamanho do ícone e do texto) e <strong>TELA</strong> (cabeçalho e tela PRESET) —, cada uma com um exemplo do resultado. O mesmo grupo aparece no <strong>CONFIGURAR DISPLAY</strong>, em VISUAL DA TELA: <strong>PADRÃO</strong>, <strong>MINIMALISTA</strong> ou <strong>HÍBRIDO</strong> (o minimalista com o ícone que você escolheu para cada footswitch).</p>",
        "en": "<p>Switches the pedal screen to flat blocks: each footswitch shows its mode drawing, its name and what it is doing. The options are in three tabs — <strong>COLORS</strong> (theme, accent color, including each footswitch's <strong>LED COLOR</strong>, and bar color), <strong>BLOCKS</strong> (lit block, bar, icon, caption, corners, icon and text size) and <strong>SCREEN</strong> (header and PRESET screen) —, each with a preview of the result. The same group is in <strong>CONFIGURE DISPLAY</strong>, under SCREEN LOOK: <strong>DEFAULT</strong>, <strong>MINIMALIST</strong> or <strong>HYBRID</strong> (minimalist with the icon you chose for each footswitch).</p>",
        "es": "<p>Cambia la pantalla del pedal por bloques lisos: cada footswitch muestra el dibujo del modo, el nombre y lo que está haciendo. Las opciones están en tres pestañas — <strong>COLORES</strong> (tema, color de acento, incluso el <strong>COLOR DEL LED</strong> de cada footswitch, y color de la barra), <strong>BLOQUES</strong> (bloque encendido, barra, ícono, leyenda, esquinas, tamaño del ícono y del texto) y <strong>PANTALLA</strong> (encabezado y pantalla PRESET) —, cada una con un ejemplo del resultado. El mismo grupo aparece en <strong>CONFIGURAR PANTALLA</strong>, en VISUAL DE LA PANTALLA: <strong>ESTÁNDAR</strong>, <strong>MINIMALISTA</strong> o <strong>HÍBRIDO</strong> (el minimalista con el ícono que elegiste para cada footswitch).</p>"
       }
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › LEDS › CORES",
      "en": "SETTINGS › LEDS › COLORS",
      "es": "CONFIGURACIÓN › LEDS › COLORES"
     },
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
        "pt": "<p>O que a cor significa no modo PRESET. <strong>POR LETRA</strong>: cada banco tem a sua cor. <strong>POR SWITCH</strong>: cada footswitch tem a sua.</p>",
        "en": "<p>What the color means in PRESET mode. <strong>BY LETTER</strong>: each bank has its own color. <strong>BY SWITCH</strong>: each footswitch has its own.</p>",
        "es": "<p>Lo que significa el color en el modo PRESET. <strong>POR LETRA</strong>: cada banco tiene su color. <strong>POR SWITCH</strong>: cada footswitch tiene el suyo.</p>"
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › IMAGENS",
      "en": "SETTINGS › IMAGES",
      "es": "CONFIGURACIÓN › IMÁGENES"
     },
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
     ]
    },
    {
     "id": "cfg-hardware",
     "title": {
      "pt": "HARDWARE — modelo, tempos de disparo e memória",
      "en": "HARDWARE — model, send timing and memory",
      "es": "HARDWARE — modelo, tiempos de envío y memoria"
     },
     "purpose": {
      "pt": "Dizer à controladora qual placa ela é, ajustar o ritmo do envio MIDI e acompanhar a memória. Três abas: <strong>MODELO</strong>, <strong>TEMPOS</strong> e <strong>MEMÓRIA</strong>.",
      "en": "Tell the controller which board it is, adjust the pace of MIDI sending and keep an eye on memory. Three tabs: <strong>MODEL</strong>, <strong>TIMING</strong> and <strong>MEMORY</strong>.",
      "es": "Decirle a la controladora qué placa es, ajustar el ritmo del envío MIDI y seguir el uso de la memoria. Tres pestañas: <strong>MODELO</strong>, <strong>TIEMPOS</strong> y <strong>MEMORIA</strong>."
     },
     "shot": "cfg-hardware",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › HARDWARE",
      "en": "SETTINGS › HARDWARE",
      "es": "CONFIGURACIÓN › HARDWARE"
     },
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
        "pt": "TEMPOS DE DISPARO",
        "en": "SEND TIMING",
        "es": "TIEMPOS DE ENVÍO"
       },
       "type": {
        "pt": "aba TEMPOS",
        "en": "TIMING tab",
        "es": "pestaña TIEMPOS"
       },
       "desc": {
        "pt": "<p>Para aparelhos que perdem mensagens chegando rápido demais. <strong>Pausa entre HEADER e LIVE</strong>: espera entre o PC/extras do preset e o estado inicial dos footswitches. <strong>Pausa por canal</strong>: intervalo mínimo entre duas mensagens para um canal (um Bank Select + PC conta como uma só).</p><p>Use o mínimo que resolver: durante a pausa a controladora espera, e um pedal de expressão nesse canal fica “degrau”.</p>",
        "en": "<p>For devices that miss messages arriving too fast. <strong>Pause between HEADER and LIVE</strong>: a wait between the preset's PC/extras and the initial state of the footswitches. <strong>Per-channel pause</strong>: the minimum interval between two messages to one channel (a Bank Select + PC counts as one).</p><p>Use the smallest value that fixes it: during the pause the controller waits, and an expression pedal on that channel becomes “steppy”.</p>",
        "es": "<p>Para equipos que pierden mensajes que llegan demasiado rápido. <strong>Pausa entre HEADER y LIVE</strong>: espera entre el PC/extras del preset y el estado inicial de los footswitches. <strong>Pausa por canal</strong>: intervalo mínimo entre dos mensajes para un canal (un Bank Select + PC cuenta como uno solo).</p><p>Usa el mínimo que lo resuelva: durante la pausa la controladora espera, y un pedal de expresión en ese canal queda “escalonado”.</p>"
       }
      },
      {
       "name": {
        "pt": "USB PARA MIDI OUT",
        "en": "USB TO MIDI OUT",
        "es": "USB A MIDI OUT"
       },
       "type": {
        "pt": "aba TEMPOS",
        "en": "TIMING tab",
        "es": "pestaña TIEMPOS"
       },
       "desc": {
        "pt": "<p>Ligado, o MIDI que o computador manda pela porta USB da controladora (Reaper, Ableton ou outro DAW) sai pelo <strong>MIDI OUT</strong> (TRS/DIN5) e chega também aos pedais do <strong>USB HOST</strong>, pelo filtro de canal de cada um. Passam PC, CC, notas e clock; SysEx não passa. Vem desligado. Uma rajada de até umas 300 mensagens mandadas de uma vez sai inteira, na ordem; se o computador mandar sem parar mais rápido do que o fio do MIDI leva (umas 1.000 por segundo), o resto espera na própria USB, e a controladora continua respondendo aos footswitches.</p><p>A controladora só repassa: um PC do computador não troca o preset dela. No DAW, não devolva para a BFMiDi o que ela mesma envia, senão as mensagens saem em dobro. Com um Kemper no MODO AMIGÁVEL o repasse fica parado, porque a porta USB é do Kemper.</p>",
        "en": "<p>When on, the MIDI the computer sends through the controller's USB port (Reaper, Ableton or another DAW) goes out on <strong>MIDI OUT</strong> (TRS/DIN5) and also reaches the <strong>USB HOST</strong> pedals, through each pedal's channel filter. PC, CC, notes and clock pass; SysEx does not. It is off by default. A burst of up to about 300 messages sent at once goes out whole and in order; if the computer keeps sending faster than the MIDI cable carries (about 1,000 per second), the rest waits on the USB itself, and the controller keeps answering the footswitches.</p><p>The controller only passes it along: a PC from the computer does not change its preset. In the DAW, do not send back to the BFMiDi what it sends itself, or messages go out twice. With a Kemper in FRIENDLY MODE the pass-through is paused, because the USB port belongs to the Kemper.</p>",
        "es": "<p>Activado, el MIDI que el ordenador envía por el puerto USB de la controladora (Reaper, Ableton u otro DAW) sale por <strong>MIDI OUT</strong> (TRS/DIN5) y llega también a los pedales del <strong>USB HOST</strong>, por el filtro de canal de cada uno. Pasan PC, CC, notas y clock; SysEx no pasa. Viene desactivado. Una ráfaga de hasta unos 300 mensajes enviados de una vez sale entera y en orden; si el ordenador envía sin parar más rápido de lo que lleva el cable MIDI (unos 1.000 por segundo), el resto espera en el propio USB, y la controladora sigue respondiendo a los footswitches.</p><p>La controladora solo reenvía: un PC del ordenador no cambia su preset. En el DAW, no devuelvas a la BFMiDi lo que ella misma envía, o los mensajes salen duplicados. Con un Kemper en MODO AMIGABLE el reenvío queda parado, porque el puerto USB es del Kemper.</p>"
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › WIFI › CONECTAR",
      "en": "SETTINGS › WIFI › CONNECT",
      "es": "CONFIGURACIÓN › WIFI › CONECTAR"
     },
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
        "pt": "<p>O celular não precisa trocar de rede para editar, e você continua com internet. Nas placas S3 é também o caminho para atualizar sem cabo.</p>",
        "en": "<p>Your phone doesn't have to switch networks to edit, and you keep your internet connection. On S3 boards it's also the way to update without a cable.</p>",
        "es": "<p>El celular no necesita cambiar de red para editar, y sigues con internet. En las placas S3 es también el camino para actualizar sin cable.</p>"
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › HOST",
      "en": "SETTINGS › HOST",
      "es": "CONFIGURACIÓN › HOST"
     },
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
        "pt": "<p>Quantos aparelhos estão conectados, se o módulo está respondendo e a versão do firmware dele, com um botão que leva a <strong>ATUALIZAR</strong>.</p>",
        "en": "<p>How many devices are connected, whether the module is responding and its firmware version, with a button that takes you to <strong>UPDATES</strong>.</p>",
        "es": "<p>Cuántos equipos están conectados, si el módulo está respondiendo y la versión de su firmware, con un botón que lleva a <strong>ACTUALIZAR</strong>.</p>"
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
        "pt": "<p>Fabricante, produto, porta do hub, ID USB, status e o <strong>canal</strong> que aquele aparelho escuta. <strong>Cada aparelho tem o seu canal</strong>: mudar o da GP-5 não mexe no de outro pedal. O canal fica guardado pelo modelo do aparelho — dois pedais iguais dividem o mesmo canal —, e o pedal que nunca teve um canal escolhido segue o filtro padrão. Desde o USB Host 4.12 o filtro padrão vem <strong>desligado</strong>: o pedal recebe todos os canais, com o canal original, e quem escolhe o canal é o próprio pedal. Ligue o <strong>FILTRO DO USB HOST</strong> no card só nos aparelhos que não têm canal MIDI próprio, como GP-5, GP-50 e TONEX ONE. Com o filtro ligado num canal, o MIDI que esse pedal devolve sai na controladora nesse mesmo canal. Com um USB Host anterior ao 4.0, os pedais MIDI comuns dividem um filtro só, e o card avisa. GP-5, TONEX ONE e Nano Cortex ganham o botão <strong>EDITAR PRESET</strong>.</p><p>Se o filtro deixa passar só um canal e o aparelho está em outro no Modo Amigável (ou os seus comandos saem em outro), o card avisa que nada chega a ele e oferece <strong>AJUSTAR O FILTRO PARA O CANAL n</strong>.</p>",
        "en": "<p>Manufacturer, product, hub port, USB ID, status and the <strong>channel</strong> that device listens on. <strong>Each device has its own channel</strong>: changing the GP-5's doesn't touch another pedal's. The channel is kept by device model — two identical pedals share the same channel —, and a pedal that never had a channel chosen follows the default filter. Since USB Host 4.12 the default filter is <strong>off</strong>: the pedal gets every channel, with the original channel, and the pedal itself picks its channel. Turn on <strong>USB HOST FILTER</strong> in the card only for devices without a MIDI channel of their own, like the GP-5, GP-50 and TONEX ONE. With the filter on one channel, the MIDI that pedal sends back comes out of the controller on that same channel. With a USB Host older than 4.0, regular MIDI pedals share a single filter, and the card says so. GP-5, TONEX ONE and Nano Cortex get the <strong>EDIT PRESET</strong> button.</p><p>If the filter only lets one channel through and the device is on another one in Friendly Mode (or your commands go out on another one), the card warns that nothing reaches it and offers <strong>SET THE FILTER TO CHANNEL n</strong>.</p>",
        "es": "<p>Fabricante, producto, puerto del hub, ID USB, estado y el <strong>canal</strong> que escucha ese equipo. <strong>Cada equipo tiene su propio canal</strong>: cambiar el de la GP-5 no toca el de otro pedal. El canal se guarda por modelo del equipo — dos pedales iguales comparten el mismo canal —, y el pedal que nunca tuvo un canal elegido sigue el filtro predeterminado. Desde el USB Host 4.12 el filtro predeterminado viene <strong>desactivado</strong>: el pedal recibe todos los canales, con el canal original, y el propio pedal elige su canal. Activa el <strong>FILTRO DEL USB HOST</strong> en la tarjeta solo en los equipos que no tienen canal MIDI propio, como GP-5, GP-50 y TONEX ONE. Con el filtro en un canal, el MIDI que ese pedal devuelve sale de la controladora en ese mismo canal. Con un USB Host anterior a la 4.0, los pedales MIDI comunes comparten un solo filtro, y la tarjeta lo avisa. GP-5, TONEX ONE y Nano Cortex tienen el botón <strong>EDITAR PRESET</strong>.</p><p>Si el filtro deja pasar un solo canal y el equipo está en otro en el Modo Amigable (o tus comandos salen en otro), la tarjeta avisa que no le llega nada y ofrece <strong>AJUSTAR EL FILTRO AL CANAL n</strong>.</p>"
       }
      },
      {
       "name": {
        "pt": "AVANÇADO",
        "en": "ADVANCED",
        "es": "AVANZADO"
       },
       "type": {
        "pt": "aba APARELHOS",
        "en": "DEVICES tab",
        "es": "pestaña APARATOS"
       },
       "desc": {
        "pt": "<p>Para quando um aparelho aparece na lista e <strong>não obedece</strong>. Abre uma janela com tudo o que o USB Host sabe dele: número de série, versão, as interfaces que ele anuncia, qual o host está usando e quantas mensagens ele <strong>aceitou</strong>, quantas deram <strong>erro</strong> e quantas ele mandou de volta. No alto ficam os avisos do que chamou atenção, em linguagem simples.</p><p><strong>Importante:</strong> o USB Host manda todo comando no <strong>canal 1</strong>. O canal escolhido na controladora só decide qual aparelho recebe. Por isso o aparelho ligado no USB Host precisa estar no canal 1 ou em omni.</p><p><strong>Testes</strong> (cada um manda a mensagem só para aquele aparelho, exatamente como você escolher): <strong>ENVIAR</strong> um PC ou CC; <strong>VARRER AS 16 PORTAS</strong> e <strong>VARRER OS 16 CANAIS</strong>, olhando o aparelho para ver em qual ele reage; <strong>PEDIR IDENTIDADE</strong>, que mostra a versão do firmware quando o aparelho responde; <strong>ESCUTAR 10 s</strong>, que mostra o que ele manda; <strong>TESTAR ESTA INTERFACE</strong> e <strong>REABRIR COM SET_INTERFACE</strong>, para aparelhos com mais de uma interface MIDI. O preset ou o efeito do aparelho pode mudar durante os testes.</p><p><strong>Ajuste gravado deste aparelho:</strong> quando um teste mostra o que faz o aparelho reagir, grave ali a porta MIDI, a interface, o SET_INTERFACE ou <em>não mandar Bank Select</em>. O ajuste fica guardado no USB Host para aquele modelo e vale em todo comando. <strong>APAGAR AJUSTE</strong> volta ao padrão.</p><p><strong>COPIAR RELATÓRIO</strong> copia tudo em texto para mandar ao suporte. O relatório dos aparelhos que você abriu também vai dentro do <strong>backup</strong> feito em seguida.</p><p>Precisa da controladora e do USB Host atualizados (USB Host 4.2 ou mais novo).</p>",
        "en": "<p>For when a device shows up in the list and <strong>does not obey</strong>. It opens a window with everything the USB Host knows about it: serial number, version, the interfaces it announces, which one the host is using and how many messages it <strong>accepted</strong>, how many <strong>failed</strong> and how many it sent back. At the top are the warnings about what stood out, in plain language.</p><p><strong>Important:</strong> the USB Host sends every command on <strong>channel 1</strong>. The channel chosen on the controller only decides which device receives it. So a device on the USB Host must be on channel 1 or omni.</p><p><strong>Tests</strong> (each one sends the message only to that device, exactly as you choose): <strong>SEND</strong> a PC or CC; <strong>SWEEP THE 16 PORTS</strong> and <strong>SWEEP THE 16 CHANNELS</strong>, watching the device to see on which one it reacts; <strong>ASK IDENTITY</strong>, which shows the firmware version when the device answers; <strong>LISTEN 10 s</strong>, which shows what it sends; <strong>TEST THIS INTERFACE</strong> and <strong>REOPEN WITH SET_INTERFACE</strong>, for devices with more than one MIDI interface. The device preset or effect may change during the tests.</p><p><strong>Saved setting for this device:</strong> when a test shows what makes the device react, save the MIDI port, the interface, SET_INTERFACE or <em>do not send Bank Select</em> there. The setting is stored in the USB Host for that model and applies to every command. <strong>ERASE SETTING</strong> goes back to the default.</p><p><strong>COPY REPORT</strong> copies everything as text to send to support. The report of the devices you opened also goes inside the <strong>backup</strong> made right after.</p><p>It needs the controller and the USB Host up to date (USB Host 4.2 or newer).</p>",
        "es": "<p>Para cuando un equipo aparece en la lista y <strong>no obedece</strong>. Abre una ventana con todo lo que el USB Host sabe de él: número de serie, versión, las interfaces que anuncia, cuál está usando el host y cuántos mensajes <strong>aceptó</strong>, cuántos dieron <strong>error</strong> y cuántos envió de vuelta. Arriba están los avisos de lo que llamó la atención, en lenguaje sencillo.</p><p><strong>Importante:</strong> el USB Host envía todos los comandos por el <strong>canal 1</strong>. El canal elegido en la controladora solo decide qué equipo lo recibe. Por eso el equipo conectado al USB Host debe estar en el canal 1 o en omni.</p><p><strong>Pruebas</strong> (cada una envía el mensaje solo a ese equipo, tal como lo elijas): <strong>ENVIAR</strong> un PC o CC; <strong>RECORRER LOS 16 PUERTOS</strong> y <strong>RECORRER LOS 16 CANALES</strong>, mirando el equipo para ver en cuál reacciona; <strong>PEDIR IDENTIDAD</strong>, que muestra la versión del firmware cuando el equipo responde; <strong>ESCUCHAR 10 s</strong>, que muestra lo que envía; <strong>PROBAR ESTA INTERFAZ</strong> y <strong>REABRIR CON SET_INTERFACE</strong>, para equipos con más de una interfaz MIDI. El preset o el efecto del equipo puede cambiar durante las pruebas.</p><p><strong>Ajuste guardado de este equipo:</strong> cuando una prueba muestra qué hace reaccionar al equipo, guarda ahí el puerto MIDI, la interfaz, el SET_INTERFACE o <em>no enviar Bank Select</em>. El ajuste queda guardado en el USB Host para ese modelo y vale en todos los comandos. <strong>BORRAR AJUSTE</strong> vuelve al valor por defecto.</p><p><strong>COPIAR INFORME</strong> copia todo en texto para enviarlo al soporte. El informe de los equipos que abriste también va dentro del <strong>backup</strong> hecho a continuación.</p><p>Necesita la controladora y el USB Host actualizados (USB Host 4.2 o más nuevo).</p>"
       }
      },
      {
       "name": {
        "pt": "MIDI BFMIDI (host → controladora)",
        "en": "BFMiDi MIDI (host → controller)",
        "es": "MIDI BFMiDi (host → controladora)"
       },
       "type": {
        "pt": "aba MIDI",
        "en": "MIDI tab",
        "es": "pestaña MIDI"
       },
       "desc": {
        "pt": "<p><strong>Habilitar MIDI reverso</strong> repete o MIDI que chega dos aparelhos plugados nas saídas da controladora (USB DEVICE e DIN5), como um thru/merge. <strong>MIDI Control Host BFMIDI</strong> deixa um aparelho plugado comandar a BFMiDi (chamar presets e bancos, entrar no LIVE).</p>",
        "en": "<p><strong>Enable reverse MIDI</strong> repeats the MIDI coming from the plugged-in devices on the controller’s outputs (USB DEVICE and DIN5), like a thru/merge. <strong>BFMIDI MIDI Control Host</strong> lets a plugged-in device control the BFMiDi (call presets and banks, enter LIVE).</p>",
        "es": "<p><strong>Habilitar MIDI reverso</strong> repite el MIDI que llega de los equipos conectados en las salidas de la controladora (USB DEVICE y DIN5), como un thru/merge. <strong>MIDI Control Host BFMIDI</strong> deja que un equipo conectado controle la BFMiDi (llamar presets y bancos, entrar en LIVE).</p>"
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
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › BLUETOOTH › FUNÇÃO",
      "en": "SETTINGS › BLUETOOTH › FUNCTION",
      "es": "CONFIGURACIÓN › BLUETOOTH › FUNCIÓN"
     },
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
        "pt": "<p>A controladora procura um pedal Bluetooth MIDI que esteja anunciando e conecta nele, para ganhar footswitches sem fio.</p>",
        "en": "<p>The controller looks for a Bluetooth MIDI pedal that's advertising and connects to it, so you get wireless footswitches.</p>",
        "es": "<p>La controladora busca un pedal Bluetooth MIDI que se esté anunciando y se conecta a él, para sumar footswitches inalámbricos.</p>"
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
     ]
    },
    {
     "id": "cfg-editor",
     "title": {
      "pt": "EDITOR — salvamento, tema, idioma e atalhos",
      "en": "EDITOR — saving, theme, language and shortcuts",
      "es": "EDITOR — guardado, tema, idioma y atajos"
     },
     "purpose": {
      "pt": "Ajustes do editor, não da controladora: eles ficam no aparelho onde você abriu. Três abas: <strong>GERAL</strong>, <strong>APARÊNCIA</strong> e <strong>ATALHOS</strong>.",
      "en": "Settings for the editor, not the controller: they stay on the device where you opened it. Three tabs: <strong>GENERAL</strong>, <strong>APPEARANCE</strong> and <strong>SHORTCUTS</strong>.",
      "es": "Ajustes del editor, no de la controladora: quedan en el dispositivo donde lo abriste. Tres pestañas: <strong>GENERAL</strong>, <strong>APARIENCIA</strong> y <strong>ATAJOS</strong>."
     },
     "shot": "cfg-editor",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › EDITOR › ATALHOS",
      "en": "SETTINGS › EDITOR › SHORTCUTS",
      "es": "CONFIGURACIÓN › EDITOR › ATAJOS"
     },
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
        "pt": "<p>Nos aplicativos e no site. <strong>ABRIR EM</strong>: <strong>PERGUNTAR AO ABRIR</strong> (o padrão: a cada abertura você escolhe PALCO ou SETLIST), <strong>PALCO BFMIDI</strong>, <strong>PALCO ESPECIAL</strong>, <strong>SETLIST</strong> ou <strong>O ÚLTIMO USADO</strong>. <strong>INICIAR TELA ESTENDIDA AUTOMATICAMENTE</strong>: ligado, o app já abre na Tela Estendida; para voltar ao editor, é só sair do palco.</p>",
        "en": "<p>In the apps and on the website. <strong>OPEN ON</strong>: <strong>ASK WHEN OPENING</strong> (the default: each time you choose STAGE or SETLIST), <strong>BFMIDI STAGE</strong>, <strong>SPECIAL STAGE</strong>, <strong>SETLIST</strong> or <strong>LAST USED</strong>. <strong>START EXTENDED SCREEN AUTOMATICALLY</strong>: when on, the app opens straight on the Extended Screen; to get back to the editor, just leave the stage.</p>",
        "es": "<p>En las apps y en el sitio. <strong>ABRIR EN</strong>: <strong>PREGUNTAR AL ABRIR</strong> (el predeterminado: cada vez eliges ESCENARIO o SETLIST), <strong>ESCENARIO BFMIDI</strong>, <strong>ESCENARIO ESPECIAL</strong>, <strong>SETLIST</strong> o <strong>EL ÚLTIMO USADO</strong>. <strong>INICIAR PANTALLA EXTENDIDA AUTOMÁTICAMENTE</strong>: encendido, la app abre directo en la Pantalla Extendida; para volver al editor, solo sal del escenario.</p>"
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
        "pt": "<p><strong>CLARO</strong> ou <strong>ESCURO</strong>.</p>",
        "en": "<p><strong>LIGHT</strong> or <strong>DARK</strong>.</p>",
        "es": "<p><strong>CLARO</strong> u <strong>OSCURO</strong>.</p>"
       }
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
        "pt": "<p>Português, English ou Español. A tela da controladora permanece em inglês.</p>",
        "en": "<p>Português, English or Español. The controller's screen stays in English.</p>",
        "es": "<p>Português, English o Español. La pantalla de la controladora permanece en inglés.</p>"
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
        "pt": "<p>Um interruptor para cada destino do menu: os ligados viram botões no card PRINCIPAL. A TELA ESTENDIDA e os editores dos aparelhos plugados aparecem sempre, antes dos seus atalhos.</p>",
        "en": "<p>One switch for each menu destination: the ones that are on become buttons on the MAIN card. EXTENDED SCREEN and the editors for plugged-in devices always appear, before your shortcuts.</p>",
        "es": "<p>Un interruptor para cada destino del menú: los activados se convierten en botones en la tarjeta PRINCIPAL. La PANTALLA EXTENDIDA y los editores de los equipos conectados aparecen siempre, antes de tus atajos.</p>"
       }
      }
     ]
    },
    {
     "id": "cfg-atualizar",
     "title": {
      "pt": "ATUALIZAR — a controladora",
      "en": "UPDATES — the controller",
      "es": "ACTUALIZAR — la controladora"
     },
     "purpose": {
      "pt": "Manter a BFMiDi em dia. A tela verifica sozinha ao abrir e, havendo novidade, um botão resolve tudo.",
      "en": "Keep the BFMiDi up to date. The screen checks on its own when it opens and, if there's something new, one button takes care of everything.",
      "es": "Mantener la BFMiDi al día. La pantalla verifica sola al abrirse y, si hay novedades, un botón resuelve todo."
     },
     "howto": [
      {
       "pt": "Abra <strong>CONFIGURAÇÕES › ATUALIZAR</strong>. A verificação começa sozinha.",
       "en": "Open <strong>SETTINGS › UPDATES</strong>. The check starts on its own.",
       "es": "Abre <strong>CONFIGURACIÓN › ACTUALIZAR</strong>. La verificación empieza sola."
      },
      {
       "pt": "Havendo versão nova, responda ao guia — pelo cabo ele confirma o cabo na porta DEVICE e pergunta se deve fazer backup dos presets — e toque em <strong>ATUALIZAR A BFMiDi</strong> (ou <strong>ATUALIZAR TUDO</strong>, nas placas sem USB Host).",
       "en": "If there's a new version, answer the guide — over the cable it confirms the cable in the DEVICE port and asks whether to back up the presets — and tap <strong>UPDATE THE BFMiDi</strong> (or <strong>UPDATE EVERYTHING</strong>, on boards without USB Host).",
       "es": "Si hay una versión nueva, responde la guía — por cable confirma el cable en el puerto DEVICE y pregunta si debe hacer copia de los presets — y toca <strong>ACTUALIZAR LA BFMiDi</strong> (o <strong>ACTUALIZAR TODO</strong>, en las placas sin USB Host)."
      },
      {
       "pt": "Pelo cabo, o navegador pode pedir para autorizar a porta da controladora no meio da gravação — o card pisca avisando e mostra qual escolher. Não tire o cabo até o fim.",
       "en": "Over the cable, the browser may ask you to authorize the controller's port in the middle of flashing — the card blinks to warn you and shows which one to choose. Don't unplug the cable until it's done.",
       "es": "Por cable, el navegador puede pedirte que autorices el puerto de la controladora en medio de la grabación — la tarjeta parpadea para avisarte y muestra cuál elegir. No quites el cable hasta el final."
      }
     ],
     "shot": "cfg-atualizar",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › ATUALIZAR — ABA 1",
      "en": "SETTINGS › UPDATES — TAB 1",
      "es": "CONFIGURACIÓN › ACTUALIZAR — PESTAÑA 1"
     },
     "fields": [
      {
       "name": {
        "pt": "As duas abas",
        "en": "The two tabs",
        "es": "Las dos pestañas"
       },
       "type": {
        "pt": "placas com USB Host",
        "en": "boards with USB Host",
        "es": "placas con USB Host"
       },
       "desc": {
        "pt": "<p><strong>1 BFMiDi</strong> é a controladora; <strong>2 USB HOST</strong> é o módulo USB Host. São atualizações separadas, feitas nessa ordem.</p>",
        "en": "<p><strong>1 BFMiDi</strong> is the controller; <strong>2 USB HOST</strong> is the USB Host module. They're separate updates, done in that order.</p>",
        "es": "<p><strong>1 BFMiDi</strong> es la controladora; <strong>2 USB HOST</strong> es el módulo USB Host. Son actualizaciones separadas, hechas en ese orden.</p>"
       }
      },
      {
       "name": {
        "pt": "Pelo cabo ou pela rede",
        "en": "By cable or over the network",
        "es": "Por cable o por la red"
       },
       "type": {
        "pt": "caminho",
        "en": "path",
        "es": "camino"
       },
       "desc": {
        "pt": "<p><strong>Pelo cabo</strong> (Chrome ou Edge no computador, ou os apps de Mac e Windows) funciona em qualquer modelo. <strong>Pela rede</strong> (OTA) funciona nas placas S3 com o pedal na sua rede de casa.</p>",
        "en": "<p><strong>By cable</strong> (Chrome or Edge on a computer, or the Mac and Windows apps) works on any model. <strong>Over the network</strong> (OTA) works on S3 boards with the pedal on your home network.</p>",
        "es": "<p><strong>Por cable</strong> (Chrome o Edge en la computadora, o las apps de Mac y Windows) funciona en cualquier modelo. <strong>Por la red</strong> (OTA) funciona en las placas S3 con el pedal en tu red de casa.</p>"
       }
      },
      {
       "name": {
        "pt": "Backup dos presets",
        "en": "Preset backup",
        "es": "Copia de los presets"
       },
       "type": {
        "pt": "pergunta",
        "en": "question",
        "es": "pregunta"
       },
       "desc": {
        "pt": "<p>A gravação por cabo substitui a memória do pedal, por isso o guia pergunta <strong>Fazer backup dos presets?</strong> antes de liberar o botão. <strong>SIM</strong>: o editor guarda os seus presets, imagens, ícones e aparelhos personalizados antes de gravar e devolve tudo depois. <strong>NÃO</strong>: a controladora volta com o pacote de fábrica. Pela rede nada é apagado, e o guia não aparece.</p>",
        "en": "<p>Flashing by cable replaces the pedal's memory, so the guide asks <strong>Back up the presets?</strong> before enabling the button. <strong>YES</strong>: the editor saves your presets, images, icons and custom devices before flashing and puts everything back afterward. <strong>NO</strong>: the controller comes back with the factory package. Over the network nothing is erased, and the guide doesn't show up.</p>",
        "es": "<p>La grabación por cable reemplaza la memoria del pedal, por eso la guía pregunta <strong>¿Hacer copia de los presets?</strong> antes de habilitar el botón. <strong>SÍ</strong>: el editor guarda tus presets, imágenes, íconos y aparatos personalizados antes de grabar y devuelve todo después. <strong>NO</strong>: la controladora vuelve con el paquete de fábrica. Por la red no se borra nada, y la guía no aparece.</p>"
       }
      },
      {
       "name": {
        "pt": "Estados e botões",
        "en": "States and buttons",
        "es": "Estados y botones"
       },
       "type": {
        "pt": "status",
        "en": "status",
        "es": "estado"
       },
       "desc": {
        "pt": "<p><strong>BFMiDi atualizada</strong> (ou <strong>Equipamento atualizado</strong>, nas placas sem USB Host), <strong>Atualização disponível</strong> ou <strong>Sem verificação</strong> (sem internet). <strong>VERIFICAR DE NOVO</strong> refaz a consulta; <strong>FORCE UPDATE</strong> reinstala a versão atual. Quem baixa da internet é o seu aparelho, não o pedal; um computador que já atualizou antes guarda uma cópia e consegue atualizar até sem internet.</p>",
        "en": "<p><strong>BFMiDi up to date</strong> (or <strong>Equipment up to date</strong>, on boards without a USB Host), <strong>Update available</strong> or <strong>Not checked</strong> (no internet). <strong>CHECK AGAIN</strong> runs the check again; <strong>FORCE UPDATE</strong> reinstalls the current version. Your device does the downloading, not the pedal; a computer that has updated before keeps a copy and can update even without internet.</p>",
        "es": "<p><strong>BFMiDi actualizada</strong> (o <strong>Equipo actualizado</strong>, en las placas sin USB Host), <strong>Actualización disponible</strong> o <strong>Sin verificación</strong> (sin internet). <strong>VERIFICAR DE NUEVO</strong> repite la consulta; <strong>FORCE UPDATE</strong> reinstala la versión actual. Quien descarga de internet es tu dispositivo, no el pedal; una computadora que ya actualizó antes guarda una copia y puede actualizar incluso sin internet.</p>"
       }
      },
      {
       "name": {
        "pt": "A tela do pedal durante a atualização",
        "en": "The pedal screen during the update",
        "es": "La pantalla del pedal durante la actualización"
       },
       "type": {
        "pt": "visual",
        "en": "visual",
        "es": "visual"
       },
       "desc": {
        "pt": "<p>Pela rede, a controladora mostra <strong>ATUALIZANDO</strong> com uma barra de progresso durante a gravação. Pelo cabo ela mostra ATUALIZANDO antes de começar e, no meio da gravação, pode ficar parada ou apagada — é normal: não tire o cabo. Quando a controladora liga, a tela de abertura mostra o modelo da placa e a versão do firmware (<strong>FIRMWARE 15.0</strong>, por exemplo) — é o jeito mais rápido de conferir se a atualização entrou.</p>",
        "en": "<p>Over the network, the controller shows <strong>ATUALIZANDO</strong> (updating) with a progress bar while writing. Over the cable it shows ATUALIZANDO before starting and, in the middle of the write, may freeze or go dark — that's normal: don't unplug the cable. When the controller powers on, the startup screen shows the board model and the firmware version (<strong>FIRMWARE 15.0</strong>, for example) — the quickest way to check the update went in.</p>",
        "es": "<p>Por la red, la controladora muestra <strong>ATUALIZANDO</strong> (actualizando) con una barra de progreso durante la grabación. Por el cable muestra ATUALIZANDO antes de empezar y, en medio de la grabación, puede quedar congelada o apagada — es normal: no quites el cable. Cuando la controladora enciende, la pantalla de inicio muestra el modelo de la placa y la versión del firmware (<strong>FIRMWARE 15.0</strong>, por ejemplo) — la forma más rápida de comprobar que la actualización entró.</p>"
       }
      }
     ],
     "notes": [
      {
       "pt": "Também dá para atualizar pelo site de atualização (<a href=\"https://bffx-updates.github.io/Update_BFMiDi_v16/\" target=\"_blank\" rel=\"noopener\">Update BFMiDi</a>), com o mesmo backup automático.",
       "en": "You can also update through the update site (<a href=\"https://bffx-updates.github.io/Update_BFMiDi_v16/\" target=\"_blank\" rel=\"noopener\">Update BFMiDi</a>), with the same automatic backup.",
       "es": "También puedes actualizar desde el sitio de actualización (<a href=\"https://bffx-updates.github.io/Update_BFMiDi_v16/\" target=\"_blank\" rel=\"noopener\">Update BFMiDi</a>), con la misma copia automática."
      }
     ]
    },
    {
     "id": "cfg-atualizar-host",
     "title": {
      "pt": "ATUALIZAR — o USB Host",
      "en": "UPDATES — the USB Host",
      "es": "ACTUALIZAR — el USB Host"
     },
     "purpose": {
      "pt": "O módulo USB Host tem firmware próprio. Ele se atualiza com dois cabos ligados ao mesmo tempo: o de sempre, na porta DEVICE, e um segundo cabo do computador na porta HOST, por onde o firmware é gravado.",
      "en": "The USB Host module has its own firmware. It's updated with two cables connected at the same time: the usual one, in the DEVICE port, and a second cable from the computer in the HOST port, through which the firmware is written.",
      "es": "El módulo USB Host tiene su propio firmware. Se actualiza con dos cables conectados al mismo tiempo: el de siempre, en el puerto DEVICE, y un segundo cable de la computadora en el puerto HOST, por donde se graba el firmware."
     },
     "howto": [
      {
       "pt": "Atualize primeiro a controladora (aba 1).",
       "en": "Update the controller first (tab 1).",
       "es": "Actualiza primero la controladora (pestaña 1)."
      },
      {
       "pt": "Na aba <strong>2 USB HOST</strong>, responda ao guia: o cabo USB DEVICE está conectado? Os 2 cabos estão conectados? Se não, tire os pedais da porta HOST e ligue nela o segundo cabo do computador.",
       "en": "On the <strong>2 USB HOST</strong> tab, answer the guide: is the USB DEVICE cable connected? Are both cables connected? If not, unplug the pedals from the HOST port and plug the computer's second cable into it.",
       "es": "En la pestaña <strong>2 USB HOST</strong>, responde la guía: ¿el cable USB DEVICE está conectado? ¿Los 2 cables están conectados? Si no, quita los pedales del puerto HOST y conecta allí el segundo cable de la computadora."
      },
      {
       "pt": "Toque em <strong>ATUALIZAR USB HOST</strong>. Quando a tela pedir, toque em <strong>SELECIONAR PORTA COM</strong> (no Mac, <strong>SELECIONAR PORTA USB</strong>), escolha a porta do HOST (aparece como <strong>ESP32-S3</strong>) e clique em <strong>Conectar</strong>.",
       "en": "Tap <strong>UPDATE USB HOST</strong>. When the screen asks, tap <strong>SELECT COM PORT</strong> (on a Mac, <strong>SELECT USB PORT</strong>), choose the HOST port (it shows up as <strong>ESP32-S3</strong>) and click <strong>Connect</strong>.",
       "es": "Toca <strong>ACTUALIZAR USB HOST</strong>. Cuando la pantalla lo pida, toca <strong>SELECCIONAR PUERTO COM</strong> (en Mac, <strong>SELECCIONAR PUERTO USB</strong>), elige el puerto HOST (aparece como <strong>ESP32-S3</strong>) y haz clic en <strong>Conectar</strong>."
      },
      {
       "pt": "Espere gravar e conferir a versão, sem tirar os cabos. No fim, devolva os pedais à porta HOST.",
       "en": "Wait for it to write and check the version, without unplugging the cables. At the end, put the pedals back in the HOST port.",
       "es": "Espera a que grabe y verifique la versión, sin quitar los cables. Al final, vuelve a conectar los pedales al puerto HOST."
      }
     ],
     "shot": "cfg-atualizar-host",
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › ATUALIZAR — ABA 2",
      "en": "SETTINGS › UPDATES — TAB 2",
      "es": "CONFIGURACIÓN › ACTUALIZAR — PESTAÑA 2"
     },
     "fields": [
      {
       "name": {
        "pt": "Os dois cabos",
        "en": "The two cables",
        "es": "Los dos cables"
       },
       "type": {
        "pt": "obrigatório",
        "en": "required",
        "es": "obligatorio"
       },
       "desc": {
        "pt": "<p>O cabo da porta DEVICE mantém o editor falando com a controladora: é ela que coloca o USB Host em modo de gravação e confere a versão no fim. O segundo cabo, na porta HOST, leva o firmware. Os dois ficam ligados do começo ao fim.</p>",
        "en": "<p>The DEVICE port cable keeps the editor talking to the controller: it's the controller that puts the USB Host into flashing mode and checks the version at the end. The second cable, in the HOST port, carries the firmware. Both stay connected from start to finish.</p>",
        "es": "<p>El cable del puerto DEVICE mantiene al editor hablando con la controladora: es ella la que pone el USB Host en modo de grabación y verifica la versión al final. El segundo cable, en el puerto HOST, lleva el firmware. Los dos quedan conectados de principio a fin.</p>"
       }
      },
      {
       "name": {
        "pt": "O que precisa",
        "en": "What you need",
        "es": "Lo que necesitas"
       },
       "type": {
        "pt": "lista",
        "en": "list",
        "es": "lista"
       },
       "desc": {
        "pt": "<p>Dois cabos USB — o da porta HOST com ponta USB-C, de preferência com a ponta retangular no computador —, Chrome ou Edge no computador (ou o app BFMiDi de Windows/Mac) e uns 3 minutos. Seus presets não são apagados.</p>",
        "en": "<p>Two USB cables — the one for the HOST port with a USB-C end, ideally with the rectangular end on the computer side —, Chrome or Edge on the computer (or the BFMiDi app for Windows/Mac) and about 3 minutes. Your presets aren't erased.</p>",
        "es": "<p>Dos cables USB — el del puerto HOST con punta USB-C, de preferencia con la punta rectangular en la computadora —, Chrome o Edge en la computadora (o la app BFMiDi de Windows/Mac) y unos 3 minutos. Tus presets no se borran.</p>"
       }
      },
      {
       "name": {
        "pt": "Com o USB Host em dia",
        "en": "With the USB Host up to date",
        "es": "Con el USB Host al día"
       },
       "type": {
        "pt": "botão",
        "en": "button",
        "es": "botón"
       },
       "desc": {
        "pt": "<p>Com o USB Host já na versão publicada, o botão vira <strong>FORCE UPDATE</strong> e regrava a mesma versão.</p>",
        "en": "<p>With the USB Host already on the published version, the button becomes <strong>FORCE UPDATE</strong> and rewrites the same version.</p>",
        "es": "<p>Con el USB Host ya en la versión publicada, el botón pasa a <strong>FORCE UPDATE</strong> y vuelve a grabar la misma versión.</p>"
       }
      },
      {
       "name": {
        "pt": "Se parar no meio",
        "en": "If it stops halfway",
        "es": "Si se detiene a mitad de camino"
       },
       "type": {
        "pt": "socorro",
        "en": "rescue",
        "es": "rescate"
       },
       "desc": {
        "pt": "<p>O resultado sempre diz o que aconteceu — se nada mudou ou se o firmware ficou incompleto. Com a gravação incompleta, a tela oferece <strong>RECUPERAR</strong>: não desligue a controladora antes de tentar de novo.</p>",
        "en": "<p>The result always tells you what happened — whether nothing changed or the firmware was left incomplete. If the flash is incomplete, the screen offers <strong>RECOVER</strong>: don't turn off the controller before trying again.</p>",
        "es": "<p>El resultado siempre dice qué pasó — si nada cambió o si el firmware quedó incompleto. Con la grabación incompleta, la pantalla ofrece <strong>RECUPERAR</strong>: no apagues la controladora antes de intentarlo de nuevo.</p>"
       }
      }
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › BACKUP",
      "en": "SETTINGS › BACKUP",
      "es": "CONFIGURACIÓN › BACKUP"
     },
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
        "pt": "<p>Todos os presets. Escolha incluir imagens e ícones (o arquivo fica bem maior, mas é a cópia de verdade) e as configurações globais (placa, cores, controles, aparelhos personalizados). <strong>FAZER CÓPIA</strong> baixa o arquivo; <strong>RESTAURAR</strong> traz de volta.</p>",
        "en": "<p>All the presets. Choose whether to include images and icons (the file gets much bigger, but it's the real copy) and the global settings (board, colors, controls, custom devices). <strong>BACK UP</strong> downloads the file; <strong>RESTORE</strong> brings it back.</p>",
        "es": "<p>Todos los presets. Elige si incluir imágenes e íconos (el archivo queda bastante más grande, pero es la copia de verdad) y la configuración global (placa, colores, controles, aparatos personalizados). <strong>HACER COPIA</strong> descarga el archivo; <strong>RESTAURAR</strong> lo trae de vuelta.</p>"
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
      }
     ],
     "notes": [
      {
       "pt": "Guarde os arquivos fora do celular (nuvem, computador). Um backup que mora só no aparelho que pode quebrar não é um backup.",
       "en": "Keep your files somewhere other than your phone (cloud, computer). A backup that lives only on the device that can break isn't a backup.",
       "es": "Guarda los archivos fuera del celular (nube, computadora). Un backup que vive solo en el aparato que se puede romper no es un backup."
      }
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › TESTES",
      "en": "SETTINGS › TESTS",
      "es": "CONFIGURACIÓN › PRUEBAS"
     },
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
      }
     ],
     "notes": [
      {
       "pt": "Se o disparo manual funciona e o preset não, o problema está no preset (canal ou valor) — não no cabo nem no aparelho.",
       "en": "If the manual send works and the preset doesn't, the problem is in the preset (channel or value) — not the cable or the device.",
       "es": "Si el disparo manual funciona y el preset no, el problema está en el preset (canal o valor) — no en el cable ni en el equipo."
      }
     ]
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
     "mockTitle": {
      "pt": "CONFIGURAÇÕES › RESTAURAR",
      "en": "SETTINGS › FACTORY RESET",
      "es": "CONFIGURACIÓN › RESTAURAR"
     },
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
        "pt": "<p>Volta cores, brilho, início automático, bancos, combos e controles ao padrão — e também o <strong>modelo da placa</strong>. Confira o modelo em <strong>HARDWARE › MODELO</strong> logo depois. A rede Wi-Fi de casa não é apagada.</p>",
        "en": "<p>Resets colors, brightness, auto start, banks, combos and controls to the defaults — and also the <strong>board model</strong>. Check the model in <strong>HARDWARE › MODEL</strong> right afterward. Your home Wi-Fi network isn't erased.</p>",
        "es": "<p>Devuelve colores, brillo, inicio automático, bancos, combos y controles a los valores de fábrica — y también el <strong>modelo de la placa</strong>. Revisa el modelo en <strong>HARDWARE › MODELO</strong> justo después. La red Wi-Fi de casa no se borra.</p>"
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
     ]
    }
   ]
  },
  {
   "id": "avancado",
   "icon": "avancado",
   "page": 6,
   "title": {
    "pt": "Recursos avançados",
    "en": "Advanced features",
    "es": "Funciones avanzadas"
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
       "pt": "Em qualquer lista de CC de um footswitch (STOMP, SINGLE, MACROS, MOMENTARY, SPIN, TAP TEMPO), role até o fim: os comandos de navegação vêm depois dos CCs normais, marcados com <strong>»</strong>. Eles não precisam de canal e funcionam em qualquer gesto: TOQUE, SEGURAR (LONG CLICK) ou PISAR DE NOVO (RECLICK).",
       "en": "In any footswitch CC list (STOMP, SINGLE, MACROS, MOMENTARY, SPIN, TAP TEMPO), scroll to the end: the navigation commands come after the regular CCs, marked with <strong>»</strong>. They don’t need a channel and work on any gesture: TAP, HOLD (LONG CLICK) or PRESS AGAIN (RECLICK).",
       "es": "En cualquier lista de CC de un footswitch (STOMP, SINGLE, MACROS, MOMENTARY, SPIN, TAP TEMPO), desplázate hasta el final: los comandos de navegación vienen después de los CC normales, marcados con <strong>»</strong>. No necesitan canal y funcionan en cualquier gesto: TOQUE, MANTENER (LONG CLICK) o PISAR DE NUEVO (RECLICK)."
      }
     ],
     "noMock": true,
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
        "pt": "<p>No fim da lista, sob <strong>── SETLIST ──</strong>: andam pelas partes e músicas do setlist aberto na Tela Estendida do app. Sem setlist aberto, não fazem nada. Não precisam de canal. Veja <strong>Controlar o setlist com o pé</strong> no capítulo Tela Estendida.</p>",
        "en": "<p>At the end of the list, under <strong>── SETLIST ──</strong>: move through the parts and songs of the setlist open in the app’s Extended Screen. With no setlist open, they do nothing. They don’t need a channel. See <strong>Controlling the setlist with your foot</strong> in the Extended Screen chapter.</p>",
        "es": "<p>Al final de la lista, bajo <strong>── SETLIST ──</strong>: avanzan por las partes y canciones del setlist abierto en la Pantalla Extendida de la app. Sin setlist abierto, no hacen nada. No necesitan canal. Mira <strong>Controlar el setlist con el pie</strong> en el capítulo Pantalla Extendida.</p>"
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
        "pt": "<p>Passam as <strong>telas</strong> da parte que está na tela do setlist do app (a folha de cifra do refrão em 3 telas, por exemplo). A controladora só avisa o app; sem a Tela Estendida aberta no setlist, não fazem nada. Não precisam de canal. Na última tela, PRÓXIMA TELA chama a parte seguinte; na primeira, TELA ANTERIOR volta à parte anterior.</p>",
        "en": "<p>Turn the <strong>screens</strong> of the part shown on the app’s setlist screen (the chorus chord sheet in 3 screens, for example). The controller only tells the app; without Extended Screen open on the setlist, they do nothing. They don’t need a channel. On the last screen, NEXT PAGE calls the next part; on the first, PREVIOUS PAGE goes back to the previous part.</p>",
        "es": "<p>Pasan las <strong>pantallas</strong> de la parte que está en la pantalla del setlist de la app (la hoja de acordes del estribillo en 3 pantallas, por ejemplo). La controladora solo avisa a la app; sin la Pantalla Extendida abierta en el setlist, no hacen nada. No necesitan canal. En la última pantalla, SIGUIENTE PANTALLA llama a la parte siguiente; en la primera, PANTALLA ANTERIOR vuelve a la parte anterior.</p>"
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
        "pt": "<p>Também sob <strong>── SETLIST ──</strong>: troca a tela da Tela Estendida entre o <strong>PALCO</strong> e o <strong>SETLIST</strong> — cada toque alterna. Com a Tela Estendida fechada, não faz nada. Não precisa de canal. Pede a controladora e o app atualizados; com firmware antigo a opção aparece desabilitada.</p>",
        "en": "<p>Also under <strong>── SETLIST ──</strong>: switches the Extended Screen screen between the <strong>STAGE</strong> and the <strong>SETLIST</strong> — each tap toggles. With Extended Screen closed, it does nothing. It doesn’t need a channel. It needs an updated controller and app; with older firmware the option appears disabled.</p>",
        "es": "<p>También bajo <strong>── SETLIST ──</strong>: cambia la pantalla de la Pantalla Extendida entre el <strong>ESCENARIO</strong> y el <strong>SETLIST</strong> — cada toque alterna. Con la Pantalla Extendida cerrada, no hace nada. No necesita canal. Requiere la controladora y la app actualizadas; con firmware antiguo la opción aparece desactivada.</p>"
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
       "pt": "Estes comandos não saem pelo cabo MIDI: são consumidos pela própria controladora. RAMP e STEPS não os oferecem.",
       "en": "These commands don't go out over the MIDI cable: the controller itself uses them. RAMP and STEPS don't offer them.",
       "es": "Estos comandos no salen por el cable MIDI: los consume la propia controladora. RAMP y STEPS no los ofrecen."
      }
     ]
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
     "noMock": true,
     "fields": [
      {
       "name": {
        "pt": "Kemper Player",
        "en": "Kemper Player",
        "es": "Kemper Player"
       },
       "type": {
        "pt": "integração",
        "en": "integration",
        "es": "integración"
       },
       "desc": {
        "pt": "<p>Pela porta DEVICE da controladora ligada no USB do Player: o <strong>nome do rig</strong> na tela (GET NAMES), o <strong>afinador</strong> na tela da controladora (um footswitch mandando CC 31), o <strong>SEGUIR O KEMPER</strong> e o <strong>editor do rig</strong> (EDITAR RIG). A lista de comandos ganha os parâmetros internos do Kemper por nome (marcados com ◆), e valores como o Transpose aparecem em notas musicais.</p>",
        "en": "<p>With the controller's DEVICE port connected to the Player's USB: the <strong>rig name</strong> on the screen (GET NAMES), the <strong>tuner</strong> on the controller's screen (a footswitch sending CC 31), <strong>FOLLOW THE KEMPER</strong> and the <strong>rig editor</strong> (EDIT RIG). The command list gains the Kemper's internal parameters by name (marked with ◆), and values such as Transpose show up as musical notes.</p>",
        "es": "<p>Con el puerto DEVICE de la controladora conectado al USB del Player: el <strong>nombre del rig</strong> en la pantalla (GET NAMES), el <strong>afinador</strong> en la pantalla de la controladora (un footswitch enviando CC 31), el <strong>SEGUIR EL KEMPER</strong> y el <strong>editor del rig</strong> (EDITAR RIG). La lista de comandos incorpora los parámetros internos del Kemper por nombre (marcados con ◆), y valores como el Transpose aparecen como notas musicales.</p>"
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
        "pt": "<p>Plugada no USB Host: a lista de comandos ganha os <strong>parâmetros internos</strong> da GP-5 por nome — o mesmo que girar os knobs dela pela controladora. No TAP TEMPO, um destino <strong>CC 119</strong> manda o tempo do delay em milissegundos (até 1 s), acertando na primeira batida. E o <strong>editor de preset</strong> completo.</p>",
        "en": "<p>Plugged into the USB Host: the command list gains the GP-5's <strong>internal parameters</strong> by name — the same as turning its knobs from the controller. In TAP TEMPO, a <strong>CC 119</strong> target sends the delay time in milliseconds (up to 1 s), so the tempo is right from the first beat. Plus the full <strong>preset editor</strong>.</p>",
        "es": "<p>Conectada al USB Host: la lista de comandos incorpora los <strong>parámetros internos</strong> de la GP-5 por nombre — lo mismo que girar sus knobs desde la controladora. En el TAP TEMPO, un destino <strong>CC 119</strong> envía el tiempo del delay en milisegundos (hasta 1 s), así el tempo queda exacto desde el primer golpe. Y el <strong>editor de preset</strong> completo.</p>"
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
        "pt": "<p>Plugada no USB Host, é reconhecida sozinha: troca de preset pelo PC de cada preset da BFMiDi, canal próprio para cada TONEX (até duas no hub) e o <strong>editor de preset</strong>.</p>",
        "en": "<p>Plugged into the USB Host, it's recognized automatically: preset changes through each BFMiDi preset's PC, a channel of its own for each TONEX (up to two on a hub) and the <strong>preset editor</strong>.</p>",
        "es": "<p>Conectada al USB Host, se reconoce sola: cambio de preset por el PC de cada preset de la BFMiDi, canal propio para cada TONEX (hasta dos en el hub) y el <strong>editor de preset</strong>.</p>"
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
        "pt": "<p>Plugada sozinha no USB Host: o <strong>afinador</strong> na tela da controladora (um footswitch mandando CC 43 no canal da Nano) e na Tela Estendida, o <strong>nome do preset</strong> da Nano na tela (GET NAMES, ligado no card do Modo Amigável) e o <strong>editor de preset</strong>. Os <strong>knobs</strong> da Nano (amp, volume da captura, gate e os parâmetros dos FX) também aparecem por nome na lista de comandos de qualquer modo, marcados com ◇ — o footswitch mexe no knob ao vivo, sem gravar na Nano. Com o Cortex Cloud conectado por Bluetooth, a Nano recusa a conversa pelo USB.</p>",
        "en": "<p>Plugged into the USB Host on its own: the <strong>tuner</strong> on the controller's screen (a footswitch sending CC 43 on the Nano's channel) and in Extended Screen, the Nano's <strong>preset name</strong> on the screen (GET NAMES, turned on in the Friendly Mode card) and the <strong>preset editor</strong>. The Nano's <strong>knobs</strong> (amp, capture volume, gate and FX parameters) also appear by name in the command list of any mode, marked with ◇ — the footswitch moves the knob live, without saving on the Nano. With Cortex Cloud connected over Bluetooth, the Nano refuses to talk over USB.</p>",
        "es": "<p>Conectada sola al USB Host: el <strong>afinador</strong> en la pantalla de la controladora (un footswitch enviando CC 43 en el canal de la Nano) y en la Pantalla Extendida, el <strong>nombre del preset</strong> de la Nano en la pantalla (GET NAMES, activado en la tarjeta del Modo Amigable) y el <strong>editor de preset</strong>. Los <strong>knobs</strong> de la Nano (amp, volumen de la captura, gate y parámetros de los FX) también aparecen por nombre en la lista de comandos de cualquier modo, marcados con ◇ — el footswitch mueve el knob en vivo, sin grabar en la Nano. Con el Cortex Cloud conectado por Bluetooth, la Nano rechaza la comunicación por USB.</p>"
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
        "pt": "<p>Plugada no USB Host: o <strong>editor de preset</strong> (trocar efeito, ligar e desligar blocos, mexer nos knobs, salvar) e o <strong>palco especial</strong> da Ampero na Tela Estendida. Os <strong>parâmetros de cada efeito</strong> aparecem na lista de comandos de qualquer modo, agrupados pelo tipo de efeito (DRIVE, DELAY, REVERB…) e com o nome de cada knob; o footswitch age no primeiro efeito daquele tipo que estiver na cadeia do preset. Em <strong>CONFIGURAÇÕES › MODO AMIGÁVEL › AVANÇADO</strong>, o <strong>GET NAMES · AMPERO</strong> mostra o nome do preset da Ampero na tela, e o <strong>SEGUIR A AMPERO</strong> leva a controladora ao preset cujo PC chama o preset trocado no pé da Ampero. Exige a controladora 15.18 e o USB Host 4.4.</p>",
        "en": "<p>Plugged into the USB Host: the <strong>preset editor</strong> (change effects, turn blocks on and off, move the knobs, save) and the Ampero's <strong>special stage</strong> in Extended Screen. Each effect's <strong>parameters</strong> appear in the command list of any mode, grouped by effect type (DRIVE, DELAY, REVERB…) and with each knob's name; the footswitch acts on the first effect of that type in the preset's chain. In <strong>SETTINGS › FRIENDLY MODE › ADVANCED</strong>, <strong>GET NAMES · AMPERO</strong> shows the Ampero preset name on the screen, and <strong>FOLLOW THE AMPERO</strong> takes the controller to the preset whose PC calls the preset changed on the Ampero's footswitches. Requires controller 15.18 and USB Host 4.4.</p>",
        "es": "<p>Conectada al USB Host: el <strong>editor de preset</strong> (cambiar efectos, encender y apagar bloques, mover los knobs, guardar) y el <strong>escenario especial</strong> de la Ampero en la Pantalla Extendida. Los <strong>parámetros de cada efecto</strong> aparecen en la lista de comandos de cualquier modo, agrupados por tipo de efecto (DRIVE, DELAY, REVERB…) y con el nombre de cada knob; el footswitch actúa sobre el primer efecto de ese tipo en la cadena del preset. En <strong>CONFIGURACIÓN › MODO AMIGABLE › AVANZADO</strong>, <strong>GET NAMES · AMPERO</strong> muestra el nombre del preset de la Ampero en la pantalla, y <strong>SEGUIR LA AMPERO</strong> lleva la controladora al preset cuyo PC llama al preset cambiado en el pie de la Ampero. Requiere la controladora 15.18 y el USB Host 4.4.</p>"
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
        "pt": "<p>Esses MultiStomp só têm MIDI pela USB: ligue-os no USB Host. A lista ganha os presets (PC, PRESET 1 a 50), o afinador (CC 74: 127 liga, 0 desliga) e, sob <strong>ZOOM EFEITOS</strong>, os comandos ◈ <strong>FX 1</strong>, <strong>FX 2</strong> e <strong>FX 3 Liga/Desliga</strong> — os três primeiros efeitos da cadeia, que a controladora liga e desliga pelo protocolo da própria Zoom (valor 64 ou mais liga). Exige a controladora e o USB Host atualizados.</p>",
        "en": "<p>These MultiStomps only have MIDI over USB: plug them into the USB Host. The list gets the presets (PC, PRESET 1 to 50), the tuner (CC 74: 127 on, 0 off) and, under <strong>ZOOM EFEITOS</strong>, the ◈ <strong>FX 1</strong>, <strong>FX 2</strong> and <strong>FX 3 Liga/Desliga</strong> (on/off) commands — the first three effects in the chain, which the controller turns on and off using Zoom's own protocol (value 64 or more turns on). Requires the controller and the USB Host to be up to date.</p>",
        "es": "<p>Estos MultiStomp solo tienen MIDI por USB: conéctalos al USB Host. La lista gana los presets (PC, PRESET 1 a 50), el afinador (CC 74: 127 enciende, 0 apaga) y, bajo <strong>ZOOM EFEITOS</strong>, los comandos ◈ <strong>FX 1</strong>, <strong>FX 2</strong> y <strong>FX 3 Liga/Desliga</strong> (encender/apagar) — los tres primeros efectos de la cadena, que la controladora enciende y apaga con el protocolo de la propia Zoom (valor 64 o más enciende). Requiere la controladora y el USB Host actualizados.</p>"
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
     "noMock": true,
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
        "pt": "<p>1. O cabo vai da BFMiDi para a pedaleira (MIDI OUT → MIDI IN)?<br>2. O canal do preset é o que a pedaleira escuta?<br>3. Use o <strong>DISPARO MIDI</strong> em CONFIGURAÇÕES › TESTES › DISPARO: se ali funciona, o problema está no preset; se nem ali, no cabo ou no aparelho. Cabo TRS? Nas placas com entrada EXT SW, teste o cabo em CONFIGURAÇÕES › TESTES › HARDWARE › <strong>CABO</strong>.<br>4. A pedaleira perde as primeiras mensagens depois de trocar de preset? Use os <strong>TEMPOS DE DISPARO</strong> em CONFIGURAÇÕES › HARDWARE › TEMPOS.<br>5. Pedaleira ligada no USB HOST? Confira o canal do filtro dela no card do aparelho, em CONFIGURAÇÕES › HOST › APARELHOS.</p>",
        "en": "<p>1. Does the cable go from the BFMiDi to the effects unit (MIDI OUT → MIDI IN)?<br>2. Is the preset's channel the one the effects unit listens to?<br>3. Use <strong>MIDI SEND</strong> in SETTINGS › TESTS › SEND: if it works there, the problem is in the preset; if it doesn't work even there, it's the cable or the device. TRS cable? On boards with an EXT SW input, test the cable in SETTINGS › TESTS › HARDWARE › <strong>CABLE</strong>.<br>4. Does the effects unit miss the first messages after a preset change? Use <strong>SEND TIMING</strong> in SETTINGS › HARDWARE › TIMING.<br>5. Effects unit plugged into the USB HOST? Check its filter channel on the device card, in SETTINGS › HOST › DEVICES.</p>",
        "es": "<p>1. ¿El cable va de la BFMiDi a la pedalera (MIDI OUT → MIDI IN)?<br>2. ¿El canal del preset es el que escucha la pedalera?<br>3. Usa el <strong>DISPARO MIDI</strong> en CONFIGURACIÓN › PRUEBAS › ENVÍO: si ahí funciona, el problema está en el preset; si ni ahí funciona, está en el cable o en el equipo. ¿Cable TRS? En las placas con entrada EXT SW, prueba el cable en CONFIGURACIÓN › PRUEBAS › HARDWARE › <strong>CABLE</strong>.<br>4. ¿La pedalera pierde los primeros mensajes después de cambiar de preset? Usa los <strong>TIEMPOS DE ENVÍO</strong> en CONFIGURACIÓN › HARDWARE › TIEMPOS.<br>5. ¿La pedalera está en el USB HOST? Revisa el canal de su filtro en la tarjeta del equipo, en CONFIGURACIÓN › HOST › APARATOS.</p>"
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
        "pt": "<p>1. O Wi-Fi do pedal desliga sozinho 90 segundos depois de ligar se ninguém conectar: desligue e ligue a controladora.<br>2. A rede é <strong>BFMIDI_WIFI</strong>, senha <code>bfmidi@editor</code>.<br>3. Digite o endereço <strong>com</strong> <code>http://</code> (<code>http://192.168.4.1</code> ou <code>http://bfmidi.local</code>) — sem ele o navegador pesquisa no Google.<br>4. No Mac (macOS 15+), dê ao navegador a permissão de <strong>Rede local</strong>.<br>5. Último recurso: cabo USB + Chrome/Edge, ou os aplicativos de Mac e Windows.</p>",
        "en": "<p>1. The pedal's Wi-Fi turns itself off 90 seconds after power-up if nobody connects: turn the controller off and on again.<br>2. The network is <strong>BFMIDI_WIFI</strong>, password <code>bfmidi@editor</code>.<br>3. Type the address <strong>with</strong> <code>http://</code> (<code>http://192.168.4.1</code> or <code>http://bfmidi.local</code>) — without it, the browser searches Google.<br>4. On a Mac (macOS 15+), give the browser <strong>Local Network</strong> permission.<br>5. Last resort: USB cable + Chrome/Edge, or the Mac and Windows apps.</p>",
        "es": "<p>1. El Wi-Fi del pedal se apaga solo 90 segundos después de encenderlo si nadie se conecta: apaga y enciende la controladora.<br>2. La red es <strong>BFMIDI_WIFI</strong>, contraseña <code>bfmidi@editor</code>.<br>3. Escribe la dirección <strong>con</strong> <code>http://</code> (<code>http://192.168.4.1</code> o <code>http://bfmidi.local</code>) — sin eso, el navegador busca en Google.<br>4. En la Mac (macOS 15+), dale al navegador el permiso de <strong>Red local</strong>.<br>5. Último recurso: cable USB + Chrome/Edge, o las aplicaciones de Mac y Windows.</p>"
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
      }
     ],
     "notes": [
      {
       "pt": "Antes de mexer em qualquer coisa grande, faça um backup. É o que transforma um erro em cinco minutos perdidos, e não numa noite.",
       "en": "Before changing anything big, make a backup. It's what turns a mistake into five lost minutes instead of a lost night.",
       "es": "Antes de cambiar algo importante, haz un backup. Es lo que convierte un error en cinco minutos perdidos, y no en una noche."
      }
     ]
    }
   ]
  }
 ]
};
