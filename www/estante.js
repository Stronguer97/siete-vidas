/* Minijuego: tirar cosas de la estantería haciendo que cada golpe caiga justo en un ronquido de la vecina. */
window.Estante=(()=>{
const{$,S,lim,azar,elige,punto,suave,BI,guarda}=Juego,AN=130;
// Tres baldas: cuanto más alta, más tarda en caer. El color dice dónde mirar en la línea de ronquidos
const BALDA=[{c:'#ff8fa8',f:1.15},{c:'#ffd23f',f:.85},{c:'#4fe3ec',f:.55}],MARCA=16;
let w=0,h=0,z=3,al=281,suelo=0,by=[],ty=0,t=0,cosas=[],ron=[],caen=[],part=[],letra=[],vida=3,pts=0,combo=0,mejor=0,ronda=0,vel=50,fin=0,pausa=false,gato={x:20,b:1,v:'d',t:9,de:null},escoba=0,tiembla=0,luz=0,vuelta=0,hechas=0,gordo=0;
const O=(n,v,f,o={})=>({n,v,d:Gatos.sobre(Gatos.lienzo(20,22),()=>layer(f,'#0b0722',20,22)),...o});let COSA=null;
const cosasde=()=>COSA??=[
 O('taza',1,()=>{R(5,12,9,9,'#e8305a');R(5,12,9,2,'#ff8fa8');R(14,14,2,5,'#e8305a');R(7,16,4,2,'#fff')}),
 O('lata',1,()=>{R(5,9,10,12,'#58b0e8');R(5,12,10,5,'#fff');E(10,14.5,3,1.5,'#ff8a2a');R(5,9,10,1,'#dfe8ff')}),
 O('libros',1,()=>{R(3,8,4,13,'#2fb87a');R(7,6,4,15,'#a24bff');R(11,9,4,12,'#ffb040');R(4,10,2,2,'#fff');R(8,8,2,2,'#fff');R(12,11,2,2,'#fff')}),
 O('maceta',2,()=>{P([[4,14],[15,14],[13,21],[6,21]],'#c8602e');R(4,13,12,2,'#e8804a');for(const[a,b]of[[7,9],[12,8],[9,5]]){E(a,b,2.5,4,'#3a9a5a')}R(9,8,1,5,'#1f6a3a')}),
 O('reloj',2,()=>{E(10,14,6.5,6.5,'#ffd23f');E(10,14,4.6,4.6,'#fff');R(10,10,1,5,'#1a1040');R(10,14,3,1,'#1a1040');R(4,6,4,2,'#c8741e');R(12,6,4,2,'#c8741e')}),
 O('jarron',3,()=>{E(10,15,6,6,'#4f7ae8');R(8,5,5,5,'#4f7ae8');R(6,4,9,2,'#9ab8ff');R(5,14,11,2,'#fff');px(7,17,'#fff');px(10,18,'#fff');px(13,17,'#fff')}),
 O('bola',2,()=>{E(10,14,6.5,6.5,'#a8e0f8');E(8,12,2,2,'#fff');R(4,19,12,2,'#c8741e');R(9,13,3,4,'#e8305a');P([[8,13],[13,13],[10,10]],'#7a2a4a')}),
 O('copa',3,()=>{R(6,5,9,6,'#ffd23f');R(7,11,7,2,'#ffd23f');R(9,13,3,5,'#c8741e');R(6,18,9,3,'#ffd23f');R(4,6,2,4,'#ffd23f');R(15,6,2,4,'#ffd23f');R(7,6,2,4,'#fff6c0')}),
 O('cojin',1,()=>{P([[2,12],[17,11],[18,20],[3,21]],'#ff9ac0');R(6,14,8,4,'#ffc8dc');px(3,12,'#e8709a');px(16,19,'#e8709a')},{b:1}),
 O('raton',1,()=>{E(11,17,6,4,'#9a94b8');E(6,13,2.5,2.5,'#9a94b8');E(6,13,1.2,1.2,'#ffb0c0');R(4,17,2,2,'#0a0a18');R(16,15,3,1,'#e87a90');R(18,13,1,3,'#e87a90')},{b:1})];
const mide=(a,b)=>{w=a;h=b;z=w/AN;al=h/z;if(al<235){z=h/235;al=235}const k=(w/z-AN)/2;mide.x=k;ty=al-62;suelo=ty-7;const arr=lim(al*.27,58,90),paso=lim((suelo-arr)/3.35,36,56);by=[0,1,2].map(i=>Math.round(arr+paso*i))};
const llena=()=>{cosas=[];ronda++;const l=cosasde();for(let b=0;b<3;b++)for(let i=0;i<4;i++){let o;const r=Math.random();o=r<.14?elige(l.filter(q=>q.b)):r<.6?elige(l.filter(q=>!q.b&&q.v===1)):r<.88?elige(l.filter(q=>q.v===2)):elige(l.filter(q=>q.v===3));cosas.push({o,b,x:20+i*28+azar(-3,3),en:-b*.12-i*.05})}};
// Los ronquidos: cada vez más cortos y con más prisa
const sigue=()=>{const a=ron.length?ron[ron.length-1].b:t+1.4,d=Math.min(1,t/75),L=azar(1.25,1.7)*(1-d)+azar(.55,.85)*d,G=azar(.75,1.15)*(1-d*.2)+(Math.random()<.15+d*.15?.7:0);ron.push({a:a+G,b:a+G+L})};
const empieza=()=>{t=0;vida=3;pts=0;combo=0;mejor=0;ronda=0;fin=0;hechas=0;gordo=0;pausa=false;ron=[];caen=[];part=[];letra=[];escoba=luz=tiembla=0;gato={x:14,b:1,v:'d',t:9,de:null};llena();while(!ron.length||ron[ron.length-1].b<6)sigue();mandos()};
const di=(s,x,y,c='#fff',g=1)=>letra.push({s,x,y,c,t:0,g});
const tira=q=>{if(fin||pausa)return;cosas=cosas.filter(o=>o!==q);const f=BALDA[q.b].f;caen.push({o:q.o,x:q.x,y:by[q.b]-21,y0:by[q.b]-21,t:0,f,r:azar(-3,3)});gato.de=[gato.x,by[gato.b]];gato.t=0;gato.b=q.b;gato.v=q.x>65?'d':'i';gato.x=q.x+(gato.v==='d'?-19:19);if(Math.random()<.5)Sonido.salto();else Sonido.pasada();Juego.vibrar(10)};
const cae=c=>{hechas++;const x=c.x,y=suelo-4;if(c.o.b){Sonido.plof();const v=1;pts+=v;di('Blandito',x,y-14,'#ffb0d0');return}
 for(let i=0;i<9;i++)part.push({x,y,vx:azar(-42,42),vy:azar(-70,-20),t:0,d:azar(.4,.8),c:elige(['#fff','#d8e0ff','#ffd23f','#ff8fa8'])});
 const r=ron.find(r=>t>=r.a-.07&&t<=r.b+.07);if(r){const m=Math.abs(t-(r.a+r.b)/2)<(r.b-r.a)*.17;combo++;mejor=Math.max(mejor,combo);const v=c.o.v+Math.min(3,Math.floor(combo/5))+(m?1:0);pts+=v;gordo+=m?1:0;Sonido.golpe();Sonido.marimba(392*2**(Math.min(combo,14)/7),.02);Juego.vibrar(16);r.ok=1;tiembla=.12;di(m?`¡Justo! +${v}`:`+${v}`,x,y-14,m?'#ffd23f':'#8af0b8',m?1.15:1);if(combo%5===0){di(`${combo} seguidas`,65,by[0]-34,'#ffd23f',1.5);Sonido.campanilla(0)}}
 else{vida--;combo=0;tiembla=.45;luz=1.1;escoba=.9;Sonido.cristal();Sonido.escoba(0);Juego.vibrar([70,50,90]);di('¡PUM!',x,y-16,'#ff5a7a',1.6);if(vida<=0){fin=.01;Sonido.miau(1)}}mandos()};
const paso=dt=>{if(pausa)return;if(vuelta>0){vuelta-=dt;return}t+=dt;vel=46+Math.min(26,t*.35);
 while(ron[ron.length-1].b<t+5)sigue();ron=ron.filter(r=>r.b>t-1);for(const r of ron)if(!r.s&&t>=r.a&&!fin){r.s=1;Sonido.ronquido(Math.min(1.3,(r.b-r.a)*.8))}
 for(const c of caen){c.t+=dt;c.y=c.y0+(suelo-18-c.y0)*lim(c.t/c.f)**2}const l=caen.filter(c=>c.t>=c.f);caen=caen.filter(c=>c.t<c.f);l.forEach(c=>!fin&&cae(c));
 for(const p of part){p.t+=dt;p.vy+=190*dt;p.x+=p.vx*dt;p.y=Math.min(suelo,p.y+p.vy*dt)}part=part.filter(p=>p.t<p.d);for(const q of letra)q.t+=dt;letra=letra.filter(q=>q.t<.95);for(const c of cosas)c.en=Math.min(1,c.en+dt*4);
 gato.t+=dt;escoba=Math.max(0,escoba-dt);luz=Math.max(0,luz-dt);tiembla=Math.max(0,tiembla-dt);if(!cosas.length&&!caen.length&&!fin){pts+=5;di('¡Vacía! +5',65,by[1]-10,'#ffd23f',1.6);Sonido.premio(0);llena();mandos()}
 if(fin){fin+=dt;if(fin>1.5&&fin<50){fin=99;acaba()}}};
const fondo={};const dibujaFondo=()=>{const k=[w,h,S.piso.pared].join();if(fondo.k===k)return fondo.c;const W=Math.ceil(w/z),H=Math.ceil(al),o=Gatos.lienzo(W,H),X=Math.round(mide.x);Gatos.sobre(o,()=>{const[a,b,c]=[['#d8c8b8','#e8dccc','#c0a890'],['#2f7a5c','#6ac09a','#14503c'],['#6a1f6a','#8a3a8a','#4a1248']][S.piso.pared-1]||[];R(0,0,W,H,a);if(S.piso.pared===2)for(let y=6;y<suelo-20;y+=22)for(let x=(y/22|0)%2*9+2;x<W;x+=18){E(x+3,y+6,2.5,5,b);px(x+3,y,'#ffd23f')}else for(let x=0;x<W;x+=8)R(x,0,3,suelo,b);
  R(0,suelo-16,W,16,c);R(0,suelo-17,W,1,'#ffd23f');R(0,suelo,W,3,'#c87a3a');R(0,suelo+3,W,4,'#7a3a1a');for(let x=5;x<W;x+=17)R(x,suelo,1,3,'#8a4a1e');
  // la estantería
  const x0=X+4,x1=X+AN-4,y0=by[0]-34;R(x0-3,y0,x1-x0+6,by[2]-y0+14,'#4a1c18');for(let y=y0+3;y<by[2]+10;y+=5)R(x0,y,x1-x0,1,'#5c2620');R(x0-4,y0-4,x1-x0+8,5,'#8a3a28');R(x0-4,y0-4,x1-x0+8,1,'#c06040');for(const x of[x0-4,x1])R(x,y0,4,suelo-y0,'#7a3020'),R(x,y0,1,suelo-y0,'#b05038');by.forEach((y,i)=>{R(x0-4,y,x1-x0+8,5,'#8a3a28');R(x0-4,y,x1-x0+8,1,'#c06040');R(x0-4,y+4,x1-x0+8,1,'#3a1410');R(X+58,y+1,14,3,BALDA[i].c)});
  // el piso de abajo
  R(0,ty,W,H-ty,'#1c1650');for(let x=3;x<W;x+=9)for(let y=ty+18;y<H-10;y+=9)px(x+(y%2)*4,y,'#2c2470');R(0,H-9,W,9,'#3a2458');R(0,H-9,W,1,'#5a3a80');
  // la cama: solo se ve el bulto
  const cx=X+66,cy=H-12;R(cx-38,cy-22,5,24,'#7a4a8a');R(cx+36,cy-12,4,14,'#7a4a8a');R(cx-34,cy-6,72,8,'#e8e0ff');E(cx-24,cy-9,9,4,'#fff');P([[cx-20,cy-4],[cx-14,cy-15],[cx+6,cy-13],[cx+24,cy-10],[cx+37,cy-5],[cx+37,cy+2],[cx-20,cy+2]],'#e8709a');for(let i=0;i<6;i++)R(cx-13+i*9,cy-9+(i%2)*3,3,3,'#ffc0d8');for(let i=0;i<3;i++){E(cx-23+i*4,cy-14+(i%2),2,2.5,'#ffb040');px(cx-23+i*4,cy-14,'#fff')}R(cx+46,cy-12,12,14,'#5a3470');R(cx+50,cy-17,2,5,'#ffd23f')});fondo.k=k;fondo.c=o;return o};
const TX=(c,s,x,y,k,col)=>{c.font=`${Math.round(k)}px "Jersey 10"`;c.textAlign='center';c.lineWidth=Math.max(3,k*.2);c.lineJoin='miter';c.strokeStyle='#0b0722';c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)};
const pinta=c=>{c.imageSmoothingEnabled=false;const X=mide.x,mv=tiembla>0&&!suave.matches?Math.round(azar(-1.5,1.5))*z:0;c.save();c.translate(mv,0);c.drawImage(dibujaFondo(),0,0,Math.ceil(w/z)*z,Math.ceil(al)*z);const D=(o,x,y,a,b)=>c.drawImage(o,Math.round((X+x))*z,Math.round(y)*z,a*z,b*z),r=(x,y,a,b,k)=>{c.fillStyle=k;c.fillRect(Math.round(X+x)*z,Math.round(y)*z,a*z,b*z)};
 if(luz>0){c.fillStyle=`rgba(255,220,120,${.35*Math.min(1,luz*2)})`;c.fillRect(0,ty*z,w,h)}
 for(const q of cosas)if(q.en>0)D(q.o.d,q.x-10,by[q.b]-21-(1-q.en)*10,20,22);
 // el gato salta de balda en balda y da un manotazo
 const k=lim(gato.t/.16),gx=gato.de?gato.de[0]+X*0+(gato.x-gato.de[0])*k:gato.x,gy=gato.de?gato.de[1]+(by[gato.b]-gato.de[1])*k-Math.sin(k*3.14)*8:by[gato.b],e=.72,f=Gatos.foto(S.gato,gato.t<.4?gato.v:'f',gato.t<.25?1:0,fin?'cerrados':gato.t>.4&&gato.t<1&&combo?'feliz':'',Math.sin(t*3),pinta.l??=Gatos.lienzo(44,54));D(f,gx-22*e,gy-53*e,44*e,54*e);
 if(gato.t<.22){const s=gato.v==='d'?1:-1;for(let i=0;i<3;i++)r(gx+s*(9+i*2),gy-18+i*4,5,1,'#fff')}
 for(const q of caen){c.save();c.translate((X+q.x)*z,(q.y+11)*z);c.rotate(q.r*q.t);c.drawImage(q.o.d,-10*z,-11*z,20*z,22*z);c.restore()}
 for(const p of part)r(p.x,p.y-1,2,2,p.c);
 // línea de ronquidos
 const y=ty+3,x0=-X;r(x0,y,w/z+1,15,'#0b0722');for(const q of ron){const a=MARCA+(q.a-t)*vel,b=MARCA+(q.b-t)*vel;if(a>AN+X||b<x0)continue;const viva=t>=q.a&&t<=q.b,co=q.ok?'#2fb87a':viva?'#a898f8':'#6a58c0';r(a,y+2,b-a,11,co);r(a,y+2,b-a,2,q.ok?'#8af0b8':'#c8b8ff');const mm=(a+b)/2,mw=(b-a)*.34;r(mm-mw/2,y+11,mw,2,'#ffd23f');c.save();c.beginPath();c.rect((X+a)*z,y*z,(b-a)*z,15*z);c.clip();for(let i=0;i*9+3<b-a-3;i++){const u=a+4+i*9,s=viva?Math.round(Math.sin(t*12+i)):0;r(u,y+5+s,4,1,'#fff');r(u+2,y+6+s,1,1,'#fff');r(u+1,y+7+s,1,1,'#fff');r(u,y+8+s,4,1,'#fff')}c.restore()}
 r(MARCA-1,y-2,2,19,'#fff');BALDA.forEach((b,i)=>{const u=MARCA+b.f*vel,on=ron.some(q=>t+b.f>=q.a&&t+b.f<=q.b);r(u-1,y,2,15,b.c);r(u-3,y-4,6,4,on?'#fff':b.c);if(on)r(u-2,y-3,4,2,b.c)});for(const q of caen){const u=MARCA+(q.f-q.t)*vel;r(u-2,y+5,4,4,'#fff')}
 // zetas y escoba
 const cx=66,cy=al-12,vivo=ron.some(q=>t>=q.a&&t<=q.b)&&luz<=0;if(vivo)for(let i=0;i<3;i++){const s=((t*.9+i/3)%1);c.globalAlpha=1-s;TX(c,'Z',(X+cx-14+s*14+i*3)*z,(cy-16-s*16)*z,(8+s*6)*z*.9,'#fff');c.globalAlpha=1}
 if(escoba>0){const p=Math.abs(Math.sin(escoba*13)),yy=ty+18-p*8;r(100,yy,3,al-yy-8,'#c8883a');r(96,yy-1,11,5,'#ffd23f');r(96,yy+4,11,2,'#e8305a')}
 for(const q of letra){const s=q.t/.95;c.globalAlpha=lim((1-s)*2.5);TX(c,q.s,lim((X+q.x)*z,60,w-60),(q.y-s*14)*z,q.g*28*Math.min(1,.5+q.t*6),q.c);c.globalAlpha=1}
 c.restore();if(t<5&&!S.partidas&&!fin){c.globalAlpha=lim(5-t);TX(c,'Toca cuando el color de la balda',w/2,(by[2]+20)*z,25,'#fff');TX(c,'esté dentro del ronquido',w/2,(by[2]+20)*z+26,25,'#fff');c.globalAlpha=1}};
const mandos=()=>{$('eVid').className='';$('eVid').setAttribute('aria-label','Paciencia de la vecina');$('eVid').innerHTML=[0,1,2].map(i=>`<i class="${i<vida?'s':''}"></i>`).join('');$('ePts').textContent=`${pts} ${pts===1?'punto':'puntos'}`};
const acaba=()=>{const hoy=Juego.hoy();if(S.est?.d!==hoy)S.est={d:hoy,n:0};S.est.n++;const media=S.est.n>6,glo=Humor.gloria(),n=Math.max(1,Math.min(60,Math.round(pts*.55*(media?.5:1)*(glo?1.25:1)))),rec=pts>(S.marca||0);S.partidas++;if(rec)S.marca=pts;Humor.partida();window.Alma?.cuenta?.('estante',{pts,mejor,hechas});window.Capricho?.pasa('tira',hechas);window.Capricho?.pasa('racha',1,mejor);Juego.da('ani',10,{sin:1});S.big+=n;guarda();Sonido.monedas(Math.min(10,3+n/8),.3);if(rec&&S.partidas>1)Sonido.premio(1,.4);
 const cansado=S.nec.ene<14;Juego.ventana(`<h2 id="dt">${rec&&S.partidas>1?'¡Récord!':elige(['Ha subido la vecina','Escobazo final','Se acabó la siesta'])}</h2><p class="gana">+${BI(n)}</p><ul class="cuen"><li>Puntos<b>${pts}</b></li><li>Cosas tiradas<b>${hechas}</b></li><li>Mejor racha<b>${mejor}</b></li><li>Tu récord<b>${S.marca}</b></li></ul><p>${glo?'Estaba en la gloria: un cuarto más de bigotes. ':''}${media?'La vecina ya sospecha: desde la séptima partida del día se gana la mitad.':elige(['Las pruebas se han barrido solas.','Tú ya lo recogerás. Eres el servicio.','La vecina ha dejado una nota. Es larga.','Nadie ha visto nada. Hay testigos.'])}</p><button class="px oro mid" id="eO"${cansado?' disabled':''}>${cansado?'Está agotado':'Otra vez'}</button><button class="px" data-x>Volver al piso</button>`,()=>{if(!otra){Juego.marcador(n);Juego.pasa('piso')}});let otra=0;$('eO').onclick=()=>{otra=1;Juego.cierra();Juego.marcador();empieza()}};
const jugar=()=>{if(S.nec.ene<14){Sonido.no();return Piso.di('Estoy agotado. Primero, una siesta.')}Juego.pasa('estante')};
const ofrece=()=>{if(S.queja){Sonido.no();return Piso.di(elige(Frases.enfado))}if(S.partidas)return jugar();Juego.ventana(`<h2 id="dt">La estantería</h2><p>A tu gato le sobran cosas en la estantería. Abajo duerme la vecina, y ronca.</p><p>Toca una cosa para tirarla. Si cae mientras la vecina ronca, no se entera. Las baldas altas tardan más en caer: fíjate en su color. A la tercera que la despierte, sube.</p><p>Los cojines y los peluches no hacen ruido.</p><button class="px oro mid" id="eJ">Empezar</button>`);$('eJ').onclick=()=>{Sonido.toque();Juego.cierra();jugar()}};
const parar=()=>{if(fin||pausa)return;pausa=true;Juego.ventana(`<h2 id="dt">En pausa</h2><p>La vecina sigue durmiendo. De momento.</p><button class="px oro mid" id="eS">Seguir</button><button class="px" id="eF">Dejarlo ya</button>`,()=>{if(pausa){pausa=false;vuelta=.6}});$('eS').onclick=()=>Juego.cierra();$('eF').onclick=()=>{pausa=false;fin=99;Juego.cierra();if(pts)acaba();else Juego.pasa('piso')}};
Juego.lienzo.addEventListener('pointerdown',e=>{if(Juego.viva!=='estante')return;const[a,b]=punto(e),x=a/z-mide.x,y=b/z;let me=null,d=17;for(const q of cosas){if(q.en<.5)continue;const k=Math.hypot(x-q.x,(y-(by[q.b]-11))*.8);if(k<d){d=k;me=q}}if(me)tira(me)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Juego.viva==='estante')parar()});
$('mini').innerHTML=`<button class="px chico" id="ePau" aria-label="Pausa">${Juego.ico('M2 2h3v8H2zM7 2h3v8H7z')}</button><div class="caja" id="ePts"></div><div id="eVid" aria-label="Paciencia de la vecina"></div>`;$('ePau').onclick=()=>{Sonido.toque();Juego.viva==='latas'?Latas.pausa():Juego.viva==='luz'?Luz.pausa():Juego.viva==='sueno'?Suenos.pausa():parar()};
Juego.E.estante={paso,pinta,mide,entra(){empieza();Musica.en('estante')},sale(){Musica.en('casa')}};
return{ofrece,pausa:parar,jugar,_est:()=>({t,ron,cosas,caen,vida,pts,fin,combo}),_tira:tira,BALDA}})();
