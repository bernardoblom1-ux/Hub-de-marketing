// Atualiza o hub com a pasta MCT/Marca: Fundação (arquivos alterados) + seção Comercial (novos materiais).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(path.resolve('package.json'));
const pdfjs = await import(path.resolve('node_modules/pdfjs-dist/legacy/build/pdf.mjs').replace(/\\/g, '/').replace(/^([A-Z]):/, 'file:///$1:'));

const M = process.argv[2];
const F = 'hub-materiais-cla.html';
let t = fs.readFileSync(F, 'utf8');
const getList = (name) => JSON.parse(t.match(new RegExp(`{% set ${name} = (\\[[\\s\\S]*?\\]) %}`))[1]);
const setList = (name, v) => { t = t.replace(new RegExp(`({% set ${name} = )\\[[\\s\\S]*?\\]( %})`), (_, a, b) => a + JSON.stringify(v, null, 2) + b); };
const enc = (p) => p.split('/').map(encodeURIComponent).join('/');
const day = (file) => fs.statSync(file).mtime.toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
const pages = async (file) => { try { const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(file)), disableFontFace: true }).promise; return doc.numPages; } catch { return undefined; } };

const secoes = getList('secoes'), categorias = getList('categorias'), materiais = getList('materiais');

// 1) Fundação: copia os arquivos alterados e atualiza a data dos registros
const changed = [
  ['Modelo_base_de_propostas_2026_HLB_Brasil.pptx', 'Modelo_base_de_propostas_2026_HLB_Brasil.pptx'],
  ['Proposal_Template_2026_HLB_Brasil_EN.pptx', 'Proposal_Template_2026_HLB_Brasil_EN.pptx'],
  ['Kit de Marca HLB Brasil (2).zip', 'Kit de Marca HLB Brasil.zip'],
];
for (const [src, dst] of changed) {
  const from = path.join(M, 'Fundação', src), to = 'materiais/fundacao/' + dst;
  fs.copyFileSync(from, to);
  const rec = materiais.find((m) => decodeURIComponent(m.arquivo_local) === to);
  if (rec) { rec.atualizado = day(from); rec.novo = true; }
  console.log('Fundação atualizada:', dst, rec ? rec.id : '(sem registro)');
}

// 2) Seção Comercial
if (!secoes.some((s) => s.id === 'comercial')) secoes.push({
  id: 'comercial', nome: 'Comercial',
  descricao: 'Apresentações institucionais e de soluções para enviar a clientes.',
  icone: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M3 7h18v13H3zM8 7V4h8v3M3 12h18'/></svg>",
});
const addCat = (c) => { if (!categorias.some((x) => x.id === c.id)) categorias.push(c); };
addCat({ id: 'com-institucional', nome: 'Institucional', descricao: 'Perfil da empresa e credenciais da HLB Tax & BPS.', secao: 'comercial',
  icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V7l8-4 8 4v14M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01"/></svg>' });
addCat({ id: 'com-solucoes', nome: 'Soluções', descricao: 'Apresentações de cada solução, em português e inglês quando houver.', secao: 'comercial',
  icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>' });

// [id, categoria, título, descrição, arquivo de origem, idioma, versão PT (para EN), destaque]
const NOVOS = [
  ['com-company-profile-pt', 'com-institucional', 'Company Profile HLB Tax & BPS', 'Apresentação institucional da HLB Tax & BPS: quem somos, soluções, rede global e credenciais.', 'Institucional/HLB Tax & BPO - Company Profile PT.pdf', 'PT', null, true],
  ['com-company-profile-en', 'com-institucional', 'Company Profile HLB Tax & BPS · EN', 'Apresentação institucional da HLB Tax & BPS, em inglês.', 'Institucional/HLB Tax & BPO - Company Profile EN.pdf', 'EN', 'com-company-profile-pt', false],
  ['com-credenciais', 'com-institucional', 'Credenciais HLB Tax & BPS', 'Credenciais e cases da HLB Tax & BPS.', 'Institucional/assets/HLB Tax e BPO - Credenciais v2.pdf', 'PT', null, true],
  ['com-bps', 'com-solucoes', 'Outsourcing BPS', 'Apresentação da solução de terceirização de serviços (BPS) da HLB Brasil.', 'BPS/Outsourcing-BPS-HLB-Brasil-previa.pdf', 'PT', null, false],
  ['com-lei-do-bem-pt', 'com-solucoes', 'Incentivos fiscais: Lei do Bem', 'Apresentação da solução de incentivos fiscais à inovação (Lei do Bem).', 'Incentivos fiscais l Lei do bem/Lei-do-Bem-HLB-Brasil-previa.pdf', 'PT', null, false],
  ['com-lei-do-bem-en', 'com-solucoes', 'Incentivos fiscais: Lei do Bem · EN', 'Apresentação da solução de incentivos fiscais à inovação (Lei do Bem), em inglês.', 'Incentivos fiscais l Lei do bem/Lei-do-Bem-HLB-Brasil-EN-preview.pdf', 'EN', 'com-lei-do-bem-pt', false],
  ['com-creditos-pt', 'com-solucoes', 'Levantamento de créditos', 'Apresentação da solução de recuperação e levantamento de créditos tributários.', 'Levantamento de crédito/Levantamento-de-Creditos-HLB-Brasil-previa.pdf', 'PT', null, false],
  ['com-creditos-en', 'com-solucoes', 'Levantamento de créditos · EN', 'Apresentação da solução de recuperação de créditos tributários, em inglês (Tax Credit Recovery).', 'Levantamento de crédito/Tax-Credit-Recovery-HLB-Brasil-EN-preview.pdf', 'EN', 'com-creditos-pt', false],
  ['com-reforma-pt', 'com-solucoes', 'Reforma Tributária', 'Apresentação da solução de apoio à Reforma Tributária.', 'Reforma Tributária/Reforma-Tributaria-HLB-Brasil.pdf', 'PT', null, true],
  ['com-reforma-en', 'com-solucoes', 'Reforma Tributária · EN', 'Apresentação da solução de apoio à Reforma Tributária, em inglês (Tax Reform).', 'Reforma Tributária/Tax-Reform-HLB-Brasil-EN-.pdf', 'EN', 'com-reforma-pt', false],
  ['com-precos-de-transferencia', 'com-solucoes', 'Preços de Transferência', 'Apresentação da solução de Preços de Transferência.', 'Transfer Pricing/HLB Brasil - Preços de Transferência.pdf', 'PT', null, false],
];
fs.mkdirSync('materiais/comercial', { recursive: true });
for (const [id, cat, titulo, desc, src, idioma, versao, destaque] of NOVOS) {
  const from = path.join(M, src), name = path.basename(src).replace(/Tax (&|e) BPO/, 'Tax $1 BPS'), to = 'materiais/comercial/' + name;
  fs.copyFileSync(from, to);
  const rec = { id, cat, titulo, desc, tipo: 'PDF', url: '', arquivo_local: enc(to), atualizado: day(from), novo: true, destaque, idioma };
  const n = await pages(from); if (n) rec.paginas = n;
  if (versao) rec.versao_de = versao;
  const old = materiais.findIndex((m) => m.id === id);
  if (old >= 0) materiais[old] = { ...rec, url: materiais[old].url || '' }; else materiais.push(rec);
  console.log('Comercial:', id, n ? n + ' págs.' : '');
}

setList('secoes', secoes); setList('categorias', categorias); setList('materiais', materiais);
fs.writeFileSync(F, t);
console.log('Total de materiais:', materiais.length);
