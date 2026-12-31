/* Dibujos del universo de Casino Sinblanca: trazos, gatos, ropa, símbolos, ficha, chapa y tarjeta.
   Copia de www/pixel.js, www/gatos.js y www/dibujos.js del casino, versión 0.1.6 (30-12-2026), en un solo archivo.
   Todo se dibuja por código sobre un canvas; no hay archivos de imagen. Es JavaScript de navegador, sin librerías.

   Gatos.foto(gato, vista, paso, ojos, cola, lienzo?)  una postura suelta, en un canvas de 44x54
       gato   {de:'levi'} o {de:'mio', pelo:'#58b888', marca:'rayas', ojos:'#ffd23f', lleva:{cab:'gorra'}}
       vista  'f' frente · 'e' espalda · 'd' derecha · 'i' izquierda      ojos  '' · 'cerrados' · 'feliz'
   Gatos.hoja(gato)            hoja de animación: filas f,e,d,i; columnas 4 pasos, 2 de cola, ojos cerrados, feliz
   Dibujos.simbolo('ovillo')   28x28      Dibujos.ficha() y Dibujos.chapa()   15x15
   Dibujos.tarjeta({...})      150x90; escribe con la fuente "Jersey 10", que tiene que estar cargada antes
   Para que se vea nítido al ampliarlo: image-rendering:pixelated.

   Las prendas con sot:1 son secretas en el casino. */
let T=null;

/* ===== pixel.js ===== */
// Dibujo en píxeles sobre el lienzo T: trazos básicos, gatos y letras.
const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const px=(x,y,k)=>{T.fillStyle=k;T.fillRect(x|0,y|0,1,1)},R=(x,y,w,h,k)=>{T.fillStyle=k;T.fillRect(x|0,y|0,w|0,h|0)};
const E=(cx,cy,rx,ry,k)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)px(x,y,k)};
const P=(p,k)=>{const ys=p.map(q=>q[1]);for(let y=Math.min(...ys);y<=Math.max(...ys);y++){const X=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))X.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))});X.sort((a,b)=>a-b);for(let i=0;i<X.length;i+=2)R(Math.round(X[i]),y,Math.max(1,Math.round(X[i+1])-Math.round(X[i])),1,k)}};
const grad=(x0,y0,w,h,cols)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=y/h*(cols.length-1),i=Math.floor(v);px(x0+x,y0+y,cols[(v-i)*16>B[(x+x0&3)+(y+y0&3)*4]+.5?Math.min(i+1,cols.length-1):i])}};
const glow=(cx,cy,rx,ry,k,m=1)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const d=(1-Math.hypot(x/rx,y/ry))*16*m;if(d>B[((cx+x)&3)+((cy+y)&3)*4]+1)px(cx+x,cy+y,k)}};
const layer=(f,o,W=195,H=422)=>{const l=new OffscreenCanvas(W,H),old=T;T=l.getContext('2d',{willReadFrequently:true});f();const d=T.getImageData(0,0,W,H).data;T=old;if(o)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>0;if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))px(x,y,o)}T.drawImage(l,0,0)};
const cat=(X,f,k)=>layer(()=>{const p=T,x=v=>X+f*v;
 for(let i=0;i<26;i++)E(x(13+8*Math.sin(i/9)+(k.cola||0)*i*i/160),346-i,k.fl?4:2,k.fl?4:2,i>20?k.l:k.b);
 E(X,338,15,17,k.b);E(X-8*1,340,6,12,k.l);if(k.fl)P([[X-15,322],[X+15,322],[X+9,332],[X+5,329],[X,337],[X-5,329],[X-9,332]],'#fff');
 E(X-7,353,6,3,k.l);E(X+7,353,6,3,k.l);R(X,342,1,10,k.d);
 P([[X-18,308],[X-17,287],[X-5,298]],k.b);P([[X+18,308],[X+17,287],[X+5,298]],k.b);P([[X-15,302],[X-15,292],[X-9,299]],'#ff8fa8');P([[X+15,302],[X+15,292],[X+9,299]],'#ff8fa8');
 E(X,310,18,14,k.b);E(X-7,303,8,4,k.l);if(k.fl){[-19,18].forEach(q=>{R(X+q,312,2,3,k.b);R(X+q,317,2,3,k.b)})}
 if(k.ojos)[-8,7].forEach(q=>{const y=k.ojos=='feliz'?1:-1;R(X+q-3,311+y,2,2,k.b=='#2c2446'?k.e:'#0a0a18');R(X+q-1,311-y,3,2,k.h?k.e:'#0a0a18');R(X+q+2,311+y,2,2,k.h?k.e:'#0a0a18')});else [-8,7].forEach(q=>{E(X+q,310,4,5,k.e);R(X+q-1,307,3,7,'#0a0a18');R(X+q,307,2,2,'#fff')});
 R(X-1,315,3,2,'#ff7a90');px(X,317,k.w);R(X-3,318,3,1,k.w);R(X+1,318,3,1,k.w);px(X-4,317,k.w);px(X+4,317,k.w);R(X-21,314,5,1,k.w);R(X+17,314,5,1,k.w);R(X-20,317,4,1,k.w);R(X+17,317,4,1,k.w);
 P([[X,328],[X-9,323],[X-9,333]],'#ff3b5c');P([[X,328],[X+9,323],[X+9,333]],'#ff3b5c');R(X-1,326,3,4,'#ffd23f');
 if(k.h){R(X-15,295,31,3,'#0f0b22');R(X-10,273,21,22,'#2a2148');R(X-10,289,21,4,'#ff3b5c');R(X-8,275,3,13,'#5a4a90');R(X-10,273,21,1,'#5a4a90')}
},'#080a1c');
const F={S:'01111100001000001110000010000111110',I:'11111001000010000100001000010011111',N:'10001110011110110111100111000110001',B:'11110100011000111110100011000111110',L:'10000100001000010000100001000011111',A:'01110100011000111111100011000110001',C:'01111100001000010000100001000001111'};const btn=(x,y,w,h,a,b,d)=>{layer(()=>{R(x+2,y,w-4,h+4,d);R(x,y+2,w,h,d);R(x+2,y,w-4,h,a);R(x,y+2,w,h-4,a);R(x+3,y+1,w-6,2,b);R(x+1,y+3,2,h-10,b)},'#080a1c')};

const LEVI={b:'#2c2446',l:'#4a3d70',d:'#0f0b22',e:'#ffd23f',w:'#cfc4f0',h:1},LUMI={b:'#dfe4fa',l:'#ffffff',d:'#8f98c8',e:'#4fb8f0',w:'#6f78ac',fl:1};
const big=(x,y,z,cols,sh,step)=>[[1,2,()=>sh],[0,0,j=>cols[j<2?0:j<4?1:2]]].forEach(([dx,dy,k])=>[...'SINBLANCA'].forEach((h,n)=>[...F[h]].forEach((v,i)=>+v&&R(x+n*step+i%5*z+dx,y+(i/5|0)*z+dy,z,z,k(i/5|0)))));
F.O='01110100011000110001100011000101110';const word=(s,x,y,z,k)=>[...s].forEach((h,n)=>[...F[h]].forEach((v,i)=>+v&&R(x+n*z*6+i%5*z,y+(i/5|0)*z,z,z,k)));
Object.assign(F,{M:'10001110111010110001100011000110001',U:'10001100011000110001100011000101110',R:'11110100011000111110101001001010001',E:'11111100001000011110100001000011111',K:'10001100101010011000101001001010001',P:'11110100011000111110100001000010000'});
const NAMI={b:'#f7a850',l:'#ffe6c0',d:'#a8581c',e:'#6fcf57',w:'#fff',t:'#b5540f'},ISA={b:'#fb6a0c',l:'#ffb877',d:'#a83a00',e:'#ffd84a',w:'#fff'},NOB={b:'#3a2a36',l:'#5a4454',d:'#171015',e:'#7ccf6a',w:'#cbb9c6',g:1};
Object.assign(F,{V:'10001100011000110001100010101000100',T:'11111001000010000100001000010000100',D:'11110100011000110001100011000111110',P:'11110100011000111110100001000010000',Y:'10001100010101000100001000010000100','É':'00010001001111110000111101000011111','Ó':'00010001000111010001100011000101110'});
// Cabeza de gato de 28x28 para rodillos, cartas y tarjetas
const cara=(x,y,k)=>layer(()=>{P([[x+3,y+16],[x+3,y+2],[x+12,y+9]],k.b);P([[x+25,y+16],[x+25,y+2],[x+16,y+9]],k.b);P([[x+5,y+12],[x+5,y+6],[x+9,y+9]],'#ff8fa8');P([[x+23,y+12],[x+23,y+6],[x+19,y+9]],'#ff8fa8');E(x+14,y+17,12,9.5,k.b);E(x+10,y+12,5,2.5,k.l);if(k.fl)for(const q of[[0,16],[0,20],[27,16],[27,20]])R(x+q[0],y+q[1],2,2,k.b);if(k.t){R(x+13,y+8,2,4,k.t);R(x+9,y+9,1,3,k.t);R(x+18,y+9,1,3,k.t)}
for(const q of k.g?[8]:[8,18]){R(x+q,y+13,4,6,k.e);R(x+q+1,y+13,2,6,'#0a0a18');px(x+q+2,y+14,'#fff')}if(k.g){R(x+17,y+16,5,1,k.w);px(x+16,y+15,k.w);px(x+22,y+15,k.w);R(x+3,y+5,5,5,'#ff5a8a');R(x+5,y+7,1,1,'#ffd23f')}
R(x+13,y+19,3,2,'#ff7a90');R(x+11,y+22,3,1,k.w);R(x+15,y+22,3,1,k.w);R(x+1,y+19,5,1,k.w);R(x+23,y+19,5,1,k.w);if(k.h){R(x+4,y+7,20,2,'#0f0b22');R(x+8,y-1,13,8,'#2a2148');R(x+8,y+5,13,2,'#ff3b5c')}},'#1a0c34');

