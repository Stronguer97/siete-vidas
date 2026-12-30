/* Icono de la app y de los avisos: node arte/icono.js (usa Chromium) */
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.setContent('<canvas>');await p.addScriptTag({path:R+'/www/universo.js'});
const r=await p.evaluate(()=>{const g={de:'mio',pelo:'#58b888',marca:'calcetines',ojos:'#ffd23f',lleva:{}},L=Gatos.lienzo;
 // gato asomado en su caja, en 54x54 (la zona segura es el círculo de 36 del centro)
 const base=(fondo)=>{const o=L(54,54);Gatos.sobre(o,()=>{if(fondo){R(0,0,54,54,'#5b2f86');for(let y=0;y<54;y+=6)for(let x=(y/6%2)*6;x<54;x+=12){R(x,y,1,1,'#7a48b0')}glow(27,24,26,24,'#ff5a9a',.8)}});if(fondo==='solo')return o;const f=Gatos.foto(g,'f',0,'',0);const c=o.getContext('2d');c.drawImage(f,0,0,44,31,5,8,44,31);Gatos.sobre(o,()=>layer(()=>{R(11,35,32,12,'#c89458');R(11,35,32,2,'#e8bc80');P([[11,35],[5,40],[9,42],[13,38]],'#e0b070');P([[43,35],[49,40],[45,42],[41,38]],'#e0b070');R(23,39,8,4,'#ff5a8a')},'#0b0722',54,54));return o};
 const esc=(o,n,f)=>{const d=L(n,n),c=d.getContext('2d');c.imageSmoothingEnabled=false;if(f==='r'){c.beginPath();c.arc(n/2,n/2,n/2,0,7);c.clip()}c.drawImage(o,0,0,n,n);return d.toDataURL().split(',')[1]};
 // el del aviso va en blanco: la silueta de la cabeza
 const s=L(24,24);Gatos.sobre(s,()=>{P([[3,14],[3,2],[11,8]],'#fff');P([[21,14],[21,2],[13,8]],'#fff');E(12,14,10,8,'#fff')});const q=s.getContext('2d');q.clearRect(7,12,2,4);q.clearRect(15,12,2,4);q.clearRect(11,17,2,1);
 const D={mdpi:1,hdpi:1.5,xhdpi:2,xxhdpi:3,xxxhdpi:4},r={};for(const k in D){r[`mipmap-${k}/ic_launcher_foreground.png`]=esc(base(),108*D[k]);r[`mipmap-${k}/ic_launcher.png`]=esc(base(1),48*D[k]);r[`mipmap-${k}/ic_launcher_round.png`]=esc(base(1),48*D[k],'r');r[`drawable-${k}/ic_stat_gato.png`]=esc(s,24*D[k])}r.muestra=esc(base(1),432);return r});
for(const k in r){const f=k==='muestra'?'/tmp/p/icono.png':R+'/android/app/src/main/res/'+k;fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(r[k],'base64'))}await b.close()})()
