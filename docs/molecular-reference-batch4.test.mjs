// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import prior1 from './molecular-reference-batch1.mjs';
import prior2 from './molecular-reference-batch2.mjs';
import prior3 from './molecular-reference-batch3.mjs';
import extra from './molecular-reference-batch4.mjs';
import {validateReferenceBatch,heavyEdgesOf} from './molecular-reference-batch1.mjs';
import {validate,project,formulaOf,displayGeometry,bondDistance} from './molecular-model.mjs';
test('16 checked identities and 150 heavy edges; combined evidence unique',()=>{
 assert.equal(validateReferenceBatch([...prior1,...prior2,...prior3,...extra]).length,60);
 assert.equal(validate(extra).length,16);
 assert.deepEqual(extra.map(m=>[m.cid,formulaOf(m.atoms),m.atoms.length,m.bonds.length,m.identityEvidence.inchiKey]),[
  ["8857","C4H8O2",14,13,"XEKOWRVHYACXOJ-UHFFFAOYSA-N"],
  ["7762","C6H12O2",20,19,"OBNCKNCVKJNDBV-UHFFFAOYSA-N"],
  ["31276","C7H14O2",23,22,"MLFHJEHSLIIPHL-UHFFFAOYSA-N"],
  ["12180","C5H10O2",17,16,"UUIQMZJEGPQKFD-UHFFFAOYSA-N"],
  ["7749","C5H10O2",17,16,"FKRCODPIKNYEAC-UHFFFAOYSA-N"],
  ["8635","C8H9NO2",20,20,"VAMXMNNIEUEQDV-UHFFFAOYSA-N"],
  ["8785","C9H10O2",21,21,"QUKGYYKBILRGFE-UHFFFAOYSA-N"],
  ["2345","C14H12O2",28,29,"SESFRYSPDFLNCH-UHFFFAOYSA-N"],
  ["4133","C8H8O3",19,19,"OSWPMRLSEDHDFF-UHFFFAOYSA-N"],
  ["7738","C8H10O2",20,20,"MSHFRERJPWKJFX-UHFFFAOYSA-N"],
  ["244","C7H8O",16,16,"WVDDGKGOMKODPV-UHFFFAOYSA-N"],
  ["240","C7H6O",14,14,"HUMNYLRZRPPJDN-UHFFFAOYSA-N"],
  ["7410","C8H8O",17,17,"KWOLFJPFCHCOCG-UHFFFAOYSA-N"],
  ["323","C9H6O2",17,18,"ZYGHJZDHTFUPRJ-UHFFFAOYSA-N"],
  ["8467","C9H10O3",22,22,"CBOQJANXLMLOSS-UHFFFAOYSA-N"],
  ["460","C7H8O2",17,17,"LHGVFZTZFXWLCP-UHFFFAOYSA-N"]
 ]);
 assert.equal(extra.reduce((n,m)=>n+m.atoms.length,0),302);
 assert.equal(extra.reduce((n,m)=>n+m.bonds.length,0),299);
 assert.equal(extra.reduce((n,m)=>n+heavyEdgesOf(m.identityEvidence.inchi).length,0),150);
});
test('finite distinct schematic positions and complete projected graphs',()=>{
 for(const m of extra){
  assert.equal(new Set(m.atoms.map(a=>a.slice(1).join(','))).size,m.atoms.length);
  for(const [yaw,pitch] of [[0,0],[.7,-.3],[-1,.4],[3,2]]){
   const p=project(m,yaw,pitch);
   assert.equal(p.atoms.length,m.atoms.length);assert.equal(p.bonds.length,m.bonds.length);
   assert.ok(p.atoms.every(a=>[a.x,a.y,a.z].every(Number.isFinite)&&a.x>=0&&a.x<=360&&a.y>=0&&a.y<=300));
  }
 }
});
test('one separately attributed experimental-derived reference with all 13 distances',()=>{
 assert.deepEqual(extra.filter(m=>m.geometry).map(m=>m.cid),['8857']);
 const m=extra[0],g=m.geometry;
 assert.equal(g.doi,'10.1007/978-3-642-45748-7');
 assert.equal(g.source,'https://cccbdb.nist.gov/expgeom2x.asp?casno=141786');
 assert.deepEqual(g.labels,['C14','C7','C10','C2','O1','O3','H11','H12','H13','H4','H5','H6','H8','H9']);
 assert.match(g.note,/dihedrals assumed/);
 assert.equal(m.units,null);assert.equal(m.coordinateKind,'schematic');
 assert.equal(displayGeometry(m,'reference').units,'angstrom');
 assert.equal(displayGeometry(m,'schematic').units,null);
 for(const [i,d] of g.bondLengths.entries()){
  assert.ok(Math.abs(bondDistance(m,'reference',i)-d)<=.00025);
  assert.equal(bondDistance(m,'schematic',i),null);
 }
 const p=project(displayGeometry(m,'reference'),.7,-.3);
 assert.equal(p.atoms.length,14);assert.equal(p.bonds.length,13);
 const mutant=structuredClone(m);mutant.geometry.bondLengths[0]+=.1;assert.throws(()=>validate([mutant]));
});
test('equal-formula ester isomers keep distinct source identities and adjacency',()=>{
 const a=extra.find(m=>m.cid==='12180'),b=extra.find(m=>m.cid==='7749');
 assert.equal(a.formula,b.formula);
 assert.notEqual(a.identityEvidence.inchiKey,b.identityEvidence.inchiKey);
 assert.notDeepEqual(a.bonds,b.bonds);
});
test('identity mutation fails rather than becoming a new record',()=>{
 for(const f of [m=>m.identityEvidence.inchiKey='INVALID',m=>m.identityBasis='https://example.org',
  m=>m.identityEvidence.stereochemistryRendered=true,m=>m.bonds[0]=[0,2],m=>m.bonds.pop()]){
  const m=structuredClone(extra.find(m=>m.cid==='8467'));f(m);assert.throws(()=>validateReferenceBatch([m]));
 }
 assert.throws(()=>validateReferenceBatch([...extra,extra[0]]));
});
