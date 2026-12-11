import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";
import { createHash } from "crypto";

// Proteções que o servidor manda junto com a página. Uma fonte só, escrita nos dois formatos:
// .htaccess (Hostinger, site oficial) e _headers (Cloudflare, teste).
const CSP = [
  "default-src 'none'",
  "script-src 'self' https://connect.facebook.net https://www.googletagmanager.com",
  "style-src 'self'",
  "img-src 'self' data: https://www.facebook.com https://*.google-analytics.com https://www.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://www.google.com.br",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self' https://jkdepeouxxjqbznuvrrg.supabase.co https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://connect.facebook.net https://www.facebook.com https://*.g.doubleclick.net https://www.google.com https://www.google.com.br",
  "frame-src https://www.facebook.com",
  "form-action 'self' https://www.facebook.com",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const PROTECOES: Record<string, string> = {
  "Content-Security-Policy": CSP, // só roda código nosso e dos medidores; ninguém põe a página dentro de outra
  "Strict-Transport-Security": "max-age=31536000", // sempre conexão segura
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

// Cópias guardadas no navegador. A página é conferida com o servidor a cada visita. O resto pode ficar
// guardado 7 dias, porque o endereço muda junto com o arquivo: o código pelo nome, e imagem, fonte e
// vídeo pelo ?v= que o plugin "versiona" põe. Não usar no-cache nas imagens: a rede da Hostinger
// reenvia o arquivo inteiro a cada visita.
const CACHE = [
  '  Header set Cache-Control "no-cache"',
  '  <FilesMatch "\\.(js|css|webp|svg|png|jpg|ico|woff2|mp4)$">',
  '    Header set Cache-Control "public, max-age=604800"',
  "  </FilesMatch>",
];

// "/img/foto.webp" vira "/img/foto.webp?v=1a2b3c4d", com o código tirado do conteúdo do arquivo
const PUBLICO = path.resolve(__dirname, "public");
const versoes = new Map(
  fs.readdirSync(PUBLICO, { recursive: true, encoding: "utf8" })
    .filter((f) => /\.(js|webp|svg|png|jpg|ico|woff2|mp4|pdf)$/.test(f))
    .map((f) => [`/${f.replaceAll("\\", "/")}`, createHash("sha1").update(fs.readFileSync(path.join(PUBLICO, f))).digest("hex").slice(0, 8)]),
);
const comVersao = (t: string) => t.replace(/(?<=[\s"'`(])\/[\w./-]+\.\w+(?=[\s"'`)])/g, (u) => (versoes.has(u) ? `${u}?v=${versoes.get(u)}` : u));
const versiona = (): Plugin => ({
  name: "lebre-versiona",
  apply: "build",
  enforce: "pre",
  transform(codigo, id) {
    if (/[\\/]src[\\/].+\.(tsx?|css)$/.test(id)) return { code: comVersao(codigo), map: null };
  },
  transformIndexHtml: { order: "post", handler: comVersao },
});

// Código das versões anteriores a 10/12/2026, que saíam sem essa conferência. Quem ainda tem a página
// antiga guardada pede um destes arquivos: ele recarrega a página (uma vez só) e traz a atual.
const ANTIGOS = ["Y7rvmgID", "Cs4unWlv", "57zaxK50", "8VbQEygC", "BLw18u1D", "rw9fwaes"];
const RECARREGA = `(function () {
  try {
    if (sessionStorage.getItem("lebre-recarregou")) return;
    sessionStorage.setItem("lebre-recarregou", "1");
  } catch (e) { return; }
  location.reload();
})();
`;

const PROGRAMA = {
  titulo: "Programa da peça | Lebre no País do Chá",
  descricao: "Ficha técnica, textos e créditos da temporada de 2026 da Lebre no País do Chá, peça de teatro e dança da TheAto Produções.",
};

const finaliza = (): Plugin => ({
  name: "lebre-finaliza",
  apply: "build",
  closeBundle() {
    const saida = path.resolve(__dirname, "dist");
    const html = fs.readFileSync(path.join(saida, "index.html"), "utf8");
    // /programa ganha título e descrição próprios para Google e WhatsApp
    const programa = html
      .replace(/<title>.*?<\/title>/, `<title>${PROGRAMA.titulo}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${PROGRAMA.descricao}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${PROGRAMA.titulo}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${PROGRAMA.descricao}`)
      .replace(/((?:rel="canonical" href|property="og:url" content)="[^"]*\/)"/g, '$1programa/"');
    fs.mkdirSync(path.join(saida, "programa"), { recursive: true });
    fs.writeFileSync(path.join(saida, "programa/index.html"), programa);

    for (const nome of ANTIGOS) fs.writeFileSync(path.join(saida, `assets/index-${nome}.js`), RECARREGA);

    const linhas = Object.entries(PROTECOES);
    fs.writeFileSync(path.join(saida, "_headers"), `/*\n${linhas.map(([k, v]) => `  ${k}: ${v}`).join("\n")}\n`);
    fs.writeFileSync(path.join(saida, ".htaccess"), [
      "<IfModule mod_headers.c>",
      ...linhas.map(([k, v]) => `  Header always set ${k} "${v}"`),
      ...CACHE,
      "</IfModule>",
      "<IfModule mod_rewrite.c>",
      "  RewriteEngine On",
      "  RewriteBase /",
      "  RewriteRule ^index\\.html$ - [L]",
      "  RewriteCond %{REQUEST_URI} !^/assets/", // código que não existe dá erro, em vez de devolver a página no lugar
      "  RewriteCond %{REQUEST_FILENAME} !-f",
      "  RewriteCond %{REQUEST_FILENAME} !-d",
      "  RewriteRule . /index.html [L]",
      "</IfModule>",
      "",
    ].join("\n"));
  },
});

export default defineConfig({
  plugins: [versiona(), react(), finaliza()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
