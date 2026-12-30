// Taller de los dibujos: materiales con textura de píxeles, piezas sencillas y fotos con fondo transparente.
import * as H from 'three';
export{H};
let s=5;export const r=()=>(s=s*16807%2147483647)/2147483647,semilla=v=>s=v;
export const S=new H.Scene();
const G=new H.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
G.setPixelRatio(1);G.setClearColor(0,0);G.shadowMap.enabled=true;G.shadowMap.type=H.PCFSoftShadowMap;G.toneMapping=H.ACESFilmicToneMapping;
export const exposicion=v=>G.toneMappingExposure=v;
let grupo=S;
/* Todo lo que se añade dentro de f va a un grupo suelto */
export const pieza=f=>{const g=new H.Group(),a=grupo;grupo=g;f();grupo=a;return g};
export const tx=(w,h,f,rx=1,ry=1)=>{const k=new OffscreenCanvas(w,h);const a=T;T=k.getContext('2d');f();T=a;const t=new H.CanvasTexture(k);t.magFilter=t.minFilter=H.NearestFilter;t.generateMipmaps=false;t.wrapS=t.wrapT=H.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=H.SRGBColorSpace;return t};
export const mt=(map,o={})=>new H.MeshStandardMaterial({map,roughness:.78,...o}),col=(c,o={})=>new H.MeshStandardMaterial({color:c,roughness:.65,...o}),brillo=(map,k=1)=>new H.MeshBasicMaterial({map,color:new H.Color(k,k,k),toneMapped:false}),neon=(c,k=1)=>new H.MeshBasicMaterial({color:new H.Color(c).multiplyScalar(k),toneMapped:false});
export const add=(ge,m,x,y,z,o={})=>{const q=new H.Mesh(ge,m);q.position.set(x,y,z);q.castShadow=o.sombra??true;q.receiveShadow=true;if(o.luz)q.userData.luz=o.luz;grupo.add(q);return q};
export const bx=(w,h,d,m,x,y,z,o)=>add(new H.BoxGeometry(w,h,d),m,x,y,z,o),pl=(w,h,m,x,y,z,o)=>add(new H.PlaneGeometry(w,h),m,x,y,z,o),cil=(a,b,h,m,x,y,z,n=20,o)=>add(new H.CylinderGeometry(a,b,h,n),m,x,y,z,o),bola=(q,m,x,y,z,o)=>add(new H.SphereGeometry(q,12,9),m,x,y,z,o);
export const suelo=(w,d,m,x,y,z)=>{const q=pl(w,d,m,x,y,z,{sombra:false});q.rotation.x=-Math.PI/2;return q};
// Dibujo plano recortado, como un decorado de teatro
export const spr=(w,h,f,x,y,z,sc=1/22)=>{const t=tx(w,h,f),q=pl(w*sc,h*sc,mt(t,{alphaTest:.5,side:2,emissive:'#fff',emissiveMap:t,emissiveIntensity:.12}),x,y+h*sc/2,z);q.customDepthMaterial=new H.MeshDepthMaterial({depthPacking:H.RGBADepthPacking,map:t,alphaTest:.5});q.userData.plano=1;return q};
export const oro=()=>col('#e8a030',{roughness:.38,metalness:.45});
export const madera=(a='#8a4a30',b='#6a3424',c='#a86040')=>tx(32,32,()=>{R(0,0,32,32,a);for(let y=0;y<32;y+=8){R(0,y,32,1,b);R(0,y+1,32,1,c);for(let i=0;i<5;i++)R(r()*28,y+3+r()*4,3+r()*5,1,b)}});
export const mad=(a,b,c)=>mt(madera(a,b,c));
export const luces=[];export const luz=l=>{S.add(l);if(l.target)S.add(l.target);luces.push(l);return l};
/* Cámara sin perspectiva a `gr` grados sobre el suelo y `U` píxeles por metro. El punto (0,0,0) cae en [cx,cy]. */
export const camara=(gr,U,W,HH,cx,cy)=>{const a=gr*Math.PI/180,c=new H.OrthographicCamera(-cx/U,(W-cx)/U,cy/U,(cy-HH)/U,.1,200);c.position.set(0,60*Math.sin(a),60*Math.cos(a));c.lookAt(0,0,0);c.updateMatrixWorld();return Object.assign(c,{W,HH,cx,cy})};
const sombra=new H.Mesh(new H.PlaneGeometry(40,40),new H.ShadowMaterial({opacity:.34,color:'#1a0830'}));sombra.rotation.x=-Math.PI/2;sombra.position.y=.004;sombra.receiveShadow=true;
/* Foto de unas piezas. modo: '' normal · 'luz' solo lo que se enciende, tapado por lo demás. Devuelve un lienzo. */
export const foto=(piezas,cam,{suelo=true,modo=''}={})=>{piezas.forEach(p=>S.add(p));if(suelo&&!modo)S.add(sombra);const vuelta=[];
 for(const p of piezas)p.traverse(q=>{if(!q.isMesh)return;const l=q.userData.luz;if(modo==='luz'){if(l){vuelta.push([q,q.material]);q.material=l}else{vuelta.push([q,q.material]);q.material=[].concat(q.material).map(m=>{const n=m.clone();n.colorWrite=false;return n});if(q.material.length===1)q.material=q.material[0]}}});
 G.setSize(cam.W,cam.HH);G.render(S,cam);const c=document.createElement('canvas');c.width=cam.W;c.height=cam.HH;c.getContext('2d').drawImage(G.domElement,0,0);
 for(const[q,m]of vuelta)q.material=m;piezas.forEach(p=>S.remove(p));S.remove(sombra);return c};
/* Recorta lo transparente. Devuelve el lienzo y dónde cae el origen dentro de él. */
export const recorta=(c,cx,cy,junto)=>{const w=c.width,h=c.height,d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;if(junto)[a,b,e,f]=junto;else{for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>6){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}if(e<a)return null}
 const o=document.createElement('canvas');o.width=e-a+1;o.height=f-b+1;o.getContext('2d').drawImage(c,-a,-b);return{c:o,ox:cx-a,oy:cy-b,caja:[a,b,e,f]}};
export const fuera={},medidas={};
export const guarda=(n,c)=>fuera[n]=c.toDataURL('image/png');
