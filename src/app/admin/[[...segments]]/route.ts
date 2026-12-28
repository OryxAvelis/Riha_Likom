import {adminRoute} from '../../../server/admin';
import {db,configured} from '../../../server/db';
import {createHash,randomBytes,timingSafeEqual} from 'node:crypto';
export const dynamic='force-dynamic';
export const runtime='nodejs';
const path='/admin/products.php?editor=1';
const cookieName='__Secure-riha_catalog_editor';
const origin='https://riha-likom-v6-preview.vercel.app';
const hash=(v:string)=>createHash('sha256').update(v).digest('hex');
function valid(token:string){
 const expected=process.env.RIHA_CATALOG_EDITOR_HASH||'';
 return /^[a-f0-9]{64}$/.test(expected)&&/^[a-f0-9]{64}$/.test(token)&&timingSafeEqual(Buffer.from(hash(token)),Buffer.from(expected));
}
function e(v:unknown){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));}
function reply(body:string,status=200,nonce=randomBytes(18).toString('base64')){
 return new Response('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Riha Likom — Éditeur catalogue</title><style>body{margin:0;background:#f5f4ef;color:#24342d;font:15px system-ui;padding:24px}main{max-width:1000px;margin:auto}h1{font-size:27px}article,section{background:white;border:1px solid #deded5;border-radius:14px;padding:16px;margin:12px 0}label{display:block;font-weight:600}input,textarea,button{box-sizing:border-box;font:inherit;padding:10px;border:1px solid #b8c2b9;border-radius:8px;width:100%;margin:5px 0 12px}button{background:#20583d;color:white;border:none;font-weight:700;cursor:pointer}a{color:#20583d}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:500px){body{padding:12px}.grid{grid-template-columns:1fr}}.hint{color:#637068}details>summary{cursor:pointer;font-weight:700;padding:8px}form{margin-top:14px}h2{font-size:17px}</style><main><h1>Riha Likom · Éditeur catalogue</h1><p class="hint">Accès privé : modifier les produits du catalogue, pas les commandes. Le site public reste en mode aperçu.</p>'+body+'</main></html>',{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','Referrer-Policy':'same-origin','X-Robots-Tag':'noindex, nofollow, noarchive','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-"+nonce+"'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"}});
}
function redirect(cookie?:string){const h=new Headers({'Location':path,'Cache-Control':'no-store','Referrer-Policy':'same-origin'});if(cookie!==undefined)h.append('Set-Cookie',cookieName+'='+cookie+'; Path=/admin/products.php; HttpOnly; Secure; SameSite=Strict; Max-Age='+(cookie?86400:0));return new Response(null,{status:303,headers:h});}
function scope(){return db().from('products');}
function rows(){return scope().select('id,name,description,price,stock,updated_at').eq('is_demo',true).eq('is_active',true).like('image','catalogue-preview-%').order('name').limit(500);}
async function editor(req:Request){
 if(process.env.RIHA_PREVIEW_ONLY!=='1'||!configured()||!process.env.RIHA_CATALOG_EDITOR_HASH)return reply('<p>Éditeur indisponible.</p>',503);
 const token=req.headers.get('cookie')?.split(';').map(s=>s.trim()).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1)||'';
 try{
  if(req.method==='POST'){
   if(req.headers.get('origin')!==origin)return reply('<p>Requête refusée.</p>',403);
   if(Number(req.headers.get('content-length')||0)>12000)return reply('<p>Requête trop grande.</p>',413);
   const f=await req.formData(),action=f.get('action');
   if(action==='unlock'){const raw=typeof f.get('key')==='string'?String(f.get('key')).trim():'';const prefix=origin+path+'#';const key=raw.startsWith(prefix)?raw.slice(prefix.length):raw;return valid(key)?redirect(key):reply('<p>Lien ou code invalide. <a href="'+path+'">Réessayer</a></p>',403);}
   if(!valid(token))return reply('<p>Accès refusé.</p>',403);
   if(action==='logout')return redirect('');
   if(action!=='save')return reply('<p>Action refusée.</p>',400);
   const id=String(f.get('id')||''),version=String(f.get('version')||'');
   const name=String(f.get('name')||'').trim(),description=String(f.get('description')||'').trim(),price=String(f.get('price')||''),stock=String(f.get('stock')||'');
   if(!/^[1-9]\d{0,14}$/.test(id)||!version||version.length>60||!name||name.length>200||description.length>600||!/^\d{1,8}(\.\d{1,2})?$/.test(price)||Number(price)<=0||!/^\d{1,9}$/.test(stock))return reply('<p>Informations invalides. <a href="'+path+'">Retour</a></p>',400);
   const {data,error}=await scope().update({name,description,price:Number(price),stock:Number(stock),updated_at:new Date().toISOString()}).eq('id',id).eq('updated_at',version).eq('is_demo',true).eq('is_active',true).like('image','catalogue-preview-%').select('id');
   if(error||data?.length!==1)return reply('<p>Impossible d’enregistrer : produit modifié ou indisponible. <a href="'+path+'">Recharger</a></p>',409);
   return redirect();
  }
  if(!valid(token)){
   const nonce=randomBytes(18).toString('base64');
   return reply('<section><h2>Ouvrez votre lien privé</h2><p>Pas de compte Supabase nécessaire.</p><form method="post" action="'+path+'" id="unlock"><input type="hidden" name="action" value="unlock"><label for="key">Lien privé complet ou code d’accès</label><input type="password" name="key" id="key" required maxlength="200" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Collez le lien ou le code"><button>Ouvrir le catalogue</button><p class="hint" id="notice">Si votre lien ne s’ouvre pas automatiquement, collez-le ici ou saisissez le code privé fourni par le propriétaire.</p></form></section><script nonce="'+nonce+'">const m=location.hash.match(/^#([a-f0-9]{64})$/);if(m){history.replaceState(null,"",location.pathname+location.search);document.getElementById("key").value=m[1];document.getElementById("unlock").requestSubmit()}</script>',200,nonce);
  }
  const {data,error}=await rows();if(error)throw Error('unavailable');
  return reply('<p><b>'+data.length+' produits</b> · Ouvrez un produit, modifiez les champs, puis enregistrez.</p><form method="post" action="'+path+'"><button name="action" value="logout">Fermer l’accès</button></form>'+data.map(p=>'<details><summary>'+e(p.name)+' · '+e(p.price)+' MAD · Stock '+e(p.stock)+'</summary><section><form method="post" action="'+path+'"><input type="hidden" name="action" value="save"><input type="hidden" name="id" value="'+e(p.id)+'"><input type="hidden" name="version" value="'+e(p.updated_at)+'"><label>Nom<input name="name" required maxlength="200" value="'+e(p.name)+'"></label><label>Description<textarea name="description" maxlength="600">'+e(p.description)+'</textarea></label><div class="grid"><label>Prix (MAD)<input name="price" type="number" required min="0.01" max="99999999.99" step="0.01" value="'+e(p.price)+'"></label><label>Stock<input name="stock" type="number" required min="0" max="999999999" step="1" value="'+e(p.stock)+'"></label></div><button>Enregistrer dans la base</button></form></section></details>').join(''));
 }catch{return reply('<p>Service temporairement indisponible.</p>',503);}
}
function route(req:Request){
 const u=new URL(req.url);
 return u.pathname==='/admin/products.php'&&u.searchParams.get('editor')==='1'?editor(req):adminRoute(req);
}
export const GET=route;
export const POST=route;
