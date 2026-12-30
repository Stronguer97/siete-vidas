/* Une las piezas: botones, volver, hoja de reclamaciones y arranque. */
{
const{$,S,ico,IC,guarda}=Juego,R=document.documentElement;
$('bAtras').innerHTML=ico(IC.atras);$('bAj').innerHTML=ico(IC.tuerca);$('foto').innerHTML=ico(IC.foto,40);
$('barras').innerHTML=Juego.NEC.map(([k,n,c])=>`<div>${n}<span><i data-n="${k}" style="background:${c}"></i></span></div>`).join('')+'<div class="todo" id="humT"></div><div class="todo" id="estT" hidden></div><div class="todo"><div id="nivT"></div><span><i id="nivB" style="background:#5cf08a"></i></span></div><div class="todo" id="mans"></div><div class="todo"><button class="px" id="bFam">Quién vive aquí</button></div><div class="todo dos"><button class="px" id="bYo">Cómo es</button><button class="px" id="bDia">Su diario</button></div><div class="todo dos"><button class="px" id="bAlb">Álbum</button><button class="px" id="bBol">Boletín</button></div><div class="todo dos"><button class="px" id="bHis">Historias</button><button class="px" id="bCon">Concurso</button></div>';
Juego.nombre=()=>$('bNom').textContent=S.gato?Gatos.nombre(S.gato):'Siete Vidas';Juego.nombre();Juego.marcador();
const barras=v=>{const e=$('barras');e.hidden=!v;$('bNom').setAttribute('aria-expanded',!!v);if(v)Juego.barras()};
$('bNom').onclick=()=>{if(!S.gato||Piso.modo.panel)return;Sonido.toque();barras($('barras').hidden)};
$('bFam').onclick=()=>{barras(false);Familia.abre()};$('bAlb').onclick=()=>{Sonido.toque();barras(false);Diario.album()};$('bBol').onclick=()=>{barras(false);Diario.ver()};$('bHis').onclick=()=>{Sonido.toque();barras(false);Historias.abre()};$('bCon').onclick=()=>{barras(false);if(S.queja){Sonido.no();return Piso.di(Juego.elige(Frases.enfado))}if(Juego.viva!=='piso'){Juego.pasa('piso').then?.(()=>Concurso.abre());return}Concurso.abre()};$('bYo').onclick=()=>{Sonido.toque();barras(false);Caracter.abre()};$('bDia').onclick=()=>{barras(false);Memorias.abre()};Memorias.punto();
$('bAj').onclick=()=>{Sonido.toque();barras(false);Ajustes.abre()};
$('bAtras').onclick=()=>{Sonido.toque();Juego.atras()};
// Un solo «atrás» para el botón de la pantalla y el del móvil
Juego.atras=()=>{if($('dlg').open){if(!$('dlg').dataset.fija)Juego.cierra();return true}if(!$('barras').hidden){barras(false);return true}
 if(Juego.viva==='cerca'){if(!Cerca.atras())Juego.pasa('piso');return true}if(Piso.modo.panel){Decorar.sale();return true}if(Juego.viva==='estante'){Estante.pausa();return true}if(Juego.viva==='latas'){Latas.pausa();return true}if(Juego.viva==='luz'){Luz.pausa();return true}if(Juego.viva==='sueno'){Suenos.pausa();return true}if(Juego.enRed){Amigos.pregunta();return true}if(Juego.viva==='piso'&&S.gato){Juego.pasa('portada');return true}return false};
/* ---------- Hoja de reclamaciones ---------- */
const PIDE={ham:'Comida. De la buena, a ser posible.',ene:'Una cama y silencio.',hig:'Un baño. No se comentará.',ani:'Atención. Mucha. Ahora.'},MOT={ham:'el cuenco vacío',ene:'la falta de descanso',hig:'el estado de su pelo',ani:'el abandono'};
const hoja=()=>{const q=S.queja;if(!q)return;Juego.ventana(`<h2 id="dt">Hoja de reclamaciones</h2><p>Número ${q.n}. Presentada por <b>${Juego.esc(Gatos.nombre(S.gato))}</b>, residente en este piso.</p><h3>Motivo</h3><p>${q.h>1?`Tras ${q.h>48?Math.round(q.h/24)+' días':q.h+' horas'} de espera, el abajo firmante protesta por `:'El abajo firmante protesta por '}${q.pide.map(k=>MOT[k]).join(' y ')}.</p><h3>Exige</h3><ul>${q.pide.map(k=>`<li>${PIDE[k]}</li>`).join('')}</ul><p class="firma">Firmado con la pata, y no tiembla.</p><button class="px oro mid" id="hO">Atenderlo</button>`,null,{clase:'papel'});Sonido.carton();$('hO').onclick=()=>{Juego.cierra();if(Juego.viva==='piso')Juego.pasa('cerca')}};
$('hoja').textContent='Queja\nformal';$('hoja').onclick=hoja;Juego.hoja=hoja;
/* ---------- Botones del piso ---------- */
$('bDec').onclick=()=>{Sonido.toque();barras(false);Decorar.entra()};$('bJue').onclick=()=>{Sonido.toque();barras(false);Latas.menu()};$('bRop').onclick=()=>{Sonido.toque();barras(false);Ropero.abre()};
if(!window.Decorar)$('bDec').hidden=true;if(!window.Ropero)$('bRop').hidden=true;if(!window.Estante){$('bJue').textContent='Cuidarlo';$('bJue').onclick=()=>{Sonido.toque();if(S.gato)Juego.pasa('cerca')}}
const pasos=Juego.E.piso.paso;Juego.E.piso.paso=dt=>{pasos(dt);Juego.charla(dt)};
setInterval(()=>{$('hoja').hidden=!S.queja},300);
/* ---------- Entrar ---------- */
let dentro=false;const saluda=()=>{const v=Juego.vuelta();if(!S.gato)return Inicio.empieza();Caracter.jornada(v);Memorias.ausencia(v);setTimeout(Caracter.llega,900);window.Alma?.vuelve?.(v)||setTimeout(()=>{if(Juego.viva!=='piso')return;Piso.di(Juego.elige(S.queja?Frases.enfado:Frases[Juego.falta()||'hola']));Inicio.empieza()},700)};
$('eGo').onclick=async()=>{if($('eGo').disabled)return;$('eGo').disabled=true;Sonido.entrar();Juego.vibrar(20);Salas.alEntrar();await Promise.all([Piso.carga(),Cerca.carga()]);await Juego.pasa('piso',null,260);$('eGo').disabled=false;saluda()};
for(const c of['portada','piso','cerca','estante','latas','luz','sueno']){const v=Juego.E[c],a=v.entra;v.entra=o=>{barras(false);Inicio.pista('');a(o);if(c==='piso'&&S.gato&&S.guia===1)setTimeout(()=>Juego.viva==='piso'&&Inicio.pista('Tócalo para acercarte'),500)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){S.t=Date.now();guarda();window.Avisos?.prepara?.()}else{window.Avisos?.quita?.();if(Juego.viva==='portada')return;const h=Juego.vuelta();if(S.gato){Caracter.jornada(h);Memorias.ausencia(h);if(h>.2&&Juego.viva==='piso')Caracter.llega()}if(h>.5)window.Alma?.vuelve?.(h)}});
addEventListener('pagehide',()=>guarda());
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('dlg').open)Juego.atras()});
addEventListener('contextmenu',e=>e.preventDefault());
Juego.suena();
(async()=>{const t=new Promise(r=>setTimeout(r,4000));await Promise.race([Promise.all([document.fonts.load('28px "Jersey 10"'),Juego.carga('portada/'+(Juego.noche()>.5?'noche':'dia')),Juego.carga('piso/m/cajac')]),t]);await Juego.ver('portada');$('telon').classList.remove('v');Juego.listo=true;Piso.carga();Cerca.carga();Juego.carga('portada/dia');Juego.carga('portada/noche')})();
}
