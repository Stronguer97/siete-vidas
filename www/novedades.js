/* Novedades y actualizaciones: se leen de las versiones publicadas en GitHub. */
{
const C=Juego,$=i=>document.getElementById(i),D=$('dlg');
const REPO='Stronguer97/siete-vidas',cap=window.Capacitor,app=cap?.Plugins?.App,upd=cap?.Plugins?.Updater,HIST='sietevidas-novedades';
let mine={build:0,version:''},fresh=null,hist=[];
try{const h=JSON.parse(localStorage.getItem(HIST));if(Array.isArray(h))hist=h}catch{}
// Las notas vienen del mensaje del commit: se quitan las líneas técnicas del final
const limpia=t=>t.replace(/\r/g,'').split('\n').filter(l=>!/^(co-authored-by|claude-session|signed-off-by):/i.test(l.trim())).join('\n').replace(/^(.*) \(#\d+\)$/m,'$1').trim();
/* Historial de versiones publicadas, de la más nueva a la más antigua. Se guarda para verlo sin conexión. */
const look=async()=>{const q=await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=50`,{cache:'no-store',signal:AbortSignal.timeout(12000)});if(!q.ok)throw Error('http');
 hist=(await q.json()).filter(j=>!j.draft&&!j.prerelease).map(j=>{const f=j.assets.find(a=>a.name.endsWith('.apk'));return f&&{build:+j.tag_name.split('.').pop(),tag:j.tag_name.replace(/^v/,''),fecha:j.published_at,url:f.browser_download_url,mb:f.size/1048576,notes:limpia(j.body||'')}}).filter(Boolean).sort((a,b)=>b.build-a.build);
 if(!hist.length)throw Error('none');try{localStorage.setItem(HIST,JSON.stringify(hist))}catch{}return hist[0]};
const badge=(t,c='')=>{$('eUp').className='px '+c;$('eUp').querySelector('span').textContent=t};
const estado=()=>fresh?badge('¡Actualizar!','nueva'):badge('Al día','bien');
const note=(h,t,b='')=>C.ventana(`<h2 id="dt">${h}</h2><p>${t}</p>${b}`);
const lista=()=>hist.map(v=>`<li${v.build===mine.build?' class="mia"':''}><div><b>${C.esc(v.tag)}</b><time>${new Date(v.fecha).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})}</time>${v.build===mine.build?'<em>La tuya</em>':mine.build&&v.build>mine.build?'<em class="n2">Nueva</em>':''}</div><p class="notes">${C.esc(v.notes||'Mejoras y arreglos')}</p></li>`).join('');
async function novedades(){const me=C.turno(),pinta=(aviso='')=>{if(me!==C.job)return;note('Novedades',aviso,`<ol class="hist">${lista()}</ol>`);if(!aviso)D.querySelector('h2+p').remove()};
 C.S.visto=mine.build;C.guarda();punto();
 if(hist.length)pinta();else note('Novedades','Buscando el historial…');const abierto=C.job;
 try{const antes=JSON.stringify(hist);await look();if(abierto===C.job&&(JSON.stringify(hist)!==antes||!D.querySelector('.hist')))pinta();fresh=mine.build&&hist[0].build>mine.build?hist[0]:null;if(mine.build)estado()}
 catch{if(abierto!==C.job)return;if(hist.length)pinta('Sin conexión: esto es lo último que se guardó.');else{note('Novedades','No he podido conectar. El juego funciona igual sin conexión; prueba más tarde.','<button class="px oro mid" id="again">Reintentar</button>');$('again').onclick=novedades}}}
const punto=()=>$('eNew').classList.toggle('punto',mine.build>0&&C.S.visto!==mine.build);
async function update(ya){const me=C.turno();if(!ya)note('Actualizar','Buscando una versión nueva…');
 let v;try{v=ya||await look()}catch(e){if(me===C.job)note('Actualizar',e.message==='none'?'Todavía no hay ninguna versión publicada.':'No he podido conectar. El juego sigue funcionando sin conexión; prueba más tarde.','<button class="px oro mid" id="again">Reintentar</button>'),$('again').onclick=update;return}
 fresh=v.build>mine.build?v:null;estado();if(me!==C.job)return;
 if(!fresh)return note('Estás al día',`Tienes la última versión, la ${C.esc(mine.version)}.`,'<button class="px oro mid" data-x>Vale</button>');
 Sonido.aviso();const pend=hist.filter(h=>h.build>mine.build);
 note('Hay versión nueva',`Tienes la ${C.esc(mine.version)} y está disponible la ${C.esc(v.tag)} (${v.mb.toLocaleString('es-ES',{maximumFractionDigits:1})} MB). Tu gato y tu piso se conservan.`,`<p class="notes">${C.esc(pend.map(h=>h.notes).filter(Boolean).join('\n\n').slice(0,900))}</p><button class="px oro mid" id="getup">Actualizar</button><button class="px" data-x>Ahora no</button>`);
 $('getup').onclick=()=>grab(v)}
async function grab(v){
 if(!(await upd.canInstall()).ok){note('Falta un permiso','Android necesita que autorices a Siete Vidas a instalar sus actualizaciones. Activa el interruptor, vuelve aquí y pulsa Continuar. Solo hay que hacerlo una vez.','<button class="px oro mid" id="perm">Abrir ajustes</button><button class="px" id="cont">Continuar</button>');
  $('perm').onclick=()=>upd.openSettings();$('cont').onclick=()=>grab(v);return}
 note('Descargando','No cierres la app.','<div class="wait"><div id="ws" class="n" role="status">0 %</div><div class="bar"><i id="wb"></i></div></div>');
 try{await upd.install({url:v.url});note('Descarga lista','Confirma la instalación en la ventana de Android.','<button class="px oro mid" id="again">Volver a intentarlo</button>');$('again').onclick=()=>grab(v)}
 catch{note('No se ha podido descargar','Comprueba la conexión y vuelve a probar. Tu partida está intacta.','<button class="px oro mid" id="again">Reintentar</button>');$('again').onclick=()=>grab(v)}}
$('eNew').onclick=()=>{Sonido.toque();novedades()};$('eUp').onclick=()=>{Sonido.toque();update()};C._novedades={update,mia:v=>mine=v};
// Si hay versión nueva se dice en la fachada, antes de entrar al juego
const avisa=()=>{if(!fresh)return;if(!C.listo)return setTimeout(avisa,200);if(C.viva==='portada'&&!D.open)update(fresh)};
if(cap?.isNativePlatform?.()&&app&&upd){
 $('eUp').hidden=false;badge('Buscando…');
 upd.addListener('progress',e=>{const w=$('ws'),b=$('wb');if(w&&b){w.textContent=e.percent+' %';b.style.width=e.percent+'%'}});
 app.addListener('backButton',()=>C.atras()||app.minimizeApp());
 app.getInfo().then(async i=>{mine={build:+i.build,version:i.version};punto();try{const v=await look();if(v.build>mine.build)fresh=v;estado();avisa()}catch{badge('Sin conexión')}}).catch(()=>badge('Actualizar'));
}
punto();Object.defineProperty(C,'version',{get:()=>mine.version});
}
