/* Two-channel DSO simulator for the AEE203 oscilloscope tutorial */
{
const VSEQ=[0.001,0.002,0.005,0.01,0.02,0.05,0.1,0.2,0.5,1,2,5,10,20,50,100];
const TSEQ=[];for(let e=-6;e<=0;e++)for(const m of [1,2,5]){const v=+(m*10**e).toPrecision(3);if(v<=1)TSEQ.push(v)}
const N=1000;
const defState=()=>({run:true,single:false,
 ch:[{on:1,vdiv:0.5,pos:0,cpl:'DC',probe:10,inv:0,g:{wf:'sine',f:1000,a:1,off:0,ph:0,noise:0,duty:50,tip:10}},
     {on:0,vdiv:0.5,pos:0,cpl:'DC',probe:10,inv:0,g:{wf:'sine',f:1000,a:0.5,off:0,ph:60,noise:0,duty:50,tip:10}}],
 tdiv:2e-4,hpos:0,trig:{src:0,slope:1,level:0,mode:'auto'},fmt:'YT',math:'off',pers:0,cur:{type:'off',a:30,b:70},msrc:0});
let S=defState();

/* seeded turbulence modes: amplitude ~ k^(-5/6) gives a -5/3 energy spectrum */
let seed=12345;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const TURB=[];{let e=0;for(let i=0;i<28;i++){const k=0.15*1.28**i,a=k**(-5/6);TURB.push([k,a,rnd()*6.283]);e+=a*a/2}const n=Math.sqrt(e/0.5);for(const m of TURB)m[1]/=n}
const gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;

function shape(g,t){
 const p=g.f*t+g.ph/360,fr=p-Math.floor(p);
 switch(g.wf){
  case'sine':return Math.sin(6.283185307*p);
  case'square':return fr<0.5?1:-1;
  case'tri':return 1-4*Math.abs(fr-0.5);
  case'saw':return 2*fr-1;
  case'pulse':return fr<g.duty/100?1:0;
  case'dc':return 1;
  case'turb':{let s=0;for(const m of TURB)s+=m[1]*Math.sin(6.283185307*m[0]*g.f*t+m[2]);return s}
  case'ring':{const rp=50/g.f,tt=((t%rp)+rp)%rp;return Math.exp(-0.126*g.f*tt)*Math.sin(6.283185307*g.f*tt)}
 }return 0}
const meanShape=g=>g.wf==='pulse'?g.duty/100:g.wf==='dc'?1:0;
const repPeriod=g=>g.wf==='ring'?50/g.f:g.wf==='dc'?0.01:1/g.f;

/* value displayed by channel i at time t, in volts at the probe tip as the scope believes */
function chv(i,t,noise=true){
 const c=S.ch[i],g=c.g;
 if(c.cpl==='GND')return 0;
 let v=g.a*shape(g,t)+g.off;
 if(noise&&g.noise)v+=g.noise*gauss();
 if(c.cpl==='AC'){const fl=g.wf==='dc'?0:g.f;v=(v-(g.a*meanShape(g)+g.off))*fl/Math.hypot(fl,10)}
 v=v/g.tip*c.probe;
 return c.inv?-v:v}

function findTrig(t0){
 const tr=S.trig,c=S.ch[tr.src];
 if(c.cpl==='GND')return null;
 const rp=repPeriod(c.g),tw=10*S.tdiv;
 const span=Math.max(tw,1.5*rp);
 let step=Math.min(tw/N,rp/200),n=Math.ceil(span/step);
 const cap=c.g.wf==='turb'?5000:12000;
 if(n>cap){n=cap;step=span/n}
 const sl=tr.slope,L=tr.level*sl,h=0.04*c.vdiv;
 let armed=false,prev=chv(tr.src,t0)*sl;
 for(let k=1;k<=n;k++){
  const t=t0+k*step,v=chv(tr.src,t)*sl;
  if(v<L-h)armed=true;
  else if(armed&&v>=L&&prev<L)return t-step*(v-L)/((v-prev)||1);
  prev=v}
 return null}

const rec=[new Float32Array(N),new Float32Array(N)];
let st='Auto';
function fill(t0){const dt=10*S.tdiv/N;for(let i=0;i<2;i++){const r=rec[i];for(let k=0;k<N;k++)r[k]=chv(i,t0+k*dt)}}
function acquire(){
 const now=performance.now()/1000+500,tw=10*S.tdiv;
 if(S.fmt==='XY'){fill(now);st='XY';return}
 if(S.tdiv>=0.1){fill(now-tw);st='Roll';return}
 const tt=findTrig(now);
 if(tt!==null){fill(tt-(5+S.hpos)*S.tdiv);st="Trig'd";
  if(S.single){S.single=false;S.run=false;st='Stop';sync()}}
 else if(S.single||S.trig.mode==='normal')st='Wait';
 else{fill(now);st='Auto'}}

/* formatting */
function si(v,u,fixed){
 if(!isFinite(v))return'—';
 const a=Math.abs(v);if(a<1e-12)return'0 '+u;
 const P=[[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n']];
 for(const[p,s]of P)if(a>=p*0.9995||p===1e-9){let x=(v/p).toPrecision(3);if(!fixed)x=String(+x);return x+' '+s+u}}
const sgn=v=>(v>=0?'+':'')+v.toFixed(2);

/* state paths */
const get=p=>p.split('.').reduce((o,k)=>o?.[k],S);
function set(p,v){const k=p.split('.'),l=k.pop();k.reduce((o,x)=>o[x],S)[l]=v}
const SHOW={vdiv:v=>si(v,'V')+'/div',tdiv:v=>si(v,'s')+'/div',pos:v=>sgn(v)+' div',hpos:v=>sgn(v)+' div',level:v=>si(v,'V',1),f:v=>si(v,'Hz'),a:v=>si(v,'V'),off:v=>si(v,'V'),noise:v=>si(v,'V'),duty:v=>v.toFixed(1)+' %',ph:v=>Math.round(v)+'°'};

function sync(){
 for(const el of document.querySelectorAll('[data-set]')){
  const p=el.dataset.set,v=get(p);
  if(el.tagName==='BUTTON'){el.setAttribute('aria-pressed',el.dataset.toggle?String(!!v):String(String(v)===el.dataset.v))}
  else if(el!==document.activeElement){
   if(el.dataset.map==='log')el.value=Math.log10(v);
   else if(el.dataset.map==='lvl'){const c=S.ch[S.trig.src];el.value=v/c.vdiv+c.pos}
   else el.value=v}}
 for(const el of document.querySelectorAll('[data-show]')){const p=el.dataset.show,k=p.split('.').pop();el.textContent=(SHOW[k]||String)(get(p))}
 const rb=document.getElementById('runb');rb.className='bt '+(S.run?'go':'stop');rb.textContent=S.run?'Run ▸':'Stop ■';
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-set]');
 if(b){const p=b.dataset.set;if(b.dataset.toggle)set(p,get(p)?0:1);else{const v=b.dataset.v;set(p,isNaN(+v)?v:+v)}
  if(p==='fmt'&&S.fmt==='YT')S.run=true;sync();return}
 const s=e.target.closest('button[data-step]');
 if(s){const p=s.dataset.step,seq=p==='tdiv'?TSEQ:VSEQ,cur=get(p);let i=seq.findIndex(x=>x>=cur*0.999);if(i<0)i=seq.length-1;
  i=Math.max(0,Math.min(seq.length-1,i+ +s.dataset.d));set(p,seq[i]);sync()}});
document.addEventListener('input',e=>{
 const el=e.target;if(!el.dataset||!el.dataset.set)return;
 let v=el.value;
 if(el.dataset.map==='log')v=10**+v;
 else if(el.dataset.map==='lvl'){const c=S.ch[S.trig.src];v=(+v-c.pos)*c.vdiv}
 else if(!isNaN(+v)&&v!=='')v=+v;
 set(el.dataset.set,v);sync()});

const pick=(seq,x)=>seq.find(s=>s>=x*0.999)??seq[seq.length-1];
function autoset(){
 Object.assign(S,{fmt:'YT',run:true,single:false,hpos:0});S.trig.mode='auto';
 const src=S.ch[0].on?0:(S.ch[1].on?1:0);S.ch[src].on=1;
 for(const i of [0,1]){const c=S.ch[i];if(!c.on)continue;if(c.cpl==='GND')c.cpl='DC';
  const rp=repPeriod(c.g);let mx=-1e9,mn=1e9;
  for(let k=0;k<3000;k++){const v=chv(i,k*rp/1500,false);if(v>mx)mx=v;if(v<mn)mn=v}
  const nz=c.g.noise/c.g.tip*c.probe*3,pp=Math.max(mx-mn+2*nz,1e-3);
  c.vdiv=pick(VSEQ,pp/6);c.pos=Math.max(-4,Math.min(4,-((mx+mn)/2)/c.vdiv));
  if(i===src)S.trig.level=(mx+mn)/2}
 const g=S.ch[src].g,per=g.wf==='ring'?25/g.f:g.wf==='turb'?20/g.f:g.wf==='dc'?1e-3:1/g.f;
 S.tdiv=Math.min(pick(TSEQ,2.5*per/10),0.05);S.trig.src=src;S.trig.slope=1;sync()}

const PRE={
 default:()=>{},
 ripple:s=>{Object.assign(s.ch[0].g,{f:100,a:0.05,off:2});s.tdiv=2e-3;s.trig.level=2;s.ch[0].pos=-2},
 untrig:s=>{s.trig.level=1.6},
 noisy:s=>{Object.assign(s.ch[0].g,{a:0.6,noise:0.12});s.ch[0].vdiv=0.2},
 dual:s=>{s.ch[1].on=1;s.ch[0].g.a=1.5;Object.assign(s.ch[1].g,{a:1,ph:60});s.tdiv=2e-4;s.cur={type:'t',a:50,b:41.67}},
 xyphase:s=>{s.ch[1].on=1;s.ch[0].g.a=1.5;Object.assign(s.ch[1].g,{a:1.5,ph:60});s.fmt='XY';s.tdiv=5e-4},
 liss12:s=>{s.ch[1].on=1;s.ch[0].g.a=1.5;Object.assign(s.ch[1].g,{a:1.5,ph:0,f:2000});s.fmt='XY';s.tdiv=5e-4},
 pwm:s=>{Object.assign(s.ch[0].g,{wf:'pulse',f:50,duty:7.5,a:5});s.ch[0].vdiv=2;s.ch[0].pos=-2;s.tdiv=2e-3;s.trig.level=2.5;s.hpos=-4;s.cur={type:'t',a:10,b:17.5}},
 hotwire:s=>{Object.assign(s.ch[0].g,{wf:'turb',f:200,a:0.12,off:2.4,noise:0.004});s.ch[0].pos=-3;s.tdiv=5e-3;s.trig.level=2.4},
 impact:s=>{Object.assign(s.ch[0].g,{wf:'ring',f:400,a:2,noise:0.02});s.tdiv=5e-3;s.trig.level=0.4;s.trig.mode='normal';s.hpos=-3},
 tacho:s=>{Object.assign(s.ch[0].g,{wf:'pulse',f:1000,duty:30,a:4});s.ch[0].vdiv=1;s.ch[0].pos=-2;s.tdiv=5e-4;s.trig.level=2},
 alias:s=>{Object.assign(s.ch[0].g,{f:10100,a:1});s.tdiv=2e-2},
 mismatch:s=>{s.ch[0].probe=1;s.ch[0].g.a=2;s.ch[0].vdiv=0.1}};
function preset(n){S=defState();(PRE[n]||PRE.default)(S);sync()}

document.getElementById('runb').onclick=()=>{S.run=!S.run;S.single=false;sync()};
document.getElementById('singb').onclick=()=>{S.single=true;S.run=true;sync()};
document.getElementById('autob').onclick=autoset;
document.getElementById('defb').onclick=()=>preset('default');
document.getElementById('preset').onchange=e=>{if(e.target.value)preset(e.target.value);e.target.value=''};

/* measurements */
function measure(r){
 const dt=10*S.tdiv/N;let mx=-1e9,mn=1e9,s=0,s2=0;
 for(const v of r){if(v>mx)mx=v;if(v<mn)mn=v;s+=v;s2+=v*v}
 const o={Vpp:mx-mn,Vmax:mx,Vmin:mn,Vavg:s/N,Vrms:Math.sqrt(s2/N)};
 const pp=mx-mn;if(pp<1e-9)return o;
 const mid=(mx+mn)/2,h=pp*0.1,R=[],F=[];let st=r[0]>mid+h?1:r[0]<mid-h?-1:0;
 for(let k=1;k<N;k++){const v=r[k];
  if(st<=0&&v>mid+h){if(st===0){st=1;continue}st=1;let j=k;while(j>0&&r[j-1]>mid)j--;R.push(j-1+(mid-r[j-1])/((r[j]-r[j-1])||1))}
  else if(st>=0&&v<mid-h){if(st===0){st=-1;continue}st=-1;let j=k;while(j>0&&r[j-1]<mid)j--;F.push(j-1+(r[j-1]-mid)/((r[j-1]-r[j])||1))}}
 const E=R.length>=2?R:F;if(E.length>=2){o.Period=(E[E.length-1]-E[0])/(E.length-1)*dt;o.Freq=1/o.Period}
 if(R.length){const f=F.find(x=>x>R[0]);if(f!==undefined){o['+Width']=(f-R[0])*dt;if(o.Period)o.Duty=o['+Width']/o.Period*100}
  const lo=mn+0.1*pp,hi=mn+0.9*pp;let a=Math.floor(R[0]),b=Math.ceil(R[0]);
  while(a>0&&r[a]>lo)a--;while(b<N-1&&r[b]<hi)b++;
  if(r[a]<=lo&&r[b]>=hi&&a>0){const t10=a+(lo-r[a])/((r[a+1]-r[a])||1),t90=b-1+(hi-r[b-1])/((r[b]-r[b-1])||1);o.Rise=Math.max(t90-t10,0)*dt}}
 return o}
const MK=[['Vpp','V'],['Vmax','V'],['Vmin','V'],['Vavg','V'],['Vrms','V'],['Freq','Hz'],['Period','s'],['Rise','s'],['+Width','s'],['Duty','%']];
const mEl=document.getElementById('meas');
mEl.innerHTML=MK.map(([k])=>`<div><small>${k}</small><span id="m_${k.replace('+','p')}">—</span></div>`).join('');
let mt=0;
function showMeas(){const o=measure(rec[S.msrc]),col=S.msrc?'var(--c)':'var(--y)';
 const z=Math.max(o.Vpp,1e-3)*1e-5;for(const[k,u]of MK){if(u==='V'&&Math.abs(o[k])<z)o[k]=0;const el=document.getElementById('m_'+k.replace('+','p'));el.style.color=col;el.textContent=o[k]===undefined?'—':(u==='%'?o[k].toFixed(1)+' %':si(o[k],u,1))}}

/* drawing */
const cv=document.getElementById('scr'),ctx=cv.getContext('2d'),off=document.createElement('canvas'),octx=off.getContext('2d');
let W=0,H=0,dpr=1;
function size(){dpr=Math.min(devicePixelRatio||1,2);W=Math.round(cv.clientWidth*dpr);H=Math.round(cv.clientHeight*dpr);cv.width=off.width=W;cv.height=off.height=H}
const roS=new ResizeObserver(size);roS.observe(cv);
const COL=['#f5c400','#3fd3e6'],OR='#ff7a45';
function geo(){const x0=W*0.025,gw=W*0.95,d=gw/10,y0=W*0.02,gh=d*8;return{x0,gw,d,y0,gh,cx:x0+gw/2,cy:y0+gh/2}}
function draw(){
 if(!W)return;const G=geo(),{x0,gw,d,y0,gh,cx,cy}=G,fs=Math.max(11*dpr,Math.min(W/44,15*dpr));
 octx.save();if(S.pers){octx.globalCompositeOperation='destination-out';octx.fillStyle='rgba(0,0,0,0.09)';octx.fillRect(0,0,W,H);octx.globalCompositeOperation='source-over'}else octx.clearRect(0,0,W,H);
 octx.beginPath();octx.rect(x0,y0,gw,gh);octx.clip();octx.lineWidth=1.7*dpr;octx.lineJoin='round';
 const ly=(v,c)=>cy-(v/c.vdiv+c.pos)*d;
 if(S.fmt==='XY'){const a=S.ch[0],b=S.ch[1];octx.strokeStyle='#b8f060';octx.shadowColor='#b8f060';octx.shadowBlur=5*dpr;octx.beginPath();
  for(let k=0;k<N;k++){const x=cx+(rec[0][k]/a.vdiv+a.pos)*d,y=cy-(rec[1][k]/b.vdiv+b.pos)*d;k?octx.lineTo(x,y):octx.moveTo(x,y)}octx.stroke()}
 else{
  const tr=(i,f,col)=>{octx.strokeStyle=col;octx.shadowColor=col;octx.shadowBlur=4*dpr;octx.beginPath();
   for(let k=0;k<N;k++){const x=x0+k/(N-1)*gw,y=f(k);k?octx.lineTo(x,y):octx.moveTo(x,y)}octx.stroke()};
  for(const i of [1,0])if(S.ch[i].on)tr(i,k=>ly(rec[i][k],S.ch[i]),COL[i]);
  if(S.math!=='off'){const sg=S.math==='add'?1:-1;tr(2,k=>ly(rec[0][k]+sg*rec[1][k],S.ch[0]),'#ff6bd6')}}
 octx.restore();
 ctx.fillStyle='#0a110d';ctx.fillRect(0,0,W,H);
 /* grid */
 ctx.strokeStyle='rgba(150,180,160,0.22)';ctx.lineWidth=1;ctx.beginPath();
 for(let i=1;i<10;i++){const x=Math.round(x0+i*d)+0.5;ctx.moveTo(x,y0);ctx.lineTo(x,y0+gh)}
 for(let j=1;j<8;j++){const y=Math.round(y0+j*d)+0.5;ctx.moveTo(x0,y);ctx.lineTo(x0+gw,y)}ctx.stroke();
 ctx.strokeStyle='rgba(170,200,180,0.5)';ctx.beginPath();
 for(let i=0;i<=50;i++){const x=x0+i*d/5;ctx.moveTo(x,cy-3*dpr);ctx.lineTo(x,cy+3*dpr)}
 for(let j=0;j<=40;j++){const y=y0+j*d/5;ctx.moveTo(cx-3*dpr,y);ctx.lineTo(cx+3*dpr,y)}
 ctx.stroke();ctx.strokeRect(x0+0.5,y0+0.5,gw,gh);
 ctx.drawImage(off,0,0);
 ctx.font=`600 ${fs}px "IBM Plex Mono",monospace`;ctx.textBaseline='middle';
 /* markers */
 const tri=(x,y,dir,col,lab)=>{const s=7*dpr;ctx.fillStyle=col;ctx.beginPath();
  if(dir==='r'){ctx.moveTo(x,y-s);ctx.lineTo(x+s*1.4,y);ctx.lineTo(x,y+s)}else if(dir==='l'){ctx.moveTo(x,y-s);ctx.lineTo(x-s*1.4,y);ctx.lineTo(x,y+s)}else{ctx.moveTo(x-s,y);ctx.lineTo(x+s,y);ctx.lineTo(x,y+s*1.4)}
  ctx.fill();if(lab){ctx.fillStyle='#111';ctx.font=`700 ${fs*0.75}px "IBM Plex Mono",monospace`;ctx.textAlign='center';ctx.fillText(lab,dir==='r'?x+s*0.5:dir==='l'?x-s*0.5:x,dir==='d'?y+s*0.45:y)}};
 const clampY=y=>Math.max(y0+7*dpr,Math.min(y0+gh-7*dpr,y));
 if(S.fmt==='YT'){
  for(const i of [0,1])if(S.ch[i].on)tri(x0-1,clampY(cy-S.ch[i].pos*d),'r',COL[i],String(i+1));
  const c=S.ch[S.trig.src];tri(x0+gw+1,clampY(ly(S.trig.level,c)),'l',OR,'T');
  if(S.tdiv<0.1)tri(x0+(5+S.hpos)*d,y0+1,'d',OR,'');}
 /* cursors */
 ctx.font=`500 ${fs}px "IBM Plex Mono",monospace`;
 if(S.cur.type!=='off'&&S.fmt==='YT'){
  ctx.save();ctx.strokeStyle=OR;ctx.setLineDash([5*dpr,4*dpr]);ctx.lineWidth=1.2*dpr;ctx.beginPath();
  const A=S.cur.a/100,B=S.cur.b/100;let txt;
  if(S.cur.type==='t'){for(const u of [A,B]){const x=x0+u*gw;ctx.moveTo(x,y0);ctx.lineTo(x,y0+gh)}
   const dt=(B-A)*10*S.tdiv;txt=['Δt = '+si(dt,'s',1),'1/Δt = '+si(1/Math.abs(dt),'Hz',1)]}
  else{const c=S.ch[S.msrc],vy=u=>((u*8-4)-c.pos)*c.vdiv;for(const u of [A,B]){const y=y0+gh-u*gh;ctx.moveTo(x0,y);ctx.lineTo(x0+gw,y)}
   txt=['V1 = '+si(vy(A),'V',1),'V2 = '+si(vy(B),'V',1),'ΔV = '+si(vy(B)-vy(A),'V',1)]}
  ctx.stroke();ctx.restore();
  const bw=Math.max(...txt.map(t=>ctx.measureText(t).width))+16*dpr,bh=txt.length*fs*1.35+8*dpr,bx=x0+gw-bw-6*dpr,by=y0+6*dpr;
  ctx.fillStyle='rgba(10,17,13,0.85)';ctx.fillRect(bx,by,bw,bh);ctx.fillStyle=OR;ctx.textAlign='left';
  txt.forEach((t,i)=>ctx.fillText(t,bx+8*dpr,by+4*dpr+fs*0.7+i*fs*1.35))}
 /* status */
 const sc={"Trig'd":'#57d977',Auto:'#f5c400',Wait:OR,Stop:'#ff5a5a',Roll:'#3fd3e6',XY:'#b8f060'}[S.run?st:'Stop'];
 const stt=S.run?st:'Stop';ctx.textAlign='left';const sw=ctx.measureText(stt).width+14*dpr;
 ctx.fillStyle=sc;ctx.fillRect(x0+6*dpr,y0+6*dpr,sw,fs*1.5);ctx.fillStyle='#111';ctx.fillText(stt,x0+13*dpr,y0+6*dpr+fs*0.78);
 /* readouts */
 const ry=y0+gh+(H-y0-gh)*0.34,ry2=y0+gh+(H-y0-gh)*0.74;let x=x0;
 ctx.font=`500 ${fs}px "IBM Plex Mono",monospace`;
 for(const i of [0,1]){const c=S.ch[i];if(!c.on)continue;const t=`CH${i+1} ${si(c.vdiv,'V')}/div ${c.cpl} ×${c.probe}${c.inv?' inv':''}`;
  ctx.fillStyle=COL[i];ctx.fillText(t,x,ry);x+=ctx.measureText(t).width+18*dpr}
 if(S.math!=='off'&&S.fmt==='YT'){ctx.fillStyle='#ff6bd6';ctx.fillText(S.math==='add'?'M 1+2':'M 1−2',x,ry)}
 ctx.fillStyle='#d9dde2';
 const fsamp=N/(10*S.tdiv),tri2=S.trig.slope>0?'↗':'↘';
 ctx.fillText(`H ${si(S.tdiv,'s')}/div  ${si(fsamp,'Sa/s')}  T CH${S.trig.src+1} ${tri2} ${si(S.trig.level,'V',1)} ${S.trig.mode==='auto'?'Auto':'Normal'}`,x0,ry2)}

let last=0;
function loop(ts){
 if(S.run&&ts-last>30){acquire();last=ts}
 draw();
 if(ts-mt>250){showMeas();mt=ts}
 requestAnimationFrame(loop)}
sync();requestAnimationFrame(loop);
window.SCOPE={get S(){return S},preset,si,sync};
}
