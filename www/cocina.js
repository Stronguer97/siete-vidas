/* Cocinar para él: tres ingredientes, remover y a ver qué sale. Las recetas se descubren probando. */
window.Cocina=(()=>{
const{S,$,elige,lim,guarda,BI,esc}=Juego,dib=f=>{let c;return()=>c??=Gatos.sobre(Gatos.lienzo(20,20),()=>layer(f,'#0b0722',20,20))};
const I={
 sardina:['Sardina',4,dib(()=>{E(9,10,6,3.4,'#8ab8e8');E(9,9,5,1.6,'#d8ecff');P([[14,10],[18,6],[18,14]],'#5a8ac8');px(5,9,'#0b0722')})],
 atun:['Atún',5,dib(()=>{R(3,8,14,8,'#c8c8d8');E(10,8,7,2.6,'#e8e8f4');E(10,8,5.4,1.7,'#ff9a8a');R(3,11,14,3,'#4fb8f0')})],
 queso:['Queso',3,dib(()=>{P([[2,12],[16,4],[18,12]],'#ffe070');R(2,12,16,5,'#ffc83a');E(8,14,1.6,1.4,'#d8941a');E(13,9,1.4,1.2,'#d8941a')})],
 huevo:['Huevo',2,dib(()=>{E(10,11,5.4,6.6,'#fff0dc');E(8,8,1.6,2,'#fff')})],
 tomate:['Tomate',2,dib(()=>{E(10,11,6.6,6,'#e8305a');E(8,9,2,1.4,'#ff8fa8');P([[6,5],[10,7],[14,5],[11,8],[9,8]],'#2fb87a')})],
 pan:['Pan',2,dib(()=>{E(10,11,7.4,4.6,'#c87a3a');E(10,10,6.4,3.4,'#e8a860');for(const x of[6,10,14])R(x-1,8,1,4,'#fff0d0')})],
 pienso:['Pienso',1,dib(()=>{for(const[a,b]of[[6,13],[11,14],[15,12],[9,9],[13,8]])E(a,b,2.6,2,'#a85a2a'),px(a-1,b-1,'#d88a50')})],
 miel:['Miel',3,dib(()=>{R(5,6,10,12,'#ffb02a');R(4,4,12,3,'#c8741e');R(6,9,8,5,'#fff6e0');E(10,11,2,1.4,'#c8741e')})],
 hierba:['Hierba gatera',3,dib(()=>{for(const[a,b,q]of[[6,11,'#2f8f4a'],[10,8,'#4fb84f'],[14,11,'#2f8f4a']]){E(a,b,2.4,4.6,q);R(a,b,1,8,'#1f6a38')}E(10,4,1.6,1.6,'#c89aff')})],
 gamba:['Gamba',6,dib(()=>{for(let i=0;i<9;i++){const a=.4+i*.42;E(10+Math.cos(a)*5,10+Math.sin(a)*5,2.4,2.4,i%2?'#ff9a7a':'#ff7a5a')}P([[14,11],[18,8],[18,14]],'#ff5a3a');px(6,6,'#0b0722');R(2,4,4,1,'#ff5a3a')})],
 arroz:['Arroz',2,dib(()=>{P([[3,9],[17,9],[14,17],[6,17]],'#4fb8f0');E(10,9,7,3.4,'#fff');for(const[a,b]of[[7,8],[11,7],[13,9],[9,10]])px(a,b,'#dfe0f0')})],
 calabaza:['Calabaza',3,dib(()=>{E(6,11,4,5.4,'#e8801a');E(14,11,4,5.4,'#e8801a');E(10,11,4,6,'#ffa03a');R(9,3,2,4,'#2f8f4a')})],
 nata:['Nata',3,dib(()=>{P([[4,10],[16,10],[14,17],[6,17]],'#c89aff');E(10,9,6,3,'#fff');E(10,6,4,2.6,'#fff');E(11,3,1.8,1.8,'#fff')})],
 calcetin:['Un calcetín',0,dib(()=>{R(6,3,6,10,'#4fb8f0');P([[6,11],[12,10],[17,14],[15,17],[7,17]],'#4fb8f0');R(6,3,6,2,'#fff');R(6,7,6,2,'#ffd23f')})]};
/* [nombre, lo que lleva sí o sí (con tres, exacta), descripción, asco: a la gente; a él le encanta] */
const R_={
 sopa:['Sopa del puerto',['sardina','atun','tomate'],'Huele a barco y a lunes. Un clásico.'],
 tortilla:['Tortilla de sardina',['huevo','sardina'],'Se le da la vuelta una vez. O ninguna.'],
 bocata:['Bocadillo de campeón',['pan','atun'],'El pan es para que tú tengas algo que hacer.'],
 pizza:['Pizza de barrio',['pan','queso','tomate'],'Tres trozos para él. El borde, para ti.'],
 croqueta:['Croquetas de atún',['atun','huevo','pan'],'Doce. Diez. Siete. Había doce.'],
 flan:['Flan con tembleque',['huevo','miel'],'Tiembla. Lo ha retado en duelo.'],
 gratin:['Pienso gratinado',['pienso','queso'],'El mismo pienso con traje.'],
 ensalada:['Ensalada mareante',['hierba','tomate'],'Dos bocados y ve la música.'],
 te:['Infusión gatuna',['hierba','miel'],'Para dormir. O para correr por las paredes. Depende.'],
 nube:['Pienso caramelizado',['pienso','miel'],'Se le pega al cielo de la boca. Habla raro toda la tarde.'],
 fondue:['Fondue de calcetín',['calcetin','queso'],'Nadie nota dónde acaba el queso y dónde empieza el calcetín.',1],
 estofado:['Estofado de calcetín viejo',['calcetin','tomate'],'Ha hervido dos horas. El calcetín ha mejorado.',1],
 batido:['Batido de sardina con miel',['sardina','miel'],'Grumoso. Gris. Lo ha pedido con pajita.',1],
 helado:['Bola de atún y miel',['atun','miel'],'El heladero se ha ido sin decir nada.',1],
 pudin:['Pudin de lunes',['calcetin','huevo','pienso'],'Se mueve cuando no lo miras.',1],
 gloria:['El plato de la abuela',['sardina','hierba','queso'],'Nadie sabe qué abuela. Todos lloran un poco.'],
 paella:['Arroz con cosas',['gamba','arroz','tomate'],'En Valencia ha sonado una alarma.'],
 crema:['Crema de calabaza',['calabaza','nata'],'Suave. Naranja. Se ha dormido encima.'],
 risotto:['Arroz pegajoso con queso',['arroz','queso'],'Hay que remover veinte minutos. Has removido uno.'],
 sushi:['Sushi de portal',['arroz','sardina'],'Crudo, enrollado y sin explicaciones.'],
 coctel:['Cóctel de boda',['gamba','nata'],'Sabe a primo lejano y a música lenta.'],
 tarta:['Tarta de no cumpleaños',['huevo','nata','miel'],'No celebra nada. Ha soplado igual.'],
 dulce:['Arroz con nata',['arroz','nata'],'Pedía leche. Has hecho lo que has podido.'],
 tosta:['Tosta de gamba',['gamba','pan'],'La gamba arriba. El pan, de público.'],
 mariscada:['Mariscada de martes',['gamba','atun','sardina'],'Se ha puesto servilleta. En la cabeza.'],
 disfraz:['Calabaza con calcetín',['calabaza','calcetin'],'Da miedo. Es su intención.',1],
 piruleta:['Piruleta de gamba',['gamba','miel'],'La lame con los ojos cerrados. Tú también los cierras.',1],
 arrozcal:['Arroz a la calceta',['arroz','calcetin'],'El grano, suelto. El calcetín, también.',1]};
const NADA=[['Una cosa marrón','No tiene nombre. Se ha sentado enfrente a esperar que se explique.'],['Puré sospechoso','Ha hecho «blup». Una vez. Con intención.'],['Experimento','La olla no volverá a ser la misma. Tú tampoco.']];
const rec=()=>S.coc&&typeof S.coc==='object'?S.coc:S.coc={r:{},n:0},busca=l=>Object.keys(R_).filter(k=>R_[k][1].every(i=>l.includes(i))).sort((a,b)=>R_[b][1].length-R_[a][1].length)[0]||'';
// Cada gato tiene un plato favorito, y no lo dice
const favorito=()=>{const n=(S.nace||'')+Gatos.nombre(S.gato);let h=7;for(const c of n)h=(h*31+c.charCodeAt(0))%99991;const l=Object.keys(R_).slice(0,16);return l[h%16]};
const abre=()=>{if(S.queja){Sonido.no();return Piso.di(elige(Frases.enfado))}let l=[];const pinta=()=>{const s=$('dlg').open?$('dlg').scrollTop:0,co=l.reduce((a,k)=>a+I[k][1],0),h=Object.keys(rec().r);Juego.ventana(`<h2 id="dt">Hoy cocinas tú</h2><p>Tres cosas a la olla. Él mira.</p><div class="jugs cuatro">${Object.entries(I).map(([k,q])=>`<button data-k="${k}" aria-pressed="${l.includes(k)}"><canvas width="20" height="20"></canvas><span>${q[0]}</span></button>`).join('')}</div><button class="px oro mid" id="cO"${l.length===3?'':' disabled'}>${l.length===3?`A la olla${co?': '+BI(co):''}`:`Elige ${3-l.length===1?'una más':(3-l.length)+(l.length?' más':'')}`}</button><h3>Recetas: ${h.length} de ${Object.keys(R_).length}</h3>${h.length?`<ul class="recs">${h.map(k=>`<li><b>${R_[k][0]}</b>${R_[k][1].map(i=>I[i][0].replace('Un ','')).join(', ').toLowerCase().replace(/^./,c=>c.toUpperCase())}${rec().fav===k&&k===favorito()?'. Su favorito.':''}</li>`).join('')}</ul>`:'<p>Todavía ninguna. Se descubren probando.</p>'}`);$('dlg').scrollTop=s;$('dlg').querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.firstChild.getContext('2d').drawImage(I[k][2](),0,0);b.onclick=()=>{l=l.includes(k)?l.filter(q=>q!==k):[...l,k].slice(-3);Sonido.toque();pinta()}});$('cO').onclick=e=>{if(co&&!Juego.paga(co)){Juego.sacude(e.currentTarget);return Juego.aviso('No te llega ni para la compra')}remueve(l)}};pinta()};
/* ---------- Remover: parar la cuchara en lo verde ---------- */
const remueve=l=>{let t=0,x=0,on=1,ant=performance.now(),id;const ini=lim(.3+Math.random()*.35),an=.2;Sonido.burbuja();Juego.ventana(`<h2 id="dt">Remover</h2><canvas id="cE" class="escena" width="150" height="96"></canvas><div class="barra2"><i style="left:${ini*100}%;width:${an*100}%"></i><b id="cB"></b></div><p>Párala en lo verde.</p><button class="px oro mid" id="cP">¡Ya!</button>`,()=>{on=0;cancelAnimationFrame(id)},{fija:1});
 const f=a=>{if(!on||!$('cB'))return;t+=Math.min(.05,(a-ant)/1000);ant=a;x=.5-.5*Math.cos(t*2.5);$('cB').style.left=x*100+'%';olla($('cE'),l,t);id=requestAnimationFrame(f)};id=requestAnimationFrame(f);$('cP').onclick=()=>{if(!on)return;on=0;cancelAnimationFrame(id);const p=x<ini?'crudo':x>ini+an?'quemado':'punto';Sonido[p==='punto'?'premio':'golpe']();Juego.vibrar(p==='punto'?[15,30,30]:20);sirve(l,p)}};
