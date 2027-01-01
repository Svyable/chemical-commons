// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {states,stateFor,components,atPhase,density,psi,displayScale,quantumURL} from './quantum-model.mjs';
const close=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t, String(a)+' vs '+String(b));
test('complete n≤3 basis (14 states) and one normalized coherent mixture',()=>{
 assert.equal(states.length,15);assert.equal(new Set(states.map(s=>s.id)).size,15);
 for(const n of [1,2,3])assert.equal(states.filter(s=>s.n===n).length,n*n);
 assert.equal(stateFor('not-present').id,'2p:1');assert.throws(()=>components('1s',NaN,0,0));
});
test('radial and angular nodes, known values, azimuthal torus symmetry',()=>{
 close(density(psi('1s',0,0,0)),1/Math.PI);
 close(density(psi('2s',2,0,0)),0);close(density(psi('3s',(9-3*Math.sqrt(3))/2,0,0)),0);
 close(density(psi('3s',(9+3*Math.sqrt(3))/2,0,0)),0);
 close(density(psi('3p:0',0,0,6)),0);
 close(density(psi('2p:0',2,1,0)),0);
 close(density(psi('2p:1',0,0,4)),0);close(density(psi('3d:2',0,0,8)),0);
 close(density(psi('3d:0',Math.sqrt(2),0,1)),0);
 for(const s of states.filter(s=>s.m!==null&&s.l>0)){
  const d=density(psi(s.id,2,0,1));
  for(const a of [0.1,0.9,2.4,5.1])close(density(psi(s.id,2*Math.cos(a),2*Math.sin(a),1)),d);
 }
});
test('stationary global phase changes argument, not density; mix changes density',()=>{
 for(const s of states.filter(s=>s.id!=='mix')){
  for(const p of [[0,0,0],[1,2,3],[2,-4,1],[0,2,1]]){
   const c=components(s.id,...p),d=density(atPhase(c,0));
   for(const t of [0,1,Math.PI,5.1,2*Math.PI])close(density(atPhase(c,t)),d);
  }
 }
 assert.notEqual(density(psi('mix',1,0,0,0)),density(psi('mix',1,0,0,Math.PI)));
 close(density(psi('mix',1,0,0,0)),density(psi('mix',1,0,0,2*Math.PI)));
 close(density(psi('mix',1,0,0,0)),density(psi('mix',0,1,0,Math.PI/2)));
});
test('three-dimensional probability integrals ≈1 on finite radius 75 under controlled spherical quadrature',()=>{
 const N=500,U=24,A=12,R=75,dr=R/N,du=2/U,dphi=2*Math.PI/A;
 // Composite Simpson in r and cos(polar angle); uniform periodic azimuth.
 const sw=(i,n)=>i===0||i===n?1:i%2?4:2;
 for(const s of states){
  for(const theta of s.id==='mix'?[0,1.3,Math.PI]:[0]){
   let total=0;
   for(let i=0;i<=N;i++){
    const r=i*dr; if(r===0)continue;
    for(let j=0;j<=U;j++){
     const u=-1+j*du,t=r*Math.sqrt(Math.max(0,1-u*u)),z=r*u;
     for(let k=0;k<A;k++){
      const p=k*dphi;total+=sw(i,N)*sw(j,U)*r*r*density(psi(s.id,t*Math.cos(p),t*Math.sin(p),z,theta));
     }
    }
   }
   const integral=total*dr*du*dphi/9;
   assert.ok(Math.abs(integral-1)<.002, s.id+' at '+theta+': '+integral);
  }
 }
});
test('fixed positive visualization scales and share-state preserve unrelated params',()=>{
 for(const s of states)assert.ok(displayScale(s.id)>0);
 const u=quantumURL('https://example.org/?n=64&molecule=2519#quantum','3d:2','density-slice');
 assert.equal(u.searchParams.get('orbital'),'3d:2');assert.equal(u.searchParams.get('qview'),'density-slice');assert.equal(u.searchParams.get('n'),'64');assert.equal(u.searchParams.get('molecule'),'2519');
});
