/* El humor del gato: cambia solo, se nota en lo que hace por casa y premia darle lo que quiere en ese momento. */
window.Humor=(()=>{
const{S,elige,azar,noche,hora,guarda}=Juego;
// quiere: con qué se le contenta. di: lo que suelta por casa
const H={
 tranquilo:{n:'Tranquilo'},
 mimoso:{n:'Mimoso',quiere:'mimo',d:'Quiere mimos, y sabe dónde.',di:['No es que quiera mimos. Es que tengo hueco.','Pasaba por aquí. Con la cabeza agachada.','Tienes las manos libres. Lo he comprobado.'],si:['Ni una palabra de esto a nadie.','Lo has entendido a la primera. Raro en ti.']},
 jugueton:{n:'Juguetón',quiere:'juego',d:'Tiene ganas de cazar algo.',di:['Algo se ha movido. He sido yo, pero da igual.','Necesito cazar. Lo que sea. Tu zapatilla.','Tengo las patas inquietas.'],si:['He cazado. Ya puedo volver a ser elegante.','Una gran cacería. La contaré mejor de lo que fue.']},
 dormilon:{n:'Dormilón',quiere:'siesta',d:'Se cae de sueño.',di:['Estoy despiertø. Más o menos.','El suelo tiene muy buena pinta.','Bosteza. Bostezas tú también, ¿a que sí?'],si:['Esa siesta me la debías.','He descansado de descansar.']},
 tragon:{n:'Tragón',quiere:'comida',d:'Solo piensa en comer.',di:['Alguien ha dicho «lata». He sido yo.','He oído la nevera. Desde dentro de mí.','No es hambre. Es curiosidad por la comida.'],si:['Ahora sí. Ahora te escucho.','Barriga llena, opinión buena.']},
 grunon:{n:'Gruñón',quiere:'soborno',d:'Hoy no quiere que lo toquen. Se le compra con comida de la buena.',di:['Hoy no.','No me mires. Me gastas.','Estoy perfectamente. Vete.'],si:['Esto no arregla nada. Pero trae más.','Acepto tus disculpas en formato sardina.']}};
const mio=()=>S.hum&&H[S.hum.k]?S.hum:S.hum={k:'tranquilo',t:Date.now()+azar(40,80)*1e3};
const listo=()=>S.gato&&S.guia>=3&&!S.queja,k=()=>listo()?mio().k:'tranquilo';
const pon=(q,min)=>{S.hum={k:q,t:Date.now()+min*6e4};guarda()};
const cambia=()=>{const n=S.nec,h=hora(),w={mimoso:n.ani<75?3:1.6,jugueton:(n.ene>40?2.4:.2)+(noche()>.8?1:0),dormilon:(n.ene<45?4:.5)+(h>=15&&h<17?1.6:0),tragon:n.ham<60?3:.5,grunon:.8};if(S.humA)delete w[S.humA];let s=Math.random()*Object.values(w).reduce((a,b)=>a+b,0);for(const q in w)if((s-=w[q])<=0){S.humA=q;return pon(q,azar(7,11))}};
let ac=0;const paso=dt=>{if((ac+=dt)<3)return;ac=0;if(!listo())return;const m=mio();if(Date.now()>m.t||m.t-Date.now()>20*6e4)m.k==='tranquilo'?cambia():pon('tranquilo',azar(2,4));gloria(1)};
// Le has dado lo que quería: q es mimo, juego, siesta, comida o soborno
const acierta=q=>{const m=H[k()];if(m.quiere!==q)return false;const t=elige(m.si);pon('tranquilo',azar(2.5,4.5));S.cari+=3;S.aciertos=(S.aciertos||0)+1;setTimeout(()=>{Juego.gana(10);Sonido.premio(0);Juego.dice(t)},1500);return true};
/* En la gloria: comido, descansado, limpio y contento a la vez. Los minijuegos dan un cuarto más */
let era=null;const esta=()=>!!S.gato&&S.guia>=3&&!S.queja&&Object.values(S.nec).every(v=>v>=68);
const gloria=avisa=>{const v=esta();if(avisa&&v!==era){const e=Juego.$('bNom');e.classList.toggle('glo',v);if(v&&era===false&&Juego.viva!=='estante'&&Juego.viva!=='latas'&&Juego.viva!=='luz'&&Juego.viva!=='sueno'){Juego.aviso('Está en la gloria. Los minijuegos dan un cuarto más.',3600);Sonido.premio(1);Piso.g.feliz=3}era=v}return v};
// Lo que cansa una partida
const partida=()=>{const n=S.nec;n.ene=Math.max(5,n.ene-15);n.ham=Math.max(8,n.ham-7);n.hig=Math.max(6,n.hig-6);acierta('juego')};
// Cómo se le nota por casa: opciones de más para cuando decide qué hacer
const hace=(q,P)=>{const g=P.g;switch(k()){
 case'mimoso':q(9,()=>P.ve(P.AN/2+azar(-1,1),P.LA-azar(.8,1.6),()=>{P.quieto(6);g.v='f';g.feliz=2;P.suelta('corazon',g.x,1.3,g.z,2,{c:'#ff3b6c'})}));break;
 case'jugueton':q(6,()=>P.loco(3));break;
 case'dormilon':{const m=P.familia('cama')[0]||P.familia('sofa')[0];if(m)q(9,()=>P.usa(m,Catalogo.TODO[m.n].usos.find(u=>u.hace==='duerme')));break}
 case'tragon':q(8,()=>P.ve(1,1.4,()=>{P.quieto(5);g.v='e'}));break;
 case'grunon':q(10,()=>P.ve(Math.random()<.5?.5:P.AN-.5,azar(3,P.LA-1),()=>{P.quieto(8);g.v='e'}))}};
return{H,k,acierta,paso,hace,gloria:()=>gloria(),partida,cambia,pon,frase:()=>H[k()].di?elige(Caracter.humor(k(),H[k()].di)):'',get n(){return H[k()]}}})();
