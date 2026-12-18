(function(){
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),ov=document.getElementById('ov'),bs=document.getElementById('bs'),bt=document.getElementById('bt');
let W=0,H=0,S=1,GY=0,CY=0,G=0,state='menu',best=0;
try{best=+localStorage.getItem('ninjarush_best')||0}catch(e){}
const rnd=(a,b)=>a+Math.random()*(b-a);
let P,g,obs,coins,stars,parts,texts,t,dist,score,coinN,ammo,kills,lives,inv,hitSlow,shake,flash,msg,msgT,spawnGap,spawnN,sSide,lastLvl,last=0;

const BN=['Oni Scout','Oni Brute','Oni Warlord','Oni Shaman','Oni King','Gale Imp','Thunder Hawk','Storm Spirit','Tempest Lord','Sky Emperor','Frost Sprite','Ice Golem','Blizzard Witch','Glacier Titan','Winter Queen','Pebble Ogre','Rock Crusher','Quake Giant','Magma Beast','Mountain King','Toxic Slime','Viper Mage','Plague Doctor','Spore Queen','Hydra Venom','Ember Fiend','Fire Drake','Blaze Demon','Lava Lord','Phoenix Tyrant','Night Wisp','Shade Stalker','Phantom Blade','Dark Reaper','Shadow Sovereign','Orbit Droid','Pulse Warden','Gravity Monk','Singularity','Black Hole Lord','Bolt Bot','Steel Guard','Cyber Samurai','Mecha Dragon','Omega Mech','Void Larva','Rift Walker','Chaos Dragon','Eclipse God','Final Dragon Emperor'];
const HU=[0,175,195,28,115,18,275,255,210,330],EC=['#ffe14d','#eafcff','#7df9ff','#ffb347','#d6ff4d','#fff06a','#ff4fd8','#c7a6ff','#ff3d3d','#ffd23d'];
let selR=1;
function mkBoss(r){const i=(r-1)%50,T=Math.floor(i/5),k=i%5,sig=[0,1,2,3,4,5,6,7,1,4][T];let a=[sig];if(sig===7)a.unshift(0);if(k>=1)a.push((sig+3)%7);if(k>=3)a.push((sig+5)%7);if(k===4)a.push((sig+1)%7);if(T===9&&k>=3)a.push(7);a=[...new Set(a)];
 const bm=[0,1,0,3,2,4,5,1,3,4][T],hp=5+Math.floor(Math.min(r,70)*.26);
 return{x:W+140*S,y:H/2,hp,mx:hp,t:0,fire:1.6,life:24+Math.floor(Math.min(r,70)/5),rg:0,fl:0,nm:BN[i],r,T,k,i,mv:k<3?bm:(bm+k+T)%6,atk:a,vl:[0,T%2,1,1+(T+1)%2,2][k],sz:.9+k*.06,iv:Math.max(.6,1.9-i*.025),sp:1+i*.008,ai:0,lf:-9,al:1,sh:0,nt:3,ft:0,ty:0,js:0};}
function bfire(b,kind){const ox=b.x-40*S,oy=b.y,sp=b.sp,sf=g===1?GY:CY,hc='hsl('+(HU[b.T]+b.k*8)+',95%,60%)',mid=(CY+GY)/2;
 if(kind===0){const v=520*S*sp,T=Math.max(.3,(ox-P.x)/v);fb.push({x:ox,y:oy,vx:-v,vy:(P.y-g*28*S-oy)/T});}
 else if(kind===1)fb.push({x:ox,y:oy,vx:-420*S*sp,vy:0,bl:1,ty:sf-g*(Math.random()<.5?14:50)*S});
 else if(kind===2){const n=b.k>=3?5:3,v=460*S*sp,T=Math.max(.3,(ox-P.x)/v);for(let j=0;j<n;j++)fb.push({x:ox,y:oy,vx:-v,vy:(P.y-g*28*S-oy)/T+(j-(n-1)/2)*170*S,c:hc});}
 else if(kind===3){const n=3+(b.k>>1);for(let j=0;j<n;j++)fb.push({x:rnd(P.x+170*S,W-80*S),y:g===1?CY+12*S:GY-12*S,vx:0,vy:0,vx1:-70*S,vy1:g*560*S*sp,dl:j*.28,fall:1,ly:sf-g*14*S,c:'#ff9a3c'});}
 else if(kind===4)fb.push({x:ox,y:oy,vx:-250*S*sp,vy:0,home:2.4,c:'#b86bff'});
 else if(kind===5)fb.push({x:ox,y:oy,vx:-330*S*sp,vy:(Math.random()<.5?1:-1)*380*S,bn:1,c:'#ffd23d'});
 else if(kind===6){for(let j=0;j<3;j++)fb.push({x:ox+j*40*S,y:mid,y0:mid,vx:-380*S*sp,vy:0,sw:1,ph:j*2.1,amp:(GY-CY)*.3,c:'#7df9ff'});}
 else{if(b.t-b.lf<7)return bfire(b,0);b.lf=b.t;g=-g;P.fl++;P.vy=g*320*S;P.ground=false;P.jumps=1;flash=.3;fb=[];setMsg('GRAVITY FLIP!');beep(330,.25,'sine',.07);beep(660,.25,'sine',.05);}}
function fupd(f,dt){if(f.dl>0){f.dl-=dt;if(f.dl<=0){f.vx=f.vx1;f.vy=f.vy1;}return;}
 if(f.fall&&((f.vy>0&&f.y>=f.ly)||(f.vy<0&&f.y<=f.ly))){f.fall=0;f.y=f.ly;f.vy=0;f.vx=-330*S;burst(f.x,f.y,'#ff9a3c',6,160);}
 if(f.home>0){f.home-=dt;f.vy+=((P.y-g*28*S)-f.y)*4*dt;f.vy=Math.max(-300*S,Math.min(300*S,f.vy));}
 if(f.bn){if(f.y<CY+18*S){f.y=CY+18*S;f.vy=Math.abs(f.vy);}if(f.y>GY-18*S){f.y=GY-18*S;f.vy=-Math.abs(f.vy);}}
 if(f.sw){f.st=(f.st||0)+dt;f.y=f.y0+Math.sin(f.st*4.5+f.ph)*f.amp;}}
function bossUpdate(dt){const b=boss;b.t+=dt;b.life-=dt;b.fl-=dt;
 const mid=(GY+CY)/2,amp=(GY-CY)*.4,lo=CY+(50*b.sz+36)*S,hi=GY-62*S*b.sz,bx=W-95*S-(b.mv===4?55*S+Math.sin(b.t*.9)*55*S:0);b.x+=(bx-b.x)*Math.min(1,dt*2);
 if(b.mv===0)b.y=mid+Math.sin(b.t*1.1)*amp;
 else if(b.mv===1)b.y+=(((Math.floor(b.t/2.2)%2)?hi:lo)-b.y)*Math.min(1,dt*4);
 else if(b.mv===2)b.y+=(Math.max(lo,Math.min(hi,P.y))-b.y)*Math.min(1,dt*1.4);
 else if(b.mv===3)b.y=mid+Math.sin(b.t*.5)*amp*.25;
 else if(b.mv===4)b.y=mid+Math.sin(b.t*1.8)*amp*.85;
 else{if(b.t>b.nt){b.nt=b.t+3.4;b.ty=rnd(lo,hi);b.ft=.5;b.js=0;}if(b.ft>0){b.ft-=dt;b.al=Math.min(1,Math.abs(b.ft-.25)/.25);if(!b.js&&b.ft<.25){b.y=b.ty;b.js=1;}}else b.al=1;}
 b.y=Math.max(lo,Math.min(hi,b.y));b.sh=b.vl===1?(b.t%4.2)<2.2:b.vl===2?(b.t%3.4)<2.4:0;
 b.rg+=dt;if(b.rg>2){b.rg=0;if(ammo<5)ammo++;}
 b.fire-=dt;if(b.fire<=0&&b.x<W-40*S&&b.al>.6){b.fire=b.iv*(.85+Math.random()*.3);bfire(b,b.atk[b.ai++%b.atk.length]);}
 if(b.life<=0){boss=null;fb=[];spawnGap=W*.8;setMsg('BOSS RETREATS');P.bn=Math.floor(dist/(30*S))+(P.rush?20:80);}}
function drawBoss(){const b=boss,R=50*S*b.sz,T=b.T,h=HU[T]+b.k*8,gl='hsl('+h+',95%,60%)',ec=b.fire<.35?'#ffffff':EC[T];
 ctx.save();ctx.globalAlpha=b.al;ctx.translate(b.x,b.y);ctx.shadowColor=gl;ctx.shadowBlur=26;ctx.fillStyle=b.fl>0?'#fff':'hsl('+h+',55%,26%)';ctx.strokeStyle=gl;ctx.lineWidth=3*S;ctx.beginPath();
 if(T===2){ctx.moveTo(0,-R*1.15);ctx.lineTo(R*1.05,0);ctx.lineTo(0,R*1.15);ctx.lineTo(-R*1.05,0);ctx.closePath();}
 else if(T===3)ctx.roundRect(-R,-R,2*R,2*R,R*.25);
 else if(T===4)ctx.ellipse(0,0,R*1.2,R*.85,0,0,6.3);
 else if(T===5){for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?R*.75:R*1.2;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();}
 else if(T===6){ctx.arc(0,-R*.1,R,Math.PI,0);ctx.lineTo(R,R);for(let i=1;i<=4;i++)ctx.lineTo(R-i*R*.5,R+(i%2?-R*.28:0));ctx.closePath();}
 else if(T===7){for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;ctx.lineTo(Math.cos(a)*R*1.1,Math.sin(a)*R*1.1);}ctx.closePath();}
 else if(T===8)ctx.roundRect(-R*1.05,-R*.85,R*2.1,R*1.7,6*S);
 else ctx.arc(0,0,R,0,6.3);
 ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle=gl;
 const tri=(x,y,w,hh)=>{ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x,y-hh);ctx.lineTo(x+w,y);ctx.fill();};
 if(T===0){tri(-R*.6,-R*.75,R*.22,R*.55);tri(R*.6,-R*.75,R*.22,R*.55);}
 if(T===1){for(let i=-1;i<=1;i++)tri(i*R*.45,-R*.92,R*.16,R*.45);}
 if(T===2){tri(-R*1.05,R*.2,R*.15,R*.5);tri(R*1.05,R*.2,R*.15,R*.5);}
 if(T===3){ctx.strokeStyle='#0008';ctx.lineWidth=2*S;ctx.beginPath();ctx.moveTo(-R*.7,-R);ctx.lineTo(-R*.4,-R*.4);ctx.lineTo(-R*.8,-R*.1);ctx.moveTo(R*.6,R);ctx.lineTo(R*.3,R*.5);ctx.lineTo(R*.7,R*.2);ctx.stroke();}
 if(T===4){for(let i=-2;i<=2;i++){ctx.fillRect(i*R*.38-3*S,R*.75,6*S,R*(.3+((i+3)%3)*.12));}}
 if(T===7||T===9){ctx.strokeStyle=gl;ctx.lineWidth=3*S;ctx.beginPath();if(T===7)ctx.arc(0,0,R*.62,0,6.3);else ctx.ellipse(0,0,R*1.45,R*.35,b.t,0,6.3);ctx.stroke();}
 if(T===8){ctx.fillRect(-2*S,-R*1.25,4*S,R*.4);ctx.beginPath();ctx.arc(0,-R*1.28,6*S,0,6.3);ctx.fill();for(const x of[-.85,.85])ctx.fillRect(x*R-3*S,-R*.6,6*S,6*S);}
 for(let i=0;i<b.k;i++)tri((i-(b.k-1)/2)*R*.42,-R*1.05,R*.14,R*.3);
 ctx.fillStyle=ec;ctx.shadowColor=ec;ctx.shadowBlur=10;
 if(T%2){for(const x of[-1,1]){ctx.beginPath();ctx.arc(x*R*.38,-R*.15,R*.16,0,6.3);ctx.fill();}}else{ctx.fillRect(-R*.6,-R*.25,R*.42,R*.17);ctx.fillRect(R*.18,-R*.25,R*.42,R*.17);}
 ctx.shadowBlur=0;const open=b.vl===2&&!b.sh;ctx.fillStyle=open?ec:'#150a28';ctx.fillRect(-R*.5,R*.3,R,open?R*.3:R*.15);
 if(b.sh){ctx.strokeStyle='rgba(125,249,255,.85)';ctx.lineWidth=4*S;if(b.vl===2)ctx.setLineDash([8*S,6*S]);ctx.beginPath();ctx.arc(0,0,R*1.4,0,6.3);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(125,249,255,.14)';ctx.fill();}
 ctx.restore();const by=Math.max(14,b.y-R-34*S);ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(b.x-50*S,by,100*S,8*S);ctx.fillStyle=gl;ctx.fillRect(b.x-50*S,by,100*S*Math.max(0,b.hp/b.mx),8*S);ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='bold '+Math.max(11,12*S)+'px system-ui';ctx.fillText(b.nm,b.x,by-5);}
