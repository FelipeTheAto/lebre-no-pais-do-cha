# Lebre no País do Chá — página oficial

React + Vite, sem biblioteca de rotas, animação ou componentes: o que está em `src/` é tudo.

- **Publicar:** enviar para o ramo `master`. O GitHub monta (`npm ci && npm run build`) e grava no ramo `deploy`, que a Hostinger serve.
- **Textos do Google e do WhatsApp:** `index.html` (página) e `vite.config.ts` (programa). Imagem: `public/img/compartilhar.jpg`.
- **Proteções do servidor:** `vite.config.ts`. Serviço novo de fora (vídeo, mapa, medidor) precisa ser liberado na lista `CSP`, senão o navegador bloqueia.
- **Cópia guardada no navegador (cache):** `vite.config.ts`, blocos `CACHE` e `ANTIGOS`. A página é conferida a cada visita; imagem, fonte e vídeo mudam de endereço sozinhos (`?v=`) quando o arquivo muda.
- **Lista de aviso:** banco em `banco/lista.sql`; endereço e chave pública em `src/config.ts`.
- **Teste automático:** `testes/pagina.cjs`.
