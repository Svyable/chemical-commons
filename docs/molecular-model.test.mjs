// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import records from './molecular-data.mjs';
// The existing registry test entry point also executes the separate source-data controls.
import './molecular-reference-batch1.test.mjs';
import './molecular-reference-batch2.test.mjs';
import './molecular-reference-batch3.test.mjs';
import './molecular-reference-batch4.test.mjs';
import './molecular-reference-batch5.test.mjs';
import {validate,project,choose,selectionURL,formulaOf,displayGeometry,bondDistance} from './molecular-model.mjs';
test('82 reference graphs, preserving the original four exact formula/count controls',()=>{
 assert.equal(validate(records).length,82);
 assert.equal(records.filter(m=>m.geometry).length,8);
 assert.deepEqual(records.slice(0,4).map(m=>[m.cid,formulaOf(m.atoms),m.atoms.length,m.bonds.length]),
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

test('NIST source coordinate rows match all 14 bond reference lengths',()=>{
 const g=records.slice(0,4).filter(m=>m.geometry);assert.equal(g.length,3);
 assert.deepEqual(g.map(m=>m.geometry.source),['https://cccbdb.nist.gov/expgeom2x.asp?casno=7732185','https://cccbdb.nist.gov/expgeom2x.asp?casno=74828','https://cccbdb.nist.gov/expgeom2x.asp?casno=64175']);
 assert.deepEqual(g.map(m=>m.geometry.labels),[['O1','H2','H3'],['C1','H2','H3','H4','H5'],['C1','C2','O3','H5','H6','H7','H8','H9','H4']]);
 for(const m of g){assert.equal(displayGeometry(m,'reference').units,'angstrom');
  assert.equal(displayGeometry(m,'schematic').units,null);
  for(let i=0;i<m.bonds.length;i++){assert.ok(Math.abs(bondDistance(m,'reference',i)-m.geometry.bondLengths[i])<=.00025);assert.equal(bondDistance(m,'schematic',i),null)}
 }
 const water=g[0],ethanol=g[2];
 assert.equal(bondDistance(water,'reference',0).toFixed(4),'0.9578');
 assert.equal(bondDistance(ethanol,'reference',2).toFixed(4),'1.0980');
 assert.equal(bondDistance(ethanol,'reference',3).toFixed(4),'1.0880');
 assert.equal(displayGeometry(records[3],'reference').units,null);
 assert.equal(bondDistance(records[3],'reference',0),null);
 assert.equal(selectionURL('https://example.org/?n=64','962','reference').searchParams.get('geometry'),'reference');
});
test('rejects tampered reference labels, units, distances and provenance',()=>{
 for(const mutate of [g=>g.units='nm',g=>g.labels[0]='H1',g=>g.source='https://example.org',g=>g.atoms[0][1]=1,g=>g.bondLengths[0]=2]){
  const m=structuredClone(records[0]);mutate(m.geometry);assert.throws(()=>validate([m]));
 }
});