function renderRd(){const e=document.getElementById('rd');if(!e)return;const u=Math.min(50,meta.ur||1);selR=Math.max(1,Math.min(selR,u));e.classList.remove('hidden');document.getElementById('rn').textContent='Round '+selR+' / 50'+(selR===u&&u<50?'  ·  newest':'');}
const CINE=3.8;let cine=0;
function say(text){if(muted)return;try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.pitch=.1;u.rate=.85;u.volume=1;speechSynthesis.cancel();speechSynthesis.speak(u);[0,90,180].forEach((ms,i)=>setTimeout(()=>beep(140-i*25,.12,'sawtooth',.04),ms));}catch(e){}}
function zap(x1,y1,x2,y2,w){const pts=[[x1,y1]];for(let i=1;i<7;i++)pts.push([x1+(x2-x1)*i/7+rnd(-18,18),y1+(y2-y1)*i/7+rnd(-10,10)]);pts.push([x2,y2]);
 for(const [c,lw] of [['rgba(80,190,255,.45)',w*3.5],['#eafcff',w]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();}}
function box(x,y,w,h,c,edge){ctx.fillStyle=c;ctx.strokeStyle=edge||'#dff8ff';ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x,y,w,h,2);ctx.fill();ctx.stroke();}
function glow(x,y,w,h,c){ctx.shadowColor=c;ctx.shadowBlur=18;ctx.fillStyle=c;ctx.fillRect(x,y,w,h);ctx.shadowBlur=0;}
function drawCine(){
 const e=CINE-cine,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,sk=SK[meta.eq];
 const cl=v=>Math.max(0,Math.min(1,v)),ease=p=>1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);
 const legs=cl((e-.5)/.5),arms=cl((e-1.2)/.5),chest=cl((e-1.8)/.45),head=cl((e-2.35)/.45),done=cl((e-2.9)/.25);
 const k=Math.min(H*.56/80,W*.9/90)*(.6+.4*cl(e/.4)),fx=W/2,fy=H*.76,SX=x=>fx+x*k,SY=y=>fy+y*k;
 ctx.save();ctx.globalAlpha=cl(e/.25)*cl(cine/.3);
 const bg=ctx.createRadialGradient(fx,SY(-38),10,fx,SY(-38),Math.max(W,H)*.7);bg.addColorStop(0,done?'#12698c':'#12335c');bg.addColorStop(1,'#01030a');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 if(!calm){ctx.strokeStyle='rgba(130,220,255,.18)';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<36;i++){const a=i*Math.PI/18,r=((e*1.6+i*.37)%1)*Math.max(W,H)*.5+90;ctx.moveTo(fx+Math.cos(a)*r,SY(-38)+Math.sin(a)*r);ctx.lineTo(fx+Math.cos(a)*(r+60),SY(-38)+Math.sin(a)*(r+60));}ctx.stroke();
  if(Math.random()<.35){const x=rnd(0,W);zap(x,0,x+rnd(-80,80),rnd(H*.3,H*.7),1.5);}}
 ctx.strokeStyle='#35e0c4';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(fx,SY(2),(18+i*9+Math.sin(e*8+i)*2)*k,(3+i*1.6)*k,0,0,6.3);ctx.stroke();}
 ctx.save();ctx.translate(fx,fy);ctx.scale(k,k);
 // purana ninja
 ctx.strokeStyle=sk.c;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-6,-52);for(let i=1;i<=7;i++)ctx.lineTo(-6-i*5,-52+Math.sin(e*14-i)*3+i);ctx.stroke();
 box(-10,-18,8,18,sk.b,'#4d6a99');box(2,-18,8,18,sk.b,'#4d6a99');box(-12,-44,24,27,sk.b,'#4d6a99');box(-18,-42,6,22,sk.b,'#4d6a99');box(12,-42,6,22,sk.b,'#4d6a99');
 ctx.fillStyle=sk.b;ctx.beginPath();ctx.arc(0,-53,10,0,6.3);ctx.fill();ctx.strokeStyle='#4d6a99';ctx.stroke();box(-1,-56,10,5,'#ffd7b0','#ffd7b0');
 const part=(p,dx,dy,f)=>{if(p<=0)return;ctx.save();const q=1-ease(p);ctx.translate(dx*q,dy*q);f();ctx.restore();};
 for(const d of [-1,1]){
  part(legs,d*40,50,()=>{const x=d<0?-12:1;box(x,-19,11,10,'#8ea4c4');box(x+1,-9,9,6,'#3b4f73');box(x-1,-4,13,6,'#c9d8ee');glow(x+4,-16,3,5,'#35e0c4');});
  part(arms,d*80,-6,()=>{const x=d<0?-22:12;box(x-1,-47,12,9,'#c9d8ee');box(x+1,-38,8,9,'#3b4f73');box(x,-29,10,13,'#8ea4c4');box(x+1,-16,8,6,'#c9d8ee');glow(x+3,-27,4,8,'#ff4fd8');});
 }
 part(chest,0,-90,()=>{box(-14,-45,28,18,'#a9bddb');box(-10,-28,20,10,'#3b4f73');ctx.shadowColor='#35e0c4';ctx.shadowBlur=20;ctx.fillStyle='#bffff4';ctx.beginPath();ctx.arc(0,-36,4+Math.sin(e*18),0,6.3);ctx.fill();ctx.shadowBlur=0;});
 part(head,0,-70,()=>{box(-12,-65,24,23,'#a9bddb');box(-9,-48,18,7,'#3b4f73');glow(-9,-57,18,4,done?'#ff3d3d':'#35e0c4');box(-14,-60,3,11,'#c9d8ee');box(11,-60,3,11,'#c9d8ee');ctx.fillStyle=sk.c;ctx.beginPath();ctx.moveTo(-2,-65);ctx.lineTo(0,-76);ctx.lineTo(2,-65);ctx.fill();});
 ctx.restore();
 // har part lagne par bijli
 ctx.lineCap='round';for(const [at,pts] of [[1,[[-7,-10],[7,-10]]],[1.7,[[-17,-35],[17,-35]]],[2.25,[[0,-36]]],[2.8,[[0,-56]]],[3,[[-20,-30],[20,-30],[0,-70]]]]){const a=e-at;if(a>-.08&&a<.28)for(const [x,y] of pts){zap(SX(x)+rnd(-60,60),0,SX(x),SY(y),2);for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#ffe14d':'#bffff4';const an=i*.8+at,r=(4+a*70)*k*.5;ctx.fillRect(SX(x)+Math.cos(an)*r,SY(y)+Math.sin(an)*r,4,4);}}}
 if(done){for(let i=0;i<3;i++){const r=((e-2.9)*1.4-i*.18);if(r>0){ctx.strokeStyle='rgba(190,255,245,'+cl(1-r)+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(fx,SY(-38),r*Math.max(W,H)*.6,0,6.3);ctx.stroke();}}
  if(!calm&&e<3.1){ctx.fillStyle='rgba(220,250,255,'+(.5*(3.1-e)/.2)+')';ctx.fillRect(0,0,W,H);}}
 ctx.textAlign='center';ctx.font=Math.round(Math.min(64,W*.11))+'px Bangers,Impact,sans-serif';ctx.lineWidth=6;ctx.strokeStyle='#01030a';ctx.fillStyle=done?'#ffc43d':'#bffff4';
 const tx=done?'BATTLE MODE!':(boss?'ROUND '+boss.r+': '+boss.nm.toUpperCase():'BOSS');ctx.strokeText(tx,fx,H*.13,W-24);ctx.fillText(tx,fx,H*.13,W-24);
 if(e>.8){ctx.font='14px system-ui';ctx.fillStyle='#d8eaff';ctx.fillText('Tap to skip',fx,H*.83);}
 ctx.restore();
}
// boss fight ke dauran robot armor
function armor(){box(-11,-10,9,10,'#8ea4c4');box(2,-10,9,10,'#8ea4c4');box(-13,-44,26,18,'#a9bddb');glow(-3,-38,6,6,'#35e0c4');box(-11,-62,22,19,'#a9bddb');glow(-4,-55,15,4,'#ff3d3d');}
function resize(){const d=Math.min(devicePixelRatio||1,2),r=cv.getBoundingClientRect(),oS=S,oG=GY,oC=CY;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 S=Math.max(.55,Math.min(2,H/460,W/620));const c=Math.min(H*.64,520*S);CY=(H-c)/2;GY=H-CY;G=2400*S;
 if(state!=='menu'&&P){P.x=W*.22;P.y=CY+(P.y-oC)/(oG-oC)*(GY-CY);if(Math.abs(S-oS)>.05){dist*=S/oS;obs=[];coins=[];pows=[];fb=[];bolts=[];beams=[];stars=[];spawnGap=W*.9;pause();}}}
addEventListener('resize',resize);resize();

let AC;function beep(f,d,type,v){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),a=AC.createGain();o.type=type||'sine';o.frequency.value=f;a.gain.value=v||.05;a.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+(d||.08));o.connect(a);a.connect(AC.destination);o.start();o.stop(AC.currentTime+(d||.08))}catch(e){}}

