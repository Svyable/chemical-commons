// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
assert.ok(process.env.BASE_URL,'Set BASE_URL to a local static server of docs/');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined});
const quantum=async(page)=>{
 const select=page.locator('#quantum-state'),view=page.locator('#quantum-view'),canvas=page.locator('#quantum-canvas');
 assert.equal(await select.locator('option').count(),15);
 await select.selectOption('2p:1');assert.match(await page.locator('#quantum-equation-detail').textContent(),/Axial node/);
 await view.selectOption('density-cloud');await canvas.scrollIntoViewIfNeeded();
 const orient=await page.locator('#quantum-orientation').textContent();
 await canvas.focus();await canvas.press('ArrowRight');assert.notEqual(await page.locator('#quantum-orientation').textContent(),orient);
 await page.locator('#quantum-reset').click();assert.equal(await page.locator('#quantum-orientation').textContent(),orient);
 assert.ok(await canvas.evaluate(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let bright=0;for(let i=0;i<d.length;i+=4)if(d[i+1]>130||d[i+2]>180)bright++;return bright>100}));
 await select.selectOption('mix');assert.equal(await page.locator('#quantum-kind').textContent(),'Coherent interference');
 await view.selectOption('density-slice');const before=await canvas.evaluate(c=>c.toDataURL());
 const dial=page.locator('#quantum-phase');await dial.fill('180');assert.match(await page.locator('#quantum-phase-output').textContent(),/0.50 turn/);
 assert.notEqual(await canvas.evaluate(c=>c.toDataURL()),before);
 await page.locator('#quantum-play').click();assert.equal(await page.locator('#quantum-play').textContent(),'Pause');
 await page.emulateMedia({reducedMotion:'reduce'});await page.getByRole('button',{name:'Play phase'}).waitFor();await page.emulateMedia({reducedMotion:'no-preference'});
 const link=new URL(await page.locator('#quantum-share').getAttribute('href'));assert.equal(link.searchParams.get('orbital'),'mix');assert.equal(link.searchParams.get('qview'),'density-slice');assert.equal(link.searchParams.get('n'),'64');
 await select.selectOption('3d:0');assert.match(await page.locator('#quantum-equation-detail').textContent(),/angular nodal cones/);
};
const molecules=async(page)=>{
 const select=page.locator('#molecular-select'),view=page.locator('#molecular-view');
 await select.selectOption('2519');
 assert.equal(await page.locator('#molecular-name').textContent(),'Caffeine');
 assert.equal(await page.locator('#molecular-formula').textContent(),'C₈H₁₀N₄O₂');
 assert.equal(await view.locator('[data-atom]').count(),24);
 assert.equal(await view.locator('[data-edge]').count(),25);
 const before=await view.innerHTML();await view.focus();await view.press('ArrowRight');
 assert.notEqual(await view.innerHTML(),before);
 await page.locator('#molecular-reset').click();assert.equal(await view.innerHTML(),before);
 await page.locator('#molecular-hydrogen').uncheck();assert.equal(await view.locator('[data-atom]').count(),14);
 await page.locator('#molecular-inspect').selectOption('a0');assert.match(await page.locator('#molecular-readout').textContent(),/Atom 1 · C/);
 await page.locator('#molecular-inspect').selectOption('b0');assert.match(await page.locator('#molecular-readout').textContent(),/Connection 1/);
 await page.locator('#molecular-hydrogen').check();
 assert.equal(await page.locator('#molecular-source').getAttribute('href'),'https://pubchem.ncbi.nlm.nih.gov/compound/2519');
 const share=new URL(await page.locator('#molecular-share').getAttribute('href'));
 assert.equal(share.searchParams.get('molecule'),'2519');assert.equal(share.hash,'#molecules');assert.equal(share.searchParams.get('n'),'64');
 await select.selectOption('297');assert.equal(await view.locator('[data-atom]').count(),5);
 assert.equal(await page.locator('#molecular-geometry').inputValue(),'reference');
 await page.locator('#molecular-inspect').selectOption('b0');assert.match(await page.locator('#molecular-readout').textContent(),/Å from tabulated coordinates/);
 await select.selectOption('962');await page.locator('#molecular-inspect').selectOption('b0');assert.match(await page.locator('#molecular-readout').textContent(),/0\.9578 Å/);
 await page.locator('#molecular-geometry').selectOption('schematic');await page.locator('#molecular-inspect').selectOption('b0');assert.match(await page.locator('#molecular-readout').textContent(),/Adjacency only/);
 await page.locator('#molecular-geometry').selectOption('reference');await select.selectOption('702');await page.locator('#molecular-inspect').selectOption('b2');assert.match(await page.locator('#molecular-readout').textContent(),/NIST C1–H5: 1\.0980 Å/);
 // Expanded catalog: evidence-backed and schematic modes must remain distinct.
 assert.equal(await select.locator('option').count(),32);
 await select.selectOption('947');assert.equal(await view.locator('[data-atom]').count(),2);
 assert.equal(await page.locator('#molecular-geometry').inputValue(),'reference');
 await page.locator('#molecular-inspect').selectOption('b0');assert.match(await page.locator('#molecular-readout').textContent(),/1\.0976 Å/);
 await select.selectOption('977');await page.locator('#molecular-inspect').selectOption('b0');
 assert.match(await page.locator('#molecular-readout').textContent(),/1\.2075 Å/);
 await select.selectOption('1176');assert.equal(await view.locator('[data-atom]').count(),8);
 assert.equal(await page.locator('#molecular-geometry').inputValue(),'reference');
 assert.equal(await page.locator('#molecular-geometry-paper').getAttribute('href'),'https://doi.org/10.1016/S0022-2860(97)00176-2');
 await page.locator('#molecular-inspect').selectOption('b2');assert.match(await page.locator('#molecular-readout').textContent(),/1\.2211 Å/);
 await page.locator('#molecular-geometry').selectOption('schematic');await page.locator('#molecular-inspect').selectOption('b2');assert.match(await page.locator('#molecular-readout').textContent(),/Adjacency only/);
 await select.selectOption('280');assert.ok(await page.locator('#molecular-geometry').isDisabled());
 assert.equal(await page.locator('#molecular-geometry').inputValue(),'schematic');
 await select.selectOption('750');assert.equal(await page.locator('#molecular-formula').textContent(),'C₂H₅NO₂');
 assert.equal(await view.locator('[data-atom]').count(),10);
 assert.equal(await page.locator('#molecular-basis').getAttribute('href'),'https://webbook.nist.gov/cgi/cbook.cgi?ID=C56406');
 await page.locator('#molecular-hydrogen').uncheck();assert.equal(await view.locator('[data-atom]').count(),5);
 await page.locator('#molecular-hydrogen').check();
 const extraShare=new URL(await page.locator('#molecular-share').getAttribute('href'));
 assert.equal(extraShare.searchParams.get('molecule'),'750');
 await page.goto(extraShare.href);await page.getByText('Glycine',{exact:true}).first().waitFor();
 assert.equal(await page.locator('#molecular-cid').textContent(),'750');
 assert.equal(await page.locator('#molecular-geometry').inputValue(),'schematic');
 // Second cohort: actual source identities, still schematic.
 await select.selectOption('190');assert.equal(await page.locator('#molecular-name').textContent(),'Adenine');
 assert.equal(await page.locator('#molecular-formula').textContent(),'C₅H₅N₅');
 assert.equal(await view.locator('[data-atom]').count(),15);assert.equal(await view.locator('[data-edge]').count(),16);
 assert.ok(await page.locator('#molecular-geometry').isDisabled());
 await page.locator('#molecular-inspect').selectOption('b0');assert.match(await page.locator('#molecular-readout').textContent(),/Adjacency only/);
 await select.selectOption('222285');assert.equal(await view.locator('[data-atom]').count(),18);
 await page.locator('#molecular-hydrogen').uncheck();assert.equal(await view.locator('[data-atom]').count(),8);await page.locator('#molecular-hydrogen').check();
 await page.locator('#molecular-inspect').selectOption('b0');assert.match(await page.locator('#molecular-readout').textContent(),/Adjacency only/);
 assert.equal(await page.locator('#molecular-basis').getAttribute('href'),'https://webbook.nist.gov/cgi/cbook.cgi?ID=C149326');
 await select.selectOption('525');assert.equal(await page.locator('#molecular-name').textContent(),'Malic acid (stereo unspecified)');
 assert.equal(await select.locator('option[value="6912"]').count(),0);
 const batch2Share=new URL(await page.locator('#molecular-share').getAttribute('href'));assert.equal(batch2Share.searchParams.get('molecule'),'525');
 await page.goto(batch2Share.href);await page.getByText('Malic acid (stereo unspecified)',{exact:true}).first().waitFor();
 assert.equal(await page.locator('#molecular-cid').textContent(),'525');
 await select.selectOption('297');
 await view.scrollIntoViewIfNeeded();const box=await view.boundingBox();assert.ok(box);await page.mouse.move(box.x+box.width*.5,box.y+box.height*.5);
 await page.mouse.down();await page.mouse.move(box.x+box.width*.66,box.y+box.height*.55,{steps:5});await page.mouse.up();
 assert.notEqual(await page.locator('#molecular-orientation').textContent(),'-17° / 10°');
 await page.goto(share.href);await page.getByText('Caffeine',{exact:true}).first().waitFor();
 assert.equal(await page.locator('#molecular-cid').textContent(),'2519');assert.equal(await page.locator('#exact-n').textContent(),'64');
 // A bad local reference manifest must not interfere with the preexisting atlas.
 await page.route('**/molecular-data.mjs',route=>route.fulfill({contentType:'text/javascript',body:'export default []'}));
 await page.reload();await page.getByText('Reference data unavailable or invalid; interactive view disabled.',{exact:true}).waitFor();
 assert.ok(await page.locator('#molecular-select').isDisabled());
 assert.equal(await page.locator('#molecular-mode').textContent(),'Static schematic fallback');
 assert.equal(await page.locator('#exact-n').textContent(),'64');
 await page.unroute('**/molecular-data.mjs');
 await page.route('**/molecular-data.mjs',route=>route.fulfill({status:404,body:'Not found'}));
 await page.reload();await page.getByText('Reference data unavailable or invalid; interactive view disabled.',{exact:true}).waitFor();
 assert.ok(await page.locator('#molecular-select').isDisabled());
 await page.unroute('**/molecular-data.mjs');
};
const motion=async (page)=>{
 for(const selector of ['.logo-bond','.atlas-bond']){
  const style=await page.locator(selector).evaluate(e=>{const c=getComputedStyle(e);return [c.animationName,c.animationDuration,c.animationIterationCount]});
  assert.equal(style[0],'graph-bond-trace');assert.equal(style[2],'1');assert.ok(parseFloat(style[1])>0&&parseFloat(style[1])<5);
 }
 assert.ok(await page.locator('.brand .logo svg').isVisible());assert.ok(await page.locator('.orbit svg').isVisible());
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const selector of ['.logo-bond','.atlas-bond'])assert.equal(await page.locator(selector).evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.ok(await page.locator('.orbit svg').isVisible());
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await page.emulateMedia({reducedMotion:'no-preference'});
};
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:920},reducedMotion:'no-preference'});
  try{
   await page.goto(process.env.BASE_URL);
   assert.equal(await page.title(),'Chemical Commons · Svyable');
   await motion(page);
   assert.match(await page.locator('.brand').textContent(),/Chemical\s*Commons/);
   const links=page.locator('footer .project-links a');
   assert.deepEqual(await links.allTextContents(),['Source','Sven Hardy Benson','Explore the Svyable galaxy']);
   assert.deepEqual(await links.evaluateAll(nodes=>nodes.map(a=>a.href)),['https://github.com/Svyable/chemical-commons','https://github.com/Svyable','https://svyable.github.io/LibLib/galaxy/']);
   assert.ok(await links.evaluateAll(nodes=>nodes.every(a=>a.getBoundingClientRect().height>=44)));
   assert.equal(await page.locator('a[href*="github.com/Svyable/anticancer-molecules-82"]').count(),0);
   await page.getByText('1,295,297,588,128',{exact:true}).first().waitFor();
   assert.equal(await page.locator('#exact').textContent(),'1,295,297,588,128');
   assert.equal(await page.locator('#cumulative').textContent(),'2,095,006,768,949');
   assert.equal(await page.locator('#status').textContent(),'Count-only · no graph records');
   await page.locator('[data-n="16"]').click();assert.equal(await page.locator('#cumulative').textContent(),'18,030');
   await page.locator('#size').focus();await page.locator('#size').press('ArrowRight');
   assert.equal(await page.locator('#size-output').textContent(),'17');
   assert.equal(await page.locator('#status').textContent(),'Count-only · no graph records');
   await page.locator('[data-n="64"]').click();
   assert.equal(await page.locator('#exact').textContent(),'1,184,616,185,385,310,843,585,573');
   assert.equal(await page.locator('#graph-size option').count(),6);
   await page.locator('#graph-size').selectOption('6');
   assert.equal(await page.locator('#graph-status').textContent(),'Class 1 of 5 · 6 vertices · 5 edges');
   assert.equal(await page.locator('#previous').getAttribute('aria-disabled'),'true');
   for(let i=0;i<4;i++)await page.locator('#next').click();
   assert.equal(await page.locator('#graph-status').textContent(),'Class 5 of 5 · 6 vertices · 5 edges');
   assert.equal(await page.locator('#next').getAttribute('aria-disabled'),'true');
   await page.locator('#next').focus();await page.locator('#next').press('Enter');
   assert.equal(await page.locator('#graph-status').textContent(),'Class 5 of 5 · 6 vertices · 5 edges');
   await page.locator('#previous').focus();await page.locator('#previous').press('Enter');
   assert.equal(await page.locator('#graph-status').textContent(),'Class 4 of 5 · 6 vertices · 5 edges');
   await page.locator('#explore summary').click();
   assert.equal(await page.locator('#data-table tr').count(),64);
   await quantum(page);
   await molecules(page);
   const d=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));
   assert.ok(d.s<=d.w,'Atlas overflow '+width+': '+JSON.stringify(d));
   console.log('PASS atlas '+width+'px');
  }finally{await page.close()}
 }
}finally{await browser.close()}
