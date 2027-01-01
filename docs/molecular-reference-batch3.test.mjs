// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import prior1 from './molecular-reference-batch1.mjs';
import prior2 from './molecular-reference-batch2.mjs';
import extra,{pendingFormicGeometry} from './molecular-reference-batch3.mjs';
import {validateReferenceBatch,heavyEdgesOf} from './molecular-reference-batch1.mjs';
import {validate,project,formulaOf} from './molecular-model.mjs';
test('16 additional public identity matches and exact graph controls',()=>{
 assert.equal(validateReferenceBatch([...prior1,...prior2,...extra]).length,44);
 assert.equal(validate(extra).length,16);
 assert.deepEqual(extra.map(m=>[m.cid,formulaOf(m.atoms),m.atoms.length,m.bonds.length,m.identityEvidence.inchiKey]),[
  ["284","CH2O2",5,4,"BDAGIHXWWSANSR-UHFFFAOYSA-N"],
  ["1032","C3H6O2",11,10,"XBDQKXXYIPTUBI-UHFFFAOYSA-N"],
  ["264","C4H8O2",14,13,"FERIUCNNQQJTOY-UHFFFAOYSA-N"],
  ["7991","C5H10O2",17,16,"NQPDZGIKBAWPEJ-UHFFFAOYSA-N"],
  ["8892","C6H12O2",20,19,"FUZZWVXGSFPDMH-UHFFFAOYSA-N"],
  ["743","C5H8O4",17,16,"JFCQEDHGNNZCLN-UHFFFAOYSA-N"],
  ["196","C6H10O4",20,19,"WNLRTRBMVRJNCN-UHFFFAOYSA-N"],
  ["444266","C4H4O4",12,11,"VZCYOOQTPOCHFL-UPHRSURJSA-N"],
  ["971","C2H2O4",8,7,"MUBZPKHOEPUJKR-UHFFFAOYSA-N"],
  ["243","C7H6O2",15,15,"WPYMKLBDIGXBTP-UHFFFAOYSA-N"],
  ["464","C9H9NO3",22,22,"QIAFMBKCNZACKA-UHFFFAOYSA-N"],
  ["370","C7H6O5",18,18,"LNTHITQWFMADLM-UHFFFAOYSA-N"],
  ["338","C7H6O3",16,16,"YGSDEFSMJLZEOE-UHFFFAOYSA-N"],
  ["8468","C8H8O4",20,20,"WKOLLVMJNQIZCI-UHFFFAOYSA-N"],
  ["1183","C8H8O3",19,19,"MWOOGOJBHIARFG-UHFFFAOYSA-N"],
  ["10742","C9H10O5",24,24,"JMSVCTWVEWCHDZ-UHFFFAOYSA-N"]
 ]);
 assert.ok(extra.every(m=>m.geometry===null&&m.coordinateKind==='schematic'&&m.units===null));
 assert.equal(extra.reduce((n,m)=>n+m.atoms.length,0),258);
 assert.equal(extra.reduce((n,m)=>n+m.bonds.length,0),249);
 assert.equal(extra.reduce((n,m)=>n+heavyEdgesOf(m.identityEvidence.inchi).length,0),134);
});
test('finite, distinct schematic positions and complete rotations',()=>{
 for(const m of extra){
  assert.equal(new Set(m.atoms.map(a=>a.slice(1).join(','))).size,m.atoms.length);
  for(const [yaw,pitch] of [[0,0],[.7,-.3],[-1,.4],[3,2]]){
   const p=project(m,yaw,pitch);
   assert.equal(p.atoms.length,m.atoms.length);assert.equal(p.bonds.length,m.bonds.length);
   assert.ok(p.atoms.every(a=>[a.x,a.y,a.z].every(Number.isFinite)&&a.x>=0&&a.x<=360&&a.y>=0&&a.y<=300));
  }
 }
});
test('distinct maleic and fumaric source stereo keys despite graph-only rendering',()=>{
 const a=extra.find(m=>m.cid==='444266'),b=prior1.find(m=>m.cid==='444972');
 assert.equal(a.formula,b.formula);assert.deepEqual(a.bonds,b.bonds);
 assert.notEqual(a.identityEvidence.inchiKey,b.identityEvidence.inchiKey);
 assert.equal(a.identityEvidence.stereochemistryRendered,false);
 assert.equal(b.identityEvidence.stereochemistryRendered,false);
});
test('formic acid experimental reference stays pending; no false geometry badge',()=>{
 const m=extra.find(m=>m.cid===pendingFormicGeometry.cid),g=pendingFormicGeometry;
 assert.equal(m.geometry,null);assert.equal(g.doi,null);assert.equal(g.atoms.length,m.atoms.length);
 assert.deepEqual(g.atoms.map(a=>a[0]),m.atoms.map(a=>a[0]));
 for(const [i,[a,b]] of m.bonds.entries()){
  const u=g.atoms[a],v=g.atoms[b],d=Math.hypot(u[1]-v[1],u[2]-v[2],u[3]-v[3]);
  assert.ok(Math.abs(d-g.bondLengths[i])<=.00025);
 }
});
test('source drift and false stereo flags reject, not silently accepted',()=>{
 for(const f of [m=>m.identityEvidence.inchiKey='INVALID',m=>m.identityBasis='https://example.org',
  m=>m.identityEvidence.stereochemistryRendered=true,m=>m.bonds[0]=[0,1],m=>m.bonds.pop()]){
  const m=structuredClone(extra.find(m=>m.cid==='1183'));f(m);assert.throws(()=>validateReferenceBatch([m]));
 }
 assert.throws(()=>validateReferenceBatch([...extra,extra[0]]));
});
