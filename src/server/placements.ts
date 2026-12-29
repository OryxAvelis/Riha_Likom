import {db,demoMode,type Product} from './db';
import type {State} from './session';
export type Layout = {version:number;home_order:number[]|null;shop_order:number[]|null};
export type PublishedLayout=Layout;
export const EMPTY_LAYOUT:Layout={version:0,home_order:null,shop_order:null};
export const MAX_HOME=4,MAX_SHOP=5000,MAX_PREVIEW_SHOP=100;
function validIds(list:unknown,max:number):list is number[]{return Array.isArray(list)&&list.length<=max&&list.every(x=>typeof x==='number'&&Number.isSafeInteger(x)&&x>0)&&new Set(list).size===list.length;}
export function parsePlacement(form:FormData,allowed:Product[],max=MAX_SHOP):PublishedLayout{
 const version=Number(form.get('version'));let home:unknown,shop:unknown;
 try{home=JSON.parse(String(form.get('home_order')));shop=JSON.parse(String(form.get('shop_order')));}catch{throw Error('Disposition invalide.');}
 if(!Number.isSafeInteger(version)||version<0||(home!==null&&!validIds(home,MAX_HOME))||(shop!==null&&!validIds(shop,max)))throw Error('Disposition invalide ou produit en double.');
 const valid=new Set(allowed.filter(p=>p.is_active).map(p=>p.id));
 if([...(home||[]),...(shop||[])].some(id=>!valid.has(id)))throw Error('Un produit n’est plus disponible. Actualisez l’éditeur.');
 return {version,home_order:home,shop_order:shop};
}
export function parsePreviewLayout(value:unknown):PublishedLayout|undefined{
 if(!value||typeof value!=='object')return undefined;const x=value as PublishedLayout;
 if(Number.isSafeInteger(x.version)&&x.version>=0&&(x.home_order===null||validIds(x.home_order,MAX_HOME))&&(x.shop_order===null||validIds(x.shop_order,MAX_PREVIEW_SHOP)))return x;
}
export function selectedProducts(products:Product[],ids:number[]|null,append=false):Product[]{
 const active=products.filter(p=>p.is_active),map=new Map(active.map(p=>[p.id,p]));
 if(ids===null)return active;
 const selected=ids.flatMap(id=>map.has(id)?[map.get(id)!]:[]);
 if(!append)return selected;
 const included=new Set(selected.map(p=>p.id));return [...selected,...active.filter(p=>!included.has(p.id))];
}
export function homeProducts(products:Product[],layout:Layout):Product[]{
 const active=products.filter(p=>p.is_active);
 if(layout.home_order!==null){
  const selection=selectedProducts(active,layout.home_order).slice(0,MAX_HOME);
  // Previous sample-catalogue cookies may contain obsolete IDs.
  if(selection.length||layout.home_order.length===0)return selection;
 }
 const featured=active.filter(p=>p.featured);return (featured.length?featured:active).slice(0,MAX_HOME);
}
export function shopProducts(products:Product[],layout:Layout):Product[]{return selectedProducts(products,layout.shop_order,true);}
export async function readLayout(s:State,strict=false):Promise<Layout>{
 if(demoMode()&&!(process.env.RIHA_PREVIEW_ONLY==='1'&&process.env.RIHA_ADMIN_CREDENTIAL))return parsePreviewLayout(s.previewLayout)||EMPTY_LAYOUT;
 const r=await db().from('storefront_layout').select('version,home_order,shop_order').eq('id',1).maybeSingle();
 if(r.error||!r.data){
  if(strict)throw Error('Migration de placement requise ou service indisponible.');
  // Existing catalogue stays available even if deploying code before the additive migration.
  if(r.error&&r.error.code!=='PGRST205'&&r.error.code!=='42P01')console.warn('Layout read unavailable',r.error.code);
  return EMPTY_LAYOUT;
 }
 return {version:Number(r.data.version),home_order:r.data.home_order===null?null:r.data.home_order.map(Number),shop_order:r.data.shop_order===null?null:r.data.shop_order.map(Number)};
}
export async function publishLayout(layout:PublishedLayout,adminId:string):Promise<void>{
 if(demoMode())throw Error('Aucune publication réelle en mode démo.');
 const r=await db().rpc('riha_publish_layout',{p_version:layout.version,p_home:layout.home_order,p_shop:layout.shop_order,p_admin:adminId});
 if(r.error){if(r.error.message.includes('stale_layout'))throw Error('La disposition a changé depuis votre ouverture. Actualisez et réessayez.');if(r.error.message.includes('invalid_product'))throw Error('Un produit a été masqué ou archivé. Actualisez et réessayez.');throw Error('Impossible de publier la disposition. Réessayez.');}
}
