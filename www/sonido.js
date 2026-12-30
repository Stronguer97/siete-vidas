/* Sonidos hechos al vuelo, sin archivos: un bus con algo de sala y un limitador para que nada sature. */
window.Sonido=(()=>{
let ac,bus,sala,ruido,fin,nivel=.8;
const api={si:true,ctx(){montar();return ac},
 volumen(v){nivel=v;if(bus)bus.gain.value=3.25*v}};
const montar=(c)=>{if(ac&&!c)return;const A=window.AudioContext||window.webkitAudioContext;ac=c||new A();
 const lim=fin=ac.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.12;
 bus=ac.createGain();bus.gain.value=3.25*nivel;bus.connect(lim).connect(ac.destination);
 const n=ac.sampleRate*1.1|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2}
 const eco=ac.createConvolver();eco.buffer=ir;sala=ac.createGain();sala.gain.value=.16;sala.connect(eco).connect(bus);
 ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
const env=(t,v,a,d,moja)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(bus);if(moja)g.connect(sala);return g};
const nota=(f,t,d,v,o={})=>{const q=ac.createOscillator();q.type=o.w||'sine';q.frequency.setValueAtTime(f,t);if(o.f)q.frequency.exponentialRampToValueAtTime(o.f,t+(o.en||d));q.connect(env(t,v,o.a||.004,d,o.eco??1));q.start(t);q.stop(t+d+.1)};
const soplo=(t,d,v,f0,f1,o={})=>{const q=ac.createBufferSource(),b=ac.createBiquadFilter();q.buffer=ruido;q.loop=true;b.type=o.w||'bandpass';b.Q.value=o.q||1;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);q.connect(b).connect(env(t,v,o.a||.003,d,o.eco??1));q.start(t,Math.random()*.5);q.stop(t+d+.2)};
// Campanita: fundamental y dos parciales
const campana=(f,t,v=.12,d=.7)=>{nota(f,t,d,v);nota(f*2.01,t,d*.5,v*.35);nota(f*3.02,t,d*.25,v*.16)};
// El ronroneo entero: coge aire, suelta aire, y un temblor suave de unas 25 veces por segundo
let gr,grDe;const ronco=()=>{if(gr&&grDe===ac)return gr;const f=ac.sampleRate,D=1.9,n=f*D|0,b=ac.createBuffer(1,n,f),d=b.getChannelData(0);let q=0,l1=0,l2=0,h=0,m=0;for(let i=0;i<n;i++){const u=i/n,sube=u<.45,v=sube?u/.45:(u-.45)/.55;q+=(sube?27:23)/f;const c=.5+.5*Math.cos(6.2832*q),x=Math.random()*2-1;l1+=.075*(x-l1);l2+=.075*(l1-l2);h+=.018*(l2-h);d[i]=((l2-h)*3+.16*Math.sin(6.2832*q*9)+.1*Math.sin(6.2832*q*14))*(.12+.88*c*c)*(.1+.9*Math.sin(Math.PI*v)**.7)*(sube?.8:1);m=Math.max(m,Math.abs(d[i]))}for(let i=0;i<n;i++)d[i]/=m;
 const s=ac.createBufferSource(),p=ac.createBiquadFilter();s.buffer=b;s.loop=true;p.type='lowpass';p.frequency.value=750;gr=ac.createGain();gr.gain.value=0;s.connect(p).connect(gr).connect(bus);s.start();grDe=ac;return gr};
