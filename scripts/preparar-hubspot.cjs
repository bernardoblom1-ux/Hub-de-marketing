// Prepara a pasta HubSpot/ para o deploy.
// Uso: node scripts/preparar-hubspot.cjs [URL_BASE_DO_FILE_MANAGER]
// Sem argumento, os links ficam com o marcador __ARQUIVOS__/ para trocar depois.
// Exemplo: node scripts/preparar-hubspot.cjs "https://123456.fs1.hubspotusercontent-na1.net/hubfs/123456/hub-materiais/"
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'HubSpot');
const fm = path.join(out, 'file-manager', 'hub-materiais');
let base = process.argv[2] || '__ARQUIVOS__/';
if (!base.endsWith('/')) base += '/';

const slug = name => {
  const ext = path.extname(name).toLowerCase();
  const stem = path.basename(name, path.extname(name)).normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, 'e').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return stem + ext;
};
const copy = (src, rel) => {
  const dest = path.join(fm, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return rel;
};

fs.rmSync(path.join(out, 'file-manager'), { recursive: true, force: true });
let s = fs.readFileSync(path.join(root, 'hub-materiais-cla.html'), 'utf8');
const lista = [['Arquivo no File Manager', 'Origem', 'Usado em']];

// 1. Materiais: copia com nome seguro e preenche o link de quem ainda não tem link (SharePoint tem prioridade)
const re = /({% set materiais = )(\[[\s\S]*?\])( %})/;
const materiais = JSON.parse(s.match(re)[2]);
const usados = new Set();
for (const m of materiais) {
  const local = m.arquivo_local;
  delete m.arquivo_local;
  if (!local) continue;
  const src = path.join(root, decodeURIComponent(local));
  if (!fs.existsSync(src)) throw new Error('Arquivo não encontrado: ' + src);
  const pasta = local.split('/')[1];
  const rel = 'materiais/' + pasta + '/' + slug(path.basename(src));
  if (usados.has(rel)) throw new Error('Nome repetido: ' + rel);
  usados.add(rel);
  copy(src, rel);
  if (!m.url) m.url = base + rel;
  lista.push([rel, path.relative(root, src), 'Material ' + m.id + (m.url.startsWith(base) ? '' : ' (link próprio já cadastrado; arquivo opcional)')]);
}
s = s.replace(re, (_, a, __, b) => a + JSON.stringify(materiais, null, 2) + b);

// 2. Vídeos da entrada
for (const ext of ['webm', 'mp4']) {
  const from = 'assets/login/video-fundo.' + ext;
  if (!s.includes(from)) throw new Error('Vídeo não referenciado: ' + from);
  s = s.split(from).join(base + 'login/video-fundo.' + ext);
  lista.push([copy(path.join(root, from), 'login/video-fundo.' + ext), from, 'Vídeo de fundo da tela de entrada']);
}

// 3. Logo da assinatura de e-mail: arquivo hospedado funciona melhor no Outlook do que imagem embutida
const logo = s.match(/var LOGO_DATA='data:image\/png;base64,([^']+)'/);
if (!logo) throw new Error('LOGO_DATA não encontrado');
fs.mkdirSync(path.join(fm, 'assinatura'), { recursive: true });
fs.writeFileSync(path.join(fm, 'assinatura', 'logo-hlb-brasil.png'), Buffer.from(logo[1], 'base64'));
if (!s.includes("var LOGO_URL='';")) throw new Error('LOGO_URL não encontrado');
s = s.replace("var LOGO_URL='';", "var LOGO_URL='" + base + "assinatura/logo-hlb-brasil.png';");
lista.push(['assinatura/logo-hlb-brasil.png', '(extraído do gerador)', 'Logo da assinatura de e-mail']);

// 4. Nada de caminho local pode sobrar
const sobra = s.match(/["'(](?:assets|materiais)\/[^"')]+/g);
if (sobra) throw new Error('Caminhos locais restantes: ' + sobra.join(', '));

fs.writeFileSync(path.join(out, 'hub-materiais-cla.html'), s);
fs.writeFileSync(path.join(out, 'lista-de-arquivos.csv'), '﻿' + lista.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\r\n'));
const total = lista.length - 1;
console.log(`HubSpot/ pronto: template + ${total} arquivos em file-manager/hub-materiais. Base: ${base}`);
