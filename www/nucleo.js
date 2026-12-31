/* Partida guardada, ventanas, imágenes y el bucle que mueve cada escena. */
window.Juego=(()=>{
const $=i=>document.getElementById(i),D=$('dlg'),raiz=document.documentElement,KEY='sietevidas1';
const N=n=>Math.round(n).toLocaleString('es-ES',{useGrouping:'always'}),BI=n=>`${N(n)} ${Math.abs(n)===1?'bigote':'bigotes'}`,hoy=(d=new Date())=>d.toLocaleDateString('sv');
// Los gatos hablan en masculino o en femenino: en los textos, ø es la o o la a, y {uno|una} elige
const ella=G=>!!G&&(G.de==='mio'?G.vidas_ella===1:!!G.de&&G.de!=='levi'),gen=(t,G=S.gato)=>typeof t==='string'?t.replace(/ø/g,ella(G)?'a':'o').replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(m,a,b)=>ella(G)?b:a):t;
const dichas=[],recuerda=t=>{dichas.push(t);if(dichas.length>30)dichas.shift()};
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),azar=(a,b)=>a+Math.random()*(b-a),elige=a=>a[Math.random()*a.length|0],ease=k=>k*k*(3-2*k),pausa=ms=>new Promise(r=>setTimeout(r,ms));
const suave=matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- Partida ---------- */
const nueva=()=>({v:1,gato:null,tiene:[],big:0,nec:{ham:62,ene:80,hig:80,ani:70},t:Date.now(),cari:0,
 piso:{pared:1,suelo:1,tiene:['pared1','suelo1','cama1','lampara1','banera','cuenco'],m:[{n:'cama1',x:0,z:4,g:0},{n:'cuenco',x:8,z:3,g:0},{n:'lampara1',x:4,z:4,g:0},{n:'banera',x:9,z:13,g:0}]},lleno:0,radio:'siesta',persiana:0,
 manias:[],sabe:[],queja:null,quejas:0,vol:{mus:.45,fx:.8,vib:true},snd:true,avisos:{si:false,ham:true,ani:true,hora:19},marca:0,partidas:0,dias:0,dia:'',visto:0,sec:{},escenas:[],pistas:{}});
// De visita en otra casa, S enseña la de tu amigo; la tuya espera en `mia` y es la que se guarda
const S=nueva();let quieta=false,mia=null;const deVisita=c=>{if(c){if(!mia)mia=Object.fromEntries(Object.keys(c).map(k=>[k,S[k]]));Object.assign(S,c)}else if(mia){Object.assign(S,mia);mia=null}};
const guarda=()=>{if(quieta)return;try{localStorage.setItem(KEY,JSON.stringify(mia?{...S,...mia}:S,(k,v)=>k==='bota'||k==='tiembla'||k==='cae'?undefined:v))}catch{}};
const limpia=g=>{if(!g||typeof g!=='object')g={};const n=nueva();Object.assign(S,n,g);for(const k of['nec','piso','vol','avisos','sec','pistas'])S[k]={...n[k],...(g[k]||{})};
 for(const k in n)if(typeof n[k]==='number'&&!Number.isFinite(S[k]))S[k]=n[k];for(const k in n.nec)if(!Number.isFinite(S.nec[k]))S.nec[k]=n.nec[k];for(const k of['tiene','manias','sabe','escenas'])if(!Array.isArray(S[k]))S[k]=[];if(!Array.isArray(S.piso.m))S.piso.m=[];if(!Array.isArray(S.piso.tiene))S.piso.tiene=n.piso.tiene};
