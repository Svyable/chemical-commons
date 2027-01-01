// SPDX-License-Identifier: 0BSD
// Educational reference batch 1. Factual identities and heavy connectivity
// transcribed from NIST Chemistry WebBook SRD 69, observed 2027-01-01;
// CID crosswalk checked against indexed public PubChem identity records.
// The layouts below are original decorative drawings, not conformers.
// Hydrogen placements represent a conventional neutral structural diagram;
// tautomer, charge, stereo and bond multiplicity are not rendered.
const data=[
{"cid":"947","name":"Nitrogen","cas":"7727379","inchi":"InChI=1S/N2/c1-2","inchiKey":"IJGRMHOSHXDMSA-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/nitrogen","heavyEdges":[[1,2]],"hydrogens":[],"layout":[[-1.5,0],[1.5,0]]},
{"cid":"977","name":"Oxygen","cas":"7782447","inchi":"InChI=1S/O2/c1-2","inchiKey":"MYMOFIZGZYHOMD-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Oxygen","heavyEdges":[[1,2]],"hydrogens":[],"layout":[[-1.5,0],[1.5,0]]},
{"cid":"280","name":"Carbon dioxide","cas":"124389","inchi":"InChI=1S/CO2/c2-1-3","inchiKey":"CURLTUGMZLYLDI-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/carbon-dioxide","heavyEdges":[[1,2],[1,3]],"hydrogens":[],"layout":[[0,0],[-3,0],[3,0]]},
{"cid":"750","name":"Glycine","cas":"56406","inchi":"InChI=1S/C2H5NO2/c3-1-2(4)5/h1,3H2,(H,4,5)","inchiKey":"DHMQDGOQFOQNFH-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Glycine","heavyEdges":[[3,1],[1,2],[2,4],[2,5]],"hydrogens":[[1,2],[3,2],[5,1]],"layout":[[0,0],[3,0],[-3,0],[4.5,2.6],[4.5,-2.6]]},
{"cid":"753","name":"Glycerol","cas":"56815","inchi":"InChI=1S/C3H8O3/c4-1-3(6)2-5/h3-6H,1-2H2","inchiKey":"PEDCQBHIVMGVHV-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/glycerol","heavyEdges":[[4,1],[1,3],[3,6],[3,2],[2,5]],"hydrogens":[[1,2],[2,2],[3,1],[4,1],[5,1],[6,1]],"layout":[[-3,0],[3,0],[0,0],[-5.6,1.5],[5.6,1.5],[0,3]]},
{"cid":"1176","name":"Urea","cas":"57136","inchi":"InChI=1S/CH4N2O/c2-1(3)4/h(H4,2,3,4)","inchiKey":"XSQUKJJJFZCRTK-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/urea","heavyEdges":[[1,2],[1,3],[1,4]],"hydrogens":[[2,2],[3,2]],"layout":[[0,0],[-2.6,-1.5],[2.6,-1.5],[0,3]]},
{"cid":"311","name":"Citric acid","cas":"77929","inchi":"InChI=1S/C6H8O7/c7-3(8)1-6(13,5(11)12)2-4(9)10/h13H,1-2H2,(H,7,8)(H,9,10)(H,11,12)","inchiKey":"KRKNYBCHXYNGOX-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Citric-acid","heavyEdges":[[7,3],[3,8],[3,1],[1,6],[6,13],[6,5],[5,11],[5,12],[6,2],[2,4],[4,9],[4,10]],"hydrogens":[[1,2],[2,2],[8,1],[10,1],[12,1],[13,1]],"layout":[[-3,0],[3,0],[-6,0],[6,0],[0,-3],[0,0],[-7.5,2.6],[-7.5,-2.6],[7.5,2.6],[7.5,-2.6],[-2.6,-4.5],[2.6,-4.5],[0,3]]},
{"cid":"176","name":"Acetic acid","cas":"64197","inchi":"InChI=1S/C2H4O2/c1-2(3)4/h1H3,(H,3,4)","inchiKey":"QTBSBXVTEAMEQO-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Acetic-Acid","heavyEdges":[[1,2],[2,3],[2,4]],"hydrogens":[[1,3],[4,1]],"layout":[[-3,0],[0,0],[1.5,2.6],[1.5,-2.6]]},
{"cid":"936","name":"Nicotinamide","cas":"98920","inchi":"InChI=1S/C6H6N2O/c7-6(9)5-2-1-3-8-4-5/h1-4H,(H2,7,9)","inchiKey":"DFPAKSUCGFBDDF-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Nicotinamide","heavyEdges":[[7,6],[6,9],[6,5],[5,2],[2,1],[1,3],[3,8],[8,4],[4,5]],"hydrogens":[[1,1],[2,1],[3,1],[4,1],[7,2]],"layout":[[0,3],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[0,-3],[0,-6],[-2.6,-7.5],[2.6,-1.5],[2.6,-7.5]]},
{"cid":"938","name":"Nicotinic acid","cas":"59676","inchi":"InChI=1S/C6H5NO2/c8-6(9)5-2-1-3-7-4-5/h1-4H,(H,8,9)","inchiKey":"PVNIIMVLHYAWGP-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/niacin","heavyEdges":[[8,6],[6,9],[6,5],[5,2],[2,1],[1,3],[3,7],[7,4],[4,5]],"hydrogens":[[1,1],[2,1],[3,1],[4,1],[9,1]],"layout":[[0,3],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[0,-3],[0,-6],[2.6,-1.5],[-2.6,-7.5],[2.6,-7.5]]},
{"cid":"1174","name":"Uracil","cas":"66228","inchi":"InChI=1S/C4H4N2O2/c7-3-1-2-5-4(8)6-3/h1-2H,(H2,5,6,7,8)","inchiKey":"ISAKRJDGNUQOIC-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Uracil","heavyEdges":[[7,3],[3,1],[1,2],[2,5],[5,4],[4,8],[4,6],[6,3]],"hydrogens":[[1,1],[2,1],[5,1],[6,1]],"layout":[[2.6,1.5],[2.6,-1.5],[0,3],[-2.6,-1.5],[0,-3],[-2.6,1.5],[0,6],[-5.2,-3]]},
{"cid":"1110","name":"Succinic acid","cas":"110156","inchi":"InChI=1S/C4H6O4/c5-3(6)1-2-4(7)8/h1-2H2,(H,5,6)(H,7,8)","inchiKey":"KDYFGRWQOYBRFD-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Succinic-Acid","heavyEdges":[[5,3],[3,6],[3,1],[1,2],[2,4],[4,7],[4,8]],"hydrogens":[[1,2],[2,2],[6,1],[8,1]],"layout":[[-1.5,0],[1.5,0],[-4.5,0],[4.5,0],[-6,2.6],[-6,-2.6],[6,2.6],[6,-2.6]]},
{"cid":"867","name":"Malonic acid","cas":"141822","inchi":"InChI=1S/C3H4O4/c4-2(5)1-3(6)7/h1H2,(H,4,5)(H,6,7)","inchiKey":"OFOBLEOULBTSOW-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Malonic-acid","heavyEdges":[[4,2],[2,5],[2,1],[1,3],[3,6],[3,7]],"hydrogens":[[1,2],[5,1],[7,1]],"layout":[[0,0],[-3,0],[3,0],[-4.5,2.6],[-4.5,-2.6],[4.5,2.6],[4.5,-2.6]]},
{"cid":"444972","name":"Fumaric acid","cas":"110178","inchi":"InChI=1S/C4H4O4/c5-3(6)1-2-4(7)8/h1-2H,(H,5,6)(H,7,8)/b2-1+","inchiKey":"VZCYOOQTPOCHFL-OWOJBTEDSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Fumaric-Acid","heavyEdges":[[5,3],[3,6],[3,1],[1,2],[2,4],[4,7],[4,8]],"hydrogens":[[1,1],[2,1],[6,1],[8,1]],"layout":[[-1.5,0],[1.5,0],[-4,-1.8],[4,1.8],[-6,0],[-4,-4.8],[6,0],[4,4.8]]},
{"cid":"5429","name":"Theobromine","cas":"83670","inchi":"InChI=1S/C7H8N4O2/c1-10-3-8-5-4(10)6(12)9-7(13)11(5)2/h3H,1-2H3,(H,9,12,13)","inchiKey":"YAPQBXQYLJRXSA-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/Theobromine","heavyEdges":[[1,10],[10,3],[3,8],[8,5],[5,4],[4,10],[4,6],[6,12],[6,9],[9,7],[7,13],[7,11],[11,5],[11,2]],"hydrogens":[[1,3],[2,3],[3,1],[9,1]],"layout":[[-5.5,4],[5,-4],[-5,0],[0,1.5],[0,-1.5],[2.6,3],[5.2,-1.5],[-2.6,-2.2],[5.2,1.5],[-2.6,2.2],[2.6,-3],[2.6,6],[7.8,-3]]}
];
const geometries={
  "947": {
    "kind": "experimental-reference",
    "units": "angstrom",
    "release": "NIST CCCBDB Release 22 · May 2022",
    "observed": "2027-01-01",
    "source": "https://cccbdb.nist.gov/expgeom2x.asp?casno=7727379",
    "reference": "Huber & Herzberg (1979)",
    "doi": "10.1007/978-1-4757-0961-2",
    "atoms": [
      [
        "N",
        0,
        0,
        0.5488
      ],
      [
        "N",
        0,
        0,
        -0.5488
      ]
    ],
    "labels": [
      "N1",
      "N2"
    ],
    "bondLengths": [
      1.0977
    ],
    "note": "Rounded Cartesian coordinates imply 1.0976 Å; table distance is 1.0977 Å."
  },
  "977": {
    "kind": "experimental-reference",
    "units": "angstrom",
    "release": "NIST CCCBDB Release 22 · May 2022",
    "observed": "2027-01-01",
    "source": "https://cccbdb.nist.gov/expgeom2x.asp?casno=7782447",
    "reference": "Huber & Herzberg (1979)",
    "doi": "10.1007/978-1-4757-0961-2",
    "atoms": [
      [
        "O",
        0,
        0,
        0
      ],
      [
        "O",
        0,
        0,
        1.2075
      ]
    ],
    "labels": [
      "O1",
      "O2"
    ],
    "bondLengths": [
      1.2075
    ],
    "note": ""
  },
  "1176": {
    "kind": "experimental-reference",
    "units": "angstrom",
    "release": "NIST CCCBDB Release 22 · May 2022",
    "observed": "2027-01-01",
    "source": "https://cccbdb.nist.gov/expgeom2x.asp?casno=57136",
    "reference": "Godfrey, Brown & Hunter (1997)",
    "doi": "10.1016/S0022-2860(97)00176-2",
    "atoms": [
      [
        "C",
        0,
        0,
        0.136
      ],
      [
        "N",
        -0.1024,
        1.1558,
        -0.6072
      ],
      [
        "N",
        0.1024,
        -1.1558,
        -0.6072
      ],
      [
        "O",
        0,
        0,
        1.3571
      ],
      [
        "H",
        0,
        1.9999,
        -0.0416
      ],
      [
        "H",
        0.2399,
        1.164,
        -1.5444
      ],
      [
        "H",
        0,
        -1.9999,
        -0.0416
      ],
      [
        "H",
        -0.2399,
        -1.164,
        -1.5444
      ]
    ],
    "labels": [
      "C1",
      "N3",
      "N4",
      "O2",
      "H5",
      "H6",
      "H7",
      "H8"
    ],
    "bondLengths": [
      1.3779,
      1.3779,
      1.2211,
      1.0212,
      0.9978,
      1.0212,
      0.9978
    ],
    "note": "NIST Cartesian atom ordering is permuted to match InChI heavy indices and explicit hydrogens."
  }
};