/* ===== gatos.js ===== */
/* Los gatos que andan por el casino: razas, ropa y posturas, dibujado todo al vuelo con pixel.js. */
window.Gatos=(()=>{
const W=44,H=54,X=22,ORO='#ffd23f',NE='#120a28';
// b pelo, l pelo claro, e ojos, w bigotes, t rayas, m manchas, c calcetines, g tuerta, fl peluchona, g2 grande
const RAZA={
 isa:{n:'Isa',d:'Grande y muy naranja',b:'#fb6a0c',l:'#ffb877',e:'#ffd84a',w:'#fff',tam:1.12},
 levi:{n:'Levi',d:'Negro y con mucha labia',b:'#2c2446',l:'#4a3d70',e:'#ffd23f',w:'#cfc4f0'},
 nobara:{n:'Nobara',d:'Tuerta y sin miedo a nada',b:'#3a2a36',l:'#5a4454',e:'#7ccf6a',w:'#cbb9c6',g:1},
 lumiere:{n:'Lumiere',d:'Blanca y peluchona',b:'#dfe4fa',l:'#ffffff',e:'#4fb8f0',w:'#6f78ac',fl:1},
 nami:{n:'Nami',d:'Atigrada y veloz',b:'#f7a850',l:'#ffe6c0',e:'#6fcf57',w:'#fff',t:'#b5540f'}};
const PELO=[['#2c2446','Negro'],['#8a8fb0','Gris'],['#eef0ff','Blanco'],['#fb6a0c','Naranja'],['#e8c090','Crema'],['#7a4a30','Marrón'],['#6a8ad8','Azul'],['#e87ab0','Rosa'],['#58b888','Menta'],['#8a54d8','Violeta']];
const MARCA=[['lisa','Liso'],['rayas','Atigrado'],['manchas','Manchas'],['calcetines','Calcetines'],['peluche','Peluchón']],OJOS=[['#ffd23f','Ámbar'],['#6fcf57','Verdes'],['#4fb8f0','Azules'],['#ff7ab0','Rosas'],['#c89aff','Lilas']];
const mez=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const raza=g=>{if(g.vidas&&window.Unico)return Unico.raza(g.vidas);if(g.de!=='mio')return RAZA[g.de]||RAZA.isa;const b=g.pelo||PELO[1][0],claro=parseInt(b.slice(3,5),16)>170;return{b,l:mez(b,'#ffffff',.38),e:g.ojos||OJOS[0][0],w:claro?'#8a80b0':'#fff',t:g.marca==='rayas'&&mez(b,'#1a0a30',.45),m:g.marca==='manchas'&&(claro?'#e8863a':mez(b,'#ffffff',.72)),c:g.marca==='calcetines',fl:g.marca==='peluche'}};

/* Ropa. Cada prenda recibe el lado que se ve: f frente, e espalda, d de perfil mirando a la derecha.
   y es la altura de la coronilla; todo baja o sube con el paso. */
const flor=(x,y,c)=>{for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2]])E(x+a,y+b,1.6,1.6,c);R(x-1,y-1,2,2,ORO)};
const cristal=(v,y,f)=>v==='f'?(f(16),f(28)):v==='d'&&f(30);
const ROPA={
 chistera:{t:'cab',n:'Chistera',p:40,f(v,y){R(X-10,y,21,2,'#0f0b22');R(X-6,y-11,13,11,'#2a2148');R(X-6,y-3,13,3,'#ff3b5c');R(X-4,y-10,2,7,'#5a4a90')}},
 flor:{t:'cab',n:'Flor',p:25,f(v,y){flor(v==='e'?X+10:X-9,y+2,'#ff5a8a')}},
 lazo:{t:'cab',n:'Lazo',p:20,f(v,y){const x=v==='e'?X-8:X+8;P([[x,y+1],[x-6,y-3],[x-6,y+5]],'#ff3b5c');P([[x,y+1],[x+6,y-3],[x+6,y+5]],'#ff3b5c');R(x-1,y,3,3,'#ffb0c0')}},
 gorra:{t:'cab',n:'Gorra',p:30,f(v,y){E(X,y+1,10,6,'#2f8fe0');R(X-10,y+2,21,3,'#2f8fe0');R(X-1,y-6,3,2,'#fff');if(v==='f'){R(X-8,y+4,17,2,'#1a5aa0');R(X-2,y-1,5,3,'#fff')}else if(v==='d')R(X+7,y+3,12,2,'#1a5aa0')}},
 fiesta:{t:'cab',n:'Gorro de fiesta',p:30,f(v,y){P([[X-6,y+2],[X+7,y+2],[X,y-11]],'#a24bff');R(X-4,y-1,8,2,ORO);R(X-2,y-6,4,2,'#4fe3ec');E(X,y-11,2,2,'#ff5a8a')}},
 cordobes:{t:'cab',n:'Sombrero cordobés',p:60,f(v,y){R(X-14,y,29,2,'#1a1230');R(X-12,y-1,25,1,'#3a2c5c');R(X-7,y-7,15,7,'#241a40');R(X-7,y-2,15,2,'#e02b4c')}},
 cocinero:{t:'cab',n:'Gorro de cocina',p:50,f(v,y){R(X-7,y-3,15,5,'#e4e8ff');E(X-5,y-6,5,4,'#fff');E(X+6,y-6,5,4,'#fff');E(X,y-8,6,4,'#fff')}},
 cascos:{t:'cab',n:'Auriculares',p:80,f(v,y){for(let i=0;i<=20;i++){const a=Math.PI*i/20;R(X-Math.cos(a)*12-1,y+9-Math.sin(a)*13,2,2,'#4fe3ec')}if(v==='d')E(X-2,y+10,4,5,'#ff4f8b');else{E(X-13,y+11,3,5,'#ff4f8b');E(X+13,y+11,3,5,'#ff4f8b')}}},
 aureola:{t:'cab',n:'Aureola',p:120,f(v,y){for(let i=0;i<40;i++){const a=i/40*6.283;R(X+Math.cos(a)*9,y-7+Math.sin(a)*2.6,2,1,i%8?'#ffe98a':'#fff')}}},
 corona:{t:'cab',n:'Corona',p:180,f(v,y){R(X-8,y-2,17,4,ORO);for(const a of[-8,-1,6]){P([[X+a,y-1],[X+a+3,y-1],[X+a+1,y-8]],ORO);R(X+a+1,y-8,1,2,'#fff6c0')}R(X-8,y+1,17,1,'#c8741e');R(X-5,y-1,2,2,'#ff3b5c');R(X,y-1,2,2,'#4fe3ec');R(X+5,y-1,2,2,'#ff3b5c')}},
 redondas:{t:'cara',n:'Gafas redondas',p:25,f(v,y){cristal(v,y,x=>{for(let i=0;i<20;i++){const a=i/20*6.283;px(x+.5+Math.cos(a)*4.4,y+10.5+Math.sin(a)*4.4,ORO)}});if(v==='f')R(21,y+10,3,1,ORO);if(v==='d')R(12,y+10,14,1,ORO)}},
 sol:{t:'cara',n:'Gafas de sol',p:40,f(v,y){cristal(v,y,x=>{R(x-4,y+7,9,6,NE);R(x-3,y+8,3,1,'#6a5ab0')});if(v==='f')R(20,y+7,5,2,NE);if(v==='d')R(11,y+8,16,2,NE)}},
 corazones:{t:'cara',n:'Gafas de corazón',p:60,f(v,y){cristal(v,y,x=>{E(x-1.5,y+8.5,2.6,2.6,'#ff2f6a');E(x+2.5,y+8.5,2.6,2.6,'#ff2f6a');P([[x-4,y+9],[x+5,y+9],[x+.5,y+15]],'#ff2f6a');px(x-2,y+8,'#fff')});if(v==='f')R(21,y+9,3,1,'#ff2f6a');if(v==='d')R(12,y+9,14,1,'#ff2f6a')}},
 monoculo:{t:'cara',n:'Monóculo',p:60,f(v,y){const x=v==='f'?28:30;if(v==='e')return;for(let i=0;i<20;i++){const a=i/20*6.283;px(x+.5+Math.cos(a)*4.4,y+10.5+Math.sin(a)*4.4,ORO)}for(let i=0;i<9;i++)px(x+4+(i>4?1:0),y+13+i,i%2?ORO:'#c8741e')}},
 antifaz:{t:'cara',n:'Antifaz',p:70,bajo:1,f(v,y){if(v==='e')return R(10,y+9,24,2,'#6a1ab0');if(v==='f'){R(10,y+7,25,7,'#8a2be0');P([[9,y+7],[14,y+7],[8,y+2]],'#8a2be0');P([[31,y+7],[36,y+7],[37,y+2]],'#8a2be0')}else{R(11,y+8,14,2,'#6a1ab0');R(25,y+7,11,7,'#8a2be0')}}},
 pajarita:{t:'cue',n:'Pajarita',p:15,f(v,y){if(v==='e')return R(16,y+20,13,2,'#c81c3c');const x=v==='d'?27:X;P([[x,y+21],[x-6,y+17],[x-6,y+26]],'#ff3b5c');P([[x,y+21],[x+6,y+17],[x+6,y+26]],'#ff3b5c');R(x-1,y+20,3,3,ORO)}},
 cascabel:{t:'cue',n:'Cascabel',p:15,f(v,y){R(15,y+20,15,2,'#e02b4c');if(v!=='e'){const x=v==='d'?28:X;E(x,y+23,2.5,2.5,ORO);R(x-1,y+24,2,1,'#8a4a10')}}},
 panuelo:{t:'cue',n:'Pañuelo',p:20,f(v,y){R(14,y+19,17,3,'#e02b4c');if(v==='f')P([[15,y+21],[30,y+21],[22,y+29]],'#e02b4c');if(v==='d')P([[20,y+21],[31,y+21],[28,y+29]],'#e02b4c');if(v==='e')P([[17,y+21],[28,y+21],[22,y+27]],'#e02b4c');for(const[a,b]of[[17,20],[22,23],[26,20]])px(a,y+b,'#fff')}},
 corbata:{t:'cue',n:'Corbata',p:30,f(v,y){R(15,y+20,15,1,'#1f6ac0');if(v==='e')return;const x=v==='d'?27:X;P([[x-2,y+20],[x+3,y+20],[x+1,y+24],[x-1,y+24]],'#2f8fe0');P([[x-1,y+23],[x+2,y+23],[x+4,y+31],[x,y+34],[x-3,y+31]],'#2f8fe0');R(x-1,y+26,3,1,'#9ad0ff');R(x-2,y+29,4,1,'#9ad0ff')}},
 bufanda:{t:'cue',n:'Bufanda',p:35,f(v,y){for(let i=0;i<18;i++)R(13+i,y+19,1,4,(i>>1)%2?'#ffd23f':'#e8305a');const x=v==='e'?26:v==='d'?16:27;for(let j=0;j<9;j++)R(x,y+22+j,4,1,(j>>1)%2?'#ffd23f':'#e8305a')}},
 perlas:{t:'cue',n:'Perlas',p:80,f(v,y){for(let i=0;i<8;i++){const a=i/7;R(14+a*15,y+19+(v==='e'?0:Math.sin(a*3.14)*4),2,2,i%2?'#fff':'#e4dcff')}}},
 jersey:{t:'cue2',n:'Jersey marinero',p:45,f(v,y){for(let j=0;j<11;j++){const w=Math.round(8.4*Math.sqrt(1-((j-5)/9)**2));R(X-w,y+22+j,w*2+1,1,(j>>1)%2?'#2f5fd0':'#fff')}}},
 chaleco:{t:'cue2',n:'Chaleco de crupier',p:60,f(v,y){for(let j=0;j<11;j++){const w=Math.round(8*Math.sqrt(1-((j-5)/9)**2));R(X-w,y+22+j,w*2+1,1,'#b81c46')}if(v==='f'){P([[18,y+21],[27,y+21],[22,y+29]],'#fff');for(const j of[29,31])px(X,y+j,ORO)}if(v==='d'){P([[25,y+21],[31,y+21],[29,y+28]],'#fff')}if(v==='e')R(17,y+27,11,1,'#7a0f30')}},
 capa:{t:'cue2',n:'Capa',p:90,tras:1,f(v,y){if(v==='f')P([[13,y+21],[32,y+21],[37,y+36],[8,y+36]],'#8a1030');else if(v==='d')P([[15,y+20],[24,y+20],[18,y+37],[5,y+36]],'#c8203c');else{P([[13,y+20],[32,y+20],[36,y+37],[9,y+37]],'#c8203c');R(18,y+24,1,12,'#8a1030');R(26,y+24,1,12,'#8a1030')}if(v!=='f')R(13,y+19,v==='d'?14:19,2,ORO)}},
 alas:{t:'cue2',n:'Alas',p:220,tras:1,f(v,y){const a=(x,k)=>{for(let i=0;i<4;i++)E(x+k*(4+i*2.6),y+22+i*2.4-(i<2?2:0),3.4,4.6-i*.6,i%2?'#dfe8ff':'#fff')};if(v==='d')a(19,-1);else{a(X-5,-1);a(X+5,1)}}},
 gangster:{t:'cab',n:'Sombrero de gánster',p:120,sot:1,f(v,y){R(X-13,y,27,3,'#4a4668');R(X-13,y,27,1,'#8a86a8');P([[X-8,y],[X-7,y-8],[X-2,y-6],[X+3,y-8],[X+9,y]],'#5a5680');R(X-8,y-3,17,3,'#120a28')}},
 bigote:{t:'cara',n:'Bigotazo',p:70,sot:1,f(v,y){if(v==='e')return;const x=v==='d'?32:X;if(v==='f'){P([[x,y+14],[x-9,y+18],[x-10,y+14],[x-6,y+15]],'#3a1a10');P([[x,y+14],[x+9,y+18],[x+10,y+14],[x+6,y+15]],'#3a1a10');R(x-4,y+14,9,3,'#3a1a10')}else{R(x-6,y+14,8,3,'#3a1a10');R(x-8,y+13,3,2,'#3a1a10')}}},
 gabardina:{t:'cue2',n:'Gabardina',p:150,sot:1,f(v,y){for(let j=0;j<14;j++){const w=8+(j>8?1:0);R(X-w,y+21+j,w*2+1,1,'#b08a58')}R(X-8,y+28,17,2,'#6a4a2a');if(v==='f'){R(X,y+22,1,13,'#7a5a38');P([[X-7,y+20],[X,y+20],[X-3,y+27]],'#d0aa78');P([[X+7,y+20],[X,y+20],[X+3,y+27]],'#d0aa78');px(X-3,y+31,'#5a3a20');px(X+3,y+31,'#5a3a20')}if(v==='d')P([[23,y+20],[31,y+20],[28,y+27]],'#d0aa78')}},
 queso:{t:'ras',n:'Trocitos de queso',p:60,sot:1,c:['#ffd23f']},
 /* Ropa de andar por casa: solo de este juego */
 vidas_lana:{t:'cab',n:'Gorro de lana',p:35,f(v,y){E(X,y,10.5,6.5,'#2f9a7a');for(const x of[-7,-3,1,5])R(X+x,y-5,1,6,'#6ad0a8');R(X-10,y+2,21,3,'#f4ead0');for(let x=-9;x<10;x+=3)R(X+x,y+2,1,3,'#d0c0a0');E(X,y-8,3.2,3,'#f4ead0');px(X-1,y-9,'#fff')}},
 vidas_ducha:{t:'cab',n:'Gorro de ducha',p:35,f(v,y){E(X,y-1,12,7.5,'#58c8f0');E(X-3,y-4,5,2.5,'#9ae4ff');for(const[a,b]of[[-8,0],[-3,-1],[3,-5],[7,-1],[0,-7]])E(X+a,y+b,1.4,1.4,'#fff');for(let x=-11;x<12;x+=3)E(X+x,y+4,1.8,1.6,'#fff')}},
 vidas_rulos:{t:'cab',n:'Rulos',p:45,f(v,y){for(const[a,b,c]of[[-8,2,'#ff7ab8'],[8,2,'#ff7ab8'],[-4,-2,'#c89aff'],[4,-2,'#c89aff'],[0,-6,'#ff7ab8']]){R(X+a-3,y+b-2,7,5,c);R(X+a-3,y+b-2,7,1,'#fff');R(X+a-1,y+b,3,1,'#8a2b6a')}}},
 vidas_cuenco:{t:'cab',n:'Cuenco de casco',p:55,f(v,y){P([[X-11,y+4],[X+12,y+4],[X+8,y-6],[X-7,y-6]],'#e8305a');R(X-12,y+3,25,2,'#ff8fa8');R(X-6,y-7,13,2,'#a81c3c');if(v!=='e'){R(X-3,y-2,6,3,'#fff');P([[X+3,y-1],[X+6,y-3],[X+6,y+2]],'#fff')}}},
 vidas_nido:{t:'cab',n:'Nido alquilado',p:160,f(v,y){E(X,y+1,12,4.5,'#8a5a30');for(let i=0;i<9;i++)R(X-11+i*2.6,y+(i%3)-1,4,1,i%2?'#c89a5a':'#5a3818');E(X,y-5,5.5,4.6,'#9aa4c8');E(X+(v==='d'?4:3),y-10,3,3,'#8088b0');R(X+(v==='d'?7:v==='e'?-1:5),y-10,2,1,'#ff9a3a');if(v!=='e')px(X+4,y-11,'#0b0722');E(X-3,y-5,3,2.5,'#c0c8e8')}},
 vidas_pepino:{t:'cara',n:'Rodajas de pepino',p:30,f(v,y){cristal(v,y,x=>{E(x+.5,y+10.5,4.4,4.4,'#2f8a4a');E(x+.5,y+10.5,3.4,3.4,'#b8f0a0');for(const[a,b]of[[-1,-1],[1,0],[0,2],[2,-1]])px(x+a,y+10+b,'#5ab86a')})}},
 vidas_buceo:{t:'cara',n:'Gafas de buceo',p:65,f(v,y){if(v==='e')return R(9,y+9,26,3,'#1a1240');if(v==='f'){R(10,y+9,25,3,'#1a1240');R(12,y+5,21,11,'#ffd23f');R(14,y+7,17,7,'#7adcf8');R(15,y+8,5,1,'#fff');R(15,y+9,2,2,'#fff')}else{R(10,y+9,16,3,'#1a1240');R(24,y+5,12,11,'#ffd23f');R(26,y+7,9,7,'#7adcf8');R(27,y+8,3,1,'#fff')}}},
 vidas_babero:{t:'cue',n:'Babero de gala',p:20,f(v,y){R(15,y+19,15,2,'#58b0e8');if(v==='e')return;const x=v==='d'?26:X;E(x,y+25,6,5.5,'#fff');P([[x-3,y+25],[x+2,y+23],[x+2,y+27]],'#58b0e8');P([[x+2,y+25],[x+5,y+23],[x+5,y+27]],'#58b0e8')}},
 vidas_pantalla:{t:'cue',n:'Pantalla de lámpara',p:50,f(v,y){P([[X-9,y+18],[X+10,y+18],[X+15,y+27],[X-14,y+27]],'#ffe0a0');R(X-9,y+18,19,1,'#e8a030');for(const a of[-7,-2,3,8])R(X+a,y+19,1,8,'#e8b860');for(let x=-14;x<15;x+=3)R(X+x,y+27,2,2,'#e8305a')}},
 vidas_delantal:{t:'cue2',n:'Delantal',p:50,f(v,y){if(v==='e'){R(14,y+28,17,2,'#fff');P([[22,y+29],[17,y+26],[17,y+33]],'#fff');P([[22,y+29],[27,y+26],[27,y+33]],'#fff');return}const x=v==='d'?25:X;R(14,y+28,17,1,'#fff');for(let j=0;j<13;j++){const a=j<5?3:6;R(x-a,y+22+j,a*2+1,1,'#fff')}for(let j=0;j<13;j+=3)for(let i=-6;i<7;i+=3)if(Math.abs(i)<=(j<5?3:6))px(x+i,y+22+j,'#ff7a90');R(x-3,y+29,7,3,'#ff7a90')}},
 vidas_pijama:{t:'cue2',n:'Pijama de lunas',p:55,f(v,y){for(let j=0;j<13;j++){const a=Math.round(8.4*Math.sqrt(1-((j-5)/10)**2));R(X-a,y+22+j,a*2+1,1,'#4a5ad0')}for(const[a,b]of[[-5,25],[3,24],[-2,30],[5,30]]){E(X+a,y+b,1.6,1.6,'#ffe98a');px(X+a+1,y+b-1,'#4a5ad0')}if(v==='f')R(X,y+22,1,11,'#8a9af0')}},
 vidas_bata:{t:'cue2',n:'Bata de señora',p:75,f(v,y){for(let j=0;j<15;j++){const a=8+(j>9?1:0);R(X-a,y+21+j,a*2+1,1,'#d86aa8')}for(const[a,b]of[[-6,24],[5,23],[-4,33],[6,32],[-7,30],[2,34]]){px(X+a,y+b-1,'#fff');px(X+a-1,y+b,'#fff');px(X+a+1,y+b,'#fff');px(X+a,y+b+1,'#fff');px(X+a,y+b,'#ffd23f')}R(X-8,y+28,17,2,'#a83a78');if(v==='f'){P([[X-5,y+20],[X+6,y+20],[X,y+27]],'#fff0f8');R(X-1,y+28,3,4,'#a83a78')}}},
 /* Segunda tanda de ropa de andar por casa */
 vidas_antenas:{t:'cab',n:'Antenas de muelle',p:40,f(v,y){for(const k of[-5,5]){for(let i=0;i<9;i++)R(X+k+(i%2?1:-1)+(k>0?i*.3:-i*.3),y-i,2,1,'#c8c8d8');E(X+k*1.6,y-10,2.6,2.6,k>0?'#ff4f8b':'#4fe3ec')}R(X-9,y+1,19,2,'#3a2c78')}},
 vidas_obra:{t:'cab',n:'Casco de obra',p:55,f(v,y){E(X,y+1,11.5,8.5,'#ffc02a');R(X-13,y+2,27,3,'#ffd84a');R(X-2,y-8,5,10,'#ffe070');R(X-13,y+4,27,1,'#c8841a')}},
 vidas_sarten:{t:'cab',n:'Sartén',p:60,f(v,y){E(X,y+1,12,4,'#2a2440');E(X,y-1,11,3,'#4a4268');E(X-2,y-2,5,1.6,'#fff');E(X-2,y-2,2,1,'#ffc02a');R(v==='i'?X-24:X+11,y-1,10,3,'#8a4a30')}},
 vidas_pina:{t:'cab',n:'Piña',p:75,f(v,y){E(X,y-4,7,8,'#ffb02a');for(let j=0;j<4;j++)for(let i=-2;i<3;i++)px(X+i*3+(j%2),y-9+j*3,'#c8741e');for(const a of[-6,-3,0,3,6])P([[X-1,y-10],[X+2,y-10],[X+a,y-18+Math.abs(a)*.5]],a%2?'#2f8f4a':'#4fb84f')}},
 vidas_seta:{t:'cab',n:'Seta',p:80,f(v,y){E(X,y-1,15,8.5,'#e8305a');R(X-16,y+3,33,6,'#0000');E(X-7,y-3,3,2.4,'#fff');E(X+4,y-6,2.6,2,'#fff');E(X+9,y,2.4,2,'#fff');E(X-1,y+1,2,1.4,'#fff')}},
 vidas_sardina:{t:'cab',n:'Sardina de sombrero',p:95,f(v,y){E(X,y-2,12,4.6,'#8ab8e8');E(X,y-1,10,2.4,'#dceeff');P([[X-11,y-2],[X-18,y-7],[X-18,y+3]],'#5a8ac8');P([[X-2,y-6],[X+4,y-10],[X+5,y-5]],'#5a8ac8');E(X+8,y-3,1.6,1.6,'#fff');px(X+8,y-3,'#0b0722')}},
 vidas_pirata:{t:'cab',n:'Sombrero de capitán',p:115,f(v,y){P([[X-15,y+3],[X-13,y-4],[X-5,y-5],[X,y-11],[X+6,y-5],[X+14,y-4],[X+16,y+3]],'#2a2148');R(X-15,y+2,31,2,ORO);if(v!=='e'){E(X+.5,y-3,3,2.6,'#fff');px(X-1,y-3,'#0b0722');px(X+1,y-3,'#0b0722');R(X-1,y,3,1,'#fff')}}},
 vidas_vikingo:{t:'cab',n:'Casco con cuernos',p:130,f(v,y){for(const k of[-1,1])P([[X+k*9,y+1],[X+k*12,y-4],[X+k*17,y-13],[X+k*18,y-3],[X+k*12,y+4]],'#fff0d8');E(X,y+1,11,8.5,'#a8b0c8');R(X-11,y+2,23,3,ORO);R(X-1,y-7,3,10,ORO);px(X-7,y+3,'#8a4a10');px(X+7,y+3,'#8a4a10')}},
 vidas_mago:{t:'cab',n:'Gorro de mago',p:145,f(v,y){P([[X-9,y+2],[X+10,y+2],[X+5,y-9],[X+9,y-17],[X-1,y-12]],'#4a3ad0');R(X-14,y+1,29,3,'#3a2ab0');for(const[a,b]of[[-3,-3],[4,-7],[2,0]]){R(X+a-1,y+b,3,1,'#ffe98a');R(X+a,y+b-1,1,3,'#ffe98a')}R(X-9,y,19,1,ORO)}},
 vidas_tirita:{t:'cara',n:'Tirita',p:15,f(v,y){if(v==='e')return;const x=v==='d'?27:12;R(x-3,y+14,8,3,'#f0b890');R(x-1,y+14,3,3,'#fff0e0');px(x-3,y+15,'#c88860');px(x+4,y+15,'#c88860')}},
 vidas_parche:{t:'cara',n:'Parche',p:45,f(v,y){if(v==='e')return R(10,y+7,25,1,NE);const x=v==='f'?28.5:30.5;for(let i=0;i<24;i++)R(10+i,y+4+i*.18,1,1,NE);E(x,y+10,4.6,4.6,NE);px(x-1,y+8,'#5a4a90')}},
 vidas_nariz:{t:'cara',n:'Gafas con nariz',p:60,f(v,y){cristal(v,y,x=>{for(let i=0;i<20;i++){const a=i/20*6.283;px(x+.5+Math.cos(a)*4.6,y+10.5+Math.sin(a)*4.6,NE);px(x+.5+Math.cos(a)*5.2,y+10.5+Math.sin(a)*4.6,NE)}R(x-3,y+4,8,2,'#5a3018')});if(v==='e')return;const n=v==='d'?33:X;R(n-2,y+9,5,1,NE);E(n+.5,y+13,3,3.4,'#ffb48a');R(n-5,y+16,12,2,'#5a3018')}},
 vidas_rosa:{t:'cara',n:'Rosa en la boca',p:70,f(v,y){if(v==='e')return;const x=v==='d'?31:X;R(x-9,y+16,18,1,'#2f8f4a');px(x-4,y+15,'#4fb84f');px(x+3,y+17,'#4fb84f');E(x+10,y+15,3.4,3.2,'#e8305a');E(x+10,y+15,1.6,1.4,'#8a1030');px(x+9,y+13,'#ff8fa8')}},
 vidas_medalla:{t:'cue',n:'Medalla de chocolate',p:90,f(v,y){R(15,y+19,15,2,'#e8305a');if(v==='e')return;const x=v==='d'?28:X;P([[x-5,y+20],[x+6,y+20],[x+1,y+25]],'#e8305a');P([[x-2,y+20],[x+3,y+20],[x+.5,y+24]],'#fff');E(x,y+27,4,4,ORO);E(x,y+27,2.6,2.6,'#c8841a');px(x-1,y+26,'#fff6c0')}},
 vidas_boa:{t:'cue',n:'Boa de plumas',p:120,f(v,y){for(let i=0;i<9;i++)E(13+i*2.2,y+21+Math.sin(i*1.3),2.6,2.6,i%2?'#ff7ab8':'#ff9ac8');const x=v==='e'?28:v==='d'?16:29;for(let j=0;j<5;j++)E(x+(j%2),y+23+j*2.4,2.6,2.2,j%2?'#ff9ac8':'#ff7ab8')}},
 vidas_camara:{t:'cue',n:'Cámara de turista',p:65,f(v,y){R(15,y+20,15,1,NE);if(v==='e')return;const x=v==='d'?27:X;R(x-5,y+25,11,7,'#3a3458');R(x-2,y+24,4,1,'#3a3458');E(x+.5,y+28.5,2.8,2.8,'#c8c8d8');E(x+.5,y+28.5,1.6,1.6,'#4fb8f0');px(x+4,y+26,'#ff5a6a')}},
 vidas_flotador:{t:'cue2',n:'Flotador de pato',p:110,f(v,y){for(let i=0;i<15;i++)E(X-10+i*1.45,y+29+Math.sin(i/14*3.14)*2,3,3.2,'#ffd23f');if(v==='e')return;const x=v==='d'?35:X+11;E(x,y+24,3.8,3.6,'#ffd84a');P([[x+2,y+23],[x+7,y+24],[x+2,y+26]],'#ff8a2a');px(x+1,y+23,'#0b0722')}},
 vidas_chubasquero:{t:'cue2',n:'Chubasquero',p:85,f(v,y){for(let j=0;j<15;j++){const a=8+(j>7?1:0)+(j>11?1:0);R(X-a,y+21+j,a*2+1,1,'#ffd23f')}R(X-9,y+35,19,1,'#e8a030');if(v==='f'){R(X,y+22,1,13,'#e8a030');for(const j of[25,29,33])px(X+2,y+j,'#0b0722');P([[X-7,y+20],[X+8,y+20],[X,y+25]],'#ffe98a')}if(v==='d')P([[21,y+20],[31,y+20],[28,y+25]],'#ffe98a')}},
 vidas_mochila:{t:'cue2',n:'Mochila',p:80,tras:1,f(v,y){if(v==='f'){for(const x of[15,28])R(x,y+21,2,10,'#e8305a');return}if(v==='d'){R(7,y+22,9,13,'#4fb8f0');R(6,y+27,5,6,'#2f8fd0');R(9,y+21,5,1,'#ffd23f');R(16,y+22,8,2,'#e8305a')}else{R(X-7,y+21,15,14,'#4fb8f0');R(X-5,y+27,11,6,'#2f8fd0');R(X-1,y+26,3,2,'#ffd23f');R(X-3,y+20,7,1,'#e8305a')}}},
 vidas_abeja:{t:'cue2',n:'Disfraz de abeja',p:130,f(v,y){for(let j=0;j<13;j++){const a=Math.round(8.6*Math.sqrt(1-((j-5)/10)**2));R(X-a,y+22+j,a*2+1,1,(j>>1)%2?'#2a2148':'#ffd23f')}if(v==='e')for(const k of[-1,1])E(X+k*6,y+24,4,5.500,'#dff4ff');if(v==='d')E(14,y+23,4,5,'#dff4ff')}},
 vidas_frac:{t:'cue2',n:'Frac',p:160,f(v,y){for(let j=0;j<14;j++){const a=8+(j>9?1:0);R(X-a,y+21+j,a*2+1,1,'#2a2148')}if(v==='f'){P([[X-5,y+20],[X+6,y+20],[X+3,y+33],[X-2,y+33]],'#fff');for(const j of[27,30])px(X,y+j,'#0b0722');P([[X,y+22],[X-4,y+20],[X-4,y+25]],'#fff0a0');P([[X,y+22],[X+5,y+20],[X+5,y+25]],'#fff0a0')}if(v==='d'){P([[25,y+20],[31,y+20],[30,y+32],[27,y+32]],'#fff');P([[13,y+33],[19,y+33],[11,y+39]],'#2a2148')}if(v==='e'){P([[14,y+34],[20,y+34],[16,y+40]],'#2a2148');P([[25,y+34],[31,y+34],[29,y+40]],'#2a2148')}}},
 vidas_astro:{t:'cue2',n:'Traje de astronauta',p:280,f(v,y){for(let j=0;j<15;j++){const a=9+(j>2&&j<12?1:0);R(X-a,y+21+j,a*2+1,1,'#eef2ff')}R(X-10,y+31,21,2,'#ff8a2a');R(X-9,y+20,19,2,'#a8b4d8');if(v==='e'){R(X-6,y+23,13,8,'#a8b4d8');R(X-4,y+25,3,4,'#4fe3ec');R(X+2,y+25,3,4,'#e8305a');return}const x=v==='d'?26:X;R(x-4,y+24,9,5,'#8a94c0');px(x-2,y+26,'#ff5a6a');px(x,y+26,'#5cf08a');px(x+2,y+26,'#ffd23f')}},
 vidas_estrellas:{t:'ras',n:'Estrellas fugaces',p:120,c:['#ffe98a','#fff']},vidas_burbujas:{t:'ras',n:'Burbujas',p:75,c:['#9adcf0','#dff6ff']},vidas_raspas:{t:'ras',n:'Raspas',p:100,c:['#fff','#dfe8ff']},
 vidas_pelusas:{t:'ras',n:'Pelusas',p:45,c:['#c8bcd8','#e8e0f0']},vidas_plumas:{t:'ras',n:'Plumas de paloma',p:90,c:['#c0c8e8','#fff']},
 huellas:{t:'ras',n:'Huellas',p:40,c:['#ff9ac0']},corazon:{t:'ras',n:'Corazones',p:60,c:['#ff3b6c']},chispas:{t:'ras',n:'Chispas',p:70,c:['#ffd23f','#fff','#ff8fb4']},notas:{t:'ras',n:'Notas de jazz',p:80,c:['#4fe3ec','#c89aff']},monedas:{t:'ras',n:'Monedas',p:150,c:['#ffd23f']}
};
// Dibujitos de 9x9 para el rastro
const RAS={vidas_estrellas(c){R(4,1,1,7,c);R(1,4,7,1,c);R(3,3,3,3,c);px(0,8,c);px(1,7,c)},vidas_burbujas(c){for(let i=0;i<16;i++){const a=i/16*6.283;px(4+Math.cos(a)*3.4,4+Math.sin(a)*3.4,c)}px(3,3,'#fff')},vidas_raspas(c){R(1,4,7,1,c);for(const x of[3,5])R(x,2,1,5,c);E(1.5,4.5,1.6,1.8,c);P([[7,4],[9,2],[9,7]],c)},vidas_pelusas(c){E(4,5,3,2.4,c);px(1,3,c);px(7,3,c);px(2,7,c);px(7,7,c)},vidas_plumas(c){P([[1,8],[3,3],[8,1],[6,6]],c);for(let i=0;i<5;i++)px(2+i,7-i,'#8088b0')},queso(c){P([[1,7],[8,7],[8,2]],c);R(5,5,1,1,'#c8741e');R(7,4,1,1,'#c8741e')},huellas(c){E(4,6,2.5,2,c);px(1,3,c);R(3,1,1,2,c);R(5,1,1,2,c);px(7,3,c)},corazon(c){E(2.5,3,2,2,c);E(5.500,3,2,2,c);P([[1,4],[8,4],[4,8]],c)},chispas(c){R(4,1,1,7,c);R(1,4,7,1,c);R(3,3,3,3,c)},notas(c){E(2,6,2,1.5,c);R(4,1,1,6,c);R(5,1,2,2,c)},monedas(c){E(4,4,3.5,3.5,c);R(4,2,1,5,'#c8741e')}};

