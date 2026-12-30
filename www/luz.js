/* Minijuego: el dedo lleva un punto de luz y el gato va detrás. Hay que pasearlo por encima de las polillas
   sin que pille la luz, y sin que pise un charco ni el aspirador, salvo que pase por el aire. */
window.Luz=(()=>{
const{$,S,lim,azar,elige,punto,suave,BI,guarda}=Juego,AN=120,E_=.6;
let w=0,h=0,z=3,al=260,y0=40,y1=240,X=0,t=0,vida=3,pts=0,fin=0,pausa=false,vuelta=0,inv=0,tiembla=0,pol=[],cha=[],rob=null,letra=[],part=[],racha=0,rt=0,mejor=0,espera=true,caza=0,proxP=0,proxC=0,saltos=0;
let g={},luz={},meta=[60,120];
const mide=(a,b)=>{w=a;h=b;z=w/AN;al=h/z;if(al<190){z=h/190;al=190}X=(w/z-AN)/2;y0=Math.ceil(76/z)+34;y1=Math.round(al-Math.max(10,al*.05))};
const empieza=()=>{t=0;vida=3;pts=0;fin=0;pausa=false;vuelta=0;inv=0;tiembla=0;pol=[];cha=[];rob=null;letra=[];part=[];racha=rt=mejor=caza=saltos=0;espera=true;proxP=.4;proxC=9;const m=(y0+y1)/2;g={x:30,y:m+20,vx:0,vy:0,v:'d',a:0,alza:0,s:0,cd:1.5,pre:0};luz={x:88,y:m-14,on:1};meta=[88,m-14];mandos()};
const di=(s,x,y,c='#fff',k=1)=>letra.push({s,x,y,c,t:0,k});
const chispa=(x,y,n,c)=>{for(let i=0;i<n;i++)part.push({x,y,vx:azar(-45,45),vy:azar(-60,10),t:0,d:azar(.35,.7),c:elige(c)})};
const lejos=(d,f)=>{for(let i=0;i<14;i++){const x=azar(12,AN-12),y=azar(y0+8,y1-8);if(Math.hypot(x-g.x,y-g.y)>d&&(!f||f(x,y)))return[x,y]}return null};
const porque={};const pierde=(s,c,son)=>{porque[s]=(porque[s]||0)+1;vida--;inv=1.7;tiembla=.35;racha=0;g.s=g.pre=0;g.cd=1.4;Juego.vibrar([60,40,80]);son();di(s,g.x,g.y-34,c,1.4);if(vida<=0){fin=.01;Sonido.miau(1)}mandos()};
const paso=dt=>{if(pausa)return;if(vuelta>0){vuelta-=dt;return}
 // no empieza hasta que tocas
 if(espera){paso.q=(paso.q||0)+dt;return}
 for(const p of part){p.t+=dt;p.vy+=120*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}part=part.filter(p=>p.t<p.d);for(const q of letra)q.t+=dt;letra=letra.filter(q=>q.t<.95);if(fin){fin+=dt;if(fin>1.4&&fin<50){fin=99;acaba()}return}
 t+=dt;inv=Math.max(0,inv-dt);tiembla=Math.max(0,tiembla-dt);if(rt>0&&(rt-=dt)<=0)racha=0;const D=Math.min(1,t/75);
 // la luz corre hacia el dedo, pero no se teletransporta
 {const a=meta[0]-luz.x,b=meta[1]-luz.y,d=Math.hypot(a,b),m=Math.min(d,250*dt);if(d>.1){luz.x+=a/d*m;luz.y+=b/d*m}luz.v=m/dt;luz.on=inv>.9?0:1}
 // el gato: carrerilla, culo en pompa y salto
 const dx=luz.x-g.x,dy=luz.y-g.y,d=Math.hypot(dx,dy)||1,vm=46+D*40;g.cd-=dt;
 if(g.s>0){g.s-=dt;g.alza=Math.sin(Math.max(0,g.s)/.46*Math.PI)*13;if(g.s<=0){g.alza=0;g.vx*=.35;g.vy*=.35;g.cd=azar(1.5,2.4)-D*.5;Sonido.plof()}}
 else if(g.pre>0){g.pre-=dt;g.vx*=1-Math.min(1,dt*9);g.vy*=1-Math.min(1,dt*9);if(g.pre<=0){const q=Math.min(d+16,58)/.46;g.vx=dx/d*q;g.vy=dy/d*q;g.s=.46;g.pol=0;Sonido.pasada();Juego.vibrar(8)}}
 else if(!luz.on){g.vx*=1-Math.min(1,dt*5);g.vy*=1-Math.min(1,dt*5)}
 else{const k=Math.min(1,dt*(2.3+D*.9));g.vx+=(dx/d*vm-g.vx)*k;g.vy+=(dy/d*vm-g.vy)*k;if(g.cd<=0&&d<44&&d>15)g.pre=.38}
 g.x=lim(g.x+g.vx*dt,9,AN-9);g.y=lim(g.y+g.vy*dt,y0+4,y1);const v=Math.hypot(g.vx,g.vy);if(v>7){g.v=Math.abs(g.vx)>Math.abs(g.vy)*.8?(g.vx>0?'d':'i'):g.vy>0?'f':'e';const a=g.a;g.a+=dt*v*.16;if(!g.s&&Math.floor(g.a/2)!==Math.floor(a/2))Sonido.paso(0,Math.floor(g.a)%4)}
 // las polillas
 proxP-=dt;if(proxP<=0&&pol.length<3+Math.floor(D*2)){const q=lejos(26);if(q)pol.push({x:q[0],y:q[1],a:azar(0,6),t:0,d:azar(9,13),oro:t>6&&Math.random()<.09});proxP=azar(.5,1.2)}
 for(const p of pol){p.t+=dt;p.a+=azar(-3,3)*dt;p.x=lim(p.x+Math.cos(p.a)*9*dt,10,AN-10);p.y=lim(p.y+Math.sin(p.a)*7*dt,y0+6,y1-4);if(p.x<=10||p.x>=AN-10||p.y<=y0+6||p.y>=y1-4)p.a+=2.2;
  if(p.t>.35&&Math.hypot(p.x-g.x,(p.y-g.y)*1.1)<(g.s>0?14:11.5)){p.ya=1;racha++;rt=2.8;mejor=Math.max(mejor,racha);caza++;const n=(p.oro?4:1)*Math.min(5,1+Math.floor((racha-1)/2));pts+=n;di(`+${n}`,p.x,p.y-22,p.oro?'#ffd23f':racha>2?'#8af0b8':'#fff',1+Math.min(.5,racha*.07));Sonido.marimba(330*2**(Math.min(racha,12)/8));if(p.oro)Sonido.campanilla();Juego.vibrar(9);chispa(p.x,p.y-8,6,p.oro?['#ffd23f','#fff']:['#e8dcc0','#fff']);window.Capricho?.pasa('polilla');window.Capricho?.pasa('enjambre',1,racha);mandos()}}
 pol=pol.filter(p=>!p.ya&&p.t<p.d);
 // charcos: avisan antes de estar
 proxC-=dt;if(proxC<=0&&cha.length<1+Math.floor(D*2.4)){const q=lejos(34,(x,y)=>!cha.some(c=>Math.hypot(c.x-x,c.y-y)<30));if(q){cha.push({x:q[0],y:q[1],r:azar(9,12),t:0,d:azar(11,16)});Sonido.gota?.()}proxC=azar(5,8)-D*2.5}
 for(const c of cha){c.t+=dt;if(c.t>1.3&&c.t<c.d-.5&&!g.s&&inv<=0&&((c.x-g.x)/c.r)**2+((c.y-g.y)/(c.r*.55))**2<.8){chispa(g.x,g.y-4,10,['#9adcf0','#fff']);pierde('¡Agua!','#9adcf0',Sonido.chof);break}}cha=cha.filter(c=>c.t<c.d);
 // el aspirador va a lo suyo
 if(!rob&&t>22){rob={x:AN+12,y:azar(y0+20,y1-16),vx:-20,vy:azar(-12,12)};di('¡El aspirador!',60,y0+16,'#ff9ac0',1.2);Sonido.tic()}
 if(rob&&!fin){const k=1+D*.7;rob.x+=rob.vx*k*dt;rob.y+=rob.vy*k*dt;if(rob.x<13&&rob.vx<0||rob.x>AN-13&&rob.vx>0){rob.vx*=-1;rob.vy=azar(-18,18);Sonido.tic()}if(rob.y<y0+12&&rob.vy<0||rob.y>y1-6&&rob.vy>0){rob.vy*=-1;Sonido.tic()}
  const q=Math.hypot(rob.x-g.x,(rob.y-g.y)*1.35);if(g.s>0){if(q<12&&!g.pol){g.pol=1;saltos++;pts+=3;di('+3 ¡Por encima!',rob.x,rob.y-26,'#ffd23f',1.15);Sonido.premio(0);mandos()}}else if(q<11.5&&inv<=0){rob.vx*=-1;pierde('¡Eso no es de aquí!','#ff9ac0',Sonido.bufido)}}
 // ¿la ha pillado? Si la luz va deprisa, se le escurre entre las patas
 if(!fin&&luz.on&&inv<=0&&luz.v<110&&Math.hypot(luz.x-g.x,luz.y-g.y)<7.5&&t>1){chispa(luz.x,luz.y,8,['#fff6c0','#ffd23f']);pierde(elige(['¡Mía!','¡La tengo!','¡Ajá!']),'#ffd23f',()=>{Sonido.golpe();Sonido.miau(0,.1)})}};
/* ---------- Dibujo ---------- */
const fondo={};const suelo=()=>{const k=[w,h,S.piso.pared,S.piso.suelo].join();if(fondo.k===k)return fondo.c;const W=Math.ceil(w/z),H=Math.ceil(al),o=Gatos.lienzo(W,H),x0=Math.round(X),m=y0-10;Gatos.sobre(o,()=>{const[a,b,c]=[['#d8c8b8','#e8dccc','#c0a890'],['#2f7a5c','#6ac09a','#14503c'],['#6a1f6a','#8a3a8a','#4a1248']][S.piso.pared-1]||['#d8c8b8','#e8dccc','#c0a890'];R(0,0,W,m,a);for(let x=0;x<W;x+=8)R(x,0,3,m,b);R(0,m-7,W,7,c);R(0,m-8,W,1,'#ffd23f');
  const[s1,s2]=[['#c87a3a','#8a4a1e'],['#4a3a6a','#e8e0ff'],['#3a6aa8','#284a80']][S.piso.suelo-1]||['#c87a3a','#8a4a1e'];R(0,m,W,H-m,s1);if(S.piso.suelo===2){for(let y=m,i=0;y<H;y+=12,i++)for(let x=i%2*12;x<W;x+=24)R(x,y,12,12,s2)}else{for(let y=m+9;y<H;y+=9)R(0,y,W,1,s2);if(S.piso.suelo===1)for(let y=m,i=0;y<H;y+=9,i++)for(let x=(i*37)%46;x<W;x+=46)R(x,y,1,9,s2)}R(0,m,W,2,'#0b072240');
  // la alfombra
  const cx=x0+60,cy=(y0+y1)/2;E(cx,cy,46,30,'#0b072250');E(cx,cy-1,46,30,'#8a1030');E(cx,cy-1,42,27,'#ffd23f');E(cx,cy-1,41,26,'#c8203c');E(cx,cy-1,25,15,'#8a1030');E(cx,cy-1,22,13,'#e8305a');for(let i=0;i<18;i++){const a=i/18*6.283;E(cx+Math.cos(a)*33,cy-1+Math.sin(a)*20.5,1.6,1.3,'#ffd23f')}
  // enchufe y ratonera, que en algún sitio tiene que haber algo
  R(x0+18,m-20,9,8,'#0b0722');R(x0+19,m-19,7,6,'#fff');R(x0+21,m-17,1,2,'#0b0722');R(x0+23,m-17,1,2,'#0b0722');E(x0+94,m-5,6,6,'#0b0722');R(x0+88,m-5,13,5,'#0b0722');R(x0+91,m-5,1,1,'#ffd23f');R(x0+96,m-5,1,1,'#ffd23f')});fondo.k=k;fondo.c=o;return o};
let dP=null;const polilla=(oro,i)=>(dP??=[0,1].map(o=>[0,1].map(i=>Gatos.sobre(Gatos.lienzo(16,14),()=>layer(()=>{const a=o?'#ffd23f':'#d8c8a8',b=o?'#fff6c0':'#f4ead0',h=i?3:5;E(4.5,6,3.6,h*.8,a);E(11.5,6,3.6,h*.8,a);px(4,5,b);px(11,5,b);E(8,7,1.2,3.6,o?'#c8741e':'#7a5a48')},'#0b0722',16,14)))))[oro?1:0][i];
let dR=null;const robot=()=>dR??=Gatos.sobre(Gatos.lienzo(30,22),()=>layer(()=>{E(15,13,12,7,'#4a4470');E(15,10,12,7,'#e8ecff');E(15,10,8,4.4,'#b8c0e8');E(15,9,3,1.8,'#ff4f8b');R(6,13,3,1,'#58f0a0')},'#0b0722',30,22));
const TX=(c,s,x,y,k,col)=>{c.font=`${Math.round(k)}px "Jersey 10"`;c.textAlign='center';c.lineWidth=Math.max(3,k*.2);c.lineJoin='miter';c.strokeStyle='#0b0722';c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)};
const pinta=c=>{c.imageSmoothingEnabled=false;c.save();if(tiembla>0&&!suave.matches)c.translate(Math.round(azar(-1.5,1.5))*z,0);c.drawImage(suelo(),0,0,Math.ceil(w/z)*z,Math.ceil(al)*z);const D=(o,x,y,a,b)=>c.drawImage(o,(X+x)*z,y*z,a*z,b*z),el=(x,y,a,b,k)=>{c.fillStyle=k;c.beginPath();c.ellipse((X+x)*z,y*z,a*z,b*z,0,0,7);c.fill()};
 for(const q of cha){const k=lim(q.t/1.3)*lim((q.d-q.t)/.5);if(q.t<1.3){c.globalAlpha=.5+.4*Math.sin(q.t*16);c.strokeStyle='#9adcf0';c.lineWidth=z*1.3;c.setLineDash([z*4,z*3]);c.beginPath();c.ellipse((X+q.x)*z,q.y*z,q.r*z,q.r*.55*z,0,0,7);c.stroke();c.setLineDash([]);c.globalAlpha=1}el(q.x,q.y,q.r*k,q.r*.55*k,'#1a5a90');el(q.x,q.y-.6,q.r*.9*k,q.r*.47*k,'#58c8f0');el(q.x-q.r*.3*k,q.y-q.r*.2*k,q.r*.3*k,q.r*.1*k,'#e8fbff')}
 const l=[];if(rob)l.push([rob.y,()=>{el(rob.x,rob.y+3,12,4,'#0b072260');D(robot(),rob.x-15,rob.y-13,30,22)}]);
 for(const p of pol)l.push([p.y,()=>{const s=lim(p.t*3)*(p.d-p.t<1.5&&Math.floor(p.t*8)%2?.7:1),b=Math.sin(p.t*7)*1.6;el(p.x,p.y+2,3.6*s,1.3*s,'#0b072250');D(polilla(p.oro,Math.floor(p.t*11)%2),p.x-8*s,p.y-13+b,16*s,14*s)}]);
 l.push([g.y,()=>{const alz=g.alza,pr=g.pre>0;el(g.x,g.y+1,9.5-alz*.2,2.6,'#0b072260');if(inv>0&&!fin&&Math.floor(inv*12)%2)return;const f=Gatos.foto(S.gato,g.v,g.s>0?1:pr?0:Math.floor(g.a)%4,fin||inv>.9?'feliz':'',Math.sin(t*(pr?22:4)),pinta.l??=Gatos.lienzo(44,54)),ap=pr?.84:g.s>0?1.06:1,dx=pr?Math.sin(t*46)*.9:0;D(f,g.x-22*E_+dx,g.y+1-alz-53*E_*ap,44*E_,54*E_*ap);if(pr)TX(c,'!',(X+g.x)*z,(g.y-32)*z,46,'#ffd23f')}]);
 l.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());for(const p of part){c.fillStyle=p.c;c.fillRect((X+p.x)*z,p.y*z,2*z,2*z)}
 // la casa a oscuras y la luz
 const lx=(X+luz.x)*z,ly=luz.y*z,on=luz.on&&!fin,gr=c.createRadialGradient(lx,ly,2*z,lx,ly,(on?74:20)*z);gr.addColorStop(0,on?'rgba(255,240,170,.34)':'rgba(16,8,50,.42)');gr.addColorStop(.16,on?'rgba(255,220,120,.1)':'rgba(16,8,50,.42)');gr.addColorStop(1,'rgba(16,8,50,.46)');c.fillStyle=gr;c.fillRect(-9,-9,w+18,h+18);
 if(on){const p=1+Math.sin((espera?paso.q||0:t)*9)*(espera?.25:.1);el(luz.x,luz.y,6.4*p,4.6*p,'#ffd23f90');el(luz.x,luz.y,4.2*p,3*p,'#fff6c0');el(luz.x,luz.y,2.2,1.6,'#fff')}
 if(racha>1&&!fin)TX(c,`${racha} seguidas`,w/2,(y0-13)*z,28,racha>4?'#ffd23f':'#8af0b8');
 for(const q of letra){const s=q.t/.95;c.globalAlpha=lim((1-s)*2.5);TX(c,q.s,lim((X+q.x)*z,66,w-66),(q.y-s*14)*z,q.k*27*Math.min(1,.5+q.t*6),q.c);c.globalAlpha=1}
 c.restore();if((espera||t<4&&!S.partZ)&&!fin){c.globalAlpha=lim(4-t);TX(c,'Mueve la luz con el dedo',w/2,(y1-26)*z,28,'#fff');TX(c,'Que pase por las polillas',w/2,(y1-26)*z+30,28,'#fff');c.globalAlpha=1}};