// Keep the source data for CO2 separate: the CCCBDB row gives a reference
// and coordinates but no DOI. The existing optional geometry schema
// requires a DOI, so this is NOT passed to that viewer field.
export const pendingReferenceGeometry={
 cid:'280',kind:'experimental-reference',units:'angstrom',
 release:'NIST CCCBDB Release 22 · May 2022',observed:'2027-01-01',
 source:'https://cccbdb.nist.gov/expgeom2x.asp?casno=124389',
 reference:'Herzberg (1966), Electronic spectra and electronic structure of polyatomic molecules',
 doi:null,atoms:[['C',0,0,0],['O',0,0,1.1621],['O',0,0,-1.1621]],
 labels:['C1','O2','O3'],bondLengths:[1.1621,1.1621],
 reason:'Reference has no DOI in the source table; current geometry validation requires one.'
};

// Parse only the standard InChI formula (CHNO, a single component).
export function elementsOf(formula){
 if(!/^(?:[CHNO](?:[1-9][0-9]*)?)+$/.test(formula))throw Error('Unsupported formula');
 return [...formula.matchAll(/([CHNO])([0-9]*)/g)].flatMap(([,el,n])=>Array(Number(n||1)).fill(el));
}

// Parse the limited InChI connectivity grammar used in this batch.
// Commas begin another branch from the current parent; closing a
// parenthesis restores its root. A repeated index closes a ring.
// This is not a general InChI chemistry parser.
export function heavyEdgesOf(inchi){
 const layer=inchi.split('/').find(x=>x.startsWith('c'));
 if(!layer)throw Error('Missing heavy connectivity');
 const input=layer.slice(1),tokens=input.match(/[0-9]+|[-(),]/g)||[];
 if(tokens.join('')!==input)throw Error('Unsupported connectivity');
 const stack=[],edges=[],seen=new Set();let last=null;
 for(const tok of tokens){
  if(tok==='-')continue;
  if(tok==='('){if(last===null)throw Error('Missing branch root');stack.push(last);continue;}
  if(tok===','){if(!stack.length)throw Error('Unexpected comma');last=stack.at(-1);continue;}
  if(tok===')'){if(!stack.length)throw Error('Unexpected close');last=stack.pop();continue;}
  const i=Number(tok);
  if(last!==null){const key=[last,i].sort((a,b)=>a-b).join(':');if(last===i||seen.has(key))throw Error('Invalid source edge');seen.add(key);edges.push([last,i]);}
  last=i;
 }
 if(stack.length)throw Error('Unclosed source branch');
 return edges;
}