/* v: f, e, d · paso: 0-3 · ojos: '' | cerrados | feliz */
function pinta(g,v,paso=0,ojos='',cola=0,tuerta){
 const k=raza(g),L=g.lleva||{},u=paso%2?-1:0,y=13+u,Q=s=>{const p=ROPA[L[s]];if(p&&p.f)p.f(v,y)},tras=ROPA[L.cue2]?.tras,cl=k.c?'#fff':k.l,Z=k.u,sobre=f=>{T.globalCompositeOperation='source-atop';f();T.globalCompositeOperation='source-over'},pat=Z?.s||cl;
 const rabo=()=>{const s=v==='d'?-1:1,x0=v==='d'?14:v==='e'?X:29;const N=Z?.c==='corta'?6:Z?.c==='larga'?20:15,ra=Z?.c==='corta'?3:k.fl||Z?.c==='gorda'?3:1.7;for(let i=0;i<N;i++)E(x0+(v==='e'?Math.sin(i/4+cola)*3:s*(3*Math.sin(i/6)+(i>8?Math.sin(cola)*1.6:0)+i*.18)),45-i+u,ra,ra,Z?.s?Z.s:i>N-4?Z?.c==='punta'?'#fff':cl:k.t&&i%5<2?k.t:k.b)};
 layer(()=>{
  if(tras&&v!=='e'&&!(v==='d'))Q('cue2');if(v!=='e')rabo();if(tras&&v==='d'&&L.cue2==='alas')0;
  const pie=v==='d'?[[17,paso===1?-3:paso===3?3:0,paso===1],[26,paso===1?3:paso===3?-3:0,paso===3]]:[[17,0,paso===1],[27,0,paso===3]];
  for(const[x,dx,al]of pie)E(x+dx,49-(al?2:0),3.4,2.5,pat);
  E(X,39+u,8.4*(Z?.an||1),8.600,k.b);if(v==='f')E(X,41+u,4.6,5.4,cl);if(v==='d')E(X+4,41+u,3.6,5,cl);
  if(k.t){for(const j of[35,39,43]){if(v!=='d')R(14,j+u,3,1,k.t);R(v==='d'?15:28,j+u,v==='d'?5:3,1,k.t)}}if(k.m)E(v==='d'?17:28,38+u,3.5,4,k.m);if(Z){sobre(()=>{for(const[a,b,m,n,c]of Z.man)if(b>30)E(v==='e'?W-a:a,b+u,m,n,c);if(Z.lomo&&v!=='f')R(v==='e'?X-1:12,30+u,v==='e'?4:3,16,Z.lomo)});if(v!=='e'&&Z.x==='babero')E(X+(v==='d'?5:0),34+u,5,4.5,'#fff');if(v==='f'&&Z.x==='corazon'){E(X-1.5,40+u,2,2,'#ff7a98');E(X+2,40+u,2,2,'#ff7a98');P([[X-4,41+u],[X+4,41+u],[X,45+u]],'#ff7a98')}}
  if(!tras)Q('cue2');else if(v==='d')Q('cue2');
  if(v!=='e'){const m=v==='d'?[[24,paso===1?-1:paso===3?1:0]]:[[14,paso===3?-1:0],[30,paso===1?-1:0]];for(const[x,d]of m)E(x,38+u+d*1.5,2.3,4.3,k.b),E(x,41+u+d*1.500,2,1.6,pat)}
  if(v==='e'){if(tras){rabo();Q('cue2')}else rabo()}
  if(k.fl&&v!=='e')E(X+(v==='d'?3:0),33+u,7,4,'#fff');
  if(v==='e')Q('cue');
  // cabeza
  const O=Z?.o,o=O==='grandes'?v==='d'?[[[11,18],[9,1],[22,12]],[[23,12],[35,1],[33,17]]]:[[[8,20],[5,2],[20,12]],[[36,20],[39,2],[24,12]]]:O==='dobladas'?v==='d'?[[[12,18],[9,11],[14,8],[20,12]],[[25,12],[31,8],[36,12],[32,17]]]:[[[9,20],[5,14],[10,8],[19,12]],[[35,20],[39,14],[34,8],[25,12]]]:v==='d'?[[[12,18],[12,3],[21,12]],[[24,12],[32,4],[32,17]]]:[[[9,20],[10,4],[19,12]],[[35,20],[34,4],[25,12]]],yy=p=>p.map(([a,b])=>[a,b+u]);
  o.forEach((p,i)=>{P(yy(p),Z?.s||(k.m&&i?k.m:k.b))});if(O==='plumero')for(const x of v==='d'?[11,32]:[9,34])R(x,1+u,1,5,k.l);if(O==='mellada'){if(v==='f')T.clearRect(8,8+u,4,3);if(v==='e')T.clearRect(32,8+u,4,3);if(v==='d')T.clearRect(31,7+u,3,3)}if(O!=='dobladas'){if(v==='f'){P(yy([[11,16],[12,8],[17,13]]),'#ff8fa8');P(yy([[33,16],[32,8],[27,13]]),'#ff8fa8')}if(v==='d')P(yy([[27,13],[31,8],[31,15]]),'#ff8fa8')}
  E(X,22+u,v==='d'?12.5:13,10,k.b);if(k.fl)for(const q of v==='d'?[9]:[8,34])for(const j of[21,25])R(q,j+u,3,2,k.b);
  E(v==='d'?18:17,16+u,5,2.3,v==='e'?k.b:k.l);if(Z)sobre(()=>{for(const[a,b,m,n,c]of Z.man)if(b<=30)E(v==='e'?W-a:a,b+u,m,n,c);if(Z.mit&&v!=='d')R(v==='f'?X:X-15,10+u,15,22,Z.mit);if(Z.ant&&v!=='e')for(const x of v==='f'?[15.5,29]:[30])E(x,22.5+u,6.5,4.6,Z.ant);if(Z.s&&v!=='e')E(v==='d'?31:X,26+u,v==='d'?6:8.5,6.5,Z.s);if(Z.lomo)R(v==='d'?21:X-1,11+u,4,v==='e'?22:6,Z.lomo);if(Z.par&&v==='f')E(28.5,22.5+u,5.6,5.4,Z.par)});if(k.m)E(v==='d'?14:29,17+u,5,4,k.m);
  if(k.t){const c=v==='d'?24:X;R(c-.5,13+u,2,v==='e'?8:4,k.t);R(c-5,14+u,2,v==='e'?6:3,k.t);R(c+4,14+u,2,v==='e'?6:3,k.t);if(v!=='d')R(10,24+u,3,1,k.t);R(v==='d'?11:32,24+u,3,1,k.t)}
  if(v!=='e'){if(k.c)E(v==='d'?31:X,27+u,v==='d'?4:6,3.500,'#fff');if(ROPA[L.cara]?.bajo)Q('cara');
   (v==='f'?[15,27]:[29]).forEach((x,i)=>{const y=20+u,neg=k.osc||k.b==='#2c2446'||k.b==='#3a2a36';if(Z?.x==='tuerto'&&(v==='f'?i:tuerta)){const c=neg?k.e:NE;R(x-1,y+3,1,2,c);R(x,y+2,3,1,c);R(x+3,y+3,1,2,c);return}if(k.g&&(v==='f'?i:tuerta)){R(x,y+3,4,1,k.w);px(x-1,y+2,k.w);return}
    if(ojos){const h=ojos==='feliz',c=neg?k.e:NE;R(x-1,y+(h?3:2),1,2,c);R(x,y+(h?2:4),3,1,c);R(x+3,y+(h?3:2),1,2,c);return}
    R(x,y,4,6,i&&k.e2?k.e2:k.e);R(x+1,y,2,6,'#0a0a18');px(x+2,y+1,'#fff')});
   const n=v==='d'?33:X;R(n-1,26+u,3,1,'#ff7a90');px(n,27+u,'#ff7a90');if(v==='f'){R(n-3,28+u,3,1,k.c?NE:k.w);R(n+1,28+u,3,1,k.c?NE:k.w);R(6,25+u,4,1,k.w);R(35,25+u,4,1,k.w);R(7,28+u,3,1,k.w);R(35,28+u,3,1,k.w)}else{R(n-3,28+u,4,1,k.c?NE:k.w);R(24,26+u,4,1,k.w);R(24,29+u,4,1,k.w)}
   if(Z){if(Z.x==='diente')R(n+1,29+u,1,2,'#fff');if(Z.x==='lengua')R(n-1,29+u,3,3,'#ff6a8a');if(Z.x==='lunar')R(n+(v==='f'?4:-5),25+u,2,2,k.osc?k.l:NE);if(Z.x==='estrella'){const q=v==='f'?X:29;R(q,12+u,1,5,'#fff');R(q-2,14+u,5,1,'#fff')}if(Z.x==='cejas')for(const[a,b]of v==='f'?[[14,18],[16,17],[28,17],[30,18]]:[[28,17],[30,18]])R(a,b+u,2,1,k.osc?k.l:NE);if(Z.x==='bigotazos')if(v==='f'){for(const[a,b]of[[2,24],[3,29],[35,24],[35,29]])R(a,b+u,7,1,k.w)}else for(const b of[25,30])R(20,b+u,8,1,k.w);if(Z.canas){sobre(()=>E(v==='f'?X:32,28+u,v==='f'?6:4,2.6,'#e8e8f4'));R(n-1,26+u,3,1,'#ff7a90');px(n,27+u,'#ff7a90');for(const x of v==='f'?[15,28]:[29])R(x,17+u,3,1,'#e8e8f4')}}
   Q('cue');if(!ROPA[L.cara]?.bajo)Q('cara')}else Q('cara');
  Q('cab')
 },'#0b0722',W,H)}

