/* Lesson figures, practice exercise and quiz */
window.I18N=window.I18N||{};
I18N.en={d:{
 gun:'Electron gun',yp:'Y plates (signal)',xp:'X plates (sweep)',scr:'Screen',xsw:'X: sawtooth sweep',ysig:'Y: signal',sps:'sweeps per second',
 blk_probe:'Probe',blk_amp:'Attenuator + amplifier',blk_adc:'ADC',blk_mem:'Memory',blk_disp:'Display',blk_trig:'Trigger',blk_tb:'Time base',blk_in:'Signal in',blk_clk:'Sample clock',
 v_ref:'0 V reference',h_win:'window',h_spp:'samples per period',
 tr_in:'Incoming signal',tr_ov:'Captures laid on top of each other',lock:'Locked: every capture starts at the same phase',nolock:'Not locked: captures start at random moments',nocross:'No trigger: the level is outside the signal',
 ok:'Correct, well read!',bad:'Not quite. Count the divisions again and multiply by the scale.',ans:'Answer',need:'Enter both values first.',
 lj_sin:'sin φ = a / b',lj_phi:'φ from the figure',lj_th:'Touch points on a horizontal edge',lj_tv:'Touch points on a vertical edge',lj_r:'f_y / f_x',
 pc_u:'Under‑compensated: rounded corners. Increase the trimmer.',pc_o:'Over‑compensated: spikes at the edges. Decrease the trimmer.',pc_ok:'Correctly compensated: flat tops and square corners.',
 bw_tr:'Scope rise time',bw_amp:'Displayed height of the square wave',bw_sine:'A sine at this frequency is shown at',bw_ratio:'Bandwidth ÷ frequency',bw_good:'Enough bandwidth for this square wave',bw_marg:'Marginal: the corners are rounded',bw_bad:'Too little bandwidth: the shape is lost',
 al_spp:'Samples per period',al_nyq:'Nyquist frequency (f_s / 2)',al_app:'Frequency you would read',al_ok:'Sampling is adequate',al_warn:'Nyquist is met, but too few samples for a clean shape',al_bad:'Aliasing: the scope shows a false frequency',
 score:'Score'},
q:[
 ['A sine wave spans 6 divisions peak to peak at 0.5 V/div. What is its peak‑to‑peak voltage?',['3 V','6 V','1.5 V','12 V'],0,'6 div × 0.5 V/div = 3 V. The peak value is 1.5 V and the RMS value 1.06 V.'],
 ['One period covers 4 divisions at 50 µs/div. What is the frequency?',['5 kHz','20 kHz','200 Hz','50 kHz'],0,'T = 4 × 50 µs = 200 µs, so f = 1/T = 5 kHz.'],
 ['The trace runs across the screen and will not stand still. What is the most likely cause?',['The trigger level is outside the signal or the wrong source is selected','Volts/div is too small','The probe is set to ×10','The coupling is DC'],0,'An unstable picture is almost always a trigger problem: check source, level and slope.'],
 ['You want to see 50 mV of ripple on a 12 V supply. Which coupling should you use?',['AC','DC','GND','It makes no difference'],0,'AC coupling removes the 12 V DC part, so Volts/div can be made small enough to magnify the ripple.'],
 ['A ×10 probe is connected but the channel is set to ×1. The scope shows 0.3 V. What is the real voltage?',['3 V','0.03 V','0.3 V','30 V'],0,'The probe divides by 10 but the scope does not multiply back, so the real value is 10 × 0.3 V = 3 V.'],
 ['A 100 MHz scope displays a 100 MHz sine wave of 1 V amplitude. About what amplitude does it show?',['0.71 V','1 V','0.5 V','0.35 V'],0,'At the bandwidth frequency the response is −3 dB, i.e. 70.7 % of the true amplitude.'],
 ['What is the approximate rise time of a 200 MHz oscilloscope?',['1.75 ns','0.35 ns','5 ns','17.5 ns'],0,'t_r ≈ 0.35 / BW = 0.35 / 200 MHz = 1.75 ns.'],
 ['In XY mode two equal sine waves of the same frequency draw a circle. What is their phase difference?',['90°','0°','45°','180°'],0,'0° gives a rising line, 180° a falling line, and 90° with equal amplitudes a circle.'],
 ['A 1 MHz sine wave is sampled at 1.1 MSa/s. What frequency appears on the screen?',['100 kHz','1 MHz','1.1 MHz','550 kHz'],0,'The sample rate is below 2f, so the signal aliases to |1 − 1.1| MHz = 100 kHz.'],
 ['Which trigger mode keeps the last trace on screen and draws a new one only when a trigger occurs?',['Normal','Auto','Roll','XY'],0,'Normal mode waits for a real trigger; Auto mode would draw an untriggered trace after a timeout.']
]};
const LANG=()=>document.documentElement.lang||'en';
const T=k=>(I18N[LANG()]?.d?.[k])??I18N.en.d[k]??k;
window.T=T;
{
const dpr=()=>Math.min(devicePixelRatio||1,2);
const BG='#0a110d',Y='#f5c400',C='#3fd3e6',O='#ff7a45',GRID='rgba(150,180,160,0.22)',TXT='#d9dde2';
const figs=[];
function fig(id,drawFn,anim){const c=document.getElementById(id);if(!c)return null;const o={c,x:c.getContext('2d'),W:0,H:0,vis:true,anim,draw:drawFn};
 const ro=new ResizeObserver(()=>{const r=dpr();o.W=Math.round(c.clientWidth*r);o.H=Math.round(c.clientHeight*r);c.width=o.W;c.height=o.H;o.draw(o,0)});ro.observe(c);
 const io=new IntersectionObserver(e=>{o.vis=e[0].isIntersecting});io.observe(c);figs.push(o);return o}
const font=(o,s=1,w=500)=>`${w} ${Math.max(11*dpr(),Math.min(o.W/42,14*dpr()))*s}px ${document.documentElement.dir==='rtl'?'Vazirmatn,':''}"IBM Plex Sans",sans-serif`;
function grid(o,x0,y0,d,nx,ny){const x=o.x;x.strokeStyle=GRID;x.lineWidth=1;x.beginPath();
 for(let i=0;i<=nx;i++){x.moveTo(x0+i*d,y0);x.lineTo(x0+i*d,y0+ny*d)}for(let j=0;j<=ny;j++){x.moveTo(x0,y0+j*d);x.lineTo(x0+nx*d,y0+j*d)}x.stroke();
 x.strokeStyle='rgba(170,200,180,0.45)';x.beginPath();const cx=x0+nx*d/2,cy=y0+ny*d/2;
 for(let i=0;i<=nx*5;i++){x.moveTo(x0+i*d/5,cy-3);x.lineTo(x0+i*d/5,cy+3)}for(let j=0;j<=ny*5;j++){x.moveTo(cx-3,y0+j*d/5);x.lineTo(cx+3,y0+j*d/5)}x.stroke()}
function label(o,t,xx,yy,col=TXT,al='left',s=1,w=500){const x=o.x;x.font=font(o,s,w);x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.direction=/[\u0600-\u06FF]/.test(t)?'rtl':'ltr';
 x.save();x.lineWidth=4;x.strokeStyle=BG;x.lineJoin='round';x.strokeText(t,xx,yy);x.restore();x.fillText(t,xx,yy)}
const si=(v,u)=>window.SCOPE.si(v,u);

/* 1. CRT */
let crtU=0,crtPrev=0;const crtOff=document.createElement('canvas'),crtX=crtOff.getContext('2d');
const crt=fig('crt',(o,dt)=>{
 const {x,W,H}=o;if(!W)return;
 const sv=+document.getElementById('crtS').value,sps=0.15*10**(sv*2.5);
 const fx=W*0.6,fw=W*0.37,fh=fw*0.8,fy=H*0.05;
 if(crtOff.width!==W||crtOff.height!==H){crtOff.width=W;crtOff.height=H;crtX.fillStyle=BG;crtX.fillRect(0,0,W,H)}
 crtX.fillStyle='rgba(10,17,13,0.16)';crtX.fillRect(0,0,W,H);
 const sig=u=>0.78*Math.sin(2*Math.PI*2*u)*(1-0.15*Math.cos(2*Math.PI*u*6)*0);
 const pt=u=>[fx+u*fw,fy+fh/2-sig(u)*fh/2];
 const adv=Math.min(sps*dt,1.05);const steps=Math.max(2,Math.ceil(adv*300));
 crtX.strokeStyle='#8dff9e';crtX.shadowColor='#8dff9e';crtX.shadowBlur=6;crtX.lineWidth=2*dpr();crtX.beginPath();
 let u=crtU;let p=pt(u%1);crtX.moveTo(...p);
 for(let s=1;s<=steps;s++){const nu=crtU+adv*s/steps;if(Math.floor(nu)!==Math.floor(u)){crtX.stroke();crtX.beginPath();p=pt(nu%1);crtX.moveTo(...p)}else{p=pt(nu%1);crtX.lineTo(...p)}u=nu}
 crtX.stroke();crtX.shadowBlur=0;crtU=u%1000;
 const cu=crtU%1,yv=sig(cu);
 x.fillStyle='#1d2024';x.fillRect(0,0,W,H);
 /* tube side view */
 const cy=H*0.36,nx0=W*0.03,nx1=W*0.33,ce=W*0.54,nh=H*0.09,sh=H*0.32;
 x.fillStyle='#2f353c';x.strokeStyle='#5b636d';x.lineWidth=1.5;x.beginPath();x.moveTo(nx0,cy-nh);x.lineTo(nx1,cy-nh);x.lineTo(ce,cy-sh);x.lineTo(ce,cy+sh);x.lineTo(nx1,cy+nh);x.lineTo(nx0,cy+nh);x.closePath();x.fill();x.stroke();
 x.fillStyle='#3f8f55';x.fillRect(ce-3,cy-sh,5,sh*2);
 x.fillStyle='#8a929c';x.fillRect(nx0+W*0.015,cy-nh*0.45,W*0.07,nh*0.9);
 const ypx=W*0.16,xpx=W*0.25,pw=W*0.045;
 x.fillStyle=Y;x.fillRect(ypx,cy-nh*0.8,pw,nh*0.22);x.fillRect(ypx,cy+nh*0.58,pw,nh*0.22);
 x.fillStyle=C;x.globalAlpha=0.55;x.fillRect(xpx,cy-nh*0.5,pw,nh);x.globalAlpha=1;
 const sy=cy-yv*sh*0.8;
 x.strokeStyle='#8dff9e';x.lineWidth=2*dpr();x.beginPath();x.moveTo(nx0+W*0.085,cy);x.lineTo(ypx+pw*0.5,cy);x.quadraticCurveTo(ypx+pw*1.6,cy,ce,sy);x.stroke();
 x.fillStyle='#d6ffde';x.beginPath();x.arc(ce,sy,3.5*dpr(),0,7);x.fill();
 label(o,T('gun'),nx0+W*0.05,cy+nh+H*0.05,TXT,'center',0.9);
 label(o,T('yp'),ypx+pw/2,cy-nh-H*0.05,Y,'center',0.9);
 label(o,T('xp'),xpx+pw/2,cy+nh+H*0.12,C,'center',0.9);
 label(o,T('scr'),ce-8,cy-sh*0.8,TXT,'right',0.9);
 /* front of screen */
 x.drawImage(crtOff,fx,fy,fw,fh,fx,fy,fw,fh);
 const d=fw/10;x.save();grid(o,fx,fy,d,10,8);x.restore();
 x.strokeStyle='#5b636d';x.strokeRect(fx,fy,fw,fh);
 /* bottom strips */
 const by=H*0.8,bh=H*0.13,bx0=W*0.03,bw=W*0.44,bx1=W*0.53;
 x.strokeStyle='#3a4048';x.strokeRect(bx0,by-bh,bw,bh*2);x.strokeRect(bx1,by-bh,bw,bh*2);
 x.strokeStyle=C;x.lineWidth=1.6*dpr();x.beginPath();
 for(let i=0;i<=200;i++){const t=i/200*2.5,f=t%1,xx=bx0+i/200*bw,yy=by+bh*0.8-f*bh*1.6;(i&&f>0.012)?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
 x.strokeStyle=Y;x.beginPath();for(let i=0;i<=200;i++){const t=i/200*2.5,xx=bx1+i/200*bw,yy=by-sig(t%1)*bh*0.9;i?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
 const mx=cu/2.5;x.fillStyle='#fff';
 for(const k of [0,1,2]){const t=(cu+k)/2.5;if(t>1)continue;x.beginPath();x.arc(bx0+t*bw,by+bh*0.8-cu*bh*1.6,3*dpr(),0,7);x.fill();x.beginPath();x.arc(bx1+t*bw,by-sig(cu)*bh*0.9,3*dpr(),0,7);x.fill()}
 label(o,T('xsw'),bx0+6,by-bh+12*dpr(),C,'left',0.85);label(o,T('ysig'),bx1+6,by-bh+12*dpr(),Y,'left',0.85);
 label(o,sps.toPrecision(2)+' '+T('sps'),fx+fw,fy+fh+H*0.05,TXT,'right',0.9)
},true);

/* 2. block diagram */
function buildBlk(){
 const s=document.getElementById('blk');if(!s)return;
 const B=(x,y,w,h,k,col='#e8eaed')=>{const t=T(k),p=t.split(' + ');return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#2a2e34" stroke="${col}" stroke-width="1.5"/>`+(p.length>1?`<text x="${x+w/2}" y="${y+h/2-8}" fill="#e8eaed" font-size="12.5" text-anchor="middle" dominant-baseline="middle">${p[0]} +</text><text x="${x+w/2}" y="${y+h/2+9}" fill="#e8eaed" font-size="12.5" text-anchor="middle" dominant-baseline="middle">${p[1]}</text>`:`<text x="${x+w/2}" y="${y+h/2}" fill="#e8eaed" font-size="${t.length>14?12.5:14}" text-anchor="middle" dominant-baseline="middle">${t}</text>`)};
 s.innerHTML=`<style>.fl{stroke-dasharray:7 6;animation:fl 1s linear infinite}@keyframes fl{to{stroke-dashoffset:-13}}text{font-family:${document.documentElement.dir==='rtl'?'Vazirmatn,':''}"IBM Plex Sans",sans-serif;font-weight:600}</style>
 <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
 <path class="fl" d="M4 75H28" stroke="${Y}" stroke-width="3" fill="none" marker-end="url(#ah)"/>
 <text x="4" y="122" fill="${Y}" font-size="12">${T('blk_in')}</text>
 ${B(30,50,78,50,'blk_probe',Y)}${B(132,50,128,50,'blk_amp',Y)}${B(284,50,72,50,'blk_adc',Y)}${B(380,50,150,50,'blk_mem',Y)}
 <path class="fl" d="M108 75H130M260 75H282M356 75H378" stroke="${Y}" stroke-width="3" fill="none" marker-end="url(#ah)"/>
 <path class="fl" d="M196 100V156" stroke="${Y}" stroke-width="3" fill="none" marker-end="url(#ah)"/>
 ${B(132,158,128,50,'blk_trig',O)}
 <path class="fl" d="M260 183H455V102" stroke="${O}" stroke-width="3" fill="none" marker-end="url(#ah)"/>
 ${B(132,270,128,50,'blk_tb',C)}
 <path class="fl" d="M260 295H320V102" stroke="${C}" stroke-width="3" fill="none" marker-end="url(#ah)"/>
 <text x="314" y="232" fill="${C}" font-size="12" text-anchor="end">${T('blk_clk')}</text>
 <rect x="380" y="232" width="150" height="100" rx="8" fill="#2a2e34" stroke="#e8eaed" stroke-width="1.5"/>
 <text x="455" y="250" fill="#e8eaed" font-size="14" text-anchor="middle" dominant-baseline="middle">${T('blk_disp')}</text>
 <rect x="398" y="264" width="114" height="56" rx="3" fill="${BG}"/>
 <path d="M402 292${Array.from({length:22},(_,i)=>`L${402+i*5} ${292-16*Math.sin(i/21*4*Math.PI)}`).join('')}" stroke="#8dff9e" stroke-width="2" fill="none"/>
 <path class="fl" d="M500 102V230" stroke="${Y}" stroke-width="3" fill="none" marker-end="url(#ah)"/>`}

/* 3. coupling figure */
let vc='DC';
document.getElementById('vseg')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;vc=b.dataset.vc;for(const z of b.parentNode.children)z.setAttribute('aria-pressed',String(z===b));vfig.draw(vfig,0)});
const vfig=fig('vfig',o=>{
 const {x,W,H}=o;if(!W)return;x.fillStyle=BG;x.fillRect(0,0,W,H);
 const d=Math.min(W*0.94/10,H*0.84/8),x0=(W-10*d)/2,y0=H*0.03,cy=y0+4*d;grid(o,x0,y0,d,10,8);
 const vd=vc==='AC'?0.02:0.5,pos=vc==='DC'?-2:0;
 x.strokeStyle=Y;x.shadowColor=Y;x.shadowBlur=4;x.lineWidth=1.8*dpr();x.beginPath();
 for(let i=0;i<=400;i++){const t=i/400*0.02,v=vc==='GND'?0:(vc==='AC'?0:2)+0.05*Math.sin(2*Math.PI*100*t)+0.004*Math.sin(2*Math.PI*1300*t),yy=cy-(v/vd+pos)*d;i?x.lineTo(x0+i/400*10*d,yy):x.moveTo(x0,yy)}
 x.stroke();x.shadowBlur=0;
 const gy=cy-pos*d;x.fillStyle=Y;x.beginPath();x.moveTo(x0,gy-6);x.lineTo(x0+9,gy);x.lineTo(x0,gy+6);x.fill();
 label(o,T('v_ref'),x0+14,gy+12*dpr(),Y,'left',0.85);
 label(o,`CH1 ${vc==='AC'?'20 mV':'500 mV'}/div ${vc}    2 ms/div`,x0,y0+8*d+(H-y0-8*d)/2,TXT,'left',0.95)});

/* 4. time/div figure */
const HT=[1e-5,2e-5,5e-5,1e-4,2e-4,5e-4,1e-3,2e-3,5e-3];
const hfig=fig('hfig',o=>{
 const {x,W,H}=o;if(!W)return;x.fillStyle=BG;x.fillRect(0,0,W,H);
 const td=HT[+document.getElementById('hfs').value],n=100,tw=10*td,fs=n/tw;
 document.getElementById('hfv').textContent=si(td,'s')+'/div';
 const d=Math.min(W*0.94/10,H*0.84/8),x0=(W-10*d)/2,y0=H*0.03,cy=y0+4*d;grid(o,x0,y0,d,10,8);
 x.save();x.beginPath();x.rect(x0,y0,10*d,8*d);x.clip();
 x.strokeStyle='rgba(245,196,0,0.25)';x.lineWidth=1;x.beginPath();
 for(let i=0;i<=1500;i++){const t=i/1500*tw,yy=cy-3*d*Math.sin(2*Math.PI*1000*t+0.3);i?x.lineTo(x0+i/1500*10*d,yy):x.moveTo(x0,yy)}x.stroke();
 x.strokeStyle=Y;x.lineWidth=1.8*dpr();x.beginPath();const P=[];
 for(let k=0;k<n;k++){const t=k/fs,yy=cy-3*d*Math.sin(2*Math.PI*1000*t+0.3),xx=x0+k/(n-1)*10*d;P.push([xx,yy]);k?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
 if(td>=2e-4){x.fillStyle='#fff';for(const[a,b]of P){x.beginPath();x.arc(a,b,2.2*dpr(),0,7);x.fill()}}x.restore();
 label(o,`${si(td,'s')}/div · ${T('h_win')} ${si(tw,'s')} · fs = ${si(fs,'Sa/s')} · ${(fs/1000).toPrecision(3)} ${T('h_spp')}`,x0,y0+8*d+(H-y0-8*d)/2,TXT,'left',0.9)});
document.getElementById('hfs')?.addEventListener('input',()=>hfig.draw(hfig,0));

/* 5. trigger */
let trOn=true,trT=0,trNext=0;const caps=[];
const tsig=t=>Math.sin(2*Math.PI*t)+0.35*Math.sin(4*Math.PI*t+0.8);
const tbtn=(on)=>{trOn=on;document.getElementById('trgOn').setAttribute('aria-pressed',String(on));document.getElementById('trgOff').setAttribute('aria-pressed',String(!on));caps.length=0};
document.getElementById('trgOn').onclick=()=>tbtn(true);document.getElementById('trgOff').onclick=()=>tbtn(false);
document.getElementById('trgL').oninput=()=>{caps.length=0};
let trStat='lock';
fig('trg',(o,dt)=>{
 const {x,W,H}=o;if(!W)return;trT+=dt*0.45;const L=+document.getElementById('trgL').value,CL=1.5;
 const findX=t0=>{let p=tsig(t0);for(let k=1;k<=400;k++){const t=t0+k*0.005,v=tsig(t);if(p<L&&v>=L)return t;p=v}return null};
 if(trT>=trNext){trNext=trT+0.28;let st;
  if(trOn){const c=findX(trT);if(c!==null){st=c-0.3;trStat='lock'}else{st=trT+Math.random();trStat='nocross'}}
  else{st=trT+Math.random()*1.7;trStat='nolock'}
  caps.push(st);if(caps.length>9)caps.shift()}
 x.fillStyle='#1d2024';x.fillRect(0,0,W,H);
 const tx0=W*0.03,tw=W*0.94,th=H*0.3,ty=H*0.04,span=4,mid=ty+th/2,sc=th/2/1.5;
 x.fillStyle=BG;x.fillRect(tx0,ty,tw,th);
 const t0=trT-span+1.5;
 const last=caps[caps.length-1];
 if(last!==undefined){const a=tx0+(last-t0)/span*tw,b=a+CL/span*tw;x.fillStyle='rgba(255,122,69,0.16)';x.fillRect(Math.max(a,tx0),ty,Math.max(0,Math.min(b,tx0+tw)-Math.max(a,tx0)),th)}
 x.strokeStyle=Y;x.lineWidth=1.8*dpr();x.beginPath();
 for(let i=0;i<=400;i++){const t=t0+i/400*span,yy=mid-tsig(t)*sc;i?x.lineTo(tx0+i/400*tw,yy):x.moveTo(tx0,yy)}x.stroke();
 x.setLineDash([6,5]);x.strokeStyle=O;x.lineWidth=1.3*dpr();x.beginPath();x.moveTo(tx0,mid-L*sc);x.lineTo(tx0+tw,mid-L*sc);x.stroke();x.setLineDash([]);
 if(trOn){x.fillStyle=O;let p=tsig(t0);for(let i=1;i<=800;i++){const t=t0+i/800*span,v=tsig(t);if(p<L&&v>=L){x.beginPath();x.arc(tx0+i/800*tw,mid-L*sc,4*dpr(),0,7);x.fill()}p=v}}
 label(o,T('tr_in'),tx0+8,ty+12*dpr(),TXT,'left',0.85);
 const sy=H*0.4,sh=H*0.5,sx0=tx0,sw=tw,smid=sy+sh/2,ssc=sh/2/1.6;
 x.fillStyle=BG;x.fillRect(sx0,sy,sw,sh);const d=sw/10;grid(o,sx0,sy,d,10,Math.round(sh/d));
 x.save();x.beginPath();x.rect(sx0,sy,sw,sh);x.clip();
 caps.forEach((s,j)=>{const age=caps.length-1-j;x.globalAlpha=age?0.55-age*0.05:1;x.strokeStyle=age?'#c9a62a':Y;x.lineWidth=(age?1.2:2)*dpr();x.beginPath();
  for(let i=0;i<=300;i++){const t=s+i/300*CL,yy=smid-tsig(t)*ssc;i?x.lineTo(sx0+i/300*sw,yy):x.moveTo(sx0,yy)}x.stroke()});
 x.globalAlpha=1;x.restore();
 if(trOn){x.setLineDash([6,5]);x.strokeStyle=O;x.beginPath();x.moveTo(sx0,smid-L*ssc);x.lineTo(sx0+sw,smid-L*ssc);x.moveTo(sx0+0.3/CL*sw,sy);x.lineTo(sx0+0.3/CL*sw,sy+sh);x.stroke();x.setLineDash([])}
 label(o,T('tr_ov'),sx0+8,sy+12*dpr(),TXT,'left',0.85);
 label(o,T(trStat),sx0,sy+sh+(H-sy-sh)/2,trStat==='lock'?'#57d977':O,'left',0.95,600)
},true);

/* 6. reading exercise */
let EX;
function newEx(){const R=a=>a[Math.floor(Math.random()*a.length)];
 EX={wf:R(['sine','tri','square']),vd:R([0.05,0.1,0.2,0.5,1,2,5]),td:R([1e-5,2e-5,5e-5,1e-4,2e-4,5e-4,1e-3,2e-3]),pd:R([2,3,4,5,6]),per:R([2,2.5,4,5]),ph:Math.random(),off:R([-1,0,0,0,1])*0.5};
 EX.vpp=EX.pd*EX.vd;EX.f=1/(EX.per*EX.td);
 document.getElementById('exV').value='';document.getElementById('exF').value='';document.getElementById('exR').textContent='';ex.draw(ex,0)}
const ex=fig('ex',o=>{
 const {x,W,H}=o;if(!W||!EX)return;x.fillStyle=BG;x.fillRect(0,0,W,H);
 const d=Math.min(W*0.94/10,H*0.86/8),x0=(W-10*d)/2,y0=H*0.025,cy=y0+4*d;grid(o,x0,y0,d,10,8);
 const sh=u=>{const f=u-Math.floor(u);return EX.wf==='sine'?Math.sin(2*Math.PI*u):EX.wf==='tri'?1-4*Math.abs(f-0.5):(f<0.5?1:-1)};
 x.strokeStyle=Y;x.shadowColor=Y;x.shadowBlur=4;x.lineWidth=1.8*dpr();x.beginPath();
 for(let i=0;i<=1000;i++){const u=i/1000*10/EX.per+EX.ph,yy=cy-(EX.pd/2*sh(u)+EX.off)*d;i?x.lineTo(x0+i/1000*10*d,yy):x.moveTo(x0,yy)}x.stroke();x.shadowBlur=0;
 x.fillStyle=Y;x.beginPath();x.moveTo(x0,cy-6);x.lineTo(x0+9,cy);x.lineTo(x0,cy+6);x.fill();
 label(o,`CH1 ${si(EX.vd,'V')}/div  DC    H ${si(EX.td,'s')}/div`,x0,y0+8*d+(H-y0-8*d)/2,Y,'left',1,600)});
const num=id=>parseFloat(document.getElementById(id).value.replace(/[٫,]/g,'.').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
const ansTxt=()=>`${T('ans')}: Vpp = ${si(EX.vpp,'V')} (${EX.pd} div × ${si(EX.vd,'V')}),  f = ${si(EX.f,'Hz')} (T = ${EX.per} div × ${si(EX.td,'s')})`;
document.getElementById('exC').onclick=()=>{const v=num('exV'),f=num('exF'),r=document.getElementById('exR');
 if(!isFinite(v)||!isFinite(f)){r.textContent=T('need');return}
 const okk=Math.abs(v/EX.vpp-1)<=0.05&&Math.abs(f/EX.f-1)<=0.05;r.style.color=okk?'#57d977':'#ff9a6b';r.textContent=okk?T('ok'):T('bad')};
document.getElementById('exN').onclick=newEx;
document.getElementById('exS').onclick=()=>{const r=document.getElementById('exR');r.style.color='#fff';r.textContent=ansTxt()};

/* 7. Lissajous */
let ljT=0;
const lj=fig('lj',(o,dt)=>{
 const {x,W,H}=o;if(!W)return;ljT+=dt*0.25;
 const [fy,fx]=document.getElementById('ljR').value.split(',').map(Number),ph=+document.getElementById('ljP').value*Math.PI/180;
 document.getElementById('ljPv').textContent=Math.round(ph*180/Math.PI)+'°';
 x.fillStyle=BG;x.fillRect(0,0,W,H);const d=Math.min(W,H)*0.94/8,x0=(W-8*d)/2,y0=(H-8*d)/2,cx=x0+4*d,cy=y0+4*d,A=3*d;
 grid(o,x0,y0,d,8,8);
 const P=t=>[cx+A*Math.sin(2*Math.PI*fx*t),cy-A*Math.sin(2*Math.PI*fy*t+ph)];
 x.strokeStyle='#b8f060';x.shadowColor='#b8f060';x.shadowBlur=5;x.lineWidth=1.8*dpr();x.beginPath();
 for(let i=0;i<=1200;i++){const p=P(i/1200);i?x.lineTo(...p):x.moveTo(...p)}x.stroke();x.shadowBlur=0;
 const p=P(ljT%1);x.fillStyle='#fff';x.beginPath();x.arc(p[0],p[1],5*dpr(),0,7);x.fill();
 const out=document.getElementById('ljO');
 if(fx===1&&fy===1){const a=A*Math.abs(Math.sin(ph));
  x.strokeStyle=O;x.lineWidth=1.5*dpr();x.setLineDash([5,4]);x.beginPath();x.moveTo(cx-A*1.15,cy-A);x.lineTo(cx+A*1.15,cy-A);x.moveTo(cx-A*0.4,cy-a);x.lineTo(cx+A*0.4,cy-a);x.stroke();x.setLineDash([]);
  x.beginPath();x.moveTo(x0+0.4*d,cy);x.lineTo(x0+0.4*d,cy-A);x.moveTo(x0+0.9*d,cy);x.lineTo(x0+0.9*d,cy-a);x.stroke();
  label(o,'b',x0+0.4*d,cy-A-12*dpr(),O,'center',1,700);label(o,'a',x0+0.9*d,cy-a-12*dpr(),O,'center',1,700);
  const ad=a/d,bd=3,r=ad/bd;out.innerHTML=`<div>a<b>${ad.toFixed(2)} div</b></div><div>b<b>${bd.toFixed(2)} div</b></div><div>${T('lj_sin')}<b>${r.toFixed(3)}</b></div><div>${T('lj_phi')}<b>${(Math.asin(Math.min(1,r))*180/Math.PI).toFixed(1)}° / ${(180-Math.asin(Math.min(1,r))*180/Math.PI).toFixed(1)}°</b></div>`}
 else out.innerHTML=`<div>${T('lj_r')}<b>${fy} : ${fx}</b></div><div>${T('lj_th')}<b>${fy}</b></div><div>${T('lj_tv')}<b>${fx}</b></div>`
},true);

/* 8. probe compensation */
const pc=fig('pc',o=>{
 const {x,W,H}=o;if(!W)return;const k=+document.getElementById('pcK').value;
 x.fillStyle=BG;x.fillRect(0,0,W,H);const d=Math.min(W*0.94/10,H*0.92/8),x0=(W-10*d)/2,y0=(H-8*d)/2,cy=y0+4*d;grid(o,x0,y0,d,10,8);
 const per=4,tau=0.07*per,V=2.4;
 const val=t=>{const u=((t%per)+per)%per,hi=u<per/2,tt=hi?u:u-per/2,tg=hi?V:-V;return tg+(tg*(2*k-1)-tg)*Math.exp(-tt/tau)};
 x.save();x.beginPath();x.rect(x0,y0,10*d,8*d);x.clip();
 x.strokeStyle='rgba(255,255,255,0.3)';x.setLineDash([5,5]);x.lineWidth=1;x.beginPath();
 for(let i=0;i<=1000;i++){const t=i/1000*10-0.6,u=((t%per)+per)%per,yy=cy-(u<per/2?V:-V)*d;i?x.lineTo(x0+i/1000*10*d,yy):x.moveTo(x0,yy)}x.stroke();x.setLineDash([]);
 x.strokeStyle=Y;x.shadowColor=Y;x.shadowBlur=4;x.lineWidth=2*dpr();x.beginPath();
 for(let i=0;i<=1000;i++){const t=i/1000*10-0.6,yy=cy-val(t)*d;i?x.lineTo(x0+i/1000*10*d,yy):x.moveTo(x0,yy)}x.stroke();x.restore();
 label(o,'CH1 ×10   1 kHz cal   250 µs/div',x0+8,y0+14*dpr(),TXT,'left',0.85);
 const s=document.getElementById('pcS');const st=k<0.95?'pc_u':k>1.05?'pc_o':'pc_ok';s.textContent=T(st);s.style.color=st==='pc_ok'?'#57d977':'#ffb38a'});
document.getElementById('pcK').oninput=()=>pc.draw(pc,0);

/* 9. bandwidth */
const bw=fig('bw',o=>{
 const {x,W,H}=o;if(!W)return;const B=10**+document.getElementById('bwB').value*1e6,f=10**+document.getElementById('bwF').value*1e6;
 document.getElementById('bwBv').textContent=si(B,'Hz');document.getElementById('bwFv').textContent=si(f,'Hz');
 x.fillStyle=BG;x.fillRect(0,0,W,H);const d=Math.min(W*0.94/10,H*0.92/8),x0=(W-10*d)/2,y0=(H-8*d)/2,cy=y0+4*d;grid(o,x0,y0,d,10,8);
 const tau=1/(2*Math.PI*B),Th=0.5/f,e=Math.exp(-Th/tau),M=(1-e)/(1+e),A=3*d;
 const val=t=>{const u=((t%(2*Th))+2*Th)%(2*Th),hi=u<Th,tt=hi?u:u-Th,tg=hi?1:-1;return tg+(-tg*M-tg)*Math.exp(-tt/tau)};
 const span=2.5/f;x.save();x.beginPath();x.rect(x0,y0,10*d,8*d);x.clip();
 x.strokeStyle='rgba(255,255,255,0.35)';x.setLineDash([5,5]);x.lineWidth=1;x.beginPath();
 for(let i=0;i<=1000;i++){const t=i/1000*span,u=(t%(2*Th)),yy=cy-(u<Th?1:-1)*A;i?x.lineTo(x0+i/1000*10*d,yy):x.moveTo(x0,yy)}x.stroke();x.setLineDash([]);
 x.strokeStyle=Y;x.shadowColor=Y;x.shadowBlur=4;x.lineWidth=2*dpr();x.beginPath();
 for(let i=0;i<=1000;i++){const t=i/1000*span,yy=cy-val(t)*A;i?x.lineTo(x0+i/1000*10*d,yy):x.moveTo(x0,yy)}x.stroke();x.restore();
 label(o,`${si(span/10,'s')}/div`,x0+8,y0+14*dpr(),TXT,'left',0.85);
 const r=B/f,v=r>=5?'bw_good':r>=3?'bw_marg':'bw_bad';
 document.getElementById('bwO').innerHTML=`<div>${T('bw_tr')}<b>${si(0.35/B,'s')}</b></div><div>${T('bw_amp')}<b>${(M*100).toFixed(0)} %</b></div><div>${T('bw_sine')}<b>${(100/Math.hypot(1,f/B)).toFixed(0)} %</b></div><div>${T('bw_ratio')}<b>${r.toFixed(1)}</b></div><div style="grid-column:1/-1;color:${v==='bw_good'?'#57d977':v==='bw_marg'?'#f5c400':'#ff9a6b'}">${T(v)}</div>`});
for(const id of ['bwB','bwF'])document.getElementById(id).oninput=()=>bw.draw(bw,0);

/* 10. aliasing */
const al=fig('al',o=>{
 const {x,W,H}=o;if(!W)return;const f=+document.getElementById('alF').value*1e3,fs=+document.getElementById('alS').value*1e3;
 document.getElementById('alFv').textContent=si(f,'Hz');document.getElementById('alSv').textContent=si(fs,'Sa/s');
 x.fillStyle=BG;x.fillRect(0,0,W,H);const d=Math.min(W*0.94/10,H*0.92/8),x0=(W-10*d)/2,y0=(H-8*d)/2,cy=y0+4*d;grid(o,x0,y0,d,10,8);
 const tw=1e-3,A=3*d,s=t=>Math.sin(2*Math.PI*f*t+0.4),X=t=>x0+t/tw*10*d;
 x.save();x.beginPath();x.rect(x0-6,y0,10*d+12,8*d);x.clip();
 x.strokeStyle='rgba(255,255,255,0.28)';x.lineWidth=1;x.beginPath();for(let i=0;i<=2000;i++){const t=i/2000*tw;i?x.lineTo(X(t),cy-s(t)*A):x.moveTo(X(t),cy-s(t)*A)}x.stroke();
 const n=Math.floor(tw*fs)+1;x.strokeStyle=Y;x.lineWidth=2*dpr();x.beginPath();for(let k=0;k<n;k++){const t=k/fs;k?x.lineTo(X(t),cy-s(t)*A):x.moveTo(X(t),cy-s(t)*A)}x.stroke();
 x.fillStyle='#fff';if(n<=220)for(let k=0;k<n;k++){const t=k/fs;x.beginPath();x.arc(X(t),cy-s(t)*A,3*dpr(),0,7);x.fill()}x.restore();
 label(o,'100 µs/div',x0+8,y0+14*dpr(),TXT,'left',0.85);
 const fa=Math.abs(f-Math.round(f/fs)*fs),sp=fs/f,v=fs<2*f?'al_bad':sp<5?'al_warn':'al_ok';
 document.getElementById('alO').innerHTML=`<div>${T('al_spp')}<b>${sp.toFixed(2)}</b></div><div>${T('al_nyq')}<b>${si(fs/2,'Hz')}</b></div><div>${T('al_app')}<b>${si(fs<2*f?fa:f,'Hz')}</b></div><div style="grid-column:1/-1;color:${v==='al_ok'?'#57d977':v==='al_warn'?'#f5c400':'#ff9a6b'}">${T(v)}</div>`});
for(const id of ['alF','alS'])document.getElementById(id).oninput=()=>al.draw(al,0);
for(const id of ['ljR','ljP'])document.getElementById(id).oninput=()=>lj.draw(lj,0);

/* aerospace thumbnails */
{let p='',q='';for(let i=0;i<=200;i++){const t=i/200;let v=0;for(let k=1;k<14;k++)v+=k**-0.83*Math.sin(2*Math.PI*k*3.1*t+k*k*0.7);p+=(i?'L':'M')+i+' '+(30-v*7).toFixed(1);
 const tt=(t*2)%1;q+=(i?'L':'M')+i+' '+(30-24*Math.exp(-tt*7)*Math.sin(2*Math.PI*18*tt)).toFixed(1)}
 document.getElementById('hwp')?.setAttribute('d',p);document.getElementById('rgp')?.setAttribute('d',q)}

/* quiz */
const ans={};
function renderQuiz(){const q=(I18N[LANG()]?.q)||I18N.en.q,box=document.getElementById('qz');
 const B=window.bidi||(t=>t);box.innerHTML=q.map((it,i)=>`<div class="q"><p>${i+1}. ${B(it[0])}</p><div class="opts">${it[1].map((_,j)=>j).sort((a,b)=>((a*7+i*3)%4)-((b*7+i*3)%4)).map(j=>`<button data-q="${i}" data-o="${j}" ${/^[-−\d]/.test(it[1][j])?'dir="ltr" ':''}class="${ans[i]!==undefined?(j===it[2]?'ok':(j===ans[i]?'no':'')):''}">${it[1][j]}</button>`).join('')}</div>${ans[i]!==undefined?`<p class="ex">${B(it[3])}</p>`:''}</div>`).join('');
 const n=Object.keys(ans).length,s=Object.entries(ans).filter(([i,o])=>o===q[i][2]).length;
 document.getElementById('qs').textContent=n?`${T('score')}: ${s} / ${q.length}`:''}
document.getElementById('qz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.q;if(ans[i]!==undefined)return;ans[i]=+b.dataset.o;renderQuiz()});
document.getElementById('qr').onclick=()=>{for(const k in ans)delete ans[k];renderQuiz()};

/* try buttons */
document.addEventListener('click',e=>{const b=e.target.closest('[data-preset]');if(!b)return;window.SCOPE.preset(b.dataset.preset);document.getElementById('sim').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});

/* animation loop */
let lt=performance.now();
function tick(ts){const dt=Math.min((ts-lt)/1000,0.1);lt=ts;for(const o of figs)if(o.anim&&o.vis&&o.W)o.draw(o,dt);requestAnimationFrame(tick)}
requestAnimationFrame(tick);
function redrawAll(){buildBlk();renderQuiz();for(const o of figs)o.draw(o,0)}
document.addEventListener('langchange',redrawAll);
buildBlk();newEx();renderQuiz();
}
