/* El cielo de la ciudad según la hora del móvil, en píxeles. Se usa en las ventanas y detrás del edificio. */
window.Cielo=(()=>{
const{lim,noche,hora,ahora}=Juego;
const mez=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const DIA=['#4aa8ec','#7accf8','#c8ecff','#ffe8c8'],TARDE=['#3a3a9a','#a04ab0','#ff7a7a','#ffc070'],NOCHE=['#0a0828','#1c1450','#43247c','#8a3a90'];
const guardado={};
// Llueve algunos ratos: lo decide la fecha, así que es igual al salir y volver a entrar
const llueve=()=>{const d=ahora(),n=d.getFullYear()*400+d.getMonth()*31+d.getDate(),b=d.getHours()/3|0;let s=(n*131+b*977)%2147483647;for(let i=0;i<4;i++)s=s*16807%2147483647;return s%100<16};
const tonos=()=>{const h=hora(),n=noche(h),t=lim(1-Math.abs(h-20)/1.6)+lim(1-Math.abs(h-7.4)/1.1);return NOCHE.map((c,i)=>{let k=mez(DIA[i],c,n);if(t>0)k=mez(k,TARDE[i],Math.min(1,t)*.85);if(llueve())k=mez(k,n>.5?'#1a1838':'#8a94b0',.6);return k})};
const dibuja=(w,h,suelo)=>{const o=document.createElement('canvas');o.width=w;o.height=h;const a=T;T=o.getContext('2d');let s=3;const r=()=>(s=s*16807%2147483647)/2147483647,n=noche(),H=hora();
 grad(0,0,w,h,tonos());
 if(!llueve()){if(n>.4)for(let i=0;i<w*h/110;i++){const x=r()*w,y=r()*h*.6;if(r()<n)px(x,y,r()>.7?'#ffffff':'#b8a8f0')}
  const q=n>.5?lim(((H+24-20.5)%24)/10.5):lim((H-6.5)/14),x=w*(.12+.76*q),y=h*(.42-.3*Math.sin(q*Math.PI)),z=Math.max(4,Math.round(Math.min(w,h)*.085));
  if(n>.5){for(let j=-z;j<=z;j++)for(let i=-z;i<=z;i++)if(Math.hypot(i,j)<z&&Math.hypot(i-z*.45,j+z*.3)>z*.8)px(x+i,y+j,'#fff6c0')}else{E(x,y,z+1,z+1,'#ffe890');E(x,y,z,z,'#fffbe0')}}
 if(n<.7||llueve())for(let i=0;i<4;i++){const x=r()*w,y=h*(.1+r()*.3),k=llueve()?'#9aa2c0':n>.3?'#ffc8c0':'#ffffff',e=w/60;E(x,y,6*e,2*e,k);E(x+3*e,y-2*e,4*e,2*e,k);E(x-4*e,y-e,3*e,1.6*e,k)}
 // la ciudad
 const lejos=mez('#a898d8','#160c3a',n),cerca=mez('#8674c0','#0e0828',n);
 for(const[k,a,b,z]of[[lejos,.34,.5,.9],[cerca,.16,.42,1]]){let x=-2;while(x<w){const an=Math.max(5,w*(.07+r()*.06))|0,hh=h*(a+r()*(b-a))|0;R(x,h-hh,an,hh,k);if(z===1)for(let y=h-hh+2;y<h-1;y+=4)for(let q=1;q<an-1;q+=3){const v=r();if(n>.25?v<.34:v<.5)R(x+q,y,1,2,n>.25?v<.24?'#ffc84a':'#4fe3ec':'#d8ccf8')}x+=an+(r()*2|0)}}
 T=a;return o};
return{llueve,tonos,mez,
 // Un lienzo de w × h píxeles, que se repinta cada pocos minutos
 de(w,h){const k=w+'x'+h,m=Math.floor(hora()*12)+(llueve()?'l':'');if(guardado[k]?.m!==m)guardado[k]={m,c:dibuja(w,h)};return guardado[k].c},
 gotas(c,x,y,w,h,t,n=26){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();if(window.Estaciones?.nieva()){c.fillStyle='#ffffffe0';for(let i=0;i<n*1.6;i++){const v=.12+(i%5)*.035,q=w>120?2+i%3:1.5+i%2,a=(i*97.3)%w;c.fillRect(x+(a+Math.sin(t*.9+i)*7+w)%w,y+((i*53.7+t*h*v)%(h+8))-6,q,q)}c.restore();return}c.fillStyle='#d8e8ff90';for(let i=0;i<n;i++){const a=(i*97.3)%w,v=.8+(i%5)*.12;c.fillRect(x+(a+t*20*v)%w,y+((i*53.7+t*h*1.6*v)%(h+14))-14,1.5,9)}c.restore()}}})();
