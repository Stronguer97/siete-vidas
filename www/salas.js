/* Las habitaciones: estudio, cuarto y azotea. S.piso es siempre la que se ve; las demás esperan en S.salas.
   Lo comprado (S.piso.tiene) es de toda la casa. */
window.Salas=(()=>{
const{S,$,elige,guarda,BI,azar,noche}=Juego,g=Piso.g;
const L={estudio:{n:'El estudio',d:'Donde empezó todo. Y donde está la comida.',p:0},cuarto:{n:'El cuarto',d:'Con armario, espejo y un banco en la ventana.',p:500,pared:1,suelo:1},azotea:{n:'La azotea',d:'Aire libre, tejados y el palomar. El palomar.',p:900,pared:1,suelo:1}};
const en=k=>(S.sala||'estudio')===k,mia=k=>k==='estudio'||!!S.salas?.[k],copia=()=>({pared:S.piso.pared,suelo:S.piso.suelo,m:S.piso.m});
// Cambia los muebles que se ven, sin tocar nada más
const pon=k=>{const a=S.sala||'estudio';if(a===k||!mia(k))return;S.salas??={};S.salas[a]=copia();const q=S.salas[k];S.piso.pared=q.pared||1;S.piso.suelo=q.suelo||1;S.piso.m=q.m||[];S.sala=k;
 // De la que se ve solo queda la señal de que es tuya
 if(k==='estudio')delete S.salas[k];else S.salas[k]={abierta:1}};
// Dónde están las copias de un mueble que no se ven ahora
const fuera=n=>Object.entries(S.salas||{}).filter(([k,q])=>k!==(S.sala||'estudio')&&q?.m?.some(m=>m.n===n)).map(e=>e[0]);
const quita=(n,k)=>{const q=S.salas[k];q.m=q.m.filter(m=>m.n!==n)};
const DI={cuarto:['Aquí huele a siesta.','Este lado de la ventana es mío. El otro también.','¿Cierras? Hay corriente.'],azotea:['Desde aquí todo es mío. Hasta aquel tejado.','La veo. Está ahí. En su casa.','Aire. Qué cosa más innecesaria.'],estudio:['Donde hay comida, hay hogar.','He vuelto. Podéis seguir.']};
let yendo=0;const ir=async k=>{if(yendo||en(k)||!mia(k)||Juego.viva!=='piso'||Juego.enRed)return;if(window.Visitas?.ocupada())return Piso.di('Hay visita. No la vamos a dejar sola con mi cuenco.');yendo=1;Sonido.cerrar();if(g.cogido)g.cogido=false;Inicio.pista('');$('telon').classList.add('v');await Juego.pausa(190);if(window.Paloma)Paloma.a.on=false;pon(k);Piso.zoom=1;Piso.globoFuera();
 await Promise.race([Piso.carga(),Juego.pausa(4000)]);Object.assign(g,{x:Piso.AN/2,z:Piso.LA+.5,y:0,alza:0,sobre:null,salto:null,luego:null,ruta:[],pose:'',ojos:'',hondo:0,obj:null,uso:null,sitio:'',v:'e',haz:'quieto',t:0,dura:9,prisa:0,fuera:true});Piso.pers=S.persiana;for(const m of S.piso.m)delete m.cae;Piso.entrar();guarda();boton();$('telon').classList.remove('v');yendo=0;
 setTimeout(()=>{g.fuera=false;g.z=Piso.LA-.3;Piso.ocupa();if(Juego.viva!=='piso'||!en(k))return;const q=Piso.libre(Piso.AN/2,Piso.LA-2.4)||[3.5,9];Piso.ve(q[0],q[1],()=>{Piso.quieto(3);g.v='f';if(Math.random()<.7)Piso.di(elige(DI[k]))})},450);if(k!=='estudio'&&!S.pistas['sala'+k]){S.pistas['sala'+k]=1;setTimeout(()=>Juego.aviso(k==='azotea'?'Decórala a tu gusto. Aquí no hay paredes que pintar.':'Está vacío. Decóralo a tu gusto.',3600),1800)}};
const abre=()=>{Sonido.toque();const pinta=()=>{Juego.ventana(`<h2 id="dt">¿Adónde vamos?</h2><div class="salas">${Object.entries(L).map(([k,q])=>`<button data-k="${k}"${en(k)?' class="aqui"':''}><canvas width="120" height="64"></canvas><b>${q.n}</b><span>${q.d}</span><small>${en(k)?'Estás aquí':mia(k)?'Entrar':`Abrir: ${BI(q.p)}`}</small></button>`).join('')}</div>${window.Amigos?`<button class="px" id="saA">A casa de un amigo</button>`:''}`);if($('saA'))$('saA').onclick=()=>{Juego.cierra();Amigos.abre()};
 $('dlg').querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;mini(b.firstChild,k);b.onclick=()=>{if(en(k))return Juego.cierra();if(mia(k)){Juego.cierra();return ir(k)}if(S.big<L[k].p){Juego.sacude(b);b.querySelector('small').textContent=`Te faltan ${BI(L[k].p-S.big)}`;return}Juego.paga(L[k].p);S.salas??={};S.salas[k]={pared:L[k].pared,suelo:L[k].suelo,m:[]};S.compras=(S.compras||0)+1;guarda();Sonido.caja();Sonido.premio(1,.1);Juego.vibrar([20,40,60]);Juego.cierra();ir(k)}})};pinta()};
