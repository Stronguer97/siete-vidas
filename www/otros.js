/* Otros gatos en el piso: visitas, amigos y compañeros. Andan por el mismo suelo y usan los mismos muebles que el tuyo. */
window.Otros=(()=>{
const{S,$,lim,azar,elige,ease}=Juego,{TODO}=Catalogo,ALTO=1.573,CF=Math.cos(50*Math.PI/180),l=[];
const crea=(G,o={})=>{const e=document.createElement('div');e.className='globo';$('juego').insertBefore(e,$('aviso'));
 const a={G,x:3.5,y:0,z:11.5,v:'e',paso:0,haz:'quieto',t:0,dura:1,ruta:[],sobre:null,obj:null,pose:'',ojos:'',ciego:3,feliz:0,aplasta:0,alza:0,salto:null,luego:null,prisa:0,dicho:0,hoja:Gatos.hoja(G),bolas:[Poses.bola(G,0),Poses.bola(G,1)],e,tam:Gatos.raza(G).tam||1,...o};
 a.di=(t,s=3)=>{t=Juego.gen(t,a.G);Piso.globoFuera();for(const b of l)if(b!==a){b.dicho=0;b.e.classList.remove('v')}e.textContent=t;a.dicho=s+t.length*.03;e.classList.remove('v');void e.offsetWidth;e.classList.add('v')};
 a.viste=()=>{a.panza=null;a.hoja=Gatos.hoja(a.G);a.bolas=[Poses.bola(a.G,0),Poses.bola(a.G,1)]};
 a.quieto=(d=azar(1.5,3.5))=>{a.haz='quieto';a.t=0;a.dura=d;a.ojos='';if(Poses.CASA[a.pose]&&!a.remoto)a.pose=''};
 a.brinca=(x,y,z,f)=>{const d=Math.hypot(x-a.x,z-a.z);a.salto={de:[a.x,a.y,a.z],a:[x,y,z],t:0,d:.28+d*.12+Math.abs(y-a.y)*.08,al:.35+Math.max(0,y-a.y)*.3,f};a.haz='salta';if(Math.abs(x-a.x)>.2)a.v=x>a.x?'d':'i';Sonido.salto()};
 a.ve=(x,z,f,prisa=0)=>{const va=()=>{const q=Piso.libre(x,z);if(!q)return f?.();const r=Piso.camino(a.x,a.z,...q);if(!r)return a.brinca(q[0],0,q[1],()=>f?f():a.quieto());a.ruta=r;a.haz='anda';a.luego=f;a.prisa=prisa;a.t=0};
  a.obj=null;if(a.sobre||a.y>.05){const q=Piso.libre(a.x,a.z+.6)||[3.5,6];a.sobre=null;a.pose='';a.ojos='';a.brinca(q[0],0,q[1],va)}else{a.pose='';a.ojos='';va()}};
 // Se pone delante de un mueble y lo mira
 a.mira=(m,f)=>{const[cx,cz]=Piso.centro(m),[,b]=Piso.talla(m);a.ve(cx+azar(-.2,.2),cz+b/4+.35,()=>{a.quieto(4);a.v=Math.abs(cx-a.x)>.7?cx>a.x?'d':'i':'e';f?.()})};
 a.usa=(m,u,f)=>{u??=elige(TODO[m.n].usos||[]);if(!u)return f?.();const[cx,cz]=Piso.centro(m),[dx,dz]=Piso.gira(m,u.x,u.z),x=cx+dx,z=cz+dz;const pon=()=>{if(!S.piso.m.includes(m))return a.quieto();a.haz='usa';a.t=0;a.dura=azar(...u.t);a.obj=m;a.pose=u.pose==='bola'||u.pose==='caja'||u.pose==='panza'?u.pose:u.pose==='f'&&Math.random()<.5?'pan':'';a.v=u.pose==='lado'?cx>a.x?'d':'i':u.pose==='e'?'e':'f';a.ojos=a.pose==='bola'?'cerrados':'';f?.()};
  if(u.y>0){const[,b]=Piso.talla(m),q=Piso.libre(cx,cz+b/4+.3);if(!q)return a.quieto();a.ve(q[0],q[1],()=>a.brinca(x,u.y,z,()=>{a.sobre={m,dz:Math.max(0,cz-z)+.04};pon()}))}else a.ve(lim(x,.25,Piso.AN-.25),lim(z,.25,Piso.LA-.25),pon)};
 a.fuera=()=>{const i=l.indexOf(a);if(i>=0)l.splice(i,1);e.remove()};
 l.push(a);return a};
const uno=(a,dt)=>{a.ciego-=dt;if(a.ciego<-.13)a.ciego=azar(2,5.5);a.feliz=Math.max(0,a.feliz-dt);a.aplasta*=Math.max(0,1-dt*10);a.t+=dt;if(a.dicho>0&&(a.dicho-=dt)<=0)a.e.classList.remove('v');
 if(a.remoto){const r=a.r;if(!r)return;const d=Math.hypot(r.x-a.x,r.z-a.z),q=d>3?1:Math.min(1,dt*11);a.x+=(r.x-a.x)*q;a.y+=(r.y-a.y)*q;a.z+=(r.z-a.z)*q;a.alza+=(r.alza-a.alza)*q;a.sobre=r.y>.1?{dz:r.dz}:null;a.v=a.v2;a.pose=a.pose2;const v=d*q/dt;a.haz=v>.35&&r.alza<.05&&r.y<.1?'anda':'quieto';if(a.haz==='anda')a.paso+=dt*(v>2?13:7.5);if(a.pose==='bola'&&Math.random()<dt*.6)Piso.suelta('z',a.x+.3,a.y+.7,a.z,1,{v:.6});return}
 if(a.haz==='salta'){const s=a.salto;s.t+=dt/s.d;const q=lim(s.t);a.x=s.de[0]+(s.a[0]-s.de[0])*q;a.y=s.de[1]+(s.a[1]-s.de[1])*ease(q);a.z=s.de[2]+(s.a[2]-s.de[2])*q;a.alza=Math.sin(q*Math.PI)*s.al;if(q>=1){a.alza=0;a.aplasta=.16;a.quieto(.4);Sonido.plof();const f=s.f;a.salto=null;f?.()}return}
 if(a.haz==='anda'){const v=(a.prisa||1.3)*dt,[x,z]=a.ruta[0]||[a.x,a.z],d=Math.hypot(x-a.x,z-a.z);a.paso+=dt*(a.prisa?13:7.5);if(d<=v||!a.ruta.length){a.x=x;a.z=z;a.ruta.shift();if(!a.ruta.length){const f=a.luego;a.luego=null;a.quieto(.5);f?.()}}else{a.x+=(x-a.x)/d*v;a.z+=(z-a.z)/d*v;a.v=Math.abs(x-a.x)*1.05>Math.abs(z-a.z)?x>a.x?'d':'i':z>a.z?'f':'e'}return}
 if(a.haz==='usa'&&a.pose==='bola'&&Math.random()<dt*.6)Piso.suelta('z',a.x+.3,a.y+.7,a.z,1,{v:.6});
 if(a.t>a.dura){a.ojos='';a.sig?a.sig(a):a.quieto()}};
const paso=dt=>{for(const a of[...l])uno(a,dt)};
const pinta=(c,a,k,t)=>{if(a.oculto)return;const e=ALTO*k/54,[X,Y]=Piso.px(lim(a.x,.42,Piso.AN-.42),a.y,a.z);c.imageSmoothingEnabled=false;c.globalAlpha=.4;c.fillStyle='#1a0830';const s=1-Math.min(.5,a.alza*.4);if(a.pose!=='caja'){c.beginPath();c.ellipse(X,Y,k*.36*s,k*.15*s,0,0,7);c.fill()}c.globalAlpha=a.alfa??1;const y=Y-a.alza*CF*k,b=e*a.tam;
 if(a.pose==='bola'){const q=b*1.02;c.drawImage(a.bolas[Math.sin(t*2+a.tam*9)>0?1:0],X-23*q,y-31*q,44*q,34*q);c.globalAlpha=1;return}
 if(a.pose==='panza'){const q=b*1.05;c.drawImage(a.panza??=Poses.panza(a.G,0),X-23*q,y-31*q,44*q,34*q);c.globalAlpha=1;return}
 if(Poses.CASA[a.pose]){const p=a.aplasta;c.drawImage(Piso.casera(a.G,a.pose,a,t),X-30*b*(1+p),y-52.5*b*(1-p),60*b*(1+p),54*b*(1-p));c.globalAlpha=1;return}
 const v={f:0,e:1,d:2,i:3}[a.v],w=Math.sin(t*2.1+2),col=a.haz==='anda'?Math.floor(a.paso)%4:a.feliz>0?7:a.ojos==='cerrados'||a.ciego<0?6:w>.3?4:w<-.3?5:0,p=a.aplasta;
 if(a.pose==='caja'){c.drawImage(a.hoja,col*44,0,44,36,X-22*b,y-34*b,44*b,36*b);Piso.tapaCaja(c)}else c.drawImage(a.hoja,col*44,v*54,44,54,X-22*b*(1+p),y-52.5*b*(1-p),44*b*(1+p),54*b*(1-p));c.globalAlpha=1};
// Los bocadillos van encima de todo
const globos=(k,w)=>{for(const a of l){if(a.dicho<=0)continue;const[X,Y]=Piso.px(a.x,a.y,a.z),h=(a.pose==='bola'?.8:1.6)*k*a.tam,n=a.e.offsetWidth/2+8,x=lim(X,n,w-n);a.e.style.transform=`translate(${Math.round(x-n+8)}px,${Math.round(Math.max(70,Y-h-a.e.offsetHeight-12))}px)`;a.e.style.setProperty('--dx',Math.round(lim(X-x,-n+26,n-26))+'px')}};
const toca=(X,Y,k)=>{for(const a of l){if(!a.toca||a.oculto)continue;const[A,B]=Piso.px(a.x,a.y,a.z),al=(a.pose==='bola'?.9:1.5)*k*a.tam;if(Math.abs(X-A)<k*.5+6&&Y<B+8&&Y>B-al-6)return a}return null};
const calla=()=>{for(const a of l){a.dicho=0;a.e.classList.remove('v')}};
return{l,crea,paso,pinta,globos,toca,calla}})();
