/* El piso visto desde arriba: muebles por casillas, luz de verdad y un gato que va a su aire. */
window.Piso=(()=>{
const{S,$,E,lim,azar,elige,ease,noche,punto,img,carga,suave}=Juego,{TODO}=Catalogo,ME=MEDIDAS.piso,U=ME.u,SA=ME.sala,AN=SA.an,LA=SA.la,SF=Math.sin(50*Math.PI/180),CF=Math.cos(50*Math.PI/180),CX=AN*2,CZ=LA*2,ALTO=1.573;
/* ---------- Cámara: x, y en metros de dibujo ---------- */
let w=0,h=0,base=50,zoom=1,k=50,cam=[AN/2,0],sigue=false,t=0;
const Y0=-SA.al*CF-.15,Y1=LA*SF+.75;
// Lo que tapan los botones por arriba y por abajo, con las barras del móvil: el felpudo tiene que quedar a la vista
let bar=[0,0];const barras=()=>{const e=$('sonda'),q=e&&getComputedStyle(e);bar=q?[parseFloat(q.paddingTop)||0,parseFloat(q.paddingBottom)||0]:[0,0]};
const mide=(a,b)=>{w=a;h=b;barras();const hueco=modo.panel?h-modo.panel-150:h-208-bar[0]-bar[1];base=Math.min(w/(AN+.75),hueco/(Y1-Y0));encaja()};
const encaja=()=>{k=base*zoom;const mx=w/2/k,arriba=(modo.panel?78:114+bar[0])/k,abajo=(modo.panel||94+bar[1])/k;const an=AN+.75;cam[0]=an<=mx*2?AN/2:lim(cam[0],mx-.37,AN+.37-mx);const alto=Y1-Y0,vis=h/k-arriba-abajo;cam[1]=alto<=vis?Y0+alto/2-(arriba-abajo)/2:lim(cam[1],Y0-arriba+h/k/2,Y1+abajo-h/k/2)};
const px=(x,y,z)=>[w/2+(x-cam[0])*k,h/2+(z*SF-y*CF-cam[1])*k],mundo=(a,b)=>[(a-w/2)/k+cam[0],((b-h/2)/k+cam[1])/SF];
/* ---------- Muebles ---------- */
// m: {n nombre, x, z casilla de arriba a la izquierda, g giro, on encendido, emb sin abrir}
const med=n=>ME.muebles[n],talla=m=>{const a=med(m.n).t;return m.g%2?[a[1],a[0]]:a},centro=m=>{const[a,b]=talla(m);return[(m.x+a/2)/2,(m.z+b/2)/2]},plano=m=>TODO[m.n].s==='alfombras'&&!m.emb;
const gira=(m,x,z)=>{const g=m.g%4;return g===0?[x,z]:g===1?[-z,x]:g===2?[-x,-z]:[z,-x]};
// Lo que hay fijo en cada habitación: casillas ocupadas, piezas con su profundidad, dónde cae la ventana y a qué se puede tocar
const SAL={estudio:{tapa:[[0,0,7,2],[10,0,4,2]],pie:[['nevera',.42],['cocina',.43],['estante',.4]],pared:['cuadro'],ven:2.15},
 cuarto:{tapa:[[4,0,6,2],[10,0,4,2]],pie:[['banco',.4],['armario',.42]],pared:['espejo'],ven:3.5},
 azotea:{tapa:[[0,0,5,2],[5,0,5,1],[11,0,3,2]],pie:[['palomar',.42],['tendedero',.3],['antena',.4]],pared:[],ven:0,aire:1}};
const sa=()=>SAL[S.sala]||SAL.estudio;
const tapa=[];const ocupa=()=>{tapa.length=0;for(let i=0;i<CX*CZ;i++)tapa[i]=0;for(const[a,b,c,d]of sa().tapa)for(let z=b;z<b+d;z++)for(let x=a;x<a+c;x++)tapa[z*CX+x]=1;for(const m of S.piso.m)if(!plano(m)&&m!==modo.lleva){const[a,b]=talla(m);for(let z=m.z;z<m.z+b;z++)for(let x=m.x;x<m.x+a;x++)if(x>=0&&z>=0&&x<CX&&z<CZ)tapa[z*CX+x]=1}};
const cabe=(m,x=m.x,z=m.z)=>{const[a,b]=talla(m);if(x<0||z<0||x+a>CX||z+b>CZ)return false;if(plano(m)){return!sa().tapa.some(f=>x<f[0]+f[2]&&x+a>f[0]&&z<f[1]+f[3]&&z+b>f[1])}for(let j=z;j<z+b;j++)for(let i=x;i<x+a;i++)if(tapa[j*CX+i])return false;return true};
const hueco=(m,cx=CX/2,cz=CZ/2)=>{let mejor=null,d=1e9;const[a,b]=talla(m);for(let z=0;z<=CZ-b;z++)for(let x=0;x<=CX-a;x++)if(cabe(m,x,z)){const q=Math.hypot(x+a/2-cx,z+b/2-cz);if(q<d){d=q;mejor=[x,z]}}return mejor};
const de=n=>S.piso.m.find(m=>m.n===n&&!m.emb),familia=n=>S.piso.m.filter(m=>m.n.startsWith(n)&&!m.emb);
/* ---------- Dibujo ---------- */
const modo={panel:0,lleva:null,rejilla:0};
const sprite=(c,ruta,q,x,y,z,sx=1,sy=1)=>{const i=img(ruta);if(!i)return;const[a,b,an,ox,oy]=q.length===5?[q[0],q[1],q[2],q[3],q[4]]:[0,...q],[X,Y]=px(x,y,z),e=k/U;c.drawImage(i,a,0,b,an,X-ox*e*sx,Y-oy*e*sy,b*e*sx,an*e*sy)};
const mueble=(c,m,luz)=>{const n=m.emb?'cajac':m.n==='cuenco'&&S.lleno<=0?'cuenco0':window.Enseres?.imagen(m)||m.n,q=med(n),a=(luz?q.l:q.m);if(!a)return;const[x,z]=centro(m),[mx,my]=window.Enseres?.mueve(m)||[0,0];let sx=1,sy=1;if(my>0&&!luz){c.globalAlpha=.3;c.fillStyle='#1a0830';const[X,Y]=px(x,0,z),[a,b]=talla(m);c.beginPath();c.ellipse(X,Y,k*a*.24,k*b*.24*SF,0,0,7);c.fill();c.globalAlpha=1}if(m.bota>0){const v=Math.sin(m.bota*18)*m.bota*.35;sx=1+v;sy=1-v}sprite(c,'piso/m/'+n+(luz?'-luz':''),a[m.emb?0:m.g%a.length],x+mx+(m.tiembla>0?Math.sin(t*60)*.03:0),(m.cae||0)+my,z,sx,sy)};
const enciende=m=>m.on&&!window.Averias?.oscuro&&!m.emb&&(TODO[m.n].luz||TODO[m.n].enc);
const VEN=ME.fijos.ventana,luzC=document.createElement('canvas'),lx=luzC.getContext('2d');
const foco=(x,y,z,r,rgb,a)=>{const[X,Y]=px(x,y,z),q=r*k*LZ,g=lx.createRadialGradient(X*LZ,Y*LZ,0,X*LZ,Y*LZ,q);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.45,`rgba(${rgb},${a*.5})`);g.addColorStop(1,`rgba(${rgb},0)`);lx.fillStyle=g;lx.fillRect(X*LZ-q,Y*LZ-q,q*2,q*2)};
const LZ=1/6;
const ambiente=()=>{if(window.Averias?.oscuro)return[34,30,70];const n=noche(),d=sa().aire?0:S.persiana*(1-n),v=[[255,252,246],[112,96,170]],a=i=>v[0][i]*(1-n)+v[1][i]*n;let f=[a(0),a(1),a(2)].map((q,i)=>q*(1-d*[.45,.42,.32][i]));if(Cielo.llueve()&&n<.6)f=f.map((q,i)=>q*[.82,.86,.95][i]);return f.map(Math.round)};
const ilumina=c=>{const W=Math.ceil(w*LZ),HH=Math.ceil(h*LZ);if(luzC.width!==W||luzC.height!==HH){luzC.width=W;luzC.height=HH}lx.globalCompositeOperation='source-over';lx.fillStyle=`rgb(${ambiente()})`;lx.fillRect(0,0,W,HH);const n=noche();lx.globalCompositeOperation='lighter';
 // la ventana deja un charco de luz en el suelo
 const v0=sa().ven;if(v0&&S.persiana<1){const a=1-S.persiana;if(n>.4)foco(v0+.25,0,2.6,2.6,'90,110,220',.35*a*n);else foco(v0+.45,0,2.8,3,'255,236,190',.16*a)}
 for(const m of S.piso.m)if(enciende(m)){const[y,r,rgb]=TODO[m.n].luz,[x,z]=centro(m),p=m.n==='ocio1'?.75+.25*Math.sin(t*9+Math.sin(t*3.1)*4):m.n==='lampara3'?.85+.15*Math.sin(t*1.3):window.Enseres?.PULSO[m.n]?.(t)??1,f=.25+.75*n,[dx,dz]=TODO[m.n].enc?gira(m,0,.5):[0,0];foco(x+dx,y,z+dz,r,rgb,.95*p*f);foco(x+dx,0,z+dz,r*.8,rgb,.45*p*f);window.Enseres?.luz(m,foco)}
 if(sa().aire&&n>.2)for(const[x,y,z]of Salas.luces())foco(x,y-.6,z,1.5,'255,200,110',.5*n);
 if(S.radio&&sa()===SAL.estudio)foco(2.95,1.1,.3,.8,'255,210,120',.3*n);
 c.globalCompositeOperation='multiply';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low';c.drawImage(luzC,0,0,W,HH,0,0,W/LZ,HH/LZ);c.imageSmoothingQuality='high';c.globalCompositeOperation='source-over'};
let part=[];const suelta=(s,x,y,z,n=1,o={})=>{if(suave.matches)n=Math.min(n,2);for(let i=0;i<n;i++)part.push({s,x:x+azar(-.3,.3)*(o.an??1),y:y+azar(-.1,.2),z,vx:azar(-.3,.3)*(o.v??1),vy:azar(.4,.9)*(o.v??1),g:o.g||0,t:0,d:azar(.8,1.4),c:o.c})};
const DIB={};const dib=(s,c)=>DIB[s+c]??=s==='z'?Gatos.sobre(Gatos.lienzo(9,9),()=>layer(()=>{R(2,1,5,1,'#fff');for(let i=0;i<4;i++)R(6-i,2+i,1,1,'#fff');R(2,6,5,1,'#fff')},'#0b0722',9,9)):Gatos.sobre(Gatos.lienzo(9,9),()=>layer(()=>T.drawImage(Gatos.dibujo(s,c),0,0),'#0b0722',9,9));
const motas=(c)=>{for(const p of part){const[X,Y]=px(p.x,p.y,p.z),z=k*.03;c.globalAlpha=lim((p.d-p.t)*3);if(p.s==='mota'){c.fillStyle=p.c;c.fillRect(X-z,Y-z,z*2,z*2)}else{c.imageSmoothingEnabled=false;const e=Math.max(1.5,k*.032);c.drawImage(dib(p.s,p.c),X-4.5*e,Y-4.5*e,9*e,9*e)}}c.globalAlpha=1};
const cristales=c=>{const V=sa().ven,[x0,y0]=px(V-1.24,2.92,0),[x1,y1]=px(V+1.24,1.3,0),a=x1-x0,b=y1-y0;c.imageSmoothingEnabled=false;c.drawImage(Cielo.de(72,36),x0,y0,a,b);if(Cielo.llueve())Cielo.gotas(c,x0,y0,a,b,t,18);window.Alma?.fuera?.(c,x0,y0,a,b,t)};
const persiana=c=>{const v=Piso.pers??=S.persiana;if(v<.02)return;const V=sa().ven,[x0,y0]=px(V-1.24,2.92,.02),[x1,y1]=px(V+1.24,1.3,.02),b=(y1-y0)*v,n=9*v;c.fillStyle='#d8b078';c.fillRect(x0,y0,x1-x0,b);c.fillStyle='#a87c48';for(let i=1;i<=n;i++)c.fillRect(x0,y0+b*i/n-1.5,x1-x0,1.5)};
let grifo=0;
// Lo que no se mueve (calle, suelo, pared y marco) se guarda ya dibujado mientras no cambie la vista: gasta mucha menos batería
const FIJ={};const fija=(c,n,clave,f)=>{const q=FIJ[n]??={},v=clave.join();if(q.v!==v){q.v=v;q.ok=0;return f(c)}const L=c.canvas;if(!q.ok){const o=q.o??=document.createElement('canvas');if(o.width!==L.width||o.height!==L.height){o.width=L.width;o.height=L.height}const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,o.width,o.height);x.setTransform(c.getTransform());x.globalAlpha=1;f(x);q.ok=1}c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(q.o,0,0);c.restore()};
let cis=0,ciA=null;
const pinta=(c)=>{const e=k/U,ci=Cielo.de(Math.round(w/4),Math.round(h/4)),[X,Y]=px(0,0,0),Q=sa(),S_=(c,n)=>{const i=img('piso/s/'+n);if(i)c.drawImage(i,X-SA.ox*e,Y-SA.oy*e,SA.w*e,SA.h*e)},s=n=>S_(c,n);if(ci!==ciA){ciA=ci;cis++}
 const clave=[w,h,k,X,Y,S.sala,S.piso.suelo,S.piso.pared,!!img('piso/s/suelo'+S.piso.suelo),!!img('piso/s/pared'+S.piso.pared),!!img('piso/s/marco')];
 fija(c,'fondo',[...clave,cis],c=>{c.imageSmoothingEnabled=false;c.drawImage(ci,0,0,w,h);c.fillStyle='#0a082055';c.fillRect(0,0,w,h);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';if(!Q.aire){S_(c,'suelo'+S.piso.suelo);S_(c,'pared'+S.piso.pared)}});c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(Q.aire){const y1=px(0,0,0)[1];c.imageSmoothingEnabled=false;c.drawImage(Cielo.de(Math.ceil(w/4),Math.ceil(h/8)),0,0,w,y1);window.Salas?.cielo(c,k);c.imageSmoothingEnabled=true;s('sueloA');s('paredA')}else{cristales(c);persiana(c)}c.imageSmoothingEnabled=true;
 const fijo=n=>{const q=ME.fijos[n];sprite(c,'piso/f/'+n,q.slice(1),n==='ventana'?Q.ven:q[0],0,0)};if(Q.ven)fijo('ventana');for(const n of Q.pared)fijo(n);
 const rec=()=>{c.save();c.beginPath();c.rect(...px(0,9,0),AN*k,20*k);c.clip()};rec();
 for(const m of S.piso.m)if(plano(m)&&m!==modo.lleva)mueble(c,m);if(modo.rejilla>0)rejilla(c);
 const l=Q.pie.map(([n,z])=>({z,f:()=>{fijo(n);if(n==='cocina'&&grifo>0){const[a,b]=px(2.4,1.32,.42);c.fillStyle='#9adcf0';c.fillRect(a-k*.02,b,k*.05,k*.24)}}}));
 for(const m of S.piso.m)if(!plano(m)&&m!==modo.lleva)l.push({z:centro(m)[1],f:()=>mueble(c,m)});
 if(S.gato&&!g.fuera)l.push({z:g.z+(g.y>.1?.02:0)+(g.sobre?g.sobre.dz:0),f:()=>gatoEn(c)});
 if(window.Paloma?.a.on)l.push({z:Paloma.a.z,f:()=>Paloma.pinta(c)});
 if(window.Otros)for(const a of Otros.l)l.push({z:a.z+(a.y>.1?.02:0)+(a.sobre?a.sobre.dz:0),f:()=>Otros.pinta(c,a,k,t)});
 for(const x of extra)x.lista?.(l,c,k,t);
 for(const x of extra)x.dentro?.(c,k,t);l.sort((a,b)=>a.z-b.z);for(const q of l)q.f();c.restore();
 fija(c,'marco',clave,c=>{c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';S_(c,'marco')});
 ilumina(c);c.imageSmoothingEnabled=true;c.globalCompositeOperation='lighter';c.globalAlpha=1;
 rec();for(const m of S.piso.m)if(enciende(m)&&med(m.n).l&&m!==modo.lleva&&!tapaGato(m)){c.globalCompositeOperation='source-over';c.globalAlpha=.55+.45*noche();mueble(c,m,1);c.globalCompositeOperation='lighter';const[y,,rgb]=TODO[m.n].luz,[x,z]=centro(m),[A,B]=px(x,y,z),r=k*(.5+.5*noche());c.globalAlpha=.4*noche();const q=c.createRadialGradient(A,B,0,A,B,r);q.addColorStop(0,`rgba(${rgb},.9)`);q.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=q;c.fillRect(A-r,B-r,r*2,r*2)}c.restore();
 c.globalAlpha=1;c.globalCompositeOperation='source-over';if(modo.lleva)fantasma(c);motas(c);if(g.cogido)gatoEn(c);globoEn();window.Visitas?.brilla(c,k,t);window.Acogida?.encima(c,k,t);window.Averias?.encima(c,k,t);window.Duelos?.encima(c,k,t);if(sa().aire)Salas.bombillas(c,k,t);if(sa().aire&&Cielo.llueve())Cielo.gotas(c,0,0,w,h,t,60);window.Amigos?.pinta(c,k,t);window.Otros?.globos(k,w)};
// Si el gato está justo delante, lo encendido no se pinta encima de él
const tapaGato=m=>{if(!S.gato||g.fuera)return false;const[x,z]=centro(m);return g.z>z&&g.z-z<1.6&&Math.abs(g.x-x)<.75&&med(m.n).l&&TODO[m.n].enc};
const rejilla=c=>{c.globalAlpha=.3*modo.rejilla;c.fillStyle='#fff';for(let i=0;i<=CX;i++){const[x,y]=px(i/2,0,0);c.fillRect(x-.5,y,1,LA*SF*k)}for(let i=0;i<=CZ;i++){const[x,y]=px(0,0,i/2);c.fillRect(x,y-.5,AN*k,1)}c.globalAlpha=1};
const fantasma=c=>{const m=modo.lleva,[a,b]=talla(m),ok=cabe(m);for(let z=0;z<b;z++)for(let x=0;x<a;x++){const X=m.x+x,Z=m.z+z,mal=X<0||Z<0||X>=CX||Z>=CZ||(!plano(m)&&tapa[Z*CX+X])||(plano(m)&&!ok),[q,r]=px(X/2,0,Z/2);c.fillStyle=mal?'#ff3b5c90':'#5cf08a88';c.fillRect(q+1,r+1,k/2-2,k*SF/2-2)}
 const v=cam[1];cam[1]+=.12+.03*Math.sin(t*5);c.globalAlpha=ok?1:.7;c.imageSmoothingEnabled=true;mueble(c,m);c.globalAlpha=1;cam[1]=v};

/* ---------- El gato ---------- */
// Piezas sueltas que otros archivos añaden al piso: {paso, lista, dentro, toca, entra}
const extra=[];
const g={x:3.5,y:0,z:6,v:'f',paso:0,ojos:'',cola:0,haz:'quieto',t:0,dura:1.5,ruta:[],sobre:null,cogido:false,salto:null,ciego:2,fuera:false,feliz:0,estira:0};
let hoja=null,hojaDe='',bolas=null,panzas=null;const alGato=()=>{const s=JSON.stringify(S.gato);if(s!==hojaDe&&S.gato){hojaDe=s;hoja=Gatos.hoja(S.gato);bolas=[Poses.bola(S.gato,0),Poses.bola(S.gato,1)];panzas=[Poses.panza(S.gato,0),Poses.panza(S.gato,1)]}return hoja};
const casera=(G,p,a,t)=>Poses.casa(G,p,p==='pan'?Math.sin(t*1.1)>.95?2:.5+.5*Math.sin(t*1.8):p==='estira'?.5+.5*Math.sin(a.t*4):p==='acecha'?a.t*9:p==='bosteza'?Math.sin(Math.min(1,a.t/1.4)*Math.PI):a.t*2.5,a.v==='i'?'i':'d');
const gatoEn=c=>{alGato();const e=ALTO*k/54,[X,Y]=px(g.x+(g.obj&&g.haz==='usa'?window.Enseres?.mueve(g.obj)[0]||0:0),g.y,g.z),tam=Gatos.raza(S.gato).tam||1;c.imageSmoothingEnabled=false;
 if(g.cogido){const o=Poses.cuelga(S.gato,g.estira),q=e*1.12;c.save();c.translate(g.px,g.py);c.rotate(g.giro||0);c.drawImage(o,-22*q,-12*q,44*q,o.height*q);c.restore();return}
 c.globalAlpha=.4;c.fillStyle='#1a0830';const s=1-Math.min(.5,(g.alza||0)*.4);if(g.pose!=='caja'){c.beginPath();c.ellipse(X,Y,k*.36*s,k*.15*s,0,0,7);c.fill()}c.globalAlpha=1;
 const y=Y-(g.alza||0)*CF*k;
 if(g.pose==='bola'){const o=bolas[Math.sin(t*2)>0?1:0],a=e*1.02*tam;c.drawImage(o,X-23*a,y-31*a,44*a,34*a);return}
 if(g.pose==='panza'){const o=panzas[Math.sin(t*4)>0?1:0],a=e*1.05*tam;c.drawImage(o,X-23*a,y-31*a,44*a,34*a);return}
 const cs=g.haz==='lame'?'lava':Poses.CASA[g.pose]?g.pose:'';if(cs){const b=e*tam,ap=g.aplasta||0;c.drawImage(casera(S.gato,cs,g,t),X-30*b*(1+ap),y-52.5*b*(1-ap),60*b*(1+ap),54*b*(1-ap));return}
 const v={f:0,e:1,d:2,i:3}[g.v],col=g.haz==='anda'||g.anda?[0,1,2,3][Math.floor(g.haz==='anda'?g.paso:t*(g.anda>1?14:7))%4]:g.feliz>0||g.ojos==='feliz'?7:g.ojos==='cerrados'||g.ciego<0?6:Math.sin(t*2.1)>.3?4:Math.sin(t*2.1)<-.3?5:0;
 if(g.pose==='caja'){const b=e*tam;c.drawImage(hoja,col*44,0,44,36,X-22*b,y-34*b+(g.asoma||0)*b,44*b,36*b);const m=g.sobre?.m;if(m){const q=med('cajad');c.imageSmoothingEnabled=true;const[x,z]=centro(m);sprite(c,'piso/m/cajad',q.m[0],x,0,z)}return}
 const b=e*tam,ap=g.aplasta||0;c.drawImage(hoja,col*44,v*54,44,54,X-22*b*(1+ap),y-52.5*b*(1-ap),44*b*(1+ap),54*b*(1-ap))};
const celda=(x,z)=>[lim(Math.floor(x*2),0,CX-1),lim(Math.floor(z*2),0,CZ-1)];
// Camino más corto entre casillas libres
const camino=(ax,az,bx,bz)=>{const a=celda(ax,az),b=celda(bx,bz),I=(x,z)=>z*CX+x,ini=I(...a),fin=I(...b),de=new Int16Array(CX*CZ).fill(-1),q=[ini];de[ini]=ini;let ok=false;while(q.length){const n=q.shift();if(n===fin){ok=true;break}const x=n%CX,z=n/CX|0;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+i,Z=z+j;if(X<0||Z<0||X>=CX||Z>=CZ)continue;const m=I(X,Z);if(de[m]>=0||tapa[m]&&m!==fin||evita(X,Z)&&m!==fin)continue;if(i&&j&&(tapa[I(X,z)]||tapa[I(x,Z)]))continue;de[m]=n;q.push(m)}}
 if(!ok)return null;const r=[];let n=fin;while(n!==ini){r.unshift([(n%CX+.5)/2,((n/CX|0)+.5)/2]);n=de[n]}return r};
const evita=(x,z)=>S.manias.includes('alfombra')&&S.piso.m.some(m=>plano(m)&&(()=>{const[a,b]=talla(m);return x>=m.x&&x<m.x+a&&z>=m.z&&z<m.z+b})());
// La casilla libre más cercana a un punto, desde la que se pueda llegar
const libre=(x,z)=>{const[a,b]=celda(x,z);if(!tapa[b*CX+a])return[x,z];let me=null,d=1e9;for(let j=0;j<CZ;j++)for(let i=0;i<CX;i++)if(!tapa[j*CX+i]){const q=Math.hypot((i+.5)/2-x,(j+.5)/2-z)+(j<b?.25:0)+((camino(g.x,g.z,(i+.5)/2,(j+.5)/2)||tapa[celda(g.x,g.z)[1]*CX+celda(g.x,g.z)[0]])?0:0);if(q<d){d=q;me=[(i+.5)/2,(j+.5)/2]}}return me};
const baja=()=>{if(!g.sobre&&g.y<.05)return false;const q=libre(g.x,g.z+(g.y>1?.8:.5))||[3.5,6];brinca(q[0],0,q[1],()=>{});g.sobre=null;g.pose='';return true};
const brinca=(x,y,z,luego)=>{g.tras=null;if(Poses.CASA[g.pose])g.pose='';const d=Math.hypot(x-g.x,z-g.z);g.salto={de:[g.x,g.y,g.z],a:[x,y,z],t:0,d:.28+d*.12+Math.abs(y-g.y)*.08,al:.35+Math.max(0,y-g.y)*.3,luego};g.haz='salta';if(Math.abs(x-g.x)>.2)g.v=x>g.x?'d':'i';Sonido.salto()};
const quieto=(d=azar(1.2,3.5))=>{g.tras=null;if(Poses.CASA[g.pose])g.pose='';g.haz='quieto';g.t=0;g.dura=d;g.ojos=''};
const ve=(x,z,luego)=>{g.tras=null;const va=()=>{const q=libre(x,z);if(!q)return quieto();const r=camino(g.x,g.z,...q);if(!r){// encerrado: se cuela de un salto
   brinca(q[0],0,q[1],()=>{luego?luego():quieto()});return}g.ruta=r;if(!tapa[celda(x,z)[1]*CX+celda(x,z)[0]]&&r.length)r[r.length-1]=[x,z];g.haz='anda';g.luego=luego;g.t=0};
 if(g.sobre||g.y>.05){const q=libre(g.x,g.z+.6)||[3.5,6];g.sobre=null;g.pose='';brinca(q[0],0,q[1],va)}else{g.pose='';va()}};
// Usar un mueble: se acerca, salta si hace falta y se coloca
const usa=(m,u,luego)=>{u??=elige(TODO[m.n].usos);if(!u)return quieto();const[cx,cz]=centro(m),[dx,dz]=gira(m,u.x,u.z),x=cx+dx,z=cz+dz,lleno=()=>window.Otros?.l.some(a=>Math.hypot(a.x-x,a.z-z)<.4&&Math.abs(a.y-u.y)<.4);if(lleno())return quieto(1);const pon=()=>{if(!S.piso.m.includes(m)||lleno()){quieto(.5);g.sobre=null;if(g.y>.05)baja();return}g.haz='usa';g.t=0;g.dura=azar(...u.t);g.obj=m;g.uso=u;g.sitio='';g.pose=u.pose==='bola'||u.pose==='caja'||u.pose==='panza'?u.pose:u.pose==='f'&&!['taza','teclea','piano','billar','robot','vuela','trono'].includes(u.hace)&&Math.random()<.55?'pan':'';const q=u.pose;if(q==='lado')g.v=cx>g.x?'d':'i';else if(q==='corre')g.v=['d','f','i','e'][m.g%4];else if(q==='e'||q==='f'){g.v=['f','i','e','d'][m.g%4];if(q==='e')g.v={f:'e',e:'f',d:'i',i:'d'}[g.v]}g.ojos=q==='bola'?'cerrados':'';Usos.empieza(u.hace,m,g);luego?.()};
 if(u.y>0){const[a,b]=talla(m),fx=cx+(g.x<cx?-1:1)*(a/4+.3),q=[[cx,cz+b/4+.3],[fx,cz]].map(p=>libre(...p)).filter(Boolean).sort((p,q)=>Math.hypot(p[0]-cx,p[1]-cz)-Math.hypot(q[0]-cx,q[1]-cz))[0];if(!q)return quieto();ve(q[0],q[1],()=>brinca(x,u.y,z,()=>{g.sobre={m,dz:Math.max(0,cz-z)+.03};pon()}))}else ve(lim(x,.25,AN-.25),lim(z,.25,LA-.25),pon)};
// Sitios fijos de la pared del fondo
const SITIO={ventana:{x:2.0,y:.95,z:.62,v:'e',pose:'',t:[8,16],hace:'ventana'},fregadero:{x:2.4,y:.92,z:.5,v:'f',pose:'bola',t:[14,26],hace:'duerme'},nevera:{x:.5,y:1.92,z:.45,v:'f',pose:'',t:[7,14],hace:'alto'},
 banco:{x:3.5,y:.62,z:.5,v:'f',pose:'bola',t:[16,30],hace:'duerme'},mira:{x:3.1,y:.62,z:.35,v:'e',pose:'',t:[8,16],hace:'ventana'},armario:{x:5.4,y:2.58,z:.5,v:'f',pose:'',t:[7,14],hace:'alto'},
 pretil:{x:5.2,y:1.05,z:-.02,v:'e',pose:'',t:[10,18],hace:'tejados'},palomar:{x:1.25,y:2.38,z:.45,v:'f',pose:'',t:[7,13],hace:'palomar'}};
const VAN={estudio:[['ventana',1.6],['nevera',.7],['fregadero',0]],cuarto:[['banco',1.2],['mira',1.5],['armario',.8]],azotea:[['pretil',2],['palomar',1.3]]};
const sube=(n,luego)=>{const u=SITIO[n];ve(u.x,1.35,()=>brinca(u.x,u.y,u.z,()=>{g.sobre={dz:.05};g.haz='usa';g.t=0;g.dura=azar(...u.t);g.obj=null;g.uso=u;g.sitio=n;g.pose=u.pose;g.v=u.v;g.ojos=u.pose==='bola'?'cerrados':'';Usos.empieza(u.hace,null,g);luego?.()}))};
const decide=()=>{g.llevado=0;if(g.pose==='panza'||Poses.CASA[g.pose]||g.haz==='quieto'&&g.pose==='bola'){g.pose='';g.ojos=''}ocupa();if(window.Amigos?.fijo())return;const l=[],q=(w,f)=>w>0&&l.push([w,f]),n=S.nec,cu=de('cuenco');if(modo.panel){q(2,()=>quieto(3));q(1,()=>ve(azar(.6,AN-.6),azar(1.5,LA-.5)))}else{
 if(cu&&n.ham<70&&S.lleno>0)q(n.ham<45?30:8,()=>come(cu));if(cu&&n.ham<40&&S.lleno<=0)q(3,()=>pide(cu));
 for(const m of S.piso.m)if(!m.emb)for(const u of TODO[m.n].usos||[]){let w=u.w;if(u.hace==='duerme')w*=n.ene<35?6:n.ene<65?1.4:.35;if(['tele','baila','calor'].includes(u.hace)&&!m.on)w*=.12;if(u.hace==='calor'&&n.ene<60)w*=1.6;if(u.hace==='corre')w*=n.ene>50?1:.1;if(['sofa','caja'].includes(u.hace)&&n.ani<50)w*=1.3;w*=(window.Alma?.gusto?.(m.n,u.hace,m)??1)*Caracter.gusto(m.n,u.hace);q(w,()=>usa(m,u))}
 for(const[s,p]of VAN[S.sala]||VAN.estudio)q(s==='fregadero'?n.ene<60?.7:.15:s==='banco'&&n.ene<60?p*2:p,()=>sube(s));
 q(2.4,()=>ve(azar(.5,AN-.5),azar(1.6,LA-.4)));q(1.3,()=>quieto(azar(2,5)));q(1,()=>Vivo.lava());if(n.ene>55)q(.5,()=>loco());window.Humor?.hace(q,Piso);window.Caracter?.hace(q,Piso);window.Trucos?.hace(q,Piso);window.Vivo?.hace(q,Piso);if(S.aco)window.Acogida?.hace(q,{o:S,p:g,ve:(x,z,f,p)=>{if(p)g.prisa=p;ve(x,z,f)},quieto,usa,di});window.Trastos?.hace(q);window.Amigos?.hace(q)}
 let s=Math.random()*l.reduce((a,b)=>a+b[0],0);for(const[w,f]of l)if((s-=w)<=0)return f();quieto()};
// La carrera de las once, a cualquier hora
const loco=(n=5)=>{S.nec.ene=Math.max(8,S.nec.ene-.7);S.nec.hig=Math.max(6,S.nec.hig-.5);if(n<1){quieto(2);Sonido.miau(1);return}g.prisa=2.6;ve(azar(.5,AN-.5),azar(1.6,LA-.4),()=>loco(n-1))};
const come=m=>{const[x,z]=centro(m);ve(x+(g.x<x?-.42:.42),z+.02,()=>{g.haz='come';g.t=0;g.dura=3.2;g.v=x>g.x?'d':'i';g.boc=0})};
const pide=m=>{const[x,z]=centro(m);ve(x+(g.x<x?-.42:.42),z+.1,()=>{quieto(4);g.v='f';di(elige(Frases.cuenco));Sonido.miau()})};
const paso=dt=>{t+=dt;if(S.gato)Juego.nec?.(dt);const q=Piso.pers??=S.persiana;Piso.pers=Math.abs(S.persiana-q)<.02?S.persiana:q+(S.persiana-q)*Math.min(1,dt*9);
 grifo=Math.max(0,grifo-dt);modo.rejilla=lim(modo.rejilla+(modo.panel?dt:-dt)*4);
 for(const m of S.piso.m){if(m.bota>0)m.bota-=dt;if(m.tiembla>0)m.tiembla-=dt;if(m.cae>0&&(m.cae-=dt*11)<=0){m.cae=0;m.bota=.45;Sonido.golpe();Juego.vibrar(40);const[x,z]=centro(m);suelta('mota',x,.1,z,8,{c:'#e8d0a8'})}}
 for(const p of part){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=p.g*dt}part=part.filter(p=>p.t<p.d);
 if(S.radio&&Sonido.si&&sa()===SAL.estudio&&Math.random()<dt*.8)suelta('notas',2.98,1.5,.3,1,{c:elige(['#4fe3ec','#c89aff','#ffd23f']),v:.6});
 if(S.gato&&!g.fuera)gatoPaso(dt);window.Alma?.paso?.(dt,t);window.Paloma?.paso(dt);window.Otros?.paso(dt);window.Visitas?.paso(dt);for(const x of extra)x.paso?.(dt);window.Amigos?.paso(dt);window.Capricho?.paso(dt);window.Humor?.paso(dt);if(S.gato&&S.nec.hig<30&&!g.fuera&&Math.random()<dt*1.6)suelta('mota',g.x,1.1,g.z,1,{c:elige(['#9ab83a','#6a8a2a']),v:.7});
 if(sigue&&zoom>1.05&&!g.cogido){const Y=g.z*SF-g.y*CF-.5,v=Math.min(1,dt*2.5);cam[0]+=(g.x-cam[0])*v;cam[1]+=(Y-cam[1])*v;encaja()}
 if(globo.t>0&&(globo.t-=dt)<=0)$('globo').classList.remove('v')};
const gatoPaso=dt=>{g.ciego-=dt;if(g.ciego<-.13)g.ciego=azar(2,5.5);g.feliz=Math.max(0,g.feliz-dt);g.aplasta=(g.aplasta||0)*Math.max(0,1-dt*10);
 if(g.cogido){g.estira+=(1-g.estira)*Math.min(1,dt*7);g.vg=((g.vg||0)-(g.giro||0)*70*dt)*Math.max(0,1-dt*3);g.giro=lim((g.giro||0)+g.vg*dt,-.7,.7);return}g.estira=0;g.t+=dt;
 if(g.haz==='salta'){const s=g.salto;s.t+=dt/s.d;const q=lim(s.t);for(const[i,a]of[[0,'x'],[1,'y'],[2,'z']])g[a]=s.de[i]+(s.a[i]-s.de[i])*(i===1?ease(q):q);g.alza=Math.sin(q*Math.PI)*s.al;if(q>=1){g.alza=0;g.aplasta=.16;g.haz='quieto';g.t=0;g.dura=.4;Sonido.plof();const f=s.luego;g.salto=null;f?.()}return}
 if(g.haz==='anda'){const v=(g.prisa||1.25)*dt*(S.nec.ene<25?.7:1);let[x,z]=g.ruta[0]||[g.x,g.z];const d=Math.hypot(x-g.x,z-g.z);g.paso+=dt*(g.prisa?14:7.5);const p=Math.floor(g.paso);if(p!==g.up){g.up=p;if(p%2===0){Sonido.paso(0,p%4);rastro()}}
  if(d<=v||!g.ruta.length){g.x=x;g.z=z;g.ruta.shift();if(!g.ruta.length){g.prisa=0;const f=g.luego;g.luego=null;quieto(.4);f?.()}}else{g.x+=(x-g.x)/d*v;g.z+=(z-g.z)/d*v;g.v=Math.abs(x-g.x)*1.05>Math.abs(z-g.z)?x>g.x?'d':'i':z>g.z?'f':'e'}return}
 if(g.haz==='usa')Usos.sigue(g.uso.hace,g.obj,g,dt);
 if(g.haz==='come'){const n=Math.floor(g.t/.4);if(n!==g.boc){g.boc=n;Sonido.bocado();g.aplasta=.07;suelta('mota',g.x+(g.v==='d'?.4:-.4),.2,g.z,2,{c:'#d08a4a',g:3,an:.3})}if(g.t>g.dura){const f=Math.min(S.lleno,40);S.lleno=Math.max(0,S.lleno-f);Juego.da('ham',f);g.feliz=1.4;quieto(2)}return}
 if(g.haz==='lame'&&Math.floor(g.t*2.5)%2!==g.lam){g.lam=Math.floor(g.t*2.5)%2;g.aplasta=.05}
 if(g.t>g.dura){const f=g.tras;g.tras=null;if(f&&g.haz==='quieto'){g.pose='';g.ojos='';return f()}if(g.haz==='usa'){Usos.acaba(g.uso.hace,g.obj,g);if(g.uso.hace==='duerme'&&Math.random()<.8&&window.Vivo?.despierta())return}g.ojos='';if(!g.uso||g.haz!=='usa'||Math.random()<.85||g.uso.hace==='duerme')decide();else g.t=0}};
const rastro=()=>{const r=S.gato.lleva?.ras,p=r&&Gatos.ROPA[r];if(p)suelta(r,g.x,.05,g.z,1,{c:elige(p.c),v:.2,an:.4})};
/* ---------- Lo que dice ---------- */
const globo={t:0};const di=(txt,s=2.8)=>{if(!S.gato||!txt)return;Juego.recuerda(txt);txt=Juego.gen(txt);txt=window.Acogida?.voz(S,txt)??txt;if(window.Otros?.l.some(a=>a.dicho>0))return;window.Amigos?.dice(txt);const e=$('globo');e.textContent=txt;globo.t=s+txt.length*.025;e.classList.remove('v');void e.offsetWidth;e.classList.add('v')};
const globoEn=()=>{if(globo.t<=0)return;const e=$('globo'),al=g.pose==='bola'||g.pose==='panza'?.8:g.pose==='pan'||g.pose==='acecha'||g.pose==='estira'?1.25:g.pose==='caja'?1.15:1.6,[X,Y]=g.cogido?[g.px,g.py-10]:px(g.x,g.y,g.z).map((v,i)=>i?v-(al+(g.alza||0)*CF)*k*(Gatos.raza(S.gato).tam||1):v),a=e.offsetWidth/2+8,x=lim(X,a,w-a);e.style.transform=`translate(${Math.round(x-a+8)}px,${Math.round(Math.max(70,Y-e.offsetHeight-14))}px)`;e.style.setProperty('--dx',Math.round(lim(X-x,-a+26,a-26))+'px')};
/* ---------- Tocar ---------- */
const lz=document.createElement('canvas');lz.width=lz.height=1;const lc=lz.getContext('2d',{willReadFrequently:true});
const toca=(ruta,q,X,Y,x,z)=>{const i=img(ruta);if(!i)return false;const[a,b,al,ox,oy]=q.length===5?q:[0,...q],[A,B]=px(x,0,z),e=U/k,u=(X-A)*e+ox,v=(Y-B)*e+oy;if(u<0||v<0||u>=b||v>=al)return false;lc.clearRect(0,0,1,1);lc.drawImage(i,a+u|0,v|0,1,1,0,0,1,1);return lc.getImageData(0,0,1,1).data[3]>190};
const que=(X,Y,solo)=>{if(!solo&&window.Paloma?.toca(X,Y))return{pal:1};
 if(!solo)for(const x of extra){const f=x.toca?.(X,Y,k);if(f)return{ex:f}}
 if(!solo&&S.gato&&!g.fuera){const[a,b]=px(g.x,g.y,g.z),al=(g.pose==='bola'||g.pose==='panza'?.9:1.5)*k;if(Math.abs(X-a)<k*.55+6&&Y<b+10&&Y>b-al-8)return{gato:1}}
 {const a=!solo&&window.Otros?.toca(X,Y,k);if(a)return{otro:a}}
 const l=S.piso.m.map(m=>({m,z:plano(m)?-1:centro(m)[1]})).sort((a,b)=>b.z-a.z);for(const{m}of l){const n=m.emb?'cajac':m.n,q=med(n).m;if(toca('piso/m/'+n,q[m.emb?0:m.g%q.length],X,Y,...centro(m)))return{m}}
 if(solo)return{};const Q=sa();for(const n of[...Q.pie.map(q=>q[0]),...Q.pared,...(Q.ven?['ventana']:[])]){const q=ME.fijos[n];if(toca('piso/f/'+n,q.slice(1),X,Y,n==='ventana'?Q.ven:q[0],0)){if(n==='cocina'){const x=mundo(X,Y)[0];return{f:x>2.72?'radio':x>1.95?'grifo':'olla'}}return{f:n}}}
 const[x0,y0]=Q.ven?px(Q.ven-1.3,3,0):px(0,1.1,0),[x1,y1]=Q.ven?px(Q.ven+1.3,1.2,0):px(AN,.1,0);if(X>x0&&X<x1&&Y>y0&&Y<y1)return{f:Q.ven?'ventana':'pretil'};
 const[x,z]=mundo(X,Y);return Math.abs(x-AN/2)<.9&&z>=LA-.22&&z<LA+.7?{f:'felpudo'}:x>0&&x<AN&&z>0&&z<LA?{suelo:[x,z]}:{}};
const dedos=new Map();let ini=null,pinza=0,movido=false;
const al=e=>Juego.viva==='piso'&&e;
Juego.lienzo.addEventListener('pointerdown',e=>{if(!al(e))return;const p=punto(e);dedos.set(e.pointerId,p);try{Juego.lienzo.setPointerCapture(e.pointerId)}catch{}
 if(dedos.size===2){const[a,b]=[...dedos.values()];pinza=Math.hypot(a[0]-b[0],a[1]-b[1])/zoom;ini=null;if(g.cogido)sueltaGato(...p,1);return}
 movido=false;ini={p,q:que(...p,!!modo.panel||!!window.Duelos?.busca),t:performance.now(),cam:[...cam]};if(modo.panel)window.Decorar?.abajo?.(p,ini.q)});
Juego.lienzo.addEventListener('pointermove',e=>{if(!al(e)||!dedos.has(e.pointerId))return;const p=punto(e);dedos.set(e.pointerId,p);
 if(dedos.size===2){const[a,b]=[...dedos.values()],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,m=[(mx-w/2)/k+cam[0],(my-h/2)/k+cam[1]];zoom=lim(Math.hypot(a[0]-b[0],a[1]-b[1])/pinza,1,3.4);k=base*zoom;cam=[m[0]-(mx-w/2)/k,m[1]-(my-h/2)/k];sigue=zoom>1.05;movido=true;encaja();return}
 if(!ini)return;const dx=p[0]-ini.p[0],dy=p[1]-ini.p[1];if(!movido&&Math.hypot(dx,dy)<9)return;
 if(modo.panel){movido=true;if(window.Decorar?.mueve?.(p))return}
 if(!movido&&ini.q.gato){movido=true;coge(p)}movido=true;
 if(g.cogido){g.vg=(g.vg||0)-(p[0]-g.px)*.05;g.px=p[0];g.py=p[1]}else if(zoom>1.02){sigue=false;cam=[ini.cam[0]-dx/k,ini.cam[1]-dy/k];encaja()}});
const arriba=e=>{if(!dedos.has(e.pointerId))return;const p=dedos.get(e.pointerId);dedos.delete(e.pointerId);if(!al(e)){if(g.cogido)sueltaGato(...p,1);ini=null;return}if(modo.panel){window.Decorar?.arriba?.(p,ini?.q,movido);ini=null;return}if(g.cogido)return sueltaGato(...p);if(!ini||movido){ini=null;return}const q=ini.q;ini=null;pulsa(q,p)};
Juego.lienzo.addEventListener('pointerup',arriba);Juego.lienzo.addEventListener('pointercancel',arriba);
Juego.lienzo.addEventListener('wheel',e=>{if(!al(e))return;zoom=lim(zoom*(e.deltaY<0?1.12:.89),1,3.4);encaja()},{passive:true});
const coge=p=>{if(S.queja&&Math.random()<.5){Sonido.bufido();di('A mí no me toques.');g.v='e';return}g.cogido=true;g.tras=null;g.llevado=0;g.sobre=null;g.pose='';g.haz='quieto';g.ojos='';g.px=p[0];g.py=p[1];g.giro=0;g.vg=0;g.estira=.15;Sonido.miau();Juego.vibrar(14);if(!S.pistas.coge){S.pistas.coge=1;Juego.guarda()}};
const sueltaGato=(X,Y,ya)=>{g.cogido=false;ocupa();const q=que(X,Y+k*.5,1).m||que(X,Y,1).m;g.giro=0;g.aplasta=.2;Sonido.plof();Juego.vibrar(10);if(q&&!ya&&!q.emb){const[cx,cz]=centro(q);
   if(q.n==='banera'&&!Juego.enRed){g.x=cx;g.z=cz+.9;g.y=0;quieto(1);return Juego.pasa('cerca',{modo:'bana'})}
   if(q.n==='cuenco'&&S.lleno>0){const l=libre(cx,cz+.6);[g.x,g.z]=l;g.y=0;return come(q)}
   g.llevado=1;const u=(TODO[q.n].usos||[]).slice().sort((a,b)=>(b.y||0)-(a.y||0)||b.w-a.w).find(u=>u.hace!=='duerme'||S.nec.ene<85)||TODO[q.n].usos?.[0];if(u){const l=libre(cx,cz+.7)||[3.5,6];const[dx,dz]=gira(q,u.x,u.z);[g.x,g.z]=u.y>0?[cx+dx,cz+dz]:l;g.y=u.y>0?u.y+.3:0;if(u.y>0){brinca(cx+dx,u.y,cz+dz,()=>{g.sobre={m:q,dz:Math.max(0,-dz)+.03};g.haz='usa';g.t=0;g.dura=azar(...u.t);g.obj=q;g.uso=u;g.pose=u.pose==='bola'||u.pose==='caja'?u.pose:'';g.v='f';g.ojos=g.pose==='bola'?'cerrados':'';Usos.empieza(u.hace,q,g)});return}return usa(q,u)}}
 const[x,z]=mundo(X,Y+k*.9),l=libre(lim(x,.3,AN-.3),lim(z,.8,LA-.3))||[3.5,6];g.x=l[0];g.z=l[1];g.y=0;g.alza=0;quieto(1.6);if(Math.random()<.4)di(elige(Frases.suelto))};
const pulsa=(q,p)=>{Juego.vibrar(6,1);if(Juego.enRed)return Amigos.pulsa(q);if(!S.gato&&!q.m?.emb&&!q.f){const c=de('caja')||S.piso.m.find(m=>m.emb);Sonido.toque();if(c)c.tiembla=.5;return}if(q.pal)return Paloma.susto();if(q.ex)return q.ex();if(q.otro)return q.otro.toca(q.otro);if(q.gato)return Usos.tocaGato();if(q.m)return Usos.mueble(q.m);if(q.f)return Usos.fijo(q.f);if(q.suelo&&S.gato&&!g.fuera){const[x,z]=q.suelo;Sonido.toque();suelta('mota',x,.05,z,5,{c:'#ffe98a',v:.6});Usos.llama(x,z)}};
const entra=()=>{ocupa();for(const x of extra)x.entra?.();encaja();document.documentElement.dataset.piso='';if(S.gato&&g.haz==='quieto')g.t=0;if(Juego.sigueDormido){Juego.sigueDormido=0;const m=familia('cama')[0]||familia('sofa')[0];if(m){const u=TODO[m.n].usos.find(u=>u.hace==='duerme'),[a,b]=centro(m),[dx,dz]=gira(m,u.x,u.z);Object.assign(g,{x:a+dx,y:u.y,z:b+dz,haz:'usa',t:0,dura:30,obj:m,uso:u,pose:'bola',v:'f',ojos:'cerrados',ruta:[],salto:null,luego:null,alza:0,hondo:1,sobre:{m,dz:Math.max(0,-dz)+.03}})}}Musica.en('casa')};
E.piso={paso,pinta,mide,entra,sale(){$('globo').classList.remove('v');window.Otros?.calla();globo.t=0;dedos.clear();ini=null;if(g.cogido){g.cogido=false;quieto()}}};
// Todas las imágenes del piso, antes de entrar
const lista=()=>[...['suelo'+S.piso.suelo,'pared'+S.piso.pared,'marco',...(sa().aire?['sueloA','paredA']:[])].map(n=>'piso/s/'+n),...[...sa().pie.map(q=>q[0]),...sa().pared,'ventana'].map(n=>'piso/f/'+n),...['caja','cajac','cajad','cuenco','cuenco0'].map(n=>'piso/m/'+n),...(S.piso.m.some(m=>m.n==='robot')?['piso/m/robot0','piso/m/robotd']:[]),...S.piso.m.flatMap(m=>['piso/m/'+m.n,...(med(m.n).l?['piso/m/'+m.n+'-luz']:[])])];
return{extra,casera,entrar:()=>entra(),tapaCaja(c){const m=de('caja');if(!m)return;c.imageSmoothingEnabled=true;const[x,z]=centro(m);sprite(c,'piso/m/cajad',med('cajad').m[0],x,0,z)},camino,gira,g,modo,di,usa,sube,ve,quieto,decide,loco,baja,suelta,ocupa,cabe,hueco,de,familia,centro,talla,plano,med,px,mundo,encaja,mide:()=>mide(w,h),alGato,come,brinca,libre,SITIO,enciende,abreGrifo:s=>grifo=s,get grifo(){return grifo},carga:()=>Promise.all(lista().map(carga)),get k(){return k},get zoom(){return zoom},set zoom(v){zoom=v;encaja()},que,CX,CZ,AN,LA,get t(){return t},globoFuera(){globo.t=0;$('globo').classList.remove('v')}}})();
