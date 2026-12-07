const fs=require('node:fs'),path=require('node:path');
const sourceDir=process.argv[2];
if(!sourceDir)throw Error('Informe a pasta Fundação.');
let template=fs.readFileSync('hub-materiais-cla.html','utf8');
const re=/{% set materiais = (\[[\s\S]*?\]) %}/;
const materials=JSON.parse(template.match(re)[1]);
const files=fs.readdirSync(sourceDir,{withFileTypes:true}).filter(x=>x.isFile()).map(x=>x.name);
files.push('Kit de marca/Kit de Marca HLB Brasil/Kit de Marca HLB Brasil.zip');
for(const file of files){
 const name=path.basename(file),ext=path.extname(name).toLowerCase();
 if(!['.pdf','.pptx','.docx','.xlsx','.zip'].includes(ext))continue;
 const dest='materiais/fundacao/'+name,local=dest.split('/').map(encodeURIComponent).join('/');
 fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(sourceDir,file),dest);
 const existing=materials.find(m=>m.arquivo_local===local);
 if(existing)continue;
 const en=/(?:^|[ _])EN(?:[ ._]|$)/.test(name);
 const cat=/propost|Proposal/i.test(name)?'fund-propostas':/Guia|\.zip$/i.test(name)?'fund-marca':/Relatório|Report/i.test(name)?'fund-relatorios':ext==='.xlsx'?'fund-planilhas':/timbrado/i.test(name)?'fund-papel':'fund-modelos';
 const id='fund-'+name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
 if(materials.some(m=>m.id===id))throw Error('ID duplicado: '+id);
 materials.push({id,cat,titulo:name.replace(/\.[^.]+$/,'').replace(/_/g,' '),desc:'Material oficial HLB Brasil.',tipo:({'.pdf':'PDF','.pptx':'PPT','.docx':'DOCX','.xlsx':'XLSX','.zip':'ZIP'})[ext],idioma:en?'EN':'PT',url:'',arquivo_local:local,atualizado:new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'}),novo:false,destaque:false});
}
template=template.replace(re,'{% set materiais = '+JSON.stringify(materials,null,2)+' %}');fs.writeFileSync('hub-materiais-cla.html',template);
console.log('Importação concluída. Links, IDs e títulos existentes preservados.');
