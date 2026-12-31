/* Posturas del gato que no están en la hoja del casino: hecho un ovillo, colgando y asomado. */
window.Poses=(()=>{
const{raza,sobre,lienzo,foto}=Gatos,W=44,H=54;
const man=(k,X,Y)=>{T.globalCompositeOperation='source-atop';for(const[a,b,m,n,c]of k.u.man)E(X(a),Y(b),m,n,c);if(k.u.lomo)R(X(16),Y(14),6,4,k.u.lomo);T.globalCompositeOperation='source-over'};
const bola=(g,t=0,ojo)=>{const k=raza(g),cl=k.c?'#fff':k.l,u=t?1:0;return sobre(lienzo(W,34),()=>layer(()=>{
 E(24,20+u*.5,16,10.5-u*.4,k.b);E(27,14+u,10,4,k.l);if(k.t)for(const[x,y]of[[18,12],[24,10],[30,11],[36,15]])R(x,y+u,2,5,k.t);if(k.m){E(30,14+u,5,4,k.m);E(20,12+u,3,2,k.m)}
 if(k.u)man(k,x=>(x-10)*1.25+9,y=>(y-14)*.5+11+u);
 for(let i=0;i<30;i++){const a=.1+i*.088;E(24+Math.cos(a)*15.5,21+Math.sin(a)*9.5,k.fl?3.2:2.3,k.fl?3.2:2.3,i>25?cl:k.t&&i%7<2?k.t:k.b)}
 P([[5,16],[4,5],[12,10]],k.b);P([[20,14],[21,5],[13,9]],k.m||k.b);P([[7,13],[6,8],[10,11]],'#ff8fa8');P([[18,12],[19,8],[15,10]],'#ff8fa8');
 E(12.5,18,10,8,k.b);if(k.u)man(k,x=>(x-10)*.75+3,y=>(y-14)*.45+11);if(k.u?.s)E(12,20,6,5,k.u.s);E(9,13,4,2,k.l);if(k.t)for(const x of[10,13,16])R(x,10,1,3,k.t);if(k.c)E(12,22,5,3,'#fff');
 const neg=k.osc||k.b==='#2c2446'||k.b==='#3a2a36',c=neg?k.e:'#120a28';if(ojo){for(const x of[6,16]){R(x,16,3,4,k.e);R(x+1,16,1,4,'#0a0a18')}}else for(const x of[6,16]){R(x-1,18,1,1,c);R(x,19,3,1,c);R(x+3,18,1,1,c)}
 R(11,21,3,1,'#ff7a90');px(12,22,'#ff7a90');R(1,21,3,1,k.w);R(21,21,3,1,k.w)},'#0b0722',W,34))};
// Panza arriba, con las patas al aire
const panza=(g,t=0,ojo)=>{const k=raza(g),cl=k.c?'#fff':k.l,u=t?1:0;return sobre(lienzo(W,34),()=>layer(()=>{
 for(let i=0;i<14;i++){const a=i/13;E(36+a*5-(u?a*2:0),25-a*a*9,2.2,2.2,i>11?cl:k.t&&i%5<2?k.t:k.b)}
 E(25,23,14,8.5-u*.4,k.b);E(26,20.5,10.5,5.5,k.l);if(k.m)E(33,25,4,3,k.m);if(k.t)for(const x of[15,36])R(x,20,2,5,k.t);
 for(const[x,y]of[[18,12-u],[23,10+u],[30,11-u],[35,13+u]]){R(x,y,4,9,k.b);R(x,y,4,3,cl);px(x+1,y,'#ff8fa8');px(x+2,y,'#ff8fa8')}
 P([[3,25],[1,33],[9,30]],k.b);P([[15,31],[17,33],[10,33]],k.m||k.b);E(9.5,23,9,8,k.b);if(k.u){man(k,x=>(x-10)*1.2+4,y=>(y-14)*.5+16);if(k.u.s)E(9.5,20.5,6,5,k.u.s)}if(k.fl)for(const[x,y]of[[1,21],[4,16],[14,16]])E(x,y,2.5,2.5,k.b);if(k.c)E(9,19,5,3,'#fff');if(k.t)for(const x of[7,10,13])R(x,28,1,3,k.t);
 const neg=k.osc||k.b==='#2c2446'||k.b==='#3a2a36',c=neg?k.e:'#120a28';for(const x of[4,12])if(ojo){R(x,22,3,3,k.e);R(x+1,22,1,3,'#0a0a18')}else{R(x-1,23,1,1,c);R(x,22,3,1,c);R(x+3,23,1,1,c)}
 R(8,19,3,1,'#ff7a90');px(9,18,'#ff7a90');R(0,19,2,1,k.w);R(17,19,2,1,k.w)},'#0b0722',W,34))};
// Cogido en brazos: la barriga se estira como un chicle
const cuelga=(g,z=1)=>{const f=foto(g,'f',0,'',0),m=Math.round(12+22*z),o=lienzo(W,34+m+8),c=o.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(f,0,0,W,34,0,0,W,34);c.drawImage(f,0,34,W,12,0,34,W,m);c.drawImage(f,0,46,W,8,0,34+m,W,8);return o};
/* Posturas de andar por casa, en un lienzo de 60x54 con el gato centrado: hecho un pan, estirándose, al acecho, lavándose y bostezando.
   La cabeza es la de siempre, con su ropa; el cuerpo se dibuja debajo. Miran de frente o hacia la derecha. */
const AN=60,cab=(g,v,ojos,dx,dy,alto=33)=>{const f=foto(g,v,0,ojos,0);T.drawImage(f,0,0,W,alto,dx,dy,W,alto)},pata=k=>k.u?.s||(k.c?'#fff':k.l),col=(k,i,n)=>i>n-4?pata(k):k.t&&i%5<2?k.t:k.b,gor=k=>k.fl?2.8:1.8;
const CASA={
 pan(g,k,t){layer(()=>{for(let i=0;i<20;i++)E(44-i*.9+(i>14?Math.sin(t)*1.4:0),47+Math.sin(i/5)*3.5,gor(k),gor(k),col(k,i,20));E(30,43,15,8.6,k.b);if(k.fl)for(const x of[16,44])E(x,45,3,4,k.b);if(k.t)for(const x of[17,20,40,43])R(x,38,2,6,k.t);if(k.m)E(40,40,4.5,4,k.m);E(30,46,7,5,k.l);E(24.500,50.500,4,2,pata(k));E(35.500,50.500,4,2,pata(k))},'#0b0722',AN,H);cab(g,'f',t>1.5?'cerrados':'',8,11)},
 estira(g,k,t){layer(()=>{for(let i=0;i<17;i++)E(11-Math.sin(i/6)*4,32-i*1.1,gor(k),gor(k),col(k,i,17));E(15,45.5,3.8,7,k.b);E(16,51,3.6,1.900,pata(k));for(let i=0;i<22;i++)E(15+i*.95,34+i*.55,6.6-i*.1,7-i*.1,k.b);if(k.t)for(const x of[14,19,24])R(x,28+(x-14)*.6,2,5,k.t);if(k.m)E(20,33,4.5,3.5,k.m);for(let i=0;i<12;i++)E(39+i*1.3,48+i*.2,2.4,2.2,i>8?pata(k):k.b)},'#0b0722',AN,H);cab(g,'d','feliz',15,18+t)},
 acecha(g,k,t){const u=Math.sin(t)*1.6;layer(()=>{for(let i=0;i<17;i++)E(9-i*.45+Math.sin(i/4+t)*1.6,40-i*.75,gor(k),gor(k),col(k,i,17));E(15+u*.6,43,8.500,7.4,k.b);E(26,45,12,5.6,k.b);if(k.t)for(const x of[13,18,23,28])R(x+u*.4,37,2,5,k.t);if(k.m)E(20+u*.4,41,5,3.5,k.m);E(15+u,50.500,4.5,2,pata(k));E(39,50.500,4.5,2,pata(k));E(30,50.500,4,2,pata(k))},'#0b0722',AN,H);cab(g,'d','',14,17)},
 lava(g,k,t){T.drawImage(foto(g,'f',0,'cerrados',Math.sin(t)),8,0);const y=Math.sin(t*3)>0?0:2;T.drawImage(sobre(lienzo(16,20),()=>layer(()=>{E(8,14,2.6,5,k.b);E(8,8,3.1,3.2,pata(k));px(7,7,'#ff8fa8');px(9,7,'#ff8fa8')},'#0b0722',16,20)),14,24+y);if(y)R(29,29,3,2,'#ff6a8a')},
 bosteza(g,k,t){T.drawImage(foto(g,'f',0,'cerrados',0),8,0);const a=t;E(30,29,1.6+a*1.6,1+a*2.6,'#5a1030');if(a>.4)E(30,30+a,1.8,1.200,'#ff7a90');if(a>.6){px(28,27,'#fff');px(32,27,'#fff')}}};
const MEM={};// se dibujan una vez por gato y postura
const casa=(g,cual,t=0,v='d')=>{const n=cual==='pan'?t>1.5?2:Math.round(t):cual==='bosteza'?Math.round(t*3)/3:cual==='estira'?Math.round(t):Math.round(t*2)%13/2,c=`${cual}${n}${v==='i'?'i':''}`,cl=JSON.stringify(g);if(MEM.g!==cl&&Object.keys(MEM).length>260)for(const q of Object.keys(MEM))delete MEM[q];MEM.g=cl;const id=cl+c;return MEM[id]??=(()=>{const o=sobre(lienzo(AN,H),()=>CASA[cual](g,raza(g),n));if(v!=='i')return o;const p=lienzo(AN,H),x=p.getContext('2d');x.scale(-1,1);x.drawImage(o,-AN,0);return p})()};
return{bola,panza,cuelga,casa,CASA}})();
