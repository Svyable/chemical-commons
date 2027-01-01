// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import prior1 from './molecular-reference-batch1.mjs';
import prior2 from './molecular-reference-batch2.mjs';
import prior3 from './molecular-reference-batch3.mjs';
import prior4 from './molecular-reference-batch4.mjs';
import extra from './molecular-reference-batch5.mjs';
import {validateReferenceBatch,heavyEdgesOf} from './molecular-reference-batch1.mjs';
import {validate,project,formulaOf,displayGeometry,bondDistance} from './molecular-model.mjs';
test('18 new matched public identities and exact graph counts',()=>{
 assert.equal(validateReferenceBatch([...prior1,...prior2,...prior3,...prior4,...extra]).length,78);
 assert.equal(validate(extra).length,18);
 assert.deepEqual(extra.map(m=>[m.cid,formulaOf(m.atoms),m.atoms.length,m.bonds.length,m.identityEvidence.inchiKey]),[
  ["379","C8H16O2",26,25,"WWZKQHOCKIZLMA-UHFFFAOYSA-N"],
  ["2969","C10H20O2",32,31,"GHVNFZFCNZKVNT-UHFFFAOYSA-N"],
  ["3893","C12H24O2",38,37,"POULHZVOKOAJMA-UHFFFAOYSA-N"],
  ["11005","C14H28O2",44,43,"TUNFSRHWOTWDNC-UHFFFAOYSA-N"],
  ["985","C16H32O2",50,49,"IPCSVZSSVZVIGE-UHFFFAOYSA-N"],
  ["5281","C18H36O2",56,55,"QIQXTHQIDYTFRH-UHFFFAOYSA-N"],
  ["445639","C18H34O2",54,53,"ZQPPMHVWECSIRJ-KTKRTIGZSA-N"],
  ["5280450","C18H32O2",52,51,"OYHQOLUKZRVURQ-HZJYTTRNSA-N"],
  ["5280343","C15H10O7",32,34,"REFJWTPEDVJJIY-UHFFFAOYSA-N"],
  ["5280445","C15H10O6",31,33,"IQPNAANSBPBGFQ-UHFFFAOYSA-N"],
  ["445154","C14H12O3",29,30,"LUKBXSAWLPMMSZ-OWOJBTEDSA-N"],
  ["10680","C15H10O2",27,29,"VHBFFQKBGNRLFZ-UHFFFAOYSA-N"],
  ["932","C15H12O5",32,34,"FTVWIRXFELQLPI-UHFFFAOYSA-N"],
  ["5281607","C15H10O4",29,31,"RTIXKCRFFJGDFG-UHFFFAOYSA-N"],
  ["11163","C4H8N2O3",17,16,"YMAWOPBAYDPSLA-UHFFFAOYSA-N"],
  ["10972","C4H7NO3",15,14,"OKJIRPAQVSHGFK-UHFFFAOYSA-N"],
  ["178","C2H5NO",9,8,"DLFVBJFMPXGRIB-UHFFFAOYSA-N"],
  ["2153","C7H8N4O2",21,22,"ZFXYFBGIUFBOJW-UHFFFAOYSA-N"]
 ]);
 assert.equal(extra.reduce((n,m)=>n+m.atoms.length,0),594);
 assert.equal(extra.reduce((n,m)=>n+m.bonds.length,0),595);
 assert.equal(extra.reduce((n,m)=>n+heavyEdgesOf(m.identityEvidence.inchi).length,0),281);
});
test('finite distinct diagram positions and complete projections',()=>{
 for(const m of extra){
  assert.equal(new Set(m.atoms.map(a=>a.slice(1).join(','))).size,m.atoms.length);
  for(const [yaw,pitch] of [[0,0],[.7,-.3],[-1,.4],[3,2]]){
   const p=project(m,yaw,pitch);
   assert.equal(p.atoms.length,m.atoms.length);assert.equal(p.bonds.length,m.bonds.length);
   assert.ok(p.atoms.every(a=>[a.x,a.y,a.z].every(Number.isFinite)&&a.x>=0&&a.x<=360&&a.y>=0&&a.y<=300));
  }
 }
});
test('long-chain references keep distinct identities and H counts',()=>{
 const a=extra.find(m=>m.cid==='5281'),b=extra.find(m=>m.cid==='445639'),c=extra.find(m=>m.cid==='5280450');
 assert.deepEqual([a,b,c].map(m=>m.atoms.length),[56,54,52]);
 for(const m of [a,b,c]){
  const p=project(m,0,0,false);
  assert.equal(p.atoms.length,20);assert.equal(p.bonds.length,19);
  assert.equal(m.identityEvidence.stereochemistryRendered,false);
 }
 assert.equal(new Set([a,b,c].map(m=>m.identityEvidence.inchiKey)).size,3);
});
test('acetamide reference geometry preserves experimental attribution and distances',()=>{
 assert.deepEqual(extra.filter(m=>m.geometry).map(m=>m.cid),['178']);
 const m=extra.find(m=>m.cid==='178'),g=m.geometry;
 assert.equal(g.doi,'10.1246/bcsj.46.3048');
 assert.equal(g.source,'https://cccbdb.nist.gov/expgeom2x.asp?casno=60355');
 assert.deepEqual(g.labels,['C1','C2','N3','O4','H5','H6','H7','H8','H9']);
 assert.match(g.note,/derived/);
 assert.equal(displayGeometry(m,'schematic').units,null);
 assert.equal(displayGeometry(m,'reference').units,'angstrom');
 for(const [i,d] of g.bondLengths.entries()){
  assert.ok(Math.abs(bondDistance(m,'reference',i)-d)<=.00025);
  assert.equal(bondDistance(m,'schematic',i),null);
 }
 const p=project(displayGeometry(m,'reference'),.7,-.3);
 assert.equal(p.atoms.length,9);assert.equal(p.bonds.length,8);
 const mutant=structuredClone(m);mutant.geometry.bondLengths[0]+=.1;assert.throws(()=>validate([mutant]));
});
test('identity drift and graph mutations fail closed; no new identity by repetition',()=>{
 for(const f of [m=>m.identityEvidence.inchiKey='INVALID',m=>m.identityBasis='https://example.org',
  m=>m.identityEvidence.stereochemistryRendered=true,m=>m.bonds[0]=[0,1],m=>m.bonds.pop()]){
  const m=structuredClone(extra.find(m=>m.cid==='5280343'));f(m);assert.throws(()=>validateReferenceBatch([m]));
 }
 assert.throws(()=>validateReferenceBatch([...extra,extra[0]]));
});
