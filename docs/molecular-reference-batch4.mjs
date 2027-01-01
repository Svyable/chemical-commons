// SPDX-License-Identifier: 0BSD
// Educational reference batch 4: exact NIST/PubChem identity matches and
// original dimensionless layouts. Only the cited ethyl acetate reference
// has enabled experimental-derived coordinates; no safety inference.
import {make,validateReferenceBatch} from './molecular-reference-batch1.mjs';
const data=[
{"cid":"8857","name":"Ethyl acetate","cas":"141786","inchi":"InChI=1S/C4H8O2/c1-3-6-4(2)5/h3H2,1-2H3","inchiKey":"XEKOWRVHYACXOJ-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/8857","heavyEdges":[[1,3],[3,6],[6,4],[4,2],[4,5]],"hydrogens":[[1,3],[2,3],[3,2]],"layout":[[-6,0],[6,0],[-3,1],[3,1],[3,4],[0,0]]},
{"cid":"7762","name":"Ethyl butyrate","cas":"105544","inchi":"InChI=1S/C6H12O2/c1-3-5-6(7)8-4-2/h3-5H2,1-2H3","inchiKey":"OBNCKNCVKJNDBV-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/7762","heavyEdges":[[1,3],[3,5],[5,6],[6,7],[6,8],[8,4],[4,2]],"hydrogens":[[1,3],[2,3],[3,2],[4,2],[5,2]],"layout":[[-9,0],[9,0],[-6,1],[6,1],[-3,0],[0,1],[0,4],[3,0]]},
{"cid":"31276","name":"Isoamyl acetate","cas":"123922","inchi":"InChI=1S/C7H14O2/c1-6(2)4-5-9-7(3)8/h6H,4-5H2,1-3H3","inchiKey":"MLFHJEHSLIIPHL-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/31276","heavyEdges":[[1,6],[6,2],[6,4],[4,5],[5,9],[9,7],[7,3],[7,8]],"hydrogens":[[1,3],[2,3],[3,3],[4,2],[5,2],[6,1]],"layout":[[-9,3],[-9,-3],[9,1],[-3,1],[0,0],[-6,0],[6,0],[6,-3],[3,1]]},
{"cid":"12180","name":"Methyl butyrate","cas":"623427","inchi":"InChI=1S/C5H10O2/c1-3-4-5(6)7-2/h3-4H2,1-2H3","inchiKey":"UUIQMZJEGPQKFD-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/12180","heavyEdges":[[1,3],[3,4],[4,5],[5,6],[5,7],[7,2]],"hydrogens":[[1,3],[2,3],[3,2],[4,2]],"layout":[[-7.5,0],[7.5,1],[-4.5,1],[-1.5,0],[1.5,1],[1.5,4],[4.5,0]]},
{"cid":"7749","name":"Ethyl propionate","cas":"105373","inchi":"InChI=1S/C5H10O2/c1-3-5(6)7-4-2/h3-4H2,1-2H3","inchiKey":"FKRCODPIKNYEAC-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/7749","heavyEdges":[[1,3],[3,5],[5,6],[5,7],[7,4],[4,2]],"hydrogens":[[1,3],[2,3],[3,2],[4,2]],"layout":[[-7.5,0],[7.5,1],[-4.5,1],[4.5,0],[-1.5,0],[-1.5,-3],[1.5,1]]},
{"cid":"8635","name":"Methyl anthranilate","cas":"134203","inchi":"InChI=1S/C8H9NO2/c1-11-8(10)6-4-2-3-5-7(6)9/h2-5H,9H2,1H3","inchiKey":"VAMXMNNIEUEQDV-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/8635","heavyEdges":[[1,11],[11,8],[8,10],[8,6],[6,4],[4,2],[2,3],[3,5],[5,7],[7,6],[7,9]],"hydrogens":[[1,3],[2,1],[3,1],[4,1],[5,1],[9,2]],"layout":[[-5.2,-7.5],[-2.6,1.5],[0,3],[-2.6,-1.5],[2.6,1.5],[0,-3],[2.6,-1.5],[0,-6],[5.2,-3],[2.6,-7.5],[-2.6,-7.5]]},
{"cid":"8785","name":"Benzyl acetate","cas":"140114","inchi":"InChI=1S/C9H10O2/c1-8(10)11-7-9-5-3-2-4-6-9/h2-6H,7H2,1H3","inchiKey":"QUKGYYKBILRGFE-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/8785","heavyEdges":[[1,8],[8,10],[8,11],[11,7],[7,9],[9,5],[5,3],[3,2],[2,4],[4,6],[6,9]],"hydrogens":[[1,3],[2,1],[3,1],[4,1],[5,1],[6,1],[7,2]],"layout":[[0,-15],[0,3],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[2.6,-1.5],[0,-6],[0,-12],[0,-3],[3,-12],[0,-9]]},
{"cid":"2345","name":"Benzyl benzoate","cas":"120514","inchi":"InChI=1S/C14H12O2/c15-14(13-9-5-2-6-10-13)16-11-12-7-3-1-4-8-12/h1-10H,11H2","inchiKey":"SESFRYSPDFLNCH-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/2345","heavyEdges":[[15,14],[14,13],[13,9],[9,5],[5,2],[2,6],[6,10],[10,13],[14,16],[16,11],[11,12],[12,7],[7,3],[3,1],[1,4],[4,8],[8,12]],"hydrogens":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1],[11,2]],"layout":[[0,-12],[0,9],[-2.6,-10.5],[2.6,-10.5],[-2.6,7.5],[2.6,7.5],[-2.6,-7.5],[2.6,-7.5],[-2.6,4.5],[2.6,4.5],[0,-3],[0,-6],[0,3],[0,0],[3,0],[-3,-1.5]]},
{"cid":"4133","name":"Methyl salicylate","cas":"119368","inchi":"InChI=1S/C8H8O3/c1-11-8(10)6-4-2-3-5-7(6)9/h2-5,9H,1H3","inchiKey":"OSWPMRLSEDHDFF-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/4133","heavyEdges":[[1,11],[11,8],[8,10],[8,6],[6,4],[4,2],[2,3],[3,5],[5,7],[7,6],[7,9]],"hydrogens":[[1,3],[2,1],[3,1],[4,1],[5,1],[9,1]],"layout":[[-5.2,-7.5],[-2.6,1.5],[0,3],[-2.6,-1.5],[2.6,1.5],[0,-3],[2.6,-1.5],[0,-6],[5.2,-3],[2.6,-7.5],[-2.6,-7.5]]},
{"cid":"7738","name":"4-Methoxybenzyl alcohol","cas":"105135","inchi":"InChI=1S/C8H10O2/c1-10-8-4-2-7(6-9)3-5-8/h2-5,9H,6H2,1H3","inchiKey":"MSHFRERJPWKJFX-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/7738","heavyEdges":[[1,10],[10,8],[8,4],[4,2],[2,7],[7,6],[6,9],[7,3],[3,5],[5,8]],"hydrogens":[[1,3],[2,1],[3,1],[4,1],[5,1],[6,2],[9,1]],"layout":[[0,-9],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[2.6,-1.5],[0,6],[0,3],[0,-3],[0,9],[0,-6]]},
{"cid":"244","name":"Benzyl alcohol","cas":"100516","inchi":"InChI=1S/C7H8O/c8-6-7-4-2-1-3-5-7/h1-5,8H,6H2","inchiKey":"WVDDGKGOMKODPV-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/244","heavyEdges":[[8,6],[6,7],[7,4],[4,2],[2,1],[1,3],[3,5],[5,7]],"hydrogens":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,2],[8,1]],"layout":[[0,3],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[2.6,-1.5],[0,-6],[0,-3],[0,-9]]},
{"cid":"240","name":"Benzaldehyde","cas":"100527","inchi":"InChI=1S/C7H6O/c8-6-7-4-2-1-3-5-7/h1-6H","inchiKey":"HUMNYLRZRPPJDN-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/240","heavyEdges":[[8,6],[6,7],[7,4],[4,2],[2,1],[1,3],[3,5],[5,7]],"hydrogens":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1]],"layout":[[0,3],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[2.6,-1.5],[0,-6],[0,-3],[2.6,-7.5]]},
{"cid":"7410","name":"Acetophenone","cas":"98862","inchi":"InChI=1S/C8H8O/c1-7(9)8-5-3-2-4-6-8/h2-6H,1H3","inchiKey":"KWOLFJPFCHCOCG-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/7410","heavyEdges":[[1,7],[7,9],[7,8],[8,5],[5,3],[3,2],[2,4],[4,6],[6,8]],"hydrogens":[[1,3],[2,1],[3,1],[4,1],[5,1],[6,1]],"layout":[[-2.6,-7.5],[0,3],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[2.6,-1.5],[0,-6],[0,-3],[2.6,-7.5]]},
{"cid":"323","name":"Coumarin","cas":"91645","inchi":"InChI=1S/C9H6O2/c10-9-6-5-7-3-1-2-4-8(7)11-9/h1-6H","inchiKey":"ZYGHJZDHTFUPRJ-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/323","heavyEdges":[[10,9],[9,6],[6,5],[5,7],[7,3],[3,1],[1,2],[2,4],[4,8],[8,7],[8,11],[11,9]],"hydrogens":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1]],"layout":[[-5.2,1.5],[-5.2,-1.5],[-2.6,3],[-2.6,-3],[2.6,3],[5.2,1.5],[0,1.5],[0,-1.5],[5.2,-1.5],[7.8,-3],[2.6,-3]]},
{"cid":"8467","name":"Ethyl vanillin","cas":"121324","inchi":"InChI=1S/C9H10O3/c1-2-12-9-5-7(6-10)3-4-8(9)11/h3-6,11H,2H2,1H3","inchiKey":"CBOQJANXLMLOSS-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/8467","heavyEdges":[[1,2],[2,12],[12,9],[9,5],[5,7],[7,6],[6,10],[7,3],[3,4],[4,8],[8,9],[8,11]],"hydrogens":[[1,3],[2,2],[3,1],[4,1],[5,1],[6,1],[11,1]],"layout":[[-10.4,-3],[-7.8,-1.5],[2.6,1.5],[2.6,-1.5],[-2.6,1.5],[0,6],[0,3],[0,-3],[-2.6,-1.5],[0,9],[0,-6],[-5.2,-3]]},
{"cid":"460","name":"Guaiacol","cas":"90051","inchi":"InChI=1S/C7H8O2/c1-9-7-5-3-2-4-6(7)8/h2-5,8H,1H3","inchiKey":"LHGVFZTZFXWLCP-UHFFFAOYSA-N","cidEvidence":"https://pubchem.ncbi.nlm.nih.gov/compound/460","heavyEdges":[[1,9],[9,7],[7,5],[5,3],[3,2],[2,4],[4,6],[6,7],[6,8]],"hydrogens":[[1,3],[2,1],[3,1],[4,1],[5,1],[8,1]],"layout":[[-5.2,-7.5],[0,3],[-2.6,1.5],[2.6,1.5],[-2.6,-1.5],[2.6,-1.5],[0,-3],[5.2,-3],[-2.6,-6]]}
];
const ethylAcetateGeometry={
  "kind": "experimental-reference",
  "units": "angstrom",
  "release": "NIST CCCBDB Release 22 · May 2022",
  "observed": "2027-01-01",
  "source": "https://cccbdb.nist.gov/expgeom2x.asp?casno=141786",
  "reference": "K. Kuchitsu (ed.), Structure of Free Polyatomic Molecules - Basic Data (1998)",
  "doi": "10.1007/978-3-642-45748-7",
  "atoms": [
    [
      "C",
      -2.434,
      1.0102,
      0
    ],
    [
      "C",
      1.0009,
      -1.6266,
      0
    ],
    [
      "C",
      -1.2859,
      0.0218,
      0
    ],
    [
      "C",
      1.0752,
      -0.1205,
      0
    ],
    [
      "O",
      2.2122,
      0.2727,
      0
    ],
    [
      "O",
      0,
      0.6876,
      0
    ],
    [
      "H",
      -2.3515,
      1.6322,
      0.9096
    ],
    [
      "H",
      -3.3794,
      0.4382,
      0
    ],
    [
      "H",
      -2.3515,
      1.6322,
      -0.9096
    ],
    [
      "H",
      0.4586,
      -1.9362,
      0.9117
    ],
    [
      "H",
      2.0357,
      -2.0141,
      0
    ],
    [
      "H",
      0.4586,
      -1.9362,
      -0.9117
    ],
    [
      "H",
      -1.3528,
      -0.6036,
      -0.9086
    ],
    [
      "H",
      -1.3528,
      -0.6036,
      0.9086
    ]
  ],
  "labels": [
    "C14",
    "C7",
    "C10",
    "C2",
    "O1",
    "O3",
    "H11",
    "H12",
    "H13",
    "H4",
    "H5",
    "H6",
    "H8",
    "H9"
  ],
  "bondLengths": [
    1.515,
    1.448,
    1.345,
    1.508,
    1.203,
    1.105,
    1.105,
    1.105,
    1.105,
    1.105,
    1.105,
    1.105,
    1.105
  ],
  "note": "Tabulated Cartesian model from experimental internal-coordinate data; the source marks two dihedrals assumed. Atom labels are reordered to the InChI heavy order and conventional H attachment. Distances recomputed from rounded coordinates."
};
const records=data.map(make);
records[0].geometry=ethylAcetateGeometry;
export default validateReferenceBatch(records);
