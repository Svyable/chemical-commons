// SPDX-License-Identifier: 0BSD
// Dimensionless hydrogen eigenfunctions ψ̃=a₀^(3/2) ψ for Z=1, Cartesian x,y,z in a₀.
// Standard hydrogen radial functions and complex spherical harmonics; fixed phase convention.
export const states=[];
const labels=['s','p','d'];
for(let n=1;n<=3;n++)for(let l=0;l<n;l++)for(let m=-l;m<=l;m++){
 const id=n+labels[l]+(l?':'+m:''), name=n+labels[l]+(l?' · m='+String(m).replace('-','−'):'');
 states.push({id,name,n,l,m,radius:n===1?5:n===2?(l===0?11:9):(l===0?22:l===1?19:16),radialNodes:n-l-1});
}
states.push({id:'mix',name:'1s ⊕ 2p · coherent beat',n:null,l:null,m:null,radius:9,radialNodes:null});
export const defaultState='2p:1';
export const stateFor=id=>states.find(s=>s.id===id)||states.find(s=>s.id===defaultState);
const sq=Math.sqrt, pi=Math.PI, exp=Math.exp;
function basis(s,x,y,z){
 const r=Math.hypot(x,y,z), {n,l,m}=s;
 if(n===1)return [exp(-r)/sq(pi),0];
 if(n===2){
  const e=exp(-r/2);
  if(l===0)return [(2-r)*e/(4*sq(2*pi)),0];
  if(m===0)return [z*e/(4*sq(2*pi)),0];
  return [-m*x*e/(8*sq(pi)),-y*e/(8*sq(pi))];
 }
 const e=exp(-r/3);
 if(l===0)return [(27-18*r+2*r*r)*e/(81*sq(3*pi)),0];
 if(l===1){
  const f=(1-r/6)*e;
  if(m===0)return [2*sq(2)*z*f/(27*sq(pi)),0];
  return [-m*2*x*f/(27*sq(pi)),-2*y*f/(27*sq(pi))];
 }
 if(m===0)return [(3*z*z-r*r)*e/(81*sq(6*pi)),0];
 if(Math.abs(m)===1)return [-m*z*x*e/(81*sq(pi)),-z*y*e/(81*sq(pi))];
 return [(x*x-y*y)*e/(162*sq(pi)),m*x*y*e/(162*sq(pi))];
}
export function components(id,x,y,z){
 if(![x,y,z].every(Number.isFinite))throw Error('Invalid Cartesian point');
 return id==='mix'?[basis(stateFor('1s'),x,y,z),basis(stateFor('2p:1'),x,y,z)]:[basis(stateFor(id),x,y,z)];
}
// For a stationary eigenstate θ changes only a global phase convention.
// For mix, θ=(E₂−E₁)t/ħ after dropping a common overall phase.
export function atPhase(parts,theta){
 if(!Number.isFinite(theta))throw Error('Invalid phase');
 const c=Math.cos(theta),s=Math.sin(theta);
 const [a,b]=parts.at(-1),re=a*c+b*s,im=b*c-a*s;
 return parts.length===2?[(parts[0][0]+re)/sq(2),(parts[0][1]+im)/sq(2)]:[re,im];
}
export const density=([re,im])=>re*re+im*im;
export const psi=(id,x,y,z,theta=0)=>atPhase(components(id,x,y,z),theta);
export const phaseOf=([re,im])=>Math.atan2(im,re);
export function displayScale(id){
 // Fixed per-state upper/approximate display maximum from a deterministic fine radial/angular grid.
 // An analytical triangle-inequality cap for the coherent mixture avoids time-dependent rescaling.
 if(id==='mix')return (sq(displayScale('1s'))+sq(displayScale('2p:1')))**2/2;
 const s=stateFor(id);let best=0;
 for(let i=0;i<=400;i++)for(let j=0;j<=32;j++){
  const r=s.radius*i/400,u=-1+2*j/32;
  best=Math.max(best,density(basis(s,r*sq(Math.max(0,1-u*u)),0,r*u)));
 }
 return best;
}
export function describe(id){
 const s=stateFor(id);
 if(s.id==='mix')return 'ψ̃ = (ψ̃₁ₛ + exp(−iθ) ψ̃₂ₚ,+₁)/√2. Relative-phase interference redistributes density while total probability stays one.';
 const radial=s.radialNodes===0?'No radial node.':s.radialNodes+' radial node'+(s.radialNodes===1?'':'s')+'.';
 const angular=s.l===0?'Spherically symmetric.':s.m===0?(s.l===1?'Equatorial nodal plane; two lobes.':'Two angular nodal cones; axial lobes and equatorial belt.'):(Math.abs(s.m)===s.l?'Axial node; azimuthally symmetric probability density with winding phase.':'Axial and equatorial nodes. Probability density is azimuthally symmetric.');
 return 'ψ̃ = R'+s.n+s.l+'(ρ)Y'+s.l+','+s.m+'(θ,φ), normalized. '+radial+' '+angular;
}
export function quantumURL(url,state,mode){
 const u=new URL(url);u.searchParams.set('orbital',state);u.searchParams.set('qview',mode);return u;
}
