/* Enseñarle trucos: le haces una señal con el dedo, él hace algo, y hay que premiarlo justo cuando acierta. Si premias otra cosa, aprende otra cosa. */
window.Trucos=(()=>{
const{S,$,lim,azar,elige,guarda,esc}=Juego,g=Piso.g;
const T_={
 pata:{n:'Dar la pata',c:'Pata',s:'sube',p:'Desliza el dedo hacia arriba',d:1.5},
 choca:{n:'Chocar',c:'Chocar',s:'doble',p:'Dale dos toques seguidos',d:1.3},
 vuelta:{n:'Dar la vuelta',c:'Vuelta',s:'circulo',p:'Dibuja un círculo',d:1.5},
 muerto:{n:'Hacerse el muerto',c:'Muerto',s:'baja',p:'Desliza el dedo hacia abajo',d:2.1},
 traer:{n:'Traer el ovillo',c:'Ovillo',s:'lado',p:'Desliza el dedo hacia un lado',d:2.3},
 abre:{n:'Abrir la puerta',c:'Puerta',s:'quieto',p:'Deja el dedo quieto un segundo',d:1.8}};
const KS=Object.keys(T_),tru=()=>S.tru&&typeof S.tru==='object'?S.tru:S.tru={},mal=()=>S.truM&&typeof S.truM==='object'?S.truM:S.truM={};
const val=k=>tru()[k]||0,sabe=k=>val(k)>=100,sabidos=()=>KS.filter(sabe);
const MAXI=10,DESC=3*6e4;
let k='',E=null,n=0,A=null,tap=0,pts=null,api=null;
const voz=()=>Caracter.voz();
/* Cómo aprende cada uno */
const APR={digno:1,chulo:1.1,tonto:.85,miedoso:1,curioso:1.3,borde:1.25};
const NO={digno:['Lo he entendido. No me apetece.','¿Y qué gano yo con eso?'],chulo:['Sé hacerlo mejor que tú. Por eso no lo hago.','Los trucos los pongo yo.'],tonto:['¡Sí! ¡Eso! ¿Qué era?','¡Lo estoy haciendo! ¿No?'],miedoso:['¿Y si me sale mal?','¿Me miras tú solo?'],curioso:['Espera, ¿qué es eso de ahí?','¿Cómo lo haces con el dedo?'],borde:['No.','¿Tengo cara de perro?','Hazlo tú y me río.']};
const SI={digno:['Correcto. Lo sé.','Eso merece algo.'],chulo:['Fácil. ¿Tienes algo de mi nivel?','Aplaude, que es gratis.'],tonto:['¡Lo he hecho! ¡Lo he hecho! ¿Qué he hecho?','¡Bien yo!'],miedoso:['¿Así? ¿Está bien?','¡Me ha salido!'],curioso:['¡Ah, funciona así!','¿Y si lo hago al revés?'],borde:['Ya. No te acostumbres.','Lo he hecho una vez. Es histórico.']};
const APOSTA=['He hecho otra cosa. A propósito.','Ese no. Hoy toca este.','Lo que pides y lo que doy son cosas distintas.'];
const elegido=()=>{// qué hace cuando le haces la señal
 const v=voz(),p=val(k),ok=(p>=100?.88:.3+p/100*.55)-(v==='borde'?.1:0)+(Humor.k()==='jugueton'?.08:0);if(Math.random()<ok)return k;
 if(p<100&&Math.random()<(v==='borde'?.6:v==='tonto'?.1:v==='curioso'?.45:.35))return'nada';const m=mal()[k];if(m&&Math.random()<.6)return m;return elige(KS.filter(q=>q!==k))};
const texto=t=>{const e=$('trT');if(e)e.textContent=t};
const intenta=rapido=>{if(E||!k)return;if(n>=MAXI||S.nec.ene<8)return acaba();n++;const v=voz();S.nec.ene=Math.max(6,S.nec.ene-1.6);S.nec.ham=Math.max(8,S.nec.ham-.6);
 if(v==='miedoso'&&rapido&&!sabe(k)){E={q:'susto',f:'hace',t:0,d:1.2,ok:0};api.susto();api.di(elige(['¡Ay! Más despacio, por favor.','¡Qué rápido! Me has asustado.']));texto('Se ha asustado. Haz la señal más despacio');return bot()}
 const q=elegido();E={q,f:'piensa',t:0,d:azar(.35,.8)*(v==='tonto'?1.6:1),ok:q===k,mira:v==='curioso'?elige(['d','i']):''};texto('A ver qué hace…');bot()};
const bot=()=>{const b=$('trP');if(b)b.disabled=!(E&&E.f!=='piensa'&&E.q!=='susto'&&!E.pr)};
const premia=()=>{if(!E||E.pr||E.f==='piensa'||E.q==='susto')return;E.pr=1;Sonido.bocado();Juego.vibrar(15);api.sube('corazon',4);bot();
 if(E.ok){const a=val(k);if(a<100){tru()[k]=Math.min(100,a+17*APR[voz()]);delete mal()[k];if(tru()[k]>=100)return aprende()}else Juego.da('ani',4);if(E.f!=='fin')api.di(elige(SI[voz()]),1.6);texto('¡Eso es! Lo has premiado a tiempo')}
 else{if(!sabe(k)){tru()[k]=Math.max(0,val(k)-8);if(E.q!=='nada')mal()[k]=E.q}texto(E.q==='nada'?'Has premiado que no hiciera nada. Le ha encantado la idea':`Has premiado lo que no era. Ahora cree que es ${T_[E.q].n.toLowerCase()}`);Sonido.no()}
 guarda();puntos()};
const aprende=()=>{E.fin=1;const q=k;S.cari+=4;guarda();puntos();window.Capricho?.pasa('aprende',1,q);texto('¡Se lo sabe!');setTimeout(()=>{Juego.gana(60);Sonido.premio(2);Juego.vibrar([20,40,60,40,80]);api?.sube('chispas',12,undefined,undefined,'#ffd23f');Juego.aviso(q==='abre'?'Ya sabe abrir la puerta. Cuidado con a quién deja entrar. +60 bigotes':`Truco aprendido: ${T_[q].n.toLowerCase()}. +60 bigotes`,4600)},300)};
const evalua=()=>{const e=E;E=null;if(!e.pr&&e.q!=='susto'){if(e.ok){if(!sabe(k)){tru()[k]=Math.min(96,val(k)+4)}texto(sabe(k)?`${T_[k].p}`:'Lo ha hecho y no ha cobrado. Eso no se olvida');if(sabe(k))Juego.da('ani',2)}else if(!sabe(k)&&e.q!=='nada'){tru()[k]=Math.min(96,val(k)+3);texto('No era eso. Bien visto: sin premio')}else texto(T_[k].p)}
 guarda();puntos();bot();if(n>=MAXI||S.nec.ene<8)acaba()};
const acaba=()=>{S.clase=Date.now()+DESC;const p=n;n=0;k='';E=null;guarda();if(p>2)window.Capricho?.pasa('clase');api.fin(elige(['Se acabó la escuela. Me duele el talento.','Basta. Tengo una reputación.','Por hoy sé suficiente.']))};
/* ---------- La bandeja ---------- */
const barra=q=>`<i style="width:${val(q)}%"></i>`;
const puntos=()=>{const e=$('trB');if(e&&k)e.innerHTML=barra(k);const b=$('trC');if(b)b.textContent=MAXI-n===1?'1 intento':`${Math.max(0,MAXI-n)} intentos`};
const bandeja=e=>{if(!k){e.innerHTML=`<div class="tru">${KS.map(q=>`<button data-t="${q}" aria-label="${T_[q].n}"${sabe(q)?' class="ok"':''}><b>${T_[q].c}</b><span>${barra(q)}</span></button>`).join('')}</div>`;e.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{Sonido.toque();k=b.dataset.t;bandeja(e);if(!S.pistas.truco){S.pistas.truco=1;Juego.aviso('Haz la señal con el dedo. Cuando le salga bien, dale el premio enseguida.',5200)}});return}
 e.innerHTML=`<p id="trT">${T_[k].p}</p><div class="trf"><button class="px" id="trO">Otro</button><button class="px oro" id="trP" disabled>Premio</button></div><div class="trb"><span id="trB">${barra(k)}</span><small id="trC"></small></div>`;$('trO').onclick=()=>{Sonido.toque();if(E)return;k='';bandeja(e)};$('trP').onpointerdown=ev=>{ev.preventDefault();premia()};$('trP').onclick=ev=>{if(ev.detail===0)premia()};puntos()};
const entra=a=>{api=a;k='';E=null;n=0;pts=null};
const puede=()=>S.clase>Date.now()&&S.clase-Date.now()<=DESC?'Acabo de salir de clase. Dame un rato.':'';
/* ---------- La señal ---------- */
const abajo=p=>{pts=[p];A=performance.now()};
const mueve=p=>{if(pts)pts.push(p)};
const lee=()=>{const a=pts,ms=performance.now()-A;pts=null;if(!a)return'';let L=0,gi=0,u=null;const l=[a[0]];for(const p of a)if(Math.hypot(p[0]-l.at(-1)[0],p[1]-l.at(-1)[1])>7)l.push(p);for(let i=1;i<l.length;i++){const dx=l[i][0]-l[i-1][0],dy=l[i][1]-l[i-1][1],an=Math.atan2(dy,dx);L+=Math.hypot(dx,dy);if(u!==null){let d=an-u;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;gi+=d}u=an}
 lee.v=L/Math.max(ms,1);if(L<16)return ms>650?'quieto':'toque';if(Math.abs(gi)>4)return'circulo';const dx=a.at(-1)[0]-a[0][0],dy=a.at(-1)[1]-a[0][1];if(Math.hypot(dx,dy)<30)return'';return Math.abs(dx)>Math.abs(dy)*1.15?'lado':dy<0?'sube':'baja'};
const arriba=()=>{let s=lee();if(!k||!s||E)return;if(s==='toque'){const t=performance.now();if(t-tap<430){tap=0;s='doble'}else{tap=t;return}}const de=KS.find(q=>T_[q].s===s);if(de!==k){if(sabe(de)&&sabe(k)){k=de;puntos();texto(T_[k].p)}else{Sonido.no();return texto(`Esa señal es otra. ${T_[k].p}`)}}Sonido.toque();intenta(lee.v>1.35)};
const paso=dt=>{if(!E)return;const e=E;e.t+=dt;if(e.t<e.d)return;if(e.f==='piensa'){e.f='hace';e.t=0;const v=voz();if(e.q==='nada'){e.d=1.5;api.di(elige(NO[v]),1.8)}else{e.d=T_[e.q].d;suena(e.q);if(!e.ok)api.di(sabe(k)?elige(APOSTA):elige(['¿Esto?','¿Era esto?','Toma. Un truco.']),1.8)}bot()}
 else if(e.f==='hace'){e.f='espera';e.t=0;e.d=e.q==='susto'?.2:.75}else evalua()};
const suena=q=>{if(q==='vuelta')Sonido.pasada();else if(q==='muerto')Sonido.plof(0,.2);else if(q==='traer')Sonido.salto();else if(q==='abre'){Sonido.clic();setTimeout(()=>Sonido.golpe(),700)}else Sonido.miau()};
// Cómo se le ve ahora mismo: lo pinta la vista de cerca
const postura=()=>{if(!E)return null;const e=E;if(e.f==='piensa')return e.mira?{v:e.mira}:{v:'f'};const u=e.f==='hace'?lim(e.t/e.d):1;switch(e.q){
 case'nada':return{v:voz()==='borde'?'e':'f',o:voz()==='borde'?'':'cerrados'};case'susto':return{v:'f',tiembla:1};
 case'pata':return{v:'f',pata:Math.min(1,u*4)*(e.f==='espera'?1-lim(e.t/e.d):1)};
 case'choca':return{v:'f',o:'feliz',choca:e.f==='espera'?1-lim(e.t/e.d):Math.min(1,u*5)};
 case'vuelta':return{v:['f','d','e','i','f','d','e','i','f'][Math.min(8,Math.floor(u*9))],salto:Math.sin(u*Math.PI)*3};
 case'muerto':return u<.12?{v:'f'}:{panza:1};
 case'traer':return u<.4?{v:'d',dx:u/.4,anda:1}:u<.5?{fuera:1}:{v:u<1?'i':'f',dx:1-lim((u-.5)/.5),anda:u<1,ovillo:1};
 case'abre':return{v:'e',salto:Math.abs(Math.sin(u*Math.PI*2))*9}}};
/* ---------- Por casa ---------- */
const hace=(q,P)=>{if(S.guia<3||S.queja)return;const l=sabidos();if(!l.length)return;const f=()=>[P.AN/2+azar(-1.2,1.2),P.LA-azar(1.1,1.8)];
 if(sabe('vuelta'))q(.8,()=>{const[x,z]=f();P.ve(x,z,()=>{Caracter.gira(8);if(Math.random()<.6)P.di(elige(['Gratis. Hoy invito yo.','¿Lo has visto? Lo repito cuando quiera. No cuando quieras.']))})});
 if(sabe('muerto'))q(S.nec.ham<55?2.2:.7,()=>{const[x,z]=f();P.ve(x,z-1,()=>{P.quieto(6);g.pose='panza';g.ojos='cerrados';Sonido.plof();P.di(elige(['Qué final tan triste. Una lata lo arreglaría.','Este es mi mejor papel.','Diles que comí poco.']))})});
 if(sabe('pata')&&S.nec.ani<80)q(1,()=>{const[x,z]=f();P.ve(x,z,()=>{P.quieto(4);g.v='f';g.aplasta=-.1;P.di(elige(['Pata. Ahora te toca a ti.','He dado la pata yo solo. Eso se paga.']))})})};
// Si sabe abrir la puerta, no te espera
const portero=()=>sabe('abre')&&!S.queja&&!g.cogido&&g.haz!=='salta'&&Juego.viva==='piso'&&!$('dlg').open&&voz()!=='miedoso';
const ficha=()=>{const l=KS.filter(q=>val(q)>0);return`<h3>Trucos</h3>${l.length?`<ul class="ges">${l.map(q=>`<li class="${sabe(q)?'ok':''}"><b>${T_[q].n}</b>${sabe(q)?'Se lo sabe. Lo hace casi siempre que quiere.':val(q)>55?'Le va saliendo.':'Está en ello.'}</li>`).join('')}</ul>`:'<p>Ninguno todavía. Tócalo, y en Jugar elige Trucos.</p>'}`};
return{T_,entra,puede,bandeja,abajo,mueve,arriba,paso,postura,hace,portero,ficha,enlaza(){},sabe,val,sabidos,get k(){return k},_e:()=>({E,n,k}),_pon:q=>{k=q},_intenta:()=>intenta(0),premia}})();
