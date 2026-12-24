import {createHmac,randomBytes,randomUUID,timingSafeEqual} from 'node:crypto';
export type State={previewLayout?: {version:number;home_order:number[]|null;shop_order:number[]|null};csrf:string;cart:Record<string,number>;lang:'fr'|'ar';lastTracking?:string;checkoutId?:string;flash?:{type:string;message:string}[]};
const demo=()=>process.env.RIHA_PREVIEW_ONLY==='1' || (process.env.RIHA_DEMO==='1' && process.env.VERCEL_ENV!=='production');
function key(){const secret=process.env.SESSION_SECRET;if(secret&&secret.length>=32)return secret;if(demo())return 'riha-local-preview-only-never-production';throw new Error('SESSION_SECRET missing or too short');}
const sig=(v:string)=>createHmac('sha256',key()).update(v).digest('base64url');
export const constantEqual=(a:string,b:string)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);};
export const cookie=(req:Request,name:string)=>req.headers.get('cookie')?.split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1)||'';
export function readState(req:Request):State{
 let fresh:State={csrf:randomBytes(24).toString('hex'),cart:{},lang:'fr',checkoutId:randomUUID()};
 try{const [payload,mac]=cookie(req,'riha_state').split('.');if(payload&&mac&&payload.length<6000&&constantEqual(sig(payload),mac)){
 const s=JSON.parse(Buffer.from(payload,'base64url').toString());
 if(s.exp>Date.now()&&typeof s.csrf==='string'&&/^[a-f0-9]{48}$/.test(s.csrf)){
 const cart=Object.fromEntries(Object.entries(s.cart||{}).filter(([k,v])=>/^[1-9]\d{0,14}$/.test(k)&&Number.isInteger(v)&&Number(v)>=1&&Number(v)<=99).slice(0,50)) as Record<string,number>;
 fresh={...fresh,...s,cart,lang:s.lang==='ar'?'ar':'fr'};
 }
 }}catch{}
 const lang=new URL(req.url).searchParams.get('lang');if(lang==='ar'||lang==='fr')fresh.lang=lang;return fresh;
}
export function setCookie(headers:Headers,name:string,value:string,maxAge:number,req:Request){
 const secure=new URL(req.url).protocol==='https:'||!!process.env.VERCEL;
 headers.append('Set-Cookie',name+'='+value+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+maxAge+(secure?'; Secure':''));
}
export function saveState(req:Request,h:Headers,s:State){
 const payload=Buffer.from(JSON.stringify({...s,exp:Date.now()+7*86400000})).toString('base64url');setCookie(h,'riha_state',payload+'.'+sig(payload),604800,req);
}
export function checkCsrf(req:Request,s:State,f:FormData){
 const origin=req.headers.get('origin');const u=new URL(req.url);
 const host=req.headers.get('host')||u.host;
 const actual=new URL(u.protocol+'//'+host).origin;
 const forwardHost=req.headers.get('x-forwarded-host'),forwardProto=req.headers.get('x-forwarded-proto');
 const proxy=process.env.VERCEL&&forwardHost&&forwardProto&&['https','http'].includes(forwardProto)?new URL(forwardProto+'://'+forwardHost).origin:null;
 return (!origin||origin===actual||origin===proxy)&&typeof f.get('csrf')==='string'&&constantEqual(String(f.get('csrf')),s.csrf);
}
export const hashRate=(req:Request,scope:string)=>createHmac('sha256',key()).update(scope+'|'+(req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-forwarded-for')?.split(',')[0]||'local')).digest('hex');
