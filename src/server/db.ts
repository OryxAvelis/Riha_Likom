import {createClient} from '@supabase/supabase-js';
import {randomBytes} from 'node:crypto';
import {hashRate} from './session';
export interface Product {id:number;category_id:number;name:string;description:string|null;price:number;image:string|null;stock:number;featured:boolean;is_active:boolean;is_demo:boolean;updated_at:string;cat_name:string;cat_slug:string}
export interface Category {id:number;name:string;slug:string;n?:number}
export type Customer={customer_name:string;phone:string;city:string;address:string;notes:string};
export type CartRow=Product & {qty:number;subtotal:number};
export const demoMode=()=>process.env.RIHA_PREVIEW_ONLY==='1' || (process.env.RIHA_DEMO==='1' && process.env.VERCEL_ENV!=='production');
export const configured=()=>Boolean(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY&&process.env.SUPABASE_PUBLISHABLE_KEY);
export function db(){if(!configured())throw new Error('Supabase is not configured');return createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});}
export function auth(){if(!configured())throw new Error('Supabase is not configured');return createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_PUBLISHABLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});}
export function result<T>(r:{data:T|null,error:any}):T{if(r.error)throw new Error(r.error.message||'Database error');return r.data as T;}
export const normalize=(p:any):Product=>({...p,id:+p.id,category_id:+p.category_id,price:+p.price,stock:+p.stock,cat_name:p.categories?.name||p.cat_name||'',cat_slug:p.categories?.slug||p.cat_slug||'',is_demo:!!p.is_demo,featured:!!p.featured,is_active:!!p.is_active});
import sample from './demo-data.json';
export async function catalog(admin=false):Promise<{categories:Category[];products:Product[]}>{
 if(demoMode()){
  // The protected catalogue uses only explicitly staged preview products.
  // Never show live, unrelated records or real stock in preview mode.
  if(process.env.RIHA_PREVIEW_ONLY==='1'&&configured()){
   try{
    const conn=db();
    const batch=result(await conn.from('products').select('*,categories(name,slug)').eq('is_demo',true).eq('is_active',true).like('image','catalogue-preview-%').order('id',{ascending:false}).limit(500));
    if(batch.length){
     const products=batch.map(p=>({...normalize(p),stock:0,is_demo:true}));
     const used=new Set(products.map(p=>p.category_id));
     const categories=(result(await conn.from('categories').select('*').order('id')) as Category[]).map(c=>({...c,id:Number(c.id)})).filter(c=>used.has(c.id));
     return {categories,products};
    }
   }catch(e){console.warn('Protected catalogue unavailable, using the bundled example catalogue');}
  }
  return structuredClone(sample) as any;
 }
 const conn=db();
 const cats=result(await conn.from('categories').select('*').order('id')) as Category[];
 let products:Product[]=[];
 for(let start=0;;start+=500){
 let q=conn.from('products').select('*,categories(name,slug)').order('id',{ascending:false}).range(start,start+499);
 if(!admin)q=q.eq('is_active',true);
 const batch=result(await q);products.push(...batch.map(normalize));if(batch.length<500)break;
 }
 return {categories:cats.map(c=>({...c,id:Number(c.id)})),products};
}
export async function shopSettings(){if(demoMode())return {delivery_fee:30,free_delivery_threshold:500};const x=result<any>(await db().from('store_settings').select('delivery_fee,free_delivery_threshold').eq('id',1).single());return {delivery_fee:Number(x.delivery_fee),free_delivery_threshold:Number(x.free_delivery_threshold)};}
export const rate=async(req:Request,scope:string,limit=12,seconds=600):Promise<boolean>=>demoMode()?true:result(await db().rpc('riha_rate_allow',{p_key:hashRate(req,scope),p_limit:limit,p_seconds:seconds}));
export async function placeOrder(requestId:string,customer:Customer,rows:CartRow[],subtotal:number,fee:number){if(demoMode())throw new Error('DEMO — aucune commande réelle');return result(await db().rpc('riha_place_order',{p_request:requestId,p_tracking:randomBytes(16).toString('hex'),p_customer:customer,p_items:rows.map(({id,qty,price})=>({id,qty,price})),p_expected_subtotal:subtotal,p_expected_fee:fee}));}
export async function findOrder(code:string,id?:number,phone?:string){
 if(demoMode())return null;
 let q=db().from('orders').select('id,status,subtotal,delivery_fee,total,tracking_code,created_at');
 if(code)q=q.eq('tracking_code',code);else if(id&&phone)q=q.eq('id',id).is('tracking_code',null).eq('phone',phone);else return null;
 const order=result<any>(await q.maybeSingle());if(!order)return null;
 const [items,events]=await Promise.all([db().from('order_items').select('product_name,unit_price,quantity').eq('order_id',order.id).order('id'),db().from('order_status_events').select('new_status,created_at').eq('order_id',order.id).order('id')]);
 return {order,itemRows:result(items),events:result(events)};
}
export async function adminIdentity(token:string){if(demoMode()||!token)return null;const {data,error}=await auth().auth.getUser(token);if(error||!data.user)return null;const row=result<any>(await db().from('admin_accounts').select('user_id,username').eq('user_id',data.user.id).maybeSingle());return row?{...row,email:data.user.email||''}:null;}
export async function orderList(){if(demoMode())return [];const rows:any[]=[];for(let start=0;;start+=500){const batch=result(await db().from('orders').select('*').order('id',{ascending:false}).range(start,start+499));rows.push(...batch);if(batch.length<500)break;}return rows;}
