/* El gato de cerca: se le da de comer, se le baña, se juega y se le acaricia con el dedo. */
window.Cerca=(()=>{
const{S,$,lim,azar,elige,noche,punto,img,carga,suave}=Juego,ME=MEDIDAS.cerca,W=44,H=54;
let w=0,h=0,q=1,foot=0,cx=0,z=6,suelo=0,t=0,modo='',x=0,vista='f',feliz=0,mal=0,ciego=2,aplasta=0,come=null,espuma=[],part=[],bola=null,toques=0,prog=0,lleva=null,oscuro=0,ult=null,roce=0,barr=0,zona='',mano=null,dicho=0,hace=0,previa=0;
const dib=f=>{let c;return()=>c??=Gatos.sobre(Gatos.lienzo(28,28),()=>layer(f,'#0b0722',28,28))};
const lata=dib(()=>{R(4,11,20,13,'#58b0e8');E(14,24,10,2.5,'#3a80b8');R(4,14,20,7,'#fff');E(14,11,10,3.4,'#dfe8ff');E(14,11,8,2.2,'#b0bcd8');R(13,6,2,5,'#8a94b0');R(12,5,4,2,'#dfe8ff');E(13,17.5,4,2,'#ff8a2a');P([[16,17],[20,15],[20,20]],'#ff8a2a')});
const COMIDA=Juego.COMIDA={pienso:['Pienso',0,26,0,dib(()=>{E(14,13,9,4,'#8a4a24');for(let i=0;i<9;i++)R(7+i*1.7,10+i%3*1.5,3,2,i%2?'#d08a4a':'#b06a34');P([[3,14],[25,14],[21,23],[7,23]],'#e8305a');R(6,15,15,1,'#ff8fa8')})],sardina:['Sardina',4,34,5,()=>Dibujos.simbolo('sardina')],lata:['Lata',8,55,10,lata],tarta:['Tarta',16,90,22,dib(()=>{P([[3,14],[14,8],[25,14],[14,18]],'#ffe0ec');P([[3,14],[14,18],[14,25],[3,21]],'#ff9ac0');P([[25,14],[14,18],[14,25],[25,21]],'#ff7aa8');R(3,17,11,1,'#fff');E(14,8,4,2.5,'#58b0cb');P([[18,8],[22,5],[22,11]],'#2f7f9c')})]};
const UTIL={come:['Comida',lata],bana:['Esponja',dib(()=>{R(4,9,20,10,'#ffd23f');R(4,18,20,6,'#58b888');for(const[a,b]of[[8,12],[14,14],[19,11],[11,16]])R(a,b,2,2,'#d89a1a');E(7,7,3,3,'#fff');E(19,6,3.5,3.5,'#fff');E(13,8,2.5,2.5,'#e8f6ff')})],juega:['Ovillo',()=>Dibujos.simbolo('ovillo')],duerme:['Almohada',dib(()=>{P([[4,9],[24,8],[25,22],[3,23]],'#8a74e0');R(7,11,14,9,'#a898f8');R(11,13,6,1,'#fff');P([[15,14],[17,14],[13,18],[11,18]],'#fff');R(11,18,6,1,'#fff')})]};
/* Zonas del cuerpo, en píxeles del dibujo */
const donde=(a,b)=>b<14?'orejas':b<22&&a>9&&a<35?'frente':b<27&&a>9&&a<35?'cara':b<33&&a>12&&a<32?'barbilla':a>30&&b>28?'cola':b>46?'patas':Math.abs(a-22)<7?'barriga':'costado';
const GUSTAN=['orejas','frente','barbilla','costado'],favorita=()=>GUSTAN[(S.zona??=Math.random()*4|0)%4];
const lugar=(X,Y)=>[(X-x)/z+22,(Y-suelo)/z+53];
const di=(txt,s=2.6)=>{const e=$('globo');e.textContent=txt;e.classList.remove('v');void e.offsetWidth;e.classList.add('v');dicho=s+txt.length*.025;coloca()};
const coloca=()=>{if(dicho<=0)return;const e=$('globo'),a=e.offsetWidth/2+8,X=lim(x,a,w-a),y=suelo-(modo==='duerme'?26:54)*z;e.style.transform=`translate(${Math.round(X-a+8)}px,${Math.round(Math.max(74,y-e.offsetHeight-6))}px)`;e.style.setProperty('--dx',Math.round(x-X)+'px')};
const mide=(a,b)=>{w=a;h=b;const p=$('utiles').offsetHeight||150;q=Math.max(w/960,h/2000,.36);cx=w/2;suelo=h-p-lim(h*.05,14,46);z=Math.min((suelo-110)/58,w/58,9);z=Math.max(3,Math.round(z*2)/2);foot=lim(suelo-z*16,h-910*q,1090*q);x=x||cx;x=lim(x,z*20,w-z*20)};
const sube=(s,n=1,X=x,Y=suelo-z*34,c)=>{if(suave.matches)n=Math.min(2,n);for(let i=0;i<n;i++)part.push({s,x:X+azar(-z*11,z*11),y:Y+azar(-8,8),v:azar(40,90),t:0,d:azar(.7,1.3),c})};
const pieza=(c,n,o={})=>{const m=ME.p[n],i=img('cerca/'+n);if(i&&m)c.drawImage(i,(o.x??cx)-m[2]*q,(o.y??foot)-m[3]*q,m[0]*q,m[1]*q)};
const D={};const chico=(s,c)=>D[s+c]??=s==='z'?Gatos.sobre(Gatos.lienzo(9,9),()=>layer(()=>{R(2,1,5,1,'#fff');for(let i=0;i<4;i++)px(6-i,2+i,'#fff');R(2,6,5,1,'#fff')},'#0b0722',9,9)):Gatos.sobre(Gatos.lienzo(9,9),()=>layer(()=>T.drawImage(Gatos.dibujo(s,c),0,0),'#0b0722',9,9));
const fam=n=>Piso.familia(n)[0];
const pinta=c=>{const n=noche(),d=Math.max(n,S.persiana*.6);c.imageSmoothingEnabled=true;c.fillStyle='#0a0820';c.fillRect(0,0,w,h);
 const fondo=s=>{const i=img('cerca/'+s);if(i)c.drawImage(i,cx-480*q,foot-1090*q,960*q,2000*q)};fondo('pared'+S.piso.pared);fondo('suelo'+S.piso.suelo);
 const v=ME.p.ventana,vx=cx-v[2]*q,vy=foot-v[3]*q,A=[vx+20*q,vy+20*q,(v[0]-40)*q,(v[1]-68)*q];c.imageSmoothingEnabled=false;c.drawImage(Cielo.de(88,52),...A);if(Cielo.llueve())Cielo.gotas(c,...A,t,30);window.Alma?.fuera?.(c,...A,t);
 if(S.persiana>0){const b=A[3]*S.persiana;c.fillStyle='#d8b078';c.fillRect(A[0],A[1],A[2],b);c.fillStyle='#a87c48';for(let i=1;i<12*S.persiana;i++)c.fillRect(A[0],A[1]+i*A[3]/12-1,A[2],2)}
 c.imageSmoothingEnabled=true;pieza(c,'ventana');const al=fam('alfombra'),la=fam('lampara'),pl=fam('planta');if(al){const m=ME.p[al.n],i=img('cerca/'+al.n),k=Math.max(q,z*56/m[0]);if(i)c.drawImage(i,cx-m[0]*k/2,suelo-m[1]*k*.52,m[0]*k,m[1]*k)}if(la)pieza(c,la.n);if(pl)pieza(c,pl.n);
 // noche: todo más oscuro, con la luz de la lámpara y la de la bombilla del techo
 const a=d*.62+oscuro*.35;if(a>.01){c.globalCompositeOperation='multiply';const f=[255-(255-86)*a/.62*.9,255-(255-70)*a/.62*.9,255-(255-150)*a/.62*.7].map(v=>lim(v,30,255)|0);const lx=la?.on?cx-(ME.p[la.n+'-luz'][2]-ME.p[la.n+'-luz'][0]/2)*q:cx,ly=la?.on?foot-(ME.p[la.n+'-luz'][3]-ME.p[la.n+'-luz'][1]/2)*q:foot-200*q,g=c.createRadialGradient(lx,ly,0,lx,ly,h*.75),fu=la?.on?1-oscuro*.6:.45*(1-oscuro);const m=(x,k)=>x.map((v,i)=>v+(255-v)*k*[1,.93,.8][i]|0);g.addColorStop(0,`rgb(${m(f,fu)})`);g.addColorStop(.5,`rgb(${m(f,fu*.45)})`);g.addColorStop(1,`rgb(${f})`);c.fillStyle=g;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'}
 if(la?.on){c.imageSmoothingEnabled=true;pieza(c,la.n+'-luz')}
 // el gato
 const alto=feliz>0&&!suave.matches?Math.abs(Math.sin(t*9))*z*2:0,ta=Gatos.raza(S.gato).tam||1;c.fillStyle='#1a083060';c.beginPath();c.ellipse(x,suelo+z*.5,z*(modo==='duerme'?17:13),z*3.2,0,0,7);c.fill();c.imageSmoothingEnabled=false;
 if(modo==='duerme'){const p=ME.p.cojin,k=z*40/p[0];c.imageSmoothingEnabled=true;const i=img('cerca/cojin');if(i)c.drawImage(i,x-p[0]*k/2,suelo-p[1]*k*.62,p[0]*k,p[1]*k);c.imageSmoothingEnabled=false;const b=Poses.bola(S.gato,Math.sin(t*2)>0?1:0);c.drawImage(b,x-23*z,suelo-34*z+z*1,44*z,34*z)}
 else{const o=mal>0?'':modo==='bana'?'cerrados':come?.m%2?'cerrados':feliz>0||hace>0?'feliz':ciego<0?'cerrados':'',vv=S.queja&&!modo&&!come?'e':vista,f=Gatos.foto(S.gato,vv,modo==='juega'&&bola&&Math.abs(bola.x-x)>z*5?(t*8|0)%4:0,o,Math.sin(t*(mal>0?14:2.2))*1.5,pinta.l??=Gatos.lienzo(W,H)),dx=mal>0?Math.sin(t*50)*z*.6:0,e=aplasta;c.drawImage(f,x-22*z*(1+e)+dx,suelo-53*z*(1-e)-alto,W*z*(1+e),H*z*(1-e))}
 if(modo==='bana'){for(const e of espuma)if(!e.f){c.fillStyle='#9ad0f0';disco(c,e.x,e.y+z*.4,e.r);c.fillStyle='#fff';disco(c,e.x,e.y,e.r)}const p=ME.p.banera,k=Math.max(q*1.15,z*44/p[0]);c.imageSmoothingEnabled=true;const i=img('cerca/banera');if(i)c.drawImage(i,x-p[0]*k/2,suelo-p[1]*k*.62,p[0]*k,p[1]*k);c.imageSmoothingEnabled=false}
 if(come){const m=COMIDA[come.k][4](),e=z*.9,k=lim(come.t/.3),b=Math.max(0,1-come.m/6);c.save();const X=x-14*e,Y=suelo-z*15+(1-k)*-z*8;c.beginPath();c.rect(X+28*e*(1-b),Y,28*e*b,28*e);c.clip();c.drawImage(m,X,Y,28*e,28*e);c.restore()}
 if(bola){c.save();c.translate(bola.x,bola.y);c.rotate(bola.x/(z*7));c.drawImage(Dibujos.simbolo('ovillo'),-z*7,-z*7,z*14,z*14);c.restore()}
 for(const p of part){c.globalAlpha=lim((p.d-p.t)*3);if(p.s==='mota'){c.fillStyle=p.c;c.fillRect(p.x,p.y,z,z)}else{const e=z*.6;c.drawImage(chico(p.s,p.c),p.x-4.5*e,p.y-4.5*e,9*e,9*e)}c.globalAlpha=1}
 if(lleva){const e=z*1.05;c.drawImage(lleva.d,lleva.x-14*e,lleva.y-18*e,28*e,28*e)}
 if(modo==='bana'&&ult&&!prog){const e=z*.8;c.drawImage(UTIL.bana[1](),ult[0]-14*e,ult[1]-14*e,28*e,28*e)}
 coloca()};
const disco=(c,X,Y,r)=>{X=Math.round(X/z)*z;Y=Math.round(Y/z)*z;const k=Math.max(1,Math.round(r/z));for(let j=-k;j<=k;j++){const a=Math.round(Math.sqrt(k*k-j*j)+.2);c.fillRect(X-a*z,Y+j*z,(a*2+1)*z,z)}};
const paso=dt=>{t+=dt;Juego.nec(dt);ciego-=dt;if(ciego<-.13)ciego=azar(2,5.5);feliz=Math.max(0,feliz-dt);hace=Math.max(0,hace-dt);mal=Math.max(0,mal-dt);aplasta*=Math.max(0,1-dt*9);oscuro+=((modo==='duerme'?1:0)-oscuro)*Math.min(1,dt*3);
 if(dicho>0&&(dicho-=dt)<=0)$('globo').classList.remove('v');for(const p of part){p.t+=dt;p.y-=p.v*dt}part=part.filter(p=>p.t<p.d);
 if(come){const a=come.m;come.t+=dt;if(come.t>.35){come.m=Math.floor((come.t-.35)/.27);if(come.m!==a&&come.m<=6){Sonido.bocado();Juego.vibrar(10);aplasta=.05;sube('mota',3,x,suelo-z*24,'#ffd8a0')}}if(come.m>=7){const k=come.k;come=null;Juego.da('ham',COMIDA[k][2]);if(COMIDA[k][3])Juego.da('ani',COMIDA[k][3]);window.Alma?.come?.(k);window.Capricho?.pasa('come',1,k);feliz=1.2;sube('corazon',5);Sonido.ronroneo();if(!S.queja)di(elige(Frases.come));Inicio.paso?.('come')}}
 if(modo==='duerme'){prog+=dt;if(Math.floor(prog*1.2)!==Math.floor((prog-dt)*1.2))sube('z',1,x+z*8,suelo-z*24);S.nec.ene=Math.min(100,S.nec.ene+dt*13);Juego.barras();if(S.nec.ene>=100){Juego.da('ani',4);S.cari+=1.5;window.Capricho?.pasa('siesta');fin(elige(Frases.dormido))}}
 if(modo==='bana'&&prog>0){prog+=dt;for(const e of espuma)if(Math.random()<dt*3)e.f=1;sube('mota',1,x,suelo-z*44,'#9adcf0');if(prog>2){const f=S.nec.hig;S.nec.hig=Math.min(f,60);Juego.da('hig',100);window.Capricho?.pasa('bana');Juego.da('ani',3);fin(elige(Frases.limpio));sube('chispas',6,x,suelo-z*30,'#fff')}}
 if(bola){const L=z*7;bola.vy+=h*1.15*dt;bola.x+=bola.vx*dt;bola.y+=bola.vy*dt;if(bola.x<L||bola.x>w-L){bola.x=lim(bola.x,L,w-L);bola.vx*=-.9}if(bola.y>suelo-L){bola.y=suelo-L;if(Math.abs(bola.vy)>80)Sonido.plof();bola.vy*=-.7;bola.vx*=.95}if(bola.y<L+70){bola.y=L+70;bola.vy=Math.abs(bola.vy)*.4}const d=bola.x-x;x=lim(x+lim(d,-1,1)*Math.min(Math.abs(d),w*.42*dt),z*20,w-z*20);vista=Math.abs(d)<z*5?'f':d>0?'d':'i';prog+=dt;if(prog>28){Juego.da('ani',toques*3);fin('El ovillo se ha cansado antes que yo.')}}else{x+=(cx-x)*Math.min(1,dt*5);vista='f'}
 if(zona==='barriga'&&ult&&mano&&performance.now()-mano<260){barr+=dt;if(barr>1.15&&previa<1){previa=1;di('Uno…',1)}if(barr>2.1){barr=0;previa=0;muerde()}}else if(barr>0)barr=Math.max(0,barr-dt*.5)};
const muerde=()=>{mal=.7;ult=null;Sonido.bufido();Sonido.bocado(0,.05);Juego.vibrar([60,30,60]);aplasta=-.1;di(elige(Frases.barriga));Juego.da('ani',-3);S.mordiscos=(S.mordiscos||0)+1;const e=$('zarpa');e.classList.remove('v');void e.offsetWidth;e.classList.add('v');Juego.guarda();window.Alma?.cuenta?.('mordisco')};
const fin=txt=>{modo='';prog=0;feliz=1.5;espuma=[];bola=null;Sonido.prenda();Juego.vibrar([20,40,40]);sube('corazon',5);util();di(txt)};
/* ---------- Bandeja ---------- */
const util=()=>{const e=$('utiles'),v=modo==='elige';document.documentElement.dataset.cerca=modo;
 if(v)e.innerHTML=`<div class="fil">${Object.entries(COMIDA).map(([k,m])=>`<button data-u="${k}"><canvas></canvas><b>${m[0]}</b><small>${k==='lata'&&!S.pistas.lata?'Invita la casa':m[1]?Juego.BI(m[1]):'Gratis'}</small></button>`).join('')}</div>`;
 else if(modo)e.innerHTML=`<p>${{bana:'Frótalo hasta cubrirlo de espuma',juega:'Toca el ovillo ocho veces',duerme:'Chsss…'}[modo]}</p><button class="px" id="uV">${modo==='duerme'?'Despertar':'Dejarlo'}</button>`;
 else e.innerHTML=`<div class="fil">${Object.entries(UTIL).map(([k,u])=>`<button data-u="${k}"><canvas></canvas><b>${u[0]}</b></button>`).join('')}</div>`;
 e.querySelectorAll('[data-u]').forEach(b=>{const k=b.dataset.u,d=(COMIDA[k]?.[4]||UTIL[k][1])();Juego.pinta(b.firstChild,d);agarra(b,k,d)});if($('uV'))$('uV').onclick=()=>{Sonido.toque();if(modo==='duerme'&&S.nec.ene<50)di('Cinco minutos más.');pon('')};mide(w,h)};
// Se arrastra hasta el gato; con un toque también vale
const agarra=(b,k,d)=>{b.onpointerdown=e=>{if(come||e.button>0)return;const p=punto(e);b._i=p;b._m=0;try{b.setPointerCapture(e.pointerId)}catch{}};
 b.onpointermove=e=>{if(!b._i)return;const p=punto(e);if(!b._m&&Math.hypot(p[0]-b._i[0],p[1]-b._i[1])>10){if(k==='come')return;b._m=1;Sonido.toque();b.classList.add('va')}if(b._m)lleva={k,d,x:p[0],y:p[1]}};
 b.onpointerup=b.onpointercancel=e=>{if(!b._i)return;const m=b._m,l=lleva;b._i=null;b._m=0;lleva=null;b.classList.remove('va');if(e.type==='pointercancel')return;if(!m){Sonido.toque();usa(k,b)}else if(l&&Math.abs(l.x-x)<z*22&&l.y<suelo+20&&l.y>suelo-z*56)usa(k,b);else Sonido.no()};
 b.onclick=e=>{if(e.detail===0){Sonido.toque();usa(k,b)}}};
const usa=(k,b)=>{if(COMIDA[k]){const m=COMIDA[k];if(S.nec.ham>96)return Juego.sacude(b),di(elige(Frases.lleno));const gratis=k==='lata'&&!S.pistas.lata;if(m[1]&&!gratis&&!Juego.paga(m[1]))return Juego.sacude(b),di('Sin bigotes no hay '+m[0].toLowerCase()+'. El pienso es gratis.');if(k==='lata')S.pistas.lata=1;if(m[1]&&!gratis)Sonido.caja();come={k,t:0,m:0};modo='';util();return}
 if(k==='come')return pon('elige');pon(k)};
const pon=m=>{if(m==='bana'&&S.nec.hig>95){Sonido.no();return di(elige(Frases.yaLimpio))}if(m==='duerme'&&S.nec.ene>95){Sonido.no();return di(elige(Frases.sinSueno))}if(m==='juega'&&S.nec.ene<14){Sonido.no();return di(elige(Frases.cansado))}
 modo=m;prog=0;espuma=[];come=null;toques=0;bola=m==='juega'?{x:w*.25,y:h*.3,vx:w*.3,vy:0}:null;util();if(m==='bana'){Sonido.chof();di(elige(Frases.bano))}if(m==='duerme'){Sonido.ronroneo(4);$('globo').classList.remove('v');dicho=0;Musica.en('sueno')}else Musica.en('casa')};
/* ---------- El dedo ---------- */
const L=Juego.lienzo,yo=()=>Juego.viva==='cerca';
L.addEventListener('pointerdown',e=>{if(!yo())return;try{L.setPointerCapture(e.pointerId)}catch{}ult=punto(e);roce=0;const[X,Y]=ult;
 if(bola&&Math.hypot(X-bola.x,Y-bola.y)<z*12){toques++;bola.vx=(bola.x-X)*4+azar(-.4,.4)*w;bola.vy=-h*azar(.62,.8);Sonido.marimba(440*2**(toques/6));Juego.vibrar(14);sube('huellas',2,bola.x,bola.y,'#ff9ac0');$('utiles').querySelector('p').textContent=`${toques} de 8`;if(toques>=8){Juego.da('ani',45);S.nec.ene=Math.max(8,S.nec.ene-9);window.Alma?.cuenta?.('ovillo');window.Capricho?.pasa('ovillo');fin(elige(Frases.juego))}return}
 if(modo==='duerme')return;const[a,b]=lugar(X,Y);if((!modo||modo==='elige')&&!come&&a>6&&a<38&&b>2&&b<54){aplasta=.05;Sonido.toque()}});
L.addEventListener('pointermove',e=>{if(!yo()||!ult)return;const p=punto(e),d=Math.hypot(p[0]-ult[0],p[1]-ult[1]);ult=p;const[a,b]=lugar(...p);if(a<4||a>40||b<1||b>55){zona='';return}roce+=d;mano=performance.now();
 if(modo==='bana'){if(!prog&&roce>z*2.4){roce=0;espuma.push({x:p[0]+azar(-z*2,z*2),y:p[1]+azar(-z*2,z*2),r:z*azar(1.5,3.6)});if(espuma.length%3===0)Sonido.burbuja();if(espuma.length%9===0)Sonido.frota();Juego.vibrar(5,1);if(espuma.length>=48){prog=.01;$('utiles').querySelector('p').textContent='Y ahora, a aclarar';Sonido.grifo(1.9)}}return}
 if(modo&&modo!=='elige'||come||mal>0)return;zona=donde(a,b);const Z=window.Alma?.zona?.(zona)||zona;
 if(roce>z*(S.guia===2?6:13)){roce=0;caricia(Z)}});
const caricia=Z=>{if(S.queja&&S.queja.pide[0]!=='ani'){mal=.3;return di('Primero, lo que pone en la hoja.')}
 if(Z==='patas'||Z==='cola'){mal=.35;Sonido.no();return di(elige(Frases[Z]),1.6)}
 hace=.7;Sonido.ronroneo();Juego.vibrar([12,20,12],1);Inicio.paso?.('mimo');window.Capricho?.pasa('mimo',1,Z);if(S.nec.ani>=98){sube('corazon',1);if(Math.random()<.2)di(elige(Frases.bastante));return}
 const f=Z===favorita(),n=Juego.da('ani',f?7:Z==='barriga'?2:3.5);sube('corazon',f?4:2,x,suelo-z*36,f?'#ffd23f':'#ff3b6c');S.roces=(S.roces||0)+1;if(dicho<=0&&Math.random()<(f?.4:.14))di(elige(f?Frases.favorito:Frases.mimo));window.Alma?.mimo?.(Z)};
const suelta=()=>{ult=null;zona='';barr=0;previa=0};L.addEventListener('pointerup',suelta);L.addEventListener('pointercancel',suelta);
Juego.E.cerca={paso,pinta,mide,entra(o={}){x=0;modo='';come=null;bola=null;espuma=[];part=[];lleva=null;feliz=0;dicho=0;util();x=cx;Object.keys(ME.p);if(o.modo)setTimeout(()=>pon(o.modo),200);else setTimeout(()=>{if(!yo()||dicho>0)return;if(S.queja)return di(elige(Frases.enfado));if(Inicio.guia?.())return;const k=Juego.falta();di(elige(Frases[k||'bien']))},380)},sale(){$('globo').classList.remove('v');dicho=0;modo='';ult=null;lleva=null;Juego.guarda();Musica.en('casa')}};
return{di,pon,usa,carga:()=>Promise.all(['pared'+S.piso.pared,'suelo'+S.piso.suelo,'ventana','cojin','banera'].map(n=>carga('cerca/'+n))),get modo(){return modo},donde,
 // Para pruebas y para el botón de volver
 atras(){if(modo){pon('');return true}return false}}})();
