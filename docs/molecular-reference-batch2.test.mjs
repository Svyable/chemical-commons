// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {test} from 'node:test';
import prior from './molecular-reference-batch1.mjs';
import extra from './molecular-reference-batch2.mjs';
import {validateReferenceBatch,heavyEdgesOf} from './molecular-reference-batch1.mjs';
import {validate,project,formulaOf} from './molecular-model.mjs';
test('13 checked identities; no geometry, stereochemistry or charge claims',()=>{
 assert.equal(validateReferenceBatch([...prior,...extra]).length,28);
 assert.equal(validate(extra).length,13);
 assert.deepEqual(extra.map(m=>[m.cid,formulaOf(m.atoms),m.atoms.length,m.bonds.length,m.identityEvidence.inchiKey]),[
  ["597","C4H5N3O",13,13,"OPTASPLRGRRNAP-UHFFFAOYSA-N"],
  ["1135","C5H6N2O2",15,15,"RWQNBRDOKXIBIV-UHFFFAOYSA-N"],
  ["190","C5H5N5",15,16,"GFFGJBXGBJISGV-UHFFFAOYSA-N"],
  ["135398634","C5H5N5O",16,17,"UYTPUPDQBNUYGX-UHFFFAOYSA-N"],
  ["222285","C4H10O4",18,17,"UNXHWFMMPAWVPI-ZXZARUISSA-N"],
  ["757","C2H4O3",9,8,"AEMRFAOFKBGASW-UHFFFAOYSA-N"],
  ["1060","C3H4O3",10,9,"LCTONWCANYUPML-UHFFFAOYSA-N"],
  ["588","C4H7N3O",15,15,"DDRJAANPRJIHGJ-UHFFFAOYSA-N"],
  ["586","C4H9N3O2",18,17,"CVSVTCORWBXHQV-UHFFFAOYSA-N"],
  ["239","C3H7NO2",13,12,"UCMIRNVEIXFBKS-UHFFFAOYSA-N"],
  ["525","C4H6O5",15,14,"BJEPYKJPYRNKOW-UHFFFAOYSA-N"],
  ["204","C4H6N4O3",17,17,"POJWUDADGALRAB-UHFFFAOYSA-N"],
  ["1175","C5H4N4O3",16,17,"LEHOTFFKMJEONL-UHFFFAOYSA-N"]
 ]);
 assert.ok(extra.every(m=>m.geometry===null&&m.coordinateKind==='schematic'&&m.units===null));
 assert.equal(extra.reduce((n,m)=>n+m.atoms.length,0),190);
 assert.equal(extra.reduce((n,m)=>n+m.bonds.length,0),187);
 assert.equal(extra.reduce((n,m)=>n+heavyEdgesOf(m.identityEvidence.inchi).length,0),109);
});
test('finite separate schematic atom positions, all rotations complete',()=>{
 for(const m of extra){
  assert.equal(new Set(m.atoms.map(a=>a.slice(1).join(','))).size,m.atoms.length);
  for(const [yaw,pitch] of [[0,0],[.7,-.3],[-1,.4],[3,2]]){
   const p=project(m,yaw,pitch);
   assert.equal(p.atoms.length,m.atoms.length);assert.equal(p.bonds.length,m.bonds.length);
   assert.ok(p.atoms.every(a=>[a.x,a.y,a.z].every(Number.isFinite)&&a.x>=0&&a.x<=360&&a.y>=0&&a.y<=300));
  }
 }
});
test('source identity and heavy graph controls',()=>{
 for(const f of [m=>m.identityEvidence.inchiKey='INVALID',m=>m.identityBasis='https://example.org',
  m=>m.identityEvidence.stereochemistryRendered=true,m=>m.bonds[0]=[0,1],m=>m.bonds.pop()]){
  const m=structuredClone(extra[0]);f(m);assert.throws(()=>validateReferenceBatch([m]));
 }
 assert.throws(()=>validateReferenceBatch([...extra,extra[0]]));
 // Xylitol's NIST stereochemical key differed from the current indexed
 // PubChem computed key. It is intentionally NOT in the count.
 assert.ok(extra.every(m=>m.cid!=='6912'));
});
