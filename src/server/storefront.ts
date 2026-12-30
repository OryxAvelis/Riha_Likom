import {createHash,randomUUID} from 'node:crypto';
import * as view from '../views/generated';
import {productArabic,categoryArabic} from './catalog-ar';
import {helpers,isDemo,productImage,homeCategoryView,type ViewContext} from '../views/helpers';
import {catalog,shopSettings,rate,placeOrder,findOrder,demoMode,type Product,type CartRow,type Customer} from './db';
import {readState,saveState,checkCsrf,constantEqual,type State} from './session';
import {readLayout,homeProducts,shopProducts,EMPTY_LAYOUT} from './placements';
const routes=['home','shop','product','cart','checkout','order','about','contact','info'] as const;
type Page=typeof routes[number];
const allowedPage=(x:string):x is Page=>(routes as readonly string[]).includes(x);
const txt=(form:FormData,key:string)=>typeof form.get(key)==='string'?String(form.get(key)).trim():'';
const int=(x:any)=>/^\d+$/.test(String(x))&&Number.isSafeInteger(Number(x))?Number(x):0;
const bound=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v));
const moneyRound=(v:number)=>Math.round(v*100)/100;
// The public prototype simulates a purchase entirely in the signed browser cookie.
// The underlying catalogue stays demo-only with zero database stock. No customer data
// is collected or stored, and the live order RPC is never invoked in this mode.
const publicSimulation=()=>process.env.RIHA_PREVIEW_ONLY==='1';
const DEMO_STOCK=10, DEMO_CART_LIMIT=12;
type DemoReceipt={id:number;code:string;createdAt:string;items:[number,number,number][];fee:number};
type PreviewState=State & {demoReceipt?:DemoReceipt};
const exampleCustomer:Customer={customer_name:'Client Démonstration',phone:'0600000000',city:'Bouznika',address:'Adresse fictive — exemple de livraison',notes:'Simulation : aucune livraison réelle'};
function demoOrder(receipt:DemoReceipt|undefined,products:Product[],code:string){
 if(!receipt||!code||!constantEqual(receipt.code,code))return null;
 const itemRows=receipt.items.map(([id,quantity,cents])=>({product_name:products.find(p=>p.id===id)?.name||'Parfum #'+id,quantity,unit_price:cents/100}));
 const subtotal=moneyRound(itemRows.reduce((sum,p)=>sum+p.quantity*p.unit_price,0));
 return {order:{id:receipt.id,status:'confirmed',tracking_code:receipt.code,delivery_fee:receipt.fee,total:moneyRound(subtotal+receipt.fee)},itemRows,events:[{new_status:'confirmed',created_at:receipt.createdAt}]};
}
export function cartRows(products:Product[],cart:State['cart']):CartRow[]{
 return Object.entries(cart).flatMap(([id,qty])=>{const p=products.find(p=>p.id===Number(id)&&p.is_active);if(!p)return [];return [{...p,qty,stock:isDemo(p)?0:p.stock,subtotal:moneyRound(p.price*qty)}]});
}
export function quote(rows:CartRow[],fee:number,checkoutId:string){
 return createHash('sha256').update(JSON.stringify([checkoutId,rows.map(r=>[r.id,r.qty,Math.round(r.price*100)]),Math.round(fee*100)])).digest('hex');
}
export function responseHeaders(){return new Headers({'Cache-Control':'private, no-store','Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin','Permissions-Policy':'camera=(), microphone=(), geolocation=()'});}
function render(req:Request,s:State,html:string,status=200,h=responseHeaders()){
 html=html.replace('</head>','<link rel="icon" type="image/png" sizes="512x512" href="/assets/img/riha-likom-logo.png?v=20261230"></head>');
 // Stretch the existing product-name link over the card without intercepting its controls.
 html=html.replace('</head>','<style>.product-card{position:relative;isolation:isolate;cursor:pointer}.product-card-name::after{content:"";position:absolute;inset:0;z-index:1;cursor:pointer;border-radius:inherit}.product-card-name:focus-visible::after{outline:3px solid #ba924c;outline-offset:-3px}.product-card .quick-add,.product-card-arrow{position:relative;z-index:2}.product-card .favorite-button{z-index:3}</style></head>');
 if(demoMode()){h.set('X-Robots-Tag','noindex, nofollow, noarchive');html=html.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>').replace('<main id="main-content">','<div role="status" style="padding:8px;text-align:center;color:#fff;background:#876131">'+(publicSimulation()?(s.lang==='ar'?'عرض تجريبي غير تجاري · مخزون وأسعار توضيحية · لا طلب ولا دفع حقيقي':'APERÇU NON COMMERCIAL · stock et prix simulés · aucune commande ni paiement réel'):'APERÇU NON COMMERCIAL · catalogue, prix et stock à valider · aucune commande réelle')+'</div><main id="main-content">');}
 if(publicSimulation()){
  const ar=s.lang==='ar';
  // The owner confirmed free delivery in Bouznika; real-order safeguards stay intact.
  const freeLabel=ar?'توصيل مجاني داخل بوزنيقة':'Livraison offerte à Bouznika';
  html=html
   .replaceAll('APERÇU NON COMMERCIAL · stock et prix simulés · aucune commande ni paiement réel',freeLabel+' · Commandes à venir')
   .replaceAll('عرض تجريبي غير تجاري · مخزون وأسعار توضيحية · لا طلب ولا دفع حقيقي',freeLabel+' · الطلبات قريباً')
   .replace(/<span>Livraison offerte dès [^<]*<\/span>/g,'<span>'+freeLabel+'</span>')
   .replace(/<span>توصيل مجاني ابتداءً من [^<]*<\/span>/g,'<span>'+freeLabel+'</span>')
   .replaceAll('Livraison partout au Maroc',freeLabel)
   .replaceAll('Livraison nationale',freeLabel)
   .replaceAll('توصيل لجميع أنحاء المغرب',freeLabel)
   .replaceAll('توصيل لجميع المدن',freeLabel)
   .replaceAll('avec livraison au Maroc','avec livraison gratuite à Bouznika')
   .replaceAll('مع التوصيل بالمغرب','مع التوصيل المجاني داخل بوزنيقة')
   .replaceAll('Une livraison simple, partout au Maroc.',freeLabel+'.')
   .replaceAll('توصيل بسيط إلى جميع أنحاء المغرب.',freeLabel+'.')
   .replaceAll('Nous livrons partout au Maroc. Les délais sont généralement confirmés lors du contact téléphonique.','La livraison est prévue uniquement à Bouznika. Les délais seront confirmés avant la commande réelle.')
   .replaceAll('نوصل إلى جميع أنحاء المغرب، ويتم عادة تأكيد المدة عند الاتصال الهاتفي.','التوصيل داخل بوزنيقة فقط. سيتم تأكيد المدة قبل الطلب الحقيقي.')
   .replace(/Les frais sont indiqués dans le récapitulatif avant la confirmation de la commande\. La livraison est offerte dès [^<]+\./g,'La livraison est offerte à Bouznika, sans minimum de commande.')
   .replace(/تظهر الرسوم في ملخص الطلب، والتوصيل مجاني ابتداءً من [^<]+\./g,'التوصيل مجاني داخل بوزنيقة، بدون حد أدنى للطلب.')
   .replaceAll('Livraison offerte débloquée !',freeLabel)
   .replaceAll('تم تفعيل التوصيل المجاني!',freeLabel)
   .replaceAll('Votre commande bénéficie de la livraison gratuite.','Aucun minimum de commande.')
   .replaceAll('طلبك يستفيد من التوصيل المجاني.','بدون حد أدنى للطلب.')
   .replace(/<div class="cart-shipping-track"[\s\S]*?<\/div>\s*<div class="cart-shipping-markers">[\s\S]*?<\/div>/g,'')
   .replaceAll('Ex. Casablanca','Ex. Bouznika').replaceAll('مثال: الدار البيضاء','مثال: بوزنيقة')
   .replaceAll('Ajoutez les produits au panier puis confirmez vos coordonnées sur la page de commande.','Ajoutez vos produits au panier et essayez la commande de test. Les commandes réelles ne sont pas encore ouvertes.')
   .replaceAll('أضف المنتجات للسلة ثم أدخل بياناتك لتأكيد الطلب.','أضف المنتجات للسلة وجرب الطلب التجريبي. الطلبات الحقيقية غير مفتوحة بعد.')
   .replaceAll('Notre équipe vous contacte après l’enregistrement de la commande.','La commande de test reste dans votre navigateur. Aucun message ni envoi réel.')
   .replaceAll('يتواصل فريقنا معك بعد تسجيل طلبك.','يبقى الطلب التجريبي في متصفحك. لا يتم إرسال طلب حقيقي.');
  // Keep the existing store look while marking every tester action as a simulation.
  html=html.replaceAll('Disponible · prêt à commander','Disponible pour le test').replaceAll('متوفر للطلب','متوفر للتجربة')
      .replaceAll('Commander par WhatsApp','Contact (démo)').replaceAll('طلب عبر واتساب','اتصال (تجريبي)');
  if(html.includes('id="checkout-form"')){
   const notice=ar?'هذه معلومات وهمية جاهزة؛ لا تدخل معلوماتك الشخصية. لا يوجد طلب حقيقي.':'Coordonnées fictives préremplies. Ne saisissez aucune donnée personnelle. Aucun achat ni livraison.';
   html=html.replace('<form method="post" class="checkout-form-card" id="checkout-form">','<form method="post" autocomplete="off" class="checkout-form-card" id="checkout-form"><div class="notice-box" role="status"><strong>'+(ar?'محاكاة فقط':'Commande de démonstration')+'</strong><p>'+notice+'</p></div>');
   html=html.replace(/(<(?:input|textarea)\b[^>]*\bname="(?:customer_name|phone|city|address|notes)"[^>]*)(>)/g,(_,tag,end)=>tag.replace(/\sautocomplete="[^"]*"/g,'').replace(/\srequired\b/g,'')+' disabled autocomplete="off"'+end);
   html=html.replaceAll('Nous utilisons ces informations uniquement pour préparer et confirmer votre livraison.','Ces exemples ne sont ni transmis ni enregistrés.').replaceAll('نستخدم هذه المعلومات فقط لتحضير طلبك وتأكيد توصيله.','هذه المعلومات الوهمية لا ترسل ولا تحفظ.')
    .replaceAll('Aucune carte bancaire nécessaire. Nous vous contacterons pour confirmer votre commande.','Paiement à la livraison simulé. Aucun montant ne sera débité.').replaceAll('لا حاجة لبطاقة بنكية. سنتواصل معك لتأكيد طلبك.','محاكاة الدفع عند الاستلام، لن يتم دفع أي مبلغ.')
    .replaceAll('Confirmer ma commande','Confirmer la commande test').replaceAll('تأكيد طلبي','تأكيد الطلب التجريبي')
    .replace(/<p class="checkout-consent">[\s\S]*?<\/p>/,'<p class="checkout-consent">'+(ar?'لا يوجد أي التزام شراء.':'Aucun engagement d’achat.')+'</p>');
  }
  html=html.replace(/<details class="track-card legacy-tracking">[\s\S]*?<\/details>/,'');
  if(html.includes('id="tracking-value"'))html=html.replace('<div class="order-confirmation">','<div class="notice-box" role="status"><strong>'+(ar?'تمت المحاكاة بنجاح':'Commande test réussie')+'</strong><p>'+(ar?'لا يتم إرسال أو دفع أي طلب.':'Aucune commande réelle, aucun paiement. Ce reçu de test est disponible uniquement dans ce navigateur.')+'</p></div><div class="order-confirmation">');
 }
 const storage=process.env.SUPABASE_URL;
 if(storage){try{const origin=new URL(storage).origin; html=html.replace('</head>','<meta name="riha-image-origin" content="'+origin.replace(/[^\w:/.-]/g,'')+'"></head>');}catch{}}
 if(s.lang==='ar'){
  html=html.replace('class="lang-switch" aria-label="Langue"','class="lang-switch" aria-label="اللغة"')
   .replace('>FR</a><span>/</span>',' aria-label="الفرنسية" title="الفرنسية">ف</a><span>/</span>')
   .replace('>AR</a></div>',' aria-label="العربية" title="العربية">ع</a></div>')
   .replace(/(\d[\d ,.]*) MAD(?=[<"\s])/g,'$1 د.م.')
   .replaceAll('· RIHA LIKOM','· ريحة ليكم')
   .replaceAll('في جميع أنحاء المغرب','داخل بوزنيقة فقط');
 }
 saveState(req,h,s);return new Response(html,{status,headers:h});
}
export async function storefront(req:Request){
 const simulation=publicSimulation();
 const s=readState(req) as PreviewState,query=Object.fromEntries(new URL(req.url).searchParams.entries()),page=allowedPage(query.page||'home')?(query.page||'home') as Page:'home';
 const ctx:ViewContext={lang:s.lang,csrf:s.csrf,cartState:s.cart,_GET:{...query,page},currentPage:page,flashMessages:s.flash||[]}; s.flash=[];
 const {t,url}=helpers(ctx);
 const flash=(type:string,message:string)=>s.flash=[{type,message}];
 const go=(p:Page,params:Record<string,any>={})=>{const h=responseHeaders();h.set('Location',url(p,params));saveState(req,h,s);return new Response(null,{status:303,headers:h});};
 try{
   let f:FormData|undefined;
   if(req.method==='POST'){
    if(!['cart','checkout','order'].includes(page))return render(req,s,'Method not allowed',405);
    f=await req.formData();
    if(!checkCsrf(req,s,f))return render(req,s,t('Requête invalide. Veuillez réessayer.','طلب غير صالح. حاول من جديد.'),403);
   }
   // Static informational pages deliberately do not depend on live catalogue.
   const title={home:t('Accueil','الرئيسية'),shop:t('Boutique','المتجر'),product:'',cart:t('Mon panier','سلة المشتريات'),checkout:t('Finaliser ma commande','إتمام الطلب'),order:t('Suivre ma commande','تتبع طلبي'),about:t('Notre histoire','قصتنا'),contact:t('Contact','اتصل بنا'),info:''};
   ctx.pageTitle=title[page];
   if(['about','contact','info'].includes(page)){
    if(page==='info'){ctx.content=view.infoContent(ctx);ctx.topic=query.topic||'faq';if(!Object.hasOwn(ctx.content,ctx.topic))return go('home');ctx.pageTitle=ctx.content[ctx.topic].title;}
    return render(req,s,view[page](ctx));
   }
   const [{products,categories},cfg,layout]=await Promise.all([catalog(),shopSettings(),page==='home'||page==='shop'?readLayout(s):Promise.resolve(EMPTY_LAYOUT)]);
   if(simulation){cfg.delivery_fee=0;cfg.free_delivery_threshold=0;}
   ctx.freeDelivery=cfg.free_delivery_threshold;
   const feeFor=(sub:number)=>cfg.free_delivery_threshold>0&&sub>=cfg.free_delivery_threshold?0:cfg.delivery_fee;
   const originals=products.filter(p=>p.is_active).map(p=>simulation&&p.is_demo&&String(p.image||'').startsWith('catalogue-preview-')?{...p,is_demo:false,stock:DEMO_STOCK}:p);
   const sourceById=new Map(originals.map(p=>[p.id,p]));
   const active=s.lang==='ar'?originals.map(productArabic):originals;
   const localizedCategories=s.lang==='ar'?categories.map(c=>({...c,name:categoryArabic(c.slug,c.name)})):categories;
   const find=(id:number)=>active.find(p=>p.id===id);
   const canBuy=(p:Product|undefined)=>!!p&&!isDemo(p)&&p.stock>0;
   if(page==='home'){
    Object.assign(ctx,homeCategoryView(localizedCategories,active));
    ctx.featured=homeProducts(active,layout);
   }else if(page==='shop'){
    ctx.slug=categories.some(c=>c.slug===query.cat)?query.cat:'';
    ctx.search=(query.q||'').trim().slice(0,100);ctx.available=query.available==='1';
    ctx.sortLabels={new:t('Nouveautés','الأحدث'),price_asc:t('Prix croissant','السعر من الأقل'),price_desc:t('Prix décroissant','السعر من الأعلى'),name:t('Nom A – Z','الاسم أبجدياً')};
    if(layout.shop_order!==null)ctx.sortLabels={selection:t('Sélection de la boutique','اختيار المتجر'),...ctx.sortLabels};
    ctx.sort=Object.hasOwn(ctx.sortLabels,query.sort||'')?query.sort:(layout.shop_order!==null?'selection':'new');ctx.categories=localizedCategories;
    const q=ctx.search.toLocaleLowerCase();
    const selected=ctx.sort==='selection'?shopProducts(active,layout):active;
    ctx.products=selected.filter(p=>(!ctx.slug||p.cat_slug===ctx.slug)&&(!q||[p.name,p.description,p.cat_name,sourceById.get(p.id)?.name,sourceById.get(p.id)?.description,sourceById.get(p.id)?.cat_name].some(v=>String(v||'').toLocaleLowerCase().includes(q)))&&(!ctx.available||canBuy(p))).sort((a,b)=>ctx.sort==='selection'?0:ctx.sort==='price_asc'?a.price-b.price||b.id-a.id:ctx.sort==='price_desc'?b.price-a.price||b.id-a.id:ctx.sort==='name'?a.name.localeCompare(b.name):b.id-a.id);
   }else if(page==='product'){
    const p=find(int(query.id));if(!p){flash('err',t('Produit introuvable.','المنتج غير موجود.'));return go('shop');}
    Object.assign(ctx,{p,pageTitle:p.name,image:productImage(p.image),isDemo:isDemo(p),relatedProducts:active.filter(x=>x.category_id===p.category_id&&x.id!==p.id).sort((a,b)=>Number(b.featured)-Number(a.featured)||b.id-a.id).slice(0,4)});
   }else if(page==='cart'||page==='checkout'){
    if(f&&page==='cart'){
     const action=txt(f,'action');let limited=false;
     if(action==='add'){
      const id=int(f.get('product_id')),p=find(id),inCart=s.cart[id]||0;
      if(!p||!canBuy(p)||inCart>=Math.min(p.stock,99)||(!inCart&&Object.keys(s.cart).length>=(simulation?DEMO_CART_LIMIT:50))){flash('err',t('Ce produit est actuellement indisponible ou la quantité maximale est atteinte.','المنتج غير متوفر أو الكمية القصوى متوفرة بالفعل.'));}
      else{s.cart[id]=bound(inCart+Math.max(1,int(f.get('qty'))),1,Math.min(99,p.stock));flash('ok',t('Produit ajouté au panier.','تمت إضافة المنتج للسلة.'));}
      s.checkoutId=randomUUID();const ret=txt(f,'return_page');if(ret==='home')return go('home');if(ret==='shop')return go('shop',Object.fromEntries(['cat','q','sort','available','pg'].filter(k=>f.has('return_'+k)).map(k=>[k,txt(f!,'return_'+k).slice(0,100)])));return go('product',{id});
     }
     if(action==='update'){
      for(const [key,v] of f.entries()){const m=key.match(/^qty\[([1-9]\d*)\]$/);if(!m||!Object.hasOwn(s.cart,m[1]))continue;const p=find(int(m[1])),qty=int(v),max=p&&canBuy(p)?Math.min(p.stock,99):0;const valid=Math.min(qty,max);if(valid!==qty)limited=true;if(!valid)delete s.cart[m[1]];else s.cart[m[1]]=valid;}
      flash(limited?'err':'ok',limited?t('Certaines quantités ont été ajustées selon le stock disponible.','تم تعديل الكميات حسب المخزون.'):t('Panier mis à jour.','تم تحديث السلة.'));
     }else if(action==='remove'){delete s.cart[int(f.get('product_id'))];flash('ok',t('Produit retiré du panier.','تم حذف المنتج من السلة.'));}
     else if(action==='clear'){s.cart={};flash('ok',t('Panier vidé.','تم إفراغ السلة.'));}
     s.checkoutId=randomUUID();return go(action==='update'&&!limited&&txt(f,'next')==='checkout'&&Object.keys(s.cart).length?'checkout':'cart');
    }
    const rows=cartRows(active,s.cart);
    const removed=Object.keys(s.cart).filter(id=>!rows.some(r=>r.id===Number(id)));
    if(removed.length){for(const id of removed)delete s.cart[id];s.checkoutId=randomUUID();flash('err',t('Un article indisponible a été retiré du panier.','تم حذف عنصر غير متوفر من السلة.'));return go('cart');}
    const subtotal=moneyRound(rows.reduce((n,r)=>n+r.subtotal,0)),fee=feeFor(subtotal);
    Object.assign(ctx,{rows,subtotal,shippingFee:fee,fee,itemCount:rows.reduce((n,r)=>n+r.qty,0),shippingProgress:cfg.free_delivery_threshold?Math.min(100,subtotal/cfg.free_delivery_threshold*100):100});
    if(page==='checkout'){
     if(!rows.length)return go('cart');
     s.checkoutId||=randomUUID();ctx.quote=quote(rows,fee,s.checkoutId);const errors:string[]=[];
     const old:Customer=simulation?{...exampleCustomer}:{customer_name:'',phone:'',city:'',address:'',notes:''};
     if(f){if(!simulation)for(const k of Object.keys(old) as (keyof Customer)[])old[k]=txt(f,k);
      const len=(x:string)=>[...x].length;
      if(!constantEqual(ctx.quote,txt(f,'quote')))errors.push(t('Votre panier ou le prix a changé. Vérifiez le nouveau total avant de confirmer.','تغيرت السلة أو السعر. راجع المجموع قبل التأكيد.'));
      if(rows.some(r=>r.stock<r.qty))errors.push(t('Stock insuffisant. Vérifiez le panier.','مخزون غير كاف. راجع السلة.'));
      if(len(old.customer_name)<3||len(old.customer_name)>120)errors.push(t('Veuillez indiquer votre nom complet.','يرجى إدخال اسمك الكامل.'));
      if(!/^\+?[0-9\s-]+$/.test(old.phone)||!/^\+?\d{9,15}$/.test(old.phone.replace(/[\s-]/g,'')))errors.push(t('Veuillez indiquer un numéro de téléphone valide.','يرجى إدخال رقم هاتف صحيح.'));
      if(!old.city||len(old.city)>80||len(old.address)<5||len(old.address)>255||len(old.notes)>500)errors.push(t('Veuillez vérifier votre ville, adresse et remarques.','يرجى مراجعة المدينة والعنوان والملاحظات.'));
      if(!errors.length){
       if(simulation){
        const code=randomUUID().replaceAll('-','');
        s.demoReceipt={id:parseInt(code.slice(0,7),16),code,createdAt:new Date().toISOString(),items:rows.map(r=>[r.id,r.qty,Math.round(r.price*100)]),fee};
        s.cart={};s.checkoutId=randomUUID();return go('order');
       }else if(demoMode())errors.push(t('Aperçu uniquement : aucune commande réelle.','عرض فقط، لا يمكن تسجيل طلب حقيقي.'));
       else if(!await rate(req,'checkout'))errors.push(t('Trop de tentatives. Réessayez plus tard.','محاولات كثيرة. أعد المحاولة لاحقاً.'));
       else try{const placed=await placeOrder(s.checkoutId,{...old,phone:old.phone.replace(/[\s-]/g,'')},rows,subtotal,fee);s.cart={};s.lastTracking=placed.tracking_code;s.checkoutId=randomUUID();return go('order');}catch{errors.push(t('Impossible d’enregistrer la commande. Le stock ou le prix a peut-être changé. Vérifiez le panier.','تعذر تسجيل الطلب. راجع المخزون والسعر في السلة.'));}
      }
     }
     Object.assign(ctx,{errors,old});
    }
   }else if(page==='order'){
    let code=query.lookup?'':(simulation?s.demoReceipt?.code:s.lastTracking)||'',lookupError='',oldId='',oldPhone='',tracked=null;
    if(f){
     code=txt(f,'tracking_code').toLowerCase();if(!simulation){oldId=txt(f,'order_id');oldPhone=txt(f,'phone');}
     if(simulation)tracked=demoOrder(s.demoReceipt,active,code);
     else if(!await rate(req,'order_lookup',10,600))lookupError=t('Trop de tentatives. Réessayez plus tard.','محاولات كثيرة. أعد المحاولة لاحقاً.');
     else if(/^[a-f0-9]{32}$/.test(code))tracked=await findOrder(code);
     else if(!code&&int(oldId)&&/^\+?\d{9,15}$/.test(oldPhone.replace(/[\s-]/g,'')))tracked=await findOrder('',int(oldId),oldPhone.replace(/[\s-]/g,''));
     if(!tracked&&!lookupError)lookupError=t('Commande introuvable. Vérifiez vos informations.','لم نعثر على الطلب. تحقق من معلوماتك.');
    }else if(/^[a-f0-9]{32}$/.test(code))tracked=simulation?demoOrder(s.demoReceipt,active,code):await findOrder(code);
    Object.assign(ctx,{order:tracked?.order||null,orderId:tracked?.order.id||0,itemRows:tracked?.itemRows||[],events:tracked?.events||[],lookupError,oldId,oldPhone,statusLabels:{new:t('En attente de confirmation','في انتظار التأكيد'),confirmed:simulation?t('Commande test confirmée','تم تأكيد الطلب التجريبي'):t('Confirmée','تم التأكيد'),delivered:t('Livrée','تم التوصيل'),cancelled:t('Annulée','ملغى')}});
   }
   return render(req,s,view[page](ctx));
 }catch(error){console.error('Storefront error:',error instanceof Error?error.message:'unknown');return render(req,s,'<!doctype html><html lang="fr"><meta charset="utf-8"><title>Riha Likom</title><body><h1>Riha Likom</h1><p>La boutique est temporairement indisponible. Vérifiez la configuration Supabase.</p></body></html>',503);}
}
