# Página de obrigado pós-compra — design

**Por quê:** quem acaba de comprar precisa de boas-vindas, instruções de acesso (login por e-mail, checar spam/lixeira) e do link do grupo do WhatsApp.

## Objetivos
- Página `/obrigado-rxgjq9uafb` (URL secreta, `noindex`), mesmo visual do site.
- Vídeo de boas-vindas editado (fonte `IMG_0570.MP4`, 61 s, 848×392).
- Botão "Entrar no grupo do WhatsApp" → `https://chat.whatsapp.com/KfQcsl8aVzM2QH87dkeYKq`.

**Não-objetivos:** trilha sonora, versão vertical, evento Purchase, backend/verificação de compra.
**Anti-objetivo:** chamar de "segura" uma checagem client-side.

## Segurança (decidido)
Site estático: o link fica visível a quem abrir a página. Barreiras: URL não adivinhável + `noindex` + aprovação de participantes no grupo (já ativa). URL repassada por comprador continua funcionando — aceito.

## Abordagens do vídeo
- **HyperFrames (escolhida):** overlays em HTML/CSS com tokens da marca, renderizados em MP4; ffmpeg para cortes.
- Remotion: equivalente, mas projeto React à parte, mais pesado.
- Só ffmpeg drawtext: animação dura, visual amador.

## Vídeo (decidido com o usuário)
- 16:9, 1920×1080, motion equilibrado.
- Cortes: remove "Não ficou bom." (59,6 s+), respiração inicial e pausas entre frases.
- Zoom alternado 100/110% entre frases; legendas palavra a palavra (Lexend, palavra ativa em magenta).
- Destaques: título de boas-vindas (0–5 s), "Login e senha no seu e-mail" (~32 s), "Entrada · Spam · Lixeira" (~36 s), "Leia · Faça · Pratique" (~47 s), cartão final "Entre no grupo do WhatsApp" (~4 s, fundo navy).
- Voz normalizada (loudnorm), MP4 web (~5–8 MB) em `public/`.

## Página
- Entrada Vite multi-página: `obrigado-rxgjq9uafb.html` + `src/thanks.tsx`; reaproveita tokens/base CSS e Meta Pixel.
- Conteúdo: título de parabéns, vídeo com capa e play, botão WhatsApp, lembrete de e-mail/spam/lixeira.
- `nginx.conf`: `try_files $uri $uri.html $uri/ /index.html`.
- Usuário cadastra a URL como redirecionamento pós-compra na Ticto.

## Fica para o construtor
Tempos exatos dos cortes e overlays (a partir da transcrição com timestamps), poster do vídeo, layout fino da página.
