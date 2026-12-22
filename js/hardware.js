/* BFMiDi · Manual — desenhos e fotos do hardware, por modelo.
   Expõe window.MN_HW = { models, families, views(modelo, {top, rear}) }.
   Modelo novo: uma linha em MN_CONNECTION_MODELS + foto em MN_HW_PHOTOS (ou
   um desenho no mnHwSvgsFor). */
"use strict";
(function () {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const MN_CONNECTION_MODELS = [
    { id: "BFMIDI-1 7S_A1", tag: "BFMIDI-1", switches: 8, size: "3x3 GRID" },
    { id: "BFMIDI-1 7S_B1", tag: "BFMIDI-1", switches: 8, size: "3x3 GRID" },
    { id: "BFMIDI-1 7S_C1", tag: "BFMIDI-1", switches: 8, size: "3x3 GRID" },
    { id: "BFMIDI-1 4S", tag: "BFMIDI-1", switches: 4, size: "1x4 LAYOUT" },
    { id: "BFMIDI-2 NANO", tag: "BFMIDI-2", switches: 6, size: "2x3 LAYOUT" },
    { id: "BFMIDI-2 MICRO", tag: "BFMIDI-2", switches: 4, size: "2x2 LAYOUT" },
    { id: "BFMIDI-2 4S", tag: "BFMIDI-2", switches: 4, size: "1x4 LAYOUT" },
    { id: "BFMIDI-2 6S", tag: "BFMIDI-2", switches: 6, size: "2x3 LAYOUT" },
    { id: "BFMIDI-2 7S", tag: "BFMIDI-2", switches: 8, size: "3x3 GRID" },
    { id: "BFMIDI-3 NANO", tag: "BFMIDI-3", switches: 6, size: "2x3 LAYOUT" },
    { id: "BFMIDI-3 NANO+", tag: "BFMIDI-3", switches: 6, size: "2x3 LAYOUT" },
    { id: "BFMIDI-3 MICRO", tag: "BFMIDI-3", switches: 4, size: "2x2 LAYOUT" },
    { id: "BFMIDI-3 6SW+", tag: "BFMIDI-3", switches: 6, size: "2x3 LAYOUT" },
    { id: "BFMIDI-3 7S", tag: "BFMIDI-3", switches: 8, size: "3x3 GRID" },
    { id: "BFMIDI-3 7SW+", tag: "BFMIDI-3", switches: 8, size: "3x3 GRID" },
    { id: "BFMIDI-S3 8SW+", tag: "BFMIDI-S3", switches: 8, size: "6 + LIVE + GLOBAL" },
    { id: "BFMIDI-S3 NANO+", tag: "BFMIDI-S3", switches: 6, size: "2x3 LAYOUT" },
    { id: "BFMIDI-S3 MICRO", tag: "BFMIDI-S3", switches: 4, size: "2x2 LAYOUT" },
    { id: "BFMIDI-S3 6SW+", tag: "BFMIDI-S3", switches: 6, size: "2x3 LAYOUT" }
  ];
  const MN_CONNECTION_FAMILIES = ["BFMIDI-1", "BFMIDI-2", "BFMIDI-3", "BFMIDI-S3"];

  /* ─────────── Desenhos de hardware por modelo (seção Hardware) ───────────
     SVGs das vistas superior/traseira, fieis aos desenhos de referencia.
     Cores via style="" (var() nao funciona em atributo SVG). Modelos ainda
     sem desenho caem no placeholder "SVG entra aqui". */
  function mnHwFoot(cx, cy, label, r, fontPx, strokeW) {
    r = r || 22; fontPx = fontPx || 11; strokeW = strokeW || 1.6;
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" style="stroke:var(--bfx-accent)" stroke-width="${strokeW}"/>
      <text x="${cx}" y="${cy + fontPx * 0.32}" text-anchor="middle" font-family="-apple-system, Segoe UI, sans-serif" font-size="${fontPx}" style="fill:var(--bfx-text)">${label}</text>`;
  }

  // BFMIDI-1 7S — vista superior: live/display/LED/global no topo,
  // SW4-6 no meio, SW1-3 na base.
  function mnHwTopSvg17s() {
    return `
    <svg viewBox="0 0 450 340" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-1 7S: footswitch LIVE, display e footswitch GLOBAL no topo; SW4, SW5 e SW6 no meio; SW1, SW2 e SW3 na base">
      <rect x="10" y="10" width="430" height="320" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${mnHwFoot(75, 65, "live")}
      <rect x="135" y="42" width="110" height="80" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.6"/>
      <ellipse cx="297" cy="86" rx="10" ry="13" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.6"/>
      ${mnHwFoot(375, 65, "global")}
      ${mnHwFoot(75, 175, "sw4")}
      ${mnHwFoot(225, 175, "sw5")}
      ${mnHwFoot(375, 175, "sw6")}
      ${mnHwFoot(75, 285, "sw1")}
      ${mnHwFoot(225, 285, "sw2")}
      ${mnHwFoot(375, 285, "sw3")}
    </svg>`;
  }

  // BFMIDI-1 7S — vista traseira: MIDI TRS OUT, 9v e USB DEVICE, com setas
  // e os 2 furos de parafuso.
  function mnHwRearSvg17s() {
    const arrow = (x) => `
      <line x1="${x}" y1="104" x2="${x}" y2="132" style="stroke:var(--bfx-text-3)" stroke-width="1.6"/>
      <path d="M ${x} 140 l -5 -9 h 10 z" style="fill:var(--bfx-text-3)"/>`;
    const lbl = (x, l1, l2) => `
      <text x="${x}" y="158" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10.5" letter-spacing="0.8" style="fill:var(--bfx-text)">${l1}</text>
      <text x="${x}" y="173" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10.5" letter-spacing="0.8" style="fill:var(--bfx-text)">${l2}</text>`;
    return `
    <svg viewBox="0 0 450 190" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-1 7S: saída MIDI TRS OUT, alimentação 9v centro-negativo e porta USB DEVICE">
      <rect x="10" y="14" width="430" height="86" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="32" cy="82" r="3.2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.4"/>
      <circle cx="418" cy="82" r="3.2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.4"/>
      <circle cx="125" cy="52" r="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.6"/>
      <rect x="211" y="39" width="26" height="26" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.6"/>
      <rect x="285" y="46" width="36" height="15" rx="7.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.6"/>
      ${arrow(125)}${arrow(224)}${arrow(303)}
      ${lbl(125, "MIDI", "TRS OUT")}
      ${lbl(224, "9v", "+(-)")}
      ${lbl(303, "USB", "DEVICE")}
    </svg>`;
  }

  // BFMIDI-1 4S — formato barra (1x4): display + LED + LIVE/GLOBAL no topo,
  // SW1..SW4 na base. viewBox largo (930) -> fontes/raios maiores que o 7S
  // pra compensar a escala menor de render.
  function mnHwTopSvg14s() {
    return `
    <svg viewBox="0 0 930 200" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-1 4S: display, LED, footswitches LIVE e GLOBAL no topo; SW1 a SW4 na base">
      <rect x="8" y="8" width="914" height="184" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.6"/>
      <rect x="140" y="42" width="130" height="108" rx="12" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      <ellipse cx="380" cy="60" rx="13" ry="17" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      ${mnHwFoot(470, 57, "live", 28, 17, 2.4)}
      ${mnHwFoot(737, 57, "global", 28, 17, 2.4)}
      ${mnHwFoot(72, 131, "sw1", 28, 17, 2.4)}
      ${mnHwFoot(342, 131, "sw2", 28, 17, 2.4)}
      ${mnHwFoot(607, 131, "sw3", 28, 17, 2.4)}
      ${mnHwFoot(858, 131, "sw4", 28, 17, 2.4)}
    </svg>`;
  }

  function mnHwRearSvg14s() {
    const arrow = (x) => `
      <line x1="${x}" y1="116" x2="${x}" y2="148" style="stroke:var(--bfx-text-3)" stroke-width="2.4"/>
      <path d="M ${x} 158 l -7 -12 h 14 z" style="fill:var(--bfx-text-3)"/>`;
    const lbl = (x, l1, l2) => `
      <text x="${x}" y="178" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="17" letter-spacing="0.8" style="fill:var(--bfx-text)">${l1}</text>
      <text x="${x}" y="198" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="17" letter-spacing="0.8" style="fill:var(--bfx-text)">${l2}</text>`;
    return `
    <svg viewBox="0 0 930 215" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-1 4S: saída MIDI TRS OUT, alimentação 9v centro-negativo e porta USB DEVICE">
      <rect x="8" y="12" width="914" height="98" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.6"/>
      <circle cx="80" cy="90" r="4.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2"/>
      <circle cx="850" cy="90" r="4.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2"/>
      <circle cx="280" cy="50" r="18" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      <rect x="395" y="32" width="34" height="34" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      <rect x="733" y="56" width="48" height="20" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      ${arrow(280)}${arrow(412)}${arrow(757)}
      ${lbl(280, "MIDI", "TRS OUT")}
      ${lbl(412, "9v", "+(-)")}
      ${lbl(757, "USB", "DEVICE")}
    </svg>`;
  }

  // BFMIDI-2 7S — vista superior idêntica ao 1 7S (3x3). A traseira ganha
  // DIN5 e USB HOST: 5 portas (MIDI TRS OUT · MIDI Din5 OUT · 9v · USB DEVICE
  // · USB HOST) com rótulos escalonados pra não colidir.
  function mnHwRearSvg27s() {
    // porta: seta vertical (de y=106 até arrowEnd) + bloco de N linhas de
    // label começando em labelY. Alturas variadas evitam sobreposição.
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-2 7S: MIDI TRS OUT, MIDI DIN5 OUT, alimentação 9v centro-negativo, USB DEVICE e USB HOST">
      <rect x="10" y="16" width="620" height="90" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="34" cy="86" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="606" cy="86" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="140" cy="55" r="13" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="212" cy="55" r="19" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="277" y="42" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="358" y="48" width="42" height="17" rx="8.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="455" y="48" width="42" height="17" rx="8.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(140, 142, 162, ["MIDI", "TRS OUT"])}
      ${port(212, 186, 206, ["MIDI", "Din5", "OUT"])}
      ${port(291, 244, 264, ["9v", "+(-)"])}
      ${port(379, 162, 182, ["USB", "DEVICE"])}
      ${port(476, 254, 274, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-2 6S — painel largo 2x3: LIVE na esquerda, display + LED, e os
  // 6 SW em 2 linhas x 3 colunas (sw4-6 topo, sw1-3 base) na direita.
  function mnHwTopSvg26s() {
    return `
    <svg viewBox="0 0 950 340" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-2 6S: footswitch LIVE à esquerda, display e LED; SW4 SW5 SW6 em cima e SW1 SW2 SW3 embaixo">
      <rect x="10" y="20" width="930" height="300" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.6"/>
      <rect x="190" y="78" width="160" height="112" rx="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      <ellipse cx="265" cy="252" rx="13" ry="18" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      ${mnHwFoot(100, 170, "live", 40, 20, 2.4)}
      ${mnHwFoot(450, 100, "sw4", 40, 20, 2.4)}
      ${mnHwFoot(660, 100, "sw5", 40, 20, 2.4)}
      ${mnHwFoot(875, 100, "sw6", 40, 20, 2.4)}
      ${mnHwFoot(450, 252, "sw1", 40, 20, 2.4)}
      ${mnHwFoot(660, 252, "sw2", 40, 20, 2.4)}
      ${mnHwFoot(875, 252, "sw3", 40, 20, 2.4)}
    </svg>`;
  }

  // BFMIDI-2 6S — traseira: 5 portas na ordem MIDI TRS OUT · MIDI Din5 OUT ·
  // USB DEVICE · 9v · USB HOST (USB DEVICE no meio, ≠ ordem do 2 7S).
  function mnHwRearSvg26s() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-2 6S: MIDI TRS OUT, MIDI DIN5 OUT, USB DEVICE, alimentação 9v centro-negativo e USB HOST">
      <rect x="10" y="16" width="620" height="90" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="34" cy="86" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="606" cy="86" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="120" cy="55" r="13" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="190" cy="55" r="19" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="304" y="48" width="42" height="17" rx="8.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="431" y="42" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="499" y="48" width="42" height="17" rx="8.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(120, 142, 162, ["MIDI", "TRS OUT"])}
      ${port(190, 186, 206, ["MIDI", "Din5", "OUT"])}
      ${port(325, 162, 182, ["USB", "DEVICE"])}
      ${port(445, 244, 264, ["9v", "+(-)"])}
      ${port(520, 244, 264, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-2 NANO — compacto 2x3 com o display no CENTRO; sem footswitches
  // LIVE/GLOBAL dedicados (NANO entra em LIVE pelo combo SW1+SW2).
  function mnHwTopSvg2nano() {
    return `
    <svg viewBox="0 0 470 270" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-2 NANO: display ao centro; SW4 SW5 SW6 em cima e SW1 SW2 SW3 embaixo">
      <rect x="8" y="8" width="454" height="254" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.9"/>
      <rect x="185" y="95" width="100" height="80" rx="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      ${mnHwFoot(68, 60, "sw4", 30, 15, 1.8)}
      ${mnHwFoot(235, 60, "sw5", 30, 15, 1.8)}
      ${mnHwFoot(402, 60, "sw6", 30, 15, 1.8)}
      ${mnHwFoot(68, 210, "sw1", 30, 15, 1.8)}
      ${mnHwFoot(235, 210, "sw2", 30, 15, 1.8)}
      ${mnHwFoot(402, 210, "sw3", 30, 15, 1.8)}
    </svg>`;
  }

  // BFMIDI-2 NANO — traseira: 4 portas (sem DIN5): MIDI TRS OUT · USB DEVICE ·
  // 9v · USB HOST. 1 furo de parafuso (esq), como no esboço.
  function mnHwRearSvg2nano() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 600 235" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-2 NANO: MIDI TRS OUT, USB DEVICE, alimentação 9v centro-negativo e USB HOST">
      <rect x="10" y="14" width="580" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="48" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="150" cy="55" r="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="215" y="50" width="40" height="17" rx="8.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="366" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="445" y="50" width="40" height="17" rx="8.5" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(150, 150, 170, ["MIDI", "TRS OUT"])}
      ${port(235, 150, 170, ["USB", "DEVICE"])}
      ${port(380, 186, 206, ["9v", "+(-)"])}
      ${port(465, 186, 206, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-2 MICRO — 4 switches em 2x2 (sw3/sw4 topo, sw1/sw2 base) com o
  // display no CENTRO. Sem LIVE/GLOBAL (entra em LIVE por combo SW1+SW3).
  function mnHwTopSvg2micro() {
    return `
    <svg viewBox="0 0 470 330" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-2 MICRO: display ao centro; SW3 e SW4 em cima, SW1 e SW2 embaixo">
      <rect x="8" y="8" width="454" height="314" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.9"/>
      <rect x="170" y="120" width="130" height="90" rx="16" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      ${mnHwFoot(78, 70, "sw3", 30, 15, 1.8)}
      ${mnHwFoot(392, 70, "sw4", 30, 15, 1.8)}
      ${mnHwFoot(78, 256, "sw1", 30, 15, 1.8)}
      ${mnHwFoot(392, 256, "sw2", 30, 15, 1.8)}
    </svg>`;
  }

  // BFMIDI-2 MICRO — traseira: 4 portas na ordem USB HOST · USB DEVICE ·
  // MIDI TRS OUT · 9v. O rótulo do TRS desce bem mais (seta longa) p/ não
  // colidir com os vizinhos.
  function mnHwRearSvg2micro() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-2 MICRO: USB HOST, USB DEVICE, MIDI TRS OUT e alimentação 9v centro-negativo">
      <rect x="10" y="14" width="540" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="48" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="512" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <rect x="98" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="213" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="370" cy="58" r="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="421" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(120, 186, 206, ["USB", "HOST"])}
      ${port(235, 150, 170, ["USB", "DEVICE"])}
      ${port(370, 286, 306, ["MIDI", "TRS OUT"])}
      ${port(435, 150, 170, ["9v", "+(-)"])}
    </svg>`;
  }

  // BFMIDI-3 NANO — mesmo 2x3 do BFMIDI-2 NANO, mas com o DISPLAY MAIOR
  // (BFMIDI-3 usa tela 480x320). Sem LIVE/GLOBAL (combo SW1+SW2 entra em LIVE).
  function mnHwTopSvg3nano() {
    return `
    <svg viewBox="0 0 490 310" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-3 NANO: display grande ao centro; SW4 SW5 SW6 em cima e SW1 SW2 SW3 embaixo">
      <rect x="8" y="8" width="474" height="294" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.9"/>
      <rect x="160" y="105" width="170" height="100" rx="16" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      ${mnHwFoot(70, 62, "sw4", 30, 15, 1.8)}
      ${mnHwFoot(245, 62, "sw5", 30, 15, 1.8)}
      ${mnHwFoot(420, 62, "sw6", 30, 15, 1.8)}
      ${mnHwFoot(70, 248, "sw1", 30, 15, 1.8)}
      ${mnHwFoot(245, 248, "sw2", 30, 15, 1.8)}
      ${mnHwFoot(420, 248, "sw3", 30, 15, 1.8)}
    </svg>`;
  }

  // BFMIDI-3 NANO — traseira: 4 portas na ordem 9v · USB DEVICE · MIDI TRS OUT
  // · USB HOST (o USB HOST aqui é o "Plus"; rótulo igual). Rótulos escalonados.
  function mnHwRearSvg3nano() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 640 305" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-3 NANO: alimentação 9v centro-negativo, USB DEVICE, MIDI TRS OUT e USB HOST">
      <rect x="10" y="14" width="620" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="70" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="570" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <rect x="126" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="213" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="400" cy="58" r="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="468" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(140, 255, 275, ["9v", "+(-)"])}
      ${port(235, 186, 206, ["USB", "DEVICE"])}
      ${port(400, 186, 206, ["MIDI", "TRS OUT"])}
      ${port(490, 221, 241, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-3 7S — 3x3: LIVE, display GRANDE e GLOBAL no topo; sw4-6 no meio;
  // sw1-3 na base. Display maior (BFMIDI-3 = tela 480x320); sem LED separado.
  function mnHwTopSvg37s() {
    return `
    <svg viewBox="0 0 470 375" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-3 7S: footswitch LIVE, display grande e footswitch GLOBAL no topo; SW4 SW5 SW6 no meio; SW1 SW2 SW3 na base">
      <rect x="8" y="8" width="454" height="359" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.9"/>
      <rect x="150" y="38" width="170" height="120" rx="16" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      ${mnHwFoot(72, 72, "live", 33, 16, 1.8)}
      ${mnHwFoot(398, 72, "global", 33, 16, 1.8)}
      ${mnHwFoot(72, 210, "sw4", 33, 16, 1.8)}
      ${mnHwFoot(235, 210, "sw5", 33, 16, 1.8)}
      ${mnHwFoot(398, 210, "sw6", 33, 16, 1.8)}
      ${mnHwFoot(72, 315, "sw1", 33, 16, 1.8)}
      ${mnHwFoot(235, 315, "sw2", 33, 16, 1.8)}
      ${mnHwFoot(398, 315, "sw3", 33, 16, 1.8)}
    </svg>`;
  }

  // BFMIDI-3 7S — traseira: 5 portas na ordem 9v · USB DEVICE · MIDI Din5 OUT
  // (círculo grande) · MIDI TRS OUT (círculo menor) · USB HOST. Rótulos
  // escalonados (TRS desce mais p/ não colidir com o Din5).
  function mnHwRearSvg37s() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 700 320" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-3 7S: alimentação 9v centro-negativo, USB DEVICE, MIDI DIN5 OUT, MIDI TRS OUT e USB HOST">
      <rect x="10" y="14" width="680" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="70" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="630" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <rect x="96" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="193" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="380" cy="55" r="22" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="455" cy="58" r="15" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="538" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(110, 255, 275, ["9v", "+(-)"])}
      ${port(215, 186, 206, ["USB", "DEVICE"])}
      ${port(380, 186, 206, ["MIDI", "Din5", "OUT"])}
      ${port(455, 270, 290, ["MIDI", "TRS OUT"])}
      ${port(560, 221, 241, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-3 7SW+ — vista superior idêntica ao 3 7S (reusa mnHwTopSvg37s).
  // Traseira = a mesma 5 portas do 3 7S + EXP IN e DUAL SW IN (jacks na
  // LATERAL, indicados por setas apontando pra esquerda).
  function mnHwRearSvg37swplus() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    // Entrada lateral: seta apontando pra ESQUERDA (jack na lateral esquerda).
    const sideIn = (y, label) => `
      <line x1="213" y1="${y}" x2="138" y2="${y}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
      <path d="M 130 ${y} l 10 -5 v 10 z" style="fill:var(--bfx-text-3)"/>
      <text x="122" y="${y + 4.5}" text-anchor="end" font-family="JetBrains Mono, ui-monospace, monospace" font-size="13" letter-spacing="0.8" style="fill:var(--bfx-text)">${label}</text>`;
    return `
    <svg viewBox="0 0 800 335" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-3 7SW+: EXP IN e DUAL SW IN na lateral; 9v, USB DEVICE, MIDI DIN5 OUT, MIDI TRS OUT e USB HOST">
      <rect x="215" y="14" width="575" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="250" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="755" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <rect x="286" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="373" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="545" cy="55" r="22" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="625" cy="58" r="15" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="698" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${sideIn(44, "EXP IN")}
      ${sideIn(66, "DUAL SW IN")}
      ${port(300, 265, 285, ["9v", "+(-)"])}
      ${port(395, 195, 215, ["USB", "DEVICE"])}
      ${port(545, 195, 215, ["MIDI", "Din5", "OUT"])}
      ${port(625, 285, 305, ["MIDI", "TRS OUT"])}
      ${port(720, 230, 250, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-3 6SW+ — painel largo: DISPLAY grande à esquerda + grade 2x3
  // (sw4-6 topo, sw1-3 base). Sem LIVE/GLOBAL/LED.
  function mnHwTopSvg36swplus() {
    return `
    <svg viewBox="0 0 960 380" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-3 6SW+: display grande à esquerda; SW4 SW5 SW6 em cima e SW1 SW2 SW3 embaixo">
      <rect x="8" y="8" width="944" height="364" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.6"/>
      <rect x="60" y="95" width="265" height="190" rx="18" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      ${mnHwFoot(410, 105, "sw4", 42, 21, 2.4)}
      ${mnHwFoot(640, 105, "sw5", 42, 21, 2.4)}
      ${mnHwFoot(875, 105, "sw6", 42, 21, 2.4)}
      ${mnHwFoot(410, 275, "sw1", 42, 21, 2.4)}
      ${mnHwFoot(640, 275, "sw2", 42, 21, 2.4)}
      ${mnHwFoot(875, 275, "sw3", 42, 21, 2.4)}
    </svg>`;
  }

  // BFMIDI-3 6SW+ — traseira com 7 portas (EXP/DUAL na TRASEIRA, ≠ do 7SW+):
  // MIDI TRS OUT · MIDI Din5 OUT · EXP IN · DUAL SW IN · 9v · USB DEVICE ·
  // USB HOST. Rótulos alternados alto/baixo p/ caber.
  function mnHwRearSvg36swplus() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 960 290" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-3 6SW+: MIDI TRS OUT, MIDI DIN5 OUT, EXP IN, DUAL SW IN, 9v centro-negativo, USB DEVICE e USB HOST">
      <rect x="10" y="14" width="940" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="70" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="890" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="135" cy="58" r="15" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="220" cy="55" r="22" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="365" cy="58" r="16" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="450" cy="58" r="16" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="591" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="678" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="803" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(135, 180, 200, ["MIDI", "TRS OUT"])}
      ${port(220, 215, 235, ["MIDI", "Din5", "OUT"])}
      ${port(365, 180, 200, ["EXP IN"])}
      ${port(450, 215, 235, ["DUAL SW IN"])}
      ${port(605, 215, 235, ["9v", "+(-)"])}
      ${port(700, 180, 200, ["USB", "DEVICE"])}
      ${port(825, 215, 235, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-3 NANO+ — vista superior idêntica ao 3 NANO (reusa mnHwTopSvg3nano).
  // Traseira = as 4 portas do 3 NANO (9v, USB DEVICE, MIDI TRS OUT, USB HOST)
  // + EXP IN e DUAL SW IN como jacks LATERAIS (setas pra esquerda, padrão "+").
  function mnHwRearSvg3nanoplus() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    const sideIn = (y, label) => `
      <line x1="213" y1="${y}" x2="138" y2="${y}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
      <path d="M 130 ${y} l 10 -5 v 10 z" style="fill:var(--bfx-text-3)"/>
      <text x="122" y="${y + 4.5}" text-anchor="end" font-family="JetBrains Mono, ui-monospace, monospace" font-size="13" letter-spacing="0.8" style="fill:var(--bfx-text)">${label}</text>`;
    return `
    <svg viewBox="0 0 800 305" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-3 NANO+: EXP IN e DUAL SW IN na lateral; 9v centro-negativo, USB DEVICE, MIDI TRS OUT e USB HOST">
      <rect x="215" y="14" width="575" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="250" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="755" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <rect x="306" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="398" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <circle cx="585" cy="58" r="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="658" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${sideIn(44, "EXP IN")}
      ${sideIn(66, "DUAL SW IN")}
      ${port(320, 255, 275, ["9v", "+(-)"])}
      ${port(420, 186, 206, ["USB", "DEVICE"])}
      ${port(585, 186, 206, ["MIDI", "TRS OUT"])}
      ${port(680, 221, 241, ["USB", "HOST"])}
    </svg>`;
  }

  // BFMIDI-2 4S — barra: SW1, display, LED, SW2, SW3, footswitch LIVE (no alto)
  // e SW4, todos numa fileira. 4-switch + LIVE dedicado.
  function mnHwTopSvg24s() {
    return `
    <svg viewBox="0 0 1010 270" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista superior do BFMIDI-2 4S: SW1, display, LED, SW2, SW3, footswitch LIVE e SW4 numa fileira">
      <rect x="8" y="8" width="994" height="254" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.6"/>
      <rect x="150" y="45" width="150" height="110" rx="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      <ellipse cx="400" cy="86" rx="13" ry="17" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.4"/>
      ${mnHwFoot(80, 178, "sw1", 33, 16, 2.4)}
      ${mnHwFoot(395, 178, "sw2", 33, 16, 2.4)}
      ${mnHwFoot(650, 178, "sw3", 33, 16, 2.4)}
      ${mnHwFoot(800, 95, "live", 33, 16, 2.4)}
      ${mnHwFoot(940, 178, "sw4", 33, 16, 2.4)}
    </svg>`;
  }

  // BFMIDI-2 4S — traseira: 4 portas (sem DIN5): MIDI TRS OUT · 9v · USB HOST ·
  // USB DEVICE, rótulos num nível só (bem espaçados).
  function mnHwRearSvg24s() {
    const port = (x, arrowEnd, labelY, lines) => {
      const arrow = `
        <line x1="${x}" y1="106" x2="${x}" y2="${arrowEnd - 8}" style="stroke:var(--bfx-text-3)" stroke-width="1.8"/>
        <path d="M ${x} ${arrowEnd} l -6 -10 h 12 z" style="fill:var(--bfx-text-3)"/>`;
      const txt = lines.map((l, i) =>
        `<text x="${x}" y="${labelY + i * 16}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" letter-spacing="0.8" style="fill:var(--bfx-text)">${l}</text>`
      ).join("");
      return arrow + txt;
    };
    return `
    <svg viewBox="0 0 760 210" xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="Vista traseira do BFMIDI-2 4S: MIDI TRS OUT, alimentação 9v centro-negativo, USB HOST e USB DEVICE">
      <rect x="10" y="14" width="740" height="92" rx="10" fill="none" style="stroke:var(--bfx-accent)" stroke-width="2.2"/>
      <circle cx="60" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="700" cy="90" r="4" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.7"/>
      <circle cx="200" cy="58" r="14" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="291" y="44" width="28" height="28" rx="2" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="423" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      <rect x="583" y="49" width="44" height="18" rx="9" fill="none" style="stroke:var(--bfx-accent)" stroke-width="1.8"/>
      ${port(200, 150, 170, ["MIDI", "TRS OUT"])}
      ${port(305, 150, 170, ["9v", "+(-)"])}
      ${port(445, 150, 170, ["USB", "HOST"])}
      ${port(605, 150, 170, ["USB", "DEVICE"])}
    </svg>`;
  }

  // Mapa modelo -> desenhos {top, rear}. startsWith cobre as variantes
  // (BFMIDI-1 7S_A1/_B1/_C1 compartilham o mesmo painel).
  // Família S3: fotos do produto (as mesmas da vitrine), em vez de desenho.
  const MN_HW_PHOTOS = {
    "BFMIDI-S3 8SW+":  ["8sw-hero.webp", "8sw-rear.webp"],
    "BFMIDI-S3 NANO+": ["nano-hero.webp", "nano-rear.webp"],
    "BFMIDI-S3 MICRO": ["micro-hero.webp", "micro-rear.webp"],
    "BFMIDI-S3 6SW+":  ["6sw-hero.webp", "6sw-rear.webp"]
  };
  function mnHwPhoto(file, alt) {
    return '<img class="mn-hw-photo" src="img/hw/' + file + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">';
  }
  function mnHwSvgsFor(modelId, L) {
    if (MN_HW_PHOTOS[modelId]) {
      const f = MN_HW_PHOTOS[modelId];
      return { top: mnHwPhoto(f[0], modelId + " — " + L.top), rear: mnHwPhoto(f[1], modelId + " — " + L.rear), photo: true };
    }
    if (modelId.indexOf("BFMIDI-1 7S") === 0) {
      return { top: mnHwTopSvg17s(), rear: mnHwRearSvg17s() };
    }
    if (modelId === "BFMIDI-1 4S") {
      return { top: mnHwTopSvg14s(), rear: mnHwRearSvg14s() };
    }
    if (modelId === "BFMIDI-2 4S") {
      return { top: mnHwTopSvg24s(), rear: mnHwRearSvg24s() };
    }
    if (modelId === "BFMIDI-2 7S") {
      // Mesma vista superior 3x3 do 1 7S; traseira própria (5 portas).
      return { top: mnHwTopSvg17s(), rear: mnHwRearSvg27s() };
    }
    if (modelId === "BFMIDI-2 6S") {
      return { top: mnHwTopSvg26s(), rear: mnHwRearSvg26s() };
    }
    if (modelId === "BFMIDI-2 NANO") {
      return { top: mnHwTopSvg2nano(), rear: mnHwRearSvg2nano() };
    }
    if (modelId === "BFMIDI-2 MICRO") {
      return { top: mnHwTopSvg2micro(), rear: mnHwRearSvg2micro() };
    }
    if (modelId === "BFMIDI-3 NANO") {
      return { top: mnHwTopSvg3nano(), rear: mnHwRearSvg3nano() };
    }
    if (modelId === "BFMIDI-3 7S") {
      return { top: mnHwTopSvg37s(), rear: mnHwRearSvg37s() };
    }
    if (modelId === "BFMIDI-3 7SW+") {
      // Mesmo topo do 3 7S; traseira ganha EXP IN + DUAL SW IN (lateral).
      return { top: mnHwTopSvg37s(), rear: mnHwRearSvg37swplus() };
    }
    if (modelId === "BFMIDI-3 6SW+") {
      return { top: mnHwTopSvg36swplus(), rear: mnHwRearSvg36swplus() };
    }
    if (modelId === "BFMIDI-3 MICRO") {
      // Painel IDÊNTICO ao BFMIDI-2 MICRO; a única diferença é o USB Host Plus
      // (interno — a porta desenhada "USB HOST" é a mesma). Reusa os 2 desenhos.
      return { top: mnHwTopSvg2micro(), rear: mnHwRearSvg2micro() };
    }
    if (modelId === "BFMIDI-3 NANO+") {
      // Mesmo topo do 3 NANO; traseira ganha EXP IN + DUAL SW IN (lateral).
      return { top: mnHwTopSvg3nano(), rear: mnHwRearSvg3nanoplus() };
    }
    return null;
  }

  window.MN_HW = { models: MN_CONNECTION_MODELS, families: MN_CONNECTION_FAMILIES, views: mnHwSvgsFor };
})();
