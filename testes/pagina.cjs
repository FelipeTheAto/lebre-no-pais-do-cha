// Teste automático da página da Lebre. Rodar antes de mostrar qualquer mudança:
//   RAIZ=<pasta do build> node ../../../../caixa-de-ferramentas/teste-de-pagina/testar.cjs testes/pagina.cjs
const path = require('path');
const vai = async (p, sel) => { await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'center' }), sel); await p.waitForTimeout(400); };
const estados = [];
for (const f of [0.25, 0.5, 0.75, 1]) estados.push({ nome: `olho da lebre ${f * 100}%`, fazer: async (p) => { await p.evaluate((v) => { const a = document.querySelector('.abertura'); scrollTo(0, (a.offsetHeight - innerHeight) * v); }, f); await p.waitForTimeout(300); } });
for (let n = 1; n <= 5; n++) estados.push({ nome: `pergunta ${n} aberta`, fazer: async (p) => { await vai(p, `.perguntas details:nth-child(${n})`); await p.evaluate((i) => { document.querySelectorAll('.perguntas details')[i].open = true; }, n - 1); await p.waitForTimeout(100); } });
estados.push({ nome: 'lista enviada', fazer: async (p) => { await p.route('**/rpc/entrar_na_lista', (r) => r.fulfill({ json: { ok: true } })); /* nunca grava no banco de verdade */ await vai(p, '.lista form'); await p.fill('[name=nome]', 'Maria das Graças'); await p.fill('[name=whatsapp]', '45999999999'); await p.fill('[name=cidade]', 'Francisco Beltrão'); await p.check('[name=aceite]'); await p.check('[name=maior]'); await p.click('.lista form button'); await p.waitForTimeout(200); } });
module.exports = {
  nome: 'Lebre, novo visual',
  raiz: process.env.RAIZ || path.join(__dirname, '..', 'dist'),
  saida: process.env.SAIDA || path.join(__dirname, 'resultados'),
  telas: [[360, 640, true], [390, 780, true], [768, 1024, true], [1280, 720, false], [1440, 900, false], [1920, 1080, false]],
  paginas: [{ nome: 'página', url: '/', estados }],
  regras: { camadas: 'main section', pilhas: '.foto,.ab-quadro,.filme-quadro,.virada', proibidos: ['parallela', 'lovable'], primeiraTela: ['.ab-texto h1', '.ab-acoes .botao'], fonteTitulo: 'nenhuma', cartazMin: 0, ignorar: '.sr,.topo,.topo *,.eco::before', gigantePx: 130 },
};
