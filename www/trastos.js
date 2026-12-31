/* Cosas en los bordes: tazas y jarrones que el gato empuja mientras te mira. Si lo tocas a tiempo, se salvan. */
window.Trastos=(()=>{
const{S,lim,azar,elige,guarda}=Juego,g=Piso.g,dib=f=>{let c;return()=>c??=Gatos.sobre(Gatos.lienzo(16,18),()=>layer(f,'#0b0722',16,18))};
const T_={taza:['La taza',dib(()=>{R(3,8,8,9,'#e8305a');R(3,8,8,2,'#ff8fa8');R(11,10,2,1,'#e8305a');R(12,11,1,3,'#e8305a');R(11,14,2,1,'#e8305a');R(5,12,3,2,'#fff')}),'#e8305a'],
 jarron:['El jarrón',dib(()=>{E(7,12,4.5,4.5,'#4fb8f0');R(5,5,5,4,'#4fb8f0');R(4,4,7,2,'#bfe8ff');R(4,11,7,1,'#fff');R(6,1,1,4,'#2fb87a');E(5,1,1.5,1.5,'#ffd23f');R(9,2,1,3,'#2fb87a');E(10,1.5,1.5,1.5,'#ff7ab8')}),'#4fb8f0'],
 reloj:['El despertador',dib(()=>{E(7.5,11,5,5,'#ffd23f');E(7.5,11,3.6,3.6,'#fff6e0');R(7,8,1,4,'#2a1e60');R(7,11,3,1,'#2a1e60');E(4,5,2,1.5,'#e8a030');E(11,5,2,1.5,'#e8a030');R(3,16,2,1,'#8a5a1a');R(10,16,2,1,'#8a5a1a')}),'#ffd23f'],
 bola:['La bola de nieve',dib(()=>{E(7.5,9,5,5,'#9adcf0');E(6,7,1.5,1.5,'#fff');P([[5,13],[7.5,7],[10,13]],'#2fb87a');px(9,7,'#fff');px(5,10,'#fff');px(10,10,'#fff');R(3,14,9,3,'#a24bff')}),'#9adcf0'],
 huevo:['El huevo de cerámica',dib(()=>{E(7.5,11,4,5.5,'#ff9ac0');R(4,10,8,1,'#fff');R(4,13,8,1,'#ffd23f');px(6,7,'#fff')}),'#ff9ac0']};
const ALT={mesa1:.53,mesa2:.68,mesa3:.71,mesa4:.78},est=()=>S.tras??={n:0,salva:0,sitio:{}};
// Un sitio por mesa, y siempre la encimera
const sitios=()=>[...(Salas.en('estudio')?[{id:'cocina',x:1.8,y:.96,z:.72,gx:2.3,gz:.55,cae:1.35}]:[]),...S.piso.m.filter(m=>ALT[m.n]&&!m.emb).map(m=>{const[x,z]=Piso.centro(m),[a,b]=Piso.talla(m);return{id:m.n,m,x:x+a/8,y:ALT[m.n],z:z+b/4-.16,gx:x-a/8-.08,gz:z,cae:z+b/4+.35}})];
let act=null,cd=azar(70,130),rotos=[],vuela=[];
const cosa=id=>{const s=est().sitio;if(!s[id])s[id]={k:elige(Object.keys(T_).filter(k=>!Object.values(s).some(q=>q?.k===k))||['taza']),r:0};return s[id]};
// El gato se sube al lado y lo va empujando
const empuja=()=>{const l=sitios().filter(s=>!cosa(s.id).r&&!rotos.some(r=>r.id===s.id));if(!l.length)return Piso.quieto(1);const s=elige(l),q=Piso.libre(s.gx,s.cae+.1);if(!q)return Piso.quieto(1);cd=azar(200,340);
 Piso.ve(q[0],q[1],()=>Piso.brinca(s.gx,s.y,s.gz,()=>{g.sobre={m:s.m,dz:s.m?Math.max(0,s.z-s.gz)+.02:.05};g.haz='usa';g.uso={hace:'tira'};g.obj=null;g.t=0;g.dura=99;g.v='f';act={s,t:0,d:3.8};Piso.di(elige(['Esto está muy cerca del borde.','Mírame. Mírame bien.','¿Y si…?','Una prueba. Por la ciencia.','Aquí sobra algo.']),2.2)}))};
const para=()=>{act=null;g.uso=null;Piso.quieto(1.4)};
const cae=()=>{const s=act.s,k=cosa(s.id).k;vuela.push({k,id:s.id,x:s.x,y:s.y,z:s.z+.12,vy:.6,vz:(s.cae-s.z)/.55,a:0,s:s.cae});g.aplasta=.12;para();setTimeout(()=>Juego.viva==='piso'&&!Juego.enRed&&Piso.di(elige(['Se ha caído. Solo.','Ha sido el viento. De dentro.','Ya no está cerca del borde.','Funciona. La gravedad, digo.','Así hay más sitio.'])),900)};
const salva=()=>{const s=act.s;est().salva++;Sonido.tic();Juego.vibrar(20);para();Juego.gana(3);Piso.suelta('chispas',s.x,s.y+.4,s.z,4,{c:'#ffd23f'});Piso.di(elige(['Estaba limpiando el polvo.','Solo miraba si pesaba.','Qué susto. Se iba a caer. Menos mal que estaba yo.','Ibas a perderte lo mejor.']));guarda()};
const barre=r=>{rotos=rotos.filter(q=>q!==r);delete est().sitio[r.id];guarda();Sonido.cepillo?.();Sonido.cristal();Juego.gana(2);Piso.suelta('mota',r.x,.1,r.z,8,{c:T_[r.k][2]});if(Math.random()<.4)Piso.di(elige(['Te has dejado un trozo. No te digo dónde.','Eso. Recoge.','Lo has roto tú, técnicamente. Lo dejaste ahí.']))};
const paso=dt=>{if(!S.gato||S.guia<3||Juego.enRed)return;cd-=dt;
 if(act){if(g.haz!=='usa'||g.uso?.hace!=='tira'||g.cogido){act=null}else{const a=act.t;act.t+=dt;if(Math.floor(a/.6)!==Math.floor(act.t/.6)){Sonido.tic();g.aplasta=.07;g.v=Math.floor(act.t/.6)%2?'f':'i'}if(act.t>act.d)cae()}}
 for(const v of vuela){v.vy-=9*dt;v.y+=v.vy*dt;v.z+=v.vz*dt*.6;v.a+=dt*9;if(v.y<=.05&&!v.ya){v.ya=1;Sonido.cristal();Sonido.golpe();Juego.vibrar([40,30,60]);Piso.suelta('mota',v.x,.2,v.z,10,{c:T_[v.k][2],g:2});rotos.push({id:v.id,k:v.k,x:v.x,z:v.z});est().sitio[v.id].r=1;est().n++;window.Diario?.apunta('roto');window.Memorias?.apunta('roto');if(Caracter.voz()==='miedoso')setTimeout(()=>Caracter.susto('¡Ay! ¡He roto el ruido!'),300);guarda()}}vuela=vuela.filter(v=>!v.ya)};
// Los trozos que quedaran de la última vez
const quedan=()=>{act=null;vuela=[];rotos=[];const s=est().sitio,l=sitios();for(const k in s)if(s[k]?.r){const q=l.find(q=>q.id===k);if(!q)delete s[k];else if(!rotos.some(r=>r.id===k))rotos.push({id:k,k:s[k].k,x:q.x,z:q.cae})}else if(!l.some(q=>q.id===k))delete s[k];rotos=rotos.filter(r=>l.some(q=>q.id===r.id))};
const D=(c,k,o,x,y,z,a=0,e=k*.026)=>{const[X,Y]=Piso.px(x,y,z);c.imageSmoothingEnabled=false;c.save();c.translate(X,Y-8*e);if(a)c.rotate(a);c.drawImage(o,-8*e,-9*e,16*e,18*e);c.restore()};
const lista=(l,c,k,t)=>{if(!S.gato||S.guia<3||Juego.enRed)return;for(const s of sitios()){if(s.m&&s.m===Piso.modo.lleva)continue;const q=cosa(s.id);if(q.r||vuela.some(v=>v.id===s.id))continue;const e=act?.s.id===s.id?act.t/act.d:0;l.push({z:(s.m?Piso.centro(s.m)[1]:.43)+.012,f:()=>D(c,k,T_[q.k][1](),s.x+(e?Math.sin(t*22)*.012:0),s.y,s.z+e*.13,e>.6?(e-.6)*Math.sin(t*9)*.5:0)})}
 for(const v of vuela)l.push({z:v.z+.3,f:()=>D(c,k,T_[v.k][1](),v.x,Math.max(0,v.y),v.z,v.a)});
 for(const r of rotos)l.push({z:r.z-.3,f:()=>{const[X,Y]=Piso.px(r.x,0,r.z),e=k*.03;for(const[x,y,w,h]of[[-6,-1,4,3],[-1,1,3,2],[3,-2,4,3],[0,-4,3,2],[6,1,2,2],[-9,2,2,2]]){c.fillStyle='#0b0722';c.fillRect(X+(x-1)*e,Y+(y-1)*e,(w+2)*e,(h+2)*e);c.fillStyle=x%2?T_[r.k][2]:'#fff';c.fillRect(X+x*e,Y+y*e,w*e,h*e)}}})};
const toca=(X,Y,k)=>{if(!S.gato||S.guia<3||Juego.enRed)return;if(act){const[a,b]=Piso.px(act.s.x,act.s.y,act.s.z),[p,q]=Piso.px(g.x,g.y,g.z);if(Math.hypot(X-a,Y-b)<k*.6||Math.abs(X-p)<k*.6&&Y<q+8&&Y>q-k*1.5)return salva}
 for(const r of rotos){const[a,b]=Piso.px(r.x,0,r.z);if(Math.abs(X-a)<k*.42&&Math.abs(Y-b)<k*.32)return()=>barre(r)}};
Piso.extra.push({lista,toca,paso,entra:quedan});
return{empuja:()=>{cd=0;empuja()},hace:q=>{if(cd<0&&!act&&S.guia>=3&&!S.queja&&!Juego.enRed&&!window.Visitas?.ocupada())q(3.5,empuja)},_est:()=>({act,rotos,cd,s:est()}),get empujando(){return !!act}}})();
