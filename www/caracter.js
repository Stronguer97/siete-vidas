/* Cómo es cada gato (valor, trato, curiosidad y voz), y cómo va cambiando según lo tratas: gestos de confianza y costumbres. */
window.Caracter=(()=>{
const{S,$,lim,azar,elige,noche,guarda,esc}=Juego,g=Piso.g;
/* ---------- Las voces ---------- */
// valor: si planta cara. trato: cuánto busca que lo toquen. curio: cuánto mete el hocico
const TIPO={
 digno:{n:'Con mucha dignidad',d:'Cree que trabajas para {él|ella}, y no le falta razón.',c:'Acarícialo donde pida.',v:.5,t:.5,q:.5},
 chulo:{n:'Valentía y chulería',d:'No teme a nada. Se lo cuenta a todo el mundo.',c:'Caricias con ganas: si vas despacio, se aburre.',v:.95,t:.5,q:.5},
 tonto:{n:'Todo amor, pocas luces',d:'Te quiere muchísimo. No sabe muy bien quién eres.',c:'Le vale cualquier sitio. Hasta la barriga.',v:.5,t:1,q:.4},
 miedoso:{n:'Mucho miedo y más cariño',d:'Se asusta de todo, y entonces te busca.',c:'Muy despacio. Un gesto brusco y se encoge.',v:.1,t:.9,q:.3},
 curioso:{n:'Curiosidad y valor',d:'Primero lo toca. Luego pregunta qué era.',c:'Se distrae enseguida: cambia de sitio mucho.',v:.9,t:.6,q:1},
 borde:{n:'Distancia y mal genio',d:'No es que no te quiera. Es que no piensa decírtelo.',c:'Deja el dedo quieto para que lo huela. Después, ya veremos.',v:.5,t:.1,q:.3}};
const RAZ={levi:'chulo',nobara:'tonto',isa:'miedoso',nami:'curioso',lumiere:'borde'};
// El carácter va con el gato: si cambias de gato en el espejo, cambia también
const de=(G,voz)=>{const k=RAZ[G?.de]||(TIPO[voz]?voz:'digno'),T=TIPO[k];return{de:G?.de,voz:k,v:T.v,t:T.t,q:T.q}};
const c=()=>{if(!S.gato)return de(null);if(!S.car||S.car.de!==S.gato.de||!TIPO[S.car.voz])S.car=de(S.gato,S.car?.de==='mio'?S.car.voz:'');return S.car};
const voz=()=>c().voz;
const DICE={
chulo:{
 cuenco:['Cuenco vacío. Alguien va a dar explicaciones.','He mirado el cuenco. El cuenco ha apartado la vista. Está vacío.'],
 suelto:['Buen aterrizaje. Mío, no tuyo.','¿Has visto qué porte, ahí colgando?'],
 hola:['Mira quién viene a verme. Normal.','Todo controlado por aquí. De nada.','Pasa, pasa. Estás en mi casa.','Te he dejado entrar. Que no se diga.'],
 ham:['{Un campeón|Una campeona} no se mantiene solø.','Este cuerpo gasta. Tráeme algo.','Tengo hambre de {ganador|ganadora}.'],
 ene:['No tengo sueño. Descanso los ojos de uno en uno.','Hasta los mejores echan la siesta. Sobre todo los mejores.'],
 hig:['No es suciedad. Es experiencia.','Esto que huele es carácter.'],
 ani:['Me aburro. Tráeme a alguien a quien ganar.','Aquí falta acción. O público.'],
 bien:['Me he visto en el horno. Qué barbaridad.','Hoy he ganado a la escoba. Otra vez.','El barrio duerme tranquilo gracias a mí.','Si alguien pregunta, esa marca del sofá es una firma.','He retado a la lavadora. No ha salido.'],
 noViene:['Yo no voy. A mí se viene.','Ahora mismo tengo una pose.'],
 mimo:['Dale. Que no soy de cristal.','Eso. Con ganas.','Te estás luciendo. Casi como yo.'],
 lleno:['Llenø. Pero lo dejas ahí y ya hablaremos.'],
 come:['Ni me ha durado. Yo gano hasta comiendo.','Rival fácil.'],
 bano:['Agua a mí. A MÍ.','Entro porque quiero. Que conste en acta.'],
 limpio:['Más guapø, imposible. Bueno, mañana.','Brillo. Que se aparte la lámpara.'],
 juego:['¿Lo has grabado?','Cero esfuerzo. Bueno, un poco. No lo cuentes.'],
 caza:['¡A la primera! No cuentes las otras.','Reflejos. Se tienen o no se tienen.'],cazaBien:['¡Eso es técnica, y no la tuya!'],
 cansado:['Hoy descanso, para que los demás tengan opciones.'],
 dormido:['He soñado que perdía. Una pesadilla rarísima.'],
 enfado:['No estoy enfadadø. Estoy decepcionadø, que impone más.'],
 alto:['El sitio de siempre: por encima.'],caja:['Mi ring.','Entra solo quien puede. O sea, yo.'],
 cactus:['¿Eso es todo lo que tienes?'],ventana:['La paloma me ha visto y ha hecho como que no.','Que sepan todos que estoy aquí.'],
 cuadro:['Ese es muy guapo. No tanto, pero muy guapo.'],felpudo:['Si vienen a por mí, que hagan cola.'],
 bastante:['Vale ya, que me despeinas la fama.'],extasis:['Esto no ha pasado. Pero repite mañana.','Vale. Me has ganado. Solo esta vez.'],
 olla:['Le he ganado un pulso a esa olla.'],nevera:['Le he aguantado la mirada a la luz de la nevera.'],
 tele:['Ese león lo hace bien. Le falta calle.'],rasca:['Afilando. Por si acaso.','Mira qué brazos.'],
 _mimoso:['Tienes suerte: hoy firmo autógrafos y acepto caricias.'],_jugueton:['¿Quién quiere perder hoy?'],_grunon:['Hoy muerdo. Avisado quedas.'],_tragon:['Pago yo. Con tu dinero.'],_dormilon:['Voy a dormir más fuerte que nadie.']},
tonto:{
 cuenco:['El cuenco está vacío. ¿Se habrá ido el pienso de paseo?','He lamido el fondo. Sabe a fondo.'],
 suelto:['¡Otra vez! ¡Otra vez!','He volado. ¿Lo has visto? He volado.'],
 hola:['¡Eres tú! ¡Creía que te habías ido para siempre al baño!','¡Hola! ¡Hola! ¿Ya he dicho hola? ¡Hola!','¡Has vuelto! He avisado a la planta.'],
 ham:['Me suena la barriga. Le he contestado.','Tengo hambre o tengo amor. Me pasa en el mismo sitio.'],
 ene:['Se me caen los ojos. ¿Me los recoges?','Tengo tanto sueño que he bostezado al revés.'],
 hig:['Me he pegado a la alfombra. Ahora somos dos.','Huelo a algo. ¿A qué huele yo?'],
 ani:['¿Me quieres? ¿Y ahora? ¿Y ahora?','He jugado a esconderme. No me ha encontrado nadie. No se lo dije a nadie.'],
 bien:['He visto una cola. La he seguido. Era mía.','Te quiero. A ti y al sofá. Pero a ti con patas.','¿Sabías que la pared está ahí todo el rato?','He guardado una miga para ti. Me la he comido por ti.','Hoy he saludado a la puerta ocho veces.','He pensado una cosa. Ya se ha ido.'],
 noViene:['¡Voy! ¿Adónde iba?','¿Era a mí?'],
 mimo:['Ahí. Y ahí. Y ahí también.','No pares, que me caigo de gusto. Me he caído.','¡Eso es mi cuerpo!'],
 barriga:['¡Jijiji! ¡Más!'],patas:['¡Mis zapatos!'],cola:['¡La has encontrado! ¿Dónde estaba?'],
 lleno:['Estoy llenø hasta las orejas. Tócalas.'],
 come:['¡Ñam! ¿Qué era? Da igual. ¡Ñam!','He masticado y todo.'],
 bano:['¡Agua! ¡Está mojada!','¿Quién ha derretido el suelo?'],
 limpio:['Huelo a jabón. He probado el jabón.','¡Brillo! ¡Me veo en mí!'],
 juego:['¿He ganado? ¿Había que ganar?','¡El ovillo me quiere!'],
 caza:['¡La tengo! ¿Qué es?','¡Te quiero, pluma!'],cazaBien:['¡Lo he hecho! ¡Con mis patas!'],
 cansado:['Mis patas se han dormido antes que yo.'],
 dormido:['He soñado que era una tostada. Muy bonito.','¿Ya es ayer?'],
 enfado:['Estoy muy enfadadø contigo. ¿Me das un abrazo?'],
 alto:['¡Qué bajito está todo! ¿Cómo se baja?'],caja:['¡Está oscuro y soy yo!','Me he perdido en la caja. Tiene cuatro esquinas.'],
 cactus:['Le he dado un beso. No le ha gustado.'],ventana:['¡Una paloma! ¡Quiero que sea mi amiga!'],
 cuadro:['¡Hay alguien ahí! ¡Hola! Es muy callado.'],felpudo:['Pone «hola». No, no pone nada. ¡Hola!'],
 bastante:['Uy. Ya no me cabe más cariño. Espera. Sí.'],extasis:['Me he derretido. Soy sopa de gato.','Te quiero más que a la lata. Casi.'],
 olla:['He metido la cabeza. Ahora sé qué piensa una sopa.'],nevera:['¿Dónde vive la luz cuando cierras?'],
 tele:['Le he dicho hola al señor. No me contesta.'],rasca:['¡Masaje al palo!'],
 _mimoso:['¿Me das uno? Un mimo. O doce.'],_jugueton:['¡Tengo patas! ¡Cuatro! ¡Vamos a usarlas!'],_grunon:['Estoy de mal humor. No sé cómo se hace. ¿Así?'],_tragon:['Me comería una lata. Con la lata.'],_dormilon:['Voy a cerrar un ojo. ¿Cuál es el de cerrar?']},
miedoso:{
 cuenco:['No quiero molestar, pero… el cuenco. Perdón.','Está vacío. ¿He hecho algo mal?'],
 suelto:['¿Ya? ¿Suelo? Suelo. Gracias, suelo.','No me sueltes tan de repente. Ni tan despacio.'],
 hola:['¡Ay! Ah, eres tú. Menos mal que eres tú.','Has tardado. He mirado debajo de la cama. Por si estabas.','No te vayas otra vez sin avisar, ¿vale?'],
 ham:['Tengo un poco de hambre. Poquita. Mucha.','Ha sonado un monstruo. Era mi tripa.'],
 ene:['Tengo sueño, pero ¿y si pasa algo?','¿Te quedas hasta que me duerma?'],
 hig:['He estado debajo del sofá. Se nota.','Tengo una pelusa. Me ha dado un susto.'],
 ani:['¿Me haces compañía? Aquí. Cerquita.','La casa hace ruidos. Los he contado: once.'],
 bien:['Contigo delante, la aspiradora no da tanto miedo.','Hoy solo me he asustado seis veces.','He mirado detrás de la cortina. Había pared. Uf.','Me siento aquí, si no te importa. Aquí al lado.','Te guardo el sitio. Y de paso lo vigilo. De lejos.'],
 noViene:['Hay una sombra en medio. Ven tú, porfa.','¿Y si ahí hay algo?'],
 mimo:['Así, despacito.','Contigo no me da miedo.','Quédate un poco más.'],
 barriga:['¡Ay! La barriga es donde guardo el miedo.'],patas:['¡Las patitas no!'],cola:['¡Me ha tocado algo! Ah, tú.'],
 lleno:['No puedo más. Pero gracias por pensar en mí.'],
 come:['Estaba muy rico. No me ha atacado.','He comido mirando a los lados. Todo bien.'],
 bano:['¿Es muy hondo? ¿Hay peces? ¿Me agarras?','Lo hago por ti. Que conste que tiemblo.'],
 limpio:['Ya está. Ha sido horrible. Has estado muy bien.','Toalla. Toalla para siempre.'],
 juego:['¡He sido valiente! ¿Lo has visto?','El ovillo se ha acercado mucho, pero le he plantado cara.'],
 caza:['¡Ay, la tengo! ¿Y ahora qué hago?'],cazaBien:['¡He cazado! ¡Yo! ¡Con lo que soy yo!'],
 cansado:['Hoy ya he gastado todo el valor.'],
 dormido:['¿Sigues aquí? Sigues aquí.'],
 enfado:['Creía que ya no volvías.'],
 alto:['He subido sin mirar. ¿Cómo está de lejos el suelo?'],caja:['Aquí no me encuentra nadie. Solo tú, ¿vale?','Tiene paredes por todas partes. Es perfecta.'],
 cactus:['¡Me odia!'],ventana:['Hay una paloma. No le digas que estoy.'],
 cuadro:['Me sigue con la mirada. ¿Lo giramos un poco?'],felpudo:['¿Han llamado? Di que no hay gato.'],
 bastante:['Ya estoy mejor. Gracias. De verdad.'],extasis:['Aquí. Justo aquí es donde no pasa nada malo.','No me sueltes en un rato, ¿vale?'],
 olla:['Esa tapa cierra muy fuerte. Me consta.'],nevera:['Ronronea, pero no es de los nuestros.'],
 tele:['Tápame los ojos cuando salga el tiburón.'],rasca:['Practico, por si un día me atrevo.'],
 _mimoso:['¿Puedo ponerme aquí? Ocupo poco.'],_jugueton:['¿Jugamos a algo que no haga ruido?'],_grunon:['Hoy todo hace ruido. Hoy no, por favor.'],_tragon:['¿Hay algo blandito de comer? Que no cruja.'],_dormilon:['Duermo si tú vigilas.']},
curioso:{
 cuenco:['He investigado el cuenco. Conclusión: vacío.','¿Adónde va el pienso cuando no está? A mí. Pues falta.'],
 suelto:['¿Qué había ahí arriba? Súbeme otra vez.','Desde ahí se ve la parte de arriba de la nevera. Hay cosas.'],
 hola:['¿Dónde has estado? ¿Qué hay allí? ¿Huele igual?','¡Por fin! He abierto tres cajones. No preguntes cuáles.','A ver las manos. Hueles a sitio nuevo.'],
 ham:['Tengo hambre. ¿Qué hay detrás de esa puerta? ¿Y de esa?','He probado cuatro cosas. Ninguna era comida. Una, casi.'],
 ene:['Me duermo. Pero avísame si pasa cualquier cosa. La que sea.'],
 hig:['Me he metido detrás de la cocina. Ha merecido la pena.','Esto es polvo de tres sitios distintos.'],
 ani:['Ya lo he visto todo. Cambia algo de sitio.','¿Y si desmontamos la radio?'],
 bien:['¿Sabes que tu armario tiene fondo? Lo he comprobado.','He contado los azulejos. Sobra uno.','Hay un ruido en la pared. Le contesto y se calla.','¿Qué hace ese botón? Ya lo sé. No lo toques.','He seguido a una hormiga. Tiene mejor plan que nosotros.'],
 noViene:['Espera, que estoy a punto de descubrir una cosa.','Ahora no. Se ha movido una pelusa.'],
 mimo:['Ahí. ¿Y qué es eso de ahí?','Sigue. ¿Has oído eso? Sigue.'],
 lleno:['No me cabe. Pero déjame olerlo.'],
 come:['Interesante. Notas de atún y de misterio.','¿Qué lleva? No me lo digas. ¿Qué lleva?'],
 bano:['¿Adónde se va el agua? Quiero ir.','He metido la pata a propósito. Por saber.'],
 limpio:['Huelo distinto. Tengo que presentarme otra vez.'],
 juego:['Ya sé cómo está hecho por dentro. Era lana.','¿Hay otro? ¿De otro color?'],
 caza:['¡Mía! A ver de qué está hecha.'],cazaBien:['¡Pillada! Había estudiado la trayectoria.'],
 cansado:['No puedo más. ¿Mañana habrá cosas?'],
 dormido:['He soñado con una puerta. Dentro había otra.'],
 enfado:['He tenido que investigar sin ayuda. Muy poco serio.'],
 alto:['Desde aquí se ve lo que escondes en la nevera.'],caja:['He mirado todas las esquinas. Me quedo con esta.'],
 cactus:['Pincha. Pincha también por el otro lado.'],ventana:['Aquella ventana ha encendido la luz. Apunta la hora.'],
 cuadro:['Detrás hay pared. Lo he mirado.'],felpudo:['¿Quién ha pasado hoy? El de los zapatos de goma. Y un perro.'],
 bastante:['Vale. Voy a ver qué era ese ruido.'],extasis:['He dejado de mirar cosas. Eso nunca pasa.'],
 olla:['Tiene doble fondo. No, espera. Es el fondo.'],nevera:['La luz se apaga al cerrar. He mirado por la rendija.'],
 tele:['¿Cómo caben ahí dentro?'],rasca:['Quiero saber qué hay debajo.'],
 _mimoso:['¿Qué tienes en los dedos? ¿Me lo enseñas en la cabeza?'],_jugueton:['¿Qué pasa si lo empujo? ¿Y si lo empujo más?'],_grunon:['Hoy no hay nada nuevo. Es indignante.'],_tragon:['¿Y si pruebo de todo un poco? Por comparar.'],_dormilon:['Cierro los ojos, pero con las orejas puestas.']},
borde:{
 cuenco:['Vacío. No me sorprende viniendo de ti.','Mira el cuenco. Ahora mírame. Ahora haz algo.'],
 suelto:['Que sea la última vez.','He pasado vergüenza ajena, y era yo quien colgaba.'],
 hola:['Ah. Has vuelto.','No te estaba esperando. Miraba la puerta por otra cosa.','Se estaba bien. Se estaba.'],
 ham:['Comida. No me hagas decirlo dos veces.','¿Tengo que pedirlo por escrito?'],
 ene:['Voy a dormir. Es lo más amable que puedo hacer por ti.'],
 hig:['Ni una palabra sobre mi pelo.','Lo sé. No me mires.'],
 ani:['Me aburro. Y tú no ayudas.','He hablado con el cactus. Mejor que contigo.'],
 bien:['¿Vas a quedarte ahí mirando?','No está mal la lámpara. Lo demás, sí.','He oído cómo cantas en la ducha. Tenemos que hablar.','Hoy te aguanto. Disfrútalo.','Ese mueble estaba mejor en la tienda.'],
 noViene:['No.','Qué gracia. Que vaya, dice.','Te he visto llamarme. Qué pena.'],
 mimo:['…','Tres más. Las cuento.','No te emociones.','Eso ha sido casi agradable. No lo estropees.'],
 favorito:['Vale. Eso sí. Calla.'],
 barriga:['Te lo has ganado a pulso.'],patas:['¿Perdona?'],cola:['Suelta. Ya.'],
 lleno:['He dicho que no. Con los ojos.'],
 come:['Pasable.','He comido mejor. También peor. También aquí.'],
 bano:['Esto lo pagarás. Con intereses.','Disfruta de este momento. Es el último.'],
 limpio:['Bien. Ahora, fuera de mi vista.'],
 juego:['He jugado. No se lo digas a nadie.','Ridículo. Mañana otra vez.'],
 caza:['Ya. Qué emoción.'],cazaBien:['Vale, esa ha tenido gracia.'],
 cansado:['No. Es una frase completa.'],
 dormido:['Me has despertado con la mirada.'],
 enfado:['Lo tienes todo por escrito. Con copia.'],
 alto:['Aquí no llegas. Por eso me gusta.'],caja:['Ocupadø.','Tiene tapa. Ojalá la tuvieras tú.'],
 cactus:['Por fin alguien con quien me entiendo.'],ventana:['La paloma y yo hemos acordado ignorarte.'],
 cuadro:['Qué cara. Y encima enmarcada.'],felpudo:['Que no entre nadie. Tú, porque ya estabas.'],
 bastante:['Se acabó. Has tenido más que nadie.'],extasis:['Ni se te ocurra contarlo.','…Un poco más. Si se lo dices a alguien, lo niego.'],
 olla:['Ni la toques. Sé cómo cocinas.'],nevera:['Medio yogur. Como tu esfuerzo.'],
 tele:['Quita eso. Déjalo.'],rasca:['Imagino que es otra cosa.'],
 _mimoso:['Estoy aquí. No significa nada. Pero estoy aquí.'],_jugueton:['Mueve algo. Rápido. Antes de que me arrepienta.'],_grunon:['Hoy ni respires cerca.'],_tragon:['Lata. Ahora. Y te vas.'],_dormilon:['Apaga la luz. Y a ti, si se puede.']}};
// Frases habla con la voz del gato que cuidas, y a veces con la de siempre. Lo que acaba de decir se lo calla un rato
{const F=window.Frases,B={...F};for(const k of Object.keys(B))Object.defineProperty(F,k,{enumerable:true,configurable:true,get(){const v=voz(),p=DICE[v]?.[k],l=v==='digno'?[...B[k],...p||[]]:p&&Math.random()<.85?p:B[k],n=l.filter(t=>!Juego.dichas.includes(t));return n.length?n:l}})}
const humor=(k,d)=>{const p=DICE[voz()]?.['_'+k];return p&&Math.random()<.6?p:d};

/* ---------- Lo que hace por casa ---------- */
const hay=(...n)=>n.flatMap(k=>Piso.familia(k))[0],frente=(d=1.1)=>[Piso.AN/2+azar(-1.2,1.2),Piso.LA-d];
const visto=()=>Array.isArray(S.visto)?S.visto:(S.visto=S.piso.m.map(m=>m.n));
const LO={ocio1:'Por detrás tiene cables. Todos saben a lo mismo.',ocio3:'Hay seres dentro. Y me miran.',rascador:'Sube, baja y rasca. Bien pensado.',cama:'Blanda. He comprobado las cuatro esquinas.',sofa:'Entre los cojines hay una moneda y una galleta. Eran.',lampara:'Se enciende. Se apaga. Se enciende. Aún no sé por qué.',planta:'Es comestible. Más o menos.',alfombra:'Debajo hay suelo. Sospechaba algo así.',mesa:'Tiene cuatro patas, como la gente.',banera:'El agujero lleva a otro sitio.',vitrina:'Se mira y no se toca. Ya la he tocado.'};
const investiga=m=>{const[x,z]=Piso.centro(m),[,b]=Piso.talla(m);Piso.ve(x+azar(-.2,.2),z+b/4+.4,()=>{Piso.quieto(4.5);g.v='e';let n=0;const f=()=>{if(g.v!=='e'||g.haz!=='quieto'||n++>3)return;g.aplasta=.09;Sonido.tic();setTimeout(f,420)};f();if(!visto().includes(m.n)){visto().push(m.n);Piso.di(LO[Object.keys(LO).find(k=>m.n.startsWith(k))]||'Esto es nuevo. Huele a tienda.')}})};
const esconde=()=>{const m=hay('caja');if(m&&g.pose!=='caja')return Piso.usa(m,null,()=>g.dura=Math.max(g.dura,9));Piso.ve(Math.random()<.5?.45:Piso.AN-.45,1.7,()=>{Piso.quieto(7);g.v='e'})};
const gira=(n=9)=>{Piso.quieto(n*.13+1);let i=0;const f=()=>{if(i++>=n||g.haz!=='quieto'||Juego.viva!=='piso')return;g.v=['f','d','e','i'][i%4];if(i%3===0)Sonido.paso(0,i%4);setTimeout(f,130)};f()};
const hace=(q,P)=>{const C=c(),v=C.voz,gb=S.guia>=3&&!S.queja;if(!gb)return;
 if(v==='chulo'){q(2.6,()=>P.ve(P.AN/2,azar(4,6.5),()=>{P.quieto(4.5);g.v='f';g.ojos='feliz';P.suelta('chispas',g.x,1.4,g.z,5,{c:'#ffd23f'});if(Math.random()<.6)P.di(elige(['Aquí, dejándome ver.','El suelo me queda bien.','Mi lado bueno. El otro también.','Quietø, que me estás admirando.']))}));q(1,()=>P.sube('ventana',()=>P.di(elige(['¡Este tejado es mío!','¡Baja si te atreves!','Se ha ido un perro. Por mí.']))))}
 else if(v==='tonto'){q(2.6,()=>{gira(13);if(Math.random()<.6)P.di(elige(['¡Casi la cojo!','¡Ven aquí, cola!','Corre tanto como yo. Qué raro.']))});q(3,()=>{const[x,z]=frente();P.ve(x,z,()=>{P.quieto(5);g.v='f';g.feliz=2;P.suelta('corazon',g.x,1.3,g.z,2,{c:'#ff3b6c'})})});
  const m=S.piso.m.filter(m=>!m.emb&&!P.plano(m)&&!m.n.startsWith('planta1'));if(m.length)q(1.6,()=>{const o=elige(m),[x,z]=P.centro(o),[,b]=P.talla(o);g.prisa=2.2;P.ve(x,z+b/4+.32,()=>{P.quieto(3);g.v='e';g.aplasta=.3;o.tiembla=.4;Sonido.golpe();P.suelta('chispas',g.x,1.3,g.z,5,{c:'#ffd23f'});P.di(elige(['Perdón, sofá. O lo que seas.','Eso antes no estaba. Lleva ahí un mes.','¡Pum! Ja. ¡Pum!','La puerta está dura hoy.']))})})}
 else if(v==='miedoso'){q(Juego.nivel()<5?3:1.4,()=>{esconde()});q(3,()=>{const[x,z]=frente(.9);P.ve(x,z,()=>{P.quieto(7);g.v='f'})});q(.8,()=>susto(elige(['¿Qué ha sido eso? Ah. Yo.','¡Una sombra! Es la mía. ¿Seguro?','¡Ay! La nevera ha hecho «clac».'])))}
 else if(v==='curioso'){const l=S.piso.m.filter(m=>!m.emb&&!P.plano(m)),n=l.filter(m=>!visto().includes(m.n));if(n.length)q(14,()=>investiga(elige(n)));if(l.length)q(2.8,()=>investiga(elige(l)));q(1.2,()=>P.sube(elige(['nevera','ventana'])));if(window.Trastos&&!Trastos.empujando)Trastos.hace((w,f)=>q(w*1.2,f))}
 else if(v==='borde'){q(3,()=>P.ve(Math.random()<.5?.5:P.AN-.5,azar(2.5,P.LA-2),()=>{P.quieto(8);g.v='e'}));q(1.8,()=>P.sube('nevera'))}
 // Trata bien al de siempre: las costumbres que ha cogido contigo
 for(const k of cos())COS[k].hace?.(q,P);
 const n=Juego.nivel();for(const[k,G]of Object.entries(GES))if(n>=G.a&&G.piso)q(gestos().includes(k)?G.w||1:4,()=>{G.piso(P);nuevo(k)})};
// En SITIO solo hay nevera y ventana en el estudio: en las demás habitaciones se busca otra cosa
const sub=Piso.sube;Piso.sube=(n,f)=>Salas.en('estudio')||!['nevera','ventana','fregadero'].includes(n)?sub(n,f):Piso.quieto(1);
const gusto=(n,h)=>{const C=c();return h==='alto'&&C.voz==='borde'?2:h==='caja'&&C.voz==='miedoso'?2.4:h==='caja'&&C.voz==='tonto'?1.4:h==='ventana'&&C.q>.8?1.5:1};
const viene=()=>{const C=c();return(C.t-.5)*.34+(cos().includes('pegote')?.2:0)-(cos().includes('libre')?.12:0)};
// Un ruido, la puerta, algo que se rompe
const susto=(txt,x)=>{if(g.cogido||g.haz==='salta'||Juego.viva!=='piso'||!S.gato||S.queja)return;g.aplasta=-.2;Sonido.bufido?.();Piso.di(txt||elige(['¡Ay!','¡No he sido yo!','¿Qué ha sido eso?']));Piso.ocupa();g.prisa=2.6;esconde()};
const puerta=()=>{const v=voz();if(S.queja||g.cogido||g.haz==='salta'||Juego.viva!=='piso')return;
 if(v==='miedoso')return setTimeout(()=>susto('¡La puerta! ¡No hay nadie! ¡Yo tampoco!'),700);
 if(v==='borde')return setTimeout(()=>{Piso.di('No abras.')},900);
 const t={chulo:'Dejadme a mí. Abre tú, pero dejadme a mí.',tonto:'¡Alguien! ¡Viene alguien! ¡Alguien!',curioso:'¿Quién es? ¿Qué trae? ¿Por qué ha tardado?'}[v];if(t)setTimeout(()=>{if(Juego.viva!=='piso'||g.haz==='salta')return;Piso.ocupa();g.prisa=2.4;Piso.ve(Piso.AN/2+.9,Piso.LA-.7,()=>{Piso.quieto(9);g.v='f'});Piso.di(t)},700)};

/* ---------- Gestos: aparecen con la confianza ---------- */
const enCerca=()=>Juego.viva==='cerca';
const GES={
 parpadeo:{a:2,n:'Te parpadea despacio',d:'En su idioma es «te aprecio». No le hagas decirlo.',w:1.2,piso(P){const[x,z]=frente(1.6);P.ve(x,z,()=>{P.quieto(5);g.v='f';const f=(i=0)=>{if(i>3||g.haz!=='quieto')return;g.ojos=i%2?'':'cerrados';setTimeout(()=>f(i+1),i%2?700:900)};f();P.suelta('corazon',g.x,1.4,g.z,1,{c:'#ff9ac0'})})}},
 puerta:{a:3,n:'Sale a la puerta',d:'Te espera en el felpudo cuando llegas. Dice que pasaba por ahí.'},
 masa:{a:4,n:'Amasa',d:'Hace pan con las patas donde vaya a dormir. Nunca hay pan.',w:1.4,piso(P){const m=hay('cama','sofa');if(!m){P.quieto(3);return}P.usa(m,null,()=>{g.pose='';g.ojos='cerrados';g.v='f';g.dura=Math.max(g.dura,7);let i=0;const f=()=>{if(i++>14||g.haz!=='usa'||g.pose)return;g.aplasta=i%2?.07:-.04;if(i%3===0)Sonido.paso(0,i%4);if(i===4)Sonido.ronroneo(2.5);setTimeout(f,330)};f()})}},
 cabezazo:{a:5,n:'Cabezazo a la pantalla',d:'Se acerca, se acerca, y te da con la frente. Es cariño. Creemos.',cerca:1},
 trae:{a:6,n:'Te trae cosas',d:'Regalos escogidos del suelo. Con toda la ilusión.',w:.9,piso(P){const[x,z]=frente(1.5);P.ve(x,z,()=>{P.quieto(4);g.v='f';deja(g.x+.55,g.z+.1);P.di(elige(['Para ti. No preguntes de dónde.','Lo he cazado yo. Estaba muy quieto.','Toma. Es valioso.','Me sobraba. No es un regalo. Es un regalo.']))})}},
 panza:{a:7,n:'Panza arriba',d:'Te enseña la barriga y ya no es una trampa. Casi nunca.',w:1.3,piso(P){P.ve(azar(1.5,P.AN-1.5),azar(4,P.LA-2),()=>{P.quieto(7);g.pose='panza';g.ojos='feliz';P.suelta('corazon',g.x,.9,g.z,2,{c:'#ff3b6c'});Sonido.ronroneo(2)})}},
 junto:{a:8,n:'Se sienta a tu lado',d:'Mirando la casa, de espaldas a ti. Es la mayor confianza que hay.',w:1.3,piso(P){P.ve(P.AN/2+elige([-1.6,1.6]),P.LA-.45,()=>{P.quieto(11);g.v='e';if(Math.random()<.5)setTimeout(()=>g.v==='e'&&P.di(elige(['Se está bien. No digas nada.','Desde aquí se ve toda nuestra casa.','«Nuestra». He dicho «nuestra».'])),1500)})}},
 ronron:{a:9,n:'Ronronea al verte',d:'Antes de que lo toques. Se le escapa.'},
 lame:{a:10,n:'Lame la pantalla',d:'Ya eres de los suyos, y vas mal de aseo.',cerca:1}};
const gestos=()=>Array.isArray(S.ges)?S.ges:S.ges=[];
const nuevo=k=>{if(gestos().includes(k)||!GES[k]||Juego.enRed)return;gestos().push(k);guarda();setTimeout(()=>{Juego.aviso(`Gesto nuevo: ${GES[k].n.toLowerCase()}. +15 bigotes`,4600);Juego.gana(15);Sonido.premio(1);Juego.vibrar([20,40,60]);dia('gesto')},1600)};
const puede=k=>Juego.nivel()>=GES[k].a;
// Al entrar en casa
let saludo=0;const llega=()=>{if(!S.gato||S.guia<3||S.queja||g.fuera||Juego.enRed||g.pose==='bola')return;if(Date.now()-saludo<12e4)return;saludo=Date.now();if(!puede('puerta')||c().voz==='borde'&&Juego.nivel()<6)return;Piso.ocupa();const p=Piso.libre(Piso.AN/2+azar(-.6,.6),Piso.LA-.8);if(!p)return;g.prisa=2.1;Piso.ve(p[0],p[1],()=>{Piso.quieto(5);g.v='f';g.feliz=1.6;nuevo('puerta');if(puede('ronron')){Sonido.ronroneo(2.5);Piso.suelta('corazon',g.x,1.4,g.z,5,{c:'#ff3b6c'});nuevo('ronron')}})};
/* Lo que deja en el suelo para ti */
const COSA={calcetin:['Un calcetín. No es tuyo.',()=>{R(4,2,5,7,'#4fb8f0');R(4,9,8,4,'#4fb8f0');R(4,2,5,2,'#fff');R(10,10,3,3,'#fff')}],tapon:['Un tapón de botella. Se lo ha pensado mucho.',()=>{E(7.5,8,5,4.5,'#ffd23f');E(7.5,8,3,2.6,'#e8a030')}],pluma:['Una pluma. Ya sabes de quién.',()=>{P([[3,13],[6,4],[12,2],[10,9]],'#c8c8e0');P([[4,12],[11,3],[10,6]],'#fff');R(2,13,2,2,'#8a94b8')}],raspa:['Una raspa. La mejor parte ya no está.',()=>{R(3,7,9,1,'#fff');for(let i=0;i<4;i++)R(4+i*2,5,1,5,'#fff');P([[11,4],[15,7],[11,11]],'#dfe8ff');P([[1,4],[4,7],[1,11]],'#dfe8ff')}],goma:['Una goma del pelo. Llevabas meses buscándola.',()=>{E(7.5,8,5.5,4.5,'#ff7ab8');E(7.5,8,3,2.3,'#0b0722')}],boton:['Un botón. Mira a ver si te falta.',()=>{E(7.5,8,5,5,'#e8305a');E(7.5,8,3.6,3.6,'#ff6a8a');for(const[a,b]of[[6,6],[9,6],[6,9],[9,9]])px(a,b,'#5a0a20')}]};
const DB={};let suelo=null;const deja=(x,z)=>{suelo={k:elige(Object.keys(COSA)),x:lim(x,.4,Piso.AN-.4),z:lim(z,1.4,Piso.LA-.3),t:0};Sonido.plof()};
Piso.extra.push({paso(dt){if(suelo)suelo.t+=dt;if(suelo?.t>240)suelo=null},entra(){suelo=null},
 lista(l,x,k){if(!suelo||Juego.enRed)return;const s=suelo;l.push({z:s.z,f:()=>{const o=DB[s.k]??=Gatos.sobre(Gatos.lienzo(16,16),()=>layer(COSA[s.k][1],'#0b0722',16,16)),[X,Y]=Piso.px(s.x,0,s.z),e=k*.032,b=Math.max(0,Math.sin(s.t*3))*k*.04;x.imageSmoothingEnabled=false;x.drawImage(o,X-8*e,Y-13*e-b,16*e,16*e)}})},
 toca(X,Y,k){if(!suelo||Juego.enRed)return;const[a,b]=Piso.px(suelo.x,.15,suelo.z);if(Math.hypot(X-a,Y-b)<k*.42+8)return()=>{const s=suelo;suelo=null;Sonido.monedas(2);Juego.gana(5);Juego.aviso(COSA[s.k][0]+' +5 bigotes',3200);Piso.suelta('chispas',s.x,.3,s.z,5,{c:'#ffd23f'});dia('trae');guarda()}}});

/* ---------- Costumbres: lo que se le pega de cómo lo tratas ---------- */
const COS={
 pegote:{n:'Se te ha pegado',d:'De tantos mimos, ahora te busca la mano.',q:'mimos',m:70,di:['¿Y mi ración de hoy?','Esa mano está libre. Lo he comprobado.'],hace(q,P){q(3,()=>{const[x,z]=frente();P.ve(x,z,()=>{P.quieto(6);g.v='f'})})}},
 caza:{n:'Caza lo que no hay',d:'De tanto jugar, ve presas donde solo hay aire.',q:'juegos',m:16,di:['Se ha movido el aire. Lo he visto.','La pelusa de la esquina me está provocando.'],hace(q,P){q(3,()=>P.ve(azar(1,P.AN-1),azar(3,P.LA-1.5),()=>{P.quieto(4);g.v='f';let n=0;const f=()=>{if(g.haz!=='quieto'||n++>4){if(g.haz!=='quieto')return;const p=P.libre(lim(g.x+azar(-1.2,1.2),.5,P.AN-.5),lim(g.z+.8,1.5,P.LA-.4));if(p)P.brinca(p[0],0,p[1],()=>{P.quieto(2);P.suelta('mota',g.x,.1,g.z,6,{c:'#e8d0a8'});if(Math.random()<.5)P.di(elige(['La tenía.','Era invisible. Pero la tenía.','Una menos.']))});return}g.aplasta=.14;setTimeout(f,260)};f()}))}},
 fino:{n:'Paladar fino',d:'De tantas cosas ricas, el pienso lo mira con pena.',q:'platos ricos',m:14,di:['¿El pienso lo hace un profesional?','Hoy me apetece algo con nombre en cursiva.'],hace(q,P){if(Salas.en('estudio'))q(2.4,()=>P.ve(azar(1.6,2.6),1.5,()=>{P.quieto(5);g.v='e';if(Math.random()<.5)P.di(elige(['¿Qué hay hoy de menú?','Le falta un poco de todo.','Avísame cuando esté emplatado.']))}))}},
 brazos:{n:'Quiere brazos',d:'Se ha acostumbrado a que lo lleves. Andar es de pobres.',q:'viajes en brazos',m:14,di:['Aúpa.','El suelo está lejísimos de donde quiero estar.'],hace(q,P){q(2.6,()=>{const[x,z]=frente(1.3);P.ve(x,z,()=>{P.quieto(5);g.v='f';g.aplasta=-.14;P.di(elige(['Aúpa.','Llévame. Me da igual adónde.','Dos patas menos y me caes mejor.']))})})}},
 agua:{n:'Le gusta el agua',d:'De tanto baño, ya no protesta. Protesta menos.',q:'baños',m:9,di:['¿Hoy toca? No es que tenga ganas. ¿Toca?'],hace(q,P){const m=hay('banera');if(m)q(2.2,()=>P.ve(...((c,b)=>[c[0],c[1]+b[1]/4+.4])(P.centro(m),P.talla(m)),()=>{P.quieto(6);g.v='e';if(Math.random()<.6)P.di(elige(['Está vacía. Eso tiene arreglo.','He oído gotear una promesa.']))}))}},
 noche:{n:'Trasnocha contigo',d:'Vienes tan tarde que ha cambiado el horario.',q:'noches en vela',m:4,di:['A estas horas somos los mejores.','Los que duermen no saben lo que se pierden.'],hace(q,P){if(noche()>.8)q(3,()=>P.loco(4))}},
 libre:{n:'Se apaña a solas',d:'Pasó ratos largos sin ti y aprendió a estar bien.',q:'días a su aire',m:3,di:['He estado bien. No te preocupes. Preocúpate un poco.','Tengo mis cosas.'],hace(q,P){q(2,()=>P.sube('ventana'))}},
 posa:{n:'Se viste para salir',d:'De tanto probarse ropa, ahora desfila.',q:'cambios de ropa',m:14,di:['¿Con esto o con lo otro?','Este color me hace más alto.'],hace(q,P){q(2.6,()=>P.ve(P.AN/2,3.5,()=>P.ve(P.AN/2,P.LA-2,()=>{gira(5);P.suelta('chispas',g.x,1.4,g.z,6,{c:'#ffd23f'})})))}},
 oido:{n:'Lleva el ritmo',d:'De tanta radio, camina a compás.',q:'ratos de radio',m:14,di:['Mi cabeza tiene su propia emisora.','Tararea. Se cree que no se oye.'],hace(q,P){if(S.radio&&Salas.en('estudio'))q(3,()=>P.ve(3.6,2,()=>{g.haz='baila';g.t=0;g.dura=4;window.Alma?.baila?.()}))}}};
const DEQ={mimo:'pegote',ovillo:'caza',cana:'caza',polilla:'caza',lleva:'brazos',bana:'agua',ropa:'posa',radio:'oido'};
const cos=()=>Array.isArray(S.cos)?S.cos:S.cos=[],cnt=()=>S.cosN&&typeof S.cosN==='object'?S.cosN:S.cosN={};
const suma=(k,n=1)=>{if(!COS[k]||cos().includes(k))return;const N=cnt();N[k]=(N[k]||0)+n;if(N[k]<COS[k].m||cos().length>=3)return;if(S.cosD===Juego.hoy())return;// una al día como mucho
 S.cosD=Juego.hoy();cos().push(k);guarda();Diario.luego(()=>{Juego.ventana(`<h2 id="dt">Costumbre nueva</h2><canvas class="foto" id="cF" width="44" height="54"></canvas><p class="cuento">${esc(Gatos.nombre(S.gato))}: ${COS[k].n.toLowerCase()}</p><p>${COS[k].d}</p><button class="px oro mid" id="cO">Culpa mía: +40</button>`,()=>{S.big+=40;guarda();Juego.marcador(40);Sonido.monedas(5)});Gatos.foto(S.gato,'f',0,'feliz',0,$('cF'));Sonido.premio(1);$('cO').onclick=()=>Juego.cierra()});dia('costumbre')};
// Todo lo que haces pasa por aquí
const apunta=(q,n=1,con)=>{if(!S.gato||S.guia<3||Juego.enRed)return;if(DEQ[q])suma(DEQ[q],n);if(q==='come'&&con!=='pienso')suma('fino');dia(q,n)};
// Una vez por día: si vienes de noche, o tras un rato largo
const jornada=h=>{const N=cnt(),d=Juego.hoy(),H=Juego.hora();if((H>=23.5||H<4)&&N.nD!==d){N.nD=d;suma('noche')}if(h>30&&N.lD!==d){N.lD=d;suma('libre')}};
const frase=()=>{const l=cos();return l.length&&Math.random()<.22?elige(COS[elige(l)].di):''};

/* ---------- Cómo es: la ficha ---------- */
const dia=(k,n)=>window.Memorias?.apunta(k,n);
const abre=()=>{const T=TIPO[voz()],n=Juego.nivel(),N=cnt(),pr=Object.keys(COS).filter(k=>!cos().includes(k)&&N[k]>COS[k].m*.35).sort((a,b)=>N[b]/COS[b].m-N[a]/COS[a].m)[0],tr=window.Trucos?.ficha()||'';
 Juego.ventana(`<h2 id="dt">Cómo es ${esc(Gatos.nombre(S.gato))}</h2><div class="yo"><canvas id="cF" width="44" height="54"></canvas><p><b>${T.n}.</b> ${T.d}<br><i>${T.c}</i></p></div>
 <h3>Gestos de confianza</h3><ul class="ges">${Object.entries(GES).map(([k,G])=>gestos().includes(k)?`<li class="ok"><b>${G.n}</b>${G.d}</li>`:`<li><b>???</b>${n>=G.a?'Está a punto. No lo mires fijamente.':`Con cariño ${G.a}`}</li>`).join('')}</ul>
 <h3>Lo que se le ha pegado de ti</h3>${cos().length?`<ul class="ges">${cos().map(k=>`<li class="ok"><b>${COS[k].n}</b>${COS[k].d}</li>`).join('')}</ul>`:'<p>De momento, nada. Según lo trates, irá cogiendo costumbres. Hasta tres.</p>'}${pr&&cos().length<3?`<p>Va camino de coger otra. Tiene que ver con tantos ${COS[pr].q}.</p>`:''}${window.Charla?.ficha()||''}${tr}`);Gatos.foto(S.gato,'f',0,'',0,$('cF'));window.Trucos?.enlaza()};
return{TIPO,RAZ,DICE,COS,GES,de,c,voz,humor,hace,gusto,viene,susto,puerta,llega,nuevo,puede,gestos,cos,suma,apunta,jornada,frase,abre,gira,esconde,investiga,_deja:deja,get suelo(){return suelo}}})();
