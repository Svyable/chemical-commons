// SPDX-License-Identifier: 0BSD
// Identity and connectivity reference; the original schematic remains dimensionless.
import geometries from './molecular-geometry.mjs';
import batch1 from './molecular-reference-batch1.mjs';
import batch2 from './molecular-reference-batch2.mjs';
import batch3 from './molecular-reference-batch3.mjs';
import batch4 from './molecular-reference-batch4.mjs';
import batch5 from './molecular-reference-batch5.mjs';
const pilot='https://github.com/Svyable/chemical-commons/blob/08451381a7dcae7c8c7710929338e48729251f06/chemical-space/reference-identities.json';
const make=(cid,name,formula,atoms,bonds,identityBasis)=>({
  cid:String(cid),name,formula,atoms,bonds,identityBasis,
  source:'https://pubchem.ncbi.nlm.nih.gov/compound/'+cid,
  coordinateKind:'schematic',units:null,geometry:geometries[String(cid)]??null
});
const records=[
  make(962,'Water','H2O',[['O',0,0,0],['H',-1,-1,0],['H',1,-1,0]],[[0,1],[0,2]],pilot),
  make(297,'Methane','CH4',[['C',0,0,0],['H',1,1,1],['H',1,-1,-1],['H',-1,1,-1],['H',-1,-1,1]],
    [[0,1],[0,2],[0,3],[0,4]],'https://pubchem.ncbi.nlm.nih.gov/compound/methane'),
  make(702,'Ethanol','C2H6O',[
    ['C',-1,0,0],['C',.4,.1,0],['O',1.6,-.6,0],['H',-1.4,1,.6],
    ['H',-1.4,-.7,.9],['H',-1.5,-.4,-1],['H',.6,1,.8],['H',.5,1,-.8],['H',2.4,0,0]
  ],[[0,1],[1,2],[0,3],[0,4],[0,5],[1,6],[1,7],[2,8]],'https://pubchem.ncbi.nlm.nih.gov/compound/ethanol'),
  make(2519,'Caffeine','C8H10N4O2',[
    ['C',-2.6,1.9,0],['C',-.1,-3.1,0],['C',3,1,0],['C',-2.3,.1,0],
    ['C',0,1,0],['C',0,-1,0],['C',1.45,1.7,0],['C',1.45,-1.7,0],
    ['N',-1.6,-.9,0],['N',-1.5,1.25,0],['N',-.1,-2.1,0],['N',2.2,0,0],
    ['O',1.6,2.9,0],['O',2.1,-2.7,0],['H',-3.4,-.1,0],
    ['H',-3.2,2.4,.7],['H',-3.2,2.4,-.7],['H',-2.2,2.8,0],
    ['H',-.8,-3.7,.6],['H',-.8,-3.7,-.6],['H',.7,-3.7,0],
    ['H',3.8,.7,.6],['H',3.8,.7,-.6],['H',3,2,0]
  ],[[0,9],[9,3],[3,8],[8,5],[5,4],[4,9],[4,6],[6,12],[6,11],[11,2],[11,7],[7,13],[7,10],[10,5],[10,1],[3,14],
    [0,15],[0,16],[0,17],[1,18],[1,19],[1,20],[2,21],[2,22],[2,23]],pilot)
];
// For caffeine, heavy vertex order follows the pinned InChI connectivity 1–14.
// Each edge means adjacency, not valence, bond multiplicity or aromaticity.
export default [...records,...batch1,...batch2,...batch3,...batch4,...batch5];