const mini=(c,k)=>Gatos.sobre(c,()=>{if(k==='azotea'){T.imageSmoothingEnabled=false;T.drawImage(Cielo.de(120,50),0,0);R(0,42,120,8,'#a85a78');R(0,40,120,3,'#e8a030');R(0,50,120,14,'#d87a54');for(let x=0;x<120;x+=16)R(x,50,1,14,'#a8502f');P([[14,24],[26,14],[38,24]],'#d8284a');R(17,24,18,16,'#c87a44');E(22,30,2,2,'#2a1430');E(30,30,2,2,'#2a1430');R(92,10,2,32,'#dfe8ff');R(84,14,18,1,'#dfe8ff');R(87,18,12,1,'#dfe8ff')}else{const a=k==='estudio';R(0,0,120,46,a?'#2f7a6a':'#e8c8a0');for(let x=0;x<120;x+=8)R(x,0,1,46,a?'#286a5c':'#dcb88c');R(0,46,120,18,'#b8743f');R(0,45,120,1,'#ffd23f');R(a?24:44,8,34,22,'#e8a030');T.drawImage(Cielo.de(30,18),a?26:46,10);if(a){R(6,16,12,32,'#4fc8d0');R(24,34,40,14,'#e86a8a');R(24,33,40,2,'#fff');R(84,14,26,30,'#8a4a30');for(const y of[20,28,36])R(86,y,22,1,'#5a2818')}else{R(40,38,42,10,'#e83a7a');R(88,8,24,40,'#6a3a8a');R(90,12,9,24,'#9adcf0');E(18,20,7,9,'#e8a030');E(18,20,5,7,'#8ac8f0')}}});
const boton=()=>{const e=$('puerta');e.hidden=!(S.gato&&S.guia>=3);const ll=window.Visitas?.llaman();e.classList.toggle('llaman',!!ll);e.querySelector('span').textContent=ll?innerWidth<360?'Abrir':'Abrir la puerta':L[S.sala||'estudio'].n};
/* ---------- Cosas de cada sitio ---------- */
const toca=f=>{const no=!S.queja&&g.haz!=='salta';
 if(f==='armario'){Sonido.prenda();Ropero.abre();return true}
 if(f==='espejo'){Sonido.cristal();Piso.di(elige(['Qué guapo. ¿Quién es? Ah.','El de dentro también me mira. Con envidia.','Levanto una pata y levanta la contraria. Rebelde.']));if(no&&Math.random()<.6)Piso.ve(1.1,1,()=>{Piso.quieto(5);g.v='e'});return true}
 if(f==='banco'){Sonido.plof();if(no)Piso.sube('banco');return true}
 if(f==='palomar'){Sonido.paloma();Juego.vibrar(12);Piso.suelta('mota',1.25,1.6,1,5,{c:'#d8d8f0'});Piso.di(elige(['Tiene seis habitaciones. Seis. Y nosotros tres.','Ha dejado el nombre en la puerta. Provocadora.','No está. O está y no abre.']));if(no&&Math.random()<.6)Piso.ve(2,1.6,()=>{Piso.quieto(4);g.v='e'});return true}
 if(f==='tendedero'){Sonido.prenda();Piso.di(elige(['El calcetín rojo ya estaba cuando llegamos.','No es ropa. Son banderas de rendición.','Alguien tiende aquí y no paga alquiler.']));return true}
 if(f==='antena'){Sonido.estatica();Piso.di(elige(['Si la mueves, la vecina ve otra serie.','Capta siete países y ningún canal de peces.','Hace interferencias. Yo también.']));return true}
 if(f==='pretil'){if(no)Piso.sube('pretil');return true}return false};
