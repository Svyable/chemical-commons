// SPDX-License-Identifier: 0BSD
import test from 'node:test';
import assert from 'node:assert/strict';
import snapshot from './atlas-data.mjs';
import {decode,selected,diagram,validTree,sizeValue,formatInteger,log10ExactLabel,treeLayout} from './model.mjs';
test('sixty-four exact integer counts and trillion checkpoint',()=>{
 const d=decode(snapshot),s=selected(d,36);
 assert.equal(s.count,1295297588128n);assert.equal(s.cumulative,2095006768949n);
 assert.equal(formatInteger(s.count),'1,295,297,588,128');assert.equal(formatInteger(s.cumulative),'2,095,006,768,949');
 assert.equal(selected(d,16).cumulative,18030n);assert.equal(selected(d,16).status,'enumeration-checked');
 assert.equal(selected(d,17).status,'count-only');assert.equal(s.status,'count-only');
 assert.equal(selected(d,64).count,1184616185385310843585573n);
 assert.ok(selected(d,64).count>BigInt(Number.MAX_SAFE_INTEGER));
 assert.ok(Number.isFinite(log10ExactLabel(selected(d,64).count)));
 assert.deepEqual(d.counts.slice(0,16).map(Number),[1,1,1,2,3,5,9,18,35,75,159,355,802,1858,4347,10359]);
});
test('exact viewer scope, no graph export above six',()=>{
 const d=decode(snapshot);
 assert.deepEqual(d.examples.map(p=>p.graphs.length),[1,1,1,2,3,5]);
 assert.equal(d.examples.reduce((n,p)=>n+p.graphs.length,0),13);
 for(const p of d.examples)for(const [i,g] of p.graphs.entries()){
   assert.ok(validTree(p.n,g.edges));assert.equal(diagram(d,p.n,i).edges.length,p.n-1);
   const pos=treeLayout(p.n,g.edges);assert.equal(pos.length,p.n);
   assert.ok(pos.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=320&&p.y>=0&&p.y<=232));
 }
 for(const n of [0,7,16,17,36,64])assert.throws(()=>diagram(d,n,0),/outside/);
 assert.throws(()=>diagram(d,6,5),/index/);
});
test('invalid graph, duplicate class and unsupported counts fail closed',()=>{
 assert.equal(validTree(6,[[0,1],[0,2],[0,3],[0,4],[0,5]]),false); // degree five
 assert.equal(validTree(4,[[0,1],[1,2],[2,0]]),false); // cycle plus disconnected
 assert.equal(validTree(3,[[0,1],[1,0]]),false);
 assert.equal(validTree(2,[[0,0]]),false);
 assert.equal(validTree(7,[]),false);
 for(const n of [0,65,true,'1e2','36.0','NaN'])assert.throws(()=>sizeValue(n),/outside/);
 const d=structuredClone(snapshot);d.examples[5].graphs[1].edges=d.examples[5].graphs[0].edges;assert.throws(()=>decode(d),/Duplicate tree/);
 const c=structuredClone(snapshot);c.counts[35]='1295297588129';assert.throws(()=>decode(c),/Reference count/);
 const p=structuredClone(snapshot);p.counts[40]=123n;assert.throws(()=>decode(p),/Invalid exact/);
 const v=structuredClone(snapshot);v.viewerMax=16;assert.throws(()=>decode(v),/Invalid snapshot/);
});
