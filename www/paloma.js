/* La paloma entra por la ventana a por el pienso. Siempre gana ella, pero deja plumas. */
window.Paloma=(()=>{
const{S,$,azar,elige,lim,ease,guarda}=Juego,g=Piso.g,VEN=[2.3,1.35,.35];
const a={on:0,f:'',x:0,y:0,z:0,t:0,v:1,pl:0,bot:0,de:null,a:null,d:1,luego:null,gato:0};let esp=azar(45,80);
const puede=()=>S.guia>=3&&!S.queja&&!Piso.modo.panel&&!g.cogido&&!g.fuera&&S.persiana<.5&&!$('dlg').open&&window.Salas?.en('estudio')&&!window.Visitas?.ocupada()&&!Juego.enRed;
const vuela=(x,y,z,luego,al=.7)=>{const d=Math.hypot(x-a.x,z-a.z);a.f='vuela';a.t=0;a.de=[a.x,a.y,a.z];a.a=[x,y,z];a.d=.45+d*.17;a.al=al;a.luego=luego;if(Math.abs(x-a.x)>.1)a.v=x>a.x?1:-1;Sonido.pasada()};
const cuenco=()=>{const m=Piso.de('cuenco');return m?Piso.centro(m):[3.5,5]};
const entra=()=>{Object.assign(a,{on:1,x:VEN[0],y:VEN[1],z:VEN[2],pl:0,bot:0,gato:1.2,rob:0,vis:0});if(window.Alma){Alma.pal.v=0;Alma.pal.t=azar(50,90)}Piso.ocupa();const[x,z]=cuenco(),q=Piso.libre(x+azar(-1.5,1.5),z+1.4)||[3.5,6];Sonido.paloma();Juego.vibrar([20,40,20]);Piso.di(elige(['¡Ha entrado! ¡Está dentro!','Eso no es una visita. Es un robo.','¡La paloma! ¡En MI casa!']));vuela(q[0],0,q[1],anda,.5);if(!S.pistas.paloma){S.pistas.paloma=1;setTimeout(()=>Juego.aviso('¡La paloma viene a por el pienso! Tócala para espantarla',4200),900)}};
const anda=()=>{a.f='anda';a.t=0};
const huye=()=>{vuela(VEN[0],VEN[1],VEN[2],()=>{a.on=0;esp=azar(170,300);acaba()},.9)};
const acaba=()=>{S.asaltos=(S.asaltos||0)+1;const n=a.pl,b=n*3;S.plumas=(S.plumas||0)+n;const co=Math.floor(S.plumas/20)>Math.floor((S.plumas-n)/20);S.big+=b+(co?40:0);guarda();if(b)Juego.marcador(b+(co?40:0));Sonido.paloma();if(b)Sonido.monedas(3,.2);
 Juego.aviso(co?`Ya van ${S.plumas} plumas. Se ha hecho un cojín con ellas. +${b+40} bigotes`:`Paloma ${S.asaltos}, vosotros 0. ${n?`Pero ha perdido ${n} ${n===1?'pluma':'plumas'}. +${b} bigotes`:a.rob?'Y se ha ido andando tan tranquila.':'Ni una pluma.'}`,4600);
 setTimeout(()=>Juego.viva==='piso'&&!g.cogido&&Piso.di(elige(n>2?['La he dejado calva. Casi.','Que vuelva. Que vuelva si se atreve.','Eso ha sido un empate técnico.']:['He dejado que se fuera.','Estaba estudiándola.','La próxima vez me levanto antes.'])),700)};
// Un susto: salta a otro sitio. Si la tocas tú, deja una pluma; el gato solo la hace saltar
const susto=gato=>{if(!a.on||a.f==='vuela')return false;if(gato===1)a.bot++;else a.pl++;Sonido.paloma();Juego.vibrar(18);Piso.suelta('mota',a.x,.5,a.z,7,{c:elige(['#c8c8e0','#fff']),v:.9,g:.5});if(gato!==1)window.Capricho?.pasa('paloma');if(a.pl>=5||a.bot>=4)return huye(),true;let q=null;for(let i=0;i<12;i++){const p=[azar(.7,Piso.AN-.7),azar(1.8,Piso.LA-.6)];if(Math.hypot(p[0]-a.x,p[1]-a.z)>1.6){q=Piso.libre(...p);break}}q??=[3.5,6];vuela(q[0],0,q[1],anda);return true};
const toca=(X,Y)=>{if(!a.on)return false;const[x,y]=Piso.px(a.x,a.y+(a.alza||0),a.z),k=Piso.k;return Math.abs(X-x)<k*.45+12&&Y<y+16&&Y>y-k*.75-14};
const paso=dt=>{if(!a.on){if(puede()&&(esp-=dt)<0)entra();return}
 a.t+=dt;a.alza=0;if(Piso.modo.panel&&a.f!=='vuela')return huye();
 if(a.f==='vuela'){const q=lim(a.t/a.d);a.x=a.de[0]+(a.a[0]-a.de[0])*q;a.z=a.de[2]+(a.a[2]-a.de[2])*q;a.y=a.de[1]+(a.a[1]-a.de[1])*ease(q);a.alza=Math.sin(q*Math.PI)*a.al;if(Math.floor(a.t*9)!==a.al2){a.al2=Math.floor(a.t*9);if(a.al2%2)Sonido.paso(0,1)}if(q>=1){a.y=a.a[1];const f=a.luego;a.luego=null;f?.()}return}
 const[cx,cz]=cuenco(),tx=cx+.45,tz=cz+.08,d=Math.hypot(tx-a.x,tz-a.z);
 if(a.f==='anda'){if(d<.12){a.f='come';a.t=0;a.boc=0;a.v=-1}else{const v=Math.min(d,1.05*dt);a.x+=(tx-a.x)/d*v;a.z+=(tz-a.z)/d*v;if(Math.abs(tx-a.x)>.08)a.v=tx>a.x?1:-1}}
 else if(a.f==='come'){const n=Math.floor(a.t/.65);if(n>a.boc){a.boc=n;if(S.lleno>0){S.lleno=Math.max(0,S.lleno-3);a.rob=1;Sonido.tic(0,2);Piso.suelta('mota',cx,.2,cz,2,{c:'#d08a4a',g:3,an:.3})}else if(n===2)Piso.di('El cuenco está vacío. Hasta ella se ha ofendido.');if(n>=8)return huye()}}
 // el gato va a por ella y nunca llega
 if(!g.cogido&&g.haz!=='salta'){if(Math.hypot(g.x-a.x,g.z-a.z)<.62&&g.y<.4){g.aplasta=-.12;Sonido.bufido();if(Math.random()<.6)Piso.di(elige(['¡Casi!','¡La tenía!','¡Quieta!']));susto(1);if(a.on&&Caracter.c().v>.8&&a.pl<5&&Math.random()<.5){a.pl++;Piso.suelta('mota',a.x,.6,a.z,5,{c:'#fff'})}a.gato=4.5;return}
  if((a.gato-=dt)<0&&Caracter.c().v<.3){a.gato=3.2;const x=a.x<Piso.AN/2?Piso.AN-.6:.6,z=a.z<Piso.LA/2?Piso.LA-.8:2;if(Math.hypot(g.x-x,g.z-z)>1.5){g.prisa=2.4;Piso.ve(x,z,()=>{Piso.quieto(2);g.v='f'})}if(Math.random()<.4)Piso.di(elige(['¡Échala tú! ¡Yo te animo!','¿Se ha ido ya? ¿Y ahora?','Es enorme. Es como tres palomas.']))}else if(a.gato<0){a.gato=1.7;g.prisa=2.5;g.ojos='';Piso.ve(a.x,a.z,()=>Piso.quieto(.5))}}};
const pinta=(c)=>{const k=Piso.k,o=window.Secretos?.palomo?.()||Juego.paloma(),e=k*.036,[X,Y]=Piso.px(a.x,a.y,a.z),y=Y-(a.alza||0)*k*.643;c.imageSmoothingEnabled=false;c.globalAlpha=.35;c.fillStyle='#1a0830';c.beginPath();c.ellipse(X,Y,k*.22,k*.09,0,0,7);c.fill();c.globalAlpha=1;const vu=a.f==='vuela',b=a.f==='come'&&a.t%.65<.2?.18:0,s=vu?1+.22*Math.sin(a.t*38):1,bo=a.f==='anda'?Math.abs(Math.sin(a.t*13))*k*.05:0;c.save();c.translate(X,y-bo);c.scale(a.v,1);c.rotate(b*2);
 if(vu){c.fillStyle='#0b0722';c.fillRect(-9*e,(-15-6*Math.sin(a.t*38))*e,13*e,8*e);c.fillStyle='#c8c8e0';c.fillRect(-8*e,(-14-6*Math.sin(a.t*38))*e,11*e,6*e)}c.drawImage(o,-11*e,-o.height*e*s,22*e,o.height*e*s);c.restore()};
return{a,pronto(){esp=Math.min(esp,25)},paso,pinta,toca,susto,entra,_ya(){esp=0}}})();