function hydrogenPosition(atoms,bonds,parent){
 // Maximum angular clearance over a fixed grid; purely a drawing rule.
 const [,x,y]=atoms[parent],occupied=bonds.filter(e=>e.includes(parent)).map(e=>{
  const a=atoms[e[0]===parent?e[1]:e[0]];
  return Math.atan2(a[2]-y,a[1]-x);
 });
 let best=0,score=-Infinity;
 for(let k=0;k<24;k++){
  const angle=k*Math.PI/12;
  const clearance=occupied.length?Math.min(...occupied.map(a=>Math.acos(Math.max(-1,Math.min(1,Math.cos(a-angle)))))):Math.PI;
  if(clearance>score+1e-12){score=clearance;best=angle;}
 }
 return ['H',Number((x+.82*Math.cos(best)).toFixed(6)),Number((y+.82*Math.sin(best)).toFixed(6)),0];
}
export function make(r){
 const formula=r.inchi.split('/')[1],heavy=elementsOf(formula).filter(e=>e!=='H');
 const atoms=heavy.map((e,i)=>[e,...r.layout[i],0]);
 const bonds=r.heavyEdges.map(e=>e.map(i=>i-1));
 // Data are independently checked against the InChI c layer below.
 for(const [parent,count] of r.hydrogens)for(let i=0;i<count;i++){
  const child=atoms.length;atoms.push(hydrogenPosition(atoms,bonds,parent-1));bonds.push([parent-1,child]);
 }
 return {cid:r.cid,name:r.name,formula,atoms,bonds,
  source:'https://pubchem.ncbi.nlm.nih.gov/compound/'+r.cid,
  identityBasis:'https://webbook.nist.gov/cgi/cbook.cgi?ID=C'+r.cas,
  coordinateKind:'schematic',units:null,geometry:geometries[r.cid]??null,
  identityEvidence:{dataset:'NIST Chemistry WebBook, SRD 69',observed:'2027-01-01',
   casDigits:r.cas,inchi:r.inchi,inchiKey:r.inchiKey,cidEvidence:r.cidEvidence,
   cidEvidenceKind:'indexed-public-identity',connectivity:'standard-InChI-c-layer',
   hydrogenRepresentation:'conventional-neutral-graph',stereochemistryRendered:false}
 };
}
// Offline integrity only: these checks do not contact NIST or PubChem or
// establish chemical valence, tautomer or stereochemical correctness.
export function validateReferenceBatch(records){
 const ids=new Set(),keys=new Set(),edgeKey=es=>es.map(e=>e.slice().sort((a,b)=>a-b).join(':')).sort().join('|');
 for(const m of records){
  const e=m.identityEvidence;
  if(!/^\d+$/.test(m.cid)||ids.has(m.cid)||!/^[A-Z]{14}-[A-Z]{10}-[A-Z]$/.test(e.inchiKey)||keys.has(e.inchiKey)){
   throw Error('Identity collision or malformed key');
  }
  ids.add(m.cid);keys.add(e.inchiKey);
  if(e.dataset!=='NIST Chemistry WebBook, SRD 69'||e.observed!=='2027-01-01'||!/^\d+$/.test(e.casDigits)||
     m.identityBasis!=='https://webbook.nist.gov/cgi/cbook.cgi?ID=C'+e.casDigits||
     m.source!=='https://pubchem.ncbi.nlm.nih.gov/compound/'+m.cid||
     !e.cidEvidence.startsWith('https://pubchem.ncbi.nlm.nih.gov/compound/')||
     e.cidEvidenceKind!=='indexed-public-identity'||e.connectivity!=='standard-InChI-c-layer'||
     e.hydrogenRepresentation!=='conventional-neutral-graph'||e.stereochemistryRendered!==false||
     !e.inchi.startsWith('InChI=1S/')||m.formula!==e.inchi.split('/')[1]||
     m.coordinateKind!=='schematic'||m.units!==null)throw Error('Reference provenance or label drift');
  const expected=elementsOf(m.formula).sort().join(','),actual=m.atoms.map(a=>a[0]).sort().join(',');
  if(expected!==actual)throw Error('Formula drift');
  const heavy=elementsOf(m.formula).filter(a=>a!=='H');
  if(heavy.some((a,i)=>a!==m.atoms[i][0]))throw Error('Heavy atom index drift');
  const selected=m.bonds.filter(([a,b])=>a<heavy.length&&b<heavy.length).map(a=>a.map(i=>i+1));
  if(edgeKey(selected)!==edgeKey(heavyEdgesOf(e.inchi)))throw Error('Heavy connectivity drift');
  for(let i=heavy.length;i<m.atoms.length;i++){
   const incident=m.bonds.filter(b=>b.includes(i));
   if(incident.length!==1||!incident[0].some(j=>j<heavy.length))throw Error('Hydrogen attachment drift');
  }
 }
 return records;
}
export default validateReferenceBatch(data.map(make));
