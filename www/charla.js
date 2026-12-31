/* Hablar con el gato: empieza él o empiezas tú, eliges qué contestar y a veces se acuerda días después. Los textos, en hablas.js. */
window.Charla=(()=>{
const{S,$,elige,azar,guarda,lim}=Juego,{PREG,DIJO,DIA,VOZ,LUEGO,BASTA,ORDEN}=Hablas,H=36e5,MAX=8;
// S.habla es de cada gato. n: charlas de hoy; v: las últimas; m: lo que recordará {d: día, t: cuándo, x: qué, u: ya lo ha dicho}; to: cómo le hablas
const est=()=>{const h=S.habla&&typeof S.habla==='object'?S.habla:S.habla={d:'',n:0,v:[],m:{},to:{c:0,b:0,s:0,m:0}};if(h.d!==Juego.hoy()){h.d=Juego.hoy();h.n=0}return h};
const i=()=>Math.max(0,ORDEN.indexOf(Caracter.voz())),de=x=>Array.isArray(x)?x[i()]:x;
const may=t=>t[0].toUpperCase()+t.slice(1);
const cuando=t=>{const a=Juego.ahora(),b=new Date(t),n=Math.round((new Date(a.getFullYear(),a.getMonth(),a.getDate())-new Date(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);return n<=1?'ayer':n<7?'el '+b.toLocaleDateString('es-ES',{weekday:'long'}):n<20?'el otro día':n<60?'hace unas semanas':'hace mucho'};
const pon=(t,m)=>{const d=m?cuando(m.t):'el otro día',x=m?.x||'',o=window.Acogida?.cual(),p=window.Concurso?.est().l.at(-1)?.pos||'';return t.replace(/\{Dia\}/g,may(d)).replace(/\{dia\}/g,d).replace(/\{X\}/g,x&&may(x)).replace(/\{x\}/g,x).replace(/\{Aco\}/g,o?Gatos.nombre(o.gato):'').replace(/\{pos\}/g,p).replace(/ a el /g,' al ').replace(/ de el /g,' del ')};
/* ---------- Qué toca ---------- */
const libre=m=>m&&!m.u&&m.d!==Juego.hoy()&&Date.now()-m.t>8*H;
const saca=()=>{const e=est(),l=[],v=e.v,ya=k=>v.includes(k),p=(w,k,f)=>{if(!ya(k))l.push([w,k,f])};
 for(const[k,q]of Object.entries(PREG)){const m=e.m[k];if(!m)p(1.1,'p'+k,()=>({t:de(q.o),r:q.r.map(([a,x,to])=>[a,to||'s',q.a,k,0,0,x])}));else if(libre(m))p(9,'q'+k,()=>({t:de(q.q),r:q.rr,m,usa:k}))}
 for(const[k,q]of Object.entries(DIJO)){const m=e.m[k];if(libre(m))p(9,'d'+k,()=>({t:de(q.q),r:q.rr,m,usa:k}))}
 for(const[k,c,o,r]of DIA)if(!ya('h'+k+e.d)&&c())l.push([5,'h'+k+e.d,()=>({t:de(o),r})]);
 for(const[k,t,r]of VOZ[Caracter.voz()])p(1.2,'v'+k,()=>({t,r}));
 if(!l.length){e.v=v.slice(-6);return e.v.length<v.length?saca():null}
 let n=Math.random()*l.reduce((a,b)=>a+b[0],0);const q=l.find(b=>(n-=b[0])<=0)||l[0];return{k:q[1],...q[2]()}};
const anota=C=>{const e=est();e.n++;e.v=[...e.v.filter(k=>k!==C.k),C.k].slice(-26);if(C.usa&&e.m[C.usa])e.m[C.usa].u=1;guarda()};
/* ---------- En el piso: lo suelta él ---------- */
let P=null,T=0,prox=azar(45,80);const chip=()=>$('contesta');
const puede=()=>S.gato&&S.guia>=3&&!S.queja&&!Juego.enRed&&Juego.viva==='piso'&&!$('dlg').open&&!Piso.modo.panel&&!Piso.g.cogido&&!Piso.g.fuera&&['quieto','anda'].includes(Piso.g.haz)&&!['bola'].includes(Piso.g.pose)&&!window.Visitas?.ocupada()&&!window.Averias?._est()&&!window.Paloma?.a.on&&!window.Otros?.l.some(a=>a.dicho>0)&&!(S.aco&&S.aco.prob==='mudo'&&S.aco.n<3);
const quita=()=>{P=null;T=0;chip().hidden=true};
const suelta=()=>{const C=saca();if(!C)return;P=C;T=15;Piso.ocupa();Piso.quieto(15);Piso.g.v='f';Piso.di(pon(C.t,C.m),13);Sonido.miau(1);chip().hidden=false};
const vigila=()=>{if(P){T-=1;if(Juego.viva!=='piso'||$('dlg').open||Piso.modo.panel||Piso.g.cogido||S.queja){quita();return}if(T<=0){quita();if(Math.random()<.6)Piso.di(LUEGO[i()])}return}
 if(!puede()||est().n>=MAX-2)return;if((prox-=1)>0)return;prox=azar(170,330);suelta()};
setInterval(vigila,1000);
const contesta=()=>{const C=P;if(!C)return;Sonido.toque();quita();Juego.pasa('cerca',{habla:C})};
chip().onclick=contesta;
// Mientras espera respuesta no se pone a hablar de otra cosa
const ch=Juego.charla;Juego.charla=dt=>{if(!P)ch(dt)};
/* ---------- De cerca: se contesta ---------- */
let C=null,A=null,nodo=null,espera=0;
const empieza=(api,q)=>{A=api;C=q||null;if(!C){if(S.queja||S.guia<3)return false;if(est().n>=MAX){A.di(BASTA[i()],3);return false}C=saca();if(!C)return false}anota(C);nodo=C.r;espera=0;A.di(pon(C.t,C.m),60);Sonido.miau(1);return true};
// Mientras contesta se queda a la vista lo que le has dicho
let dicho=null;const bandeja=()=>`<div class="hbl">${(nodo||dicho?.l||[]).map((r,j)=>`<button class="px${!nodo?j===dicho.j?' oro':' no':''}"${nodo?` data-r="${j}"`:' disabled'}>${Juego.esc(Juego.gen(pon(r[0],C.m)))}</button>`).join('')}</div>`;
const EF={c:[6,2],b:[5,1.5],s:[4,1.5],m:[-1,.3]};
const GUSTO={digno:'s',chulo:'c',tonto:'c',miedoso:'c',curioso:'s',borde:'b'};
const di=j=>{const r=nodo?.[j];if(!r||espera)return;const e=est(),to=r[1],v=Caracter.voz(),[a,c]=EF[to]||EF.s,bien=GUSTO[v]===to;Sonido.toque();e.to[to]=(e.to[to]||0)+1;if(to!=='m'){Juego.da('ani',a+(bien?3:0));S.cari+=c+(bien?1:0)}
 if(r[3])e.m[r[3]]={d:Juego.hoy(),t:Date.now(),x:r[6]||'',u:0};if(r[5]==='lata'){Juego.da('ham',12);Sonido.bocado()}
 const m=r[6]?{x:r[6],t:Date.now()}:C.m,txt=pon(de(r[2]),m);espera=1;dicho={l:nodo,j};nodo=null;A.util();const seg=lim(1.5+txt.length*.045,2.2,6);setTimeout(()=>{if(!A||!C)return;A.cara(to);A.di(txt,r[4]?60:seg);Juego.vibrar(10);if(to==='m')Sonido.no();else Sonido.miau(to==='c'?0:1);
  if(r[4])setTimeout(()=>{if(!A||!C)return;espera=0;nodo=r[4];A.util()},900);else{window.Memorias?.apunta('habla');window.Capricho?.pasa('habla');const D=C;setTimeout(()=>{if(C===D&&A)A.fin()},seg*1000)}guarda()},420)};
const corta=()=>{dicho=null;C=null;A=null;nodo=null;espera=0};
/* ---------- En su ficha: cómo le hablas y qué sabe de ti ---------- */
const COMO={c:'Le hablas con cariño. Finge que no lo nota.',b:'Le hablas en broma. Él se lo toma en serio, por si acaso.',s:'Le hablas de tú a tú. Lo agradece.',m:'Le llevas la contraria. Le entretiene.'};
const SABE={color:'Tu color es el {x}',hora:'Eres de {x}',fuera:'Sales a {x}',merienda:'Eres de {x}',sitio:'Tu sitio es {x}',miedo:'Te dan miedo {x}',cambio:'Sin él tendrías {x}'};
const ficha=()=>{const e=est(),t=Object.entries(e.to).sort((a,b)=>b[1]-a[1])[0],l=Object.keys(SABE).filter(k=>e.m[k]);return`<h3>Lo que habláis</h3>${t&&t[1]>3?`<p>${COMO[t[0]].replace('Él se','{Él|Ella} se')}</p>`:'<p>Os estáis conociendo. Tócalo y elige Hablar.</p>'}${l.length?`<ul class="ges">${l.map(k=>`<li class="ok"><b>${pon(SABE[k],e.m[k]).replace('Sin él','Sin {él|ella}')}</b></li>`).join('')}</ul>`:''}`};
return{empieza,bandeja,di,corta,ficha,saca,est,cuando,suelta,contesta,get p(){return P},toma(){const q=P;if(q)quita();return q},_C:()=>({C,nodo,espera}),_prox:n=>prox=n}})();
