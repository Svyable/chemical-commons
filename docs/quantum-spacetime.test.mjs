// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {states,components,density,psi} from './quantum-model.mjs';
import {physicalTime,waveAtTime,spacetimeField,frameTimes,wrapPhase,latticeJitter,halfSpaceProbability} from './quantum-spacetime.mjs';
const close=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t,a+' vs '+b);
test('physical scaled time and hydrogen energy gaps, wrap only the control phase',()=>{
 close(physicalTime('1s',2*Math.PI),2*Math.PI);close(physicalTime('2p:1',2*Math.PI),8*Math.PI);
 close(physicalTime('3d:2',2*Math.PI),18*Math.PI);close(physicalTime('mix',2*Math.PI),8*Math.PI/3);
 const ts=frameTimes('mix',Math.PI);close(ts[1].tau-ts[0].tau,2*Math.PI/3);close(ts[2].tau-ts[1].tau,2*Math.PI/3);
 close(wrapPhase(-Math.PI/2),3*Math.PI/2);assert.throws(()=>physicalTime('mix',NaN));
});
test('stationary density constant under physical phase, exact node has no hue',()=>{
 for(const s of states.filter(x=>x.id!=='mix')){
  const p=components(s.id,1,2,3),f0=spacetimeField(s.id,p,0);
  for(const t of [-7,1,2,9])close(density(waveAtTime(s.id,p,t)),f0.density);
 }
 const node=spacetimeField('2p:1',components('2p:1',0,0,2),1);assert.equal(node.density,0);assert.equal(node.phase,null);
 const s=spacetimeField('1s',components('1s',0,0,0),Math.PI/2);close(s.phase,Math.PI/2);
});
test('coherent hydrogen interference relative time, probability changes but repeats per period',()=>{
 const p=components('mix',1,0,0),a=spacetimeField('mix',p,0),b=spacetimeField('mix',p,Math.PI);
 assert.notEqual(a.density,b.density);close(a.density,spacetimeField('mix',p,2*Math.PI).density);
 close(b.density,density(psi('mix',1,0,0,Math.PI)));
 const tri=frameTimes('mix',0).map(f=>spacetimeField('mix',p,f.phase));close(tri[0].density,tri[2].density);
});
test('deterministic stratified jitter bounded in each cell and independent of time',()=>{
 const x=[];for(let i=0;i<10;i++)for(let j=0;j<8;j++)for(let k=0;k<6;k++)for(let a=0;a<3;a++){const v=latticeJitter(i,j,k,a);assert.ok(v>=-.35&&v<.35);assert.equal(v,latticeJitter(i,j,k,a));x.push(v);}
 assert.ok(new Set(x).size>1000);
});

test('coherent fixed world detector has sharp 19/54 to 35/54 range; incoherent midpoint constant',()=>{
 close(halfSpaceProbability('mix',0).coherent,19/54);
 close(halfSpaceProbability('mix',Math.PI).coherent,35/54);
 close(halfSpaceProbability('mix',Math.PI/2).coherent,.5);
 assert.equal(halfSpaceProbability('mix',0).incoherent,.5);
 for(const s of states.filter(x=>x.id!=='mix'))close(halfSpaceProbability(s.id,1.2).coherent,.5);
 // Direct hemispherical quadrature, independent of the analytical formula.
 const R=50,N=360,U=24,A=16,dr=R/N,du=1/U,dphi=2*Math.PI/A;
 const w=(i,n)=>i===0||i===n?1:i%2?4:2;
 for(const theta of [0,Math.PI/3,Math.PI]){
  let total=0;
  for(let i=1;i<=N;i++)for(let j=0;j<=U;j++){
   const r=i*dr,u=j*du,x=r*u,t=r*Math.sqrt(1-u*u);
   for(let k=0;k<A;k++){const p=k*dphi;total+=w(i,N)*w(j,U)*r*r*density(psi('mix',x,t*Math.cos(p),t*Math.sin(p),theta))}
  }
  close(total*dr*du*dphi/9,halfSpaceProbability('mix',theta).coherent,.0005);
 }
});
test('coherent density is the phase-zero field rotated +θ in world z; camera is absent',()=>{
 for(const theta of [0,.2,1.3,Math.PI,5]){
  for(const [x,y,z] of [[1,2,3],[-2,1,.4],[0,0,1],[.2,-.1,0]]){
   const xp=x*Math.cos(theta)+y*Math.sin(theta),yp=-x*Math.sin(theta)+y*Math.cos(theta);
   close(density(psi('mix',x,y,z,theta)),density(psi('mix',xp,yp,z,0)));
  }
 }
});
