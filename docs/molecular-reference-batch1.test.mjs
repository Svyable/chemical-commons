// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import extra,{validateReferenceBatch,heavyEdgesOf,pendingReferenceGeometry} from './molecular-reference-batch1.mjs';
import {validate,project,formulaOf,bondDistance} from './molecular-model.mjs';

test('15 sourced educational references, exact independent identity count controls',()=>{
 assert.equal(validateReferenceBatch(validate(extra)).length,15);
 assert.deepEqual(extra.map(m=>[m.cid,formulaOf(m.atoms),m.atoms.length,m.bonds.length,m.identityEvidence.inchiKey]),[
  ["947","N2",2,1,"IJGRMHOSHXDMSA-UHFFFAOYSA-N"],
  ["977","O2",2,1,"MYMOFIZGZYHOMD-UHFFFAOYSA-N"],
  ["280","CO2",3,2,"CURLTUGMZLYLDI-UHFFFAOYSA-N"],
  ["750","C2H5NO2",10,9,"DHMQDGOQFOQNFH-UHFFFAOYSA-N"],
  ["753","C3H8O3",14,13,"PEDCQBHIVMGVHV-UHFFFAOYSA-N"],
  ["1176","CH4N2O",8,7,"XSQUKJJJFZCRTK-UHFFFAOYSA-N"],
  ["311","C6H8O7",21,20,"KRKNYBCHXYNGOX-UHFFFAOYSA-N"],
  ["176","C2H4O2",8,7,"QTBSBXVTEAMEQO-UHFFFAOYSA-N"],
  ["936","C6H6N2O",15,15,"DFPAKSUCGFBDDF-UHFFFAOYSA-N"],
  ["938","C6H5NO2",14,14,"PVNIIMVLHYAWGP-UHFFFAOYSA-N"],
  ["1174","C4H4N2O2",12,12,"ISAKRJDGNUQOIC-UHFFFAOYSA-N"],
  ["1110","C4H6O4",14,13,"KDYFGRWQOYBRFD-UHFFFAOYSA-N"],
  ["867","C3H4O4",11,10,"OFOBLEOULBTSOW-UHFFFAOYSA-N"],
  ["444972","C4H4O4",12,11,"VZCYOOQTPOCHFL-OWOJBTEDSA-N"],
  ["5429","C7H8N4O2",21,22,"YAPQBXQYLJRXSA-UHFFFAOYSA-N"]
 ]);
 assert.equal(extra.reduce((n,m)=>n+m.atoms.length,0),167);
 assert.equal(extra.reduce((n,m)=>n+m.bonds.length,0),157);
 assert.equal(extra.reduce((n,m)=>n+heavyEdgesOf(m.identityEvidence.inchi).length,0),91);
});
test('CCCBDB reference coordinates remain separate from schematic units',()=>{
 assert.deepEqual(extra.filter(m=>m.geometry).map(m=>m.cid),['947','977','1176']);
 for(const m of extra){
  assert.equal(m.units,null);assert.equal(m.coordinateKind,'schematic');
  if(!m.geometry)continue;
  for(const [i,d] of m.geometry.bondLengths.entries()){
   assert.ok(Math.abs(bondDistance(m,'reference',i)-d)<=.00025);
   assert.equal(bondDistance(m,'schematic',i),null);
  }
 }
 assert.equal(pendingReferenceGeometry.cid,'280');
 assert.equal(pendingReferenceGeometry.doi,null);
 assert.equal(extra.find(m=>m.cid==='280').geometry,null);
});
test('projected graph complete and finite under multiple rotations',()=>{
 for(const m of extra){
  assert.equal(new Set(m.atoms.map(a=>a.slice(1).join(','))).size,m.atoms.length);
  for(const [yaw,pitch] of [[0,0],[.7,-.3],[-1,.4],[3,2]]){
   const p=project(m,yaw,pitch);
   assert.equal(p.atoms.length,m.atoms.length);assert.equal(p.bonds.length,m.bonds.length);
   assert.ok(p.atoms.every(a=>[a.x,a.y,a.z].every(Number.isFinite)&&a.x>=0&&a.x<=360&&a.y>=0&&a.y<=300));
  }
 }
});
test('source and graph mutations cannot silently earn an identity match',()=>{
 const sample=extra.find(m=>m.cid==='750');
 for(const f of [
  m=>m.identityBasis='https://example.org',m=>m.identityEvidence.inchiKey='INVALID',
  m=>m.identityEvidence.inchi=m.identityEvidence.inchi.replace('3-1-2','3-2-1'),
  m=>m.identityEvidence.stereochemistryRendered=true,
  m=>m.bonds[0]=[0,1],m=>m.bonds.pop()
 ]){
  const m=structuredClone(sample);f(m);assert.throws(()=>validateReferenceBatch([m]));
 }
 assert.throws(()=>validateReferenceBatch([sample,sample]));
});
