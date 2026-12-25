import {db,configured} from '../../../../server/db';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(_req:Request,{params}:{params:Promise<{name:string}>}){
 const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'};
 const {name}=await params;
 if(process.env.RIHA_PREVIEW_ONLY!=='1'||!configured()||!/^catalogue-preview-[0-9]{2}(?:-original|-angle)?\.webp$/.test(name))return new Response(null,{status:404,headers});
 try{
  const result=await db().storage.from('catalogue-preview-images').download(name);
  if(result.error||!result.data)return new Response(null,{status:404,headers});
  return new Response(result.data,{headers:{...headers,'Content-Type':'image/webp'}});
 }catch{return new Response(null,{status:503,headers});}
}
