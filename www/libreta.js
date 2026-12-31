/* La libreta: lo que hay hoy y todo lo demás en un solo sitio. Y la vecina, a quien se le puede preguntar una cosa al día. */
window.Libreta=(()=>{
const{S,$,elige,azar,guarda,esc}=Juego,H=36e5,nom=()=>esc(Gatos.nombre(S.gato));
/* ---------- Dibujos ---------- */
const dib=f=>{let c;return()=>c??=Gatos.sobre(Gatos.lienzo(24,24),()=>layer(f,'#0b0722',24,24))};
const IC={
 historias:dib(()=>{R(3,7,18,12,'#fff0d0');P([[3,7],[21,7],[12,14]],'#e8c890');E(12,13,3,3,'#e8305a');R(11,12,1,1,'#ff9ac0')}),
 concurso:dib(()=>{P([[6,3],[18,3],[16,12],[8,12]],'#ffd23f');R(3,4,3,2,'#c8741e');R(3,6,2,3,'#c8741e');R(18,4,3,2,'#c8741e');R(19,6,2,3,'#c8741e');R(11,12,2,5,'#c8741e');R(7,17,10,4,'#8a4a24');R(8,4,2,6,'#fff0a0')}),
 vecina:dib(()=>{E(12,12,7,8,'#f0c8a0');E(12,6,8,4.5,'#c8c8d8');E(12,3.5,3.5,2.5,'#c8c8d8');E(9,12,2.4,2.4,'#fff');E(15,12,2.4,2.4,'#fff');R(9,12,1,1,'#2a1240');R(15,12,1,1,'#2a1240');R(11,12,2,1,'#e8305a');R(10,16,4,1,'#c81c3c');R(6,20,12,3,'#a24bff')}),
 amigos:dib(()=>{for(const[x,c]of[[7,'#ff8a2a'],[17,'#4fb8f0']]){P([[x-5,6],[x-2,9],[x+2,9],[x+5,6],[x+5,17],[x-5,17]],c);R(x-3,12,2,2,'#0b0722');R(x+1,12,2,2,'#0b0722')}R(10,2,4,2,'#ffd23f');R(11,5,2,2,'#ffd23f')}),
 diario:dib(()=>{R(5,3,14,18,'#c81c3c');R(7,3,12,16,'#fff6e0');R(5,3,3,18,'#8a1030');for(let i=0;i<4;i++)R(10,6+i*3,7-i%2*2,1,'#8a7a9a');E(18,19,2,2,'#ffd23f')}),
 album:dib(()=>{R(3,4,16,14,'#fff');R(5,6,12,9,'#4fb8f0');E(11,13,3.5,3,'#ff8a2a');R(8,9,2,2,'#ff8a2a');R(12,9,2,2,'#ff8a2a');R(5,14,12,1,'#2fb87a');P([[18,9],[22,10],[20,21],[8,20],[8,18],[18,18]],'#e8e0ff')}),
 vitrina:dib(()=>{R(4,2,16,20,'#8a4a24');R(6,4,12,7,'#bfe8f0');R(6,13,12,7,'#bfe8f0');E(9,9,2,2,'#e8305a');R(13,7,3,4,'#ffd23f');E(14,18,2.4,2,'#2fb87a');R(8,16,2,4,'#a24bff');R(7,4,2,6,'#e8faff')}),
 acogidos:dib(()=>{P([[2,12],[12,3],[22,12]],'#e8305a');R(4,12,16,9,'#fff6e0');P([[8,13],[10,15],[14,15],[16,13],[16,21],[8,21]],'#7a6a9a');R(10,17,1,1,'#ffe98a');R(13,17,1,1,'#ffe98a')}),
 boletin:dib(()=>{R(4,2,16,20,'#fff6e0');R(6,5,8,1,'#8a7a9a');R(6,8,6,1,'#8a7a9a');R(6,11,8,1,'#8a7a9a');E(15,16,4,4,'#e8305a');E(15,16,2.6,2.6,'#fff6e0');R(14,14,1,5,'#e8305a')}),
 estilos:dib(()=>{E(11,12,9,8,'#e8c090');E(16,17,3,2.5,'#1c1250');E(6,10,2,2,'#e8305a');E(11,7,2,2,'#ffd23f');E(16,10,2,2,'#4fb8f0');E(7,15,2,2,'#2fb87a')}),
 recetas:dib(()=>{E(12,9,8,3,'#1f8a94');E(12,9,6,2,'#ffb35c');P([[4,9],[20,9],[18,20],[6,20]],'#4fe3ec');P([[4,9],[8,9],[9,20],[6,20]],'#9af4f8');R(1,11,3,2,'#1f8a94');R(20,11,3,2,'#1f8a94');R(9,3,1,3,'#fff');R(13,2,1,4,'#fff')}),
 familia:dib(()=>{for(const[x,y,c]of[[6,11,'#8a94b0'],[18,11,'#ff8a2a'],[12,8,'#58b888']]){P([[x-5,y-5],[x-2,y-2],[x+2,y-2],[x+5,y-5],[x+5,y+7],[x-5,y+7]],c);R(x-3,y+1,2,2,'#0b0722');R(x+1,y+1,2,2,'#0b0722')}}),
 noche:dib(()=>{E(12,12,9,9,'#ffe98a');E(16,9,7,7,'#2a1e60');R(4,20,16,2,'#5a48a8');R(3,3,2,2,'#fff');R(19,17,1,1,'#fff')}),
 capricho:dib(()=>{R(4,3,15,18,'#ffe98a');P([[13,21],[19,15],[19,21]],'#c8a83a');for(let i=0;i<3;i++){R(6,6+i*4,2,2,'#c81c3c');R(10,6+i*4,7-i,1,'#8a5a30')}}),
 queja:dib(()=>{R(4,2,16,20,'#fff3dc');R(6,5,12,2,'#c81c3c');for(let i=0;i<3;i++)R(6,10+i*3,11-i*2,1,'#8a7a9a');E(16,18,2,1.6,'#c81c3c');R(14,15,1,1,'#c81c3c');R(16,14,1,1,'#c81c3c');R(18,15,1,1,'#c81c3c')}),
 puerta:dib(()=>{R(5,2,14,20,'#8a4a24');R(7,4,10,7,'#a8623a');R(7,13,10,7,'#a8623a');E(16,12,1.4,1.4,'#ffd23f')})};
/* ---------- Lo de hoy: [dibujo, qué, detalle, al tocar, ¿avisa con el punto?] ---------- */
const hoy=()=>{const l=[],p=(...a)=>l.push(a),A=window.Acogida,o=A?.cual();if(!S.gato)return l;
 if(S.queja)p('queja','Hoja de reclamaciones','Está enfadado y lo ha puesto por escrito.',()=>Juego.hoja(),1);
 if(S.guia<3)return l;
 if(Visitas.llaman())p('puerta','Llaman a la puerta','Alguien quiere ver cómo tienes la casa.',()=>{Juego.cierra();Visitas.felpudo();Salas.boton()},1);
 if(A?.caja&&!o)p('acogidos','Una caja en el felpudo','Se mueve. Y ha estornudado.',()=>A._ofrece(),1);
 if(o&&A.listo(o))p('acogidos',o.aco.n<4?`Habla con ${esc(Gatos.nombre(o.gato))}`:`Una casa para ${esc(Gatos.nombre(o.gato))}`,o.aco.n<4?'Está intentando contarte algo.':'Ya está listo. Hay familias que preguntan.',()=>A.toca(o),1);
 const N=S.not;if(N?.hay)p('historias','Una nota de la vecina','Está debajo de la puerta, sin contestar.',()=>Notas.lee(),1);
 const h=Historias.est(),c=h.k&&Cuentos.C[h.k];if(Historias.hay)p('historias',c?c.n:'Un sobre en la puerta',h.i?`Capítulo ${h.i+1}. Te toca decidir.`:'Alguien del edificio te necesita.',()=>Historias.lee(),1);else if(c&&Historias.falta())p('historias',c.n,'Tienes algo a medias para el siguiente capítulo.',()=>Historias.abre());
 if(S.dNuevo)p('diario','Página nueva en su diario','Privado. O sea, que lo mires.',()=>Memorias.abre(),1);
 if(S.bol)p('boletin','Tu nota de la semana','Tu gato te ha evaluado.',()=>Diario.ver(),1);
 const k=(S.cap?.l||[]).filter(c=>c.ok).length;if(S.cap&&k<3&&!$('capr').hidden)p('capricho','Caprichos',`${k} de 3. Quedan ${3-k} por darle.`.replace('Quedan 1','Queda 1'),()=>Capricho.abre());
 if(Salidas.lista())p('noche','Salir esta noche','Prepárale el hatillo y vuelve con algo.',()=>Salidas.abre());
 const q=Concurso.est();if(Juego.nivel()>=2&&!votado())p('concurso',Concurso.tema()[0],'El tema del concurso de esta semana.',()=>concurso(),q.av<0);
 if(puedo())p('vecina','Preguntar a la vecina','Hoy tiene un minuto. Uno.',()=>vecina());
 return l};
const votado=()=>Concurso.ya();
const concurso=()=>{if(S.queja){Sonido.no();Juego.cierra();return Piso.di(elige(Frases.enfado))}Concurso.abre()};
/* ---------- Todo lo demás ---------- */
const cuenta=(a,b)=>`${a} de ${b}`;
const TODO=()=>[
 ['En el edificio',[['historias','Historias',cuenta(Object.values(Historias.est().fin).join('').length,Object.keys(Cuentos.C).length*3),()=>Historias.abre()],['vecina','La vecina',`${S.not?.l.length||0} ${S.not?.l.length===1?'nota':'notas'}`,()=>vecina()],['concurso','Concurso',Concurso.est().l.length?`Puesto ${Concurso.est().l.at(-1).pos}`:'Sin estrenar',concurso]]],
 ['En casa',[['familia','Quién vive aquí',(1+Familia.otros().length)+(Familia.otros().length?' gatos':' gato'),()=>Familia.abre()],['acogidos','Acogidos',Acogida.ido().length||'Ninguno aún',()=>Acogida.album()],['noche','De noche',Salidas.est().n?`${Salidas.est().n} ${Salidas.est().n>1?'salidas':'salida'}`:'Sin estrenar',()=>Salidas.abre()],['estilos','Estilos',cuenta((S.estilos||[]).length,Object.keys(Estilos.E).length),estilos],['recetas','Recetas',cuenta(Object.keys(S.coc?.r||{}).length,Object.keys(Cocina.R).length),recetas],['amigos','Amigos','Por wifi',()=>{Juego.cierra();setTimeout(Amigos.abre,60)}]]],
 ['Recuerdos',[['diario','Su diario','Privado',()=>Memorias.abre()],['album','Álbum',cuenta((S.album||[]).length,Object.keys(Diario.MO).length),()=>Diario.album()],['vitrina','Vitrina',cuenta((S.regalos||[]).length,Object.keys(Regalos.R).length),()=>Regalos.abre()],['boletin','Boletín',S.bol?'Sin leer':'Tu nota',()=>Diario.ver()]]]];
const volver='<button class="px mid" id="lV">Volver a la libreta</button>',enlaza=()=>{if($('lV'))$('lV').onclick=()=>{Sonido.toque();abre()}};
const estilos=()=>{Juego.ventana(`<h2 id="dt">Estilos</h2><p>Junta estas cosas en una habitación y tu piso tendrá título.</p><div class="ests">${Estilos.cartas()}</div>${volver}`);enlaza()};
const recetas=()=>{const h=Object.keys(S.coc?.r||{});Juego.ventana(`<h2 id="dt">Recetas</h2><p>${cuenta(h.length,Object.keys(Cocina.R).length)}. Para cocinar, toca la olla del estudio.</p>${h.length?`<ul class="recs">${h.map(k=>`<li><b>${Cocina.R[k][0]}</b>${ingr(k).map((t,i)=>i?t.toLowerCase():t).join(', ')}</li>`).join('')}</ul>`:'<p class="cuento">Aquí huele a página en blanco.</p>'}${volver}`);enlaza()};
const ingr=k=>Cocina.R[k][1].map(i=>Cocina.I[i][0].replace(/^(Una?|Unas|Unos) /,'').replace(/^./,c=>c.toUpperCase()));
const abre=()=>{if(!S.gato)return;const l=hoy(),T=TODO();Sonido.carton();Juego.ventana(`<h2 id="dt">La libreta</h2><h3>Hoy</h3>${l.length?`<div class="hoy">${l.map((q,i)=>`<button data-h="${i}"${q[4]?' class="ya"':''}><canvas width="24" height="24"></canvas><b>${q[1]}</b><span>${q[2]}</span></button>`).join('')}</div>`:'<p>Nada pendiente. Acaricia a alguien.</p>'}${S.guia<3?'<p>Aquí irá apareciendo lo que pase en casa y en el edificio.</p>':T.map(([t,b],j)=>`<h3>${t}</h3><div class="lib">${b.map((q,i)=>`<button data-l="${j},${i}"><canvas width="24" height="24"></canvas><b>${q[1]}</b><small>${q[2]}</small></button>`).join('')}</div>`).join('')}`);
 const pon=(b,k)=>{const x=b.querySelector('canvas').getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(IC[k](),0,0)};
 $('dlg').querySelectorAll('[data-h]').forEach(b=>{const q=l[b.dataset.h];pon(b,q[0]);b.onclick=()=>{Sonido.toque();q[3]()}});$('dlg').querySelectorAll('[data-l]').forEach(b=>{const[j,i]=b.dataset.l.split(',').map(Number),q=T[j][1][i];pon(b,q[0]);b.onclick=()=>{Sonido.toque();q[3]()}})};
/* ---------- Preguntar a la vecina: una cosa al día ---------- */
const vec=()=>S.vec&&typeof S.vec==='object'?S.vec:S.vec={d:'',n:0,u:''},puedo=()=>S.gato&&S.guia>=3&&(S.not?.l||[]).length>0&&vec().d!==Juego.hoy();
const trato=()=>{const r=S.not?.rel||0;return r>=11?'Le guarda sitio en la mesa a tu gato.':r>=6?'Te saluda antes de quejarse.':r>=2?'Te tolera. Es un avance.':'Todavía no ha decidido si le caes bien.'};
const PRE={
 gato:['¿Sabe de algún gato sin casa?',()=>{const A=Acogida.est(),o=Acogida.cual();if(o)return[`Pero si ya tiene uno. ¿Qué tal ${esc(Gatos.nombre(o.gato))}? Lo oigo pensar desde aquí.`];if(Acogida.caja)return['Se lo he dejado en el felpudo. Mire los felpudos.'];if(Juego.nivel()<3)return['Primero, que el suyo se fíe de usted. Luego hablamos.',`Hace falta cariño 3 con ${nom()}.`];
  const f=A.prox-Date.now();if(f<4*6e4)return['Ya va. Ya va. Estoy buscando una caja.','Llegará en un momento.'];if(f>7*H){A.prox=Date.now()+f*.4;return[elige(['Me suena uno en el patio de luces. Le pongo una sardina y a esperar.','Hay uno que duerme en el buzón del cuarto. Voy hablando con él.','Conozco a una señora que conoce a un gato. Déjeme hacer.']),'Llegará bastante antes.']}A.prox=Date.now()+azar(2,5)*6e4;return[elige(['Lo tengo en la cocina desde ayer. No sabía cómo decírselo.','Está aquí, debajo de mi mesa. Ahora se lo subo.','Hay uno en el rellano. Creo que venía a preguntar por usted.']),'Llegará en unos minutos.']}],
 cocina:['¿Qué le doy de cenar?',()=>{const l=Object.keys(Cocina.R).filter(k=>!S.coc?.r?.[k]);if(!l.length)return['Usted ya cocina mejor que yo. Me ha dolido decirlo.'];const k=elige(l),q=ingr(k).map(t=>t.toLowerCase()),t=q.slice(0,2).join(' y ');return[elige([`Mi madre juntaba ${t}. Todavía se habla de aquello.`,`Pruebe con ${t}. Y abra la ventana.`,`${t[0].toUpperCase()+t.slice(1)}. A la misma olla. No pregunte.`]),q.length>2?'Falta un ingrediente, pero no se acuerda de cuál.':'Eso es una receta que aún no tienes.']}],
 casa:['¿Qué se dice de mi casa?',()=>{const l=Object.keys(Estilos.E).filter(k=>!(S.estilos||[]).includes(k));if(!l.length)return['Que es la mejor del edificio. Lo dicen todos. Con rabia.'];const q=Estilos.E[elige(l)];return[elige([`Que podría ser «${q[0]}», y se queda en piso.`,`Yo siempre he dicho que ahí cabía «${q[0]}».`]),`Pista. ${q[1]}.`]}],
 ruido:['¿Hemos hecho mucho ruido?',()=>{S.not.rel++;return[elige([`Lo justo. ${nom()} pisa como un notario.`,'Hoy, no. Me he asomado a ver si estaban vivos.','A las cinco, un golpe. A las cinco y diez, silencio. Lo peor fue el silencio.','He contado catorce carreras. Yo a la novena ya iba con el gato.','Se oía una canción. Baje un poco el gato, que tapa la música.']),'Le ha gustado que preguntes.']}]};
const vecina=()=>{const v=vec(),l=S.not?.l||[],ok=puedo();Juego.ventana(`<h2 id="dt">La de abajo</h2><p>${l.length?trato():'Aún no os conocéis. Ya mandará una nota. Siempre la manda.'}</p>${l.length?ok?`<h3>Le preguntas</h3><div class="hago">${Object.entries(PRE).map(([k,q])=>`<button class="px" data-p="${k}">${q[0]}</button>`).join('')}</div><p>Contesta a una cosa al día.</p>`:`${v.u?`<p class="mano">«${v.u}»</p>`:''}<p>Por hoy ya ha hablado bastante. Mañana, otra pregunta.</p>`:''}${l.length?`<h3>Sus notas</h3><ul class="recs">${[...l].reverse().slice(0,12).map(k=>Notas.N.find(n=>n[0]===k)).filter(Boolean).map(n=>`<li>«${Juego.gen(n[2])}»</li>`).join('')}</ul>`:''}${volver}`);enlaza();
 $('dlg').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const r=PRE[b.dataset.p][1]();v.d=Juego.hoy();v.n++;v.u=r[0];guarda();punto();Sonido.golpe();Juego.vibrar(12);Juego.ventana(`<h2 id="dt">${PRE[b.dataset.p][0]}</h2><p class="mano">«${r[0]}»</p>${r[1]?`<p>${r[1]}</p>`:''}<button class="px oro mid" id="vO">Dar las gracias</button>`,null,{clase:'papel'});$('vO').onclick=()=>{Sonido.toque();Juego.cierra()}})};
/* ---------- El botón ---------- */
const punto=()=>{const e=$('lib');if(!e)return;e.hidden=!(S.gato&&S.guia>=2);if(!e.hidden)e.classList.toggle('nuevo',hoy().some(q=>q[4]))};
$('lib').onclick=()=>{if(Piso.modo.panel)return;abre()};setInterval(punto,900);
return{abre,hoy,vecina,punto,IC,PRE}})();