/* ---------- Estrellas fugaces en la azotea ---------- */
let es=null,cd=azar(12,30);const paso=dt=>{if(!en('azotea'))return es=null;if(es){es.t+=dt;if(es.t>2.4)es=null}else if(noche()>.7&&!Cielo.llueve()&&(cd-=dt)<0){cd=azar(35,80);es={x:azar(.15,.75),y:azar(.02,.4),t:0}}
 if(Cielo.llueve()&&g.y<.1&&Math.random()<dt*.05)Piso.di(elige(['Llueve. Dentro. Ya.','Me estoy mojando. Constará en acta.']))};
const pe=()=>{const h=Juego.lienzo.clientHeight,y=Piso.px(0,1,0)[1],q=Math.min(1,es.t/2.4);return[Juego.an*(es.x+q*.28),Math.max(84,y*.45)+(y*.45)*(es.y*.6+q*.3)]};
const cielo=(c,k)=>{if(!es)return;const[X,Y]=pe(),a=Math.min(1,es.t*5,(2.4-es.t)*3),z=Math.max(3,k*.05);c.globalAlpha=a;for(let i=9;i>0;i--){c.globalAlpha=a*(1-i/10)*.8;c.fillStyle='#ffe98a';c.fillRect(X-i*z*1.6,Y-i*z*.62,z*1.3,z*1.3)}c.globalAlpha=a;c.fillStyle='#fff';c.fillRect(X-z,Y-z,z*2.6,z*2.6);c.fillRect(X-z*2,Y-z*.1,z*4.6,z*.8);c.fillRect(X-z*.1,Y-z*2,z*.8,z*4.6);c.globalAlpha=1};
const deseo=()=>{es=null;const h=Juego.hoy();if(S.deseo?.d!==h)S.deseo={d:h,n:0};S.deseo.n++;const p=S.deseo.n<=5?8:1;Juego.gana(p);Sonido.campanilla();Juego.vibrar([15,20,15]);Piso.di(elige(['He pedido una sardina. No se cuenta, pero era una sardina.','Pide algo. Para mí.','Otra que se cae. Y nadie recoge.','Se ha ido sin despedirse. Como la paloma.']))};
Piso.extra.push({paso,toca(X,Y){if(!es||Juego.enRed)return;const[x,y]=pe();if(Math.hypot(X-x,Y-y)<44)return deseo}});
// Siempre se entra por el estudio
const alEntrar=()=>{if(!en('estudio'))pon('estudio');boton()};
setInterval(boton,1200);
// Si están llamando, el botón abre a la visita
$('puerta').onclick=()=>{if(window.Visitas?.llaman()){Visitas.felpudo();boton();return}abre()};
// Dos tiras de bombillas de lado a lado
const LU=[];for(const z of[4.2,9.2])for(let i=0;i<=6;i++)LU.push([.1+i*1.133,2.5-Math.sin(i/6*Math.PI)*.55,z]);
const bombillas=(c,k,t)=>{const n=noche(),e=Math.max(2,k*.055);for(const f of[0,7]){c.strokeStyle='#0b0722';c.lineWidth=Math.max(1.5,k*.03);c.beginPath();for(let i=0;i<=6;i++){const p=Piso.px(...LU[f+i]);c[i?'lineTo':'moveTo'](...p)}c.stroke()}
 LU.forEach((q,i)=>{const[X,Y]=Piso.px(...q),b=n>.2?.82+.18*Math.sin(t*2+i*1.7):0;c.fillStyle='#0b0722';c.fillRect(X-e*1.5,Y-e*.4,e*3,e*3.4);c.fillStyle=n>.2?['#ffe98a','#ffb0d8','#9af0ff'][i%3]:'#d8d0e8';c.fillRect(X-e,Y+e*.4,e*2,e*2);if(b){c.globalCompositeOperation='lighter';const r=k*.55,g=c.createRadialGradient(X,Y+e,0,X,Y+e,r);g.addColorStop(0,`rgba(255,200,110,${.5*b*n})`);g.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=g;c.fillRect(X-r,Y+e-r,r*2,r*2);c.globalCompositeOperation='source-over'}})};
return{luces:()=>LU,bombillas,L,en,mia,ir,pon,fuera,quita,abre,toca,cielo,boton,alEntrar,_es:()=>es=es||{x:.4,y:.2,t:.3},get sala(){return S.sala||'estudio'}}})();
