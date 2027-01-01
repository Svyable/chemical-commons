// SPDX-License-Identifier: 0BSD
import {validate,project,choose,selectionURL,colors,displayGeometry,bondDistance} from './molecular-model.mjs';
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const make=(tag,attrs={},content)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content!==undefined)e.textContent=content;return e};
function option(value,label){const o=document.createElement('option');o.value=value;o.textContent=label;return o}
// Older cached HTML does not have these optional labels. Preserve the
// existing viewer in that case, and never display a count before validation.
function updateCatalogCount(count=null){
 const number=$('molecular-catalog-count'),caption=$('molecular-catalog-caption'),evidence=$('molecular-catalog-evidence');
 if(number)number.textContent=count===null?'—':String(count);
 if(caption)caption.textContent=(count===null?'Viewer references unavailable':'Current viewer references')+' · 12 original identity-pilot records';
 if(evidence)evidence.textContent=count===null?'Current viewer catalog unavailable; no validated count.':count+' validated offline reference graphs.';
}
export async function initMolecules(){
 const svg=$('molecular-view'),select=$('molecular-select'),inspector=$('molecular-inspect'),hydrogen=$('molecular-hydrogen'),geometry=$('molecular-geometry');
 const orbit=[...document.querySelectorAll('[data-orbit]')], reset=$('molecular-reset');
 try{
  const {default:records}=await import('./molecular-data.mjs');
  validate(records);
  const query=new URL(location.href).searchParams;
  let m=choose(records,query.get('molecule')), yaw=-.3,pitch=.18,active='',drag=null;
  let mode=m.geometry&&query.get('geometry')!=='schematic'?'reference':'schematic';
  const defaultYaw=-.3,defaultPitch=.18;
  select.replaceChildren(...records.map(r=>option(r.cid,r.name+' · '+r.formula)));select.value=m.cid;
  for(const el of [select,inspector,hydrogen,reset,...orbit])el.disabled=false;
  function atomLabel(i){return mode==='reference'?' · NIST '+m.geometry.labels[i]:''}
  function refreshInspector(){
   const value=active;const entries=[option('','Overview')];for(const [i,a] of m.atoms.entries())if(hydrogen.checked||a[0]!=='H')entries.push(option('a'+i,'Atom '+(i+1)+' · '+a[0]+atomLabel(i)));
   for(const [i,[a,b]] of m.bonds.entries())if(hydrogen.checked||m.atoms[a][0]!=='H'&&m.atoms[b][0]!=='H')entries.push(option('b'+i,'Connection '+(i+1)+' · '+m.atoms[a][0]+'–'+m.atoms[b][0]));
   inspector.replaceChildren(...entries);active=entries.some(e=>e.value===value)?value:'';inspector.value=active;
  }
  function readout(){
   const i=Number(active.slice(1));
   if(active.startsWith('a')&&m.atoms[i]){
    const neighbors=m.bonds.filter(e=>e.includes(i)).map(e=>m.atoms[e[0]===i?e[1]:e[0]][0]);
    $('molecular-readout').textContent='Atom '+(i+1)+' · '+m.atoms[i][0]+' · '+neighbors.length+' graph neighbors: '+neighbors.join(', ')+'.'+(mode==='reference'?' NIST '+m.geometry.labels[i]+'.':'');
   }else if(active.startsWith('b')&&m.bonds[i]){
    const [a,b]=m.bonds[i],d=bondDistance(m,mode,i);
    $('molecular-readout').textContent='Connection '+(i+1)+': atom '+(a+1)+' ('+m.atoms[a][0]+') ↔ atom '+(b+1)+' ('+m.atoms[b][0]+'). '+(d===null?'Adjacency only.':'NIST '+m.geometry.labels[a]+'–'+m.geometry.labels[b]+': '+d.toFixed(4)+' Å from tabulated coordinates (rounded).');
   }else $('molecular-readout').textContent='Explore '+m.atoms.length+' atoms and '+m.bonds.length+' connections. Select an atom or connection.';
  }
  function draw(){
   const p=project(displayGeometry(m,mode),yaw,pitch,hydrogen.checked), defs=make('defs');
   for(const [symbol,color] of Object.entries(colors)){
    const gradient=make('radialGradient',{id:'molecular-ball-'+symbol,cx:'32%',cy:'25%',r:'76%'});
    gradient.append(make('stop',{'offset':'0%','stop-color':'#fff','stop-opacity':'.96'}),make('stop',{'offset':'25%','stop-color':color}),make('stop',{'offset':'100%','stop-color':'#202b45'}));defs.append(gradient);
   }
   svg.replaceChildren(make('title',{},m.name+(mode==='reference'?' · NIST reference geometry':' · schematic reference graph')),defs);
   const rings=make('g',{fill:'none',stroke:'#54728b','stroke-opacity':'.36','pointer-events':'none'});
   rings.append(make('circle',{cx:180,cy:150,r:129,'stroke-dasharray':'2 8'}),make('circle',{cx:180,cy:150,r:85,'stroke-dasharray':'1 12'}),make('ellipse',{cx:180,cy:150,rx:130,ry:49,transform:'rotate(-22 180 150)'}),make('path',{d:'M180 12V288M42 150H318','stroke-dasharray':'2 14'}));svg.append(rings);
   const primitives=[];
   for(const [a,b] of p.bonds){const i=m.bonds.findIndex(e=>e.includes(a.index)&&e.includes(b.index)),selected=active==='b'+i;
    const g=make('g',{'data-pick':'b'+i,'data-edge':i});
    g.append(make('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'#08101d','stroke-width':selected?10:7,'stroke-linecap':'round'}),make('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:selected?'#ffd18c':'#a9bfd6','stroke-width':selected?5:3.5,'stroke-linecap':'round'}),make('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'transparent','stroke-width':16}));primitives.push([(a.z+b.z)/2,g]);}
   for(const a of p.atoms){const radius=(a.element==='H'?9:15)*a.perspective, selected=active==='a'+a.index, g=make('g',{'data-pick':'a'+a.index,'data-atom':a.index});
    g.append(make('title',{},'Atom '+(a.index+1)+' · '+a.element),make('circle',{cx:a.x,cy:a.y,r:radius+5,fill:colors[a.element],'fill-opacity':'.13'}),make('circle',{cx:a.x,cy:a.y,r:radius,fill:'url(#molecular-ball-'+a.element+')',stroke:selected?'#ffd18c':colors[a.element],'stroke-width':selected?3:1.2}),make('text',{x:a.x,y:a.y+3.5,'text-anchor':'middle',fill:'#091321','font-size':a.element==='H'?8:11,'font-weight':800,'pointer-events':'none'},a.element));primitives.push([a.z,g]);}
   for(const [,g] of primitives.sort((a,b)=>a[0]-b[0]))svg.append(g);
   svg.setAttribute('aria-label',m.name+(mode==='reference'?' NIST experimental-geometry reference. ':' schematic molecular graph. ')+p.atoms.length+' visible atoms and '+p.bonds.length+' visible connections. Use arrow keys to rotate; inspect from the selector.');
   $('molecular-orientation').textContent=Math.round(yaw*180/Math.PI)+'° / '+Math.round(pitch*180/Math.PI)+'°';
  }
  function refresh(){
   const reference=mode==='reference'&&m.geometry;
   geometry.replaceChildren(option('schematic','Schematic · dimensionless'),...(m.geometry?[option('reference','NIST reference · Å')]:[]));geometry.value=mode;geometry.disabled=!m.geometry;
   $('molecular-coordinate-badge').textContent=reference?'NIST reference · Å':'Schematic · not a conformer';
   $('molecular-coordinate-badge').className='badge '+(reference?'safe':'warn');
   $('molecular-mode').textContent=reference?'NIST geometry · Å':'Connectivity model';
   $('molecular-help').textContent=reference?'Cartesian positions as tabulated by NIST, derived from experimental geometry data; not direct atom images. Atom sizes and view scale are illustrative. Distance readouts recompute from rounded coordinates; no bond order, energy or safety inference.':'Original dimensionless diagram positions. No measured or computed conformer coordinates, bond lengths, bond orders, energy or safety claims. Connections are adjacency only.';
   $('molecular-geometry-citations').hidden=!reference;$('molecular-geometry-note').hidden=!reference;
   if(reference){const g=m.geometry;$('molecular-geometry-source').href=g.source;$('molecular-geometry-paper').href='https://doi.org/'+g.doi;$('molecular-geometry-paper').textContent=g.reference+' ↗';$('molecular-geometry-note').textContent=g.release+' · observed '+g.observed+'. '+g.note;}
   else{$('molecular-geometry-source').removeAttribute('href');$('molecular-geometry-paper').removeAttribute('href');$('molecular-geometry-note').textContent='';}
   $('molecular-name').textContent=m.name;$('molecular-formula').textContent=m.formula.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[Number(d)]);
   $('molecular-atoms').textContent=m.atoms.length;$('molecular-bonds').textContent=m.bonds.length;$('molecular-cid').textContent=m.cid;
   $('molecular-source').href=m.source;$('molecular-basis').href=m.identityBasis;
   $('molecular-status').textContent=records.length+' offline references · '+(reference?'NIST geometry available':m.geometry?'schematic mode':'no tabulated geometry');
   const u=selectionURL(location.href,m.cid,mode);history.replaceState(null,'',u);
   const share=new URL(u);share.hash='molecules';$('molecular-share').href=share.href;
   refreshInspector();readout();draw();
  }
  function turn(dx,dy){yaw=(yaw+dx)%(2*Math.PI);pitch=(pitch+dy)%(2*Math.PI);draw()}
  for(const b of orbit)b.addEventListener('click',()=>{const [dx,dy]=b.dataset.orbit.split(',').map(Number);turn(dx*.2,dy*.2)});
  reset.addEventListener('click',()=>{yaw=defaultYaw;pitch=defaultPitch;draw()});
  select.addEventListener('change',()=>{m=choose(records,select.value);mode=m.geometry?'reference':'schematic';active='';yaw=defaultYaw;pitch=defaultPitch;refresh()});
  geometry.addEventListener('change',()=>{mode=m.geometry&&geometry.value==='reference'?'reference':'schematic';active='';refresh()});
  hydrogen.addEventListener('change',()=>{refreshInspector();readout();draw()});
  inspector.addEventListener('change',()=>{active=inspector.value;readout();draw()});
  svg.addEventListener('keydown',e=>{const dirs={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]};if(dirs[e.key]){e.preventDefault();turn(...dirs[e.key])}});
  svg.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;drag={x:e.clientX,y:e.clientY,moved:false,pick:e.target.closest('[data-pick]')?.dataset.pick};svg.setPointerCapture(e.pointerId)});
  svg.addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<4)return;drag.moved=true;drag.x=e.clientX;drag.y=e.clientY;turn(dx*.012,dy*.012)});
  svg.addEventListener('pointerup',e=>{if(!drag||!e.isPrimary)return;if(!drag.moved&&drag.pick){active=drag.pick;inspector.value=active;readout();draw()}drag=null;if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId)});
  const cancel=()=>{drag=null};svg.addEventListener('pointercancel',cancel);svg.addEventListener('lostpointercapture',cancel);
  refresh();
  updateCatalogCount(records.length);
 }catch(e){
  updateCatalogCount();
  $('molecular-status').textContent='Reference data unavailable or invalid; interactive view disabled.';
  $('molecular-mode').textContent='Static schematic fallback';
  for(const el of [select,inspector,hydrogen,geometry,reset,...orbit])el.disabled=true;
 }
}
await initMolecules();