const mandos=()=>{$('eVid').className='sv';$('eVid').setAttribute('aria-label',`Vidas: ${vida}`);$('eVid').innerHTML=[0,1,2].map(i=>`<i class="${i<vida?'s':''}"></i>`).join('');$('ePts').textContent=`${pts} ${pts===1?'punto':'puntos'}`};
const acaba=()=>{const hoy=Juego.hoy();if(S.luz?.d!==hoy)S.luz={d:hoy,n:0};S.luz.n++;const media=S.luz.n>4,glo=Humor.gloria(),n=pts?Math.max(1,Math.min(60,Math.round(pts*Luz.K*(media?.5:1)*(glo?1.25:1)))):0,rec=pts>(S.marcaZ||0),una=!S.partZ;S.partZ=(S.partZ||0)+1;if(rec)S.marcaZ=pts;Humor.partida();Juego.da('ani',10,{sin:1});S.big+=n;guarda();if(n)Sonido.monedas(Math.min(10,3+n/8),.3);if(rec&&!una)Sonido.premio(1,.4);
 const cansado=S.nec.ene<14;let otra=0;Juego.ventana(`<h2 id="dt">${rec&&!una?'¡Récord!':elige(['Se acabó la luz','Pillada','Hasta aquí la caza'])}</h2><p class="gana">+${BI(n)}</p><ul class="cuen"><li>Puntos<b>${pts}</b></li><li>Polillas<b>${caza}</b></li><li>Más seguidas<b>${mejor}</b></li><li>Tu récord<b>${S.marcaZ||0}</b></li></ul><p>${glo?'Estaba en la gloria: un cuarto más de bigotes. ':''}${media?'Desde la quinta partida del día se gana la mitad.':elige(['La tenía. Ha abierto la pata y no había nada.','Sospecha de ti. Y de tu cuchara.','El aspirador lo va a contar.','Dice que la ha dejado escapar. Por deporte.'])}</p><button class="px oro mid" id="eO"${cansado?' disabled':''}>${cansado?'Está agotado':'Otra vez'}</button><button class="px" data-x>Volver al piso</button>`,()=>{if(!otra){Juego.marcador(n);Juego.pasa('piso')}});$('eO').onclick=()=>{otra=1;Juego.cierra();Juego.marcador();empieza()}};