function reset(){
 g=1;P={x:W*.22,y:GY,vy:0,jumps:0,slide:0,run:0,ground:true,dust:0};
 obs=[];coins=[];stars=[];parts=[];texts=[];pows=[];P.star=0;P.mag=0;P.fl=0;P.nr=0;P.ob=0;P.bn=500;boss=null;fb=[];bolts=[];beams=[];P.rec=[];P.ra=0;cine=0;fox={x:P.x-50*S,y:P.y-30*S};
 t=0;dist=0;score=0;coinN=0;ammo=3;kills=0;lives=DF().l;inv=0;hitSlow=0;shake=0;flash=0;msg='';msgT=0;
 spawnGap=W*.9;spawnN=0;sSide=1;lastLvl=0;
}
let cd=0,muted=false,overAt=0,pows=[],fox={x:0,y:0},boss=null,fb=[],bolts=[],beams=[];try{muted=localStorage.getItem('ninjarush_mute')==='1'}catch(e){}
function start(r){try{speechSynthesis.speak(new SpeechSynthesisUtterance(''))}catch(e){}reset();P.rush=!!r;P.rd=r?1:selR;P.bn=r?0:150;P.cs=0;state='play';cd=3;meta.ms=meta.ms.map(m=>m.d?newM():m);if(meta.sh&&meta.w>=40){meta.w-=40;P.shield=1;}meta.sh=false;saveMeta();ov.classList.add('hidden');bs.classList.add('on');bt.classList.add('on');bp.classList.add('on');beep(520,.1,'square');beep(780,.14,'square');}
function end(){
 state='over';overAt=performance.now();if(!P.rush&&P.rd)selR=Math.min(P.rd,50);meta.w+=coinN*(WK?2:1)-(P.sp||0);if(P.rush)meta.rb=Math.max(meta.rb||0,P.rk||0);meta.bd=Math.max(meta.bd||0,Math.floor(dist/(30*S)));meta.rn=(meta.rn||0)+1;meta.tu=1;meta.m+=Math.floor(dist/(30*S));saveMeta();renderMeta();renderRd();document.getElementById('meta').classList.remove('hidden');document.getElementById('sh').classList.remove('hidden');document.getElementById('br').classList.remove('hidden');document.getElementById('ph').classList.remove('hidden');bs.classList.remove('on');bt.classList.remove('on');bp.classList.remove('on');
 const nb=score>best;if(nb){meta.gh=P.rec.slice(0,3000);saveMeta();best=score;try{localStorage.setItem('ninjarush_best',best)}catch(e){}}
 document.getElementById('ttl').textContent=['Wiped out!','Ouch!','Ninja down!','So close!','Splat!'][Math.random()*5|0];
 document.getElementById('sub').textContent='Final score  '+score+(P.rush?'  ·  '+(P.rk||0)+' bosses down':'')+(!nb&&best>0?'  ·  just '+(best-score)+' from your best!':'');
 const st=document.getElementById('st');st.innerHTML='<div><b>'+Math.floor(dist/(30*S))+'</b><span>Meters</span></div><div><b>'+coinN+'</b><span>Coins</span></div><div><b>'+kills+'</b><span>Takedowns</span></div>';st.classList.remove('hidden');
 document.getElementById('how').classList.add('hidden');
 let top=[];try{top=JSON.parse(localStorage.getItem('ninjarush_top')||'[]');top.push(score);top.sort((a,b)=>b-a);top=top.slice(0,5);localStorage.setItem('ninjarush_top',JSON.stringify(top));}catch(e){}
 document.getElementById('hs').textContent=(nb?'★ New best score! ★':'Best: '+best)+(top.length>1?'  ·  Top runs: '+top.join(' / '):'');
 document.getElementById('go').textContent='Run again';
 ov.classList.remove('hidden');beep(150,.5,'sawtooth',.08);
}
document.getElementById('hs').textContent=best?'Best: '+best:'';
const bp=document.getElementById('bp'),bm=document.getElementById('bm');
function showOv(a,b,c){document.getElementById('ttl').textContent=a;document.getElementById('sub').textContent=b;document.getElementById('go').textContent=c;document.getElementById('how').classList.add('hidden');document.getElementById('st').classList.add('hidden');document.getElementById('meta').classList.add('hidden');document.getElementById('sh').classList.add('hidden');document.getElementById('br').classList.add('hidden');document.getElementById('ph').classList.add('hidden');document.getElementById('hs').textContent='';document.getElementById('rd').classList.add('hidden');ov.classList.remove('hidden');}
function pause(){if(state!=='play')return;state='pause';bs.classList.remove('on');bt.classList.remove('on');showOv('Paused','Catch your breath, ninja.','Resume');}
function resume(){state='play';cd=2;bs.classList.add('on');bt.classList.add('on');ov.classList.add('hidden');}
function die(){const c=50;if(!P.rv&&meta.w+coinN-(P.sp||0)>=c){state='revive';P.rv=1;P.rc=c;bs.classList.remove('on');bt.classList.remove('on');showOv('Revive?','Spend '+c+' coins to keep your run alive.','Revive · '+c);document.getElementById('no').classList.remove('hidden');}else dying();}
function bossDown(){meta.bk=(meta.bk||0)+1;SK.forEach((s,i)=>{if(s.bk&&meta.bk>=s.bk&&!meta.own.includes(i)){meta.own.push(i);P.us=s.n;}});saveMeta();P.rk=(P.rk||0)+1;if(P.rush)P.bn=Math.floor(dist/(30*S))+20;kills+=3;coinN+=10;pop(boss.x,boss.y,'+250','#ffc43d');burst(boss.x,boss.y,'#ff9a3c',50,420);burst(boss.x,boss.y,'#ffe14d',30,300);shake=22;flash=.5;const rd=P.rd;boss=null;fb=[];spawnGap=W*.8;P.rd=rd+1;if(!P.rush){meta.ur=Math.max(meta.ur||1,P.rd);if(rd===50)meta.win=1;P.bn=Math.floor(dist/(30*S))+110+Math.min(rd,30)*3;saveMeta();}setMsg(P.us?'UNLOCKED: '+P.us.toUpperCase():(rd===50?'ALL 50 BOSSES DOWN! LEGEND!':'ROUND '+rd+' CLEAR!'));P.us=0;beep(200,.4,'sawtooth',.09);beep(900,.3,'square',.07);}
document.getElementById('go').onclick=()=>{if(state==='pause')resume();else if(state==='revive'){P.sp=P.rc;lives=1;inv=2.2;fb=[];obs=obs.filter(o=>o.k==='portal'||o.x>P.x+420*S||o.x+o.w<P.x-60*S);state='play';cd=2;bs.classList.add('on');bt.classList.add('on');document.getElementById('no').classList.add('hidden');ov.classList.add('hidden');beep(660,.15,'square',.06);beep(990,.25,'square',.06);}else if(state!=='play')start();};
document.getElementById('no').onclick=()=>{document.getElementById('no').classList.add('hidden');end();};
document.getElementById('sh').onclick=async()=>{const sh=document.getElementById('sh'),m=Math.floor(dist/(30*S)),txt='I scored '+score+' ('+m+' m) in Ninja Rush! Add my code to your Friends board: '+mkCode(myName(),Math.max(best,score))+' Can you beat it?',url=location.href.split('#')[0];try{if(navigator.share){await navigator.share({title:'Ninja Rush',text:txt,url});}else{await navigator.clipboard.writeText(txt+' '+url);sh.textContent='Copied!';setTimeout(()=>{sh.textContent='Share'},1500);}}catch(e){if(e.name!=='AbortError'){sh.textContent='Not supported here';setTimeout(()=>{sh.textContent='Share'},1500);}}};
bp.onclick=()=>{if(state==='play')pause();else if(state==='pause')resume();};
bm.onclick=()=>{muted=!muted;try{localStorage.setItem('ninjarush_mute',muted?'1':'0')}catch(e){}bm.textContent=muted?'✕':'♪';};
bm.textContent=muted?'✕':'♪';bm.classList.add('on');
const SK=[{n:'Classic',c:'#ff3b3b',b:'#150a28',p:0},{n:'Frost',c:'#6fe3ff',b:'#1b2a55',p:60},{n:'Sakura',c:'#ff8fc8',b:'#3a1840',p:120},{n:'Gold Ninja',c:'#ffd23f',b:'#3b2a0a',p:250},{n:'Shadow',c:'#a56bff',b:'#0a0612',p:400},{n:'Oni Slayer',c:'#ff7a1a',b:'#2a0a0a',p:0,bk:3},{n:'Storm Rider',c:'#7df9ff',b:'#0d2540',p:0,bk:8},{n:'Neon Pink',c:'#ff2bd6',b:'#1a0630',p:180},{n:'Emerald',c:'#3dffa0',b:'#06281c',p:300},{n:'Royal',c:'#ffffff',b:'#3a0f6b',p:500}];
const MP=[{k:'coins',t:'Collect %n coins in one run',g:[25,40,60],r:40},{k:'kills',t:'Take down %n enemies in one run',g:[3,5,8],r:50},{k:'flips',t:'Flip gravity %n times in one run',g:[2,3,4],r:50},{k:'meters',t:'Run %n m in one run',g:[250,400,600],r:60},{k:'near',t:'Pull off %n close calls in one run',g:[3,5,8],r:60},{k:'orbs',t:'Grab %n power orbs in one run',g:[1,2,3],r:40}];
const RK=[[0,'Rookie'],[800,'Genin'],[2500,'Chunin'],[6000,'Jonin'],[12000,'Shadow Master']];
let meta={w:0,eq:0,skin:0,own:[0],m:0,ms:[]};
try{Object.assign(meta,JSON.parse(localStorage.getItem('ninjarush_meta')||'{}'))}catch(e){}
function saveMeta(){try{localStorage.setItem('ninjarush_meta',JSON.stringify(meta))}catch(e){}}
function newM(){const u=meta.ms.map(m=>m.k),pl=MP.filter(p=>!u.includes(p.k)),p=pl[Math.random()*pl.length|0],i=Math.random()*3|0;return{k:p.k,g:p.g[i],r:p.r+i*20,d:0};}
while(meta.ms.length<3)meta.ms.push(newM());
function val(k){return k==='coins'?coinN:k==='kills'?kills:k==='meters'?Math.floor(dist/(30*S)):k==='flips'?P.fl:k==='near'?P.nr:P.ob;}
const dayN=Math.floor(Date.now()/864e5),WK=[0,6].includes(new Date().getDay())||location.hash==='#weekend',ST=new Date().getDay()===5||location.hash==='#storm';
const MO=new Date().getMonth(),SEAS=location.hash==='#snow'?'snow':location.hash==='#petals'?'petals':location.hash==='#lanterns'?'lanterns':location.hash==='#fireflies'?'fireflies':(MO>=11||MO<=1)?'snow':(MO<=4)?'petals':(MO<=7)?'fireflies':'lanterns';
function dm(){const p=MP[dayN%MP.length];return{k:p.k,g:p.g[2],r:150};}
function checkM(){const d=dm();if(meta.dc!==dayN&&val(d.k)>=d.g){meta.st=meta.dc===dayN-1?(meta.st||0)+1:1;meta.dc=dayN;const r=150+Math.min(meta.st-1,4)*25;meta.w+=r;saveMeta();setMsg('DAILY DONE! +'+r);beep(520,.1,'square',.07);beep(780,.1,'square',.07);beep(1040,.25,'square',.07);burst(P.x,P.y-30*S*g,'#ffc43d',34);}
 for(const m of meta.ms){if(!m.d&&val(m.k)>=m.g){m.d=1;meta.w+=m.r;saveMeta();setMsg('MISSION COMPLETE! +'+m.r);beep(660,.1,'square',.06);beep(990,.2,'square',.06);burst(P.x,P.y-30*S*g,'#ffc43d',26);}}}
