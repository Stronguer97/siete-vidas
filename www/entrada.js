/* La fachada: tu ventana encendida, el rótulo y el gato esperando. De día o de noche según la hora. */
{
const{S,lim,azar,noche,punto,img,suave}=Juego,ME=MEDIDAS.portada;
let w=0,h=0,q=1,cx=0,pie=0,t=0,z=1,g={ciego:2,feliz:0,mira:0},pal={x:.62,y:0,v:0,s:0,t:4},cor=[];
const letras={S:'',I:'11111001000010000100001000010011111',E:'11111100001000011110100001000011111',T:'11111001000010000100001000010000100',V:'10001100011000110001100010101000100',D:'11110100011000110001100011000111110',A:'01110100011000111111100011000110001'};letras.S='01111100001000001110000010000111110';
const rot={};const rotulo=on=>rot[on]??=(()=>{const o=Gatos.lienzo(66,34),W=30;Gatos.sobre(o,()=>['SIETE','VIDAS'].forEach((p,j)=>[...p].forEach((l,n)=>[...letras[l]].forEach((b,i)=>{if(b!=='1')return;const x=n*6+i%5,y=(i/5|0)+j*9;R(4+x*2,2+y*2,2,2,on?j?'#ff9ac8':'#ffe98a':'#3a3460')}))));return o})();
const paloma=(()=>{let c;return()=>c??=Gatos.sobre(Gatos.lienzo(22,18),()=>layer(()=>{E(10,10,6,4.5,'#8a86a8');E(14.5,5.500,3,3,'#6a66a0');R(12,7,4,3,'#58b088');P([[5,9],[0,13],[6,13]],'#5a5680');E(8,10,4,2.5,'#6a668c');R(18,5,2,1,'#ffb040');R(15,4,1,1,'#ff5a2a');R(9,14,1,2,'#ff8a5a');R(12,14,1,2,'#ff8a5a')},'#0b0722',22,18))})();
Juego.paloma=paloma;
const mide=(a,b)=>{w=a;h=b;q=Math.max(w/1000,h/2000,Math.min(w/800,h/1700));cx=w/2;pie=lim(h*.6,h-760*q,1240*q)};
const X=x=>cx+x*200*q,Y=y=>pie-y*200*q;
const pinta=c=>{const n=noche(),x0=cx-500*q,y0=pie-1240*q;c.imageSmoothingEnabled=false;c.drawImage(Cielo.de(Math.round(w/4),Math.round(h/4)),0,0,w,h);
 // dentro de la ventana
 const a=X(-1.27),b=Y(2.27),an=2.54*200*q,al=2.24*200*q,gr=c.createLinearGradient(0,b,0,b+al);gr.addColorStop(0,n>.5?'#ffcf7a':'#b8a0d8');gr.addColorStop(1,n>.5?'#e8803a':'#7a60a8');c.fillStyle=gr;c.fillRect(a,b,an,al);
 c.globalAlpha=.16;c.fillStyle='#fff';for(let i=0;i<7;i++)for(let j=0;j<5;j++)c.fillRect(a+an*(i+.3+(j%2)*.5)/7,b+al*(j+.25)/5,an*.035,al*.07);c.globalAlpha=1;
 c.fillStyle=n>.5?'#a8482a':'#5a4488';c.fillRect(a,b+al*.8,an,al*.2);
 // el gato, o una caja que se mueve si aún no lo conoces
 z=al/50;const px=X(-.1),su=b+al+z*7;if(S.gato){const f=Gatos.foto(S.gato,S.queja&&!g.feliz?'e':'f',0,g.feliz>0?'feliz':g.ciego<0?'cerrados':'',Math.sin(t*2)*1.5,pinta.l??=Gatos.lienzo(44,54)),s=g.feliz>0&&!suave.matches?Math.abs(Math.sin(t*9))*z*3:0,e=z*.92;c.save();c.beginPath();c.rect(a,b,an,al);c.clip();c.drawImage(f,px-22*e,su-53*e-s,44*e,54*e);c.restore()}
 else{const i=img('piso/m/cajac'),m=MEDIDAS.piso.muebles.cajac;if(i&&m){const v=t%3<.5?Math.sin(t*50)*2:0,e=z*10/60;c.imageSmoothingEnabled=true;c.drawImage(i,m.m[0][0],0,m.m[0][1],m.m[0][2],px-m.m[0][1]*e/2+v,b+al-m.m[0][2]*e*.92,m.m[0][1]*e,m.m[0][2]*e)}}
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const k=lim((n-.25)*2),I=(i,o)=>{const m=img('portada/'+i);if(m&&o>0){c.globalAlpha=o;c.drawImage(m,x0,y0,1000*q,2000*q);c.globalAlpha=1}};
 const di=k<.5?'dia':'noche';if(k>0&&k<1){I('dia',1);I('noche',k)}else I(di,1);
 // la jardinera
 c.imageSmoothingEnabled=false;const jx=X(-.6),jy=Y(.13),f=z*.55;for(let i=0;i<7;i++){const x=jx+(i-3)*f*4.4,al_=f*(7+(i*5)%4),s=suave.matches?0:Math.sin(t*1.3+i)*f*.6;c.fillStyle=n>.5?'#1f5a48':'#3a9a5a';c.fillRect(x-f/2+s*.3,jy-al_,f,al_);c.fillRect(x-f*2+s*.3,jy-al_*.5,f*4,f);const co=['#ff5a8a','#ffd23f','#ff8a4a','#ffffff'][i%4];c.fillStyle=co;c.fillRect(x-f*1.5+s,jy-al_-f*2,f*3,f);c.fillRect(x-f*.5+s,jy-al_-f*3,f,f*3);c.fillStyle='#c8741e';c.fillRect(x-f*.5+s,jy-al_-f*2,f,f)}
 // la paloma en su sitio
 if(!pal.fuera){const e=z*.62;c.save();c.translate(X(pal.x),Y(.14+pal.y));if(pal.d)c.scale(-1,1);c.drawImage(paloma(),-11*e,-16*e-(pal.pica>0?0:0),22*e,18*e);c.restore()}
 // rótulo
 const enc=suave.matches?1:t<.5?0:t<1.1?[1,0,1,0,0,1,1][Math.floor((t-.5)/.09)]??1:t%9<.06||(t%9>.15&&t%9<.2)?.3:1,on=enc>.5,A=rotulo(on?1:0),e=200*q*1.12/34,rx=cx-33*e,ry=Y(3.42)-17*e;
 if(on){c.globalCompositeOperation='lighter';for(const[dy,co]of[[-.32,'255,200,90'],[.3,'255,90,170']]){const r=200*q*2.1,g2=c.createRadialGradient(cx,Y(3.42-dy),0,cx,Y(3.42-dy),r);g2.addColorStop(0,`rgba(${co},${.1+.2*n})`);g2.addColorStop(1,`rgba(${co},0)`);c.fillStyle=g2;c.fillRect(cx-r,Y(3.42-dy)-r,r*2,r*2)}c.globalCompositeOperation='source-over'}
 c.globalAlpha=1;c.drawImage(A,rx,ry,66*e,34*e);
 if(Cielo.llueve())Cielo.gotas(c,0,0,w,h,t,60);
 for(const p of cor){c.globalAlpha=1-p.t/p.d;c.drawImage(Gatos.dibujo('corazon'),p.x,p.y,z*7,z*7)}c.globalAlpha=1};
const paso=dt=>{t+=dt;g.ciego-=dt;if(g.ciego<-.13)g.ciego=azar(2,5);g.feliz=Math.max(0,g.feliz-dt);for(const p of cor){p.t+=dt;p.y-=60*dt}cor=cor.filter(p=>p.t<p.d);
 if(pal.vuela){pal.y+=dt*2.2;pal.x+=dt*1.6;if(pal.x>4){pal.vuela=0;pal.fuera=1;pal.t=azar(5,9)}}else if((pal.t-=dt)<0){if(pal.fuera){pal={x:.62,y:0,t:azar(3,8)};}else{pal.d=!pal.d;pal.t=azar(1.5,5);if(Math.random()<.4)pal.x=lim(pal.x+azar(-.12,.12),.45,.95)}}};
Juego.lienzo.addEventListener('pointerdown',e=>{if(Juego.viva!=='portada')return;const[x,y]=punto(e);if(!pal.fuera&&!pal.vuela&&Math.hypot(x-X(pal.x),y-Y(.25))<z*9){pal.vuela=1;pal.d=0;Sonido.paloma();return Juego.vibrar(10)}
 if(Math.abs(x-cx)<1.3*200*q&&y>Y(2.3)&&y<Y(0)){if(!S.gato){Sonido.carton();t=0+Math.floor(t/3)*3;return}g.feliz=1.2;Sonido.miau();Juego.vibrar(16);for(let i=0;i<5;i++)cor.push({x:cx+azar(-60,40),y:Y(1.6)+azar(-20,20),t:0,d:azar(.6,1.1)})}
 else if(y<Y(2.7)&&y>Y(4.1)){t=.45;Sonido.encender();Juego.vibrar(8)}});
Juego.E.portada={paso,pinta,mide,entra(){t=0;Musica.en('entrada')}};
}
