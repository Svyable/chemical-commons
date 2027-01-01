// SPDX-License-Identifier: 0BSD
// Axisymmetric density contour, edge bisection, then revolution around z.
// Pure stationary complex hydrogen eigenstates have azimuth-independent density.
import {states,stateFor,psi,density,components,displayScale} from './quantum-model.mjs';
const TAU=2*Math.PI;
export function contour(id,fraction=.2,steps=56,scale=displayScale(id)){
 const s=states.find(t=>t.id===id);
 if(!s||s.id==='mix'||!Number.isFinite(fraction)||fraction<.01||fraction>.8||!Number.isInteger(steps)||steps<24||steps>96||!Number.isFinite(scale)||scale<=0)throw Error('Unsupported isodensity request');
 const R=stateFor(id).radius,dx=R/steps,nz=2*steps,threshold=scale*fraction;
 const field=(x,z)=>density(psi(id,x,0,z));
 const grid=Array.from({length:steps+1},(_,i)=>Array.from({length:nz+1},(_,j)=>{const x=i*dx,z=-R+j*dx;return [x,z,field(x,z)]}));
 const segments=[],cache=new Map();let clipped=false;
 const edge=(a,b)=>{
  // Consistent bisection endpoints avoid gaps between neighboring triangles.
  const key=[a.slice(0,2).join(','),b.slice(0,2).join(',')].sort().join(':');
  if(cache.has(key))return cache.get(key);
  let lo=a,hi=b;if(lo[2]>hi[2])[lo,hi]=[hi,lo];
  for(let k=0;k<28;k++){const x=(lo[0]+hi[0])/2,z=(lo[1]+hi[1])/2,p=[x,z,field(x,z)];if(p[2]<threshold)lo=p;else hi=p;}
  const point=[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2];cache.set(key,point);return point;
 };
 const triangle=(a,b,c)=>{
  const pts=[];for(const [p,q] of [[a,b],[b,c],[c,a]])if((p[2]>=threshold)!==(q[2]>=threshold))pts.push(edge(p,q));
  if(pts.length===2&&Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1])>1e-9)segments.push(pts);
 };
 for(let i=0;i<steps;i++)for(let j=0;j<nz;j++){const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];triangle(a,b,c);triangle(a,c,d);}
 for(let i=0;i<=steps;i++)if(grid[i][0][2]>=threshold||grid[i][nz][2]>=threshold)clipped=true;
 for(let j=0;j<=nz;j++)if(grid[steps][j][2]>=threshold)clipped=true;
 return {id,R,threshold,fraction,segments,clipped};
}
export function surface(id,fraction=.2,steps=56,azimuth=64,scale=displayScale(id)){
 if(!Number.isInteger(azimuth)||azimuth<24||azimuth>96)throw Error('Unsupported azimuth resolution');
 const mesh=contour(id,fraction,steps,scale),facets=[];
 const field=(s,z)=>density(psi(id,s,0,z)),h=mesh.R*1e-4;
 for(const [a,b] of mesh.segments){
  const r=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
  const gr=(field(r+h,z)-field(r-h,z))/(2*h),gz=(field(r,z+h)-field(r,z-h))/(2*h);
  const norm=Math.hypot(gr,gz);if(norm===0)continue;
  for(let j=0;j<azimuth;j++){
   const p=TAU*j/azimuth,q=TAU*(j+1)/azimuth,m=(p+q)/2,cm=Math.cos(m),sm=Math.sin(m),
    point=([r,z],f)=>[r*Math.cos(f),r*Math.sin(f),z];
   const vertices=[point(a,p),point(b,p),point(b,q),point(a,q)];
   if(a[0]<1e-8&&b[0]<1e-8)continue;
   facets.push({vertices,center:[r*cm,r*sm,z],normal:[-gr*cm/norm,-gr*sm/norm,-gz/norm],parts:components(id,r*cm,r*sm,z)});
  }
 }
 return {...mesh,facets};
}