function renderMeta(){
 const s=SK[meta.skin],own=meta.own.includes(meta.skin),sn=document.getElementById('sn');
 document.getElementById('wl').textContent=meta.w;{const e=document.getElementById('ev'),m=[WK&&'🎉 Weekend event: every coin counts double!',ST&&'⚡ Storm event: lightning zaps obstacles into coins!',{snow:'❄ Winter festival: snowy skies!',petals:'🌸 Spring blossom season!',lanterns:'🏮 Lantern festival season!',fireflies:'✨ Firefly summer nights!'}[SEAS]].filter(Boolean);e.innerHTML=m.join('<br>');e.classList.toggle('hidden',!m.length);}
 document.getElementById('rk').textContent=RK.filter(r=>meta.m>=r[0]).pop()[1];
 sn.textContent=own?s.n+(meta.eq===meta.skin?' ✓ equipped':' (tap to equip)'):'🔒 '+s.n+(s.bk?' · defeat '+s.bk+' bosses ('+(meta.bk||0)+'/'+s.bk+')':' · '+s.p+' coins'+(meta.w>=s.p?' — tap to buy!':''));
 sn.style.background=s.c;
 const bh=document.getElementById('bsh');bh.textContent=meta.sh?'🛡 Shield armed for next run ✓':'🛡 Run shield · 40 coins';bh.style.opacity=(meta.sh||meta.w>=40)?1:.6;renderTr();document.getElementById('bdf').textContent='⚙ Difficulty: '+DF().n+' (x'+DF().m+' score)';
 document.getElementById('ms').innerHTML=(()=>{const d=dm(),p=MP.find(q=>q.k===d.k);return '<li>'+(meta.dc===dayN?'✅ ':'📅 ')+'<b>Daily:</b> '+p.t.replace('%n','<b>'+d.g+'</b>')+' <b>+150</b>'+((meta.st||0)>1?' 🔥 '+meta.st+'-day streak':'')+'</li>';})()+meta.ms.map(m=>{const p=MP.find(q=>q.k===m.k);return '<li>'+(m.d?'✅ ':'🎯 ')+p.t.replace('%n','<b>'+m.g+'</b>')+' <b>+'+m.r+'</b></li>';}).join('');
}
const cyc=d=>{meta.skin=(meta.skin+SK.length+d)%SK.length;if(meta.own.includes(meta.skin))meta.eq=meta.skin;saveMeta();renderMeta();};
function renderStats(){const m=[[best,'Best score'],[meta.bd||0,'Best meters'],[meta.m,'Total meters'],[meta.bk||0,'Bosses down'],[meta.rb||0,'Rush best'],[meta.rn||0,'Runs'],[meta.own.length+'/'+SK.length,'Skins'],[meta.st||0,'Day streak']];document.getElementById('sts').innerHTML=m.map(x=>'<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');}
document.getElementById('bst').onclick=()=>{renderStats();document.getElementById('sts').classList.toggle('hidden');};
document.getElementById('bsh').onclick=()=>{if(meta.sh)meta.sh=false;else if(meta.w>=40)meta.sh=true;else beep(140,.2,'sawtooth',.05);saveMeta();renderMeta();};
document.getElementById('br').onclick=()=>start(true);
const TR=[{n:'No trail',c:null,p:0},{n:'Gold Sparkle',c:'#ffd23f',p:80},{n:'Fire Trail',c:'#ff6a2a',p:150},{n:'Ice Trail',c:'#8fe9ff',p:150},{n:'Rainbow',c:'rb',p:300}];
function renderTr(){const o=meta.to||[0],v=meta.tv||0,s=TR[v],tn=document.getElementById('tn'),own=o.includes(v);tn.textContent=s.n+(own?((meta.te||0)===v?' ✓':' (tap to equip)'):' 🔒 '+s.p+' coins'+(meta.w>=s.p?' — buy!':''));tn.style.background=s.c&&s.c!=='rb'?s.c:'#fff4e6';tn.style.color='#1d0e3a';}
const ctr=d=>{meta.tv=((meta.tv||0)+TR.length+d)%TR.length;if((meta.to||[0]).includes(meta.tv))meta.te=meta.tv;saveMeta();renderTr();};
document.getElementById('tp').onclick=()=>ctr(-1);document.getElementById('tx').onclick=()=>ctr(1);
document.getElementById('tn').onclick=()=>{const v=meta.tv||0,s=TR[v];meta.to=meta.to||[0];if(meta.to.includes(v))meta.te=v;else if(meta.w>=s.p){meta.w-=s.p;meta.to.push(v);meta.te=v;beep(880,.15,'square',.06);beep(1320,.25,'square',.06);}else beep(140,.2,'sawtooth',.05);saveMeta();renderMeta();};
const nmI=document.getElementById('nm');
function myName(){return (meta.nm||'Ninja').replace(/[^A-Za-z0-9]/g,'').slice(0,10)||'Ninja';}
function mkCode(n,s){let c=s*31+n.length*7;for(const ch of n)c+=ch.charCodeAt(0);return 'NR-'+n+'-'+s.toString(36)+'-'+(c%1296).toString(36);}
function parseCode(x){x=(x||'').trim();const p=x.split('-');if(p.length!==4||p[0]!=='NR'||!/^[A-Za-z0-9]{1,10}$/.test(p[1]))return null;const s=parseInt(p[2],36);if(!(s>=0)||mkCode(p[1],s)!==x)return null;return{n:p[1],s};}
function renderFr(){nmI.value=meta.nm||'';document.getElementById('mc').textContent=mkCode(myName(),best);const l=(meta.fr||[]).concat([{n:myName()+' (you)',s:best}]).sort((a,b)=>b.s-a.s).slice(0,8);document.getElementById('fl').innerHTML=l.map((r,i)=>'<li>'+(i+1)+'. <b>'+r.n+'</b> — '+r.s+'</li>').join('');}
document.getElementById('bfr').onclick=()=>{renderFr();document.getElementById('fr').classList.toggle('hidden');};
nmI.oninput=()=>{meta.nm=nmI.value.replace(/[^A-Za-z0-9]/g,'').slice(0,10);saveMeta();document.getElementById('mc').textContent=mkCode(myName(),best);};
document.getElementById('fa').onclick=()=>{const f=document.getElementById('fc'),r=parseCode(f.value);if(!r){f.value='';f.placeholder='Invalid code';return;}meta.fr=meta.fr||[];const e=meta.fr.find(q=>q.n===r.n);if(e)e.s=Math.max(e.s,r.s);else meta.fr.push(r);saveMeta();f.value='';f.placeholder='Added!';renderFr();};
const DM=[{n:'Chill',s:.85,l:3,m:.75},{n:'Normal',s:1,l:3,m:1},{n:'Hard',s:1.18,l:2,m:1.5}],DF=()=>DM[meta.df===undefined?1:meta.df];
document.getElementById('bdf').onclick=()=>{meta.df=((meta.df===undefined?1:meta.df)+1)%3;saveMeta();renderMeta();};
function dying(){inv=99;P.dy=1.4;shake=18;flash=.4;burst(P.x,P.y-28*S*g,'#ff5a3c',30,320);beep(90,.9,'sawtooth',.09);}
function photo(){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d'),u=c.height/700,m=Math.floor(dist/(30*S));x.drawImage(cv,0,0);const gr=x.createLinearGradient(0,c.height*.55,0,c.height);gr.addColorStop(0,'rgba(20,8,40,0)');gr.addColorStop(1,'rgba(20,8,40,.9)');x.fillStyle=gr;x.fillRect(0,c.height*.55,c.width,c.height*.45);x.textAlign='center';x.fillStyle='#ffc43d';x.font=Math.round(60*u)+'px Bangers,Impact,sans-serif';x.fillText('NINJA RUSH',c.width/2,c.height-150*u);x.fillStyle='#fff4e6';x.font=Math.round(46*u)+'px Bangers,Impact,sans-serif';x.fillText('Score '+score+'  ·  '+m+' m  ·  '+coinN+' coins',c.width/2,c.height-90*u);x.font=Math.round(22*u)+'px system-ui';x.fillStyle='#d9c3e8';x.fillText('Rank: '+RK.filter(r=>meta.m>=r[0]).pop()[1]+'  ·  '+DF().n+' mode',c.width/2,c.height-45*u);
 c.toBlob(async b=>{if(!b)return;const f=new File([b],'ninja-rush.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Ninja Rush'});return;}}catch(e){if(e.name==='AbortError')return;}showPhoto(c.toDataURL('image/png'));});}
