// SPDX-License-Identifier: 0BSD
export const colors={H:'#e5eef8',C:'#71869d',N:'#86afff',O:'#ff8295'};
const own=(o,k)=>Object.hasOwn(o,k);
export function formulaOf(atoms){
 const count={};for(const [s] of atoms)count[s]=(count[s]||0)+1;
 const keys=Object.keys(count).sort((a,b)=>a==='C'?-1:b==='C'?1:a==='H'&&count.C?-1:b==='H'&&count.C?1:a.localeCompare(b));
 return keys.map(k=>k+(count[k]>1?count[k]:'')).join('');
}
export function validate(records){
 if(!Array.isArray(records)||!records.length)throw Error('No reference records');
 const ids=new Set();
 for(const m of records){
  if(!m||typeof m.cid!=='string'||!/^\d+$/.test(m.cid)||ids.has(m.cid)||typeof m.name!=='string'||!m.name.trim())throw Error('Invalid identity');
  ids.add(m.cid);
  if(m.source!=='https://pubchem.ncbi.nlm.nih.gov/compound/'+m.cid||typeof m.identityBasis!=='string'||!/^https:\/\//.test(m.identityBasis))throw Error('Invalid provenance');
  if(m.coordinateKind!=='schematic'||m.units!==null)throw Error('Unsupported coordinate evidence');
  if(!Array.isArray(m.atoms)||m.atoms.length<2||m.atoms.length>64||m.atoms.some(a=>!Array.isArray(a)||a.length!==4||!own(colors,a[0])||a.slice(1).some(x=>!Number.isFinite(x)||Math.abs(x)>100)))throw Error('Invalid atom layout');
  if(formulaOf(m.atoms)!==m.formula)throw Error('Formula and atoms disagree');
  if(!Array.isArray(m.bonds)||!m.bonds.length)throw Error('Missing connectivity');
  const seen=new Set(),adj=m.atoms.map(()=>[]);
  for(const e of m.bonds){
   if(!Array.isArray(e)||e.length!==2||e.some(i=>!Number.isInteger(i)||i<0||i>=m.atoms.length)||e[0]===e[1])throw Error('Invalid edge');
   const [a,b]=e, key=[a,b].sort((x,y)=>x-y).join(':');
   if(seen.has(key))throw Error('Duplicate edge');seen.add(key);adj[a].push(b);adj[b].push(a);
  }
  const visited=new Set([0]),stack=[0];while(stack.length){for(const i of adj[stack.pop()])if(!visited.has(i)){visited.add(i);stack.push(i)}}
  if(visited.size!==m.atoms.length)throw Error('Disconnected schematic');
 }
 return records;
}
export function choose(records,id){return records.find(m=>m.cid===id)||records[0]}
export function selectionURL(url,cid){
 const u=new URL(url);u.searchParams.set('molecule',cid);return u;
}
export function project(m,yaw=0,pitch=0,hydrogen=true){
 if(!Number.isFinite(yaw)||!Number.isFinite(pitch))throw Error('Invalid rotation');
 const center=[1,2,3].map(k=>m.atoms.reduce((s,a)=>s+a[k],0)/m.atoms.length);
 const radius=Math.max(...m.atoms.map(a=>Math.hypot(...center.map((c,i)=>a[i+1]-c))),1);
 const scale=104/radius,cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
 const points=m.atoms.map(([element,a,b,c],index)=>{
  const [x,y,z]=[a-center[0],b-center[1],c-center[2]];
  const xx=x*cy+z*sy, zz=-x*sy+z*cy;
  const depth=y*sx+zz*cx, perspective=1/(1-depth/(5*radius));
  return {index,element,x:180+scale*perspective*xx,y:150-scale*perspective*(y*cx-zz*sx),z:depth,perspective};
 });
 const visible=points.filter(p=>hydrogen||p.element!=='H');
 const allowed=new Set(visible.map(p=>p.index));
 return {atoms:visible.sort((a,b)=>a.z-b.z),bonds:m.bonds.filter(([a,b])=>allowed.has(a)&&allowed.has(b)).map(([a,b])=>[points[a],points[b]]).sort((a,b)=>a[0].z+a[1].z-b[0].z-b[1].z)};
}
