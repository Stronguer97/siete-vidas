/* Cómo se llevan los gatos de la casa: empieza por el carácter de cada uno y cambia con lo que pasa entre ellos. */
window.Lazos=(()=>{
const{S,$,lim,azar,elige,guarda}=Juego,g=Piso.g;
const AF={'chulo chulo':-25,'chulo tonto':25,'chulo miedoso':8,'chulo curioso':22,'chulo borde':-22,'chulo digno':-5,'tonto tonto':40,'tonto miedoso':30,'tonto curioso':20,'tonto borde':-4,'tonto digno':8,'miedoso miedoso':18,'miedoso curioso':5,'miedoso borde':0,'miedoso digno':10,'curioso curioso':26,'curioso borde':-14,'curioso digno':2,'borde borde':12,'borde digno':-8,'digno digno':-6};
const voz=o=>o===S?Caracter.voz():Caracter.de(o.gato,o.car?.voz).voz,id=o=>o.id??=Math.random().toString(36).slice(2,9),cl=(a,b)=>[id(a),id(b)].sort().join('|'),T_=()=>S.lazos&&typeof S.lazos==='object'?S.lazos:S.lazos={};
const val=(a,b)=>{const k=cl(a,b);return T_()[k]??=(AF[`${voz(a)} ${voz(b)}`]??AF[`${voz(b)} ${voz(a)}`]??0)+(azar(-10,10)|0)+(a.aco?.prob==='odia'&&a.aco.n<4||b.aco?.prob==='odia'&&b.aco.n<4?-60:0)};
const pillos=(a,b)=>[a,b].every(o=>['chulo','curioso','tonto'].includes(voz(o)));
const tipo=(a,b)=>{const v=val(a,b);return v>=70?'una':v>=38?pillos(a,b)?'compl':'amigo':v>=10?'bien':v>-18?'tol':v>-48?'rival':'nada'};
const NOM={una:'uña y carne',compl:'cómplices',amigo:'amigos',bien:'se llevan bien',tol:'se toleran',rival:'rivales',nada:'no se pueden ni ver'},SON={una:'son uña y carne',compl:'son cómplices',amigo:'son amigos'};
const mas=(a,b,n)=>{const an=tipo(a,b),k=cl(a,b);T_()[k]=lim(val(a,b)+n,-90,100);const de=tipo(a,b);guarda();if(an!==de&&n>0&&SON[de]||an!==de&&de==='rival'&&n<0){const t=de==='rival'?'ahora son rivales':'ya '+SON[de];setTimeout(()=>{Juego.aviso(`${Gatos.nombre(a.gato)} y ${Gatos.nombre(b.gato)} ${t}${n>0?'. +20 bigotes':''}`,4400);if(n>0){Juego.gana(20);Sonido.premio(1)}},900)}return de};
/* ---------- Lo que se dicen ---------- */
const DI={
 una:[['¿Lo de siempre?','Lo de siempre.'],['He soñado contigo.','Yo también. Te comías mi parte.'],['Te guardo el lado caliente.','Tú eres el lado caliente.'],['Si te vas, me voy.','¿Adónde vamos?']],
 compl:[['Yo distraigo.','Yo muerdo.'],['La cuenta de tres.','¿Qué va después del dos?'],['Tú no has visto nada.','Ni he estado aquí. Ni tú.'],['¿Taza o jarrón?','Los dos. Somos dos.']],
 amigo:[['¿Me pasas la lengua por ahí detrás?','Hoy por ti, mañana por mí.'],['Te he dejado media sardina.','¿Media? Eres un santo. ¿Cuál media?'],['Qué bien se está.','No lo estropees hablando.'],['¿Carrera?','Ya he ganado. Me he imaginado la carrera.']],
 bien:[['¿Está libre?','Ahora sí.'],['Bonito maullido el de anoche.','Gracias. Era una queja.'],['¿Tú qué opinas del pienso nuevo?','Que es el de siempre con otra cara.']],
 tol:[['Hola.','Si no hay más remedio.'],['¿Vas a estar mucho en ese sitio?','Unos diez años.'],['Tu cola está en mi lado.','Tu lado está debajo de mi cola.']],
 rival:[['Ese cojín es mío.','Pues huele a mí.'],['Te he visto mirar mi cuenco.','Miraba lo vacío que lo dejo.'],['Un día de estos…','Hoy me viene bien.'],['No cabemos los dos.','Pues ya sabes dónde está la puerta.']],
 nada:[['Tú.','Tú.'],['Respiras muy fuerte.','Y tú sigues respirando.'],['He puesto una raya en el suelo.','Me he sentado encima.']]};
/* ---------- Lo que hacen juntos ---------- */
const quien=o=>o===S?{o,p:g,ve:(x,z,f,pr)=>{if(pr)g.prisa=pr;Piso.ve(x,z,f)},quieto:d=>Piso.quieto(d),di:t=>Piso.di(t,2.3),libre:()=>!g.cogido&&g.haz!=='salta'&&!g.hondo&&!g.fuera&&!Piso.modo.panel}:(a=>a&&{o,p:a,ve:(x,z,f,pr)=>a.ve(x,z,f,pr||0),quieto:d=>a.quieto(d),di:t=>a.di(t,2.2),libre:()=>a.haz!=='salta'&&!(a.come>0)})(Familia._act().find(a=>a.o===o));
const mira=(a,b)=>{const m=(p,q)=>p.v=Math.abs(q.x-p.x)<.25?'f':q.x>p.x?'d':'i';m(a.p,b.p);m(b.p,a.p)};
const habla=(a,b,k)=>{const l=elige(DI[k]),v=[a,b].sort(()=>Math.random()-.5);l.forEach((t,i)=>setTimeout(()=>{if(Juego.viva!=='piso'||Juego.enRed||$('dlg').open)return;Otros.calla();Piso.globoFuera();v[i].di(t)},i*2600))};
const junta=(a,b,f)=>{const s=b.p.x>Piso.AN/2?-1:1,q=b.p.y<.05?[lim(b.p.x+s*.85,.4,Piso.AN-.4),b.p.z]:null;if(!q)return false;b.quieto(12);a.ve(q[0],q[1],()=>{if(Math.hypot(a.p.x-b.p.x,a.p.z-b.p.z)>1.6)return a.quieto(1);a.quieto(6);mira(a,b);f()});return true};
const escena=()=>{const l=[S,...Familia.otros()].map(quien).filter(Boolean);if(l.length<2)return false;l.sort(()=>Math.random()-.5);const[a,b]=l;if(!a.libre()||!b.libre())return false;const k=tipo(a.o,b.o),sube=Math.random()<.7?1:-1;
 if(['una','amigo','compl'].includes(k)&&Math.random()<.6){const r=Math.random();
  if(k==='compl'&&r<.4&&window.Trastos&&(a.o===S||b.o===S)&&!Trastos.empujando){habla(a,b,k);setTimeout(()=>Juego.viva==='piso'&&!g.cogido&&g.haz!=='salta'&&!Piso.modo.panel&&!Juego.enRed&&Trastos.empuja(),3200);mas(a.o,b.o,2);return true}
  if(r<.7){let n=0;const c=()=>{if(n++>3||Juego.viva!=='piso'||!a.libre()||!b.libre()){a.quieto(2);b.quieto(2);if(n>3){Sonido.miau();mas(a.o,b.o,2)}return}const x=azar(.7,Piso.AN-.7),z=azar(2,Piso.LA-.7);a.ve(x,z,c,2.6);setTimeout(()=>b.libre()&&b.ve(lim(x+.6,.4,Piso.AN-.4),z,()=>b.quieto(1),2.7),260)};c();return true}
  return junta(a,b,()=>{let n=0;const f=()=>{if(n++>5||a.p.haz!=='quieto')return;a.p.aplasta=.05;b.p.feliz=1;if(n%2)Piso.suelta('corazon',b.p.x,1.3,b.p.z,1,{c:'#ff9ac0'});setTimeout(f,480)};f();Sonido.ronroneo(1.6);mas(a.o,b.o,2)})}
 if(['rival','nada'].includes(k)&&Math.random()<.65)return junta(a,b,()=>{Sonido.bufido();a.p.aplasta=-.14;b.p.aplasta=-.14;habla(a,b,k);setTimeout(()=>{if(Juego.viva!=='piso')return;const p=Math.random()<.5?a:b;if(p.libre()){p.ve(p.p.x>Piso.AN/2?.5:Piso.AN-.5,azar(2,Piso.LA-1),()=>{p.quieto(5);p.p.v='e'},2.2)}mas(a.o,b.o,sube*2)},5400)});
 habla(a,b,k);mas(a.o,b.o,k==='tol'||k==='bien'?sube*2:1);return true};
// Con quién y cómo, para la lista de la casa
const ficha=o=>{const l=[S,...Familia.otros()].filter(q=>q!==o);return l.map(q=>`Con ${Juego.esc(Gatos.nombre(q.gato))}: ${NOM[tipo(o,q)]}`).join('. ')};
return{val,tipo,mas,escena,ficha,NOM,id,voz,_quien:quien}})();
