/* Local test double of Supabase HTTP transport, backed by actual isolated PostgreSQL/WASM.
   Does not contact Supabase or send real orders. */
const {PGlite}=require('@electric-sql/pglite');
const fs=require('node:fs'),http=require('node:http'),assert=require('node:assert/strict'),{spawn}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const ADMIN='11111111-1111-4111-8111-111111111111';
const USER={id:ADMIN,email:'test@example.invalid',aud:'authenticated',role:'authenticated',app_metadata:{},user_metadata:{},created_at:new Date().toISOString()};
const token=[Buffer.from(JSON.stringify({alg:'HS256',typ:'JWT'})).toString('base64url'),Buffer.from(JSON.stringify({sub:ADMIN,exp:Math.floor(Date.now()/1000)+3600,aud:'authenticated',role:'authenticated'})).toString('base64url'),'test-only'].join('.');
const session={access_token:token,refresh_token:'test-refresh',token_type:'bearer',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,user:USER};
const listen=(server,port)=>new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve)});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const sql=new PGlite(),tables=['products','categories','store_settings','orders','order_items','order_status_events','admin_accounts','storefront_layout'];
 await sql.exec("create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key);create schema storage;create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);");
 await sql.exec(fs.readFileSync('supabase/migrations/001_riha_likom.sql','utf8'));
 await sql.exec(fs.readFileSync('supabase/migrations/002_product_placements.sql','utf8'));
 await sql.exec(fs.readFileSync('supabase/seed_categories.sql','utf8'));
 await sql.query('insert into auth.users(id) values($1)',[ADMIN]);
 await sql.query("insert into admin_accounts(user_id,username) values($1,'testadmin')",[ADMIN]);
 await sql.exec("insert into products(category_id,name,description,price,image,stock,featured) values(1,'TEST PERFUME','Test fixture only',249,'seed-1.svg',6,true)");
 const mock=http.createServer(async(req,res)=>{
  const u=new URL(req.url,'http://localhost'),path=u.pathname;
  const send=(status,data)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data));};
  try{
   const bytes=[];for await (const b of req)bytes.push(b);const raw=Buffer.concat(bytes).toString();const body=raw?JSON.parse(raw):{};
   if(path==='/auth/v1/token'){if(body.email===USER.email&&body.password==='TEST-password-123' || body.refresh_token===session.refresh_token)return send(200,session);return send(400,{msg:'invalid credentials'});}
   if(path==='/auth/v1/user'){return req.headers.authorization==='Bearer '+token?send(200,USER):send(401,{msg:'invalid token'});}
   if(path==='/auth/v1/admin/users/'+ADMIN)return send(200,{user:USER});
   if(path==='/auth/v1/logout')return send(200,{});
   if(path.startsWith('/rest/v1/rpc/')){
    const name=path.split('/').at(-1),spec={
      riha_rate_allow:['p_key','p_limit','p_seconds'],riha_place_order:['p_request','p_tracking','p_customer','p_items','p_expected_subtotal','p_expected_fee'],riha_update_status:['p_id','p_status','p_admin'],riha_save_product:['p_id','p_product','p_admin'],riha_publish_layout:['p_version','p_home','p_shop','p_admin']
    }[name];assert.ok(spec);
    const params=spec.map(k=>['p_home','p_shop'].includes(k)&&Array.isArray(body[k])?'{'+body[k].join(',')+'}':typeof body[k]==='object'&&body[k]!==null?JSON.stringify(body[k]):body[k]);
    const result=await sql.query('select public.'+name+'('+spec.map((_,i)=>'$'+(i+1)).join(',')+') as value',params);
    return send(200,result.rows[0].value);
   }
   const table=path.split('/').at(-1);assert.ok(tables.includes(table),path);
   const clauses=[],args=[];
   for(const [key,value] of u.searchParams){if(['select','order','offset','limit'].includes(key))continue;if(!/^[a-z_]+$/.test(key))throw Error('bad key');
    if(value.startsWith('eq.')){args.push(value.slice(3));clauses.push(key+'=$'+args.length);}
    else if(value==='is.null')clauses.push(key+' is null');
    else if(value.startsWith('in.(')){const vals=value.slice(4,-1).split(',');const indices=vals.map(x=>{args.push(x);return '$'+args.length;});clauses.push(key+' in ('+indices.join(',')+')');}
    else throw Error('bad query '+value);
   }
   const where=clauses.length?' where '+clauses.join(' and '):'';
   let order='';
   if(u.searchParams.has('order')){const parts=u.searchParams.get('order').split(',').map(x=>{const [key,dir]=x.split('.');assert.match(key,/^[a-z_]+$/);return key+(dir==='desc'?' desc':' asc');});order=' order by '+parts.join(',');}
   let select='*';
   const query=u.searchParams.get('select')||'*';
   if(query.includes('categories('))select='p.*,jsonb_build_object(\'name\',c.name,\'slug\',c.slug) categories';
   else if(query!=='*'){assert.match(query,/^[a-z_,]+$/);select=query;}
   const limit=Number(u.searchParams.get('limit')||1000),offset=Number(u.searchParams.get('offset')||0);
   let q=table==='products'&&query.includes('categories(')?'select '+select+' from products p join categories c on p.category_id=c.id'+where.replace(/\bid=/g,'p.id=')+order.replace(/\bid (asc|desc)/g,'p.id $1'):'select '+select+' from '+table+where+order;
   const rows=(await sql.query(q+' limit '+limit+' offset '+offset,args)).rows;
   if(String(req.headers.accept||'').includes('vnd.pgrst.object'))return rows.length===1?send(200,rows[0]):send(406,{message:'not single',code:'PGRST116'});
   return send(200,rows);
  }catch(e){console.error('Mock:',path,e.message);return send(400,{message:e.message,code:'TEST_ERROR'});}
 });
 let app,browser;
 try{
 await listen(mock,8767);
 app=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','8768'],{env:{...process.env,RIHA_DEMO:'0',SUPABASE_URL:'http://127.0.0.1:8767',SUPABASE_PUBLISHABLE_KEY:'test-public',SUPABASE_SERVICE_ROLE_KEY:'test-secret',SESSION_SECRET:'test-only-secret-012345678901234567890123456789',NEXT_TELEMETRY_DISABLED:'1'},stdio:'inherit'});
 await delay(1500);
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});await page.route('https://**/*',r=>r.abort());const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const base='http://127.0.0.1:8768';
 await page.goto(base+'/index.php?page=product&id=1');await page.locator('.product-add-form').waitFor();await page.locator('#qty').fill('2');const post=page.waitForResponse(r=>r.request().method()==='POST'&&r.url().includes('page=cart'));await page.locator('.product-add-form button[type=submit]').click();const res=await post;if(res.status()!==303)throw Error('Cart post failed: '+res.status());await page.waitForLoadState('domcontentloaded');
 await page.goto(base+'/index.php?page=cart');assert.match(await page.locator('.cart-item-name').innerText(),/TEST PERFUME/);assert.match(await page.locator('.cart-summary').innerText(),/528,00 MAD/);
 await page.locator('[data-checkout-from-cart]').click();await page.waitForURL(/page=checkout/);
 await page.locator('#customer_name').fill('Test Customer');await page.locator('#phone').fill('0600000000');await page.locator('#city').fill('Test City');await page.locator('#address').fill('Test Address');
 await page.locator('#checkout-form button[type=submit]').click();await page.waitForURL(/page=order/);await page.locator('#tracking-value').waitFor();const code=await page.locator('#tracking-value').innerText();assert.match(code,/^[a-f0-9]{32}$/);
 assert.equal((await sql.query('select stock from products where id=1')).rows[0].stock,4);
 await page.goto(base+'/index.php?page=order&lookup=1');await page.locator('#tracking_code').fill(code);await page.locator('.track-card').first().locator('button[type=submit]').click();await page.locator('#tracking-value').waitFor();assert.equal(await page.locator('#tracking-value').innerText(),code);
 await page.goto(base+'/admin/');await page.locator('#username').fill('testadmin');await page.locator('#password').fill('TEST-password-123');await page.locator('form button[type=submit]').click();await page.waitForURL(/dashboard.php/);await page.locator('.a-stats').waitFor();
 await page.goto(base+'/admin/products.php');assert.match(await page.locator('.a-prod-name').innerText(),/TEST PERFUME/);
 await page.locator('a[href="products.php?edit=1"]').click();await page.locator('#name').waitFor();assert.equal(await page.locator('#name').inputValue(),'TEST PERFUME');
 await page.goto(base+'/admin/orders.php');await page.locator('.a-order-row').click();await page.locator('select[name=status]').selectOption('cancelled');await page.locator('form:has(select[name=status]) button[type=submit]').click();await page.locator('.a-badge-cancelled').waitFor();assert.equal((await sql.query('select stock from products where id=1')).rows[0].stock,6);
 await page.goto(base+'/admin/products.php?edit=1');await page.locator('#stock').fill('7');await page.getByRole('button',{name:'Enregistrer et placer'}).click();await page.waitForURL(/placements.php\?product=1$/);await page.getByText('Produit enregistré.',{exact:true}).waitFor();assert.equal((await sql.query('select stock from products where id=1')).rows[0].stock,7);
 await page.goto(base+'/admin/settings.php');await page.locator('#current_password').waitFor();
 await sql.exec("insert into products(category_id,name,description,price,stock,featured) values(2,'TEST SECOND','Synthetic',190,8,true),(3,'TEST THIRD','Synthetic',210,3,true);");
 await page.goto(base+'/admin/placements.php');
 const iframe=page.frameLocator('#store-frame');await iframe.locator('.pe-edit-slot').first().waitFor();
 await page.locator('.pe-product[data-product-id="1"]').click();
 await page.locator('#position-select').selectOption('0');await page.locator('#place-product').click();
 await page.locator('#page-shop').click();await iframe.locator('.pe-edit-slot').first().waitFor();
 await page.locator('.pe-product[data-product-id="2"]').click();
 await page.locator('#position-select').selectOption('0');await page.locator('#place-product').click();
 await page.locator('#publish').click();await page.getByText('Disposition publiée dans la boutique.',{exact:true}).waitFor();
 const published=(await sql.query('select version,home_order,shop_order from storefront_layout where id=1')).rows[0];
 assert.equal(Number(published.version),1);assert.equal(Number(published.home_order[0]),1);assert.equal(Number(published.shop_order[0]),2);
 await page.goto(base+'/');assert.equal(await page.locator('.featured-section [data-favorite-id]').first().getAttribute('data-favorite-id'),'1');
 await page.goto(base+'/index.php?page=shop');assert.equal(await page.locator('.product-card [data-favorite-id]').first().getAttribute('data-favorite-id'),'2');
 const anon=await browser.newPage();await anon.route('https://**/*',r=>r.abort());await anon.goto(base+'/admin/placements.php');assert.equal(await anon.locator('.a-login-box').count(),1);

 assert.deepEqual(errors,[]);
 console.log('PASS end-to-end: Next.js product/cart/checkout, real PostgreSQL transaction, tracking, admin login, inventory restored by admin cancellation, authenticated persistent placement, storefront and unauthenticated editor guard. Mock Supabase transport/Auth only.');
 }finally{await browser?.close();app?.kill();mock.close();await sql.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
