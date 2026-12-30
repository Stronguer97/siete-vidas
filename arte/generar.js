// Abre cada escena en Chromium y guarda sus dibujos en /tmp/capas/<escena>. Uso: node generar.js piso cerca portada
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),raiz=path.join(__dirname,'..');
const tipo={'.js':'text/javascript','.html':'text/html'},escenas=process.argv.slice(2);if(!escenas.length)escenas.push('piso','cerca','portada');
const s=http.createServer((q,r)=>fs.readFile(path.join(raiz,path.normalize(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':tipo[path.extname(q.url)]||'text/plain'});r.end(d)})).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const n of escenas){const p=await b.newPage();p.on('pageerror',e=>{console.error(n,e.message);process.exitCode=1});p.on('console',m=>m.type()==='error'&&console.error(n,m.text()));
  await p.goto(`http://127.0.0.1:${s.address().port}/arte/${n}.html`);await p.waitForFunction(()=>window.listo,null,{timeout:240000});
  const{c,m}=await p.evaluate(async()=>{const t=await import('/arte/taller.js');return{c:t.fuera,m:t.medidas}}),d='/tmp/capas/'+n;fs.rmSync(d,{recursive:true,force:true});
  for(const k in c){const f=`${d}/${k}.png`;fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(c[k].split(',')[1],'base64'))}fs.writeFileSync(d+'/medidas.json',JSON.stringify(m));await p.close()}
 await b.close();s.close()});
