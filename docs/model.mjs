// SPDX-License-Identifier: 0BSD
const fail=(ok,m)=>{if(!ok)throw Error(m)};
const decimal=s=>typeof s==='string'&&/^[1-9][0-9]*$/.test(s);
const isSha=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
export function sizeValue(x,max=64){
  const n=typeof x==='string'&&/^[1-9][0-9]*$/.test(x)?Number(x):x;
  fail(Number.isSafeInteger(n)&&n>=1&&n<=max,'Size outside supported range');return n;
}
export function validTree(n,edges){
  if(!Number.isInteger(n)||n<1||n>6||!Array.isArray(edges)||edges.length!==n-1)return false;
  const adj=Array.from({length:n},()=>[]),seen=new Set();
  for(const e of edges){
    if(!Array.isArray(e)||e.length!==2)return false;
    const [u,v]=e;if(!Number.isInteger(u)||!Number.isInteger(v)||u<0||v<0||u>=n||v>=n||u===v)return false;
    const k=[Math.min(u,v),Math.max(u,v)].join(':');if(seen.has(k))return false;
    seen.add(k);adj[u].push(v);adj[v].push(u);
  }
  if(adj.some(ns=>ns.length>4))return false;
  const reached=new Set([0]),todo=[0];while(todo.length){for(const v of adj[todo.pop()])if(!reached.has(v)){reached.add(v);todo.push(v);}}
  return reached.size===n; // n−1 distinct edges and connected imply acyclic
}
function allRootKey(n,edges){
 const adj=Array.from({length:n},()=>[]);for(const [u,v] of edges){adj[u].push(v);adj[v].push(u)}
 const code=(v,p)=>'('+adj[v].filter(w=>w!==p).map(w=>code(w,v)).sort().join('')+')';
 return adj.map((_,i)=>code(i,-1)).sort()[0];
}
export function decode(data){
  fail(data?.schemaVersion===1&&data.countMax===64&&data.viewerMax===6&&data.generatorVerifiedMax===16
    &&data.releasedCandidateRecords===0&&isSha(data.sourceRevision)&&Object.values(data.sourceBlobs??{}).length===2
    &&Object.values(data.sourceBlobs).every(isSha),'Invalid snapshot metadata');
  fail(Array.isArray(data.counts)&&data.counts.length===64&&data.counts.every(decimal),'Invalid exact counts');
  const counts=data.counts.map(s=>BigInt(s)),cumulative=[];let total=0n;
  for(const v of counts){total+=v;cumulative.push(total)}
  fail(cumulative[15]===18030n&&counts[35]===1295297588128n&&cumulative[35]===2095006768949n
    &&data.generatorVerifiedTotal==='18030','Reference count mismatch');
  fail(Array.isArray(data.examples)&&data.examples.length===6,'Invalid viewer cap');
  for(const [i,p] of data.examples.entries()){
    fail(p.n===i+1&&Array.isArray(p.graphs)&&BigInt(p.graphs.length)===counts[i],'Viewer size/count mismatch');
    const keys=new Set(),alternate=new Set();
    for(const g of p.graphs){fail(typeof g.key==='string'&&/^[VE][()]+$/.test(g.key)&&!keys.has(g.key)&&validTree(p.n,g.edges),'Malformed diagram');keys.add(g.key);
      const key=allRootKey(p.n,g.edges);fail(!alternate.has(key),'Duplicate tree class');alternate.add(key);}
  }
  return {...data,counts,cumulative};
}
export const formatInteger=x=>BigInt(x).toLocaleString('en-US');
export function selected(data,n){
  n=sizeValue(n,data.countMax);return {n,count:data.counts[n-1],cumulative:data.cumulative[n-1],
   status:n<=data.generatorVerifiedMax?'enumeration-checked':'count-only'};
}
export function diagram(data,n,index){
  n=sizeValue(n,data.viewerMax);const gs=data.examples[n-1].graphs;
  fail(Number.isSafeInteger(index)&&index>=0&&index<gs.length,'Diagram index out of range');
  return {n,index,total:gs.length,edges:gs[index].edges};
}
// Chart coordinates are approximate logs for display; exact labels always use BigInt.
export function log10ExactLabel(value){
  const s=BigInt(value).toString();fail(decimal(s),'positive count required');
  const k=Math.min(15,s.length);return Math.log10(Number(s.slice(0,k)))+s.length-k;
}
export function treeLayout(n,edges){
  fail(validTree(n,edges),'Invalid diagram');
  if(n===1)return [{x:160,y:112}];
  const adj=Array.from({length:n},()=>[]);for(const [u,v] of edges){adj[u].push(v);adj[v].push(u)}
  const root=adj.reduce((best,ns,i)=>ns.length>adj[best].length?i:best,0);
  const positions=Array(n);let cursor=0,depthMax=0;
  function visit(v,parent,depth){
    depthMax=Math.max(depth,depthMax);const kids=adj[v].filter(w=>w!==parent).sort((a,b)=>a-b);
    const xs=kids.map(w=>visit(w,v,depth+1));const slot=xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:cursor++;
    positions[v]={slot,depth};return slot;
  }
  visit(root,-1,0);
  return positions.map(p=>({x:cursor===1?160:44+232*p.slot/(cursor-1),y:30+164*p.depth/Math.max(1,depthMax)}));
}
