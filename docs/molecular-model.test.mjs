// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import records from './molecular-data.mjs';
import {validate,project,choose,selectionURL,formulaOf} from './molecular-model.mjs';
test('four evidence-labeled reference graphs and exact formula/count controls',()=>{
 assert.equal(validate(records).length,4);
 assert.deepEqual(records.map(m=>[m.cid,formulaOf(m.atoms),m.atoms.length,m.bonds.length]),
  [['962','H2O',3,2],['297','CH4',5,4],['702','C2H6O',9,8],['2519','C8H10N4O2',24,25]]);
 assert.ok(records.every(m=>m.coordinateKind==='schematic'&&m.units===null));
 // Pinned caffeine InChI 1–14 heavy connectivity, independent explicit check.
 assert.deepEqual(records[3].bonds.slice(0,15).map(e=>e.map(x=>x+1)),[
 [1,10],[10,4],[4,9],[9,6],[6,5],[5,10],[5,7],[7,13],[7,12],[12,3],[12,8],[8,14],[8,11],[11,6],[11,2]]);
});
test('reject malformed data, duplicates, unsubstantiated geometry, and disconnected graphs',()=>{
 const mutants=[
  m=>m.cid='bad',m=>m.formula='CH4',m=>m.source='https://example.org',
  m=>m.units='angstrom',m=>m.coordinateKind='computed',m=>m.atoms[0][1]=Infinity,
  m=>m.atoms[0][0]='Q',m=>m.bonds.push([1,0]),m=>m.bonds[0]=[0,99],m=>m.bonds[0]=[0,0],m=>m.bonds.pop(),
 ];
 for(const mutate of mutants){const m=structuredClone(records[0]);mutate(m);assert.throws(()=>validate([m]));}
 assert.throws(()=>validate([]));assert.throws(()=>validate([records[0],records[0]]));
});
test('projection preserves visibility, finite positions, edge endpoints and changes with angle',()=>{
 for(const m of records){const p=project(m,0,0),q=project(m,0.7,-0.3);
  assert.equal(p.atoms.length,m.atoms.length);assert.equal(p.bonds.length,m.bonds.length);
  assert.notDeepEqual(p.atoms,q.atoms);
  assert.ok(q.atoms.every(a=>[a.x,a.y,a.z].every(Number.isFinite)&&a.x>=0&&a.x<=360&&a.y>=0&&a.y<=300));
  assert.deepEqual(q.atoms.map(a=>a.z),q.atoms.map(a=>a.z).sort((a,b)=>a-b));
  const heavy=project(m,0,0,false);assert.ok(heavy.atoms.every(a=>a.element!=='H'));assert.ok(heavy.bonds.flat().every(a=>a.element!=='H'));
 }
 assert.throws(()=>project(records[0],NaN,0));
});
test('selection link preserves original atlas query and hash; unknown fallback deterministic',()=>{
 assert.equal(choose(records,'2519').name,'Caffeine');assert.equal(choose(records,'invalid').name,'Water');
 const u=selectionURL('https://example.org/chemical-commons/?n=36#explore','2519');
 assert.equal(u.searchParams.get('n'),'36');assert.equal(u.searchParams.get('molecule'),'2519');assert.equal(u.hash,'#explore');
});
