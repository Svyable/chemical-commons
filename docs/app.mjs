// SPDX-License-Identifier: 0BSD
import snapshot from './atlas-data.mjs';
import {decode,selected,diagram,treeLayout,formatInteger,log10ExactLabel,sizeValue} from './model.mjs';
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const make=(tag,text,attrs={})=>{const x=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,String(v));if(text!=null)x.textContent=text;return x};
const add=(parent,tag,text,attrs)=>{const x=make(tag,text,attrs);parent.append(x);return x};
const line=(parent,x1,y1,x2,y2,stroke,other={})=>add(parent,'line',null,{x1,y1,x2,y2,stroke,...other});
function chart(data,n){
  const svg=$('chart');svg.replaceChildren();const l=77,r=684,t=35,b=285;
  const ymax=Math.ceil(log10ExactLabel(data.counts.at(-1))/5)*5;
  const x=j=>l+(j-1)*(r-l)/63,y=v=>b-log10ExactLabel(v)*(b-t)/ymax;
  add(svg,'rect',null,{x:l,y:t,width:x(16)-l,height:b-t,fill:'#98f0d1','fill-opacity':'.07',rx:7});
  for(let k=0;k<=ymax;k+=5){
    const h=b-k*(b-t)/ymax;line(svg,l,h,r,h,'#30465e',{'stroke-dasharray':'4 6'});
    add(svg,'text','10^'+k,{x:l-12,y:h+5,'text-anchor':'end'});
  }
  for(const j of [1,16,36,64]){const v=x(j);line(svg,v,t,v,b,'#2d4258',{'stroke-dasharray':'3 7'});add(svg,'text',String(j),{x:v,y:b+27,'text-anchor':'middle'});}
  add(svg,'text','Carbon vertices n',{x:(l+r)/2,y:334,'text-anchor':'middle',class:'axis-title'});
  add(svg,'text','log₁₀ classes',{x:l,y:18,class:'axis-title'});
  line(svg,l,b,r,b,'#65829c',{'stroke-width':1.5});
  const path=data.counts.map((v,i)=>(i?'L':'M')+x(i+1)+' '+y(v)).join(' ');
  add(svg,'path',null,{d:path+' L'+r+' '+b+' L'+l+' '+b+' Z',fill:'#9e8df4','fill-opacity':'.08'});
  const split=16;
  const pathFor=(from,to)=>data.counts.slice(from-1,to).map((v,i)=>(i?'L':'M')+x(i+from)+' '+y(v)).join(' ');
  add(svg,'path',null,{d:pathFor(1,split),fill:'none',stroke:'#98f0d1','stroke-width':3.5,'stroke-linejoin':'round','stroke-linecap':'round'});
  add(svg,'path',null,{d:pathFor(split,64),fill:'none',stroke:'#a99af9','stroke-width':3.5,'stroke-linejoin':'round','stroke-linecap':'round'});
  for(const [i,v] of data.counts.entries())add(svg,'circle',null,{cx:x(i+1),cy:y(v),r:2.3,fill:i<16?'#98f0d1':'#a99af9','fill-opacity':'.8'});
  const sx=x(n),sy=y(data.counts[n-1]);line(svg,sx,t,sx,b,'#ffd18c',{'stroke-width':1.5,'stroke-dasharray':'4 4'});
  add(svg,'circle',null,{cx:sx,cy:sy,r:7,fill:'#ffd18c','stroke':'#0d1525','stroke-width':2});
  const labelX=Math.max(l+27,Math.min(r-27,sx));
  add(svg,'text','n='+n,{x:labelX,y:Math.max(t-4,sy-14),'text-anchor':'middle',class:'selection-label'});
  svg.setAttribute('aria-label','Logarithmic class count chart. Selected size '+n+' has '+formatInteger(data.counts[n-1])+' classes. Exact values are in the data table.');
  return {l,r};
}
function graphDraw(data,n,index){
  const g=diagram(data,n,index),svg=$('graph'),pos=treeLayout(n,g.edges);svg.replaceChildren();
  for(const [u,v] of g.edges)line(svg,pos[u].x,pos[u].y,pos[v].x,pos[v].y,'#86c3c9',{'stroke-width':3,'stroke-linecap':'round'});
  for(const p of pos){add(svg,'circle',null,{cx:p.x,cy:p.y,r:22,fill:'#98f0d1','fill-opacity':'.1'});add(svg,'circle',null,{cx:p.x,cy:p.y,r:16,fill:'#153f42',stroke:'#98f0d1','stroke-width':1.8});add(svg,'text','C',{x:p.x,y:p.y+5,'text-anchor':'middle'});}
  svg.setAttribute('aria-label','Schematic connectivity graph, '+n+' vertices, '+g.edges.length+' edges, class '+(index+1)+' of '+g.total+'.');
  $('graph-status').textContent='Class '+(index+1)+' of '+g.total+' · '+n+' vertices · '+g.edges.length+' edges';
  $('previous').setAttribute('aria-disabled',String(index===0));$('next').setAttribute('aria-disabled',String(index===g.total-1));
  return g.total;
}
try{
 const data=decode(snapshot),range=$('size');
 let n=36,graphN=6,index=0,chartBounds;
 function renderN(value){
   const s=selected(data,value);n=s.n;range.value=String(n);range.setAttribute('aria-valuetext',n+' carbon vertices');
   $('size-output').textContent=String(n);$('exact-n').textContent=String(n);$('total-n').textContent=String(n);
   $('exact').textContent=formatInteger(s.count);$('cumulative').textContent=formatInteger(s.cumulative);
   const enumerated=s.status==='enumeration-checked';
   $('status').textContent=enumerated?'Bounded enumeration cross-check':'Count-only · no graph records';
   $('status').className='badge'+(enumerated?' safe':'');
   $('scope-title').textContent=enumerated?'Generator cross-check':'Count-only beyond cap';
   $('scope-description').textContent=enumerated?'This count matches the bounded generator. The viewer separately displays only n≤6. These are mathematical graph classes, not candidate records.':'Computed by the exact recurrence only. No graph records were generated or materialized at this size.';
   for(const b of document.querySelectorAll('[data-n]'))b.setAttribute('aria-pressed',String(Number(b.dataset.n)===n));
   chartBounds=chart(data,n);
   const u=new URL(location.href);u.searchParams.set('n',String(n));history.replaceState(null,'',u);
 }
 range.addEventListener('input',()=>renderN(range.value));
 for(const b of document.querySelectorAll('[data-n]'))b.addEventListener('click',()=>renderN(b.dataset.n));
 $('chart').addEventListener('click',e=>{const rect=$('chart').getBoundingClientRect();const value=(e.clientX-rect.left)*720/rect.width;renderN(Math.max(1,Math.min(64,Math.round(1+(value-chartBounds.l)*63/(chartBounds.r-chartBounds.l)))));});
 const q=new URL(location.href).searchParams.get('n');if(q!=null){try{n=sizeValue(q)}catch{n=36;}}
 renderN(n);
 for(let j=1;j<=64;j++){
   const s=selected(data,j),tr=document.createElement('tr');
   for(const val of [String(j),formatInteger(s.count),formatInteger(s.cumulative),s.status==='enumeration-checked'?'Enumeration cross-check':'Count-only']){const td=document.createElement('td');td.textContent=val;tr.append(td)}$('data-table').append(tr);
 }
 const redraw=()=>graphDraw(data,graphN,index);
 $('graph-size').addEventListener('change',()=>{graphN=sizeValue($('graph-size').value,6);index=0;redraw();});
 $('previous').addEventListener('click',()=>{if(index>0){index--;redraw();}});
 $('next').addEventListener('click',()=>{if(index+1<data.examples[graphN-1].graphs.length){index++;redraw();}});
 redraw();
}catch(e){
 $('status').textContent='Snapshot unavailable or invalid';$('scope-title').textContent='No verified count shown';$('scope-description').textContent='The source snapshot could not be validated. No graph counts or candidate records are inferred.';
 $('exact').textContent='—';$('cumulative').textContent='—';$('graph-status').textContent='No diagrams shown';
 for(const id of ['size','graph-size','previous','next'])$(id).disabled=true;
 for(const b of document.querySelectorAll('[data-n]'))b.disabled=true;
}
