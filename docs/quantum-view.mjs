// SPDX-License-Identifier: 0BSD
import {states,stateFor,defaultState,components,atPhase,density,phaseOf,displayScale,describe,quantumURL} from './quantum-model.mjs';
import {surface} from './quantum-surface.mjs';
import {physicalTime,waveAtTime,frameTimes,wrapPhase,latticeJitter,halfSpaceProbability} from './quantum-spacetime.mjs';
const $=id=>document.getElementById(id),TAU=2*Math.PI;
const modes={'spacetime':'Spacetime · 3D + scaled time','phase-surface':'Phase-colored isodensity surface','density-surface':'Probability isodensity surface','phase-cloud':'Phase-colored cloud','density-cloud':'Probability cloud','phase-slice':'Phase-colored slice','density-slice':'Probability slice'};
const option=(value,text)=>{const e=document.createElement('option');e.value=value;e.textContent=text;return e};
export function initQuantum(){
 const canvas=$('quantum-canvas'),select=$('quantum-state'),modeSelect=$('quantum-view'),dial=$('quantum-phase'),play=$('quantum-play'),reset=$('quantum-reset'),levelDial=$('quantum-level'),turns=[...document.querySelectorAll('[data-qturn]')],snapshots=[...document.querySelectorAll('[data-qframe]')];
 try{
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('Canvas unavailable');
  const q=new URL(location.href).searchParams,rm=matchMedia('(prefers-reduced-motion: reduce)'),timeUI=$('quantum-spacetime-strip'),timeValue=$('quantum-time-value'),detector=$('quantum-detector');
  const hasTimeUI=Boolean(timeUI&&timeValue&&detector&&snapshots.length===3);
  let s=stateFor(q.get('orbital')||defaultState),mode=Object.hasOwn(modes,q.get('qview'))?q.get('qview'):'phase-surface';
  if(mode==='spacetime'&&!hasTimeUI)mode='phase-surface';
  const initYaw=.48,initPitch=.54;let yaw=initYaw,pitch=initPitch,theta=0,playing=false,visible=false,frame=0,last=0,drag=null,scale=1,samples=[],mesh=null,projected=null,cacheKey='',level=55;
  if(q.has('qlevel')&&Number.isInteger(Number(q.get('qlevel')))&&Number(q.get('qlevel'))>=1&&Number(q.get('qlevel'))<=80)level=Number(q.get('qlevel'));
  let pendingLevel=0;
  select.replaceChildren(...states.map(a=>option(a.id,a.name)));modeSelect.replaceChildren(...Object.entries(modes).filter(([k])=>k!=='spacetime'||hasTimeUI).map(([k,v])=>option(k,v)));
  for(const e of [select,modeSelect,dial,play,reset,...turns])e.disabled=false;
  const isSlice=()=>mode.endsWith('slice'),isPhase=()=>mode.startsWith('phase')||mode==='spacetime',isSpaceTime=()=>mode==='spacetime',isSurface=()=>mode.endsWith('surface');
  function makeSurface(){mesh=surface(s.id,level/100,56,64,scale);projected=null;cacheKey='';}
  function makeCloud(){
   samples=[];const n=30,R=s.radius,step=2*R/n;
   for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=0;k<=n;k++){
    const jitter=a=>isSpaceTime()?latticeJitter(i,j,k,a):0;
    const x=-R+(i+jitter(0))*step,y=-R+(j+jitter(1))*step,z=-R+(k+jitter(2))*step;if(Math.hypot(x,y,z)>R)continue;
    const parts=components(s.id,x,y,z),cap=parts.length===2?(Math.sqrt(density(parts[0]))+Math.sqrt(density(parts[1])))**2/2:density(parts[0]);
    if(cap/scale<.0018)continue;samples.push({x,y,z,parts});
   }
  }
  function rotation(x,y,z){
   const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),xx=x*cy+z*sy,zz=-x*sy+z*cy;
   return [xx,y*cp-zz*sp,y*sp+zz*cp];
  }
  function inverse(x,y,z){
   const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),yy=y*cp+z*sp,zz=-y*sp+z*cp;
   return [x*cy-zz*sy,yy,x*sy+zz*cy];
  }
  function hue(a){return (190+360*((phaseOf(a)+Math.PI)/TAU))%360}
  function color(a,w){return isPhase()?'hsla('+hue(a)+',88%,'+(48+18*w)+'%,'+w+')':'hsla('+(202-40*w)+',88%,'+(39+44*w)+'%,'+w+')'}
  function drawSurface(centerX,centerY,px,R){
   const key=[yaw,pitch,centerX,centerY,px,R].join(',');
   if(!projected||cacheKey!==key){
    cacheKey=key;projected=[];
    for(const f of mesh.facets){
     const n=rotation(...f.normal),center=rotation(...f.center);
     if(n[0]*(-center[0])+n[1]*(-center[1])+n[2]*(6*R-center[2])<=0)continue;
     const pts=f.vertices.map(v=>{const [x,y,z]=rotation(...v),p=1/(1-z/(6*R));return [centerX+px*x*p,centerY-px*y*p]});
     const light=Math.max(0,-.42*n[0]+.58*n[1]+.70*n[2]);
     projected.push({pts,depth:center[2],light,parts:f.parts});
    }
    projected.sort((a,b)=>a.depth-b.depth);
   }
   ctx.globalCompositeOperation='source-over';ctx.lineWidth=.8;
   for(const f of projected){
    const h=isPhase()?hue(atPhase(f.parts,theta)):172;
    const color='hsl('+h+',83%,'+(23+50*f.light)+'%)';ctx.fillStyle=color;ctx.strokeStyle=color;
    ctx.beginPath();ctx.moveTo(...f.pts[0]);for(const p of f.pts.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fill();ctx.stroke();
   }
  }
  function drawTimeStrip(){
   const times=frameTimes(s.id,theta);
   for(const [i,button] of snapshots.entries()){
    const c=button.querySelector('canvas'),mini=c.getContext('2d',{alpha:false});if(!mini)continue;
    const W=c.width,H=c.height,X=W/2,Y=H/2,R=s.radius,px=Math.min(W,H)*.45/R,t=times[i];
    mini.globalCompositeOperation='source-over';mini.fillStyle='#080f20';mini.fillRect(0,0,W,H);
    mini.strokeStyle='#395574';mini.beginPath();mini.arc(X,Y,Math.min(W,H)*.45,0,TAU);mini.stroke();
    mini.globalCompositeOperation='lighter';
    for(let k=0;k<samples.length;k+=3){
     const p=samples[k],a=waveAtTime(s.id,p.parts,t.tau),w=Math.min(1,Math.sqrt(density(a)/scale));if(w<.04)continue;
     const [x,y,z]=rotation(p.x,p.y,p.z),d=1/(1-z/(6*R));
     mini.fillStyle=color(a,Math.min(.74,w*.6));mini.beginPath();mini.arc(X+x*px*d,Y-y*px*d,Math.max(.7,1.1*d),0,TAU);mini.fill();
    }
    mini.globalCompositeOperation='source-over';$('quantum-frame-'+i).textContent='τ '+t.tau.toFixed(2);
    button.setAttribute('aria-label',(i===0?'Earlier':i===1?'Current':'Later')+' snapshot at scaled time '+t.tau.toFixed(2));
   }
  }
  function updateTime(){
   if(!isSpaceTime())return;
   const tau=physicalTime(s.id,theta),period=physicalTime(s.id,TAU);
   $('quantum-time-value').textContent='τ = '+tau.toFixed(3)+' / '+period.toFixed(3)+' per cycle · '+(s.id==='mix'?'ΔE/Ry = 3/4 · relative interference':'Eₙ/Ry = −1/'+s.n**2+' · density invariant');
   const p=halfSpaceProbability(s.id,theta);$('quantum-coherent-value').textContent=(100*p.coherent).toFixed(2)+'%';$('quantum-coherent-bar').style.width=(100*p.coherent)+'%';$('quantum-incoherent-value').textContent=(100*p.incoherent).toFixed(2)+'%';$('quantum-detector-label').textContent=s.id==='mix'?'Coherent state':'Stationary state';$('quantum-detector-formula').textContent=s.id==='mix'?'P(x>0) = 1/2 − (4/27) cos θ. Density rotates in world space about z; the view camera is independent.':'P(x>0) = 1/2 for this stationary axisymmetric density; global phase cannot change it.';
  }
  function fit(){
   const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5),w=Math.max(260,Math.round(rect.width*dpr)),h=Math.round(w*13/15);
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  }
  function draw(){
   fit();const W=canvas.width,H=canvas.height,centerX=W/2,centerY=H/2,rad=Math.min(W,H)*.455,R=s.radius,viewR=isSurface()&&mesh?.segments.length?Math.max(.3,Math.max(...mesh.segments.flat().map(([r,z])=>Math.hypot(r,z)))*1.17):R,px=rad/viewR;
   ctx.globalCompositeOperation='source-over';ctx.fillStyle='#080f20';ctx.fillRect(0,0,W,H);
   const bg=ctx.createRadialGradient(centerX,centerY,0,centerX,centerY,rad);
   bg.addColorStop(0,'#192942');bg.addColorStop(1,'#080f20');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
   ctx.strokeStyle='#34506e';ctx.lineWidth=.8;ctx.setLineDash([2,8]);ctx.beginPath();ctx.arc(centerX,centerY,rad,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(centerX,centerY,rad/2,0,TAU);ctx.stroke();ctx.setLineDash([]);
   ctx.strokeStyle='#34506e77';ctx.beginPath();ctx.moveTo(centerX-rad,centerY);ctx.lineTo(centerX+rad,centerY);ctx.moveTo(centerX,centerY-rad);ctx.lineTo(centerX,centerY+rad);ctx.stroke();
   if(isSurface()&&mesh){drawSurface(centerX,centerY,px,R);}
   else if(isSlice()){
    const n=100,step=2*R/n,p=step*px;ctx.globalCompositeOperation='screen';
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     const u=-R+(i+.5)*step,v=-R+(j+.5)*step;if(u*u+v*v>R*R)continue;
     const a=atPhase(components(s.id,...inverse(u,v,0)),theta),w=Math.min(1,Math.sqrt(density(a)/scale));if(w<.009)continue;
     ctx.fillStyle=color(a,w);ctx.fillRect(centerX+u*px-p/2,centerY-v*px-p/2,p+1,p+1);
    }
   }else{
    ctx.globalCompositeOperation='lighter';
    const size=Math.max(1.1,W/320);
    for(const p of samples){
     const a=isSpaceTime()?waveAtTime(s.id,p.parts,physicalTime(s.id,theta)):atPhase(p.parts,theta),w=Math.min(1,Math.sqrt(density(a)/scale));if(w<.02)continue;
     const [x,y,z]=rotation(p.x,p.y,p.z),perspective=1/(1-z/(6*R)),alpha=Math.min(.55,w*.33);
     ctx.fillStyle=color(a,alpha);ctx.beginPath();ctx.arc(centerX+x*px*perspective,centerY-y*px*perspective,size*perspective*(.7+.7*w),0,TAU);ctx.fill();
    }
   }
   ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#c7e9f3a0';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(centerX-4,centerY);ctx.lineTo(centerX+4,centerY);ctx.moveTo(centerX,centerY-4);ctx.lineTo(centerX,centerY+4);ctx.stroke();
   ctx.fillStyle='#accadd';ctx.font=Math.max(10,W/56)+'px monospace';ctx.fillText(isSpaceTime()?'3D FIELD · τ = '+physicalTime(s.id,theta).toFixed(2):isSurface()?'ISODENSITY SURFACE · FITTED VIEW':isSlice()?'PLANE THROUGH NUCLEUS':'SPHERICAL WINDOW',12,H-12);
   $('quantum-orientation').textContent=Math.round(yaw*180/Math.PI)+'° / '+Math.round(pitch*180/Math.PI)+'°';if(isSpaceTime()){updateTime();drawTimeStrip()}
  }
  function updateDial(){dial.value=String(Math.round(theta*180/Math.PI)%360);$('quantum-phase-output').textContent=(theta/TAU).toFixed(2)+' turn';}
  function tick(t){frame=0;if(!playing||!visible)return;if(!last)last=t;
   if(t-last>=(isSpaceTime()?95:40)){theta=(theta+(t-last)*TAU/7000)%TAU;last=t;updateDial();if(isPhase()||s.id==='mix')draw()}
   frame=requestAnimationFrame(tick);
  }
  function schedule(){if(playing&&visible&&!frame){last=0;frame=requestAnimationFrame(tick)}}
  function setPlaying(p){playing=p;play.textContent=p?'Pause':'Play phase';play.setAttribute('aria-pressed',String(p));if(frame){cancelAnimationFrame(frame);frame=0}schedule()}
  function refreshState(){
   if(s.id==='mix'&&isSurface())mode=isPhase()?'phase-cloud':'density-cloud';
   select.value=s.id;modeSelect.value=mode;for(const o of modeSelect.options)o.disabled=s.id==='mix'&&o.value.endsWith('surface');
   scale=displayScale(s.id);if(isSurface())makeSurface();else if(!isSlice())makeCloud();
   if(hasTimeUI){timeUI.hidden=!isSpaceTime();timeValue.hidden=!isSpaceTime();detector.hidden=!isSpaceTime();}for(const b of snapshots)b.disabled=!isSpaceTime();
   levelDial.disabled=!isSurface();levelDial.value=String(level);$('quantum-level-output').textContent=level+'%';
   $('quantum-level-value').textContent=isSurface()?'p = '+mesh.threshold.toExponential(3)+' (dimensionless) · '+(mesh.clipped?'sampled window edge intersects level':'no sampled window-edge clipping'):'Surface threshold inactive in cloud/slice mode.';
   $('quantum-state-label').textContent=s.name;$('quantum-kind').textContent=s.id==='mix'?'Coherent interference':'Stationary |ψ|²';
   $('quantum-equation-detail').textContent=describe(s.id);$('quantum-mode-label').textContent=modes[mode];
   $('quantum-range').textContent=(isSurface()?'Mesh half-window ':'Display radius ')+s.radius+' a₀ · tails omitted';
   $('quantum-status').textContent=states.length+' analytic states · '+(isSpaceTime()?'3D plus scaled time · synchronized snapshots':isSurface()?'numerical constant-density surface':isSlice()?'central cross-section':'deterministic field samples')+' · '+(s.id==='mix'?'relative phase · surface unavailable':isSpaceTime()?'physical global phase · density invariant':'global phase convention');
   $('quantum-color-start').textContent=isSurface()?'Constant density':'Low density';
   $('quantum-color-end').textContent=isPhase()?'Phase wraps 2π':isSurface()?'Lighting only':'High density';
   $('quantum-color-scale').style.background=isPhase()?'linear-gradient(90deg,#58e4f3,#7476f8,#e26dcf,#ffbb63,#7dedb2,#58e4f3)':'linear-gradient(90deg,#0e2944,#3e91dc,#98f0d1)';
   canvas.setAttribute('aria-label',s.name+' '+modes[mode]+'. Hydrogenic probability field, not paths. Rotate with arrow keys.');
   const u=quantumURL(location.href,s.id,mode);u.searchParams.set('qlevel',String(level));history.replaceState(null,'',u);u.hash='quantum';$('quantum-share').href=u.href;updateDial();draw();
  }
  function rotate(dx,dy){yaw=(yaw+dx)%TAU;pitch=(pitch+dy)%TAU;draw()}
  select.addEventListener('change',()=>{s=stateFor(select.value);theta=0;refreshState()});
  modeSelect.addEventListener('change',()=>{mode=Object.hasOwn(modes,modeSelect.value)&&(modeSelect.value!=='spacetime'||hasTimeUI)?modeSelect.value:'phase-surface';refreshState()});
  levelDial.addEventListener('input',()=>{const next=Number(levelDial.value);if(!isSurface()||!Number.isFinite(next))return;level=next;if(pendingLevel)cancelAnimationFrame(pendingLevel);pendingLevel=requestAnimationFrame(()=>{pendingLevel=0;refreshState()});});
  for(const [i,b] of snapshots.entries())b.addEventListener('click',()=>{if(!isSpaceTime())return;setPlaying(false);theta=wrapPhase(frameTimes(s.id,theta)[i].phase);updateDial();draw()});
  dial.addEventListener('input',()=>{setPlaying(false);theta=Number(dial.value)*Math.PI/180;$('quantum-phase-output').textContent=(theta/TAU).toFixed(2)+' turn';draw()});
  play.addEventListener('click',()=>setPlaying(!playing));
  reset.addEventListener('click',()=>{setPlaying(false);yaw=initYaw;pitch=initPitch;theta=0;updateDial();draw()});
  for(const b of turns)b.addEventListener('click',()=>{const [x,y]=b.dataset.qturn.split(',').map(Number);rotate(x*.2,y*.2)});
  canvas.addEventListener('keydown',e=>{const dirs={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]};if(dirs[e.key]){e.preventDefault();rotate(...dirs[e.key])}});
  canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY];rotate(dx*.012,dy*.012)});
  const cancel=()=>{drag=null};canvas.addEventListener('pointerup',cancel);canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('lostpointercapture',cancel);
  new ResizeObserver(()=>draw()).observe(canvas);
  new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(!visible&&frame){cancelAnimationFrame(frame);frame=0}schedule()}).observe(canvas);
  rm.addEventListener('change',e=>{if(e.matches)setPlaying(false)});
  refreshState();setPlaying(!rm.matches);
 }catch(e){
  $('quantum-status').textContent='Interactive renderer unavailable; analytic source and evidence boundary remain available.';
  for(const el of [select,modeSelect,dial,play,reset,levelDial,...turns,...snapshots])el.disabled=true;
 }
}
initQuantum();
