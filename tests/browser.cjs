const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
const base=process.env.TEST_URL||'http://127.0.0.1:8766';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://**/*',r=>r.abort());await page.clock.install();await page.goto(base+'/',{waitUntil:'load'});await page.locator('[data-gallery-play]').waitFor();await page.locator('.hero-modern').waitFor();const firstTitle=await page.locator('[data-gallery-card]').nth(0).getAttribute('data-title');const secondTitle=await page.locator('[data-gallery-card]').nth(1).getAttribute('data-title');assert.equal(await page.locator('.gallery-active').getAttribute('data-title'),firstTitle);assert.equal(await page.locator('[data-gallery-caption]').innerText(),firstTitle);assert.equal(await page.locator('[data-orbit-hero]').count(),1);assert.match(await page.locator('[data-gallery-product-link]').getAttribute('href'),/page=product/);
 await page.mouse.move(0,0);await page.clock.fastForward(5300);assert.equal(await page.locator('.gallery-active').getAttribute('data-title'),secondTitle);assert.equal(await page.locator('[data-gallery-caption]').innerText(),secondTitle);
 await page.locator('[data-gallery-play]').click();await page.clock.fastForward(5200);assert.equal(await page.locator('.gallery-active').getAttribute('data-title'),secondTitle);assert.equal(await page.locator('[data-gallery-caption]').innerText(),secondTitle);
 await page.locator('[data-favorite-id]').first().click();await page.locator('[data-favorite-open]').click();assert.equal(await page.locator('#favorites-dialog').evaluate(el=>el.open),true);assert.equal(await page.locator('.favorites-row').count(),1);
 const img=await page.locator('.favorites-row img').getAttribute('src');assert.ok(img.includes('/uploads/products/'));
 await page.locator('[data-favorite-close]').click();await page.clock.fastForward(300);assert.equal(await page.locator('#favorites-dialog').evaluate(el=>el.open),false);
 await page.goto(base+'/index.php?page=shop');assert.equal(await page.locator('[data-orbit-hero]').count(),0);assert.equal(await page.locator('.product-card').count(),10);
 await page.locator('#shop-q').fill('Musc');await page.locator('.shop-search-form').locator('button').click();await page.waitForURL(/q=Musc/);assert.ok((await page.locator('.product-card').count())>0);assert.ok((await page.locator('.product-card').count())<10);
 for(const path of ['product&id=15','cart','order&lookup=1','about','contact','info&topic=faq']){
 const res=await page.goto(base+'/index.php?page='+path);assert.equal(res.status(),200,path);assert.equal(await page.locator('main#main-content').count(),1,path);
 }
 await page.goto(base+'/index.php?page=home&lang=ar');assert.equal(await page.locator('html').getAttribute('dir'),'rtl');assert.equal(await page.locator('[data-orbit-hero]').count(),1);assert.equal(await page.locator('h1').innerText(),await page.locator('.gallery-active').getAttribute('data-title'));
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('[data-gallery-dot="2"]').click();assert.equal(await page.locator('[data-gallery-dot="2"]').getAttribute('aria-pressed'),'true');assert.equal(await page.locator('[data-gallery-caption]').innerText(),await page.locator('.gallery-active').getAttribute('data-title'));assert.equal(await page.locator('[data-gallery-product-link]').getAttribute('href'),await page.locator('.gallery-active').getAttribute('data-href'));
 // Check the actual selected-circle outline, not just the unscaled button box.
 for(const lang of ['fr','ar']){
  await page.goto(base+'/index.php?page=home&lang='+lang);
  await page.locator('.orbit-controls:not([hidden])').waitFor();
  for(const width of [320,360,390,768,1440]){
   await page.setViewportSize({width,height:844});
   for(const index of [0,1,2]){
    await page.locator('[data-gallery-dot="'+index+'"]').click();
    const spacing=await page.evaluate(()=>{const actions=document.querySelector('.orbit-actions').getBoundingClientRect(), circle=document.querySelector('.orbit-thumb[aria-pressed=true] .orbit-thumb-medallion').getBoundingClientRect();return {gap:circle.top-7-actions.bottom,overflow:document.documentElement.scrollWidth-innerWidth};});
    assert.ok(spacing.gap>=14,JSON.stringify({lang,width,index,...spacing}));assert.ok(spacing.overflow<=0,JSON.stringify(spacing));
   }
  }
 }
 await page.setViewportSize({width:390,height:844});await page.locator('[data-menu-toggle]').click();await page.clock.fastForward(350);assert.equal(await page.locator('[data-menu-toggle]').getAttribute('aria-expanded'),'true');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.goto(base+'/admin/');assert.equal(await page.locator('.a-login-box').count(),1);await page.goto(base+'/admin/orders.php');assert.match(page.url(),/\/admin\/?$/);assert.equal(await page.locator('.a-login-box').count(),1);
 assert.deepEqual(errors,[]);
 console.log('PASS: Next.js browser storefront, carousel, favorites, search, FR/AR, mobile menu, admin authentication guard.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
