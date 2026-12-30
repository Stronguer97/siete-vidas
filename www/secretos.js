/* Aquí no hay nada. Sigue andando. */
window.Secretos=(()=>{
const{S,guarda,noche,elige}=Juego;let n={},ovni=0,ult='';
const una=(k,b,t)=>{if(S.sec[k])return false;S.sec[k]=1;S.big+=b;guarda();setTimeout(()=>{Juego.marcador(b);Sonido.premio(1);Juego.vibrar([20,40,80]);Juego.aviso(t,4600)},350);return true};
const toca=k=>{n[k]=k===ult?(n[k]||0)+1:1;ult=k;
 if(k==='cuadro'&&n[k]===7&&una('cuadro',77,'El del cuadro te ha guiñado un ojo. Había 77 bigotes detrás.'))return true;
 if(k==='nevera'&&n[k]===7&&una('nevera',40,'Al fondo, detrás del limón, había una tarta de otra época. Y 40 bigotes.')){S.nec.ham=100;return true}
 if(k==='felpudo'&&n[k]===7&&una('felpudo',49,'Han echado un sobre por debajo de la puerta: «Vale, me rindo». Lleva 49 bigotes.'))return true;
 if(k==='olla'&&n[k]===7&&una('olla',30,'La olla ha contestado. Mejor no la abras. 30 bigotes por el susto.'))return true;
 if(k==='ventana'&&ovni>0){ovni=0;una('ovni',133,'No has visto nada. Toma, 133 bigotes por no haber visto nada.');return true}return false};
const paloma=()=>{if(S.palomas===7)una('paloma',70,'La paloma ha vuelto con sombrero. Esto ya es personal. 70 bigotes.')};
let p2;const palomo=()=>S.palomas>=7?p2??=Gatos.sobre(Gatos.lienzo(22,26),()=>{T.drawImage(Juego.paloma(),0,8);layer(()=>{R(10,10,9,1,'#0f0b22');R(12,4,5,6,'#2a2148');R(12,8,5,1,'#ff3b5c')},'#0b0722',22,26)}):null;
// Muy de noche, a veces, pasa algo por la ventana
let esp=20;const paso=dt=>{if(ovni>0)ovni-=dt;esp-=dt;if(esp<0){esp=35;if(noche()>.95&&S.persiana<.3&&Math.random()<.16){ovni=8;Sonido.nada?.()}}
 if(S.big===777&&!S.sec.sietes)una('sietes',7,'777 bigotes. Siete más, por estética.')};
const cielo=(c,x,y,a,b,t)=>{if(ovni<=0)return;const e=a/88,X=x+a*(1-ovni/8)*1.2-10*e,Y=y+b*.3+Math.sin(t*3)*3*e,r=(i,j,w,h,k)=>{c.fillStyle=k;c.fillRect(X+i*e,Y+j*e,w*e,h*e)};c.save();c.beginPath();c.rect(x,y,a,b);c.clip();r(4,-4,6,4,'#9af0ff');r(0,0,14,3,'#c8c8e8');r(2,3,10,1,'#6a6a98');for(let i=0;i<4;i++)r(1+i*3.6,1,1.5,1,(t*6+i|0)%2?'#ff5a8a':'#ffd23f');c.fillStyle='#9affc830';c.beginPath();c.moveTo(X+5*e,Y+4*e);c.lineTo(X+9*e,Y+4*e);c.lineTo(X+15*e,y+b);c.lineTo(X-1*e,y+b);c.fill();c.restore()};
const cuenta=(k,d)=>{if(k==='mordisco'&&S.mordiscos===7)una('mordiscos',60,'Siete mordiscos. No aprendes, y eso le gusta. 60 bigotes.');if(k==='torre'&&d.n>=d.tope)una('torre',66,'Una torre sin un hueco. Alguien, en alguna oficina, ha llorado. 66 bigotes.');if(k==='estante'&&d.pts===77)una('p77',77,'77 puntos justos. La vecina también juega a esto. 77 bigotes.')};
const nombre=g=>g.de==='mio'&&Object.values(Gatos.RAZA).some(r=>r.n.toLowerCase()===g.nombre.toLowerCase());
return{toca,paloma,palomo,paso,cielo,cuenta,nombre,_ovni(){ovni=8}}})();
