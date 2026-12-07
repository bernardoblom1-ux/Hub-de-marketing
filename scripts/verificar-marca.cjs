// Verifica a entrada: animação da marca à esquerda, painel de acesso à direita, acesso disponível desde o início (digitável durante a animação), pausa,
// pular introdução, movimento reduzido, parada ao entrar no hub e enquadramento entre 320 e 1440 px.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const TYPES={'.html':'text/html; charset=utf-8','.webm':'video/webm','.mp4':'video/mp4','.svg':'image/svg+xml'};
(async()=>{
 const root=process.cwd();
 const server=http.createServer((req,res)=>{try{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(p);res.setHeader('Content-Type',TYPES[path.extname(p)]||'application/octet-stream');res.setHeader('Accept-Ranges','bytes');const r=/bytes=(\d+)-(\d*)/.exec(req.headers.range||'');if(r){const s=+r[1],e=r[2]?+r[2]:b.length-1;res.statusCode=206;res.setHeader('Content-Range',`bytes ${s}-${e}/${b.length}`);return res.end(b.subarray(s,e+1))}res.end(b)}catch{res.statusCode=404;res.end()}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/preview-local.html';
 const browser=await chromium.launch({channel:'msedge',args:['--autoplay-policy=no-user-gesture-required']});
 fs.mkdirSync('artifacts',{recursive:true});
 const fail=m=>{throw Error(m)};
 const layer=p=>p.locator('#hlb-login-anim [data-id]').evaluateAll(es=>es.map(e=>e.getAttribute('transform')+e.getAttribute('opacity')).join('|'));
 const uiVisible=p=>p.locator('.hlb-login-ui').evaluate(e=>getComputedStyle(e).visibility==='visible');
 try{
  // Referência intacta: SVG idêntico ao do pacote, exceto os src dos vídeos.
  const ref=process.argv[2];
  const tpl=fs.readFileSync('hub-materiais-cla.html','utf8'),VS=+tpl.match(/"videoStart":([0-9.]+)/)[1];
  if(ref){const file=['logo-review-login-dark.html','logo-review-login.html'].find(n=>fs.existsSync(path.join(ref,n)));const a=fs.readFileSync(path.join(ref,file),'utf8').split('\n')[6].trim().replace(/src="video-fundo\./g,'src="assets/login/video-fundo.');if(!tpl.includes(a))fail('SVG diferente da referência ('+file+')')}

  const page=await browser.newPage({viewport:{width:1440,height:810}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{const mo=new MutationObserver(()=>{const g=document.querySelector('[data-gate]'),l=document.querySelector('#hlb-login-anim [data-id]');if(l&&l.hasAttribute('transform')&&window.__t0==null)window.__t0=performance.now();if(g&&g.classList.contains('is-revealed')&&window.__t1==null){window.__t1=performance.now();mo.disconnect()}});mo.observe(document,{subtree:true,attributes:true,attributeFilter:['class','transform']})});
  await page.goto(url);
  const bg=await page.locator('.hlb-login-bg').evaluate(e=>({aria:e.getAttribute('aria-hidden'),inert:e.inert,pe:getComputedStyle(e).pointerEvents,pos:getComputedStyle(e).position}));
  if(bg.aria!=='true'||!bg.inert||bg.pe!=='none'||bg.pos!=='absolute')fail('Camada de fundo: '+JSON.stringify(bg));
  await page.waitForTimeout(Math.min(3000,VS*1000-1500));
  if(!(await uiVisible(page)))fail('Acesso indisponível durante a animação');
  {const e=page.locator('#gate-email');if(!(await e.evaluate(x=>document.activeElement===x)))fail('Campo de e-mail sem foco no início');await e.pressSequentially('teste');if(await e.inputValue()!=='teste')fail('Não digita durante a animação');await e.fill('')}
  if(!(await page.locator('#hlb-login-anim video').evaluate(v=>v.paused)))fail('Vídeo rodando antes da hora');
  await page.screenshot({path:'artifacts/entrada-intro.png'});
  await page.waitForSelector('.hub-gate.is-revealed',{state:'attached',timeout:(VS+8)*1000});const at=await page.evaluate(()=>(window.__t1-window.__t0)/1000);
  // A animação conta o tempo pelo primeiro quadro (requestAnimationFrame), cujo horário pode anteceder o primeiro desenho
  // enquanto a página carrega; por isso a tolerância abaixo do videoStart é maior que a de cima.
  if(!(at>=VS-.4&&at<VS+.5))fail('Revelação fora do tempo do vídeo: '+at.toFixed(2)+'s');
  await page.waitForTimeout(1500);
  const v=await page.locator('#hlb-login-anim video').evaluate(v=>({paused:v.paused,t:v.currentTime,src:v.currentSrc}));
  if(v.paused||v.t<=0)fail('Vídeo não iniciou: '+JSON.stringify(v));
  if(!(await uiVisible(page)))fail('Acesso não apareceu');
  await page.screenshot({path:'artifacts/entrada.png'});
  // Pausa e retomada.
  await page.locator('[data-motion-toggle]').click();const a1=await layer(page);await page.waitForTimeout(600);
  if(a1!==await layer(page)||!(await page.locator('#hlb-login-anim video').evaluate(v=>v.paused)))fail('Pausa');
  await page.locator('[data-motion-toggle]').click();await page.waitForTimeout(600);
  {let moved=false;for(let i=0;i<20&&!moved;i++){await page.waitForTimeout(200);moved=a1!==await layer(page)}const vp=await page.locator('#hlb-login-anim video').evaluate(v=>v.paused);if(!moved||vp)fail('Retomar: '+JSON.stringify({moved,videoPaused:vp}))}
  // Enquadramento.
  for(const [w,h] of [[1440,810],[1280,800],[1440,1000],[768,1024],[390,844],[320,740]]){
   await page.setViewportSize({width:w,height:h});await page.waitForTimeout(250);
   const d=await page.evaluate(()=>{const st=document.querySelector('.hlb-login-stage').getBoundingClientRect(),pn=document.querySelector('.hlb-login-panel').getBoundingClientRect();return{over:document.documentElement.scrollWidth>innerWidth,split:st.left===0&&Math.abs(st.right-pn.left)<1&&Math.abs(pn.right-innerWidth)<1&&st.height>=innerHeight-1,stacked:st.bottom<=pn.top+1&&st.width===innerWidth}});
   if(d.over)fail('Overflow horizontal em '+w);
   if(w>900?!d.split:!d.stacked)fail('Layout meio a meio em '+w+'x'+h+': '+JSON.stringify(d));
   await page.screenshot({path:`artifacts/entrada-${w}x${h}.png`});
  }
  await page.setViewportSize({width:1440,height:810});
  // Desmontar: entrar no hub para a animação e o vídeo.
  await page.locator('#gate-email').fill('teste.usuario@claglobal.com.br');await page.locator('[data-gate-form] button[type=submit]').click();await page.waitForTimeout(300);
  const b1=await layer(page);await page.waitForTimeout(500);
  if(b1!==await layer(page)||!(await page.locator('#hlb-login-anim video').evaluate(v=>v.paused)))fail('Animação continua após o login');
  if(errors.length)fail(errors.join('\n'));
  await page.close();

  // Pular introdução.
  const p2=await browser.newPage({viewport:{width:1440,height:810}});await p2.goto(url);await p2.waitForTimeout(800);
  await p2.locator('[data-intro-skip]').click();await p2.waitForTimeout(150);
  if(!(await uiVisible(p2))||!(await p2.evaluate(()=>document.activeElement.id==='gate-email')))fail('Pular introdução');
  if(await p2.locator('[data-intro-skip]').isVisible())fail('Botão pular continua visível');
  await p2.close();

  // Movimento reduzido: quadro final e acesso imediatos, vídeo parado.
  const p3=await browser.newPage({viewport:{width:1440,height:810},reducedMotion:'reduce'});await p3.goto(url);await p3.waitForTimeout(400);
  if(!(await uiVisible(p3))||!(await p3.locator('#hlb-login-anim video').evaluate(v=>v.paused)))fail('Movimento reduzido');
  if(await p3.locator('[data-motion-toggle]').isVisible())fail('Pausa visível com movimento reduzido');
  await p3.screenshot({path:'artifacts/entrada-reduced.png'});await p3.close();

  console.log('PASS: SVG da referência, e-mail digitável durante a animação, vídeo em ('+at.toFixed(1)+'s), pausa, pular, movimento reduzido, parada no login, enquadramento 320 a 1440 px.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
