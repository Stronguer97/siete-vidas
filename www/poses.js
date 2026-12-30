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
return{bola,panza,cuelga}})();
