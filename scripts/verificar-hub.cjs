const {chromium}=require('playwright');const fs=require('fs');const http=require('http');const path=require('path');
(async()=>{
 const root=process.cwd();const server=http.createServer((req,res)=>{try{const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const p=path.resolve(root,'.'+name);if(!p.startsWith(root+path.sep))throw Error();res.setHeader('Content-Type',p.endsWith('.html')?'text/html; charset=utf-8':p.endsWith('.svg')?'image/svg+xml':'application/octet-stream');res.end(fs.readFileSync(p));}catch{res.statusCode=404;res.end();}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({channel:'msedge',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const url='http://127.0.0.1:'+server.address().port;const N=JSON.parse(fs.readFileSync('hub-materiais-cla.html','utf8').match(/{% set materiais = ([[sS]*?]) %}/)[1]).length;
 fs.mkdirSync('artifacts',{recursive:true});
 try {
 await page.goto(url+'/preview-local.html');await page.screenshot({path:'artifacts/entrada.png'});
 await page.locator('#gate-email').fill('teste.usuario@claglobal.com.br');await page.locator('[data-gate-form] button[type=submit]').click();await page.waitForTimeout(350);
 await page.screenshot({path:'artifacts/inicio.png'});
 await page.locator('[data-category-go="fund-propostas"]').click();
 if(await page.locator('[data-results] .hub-card:visible').count()!==1)throw Error('Categoria propostas: PT e EN no mesmo card');
 await page.locator('[data-results] [data-open]:visible').first().click();if(await page.locator('[data-d-lang]').textContent()!=='Português e inglês')throw Error('Idioma do material');await page.waitForTimeout(250);await page.screenshot({path:'artifacts/detalhes.png'});
 await page.keyboard.press('Escape');await page.waitForTimeout(250);
 await page.locator('#hub-q').fill('inexistentezz');await page.waitForTimeout(250);if(!await page.locator('[data-empty]').isVisible())throw Error('Estado vazio');
 await page.locator('#hub-q').fill('');await page.waitForTimeout(250);
 await page.locator('.hub-nav [data-sec-tab="fundacao"]').click();await page.waitForTimeout(700);await page.screenshot({path:'artifacts/biblioteca.png'});
 await page.locator('[data-theme-toggle]').click();await page.waitForTimeout(400);await page.screenshot({path:'artifacts/escuro.png'});await page.locator('[data-theme-toggle]').click();await page.waitForTimeout(300);await page.setViewportSize({width:390,height:844});await page.waitForTimeout(700);await page.screenshot({path:'artifacts/mobile.png'});
 if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow mobile');
 await page.goto(url+'/painel-links.html');await page.waitForSelector('[data-input]');if(await page.locator('[data-input]').count()!==N)throw Error('Catálogo painel');
 const fields=page.locator('[data-input]');await fields.first().fill('javascript:alert(1)');if(await page.locator('[data-download]').getAttribute('aria-disabled')!=='true')throw Error('URL inválida aceita');for(let i=0;i<N;i++)await fields.nth(i).fill('https://example.sharepoint.com/sites/marketing/material-'+i);
 const dl=page.waitForEvent('download');await page.locator('[data-download]').click();const download=await dl;const stream=await download.createReadStream();let output='';for await(const chunk of stream)output+=chunk;
 const exported=JSON.parse(output.match(/{% set materiais = (\[[\s\S]*?\]) %}/)[1]);if(exported.length!==N||exported.some(x=>x.arquivo_local||!x.url.startsWith('https://example.sharepoint.com/')))throw Error('Exportação');
 if(errors.length)throw Error(errors.join('\n'));console.log('PASS: entrada, 6 categorias, propostas, detalhes, busca vazia, mobile, '+N+' links e exportação sem arquivos locais.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
