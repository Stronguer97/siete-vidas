/* Decorar con el piso delante: se elige abajo, se prueba al momento y se coloca por casillas. */
window.Decorar=(()=>{
const{$,S,lim,guarda,BI,elige,carga}=Juego,{TODO,SECCION}=Catalogo,modo=Piso.modo,R=document.documentElement;
const FIJAS=['cuenco','banera'];
let sec='camas',nuevo=false,antes=null,prueba=null,dif=[0,0],arrastra=false,sel='';
const mio=n=>S.piso.tiene.includes(n),puesto=n=>S.piso.m.find(m=>m.n===n),esPared=n=>/^(pared|suelo)/.test(n),capa=n=>n.startsWith('pared')?'pared':'suelo';
// Copias compradas que no están puestas en ninguna habitación
const libres=n=>S.piso.tiene.filter(q=>q===n).length-Salas.fuera(n).length-(puesto(n)?1:0),casa=()=>Salas.en('estudio');let trae='';
const lista=()=>Object.keys(TODO).filter(n=>TODO[n].s===sec&&(casa()||!FIJAS.includes(n))&&(n!=='caja'||puesto('caja'))&&(!['vitrina','arbol'].includes(n)||mio(n))).sort((a,b)=>TODO[a].p-TODO[b].p);
/* ---------- Panel ---------- */
const mini=(c,n)=>{c.width=150;c.height=120;const x=c.getContext('2d');const pon=()=>{x.clearRect(0,0,150,120);if(esPared(n)){const i=Juego.img('piso/s/'+n);if(!i)return;n[0]==='p'?x.drawImage(i,i.width*.55,i.height*.06,i.width*.2,i.width*.16,0,0,150,120):x.drawImage(i,i.width*.3,i.height*.5,i.width*.3,i.width*.24,0,0,150,120)}else{const i=Juego.img('piso/m/'+n),m=MEDIDAS.piso.muebles[n].m[0];if(!i)return;const k=Math.min(142/m[1],114/m[2],.62);x.drawImage(i,m[0],0,m[1],m[2],75-m[1]*k/2,60-m[2]*k/2,m[1]*k,m[2]*k)}};carga(esPared(n)?'piso/s/'+n:'piso/m/'+n).then(pon)};
const estado=n=>esPared(n)?S.piso[capa(n)]===+n.slice(5)&&!prueba?'Puesto':mio(n)?'Tuyo':BI(TODO[n].p):puesto(n)&&!(nuevo&&modo.lleva?.n===n)?'Puesto':n==='caja'||libres(n)>0?'Guardado':mio(n)?`En ${Salas.L[Salas.fuera(n)[0]]?.n.toLowerCase()||'casa'}`:BI(TODO[n].p);
const pinta=()=>{const e=$('panel'),y=e.querySelector('.cartas')?.scrollLeft||0,ty=e.querySelector('.tabs')?.scrollLeft||0,mismo=pinta.s===sec;pinta.s=sec;
 e.innerHTML=`<div class="hace" id="dHace"></div><div class="tabs" role="tablist">${Object.entries({...SECCION,estilos:'Estilos'}).filter(([k])=>!Salas.en('azotea')||!['paredes','suelos'].includes(k)).map(([k,n])=>`<button role="tab" data-s="${k}" aria-selected="${k===sec}">${n}</button>`).join('')}</div><div class="cartas">${sec==='estilos'?Estilos.cartas():lista().map(n=>`<button data-n="${n}" aria-pressed="${n===sel}"><canvas></canvas><b>${TODO[n].n}</b><small>${estado(n)}</small></button>`).join('')}</div>`;
 e.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{Sonido.toque();if(!suelta())return;sec=b.dataset.s;sel='';pinta();mandos()});e.querySelectorAll('[data-n]').forEach(b=>{mini(b.firstChild,b.dataset.n);b.onclick=()=>{Sonido.toque();coge(b.dataset.n)}});
 e.querySelector('.tabs').scrollLeft=ty;if(mismo)e.querySelector('.cartas').scrollLeft=y;const a=e.querySelector('[aria-selected=true]'),t=e.querySelector('.tabs');if(a.offsetLeft<t.scrollLeft||a.offsetLeft+a.offsetWidth>t.scrollLeft+t.offsetWidth)t.scrollLeft=a.offsetLeft-60;mandos()};
const mandos=()=>{const e=$('dHace'),m=modo.lleva;if(!e)return;let h='';
 if(m){const med=Piso.med(m.n).m.length>1;h=(med?'<button class="px" id="dG">Girar</button>':'')+(trae?`<button class="px verde" id="dT">Traer</button>${['vitrina','arbol','robot'].includes(m.n)?'':'<button class="px oro" id="dC">Otro</button>'}<button class="px" id="dN">Dejar</button>`:nuevo?`<button class="px oro" id="dC">Comprar</button><button class="px" id="dN">Dejar</button>`:`<button class="px verde" id="dP">Poner</button>${FIJAS.includes(m.n)?'':'<button class="px" id="dA">Guardar</button>'}`)}
 else if(prueba)h=mio(prueba.n)?'':`<button class="px oro" id="dC">Comprar</button><button class="px" id="dN">Dejar</button>`;
 const t=TODO[sel];e.innerHTML=`<div class="fila">${h}</div>`+(sel&&t?`<p>${trae?`Está en ${Salas.L[trae].n.toLowerCase()}. Lo traes de allí o compras otro por ${BI(t.p)}.`:t.d}</p>`:`<p>Elige algo o toca un mueble para moverlo</p>`);
 if($('dG'))$('dG').onclick=()=>{const[a,b]=Piso.talla(m);m.g=(m.g+1)%4;const[c,d]=Piso.talla(m);m.x=lim(Math.round(m.x+(a-c)/2),0,Piso.CX-c);m.z=lim(Math.round(m.z+(b-d)/2),0,Piso.CZ-d);Sonido.clic();Juego.vibrar(8)};
 if($('dT'))$('dT').onclick=e=>{if(!Piso.cabe(m)){Juego.sacude(e.currentTarget);return Juego.aviso('Ahí no cabe. Busca sitio en verde.')}Salas.quita(m.n,trae);trae='';nuevo=false;poner()};
 if($('dP'))$('dP').onclick=e=>{if(!poner())Juego.sacude(e.currentTarget)};if($('dA'))$('dA').onclick=guardar;if($('dC'))$('dC').onclick=e=>comprar(e.currentTarget);if($('dN'))$('dN').onclick=()=>{Sonido.toque();suelta(1);sel='';pinta()}};
/* ---------- Coger, poner, guardar ---------- */
const bajaGato=m=>{const g=Piso.g;if(g.obj===m||g.sobre?.m===m){g.obj=null;g.uso=null;if(g.y>.05||g.sobre){Piso.ocupa();Piso.baja()}else{g.pose='';Piso.quieto()}}};
const levanta=m=>{antes={x:m.x,z:m.z,g:m.g};nuevo=false;modo.lleva=m;sel=m.n;sec=TODO[m.n].s;bajaGato(m);Piso.ocupa();Sonido.salto();Juego.vibrar(12);pinta()};
const aparta=()=>{const g=Piso.g;Piso.ocupa();if(!S.gato||g.y>.05||g.salto)return;const q=Piso.libre(g.x,g.z);if(q&&(q[0]!==g.x||q[1]!==g.z)){g.ruta=[];g.pose='';Piso.brinca(q[0],0,q[1],()=>Piso.quieto(2))}};
const poner=()=>{const m=modo.lleva,an=antes;if(!m)return true;if(!Piso.cabe(m)){Juego.aviso('Ahí no cabe. Busca sitio en verde.');return false}modo.lleva=null;m.bota=.45;if(!S.piso.m.includes(m))S.piso.m.push(m);Sonido.golpe();Juego.vibrar(22);const[x,z]=Piso.centro(m);Piso.suelta('mota',x,.1,z,6,{c:'#e8d0a8'});sel='';antes=null;aparta();guarda();if(an&&(an.x!==m.x||an.z!==m.z||an.g!==m.g))window.Capricho?.pasa('mueve');pinta();return true};
const guardar=()=>{const m=modo.lleva;modo.lleva=null;S.piso.m=S.piso.m.filter(q=>q!==m);sel='';antes=null;Sonido.pasada();Piso.ocupa();guarda();Juego.aviso(m.n==='caja'?'Fuera caja. Él no opina lo mismo.':'Guardado en el trastero',1800);pinta()};
// Suelta lo que se tenga en la mano: si es tuyo vuelve a su sitio, si era una prueba se quita
const suelta=()=>{trae='';const m=modo.lleva;if(prueba){S.piso[prueba.c]=prueba.a;prueba=null}if(m){modo.lleva=null;if(!nuevo){if(!Piso.cabe(m)&&antes)Object.assign(m,antes);if(!S.piso.m.includes(m)&&Piso.cabe(m))S.piso.m.push(m);if(antes&&(antes.x!==m.x||antes.z!==m.z||antes.g!==m.g))window.Capricho?.pasa('mueve')}nuevo=false;antes=null;aparta();guarda()}return true};
const coge=n=>{suelta();if(esPared(n)){const c=capa(n),i=+n.slice(5);sel=n;carga('piso/s/'+n);if(mio(n)){S.piso[c]=i;Sonido.prenda();carga('cerca/'+n);guarda()}else{prueba={c,a:S.piso[c],n};S.piso[c]=i}return pinta()}
 const p=puesto(n);carga('piso/m/'+n);if(Piso.med(n).l)carga('piso/m/'+n+'-luz');if(p){if(p.emb)return Juego.aviso('Está en su caja. Ábrela primero.');return levanta(p)}
 const m={n,x:0,z:0,g:0,on:TODO[n].luz?1:0};Piso.ocupa();let q=null;for(let g=0;g<4&&!q;g++){m.g=g;q=Piso.hueco(m,Piso.CX/2,Piso.CZ/2)}if(!q){m.g=0;q=[4,9]}[m.x,m.z]=q;nuevo=n!=='caja'&&libres(n)<1;trae=nuevo&&mio(n)?Salas.fuera(n)[0]||'':'';sel=n;modo.lleva=m;if(!nuevo)antes={x:m.x,z:m.z,g:m.g};Piso.ocupa();pinta()};
const comprar=b=>{const n=sel,t=TODO[n],m=modo.lleva;if(m&&!Piso.cabe(m)){Juego.sacude(b);return Juego.aviso('Ahí no cabe. Busca sitio en verde.')}if(S.big<t.p){Juego.sacude(b);return Juego.aviso(`Te faltan ${BI(t.p-S.big)}. Se ganan jugando.`)}
 S.piso.tiene.push(n);S.compras=(S.compras||0)+1;window.Diario?.apunta('compra');Juego.paga(t.p);Sonido.caja();Juego.vibrar([20,40,40]);
 if(!m){prueba=null;carga('cerca/'+n);guarda();Juego.aviso('Ya lo tienes puesto');return pinta()}
 trae='';modo.lleva=null;nuevo=false;antes=null;sel='';S.piso.m.push(m);if(Piso.plano(m)){m.bota=.4;Sonido.golpe();aparta();guarda();window.Alma?.cuenta?.('compra');return pinta()}
 m.emb=1;m.cae=7;aparta();guarda();sale();setTimeout(()=>Inicio.pista('Ha llegado tu pedido. Toca la caja.'),700)};
// Al abrir la caja sale el mueble, y la caja vacía se queda al lado
const desembala=m=>{if(m.abre)return;if(m.n==='caja'&&!S.gato)return Inicio.caja(m);m.abre=1;Inicio.pista('');Sonido.cinta();Juego.vibrar([20,30,20]);m.tiembla=.4;setTimeout(()=>{delete m.abre;m.emb=0;m.bota=.5;const[x,z]=Piso.centro(m);Piso.suelta('chispas',x,1,z,10,{c:'#ffd23f'});Sonido.premio(0);let c=puesto('caja');if(!c){c={n:'caja',x:0,z:0,g:0};S.piso.m.push(c)}bajaGato(c);S.piso.m=S.piso.m.filter(q=>q!==c);Piso.ocupa();const q=Piso.hueco(c,x*2,z*2+3);if(q){[c.x,c.z]=q;c.bota=.4;S.piso.m.push(c)}aparta();guarda();window.Alma?.cuenta?.('compra');
  if(q&&!S.queja)setTimeout(()=>{if(Juego.viva!=='piso'||modo.panel||Piso.g.fuera||Piso.g.cogido)return;Piso.di(elige(['¿Todo esto para mí? Digo la caja.','El mueble, regular. La caja, soberbia.','Quita, que hay caja.','Has comprado una caja. Y venía con algo.']));Piso.g.prisa=2.3;Piso.usa(c)},1100)},420)};
/* ---------- El dedo ---------- */
const cerca=p=>{const m=modo.lleva,[a,b]=Piso.talla(m),[x,z]=Piso.mundo(...p);return x*2>m.x-1&&x*2<m.x+a+1&&z*2>m.z-4&&z*2<m.z+b+1};
const abajo=(p,q)=>{arrastra=false;if(modo.lleva){if(!cerca(p)){if(q?.m&&q.m!==modo.lleva&&!nuevo&&!q.m.emb&&Piso.cabe(modo.lleva)){poner();levanta(q.m)}else return}}else if(q?.m){if(q.m.emb)return;suelta();levanta(q.m)}else return;const m=modo.lleva,[x,z]=Piso.mundo(...p);dif=[x*2-m.x,z*2-m.z];arrastra=true};
const mueve=p=>{const m=modo.lleva;if(!m||!arrastra)return false;const[a,b]=Piso.talla(m),[x,z]=Piso.mundo(...p),X=lim(Math.round(x*2-dif[0]),0,Piso.CX-a),Z=lim(Math.round(z*2-dif[1]),0,Piso.CZ-b);if(X!==m.x||Z!==m.z){m.x=X;m.z=Z;Sonido.tic();Juego.vibrar(4,1)}return true};
const arriba=(p,q,mov)=>{const m=modo.lleva;if(m&&!arrastra&&!mov){const[a,b]=Piso.talla(m),[x,z]=Piso.mundo(...p);m.x=lim(Math.round(x*2-a/2),0,Piso.CX-a);m.z=lim(Math.round(z*2-b/2),0,Piso.CZ-b);Sonido.tic()}arrastra=false};
/* ---------- Entrar y salir ---------- */
const mide=()=>{modo.panel=$('panel').offsetHeight-(parseFloat(getComputedStyle($('panel')).paddingBottom)||0);Piso.mide()};
const entra=()=>{if(!S.gato)return;R.dataset.piso='decora';Piso.zoom=1;sel='';$('bNom').textContent='Decorar';Inicio.pista('');pinta();mide();Piso.globoFuera()};
const sale=()=>{suelta();modo.panel=0;R.dataset.piso='';Juego.nombre();Piso.mide();guarda();window.Estilos?.mira()};
addEventListener('resize',()=>{if(modo.panel)mide()});
return{entra,sale,abajo,mueve,arriba,desembala,coge,comprar,poner}})();
