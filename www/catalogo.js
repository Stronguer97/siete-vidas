/* Los muebles: nombre, precio, sección y lo que hace el gato con ellos.
   usos: x, y, z en metros desde el centro del mueble mirando hacia delante; pose: cómo se pone; mira: hacia dónde. */
window.Catalogo=(()=>{
const M=(n,p,s,d,o={})=>({n,p,s,d,...o});
const duerme=y=>[{pose:'bola',x:0,y,z:-.35,t:[14,30],hace:'duerme',w:3}],sienta=y=>[{pose:'f',x:-.45,y,z:.12,t:[6,14],hace:'sofa',w:2},{pose:'bola',x:.4,y,z:.12,t:[12,24],hace:'duerme',w:1.5}];
const TODO={
 cama1:M('Colchón en el suelo',0,'camas','Vino con el piso. No preguntes.',{usos:duerme(.32)}),
 cama2:M('Cama de madera',90,'camas','Doscientas noches de garantía. Al gato le da igual.',{usos:duerme(.62)}),
 cama3:M('Cama real',380,'camas','Con corona. Por fin alguien le da su sitio.',{usos:duerme(.68)}),
 sofa1:M('Sofá de segunda pata',50,'sofas','Ya viene arañado. Tiempo que os ahorráis.',{usos:sienta(.56)}),
 sofa2:M('Sofá verde',130,'sofas','Para dos. Tú no cuentas.',{usos:sienta(.56)}),
 sofa3:M('Sofá de estrella',300,'sofas','De los de salir en una revista de sofás.',{usos:sienta(.56)}),
 mesa1:M('Caja de sardinas',15,'mesas','Mesa por fuera, recuerdo por dentro.',{usos:[{pose:'f',x:0,y:.52,z:0,t:[5,10],hace:'encima',w:1}]}),
 mesa2:M('Mesa redonda',70,'mesas','Con su taza. De momento.',{usos:[{pose:'f',x:-.1,y:.67,z:-.1,t:[5,10],hace:'taza',w:1.2}]}),
 mesa3:M('Mesa de cristal',210,'mesas','Se verán las huellas. Todas.',{usos:[{pose:'f',x:-.45,y:.7,z:0,t:[5,10],hace:'encima',w:1}]}),
 lampara1:M('Bombilla suelta',10,'luces','Minimalismo, lo llaman.',{luz:[1.78,3.4,'255,214,150'],usos:[{pose:'lado',x:.5,y:0,z:.15,t:[2,3],hace:'lampara',w:.5}]}),
 lampara2:M('Lámpara de pie',60,'luces','Luz cálida y cordón tentador.',{luz:[1.95,4.2,'255,196,120'],usos:[{pose:'lado',x:.5,y:0,z:.15,t:[2,3],hace:'lampara',w:.5}]}),
 lampara3:M('Lámpara de lava',180,'luces','Hipnótica. La mira él y la acabas mirando tú.',{luz:[1,3.3,'255,110,220'],usos:[{pose:'e',x:0,y:0,z:.55,t:[6,12],hace:'lava',w:1}]}),
 planta1:M('Cactus',20,'plantas','La única planta que se defiende.',{usos:[{pose:'lado',x:.45,y:0,z:.15,t:[1.6,2.4],hace:'cactus',w:.5}]}),
 planta2:M('Palmera',75,'plantas','Verde, frondosa y, para el gato, ensalada.',{usos:[{pose:'lado',x:.6,y:0,z:.3,t:[3,6],hace:'planta',w:.9}]}),
 planta3:M('Cerezo',230,'plantas','Florece todo el año. No hagas preguntas.',{usos:[{pose:'lado',x:.6,y:0,z:.3,t:[3,6],hace:'planta',w:.9}]}),
 hierba:M('Hierba gatera',45,'plantas','Una maceta y un gato que ve colores.',{usos:[{pose:'panza',x:0,y:.3,z:.12,t:[9,16],hace:'hierba',w:1.5},{pose:'lado',x:.6,y:0,z:.2,t:[3,5],hace:'planta',w:.7}]}),
 arbol:M('Árbol de Navidad',0,'luces','Con bolas. A la altura de la pata. ¿Qué podría salir mal?',{luz:[1.2,3.2,'255,200,140'],usos:[{pose:'lado',x:.62,y:0,z:.25,t:[3,6],hace:'bolas',w:1.3}]}),
 ocio1:M('Tele con nieve',60,'ocio','Coge cuatro canales, todos para gatos.',{enc:1,luz:[.95,2.6,'120,180,255'],usos:[{pose:'e',x:0,y:0,z:1.05,t:[10,20],hace:'tele',w:1.6}]}),
 ocio2:M('Recreativa Miau',220,'ocio','Un vidrio, unos botones y cero dignidad.',{enc:1,luz:[1.1,2.4,'170,120,255'],usos:[{pose:'e',x:0,y:0,z:.75,t:[8,14],hace:'arcade',w:1.4}]}),
 ocio3:M('Acuario',420,'ocio','Para verlo durante horas. Promete no comérselos.',{enc:1,luz:[1.1,3,'90,210,255'],usos:[{pose:'e',x:0,y:0,z:.75,t:[10,20],hace:'peces',w:1.8}]}),
 rascador1:M('Poste',25,'gato','Un palo con cuerda. O el rascador o el sofá.',{usos:[{pose:'lado',x:.42,y:0,z:.1,t:[2.5,4],hace:'rasca',w:1.4}]}),
 rascador2:M('Rascador de dos pisos',95,'gato','Ático con vistas al comedero.',{usos:[{pose:'f',x:-.25,y:1.74,z:-.05,t:[8,16],hace:'alto',w:1.6},{pose:'lado',x:.85,y:0,z:.15,t:[2.5,4],hace:'rasca',w:1}]}),
 rascador3:M('Castillo',320,'gato','Con almenas. Desde arriba manda más.',{usos:[{pose:'f',x:0,y:2.22,z:.05,t:[8,18],hace:'alto',w:2},{pose:'bola',x:0,y:2.22,z:.05,t:[12,22],hace:'duerme',w:1}]}),
 alfombra1:M('Alfombra de rayas',25,'alfombras','Dicen que alarga la habitación.',{usos:[{pose:'f',x:0,y:0,z:0,t:[4,9],hace:'suelo',w:.8}]}),
 alfombra2:M('Alfombra persa',110,'alfombras','De Persia no es. Persa, el gato que la vendía.',{usos:[{pose:'f',x:0,y:0,z:0,t:[4,9],hace:'suelo',w:.8}]}),
 alfombra3:M('Alfombra huella',240,'alfombras','Por si no quedaba claro de quién es el piso.',{usos:[{pose:'f',x:0,y:0,z:0,t:[4,9],hace:'suelo',w:.8}]}),
 banera:M('Bañera',0,'gato','En medio del salón. Es un estudio, es lo que hay.',{usos:[{pose:'lado',x:1.3,y:0,z:.2,t:[2,4],hace:'olisquea',w:.35}]}),
 cuenco:M('Cuenco',0,'gato','El mueble más importante de la casa.',{usos:[]}),
 caja:M('Caja vacía',0,'gato','Gratis con cualquier compra. Su favorita.',{usos:[{pose:'caja',x:0,y:.05,z:0,t:[14,30],hace:'caja',w:3.4}]}),
 vitrina:M('Vitrina',0,'ocio','Para cosas que no sirven. Con llave, por si acaso.',{usos:[{pose:'e',x:0,y:0,z:.7,t:[4,8],hace:'vitrina',w:.6}]}),
 pared1:M('Papel de siempre',0,'paredes','Crema. Como los yogures sin sabor.'),pared2:M('Papel verde',80,'paredes','Selva, pero sin bichos.'),pared3:M('Papel de teatro',170,'paredes','Se levanta el telón cada mañana.'),
 suelo1:M('Madera',0,'suelos','Cruje justo donde no debe.'),suelo2:M('Ajedrez',120,'suelos','El gato juega con las negras.'),suelo3:M('Azulejo azul',200,'suelos','Fresquito en verano. En invierno, también.')};
const SECCION={camas:'Camas',sofas:'Sofás',mesas:'Mesas',luces:'Luces',plantas:'Plantas',ocio:'Ocio',gato:'Del gato',alfombras:'Alfombras',paredes:'Paredes',suelos:'Suelos'};
return{TODO,SECCION}})();