const jugar=()=>{if(S.nec.ene<14){Sonido.no();return Piso.di('Estoy agotado. Primero, una siesta.')}Juego.pasa('luz')};
const ofrece=()=>{if(S.queja){Sonido.no();return Piso.di(elige(Frases.enfado))}if(S.partZ)return jugar();Juego.ventana(`<h2 id="dt">El punto de luz</h2><p>Una cuchara, un poco de sol y un gato que se lo cree todo.</p><p>Tu dedo lleva la luz y él va detrás. Haz que pase por encima de las polillas: si caza varias seguidas, valen más.</p><p>Que no pille la luz, ni pise los charcos ni el aspirador. Cuando sale el signo de exclamación va a saltar, y por el aire pasa por encima de todo.</p><button class="px oro mid" id="eJ">Empezar</button>`);$('eJ').onclick=()=>{Sonido.toque();Juego.cierra();jugar()}};
const parar=()=>{if(fin||pausa)return;pausa=true;Juego.ventana(`<h2 id="dt">En pausa</h2><p>La luz también descansa. Él no.</p><button class="px oro mid" id="eS">Seguir</button><button class="px" id="eF">Dejarlo ya</button>`,()=>{if(pausa){pausa=false;vuelta=.6}});$('eS').onclick=()=>Juego.cierra();$('eF').onclick=()=>{pausa=false;fin=99;Juego.cierra();if(pts)acaba();else Juego.pasa('piso')}};
// La luz va un poco por encima del dedo, para que no la tape
const yo=()=>Juego.viva==='luz';let baja=false;const va=e=>{const[a,b]=punto(e);meta=[lim(a/z-X,5,AN-5),lim(b/z-13,y0,y1)]};
Juego.lienzo.addEventListener('pointerdown',e=>{if(!yo())return;baja=true;espera=false;va(e)});Juego.lienzo.addEventListener('pointermove',e=>{if(yo()&&baja)va(e)});for(const n of['pointerup','pointercancel'])Juego.lienzo.addEventListener(n,()=>baja=false);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&yo())parar()});
Juego.E.luz={paso,pinta,mide,entra(){baja=false;empieza();Musica.en('estante')},sale(){Musica.en('casa')}};
return{K:.14,ofrece,jugar,pausa:parar,_est:()=>({porque,t,g,luz,pol,cha,rob,vida,pts,fin,racha,mejor,caza,saltos,y0,y1}),_ya(){espera=false},_meta:(a,b)=>meta=[lim(a,5,AN-5),lim(b,y0,y1)]}})();
