/* Juegos de dos por wifi, cuando un amigo está en casa: el zarpazo, la cuerda, la carrera y el escondite. Cada móvil juega lo suyo y se
   cuentan el resultado. Los premios los pone cada partida: nunca pasan bigotes de uno a otro ni se apuesta nada. */
window.Duelos=(()=>{
const{S,$,lim,azar,elige,guarda,esc,BI,raiz}=Juego,g=Piso.g,W=150,H=120;
const J={
 ovillo:['El ovillo','Pasáoslo sin que se caiga. Aquí ganáis los dos'],
 zarpa:['El zarpazo','El primero que pille la sardina. Solo la sardina'],
 cuerda:['La cuerda','Tira más que el otro. Con «¡Ahora!» vale doble'],
 carrera:['Por los tejados','Corren solos. Tú saltas'],
 escondite:['El escondite','Uno se mete en un mueble y el otro lo busca']};
let d=null,pend=null,cola=null,raf=0;
const nom=()=>esc(Gatos.nombre(Amigos.otro().g)),env=o=>Amigos.manda({t:'du',...o}),az=(s,i)=>{const x=Math.sin(s*12.9898+i*78.233)*43758.5453;return x-Math.floor(x)},ent=(v,a,b)=>Number.isFinite(v)?lim(Math.round(v),a,b):a,mia=()=>S.piso.m.map((m,i)=>[m,i]).filter(([m])=>!m.emb);
/* ---------- Elegir, proponer y contestar ---------- */
const icono={ovillo:()=>{T.drawImage(Dibujos.simbolo('ovillo'),36,22)},zarpa:()=>{T.drawImage(Cocina.I.sardina[2](),28,14,40,40);P([[60,64],[70,30],[84,28],[92,64]],'#3a3458');for(const x of[69,75,81])R(x,26,3,7,'#fff')},cuerda:()=>{R(0,33,96,5,'#e8c090');for(let i=0;i<96;i+=6)R(i,33,2,5,'#a87840');R(45,28,6,20,'#ff4f8b')},carrera:()=>{R(0,46,40,18,'#a84a4a');R(56,46,40,18,'#a84a4a');R(0,46,40,3,'#e07a6a');R(56,46,40,3,'#e07a6a')},escondite:()=>{R(26,28,44,28,'#0b0722');R(28,30,40,24,'#c8935a');R(28,30,40,5,'#e8b878');for(const x of[38,52]){P([[x,30],[x+4,20],[x+8,30]],'#0b0722');P([[x+2,30],[x+4,24],[x+6,30]],'#ff9ac0')}}};
const menu=()=>{if(d||pend)return;Sonido.toque();if(!Amigos.otro().j){Juego.aviso('Cuando actualice su juego tendréis más. De momento, el ovillo.',3000);return Amigos.ovillo()}const v=marca();Juego.ventana(`<h2 id="dt">¿A qué jugáis?</h2>${v[0]+v[1]?`<p>Vais <b>${v[0]} a ${v[1]}</b>.</p>`:''}<div class="jue">${Object.entries(J).map(([k,q])=>`<button data-j="${k}"${k==='escondite'&&mia().length<4?' disabled':''}><canvas width="96" height="64"></canvas><b>${q[0]}</b><span>${k==='escondite'&&mia().length<4?'Hacen falta cuatro muebles en esta casa':q[1]}</span></button>`).join('')}</div>`);
 $('dlg').querySelectorAll('[data-j]').forEach(b=>{Gatos.sobre(b.firstChild,()=>{grad(0,0,96,64,b.dataset.j==='carrera'?['#1c1444','#4a2a8a']:['#2a4a8a','#5a2a6a']);icono[b.dataset.j]()});b.onclick=()=>{Sonido.toque();if(b.dataset.j==='ovillo'){Juego.cierra();return setTimeout(Amigos.ovillo,60)}propone(b.dataset.j)}})};
const propone=q=>{if(d||pend||of)return;pend={q,s:1+Math.floor(Math.random()*9998),t:performance.now()};env({k:'pide',q,s:pend.s});const p=pend;Juego.ventana(`<h2 id="dt">${J[q][0]}</h2><p>Se lo has propuesto a ${nom()}. Se lo está pensando con la cola.</p><button class="px" data-x>Dejarlo</button>`,()=>{if(pend===p){pend=null;env({k:'nada'})}});setTimeout(()=>{if(pend===p){pend=null;env({k:'nada'});di1('No contesta','Estará lamiéndose algo importante.')}},25e3)};
const di1=(h,p)=>{Juego.ventana(`<h2 id="dt">${h}</h2><p>${p}</p><button class="px oro mid" data-x>Vale</button>`)};
let of=null;const ofrece=(q,s)=>{const o=of={q,s};Sonido.campanilla();Juego.vibrar([20,40,20]);Juego.ventana(`<h2 id="dt">${J[q][0]}</h2><div class="ficha"><canvas id="vF" width="44" height="40"></canvas><p>${nom()} te reta. ${J[q][1]}.</p></div><button class="px oro mid" id="dS">Vamos</button><button class="px" data-x>Ahora no</button>`,()=>{if(of===o){of=null;env({k:'no'})}});$('vF').getContext('2d').drawImage(Gatos.foto(Amigos.otro().g,'f',0,'',0),0,0);$('dS').onclick=()=>{if(of!==o)return;of=null;env({k:'si',q,s});empieza(q,s)}};
/* ---------- Lo que llega ---------- */
const llega=o=>{const k=o.k;if(k==='pide'){if(typeof o.q!=='string'||!Object.hasOwn(J,o.q)||o.q==='ovillo')return;const s=ent(o.s,1,9999);if(d){cola={q:o.q,s};return}if(pend){if(Amigos.anf())return;pend=null;env({k:'si',q:o.q,s});return empieza(o.q,s)}return ofrece(o.q,s)}
 if(k==='si'){if(!pend||o.q!==pend.q)return;const p=pend;pend=null;return empieza(p.q,p.s)}
 if(k==='no'){if(!pend)return;pend=null;return di1('Ahora no',`${nom()} no está para juegos. Lo ha dicho con una oreja.`)}
 if(k==='nada'){cola=null;if(of){of=null;Juego.cierra()}return}
 if(k==='deja'){if(!d)return;limpia();return di1('Se ha ido a por agua',`${nom()} lo deja aquí. Nadie ha ganado. Tu gato dice que sí, que él.`)}
 if(d&&d.J.llega)d.J.llega(o)};
const limpia=()=>{cancelAnimationFrame(raf);if(d?.q==='escondite'){g.fuera=false;const a=Amigos.gato();if(a)a.oculto=0}d=null;const b=$('duB');if(b)b.remove()};
const deja=()=>{if(!d)return;limpia();env({k:'deja'})};
const corta=()=>{pend=null;cola=null;of=null;if(d)limpia()};
/* ---------- El tablero de los que se juegan en ventana ---------- */
const empieza=(q,s)=>{Otros.calla();Piso.globoFuera();d={q,s,J:Q[q],pts:[0,0],t:0,f:'previa'};const D=d;if(q!=='escondite'){Juego.ventana(`<h2 id="dt">${J[q][0]}</h2><div class="mar"><b id="dA"></b><span id="dC2"></span><b id="dB"></b></div><canvas id="dC" class="escena duelo" width="${W}" height="${H}"></canvas><p class="nota" id="dP"></p><button class="px" id="dX">Dejarlo</button>`,()=>{if(d===D){limpia();env({k:'deja'})}},{fija:1});$('dX').onclick=()=>Juego.cierra();$('dA').textContent=Gatos.nombre(S.gato);$('dB').textContent=Gatos.nombre(Amigos.otro().g);const c=$('dC');c.addEventListener('pointerdown',e=>{e.preventDefault();if(d===D&&d.J.pulsa)d.J.pulsa()});
  let ant=performance.now();const bucle=n=>{if(d!==D)return;const dt=Math.min(.1,(n-ant)/1000);ant=n;d.t+=dt;d.J.paso(dt);if(d!==D||!$('dC'))return;Gatos.sobre($('dC'),()=>{T.imageSmoothingEnabled=false;d.J.pinta()});raf=requestAnimationFrame(bucle)};raf=requestAnimationFrame(bucle)}d.J.entra();Sonido.premio(0)};
const pista=s=>{const e=$('dP');if(e&&e.textContent!==s)e.textContent=s},tanteo=s=>{const e=$('dC2');if(e&&e.textContent!==s)e.textContent=s},rot=(s,x,y,q=22,c='#ffd23f')=>{T.font=`${q}px "Jersey 10"`;T.textAlign='center';T.lineWidth=4;T.lineJoin='miter';T.strokeStyle='#0b0722';T.strokeText(s,x,y);T.fillStyle=c;T.fillText(s,x,y)};
const ftA=Gatos.lienzo(44,54),ftB=Gatos.lienzo(44,54),yo=(v,p=0,o='')=>Gatos.foto(S.gato,v,p,o,Math.sin(performance.now()/500),ftA),el=(v,p=0,o='')=>Gatos.foto(Amigos.otro().g,v,p,o,Math.cos(performance.now()/560),ftB);
const cuenta=()=>{const n=3-Math.floor(d.t);if(n!==d.cu&&n>0){d.cu=n;Sonido.tic()}rot(String(Math.max(1,n)),W/2,62,54)};
/* ---------- Se acabó: quién gana, lo que da y el marcador con ese amigo ---------- */
const marca=()=>{const l=S.ami??={},q=l[Amigos.otro().id]??={n:0,d:''};q.v=Array.isArray(q.v)?q.v:[0,0];return q.v};
const FIN={yo:['Ha ganado con las patas. Presume con todo lo demás.','Victoria. Ya lo está contando distinto.','Ha ganado. Va a estar insoportable hasta el jueves.'],el:['Ha perdido. Dice que el suelo estaba inclinado.','Segundo de dos. Podio.','Se ha dejado. Eso dice. Muy fuerte. Muchas veces.'],'':['Empate. Los dos dicen que han ganado.','Nadie gana. Nadie lo admite.']};
const final=(w,txt='')=>{const q=d.q;limpia();const v=marca();if(w==='yo')v[0]++;if(w==='el')v[1]++;const h=Juego.hoy();if(S.duo?.d!==h)S.duo={d:h,n:0};const b=Math.min(w==='yo'?15:8,Math.max(0,90-S.duo.n));S.duo.n+=b;S.big+=b;Juego.da('ani',8,{sin:1});guarda();window.Capricho?.pasa('amigo');Sonido.premio(w==='yo'?1:0);Juego.vibrar(w==='yo'?[20,40,20,40,60]:20);
 const G=w==='el'?Amigos.otro().g:S.gato;Juego.ventana(`<h2 id="dt">${w?`Gana ${esc(Gatos.nombre(G))}`:'Empate'}</h2><div class="ficha"><canvas id="vF" width="44" height="40"></canvas><p>${txt?txt+' ':''}${elige(FIN[w])}</p></div><p>Vais <b>${v[0]} a ${v[1]}</b>.</p><button class="px oro mid" id="dR">Revancha</button><button class="px" id="dO">${b?`Vale: +${b}`:'Vale'}</button>`);$('vF').getContext('2d').drawImage(Gatos.foto(G,'f',0,w?'feliz':'',0),0,0);if(b)Juego.marcador(b);$('dR').onclick=()=>{Sonido.toque();propone(q)};$('dO').onclick=()=>Juego.cierra();
 if(cola){const c=cola;cola=null;setTimeout(()=>{if(!d&&!pend&&Juego.enRed)ofrece(c.q,c.s)},1500)}};
const Q={};
/* ---------- El zarpazo ---------- */
const FAL=['calcetin','tomate','paloma','pan'];
const ronda=n=>{const e=1.5+az(d.s,n)*3.1,l=[],c=Math.floor(az(d.s,n+40)*2.6);for(let i=0;i<c;i++){const t=.5+(e-1.2)*(i+az(d.s,n*3+i+80)*.6)/c;if(t+.5<e-.25)l.push([t,FAL[Math.floor(az(d.s,n*5+i+120)*4)]])}return{e,l}};
Q.zarpa={entra(){d.n=0;d.yo=[];d.el=[];d.r=ronda(0);tanteo('0 - 0');pista('Toca el dibujo cuando salga la sardina. Si te lanzas antes, pierdes la ronda')},
 di(t){if(d.yo[d.n]!==undefined)return;d.yo[d.n]=t;env({k:'z',n:d.n,v:Math.round(t*1000)});d.zas=.35;Sonido[t>=9?'bufido':t>=5?'plof':'golpe']();Juego.vibrar(18)},
 pulsa(){if(d.f==='espera')this.di(9);else if(d.f==='ya')this.di(Math.max(.05,(performance.now()-d.t1)/1000))},
 llega(o){if(o.k==='z')d.el[ent(o.n,0,20)]=ent(o.v,0,9000)/1000},
 paso(dt){d.zas=Math.max(0,(d.zas||0)-dt);if(d.f==='previa'&&d.t>(d.n?.7:1.8)){d.f='espera';d.t=0}else if(d.f==='espera'&&d.t>=d.r.e){d.f='ya';d.t=0;d.t1=performance.now();Sonido.campanilla()}else if(d.f==='ya'&&d.t>2.2)this.di(5);
  if((d.f==='espera'||d.f==='ya')&&d.yo[d.n]!==undefined&&d.el[d.n]!==undefined){const a=d.yo[d.n],b=d.el[d.n];d.w=a<b?0:b<a?1:-1;if(d.w>=0)d.pts[d.w]++;tanteo(d.pts.join(' - '));d.f='res';d.t=0;const m=t=>t>=9?'se lanzó antes':t>=5?'ni se movió':`${Math.round(t*1000)} milésimas`;pista(`Tú: ${m(a)}. ${Gatos.nombre(Amigos.otro().g)}: ${m(b)}`);Sonido[d.w===0?'marimba':'tic']()}
  if(d.f==='res'&&d.t>2.1){if(Math.max(...d.pts)>=3||d.n>=8)return final(d.pts[0]>d.pts[1]?'yo':d.pts[1]>d.pts[0]?'el':'',`${d.pts[0]} a ${d.pts[1]}.`);d.n++;d.r=ronda(d.n);d.f='previa';d.t=0}},
 pinta(){grad(0,0,W,84,['#2a4a8a','#5a2a6a']);R(0,82,W,38,'#8a3a28');R(0,82,W,3,'#c06040');E(75,84,24,5,'#0b072250');let k='';if(d.f==='ya'||d.f==='res')k='sardina';else if(d.f==='espera'){const q=d.r.l.find(([t])=>d.t>=t&&d.t<t+.5);if(q)k=q[1]}const y=yo('d',0,d.f==='res'&&d.w===0?'feliz':''),e=el('i',0,d.f==='res'&&d.w===1?'feliz':''),ya=d.yo[d.n]!==undefined?lim(d.zas*3):0,ye=d.el[d.n]!==undefined&&d.f!=='res'?.3:0;T.drawImage(y,4+ya*18,48,44,54);T.drawImage(e,W-48-ye*8,48,44,54);
  if(k){const o=k==='paloma'?Juego.paloma():Cocina.I[k][2](),z=k==='paloma'?1.5:2.1,w=o.width*z,h=o.height*z;T.drawImage(o,75-w/2,58-h/2,w,h)}
  if(d.f==='previa')rot(d.n?`Ronda ${d.n+1}`:'Quietos…',W/2,30,24);else if(d.f==='espera')rot(d.yo[d.n]>=9?'¡Antes de tiempo!':'Quietos…',W/2,30,d.yo[d.n]>=9?20:22,d.yo[d.n]>=9?'#ff8fa8':'#c8b8ff');else if(d.f==='ya')rot('¡Ya!',W/2,32,36);else rot(d.w===0?'¡Tuya!':d.w===1?'Suya':'De nadie',W/2,30,28,d.w===0?'#5cf08a':'#ffd23f')}};
/* ---------- La cuerda ---------- */
const DURA=12,TOPE=24,doble=t=>[0,1,2].some(i=>{const a=1.6+i*3.6+az(d.s,i)*1.6;return t>a&&t<a+1.2});
Q.cuerda={entra(){d.yo=0;d.el=0;d.u=0;d.x=0;d.env=0;tanteo('');pista('Toca el dibujo muy rápido')},
 pulsa(){const n=performance.now();if(d.f!=='tira'||n-d.u<55)return;d.u=n;const k=doble(d.t)?2:1;d.yo+=k;d.gol=.12;Sonido.tic();Juego.vibrar(6,1)},
 llega(o){if(o.k==='c')d.el=Math.max(d.el,ent(o.n,0,400));if(o.k==='cf'&&!Amigos.anf()&&d.f!=='fin'){d.f='fin';d.t=0;d.w=o.g==='anf'?'el':o.g==='inv'?'yo':''}},
 paso(dt){d.gol=Math.max(0,(d.gol||0)-dt);if(d.f==='previa'){if(d.t>3){d.f='tira';d.t=0;Sonido.campanilla()}return}const z=lim((d.yo-d.el)/TOPE,-1,1);d.x+=((d.f==='fin'?d.w==='yo'?1.25:d.w==='el'?-1.25:z:z)-d.x)*Math.min(1,dt*7);
  if(d.f==='tira'){if((d.env+=dt)>.1){d.env=0;env({k:'c',n:d.yo})}tanteo(String(Math.max(0,Math.ceil(DURA-d.t))));if(Amigos.anf()&&(Math.abs(d.yo-d.el)>=TOPE||d.t>DURA+.35)){d.w=d.yo>d.el?'yo':d.el>d.yo?'el':'';env({k:'cf',g:d.w==='yo'?'anf':d.w==='el'?'inv':''});d.f='fin';d.t=0}else if(d.t>DURA+4){d.w=d.yo>d.el?'yo':d.el>d.yo?'el':'';d.f='fin';d.t=0}}
  else if(d.f==='fin'&&d.t>1.5)final(d.w)},
 pinta(){grad(0,0,W,80,['#ff9a7a','#ffe0a8']);R(0,80,W,40,'#4a8a5a');R(0,80,W,3,'#7ac87a');E(75,98,24,8,'#0b0722');E(75,98,22,6.4,'#4fb8f0');E(70,96,8,1.6,'#c8f0ff');const x=-d.x*26,tm=d.f==='tira'?Math.sin(performance.now()/40)*.8:0;R(28+x,74+tm,94,5,'#0b0722');R(28+x,75+tm,94,3,'#e8c090');for(let i=0;i<94;i+=6)R(28+x+i,75+tm,2,3,'#a87840');R(73+x,70,5,16,'#ff4f8b');const p=Math.floor(performance.now()/90)%4;T.drawImage(yo('d',d.f==='tira'?p:0,d.w==='yo'&&d.f==='fin'?'feliz':''),2+x-(d.gol>0?2:0),44,44,54);T.drawImage(el('i',d.f==='tira'?p:0,d.w==='el'&&d.f==='fin'?'feliz':''),W-46+x,44,44,54);if(d.f==='previa')cuenta();else if(d.f==='tira'){if(doble(d.t))rot('¡Ahora! x2',W/2,30,30+Math.sin(performance.now()/60)*2,'#5cf08a')}else rot(d.w==='yo'?'¡Al agua!':d.w==='el'?'¡Chof!':'Tablas',W/2,30,30)}};
/* ---------- La carrera ---------- */
const META=108,PX=15,vel=t=>4.4+Math.min(1.9,t*.09),pist=()=>{const l=[];let x=9,i=0;while(x<META-5){l.push({x,k:Math.floor(az(d.s,i+200)*3),v:1});x+=4.2+az(d.s,i+300)*4.2+(i<4?1.6:0);i++}return l};
Q.carrera={entra(){Object.assign(d,{x:0,y:0,vy:0,st:0,ob:pist(),r:{x:0,y:0},rx:0,ry:0,env:0,mt:0,me:0});tanteo('');pista('Toca el dibujo para saltar')},
 pulsa(){if(d.f==='corre'&&d.y<=.02&&!d.st){d.vy=6.1;Sonido.salto();Juego.vibrar(6,1)}},
 llega(o){if(o.k==='p'){d.r={x:lim(+o.x||0,0,META),y:lim(+o.y||0,0,2)}}if(o.k==='meta')d.me=d.me||ent(o.v,1000,99000)/1000},
 paso(dt){if(d.f==='previa'){if(d.t>3){d.f='corre';d.t=0;Sonido.campanilla()}return}d.rx+=(d.r.x-d.rx)*Math.min(1,dt*9);d.ry+=(d.r.y-d.ry)*Math.min(1,dt*12);
  if(d.f==='corre'){d.st=Math.max(0,d.st-dt);d.x+=dt*(d.st?.7:vel(d.t));d.vy-=dt*17.5;d.y=Math.max(0,d.y+d.vy*dt);if(!d.y)d.vy=Math.max(0,d.vy);for(const o of d.ob)if(o.v&&Math.abs(o.x-d.x)<.42&&d.y<.55){o.v=0;d.st=.75;Sonido.golpe();Juego.vibrar([30,20,40])}
   if((d.env+=dt)>.1){d.env=0;env({k:'p',x:+d.x.toFixed(2),y:+d.y.toFixed(2)})}tanteo(d.x>=d.rx?'Vas delante':'Vas detrás');
   if(d.x>=META||d.me&&d.t>d.me+9){d.mt=d.x>=META?d.t:99;env({k:'p',x:META,y:0});env({k:'meta',v:Math.round(d.mt*1000)});d.f='llega';d.t=0;d.y=0;Sonido.premio(0);pista('Has llegado. Queda ver al otro')}}
  if(d.f==='llega'&&(d.me||d.t>16)&&d.t>1.2)final(!d.me||d.mt<d.me?'yo':d.me<d.mt?'el':'',d.me&&d.me<98&&d.mt<98?`Por ${Math.abs(d.mt-d.me).toFixed(1).replace('.',',')} segundos.`:'')},
 pinta(){grad(0,0,W,96,['#0f0a34','#3a2a7a','#a85ac0']);for(let i=0;i<26;i++)R(i*47%W,i*23%60,1,1,'#fff');E(122,22,10,10,'#ffe9b0');E(118,19,9,9,'#1a1244');const c=d.x*PX;for(let i=0;i<9;i++){const x=((i*34-c*.25)%306+306)%306-40;R(x,58-i%4*6,26,60,'#241a54');for(let a=0;a<3;a++)R(x+5+a*7,64-i%4*6,3,4,i*3+a&1?'#ffd23f':'#3a2a7a')}
  R(0,96,W,24,'#a84a4a');for(let i=0;i<14;i++){const x=((i*12-c)%168+168)%168-12;R(x,96,1,24,'#7a2a3a');R(x,96,12,2,'#e07a6a')}
  const X=u=>40+(u-d.x)*PX,fin=X(META);if(fin<W+20){for(let i=0;i<8;i++)R(fin,40+i*7,4,7,i%2?'#fff':'#0b0722');R(fin,34,30,14,'#ffd23f');T.fillStyle='#3a1a00';T.font='12px "Jersey 10"';T.textAlign='center';T.fillText('META',fin+15,45)}
  for(const o of d.ob){const x=X(o.x);if(x<-20||x>W+20)continue;const y=o.v?0:5;if(o.k===0){R(x-7,84+y,14,13,'#0b0722');R(x-6,85+y,12,11,'#c8935a');R(x-6,85+y,12,3,'#e8b878')}else if(o.k===1){R(x-5,81+y,10,16,'#0b0722');R(x-4,82+y,8,14,'#8a94b8');R(x-6,80+y,12,3,'#c8c8d8')}else T.drawImage(Juego.paloma(),x-10,82+y,20,17)}
  const p=Math.floor(d.t*11)%4,co=d.f==='corre';T.globalAlpha=.5;const rx=lim(X(d.rx),-60,W+60);T.drawImage(el('d',co?p:0),rx-18,97-44-d.ry*PX*1.5,36,44);T.globalAlpha=1;if(rx>W+8)rot('›',W-7,80,28);if(!(d.st&&Math.floor(d.st*14)%2))T.drawImage(yo('d',co&&!d.y?p:1,d.f==='llega'?'feliz':''),22,97-44-d.y*PX*1.5,36,44);
  R(10,8,130,4,'#0b0722');R(10,8,130*lim(d.rx/META),4,'#8a7ac8');R(10,9,130*lim(d.x/META),2,'#ffd23f');if(d.f==='previa')cuenta();else if(d.st>.3)rot('¡Ay!',46,44,22,'#ff8fa8')}};
/* ---------- El escondite: en el propio piso ---------- */
const cartel=(a,b='')=>{let e=$('duB');if(!e){e=document.createElement('div');e.id='duB';e.setAttribute('role','status');$('juego').append(e)}const h=`<b>${a}</b>${b?`<span>${b}</span>`:''}`;if(e.innerHTML!==h)e.innerHTML=h};
const NOM=i=>Catalogo.TODO[S.piso.m[i].n].n.toLowerCase(),busco=()=>d.tu===0?Amigos.anf():!Amigos.anf();
const asoma=i=>{const m=S.piso.m[i],[x,z]=Piso.centro(m),[,b]=Piso.talla(m);return Piso.libre(x,z+b/4+.4)||[3.5,8]};
Q.escondite={entra(){d.tu=0;d.pt=[0,0];this.turno()},
 turno(){d.f='esconde';d.t=0;d.i=-1;d.mi=-1;d.int=5;d.txt='';g.fuera=false;const a=Amigos.gato();if(a)a.oculto=0;if(busco()){const D=d,tu=d.tu;Juego.ventana(`<h2 id="dt">No mires</h2><canvas id="dO2" class="ojos" width="44" height="40"></canvas><p class="gana" id="dN">15</p><p>${nom()} se está escondiendo en un mueble. Tu gato cuenta. A su manera.</p>`,()=>{if(d===D&&d.tu===tu&&d.f==='esconde')d.ab=1},{fija:1});$('dO2').getContext('2d').drawImage(Gatos.foto(S.gato,'f',0,'cerrados',0),0,0)}else{if($('dlg').open)Juego.cierra();cartel('Escóndete: toca un mueble')}},
 mete(i){d.i=i;d.f='busca';d.t=0;g.fuera=true;env({k:'listo',i});Sonido.plof();Juego.vibrar(15);Piso.globoFuera();cartel('Chsss… No respires',`Estás en: ${NOM(i)}`)},
 toca(q){if(!q.m)return;const i=S.piso.m.indexOf(q.m);if(i<0||q.m.emb)return;if(d.f==='esconde'&&!busco())return this.mete(i);
  if(d.f==='busca'&&busco()){q.m.bota=.4;env({k:'mira',i});if(i===d.i)return this.hecho(d.int);d.int--;Sonido.plof();const[a,b]=Piso.centro(q.m),[x,z]=Piso.centro(S.piso.m[d.i]),r=Math.hypot(a-x,b-z);d.txt=r<1.9?'¡Caliente, caliente!':r<3.6?'Templado':'Frío, frío';if(!d.int)return this.hecho(0);Piso.suelta('mota',a,.8,b,4,{c:r<1.9?'#ff4f8b':r<3.6?'#ffd23f':'#7ab8ff'})}},
 hecho(p){env({k:'hecho',p});this.cierra(p)},
 cierra(p){d.f='visto';d.t=0;d.pt[d.tu]=p;const yo=busco(),i=d.i,[x,z]=asoma(i),a=Amigos.gato();if(yo){if(a){a.oculto=0;a.feliz=1.5}Piso.suelta('chispas',x,1,z,6,{c:'#ffd23f'})}else{g.fuera=false;Object.assign(g,{x,z,y:0,alza:0,sobre:null,salto:null,luego:null,ruta:[],pose:'',ojos:'',hondo:0,obj:null,v:'f'});Piso.quieto(3);g.aplasta=.2}Sonido[p?'premio':'miau'](p?0:1);cartel(p?yo?'¡Te pillé!':'¡Te ha pillado!':yo?`Estaba en: ${NOM(i)}`:'¡No te ha encontrado!',`${p} ${p===1?'punto':'puntos'} para ${yo?'ti':nom()}`)},
 llega(o){if(o.k==='listo'&&busco()&&d.f==='esconde'){const i=ent(o.i,0,S.piso.m.length-1);if(!S.piso.m[i])return;d.i=i;d.f='busca';d.t=0;const a=Amigos.gato();if(a)a.oculto=1;Otros.calla();if($('dlg').open)Juego.cierra();Sonido.campanilla()}
  else if(o.k==='mira'&&!busco()&&d.f==='busca'){d.mi=ent(o.i,0,S.piso.m.length-1);d.mt=1.4;const m=S.piso.m[d.mi];if(m)m.bota=.4;Sonido.plof();Juego.vibrar(d.mi===d.i?40:10)}
  else if(o.k==='hecho'&&!busco()&&d.f==='busca')this.cierra(ent(o.p,0,5))},
 paso(dt){d.t+=dt;d.mt=Math.max(0,(d.mt||0)-dt);const s=Math.max(0,Math.ceil(15-d.t));if(d.f==='esconde'){if(busco()){if($('dN')&&$('dN').textContent!==String(s))$('dN').textContent=s;if(d.t>24){limpia();env({k:'deja'});di1('Se ha perdido','Se ha escondido tan bien que se nos ha ido la partida.')}}else{cartel('Escóndete: toca un mueble',`${s}`);if(d.t>15)this.mete(elige(mia())[1])}}
  else if(d.f==='busca'){const q=Math.max(0,Math.ceil(45-d.t));if(busco()){cartel(d.txt||`¿Dónde está ${nom()}?`,`${d.int} ${d.int===1?'intento':'intentos'} · ${q} s`);if(d.t>45)this.hecho(0)}else if(d.t>60)this.cierra(0)}
  else if(d.f==='visto'&&d.t>3){if(d.tu===0){d.tu=1;return this.turno()}const m=d.pt[Amigos.anf()?0:1],e=d.pt[Amigos.anf()?1:0];final(m>e?'yo':e>m?'el':'',`${m} a ${e}.`)}},
 encima(c,k){if(busco()||d.f!=='busca')return;const aro=(i,col,r)=>{const m=S.piso.m[i];if(!m)return;const[x,z]=Piso.centro(m),[X,Y]=Piso.px(x,.4,z);for(const[w,s]of[[8,'#0b0722'],[4,col]]){c.lineWidth=w;c.strokeStyle=s;c.beginPath();c.ellipse(X,Y,k*r,k*r*.75,0,0,7);c.stroke()}};
  const[x,z]=Piso.centro(S.piso.m[d.i]),[X,Y]=Piso.px(x,.9,z),e=k*.03,b=Math.sin(performance.now()/400)*e;c.imageSmoothingEnabled=false;c.drawImage(yo('f',0,''),0,0,44,24,X-22*e,Y-20*e+b,44*e,24*e);if(d.mt>0)aro(d.mi,'#ff4f8b',.9)}};
/* ---------- Enganches ---------- */
Piso.extra.push({paso(dt){if(d?.q==='escondite')d.J.paso(dt)}});
return{menu,llega,corta,deja,encima(c,k){if(d?.q==='escondite')d.J.encima(c,k)},get activo(){return!!d},get busca(){return d?.q==='escondite'},pulsa(q){if(!d)return false;if(d.q==='escondite')d.J.toca(q);return true},J,_est:()=>d,_propone:propone}})();
