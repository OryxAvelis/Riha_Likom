/**
 * Read-only MySQL extract -> existing, empty V6 PostgreSQL schema.
 * Run from a machine authorized to access both databases. Dry-run by default.
 * Requires source backup and separate new Supabase project; never run against live target.
 */
import mysql from 'mysql2/promise';
import pg from 'pg';
const apply=process.argv.includes('--apply');
const source=process.env.MYSQL_SOURCE_URL, target=process.env.POSTGRES_TARGET_URL;
if(!source||!target){console.error('Set MYSQL_SOURCE_URL and POSTGRES_TARGET_URL locally. No credentials in command arguments.');process.exit(1);}
const src=await mysql.createConnection({uri:source,dateStrings:true,timezone:'Z',supportBigNumbers:true,bigNumberStrings:true});
const dest=new pg.Client({connectionString:target});
const tables=['categories','products','orders','order_items','stock_movements','order_status_events'];
const bool=v=>v===1||v==='1'||v===true;
const timestamp=v=>v?String(v).replace(' ','T').replace(/Z$/,'')+'Z':new Date().toISOString();
const status=v=>['new','confirmed','delivered','cancelled'].includes(v)?v:undefined;
const map={
 categories:r=>({id:r.id,name:r.name,slug:r.slug}),
 products:r=>({id:r.id,category_id:r.category_id,name:r.name,description:r.description??null,price:r.price,image:r.image??null,stock:r.stock,featured:bool(r.featured),is_active:r.is_active==null?true:bool(r.is_active),is_demo:bool(r.is_demo)||String(r.image||'').startsWith('demo-'),created_at:timestamp(r.created_at),updated_at:timestamp(r.updated_at||r.created_at)}),
 orders:r=>({id:r.id,customer_name:r.customer_name,phone:String(r.phone).replace(/[\s-]/g,''),city:r.city,address:r.address,notes:r.notes??null,subtotal:r.subtotal,delivery_fee:r.delivery_fee??0,total:r.total,status:status(r.status),tracking_code:r.tracking_code??null,inventory_managed:bool(r.inventory_managed),created_at:timestamp(r.created_at),updated_at:timestamp(r.updated_at||r.created_at)}),
 order_items:r=>({id:r.id,order_id:r.order_id,product_id:r.product_id??null,product_name:r.product_name,unit_price:r.unit_price,quantity:r.quantity}),
 stock_movements:r=>({id:r.id,product_id:r.product_id,order_id:r.order_id??null,legacy_admin_id:r.admin_id??null,delta:r.delta,reason:r.reason,created_at:timestamp(r.created_at)}),
 order_status_events:r=>({id:r.id,order_id:r.order_id,legacy_admin_id:r.admin_id??null,previous_status:r.previous_status??null,new_status:r.new_status,created_at:timestamp(r.created_at)})
};
let begun=false;
try{
 await dest.connect();
 await src.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
 await src.query('START TRANSACTION READ ONLY');
 await dest.query('BEGIN');begun=true;
 // Fail closed if destination already contains any catalogue, customer, or history rows.
 for(const table of tables){
  const {rows}=await dest.query('SELECT count(*)::text n FROM public.'+table);if(rows[0].n!=='0')throw new Error('Destination is not empty: '+table);
 }
 const [sourceTables]=await src.query('SHOW TABLES');
 const existing=new Set(sourceTables.map(r=>String(Object.values(r)[0])));
 for(const table of tables){
  if(!existing.has(table)){if(['stock_movements','order_status_events'].includes(table))continue;throw new Error('Missing source table: '+table);}
  const [rows]=await src.query('SELECT * FROM `'+table+'` ORDER BY id');
  for(const raw of rows){
   const row=map[table](raw);if(Object.values(row).some(v=>v===undefined))throw new Error('Missing or invalid fields in '+table+' row '+raw.id);
   const keys=Object.keys(row),cols=keys.map(x=>'"'+x+'"').join(',');
   await dest.query('INSERT INTO public.'+table+'('+cols+') VALUES('+keys.map((_,i)=>'$'+(i+1)).join(',')+')',Object.values(row));
  }
  // Sequence changes are non-transactional. Apply them only after a committed import below.
  const {rows:counts}=await dest.query('SELECT count(*)::text n FROM public.'+table);
  if(counts[0].n!==String(rows.length))throw new Error('Count mismatch for '+table);
  console.log(table+': '+rows.length+' verified rows');
 }
 // Do not export password hashes or copy them into Supabase Auth. Re-enroll admins.
 if(existing.has('admins')){const [admins]=await src.query('SELECT count(*) n FROM admins');console.log('Legacy administrator accounts requiring secure re-enrollment: '+admins[0].n);}
 await src.query('ROLLBACK');
 if(apply){await dest.query('COMMIT');begun=false;for(const table of tables){await dest.query("SELECT setval(pg_get_serial_sequence('public."+table+"','id'),coalesce((SELECT max(id) FROM public."+table+"),1),(SELECT count(*)>0 FROM public."+table+"))");}console.log('COMMITTED to the empty target. Check row counts and images before deployment.');}
 else{await dest.query('ROLLBACK');begun=false;console.log('DRY RUN PASSED. All imported rows rolled back. No production changes. Use --apply only when target is verified empty.');}
}catch(error){if(begun)await dest.query('ROLLBACK').catch(()=>{});await src.query('ROLLBACK').catch(()=>{});console.error('MIGRATION STOPPED:',error?.code||'',error?.message?.replace(/(postgres(?:ql)?|mysql):\/\/\S+/gi,'[connection omitted]')||'unknown error');process.exitCode=1;}
finally{await src.end();await dest.end();}
