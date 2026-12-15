# Página de obrigado Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** página `/obrigado-rxgjq9uafb` com vídeo de boas-vindas editado e botão do grupo do WhatsApp.

**Architecture:** vídeo montado fora do repo (ffmpeg corta, HyperFrames renderiza overlays sobre o corte); só o MP4 final e o poster entram em `public/`. Página = segunda entrada Vite com React, reaproveitando estilos do site.

**Tech Stack:** ffmpeg 9, HyperFrames 0.10, faster-whisper (timestamps), Vite 8, React 19.

**Spec:** `docs/superpowers/specs/2026-12-15-pagina-obrigado-design.md`

## Global Constraints
- URL: `/obrigado-rxgjq9uafb`, `<meta name="robots" content="noindex, nofollow">`.
- WhatsApp: `https://chat.whatsapp.com/KfQcsl8aVzM2QH87dkeYKq`.
- Vídeo 1920×1080, H.264 + AAC, `+faststart`, ≤ ~8 MB; sem "Não ficou bom.".
- Cores/fontes de `src/styles/tokens.css` (Lexend, Young Serif, navy `#0b1f4d`, magenta `#ec008c`, fio cyan→roxo→magenta).

## Review Focus
- Celular estreito (360 px): vídeo e botão cabem sem rolagem lateral; botão ≥ 44 px.
- Link do WhatsApp abre em nova aba com `rel="noopener"`.
- `/obrigado-rxgjq9uafb` sem `.html` resolve no nginx; rota inexistente ainda cai no `index.html`.
- Legendas sincronizadas depois dos cortes (timestamps remapeados).
- Build falha se a entrada nova não for listada em `rollupOptions.input`.

---

### Task 1: Corte do vídeo
- [ ] Calcular a lista de trechos a manter a partir de `words.json` (pausas > 0,35 s entre frases viram corte; fim em 59,2 s).
- [ ] ffmpeg: `trim/atrim` + `concat`, `loudnorm`, saída `cut.mp4`; remapear timestamps das palavras em `cut-words.json`.
- [ ] Conferir: duração ~56 s, ouvir as emendas (sem cortar sílaba).

### Task 2: Overlays e render (HyperFrames)
- [ ] Composição 1920×1080: vídeo ampliado com zoom alternado por trecho, legendas palavra a palavra, 4 destaques, cartão final de 4 s.
- [ ] Render, checar frames em 0, 5, 32, 36, 47 s e no final.
- [ ] Encode web → `public/video/boas-vindas.mp4` + `public/video/boas-vindas.jpg`.

### Task 3: Página
- Create: `obrigado-rxgjq9uafb.html`, `src/thanks.tsx`, `src/Thanks.css`
- Modify: `vite.config.ts` (input múltiplo), `nginx.conf` (`$uri.html`), `src/config.ts` (`WHATSAPP_URL`)
- [ ] `npm run build` com `VITE_SITE_URL` definido → `dist/obrigado-rxgjq9uafb.html` existe.
- [ ] Ver a página em 360 px e 1280 px (Playwright).
- [ ] Commit.