const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const sobre=(c,f)=>{const a=T;T=c.getContext('2d');try{f()}finally{T=a}return c};
// Una postura en un lienzo suelto
const foto=(g,v='f',paso=0,ojos='',cola=0,c)=>{c??=lienzo(W,H);c.getContext('2d').clearRect(0,0,W,H);const o=v==='i';if(!o)return sobre(c,()=>pinta(g,v,paso,ojos,cola));const t=sobre(lienzo(W,H),()=>pinta(g,'d',paso,ojos,cola,1)),q=c.getContext('2d');q.save();q.scale(-1,1);q.drawImage(t,-W,0);q.restore();return c};
/* Hoja completa para PixiJS: filas f,e,d,i · columnas: 4 pasos, 2 de cola, cerrados, feliz */
const VISTAS=['f','e','d','i'],COLS=8;
const hoja=g=>{const c=lienzo(W*COLS,H*4),q=c.getContext('2d');VISTAS.forEach((v,j)=>{for(let i=0;i<COLS;i++)q.drawImage(i<4?foto(g,v,i,'',i*.8):i<6?foto(g,v,0,'',i===4?1.5:-1.500):foto(g,v,0,i===6?'cerrados':'feliz',0),i*W,j*H)});return c};
const dibujo=(n,c)=>sobre(lienzo(9,9),()=>RAS[n](c||ROPA[n].c[0]));
return{W,H,RAZA,ROPA,PELO,MARCA,OJOS,VISTAS,COLS,foto,hoja,dibujo,raza,sobre,lienzo,
 nombre:g=>g.nombre?.trim()||RAZA[g.de]?.n||'Gato'}})();

