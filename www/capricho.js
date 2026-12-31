/* Tres caprichos al día: uno de cuidarlo, uno de casa y uno de jugar. Si no se hacen, no pasa nada. */
window.Capricho=(()=>{
const{$,S,elige,azar,guarda,BI}=Juego,hay=n=>S.piso.m.some(m=>m.n.startsWith(n)&&!m.emb),RAD={siesta:'Radio Siesta',luna:'Radio Luna',vals:'Radio Vals',rumba:'Radio Rumba'};
// [grupo, qué cuenta, lo que dice, qué hay que hacer, cuántas veces, condición, filtro]
const C={
 sardina:['cuida','come','Una sardina. Entera. Sin preguntas.','Dale una sardina',1,,'sardina'],
 lata:['cuida','come','Una lata. De las de abrir, no de las de mirar.','Dale una lata',1,,'lata'],
 bano:['cuida','bana','Un baño. Y que no salga de aquí.','Báñalo',1,()=>S.nec.hig<80],
 ovillo:['cuida','ovillo','Humillar al ovillo. Delante de ti.','Gana al ovillo',1],
 habla:['cuida','habla','Una conversación como es debido. Yo empiezo y yo termino.','Habla un rato con tu gato',1],
 cana:['cuida','cana','Cazar algo con plumas. Algo que no vuele.','Gana tres veces a la caña',1],
 siesta:['cuida','siesta','Una siesta con almohada, como la gente importante.','Duérmelo con la almohada',1,()=>S.nec.ene<80],
 orejas:['cuida','mimo','Las orejas. Con dedicación.','Acaríciale las orejas',8,,'orejas'],
 barbilla:['cuida','mimo','La barbilla. Ya sabes cómo.','Acaríciale la barbilla',5,,'barbilla'],
 cuenco:['cuida','cuenco','El cuenco lleno. Del todo, no a tu manera.','Llena el cuenco',1,()=>S.lleno<=30],
 alto:['casa','lleva','Súbeme a lo más alto. En brazos, por favor.','Llévalo en brazos a su rascador',1,()=>hay('rascador2')||hay('rascador3'),'rascador'],
 sofa:['casa','lleva','Al sofá. En brazos. Hoy no ando.','Llévalo en brazos al sofá',1,()=>hay('sofa'),'sofa'],
 cama:['casa','lleva','A la cama. En brazos, que para eso estás.','Llévalo en brazos a la cama',1,()=>hay('cama'),'cama'],
 caja:['casa','lleva','Déjame en mi caja. Con cuidado, que es frágil.','Llévalo en brazos a su caja',1,()=>hay('caja'),'caja'],
 radio:['casa','radio','',c=>`Pon ${RAD[c.x]}`,1,,c=>c.x],
 persiana:['casa','persiana','Baja la persiana. Hay demasiada ciudad.','Toca la ventana hasta cerrarla',1,()=>S.persiana<1],
 grifo:['casa','fijo','Abre el grifo. Quiero ver si sigue saliendo.','Abre el grifo de la cocina',1,,'grifo'],
 nevera:['casa','fijo','Mira en la nevera. A lo mejor hoy hay otra cosa.','Toca la nevera',1,,'nevera'],
 tele:['casa','tele','El canal 3. El de la despensa.','Pon el canal 3 en la tele',1,()=>hay('ocio1'),'3'],
 mueve:['casa','mueve','Cambia algo de sitio. Me sé el piso de memoria.','Mueve un mueble',1],
 ropa:['casa','ropa','Otra ropa. Esta ya me la han visto.','Cámbialo de ropa',1,()=>S.tiene.length>0],
 llama:['casa','llama','Llámame. A la tercera, igual voy.','Toca el suelo para llamarlo',3],
 paloma:['casa','paloma','Que se vaya la paloma. Con desprecio.','Tócala cuando aparezca',1],
 visita:['casa','visita','Que venga alguien. Me apetece despreciar.','Recibe una visita',1],
 cocina:['cuida','cocina','Algo caliente. Hecho por ti, qué remedio.','Cocina una receta: toca la olla',1,()=>S.nec.ham<92],
 hierba:['casa','lleva','A mi hierba. Tengo que hablar con ella.','Llévalo en brazos a su hierba gatera',1,()=>hay('hierba'),'hierba'],
 monta:['casa','toca','Que salga el aspirador. Tengo que ir a un sitio.','Toca el aspirador para que arranque',1,()=>hay('robot'),'robot'],
 deseo:['casa','toca','Un deseo. Ya te digo yo cuál.','Pide un deseo en la fuente',1,()=>hay('ocio5'),'ocio5'],
 piano:['casa','toca','Música en directo. Tú tocas, yo critico.','Toca el piano',1,()=>hay('ocio4'),'ocio4'],
 lumbre:['casa','toca','La chimenea. Se me ha enfriado un bigote.','Toca la chimenea',1,()=>hay('ocio6'),'ocio6'],
 trono:['casa','lleva','A mi trono. En brazos y sin hablar.','Llévalo en brazos a su trono',1,()=>hay('trono'),'trono'],
 receta:['cuida','cocina','Un plato nuevo. O el de siempre, pero bien.','Cocina dos veces: toca la olla',2,()=>S.nec.ham<80&&Object.keys(S.coc?.r||{}).length>1],
 tira:['juega','tira','Diez cosas al suelo. Discretamente.','Tira cosas en La estantería',10],
 racha:['juega','racha','Cinco seguidas sin despertar a la vecina.','Racha de 5 en La estantería',1,,5],
 guarda:['juega','guarda','Quince latas. Son por si acaso.','Guarda latas en Lluvia de latas',15],
 torre:['juega','torre','Una torre de seis latas. Por estética.','Guarda 6 latas de una vez',1,,6],
 polilla:['juega','polilla','Veinte polillas. Vivas, cansadas, me da igual.','Caza polillas en El punto de luz',20],
 enjambre:['juega','enjambre','Seis polillas seguidas. Sin respirar.','Caza 6 seguidas en El punto de luz',1,,6]};
const PREMIO={cuida:16,casa:12,juega:22},TODO=40,listo=()=>S.gato&&S.guia>=3;
const dice=c=>c.k==='radio'?`Hoy es día de ${RAD[c.x]}.`:C[c.k][2],hacer=c=>typeof C[c.k][3]==='function'?C[c.k][3](c):C[c.k][3];
const nuevos=()=>{const ayer=(S.cap?.l||[]).map(c=>c.k),l=['cuida','casa','juega'].map(g=>{const p=Object.keys(C).filter(k=>C[k][0]===g&&(!C[k][5]||C[k][5]())),q=p.filter(k=>!ayer.includes(k)),k=elige(q.length?q:p),c={k,n:0};if(k==='radio')c.x=elige(Object.keys(RAD).filter(r=>r!==S.radio));return c});S.cap={d:Juego.hoy(),l};guarda();boton()};
const mira=()=>{if(!listo())return;if(!Array.isArray(S.cap?.l)||S.cap.l.some(c=>!C[c.k])||S.cap.d!==Juego.hoy())nuevos()};
const hechos=()=>(S.cap?.l||[]).filter(c=>c.ok).length;
// Algo ha pasado: que, cuántas veces y con qué
const pasa=(que,n=1,con)=>{window.Diario?.apunta(que,n);window.Caracter?.apunta(que,n,con);window.Acogida?.cuida(que);if(S.guia>=3&&['siesta','bana','mimo','come'].includes(que)){S.cnt??={};S.cnt[que]=(S.cnt[que]||0)+1}if(!listo())return;mira();for(const c of S.cap.l){const d=C[c.k];if(c.ok||d[1]!==que)continue;const f=typeof d[6]==='function'?d[6](c):d[6];if(f!==undefined&&!(typeof f==='number'?con>=f:String(con||'').startsWith(f)))continue;c.n=Math.min(d[4],c.n+n);if(c.n>=d[4])cumple(c)}};
let cola=0;const cumple=c=>{c.ok=1;S.caps=(S.caps||0)+1;const p=PREMIO[C[c.k][0]],todo=hechos()===3;S.big+=p+(todo?TODO:0);guarda();boton();const va=()=>{if(['estante','latas','luz','sueno'].includes(Juego.viva)||$('dlg').open)return setTimeout(va,700);Juego.marcador(p+(todo?TODO:0));Sonido.premio(todo?1:0);Juego.vibrar([20,40,60]);Juego.aviso(todo?`Los tres caprichos del día. +${p+TODO} bigotes`:`Capricho cumplido: ${hacer(c).toLowerCase()}. +${p} bigotes`,3800);Piso.g.feliz=2};setTimeout(va,1100+cola*4000);cola++;setTimeout(()=>cola--,4000)};
const boton=()=>{const e=$('capr');e.hidden=!listo();if(!e.hidden){const n=hechos();e.innerHTML=`Capri-<br>chos<b>${n} de 3</b>`;e.setAttribute('aria-label',`Caprichos de hoy: ${n} de 3`);e.classList.toggle('ok',n===3)}};
const abre=()=>{mira();if(!S.cap)return;const n=hechos();Sonido.carton();Juego.ventana(`<h2 id="dt">Caprichos de hoy</h2><ul class="capl">${S.cap.l.map(c=>{const d=C[c.k];return`<li class="${c.ok?'ok':''}"><b>${dice(c)}</b><span>${hacer(c)}${d[4]>1&&!c.ok?` (${c.n} de ${d[4]})`:''}</span><em>${c.ok?'Hecho':'+'+PREMIO[d[0]]}</em></li>`}).join('')}</ul><p>${n===3?'Mañana querrá otras cosas. Siempre quiere otras cosas.':`Si cumples los tres, ${TODO} bigotes más. Si no, lo entenderá. Fingirá que no.`}</p>`,null,{clase:'papel nota'})};
$('capr').onclick=()=>abre();
let ac=0;const paso=dt=>{if((ac+=dt)<2)return;ac=0;mira();boton()};
const pide=()=>{const l=(S.cap?.l||[]).filter(c=>!c.ok);return listo()&&l.length?dice(elige(l)):''};
return{pasa,abre,paso,pide,boton,mira,C,hacer,dice}})();
