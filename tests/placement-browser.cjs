const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
const base=process.env.TEST_URL||'http://127.0.0.1:8766';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
 const page=await browser.newPage({viewport:{width:1536,height:1000}});await page.route('https://**/*',r=>r.abort());
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/admin/products.php');await page.getByRole('link',{name:'Placement visuel',exact:false}).first().waitFor();
 await page.goto(base+'/admin/placements.php');const f=page.frameLocator('#store-frame');
 await f.locator('.pe-edit-slot').first().waitFor();
 assert.equal(await f.locator('.pe-edit-slot').count(),4);
 assert.equal(await page.locator('.pe-quick-slot').count(),4);assert.equal(await page.locator('.pe-quick-slot:enabled').count(),0);assert.equal(await page.locator('#publish').isEnabled(),false);
 assert.equal(await f.locator('.pe-edit-grid').evaluate(e=>getComputedStyle(e).display),'grid');
 assert.equal(await f.locator('.pe-edit-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),4);
 const before=await f.locator('.pe-edit-slot').evaluateAll(els=>els.map(x=>x.dataset.productId));
 assert.deepEqual(before,['15','14','13','11']);
 // Genuine mouse drag, from the catalogue sidebar into the same-origin, scriptless storefront iframe.
 const source=page.locator('.pe-product[data-product-id="12"]'),target=f.locator('.pe-edit-slot[data-position="1"]');
 await source.scrollIntoViewIfNeeded();await target.scrollIntoViewIfNeeded();
 const s=await source.boundingBox(),t=await target.boundingBox();assert.ok(s&&t);
 await page.mouse.move(s.x+s.width/2,s.y+s.height/2);await page.mouse.down();await page.mouse.move(s.x+s.width/2+12,s.y+s.height/2+7,{steps:6});await page.mouse.move(t.x+t.width/2,t.y+t.height/2,{steps:24});await page.mouse.move(t.x+t.width/2+2,t.y+t.height/2+2);await page.mouse.up();
 await page.waitForFunction(()=>document.getElementById('store-frame').contentDocument.querySelector('.pe-edit-slot[data-position="1"]').dataset.productId==='12',{},{timeout:2500});
 assert.deepEqual(await f.locator('.pe-edit-slot').evaluateAll(els=>els.map(x=>x.dataset.productId)),['15','12','13','11']);
 if(process.env.CAPTURE_PATH)await page.screenshot({path:process.env.CAPTURE_PATH,animations:'disabled'});
 // Preview publication changes signed session only; reload the actual store and see same order.
 await Promise.all([page.waitForURL(/placements.php$/),page.locator('#publish').click()]);await page.getByText('Disposition publiée dans cet aperçu uniquement.',{exact:false}).waitFor();
 await page.goto(base+'/');assert.deepEqual(await page.locator('.featured-section .product-card [data-favorite-id]').evaluateAll(els=>els.map(x=>x.dataset.favoriteId)),['15','12','13','11']);
 await page.goto(base+'/index.php?page=shop');assert.equal(await page.locator('#shop-sort').inputValue(),'new');
 await page.goto(base+'/admin/placements.php');await page.locator('#page-shop').click();await f.locator('.pe-edit-slot').first().waitFor();
 await page.locator('#product-search').fill('Oud Indien');await page.locator('.pe-product[data-product-id="2"]').click();await page.locator('#position-select').selectOption('0');await page.locator('#place-product').click();assert.equal(await f.locator('.pe-edit-slot').first().getAttribute('data-product-id'),'2');
 // A mobile-size real iframe, not just a compressed desktop screenshot.
 await page.locator('#mobile-toggle').click();assert.equal(await page.locator('#store-frame').evaluate(el=>el.contentWindow.innerWidth),390);
 await page.locator('#publish').click();await page.getByText('Disposition publiée dans cet aperçu uniquement.',{exact:false}).waitFor();
 await page.goto(base+'/index.php?page=shop');assert.equal(await page.locator('.product-card [data-favorite-id]').first().getAttribute('data-favorite-id'),'2');
 await page.goto(base+'/index.php?page=shop&sort=price_asc');assert.notEqual(await page.locator('.product-card [data-favorite-id]').first().getAttribute('data-favorite-id'),'2');
 await page.goto(base+'/admin/placements.php');await page.locator('.pe-product[data-product-id="15"]').click();await page.getByRole('button',{name:/Choisir la place 3/}).click();await page.getByText(/est en place 3/).waitFor();assert.ok(await page.locator('#publish').isEnabled());await page.locator('#undo').click();assert.ok(await page.locator('#publish').isDisabled());
 await page.setViewportSize({width:390,height:844});await page.reload();await f.locator('.pe-edit-slot').first().waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal(await page.locator('#store-frame').evaluate(el=>el.contentWindow.innerWidth),390);
 await page.locator('#product-search').fill('Oud Indien');await page.locator('.pe-product[data-product-id="2"]').click();await page.getByRole('button',{name:/Choisir la place 1/}).click();assert.equal(await f.locator('.pe-edit-slot').first().getAttribute('data-product-id'),'2');assert.ok(await page.locator('#publish').isEnabled());const saveBox=await page.locator('#publish').boundingBox();assert.ok(saveBox.y+saveBox.height<=844);if(process.env.MOBILE_CAPTURE)await page.screenshot({path:process.env.MOBILE_CAPTURE,animations:'disabled'});await page.locator('#undo').click();
 // A second independent browser context gets unchanged default fixture order.
 const other=await browser.newPage();await other.route('https://**/*',r=>r.abort());await other.goto(base+'/');assert.deepEqual(await other.locator('.featured-section [data-favorite-id]').evaluateAll(els=>els.map(x=>x.dataset.favoriteId)),['15','14','13','11']);
 // Direct simulated publish without CSRF is denied; no actual business record is changed.
 const denied=await page.request.post(base+'/admin/placements.php',{form:{version:'1',home_order:'[15]',shop_order:'[1]'}});assert.equal(denied.status(),403);
 assert.deepEqual(errors,[]);console.log('PASS guided tap-to-place, sticky mobile save, visual cross-frame drag and drop, exact home publication, shop positioning, manual sort, mobile, undo, isolated demo cookie and CSRF');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
