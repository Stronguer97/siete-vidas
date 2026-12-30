/* Regalos inútiles: lo que traen las visitas y lo que aparece por casa. Se guardan en la vitrina. */
window.Regalos=(()=>{
const{S,$,elige,guarda,BI}=Juego,dib=f=>{let c;return()=>c??=Gatos.sobre(Gatos.lienzo(20,20),()=>layer(f,'#0b0722',20,20))};
const R_={
 boton:['Botón sin abrigo','Alguien, en algún sitio, tiene frío.',()=>{E(10,10,7,7,'#e8305a');E(10,10,5,5,'#ff8fa8');for(const[a,b]of[[8,8],[11,8],[8,11],[11,11]])R(a,b,2,2,'#6a1030')}],
 calcetin:['Calcetín ajeno','No es tuyo. Tampoco de quien lo trajo.',()=>{R(6,3,6,10,'#4fb8f0');P([[6,11],[12,10],[17,14],[15,17],[7,17]],'#4fb8f0');R(6,3,6,2,'#fff');R(6,7,6,2,'#ffd23f');P([[14,13],[17,14],[15,17],[13,17]],'#fff')}],
 llave:['Llave de nada','Las ha probado todas. No abre ninguna.',()=>{E(7,6,4,4,'#ffd23f');E(7,6,1.6,1.6,'#2a1e60');R(9,8,2,2,'#ffd23f');for(let i=0;i<7;i++)R(9+i*.9,9+i,2,2,'#ffd23f');R(12,14,3,1,'#c8741e');R(15,12,2,2,'#c8741e')}],
 tornillo:['Tornillo que sobró','De un mueble que montaste tú. Mejor no saber cuál.',()=>{R(5,3,10,4,'#c8c8d8');R(9,3,2,2,'#5a5a78');for(let i=0;i<6;i++)R(8,7+i*2,4,1,i%2?'#8a94b0':'#dfe8ff'),R(8,8+i*2,4,1,'#a8b0c8')}],
 piedra:['Piedra normal','Es una piedra. Dice que tiene potencial.',()=>{E(10,12,7,5,'#8a8fb0');E(8,10,4,2.5,'#b0b4d0');px(13,13,'#5a5f80');px(7,14,'#5a5f80')}],
 canica:['Canica','Dentro hay una galaxia. O una burbuja.',()=>{E(10,10,6.5,6.5,'#8ad8f0');E(10,11,3,4,'#a24bff');E(9,10,1.5,3,'#ff7ab8');E(7,7,1.5,1.5,'#fff')}],
 corcho:['Corcho','De una celebración a la que no te invitaron.',()=>{P([[6,4],[14,4],[13,17],[7,17]],'#d8a870');R(5,3,10,3,'#e8c090');for(const[a,b]of[[8,8],[11,10],[8,13],[11,15]])px(a,b,'#9a6a3a')}],
 pinza:['Pinza de tender','Sujeta poco y opina menos.',()=>{P([[6,3],[9,3],[11,17],[8,17]],'#e8c090');P([[11,3],[14,3],[12,17],[9,17]],'#c8935a');R(6,8,8,2,'#8a94b0')}],
 bombilla:['Bombilla fundida','Tuvo una idea y se quedó en eso.',()=>{E(10,8,5.5,5.5,'#6a6488');E(8,6,1.5,1.5,'#9a94b8');R(8,13,5,4,'#c8c8d8');R(8,14,5,1,'#8a94b0');R(8,16,5,1,'#8a94b0');R(9,8,3,1,'#2a2148')}],
 cuchara:['Cuchara doblada','Con la mente, asegura. Con la puerta, sabemos.',()=>{E(6,6,3,4,'#dfe8ff');for(let i=0;i<8;i++)R(8+i,9+Math.round(Math.sin(i/2.4)*2)+i*.6,2,2,'#a8b0c8')}],
 ticket:['Tique de 1997','Tres sardinas y una bolsa. Se puede devolver.',()=>{P([[5,2],[15,2],[15,17],[13,15],[11,17],[9,15],[7,17],[5,15]],'#fff6e0');for(const y of[5,7,9])R(7,y,6,1,'#8a7a9a');R(7,12,4,1,'#e8305a')}],
 goma:['Goma del pelo','La ha llevado en la muñeca tres semanas.',()=>{for(let i=0;i<30;i++){const a=i/30*6.283;R(10+Math.cos(a)*5.6-1,10+Math.sin(a)*4.6-1,2,2,i%5?'#ff7ab8':'#ffc0dc')}}],
 pluma:['Pluma de ya sabes quién','Prueba número uno del caso.',()=>{P([[15,2],[17,7],[8,16],[5,14]],'#c8c8e0');for(let i=0;i<12;i++)px(4+i,17-i,'#6a6490');P([[14,4],[15,7],[9,13],[8,12]],'#fff')}],
 raspa:['Raspa de honor','Fue una gran sardina. Murió haciendo lo que odiaba.',()=>{R(4,9,11,2,'#fff');for(let i=0;i<4;i++)R(6+i*2,6+(i>2?1:0),1,8-(i>2?2:0),'#fff');P([[14,10],[18,6],[18,14]],'#fff');E(4,10,2.5,3,'#fff');px(3,9,'#0b0722')}],
 iman:['Imán de un sitio','Pone «Recuerdo de». Lo demás se ha borrado.',()=>{R(3,5,14,10,'#58c8f0');P([[3,15],[9,8],[13,15]],'#2fb87a');E(14,8,2,2,'#ffd23f');R(5,12,9,2,'#fff')}],
 peine:['Peine sin púas','Para gatos que ya están bien como están.',()=>{R(3,6,14,4,'#e8305a');R(3,6,14,1,'#ff8fa8');R(3,10,1,5,'#e8305a');R(8,10,1,2,'#e8305a');R(16,10,1,5,'#e8305a')}],
 dado:['Dado sin el seis','Sale todo menos lo que quieres.',()=>{P([[4,6],[11,3],[17,6],[10,9]],'#fff');P([[4,6],[10,9],[10,17],[4,14]],'#dfe0f8');P([[17,6],[10,9],[10,17],[17,14]],'#b8bce0');for(const[a,b]of[[7,11],[13,10],[14,13],[10,5]])R(a,b,2,2,'#e8305a')}],
 nota:['Nota que dice «leche»','La lista de la compra más corta del mundo.',()=>{P([[4,3],[16,4],[15,17],[3,16]],'#ffe98a');R(6,8,3,1,'#5a3a70');R(10,8,4,1,'#5a3a70');R(6,11,7,1,'#e0c060')}]};
for(const k in R_)R_[k][2]=dib(R_[k][2]);
const mios=()=>S.regalos??=[],faltan=()=>Object.keys(R_).filter(k=>!mios().includes(k));
// Entra un regalo: el primero trae la vitrina en su caja
const da=()=>{const f=faltan();if(!f.length)return null;const k=elige(f);mios().push(k);let vit=0;if(!S.piso.tiene.includes('vitrina')){S.piso.tiene.push('vitrina');vit=1;Juego.carga('piso/m/vitrina').then(()=>{const m={n:'vitrina',x:0,z:0,g:0,emb:1,cae:7};Piso.ocupa();const q=Piso.hueco(m,Piso.CX/2,Piso.CZ/2+3);if(q){[m.x,m.z]=q;S.piso.m.push(m);Piso.ocupa()}else m.emb=0;guarda()})}
 if(!faltan().length)setTimeout(()=>{Juego.gana(200);Juego.aviso('Vitrina completa. Nada de esto sirve para nada. +200 bigotes',5200);Sonido.premio(2)},2600);guarda();return{k,vit,n:R_[k][0],d:R_[k][1],c:R_[k][2]()}};
const abre=()=>{const l=mios();Sonido.cristal();Juego.ventana(`<h2 id="dt">La vitrina</h2><p>${l.length} de ${Object.keys(R_).length} cosas que no sirven para nada.</p><div class="vit">${Object.keys(R_).map(k=>l.includes(k)?`<button data-k="${k}" aria-label="${R_[k][0]}"><canvas width="20" height="20"></canvas></button>`:'<i>?</i>').join('')}</div><p class="cuento" id="vT">${l.length?'Toca una cosa para recordar por qué la guardas.':'De momento, polvo. Las visitas traen cosas.'}</p>`);
 $('dlg').querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.firstChild.getContext('2d').drawImage(R_[k][2](),0,0);b.onclick=()=>{Sonido.toque();$('dlg').querySelectorAll('[data-k]').forEach(q=>q.setAttribute('aria-pressed',q===b));$('vT').innerHTML=`<b>${R_[k][0]}.</b> ${R_[k][1]}`}})};
return{R:R_,da,abre,faltan,mios}})();