function showPhoto(u){let p=document.getElementById('pm');if(!p){p=document.createElement('div');p.id='pm';p.style.cssText='position:absolute;inset:0;z-index:6;background:rgba(10,4,24,.93);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px';p.innerHTML='<img id="pi" alt="Your run" style="max-width:94%;max-height:68%;border-radius:12px;border:3px solid #ffc43d"><p style="margin:0;color:#d9c3e8;font-size:14px">Press and hold (or right-click) the picture to save it</p><button class="sm" id="pc">Close</button>';document.getElementById('stage').appendChild(p);document.getElementById('pc').onclick=()=>p.classList.add('hidden');}document.getElementById('pi').src=u;p.classList.remove('hidden');}
document.getElementById('ph').onclick=photo;
document.getElementById('sp').onclick=()=>cyc(-1);document.getElementById('sx').onclick=()=>cyc(1);
document.getElementById('sn').onclick=()=>{const s=SK[meta.skin];if(meta.own.includes(meta.skin)){meta.eq=meta.skin;}else if(!s.bk&&meta.w>=s.p){meta.w-=s.p;meta.own.push(meta.skin);meta.eq=meta.skin;beep(880,.15,'square',.06);beep(1320,.25,'square',.06);}else{beep(140,.2,'sawtooth',.05);}saveMeta();renderMeta();};
renderMeta();
const NOTES=[220,261.63,293.66,329.63,392,329.63,293.66,261.63];let step=0;
setInterval(()=>{if(muted||state!=='play'||cd>0)return;const m=g===-1?1.5:1;beep(NOTES[step%8]*m,.13,'triangle',.028);if(step%4===0)beep(58,.16,'sine',.14);if(step%8===0)beep(110*m,.3,'triangle',.05);if(step%2===1)beep(2200,.03,'square',.008);step++;},150);

function burst(x,y,c,n,sp){for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(40,sp||260)*S;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.3,.7),m:.7,c,s:rnd(2,5)*S});}}
function pop(x,y,s,c){texts.push({x,y,s,c,l:.9});}
function setMsg(m){msg=m;msgT=2;}
function jump(){if(state!=='play')return;if(cine>0){if(cine<CINE-.8)cine=0;return;}if(P.ground||P.jumps<2){P.vy=-g*820*S;P.jumps++;P.ground=false;beep(P.jumps>1?620:420,.1,'square',.03);}}
const hold={btn:false,key:false,pad:false};const holding=()=>hold.btn||hold.key||hold.pad;
function holdSlide(src,on){if(on){hold[src]=true;slide();return;}if(!hold[src])return;hold[src]=false;if(!holding()&&P)P.slide=0;}
function slide(){if(state!=='play'||cine>0)return;if(P.ground)P.slide=.6;else P.vy=g*950*S;}
function throwStar(){if(cine>0)return;if(state!=='play'||ammo<=0)return;ammo--;stars.push({x:P.x+14*S,y:P.y-g*30*S,vx:950*S,a:0});beep(900,.06,'triangle',.04);}

function orect(o){
 const sf=o.side===1?GY:CY;let a,b;
 if(o.k==='laser'){a=sf-o.side*o.off;b=sf-o.side*(o.off+o.h);}
 else if(o.k==='bat'){const c=sf-o.side*(o.off+Math.sin(o.ph)*14*S);a=c-o.h/2;b=c+o.h/2;}
 else{a=sf;b=sf-o.side*o.h;}
 let r={x:o.x,y:Math.min(a,b),w:o.w,h:Math.abs(a-b)};
 if(o.k==='spike'){r.x+=o.w*.18;r.w*=.64;r.h*=.75;if(o.side===-1)r.y=CY;}
 return r;
}
function prect(){const h=(P.slide>0?26:56)*S,a=P.y,b=P.y-g*h;return{x:P.x-12*S,y:Math.min(a,b),w:24*S,h:h};}
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;

function spawn(v){
 spawnN++;const x=W+60;
 if(t>14&&spawnN%9===0){obs.push({k:'portal',x,w:26*S,side:sSide,done:false});sSide=-sSide;spawnGap=v*1.5;return;}
 const pool=t<10?['spike','crate','laser','saw']:['spike','crate','laser','saw','bat','bat'];
 const k=pool[Math.random()*pool.length|0],o={k,x,side:sSide,w:40*S,h:40*S,off:0,ph:rnd(0,6),ex:0};
 if(k==='crate'){o.w=52*S;o.h=58*S;}
 if(k==='laser'){o.w=90*S;o.off=34*S;o.h=12*S;}
 if(k==='saw'){o.w=o.h=36*S;o.ex=120*S;}
 if(k==='bat'){o.w=28*S;o.h=24*S;o.off=62*S;o.ex=110*S;}
 obs.push(o);
 const sf=sSide===1?GY:CY;
 if(k==='spike'||k==='crate'){for(let i=0;i<5;i++)coins.push({x:x-40*S+i*34*S,y:sf-sSide*(80*S+Math.sin(i/4*Math.PI)*95*S),ph:i});}
 else if(k==='laser'){for(let i=0;i<4;i++)coins.push({x:x+i*26*S,y:sf-sSide*14*S,ph:i});}
 else if(Math.random()<.6){for(let i=0;i<3;i++)coins.push({x:x-70*S-i*30*S,y:sf-sSide*30*S,ph:i});}
 spawnGap=v*rnd(.85,1.35);
 if(spawnN%6===3)pows.push({k:['star','mag','heart'][Math.random()*3|0],x:x+120*S,y:sf-sSide*rnd(60,120)*S,ph:0});
}
function hurt(o){
 if(P.star>0){o.dead=true;kills++;pop(o.x,P.y,'+50','#ffc43d');burst(o.x,P.y-20*S*g,'#ffc43d',18);beep(500,.08,'square',.05);return;}
 if(inv>0)return;if(P.shield){P.shield=0;inv=1.2;shake=8;flash=.3;o.dead=true;burst(P.x,P.y-28*S*g,'#7df9ff',22);beep(300,.2,'triangle',.07);setMsg('SHIELD BROKE!');return;}lives--;inv=1.3;hitSlow=1.2;shake=12;flash=.45;o.dead=true;
 burst(P.x,P.y-28*S*g,'#ff5a3c',22);beep(120,.3,'sawtooth',.08);if(lives<=0)die();
}

