// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {states,psi,density,displayScale} from './quantum-model.mjs';
import {contour,surface} from './quantum-surface.mjs';
test('all 14 axisymmetric basis contours meet chosen density at every bisected edge point',()=>{
 for(const state of states.filter(s=>s.id!=='mix')){
  const scale=displayScale(state.id);
  for(const fraction of [.01,.2,.55,.8]){
   const m=contour(state.id,fraction,48,scale);assert.ok(m.segments.length>0,state.id+' '+fraction);
   for(const [a,b] of m.segments)for(const [r,z] of [a,b]){
    assert.ok(r>=0&&r<=m.R&&Math.abs(z)<=m.R);
    assert.ok(Math.abs(density(psi(state.id,r,0,z))-m.threshold)<=m.threshold*2e-7+1e-12,state.id);
   }
  }
 }
});
test('2p m±1 has true central hole, identical densities and no window clipping',()=>{
 const a=contour('2p:1',.2),b=contour('2p:-1',.2);
 assert.deepEqual(a.segments,b.segments);assert.equal(a.clipped,false);
 const points=a.segments.flat();assert.ok(Math.min(...points.map(p=>p[0]))>.1);
 assert.ok(Math.min(...points.map(p=>p[1]))<0&&Math.max(...points.map(p=>p[1]))>0);
});
test('1s surface is spherical at analytic radius; 2s has inner and outer disconnected radial shells at 1%',()=>{
 const p=contour('1s',.2),radius=-Math.log(.2)/2;
 for(const [x,z] of p.segments.flat())assert.ok(Math.abs(Math.hypot(x,z)-radius)<1e-7);
 const s=contour('2s',.01,72),r=s.segments.flat().map(([x,z])=>Math.hypot(x,z));
 assert.ok(r.some(x=>x<2)&&r.some(x=>x>2));assert.ok(r.every(x=>Math.abs(x-2)>.05));
});
test('revolved mesh vertices retain level; normals unit, bounded facets, unsupported mix rejected',()=>{
 const m=surface('2p:1',.4,48,48);
 assert.ok(m.facets.length>100&&m.facets.length<20000);
 for(const f of m.facets){assert.ok(Math.abs(Math.hypot(...f.normal)-1)<1e-10);for(const p of f.vertices)assert.ok(Math.abs(density(psi(m.id,...p))-m.threshold)<m.threshold*2e-7+1e-12);}
 for(const args of [['mix',.2],['bad',.2],['1s',0],['1s',1],['1s',.2,2]])assert.throws(()=>contour(...args));
});
