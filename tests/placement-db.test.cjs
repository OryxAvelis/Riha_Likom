const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),{PGlite}=require('@electric-sql/pglite');
test('placement migration: authorization, validation, optimistic locking, and unchanged stock',async()=>{
 const db=new PGlite();
 try{
 await db.exec("create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key);create schema storage;create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);");
 await db.exec(fs.readFileSync('supabase/migrations/001_riha_likom.sql','utf8'));
 await db.exec(fs.readFileSync('supabase/migrations/002_product_placements.sql','utf8'));
 await db.exec(fs.readFileSync('supabase/migrations/002_product_placements.sql','utf8'));
 await db.exec(fs.readFileSync('supabase/seed_categories.sql','utf8'));
 await db.exec("insert into products(category_id,name,price,stock,is_active) values(1,'A',10,5,true),(1,'B',20,7,true),(2,'C',30,4,true),(2,'D',40,10,false)");
 const admin='11111111-1111-4111-8111-111111111111';
 await db.query('insert into auth.users(id) values($1)',[admin]);
 await db.query("insert into admin_accounts(user_id,username) values($1,'testadmin')",[admin]);
 await assert.rejects(db.exec('set role anon;select * from public.storefront_layout;'),/permission denied/);await db.exec('reset role');
 await assert.rejects(db.exec("set role authenticated;select riha_publish_layout(0,array[1]::bigint[],array[1]::bigint[],'11111111-1111-4111-8111-111111111111');"),/permission denied/);await db.exec('reset role');
 await db.exec('set role service_role');
 const pub=(v,home,shop,id=admin)=>db.query('select public.riha_publish_layout($1,$2::bigint[],$3::bigint[],$4) as data',[v,home,shop,id]);
 await assert.rejects(pub(0,[1],[1,2],'22222222-2222-4222-8222-222222222222'),/forbidden/);
 await assert.rejects(pub(0,[1,1],[2,1]),/duplicate_product/);
 await assert.rejects(pub(0,[4],[1,2]),/invalid_product/);
 const published=(await pub(0,[3,1],[2,3,1])).rows[0].data;
 assert.equal(Number(published.version),1);assert.deepEqual(published.home_order,[3,1]);assert.deepEqual(published.shop_order,[2,3,1]);
 await assert.rejects(pub(0,[2],[1,2,3]),/stale_layout/);
 const second=(await pub(1,[1,3],null)).rows[0].data;assert.equal(second.shop_order,null);assert.deepEqual(second.home_order,[1,3]);
 const unchanged=(await db.query('select id,stock from products order by id')).rows.map(x=>[Number(x.id),x.stock]);assert.deepEqual(unchanged,[[1,5],[2,7],[3,4],[4,10]]);
 assert.equal(Number((await db.query('select version from storefront_layout')).rows[0].version),2);
 await db.exec('reset role');
 await db.exec(fs.readFileSync('supabase/migrations/002_product_placements.sql','utf8'));
 assert.equal(Number((await db.query('select version from storefront_layout')).rows[0].version),2);
 }finally{await db.close();}
});