/* ===== dibujos.js ===== */
/* Símbolos de 28x28, monedas y la tarjeta. Usa los trazos de pixel.js. */
window.Dibujos=(()=>{
const{lienzo,sobre}=Gatos,G28=f=>()=>layer(f,'#1a0c34',28,28),con=k=>()=>{const l=lienzo(34,34);sobre(l,()=>cara(3,3,k));T.drawImage(l,-3,-2)};
const SIMBOLO={
 levi:['Levi, comodín',con(LEVI)],nobara:['Nobara',con(NOB)],lumiere:['Lumiere',con(LUMI)],isa:['Isa',con(ISA)],nami:['Nami',con(NAMI)],
 sardina:['Sardina',G28(()=>{P([[19,14],[27,7],[25,14],[27,21]],'#2f7f9c');E(12,14,10.5,6,'#58b0cb');for(let x=2;x<22;x++){const h=6*Math.sqrt(Math.max(0,1-((x-12)/10.5)**2));R(x,14,1,h,'#d5eef2')}P([[10,9],[17,4],[18,10]],'#2f7f9c');R(9,10,1,8,'#2f7f9c');for(const[x,y]of[[13,12],[16,14],[13,16]])R(x,y,2,1,'#2f7f9c');R(4,11,3,3,'#fff');R(5,12,2,2,'#0a0a18')})],
 ovillo:['Ovillo',G28(()=>{E(13,14,11,11,'#e02b6a');for(let y=3;y<26;y++)for(let x=2;x<25;x++)if(Math.hypot(x-13,y-14)<10.5){if((x+y)%6===0&&x+y<28)px(x,y,'#ff9ac0');if((x-y+40)%6===0&&x+y>=28)px(x,y,'#98103b')}for(let i=0;i<9;i++)R(17+i,24+Math.round(Math.sin(i/2)),1,2,'#98103b')})],
 raton:['Ratón',G28(()=>{for(let i=0;i<9;i++)R(21+Math.min(i,5),18-i,2,2,'#e87a90');E(13,17,10.5,7,'#9a94b8');P([[1,19],[10,11],[10,23]],'#9a94b8');E(10,9,4,4,'#9a94b8');E(10,9,2.3,2.3,'#ffb0c0');E(16,9,3.5,3.5,'#8780a8');R(6,14,2,3,'#0a0a18');px(7,14,'#fff');R(0,18,2,2,'#ff5a8a');R(6,23,12,1,'#6a6490')})],
 siete:['Siete',G28(()=>{P([[4,3],[24,3],[24,9],[15,25],[7,25],[16,10],[4,10]],'#e02b3c');R(5,4,18,1,'#ff9c9c')})],
 cerezas:['Cerezas',G28(()=>{for(let i=0;i<14;i++){px(16-i*.6,4+i,'#5aa040');R(16+i*.35,4+i,1,1,'#5aa040')}P([[16,4],[26,2],[22,8]],'#4fb84f');E(8,20,6,6,'#d5162f');E(20,20,6,6,'#d5162f');R(5,17,2,2,'#ffb3b3');R(17,17,2,2,'#ffb3b3')})],
 corona:['Corona',G28(()=>{P([[3,8],[9,15],[14,5],[19,15],[25,8],[23,23],[5,23]],'#ffd23f');R(5,21,18,2,'#c8741e');R(8,17,2,2,'#ff3b5c');R(13,17,2,2,'#4fe3ec');R(18,17,2,2,'#ff3b5c')})],
 huella:['Huella',G28(()=>{E(14,18,7,6,'#ff9ac0');E(5,12,2.500,3.5,'#ff9ac0');E(10,6,2.5,3.5,'#ff9ac0');E(18,6,2.500,3.5,'#ff9ac0');E(23,12,2.5,3.5,'#ff9ac0')})],
 corazon:['Corazón',G28(()=>{E(9,10,6,6,'#ff3b6c');E(19,10,6,6,'#ff3b6c');P([[3,12],[25,12],[14,25]],'#ff3b6c');R(6,7,3,2,'#ffc0d0')})],
 luna:['Luna',G28(()=>{for(let y=2;y<27;y++)for(let x=2;x<27;x++)if(Math.hypot(x-13,y-14)<11&&Math.hypot(x-18,y-11)>9)px(x,y,'#ffe98a')})]};
const SLOT=['levi','nobara','lumiere','isa','nami','sardina','ovillo','raton'];
const simbolo=n=>sobre(lienzo(28,28),()=>SIMBOLO[n][1]());
const ficha=(c='#e8305a')=>sobre(lienzo(15,15),()=>layer(()=>{E(7,7,6,6,c);for(const[a,b]of[[-1,-6],[-1,5],[-6,-1],[5,-1]])R(7+a,7+b,2,2,'#fff');E(7,7,3,3,'#fff');E(7,7,2,2,c)},'#0b0722',15,15));
const chapa=()=>sobre(lienzo(15,15),()=>layer(()=>{for(let i=0;i<10;i++)px(7+Math.round(Math.cos(i*.628)*6),7+Math.round(Math.sin(i*.628)*6),'#c8741e');E(7,7,5,5,'#ffd23f');E(7,8,2,1.5,'#8a4a10');px(5,6,'#8a4a10');px(7,5,'#8a4a10');px(9,6,'#8a4a10')},'#0b0722',15,15));
// Ficha vista de lado para los montones
const canto=c=>sobre(lienzo(34,12),()=>{layer(()=>{E(16.5,5,15,3.6,c);R(2,5,30,4,c);E(16.5,8,15,2.6,c);for(const x of[5,13,20,28])R(x,7,3,3,'#fff');E(16.5,4,9,1.8,'#fff');E(16.5,4,7,1.2,c)},'#0b0722',34,12)});

/* ---------- Tarjeta de 150x90 ---------- */
const FONDO=[['#0d4b54','Petróleo'],['#98103b','Frambuesa'],['#241d32','Negro'],['#5b2f86','Morado'],['#1a6b42','Verde'],['#c8541a','Naranja'],['#1f4fa8','Azul'],['#e8709a','Rosa'],['#c89a2a','Dorado'],['#c8d0e8','Plata']];
const TINTA=[['#ffffff','Blanco'],['#ffd23f','Oro'],['#ffb0d0','Rosa'],['#7af0ff','Neón'],['#1a1030','Negro']];
const DIBUJO=[['liso','Lisa'],['degradado','Degradado'],['rayas','Rayas'],['rombos','Rombos'],['lunares','Lunares'],['huellas','Huellas'],['estrellas','Estrellas'],['olas','Olas'],['ciudad','Ciudad'],['holo','Holográfica']];
const CHIP=[['#ffd23f','Dorado'],['#dfe4fa','Plateado'],['#ff9ac0','Rosa']];
const pat={liso(){},degradado(a,b){grad(0,0,150,90,[a,b])},rayas(a,b){for(let y=0;y<90;y++)for(let x=0;x<150;x++)if((x+y)%22<9)px(x,y,b)},
 rombos(a,b){for(let y=0;y<90;y++)for(let x=0;x<150;x++){const d=Math.abs(x%24-12)+Math.abs(y%24-12);if(d===11||d<3)px(x,y,b)}},lunares(a,b){for(let j=0;j<6;j++)for(let i=0;i<9;i++)E(i*18+(j%2)*9,j*17+4,4,4,b)},
 huellas(a,b){for(let j=0;j<4;j++)for(let i=0;i<6;i++){const x=i*28+(j%2)*14,y=j*24+10;E(x,y+3,4,3,b);E(x-5,y-1,1.5,2,b);E(x-2,y-4,1.5,2,b);E(x+2,y-4,1.500,2,b);E(x+5,y-1,1.5,2,b)}},
 estrellas(a,b){let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<46;i++){const x=r()*150|0,y=r()*90|0;px(x,y,b);if(i%3===0){R(x-2,y,5,1,b);R(x,y-2,1,5,b)}}},
 olas(a,b){for(let x=0;x<150;x++)for(let j=0;j<4;j++){const y=30+j*17+Math.sin(x/11+j*1.4)*5;R(x,y,1,j===3?40:4,b)}},
 ciudad(a,b){let s=4;const r=()=>(s=s*16807%2147483647)/2147483647;E(122,20,9,9,'#ffe98a');for(let x=0;x<150;x+=13){const h=22+r()*34|0;R(x,90-h,12,h,b);for(let y=93-h;y<88;y+=5)for(let i=2;i<10;i+=4)if(r()>.45)R(x+i,y,2,2,'#ffd23f')}},
 holo(){const c=['#ff9ad8','#c8a4ff','#9ad0ff','#9affd8','#fff0a0','#ffb8a0'];for(let y=0;y<90;y++)for(let x=0;x<150;x++){const v=(x*.6+y+Math.sin(y/9)*9)/18,i=Math.floor(v);px(x,y,c[((v-i)*16>B[(x&3)+(y&3)*4]?i+1:i)%6])}}};
const letra=(t,x,y,c,o={})=>{const l=lienzo(170,30),q=l.getContext('2d',{willReadFrequently:true});q.font='18.6667px "Jersey 10"';q.textBaseline='alphabetic';q.fillText(t,2,20);const d=q.getImageData(0,0,170,30).data,w=Math.min(168,Math.ceil(q.measureText(t).width)),dx=o.der?x-w:x;for(let j=0;j<30;j++)for(let i=0;i<170;i++)if(d[(j*170+i)*4+3]>110)px(dx+i-2,y+j-20,c)};
const luz=c=>parseInt(c.slice(1,3),16)*.3+parseInt(c.slice(3,5),16)*.6+parseInt(c.slice(5),16)*.1;
const tarjeta=(k,c)=>{c??=lienzo(150,90);if(c.width!==150||c.height!==90){c.width=150;c.height=90}c.getContext('2d').clearRect(0,0,150,90);return sobre(c,()=>{
 const f=lienzo(150,90);sobre(f,()=>{R(0,0,150,90,k.col);pat[k.pat]?.(k.col,k.col2);
  // letras con sombra para que se lean sobre cualquier dibujo
  const clara=luz(k.tinta)>120,s=clara?'#0b0722':'#ffffff',t=(a,x,y,o)=>{for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[1,1]])letra(a,x+i,y+j,s,o);letra(a,x,y,k.tinta,o)};
  T.imageSmoothingEnabled=false;if(SIMBOLO[k.pic])T.drawImage(simbolo(k.pic),88,20,56,56);
  layer(()=>{R(9,27,19,14,k.chip);R(10,26,17,16,k.chip);R(9,33,6,1,'#0b0722');R(22,33,6,1,'#0b0722');R(15,27,1,14,'#0b0722');R(21,27,1,14,'#0b0722')},'#0b0722',150,90);
  t(k.banco||'Banco Miau',9,17);t((k.num||'').replace(/(.{4})(?=.)/g,'$1 '),9,59);t(k.name||'Don Sin Blanca',9,78);
  R(1,0,148,1,'#ffffff66');R(0,1,1,88,'#ffffff44');R(1,89,148,1,'#00000066');R(149,1,1,88,'#00000055')});
 T.drawImage(f,0,0);for(const[x,y]of[[0,0],[148,0],[0,88],[148,88]])T.clearRect(x,y,2,2);T.fillStyle='#ffffff66';})};
return{SIMBOLO,SLOT,simbolo,ficha,chapa,canto,tarjeta,FONDO,TINTA,DIBUJO,CHIP}})();