const olla=(c,l,t)=>Gatos.sobre(c,()=>{T.imageSmoothingEnabled=false;R(0,0,150,70,'#2f7a6a');for(let y=6;y<66;y+=12)for(let x=4+y/6%2*6;x<150;x+=12)R(x,y,2,3,'#3f9a80');R(0,66,150,30,'#e86a8a');R(0,64,150,5,'#f4eeff');layer(()=>{P([[44,42],[106,42],[100,70],[50,70]],'#4fe3ec');P([[44,42],[56,42],[60,70],[50,70]],'#9af4f8');E(75,42,31,8,'#1f8a94');E(75,42,27,6,'#c8803e');R(36,46,9,4,'#1f8a94');R(105,46,9,4,'#1f8a94')},'#0b0722',150,96);for(let i=0;i<5;i++){const u=(t*.8+i*.21)%1;E(56+i*9,41-u*3,2*(1-u)+.6,1.4*(1-u)+.5,'#e8b070')}l.forEach((k,i)=>T.drawImage(I[k][2](),75-10+Math.cos(t*2.5+i*2.1)*16,29+Math.sin(t*2.5+i*2.1)*3));for(let i=0;i<3;i++){const u=(t*.4+i*.33)%1;T.globalAlpha=(1-u)*.6;E(62+i*13+Math.sin(t*2+i)*3,34-u*26,3+u*3,2+u*3,'#fff')}T.globalAlpha=1;const a=Math.cos(t*2.5)*15;P([[74+a,42],[78+a,42],[90+a*.3,8],[86+a*.3,6]],'#e8c090');T.drawImage(Gatos.foto(S.gato,'i',0,'',0),108,22,44,54)});
const sirve=(l,p)=>{const k=busca(l),q=R_[k],e=rec(),nuevo=k&&!e.r[k],fav=k&&k===favorito(),d=q||elige(NADA),asco=q?.[3];if(k)e.r[k]=(e.r[k]||0)+1;e.n++;if(fav)e.fav=k;const bien=p==='punto',lleno=S.nec.ham>93,le=fav?'Es su plato favorito. Ha cerrado los ojos. Ha suspirado. No lo repetirá delante de nadie.':asco?elige(['A ti te lloran los ojos. Él ha pedido más.','No mires cómo se lo come. No mires.','Le encanta. Tendrás que airear la casa.']):q?bien?elige(['Ha limpiado el plato y la mesa.','Mastica despacio. Eso es un elogio.','Te ha mirado con respeto. Un segundo.']):p==='crudo'?elige(['Está crudo. Se lo come para no discutir.','Le ha dado los buenos días al plato, y el plato ha contestado.']):elige(['Está quemado. Dice que le gusta el carbón. Es mentira.','Cruje. No debería.']):elige(['Ha dado una vuelta alrededor del plato. Ha vuelto. Se lo ha comido.','Lo ha tapado con la pata. Luego ha tapado la olla.']);
 const h=lleno?0:(q?30:14)*(bien?1.25:.8),b=(nuevo?25:0)+(fav&&nuevo?25:0)+(bien?4:0)+(q?2:0);S.nec.ham=lim(S.nec.ham+h,0,100);S.nec.ani=lim(S.nec.ani+(fav?16:q?9:2)+(asco?4:0),0,100);S.cari+=fav?4:q?2:.5;S.big+=b;guarda();window.Capricho?.pasa('cocina',1,k);if(q)window.Memorias?.apunta('cocina');Sonido.bocado();setTimeout(()=>Sonido.bocado(),260);if(nuevo)Sonido.premio(fav?2:1,.2);
 Juego.ventana(`<h2 id="dt">${esc(d[0])}</h2>${nuevo?'<p class="nue">Receta nueva</p>':''}<div class="yo"><canvas id="cF" width="44" height="54"></canvas><p class="cuento">${q?q[2]:d[1]}</p></div><p>${le}</p>${lleno?'<p>Estaba lleno, así que lo ha guardado debajo del sofá.</p>':''}<button class="px oro mid" id="cS">${b?`Fregar: +${b}`:'Fregar'}</button><button class="px" id="cM">Cocinar otra cosa</button>`,()=>{if(b){Juego.marcador(b);Sonido.monedas(3)}});Gatos.foto(S.gato,'f',0,q?'feliz':'',0,$('cF'));$('cS').onclick=()=>{Juego.cierra();if(Juego.viva==='piso'&&!Juego.enRed)Piso.di(fav?'De eso, siempre.':elige(['He comido cosas peores. Ayer.','Mis felicitaciones a la olla.','¿Queda?']))};$('cM').onclick=()=>{Juego.cierra();setTimeout(abre,60)}};
return{abre,I,R:R_,busca,favorito,_remueve:remueve,_sirve:sirve}})();
