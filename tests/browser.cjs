const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
const base=process.env.TEST_URL||'http://127.0.0.1:8766';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://**/*',r=>r.abort());await page.clock.install();await page.goto(base+'/',{waitUntil:'load'});await page.locator('[data-gallery-play]').waitFor();await page.locator('.hero-modern').waitFor();assert.equal(await page.locator('.gallery-active').getAttribute('data-title'),'Une note d’or');
 await page.mouse.move(0,0);await page.clock.fastForward(5300);assert.equal(await page.locator('.gallery-active').getAttribute('data-title'),'Le caractère de l’oud');
 await page.locator('[data-gallery-play]').click();await page.clock.fastForward(5200);assert.equal(await page.locator('.gallery-active').getAttribute('data-title'),'Le caractère de l’oud');
 // Keyboard selection stays available with no motion, including a live preference change.
 await page.locator('[data-gallery-next]').click();
 assert.equal(await page.locator('.gallery-active').evaluate(el=>el.getAnimations().length>0),true);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('.hero-modern:not(.has-depth)').waitFor();
 await page.keyboard.press('ArrowLeft');
 assert.equal(await page.locator('.gallery-active').getAttribute('data-title'),'Le caractère de l’oud');
 assert.equal(await page.locator('.gallery-active').evaluate(el=>el.getAnimations().length),0);
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('.hero-modern.has-depth').waitFor();
 assert.equal(await page.locator('[data-gallery-play]').getAttribute('data-paused'),'true','keep manual pause');
 await page.locator('[data-favorite-id]').first().click();await page.locator('[data-favorite-open]').click();assert.equal(await page.locator('#favorites-dialog').evaluate(el=>el.open),true);assert.equal(await page.locator('.favorites-row').count(),1);
 const img=await page.locator('.favorites-row img').getAttribute('src');assert.ok(img.includes('/uploads/products/'));
 await page.locator('[data-favorite-close]').click();await page.clock.fastForward(300);assert.equal(await page.locator('#favorites-dialog').evaluate(el=>el.open),false);
 await page.goto(base+'/index.php?page=shop');assert.equal(await page.locator('.product-card').count(),10);
 await page.locator('.shop-pagination [rel=next]').click();await page.waitForURL(/pg=2/);
 assert.equal(await page.locator('.product-card').count(),5);
 await page.locator('.shop-pagination [rel=prev]').click();await page.waitForURL(url=>url.searchParams.get('pg')!=='2');
 await page.locator('#shop-q').fill('Musc');await page.locator('.shop-search-form').locator('button').click();await page.waitForURL(/q=Musc/);assert.ok((await page.locator('.product-card').count())>0);assert.ok((await page.locator('.product-card').count())<10);
 for(const path of ['product&id=15','cart','order&lookup=1','about','contact','info&topic=faq']){
 const res=await page.goto(base+'/index.php?page='+path);assert.equal(res.status(),200,path);assert.equal(await page.locator('main#main-content').count(),1,path);
 }
 await page.goto(base+'/index.php?page=home&lang=ar');assert.equal(await page.locator('html').getAttribute('dir'),'rtl');assert.equal(await page.locator('h1').innerText().then(x=>x.includes('عطر')),true);
 await page.setViewportSize({width:390,height:844});
 await page.locator('.hero-modern:not(.has-depth)').waitFor();
 assert.equal(await page.locator('[data-gallery-play]').getAttribute('data-paused'),'false');
 await page.clock.fastForward(5200);
 assert.equal(await page.locator('[data-gallery-dot="1"]').getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('.gallery-active').evaluate(el=>el.getAnimations().length),0);
 await page.locator('[data-gallery-next]').focus();
 await page.clock.fastForward(5200);
 assert.equal(await page.locator('[data-gallery-dot="1"]').getAttribute('aria-pressed'),'true','pause on focus');
 await page.keyboard.press('ArrowLeft');
 assert.equal(await page.locator('[data-gallery-dot="2"]').getAttribute('aria-pressed'),'true');
 await page.locator('[data-menu-toggle]').click();await page.clock.fastForward(350);assert.equal(await page.locator('[data-menu-toggle]').getAttribute('aria-expanded'),'true');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.goto(base+'/admin/');assert.equal(await page.locator('.a-login-box').count(),1);await page.goto(base+'/admin/orders.php');assert.match(page.url(),/\/admin\/?$/);assert.equal(await page.locator('.a-login-box').count(),1);
 // Check actual touch input and an exact five-second interval without wall-clock delays.
 const touch=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 touch.on('pageerror',e=>errors.push(e.message));
 await touch.route('https://**/*',r=>r.abort());
 await touch.addInitScript(()=>{
   Object.defineProperty(navigator,'hardwareConcurrency',{value:8});
   Object.defineProperty(navigator,'deviceMemory',{value:4});
   Object.defineProperty(navigator,'connection',{value:Object.assign(new EventTarget(),{saveData:false})});
 });
 const start=new Date('2026-01-01T12:00:00Z');
 await touch.clock.install({time:start});
 await touch.clock.pauseAt(new Date(start.getTime()+10000));
 await touch.goto(base+'/');
 await touch.evaluate(()=>Promise.all([...document.querySelectorAll('[data-gallery-card] img')].map(img=>img.decode())));
 const current=()=>touch.locator('[data-gallery-dot][aria-pressed=true]').getAttribute('data-gallery-dot');
 const step=async(ms,index)=>{await touch.clock.fastForward(ms);assert.equal(await current(),String(index));};
 await touch.locator('[data-gallery-play]').tap();
 await touch.locator('[data-gallery-play][data-paused=true]').waitFor({timeout:3000});
 await step(5100,0);
 await touch.locator('[data-gallery-play]').tap();
 await touch.locator('[data-gallery-play][data-paused=false]').waitFor({timeout:3000});
 await step(4999,0);
 await step(1,1);
 assert.equal(await touch.locator('.has-depth').count(),0);
 const cdp=await touch.context().newCDPSession(touch);
 const {y}=await touch.locator('.gallery-stage').boundingBox();
 const swipe=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:y+120}]:[]});
 await swipe('touchStart',280);
 await step(5100,1);
 await swipe('touchMove',110);
 await swipe('touchEnd');
 assert.equal(await current(),'2');
 await step(5000,0);
 await touch.setViewportSize({width:820,height:1180});
 await step(5000,1);
 assert.equal(await touch.locator('.has-depth').count(),0);
 await touch.emulateMedia({reducedMotion:'reduce'});
 await touch.locator('[data-gallery-play][data-paused=true]').waitFor();
 await step(5100,1);
 await touch.emulateMedia({reducedMotion:'no-preference'});
 await touch.locator('[data-gallery-play][data-paused=false]').waitFor();
 await step(5000,2);
 const saveData=enabled=>touch.evaluate(value=>{
   navigator.connection.saveData=value;
   navigator.connection.dispatchEvent(new Event('change'));
 },enabled);
 await saveData(true);
 await step(5100,2);
 await saveData(false);
 await step(5000,0);
 const moveGallery=visible=>touch.evaluate(show=>new Promise(resolve=>{
   const gallery=document.querySelector('[data-hero-gallery]');
   const observer=new IntersectionObserver(([entry])=>{
     if(entry.isIntersecting===show){observer.disconnect();resolve();}
   });
   observer.observe(gallery);
   window.scrollTo({top:show?0:document.body.scrollHeight,behavior:'instant'});
 }),visible);
 await moveGallery(false);
 await step(5100,0);
 await moveGallery(true);
 await step(5000,1);
 await touch.close();
 assert.deepEqual(errors,[]);
 console.log('PASS: Next.js browser storefront, carousel, favorites, search, FR/AR, mobile menu, admin authentication guard.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
