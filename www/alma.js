/* Lo que hace a cada gato distinto: sus manías y lo que ha estado haciendo mientras no estabas. */
window.Alma=(()=>{
const{$,S,elige,azar,lim,guarda,noche,BI,img,carga,suave}=Juego,g=Piso.g,di=t=>Juego.dice(t),tiene=n=>S.manias.includes(n);
/* ---------- Manías ---------- */
const EMISORA=['siesta','luna','vals','rumba'],NOM={siesta:'Radio Siesta',luna:'Radio Luna',vals:'Radio Vals',rumba:'Radio Rumba'};
const suya=()=>S.emisora??=elige(EMISORA);
const MANIA={
 caja:['Donde haya una caja, que se quite una cama.','Prefiere el cartón al colchón'],
 alfombra:['No pisa las alfombras. Las rodea.','El suelo blando le da mala espina'],
 agua:['Solo se fía del agua del grifo.','Con el agua es muy suyo'],
 musica:['','Tiene oído, y opiniones'],
 limpio:['Recién bañado, se revuelca por el suelo.','Tanta limpieza no puede ser buena'],
 alto:['Cuanto más alto, más manda.','Le gusta mirar por encima del hombro'],
 noche:['Si bajas la persiana, cree que es de noche y echa a correr.','Con la oscuridad se le cruza un cable'],
 lana:['El ovillo es suyo. Jugar contigo es un préstamo.','Tiene un trofeo y no lo comparte'],
 tarta:['Por una tarta de atún firma lo que sea.','Dice que come de todo. Miente'],
 sol:['Persigue el rectángulo de sol del suelo.','De día busca algo en el suelo']};
const frase=k=>k==='musica'?`Solo baila con ${NOM[suya()]}.`:MANIA[k][0];
const descubre=k=>{if(!tiene(k)||S.sabe.includes(k)||!S.guia||S.guia<3)return false;S.sabe.push(k);guarda();setTimeout(()=>{Sonido.premio(1);Juego.vibrar([20,40,60]);const n=S.sabe.length,p=n===3?80:35;Juego.gana(p);Juego.aviso(`Manía descubierta: ${frase(k)} +${p} bigotes`,5200);g.feliz=2},700);return true};
const ficha=e=>{if(!e)return;e.innerHTML=S.manias.map(k=>S.sabe.includes(k)?`<div><b>Manía:</b> ${frase(k)}</div>`:`<div><b>Manía:</b> ??? ${MANIA[k][1]}.</div>`).join('')};
const cuentas={};const veces=(k,n)=>{S.cuen??={};S.cuen[k]=(S.cuen[k]||0)+1;return S.cuen[k]>=n};
// Cuánto le apetece cada mueble
const gusto=(n,h,m)=>{if(tiene('caja')){if(h==='caja')return 2;if(h==='duerme'&&n.startsWith('cama'))return .15}if(tiene('alto')&&h==='alto')return 2.6;if(tiene('alfombra')&&h==='suelo')return 0;return 1};
const usa=(h,m)=>{if(h==='caja'&&tiene('caja')&&veces('caja',3))descubre('caja');if(h==='alto'&&tiene('alto')&&veces('alto',3))descubre('alto');if(h==='ventana'&&pal.v){Juego.viva==='piso'&&Piso.di('Kekekekeke.');veces('paloma',1)}};
const alSol=()=>noche()<.3&&S.persiana<.5&&!Cielo.llueve();
const SOL=[2.4,2.7];let ult=0;
const suelo=(x,z)=>{// lo llamas a un sitio: puede tener su opinión
 if(tiene('alfombra')&&S.piso.m.some(m=>Piso.plano(m)&&(([a,b])=>x*2>m.x&&x*2<m.x+a&&z*2>m.z&&z*2<m.z+b)(Piso.talla(m)))){Piso.di('Ahí no piso. Tiene pelos, y no son míos.');g.v='f';descubre('alfombra');return true}
 if(tiene('sol')&&Salas.en('estudio')&&alSol()&&Math.hypot(x-SOL[0],z-SOL[1])<1.1&&!S.queja){Piso.ocupa();Piso.ve(x,z,()=>{g.haz='usa';g.t=0;g.dura=14;g.uso={hace:'duerme'};g.obj=null;g.pose='bola';g.ojos='cerrados';Piso.di('Aquí. Aquí es.');Juego.da('ani',10,{sin:1});descubre('sol')});return true}return false};
const toca=(n,m)=>{if(window.Secretos?.toca(n,m))return true;
 if(n==='grifo'&&tiene('agua')&&!S.queja&&Piso.grifo<=0){setTimeout(()=>{if(Juego.viva!=='piso'||g.cogido)return;Piso.sube('fregadero',()=>{g.pose='';g.ojos='cerrados';g.dura=5;g.uso={hace:'grifo'};Piso.abreGrifo(5);Sonido.grifo(4);Piso.di('Esto sí. Lo del cuenco es un charco.');Juego.da('ani',7,{sin:1});descubre('agua')})},60);Piso.abreGrifo(6);Sonido.grifo(3.6);return true}
 if(n==='radio'&&tiene('musica'))setTimeout(()=>{if(S.radio===suya()&&!S.queja&&Juego.viva==='piso'&&!g.cogido&&g.haz!=='salta'){baila();descubre('musica')}},900);
 if(n==='ventana'){if(pal.v){pal.v=0;pal.t=azar(25,50);Sonido.paloma();S.palomas=(S.palomas||0)+1;window.Capricho?.pasa('paloma');Piso.di(elige(['La tenía. La tenía y la has espantado.','Volverá. Siempre vuelve.','Se ha ido riéndose.']));window.Secretos?.paloma();return true}
  if(tiene('noche')&&!S.queja)setTimeout(()=>{if(S.persiana>=1&&Juego.viva==='piso'&&!g.cogido&&g.haz!=='salta'){Piso.baja()||0;setTimeout(()=>{if(Juego.viva!=='piso')return;Piso.di('¡Es de noche! ¡Corre!');Piso.loco(6);descubre('noche')},700)}},500)}
 return false};
let bailando=0;const baila=()=>{bailando=5;const f=()=>{if(bailando<=0)return;g.haz='baila';g.t=0;g.dura=5;g.pose='';g.ojos='feliz'};if(g.y>.05||g.sobre){Piso.baja();setTimeout(f,700)}else{g.ruta=[];f()}Piso.di('Esta sí.');Juego.da('ani',6,{sin:1})};
const come=k=>{if(k==='tarta'&&tiene('tarta')){Juego.da('ani',18);descubre('tarta')}window.Secretos?.come?.(k)};
const cuenta=(k,d)=>{if(k==='ovillo'&&tiene('lana')&&veces('lana',2)){Juego.da('ani',10);descubre('lana')}window.Secretos?.cuenta?.(k,d)};
/* ---------- La paloma ---------- */
const pal={v:0,t:azar(8,25),x:.7,d:0};
const fuera=(c,x,y,a,b,t)=>{window.Secretos?.cielo?.(c,x,y,a,b,t);if(!pal.v||S.persiana>.7)return;const e=a/88*1.15,o=window.Secretos?.palomo?.()||Juego.paloma(),s=Math.floor(t*1.4)%5===0?e:0;c.imageSmoothingEnabled=false;c.save();c.translate(x+a*pal.x,y+b-2*e);if(Math.floor(t/3)%2)c.scale(-1,1);c.drawImage(o,-11*e,-o.height*e+s+e*2,22*e,o.height*e);c.restore()};
let era=0;const paso=(dt)=>{pal.t-=dt;if(pal.t<0){pal.v=pal.v?0:1;pal.t=pal.v?azar(14,26):azar(30,70);pal.x=elige([.22,.36,.66,.8])}if(bailando>0){bailando-=dt;if(g.haz==='baila'){g.v=['f','d','e','i'][Math.floor(g.t*4)%4];g.aplasta=.08*Math.sin(g.t*16);if(Math.random()<dt*4)Piso.suelta('notas',g.x,1.5,g.z,1,{c:elige(['#4fe3ec','#ffd23f','#ff8fb4'])})}}
 // recién bañado, de vuelta al piso
 if(tiene('limpio')&&S.nec.hig>=99.5&&!era&&g.haz==='quieto'&&g.y<.05&&Juego.viva==='piso'){era=1;S.nec.hig=84;let n=0;const f=()=>{if(n++>7||Juego.viva!=='piso')return;g.v=['f','d','e','i'][n%4];g.aplasta=.3;Piso.suelta('mota',g.x,.2,g.z,4,{c:'#d8c8a8'});Sonido.plof();setTimeout(f,170)};f();Juego.da('ani',12,{sin:1});Piso.di('Ya vuelvo a oler a mí.');descubre('limpio')}if(S.nec.hig<80)era=0;
 window.Secretos?.paso?.(dt)};
/* ---------- Mientras no estabas ---------- */
const hay=n=>S.piso.m.some(m=>m.n.startsWith(n)&&!m.emb),cual=n=>S.piso.m.find(m=>m.n.startsWith(n)&&!m.emb)?.n;
// [id, condición, mueble, postura, texto, bigotes, dibujo de más]
const ESC=[
 ['sofa',()=>hay('sofa'),'sofa','bola','Ha dormido once horas en el sofá. Dice que fueron tres.',8],
 ['tele',()=>hay('ocio1'),'ocio1','e','Se ha visto una temporada entera de un documental de anchoas. Llora en el último.',9],
 ['pez',()=>hay('ocio3'),'ocio3','e','Ha estado mirando el acuario. Siguen estando todos los peces. Los ha contado.',10],
 ['arcade',()=>hay('ocio2'),'ocio2','e','Ha puesto sus iniciales en los diez primeros puestos: «MIA», «MIA», «MIA»…',12],
 ['caja',()=>hay('caja'),'caja','caja','Ha ampliado su despacho. Sigue siendo la misma caja, pero ahora tiene horario.',7],
 ['cactus',()=>hay('planta1'),'planta1','d','Ha discutido con el cactus. El cactus no ha cedido.',6],
 ['planta',()=>hay('planta2')||hay('planta3'),'planta','d','Ha probado la planta. Tres veces, por si la receta había cambiado.',7],
 ['taza',()=>hay('mesa'),'mesa','f','Había una taza. Había.',6],
 ['alto',()=>hay('rascador'),'rascador','d','Ha arañado el rascador delante de la ventana, para que lo viera la paloma.',8],
 ['lampara',()=>hay('lampara'),'lampara','d','Ha encendido y apagado la luz cuarenta veces. La vecina de enfrente ha contestado.',9],
 ['banera',()=>hay('banera'),'banera','f','Se ha metido en la bañera vacía. Solo para saber que podía.',7],
 ['cama',()=>hay('cama'),'cama','bola','Ha dormido en tu lado. Todos los lados son tu lado.',7],
 ['cuenco',()=>S.lleno>0,'cuenco','d','Ha apartado el pienso de forma sospechosa. Hay una letra. Podría ser una «P» de «Pescado».',8],
 ['paloma',()=>true,'ventana','e','Ha mantenido una reunión tensa con la paloma. Sin acuerdo.',8],
 ['vecina',()=>S.partidas>0,null,'f','La vecina ha dejado una nota: «Sé que no se caen solas». Él la ha firmado como recibida.',10],
 ['calcetin',()=>true,null,'d','Ha encontrado un calcetín debajo de la nevera. No es tuyo. No es de nadie. Se lo queda.',9],
 ['oficio',()=>true,null,'f','Ha hecho la cuenta de lo que le debes en caricias. Prefiere cobrarlo hoy.',6],
 ['reflejo',()=>noche()>.6,'ventana','e','Se ha asustado de un gato muy guapo que había en el cristal.',8],
 ['alfombra',()=>hay('alfombra'),'alfombra','d','Ha arrugado la alfombra y la ha vuelto a estirar. Casi igual.',7],
 ['voto',()=>S.gatos?.length>0,'cama','bola','Han votado quién duerme en la cama. Ha ganado quien ya estaba dentro.',9],
 ['turnos',()=>S.gatos?.length>0,'cuenco','d','Han hecho turnos para vigilar el cuenco. Alguien se ha saltado el suyo. El cuenco lo sabe.',9],
 ['musica',()=>!!S.radio,null,'f','Ha llamado a la radio para pedir una canción. Le han colgado. Ha vuelto a llamar.',9]];
const vuelve=h=>{if(!Salas.en('estudio')||h<1.5||S.queja||!S.gato||S.guia<3||$('dlg').open)return false;const p=ESC.filter(e=>e[1]());let l=p.filter(e=>!S.escenas.includes(e[0]));if(!l.length){S.escenas=S.escenas.slice(-3);l=p.filter(e=>!S.escenas.includes(e[0]))}const[id,,mu,pose,txt,b]=elige(l);S.escenas.push(id);S.vistas=(S.vistas||0)+1;const n=b+Math.min(12,Math.floor(h/2));S.big+=n;Juego.da('ani',4,{sin:1});guarda();
 setTimeout(()=>{if(Juego.viva!=='piso'&&Juego.viva!=='cerca')return Juego.marcador();Juego.ventana(`<h2 id="dt">Mientras no estabas</h2><canvas id="mE" class="escena" width="150" height="96" role="img" aria-label="Tu gato en casa"></canvas><p class="cuento">${txt}</p><button class="px oro mid" id="mO">Recoger ${BI(n)}</button>`,()=>{Juego.marcador(n);Sonido.monedas(6);Piso.di(elige(Frases[Juego.falta()||'hola']))});Sonido.campanilla();pinta($('mE'),mu,pose);$('mO').onclick=()=>Juego.cierra()},650);return true};
// La escena se monta con los mismos dibujos del piso
const pinta=async(c,mu,pose)=>{const x=c.getContext('2d'),F=[['#e4d6c2','#c8b298'],['#2f7a5c','#14503c'],['#6a1f6a','#4a1248']][S.piso.pared-1],n=mu==='ventana'?null:mu&&cual(mu),G=S.gato;if(n)await carga('piso/m/'+n);
 Gatos.sobre(c,()=>{R(0,0,150,60,F[0]);for(let i=0;i<150;i+=10)R(i,0,1,60,F[1]+'60');R(0,58,150,3,'#ffd23f');R(0,61,150,35,['#c8803e','#4a3a6a','#3a6aa8'][S.piso.suelo-1]);for(let y=68;y<96;y+=9)R(0,y,150,1,'#00000028')});x.imageSmoothingEnabled=false;
 if(mu==='ventana'){x.fillStyle='#c8881e';x.fillRect(34,6,82,46);x.drawImage(Cielo.de(88,52),37,9,76,38);x.fillRect(74,9,2,38);x.fillRect(30,50,90,4);x.drawImage(Juego.paloma(),84,34)}
 let gx=75,gy=92;const m=n&&MEDIDAS.piso.muebles[n].m[0];if(m){const k=Math.min(.36,92/m[1],78/m[2]),a=m[1]*k,b=m[2]*k,X=pose==='d'?92:75;x.imageSmoothingEnabled=true;x.drawImage(img('piso/m/'+n),m[0],0,m[1],m[2],X-a/2,94-b,a,b);x.imageSmoothingEnabled=false;if(pose==='d')gx=Math.max(24,X-a/2-10);else if(pose==='f'&&mu!=='banera')gx=36}
 if(pose==='bola')x.drawImage(Poses.bola(G,0),gx-22,mu==='cama'?38:44);else{const f=Gatos.foto(G,pose==='caja'?'f':pose,0,pose==='f'?'feliz':'',0);if(pose==='caja')x.drawImage(f,0,0,44,33,gx-22,38,44,33);else x.drawImage(f,gx-22,gy-53)}};
return{MANIA,ficha,gusto,usa,suelo,toca,come,cuenta,fuera,paso,vuelve,descubre,ESC,pinta,pal,baila}})();