function update(dt){
 t+=dt;
 hitSlow=Math.max(0,hitSlow-dt);
 const v=(340+Math.min(t,70)*6.5)*S*DF().s*(1-.4*Math.min(1,hitSlow));
 dist+=v*dt;
 P.vy+=g*G*dt;P.y+=P.vy*dt;
 const sf=g===1?GY:CY;
 if((g===1&&P.y>=sf)||(g===-1&&P.y<=sf)){P.y=sf;P.vy=0;P.ground=true;P.jumps=0;}else P.ground=false;
 P.ra+=dt;while(P.ra>=.05){P.ra-=.05;if(P.rec.length<3000)P.rec.push(Math.round(P.y/H*1000)*g);}
 P.run+=dt*14;P.slide-=dt;if(holding()&&P.ground)P.slide=Math.max(P.slide,.1);inv-=dt;shake*=.9;flash*=.9;msgT-=dt;
 const tr=TR[meta.te||0];if(tr.c&&Math.random()<dt*70){const col=tr.c==='rb'?'hsl('+(t*500%360)+',100%,60%)':tr.c;parts.push({x:P.x-10*S,y:P.y-g*rnd(10,50)*S,vx:-120*S,vy:rnd(-30,30)*S,l:.5,m:.5,c:col,s:rnd(3,6)*S});}
 if(P.ground&&Math.random()<dt*22)parts.push({x:P.x-8*S,y:P.y,vx:-60*S,vy:-g*rnd(10,50)*S,l:.35,m:.35,c:'#ffd9a8',s:3*S});
 fox.x+=(P.x-46*S-fox.x)*Math.min(1,dt*6);fox.y+=(P.y-g*(P.ground?18:48)*S-fox.y)*Math.min(1,dt*5);
 if(!meta.tu){P.tp=P.tp||[];[[.4,'TAP OR SPACE TO JUMP'],[3.5,'TAP AGAIN: DOUBLE JUMP'],[8,'SLIDE UNDER LASERS'],[13,'X THROWS SHURIKEN']].forEach((x,i)=>{if(t>=x[0]&&!P.tp[i]){P.tp[i]=1;setMsg(x[1]);}});}
 const lvl=Math.floor(t/20);if(lvl>lastLvl){lastLvl=lvl;setMsg('SPEED UP!');beep(300,.25,'triangle',.07);}

 if(!boss&&!P.rush)spawnGap-=v*dt;if(spawnGap<=0&&!boss&&!P.rush)spawn(v);
 if(!boss&&Math.floor(dist/(30*S))>=P.bn){P.bn=1e9;boss=mkBoss(P.rd);ammo=5;setMsg('ROUND '+P.rd+': '+boss.nm.toUpperCase());beep(90,.6,'sawtooth',.1);if(P.cs!==P.rd){cine=CINE;P.cs=P.rd;say('Ready for boss fight!');}}
 if(boss)bossUpdate(dt);
 for(const f of fb){fupd(f,dt);f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.bl)f.y+=(f.ty-f.y)*Math.min(1,dt*7);if(!f.d&&Math.hypot(f.x-P.x,f.y-(P.y-g*(P.slide>0?13:28)*S))<(P.slide>0?22:30)*S){f.d=1;hurt({x:f.x});if(state!=='play')return;}}
 fb=fb.filter(f=>!f.d&&f.x>-40&&f.y>-60&&f.y<H+60);
 if(ST){P.zt=(P.zt===undefined?2:P.zt)-dt;if(P.zt<=0){P.zt=rnd(2.5,4);const cs=obs.filter(o=>!o.dead&&o.k!=='portal'&&o.x>P.x+80*S&&o.x<W-20*S);if(cs.length){const o=cs[Math.random()*cs.length|0],r=orect(o),bx=r.x+r.w/2,by=r.y+r.h/2;o.dead=true;bolts.push({x:bx,y:by,l:.3});for(let i=0;i<3;i++)coins.push({x:bx+(i-1)*26*S,y:by,ph:i});flash=.5;shake=9;burst(bx,by,'#fff6a0',18);beep(70,.45,'sawtooth',.1);}}}
 for(const b of bolts)b.l-=dt;bolts=bolts.filter(b=>b.l>0);
 for(const o of obs){o.x-=(v+o.ex)*dt;o.ph+=dt*6;}
 const pr=prect();
 for(const o of obs){
  if(o.dead)continue;
  if(o.k==='portal'){
   if(!o.done&&o.x<P.x+10*S&&o.x+o.w>P.x-10*S){o.done=true;g=-g;P.fl++;P.vy=g*320*S;P.ground=false;P.jumps=1;flash=.3;setMsg('GRAVITY FLIP!');beep(330,.25,'sine',.07);beep(660,.25,'sine',.05);}
   continue;
  }
  const r=orect(o);
  if(state==='play'&&hit(pr,r))hurt(o);
  else if(r.x<pr.x+pr.w&&r.x+r.w>pr.x){const gp=r.y>=pr.y+pr.h?r.y-pr.y-pr.h:pr.y-r.y-r.h;o.mg=Math.min(o.mg===undefined?99:o.mg,gp);}
  if(!o.ck&&o.x+o.w<P.x-14*S){o.ck=1;if(o.mg<12*S&&P.star<=0){coinN++;P.nr++;pop(P.x,P.y-g*80*S,['CLOSE CALL!','WHOA!','SO CLOSE!','NINJA!'][Math.random()*4|0],'#35e0c4');beep(1000,.08,'triangle',.05);}}
  if(state!=='play')return;
 }
 obs=obs.filter(o=>!o.dead&&o.x+o.w>-90*S);

 for(const s of stars){
  s.x+=s.vx*dt;s.a+=dt*30;
  if(boss&&Math.abs(s.y-boss.y)<62*S*boss.sz&&s.x>boss.x-50*S*boss.sz){burst(boss.x-40*S,s.y,'#ff9a3c',12);s.x=1e9;if(boss.sh||boss.al<.6){burst(boss.x-40*S,s.y,'#7df9ff',8);beep(900,.05,'triangle',.05);continue;}boss.hp--;boss.fl=.15;beep(300,.08,'square',.06);if(boss.hp<=0)bossDown();continue;}
  for(const o of obs){
   if(o.dead||o.k==='portal')continue;const r=orect(o);
   if(s.x>r.x&&s.x<r.x+r.w&&s.y>r.y&&s.y<r.y+r.h){
    if(o.k==='bat'||o.k==='saw'){o.dead=true;kills++;pop(s.x,s.y,'+50','#ffc43d');burst(s.x,s.y,'#ffc43d',14);beep(760,.08,'square',.05);}
    s.x=1e9;break;
   }
  }
 }
 stars=stars.filter(s=>s.x<W+40);

 const cx=P.x,cy=P.y-g*28*S;
 for(const c of coins){
  c.x-=v*dt;
  if(Math.hypot(c.x-cx,c.y-cy)<24*S){c.dead=true;coinN++;pop(c.x,c.y,'+10','#ffc43d');beep(700+(coinN%5)*80,.06,'triangle',.05);
   if(coinN%5===0&&ammo<5){ammo++;pop(cx,cy-30*S,'+1 shuriken','#35e0c4');}}
 }
 coins=coins.filter(c=>!c.dead&&c.x>-30);
 for(const p of pows){p.x-=v*dt;p.ph+=dt*5;if(Math.hypot(p.x-cx,p.y-cy)<30*S){p.dead=true;P.ob++;if(p.k==='star'){P.star=6;setMsg('STAR POWER!');}else if(p.k==='mag'){P.mag=8;setMsg('COIN MAGNET!');}else{if(lives<3)lives++;setMsg(lives<3?'+1 LIFE':'HEARTS FULL');}beep(900,.15,'square',.06);beep(1200,.2,'square',.05);burst(p.x,p.y,'#ffffff',16);}}
 pows=pows.filter(p=>!p.dead&&p.x>-40);
 P.star-=dt;P.mag-=dt;
 if(P.mag>0)for(const c of coins){const dx=cx-c.x,dy=cy-c.y,d=Math.hypot(dx,dy);if(d<260*S&&d>1){c.x+=dx/d*700*S*dt;c.y+=dy/d*700*S*dt;}}
 score=Math.floor((Math.floor(dist/(30*S))+coinN*10+kills*50)*DF().m);
 if(best>0&&score>best&&!P.nb){P.nb=1;setMsg('NEW BEST!');beep(880,.2,'square',.06);}
 checkM();
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;}
 parts=parts.filter(p=>p.l>0);
 for(const x of texts){x.y-=45*dt;x.l-=dt;}
 texts=texts.filter(x=>x.l>0);
}

