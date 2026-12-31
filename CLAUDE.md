# Siete Vidas

Cuidas a tu gato y decoras su piso. Del género de Pou, pero decorar pesa tanto como cuidar. App de Android sin conexión, en español de España.

## Antes de empezar

1. Lee `universo.md` y `juegos.md` del repositorio privado `universo-sinblanca`, en su rama predeterminada, y mira sus imágenes. Ahí están el mundo, los personajes, el estilo y qué es de cada juego. Si no lo tienes a mano, pide a Gabriel que lo añada al proyecto: no te lo inventes.
2. Lee `docs/backlog.md`: etapas, alcance e ideas.

## Reglas

- No lleva apuestas, construir edificios ni cultivar. Eso es de los otros juegos.
- El gato nunca enferma ni muere. Si no lo cuidas, se enfurruña.
- Las necesidades (hambre, energía, higiene y ánimo) solo existen en este juego.
- Los bigotes de este juego son solo suyos: no pasan a otros juegos ni vienen de ellos.
- El gato del jugador usa desde el primer día el formato del apartado 7 de `universo.md`.
- Identificador de la app: `com.stronguer97.sietevidas`. Clave de guardado: `sietevidas1`. No cambiarlos una vez publicada la primera versión: se perderían las partidas.
- Este repositorio es público, porque la app se actualiza desde él. No subas aquí nada privado, ni copies la guía del universo, ni guardes la clave de firma.
- Se firma con la misma clave que el casino. Ya está puesta en el secreto `FIRMA` del repositorio. Nunca la pidas por el chat.
- Nunca dinero real, anuncios ni marcas reales.

## Cómo está hecho

- `www/` es el juego: canvas 2D y JavaScript sin librerías ni compilación. `nucleo.js` guarda la partida y mueve las escenas (`Juego.E`: portada, piso, cerca, estante, latas, luz y sueno); `piso.js` es el piso y el gato que anda solo; `vida.js`, necesidades y lo que hace cada mueble; `humor.js`, su humor y lo que cansa jugar; `caracter.js`, cómo es cada gato (cinco voces y la de siempre), sus gestos de confianza y sus costumbres (`Frases` habla sola con la voz del gato activo); `voces.js`, más frases por carácter; `dichos.js`, lo que comenta según la hora, el tiempo, el día y lo de hoy; `vivo.js`, lo que hace por ser gato (pan, estirarse, acechar; las posturas, en `Poses.casa`); `paginas.js`, más diario y más notas de la vecina; `trucos.js`, enseñarle trucos; `memorias.js`, el diario que escribe él; `unico.js`, gatos irrepetibles (sus rasgos van en `gato.vidas`); `acogida.js`, los gatos de acogida de principio a fin (textos en `casos.js` y `casos2.js`, fondos de sus fotos en `casas.js`; el que está en casa es uno más de la familia con `aco`, y los que se han ido viven en `S.acogidos`, que no se borra nunca); `lazos.js`, cómo se llevan entre ellos; `salidas.js`, la salida de cada noche (textos y dibujos en `noches.js`); `historias.js`, los líos del edificio, un capítulo al día (textos en `cuentos.js` y `cuentos2.js`); `averias.js`, gotera, apagón y mosca; `cocina.js`, la olla y las recetas; `suenos.js`, el sueño que se juega (escena `sueno`); `estaciones.js`, lo que cambia con la fecha, y la Navidad; `concurso.js`, el tema de cada semana; `cerca.js`, cuidarlo; `decorar.js`, `ropero.js` y `estante.js`, lo que dicen; `latas.js`, la lluvia de latas y el menú de jugar; `luz.js`, el punto de luz; `capricho.js`, los tres encargos del día; `paloma.js`, la que entra a robar; `otros.js`, los demás gatos que andan por el piso; `visitas.js`, quién llama y qué opina; `regalos.js`, la vitrina; `estilos.js`, los títulos del piso; `familia.js`, los otros gatos de casa (lo propio de cada gato está en `SUYO`: si añades un dato que sea del gato, ponlo ahí); `salas.js`, las habitaciones (`S.piso` es la que se ve; lo fijo de cada una está en `SAL`, en `piso.js`); `trastos.js`, lo que tira de los bordes; `notas.js`, la vecina; `diario.js`, cámara, álbum, días señalados y boletín (los tres se cuelgan de `Piso.extra`); `duelos.js`, los juegos de dos por wifi; `amigos.js`, las visitas por wifi (la red, en `Red.java` y `VecinosPlugin.java`); `alma.js`, manías y «mientras no estabas»; `libreta.js`, la libreta (lo de hoy y todo lo demás: si añades algo que se abra, ponlo ahí) y preguntar a la vecina; `charla.js`, hablar con el gato (textos en `hablas.js`, por carácter; lo que recuerda, en `S.habla.m`); `novedades.js`, el actualizador.
- `catalogo.js` tiene nombres, precios y usos de los muebles. Los que hacen algo especial (piano, novela, aspirador, alfombra que vuela…) están en `enseres.js`: `USA` es lo que hace el gato y `TOCA` lo que pasa al tocarlos. `frases.js`, lo que dice el gato.
- `arte/` dibuja los muebles (`muebles.js` y `muebles2.js`): `sh arte/generar.sh` rehace `www/img` y `www/medidas.js`. El icono, con `node arte/icono.js`.
- Al subir a `main` se publica una versión, y el mensaje del commit sale como novedades: escríbelo para quien juega. Los cambios que solo tocan `.md` o `arte/` no publican.
- Sigue la guía del universo hasta su commit `7eafc61`.
- En lo que dice un gato, `ø` es la o o la a según sea gato o gata, y `{uno|una}` elige (`Juego.gen`). Cuatro de los cinco de la casa son gatas.
- `secretos.js`: no se lo cuentes a Gabriel, quiere encontrarlos.

## Cómo trabajar con Gabriel

- Publica siempre cada versión sin preguntarle: solo puede ver lo hecho una vez publicado.
- No programa: explica las decisiones en lenguaje llano y breve.
- Decide viendo. Enséñale imágenes o algo que pueda tocar, con varias opciones.
- Pregunta todo junto al principio. No pares a preguntar en cada paso.
- Una etapa cada vez, pero sin parar entre ellas ni pedirle permiso para seguir: publica y empieza la siguiente (30-12-2026). Si pide algo de otra etapa, apúntalo en el backlog y recuérdaselo.
- De la técnica del casino (Capacitor, PixiJS, APK con GitHub Actions y botón Actualizar) se puede copiar lo que sirva: su repositorio es público.
