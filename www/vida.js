/* Lo que necesita el gato, su cariño y lo que pasa cuando usa algo o lo tocas tú. */
{
const{S,$,lim,azar,elige,guarda}=Juego;
const NEC=Juego.NEC=[['ham','Tripa','#ffa04a'],['ene','Energía','#ffd23f'],['hig','Higiene','#4fe3ec'],['ani','Ánimo','#ff7ab8']];
// Por hora: con el juego abierto y con el juego cerrado. Cerrado baja poco y nunca del todo; dormir, duerme
const VIVO={ham:52,ene:26,hig:22,ani:38},LEJOS={ham:3.4,ene:-14,hig:1.8,ani:2.6},TOPE=18;
const NIVEL=['Se conocen de vista','Te tolera','Te saluda','Le caes bien','Te sigue por casa','Te guarda sitio','Duerme a tus pies','Te presta la caja','Uña y carne','Te considera gato'];
const nivel=Juego.nivel=(c=S.cari)=>Math.min(10,1+Math.floor(Math.sqrt(c/14)));Juego.NIVEL=NIVEL;Juego.corte=n=>14*(n-1)**2;
let ac=0,cuenta=0;
Juego.nec=dt=>{ac+=dt;cuenta+=dt;if(ac<2)return;for(const k in VIVO)S.nec[k]=Math.max(Math.min(6,S.nec[k]),S.nec[k]-VIVO[k]/3600*ac);ac=0;S.t=Date.now();Juego.barras();if(cuenta>12){cuenta=0;guarda()}};
// Al volver: cuántas horas han pasado y si está enfurruñado
Juego.vuelta=()=>{const h=lim((Date.now()-S.t)/36e5,0,24*60);S.t=Date.now();if(h>.02)for(const k in LEJOS){const a=S.nec[k],b=a-LEJOS[k]*h;S.nec[k]=LEJOS[k]>0?Math.max(Math.min(a,TOPE),b):Math.min(100,b)}
 if(S.gato&&!S.queja&&h>14){const mal=NEC.map(n=>n[0]).filter(k=>S.nec[k]<28);if(mal.length>1||h>30&&mal.length)reclama(mal.length?mal:['ani'],h)}guarda();return h};
const reclama=(pide,h)=>{S.quejas++;S.queja={pide:pide.slice(0,3),h:Math.round(h),n:S.quejas}};Juego.reclama=reclama;
// Sube una necesidad: da cariño y algún bigote según lo que hiciera falta
Juego.da=(k,n,o={})=>{const a=S.nec[k],n0=nivel();S.nec[k]=lim(a+n,4,100);const s=S.nec[k]-a;if(s>0){S.cari+=s/11;S.sobra=(S.sobra||0)+s/11;if(S.sobra>=1&&!o.sin){const b=Math.floor(S.sobra);S.sobra-=b;Juego.gana(b)}}
 if(S.queja&&n>0&&S.queja.pide.includes(k)&&(S.nec[k]>45||s>14)){S.queja.pide=S.queja.pide.filter(x=>x!==k);if(!S.queja.pide.length){S.queja=null;setTimeout(()=>{Sonido.premio(0);Juego.gana(10);Juego.dice('Reclamación archivada. Que no se repita.');Piso.g.feliz=2},500)}}
 const n1=nivel();if(n1>n0)setTimeout(()=>{const p=n1*12;Juego.gana(p);Sonido.premio(1,.2);Juego.aviso(`Cariño ${n1}: ${NIVEL[n1-1].toLowerCase()}. +${p} bigotes`,3600)},900);guarda();Juego.barras();return s};
Juego.barras=()=>{const e=$('barras');if(e.hidden)return;for(const[k]of NEC){const i=e.querySelector(`[data-n=${k}]`);i.style.width=S.nec[k]+'%';i.parentNode.classList.toggle('poco',S.nec[k]<28)}const n=nivel(),a=Juego.corte(n),b=Juego.corte(n+1);$('nivT').textContent=`Cariño ${n}: ${NIVEL[n-1].toLowerCase()}`;$('nivB').style.width=(n>9?100:(S.cari-a)/(b-a)*100)+'%';$('humT').textContent=`Ahora mismo: ${Humor.n.n.toLowerCase()}. ${Humor.n.d||'No pide nada.'}`;{const e=window.Estilos?.nombre();$('estT').textContent=e?`Tu piso: ${e.toLowerCase()}`:'';$('estT').hidden=!e}window.Alma?.ficha?.($('mans'))};
// A oscuras se duerme el doble de rápido
Juego.aOscuras=()=>(Juego.noche()>.6||S.persiana>=1)&&!S.piso.m.some(m=>!m.emb&&m.on&&m.n.startsWith('lampara'));Juego.sueno=()=>Juego.aOscuras()?6:2.8;
Juego.dice=t=>Juego.viva==='cerca'?Cerca.di(t):Piso.di(t);
// Lo que más falta le hace ahora
Juego.falta=()=>{const l=NEC.map(n=>n[0]).filter(k=>S.nec[k]<38).sort((a,b)=>S.nec[a]-S.nec[b]);return l[0]||''};

/* ---------- Usar muebles ---------- */
const g=Piso.g;let hablado=0,tic=0;
const habla=(k,p=.35)=>{if(Piso.t-hablado<14||Math.random()>p||Juego.viva!=='piso')return;hablado=Piso.t;Piso.di(elige(Frases[k]))};
const rasca=(m,g)=>{Sonido.aranazo();m.tiembla=.25;g.aplasta=.1;Piso.suelta('mota',g.x+(g.v==='d'?.4:-.4),.8,g.z,2,{c:'#d8b078',g:3})};
window.Usos={
 empieza(h,m,g){tic=0;g.anda=0;if(g.llevado){g.llevado=0;window.Capricho?.pasa('lleva',1,m?.n)}window.Alma?.usa?.(h,m);
  if(window.Enseres?.USA[h])Enseres.USA[h].empieza?.(m,g);
  else if(h==='duerme'){Sonido.ronroneo(2.5);habla('cama',.2)}
  else if(h==='sofa'){habla('sofa');if(!Piso.familia('rascador').length&&Math.random()<.5)setTimeout(()=>g.haz==='usa'&&rasca(m,g),900)}
  else if(h==='caja'){m.bota=.5;Sonido.carton();habla('caja',.4);Juego.da('ani',2,{sin:1})}
  else if(h==='tele'){if(!m.on){m.on=1;m.bota=.3;Sonido.estatica()}habla('tele')}
  else if(h==='peces'){m.on=1;habla('peces')}
  else if(h==='arcade'){m.on=1;Sonido.clic();habla('arcade')}
  else if(h==='lava'){m.on=1;habla('lava')}
  else if(h==='alto'){habla('alto');Juego.da('ani',1.5,{sin:1})}
  else if(h==='ventana')habla('ventana',.3);
  else if(h==='encima')habla('alto',.15);
  else if(h==='tejados'){if(Math.random()<.45)Piso.di(elige(['Aquel tejado, aquel y aquel. Todos míos.','Desde aquí se ve a la vecina. No saluda.','Un día saltaré. Hoy no. Hoy hay cena.','La ciudad entera, y ni un cuenco a la vista.']))}
  else if(h==='palomar'){Sonido.paloma();if(Math.random()<.6)Piso.di(elige(['Ocupo su tejado. Que ocupe ella otro.','Está debajo. Lo noto. Respira.','Reunión de vecinos. Me la presido yo.']))}
  else if(h==='vitrina'){if(Math.random()<.6)Piso.di(elige(['Todo esto es basura. Mi basura.','Falta algo. Siempre falta algo.','Que nadie toque el botón.']))}
  else if(h==='olisquea')setTimeout(()=>Juego.viva==='piso'&&Math.random()<.5&&Piso.di('Ni lo pienses.'),700)},
 sigue(h,m,g,dt){tic+=dt;const cada=s=>tic>s&&(tic=0,true);
  if(window.Enseres?.USA[h])Enseres.USA[h].sigue?.(m,g,dt,cada);
  else if(h==='duerme'){S.nec.ene=Math.min(100,S.nec.ene+dt*Juego.sueno()*.6);if(g.hondo){if(S.nec.ene<95)g.t=Math.min(g.t,g.dura-1);else{g.hondo=0;S.nec.ham=Math.max(8,S.nec.ham-6);window.Capricho?.pasa('siesta');Humor.acierta('siesta')}}if(cada(1.5))Piso.suelta('z',g.x+.3,g.y+.7,g.z,1,{v:.6})}
  else if(h==='rasca'){if(cada(.55))rasca(m,g);if(g.t>g.dura-.1){Juego.da('ani',1.5,{sin:1});habla('rasca',.4)}}
  else if(h==='lampara'){if(cada(.7)){m.tiembla=.2;g.aplasta=.08;Sonido.tic()}if(g.t>g.dura-.06&&!g.dado){g.dado=1;m.on=!m.on;Sonido[m.on?'encender':'clic']();habla('lampara',.6)}}
  else if(h==='cactus'){if(g.t>1&&!g.dado){g.dado=1;m.tiembla=.4;Sonido.miau(1);Piso.suelta('chispas',g.x,.9,g.z,4,{c:'#fff'});Piso.di(elige(Frases.cactus));g.t=9;const q=Piso.libre(g.x-1.2,g.z+.4);if(q)Piso.brinca(q[0],0,q[1])}}
  else if(h==='planta'){if(cada(.8)){m.tiembla=.25;Sonido.bocado();g.aplasta=.06;Piso.suelta('mota',g.x+(g.v==='d'?.4:-.4),.7,g.z,3,{c:m.n==='planta3'?'#ffb0d0':'#4fb84f',g:2})}if(g.t>g.dura-.1)habla('planta',.5)}
  else if(h==='hierba'){S.nec.ani=Math.min(100,S.nec.ani+dt*.25);if(cada(1.1)){m.tiembla=.2;g.aplasta=.07;Piso.suelta(Math.random()<.5?'corazon':'mota',g.x,.9,g.z,2,{c:elige(['#c89aff','#7ad86a','#ff9ac8'])})}if(g.t>1&&!g.dado){g.dado=1;Sonido.ronroneo(2);Piso.di(elige(['Veo la música. Es verde.','Tengo cinco patas. Seis. Las estoy contando.','La lámpara me ha dado la razón.','Todo está muy lejos y es muy blandito.']))}}
  else if(h==='bolas'){if(cada(.9)){m.tiembla=.3;g.aplasta=.08;Sonido.campanilla();Piso.suelta('chispas',g.x+(g.v==='d'?.4:-.4),1,g.z,2,{c:'#ffd23f'})}if(g.t>g.dura-.06&&!g.dado){g.dado=1;Sonido.golpe();Piso.di(elige(['Se ha caído sola. Todas se caen solas.','Una bola menos. Quedan dieciséis.','No la he tocado. La he saludado.']))}}
  else if(h==='taza'){if(cada(1.4)){m.tiembla=.2;Sonido.cristal();g.aplasta=.06}if(g.t>g.dura-.1)habla('taza',.6)}
  else if(h==='arcade'){if(cada(.5+Math.random()*.5)){Sonido.marimba(elige([392,440,523,659,784]));g.aplasta=.06}}
  else if(['tele','peces','lava'].includes(h))S.nec.ani=Math.min(100,S.nec.ani+dt*.03);
  if(g.t<.1)g.dado=0},
 acaba(h,m,g){g.dado=0;g.anda=0;window.Enseres?.USA[h]?.acaba?.(m,g);if(h==='duerme'){g.aplasta=-.12;Sonido.miau()}},
 // Lo llamas: viene si le apetece
 llama(x,z){if(!S.queja&&g.haz!=='salta'&&window.Alma?.suelo?.(x,z))return;if(S.queja){g.v='e';if(!g.sobre&&g.haz==='anda')Piso.quieto(3);return Piso.di(elige(Frases.enfado))}
  if(g.haz==='salta')return;const p=(g.pose==='bola'?.35:.82)*(S.nec.ham<20?.7:1)+nivel()*.02+Caracter.viene();if(Math.random()>p){if(g.pose!=='bola')g.v='f';return Piso.di(elige(Frases.noViene))}
  window.Capricho?.pasa('llama');Piso.ocupa();if(Math.random()<.3)Sonido.miau();g.prisa=1.9;Piso.ve(x,z,()=>{Piso.quieto(3);g.v='f'})},
 tocaGato(){if(window.Acogida?.toca(S))return;Sonido.miau();Juego.vibrar(12);g.feliz=1;Juego.pasa('cerca')},
 mueble(m){const T=Catalogo.TODO[m.n],n=m.n;if(m.emb)return window.Decorar?.desembala?Decorar.desembala(m):Inicio.caja(m);
  m.bota=.4;window.Alma?.toca?.(n,m);window.Capricho?.pasa('toca',1,n);
  if(window.Enseres?.TOCA[n])return Enseres.TOCA[n](m);
  if(T.luz&&!T.enc||n==='ocio3'||n==='ocio6'){m.on=!m.on;Sonido[m.on?'encender':'clic']();guarda();return}
  if(n==='ocio1'){m.canal=((m.canal||0)+1)%5;m.on=m.canal>0?1:0;Sonido.estatica();window.Capricho?.pasa('tele',1,m.canal);if(m.on)Piso.di(['','Canal 1: peces.','Canal 2: una mosca. En directo.','Canal 3: la despensa de otro.','Canal 4: tú, mirando la tele.'][m.canal]);if(m.on&&g.haz!=='usa'&&g.pose===''&&!S.queja&&Math.random()<.7)Piso.usa(m);guarda();return}
  if(n==='ocio2'){m.on=!m.on;Sonido[m.on?'campanilla':'clic']();guarda();return}
  if(n==='cuenco'){if(S.lleno>30){Sonido.tic();return Piso.di('Ya hay. Por una vez.')}S.lleno=80;window.Capricho?.pasa('cuenco');Sonido.bocado();Sonido.plof(0,.1);guarda();if(S.nec.ham<72&&!S.queja){g.prisa=2.2;Piso.come(m)}return}
  if(n==='vitrina')return Regalos.abre();
  if(n==='banera'){Sonido.chof();return Juego.pasa('cerca',{modo:'bana'})}
  if(n==='caja'){Sonido.carton();if(g.pose==='caja')return Piso.di(elige(Frases.caja));if(!S.queja&&Math.random()<.8)Piso.usa(m);return}
  if(n.startsWith('rascador')){Sonido.aranazo();if(!S.queja&&Math.random()<.6)Piso.usa(m);return}
  if(n==='planta1'){Sonido.no();Juego.vibrar([10,20,10]);return Juego.aviso('Pincha. Era de esperar.')}
  if(n==='hierba'){Sonido.plof();if(!S.queja)Piso.usa(m);return}
  if(n==='mesa2')Sonido.cristal();else Sonido.plof();
  if((n.startsWith('cama')||n.startsWith('sofa'))&&!S.queja&&g.pose!=='bola'&&Math.random()<.55)Piso.usa(m)},
 fijo(f){window.Capricho?.pasa('fijo',1,f);if(window.Alma?.toca?.(f)||window.Salas?.toca(f))return;
  if(f==='radio'){const l=['','siesta','luna','vals','rumba'],i=(l.indexOf(S.radio)+1)%l.length;S.radio=l[i];Sonido.clic();Juego.suena();window.Capricho?.pasa('radio',1,S.radio);Juego.aviso(['Radio apagada','Radio Siesta','Radio Luna','Radio Vals','Radio Rumba'][i],1600);guarda();if(i)habla('radio',.4)}
  else if(f==='grifo'){if(Piso.grifo>0){Piso.abreGrifo(0);Sonido.clic()}else{Piso.abreGrifo(4);Sonido.grifo(3.6);if(!S.queja&&Math.random()<.7)Piso.sube('fregadero',()=>{g.pose='';g.ojos='';g.dura=4;g.uso={hace:'grifo'};Piso.di(elige(Frases.grifo))})}}
  else if(f==='olla'){Sonido.golpe();window.Cocina&&S.guia>=3&&!Juego.enRed?Cocina.abre():habla('olla',1)}
  else if(f==='nevera'){Sonido.golpe();hablado=-99;habla('nevera',1);if(!S.queja&&g.haz!=='salta'&&Math.random()<.5&&S.nec.ham<80)Piso.ve(1,1.4,()=>{Piso.quieto(3);g.v='i'})}
  else if(f==='ventana'){S.persiana=S.persiana<.3?.55:S.persiana<.8?1:0;Sonido.persiana();if(S.persiana>=1)window.Capricho?.pasa('persiana');guarda()}
  else if(f==='cuadro'){Sonido.tic();hablado=-99;habla('cuadro',1)}
  else if(f==='estante'){Sonido.toque();window.Estante?Estante.ofrece():Piso.di('Ahí hay muchas cosas. Demasiado quietas.')}
  else if(f==='felpudo'){if(!Salas.en('estudio'))return Salas.ir('estudio');if(window.Visitas?.felpudo())return;Sonido.campanilla();if(window.Amigos&&S.guia>=3)return Amigos.abre();hablado=-99;habla('felpudo',1)}}};
// De vez en cuando dice lo que le falta
let prox=9;Juego.charla=dt=>{if(!S.gato||g.fuera||g.cogido||Piso.modo.panel)return;if((prox-=dt)>0)return;prox=azar(24,46);if($('dlg').open||g.pose==='bola')return;if(S.queja)return Piso.di(elige(Frases.enfado));const k=Juego.falta();if(!k){const co=Caracter.frase()||window.Estaciones?.frase()||Math.random()<.5&&Dichos.saca();if(co)return Piso.di(co)}const hu=Humor.frase();if(hu&&(!k||Math.random()<.5)){Piso.di(hu);if(Math.random()<.4)Sonido.miau()}else if(k){Piso.di(elige(Frases[k]));if(Math.random()<.5)Sonido.miau()}else if(Math.random()<.5){const c=Math.random()<.6&&window.Capricho?.pide();Piso.di(c||elige(Frases.bien))}};
}
