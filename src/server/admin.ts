import {randomBytes,randomUUID} from 'node:crypto';
import * as view from '../views/generated';
import shell from '../views/admin-shell.json';
import {helpers,type ViewContext} from '../views/helpers';
import {auth,db,configured,demoMode,catalog,orderList,adminIdentity,rate,result} from './db';
import {readState,saveState,checkCsrf,setCookie,cookie,type State} from './session';
import {responseHeaders} from './storefront';
import {placementEditor} from '../views/placement-editor';
import {readLayout,parsePlacement,publishLayout,parsePreviewLayout,MAX_PREVIEW_SHOP,type Layout} from './placements';
const text=(f:FormData,k:string)=>typeof f.get(k)==='string'?String(f.get(k)).trim():'';
const idOf=(v:any)=>/^\d+$/.test(String(v))&&Number.isSafeInteger(Number(v))?Number(v):0;
const pages=['index','dashboard','products','orders','settings','logout','placements'] as const;
type Page=typeof pages[number];
const titles={index:'Connexion',dashboard:"Vue d’ensemble",products:'Produits',orders:'Commandes',settings:'Paramètres',logout:'Déconnexion',placements:'Éditeur de placement'};
function viewAdmin(page:Page,c:ViewContext,admin:any,count:number){
 const {e,csrf_field}=helpers(c);
 const authHeader=shell.header.replaceAll('RIHA_TITLE',e(titles[page])).replaceAll('RIHA_USERNAME',e(admin?.username)).replace('<div class="a-avatar">RI</div>','<div class="a-avatar">'+e(String(admin?.username||'AD').slice(0,2).toUpperCase())+'</div>').replace('123456',e(count)).replace(count===0?'<span class="a-nav-badge">0</span>':'__never__','').replace(count===0?'<span class="a-notif-dot"></span>':'__never__','').replace('class="a-nav-item active"','class="a-nav-item"').replace('class="a-nav-item" href="'+page+'.php"','class="a-nav-item active" href="'+page+'.php"').replace('<main class="a-main">','<main class="a-main'+(c.showForm?' has-action-bar':'')+'">');
 const placementNav='<a class="a-nav-item'+(page==='placements'?' active':'')+'" href="placements.php"><span style="font-size:17px" aria-hidden="true">☷</span> Placement visuel</a>';
 const top=admin?authHeader.replace('<span class="a-nav-section" style="margin-top:8px">Paramètres</span>',placementNav+'<span class="a-nav-section" style="margin-top:8px">Paramètres</span>'):shell.loginHeader;
 const flash=(c.flashMessages||[]).map(x=>'<div class="a-flash '+e(x.type)+'">'+e(x.message)+'</div>').join('');
 const main=page==='logout'?'<div class="a-card"><div class="a-card-body"><h1>Déconnexion</h1><form method="post">'+csrf_field()+'<button class="a-btn a-btn-primary">Se déconnecter</button></form></div></div>':view['admin_'+page as keyof typeof view](c as never);
 const placementLink=admin&&['products','dashboard'].includes(page)?'<div style="display:flex;justify-content:flex-end;margin-bottom:12px"><a class="a-btn a-btn-secondary" href="/admin/placements.php'+(c.editing?.id?'?product='+e(c.editing.id):'')+'">☷ Éditeur de placement visuel →</a></div>':'';
 let html=top+flash+placementLink+main+(admin?shell.footer:shell.loginFooter);
 if(page==='products'&&c.showForm&&process.env.RIHA_PREVIEW_ONLY!=='1')html=html.replace('<div class="a-action-bar">','<div class="a-action-bar"><button form="product-form" name="after_save" value="placement" type="submit" class="a-btn a-btn-secondary">Enregistrer et placer →</button>');
 // Auth uses an email credential behind the existing username field. Accept both.
 html=html.replace('Nom d\'utilisateur</label>','Nom d\'utilisateur ou e-mail</label>');
 html=html.replaceAll('src="../https://','src="https://').replaceAll('src="..//','src="/');
 if(page==='settings')html=html.replace('<div class="a-field">\n                    <label for="new_password">','<div class="a-field"><label for="current_password">Mot de passe actuel</label><input id="current_password" name="current_password" type="password" class="a-input" required autocomplete="current-password"></div><div class="a-field">\n                    <label for="new_password">');
 // Original source uses relative links; anchor actions require the /admin/ base even at /admin.
 return html.replace('</head>','<base href="/admin/"></head>');
}
async function placementsResponse(req:Request,ctx:ViewContext,s:State,h:Headers,identity:any,existingForm?:FormData){
 const preview=process.env.RIHA_PREVIEW_ONLY==='1';
 const reply=(html:string,status=200)=>{saveState(req,h,s);return new Response(html,{status,headers:h});};
 if(!preview&&!identity)return reply('Authentification requise.',403);
 try{
  const {products,categories}=await catalog(true);
  let layout:Layout=await readLayout(s,!preview);
  if(req.method==='POST'){
   const f=existingForm||await req.formData();
   if(!checkCsrf(req,s,f))return reply('Requête invalide.',403);
   try{
    const submitted=parsePlacement(f,products,preview?MAX_PREVIEW_SHOP:5000);
    if(preview){
     const current=parsePreviewLayout(s.previewLayout);
     if((current?.version||0)!==submitted.version)throw Error('Le brouillon a changé. Actualisez l’éditeur.');
     s.previewLayout={...submitted,version:submitted.version+1};
     s.flash=[{type:'ok',message:'Disposition publiée dans cet aperçu uniquement. Ouvrez la boutique pour voir les positions.'}];
    }else{
     await publishLayout(submitted,identity.user_id);
     s.flash=[{type:'ok',message:'Disposition publiée dans la boutique.'}];
    }
    h.set('Location','/admin/placements.php');saveState(req,h,s);return new Response(null,{status:303,headers:h});
   }catch(error){
    ctx.flashMessages=[{type:'err',message:error instanceof Error?error.message:'Impossible de publier.'}];
    layout=await readLayout(s,!preview);
   }
  }
  return reply(placementEditor(ctx,categories,products,layout,preview,idOf(new URL(req.url).searchParams.get('product'))));
 }catch(error){console.error('Placement editor error',error instanceof Error?error.message:'unknown');return reply('Éditeur indisponible. Vérifiez la migration Supabase. <a href="/admin/">Retour</a>',503);}
}
// Explicit noncommercial preview: separate from live authorization. No database calls or mutations.
async function previewAdmin(req:Request,page:Page,ctx:ViewContext,s:State,h:Headers){
 const u=new URL(req.url);
 const finish=(html:string,status=200)=>{saveState(req,h,s);return new Response(html,{status,headers:h});};
 if(req.method!=='GET')return finish('Aperçu uniquement : aucune modification enregistrée.',405);
 const sample=await catalog(true);
 const imported=sample.products.some(p=>String(p.image||'').startsWith('catalogue-preview-'));
 const products=sample.products.map((p,i)=>({...p,stock:imported?0:[8,3,12,0,6,14][i%6],is_demo:true}));
 const statusLabels={new:'Nouvelle',confirmed:'Confirmée',delivered:'Livrée',cancelled:'Annulée'};
 const statusClass={new:'a-badge-new',confirmed:'a-badge-confirmed',delivered:'a-badge-delivered',cancelled:'a-badge-cancelled'};
 const statuses=['new','confirmed','delivered','cancelled'] as const;
 const orders=imported?[]:statuses.map((status,i)=>({id:1004-i,customer_name:'Client démo '+String.fromCharCode(65+i),phone:'0600000000',city:['Casablanca','Rabat','Marrakech','Fès'][i],address:'Adresse fictive — démonstration',notes:'Aucune commande réelle',subtotal:products[i].price,delivery_fee:products[i].price>=500?0:30,total:products[i].price+(products[i].price>=500?0:30),status,created_at:'2026-12-'+(24-i)+' 12:30:00',inventory_managed:false}));
 const itemsByOrder=Object.fromEntries(orders.map((o,i)=>[o.id,[{product_name:products[i].name,quantity:1,unit_price:products[i].price}]]));
 const identity={username:'Administrateur démo',user_id:'preview-only'};
 ctx._SESSION={admin_username:identity.username};
 const count=orders.filter(o=>o.status==='new').length;
 if(page==='logout')page='dashboard';
 if(page==='index')page=u.searchParams.has('login')?'index':'dashboard';
 Object.assign(ctx,{statusLabels,statusClass,ordersNew:count,flashMessages:[]});
 if(page==='dashboard')Object.assign(ctx,{products:products.length,ordersTotal:orders.length,revenue:orders.filter(o=>['confirmed','delivered'].includes(o.status)).reduce((sum,o)=>sum+o.total,0),recentOrders:orders});
 if(page==='products'){
  const editId=idOf(u.searchParams.get('edit'));const editing=products.find(p=>p.id===editId)||null;
  const productSearch=(u.searchParams.get('q')||'').trim().slice(0,100);const showForm=u.searchParams.has('new')||Boolean(editing);
  Object.assign(ctx,{categories:sample.categories,products:products.filter(p=>(p.name+' '+p.cat_name).toLowerCase().includes(productSearch.toLowerCase())),productSearch,showForm,editing});
 }
 if(page==='orders'){const filter=Object.hasOwn(statusLabels,u.searchParams.get('status')||'')?u.searchParams.get('status'):'';Object.assign(ctx,{orders:orders.filter(o=>!filter||o.status===filter),itemsByOrder,filter});}
 let html=viewAdmin(page,ctx,page==='index'?null:identity,count);
 const notice='<div class="a-flash ok" role="status" style="margin-bottom:18px">APERÇU ADMINISTRATEUR · catalogue proposé, prix et stock à valider · aucune commande ni modification réelle</div>';
 if(page==='index')html=html.replace('<div class="a-login-box">','<div class="a-login-box">'+notice+'<a class="a-btn a-btn-primary" href="/admin/">Explorer la démonstration →</a>');
 else html=html.replace(/(<main class="a-main[^"]*">)/,'$1'+notice);
 html=html.replace('<div class="a-sidebar-status">Boutique en ligne active</div>','<div class="a-sidebar-status">Mode démonstration</div>');
 // GET navigation and live form previews work; a capture handler guards any POST button.
 const script='<script>document.querySelectorAll("input[type=password]").forEach(x=>{x.disabled=true;x.placeholder="Aperçu uniquement";});document.addEventListener("submit",function(e){const f=e.target;if(f&&String(f.method).toLowerCase()==="post"){e.preventDefault();e.stopImmediatePropagation();const box=document.createElement("div");box.className="a-flash ok";box.setAttribute("role","status");box.textContent="Aperçu uniquement : aucune modification réelle enregistrée.";const main=document.querySelector(".a-main,.a-login-box");if(main){main.prepend(box);box.scrollIntoView({behavior:"smooth",block:"nearest"});setTimeout(()=>box.remove(),4500);}}},true);</script>';
 html=html.replace('</body>',script+'</body>');
 return finish(html);
}
async function imageUpload(f:FormData){const file=f.get('image');if(!(file instanceof File)||!file.size)return null;if(file.size>3*1024*1024)throw Error('Image trop volumineuse.');const bytes=new Uint8Array(await file.arrayBuffer());let ext:string,mime:string; if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255){ext='jpg';mime='image/jpeg';}else if(bytes.slice(0,8).join(',')==='137,80,78,71,13,10,26,10'){ext='png';mime='image/png';}else if(Buffer.from(bytes.slice(0,4)).toString()==='RIFF'&&Buffer.from(bytes.slice(8,12)).toString()==='WEBP'){ext='webp';mime='image/webp';}else throw Error('Format non supporté.');const name=randomBytes(18).toString('hex')+'.'+ext;result(await db().storage.from('product-images').upload(name,bytes,{contentType:mime,upsert:false}));return name;}
export async function adminRoute(req:Request){
 const s=readState(req),h=responseHeaders(),u=new URL(req.url),slug=u.pathname.replace(/^\/admin\/?/,'').replace(/\.php$/,'').replace(/\/$/,'')||'index';
 const page=(pages as readonly string[]).includes(slug)?slug as Page:'index';
 h.set('X-Robots-Tag','noindex, nofollow, noarchive');
 const ctx:ViewContext={lang:'fr',csrf:s.csrf,cartState:s.cart,_GET:Object.fromEntries(u.searchParams),currentPage:page,flashMessages:s.flash||[]};s.flash=[];
 // The private demo contains synthetic data only and can never grant live admin access.
 if(process.env.RIHA_PREVIEW_ONLY==='1')return page==='placements'?placementsResponse(req,ctx,s,h,null):previewAdmin(req,page,ctx,s,h);
 const flash=(type:string,message:string)=>s.flash=[{type,message}];
 const go=(dest:Page,extra='')=>{h.set('Location','/admin/'+(dest==='index'?'':dest+'.php')+extra);saveState(req,h,s);return new Response(null,{status:303,headers:h});};
 const finish=(html:string,status=200)=>{saveState(req,h,s);return new Response(html,{status,headers:h});};
 const clear=()=>{setCookie(h,'riha_access','',0,req);setCookie(h,'riha_refresh','',0,req);};
 let identity:any=null;
 let access=cookie(req,'riha_access'),refresh=cookie(req,'riha_refresh');
 const storeTokens=(session:any)=>{access=session.access_token;refresh=session.refresh_token;setCookie(h,'riha_access',access,session.expires_in||3600,req);setCookie(h,'riha_refresh',refresh,7*86400,req);};
 try{
  if(configured()&&!demoMode()){
    identity=await adminIdentity(access);
    if(!identity&&refresh){const {data,error}=await auth().auth.refreshSession({refresh_token:refresh});if(!error&&data.session){identity=await adminIdentity(data.session.access_token);if(identity)storeTokens(data.session);else clear();}else clear();}
  }
  let f:FormData|undefined;if(req.method==='POST'){f=await req.formData();if(!checkCsrf(req,s,f))return finish('Requête invalide.',403);}
  if(page==='index'){
   if(identity)return go('dashboard');
   let error='';
   if(f){
    if(!configured()||demoMode())error='Configuration Supabase requise. Aucun compte de démonstration.';
    else if(!await rate(req,'admin_login',12,600))error='Trop de tentatives. Réessayez plus tard.';
    else{
     const username=text(f,'username'),password=String(f.get('password')||'');let email=username.includes('@')?username:'';
     if(!email&&username.length<=60){const row=result<any>(await db().from('admin_accounts').select('user_id').eq('username',username).maybeSingle());if(row){const lookup=await db().auth.admin.getUserById(row.user_id);email=lookup.data.user?.email||'';}}
     if(email&&password.length<=1024){
      const login=await auth().auth.signInWithPassword({email,password});if(login.data.session&&!login.error){const user=await adminIdentity(login.data.session.access_token);if(user){storeTokens(login.data.session);s.csrf=randomBytes(24).toString('hex');return go('dashboard');}}
     }
     error='Identifiant ou mot de passe incorrect.';
    }
   }
   return finish(viewAdmin('index',{...ctx,error},null,0));
  }
  if(!identity)return go('index');
  if(page==='placements')return placementsResponse(req,ctx,s,h,identity,f);
  ctx._SESSION={admin_username:identity.username};
  if(page==='logout'){if(!f)return finish(viewAdmin(page,ctx,identity,0));const c=auth();await c.auth.setSession({access_token:access,refresh_token:refresh});await c.auth.signOut({scope:'local'});clear();s.csrf=randomBytes(24).toString('hex');return go('index');}
  if(f){
   if(page==='products'){
    const id=idOf(f.get('id')),action=text(f,'action');let newImage:string|null=null;
    try{
     if(action==='delete'){result(await db().from('products').update({is_active:false,featured:false,updated_at:new Date().toISOString()}).eq('id',id));flash('ok','Produit archivé.');}
     else if(action==='save'){
      const name=text(f,'name'),description=text(f,'description'),category_id=idOf(f.get('category_id')),price=Number(text(f,'price')),stock=idOf(f.get('stock'));
      if(!name||name.length>200||description.length>600||!category_id||!Number.isFinite(price)||price<=0||price>99999999.99||!/^\d+$/.test(text(f,'stock'))||stock>2147483647)throw Error('Informations du produit invalides.');
      const existing=id?result<any>(await db().from('products').select('*').eq('id',id).single()):null;
      if(existing&&(String(existing.updated_at)!==text(f,'edit_version')||String(existing.stock)!==text(f,'original_stock')))throw Error('Le produit a changé. Rechargez le formulaire.');
      newImage=await imageUpload(f);const image=newImage||(f.has('remove_image')?null:existing?.image||null);
      const savedId=result<any>(await db().rpc('riha_save_product',{p_id:id||null,p_product:{name,description,category_id,price,stock,image,featured:f.has('is_active')&&text(f,'publish_status')==='published',is_active:f.has('is_active'),is_demo:f.has('is_demo'),expected_updated_at:existing?.updated_at||null,expected_stock:existing?.stock??null},p_admin:identity.user_id}));
      newImage=null;flash('ok','Produit enregistré.');if(text(f,'after_save')==='placement')return go('placements','?product='+encodeURIComponent(String(savedId)));
     }
    }catch(e){if(newImage)await db().storage.from('product-images').remove([newImage]);flash('err',e instanceof Error?e.message:'Impossible d’enregistrer.');}
    return go('products');
   }
   if(page==='orders'){
    try{const id=idOf(f.get('id')),status=text(f,'status');if(!id||!['new','confirmed','delivered','cancelled'].includes(status))throw Error('Statut invalide.');
     const old=result<any>(await db().from('orders').select('inventory_managed').eq('id',id).single());
     result(await db().rpc('riha_update_status',{p_id:id,p_status:status,p_admin:identity.user_id}));flash(!old.inventory_managed&&status==='cancelled'?'err':'ok',!old.inventory_managed&&status==='cancelled'?'Commande ancienne annulée. Vérifiez manuellement le stock.':'Statut de la commande mis à jour.');
    }catch{flash('err','Impossible de mettre à jour la commande.');}
    return go('orders');
   }
   if(page==='settings'){
    const username=text(f,'username'),password=String(f.get('new_password')||''),confirm=String(f.get('confirm_password')||''),current=String(f.get('current_password')||'');
    if(!username||username.length>60||password.length<8||password.length>1024||password!==confirm||!current||!identity.email)flash('err','Vérifiez votre identifiant et les mots de passe.');
    else try{if(!await rate(req,'change_password',6,600))throw Error('Trop de tentatives.');const verify=await auth().auth.signInWithPassword({email:identity.email,password:current});if(verify.error)throw Error('Mot de passe actuel incorrect.');const changed=await db().auth.admin.updateUserById(identity.user_id,{password});if(changed.error)throw Error('Impossible de changer le mot de passe.');result(await db().from('admin_accounts').update({username}).eq('user_id',identity.user_id));flash('ok','Informations administrateur mises à jour.');clear();return go('index');}catch(e){flash('err',e instanceof Error?e.message:'Erreur.');}
    return go('settings');
   }
  }
  const orders=await orderList(),ordersNew=orders.filter(o=>o.status==='new').length;
  const statusLabels={new:'Nouvelle',confirmed:'Confirmée',delivered:'Livrée',cancelled:'Annulée'},statusClass={new:'a-badge-new',confirmed:'a-badge-confirmed',delivered:'a-badge-delivered',cancelled:'a-badge-cancelled'};
  Object.assign(ctx,{ordersNew,statusLabels,statusClass});
  if(page==='dashboard'){const {products}=await catalog(true);Object.assign(ctx,{products:products.filter(p=>p.is_active).length,ordersTotal:orders.length,revenue:orders.filter(o=>['confirmed','delivered'].includes(o.status)).reduce((sum,o)=>sum+Number(o.total),0),recentOrders:orders.slice(0,8)});}
  if(page==='products'){const {products,categories}=await catalog(true),showForm=u.searchParams.has('new')||u.searchParams.has('edit'),editing=products.find(p=>p.id===idOf(u.searchParams.get('edit')))||null;if(u.searchParams.has('edit')&&!editing)return go('products');const productSearch=(u.searchParams.get('q')||'').trim().slice(0,100);Object.assign(ctx,{categories,products:products.filter(p=>!productSearch||(p.name+' '+p.cat_name).toLowerCase().includes(productSearch.toLowerCase())),showForm,editing,productSearch});}
  if(page==='orders'){const filter=Object.hasOwn(statusLabels,u.searchParams.get('status')||'')?u.searchParams.get('status'):'';const filtered=orders.filter(o=>!filter||o.status===filter);const itemsByOrder:Record<string,any[]>={};for(let i=0;i<filtered.length;i+=100){const ids=filtered.slice(i,i+100).map(o=>o.id);for(let start=0;;start+=500){const rows=result(await db().from('order_items').select('order_id,product_name,quantity,unit_price').in('order_id',ids).order('id').range(start,start+499));for(const row of rows)(itemsByOrder[row.order_id]||=[]).push(row);if(rows.length<500)break;}}Object.assign(ctx,{orders:filtered,itemsByOrder,filter});}
  return finish(viewAdmin(page,ctx,identity,ordersNew));
 }catch(error){console.error('Admin error:',error instanceof Error?error.message:'unknown');return finish('Service indisponible. Vérifiez la configuration Supabase.',503);}
}
