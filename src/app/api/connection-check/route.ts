import {db,auth,configured} from '../../../server/db';
export const runtime='nodejs';
export const dynamic='force-dynamic';
// A minimal read-only check for the protected, noncommercial preview only.
// No credentials, database rows, account details or exception messages are returned.
export async function GET(){
 const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'};
 if(process.env.RIHA_PREVIEW_ONLY!=='1'||!configured())return new Response(null,{status:404,headers});
 try{
  const server=db();
  const [catalogue,settings,placement,anonymous]=await Promise.all([
   server.from('categories').select('id').limit(1),
   server.from('store_settings').select('id').eq('id',1).single(),
   server.from('storefront_layout').select('id').eq('id',1).single(),
   auth().from('orders').select('id').limit(0),
  ]);
  const ready=!catalogue.error&&Array.isArray(catalogue.data)&&catalogue.data.length===1&&!settings.error&&settings.data?.id===1&&!placement.error&&placement.data?.id===1&&anonymous.error?.code==='42501'&&Boolean(process.env.SESSION_SECRET&&process.env.SESSION_SECRET.length>=32);
  return Response.json({connection:ready?'ready':'unavailable',mode:'private-preview'},{status:ready?200:503,headers});
 }catch{return Response.json({connection:'unavailable',mode:'private-preview'},{status:503,headers});}
}