const S={
 // de casa
 grifo(t,d=1.6){soplo(t,d,.13,2600,2100,{q:.6,a:.08,eco:0});for(let i=0;i<d*9;i++)nota(700+Math.random()*900,t+i*.11,.05,.025,{f:1500,eco:0})},
 chof(t){soplo(t,.22,.3,900,300,{q:.8});for(let i=0;i<5;i++)S.burbuja(t+.05+i*.05)},
 ronquido(t,d=1.2){for(let i=0;i<d*26;i++)soplo(t+i*.036,.03,.32*Math.sin(Math.PI*i/(d*26))+.02,210,130,{q:2,a:.008,eco:0});soplo(t+d*1.02,d*.5,.06,900,1700,{q:4,a:.2,eco:0})},
 escoba(t){for(let i=0;i<3;i++){nota(82,t+i*.24,.12,.6,{f:50,eco:0});soplo(t+i*.24,.05,.25,700,300)}},
 plof(t){nota(150,t,.12,.22,{f:70,eco:0});soplo(t,.09,.14,500,200,{eco:0})},
 aranazo(t){for(let i=0;i<4;i++)soplo(t+i*.09,.06,.2,1700+i*150,3000,{q:3,eco:0})},
 carton(t){soplo(t,.08,.26,900,400,{q:.7,eco:0});soplo(t+.09,.12,.2,700,1300,{q:.7,eco:0})},
 cinta(t){soplo(t,.3,.26,1800,4200,{q:1.5,a:.02,eco:0})},
 persiana(t){for(let i=0;i<10;i++)soplo(t+i*.035,.02,.12,1300+i*60,900,{q:2,eco:0})},
 estatica(t){soplo(t,.35,.12,3000,2400,{q:.4,eco:0});nota(1046,t+.3,.08,.05)},
 bufido(t){soplo(t,.45,.34,3800,2400,{q:.9,a:.03,eco:0})},
 paloma(t){for(const d of[0,.28])nota(430,t+d,.2,.14,{w:'triangle',f:360,a:.05})},
 salto(t){nota(300,t,.12,.1,{f:560,eco:0})},
 // clac de botón grande de recreativa
 toque(t){nota(230,t,.07,.4,{f:120,eco:0});soplo(t,.025,.22,3200,1800,{eco:0});campana(880,t+.02,.035,.18)},
 cerrar(t){nota(200,t,.08,.3,{f:95,eco:0});soplo(t,.02,.14,1800,900,{eco:0})},
 encender(t){soplo(t,.05,.1,2400,900);nota(118,t,.35,.05,{w:'sawtooth',eco:0});campana(1319,t+.03,.03,.3)},
 bombilla(t){campana(1568+Math.random()*500,t,.03,.12)},
 entrar(t){nota(110,t,.22,.45,{f:55});soplo(t+.02,.9,.16,300,2600,{q:.7,a:.35});[523,659,784,1047,1319].forEach((f,i)=>campana(f,t+.1+i*.075,.1,.7));[523,784,1047,1568].forEach(f=>campana(f,t+.62,.06,1.3))},
 aviso(t){campana(784,t,.09,.4);campana(1175,t+.11,.1,.6)},
 miau(t,alto){const f=alto?640:430,q=ac.createOscillator(),b=ac.createBiquadFilter(),c=ac.createBiquadFilter();q.type='sawtooth';q.frequency.setValueAtTime(f*.82,t);q.frequency.linearRampToValueAtTime(f*1.25,t+.12);q.frequency.linearRampToValueAtTime(f*.78,t+.46);b.type='bandpass';b.Q.value=3.5;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1900,t+.16);b.frequency.linearRampToValueAtTime(800,t+.46);c.type='lowpass';c.frequency.value=3200;q.connect(b).connect(c).connect(env(t,.4,.06,.42,1));q.start(t);q.stop(t+.7)},
 // Un solo ronroneo que entra y se va despacio: cada caricia lo alarga en vez de sumar otro encima
 ronroneo(t,d=.9){const g=ronco();g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(.085,t,.16);g.gain.setTargetAtTime(0,t+.3+d,.28)},
 paso(t,k){soplo(t,.03,.07,k?520:430,260,{eco:0});nota(k?150:135,t,.035,.05,{f:90,eco:0})},
 monedas(t,n=8){for(let i=0;i<n;i++)campana(1800+Math.random()*1500,t+i*.05+Math.random()*.03,.035,.16)},
 pasada(t){soplo(t,.2,.24,900,4200,{q:2,a:.05,eco:0})},
 caja(t){nota(180,t,.08,.3,{f:90,eco:0});soplo(t,.05,.2,3000,1500);campana(2093,t+.06,.13,.9);campana(2637,t+.06,.09,.9)},
 prenda(t){soplo(t,.12,.16,700,2400,{a:.03});[784,988,1319].forEach((f,i)=>campana(f,t+.06+i*.055,.07,.35))},
 no(t){nota(196,t,.1,.16,{w:'triangle',f:180});nota(156,t+.11,.16,.16,{w:'triangle',f:140})},
 marimba(t,f=523){nota(f,t,.22,.16);nota(f*4,t,.05,.045)},
 bocado(t){soplo(t,.05,.3,1500,700,{eco:0});soplo(t+.05,.04,.18,900,500,{eco:0})},
 burbuja(t){const f=500+Math.random()*700;nota(f,t,.06,.09,{f:f*1.7,eco:0})},
 frota(t){const f=1300+Math.random()*500;nota(f,t,.07,.035,{f:f*1.25,eco:0});soplo(t,.05,.06,2600,1800,{eco:0})},
 clic(t){const f=2100+Math.random()*700;nota(f,t,.03,.1,{w:'triangle',eco:0});soplo(t,.012,.12,4200,3000,{eco:0})},
 raton(t){for(const[d,f]of[[0,2300],[.09,2700],[.17,2400]])nota(f,t+d,.06,.07,{f:f*1.25})},
 golpe(t){nota(95,t,.16,.45,{f:48,eco:0});soplo(t,.08,.28,1500,400);nota(620,t+.01,.12,.05,{w:'square',f:480})},
 campanilla(t){campana(988,t,.1,.6);campana(784,t+.16,.1,.8)},
 cristal(t){for(let i=0;i<9;i++)campana(2300+Math.random()*2600,t+i*.022+Math.random()*.02,.05,.14);soplo(t,.12,.3,6000,3000)},
 sueno(t){[523,587,698,784,1047].forEach((f,i)=>campana(f*(1+Math.random()*.01),t+i*.22,.05,1.8))},
 tic(t,i=0){nota(420+i*70,t,.018,.05,{w:'triangle',eco:0});soplo(t,.008,.045,3400,2600,{eco:0})},
 latido(t){nota(72,t,.13,.4,{f:46,eco:0});nota(66,t+.17,.13,.3,{f:42,eco:0})},
 nada(t){nota(330,t,.09,.07,{w:'triangle'});nota(277,t+.09,.14,.07,{w:'triangle'})},
 cuenta(t,k=0){campana(660*2**(k*1.5),t,.06,.12)},
 premio(t,n=1){const a=[[659,784],[523,659,784,1047],[523,659,784,1047,1319,1568],[523,659,784,1047,1319,1568,2093,1568,2093]][n];a.forEach((f,i)=>{campana(f,t+i*.085,.1,.5);if(n>1)nota(f/2,t+i*.085,.16,.05,{w:'square'})});if(n>1){const e=t+a.length*.085;[523,659,784,1047].forEach(f=>campana(f,e,.055,1.6));soplo(t,.9,.08,600,5000,{a:.5})}if(n>2)S.monedas(t+.5,26)}
};
// Cada sonido lleva su golpecito en la mano, al mismo compás. Funciona también sin sonido
const rep=(n,a,b)=>Array.from({length:n*2-1},(_,i)=>i%2?b:a);
const TACTO={toque:()=>8,monedas:(n=8)=>rep(Math.min(n,24),5,45),clic:()=>9,cuenta:()=>6,latido:()=>[22,148,16],escoba:()=>[60,180,60,180,80],plof:()=>14,chof:()=>16,carton:()=>[8,40,12],caja:()=>[20,40,30],tic:()=>4,golpe:()=>35,marimba:()=>5,prenda:()=>[8,47,8,47,12]};
for(const k in S)api[k]=(x,espera=0)=>{if(TACTO[k]&&api.vibra){const v=()=>api.vibra(TACTO[k](x));espera?setTimeout(v,espera*1000):v()}if(!api.si)return;try{montar();const va=()=>S[k](ac.currentTime+.005+espera,x);if(ac.state==='running')va();else ac.resume().then(()=>{if(!['bombilla','encender','paso','tic','ronquido'].includes(k))va()})}catch{}};
api.prueba=(c)=>{montar(c);return S};
return api})();
