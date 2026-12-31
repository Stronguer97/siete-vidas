/* Pisos con estilo: ciertas combinaciones de muebles tienen nombre propio. */
window.Estilos=(()=>{
const{S,guarda}=Juego,hay=n=>S.piso.m.some(m=>m.n===n&&!m.emb),fam=n=>S.piso.m.some(m=>m.n.startsWith(n)&&!m.emb),pa=n=>S.piso.pared===n,su=n=>S.piso.suelo===n,nm=()=>S.piso.m.filter(m=>!m.emb&&!['cuenco','caja'].includes(m.n)).length;
const E_={
 palacio:['Palacio de barrio','Cama real, sofá de estrella, mesa de cristal y papel de teatro',()=>hay('cama3')&&hay('sofa3')&&hay('mesa3')&&pa(3)],
 estreno:['Noche de estreno','Papel de teatro, suelo de ajedrez, sofá de estrella y lámpara de pie',()=>pa(3)&&su(2)&&hay('sofa3')&&hay('lampara2')],
 selva:['Selva de interior','Las tres plantas y papel verde',()=>hay('planta1')&&hay('planta2')&&hay('planta3')&&pa(2)],
 mar:['Bajo el mar','Acuario, azulejo azul y bañera',()=>hay('ocio3')&&su(3)&&hay('banera')],
 recre:['Salón recreativo','Tele, recreativa y lámpara de lava',()=>hay('ocio1')&&hay('ocio2')&&hay('lampara3')],
 gato:['Aquí manda el gato','Castillo, alfombra huella y su caja',()=>hay('rascador3')&&hay('alfombra3')&&hay('caja')],
 estudiante:['Piso de estudiante','Colchón en el suelo, sofá de segunda pata, caja de sardinas y bombilla suelta',()=>hay('cama1')&&hay('sofa1')&&hay('mesa1')&&hay('lampara1')],
 suite:['Suite con vistas','En el cuarto: cama real, alfombra real y cerezo',()=>S.sala==='cuarto'&&hay('cama3')&&hay('alfombra2')&&hay('planta3')],
 verbena:['Verbena en las alturas','En la azotea: un sofá, una mesa, dos lámparas y la recreativa',()=>S.sala==='azotea'&&fam('sofa')&&fam('mesa')&&S.piso.m.filter(m=>m.n.startsWith('lampara')&&!m.emb).length>1&&hay('ocio2')],
 artista:['Aquí vive un genio','Escritorio con máquina, piano, sillón de orejas y papel de noche',()=>hay('mesa4')&&hay('ocio4')&&hay('sofa4')&&pa(4)],
 plaza:['La plaza del pueblo','Fuente, farola y girasol, sobre césped o en la azotea',()=>hay('ocio5')&&hay('lampara4')&&hay('planta5')&&(su(4)||S.sala==='azotea')],
 baile:['Cierran a las seis','Bola de baile, recreativa y baldosas de bisabuela',()=>hay('lampara5')&&hay('ocio2')&&su(5)],
 invierno:['Noche de invierno','Chimenea, ladrillo visto, vela gorda y una cama o un sofá',()=>hay('ocio6')&&pa(5)&&hay('lampara6')&&(fam('cama')||fam('sofa'))],
 majestad:['Su majestad','Trono, cama real y alfombra voladora',()=>hay('trono')&&hay('cama3')&&hay('alfombra5')],
 zen:['Menos es más','Un cerezo, una alfombra y cinco cosas en total, como mucho',()=>hay('planta3')&&fam('alfombra')&&nm()<=5],
 lleno:['No cabe un alfiler','Dieciséis muebles a la vez',()=>nm()>=16]};
const PREMIO=60,actual=()=>Object.keys(E_).find(k=>E_[k][2]())||'',nombre=()=>E_[actual()]?.[0]||'';
const mira=()=>{const n=S.estilos??=[],l=Object.keys(E_).filter(k=>!n.includes(k)&&E_[k][2]());if(!l.length)return;n.push(...l);guarda();const p=PREMIO*l.length;setTimeout(()=>{Juego.gana(p);Sonido.premio(1);Juego.vibrar([20,40,60]);Juego.aviso(`Tu piso tiene estilo: ${l.map(k=>E_[k][0]).join(' y ')}. +${p} bigotes`,4800);Piso.g.feliz=2},900)};
const cartas=()=>Object.entries(E_).map(([k,e])=>{const ya=(S.estilos||[]).includes(k),on=e[2]();return`<div class="est${on?' on':ya?' ya':''}"><b>${e[0]}</b><span>${e[1]}</span><small>${on?'Ahora mismo':ya?'Conseguido':'+'+PREMIO+' bigotes'}</small></div>`}).join('');
return{E:E_,mira,cartas,nombre,actual}})();