try{limpia(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{limpia({})}
const gana=(n,quien)=>{if(!n)return;S.big+=n;guarda();marcador(n)},paga=n=>{if(S.big<n)return false;S.big-=n;guarda();marcador(-n);return true};

/* ---------- Marcador: las cifras ruedan hasta su valor ---------- */
let visto=null,rueda=0;
const marcador=(mas=0)=>{const e=$('big');if(visto===null)visto=S.big;cancelAnimationFrame(rueda);const a=visto,b=S.big,t0=performance.now();const va=()=>{const k=lim((performance.now()-t0)/500);visto=Math.round(a+(b-a)*ease(k));e.textContent=BI(visto);if(k<1)rueda=requestAnimationFrame(va)};suave.matches?(visto=b,e.textContent=BI(b)):va();
 if(mas){const m=document.createElement('span');m.className='mas'+(mas<0?' menos':'');m.textContent=(mas>0?'+':'−')+Math.abs(mas);$('cajaB').append(m);setTimeout(()=>m.remove(),1100)}};

/* ---------- Vibración y sonido ---------- */
let vibT=0;const vibrar=(p,leve)=>{if(!S.vol.vib||leve&&performance.now()<vibT)return;if(!leve)vibT=performance.now()+[].concat(p).reduce((a,b)=>a+b,0);try{navigator.vibrate?.(p)}catch{}};Sonido.vibra=p=>vibrar(p,1);
const suena=()=>{Sonido.si=S.snd;Sonido.volumen(S.vol.fx);Musica.volumen(S.vol.mus);if(S.radio){Musica.disco(S.radio);Musica.empezar()}else Musica.parar()};

/* ---------- Iconos de 12 × 12 ---------- */
const ico=(d,z=28)=>`<svg viewBox="0 0 12 12" width="${z}" height="${z}" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
const IC={foto:'M1 3h3V2h4v1h3v7H1zM5 4v1H4v3h1v1h2V8h1V5H7V4z',atras:'M7 1h2v10H7zM5 3h2v6H5zM3 5h2v2H3z',tuerca:'M5 0h2v2H5zM5 10h2v2H5zM0 5h2v2H0zM10 5h2v2h-2zM2 2h2v2H2zM8 2h2v2H8zM2 8h2v2H2zM8 8h2v2H8zM4 2h4v2H4zM4 8h4v2H4zM2 4h2v4H2zM8 4h2v4H8z',si:'M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v4H7zM9 2h1v1H9zM10 3h1v6h-1zM9 9h1v1H9z',no:'M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v1H7zM8 5h1v1H8zM9 6h1v1H9zM10 7h1v1h-1zM10 4h1v1h-1zM9 5h1v1H9zM8 6h1v1H8zM7 7h1v1H7z'};
const pinta=(c,o)=>{c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0);return c};
const sacude=b=>{Sonido.no();if(!b)return;b.classList.remove('vibra');void b.offsetWidth;b.classList.add('vibra')};

/* ---------- Ventanas ---------- */
let job=0,alCerrar=null;
const ventana=(h,cierra,o={})=>{h=gen(h);alCerrar=cierra||null;D.className=o.clase||'';D.dataset.fija=o.fija?1:'';D.innerHTML=(o.fija?'':'<button class="x" data-x aria-label="Cerrar">×</button>')+h;D.querySelectorAll('canvas[data-s]').forEach(c=>pinta(c,Dibujos.simbolo(c.dataset.s)));if(!D.open)D.showModal();D.scrollTop=0;return D};
const cierra=()=>{if(D.open)D.close()};
// Al levantar el dedo, el móvil manda además un clic a lo que haya debajo. Si lo que acaba de salir no es lo que se pulsó, ese clic no cuenta
let abajo=null,alza=0;addEventListener('pointerdown',e=>{abajo=e.target},true);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>alza=performance.now(),true);
addEventListener('click',e=>{if(abajo&&e.target!==abajo&&performance.now()-alza<700&&!abajo.contains(e.target)&&!e.target.contains(abajo)){e.stopImmediatePropagation();e.preventDefault()}},true);
D.addEventListener('click',e=>{if(e.target===D&&!D.dataset.fija||e.target.closest('[data-x]'))D.close()});
D.addEventListener('cancel',e=>{if(D.dataset.fija)e.preventDefault()});
D.addEventListener('close',()=>{job++;Sonido.cerrar();const f=alCerrar;alCerrar=null;f?.()});
// Aviso corto que se va solo
let avT=0;const aviso=(t,ms=2600)=>{t=gen(t);const e=$('aviso');e.textContent=t;e.classList.remove('v');void e.offsetWidth;e.classList.add('v');clearTimeout(avT);avT=setTimeout(()=>e.classList.remove('v'),ms)};

/* ---------- Imágenes ---------- */
const I={};const carga=n=>I[n]?.p||(I[n]={},I[n].p=new Promise(r=>{const i=new Image;i.onload=()=>{I[n].i=i;r(i)};i.onerror=()=>r(null);i.src=`img/${n}.webp`})),img=n=>{if(!I[n])carga(n);return I[n].i};

/* ---------- Escenas: {paso(dt), pinta(c,w,h), mide(w,h), entra(), sale()} ---------- */
const L=$('lienzo'),c=L.getContext('2d',{alpha:false}),E={};let viva='',an=0,al=0,dp=1,antes=0,mano=false;
const mide=()=>{an=L.clientWidth;al=L.clientHeight;dp=Math.min(devicePixelRatio||1,2.5);L.width=Math.round(an*dp);L.height=Math.round(al*dp);E[viva]?.mide?.(an,al)};
const cuadro=()=>{if(!viva)return;c.setTransform(dp,0,0,dp,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';E[viva].pinta(c,an,al)};
const bucle=t=>{requestAnimationFrame(bucle);if(mano||!viva||document.hidden||t-antes<14)return;const dt=Math.min(.05,(t-antes)/1000||0);antes=t;E[viva].paso(dt);cuadro()};
const ver=async(n,o)=>{if(viva===n)return;E[viva]?.sale?.();viva=n;raiz.dataset.v=n;mide();E[n].entra?.(o);cuadro()};
// Fundido corto entre escenas
const pasa=async(n,o,ms=170)=>{if(n==='cerca'&&!S.gato)return;const t=$('telon');t.classList.add('v');await pausa(suave.matches?0:ms);await ver(n,o);t.classList.remove('v')};
addEventListener('resize',()=>{mide();cuadro()});requestAnimationFrame(bucle);
const punto=e=>{const r=L.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};

/* ---------- La hora del móvil ---------- */
let falsa=null;const ahora=()=>falsa??new Date(),hora=()=>{const d=ahora();return d.getHours()+d.getMinutes()/60};
// 0 de día, 1 de noche cerrada
const noche=(h=hora())=>h<6.5?1:h<8.5?1-(h-6.5)/2:h<18.5?0:h<21?(h-18.5)/2.5:1;
return{$,S,N,BI,esc,gen,ella,dichas,recuerda,lim,azar,elige,ease,pausa,suave,hoy,guarda,deVisita,limpia,gana,paga,marcador,vibrar,suena,ico,IC,pinta,sacude,ventana,cierra,aviso,carga,img,E,ver,pasa,punto,ahora,hora,noche,raiz,KEY,
 get job(){return job},turno:()=>++job,get viva(){return viva},get lienzo(){return L},get an(){return an},get al(){return al},para(v){quieta=v},
 // Para pruebas: hora fija y tiempo a mano
 _hora(d){falsa=d},_avanza(s,dt=1/30){mano=true;for(let t=0;t<s;t+=dt)E[viva].paso(dt);cuadro()},_suelta(){mano=false}}})();
