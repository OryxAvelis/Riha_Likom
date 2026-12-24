const fs=require('fs'),path=require('path'), Parser=require('php-parser');
const parser=new Parser({parser:{phpVersion:'8.2'}});
const src=process.argv[2]||'../../next-riha/Riha_Likom/app';
const out='src/views/generated.ts';
const funcs=[];
const esc=JSON.stringify;
const val=n=>{
 if(!n)return 'undefined';
 switch(n.kind){
 case 'string': return esc(n.value);
 case 'number':return n.value;
 case 'boolean':return String(n.value);
 case 'nullkeyword':return 'null';
 case 'variable':return '$'+n.name;
 case 'name':return n.name;
 case 'offsetlookup':return '('+val(n.what)+')?.['+val(n.offset)+']';
 case 'empty':return '!truth('+val(n.expression)+')';
 case 'call':return val(n.what)+'('+n.arguments.map(val).join(',')+')';
 case 'array':return n.items.some(x=>x.key)?'{'+n.items.map(x=>'['+val(x.key)+']:'+val(x.value)).join(',')+'}':'['+n.items.map(x=>val(x.value)).join(',')+']';
 case 'cast':return ({int:'int',float:'Number',string:'String',bool:'truth'})[n.type]+'('+val(n.expr)+')';
 case 'unary':return n.type==='!'?'!truth('+val(n.what)+')':'('+n.type+val(n.what)+')';
 case 'retif':return '(truth('+val(n.test)+')?'+val(n.trueExpr)+':'+val(n.falseExpr)+')';
 case 'bin':{
   const l=val(n.left),r=val(n.right);
   if(n.type==='.')return '(string('+l+')+string('+r+'))';
   if(n.type==='&&'||n.type==='||')return '(truth('+l+')'+n.type+'truth('+r+'))';
   return '('+l+n.type+r+')';
 }
 default:throw new Error('expression '+n.kind+' '+JSON.stringify(n).slice(0,200));
 }
};
let vars;
const stmt=n=>{
 switch(n.kind){
 case 'continue':return 'continue;\n';
 case 'inline':return 'out+='+esc(n.value)+';\n';
 case 'echo':return n.expressions.map(x=>'out+=string('+val(x)+');\n').join('');
 case 'block':return n.children.map(stmt).join('');
 case 'if':
   // Original PHP direct-include guard is not needed in route handlers.
   if(JSON.stringify(n.test).includes('"name":"defined"'))return '';
   return 'if(truth('+val(n.test)+')){\n'+stmt(n.body)+'}'+(n.alternate?'else{\n'+stmt(n.alternate)+'}':'')+'\n';
 case 'foreach':{
   const temp='__entry'+(++loop);
   return 'for(const '+temp+' of entries('+val(n.source)+')){'+(n.key?val(n.key)+'='+temp+'[0];':'')+val(n.value)+'='+temp+'[1];\n'+stmt(n.body)+'}\n';
 }
 case 'expressionstatement':{
   const x=n.expression;
   if(x.kind==='assign')return val(x.left)+'='+val(x.right)+';\n';
   if(x.kind==='include'){
     const file=x.target.right?.value;
     if(!file||!file.includes('/app/Views/'))throw new Error('include '+JSON.stringify(x));
     const f=file.split('/').at(-1).replace('.php','').replace(/-/g,'_');
     return 'out+='+f+'({...ctx,'+[...vars].map(v=>JSON.stringify(v)+':$'+v).join(',')+'});\n';
   }
   if(x.kind==='call'&&x.what.name==='admin_footer')return '';
   throw new Error('stmt expression '+JSON.stringify(x).slice(0,250));
 }
 default:throw new Error('stmt '+n.kind+' '+JSON.stringify(n).slice(0,200));
 }
};
let loop=0;
function collect(node,set){if(!node||typeof node!=='object')return;if(node.kind==='variable')set.add(node.name);for(const v of Object.values(node))collect(v,set)}
const helperNames='string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter';
function convert(name,nodes){
 vars=new Set();collect(nodes,vars);
 const body=nodes.map(stmt).join('');
 funcs.push('export function '+name+'(ctx: ViewContext): string {\n const {'+helperNames+'}=helpers(ctx);\n let out="";\n '+[...vars].map(v=>'let $'+v+'=ctx['+esc(v)+'];').join('\n')+'\n'+body+'return out;\n}\n');
}
for(const dir of ['layouts','components','storefront'])for(const file of fs.readdirSync(src+'/Views/'+dir)){
 const code=fs.readFileSync(src+'/Views/'+dir+'/'+file,'utf8');
 const parsed=parser.parseCode(code);
 convert(file.replace('.php','').replace(/-/g,'_'),parsed.children);
}
const info=parser.parseCode(fs.readFileSync(src+'/Controllers/Storefront/info.php','utf8')).children.find(x=>x.kind==='expressionstatement'&&x.expression.kind==='assign'&&x.expression.left.name==='content');
funcs.push('export const infoContent=(ctx:ViewContext)=>{ const {t,money,FREE_DELIVERY_THRESHOLD,string}=helpers(ctx); return '+val(info.expression.right)+'; };');
for(const file of ['index','dashboard','products','orders','settings']){
 let code=fs.readFileSync(src+'/Admin/'+file+'.php','utf8');
 const start=code.indexOf('admin_header(');
 const end=code.indexOf(';',start);
 code='<?php '+code.slice(end+1);
 code=code.replace(/\$itemsStmt->execute\(\[\$o\['id'\]\]\);\s*\$items = \$itemsStmt->fetchAll\(\);/,"$items = $itemsByOrder[$o['id']] ?? [];");
 const parsed=parser.parseCode(code);
 convert('admin_'+file,parsed.children);
}
fs.writeFileSync(out,'/* Generated from Riha Likom V5.1 view templates. Runtime is TypeScript; no PHP required. */\n// @ts-nocheck\nimport {helpers,type ViewContext} from "./helpers";\n'+funcs.join('\n'));
console.log('Converted '+funcs.length+' view functions');
