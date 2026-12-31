/* Lo que hace el gato porque es un gato: hacerse un pan, estirarse, bostezar, lavarse, acechar, revolcarse, mirar a la nada y buscar el sol. */
window.Vivo=(()=>{
const{S,elige,azar,lim,noche}=Juego,g=Piso.g,vivo=()=>Juego.viva==='piso'&&!g.cogido&&!g.fuera&&!Piso.modo.panel&&!Juego.enRed;
const DI={
 pan:{t:['Estoy en el horno. No abras.','No tengo patas. No busques patas.','Hogaza.'],chulo:['Pan de primera. Recién hecho.'],tonto:['¡Se me han metido las patas para dentro!'],miedoso:['Así no se me escapa el calor. Ni yo.'],curioso:['¿Dónde están mis patas? Estudio en curso.'],borde:['Estoy así. No hace falta que comentes.']},
 estira:{t:['Uno, dos, y toda la espalda.','He crecido. Apúntalo.','Crac. Eso era un año entero.'],chulo:['Flexible y peligrosø.'],tonto:['¡Soy larguísimø! ¡Mira hasta dónde llego!'],miedoso:['Primero una pata. Todo bien. Ahora la otra.'],curioso:['Mido más por la mañana. Está comprobado.'],borde:['Calentando para ignorarte.']},
 bosteza:{t:['Aaah. Perdona, ¿decías?','Qué cansancio da no hacer nada.'],chulo:['Hasta bostezando impongo.'],tonto:['Se me ha abierto la cara sola.'],miedoso:['Tengo sueño, pero del bueno.'],curioso:['¿Por qué se pega? Bosteza tú. ¿Ves?'],borde:['No es sueño. Es tu conversación.']},
 nada:{t:['Ahí hay algo.','Shhh. No te gires.','Lleva ahí desde el martes.'],chulo:['Sé que estás ahí. Sal.'],tonto:['¡Hola! No contesta. Es que no hay nadie. ¡Hola!'],miedoso:['En esa esquina hay una esquina. No me gusta.'],curioso:['Ese trozo de pared está pensando algo.'],borde:['Miro la pared. Mejor vista que tú.']},
 falla:{t:['Lo tenía. Que conste.','Era para medir la distancia.','El suelo se ha movido.'],chulo:['Le he perdonado la vida.'],tonto:['¡Lo he cazado! ¿Qué era?'],miedoso:['¿Se ha ido? ¿He ganado yo?'],curioso:['No había nada. O era muy rápido.'],borde:['Ni una palabra.']},
 rueda:{t:['Me pica justo donde no llego.','El suelo rasca gratis.','No mires la barriga. Es decorado.'],chulo:['Marco territorio con estilo.'],tonto:['¡Croqueta! ¡Croqueta!'],miedoso:['Aquí el suelo es de fiar.'],curioso:['Desde aquí el techo es un suelo muy limpio.'],borde:['Esto es gimnasia. Privada.']},
 achis:{t:['Achís. Ha sido el sofá.','Achís. He oído «salud». ¿No? Lo espero.'],chulo:['Achís. Ha temblado el tabique.'],tonto:['¡Achís! ¡Se me ha caído el aire!'],miedoso:['¡Achís! ¡Ay! ¿Quién ha sido?'],curioso:['Achís. ¿Adónde va lo que sale?'],borde:['Achís. Culpa tuya, seguro.']},
 sol:{t:['Este rectángulo es mío hasta las seis.','Cargando.','Si te pones ahí, me haces sombra.'],chulo:['El foco, por fin, en su sitio.'],tonto:['¡El suelo está calentito! ¿Quién lo ha encendido?'],miedoso:['Con sol no hay sombras. Bueno, una. La mía. Nos llevamos bien.'],curioso:['Se ha movido un palmo desde antes. Lo persigo.'],borde:['Ocupado por el sol y por mí. Completo.']}};
const di=(k,p=.4)=>{if(Math.random()>p||!vivo())return;const v=Caracter.voz(),l=DI[k],q=l[v]&&Math.random()<.55?l[v]:l.t,n=q.filter(t=>!Juego.dichas.includes(t));Piso.di(elige(n.length?n:q),2.4)};
// Se queda un rato en una postura, y al acabar sigue con lo que toque
const fuera=f=>g.pose==='caja'?(Piso.ve(g.x,g.z+1,f),true):false;
const pon=(p,d,f,v)=>{if(p&&p!=='panza'&&fuera(()=>pon(p,d,f,v)))return;Piso.quieto(d);g.pose=p;if(v)g.v=v;g.tras=f||null};
const bosteza=f=>{pon('bosteza',1.5,f,'f');Sonido.miau(1);di('bosteza',.3)};
const estira=f=>{pon('estira',2,f,g.v==='i'||g.v==='e'&&Math.random()<.5?'i':'d');Sonido.ronroneo(1);di('estira',.35)};
const despierta=()=>{if(!vivo())return false;estira(Math.random()<.6?()=>bosteza():null);return true};
const pan=(d=azar(9,18))=>{pon('pan',d,Math.random()<.4?()=>estira():null,'f');di('pan')};
const nada=()=>Piso.ve(Math.random()<.5?azar(.5,1):Piso.AN-azar(.5,1),azar(1.6,Piso.LA-2),()=>{Piso.quieto(5);g.v='e';di('nada',.75)});
const rueda=()=>{const a=Piso.familia('alfombra')[0],c=a?Piso.centro(a):[azar(1.5,Piso.AN-1.5),azar(4,Piso.LA-2)];Piso.ve(c[0]+azar(-.4,.4),c[1],()=>{pon('panza',4.4,()=>estira());g.ojos='feliz';let n=0;const f=()=>{if(g.pose!=='panza'||n++>8)return;g.aplasta=n%2?.1:-.06;Piso.suelta('mota',g.x,.2,g.z,2,{c:'#e8d0a8'});if(n%3===0)Sonido.plof();setTimeout(f,420)};f();di('rueda',.55)})};
const achis=()=>{if(fuera(achis))return;Piso.quieto(1.8);g.v='f';g.ojos='cerrados';setTimeout(()=>{if(!vivo()||g.haz!=='quieto')return;g.aplasta=.22;Sonido.bufido();Piso.suelta('mota',g.x,1,g.z,6,{c:'#dff4ff',v:1.4});di('achis',.7)},900)};
/* Al acecho: se agacha, mueve el culo y salta. A veces hay algo, a veces es otro gato */
let presa=null;const otro=()=>window.Familia?._act().find(a=>a.y<.05&&a.haz!=='salta'&&Math.hypot(a.x-g.x,a.z-g.z)<5);
const acecha=()=>{const a=Math.random()<.65&&otro()||null,X=a?a.x:azar(1.4,Piso.AN-1.4),Z=a?a.z:azar(3,Piso.LA-1.6),s=X>Piso.AN/2?-1:1;if(a)a.quieto(6);else presa={x:X,z:Z,t:0,c:elige(['#c8bcd8','#ffe98a','#9ae0ff'])};
 Piso.ve(lim(X+s*1.5,.5,Piso.AN-.5),Z,()=>{const d=g.x>X?'i':'d';if(Math.abs(g.x-X)<.6||Math.abs(g.z-Z)>.8){presa=null;return Piso.quieto(1)}
  pon('acecha',azar(1.7,2.6),()=>{const q=Piso.libre(a?lim(a.x+(g.x>a.x?.55:-.55),.4,Piso.AN-.4):X,Z);presa&&(presa.t=99);if(!q)return Piso.quieto(1);
   Piso.brinca(q[0],0,q[1],()=>{presa=null;Piso.suelta('mota',g.x,.1,g.z,7,{c:'#e8d0a8'});Sonido.golpe();if(a&&Math.hypot(a.x-g.x,a.z-g.z)<1.3){a.aplasta=-.2;Sonido.miau();a.di(elige(['¡Oye!','Te he oído desde la cocina.','¡Traición!','Otra vez no.']),1.8);Lazos.mas(S,a.o,['rival','nada'].includes(Lazos.tipo(S,a.o))?-1:1);a.ve(lim(a.x+(a.x>g.x?1.4:-1.4),.4,Piso.AN-.4),a.z,()=>a.quieto(2),2.4)}else di('falla',.6);pon('',1.6,Math.random()<.5?()=>lava():null)})},d);g.v=d})};
const lava=()=>{if(fuera(lava))return;Piso.quieto(azar(2.8,4.6));g.haz='lame';g.ojos='cerrados';g.v='f'};
// El sol que entra por la ventana del estudio
const haySol=()=>Salas.en('estudio')&&noche()<.3&&S.persiana<.5&&!Cielo.llueve(),sol=()=>Piso.ve(2.4+azar(-.3,.3),2.8,()=>{pon(S.nec.ene<60?'bola':'pan',azar(12,22),()=>estira());if(g.pose==='bola')g.ojos='cerrados';di('sol',.6)});
const hace=(q,P)=>{const n=S.nec,v=Caracter.voz();if(S.queja)return;
 q(2.2,()=>P.ve(azar(1,P.AN-1),azar(3,P.LA-1.2),()=>pan()));if(n.ene<60)q(1.2,()=>bosteza());q(.7,()=>estira());q(v==='tonto'||v==='miedoso'?1.4:.7,nada);
 q(.9,rueda);q(.3,achis);if(n.ene>30)q({chulo:2,curioso:1.8,tonto:1.4,miedoso:.5}[v]||1,acecha);if(haySol())q(2.6,sol);if(Salas.en('estudio')&&Cielo.llueve())q(2.4,()=>P.sube('ventana'))};
// La presa: una pelusa que se mueve sola
Piso.extra.push({paso(dt){if(!presa)return;presa.t+=dt;if(presa.t>14||g.cogido)presa=null;else if(presa.t<90&&Math.random()<dt*1.4){presa.x=lim(presa.x+azar(-.18,.18),.4,Piso.AN-.4)}},entra(){presa=null},
 lista(l,c,k,t){if(!presa)return;const p=presa;l.push({z:p.z,f:()=>{const[X,Y]=Piso.px(p.x,.06+Math.abs(Math.sin(t*6))*.05,p.z),e=Math.max(2,k*.035);c.fillStyle='#0b0722';c.fillRect(X-e*2.2,Y-e*2.2,e*4.4,e*3.6);c.fillStyle=p.c;c.fillRect(X-e*1.4,Y-e*1.6,e*2.8,e*2.2)}})}});
return{hace,pon,pan,bosteza,estira,despierta,acecha,rueda,nada,achis,lava,sol,DI,get presa(){return presa}}})();