function ridge(f,col,base,amp,q1,q2){
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,H);
 for(let x=0;x<=W+12;x+=12){const wx=x+dist*f;ctx.lineTo(x,base-amp*(.55+.45*Math.sin(wx*q1)+.3*Math.sin(wx*q2+2)));}
 ctx.lineTo(W+12,H);ctx.fill();
}
function city(f,col){
 ctx.fillStyle=col;const bw=64*S,i0=Math.floor(dist*f/bw),off=(dist*f)%bw;
 for(let i=0;i<W/bw+2;i++){const id=i0+i,h=(30+((id*7919)%9)*14)*S;ctx.fillRect(i*bw-off,GY-h,bw-6*S,h);}
}
function ghostDraw(){const gd=meta.gh;if(!gd||!gd.length||P.rush)return;const i=Math.floor(t/.05);if(i>=gd.length)return;const v=gd[i],gg=v>0?1:-1,y=Math.abs(v)/1000*H,x=P.x+46*S;ctx.save();ctx.globalAlpha=.4;ctx.translate(x,y);ctx.scale(1,gg);ctx.fillStyle='#bfefff';ctx.fillRect(-12*S,-42*S,24*S,26*S);ctx.fillRect(-10*S,-18*S,8*S,18*S);ctx.fillRect(2*S,-18*S,8*S,18*S);ctx.beginPath();ctx.arc(0,-50*S,10*S,0,6.3);ctx.fill();ctx.restore();ctx.save();ctx.globalAlpha=.7;ctx.fillStyle='#bfefff';ctx.font=Math.round(11*S)+'px system-ui';ctx.textAlign='center';ctx.fillText('BEST',x,y-gg*72*S);ctx.restore();}
function ninja(){
 const hs=P.slide>0?.5:1,sw=Math.sin(P.run)*(P.ground?7:2)*S;
 ctx.save();ctx.translate(P.x,P.y);ctx.scale(1,g);
 ctx.strokeStyle=SK[meta.eq].c;ctx.lineWidth=6*S;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-6*S,-48*S*hs);
 for(let i=1;i<=6;i++)ctx.lineTo(-6*S-i*10*S,-48*S*hs+Math.sin(t*16-i*1.2)*4*S+(P.ground?0:i*1.5*S));
 ctx.stroke();
 ctx.save();ctx.scale(1,hs);
 ctx.fillStyle=SK[meta.eq].b;ctx.fillRect(-10*S+sw,-18*S,8*S,18*S);ctx.fillRect(2*S-sw,-18*S,8*S,18*S);
 ctx.fillRect(-12*S,-42*S,24*S,26*S);
 ctx.strokeStyle='#8fa0c8';ctx.lineWidth=3*S;ctx.beginPath();ctx.moveTo(-8*S,-18*S);ctx.lineTo(10*S,-54*S);ctx.stroke();
 ctx.fillStyle=SK[meta.eq].b;ctx.beginPath();ctx.arc(0,-50*S,10*S,0,6.3);ctx.fill();
 ctx.fillStyle='#ffd7b0';ctx.fillRect(1*S,-53*S,9*S,5*S);
 ctx.fillStyle=SK[meta.eq].c;ctx.fillRect(-10*S,-57*S,20*S,4*S);
 ctx.fillStyle='#fff';ctx.fillRect(5*S,-52*S,2.5*S,2.5*S);
 if(boss){ctx.save();ctx.scale(S,S);armor();ctx.restore();}
 ctx.restore();ctx.restore();
}
function drawObs(o){
 if(o.k==='portal'){
  const grd=ctx.createLinearGradient(o.x,0,o.x+o.w,0);grd.addColorStop(0,'rgba(190,90,255,0)');grd.addColorStop(.5,'rgba(190,90,255,.55)');grd.addColorStop(1,'rgba(190,90,255,0)');
  ctx.fillStyle=grd;ctx.fillRect(o.x-10*S,CY,o.w+20*S,GY-CY);
  ctx.strokeStyle='#e9b8ff';ctx.lineWidth=3*S;
  for(let i=0;i<8;i++){const y=CY+((i/8+t*.6)%1)*(GY-CY);ctx.beginPath();ctx.ellipse(o.x+o.w/2,y,o.w/2,10*S,0,0,6.3);ctx.stroke();}
  return;
 }
 const sf=o.side===1?GY:CY;ctx.save();ctx.translate(o.x,sf);ctx.scale(1,o.side);
 if(o.k==='spike'){ctx.fillStyle='#ffffff';ctx.strokeStyle='#ff3d6e';ctx.lineWidth=2.5*S;for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(i*o.w/2,0);ctx.lineTo(i*o.w/2+o.w/4,-o.h);ctx.lineTo((i+1)*o.w/2,0);ctx.fill();ctx.stroke();}}
 else if(o.k==='crate'){ctx.fillStyle='#ff9f2e';ctx.fillRect(0,-o.h,o.w,o.h);ctx.strokeStyle='#3a1800';ctx.lineWidth=3*S;ctx.strokeRect(0,-o.h,o.w,o.h);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(o.w,-o.h);ctx.moveTo(o.w,0);ctx.lineTo(0,-o.h);ctx.stroke();}
 else if(o.k==='laser'){
  ctx.fillStyle='#8fa6c8';ctx.fillRect(-4*S,-(o.off+o.h+16*S),8*S,o.off+o.h+16*S);ctx.fillRect(o.w-4*S,-(o.off+o.h+16*S),8*S,o.off+o.h+16*S);
  ctx.shadowColor='#ff3b3b';ctx.shadowBlur=16;ctx.fillStyle=Math.sin(t*40)>0?'#ff7a7a':'#ff3b3b';ctx.fillRect(0,-(o.off+o.h),o.w,o.h);
 }
 else if(o.k==='saw'){
  const r=o.w/2;ctx.translate(r,-r);ctx.rotate(-t*12);ctx.fillStyle='#f4fbff';ctx.strokeStyle='#ff3d3d';ctx.lineWidth=3*S;ctx.beginPath();
  for(let i=0;i<16;i++){const a=i*Math.PI/8,rr=i%2?r*.72:r;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}
  ctx.closePath();ctx.stroke();ctx.fill();ctx.fillStyle='#ff3d3d';ctx.beginPath();ctx.arc(0,0,r*.25,0,6.3);ctx.fill();
 }
 else if(o.k==='bat'){
  const cyy=-(o.off+Math.sin(o.ph)*14*S),fl=Math.sin(t*22)*10*S;ctx.translate(o.w/2,cyy);
  ctx.fillStyle='#ff4fd8';ctx.strokeStyle='#ffffff';ctx.lineWidth=2*S;ctx.beginPath();ctx.moveTo(0,-4*S);ctx.lineTo(-22*S,-12*S+fl);ctx.lineTo(-12*S,4*S);ctx.lineTo(12*S,4*S);ctx.lineTo(22*S,-12*S+fl);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,9*S,0,6.3);ctx.fill();ctx.fillStyle='#10002a';ctx.fillRect(-4*S,-2*S,3*S,3*S);ctx.fillRect(2*S,-2*S,3*S,3*S);
 }
 ctx.restore();
}
function draw(){
 const nt=(Math.sin((P?dist:0)/(5000*S)-1.2)+1)/2;
 const L=(a,b)=>{const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return 'rgb('+pa.map((v,i)=>Math.round(v+(pb[i]-v)*nt)).join()+')';};
 const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,L('#0a1230','#03060f'));gr.addColorStop(.5,L('#122a52','#0a1430'));gr.addColorStop(.85,L('#1d4666','#102542'));gr.addColorStop(1,L('#285b73','#17334f'));
 ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
 const sx=W*.68,sy=H*.5,sr=Math.min(W,H)*.2;
 ctx.fillStyle='rgba(170,215,230,.16)';ctx.beginPath();ctx.arc(sx,sy,sr,0,6.3);ctx.fill();
 if(nt>.3){ctx.fillStyle='rgba(255,255,255,'+Math.min(1,(nt-.3)*1.6)+')';for(let i=0;i<45;i++)ctx.fillRect((i*173.3)%W,(i*91.7)%(H*.55),i%3?2:3,i%3?2:3);}
 const d=P?dist:t*60;
 const sv=dist;dist=d;
 ridge(.05,'#143452',H*.72,H*.22,.004,.011);ridge(.12,'#0e2743',H*.78,H*.16,.007,.019);
 city(.25,'#091b31');
 dist=sv;
 {const sn=SEAS==='fireflies'?26:SEAS==='lanterns'?14:55;ctx.save();for(let i=0;i<sn;i++){const sd=i*127.1,fy=SEAS==='lanterns'?-34-(i%3)*12:60+(i%5)*20;let x=(sd*7.3-t*(SEAS==='petals'?60:18)+Math.sin(t*.8+i)*30)%W,y=SEAS==='fireflies'?(sd*3.1)%(H*.7)+Math.sin(t+i)*20+30:(sd*3.1+t*fy)%(H+40);if(x<0)x+=W;if(y<0)y+=H+40;
 if(SEAS==='snow'){ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(x,y,(1.2+i%3)*S,0,6.3);ctx.fill();}
 else if(SEAS==='petals'){ctx.fillStyle='rgba(255,170,205,.85)';ctx.beginPath();ctx.ellipse(x,y,4*S,2.2*S,t+i,0,6.3);ctx.fill();}
 else{const c=SEAS==='lanterns'?'#ffb347':'#e8ff6a';ctx.globalAlpha=SEAS==='fireflies'?.5+.5*Math.sin(t*3+i):.9;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,(SEAS==='lanterns'?5:2.5)*S,0,6.3);ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=1;}}ctx.restore();}
 ctx.fillStyle='#050b17';ctx.fillRect(0,GY,W,H-GY);ctx.fillRect(0,0,W,CY);
 ctx.fillStyle='#35e0c4';ctx.fillRect(0,GY,W,4*S);ctx.fillRect(0,CY-4*S,W,4*S);
 const off=(d*1)%(70*S);ctx.fillStyle='#1c3b5c';
 for(let x=-off;x<W;x+=70*S){ctx.fillRect(x,GY+16*S,34*S,4*S);ctx.beginPath();ctx.moveTo(x,CY-4*S);ctx.lineTo(x+14*S,CY+18*S);ctx.lineTo(x+28*S,CY-4*S);ctx.fill();}
 if(state==='menu'||!P)return;
 ctx.save();if(shake>.5)ctx.translate(rnd(-shake,shake),rnd(-shake,shake));
 if(P.dy>0){const z=1+.25*Math.min(1,(1.4-P.dy)*2),zy=P.y-g*28*S;ctx.translate(P.x,zy);ctx.scale(z,z);ctx.translate(-P.x,-zy);}
 for(const o of obs)drawObs(o);
 for(const c of coins){const b=Math.abs(Math.cos(t*6+c.ph));ctx.fillStyle='#ffc43d';ctx.shadowColor='#ffc43d';ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(c.x,c.y,9*S*(.3+.7*b),9*S,0,0,6.3);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#3a2400';ctx.lineWidth=2*S;ctx.stroke();}
 for(const p of pows){const cl={star:'#ffe14d',mag:'#ff4d8d',heart:'#ff5a3c'}[p.k],by=p.y+Math.sin(p.ph)*6*S;ctx.shadowColor=cl;ctx.shadowBlur=18;ctx.fillStyle=cl;ctx.beginPath();ctx.arc(p.x,by,15*S,0,6.3);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#2a1450';ctx.font='bold '+Math.round(16*S)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText({star:'★',mag:'U',heart:'♥'}[p.k],p.x,by+1);ctx.textBaseline='alphabetic';}
 if(boss)drawBoss();
 for(const b of bolts){ctx.strokeStyle='#fff6a0';ctx.shadowColor='#fff6a0';ctx.shadowBlur=20;ctx.lineWidth=4*S;ctx.beginPath();let bx=b.x,by=0;ctx.moveTo(bx,by);while(by<b.y){by+=Math.max(14*S,(b.y-by)/4);bx=by<b.y?b.x+rnd(-16,16)*S:b.x;ctx.lineTo(bx,by);}ctx.stroke();ctx.shadowBlur=0;}
 for(const f of fb){if(f.dl>0){ctx.fillStyle='#ff9a3c';ctx.globalAlpha=.5+.5*Math.sin(t*30);ctx.beginPath();ctx.moveTo(f.x-9*S,f.y-g*4*S);ctx.lineTo(f.x+9*S,f.y-g*4*S);ctx.lineTo(f.x,f.y+g*14*S);ctx.fill();ctx.globalAlpha=1;continue;}if(f.c){ctx.save();ctx.shadowColor=f.c;ctx.shadowBlur=16;ctx.fillStyle=f.c;ctx.strokeStyle='#fff';ctx.lineWidth=2*S;ctx.beginPath();ctx.arc(f.x,f.y,(f.sw?10:13)*S,0,6.3);ctx.fill();ctx.stroke();ctx.fillStyle='#150a28';ctx.beginPath();ctx.arc(f.x,f.y,4*S,0,6.3);ctx.fill();ctx.restore();continue;}if(f.bl){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(t*18);ctx.shadowColor='#35e0c4';ctx.shadowBlur=18;ctx.fillStyle='#7dfff0';ctx.strokeStyle='#ffffff';ctx.lineWidth=2*S;ctx.beginPath();for(let i=0;i<8;i++){const rr=i%2?5*S:16*S,a=i*Math.PI/4;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();continue;}ctx.shadowColor='#ff7a3c';ctx.shadowBlur=18;ctx.fillStyle='#ff4a1c';ctx.beginPath();ctx.arc(f.x,f.y,13*S,0,6.3);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#ffffff';ctx.lineWidth=2*S;ctx.stroke();ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(f.x,f.y,6*S,0,6.3);ctx.fill();}
 for(const s of stars){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.fillStyle='#e8f1ff';ctx.beginPath();for(let i=0;i<8;i++){const rr=i%2?3*S:10*S,a=i*Math.PI/4;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();ctx.strokeStyle='#02040a';ctx.lineWidth=3*S;ctx.stroke();ctx.fill();ctx.restore();}
 if(P.star>0){ctx.save();ctx.shadowColor='hsl('+(t*600%360)+',100%,60%)';ctx.shadowBlur=30;}
 if(!(inv>0&&Math.floor(t*16)%2===0))ninja();
 if(P.star>0)ctx.restore();
 if(P.shield){ctx.strokeStyle='rgba(125,249,255,.85)';ctx.lineWidth=3*S;ctx.beginPath();ctx.arc(P.x,P.y-g*28*S,30*S,0,6.3);ctx.stroke();}
 ctx.save();ctx.translate(fox.x,fox.y);ctx.scale(1,g);ctx.fillStyle='#ff9a3c';ctx.beginPath();ctx.ellipse(0,0,12*S,9*S,0,0,6.3);ctx.fill();ctx.beginPath();ctx.moveTo(3*S,-6*S);ctx.lineTo(8*S,-17*S);ctx.lineTo(12*S,-5*S);ctx.fill();const tw=Math.sin(t*12)*5*S;ctx.beginPath();ctx.moveTo(-10*S,0);ctx.quadraticCurveTo(-22*S,-8*S+tw,-27*S,2*S+tw);ctx.quadraticCurveTo(-18*S,7*S,-10*S,4*S);ctx.fill();ctx.fillStyle='#2a1450';ctx.fillRect(6*S,-3*S,2.5*S,2.5*S);ctx.restore();
 for(const p of parts){ctx.globalAlpha=Math.max(0,p.l/p.m);ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.s,p.s);}
 ctx.globalAlpha=1;ctx.restore();
 if(flash>.02){ctx.fillStyle='rgba(255,255,255,'+flash+')';ctx.fillRect(0,0,W,H);}
 const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(20,6,40,0)');vg.addColorStop(1,'rgba(20,6,40,.45)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 if(ST&&state==='play'){ctx.fillStyle='rgba(8,4,28,.22)';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(190,215,255,.3)';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<60;i++){const x=((i*97.3-t*260)%(W+80)+W+80)%(W+80),y=((i*53.7+t*900)%(H+40))-20;ctx.moveTo(x,y);ctx.lineTo(x-8,y+22);}ctx.stroke();}
 const sp=Math.min(1,t/60);if(state==='play'&&sp>.2){ctx.fillStyle='rgba(255,244,230,.22)';for(let i=0;i<14;i++){const y=(i*137.5)%H,x=W-((t*(1100+i*70)*S+i*211)%(W+240))+120;ctx.fillRect(x,y,(40+sp*90)*S,1.5);}}
 if(cd>0&&state==='play'){ctx.textAlign='center';ctx.globalAlpha=.4+.6*(cd%1);ctx.font=Math.round(120*S)+'px Bangers,Impact,sans-serif';ctx.lineWidth=7;ctx.strokeStyle='#2a1450';ctx.fillStyle='#ffc43d';ctx.strokeText(Math.ceil(cd),W/2,H*.55);ctx.fillText(Math.ceil(cd),W/2,H*.55);ctx.globalAlpha=1;}
 ctx.textAlign='center';
 for(const x of texts){ctx.globalAlpha=Math.min(1,x.l*2);ctx.fillStyle=x.c;ctx.font='bold '+Math.round(16*S)+'px system-ui';ctx.fillText(x.s,x.x,x.y);}
 ctx.globalAlpha=1;
 const fs=Math.max(20,Math.round(30*S)),yb=Math.max(CY*.5+fs*.35,W<600?56+fs:0),hy=yb-fs*.35;
 ctx.fillStyle='rgba(24,10,44,.55)';ctx.beginPath();ctx.roundRect(8,yb-fs*1.05,Math.max(200,fs*(WK?10.5:8)),fs*1.9+8,12);ctx.fill();
 ctx.font=fs+'px Bangers,Impact,sans-serif';ctx.textAlign='left';ctx.fillStyle='#fff4e6';ctx.fillText(score,16,hy+fs*.35);
 ctx.font=Math.round(fs*.6)+'px system-ui';ctx.fillStyle='#ffd9a8';ctx.fillText('Round '+(P.rd||1)+'   Best '+best+'   Coins '+coinN+(WK?'  (2x bank!)':''),16,hy+fs*.35+Math.round(fs*.7));
 ctx.fillStyle='rgba(24,10,44,.55)';ctx.beginPath();ctx.roundRect(W-24-3*fs*1.1,yb-fs*1.05,3*fs*1.1+16,fs*1.5,12);ctx.fill();
 ctx.textAlign='right';ctx.font=fs+'px system-ui';
 for(let j=0;j<3;j++){ctx.fillStyle=j<lives?'#ff5a3c':'rgba(255,255,255,.2)';ctx.fillText('♥',W-18-(2-j)*fs*1.1,yb);}
 ctx.textAlign='left';ctx.font=Math.round(fs*.8)+'px system-ui';ctx.fillStyle='#e8f1ff';ctx.fillText('✦'.repeat(ammo),16,H-GY>0?GY+(H-GY)*.6:H-16);
 if(msgT>0){ctx.textAlign='center';ctx.globalAlpha=Math.min(1,msgT);ctx.font=Math.round(44*S)+'px Bangers,Impact,sans-serif';ctx.lineWidth=5;ctx.strokeStyle='#2a1450';ctx.fillStyle='#ffc43d';ctx.strokeText(msg,W/2,H*.4);ctx.fillText(msg,W/2,H*.4);ctx.globalAlpha=1;}
 if(cine>0&&P)drawCine();
}

let pb=[];
function pad(){try{const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(Boolean);if(!gp)return;const b=gp.buttons,dn=i=>b[i]&&b[i].pressed,cur=[dn(0)||dn(12),dn(1)||dn(13)||(gp.axes[1]||0)>.6,dn(2)||dn(5)||dn(7),dn(9)];
 if(cur[0]&&!pb[0]){if(state==='play')jump();else if(state==='pause')resume();else if(state==='revive')document.getElementById('go').click();else if(performance.now()-overAt>600)start();}
 if(cur[1]&&!pb[1])holdSlide('pad',true);else if(!cur[1]&&pb[1])holdSlide('pad',false);if(cur[2]&&!pb[2])throwStar();
 if(cur[3]&&!pb[3]){if(state==='play')pause();else if(state==='pause')resume();}
 pb=cur;}catch(e){}}
function loop(ts){requestAnimationFrame(loop);pad();
 const dt=Math.min(.033,(ts-last)/1000||0);last=ts;
 try{if(state==='play'){if(cd>0)cd-=dt;else if(cine>0){const o=CINE-cine;cine-=dt;t+=dt;for(const [at,f] of [[1,220],[1.7,300],[2.25,400],[2.8,520],[3,800]])if(o<at&&o+dt>=at){beep(f,.18,'square',.07);beep(70,.3,'sawtooth',.08);}}else{update(dt*(P.dy>0?.3:1));if(P.dy>0){P.dy-=dt;if(P.dy<=0)end();}}}else if(state!=='pause'&&state!=='revive')t+=dt;}catch(e){console.error(e);}
 try{draw();}catch(e){console.error(e);}
}
requestAnimationFrame(loop);

cv.addEventListener('pointerdown',e=>{e.preventDefault();jump();});
bs.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{bs.setPointerCapture(e.pointerId)}catch(x){}holdSlide('btn',true);});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])bs.addEventListener(ev,()=>holdSlide('btn',false));
bs.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='arrowdown'||k==='s')holdSlide('key',false);});
addEventListener('blur',()=>{for(const k in hold)holdSlide(k,false);});
for(const [b,f] of [[bt,throwStar]])b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f();});
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(['arrowup','arrowdown',' '].includes(k))e.preventDefault();
 if(e.repeat||e.target.tagName==='INPUT')return;
 if(k==='p'||k==='escape'){if(state==='play')pause();else if(state==='pause')resume();return;}
 if(k==='m'){bm.click();return;}
 if(k===' '||k==='arrowup'||k==='w'){if(state==='play')jump();else if(state==='pause')resume();else if(state==='revive'){if(e.target.tagName!=='BUTTON')document.getElementById('go').click();}else if(e.target.tagName!=='BUTTON'&&performance.now()-overAt>600)start();}
 else if(k==='arrowdown'||k==='s')holdSlide('key',true);
 else if(k==='x'||k==='f'||k==='z'||k==='shift')throwStar();
});
document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden)pause();});
document.getElementById('rm').onclick=()=>{selR--;renderRd();};document.getElementById('rp').onclick=()=>{selR++;renderRd();};selR=Math.min(50,meta.ur||1);renderRd();
})();
