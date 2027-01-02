// View helpers intentionally mirror the V5.1 rendering contract.
export interface ViewContext { [key:string]: any; lang:'fr'|'ar'; csrf:string; cartState:Record<string,number>; _GET:Record<string,string>; currentPage:string; flashMessages?:{type:string;message:string}[] }
const string=(value:any):string=>value===undefined||value===null||value===false?'':String(value===true?1:value);
const e=(value:any)=>string(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]!));
const truth=(x:any)=>!(x===false||x==null||x===0||x===''||x==='0'||(Array.isArray(x)&&x.length===0));
const entries=(x:any)=>Array.isArray(x)?x.map((v,i)=>[i,v]):Object.entries(x||{});
export const deliveryFee=30, freeDelivery=500;
export function productImage(image:any):string{
 const name=String(image||'');
 if(!/^[\w.-]+\.(?:webp|png|jpe?g|svg)$/i.test(name)||name.includes('..'))return '/assets/img/placeholder.svg';
 if(name.startsWith('catalogue-preview-')&&process.env.RIHA_PREVIEW_ONLY==='1')return '/uploads/products/'+encodeURIComponent(name);
 if(name.startsWith('seed-')||name.startsWith('demo-')||name==='be176a235057f1f236942f90.png')return '/uploads/products/'+encodeURIComponent(name);
 const base=process.env.SUPABASE_URL;
 if(base)return base.replace(/\/$/,'')+'/storage/v1/object/public/product-images/'+encodeURIComponent(name);
 return '/assets/img/placeholder.svg';
}
export const isDemo=(p:any)=>Boolean(p?.is_demo)||String(p?.image||'').startsWith('demo-');
export function helpers(ctx:ViewContext){
 const t=(fr:string,ar:string)=>ctx.lang==='ar'?ar:fr;
 const url=(page:string,params:Record<string,any>={})=>'/index.php?'+new URLSearchParams({page,...Object.fromEntries(Object.entries(params).map(([k,v])=>[k,string(v)])),...(ctx.lang==='ar'?{lang:'ar'}:{})}).toString();
 const money=(n:any)=>Number(n||0).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/[\u202f\u00a0]/g,' ')+' MAD';
 const phone=process.env.CONTACT_PHONE||'', email=process.env.CONTACT_EMAIL||'', whats=process.env.WHATSAPP_NUMBER||'';
 return {string,e,truth,entries,int:(x:any)=>Math.trunc(Number(x)||0),product_image:productImage,url,t,is_demo_product:isDemo,money,
 csrf_field:()=>'<input type="hidden" name="csrf" value="'+e(ctx.csrf)+'">',
 in_array:(x:any,a:any[])=>a.includes(x),is_string:(x:any)=>typeof x==='string',
 whatsapp_link:(message='')=>/^[1-9][0-9]{7,14}$/.test(whats)?'https://wa.me/'+whats+(message?'?text='+encodeURIComponent(message):''):url('contact'),
 date:()=>new Date().getFullYear(),array_sum:(a:any)=>Object.values(a||{}).reduce((s:number,x:any)=>s+Number(x),0),cart:()=>ctx.cartState,is_ar:()=>ctx.lang==='ar',
 http_build_query:(x:any)=>new URLSearchParams(Object.entries(x).map(([k,v])=>[k,string(v)])).toString(),
 array_merge:(a:any,b:any)=>({...a,...b}),array_diff_key:(a:any,b:any)=>Object.fromEntries(Object.entries(a).filter(([k])=>!(k in b))),
 flash_take:()=>ctx.flashMessages||[],sprintf:(fmt:string,x:any)=>fmt==='%02d'?String(x).padStart(2,'0'):String(x),
 max:Math.max,min:Math.min,number_format:(x:number,dec=0)=>Number(x).toFixed(dec),
 preg_replace:(_pattern:string,_replace:string,value:string)=>value.replace(/[^+0-9]/g,''),nl2br:(x:string)=>x.replace(/\r?\n/g,'<br>\n'),
 array_filter:(x:any)=>Object.fromEntries(Object.entries(x).filter(([,v])=>truth(v))),count:(x:any)=>x?Object.keys(x).length:0,substr:(x:any,start:number,len:number)=>string(x).slice(start,start+len),
 CURRENCY:'MAD',order_allowed_statuses:(status:string)=>status==='new'?['new','confirmed','cancelled']:status==='confirmed'?['confirmed','delivered','cancelled']:[status],SITE_TAGLINE:'Parfums marocains authentiques',SITE_NAME:'Riha Likom',FREE_DELIVERY_THRESHOLD:ctx.freeDelivery??freeDelivery,CONTACT_PHONE:phone,CONTACT_EMAIL:email,
 adminFooter:()=>'</main></div></body></html>'
 };
}

export function homeCategoryView(categories:any[],products:any[]){
 const active=products.filter(p=>p.is_active);
 const ordered=[...[10029,10059,10035].flatMap(id=>active.filter(p=>p.id===id)),...active.filter(p=>![10029,10059,10035].includes(p.id))];
 const heroSlides=ordered.slice(0,3).map(p=>({id:p.id,asset:productImage(p.image),title:p.name.split(' — ')[1]||p.name,alt:p.name,brand:p.name.split(' — ')[0]||'',size:p.name.split(' — ')[2]||''}));
 const imported=active.some(p=>String(p.image||'').startsWith('catalogue-preview-'));
 const counted=categories.map(c=>({...c,n:active.filter(p=>p.category_id===c.id).length}));
 const defaults:Record<string,string>={oud:'seed-1.svg',amber:'seed-4.svg',musk:'seed-6.svg',floral:'seed-9.svg',bakhoor:'seed-11.svg'};
 if(!imported)return {categories:counted,categoryImages:defaults,heroSlides};
 const selected=counted.filter(c=>c.n>0&&c.slug!=='perfume').sort((a,b)=>b.n-a.n||a.id-b.id).slice(0,5);
 return {heroSlides,categories:selected.length?selected:counted.filter(c=>c.n>0).slice(0,5), categoryImages:Object.fromEntries(counted.map(c=>[c.slug,active.find(p=>p.category_id===c.id)?.image||defaults[c.slug]||'seed-2.svg']))};
}
