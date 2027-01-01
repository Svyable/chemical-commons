// SPDX-License-Identifier: 0BSD
// Small factual coordinate transcriptions from NIST CCCBDB release 22 (May 2022).
// Table labels are preserved; ethanol is reordered to match the existing graph.
const ref=(cas,reference,doi,atoms,labels,bondLengths,note='')=>({
 kind:'experimental-reference',units:'angstrom',release:'NIST CCCBDB Release 22 · May 2022',
 observed:'2027-01-01',source:'https://cccbdb.nist.gov/expgeom2x.asp?casno='+cas,
 reference,doi,atoms,labels,bondLengths,note
});
export default {
 '962':ref('7732185','Hoy & Bunker (1979)','10.1016/0022-2852(79)90019-5',[
  ['O',0,0,.1173],['H',0,.7572,-.4692],['H',0,-.7572,-.4692]
 ],['O1','H2','H3'],[.9578,.9578]),
 '297':ref('74828','Hirota (1979)','10.1016/0022-2852(79)90103-6',[
  ['C',0,0,0],['H',.6276,.6276,.6276],['H',.6276,-.6276,-.6276],
  ['H',-.6276,.6276,-.6276],['H',-.6276,-.6276,.6276]
 ],['C1','H2','H3','H4','H5'],[1.0870,1.0870,1.0870,1.0870]),
 '702':ref('64175','Coussan et al. (1998)','10.1021/jp9805961',[
  ['C',1.1879,-.3829,0],['C',0,.5526,0],['O',-1.1867,-.2472,0],
  ['H',2.0985,.2306,0],['H',1.1184,-1.0093,.8869],['H',1.1184,-1.0093,-.8869],
  ['H',-.0227,1.1812,.8852],['H',-.0227,1.1812,-.8852],['H',-1.9237,.3850,0]
 ],['C1','C2','O3','H5','H6','H7','H8','H9','H4'],[1.5120,1.4310,1.0980,1.0880,1.0880,1.0860,1.0860,.9710],
 'The source internal-coordinate list interchanges the C1–H5 and C1–H6 distances relative to its Cartesian rows and distance matrix. This view retains the Cartesian labels and matrix values; no correction to the publication is inferred.')
};
