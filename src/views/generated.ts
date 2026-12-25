/* Generated from Riha Likom V5.1 view templates. Runtime is TypeScript; no PHP required. */
// @ts-nocheck
import {helpers,type ViewContext} from "./helpers";
const publicSocials = [
 {label:"TikTok", title:"@ri7alikom", href:"https://www.tiktok.com/@ri7alikom?lang=en", icon:"♪", fr:"Découvrez nos parfums en vidéo.", ar:"اكتشف عطورنا بالفيديو."},
 {label:"Facebook", title:"Riha Likom", href:"https://www.facebook.com/people/Riha-Likom/pfbid02krQxHKRbcmVi3VT4ugw2fEntJWRjsGb1ZAVNZrnmuDTd5ck1jSPXQPAabrA2Jmrdl/", icon:"f", fr:"Suivez nos nouveautés sur Facebook.", ar:"تابع جديدنا على فيسبوك."}
];
export function footer(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 
out+="</main>\n<footer class=\"site-footer\">\n <div class=\"container footer-main\">\n  <div class=\"footer-brand\"><a class=\"footer-logo\" href=\"";
out+=string(e(url("home")));
out+="\">RIHA <em>LIKOM</em></a><p>";
out+=string(t("Une collection de senteurs inspirées des traditions marocaines, pour les instants qui comptent.","مجموعة من الروائح المستوحاة من التقاليد المغربية للحظات التي تهمك."));
out+="</p><div style=\"display:flex;flex-wrap:wrap;gap:12px\">";
if(CONTACT_PHONE) out+='<a class="footer-contact-link" href="tel:'+e(preg_replace("/[^+0-9]/","",CONTACT_PHONE))+'">'+e(CONTACT_PHONE)+'</a>';
if(whatsapp_link().startsWith("https://wa.me/")) out+='<a class="footer-contact-link" href="'+e(whatsapp_link())+'" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>';
for(const social of publicSocials) out+='<a class="footer-contact-link" href="'+e(social.href)+'" target="_blank" rel="noopener noreferrer">'+e(social.label)+' ↗</a>';
out+="</div></div>\n  <div class=\"footer-col\"><h3>";
out+=string(t("Explorer","استكشف"));
out+="</h3><a href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Tous les parfums","جميع العطور"));
out+="</a><a href=\"";
out+=string(e(url("shop",{["cat"]:"oud"})));
out+="\">Oud</a><a href=\"";
out+=string(e(url("shop",{["cat"]:"amber"})));
out+="\">";
out+=string(t("Ambre","عنبر"));
out+="</a><a href=\"";
out+=string(e(url("shop",{["cat"]:"musk"})));
out+="\">";
out+=string(t("Musc","مسك"));
out+="</a><a href=\"";
out+=string(e(url("about")));
out+="\">";
out+=string(t("Notre histoire","قصتنا"));
out+="</a></div>\n  <div class=\"footer-col\"><h3>";
out+=string(t("Aide & services","المساعدة والخدمات"));
out+="</h3><a href=\"";
out+=string(e(url("order")));
out+="\">";
out+=string(t("Suivre ma commande","تتبع الطلب"));
out+="</a><a href=\"";
out+=string(e(url("info",{["topic"]:"shipping"})));
out+="\">";
out+=string(t("Livraison & expédition","التوصيل والشحن"));
out+="</a><a href=\"";
out+=string(e(url("info",{["topic"]:"returns"})));
out+="\">";
out+=string(t("Retours & échanges","الإرجاع والاستبدال"));
out+="</a><a href=\"";
out+=string(e(url("info",{["topic"]:"faq"})));
out+="\">FAQ</a><a href=\"";
out+=string(e(url("contact")));
out+="\">";
out+=string(t("Contact","اتصل بنا"));
out+="</a></div>\n  <div class=\"footer-col\"><h3>";
out+=string(t("Informations","معلومات"));
out+="</h3><a href=\"";
out+=string(e(url("info",{["topic"]:"privacy"})));
out+="\">";
out+=string(t("Confidentialité","الخصوصية"));
out+="</a><a href=\"";
out+=string(e(url("info",{["topic"]:"terms"})));
out+="\">";
out+=string(t("Conditions générales","الشروط العامة"));
out+="</a><div class=\"footer-payment\"><span>◇</span><div><strong>";
out+=string(t("Paiement à la livraison","الدفع عند الاستلام"));
out+="</strong><small>";
out+=string(t("Au Maroc","بالمغرب"));
out+="</small></div></div></div>\n </div>\n <div class=\"container footer-bottom\"><span>© ";
out+=string(date("Y"));
out+=" Riha Likom. ";
out+=string(t("Tous droits réservés.","جميع الحقوق محفوظة."));
out+="</span><span>";
out+=string(t("Conçu avec soin au Maroc","صنع بحب في المغرب"));
out+=" ✳</span></div>\n</footer>\n<a class=\"whatsapp-fab\" href=\"";
out+=string(e(whatsapp_link("Bonjour Riha Likom, j’ai une question.")));
out+="\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"";
out+=string(e(whatsapp_link().startsWith("https://wa.me/")?t("Nous écrire sur WhatsApp","راسلنا على واتساب"):t("Nous contacter","اتصل بنا")));
out+="\"><svg viewBox=\"0 0 24 24\" width=\"23\" height=\"23\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20.4 11.8A8.4 8.4 0 0 1 8 19.2L3 21l1.8-5a8.4 8.4 0 1 1 15.6-4.2Z\"/><path d=\"M8.7 8.8c.6 2.5 2.2 4.3 4.6 5.4.6.3 1.7-.6 1.9-1.1\"/></svg></a>\n<dialog class=\"favorites-dialog\" id=\"favorites-dialog\" aria-labelledby=\"favorites-title\">\n <div class=\"favorites-head\"><div><span class=\"eyebrow\">";
out+=string(t("Votre collection personnelle","مجموعتك الشخصية"));
out+="</span><h2 id=\"favorites-title\">";
out+=string(t("Mes favoris","المفضلة"));
out+="</h2></div><button type=\"button\" data-favorite-close class=\"icon-button\" aria-label=\"";
out+=string(e(t("Fermer","إغلاق")));
out+="\">×</button></div>\n <p class=\"favorites-description\">";
out+=string(t("Retrouvez vos parfums préférés sur cet appareil.","اعثر على عطورك المفضلة على هذا الجهاز."));
out+="</p>\n <div data-favorite-list class=\"favorites-list\"></div>\n <a class=\"btn btn-primary block\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Explorer la boutique","تصفح المتجر"));
out+=" ↗</a>\n</dialog>\n<div class=\"sr-only\" data-favorite-announcement aria-live=\"polite\"></div>\n<script src=\"assets/js/main.js?v=5.1\" defer></script>\n<script src=\"assets/js/favorites.js?v=5.1\" defer></script>\n</body></html>\n";
return out;
}

export function header(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $cartCount=ctx["cartCount"];
let $currentPage=ctx["currentPage"];
let $_GET=ctx["_GET"];
let $isAr=ctx["isAr"];
let $htmlLang=ctx["htmlLang"];
let $switchToAr=ctx["switchToAr"];
let $switchToFr=ctx["switchToFr"];
let $pageTitle=ctx["pageTitle"];
let $flash=ctx["flash"];
$cartCount=array_sum(cart());
$currentPage=(truth(is_string((($_GET)?.["page"]??null)))?($_GET)?.["page"]:"home");
$isAr=is_ar();
$htmlLang=(truth($isAr)?"ar":"fr");
$switchToAr=(string("index.php?")+string(http_build_query(array_merge(array_diff_key($_GET,{["lang"]:""}),{["lang"]:"ar"}))));
$switchToFr=(string("index.php?")+string(http_build_query(array_merge(array_diff_key($_GET,{["lang"]:""}),{["lang"]:"fr"}))));
out+="<!DOCTYPE html>\n<html lang=\"";
out+=string($htmlLang);
out+="\"";
out+=string((truth($isAr)?" dir=\"rtl\"":""));
out+=">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"theme-color\" content=\"#183b34\">\n<meta name=\"description\" content=\"";
out+=string(e(SITE_TAGLINE));
out+=" — découvrez notre collection de parfums, oud, ambre et musc au Maroc.\">\n<title>";
out+=string(e(($pageTitle??SITE_NAME)));
out+=" | ";
out+=string(e(SITE_NAME));
out+="</title>\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n<link rel=\"stylesheet\" href=\"assets/css/style.css?v=6.6\">\n</head>\n<body class=\"page-";
out+=string(e($currentPage));
out+="\">\n<a class=\"skip-link\" href=\"#main-content\">";
out+=string(t("Aller au contenu","الانتقال إلى المحتوى"));
out+="</a>\n<div class=\"topbar\"><span>";
out+=string(t("Une touche de Maroc dans chaque fragrance","لمسة مغربية في كل عطر"));
out+="</span><span class=\"topbar-divider\" aria-hidden=\"true\">✦</span><span>";
out+=string((string(t("Livraison offerte dès ","توصيل مجاني ابتداءً من "))+string(money(FREE_DELIVERY_THRESHOLD))));
out+="</span></div>\n<header class=\"site-header\" id=\"site-header\">\n  <div class=\"header-inner container-wide\">\n    <button class=\"mobile-menu-btn icon-button\" type=\"button\" aria-label=\"";
out+=string(e(t("Ouvrir le menu","فتح القائمة")));
out+="\" aria-expanded=\"false\" aria-controls=\"main-navigation\" data-menu-toggle>\n      <svg viewBox=\"0 0 24 24\" width=\"23\" height=\"23\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></svg>\n    </button>\n    <a class=\"brand\" href=\"";
out+=string(e(url("home")));
out+="\" aria-label=\"Riha Likom — ";
out+=string(e(t("Accueil","الرئيسية")));
out+="\">\n      <span class=\"brand-icon brand-owner-logo\" aria-hidden=\"true\"><img src=\"/assets/img/riha-likom-logo.png\" width=\"66\" height=\"66\" alt=\"\"></span>\n      <span class=\"brand-lockup\"><strong>RIHA <em>LIKOM</em></strong></span>\n    </a>\n    <nav class=\"site-nav\" id=\"main-navigation\" aria-label=\"";
out+=string(e(t("Navigation principale","القائمة الرئيسية")));
out+="\">\n      <a ";
out+=string((truth(($currentPage==="home"))?"aria-current=\"page\"":""));
out+=" href=\"";
out+=string(e(url("home")));
out+="\">";
out+=string(t("Accueil","الرئيسية"));
out+="</a>\n      <a ";
out+=string((truth(in_array($currentPage,["shop","product"],true))?"aria-current=\"page\"":""));
out+=" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("La boutique","المتجر"));
out+="</a>\n      <a ";
out+=string((truth(($currentPage==="about"))?"aria-current=\"page\"":""));
out+=" href=\"";
out+=string(e(url("about")));
out+="\">";
out+=string(t("Notre histoire","قصتنا"));
out+="</a>\n      <a ";
out+=string((truth(($currentPage==="contact"))?"aria-current=\"page\"":""));
out+=" href=\"";
out+=string(e(url("contact")));
out+="\">";
out+=string(t("Contact","اتصل بنا"));
out+="</a>\n      <a class=\"mobile-nav-extra\" href=\"";
out+=string(e(url("order")));
out+="\">";
out+=string(t("Suivre ma commande","تتبع طلبي"));
out+="</a>\n    </nav>\n    <div class=\"header-actions\">\n      <button type=\"button\" class=\"icon-button favorite-toggle\" data-favorite-open aria-label=\"";
out+=string(e(t("Mes favoris","المفضلة")));
out+="\" aria-haspopup=\"dialog\" aria-controls=\"favorites-dialog\" hidden>\n       <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M20.8 4.8c-2.1-2.1-5.6-2.1-7.7 0L12 5.9l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7L12 21l8.8-8.5a5.4 5.4 0 0 0 0-7.7Z\"/></svg><span data-favorite-count class=\"cart-count\" hidden>0</span>\n      </button>\n      <button class=\"icon-button search-toggle\" type=\"button\" aria-label=\"";
out+=string(e(t("Rechercher un parfum","البحث عن عطر")));
out+="\" aria-controls=\"header-search\" aria-expanded=\"false\" data-search-toggle>\n        <svg viewBox=\"0 0 24 24\" width=\"21\" height=\"21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\"><circle cx=\"10.8\" cy=\"10.8\" r=\"7.2\"/><path d=\"m16.2 16.2 5 5\"/></svg>\n      </button>\n      <a class=\"icon-button cart-icon\" href=\"";
out+=string(e(url("cart")));
out+="\" aria-label=\"";
out+=string(e(t("Panier","السلة")));
out+=" (";
out+=string(int($cartCount));
out+=")\">\n        <svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 8h15l-1.2 12h-12zM9 9V6a3 3 0 0 1 6 0v3\"/></svg>\n        ";
if(truth($cartCount)){
out+="<span class=\"cart-count\">";
out+=string(int($cartCount));
out+="</span>";
}
out+="      </a>\n      <div class=\"lang-switch\" aria-label=\"Langue\"><a href=\"";
out+=string(e($switchToFr));
out+="\" ";
out+=string((truth(!truth($isAr))?"aria-current=\"true\"":""));
out+=">FR</a><span>/</span><a href=\"";
out+=string(e($switchToAr));
out+="\" ";
out+=string((truth($isAr)?"aria-current=\"true\"":""));
out+=">AR</a></div>\n    </div>\n  </div>\n  <form id=\"header-search\" class=\"header-search\" method=\"get\" action=\"index.php\" hidden role=\"search\">\n    <input type=\"hidden\" name=\"page\" value=\"shop\">\n    <label class=\"sr-only\" for=\"global-search\">";
out+=string(t("Rechercher","بحث"));
out+="</label>\n    <input id=\"global-search\" name=\"q\" type=\"search\" placeholder=\"";
out+=string(e(t("Quel parfum recherchez-vous ?","عن أي عطر تبحث؟")));
out+="\" autocomplete=\"off\">\n    <button class=\"btn btn-primary\" type=\"submit\">";
out+=string(t("Rechercher","بحث"));
out+="</button>\n  </form>\n</header>\n<main id=\"main-content\">\n";
for(const __entry1 of entries(flash_take())){$flash=__entry1[1];
out+="  <div class=\"container flash-container\"><div class=\"flash ";
out+=string(e(($flash)?.["type"]));
out+="\" role=\"status\">";
out+=string(e(($flash)?.["message"]));
out+="</div></div>\n";
}
return out;
}

export function favorite_button(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $p=ctx["p"];
out+="<button type=\"button\" class=\"favorite-button\" data-favorite-id=\"";
out+=string(int(($p)?.["id"]));
out+="\"\n data-favorite-name=\"";
out+=string(e(($p)?.["name"]));
out+="\" data-favorite-image=\"";
out+=string(e(product_image((($p)?.["image"]??null))));
out+="\"\n data-favorite-url=\"";
out+=string(e(url("product",{["id"]:($p)?.["id"]})));
out+="\" data-favorite-category=\"";
out+=string(e((($p)?.["cat_name"]??"")));
out+="\"\n aria-pressed=\"false\" aria-label=\"";
out+=string(e(t("Ajouter aux favoris","إضافة إلى المفضلة")));
out+="\" hidden>\n <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"21\" height=\"21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M20.8 4.8c-2.1-2.1-5.6-2.1-7.7 0L12 5.9l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7L12 21l8.8-8.5a5.4 5.4 0 0 0 0-7.7Z\"/></svg>\n</button>\n";
return out;
}

export function product_card(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $image=ctx["image"];
let $p=ctx["p"];
let $isDemo=ctx["isDemo"];
let $currentPage=ctx["currentPage"];
let $field=ctx["field"];
let $_GET=ctx["_GET"];
$image=product_image((($p)?.["image"]??null));
$isDemo=is_demo_product($p);
out+="<article class=\"product-card\">\n  <a class=\"product-card-img\" href=\"";
out+=string(e(url("product",{["id"]:($p)?.["id"]})));
out+="\" aria-label=\"";
out+=string(e(($p)?.["name"]));
out+="\">\n    <img src=\"";
out+=string(e($image));
out+="\" alt=\"";
out+=string(e(($p)?.["name"]));
out+="\" loading=\"lazy\">\n    ";
if(truth($isDemo)){
out+="<span class=\"product-tag\">";
out+=string(t("Aperçu","عرض توضيحي"));
out+="</span>";
}else{
if(truth((int(($p)?.["stock"])<1))){
out+="<span class=\"product-tag out\">";
out+=string(t("Épuisé","نفد المخزون"));
out+="</span>";
}
}
out+="    <span class=\"product-card-reveal\" aria-hidden=\"true\">";
out+=string(t("Voir le parfum","اكتشف العطر"));
out+=" <span>↗</span></span>\n  </a>\n  ";
out+=favorite_button({...ctx,"image":$image,"p":$p,"isDemo":$isDemo,"currentPage":$currentPage,"field":$field,"_GET":$_GET});
out+="  <div class=\"product-card-body\">\n    <div class=\"product-card-cat\">";
out+=string(e(($p)?.["cat_name"]));
out+="</div>\n    <a class=\"product-card-name\" href=\"";
out+=string(e(url("product",{["id"]:($p)?.["id"]})));
out+="\">";
out+=string(e(($p)?.["name"]));
out+="</a>\n    <div class=\"product-card-footer\"><span class=\"price-current\">";
out+=string(money(($p)?.["price"]));
out+="</span><a href=\"";
out+=string(e(url("product",{["id"]:($p)?.["id"]})));
out+="\" class=\"product-card-arrow\" aria-label=\"";
out+=string(e((string((string(t("Découvrir","اكتشف"))+string(" ")))+string(($p)?.["name"]))));
out+="\">↗</a></div>\n    ";
if(truth((truth(!truth($isDemo))&&truth((int(($p)?.["stock"])>0))))){
out+="      <form class=\"quick-add\" method=\"post\" action=\"";
out+=string(e(url("cart")));
out+="\">";
out+=string(csrf_field());
out+="<input type=\"hidden\" name=\"action\" value=\"add\"><input type=\"hidden\" name=\"product_id\" value=\"";
out+=string(int(($p)?.["id"]));
out+="\"><input type=\"hidden\" name=\"qty\" value=\"1\"><input type=\"hidden\" name=\"return_page\" value=\"";
out+=string(e((truth(in_array($currentPage,["home","shop"],true))?$currentPage:"product")));
out+="\">";
if(truth(($currentPage==="shop"))){
for(const __entry2 of entries(["cat","q","sort","available","pg"])){$field=__entry2[1];
if(truth(is_string((($_GET)?.[$field]??null)))){
out+="<input type=\"hidden\" name=\"return_";
out+=string($field);
out+="\" value=\"";
out+=string(e(($_GET)?.[$field]));
out+="\">";
}
}
}
out+="<button class=\"btn btn-primary btn-sm block\" type=\"submit\">";
out+=string(t("Ajouter au panier","أضف إلى السلة"));
out+=" <span aria-hidden=\"true\">＋</span></button></form>\n    ";
}else{
out+="<a class=\"btn btn-secondary btn-sm block quick-add\" href=\"";
out+=string(e(url("product",{["id"]:($p)?.["id"]})));
out+="\">";
out+=string(t("Découvrir","اكتشف"));
out+=" ↗</a>";
}
out+="  </div>\n</article>\n";
return out;
}

export function about(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 
out+=header({...ctx,});
out+="<section class=\"page-banner about-banner\"><div class=\"container\"><span class=\"eyebrow\">";
out+=string(t("Bienvenue chez Riha Likom","مرحباً بكم في ريحة ليكم"));
out+="</span><h1>";
out+=string(t("Le parfum a une","للعطر"));
out+=" <em>";
out+=string(t("âme.","روح."));
out+="</em></h1><p>";
out+=string(t("Une boutique marocaine née de l’amour des belles fragrances et des souvenirs qu’elles éveillent.","متجر مغربي يجمع بين حب العطور الجميلة والذكريات التي توقظها."));
out+="</p></div></section>\n<section class=\"section\"><div class=\"container about-story-grid\"><div class=\"about-photo\"><img src=\"assets/img/hero-bottle.jpg\" alt=\"";
out+=string(e(t("Flacons et ambiance parfumée","زجاجات وأجواء العطور")));
out+="\" loading=\"lazy\"><span>";
out+=string(t("RIHA LIKOM · PARFUMS MAROCAINS","ريحة ليكم · عطور مغربية"));
out+="</span></div><div class=\"about-story-copy\"><span class=\"eyebrow\">";
out+=string(t("L’histoire derrière le nom","الحكاية وراء الاسم"));
out+="</span><h2>";
out+=string(t("Des senteurs qui","روائح"));
out+=" <em>";
out+=string(t("nous rassemblent.","تجمعنا."));
out+="</em></h2><p>";
out+=string(t("Riha Likom est une boutique marocaine dédiée aux parfums et aux senteurs qui font partie de notre quotidien : oud, ambre, musc, encens et notes florales.","ريحة ليكم متجر مغربي مخصص للعطور والروائح التي تميز حياتنا اليومية: العود والعنبر والمسك والبخور والزهور."));
out+="</p><p>";
out+=string(t("Nous souhaitons rendre la découverte de ces univers simple et agréable, avec une collection à explorer à votre rythme et une commande facile depuis chez vous.","نريد أن نجعل اكتشاف هذه الروائح تجربة بسيطة وممتعة، مع مجموعة يمكنك تصفحها بكل راحة وطلبها من منزلك."));
out+="</p><a href=\"";
out+=string(e(url("shop")));
out+="\" class=\"btn btn-primary\">";
out+=string(t("Découvrir nos parfums","اكتشف عطورنا"));
out+=" ↗</a></div></div></section>\n<section class=\"section values-section\"><div class=\"container\"><div class=\"section-heading centered\"><span class=\"eyebrow\">";
out+=string(t("Ce qui nous tient à cœur","ما نهتم به"));
out+="</span><h2>";
out+=string(t("Le plaisir des","متعة"));
out+=" <em>";
out+=string(t("petits détails.","التفاصيل."));
out+="</em></h2></div><div class=\"assurance-grid\"><div><span class=\"assurance-icon\">01</span><h3>";
out+=string(t("Le goût des fragrances","حب العطور"));
out+="</h3><p>";
out+=string(t("Des familles olfactives variées, pour les amateurs d’oud comme pour les amoureux des fleurs.","عائلات عطرية متنوعة لمحبي العود والزهور وكل الروائح الجميلة."));
out+="</p></div><div><span class=\"assurance-icon\">02</span><h3>";
out+=string(t("La simplicité","البساطة"));
out+="</h3><p>";
out+=string(t("Une boutique facile à parcourir, des informations claires et une commande sans complications.","متجر سهل التصفح مع معلومات واضحة وطلب دون تعقيد."));
out+="</p></div><div><span class=\"assurance-icon\">03</span><h3>";
out+=string(t("La proximité","القرب منكم"));
out+="</h3><p>";
out+=string(t("Un contact direct pour toute question, avec livraison au Maroc et paiement à la réception.","تواصل مباشر للإجابة عن أسئلتكم، مع التوصيل بالمغرب والدفع عند الاستلام."));
out+="</p></div></div></div></section>\n<section class=\"bottom-cta\"><div class=\"container bottom-cta-inner\"><div><span class=\"eyebrow light\">";
out+=string(t("La suite de notre histoire","تواصل حكايتنا"));
out+="</span><h2>";
out+=string(t("À vous de trouver","حان الوقت لاكتشاف"));
out+=" <em>";
out+=string(t("votre parfum.","عطرك."));
out+="</em></h2></div><a class=\"btn btn-light\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Visiter la boutique","زيارة المتجر"));
out+=" ↗</a></div></section>\n";
out+=footer({...ctx,});
return out;
}

export function cart(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $rows=ctx["rows"];
let $itemCount=ctx["itemCount"];
let $shippingFee=ctx["shippingFee"];
let $subtotal=ctx["subtotal"];
let $shippingProgress=ctx["shippingProgress"];
let $row=ctx["row"];
let $image=ctx["image"];
out+=header({...ctx,"rows":$rows,"itemCount":$itemCount,"shippingFee":$shippingFee,"subtotal":$subtotal,"shippingProgress":$shippingProgress,"row":$row,"image":$image});
out+="\n<section class=\"section cart-section\">\n<div class=\"container cart-container\">\n\n    <nav class=\"checkout-steps cart-steps\" aria-label=\"";
out+=string(e(t("Étapes de commande","مراحل الطلب")));
out+="\"><strong aria-current=\"step\">01 · ";
out+=string(t("Panier","السلة"));
out+="</strong><span></span><span>02 · ";
out+=string(t("Coordonnées","المعلومات"));
out+="</span><span></span><span>03 · ";
out+=string(t("Confirmation","التأكيد"));
out+="</span></nav>\n    <!-- Page title -->\n    <div class=\"section-title cart-page-title\" style=\"margin-bottom:32px\">\n        <span class=\"cart-kicker\">";
out+=string(t("Votre sélection","اختياراتك"));
out+="</span>\n        <h1>";
out+=string(t("Mon panier","سلة المشتريات"));
out+="</h1>\n        ";
if(truth($rows)){
out+="            <p class=\"cart-item-count\">";
out+=string(sprintf(t("%d article(s) sélectionné(s)","عدد المنتجات: %d"),int($itemCount)));
out+="</p>\n        ";
}
out+="        <div class=\"divider\"><span>✦</span></div>\n    </div>\n\n    ";
if(truth(!truth($rows))){
out+="        <div style=\"text-align:center;padding:60px 0\">\n            <svg width=\"56\" height=\"56\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"var(--sand-mid)\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"margin:0 auto 20px\"><path d=\"M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z\"/><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><path d=\"M16 10a4 4 0 01-8 0\"/></svg>\n            <p style=\"color:var(--muted);font-size:1.05rem;margin-bottom:24px\">";
out+=string(t("Votre panier est vide.","سلتك فارغة."));
out+="</p>\n            <a class=\"btn btn-gold\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Découvrir notre boutique →","تصفح المتجر →"));
out+="</a>\n        </div>\n\n    ";
}else{
out+="\n    <div class=\"cart-shipping-banner";
out+=string((truth(($shippingFee===0.0))?" unlocked":""));
out+="\">\n        <div class=\"cart-shipping-copy\">\n            <span class=\"cart-shipping-icon\" aria-hidden=\"true\">";
out+=string((truth(($shippingFee===0.0))?"✓":"✦"));
out+="</span>\n            <div>\n                ";
if(truth(($shippingFee===0.0))){
out+="                    <strong>";
out+=string(t("Livraison offerte débloquée !","تم تفعيل التوصيل المجاني!"));
out+="</strong>\n                    <span>";
out+=string(t("Votre commande bénéficie de la livraison gratuite.","طلبك يستفيد من التوصيل المجاني."));
out+="</span>\n                ";
}else{
out+="                    <strong>";
out+=string((string((string(t("Encore ","أضف "))+string(money(max(0,(FREE_DELIVERY_THRESHOLD-$subtotal))))))+string(t(" pour la livraison offerte"," للحصول على التوصيل المجاني"))));
out+="</strong>\n                    <span>";
out+=string(t("Plus que quelques notes pour profiter de la livraison gratuite.","بقي القليل للاستفادة من التوصيل المجاني."));
out+="</span>\n                ";
}
out+="            </div>\n        </div>\n        <div class=\"cart-shipping-track\" role=\"progressbar\"\n             aria-label=\"";
out+=string(e(t("Progression vers la livraison gratuite","التقدم نحو التوصيل المجاني")));
out+="\"\n             aria-valuemin=\"0\" aria-valuemax=\"";
out+=string(int(FREE_DELIVERY_THRESHOLD));
out+="\"\n             aria-valuenow=\"";
out+=string(int(min($subtotal,FREE_DELIVERY_THRESHOLD)));
out+="\">\n            <span style=\"width:";
out+=string(number_format($shippingProgress,2,".",""));
out+="%\"></span>\n        </div>\n        <div class=\"cart-shipping-markers\">\n            <span>";
out+=string(money($subtotal));
out+="</span>\n            <span>";
out+=string(money(FREE_DELIVERY_THRESHOLD));
out+="</span>\n        </div>\n    </div>\n\n    <div class=\"cart-wrap\">\n\n        <!-- ── Left: items ── -->\n        <div>\n\n            <!-- Cart table -->\n            <div class=\"cart-items-panel\">\n                <form method=\"post\" id=\"cart-form\">\n                    ";
out+=string(csrf_field());
out+="                    <input type=\"hidden\" name=\"action\" value=\"update\">\n\n                    <!-- Table header -->\n                    <div class=\"cart-items-head\">\n                        <span style=\"font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)\">";
out+=string(t("Produit","المنتج"));
out+="</span>\n                        <span style=\"font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)\">";
out+=string(t("Prix","السعر"));
out+="</span>\n                        <span style=\"font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)\">";
out+=string(t("Qté","الكمية"));
out+="</span>\n                        <span style=\"font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)\">";
out+=string(t("Sous-total","المجموع"));
out+="</span>\n                        <span></span>\n                    </div>\n\n                    ";
for(const __entry3 of entries($rows)){$row=__entry3[1];
out+="                    ";
$image=product_image(($row)?.["image"]);
out+="                    <div class=\"cart-item-row\">\n\n                        <!-- Product name + image -->\n                        <div class=\"cart-item-product\">\n                            ";
if(truth(($image!==""))){
out+="                                <div style=\"width:60px;height:72px;border-radius:10px;overflow:hidden;background:var(--sand);flex-shrink:0;border:1px solid var(--sand-mid)\">\n                                    <img src=\"";
out+=string(e($image));
out+="\" alt=\"";
out+=string(e(($row)?.["name"]));
out+="\"\n                                         style=\"width:100%;height:100%;object-fit:contain;padding:4px\">\n                                </div>\n                            ";
}
out+="                            <div class=\"cart-item-copy\">\n                                <a href=\"";
out+=string(e(url("product",{["id"]:($row)?.["id"]})));
out+="\"\n                                   class=\"cart-item-name\">\n                                    ";
out+=string(e(($row)?.["name"]));
out+="                                </a>\n                                <span class=\"cart-item-type\">";
out+=string((truth((($row)?.["stock"]>=($row)?.["qty"]))?t("Disponible","متوفر"):t("Stock limité – ajustez la quantité","مخزون محدود — عدّل الكمية")));
out+="</span>\n                            </div>\n                        </div>\n\n                        <!-- Price -->\n                        <div class=\"cart-item-unit-price\">";
out+=string(money(($row)?.["price"]));
out+="</div>\n\n                        <!-- Qty -->\n                        <div class=\"cart-item-quantity\">\n                            <input class=\"qty\" type=\"number\"\n                                   name=\"qty[";
out+=string(int(($row)?.["id"]));
out+="]\"\n                                   value=\"";
out+=string(int(($row)?.["qty"]));
out+="\"\n                                   min=\"0\" max=\"";
out+=string(min(99,max(($row)?.["qty"],($row)?.["stock"])));
out+="\" inputmode=\"numeric\"\n                                   aria-label=\"";
out+=string(e((string(t("Quantité pour ","الكمية لـ "))+string(($row)?.["name"]))));
out+="\">\n                        </div>\n\n                        <!-- Subtotal -->\n                        <div class=\"cart-item-subtotal\">";
out+=string(money(($row)?.["subtotal"]));
out+="</div>\n\n                        <!-- Remove button -->\n                        <div class=\"cart-item-remove\">\n                            <button type=\"submit\" form=\"remove-";
out+=string(int(($row)?.["id"]));
out+="\"\n                                    title=\"";
out+=string(e(t("Retirer","حذف")));
out+="\" aria-label=\"";
out+=string(e((string(t("Retirer ","حذف "))+string(($row)?.["name"]))));
out+="\">\n                                <svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"3 6 5 6 21 6\"/><path d=\"M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6\"/><path d=\"M10 11v6M14 11v6\"/><path d=\"M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2\"/></svg>\n                            </button>\n                        </div>\n\n                    </div>\n                    ";
}
out+="\n                    <!-- Action buttons -->\n                    <div class=\"cart-item-actions\">\n                        <button class=\"btn btn-gold\" type=\"submit\">\n                            ";
out+=string(t("Mettre à jour","تحديث"));
out+="                        </button>\n                        <a class=\"btn btn-outline-dark\" href=\"";
out+=string(e(url("shop")));
out+="\">\n                            ";
out+=string(t("Continuer les achats","مواصلة التسوق"));
out+="                        </a>\n                        <button type=\"submit\" form=\"clear-form\" class=\"cart-clear-button\">\n                            ";
out+=string(t("Vider le panier","إفراغ السلة"));
out+="                        </button>\n                    </div>\n\n                </form>\n                <form id=\"clear-form\" method=\"post\" data-confirm=\"";
out+=string(t("Vider tout le panier ?","إفراغ السلة؟"));
out+="\" hidden>\n                    ";
out+=string(csrf_field());
out+="                    <input type=\"hidden\" name=\"action\" value=\"clear\">\n                </form>\n            </div>\n\n            <!-- Hidden remove forms -->\n            ";
for(const __entry4 of entries($rows)){$row=__entry4[1];
out+="                <form id=\"remove-";
out+=string(int(($row)?.["id"]));
out+="\" method=\"post\" style=\"display:none\">\n                    ";
out+=string(csrf_field());
out+="                    <input type=\"hidden\" name=\"action\" value=\"remove\">\n                    <input type=\"hidden\" name=\"product_id\" value=\"";
out+=string(int(($row)?.["id"]));
out+="\">\n                </form>\n            ";
}
out+="\n        </div><!-- /left -->\n\n        <!-- ── Right: summary ── -->\n        <aside class=\"checkout-summary cart-summary\">\n            <span class=\"cart-summary-eyebrow\">";
out+=string(t("Presque à vous","اقتربت من عطرك"));
out+="</span>\n            <h2>";
out+=string(t("Récapitulatif","ملخص الطلب"));
out+="</h2>\n\n            <!-- Lines -->\n            <div style=\"display:flex;flex-direction:column;gap:0\">\n                <div style=\"display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--sand-mid)\">\n                    <span style=\"color:var(--muted);font-size:.92rem\">";
out+=string(t("Sous-total","المجموع الجزئي"));
out+="</span>\n                    <span style=\"font-weight:600;color:var(--ink)\">";
out+=string(money($subtotal));
out+="</span>\n                </div>\n                <div style=\"display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--sand-mid)\">\n                    <span style=\"color:var(--muted);font-size:.92rem\">";
out+=string(t("Livraison","التوصيل"));
out+="</span>\n                    <span style=\"font-weight:600;color:var(--ink)\">";
out+=string((truth(($shippingFee===0.0))?t("Offerte","مجانية"):money($shippingFee)));
out+="</span>\n                </div>\n                <div style=\"display:flex;justify-content:space-between;padding:16px 0\">\n                    <span style=\"font-size:1rem;font-weight:700;color:var(--ink)\">";
out+=string(t("Total","المجموع الكلي"));
out+="</span>\n                    <span style=\"font-size:1.15rem;font-weight:800;color:var(--gold)\">";
out+=string(money(($subtotal+$shippingFee)));
out+="</span>\n                </div>\n            </div>\n\n            <!-- CTAs -->\n            <div style=\"display:flex;flex-direction:column;gap:10px;margin-top:4px\">\n                <a data-checkout-from-cart href=\"";
out+=string(e(url("checkout")));
out+="\"\n                   style=\"display:block;text-align:center;background:var(--gold);color:#fff;font-weight:700;font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;padding:14px 20px;border-radius:var(--radius-sm);text-decoration:none;transition:background .2s\"\n                   onmouseover=\"this.style.background='var(--gold-light)'\" onmouseout=\"this.style.background='var(--gold)'\">\n                    ";
out+=string(t("Passer la commande","تأكيد الطلب"));
out+="                </a>\n                <a href=\"";
out+=string(e(whatsapp_link(t("Bonjour, je souhaite commander 👇","السلام عليكم، أريد الطلب 👇"))));
out+="\"\n                   style=\"display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;background:var(--ink);color:#fff;font-weight:700;font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;padding:14px 20px;border-radius:var(--radius-sm);text-decoration:none;transition:background .2s\"\n                   onmouseover=\"this.style.background='#2a2218'\" onmouseout=\"this.style.background='var(--ink)'\">\n                    <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z\"/><path d=\"M11.998 2.003A9.998 9.998 0 002 12c0 1.76.46 3.413 1.263 4.845L2 22l5.335-1.24A9.998 9.998 0 1011.998 2.003z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>\n                    ";
out+=string(t("Commander par WhatsApp","طلب عبر واتساب"));
out+="                </a>\n            </div>\n\n            <!-- Trust note -->\n            <p style=\"text-align:center;font-size:.75rem;color:var(--muted);margin-top:16px;line-height:1.6\">\n                ";
out+=string(t("✔ Paiement à la livraison &nbsp;·&nbsp; Livraison partout au Maroc","✔ الدفع عند الاستلام &nbsp;·&nbsp; توصيل لجميع المدن"));
out+="            </p>\n        </aside>\n\n    </div><!-- /cart-wrap -->\n\n    ";
}
out+="\n</div>\n</section>\n\n";
out+=footer({...ctx,"rows":$rows,"itemCount":$itemCount,"shippingFee":$shippingFee,"subtotal":$subtotal,"shippingProgress":$shippingProgress,"row":$row,"image":$image});
return out;
}

export function checkout(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $errors=ctx["errors"];
let $error=ctx["error"];
let $quote=ctx["quote"];
let $old=ctx["old"];
let $rows=ctx["rows"];
let $row=ctx["row"];
let $subtotal=ctx["subtotal"];
let $fee=ctx["fee"];
out+=header({...ctx,"errors":$errors,"error":$error,"quote":$quote,"old":$old,"rows":$rows,"row":$row,"subtotal":$subtotal,"fee":$fee});
out+="<section class=\"page-banner compact-banner\"><div class=\"container\"><span class=\"eyebrow\">";
out+=string(t("La dernière étape","الخطوة الأخيرة"));
out+="</span><h1>";
out+=string(t("Finaliser","إتمام"));
out+=" <em>";
out+=string(t("la commande.","الطلب."));
out+="</em></h1><p>";
out+=string(t("Quelques informations et votre sélection sera prête à être confirmée.","بعض المعلومات وسيكون طلبك جاهزاً للتأكيد."));
out+="</p></div></section>\n<section class=\"section checkout-section\"><div class=\"container\"><div class=\"checkout-steps\"><a href=\"";
out+=string(e(url("cart")));
out+="\">01 · ";
out+=string(t("Panier","السلة"));
out+="</a><span></span><strong aria-current=\"step\">02 · ";
out+=string(t("Coordonnées","المعلومات"));
out+="</strong><span></span><span>03 · ";
out+=string(t("Confirmation","التأكيد"));
out+="</span></div>\n";
if(truth($errors)){
out+="<div class=\"flash err\" role=\"alert\"><strong>";
out+=string(t("Veuillez vérifier les informations suivantes :","يرجى مراجعة المعلومات التالية:"));
out+="</strong><ul>";
for(const __entry5 of entries($errors)){$error=__entry5[1];
out+="<li>";
out+=string(e($error));
out+="</li>";
}
out+="</ul></div>";
}
out+="<div class=\"checkout-wrap\"><form method=\"post\" class=\"checkout-form-card\" id=\"checkout-form\">";
out+=string(csrf_field());
out+="<input type=\"hidden\" name=\"quote\" value=\"";
out+=string(e($quote));
out+="\"><span class=\"eyebrow\">";
out+=string(t("Vos coordonnées","معلوماتك"));
out+="</span><h2>";
out+=string(t("Où livrer votre commande ?","أين نوصل طلبك؟"));
out+="</h2><p>";
out+=string(t("Nous utilisons ces informations uniquement pour préparer et confirmer votre livraison.","نستخدم هذه المعلومات فقط لتحضير طلبك وتأكيد توصيله."));
out+="</p>\n<div class=\"form-grid\"><div class=\"field full\"><label for=\"customer_name\">";
out+=string(t("Nom complet","الاسم الكامل"));
out+=" <span>*</span></label><input id=\"customer_name\" name=\"customer_name\" autocomplete=\"name\" minlength=\"3\" maxlength=\"120\" value=\"";
out+=string(e(($old)?.["customer_name"]));
out+="\" placeholder=\"";
out+=string(e(t("Votre nom et prénom","الاسم الشخصي والعائلي")));
out+="\" required></div>\n<div class=\"field\"><label for=\"phone\">";
out+=string(t("Numéro de téléphone","رقم الهاتف"));
out+=" <span>*</span></label><input id=\"phone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" minlength=\"9\" maxlength=\"20\" value=\"";
out+=string(e(($old)?.["phone"]));
out+="\" placeholder=\"06 12 34 56 78\" required></div>\n<div class=\"field\"><label for=\"city\">";
out+=string(t("Ville","المدينة"));
out+=" <span>*</span></label><input id=\"city\" name=\"city\" autocomplete=\"address-level2\" maxlength=\"80\" value=\"";
out+=string(e(($old)?.["city"]));
out+="\" placeholder=\"";
out+=string(e(t("Ex. Casablanca","مثال: الدار البيضاء")));
out+="\" required></div>\n<div class=\"field full\"><label for=\"address\">";
out+=string(t("Adresse de livraison","عنوان التوصيل"));
out+=" <span>*</span></label><textarea id=\"address\" name=\"address\" autocomplete=\"street-address\" rows=\"3\" minlength=\"5\" maxlength=\"255\" placeholder=\"";
out+=string(e(t("Rue, numéro, quartier, repère utile...","الشارع، الرقم، الحي، علامة مميزة...")));
out+="\" required>";
out+=string(e(($old)?.["address"]));
out+="</textarea></div>\n<div class=\"field full\"><label for=\"notes\">";
out+=string(t("Informations complémentaires","معلومات إضافية"));
out+=" <small>";
out+=string(t("(facultatif)","(اختياري)"));
out+="</small></label><textarea id=\"notes\" name=\"notes\" rows=\"3\" maxlength=\"500\" placeholder=\"";
out+=string(e(t("Une indication utile pour la livraison ?","ملاحظات تساعد في التوصيل؟")));
out+="\">";
out+=string(e(($old)?.["notes"]));
out+="</textarea></div></div>\n<div class=\"payment-note\"><span>◇</span><div><strong>";
out+=string(t("Paiement à la livraison","الدفع عند الاستلام"));
out+="</strong><p>";
out+=string(t("Aucune carte bancaire nécessaire. Nous vous contacterons pour confirmer votre commande.","لا حاجة لبطاقة بنكية. سنتواصل معك لتأكيد طلبك."));
out+="</p></div></div>\n<button type=\"submit\" class=\"btn btn-primary btn-large block\">";
out+=string(t("Confirmer ma commande","تأكيد طلبي"));
out+=" ↗</button><p class=\"checkout-consent\">";
out+=string(t("En confirmant, vous acceptez nos","بالتأكيد أنت توافق على"));
out+=" <a href=\"";
out+=string(e(url("info",{["topic"]:"terms"})));
out+="\">";
out+=string(t("conditions générales","الشروط العامة"));
out+="</a>.</p></form>\n<aside class=\"checkout-summary checkout-order-summary\"><span class=\"eyebrow\">";
out+=string(t("Votre sélection","اختياراتك"));
out+="</span><h2>";
out+=string(t("Récapitulatif","ملخص الطلب"));
out+="</h2><div class=\"checkout-product-list\">";
for(const __entry6 of entries($rows)){$row=__entry6[1];
out+="<div class=\"checkout-product-row\"><img src=\"";
out+=string(e(product_image(($row)?.["image"])));
out+="\" alt=\"\" loading=\"lazy\"><div><strong>";
out+=string(e(($row)?.["name"]));
out+="</strong><small>× ";
out+=string(int(($row)?.["qty"]));
out+="</small></div><span>";
out+=string(money(($row)?.["subtotal"]));
out+="</span></div>";
}
out+="</div><div class=\"summary-line\"><span>";
out+=string(t("Sous-total","المجموع الفرعي"));
out+="</span><strong>";
out+=string(money($subtotal));
out+="</strong></div><div class=\"summary-line\"><span>";
out+=string(t("Livraison","التوصيل"));
out+="</span><strong>";
out+=string((truth(($fee===0.0))?t("Offerte","مجانية"):money($fee)));
out+="</strong></div><div class=\"summary-line total\"><span>Total</span><strong>";
out+=string(money(($subtotal+$fee)));
out+="</strong></div><p class=\"summary-footnote\">✧ ";
out+=string(t("Livraison partout au Maroc · Paiement à la réception","توصيل لجميع أنحاء المغرب · الدفع عند الاستلام"));
out+="</p></aside></div></div></section>\n";
out+=footer({...ctx,"errors":$errors,"error":$error,"quote":$quote,"old":$old,"rows":$rows,"row":$row,"subtotal":$subtotal,"fee":$fee});
return out;
}

export function contact(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 
out+=header({...ctx,});
out+="<section class=\"page-banner\"><div class=\"container\"><span class=\"eyebrow\">";
out+=string(t("Nous sommes à votre écoute","نحن هنا لمساعدتك"));
out+="</span><h1>";
out+=string(t("Parlons","لنتحدث"));
out+=" <em>";
out+=string(t("parfum.","عن العطور."));
out+="</em></h1><p>";
out+=string(t("Une question sur une fragrance, votre commande ou la livraison ? Nous serons ravis de vous aider.","هل لديك سؤال عن عطر أو طلب أو توصيل؟ يسعدنا مساعدتك."));
out+="</p></div></section>\n<section class=\"section contact-page\"><div class=\"container contact-layout\"><div class=\"contact-intro\"><span class=\"eyebrow\">";
out+=string(t("Restons en contact","ابق على تواصل"));
out+="</span><h2>";
out+=string(t("Toujours proches","دائماً"));
out+=" <em>";
out+=string(t("de vous.","بقربكم."));
out+="</em></h2><p>";
out+=string(t("Choisissez le moyen qui vous convient. Retrouvez-nous à Bouznika et suivez nos nouveautés sur les réseaux sociaux.","اختر الطريقة التي تناسبك. تجدنا في بوزنيقة وتابع جديدنا على مواقع التواصل الاجتماعي."));
out+='</p><div class="contact-hours"><span>⌖</span><div><strong>'+e(t("Bouznika, Maroc","بوزنيقة، المغرب"))+'</strong><p>'+e(t("Service local","خدمة محلية"))+'</p></div></div></div><div class="contact-cards">';
function contactCard(href:string,icon:string,label:string,title:string,desc:string,external=false){
 return '<a class="contact-card" href="'+e(href)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'><span class="contact-icon" aria-hidden="true">'+e(icon)+'</span><div><small>'+e(label)+'</small><h3>'+e(title)+'</h3><p>'+e(desc)+'</p></div><span class="contact-arrow" aria-hidden="true">↗</span></a>';
}
if(CONTACT_PHONE)out+=contactCard("tel:"+preg_replace("/[^+0-9]/","",CONTACT_PHONE),"☎",t("TÉLÉPHONE","الهاتف"),CONTACT_PHONE,t("Appelez-nous pour toute demande.","اتصل بنا لأي استفسار."));
if(whatsapp_link().startsWith("https://wa.me/"))out+=contactCard(whatsapp_link("Bonjour Riha Likom, j’ai une question."),"↗","WHATSAPP",t("Écrivez-nous","راسلنا"),t("Discutons directement sur WhatsApp.","تحدث معنا مباشرة على واتساب."),true);
for(const social of publicSocials)out+=contactCard(social.href,social.icon,social.label,social.title,t(social.fr,social.ar),true);
if(CONTACT_EMAIL)out+=contactCard("mailto:"+CONTACT_EMAIL,"✉","E-MAIL",CONTACT_EMAIL,t("Pour les questions et demandes détaillées.","للأسئلة والطلبات بالتفصيل."));
out+='</div></div></section>';
out+=footer({...ctx,});
return out;
}

export function home(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $heroSlides=ctx["heroSlides"];
let $i=ctx["i"];
let $slide=ctx["slide"];
let $categories=ctx["categories"];
let $cat=ctx["cat"];
let $categoryImages=ctx["categoryImages"];
let $featured=ctx["featured"];
let $p=ctx["p"];
out+=header({...ctx,"heroSlides":$heroSlides,"i":$i,"slide":$slide,"categories":$categories,"cat":$cat,"categoryImages":$categoryImages,"featured":$featured,"p":$p});
out+="<section class=\"hero-modern\">\n  <div class=\"hero-copy\">\n    <div class=\"hero-copy-inner\">\n      <span class=\"eyebrow\"><span class=\"eyebrow-line\"></span>";
out+=string(t("L’art du parfum, à la marocaine","فن العطور بروح مغربية"));
out+="</span>\n      <h1>";
out+=string(t("Une fragrance.","عطر واحد."));
out+="<br><em>";
out+=string(t("Mille émotions.","ألف إحساس."));
out+="</em></h1>\n      <p>";
out+=string(t("Des senteurs qui racontent une histoire. Explorez notre collection inspirée des traditions du parfum au Maroc, de l’oud intense aux fleurs délicates.","روائح تحكي حكاية. اكتشفوا مجموعتنا المستوحاة من تقاليد العطور المغربية، من العود الغني إلى الزهور الرقيقة."));
out+="</p>\n      <div class=\"hero-buttons\"><a class=\"btn btn-primary\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Découvrir la collection","اكتشف المجموعة"));
out+=" <span aria-hidden=\"true\">↗</span></a><a class=\"text-link\" href=\"";
out+=string(e(url("about")));
out+="\">";
out+=string(t("Notre histoire","قصتنا"));
out+=" <span aria-hidden=\"true\">→</span></a></div>\n      <div class=\"hero-mini\"><span class=\"hero-mini-star\" aria-hidden=\"true\">✧</span><span>";
out+=string(t("Votre prochaine signature olfactive vous attend.","عطرك المميز القادم في انتظارك."));
out+="</span></div>\n    </div>\n  </div>\n  <div class=\"hero-visual hero-gallery\" data-hero-gallery aria-label=\"";
out+=string(e(t("Aperçus de fragrances","مجموعات العطور")));
out+="\">\n    <div class=\"hero-image-glow\" aria-hidden=\"true\"></div>\n    <span class=\"hero-visual-small\">";
out+=string(t("Collection signature","مجموعة مميزة"));
out+=" <span data-gallery-number>— 01 / 03</span></span>\n    <div class=\"gallery-stage\">\n      ";
// Use the real preview catalogue imagery in the public prototype.
$heroSlides=process.env.RIHA_PREVIEW_ONLY==="1"?[
 {asset:"/uploads/products/catalogue-preview-35.webp",title:"Maira Royale",alt:t("Manasik Maira Royale — visuel studio illustratif","ماناسك مايرا رويال — صورة استوديو توضيحية")},
 {asset:"/uploads/products/catalogue-preview-05.webp",title:"Hissa Imperium",alt:t("Manasik Hissa Imperium — visuel studio illustratif","ماناسك حصة إمبيريوم — صورة استوديو توضيحية")},
 {asset:"/uploads/products/catalogue-preview-29.webp",title:"Oud Al Ameerah Intense",alt:t("Manasik Oud Al Ameerah Intense — visuel studio illustratif","ماناسك عود الأميرة إنتنس — صورة استوديو توضيحية")}
]:[{["asset"]:"hero-prod-qasas-gold.webp",["title"]:t("Une note d’or","لمسة ذهبية"),["alt"]:t("Aperçu de flacon doré","عرض زجاجة ذهبية")},{["asset"]:"hero-prod-oud.webp",["title"]:t("Le caractère de l’oud","جاذبية العود"),["alt"]:t("Aperçu de flacon oud","عرض زجاجة عود")},{["asset"]:"hero-prod-qasas-red.webp",["title"]:t("Une touche florale","لمسة زهرية"),["alt"]:t("Aperçu de flacon rouge","عرض زجاجة حمراء")}];
out+="      ";
for(const __entry7 of entries($heroSlides)){$i=__entry7[0];$slide=__entry7[1];
out+="<div class=\"gallery-card ";
if(String($slide?.asset||"").startsWith("/uploads/products/"))out+="catalogue-hero-card ";
out+=string((truth(($i===0))?"gallery-active":(truth(($i===1))?"gallery-next":"gallery-prev")));
out+="\" data-gallery-card data-title=\"";
out+=string(e(($slide)?.["title"]));
out+="\" aria-hidden=\"";
out+=string((truth(($i===0))?"false":"true"));
out+="\"><img src=\"";
out+=string(e(String($slide?.asset||"").startsWith("/")?$slide.asset:"assets/img/"+$slide.asset));
out+="\" alt=\"";
out+=string(e(($slide)?.["alt"]));
out+="\" ";
out+=string((truth(($i===0))?"fetchpriority=\"high\"":"loading=\"lazy\""));
out+=String($slide?.asset||"").startsWith("/uploads/products/")?' width="1000" height="1000"></div>':' width="828" height="1248"></div>';
}
out+="    </div>\n    <div class=\"gallery-tools\" hidden>\n      <button class=\"gallery-arrow\" type=\"button\" data-gallery-prev aria-label=\"";
out+=string(e(t("Précédent","السابق")));
out+="\">‹</button>\n      <div class=\"gallery-dots\">";
for(const __entry8 of entries($heroSlides)){$i=__entry8[0];$slide=__entry8[1];
out+="<button type=\"button\" class=\"gallery-dot\" data-gallery-dot=\"";
out+=string($i);
out+="\" aria-label=\"";
out+=string(e(($slide)?.["title"]));
out+="\" aria-pressed=\"";
out+=string((truth(($i===0))?"true":"false"));
out+="\"></button>";
}
out+="</div>\n      <button class=\"gallery-arrow\" type=\"button\" data-gallery-next aria-label=\"";
out+=string(e(t("Suivant","التالي")));
out+="\">›</button>\n      <button type=\"button\" class=\"gallery-play\" data-gallery-play data-pause-label=\"";
out+=string(e(t("Mettre en pause","إيقاف مؤقت")));
out+="\" data-play-label=\"";
out+=string(e(t("Lancer le diaporama","تشغيل العرض")));
out+="\" aria-label=\"";
out+=string(e(t("Mettre en pause","إيقاف مؤقت")));
out+="\"><span aria-hidden=\"true\" data-play-icon>Ⅱ</span></button>\n    </div>\n    <div class=\"gallery-progress\" aria-hidden=\"true\" hidden><span data-gallery-progress></span></div>\n    <div class=\"hero-visual-caption\"><span>RIHA LIKOM</span><span data-gallery-caption aria-live=\"off\">";
out+=string(e((($heroSlides)?.[0])?.["title"]));
out+="</span></div>\n  </div>\n</section>\n<div class=\"benefit-strip\" aria-label=\"";
out+=string(e(t("Nos services","خدماتنا")));
out+="\">\n <div class=\"container benefit-inner\"><div><span class=\"benefit-symbol\">✧</span><span>";
out+=string(t("Livraison partout au Maroc","توصيل لجميع أنحاء المغرب"));
out+="</span></div><div><span class=\"benefit-symbol\">◇</span><span>";
out+=string(t("Paiement à la livraison","الدفع عند الاستلام"));
out+="</span></div><div><span class=\"benefit-symbol\">✦</span><span>";
out+=string(t("Une sélection soignée","تشكيلة مختارة بعناية"));
out+="</span></div></div>\n</div>\n<section class=\"section categories-section\">\n <div class=\"container\">\n  <div class=\"section-heading split\"><div><span class=\"eyebrow\">";
out+=string(t("Trouvez votre univers","اكتشف عالمك"));
out+="</span><h2>";
out+=string(t("À chaque envie,","لكل مزاج،"));
out+=" <em>";
out+=string(t("son parfum.","عطره."));
out+="</em></h2></div><a class=\"text-link\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Toute la boutique","كل المنتجات"));
out+=" ↗</a></div>\n  <div class=\"category-grid\">\n   ";
for(const __entry9 of entries($categories)){$i=__entry9[0];$cat=__entry9[1];
out+="<a class=\"category-tile\" href=\"";
out+=string(e(url("shop",{["cat"]:($cat)?.["slug"]})));
out+="\">\n    <div class=\"category-media\"><img src=\"";
out+=string(e(product_image((($categoryImages)?.[($cat)?.["slug"]]??null))));
out+="\" alt=\"\" loading=\"lazy\"></div>\n    <div class=\"category-meta\"><span class=\"category-number\">0";
out+=string(($i+1));
out+="</span><div><h3>";
out+=string(e(($cat)?.["name"]));
out+="</h3><span>";
out+=string(int(($cat)?.["n"]));
out+=" ";
out+=string(t("parfums","منتجات"));
out+="</span></div><span class=\"category-arrow\">↗</span></div>\n   </a>";
}
out+="  </div>\n </div>\n</section>\n<section class=\"section featured-section\">\n <div class=\"container\">\n  <div class=\"section-heading split\"><div><span class=\"eyebrow\">";
out+=string(t("La sélection Riha Likom","اختيارات ريحة ليكم"));
out+="</span><h2>";
out+=string(t("Nos coups de","تشكيلة"));
out+=" <em>";
out+=string(t("cœur.","مميزة."));
out+="</em></h2><p>";
out+=string(t("Des parfums choisis pour vous accompagner, chaque jour ou lors des plus belles occasions.","عطور ترافقكم كل يوم وفي أجمل المناسبات."));
out+="</p></div><a class=\"text-link\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Voir tous les parfums","عرض جميع العطور"));
out+=" ↗</a></div>\n  <div class=\"products-grid\">";
for(const __entry10 of entries($featured)){$p=__entry10[1];
out+=product_card({...ctx,"heroSlides":$heroSlides,"i":$i,"slide":$slide,"categories":$categories,"cat":$cat,"categoryImages":$categoryImages,"featured":$featured,"p":$p});
}
out+="</div>\n </div>\n</section>\n<section class=\"story-block\"><div class=\"story-visual\"><img src=\"assets/img/hero-bottle.jpg\" alt=\"";
out+=string(e(t("Ambiance chaleureuse de parfumerie","أجواء عطرية دافئة")));
out+="\" loading=\"lazy\"></div><div class=\"story-content\"><span class=\"eyebrow light\">";
out+=string(t("Un parfum, une histoire","عطر وحكاية"));
out+="</span><h2>";
out+=string(t("Les belles choses laissent","الأشياء الجميلة تترك"));
out+=" <em>";
out+=string(t("une empreinte.","أثراً."));
out+="</em></h2><p>";
out+=string(t("Le parfum est un geste intime : celui qui rappelle un lieu, un instant, une personne. Chez Riha Likom, nous aimons les fragrances qui restent dans les mémoires.","العطر لمسة خاصة تعيد إلينا مكاناً أو لحظةً أو شخصاً. نحب في ريحة ليكم الروائح التي تبقى في الذاكرة."));
out+="</p><a class=\"btn btn-outline-light\" href=\"";
out+=string(e(url("about")));
out+="\">";
out+=string(t("En savoir plus","اقرأ المزيد"));
out+=" ↗</a></div></section>\n<section class=\"section assurances-section\"><div class=\"container\"><div class=\"section-heading centered\"><span class=\"eyebrow\">";
out+=string(t("L’expérience Riha Likom","تجربة ريحة ليكم"));
out+="</span><h2>";
out+=string(t("Achetez en toute","تسوق بكل"));
out+=" <em>";
out+=string(t("sérénité.","راحة."));
out+="</em></h2></div><div class=\"assurance-grid\"><div><span class=\"assurance-icon\">01</span><h3>";
out+=string(t("Choisissez votre senteur","اختر عطرك"));
out+="</h3><p>";
out+=string(t("Parcourez nos familles de parfums pour trouver celui qui vous ressemble.","تصفح مجموعاتنا لتجد العطر الذي يناسبك."));
out+="</p></div><div><span class=\"assurance-icon\">02</span><h3>";
out+=string(t("Commandez simplement","اطلب بسهولة"));
out+="</h3><p>";
out+=string(t("Ajoutez au panier et renseignez vos coordonnées en quelques étapes.","أضف المنتجات للسلة وأدخل معلومات التوصيل بخطوات بسيطة."));
out+="</p></div><div><span class=\"assurance-icon\">03</span><h3>";
out+=string(t("Payez à la réception","ادفع عند الاستلام"));
out+="</h3><p>";
out+=string(t("La confirmation se fait avec notre équipe, avec paiement à la livraison.","يتواصل فريقنا لتأكيد الطلب، والدفع عند التسليم."));
out+="</p></div></div></div></section>\n<section class=\"bottom-cta\"><div class=\"container bottom-cta-inner\"><div><span class=\"eyebrow light\">";
out+=string(t("Votre histoire olfactive commence ici","تبدأ حكاية عطرك هنا"));
out+="</span><h2>";
out+=string(t("Le parfum qui vous ressemble","العطر الذي يشبهك"));
out+=" <em>";
out+=string(t("est ici.","هنا."));
out+="</em></h2></div><a class=\"btn btn-light\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Explorer la boutique","تصفح المتجر"));
out+=" ↗</a></div></section>\n";
out+=footer({...ctx,"heroSlides":$heroSlides,"i":$i,"slide":$slide,"categories":$categories,"cat":$cat,"categoryImages":$categoryImages,"featured":$featured,"p":$p});
return out;
}

export function info(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $pageTitle=ctx["pageTitle"];
let $content=ctx["content"];
let $topic=ctx["topic"];
let $i=ctx["i"];
let $item=ctx["item"];
out+=header({...ctx,"pageTitle":$pageTitle,"content":$content,"topic":$topic,"i":$i,"item":$item});
out+="<section class=\"page-banner info-banner\"><div class=\"container\"><span class=\"eyebrow\">";
out+=string(t("Informations utiles","معلومات مفيدة"));
out+="</span><h1>";
out+=string(e($pageTitle));
out+="</h1><p>";
out+=string(e((($content)?.[$topic])?.["intro"]));
out+="</p></div></section>\n<section class=\"section\"><div class=\"container info-layout\"><aside class=\"info-side\"><span class=\"eyebrow\">";
out+=string(t("Besoin d’aide ?","تحتاج للمساعدة؟"));
out+="</span><h2>";
out+=string(t("Nous sommes","نحن"));
out+=" <em>";
out+=string(t("là.","هنا."));
out+="</em></h2><p>";
out+=string(t("Consultez les informations ci-contre ou contactez-nous directement.","اطلع على المعلومات أو تواصل معنا مباشرة."));
out+="</p><a class=\"text-link\" href=\"";
out+=string(e(url("contact")));
out+="\">";
out+=string(t("Nous contacter","اتصل بنا"));
out+=" ↗</a></aside><div class=\"info-accordion\">";
for(const __entry11 of entries((($content)?.[$topic])?.["items"])){$i=__entry11[0];$item=__entry11[1];
out+="<details ";
out+=string((truth(($i===0))?"open":""));
out+="><summary><span>";
out+=string(e(($item)?.[0]));
out+="</span><span class=\"accordion-plus\">+</span></summary><p>";
out+=string(e(($item)?.[1]));
out+="</p></details>";
}
out+="</div></div></section>\n";
out+=footer({...ctx,"pageTitle":$pageTitle,"content":$content,"topic":$topic,"i":$i,"item":$item});
return out;
}

export function order(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $order=ctx["order"];
let $lookupError=ctx["lookupError"];
let $oldId=ctx["oldId"];
let $oldPhone=ctx["oldPhone"];
let $orderId=ctx["orderId"];
let $statusLabels=ctx["statusLabels"];
let $itemRows=ctx["itemRows"];
let $item=ctx["item"];
let $events=ctx["events"];
let $event=ctx["event"];
out+=header({...ctx,"order":$order,"lookupError":$lookupError,"oldId":$oldId,"oldPhone":$oldPhone,"orderId":$orderId,"statusLabels":$statusLabels,"itemRows":$itemRows,"item":$item,"events":$events,"event":$event});
out+="<section class=\"page-banner compact-banner\"><div class=\"container\"><span class=\"eyebrow\">";
out+=string(t("Votre commande","طلبك"));
out+="</span><h1>";
out+=string((truth($order)?t("Votre","طلبك"):t("Suivre","تتبع")));
out+=" <em>";
out+=string((truth($order)?t("commande.","."):t("ma commande.","طلبي.")));
out+="</em></h1><p>";
out+=string(t("Toutes les informations de votre commande, au même endroit.","كل معلومات طلبك في مكان واحد."));
out+="</p></div></section>\n<section class=\"section\"><div class=\"container order-container\">\n";
if(truth(!truth($order))){
out+=" ";
if(truth(($lookupError!==""))){
out+="<div class=\"flash err\" role=\"alert\">";
out+=string(e($lookupError));
out+="</div>";
}
out+=" <div class=\"tracking-layout\">\n <form class=\"track-card\" method=\"post\" action=\"";
out+=string(e(url("order",{["lookup"]:1})));
out+="\">";
out+=string(csrf_field());
out+="<span class=\"eyebrow\">";
out+=string(t("Nouvelles commandes","الطلبات الجديدة"));
out+="</span><h2>";
out+=string(t("Votre code de suivi","رمز تتبع طلبك"));
out+="</h2><p>";
out+=string(t("Saisissez le code privé affiché après votre commande.","أدخل الرمز الخاص الذي ظهر بعد طلبك."));
out+="</p><div class=\"field\"><label for=\"tracking_code\">";
out+=string(t("Code de suivi","رمز التتبع"));
out+="</label><input id=\"tracking_code\" name=\"tracking_code\" maxlength=\"32\" minlength=\"32\" pattern=\"[A-Fa-f0-9]{32}\" autocapitalize=\"off\" autocomplete=\"off\" dir=\"ltr\" required placeholder=\"32 caractères\"></div><button class=\"btn btn-primary block\" type=\"submit\">";
out+=string(t("Afficher ma commande","عرض طلبي"));
out+=" ↗</button></form>\n <details class=\"track-card legacy-tracking\"><summary>";
out+=string(t("Commande passée avant la mise à jour ?","هل طلبت قبل التحديث؟"));
out+="</summary><form method=\"post\" action=\"";
out+=string(e(url("order",{["lookup"]:1})));
out+="\">";
out+=string(csrf_field());
out+="<div class=\"field\"><label for=\"order_id\">";
out+=string(t("Numéro de commande","رقم الطلب"));
out+="</label><input type=\"number\" min=\"1\" id=\"order_id\" name=\"order_id\" required value=\"";
out+=string(e($oldId));
out+="\"></div><div class=\"field\"><label for=\"phone\">";
out+=string(t("Téléphone utilisé à la commande","الهاتف المستعمل في الطلب"));
out+="</label><input type=\"tel\" id=\"phone\" name=\"phone\" required value=\"";
out+=string(e($oldPhone));
out+="\"></div><button class=\"btn btn-secondary block\" type=\"submit\">";
out+=string(t("Retrouver mon ancienne commande","العثور على طلبي السابق"));
out+="</button></form></details>\n </div>\n";
}else{
out+=" <div class=\"order-confirmation\"><div class=\"order-success-symbol\">";
out+=string((truth((($order)?.["status"]==="cancelled"))?"×":"✓"));
out+="</div><span class=\"eyebrow\">";
out+=string(t("Détails de votre commande","تفاصيل طلبك"));
out+="</span><h2>";
out+=string(t("Commande","الطلب"));
out+=" #";
out+=string(int($orderId));
out+="</h2><span class=\"order-status\">";
out+=string(e((($statusLabels)?.[($order)?.["status"]]??($order)?.["status"])));
out+="</span></div>\n ";
if(truth(($order)?.["tracking_code"])){
out+="<div class=\"tracking-code-card\"><span class=\"eyebrow\">";
out+=string(t("Code de suivi privé","رمز التتبع الخاص"));
out+="</span><strong dir=\"ltr\" id=\"tracking-value\">";
out+=string(e(($order)?.["tracking_code"]));
out+="</strong><p>";
out+=string(t("Conservez ce code pour retrouver votre commande. Ne le partagez pas publiquement.","احتفظ بهذا الرمز لتتبع طلبك ولا تشاركه علناً."));
out+="</p><button type=\"button\" class=\"btn btn-secondary btn-sm\" data-copy-code data-copy-label=\"";
out+=string(e(t("Copié !","تم النسخ!")));
out+="\">";
out+=string(t("Copier mon code","نسخ الرمز"));
out+="</button></div>";
}
out+=" <div class=\"order-card\"><div class=\"order-card-head\"><strong>";
out+=string(t("Détails de la commande","تفاصيل الطلب"));
out+="</strong><span>#";
out+=string(int($orderId));
out+="</span></div><div class=\"order-table-wrap\"><table><thead><tr><th>";
out+=string(t("Produit","المنتج"));
out+="</th><th>";
out+=string(t("Quantité","الكمية"));
out+="</th><th>";
out+=string(t("Montant","المبلغ"));
out+="</th></tr></thead><tbody>";
for(const __entry12 of entries($itemRows)){$item=__entry12[1];
out+="<tr><td>";
out+=string(e(($item)?.["product_name"]));
out+="</td><td>× ";
out+=string(int(($item)?.["quantity"]));
out+="</td><td>";
out+=string(money((Number(($item)?.["unit_price"])*int(($item)?.["quantity"]))));
out+="</td></tr>";
}
out+="</tbody></table></div><div class=\"summary-line\"><span>";
out+=string(t("Livraison","التوصيل"));
out+="</span><strong>";
out+=string((truth((Number(($order)?.["delivery_fee"])===0.0))?t("Offerte","مجانية"):money(($order)?.["delivery_fee"])));
out+="</strong></div><div class=\"summary-line total\"><span>Total</span><strong>";
out+=string(money(($order)?.["total"]));
out+="</strong></div></div>\n ";
if(truth($events)){
out+="<div class=\"order-card order-history\"><h3>";
out+=string(t("Historique","تاريخ الطلب"));
out+="</h3>";
for(const __entry13 of entries($events)){$event=__entry13[1];
out+="<div class=\"history-row\"><span>";
out+=string(e((($statusLabels)?.[($event)?.["new_status"]]??($event)?.["new_status"])));
out+="</span><time>";
out+=string(e(($event)?.["created_at"]));
out+="</time></div>";
}
out+="</div>";
}
out+=" <div class=\"order-actions\"><a class=\"btn btn-primary\" href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Continuer mes achats","مواصلة التسوق"));
out+="</a><a class=\"btn btn-secondary\" href=\"";
out+=string(e(whatsapp_link((string("Bonjour, j’ai une question concernant la commande #")+string($orderId)))));
out+="\" target=\"_blank\" rel=\"noopener noreferrer\">";
out+=string(t("Contacter sur WhatsApp","تواصل عبر واتساب"));
out+=" ↗</a><a class=\"text-link\" href=\"";
out+=string(e(url("order",{["lookup"]:1})));
out+="\">";
out+=string(t("Rechercher une autre commande","البحث عن طلب آخر"));
out+=" ↗</a></div>\n";
}
out+="</div></section>\n";
out+=footer({...ctx,"order":$order,"lookupError":$lookupError,"oldId":$oldId,"oldPhone":$oldPhone,"orderId":$orderId,"statusLabels":$statusLabels,"itemRows":$itemRows,"item":$item,"events":$events,"event":$event});
return out;
}

export function product(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $p=ctx["p"];
let $image=ctx["image"];
let $isDemo=ctx["isDemo"];
let $relatedProducts=ctx["relatedProducts"];
out+=header({...ctx,"p":$p,"image":$image,"isDemo":$isDemo,"relatedProducts":$relatedProducts});
out+="<div class=\"container\"><nav class=\"breadcrumb\" aria-label=\"Fil d’Ariane\"><a href=\"";
out+=string(e(url("home")));
out+="\">";
out+=string(t("Accueil","الرئيسية"));
out+="</a><span>/</span><a href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Boutique","المتجر"));
out+="</a><span>/</span><a href=\"";
out+=string(e(url("shop",{["cat"]:($p)?.["cat_slug"]})));
out+="\">";
out+=string(e(($p)?.["cat_name"]));
out+="</a><span>/</span><span aria-current=\"page\">";
out+=string(e(($p)?.["name"]));
out+="</span></nav></div>\n<section class=\"section product-section\"><div class=\"container\"><div class=\"product-detail-wrap\">";
const galleryMatch=process.env.RIHA_PREVIEW_ONLY==="1"?/^catalogue-preview-([0-9]{2})\.webp$/.exec(String($p?.image||"")):null;
const galleryPhotos: {key:string;src:string;label:string;caption:string}[]=[];
if(galleryMatch){
 const prefix="/uploads/products/catalogue-preview-"+galleryMatch[1];
 galleryPhotos.push({key:"studio",src:$image,label:t("Studio (IA)","استوديو (ذكاء اصطناعي)"),caption:t("Visuel studio illustratif généré par IA","صورة استوديو توضيحية مولدة بالذكاء الاصطناعي")});
 const anglePages:string[]=["01","06","17","42"];
 if(anglePages.includes(galleryMatch[1]))galleryPhotos.push({key:"angle",src:prefix+"-angle.webp",label:t("Angle 3/4 (IA)","زاوية جانبية (ذكاء اصطناعي)"),caption:t("Angle illustratif généré par IA · à vérifier sur le produit réel","زاوية توضيحية مولدة بالذكاء الاصطناعي · تحتاج للتحقق من المنتج الحقيقي")});
 galleryPhotos.push({key:"original",src:prefix+"-original.webp",label:t("Catalogue","الكتالوج"),caption:t("Photo originale du catalogue fourni","الصورة الأصلية من الكتالوج المقدم")},{key:"detail",src:prefix+"-original.webp",label:t("Détail","تفاصيل"),caption:t("Agrandissement de la photo originale","تكبير الصورة الأصلية")});
 out+='<div class="product-gallery" role="group" aria-label="'+e(t("Photos du parfum","صور العطر"))+'">';
 for(const [i,photo] of galleryPhotos.entries())out+='<input class="product-gallery-radio" type="radio" name="product-photo" id="product-photo-'+photo.key+'" aria-label="'+e(photo.label)+'" '+(i===0?'checked':'')+'>';
 out+='<div class="product-detail-img product-gallery-stage">';
 for(const [i,photo] of galleryPhotos.entries())out+='<figure class="product-gallery-frame frame-'+photo.key+'"><img src="'+e(photo.src)+'" alt="'+e($p.name+" — "+photo.label)+'" '+(i===0?'fetchpriority="high"':'loading="lazy"')+'><figcaption>'+e(photo.caption)+'</figcaption></figure>';
}else{
 out+='<div class="product-detail-img"><img src="'+e($image)+'" alt="'+e($p.name)+'" fetchpriority="high">';
}
if(truth($isDemo)){
out+="<span class=\"product-tag\">";
out+=string(t("Aperçu","عرض توضيحي"));
out+="</span>";
}
out+=favorite_button({...ctx,"p":$p,"image":$image,"isDemo":$isDemo,"relatedProducts":$relatedProducts});
out+="</div>";
if(galleryMatch){
 out+='<div class="product-gallery-thumbs">';
 for(const photo of galleryPhotos)out+='<label for="product-photo-'+photo.key+'" class="product-gallery-thumb thumb-'+photo.key+'"><span><img src="'+e(photo.src)+'" alt="" loading="lazy"></span><strong>'+e(photo.label)+'</strong></label>';
 out+='</div></div>';
}
out+=" <div class=\"product-detail-info\"><span class=\"eyebrow\">";
out+=string(e(($p)?.["cat_name"]));
out+=" · RIHA LIKOM</span><h1>";
out+=string(e(($p)?.["name"]));
out+="</h1><div class=\"product-detail-price\">";
out+=string(money(($p)?.["price"]));
out+="</div><div class=\"subtle-divider\"></div>\n ";
if(truth($isDemo)){
out+="<div class=\"notice-box\"><strong>";
out+=string(t("Produit de démonstration","منتج توضيحي"));
out+="</strong><p>";
out+=string(t("Cette fiche illustre le rendu de la boutique. Le prix est indicatif et ce produit ne peut pas être commandé.","هذا المنتج للعرض فقط. السعر توضيحي ولا يمكن طلبه حالياً."));
out+="</p></div>";
}else{
out+=" <div class=\"stock-line ";
out+=string((truth((int(($p)?.["stock"])>0))?"in-stock":"out-stock"));
out+="\"><span class=\"status-dot\"></span>";
out+=string((truth((int(($p)?.["stock"])>0))?t("Disponible · prêt à commander","متوفر للطلب"):t("Actuellement indisponible","غير متوفر حالياً")));
out+="</div>\n ";
if(truth((int(($p)?.["stock"])>0))){
out+="<form class=\"product-add-form\" method=\"post\" action=\"";
out+=string(e(url("cart")));
out+="\">";
out+=string(csrf_field());
out+="<input type=\"hidden\" name=\"product_id\" value=\"";
out+=string(int(($p)?.["id"]));
out+="\"><input type=\"hidden\" name=\"action\" value=\"add\"><div class=\"quantity-control\"><label for=\"qty\">";
out+=string(t("Quantité","الكمية"));
out+="</label><div class=\"quantity-stepper\"><button type=\"button\" data-step=\"-1\" aria-label=\"";
out+=string(e(t("Diminuer","تقليل")));
out+="\">−</button><input id=\"qty\" name=\"qty\" type=\"number\" min=\"1\" max=\"";
out+=string(min(99,int(($p)?.["stock"])));
out+="\" value=\"1\" inputmode=\"numeric\"><button type=\"button\" data-step=\"1\" aria-label=\"";
out+=string(e(t("Augmenter","زيادة")));
out+="\">+</button></div></div><button type=\"submit\" class=\"btn btn-primary btn-large add-cart-btn\">";
out+=string(t("Ajouter au panier","أضف إلى السلة"));
out+=" <span aria-hidden=\"true\">＋</span></button><a class=\"product-cart-shortcut\" href=\"";
out+=string(e(url("cart")));
out+="\">";
out+=string(t("Voir le panier","عرض السلة"));
out+=" <span aria-hidden=\"true\">↗</span></a></form>";
}
out+=" <a class=\"text-link product-whatsapp\" href=\"";
out+=string(e(whatsapp_link((string("Bonjour, je souhaite me renseigner sur : ")+string(($p)?.["name"])))));
out+="\" target=\"_blank\" rel=\"noopener noreferrer\">";
out+=string(t("Une question ? Écrivez-nous sur WhatsApp","لديك سؤال؟ تواصل معنا على واتساب"));
out+=" ↗</a>\n ";
}
if(truth(($p)?.["description"])){
out+="<div class=\"product-description\">";
out+=string(nl2br(e(($p)?.["description"])));
out+="</div>";
}
out+=" ";
out+=" <div class=\"product-benefits\"><div><span>✧</span><p><strong>";
out+=string(t("Livraison nationale","توصيل لجميع المدن"));
out+="</strong><small>";
out+=string(t("Partout au Maroc","في جميع أنحاء المغرب"));
out+="</small></p></div><div><span>◇</span><p><strong>";
out+=string(t("Paiement à réception","الدفع عند الاستلام"));
out+="</strong><small>";
out+=string(t("Sans paiement en ligne","بدون دفع إلكتروني"));
out+="</small></p></div></div>\n </div></div></div></section>\n";
if(truth($relatedProducts)){
out+="<section class=\"section related-section\"><div class=\"container\"><div class=\"section-heading split\"><div><span class=\"eyebrow\">";
out+=string(t("Pour prolonger la découverte","لاكتشاف المزيد"));
out+="</span><h2>";
out+=string(t("Vous aimerez","قد يعجبك"));
out+=" <em>";
out+=string(t("aussi.","أيضاً."));
out+="</em></h2></div><a class=\"text-link\" href=\"";
out+=string(e(url("shop",{["cat"]:($p)?.["cat_slug"]})));
out+="\">";
out+=string(t("Explorer cette famille","تصفح هذه المجموعة"));
out+=" ↗</a></div><div class=\"products-grid\">";
for(const __entry14 of entries($relatedProducts)){$p=__entry14[1];
out+=product_card({...ctx,"p":$p,"image":$image,"isDemo":$isDemo,"relatedProducts":$relatedProducts});
}
out+="</div></div></section>";
}
out+=footer({...ctx,"p":$p,"image":$image,"isDemo":$isDemo,"relatedProducts":$relatedProducts});
return out;
}

export function shop(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $slug=ctx["slug"];
let $search=ctx["search"];
let $sort=ctx["sort"];
let $available=ctx["available"];
let $categories=ctx["categories"];
let $cat=ctx["cat"];
let $sortLabels=ctx["sortLabels"];
let $key=ctx["key"];
let $label=ctx["label"];
const allProducts=ctx["products"]||[];
const pageSize=10, total=allProducts.length, pageCount=Math.max(1,Math.ceil(total/pageSize));
const requested=String(ctx._GET?.pg||"1");
const currentPageNumber=/^\d+$/.test(requested)?Math.min(pageCount,Math.max(1,Number(requested)||1)):1;
const offset=(currentPageNumber-1)*pageSize;
let $products=allProducts.slice(offset,offset+pageSize);
ctx={...ctx,_GET:{...ctx._GET,pg:String(currentPageNumber)}};
const pageHref=(n)=>url("shop",array_filter({cat:$slug,q:$search,sort:$sort,available:$available?"1":"",pg:n>1?String(n):""}));

let $p=ctx["p"];
out+=header({...ctx,"slug":$slug,"search":$search,"sort":$sort,"available":$available,"categories":$categories,"cat":$cat,"sortLabels":$sortLabels,"key":$key,"label":$label,"products":$products,"p":$p});
out+="<section class=\"page-banner shop-banner\"><div class=\"container\"><span class=\"eyebrow\">";
out+=string(t("La collection","المجموعة"));
out+="</span><h1>";
out+=string(t("Notre boutique","متجرنا"));
out+="<em>.</em></h1><p>";
out+=string(t("Trouvez la fragrance qui vous ressemble, parmi nos univers oud, ambre, musc, fleurs et encens.","اكتشف العطر الذي يناسبك من مجموعات العود والعنبر والمسك والزهور والبخور."));
out+="</p></div></section>\n<section class=\"section shop-page\"><div class=\"container\">\n <div class=\"shop-toolbar\">\n  <div class=\"shop-category-scroll\" role=\"navigation\" aria-label=\"";
out+=string(e(t("Catégories de parfums","فئات العطور")));
out+="\">\n   <a class=\"filter-chip ";
out+=string((truth(($slug===""))?"active":""));
out+="\" href=\"";
out+=string(e(url("shop",array_filter({["q"]:$search,["sort"]:$sort,["available"]:(truth($available)?"1":"")}))));
out+="\">";
out+=string(t("Tous les parfums","كل العطور"));
out+="</a>\n   ";
for(const __entry15 of entries($categories)){$cat=__entry15[1];
out+="<a class=\"filter-chip ";
out+=string((truth(($slug===($cat)?.["slug"]))?"active":""));
out+="\" href=\"";
out+=string(e(url("shop",array_filter({["cat"]:($cat)?.["slug"],["q"]:$search,["sort"]:$sort,["available"]:(truth($available)?"1":"")}))));
out+="\">";
out+=string(e(($cat)?.["name"]));
out+="</a>";
}
out+="  </div>\n  <div class=\"shop-controls\">\n   <form class=\"shop-search-form\" action=\"index.php\" method=\"get\" role=\"search\"><input type=\"hidden\" name=\"page\" value=\"shop\">";
if(truth(($slug!==""))){
out+="<input type=\"hidden\" name=\"cat\" value=\"";
out+=string(e($slug));
out+="\">";
}
if(truth($available)){
out+="<input type=\"hidden\" name=\"available\" value=\"1\">";
}
out+="<input type=\"hidden\" name=\"sort\" value=\"";
out+=string(e($sort));
out+="\"><label class=\"sr-only\" for=\"shop-q\">";
out+=string(t("Rechercher","بحث"));
out+="</label><input type=\"search\" id=\"shop-q\" name=\"q\" value=\"";
out+=string(e($search));
out+="\" placeholder=\"";
out+=string(e(t("Rechercher un parfum...","ابحث عن عطر...")));
out+="\"><button type=\"submit\" aria-label=\"";
out+=string(e(t("Lancer la recherche","بحث")));
out+="\">⌕</button></form>\n   <form class=\"sort-form\" action=\"index.php\" method=\"get\"><input type=\"hidden\" name=\"page\" value=\"shop\">";
if(truth(($slug!==""))){
out+="<input type=\"hidden\" name=\"cat\" value=\"";
out+=string(e($slug));
out+="\">";
}
if(truth(($search!==""))){
out+="<input type=\"hidden\" name=\"q\" value=\"";
out+=string(e($search));
out+="\">";
}
if(truth($available)){
out+="<input type=\"hidden\" name=\"available\" value=\"1\">";
}
out+="<label for=\"shop-sort\" class=\"sr-only\">";
out+=string(t("Trier les produits","ترتيب المنتجات"));
out+="</label><select id=\"shop-sort\" name=\"sort\" onchange=\"this.form.submit()\" aria-label=\"";
out+=string(e(t("Trier par","الترتيب حسب")));
out+="\">";
for(const __entry16 of entries($sortLabels)){$key=__entry16[0];$label=__entry16[1];
out+="<option value=\"";
out+=string(e($key));
out+="\" ";
out+=string((truth(($sort===$key))?"selected":""));
out+=">";
out+=string(e($label));
out+="</option>";
}
out+="</select><noscript><button class=\"btn btn-primary\" type=\"submit\">";
out+=string(t("Appliquer","تطبيق"));
out+="</button></noscript></form>\n  </div>\n </div>\n <div class=\"shop-availability\"><a class=\"filter-chip availability-chip ";
out+=string((truth($available)?"active":""));
out+="\" ";
out+=string((truth($available)?"aria-current=\"true\"":""));
out+=" href=\"";
out+=string(e(url("shop",array_filter({["cat"]:$slug,["q"]:$search,["sort"]:$sort,["available"]:(truth($available)?"":"1")}))));
out+="\"><span aria-hidden=\"true\">";
out+=string((truth($available)?"✓":"○"));
out+="</span> ";
out+=string(t("En stock uniquement","المتوفر فقط"));
out+="</a></div>\n <div class=\"shop-results\"><span>";
out+=string(total);
out+=" ";
out+=string(t((total!==1?"résultats":"résultat"),"منتج"));
out+=string((truth(($search!==""))?(string((string(" · « ")+string(e($search))))+string(" »")):""));
if(total>0)out+=' · '+e(t("Produits "+(offset+1)+"–"+Math.min(offset+pageSize,total),"المنتجات "+(offset+1)+"–"+Math.min(offset+pageSize,total)));

out+="</span>";
if(truth((truth((truth(($slug!==""))||truth(($search!==""))))||truth($available)))){
out+="<a href=\"";
out+=string(e(url("shop")));
out+="\">";
out+=string(t("Effacer les filtres","مسح التصفية"));
out+=" ×</a>";
}
out+="</div>\n ";
if(truth(!truth($products))){
out+="<div class=\"empty-state\"><span class=\"empty-icon\">⌕</span><h2>";
out+=string(t("Aucun parfum trouvé","لم نعثر على عطور"));
out+="</h2><p>";
out+=string(t("Essayez une autre recherche ou explorez notre collection complète.","جرب البحث بكلمات أخرى أو استعرض جميع عطورنا."));
out+="</p><a href=\"";
out+=string(e(url("shop")));
out+="\" class=\"btn btn-primary\">";
out+=string(t("Voir tous les parfums","عرض كل العطور"));
out+="</a></div>";
}else{
out+="<div class=\"products-grid\">";
for(const __entry17 of entries($products)){$p=__entry17[1];
out+=product_card({...ctx,"slug":$slug,"search":$search,"sort":$sort,"available":$available,"categories":$categories,"cat":$cat,"sortLabels":$sortLabels,"key":$key,"label":$label,"products":$products,"p":$p});
}
out+="</div>";
if(pageCount>1){
 out+='<nav class="shop-pagination" aria-label="'+e(t("Pages de la boutique","صفحات المتجر"))+'" style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin-top:38px">';
 if(currentPageNumber>1)out+='<a rel="prev" class="btn btn-secondary btn-sm" href="'+e(pageHref(currentPageNumber-1))+'">'+e(t("‹ Précédente","السابقة ›"))+'</a>';
 const visiblePages=[...new Set([1,pageCount,currentPageNumber-1,currentPageNumber,currentPageNumber+1].filter(n=>n>=1&&n<=pageCount))].sort((a,b)=>a-b);
 let previous=0;
 for(const n of visiblePages){
  if(previous&&n>previous+1)out+='<span aria-hidden="true">…</span>';
  if(n===currentPageNumber)out+='<span class="btn btn-primary btn-sm" aria-current="page" aria-label="'+e(t("Page "+n,"صفحة "+n))+'">'+n+'</span>';
  else out+='<a class="btn btn-secondary btn-sm" aria-label="'+e(t("Page "+n,"صفحة "+n))+'" href="'+e(pageHref(n))+'">'+n+'</a>';
  previous=n;
 }
 if(currentPageNumber<pageCount)out+='<a rel="next" class="btn btn-secondary btn-sm" href="'+e(pageHref(currentPageNumber+1))+'">'+e(t("Suivante ›","‹ التالية"))+'</a>';
 out+='</nav><p style="text-align:center;margin-top:12px;font-size:.8rem;color:var(--muted)">'+e(t("Page "+currentPageNumber+" sur "+pageCount,"صفحة "+currentPageNumber+" من "+pageCount))+'</p>';
}
}
out+=" </div></section>\n";
out+=footer({...ctx,"slug":$slug,"search":$search,"sort":$sort,"available":$available,"categories":$categories,"cat":$cat,"sortLabels":$sortLabels,"key":$key,"label":$label,"products":$products,"p":$p});
return out;
}

export const infoContent=(ctx:ViewContext)=>{ const {t,money,FREE_DELIVERY_THRESHOLD,string}=helpers(ctx); return {["privacy"]:{["title"]:t("Confidentialité","الخصوصية"),["intro"]:t("Comment nous utilisons les informations nécessaires à votre commande.","كيف نستخدم المعلومات اللازمة لطلبك."),["items"]:[[t("Données collectées","البيانات التي نجمعها"),t("Nous recueillons les informations nécessaires au traitement de votre commande : nom, téléphone, adresse et détails des articles commandés.","نجمع المعلومات اللازمة لمعالجة طلبك: الاسم والهاتف والعنوان وتفاصيل المنتجات.")],[t("Utilisation des données","استعمال البيانات"),t("Ces informations servent à confirmer, préparer et livrer votre commande. Elles ne sont pas revendues.","تستعمل هذه المعلومات لتأكيد الطلب وتحضيره وتوصيله ولا يتم بيعها.")],[t("Vos demandes","طلباتكم"),t("Pour demander une modification ou une suppression de vos informations, contactez-nous via la page Contact.","لتعديل بياناتك أو حذفها تواصل معنا عبر صفحة الاتصال.")]]},["terms"]:{["title"]:t("Conditions générales","الشروط العامة"),["intro"]:t("Les informations essentielles avant de passer commande.","معلومات أساسية قبل تقديم طلبك."),["items"]:[[t("Prix","الأسعار"),t("Les prix affichés sont en dirhams marocains. Les frais de livraison, lorsqu’ils s’appliquent, apparaissent avant la confirmation.","الأسعار معروضة بالدرهم المغربي وتظهر رسوم التوصيل إن وجدت قبل التأكيد.")],[t("Confirmation","تأكيد الطلب"),t("Une commande est confirmée après contact de notre service client.","يتم تأكيد الطلب بعد اتصال خدمة الزبناء.")],[t("Produits","المنتجات"),t("Les couleurs, descriptions et disponibilités peuvent varier légèrement selon les matières naturelles.","قد تختلف الألوان والأوصاف والتوفر قليلاً حسب المواد الطبيعية.")]]},["shipping"]:{["title"]:t("Livraison & expédition","التوصيل والشحن"),["intro"]:t("Une livraison simple, partout au Maroc.","توصيل بسيط إلى جميع أنحاء المغرب."),["items"]:[[t("Zones de livraison","مناطق التوصيل"),t("Nous livrons partout au Maroc. Les délais sont généralement confirmés lors du contact téléphonique.","نوصل إلى جميع أنحاء المغرب، ويتم عادة تأكيد المدة عند الاتصال الهاتفي.")],[t("Frais de livraison","مصاريف التوصيل"),t((string((string("Les frais sont indiqués dans le récapitulatif avant la confirmation de la commande. La livraison est offerte dès ")+string(money(FREE_DELIVERY_THRESHOLD))))+string(".")),(string((string("تظهر الرسوم في ملخص الطلب، والتوصيل مجاني ابتداءً من ")+string(money(FREE_DELIVERY_THRESHOLD))))+string(".")))],[t("Paiement","الدفع"),t("Le paiement s’effectue à la livraison.","يتم الدفع عند الاستلام.")]]},["returns"]:{["title"]:t("Retours & échanges","الإرجاع والاستبدال"),["intro"]:t("Une question après réception ? Nous sommes là pour vous répondre.","لديك سؤال بعد الاستلام؟ نحن هنا لمساعدتك."),["items"]:[[t("Nous contacter","تواصل معنا"),t("Contactez-nous rapidement après réception pour toute question concernant votre produit.","تواصل معنا بسرعة بعد الاستلام لأي سؤال يتعلق بمنتجك.")],[t("Examen des demandes","دراسة الطلبات"),t("Les demandes de retour sont examinées au cas par cas, selon l’état du produit et de son emballage.","تتم دراسة طلبات الإرجاع حالةً بحالةٍ حسب حالة المنتج وغلافه.")]]},["faq"]:{["title"]:t("Questions fréquentes","الأسئلة الشائعة"),["intro"]:t("Les réponses à vos questions les plus courantes.","أجوبة عن أكثر الأسئلة شيوعاً."),["items"]:[[t("Comment passer commande ?","كيف أقدم طلبي؟"),t("Ajoutez les produits au panier puis confirmez vos coordonnées sur la page de commande.","أضف المنتجات للسلة ثم أدخل بياناتك لتأكيد الطلب.")],[t("Quand vais-je recevoir ma confirmation ?","متى أحصل على تأكيد الطلب؟"),t("Notre équipe vous contacte après l’enregistrement de la commande.","يتواصل فريقنا معك بعد تسجيل طلبك.")],[t("Puis-je commander par WhatsApp ?","هل يمكن الطلب عبر واتساب؟"),t("Vous pouvez nous contacter via le bouton WhatsApp pour discuter de votre demande.","يمكنك التواصل معنا عبر زر واتساب للاستفسار عن طلبك.")],[t("Comment se passe le paiement ?","كيف يتم الدفع؟"),t("Le règlement s’effectue à la livraison. Aucun paiement en ligne n’est nécessaire.","يتم الدفع عند التوصيل ولا يلزم الدفع عبر الإنترنت.")]]}}; };
export function admin_index(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $error=ctx["error"];
out+="<div class=\"a-login-box\">\n    <div style=\"display:flex;align-items:center;gap:10px;margin-bottom:24px\">\n        <div class=\"a-avatar\" style=\"width:40px;height:40px;border-radius:10px;font-size:16px\">RL</div>\n        <div>\n            <div style=\"font-weight:700;font-size:1rem\">Riha <span style=\"color:var(--a-orange)\">Likom</span></div>\n            <div style=\"font-size:.72rem;color:var(--a-muted)\">Espace administration</div>\n        </div>\n    </div>\n    <h1>Connexion</h1>\n    <p>Accédez à votre tableau de bord.</p>\n\n    ";
if(truth($error)){
out+="        <div class=\"a-flash err\">\n            <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"16\" x2=\"12.01\" y2=\"16\"/></svg>\n            ";
out+=string(e($error));
out+="        </div>\n    ";
}
out+="\n    <form method=\"post\">\n        ";
out+=string(csrf_field());
out+="        <div class=\"a-login-field\">\n            <label for=\"username\">Nom d'utilisateur</label>\n            <input id=\"username\" name=\"username\" required autofocus autocomplete=\"username\">\n        </div>\n        <div class=\"a-login-field\">\n            <label for=\"password\">Mot de passe</label>\n            <input id=\"password\" name=\"password\" type=\"password\" required autocomplete=\"current-password\">\n        </div>\n        <button class=\"a-btn a-btn-primary\" type=\"submit\" style=\"width:100%;margin-top:8px;padding:10px\">\n            Se connecter\n        </button>\n    </form>\n</div>\n";
return out;
}

export function admin_dashboard(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $products=ctx["products"];
let $ordersNew=ctx["ordersNew"];
let $ordersTotal=ctx["ordersTotal"];
let $revenue=ctx["revenue"];
let $recentOrders=ctx["recentOrders"];
let $o=ctx["o"];
let $statusClass=ctx["statusClass"];
let $statusLabels=ctx["statusLabels"];
out+="\n<!-- Stats -->\n<div class=\"a-stats\">\n    <div class=\"a-stat\">\n        <div class=\"a-stat-icon orange\" style=\"float:right\">\n            <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z\"/><line x1=\"7\" y1=\"7\" x2=\"7.01\" y2=\"7\"/></svg>\n        </div>\n        <div class=\"a-stat-label\">Produits</div>\n        <div class=\"a-stat-value\">";
out+=string($products);
out+="</div>\n        <div class=\"a-stat-sub\"><a href=\"products.php\">Gérer →</a></div>\n    </div>\n    <div class=\"a-stat\">\n        <div class=\"a-stat-icon blue\" style=\"float:right\">\n            <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z\"/><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><path d=\"M16 10a4 4 0 01-8 0\"/></svg>\n        </div>\n        <div class=\"a-stat-label\">Nouvelles commandes</div>\n        <div class=\"a-stat-value\">";
out+=string($ordersNew);
out+="</div>\n        <div class=\"a-stat-sub\"><a href=\"orders.php\">Voir →</a></div>\n    </div>\n    <div class=\"a-stat\">\n        <div class=\"a-stat-icon green\" style=\"float:right\">\n            <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n        </div>\n        <div class=\"a-stat-label\">Total commandes</div>\n        <div class=\"a-stat-value\">";
out+=string($ordersTotal);
out+="</div>\n        <div class=\"a-stat-sub\">Toutes statuts</div>\n    </div>\n    <div class=\"a-stat\">\n        <div class=\"a-stat-icon red\" style=\"float:right\">\n            <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"23\"/><path d=\"M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6\"/></svg>\n        </div>\n        <div class=\"a-stat-label\">Chiffre d'affaires</div>\n        <div class=\"a-stat-value\" style=\"font-size:1.3rem\">";
out+=string(money($revenue));
out+="</div>\n        <div class=\"a-stat-sub\">Confirmé + Livré</div>\n    </div>\n</div>\n\n<!-- Quick actions -->\n<div style=\"display:flex;gap:10px;margin-bottom:24px;flex-wrap:wrap\">\n    <a href=\"products.php?new=1\" class=\"a-btn a-btn-primary\">\n        <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"/><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n        Ajouter un produit\n    </a>\n    <a href=\"orders.php\" class=\"a-btn a-btn-secondary\">Voir toutes les commandes</a>\n</div>\n\n<!-- Recent orders -->\n<div class=\"a-card\">\n    <div class=\"a-card-head\">\n        <div>\n            <h2>Commandes récentes</h2>\n        </div>\n        <a href=\"orders.php\" class=\"a-btn a-btn-ghost a-btn-sm\">Voir tout →</a>\n    </div>\n    <div class=\"a-table-wrap\">\n        <table class=\"a-table\">\n            <thead>\n                <tr>\n                    <th>#</th>\n                    <th>Client</th>\n                    <th>Ville</th>\n                    <th>Total</th>\n                    <th>Statut</th>\n                    <th>Date</th>\n                    <th></th>\n                </tr>\n            </thead>\n            <tbody>\n                ";
if(truth(!truth($recentOrders))){
out+="                    <tr><td colspan=\"7\" style=\"text-align:center;color:var(--a-muted);padding:28px\">Aucune commande pour le moment.</td></tr>\n                ";
}
out+="                ";
for(const __entry18 of entries($recentOrders)){$o=__entry18[1];
out+="                    <tr>\n                        <td><strong>#";
out+=string(int(($o)?.["id"]));
out+="</strong></td>\n                        <td>";
out+=string(e(($o)?.["customer_name"]));
out+="<br><span style=\"color:var(--a-muted);font-size:.78rem\">";
out+=string(e(($o)?.["phone"]));
out+="</span></td>\n                        <td>";
out+=string(e(($o)?.["city"]));
out+="</td>\n                        <td><strong>";
out+=string(money(($o)?.["total"]));
out+="</strong></td>\n                        <td><span class=\"a-badge ";
out+=string(e((($statusClass)?.[($o)?.["status"]]??"")));
out+="\">";
out+=string(e((($statusLabels)?.[($o)?.["status"]]??($o)?.["status"])));
out+="</span></td>\n                        <td style=\"color:var(--a-muted);font-size:.82rem\">";
out+=string(e(substr(($o)?.["created_at"],0,16)));
out+="</td>\n                        <td><a href=\"orders.php\" class=\"a-btn a-btn-ghost a-btn-sm\">Détails</a></td>\n                    </tr>\n                ";
}
out+="            </tbody>\n        </table>\n    </div>\n</div>\n\n";
return out;
}

export function admin_products(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $showForm=ctx["showForm"];
let $isEdit=ctx["isEdit"];
let $editing=ctx["editing"];
let $pubStatus=ctx["pubStatus"];
let $categories=ctx["categories"];
let $cat=ctx["cat"];
let $products=ctx["products"];
let $productSearch=ctx["productSearch"];
let $p=ctx["p"];
let $image=ctx["image"];
if(truth($showForm)){
$isEdit=truth($editing);
$pubStatus=(truth((truth($editing)&&truth(($editing)?.["featured"])))?"published":"draft");
out+="<!-- Breadcrumb -->\n<div class=\"a-breadcrumb\">\n    <a href=\"dashboard.php\">Catalogue</a>\n    <span class=\"sep\">›</span>\n    <a href=\"products.php\">Produits</a>\n    <span class=\"sep\">›</span>\n    <span class=\"current\">";
out+=string((truth($isEdit)?"Modifier le produit":"Ajouter un produit"));
out+="</span>\n</div>\n\n<!-- Page heading -->\n<div class=\"a-page-head\">\n    <div>\n        <h1>";
out+=string((truth($isEdit)?"Modifier le produit":"Ajouter un produit"));
out+="</h1>\n        <p>Renseignez les détails de votre parfum, ses photos et ses variantes.</p>\n    </div>\n    <a href=\"products.php\" class=\"a-btn a-btn-secondary\">\n        <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"19\" y1=\"12\" x2=\"5\" y2=\"12\"/><polyline points=\"12 19 5 12 12 5\"/></svg>\n        Retour aux produits\n    </a>\n</div>\n\n<form method=\"post\" enctype=\"multipart/form-data\" id=\"product-form\">\n    ";
out+=string(csrf_field());
out+="    <input type=\"hidden\" name=\"action\" value=\"save\">\n    <input type=\"hidden\" name=\"id\" value=\"";
out+=string(int((($editing)?.["id"]??0)));
out+="\">\n    ";
if(truth($editing)){
out+="<input type=\"hidden\" name=\"edit_version\" value=\"";
out+=string(e(($editing)?.["updated_at"]));
out+="\"><input type=\"hidden\" name=\"original_stock\" value=\"";
out+=string(int(($editing)?.["stock"]));
out+="\">";
}
out+="\n    <div class=\"a-form-layout\">\n\n        <!-- ── Left column ───────────────────── -->\n        <div class=\"a-form-col\">\n\n            <!-- Product info card -->\n            <div class=\"a-card\">\n                <div class=\"a-card-head\">\n                    <div>\n                        <h2>Informations du produit</h2>\n                        <p>Les champs marqués d'un astérisque (*) sont obligatoires.</p>\n                    </div>\n                </div>\n                <div class=\"a-card-body\">\n                    <div class=\"a-two-col\">\n                        <div class=\"a-field\">\n                            <label for=\"name\">Nom du produit <span class=\"req\">*</span></label>\n                            <input id=\"name\" name=\"name\" class=\"a-input\"\n                                   placeholder=\"Ex: Oud Royal Intense\"\n                                   value=\"";
out+=string(e((($editing)?.["name"]??"")));
out+="\" required>\n                        </div>\n                        <div class=\"a-field\">\n                            <label for=\"category_id\">Catégorie <span class=\"req\">*</span></label>\n                            <select id=\"category_id\" name=\"category_id\" class=\"a-select\" required>\n                                <option value=\"\">Sélectionner une catégorie</option>\n                                ";
for(const __entry19 of entries($categories)){$cat=__entry19[1];
out+="                                    <option value=\"";
out+=string(int(($cat)?.["id"]));
out+="\"\n                                        ";
out+=string((truth((int((($editing)?.["category_id"]??0))===int(($cat)?.["id"])))?"selected":""));
out+=">\n                                        ";
out+=string(e(($cat)?.["name"]));
out+="                                    </option>\n                                ";
}
out+="                            </select>\n                        </div>\n                    </div>\n\n                    <div class=\"a-field\" style=\"margin-top:14px\">\n                        <label for=\"description\">\n                            Description <span class=\"optional\">(optionnel)</span>\n                            <span style=\"float:right;font-weight:400;color:var(--a-muted)\" id=\"desc-count\">0 / 600</span>\n                        </label>\n                        <textarea id=\"description\" name=\"description\" class=\"a-textarea\" maxlength=\"600\"\n                                  placeholder=\"Décrivez les notes olfactives (tête, cœur, fond), la tenue et l'occasion idéale pour porter ce parfum...\">";
out+=string(e((($editing)?.["description"]??"")));
out+="</textarea>\n                    </div>\n\n                    <div class=\"a-two-col\" style=\"margin-top:14px\">\n                        <div class=\"a-field\">\n                            <label for=\"price\">Prix (";
out+=string(e(CURRENCY));
out+=") <span class=\"req\">*</span></label>\n                            <input id=\"price\" name=\"price\" class=\"a-input\" type=\"number\"\n                                   step=\"0.01\" min=\"0.01\" placeholder=\"0,00\"\n                                   value=\"";
out+=string(e(String((($editing)?.["price"]??""))));
out+="\" required>\n                        </div>\n                        <div class=\"a-field\">\n                            <label for=\"stock\">Stock disponible</label>\n                            <input id=\"stock\" name=\"stock\" class=\"a-input\" type=\"number\"\n                                   min=\"0\" value=\"";
out+=string(int((($editing)?.["stock"]??0)));
out+="\">\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n            <!-- Images card -->\n            <div class=\"a-card\">\n                <div class=\"a-card-head\">\n                    <div>\n                        <h2>Images du produit</h2>\n                        <p>La première image est utilisée comme photo principale dans la boutique.</p>\n                    </div>\n                </div>\n                <div class=\"a-card-body\">\n                    ";
if(truth(!truth(!truth(($editing)?.["image"])))){
out+="                        <div class=\"a-img-preview\" style=\"margin-bottom:12px\">\n                            <div class=\"a-img-thumb\">\n                                <img src=\"../";
out+=string(e(product_image(($editing)?.["image"])));
out+="\" alt=\"\">\n                            </div>\n                        </div>\n                        <label style=\"display:inline-flex;align-items:center;gap:6px;font-size:.82rem;color:var(--a-muted);cursor:pointer;margin-bottom:12px\">\n                            <input type=\"checkbox\" name=\"remove_image\" value=\"1\"> Supprimer l'image actuelle\n                        </label>\n                    ";
}
out+="                    <div class=\"a-dropzone\">\n                        <input type=\"file\" name=\"image\" accept=\"image/jpeg,image/png,image/webp\">\n                        <div class=\"a-dropzone-icon\">\n                            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><polyline points=\"21 15 16 10 5 21\"/></svg>\n                        </div>\n                        <p>Déposez votre image ici ou cliquez pour parcourir</p>\n                        <small>JPG, PNG ou WebP • 3 Mo maximum • Une seule image par produit</small>\n                    </div>\n                    <div class=\"a-img-preview\" id=\"new-preview\"></div>\n                </div>\n            </div>\n\n        </div><!-- /left col -->\n\n        <!-- ── Right column ──────────────────── -->\n        <div class=\"a-form-col\">\n\n            <!-- Publication status -->\n            <div class=\"a-card\">\n                <div class=\"a-card-head\"><h2>Visibilité & mise en avant</h2></div>\n                <div class=\"a-card-body\">\n                    <div class=\"publish-controls\"><label><input type=\"checkbox\" name=\"is_active\" value=\"1\" ";
out+=string((truth((truth(!truth($editing))||truth(!truth(!truth(($editing)?.["is_active"])))))?"checked":""));
out+="> Visible dans la boutique</label><label><input type=\"checkbox\" name=\"is_demo\" value=\"1\" ";
out+=string((truth((truth($editing)&&truth(is_demo_product($editing))))?"checked":""));
out+="> Aperçu uniquement (non commandable)</label><p class=\"a-toggle-status-note\">Un produit masqué reste dans votre catalogue administratif. Les exemples ne sont jamais commandables.</p></div>\n                    <div class=\"a-toggle-group\">\n                        <input type=\"radio\" id=\"pub_draft\" name=\"publish_status\" value=\"draft\"\n                               ";
out+=string((truth(($pubStatus==="draft"))?"checked":""));
out+=">\n                        <label for=\"pub_draft\">Catalogue</label>\n                        <input type=\"radio\" id=\"pub_published\" name=\"publish_status\" value=\"published\"\n                               ";
out+=string((truth(($pubStatus==="published"))?"checked":""));
out+=">\n                        <label for=\"pub_published\">En vedette</label>\n                    </div>\n                    <p class=\"a-toggle-status-note\" id=\"status-note\">\n                        ";
out+=string((truth(($pubStatus==="published"))?"Ce produit apparaîtra également dans les sélections de la page d’accueil.":"Ce produit restera visible dans la boutique, sans mise en avant sur l’accueil."));
out+="                    </p>\n                </div>\n            </div>\n\n            <!-- Live preview -->\n            <div class=\"a-card\">\n                <div class=\"a-card-head\">\n                    <h2>Aperçu client</h2>\n                    <span style=\"font-size:.72rem;color:var(--a-muted)\">Temps réel</span>\n                </div>\n                <div class=\"a-card-body\" style=\"padding:0\">\n                    <div class=\"a-preview-box\">\n                        <div class=\"a-preview-box-header\">\n                            <span>Boutique</span>\n                            <span class=\"a-preview-status ";
out+=string((truth(($pubStatus==="published"))?"published":""));
out+="\" id=\"preview-badge\">\n                                ";
out+=string((truth(($pubStatus==="published"))?"En vedette":"Catalogue"));
out+="                            </span>\n                        </div>\n                        <div class=\"a-preview-img-placeholder\">\n                            <svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><polyline points=\"21 15 16 10 5 21\"/></svg>\n                        </div>\n                        <div style=\"padding:12px 14px\">\n                            <div id=\"preview-name\" style=\"font-weight:600;font-size:.88rem;color:var(--a-ink)\">";
out+=string(e((($editing)?.["name"]??"Nom du produit")));
out+="</div>\n                            <div id=\"preview-price\" style=\"color:var(--a-orange);font-weight:700;font-size:.88rem;margin-top:4px\">";
out+=string(money((($editing)?.["price"]??0)));
out+="</div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n        </div><!-- /right col -->\n    </div><!-- /form-layout -->\n</form>\n\n<!-- Sticky action bar -->\n<div class=\"a-action-bar\">\n    <a href=\"products.php\" class=\"a-btn a-btn-ghost\">Annuler</a>\n    <button form=\"product-form\" type=\"submit\" class=\"a-btn a-btn-secondary\" onclick=\"document.querySelector('[name=publish_status][value=draft]').checked=true\">\n        Enregistrer\n    </button>\n    <button form=\"product-form\" type=\"submit\" class=\"a-btn a-btn-primary\" onclick=\"document.querySelector('[name=publish_status][value=published]').checked=true\">\n        <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n        Enregistrer en vedette\n    </button>\n</div>\n\n<script>\n// Live preview name + price\nvar nameInp  = document.getElementById('name');\nvar priceInp = document.getElementById('price');\nvar prevName  = document.getElementById('preview-name');\nvar prevPrice = document.getElementById('preview-price');\nvar prevBadge = document.getElementById('preview-badge');\nif(nameInp && prevName) nameInp.addEventListener('input',function(){ prevName.textContent = nameInp.value || 'Nom du produit'; });\nif(priceInp && prevPrice) priceInp.addEventListener('input',function(){\n    var v = parseFloat(priceInp.value)||0;\n    prevPrice.textContent = v.toFixed(2).replace('.',',')+' ";
out+=string(e(CURRENCY));
out+="';\n});\n// Update badge\ndocument.querySelectorAll('input[name=publish_status]').forEach(function(r){\n    r.addEventListener('change',function(){\n        if(prevBadge){\n            prevBadge.textContent = r.value==='published'?'En vedette':'Catalogue';\n            prevBadge.className   = 'a-preview-status'+(r.value==='published'?' published':'');\n        }\n    });\n});\n</script>\n\n";
}else{
out+="\n<!-- Page heading -->\n<div class=\"a-page-head\">\n    <div>\n        <h1>Produits <span style=\"font-size:1rem;font-weight:400;color:var(--a-muted)\">(";
out+=string(count($products));
out+=")</span></h1>\n        <p>Gérez votre catalogue de parfums.";
out+=string((truth(($productSearch!==""))?(string((string(" Recherche : « ")+string(e($productSearch))))+string(" »")):""));
out+="</p>\n    </div>\n    <a href=\"products.php?new=1\" class=\"a-btn a-btn-primary\">\n        <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"/><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n        Ajouter un produit\n    </a>\n</div>\n\n";
if(truth(($productSearch!==""))){
out+="<div style=\"margin-bottom:14px\"><a class=\"a-btn a-btn-secondary a-btn-sm\" href=\"products.php\">Effacer la recherche ×</a></div>\n";
}
out+="<div class=\"a-card\">\n    <div class=\"a-table-wrap\">\n        <table class=\"a-table\">\n            <thead>\n                <tr>\n                    <th>#</th>\n                    <th>Produit</th>\n                    <th>Catégorie</th>\n                    <th>Prix</th>\n                    <th>Stock</th>\n                    <th>Statut</th>\n                    <th>Actions</th>\n                </tr>\n            </thead>\n            <tbody>\n                ";
if(truth(!truth($products))){
out+="                    <tr><td colspan=\"7\" style=\"text-align:center;color:var(--a-muted);padding:28px\">Aucun produit. <a href=\"products.php?new=1\">Ajouter le premier →</a></td></tr>\n                ";
}
out+="                ";
for(const __entry20 of entries($products)){$p=__entry20[1];
out+="                    <tr>\n                        <td style=\"color:var(--a-muted)\">";
out+=string(int(($p)?.["id"]));
out+="</td>\n                        <td>\n                            <div class=\"a-prod-cell\">\n                                ";
$image=product_image(($p)?.["image"]);
out+="                                ";
if(truth(($image!==""))){
out+="                                    <img class=\"a-prod-thumb\" src=\"../";
out+=string(e($image));
out+="\" alt=\"\">\n                                ";
}
out+="                                <div>\n                                    <div class=\"a-prod-name\">";
out+=string(e(($p)?.["name"]));
out+="</div>\n                                    <div class=\"a-prod-cat\">";
out+=string(e(($p)?.["cat_name"]));
out+="</div>\n                                </div>\n                            </div>\n                        </td>\n                        <td>";
out+=string(e(($p)?.["cat_name"]));
out+="</td>\n                        <td><strong>";
out+=string(money(($p)?.["price"]));
out+="</strong></td>\n                        <td>\n                            ";
if(truth((int(($p)?.["stock"])<=0))){
out+="                                <span style=\"color:var(--a-red);font-weight:600\">Rupture</span>\n                            ";
}else{
if(truth((int(($p)?.["stock"])<=3))){
out+="                                <span style=\"color:#d97706;font-weight:600\">";
out+=string(int(($p)?.["stock"]));
out+=" restants</span>\n                            ";
}else{
out+="                                <span style=\"color:var(--a-green)\">";
out+=string(int(($p)?.["stock"]));
out+="</span>\n                            ";
}
}
out+="                        </td>\n                        <td>\n                            ";
if(truth(!truth(($p)?.["is_active"]))){
out+="<span class=\"a-badge a-badge-cancelled\">Masqué</span>";
}else{
if(truth(is_demo_product($p))){
out+="<span class=\"a-badge a-badge-new\">Aperçu</span>";
}else{
if(truth(($p)?.["featured"])){
out+="                                <span class=\"a-badge a-badge-confirmed\">En vedette</span>\n                            ";
}else{
out+="                                <span class=\"a-badge\" style=\"background:#f3f4f6;color:var(--a-muted)\">Catalogue</span>\n                            ";
}
}
}
out+="                        </td>\n                        <td>\n                            <div style=\"display:flex;gap:6px;align-items:center\">\n                                <a href=\"products.php?edit=";
out+=string(int(($p)?.["id"]));
out+="\" class=\"a-btn a-btn-secondary a-btn-sm\">Modifier</a>\n                                <form method=\"post\" style=\"display:inline\" data-confirm=\"Archiver ce produit et le masquer de la boutique ?\">\n                                    ";
out+=string(csrf_field());
out+="                                    <input type=\"hidden\" name=\"action\" value=\"delete\">\n                                    <input type=\"hidden\" name=\"id\" value=\"";
out+=string(int(($p)?.["id"]));
out+="\">\n                                    <button class=\"a-btn a-btn-danger a-btn-sm\" type=\"submit\">Archiver</button>\n                                </form>\n                            </div>\n                        </td>\n                    </tr>\n                ";
}
out+="            </tbody>\n        </table>\n    </div>\n</div>\n\n<script>\ndocument.querySelectorAll('form[data-confirm]').forEach(function(form){\n    form.addEventListener('submit',function(ev){\n        if(!window.confirm(form.getAttribute('data-confirm'))) ev.preventDefault();\n    });\n});\n</script>\n\n";
}
return out;
}

export function admin_orders(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $orders=ctx["orders"];
let $filter=ctx["filter"];
let $statusLabels=ctx["statusLabels"];
let $key=ctx["key"];
let $label=ctx["label"];
let $o=ctx["o"];
let $items=ctx["items"];
let $itemsByOrder=ctx["itemsByOrder"];
let $statusClass=ctx["statusClass"];
let $item=ctx["item"];
out+="\n<!-- Page heading -->\n<div class=\"a-page-head\">\n    <div>\n        <h1>Commandes <span style=\"font-size:1rem;font-weight:400;color:var(--a-muted)\">(";
out+=string(count($orders));
out+=")</span></h1>\n        <p>Gérez et mettez à jour le statut des commandes.</p>\n    </div>\n</div>\n\n<!-- Filter tabs -->\n<div class=\"a-tabs\">\n    <a class=\"a-tab ";
out+=string((truth(($filter===""))?"active":""));
out+="\" href=\"orders.php\">Toutes</a>\n    ";
for(const __entry21 of entries($statusLabels)){$key=__entry21[0];$label=__entry21[1];
out+="        <a class=\"a-tab ";
out+=string((truth(($filter===$key))?"active":""));
out+="\" href=\"orders.php?status=";
out+=string(e($key));
out+="\">";
out+=string(e($label));
out+="</a>\n    ";
}
out+="</div>\n\n<div class=\"a-card\">\n    <div class=\"a-table-wrap\">\n        <table class=\"a-table\">\n            <thead>\n                <tr>\n                    <th>#</th>\n                    <th>Client</th>\n                    <th>Ville</th>\n                    <th>Produits</th>\n                    <th>Total</th>\n                    <th>Statut</th>\n                    <th>Date</th>\n                    <th>Action</th>\n                </tr>\n            </thead>\n            <tbody>\n                ";
if(truth(!truth($orders))){
out+="                    <tr><td colspan=\"8\" style=\"text-align:center;color:var(--a-muted);padding:36px\">Aucune commande";
out+=string((truth($filter)?" pour ce filtre":""));
out+=".</td></tr>\n                ";
}
out+="                ";
for(const __entry22 of entries($orders)){$o=__entry22[1];
$items=(($itemsByOrder)?.[($o)?.["id"]]??[]);
out+="                    <!-- Main row -->\n                    <tr class=\"a-order-row\" onclick=\"toggleOrder(";
out+=string(int(($o)?.["id"]));
out+=")\" title=\"Voir les détails\">\n                        <td><strong>#";
out+=string(int(($o)?.["id"]));
out+="</strong></td>\n                        <td>\n                            <div style=\"font-weight:500\">";
out+=string(e(($o)?.["customer_name"]));
out+="</div>\n                            <div style=\"color:var(--a-muted);font-size:.78rem\">";
out+=string(e(($o)?.["phone"]));
out+="</div>\n                        </td>\n                        <td>";
out+=string(e(($o)?.["city"]));
out+="</td>\n                        <td style=\"color:var(--a-muted);font-size:.82rem\">";
out+=string(count($items));
out+=" article";
out+=string((truth((count($items)>1))?"s":""));
out+="</td>\n                        <td><strong>";
out+=string(money(($o)?.["total"]));
out+="</strong></td>\n                        <td><span class=\"a-badge ";
out+=string(e((($statusClass)?.[($o)?.["status"]]??"")));
out+="\">";
out+=string(e((($statusLabels)?.[($o)?.["status"]]??($o)?.["status"])));
out+="</span></td>\n                        <td style=\"color:var(--a-muted);font-size:.82rem\">";
out+=string(e(substr(($o)?.["created_at"],0,16)));
out+="</td>\n                        <td onclick=\"event.stopPropagation()\">\n                            <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"color:var(--a-muted)\"><polyline points=\"6 9 12 15 18 9\"/></svg>\n                        </td>\n                    </tr>\n                    <!-- Detail row (collapsed) -->\n                    <tr id=\"order-detail-";
out+=string(int(($o)?.["id"]));
out+="\" class=\"a-order-detail\" style=\"display:none\">\n                        <td colspan=\"8\">\n                            <div style=\"display:grid;grid-template-columns:1fr 280px;gap:24px;flex-wrap:wrap\">\n                                <!-- Items table -->\n                                <div>\n                                    <p style=\"font-size:.78rem;font-weight:600;color:var(--a-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px\">Articles commandés</p>\n                                    <table class=\"a-table\" style=\"border:1px solid var(--a-border)\">\n                                        <thead><tr><th>Produit</th><th>Qté</th><th>Prix unitaire</th><th>Sous-total</th></tr></thead>\n                                        <tbody>\n                                            ";
for(const __entry23 of entries($items)){$item=__entry23[1];
out+="                                                <tr>\n                                                    <td>";
out+=string(e(($item)?.["product_name"]));
out+="</td>\n                                                    <td>";
out+=string(int(($item)?.["quantity"]));
out+="</td>\n                                                    <td>";
out+=string(money(($item)?.["unit_price"]));
out+="</td>\n                                                    <td>";
out+=string(money((($item)?.["unit_price"]*($item)?.["quantity"])));
out+="</td>\n                                                </tr>\n                                            ";
}
out+="                                        </tbody>\n                                    </table>\n                                    <p style=\"margin-top:8px;font-size:.82rem;color:var(--a-muted)\">\n                                        Adresse : ";
out+=string(e(($o)?.["address"]));
out+=", ";
out+=string(e(($o)?.["city"]));
out+="                                        ";
if(truth(($o)?.["notes"])){
out+=" — ";
out+=string(e(($o)?.["notes"]));
}
out+="                                    </p>\n                                </div>\n                                <!-- Status form -->\n                                <div>\n                                    <p style=\"font-size:.78rem;font-weight:600;color:var(--a-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px\">Mettre à jour le statut</p>\n                                    <form method=\"post\">\n                                        ";
out+=string(csrf_field());
out+="                                        <input type=\"hidden\" name=\"id\" value=\"";
out+=string(int(($o)?.["id"]));
out+="\">\n                                        <select name=\"status\" class=\"a-select\" style=\"margin-bottom:10px\">\n                                            ";
for(const __entry24 of entries($statusLabels)){$key=__entry24[0];$label=__entry24[1];
if(truth(!truth(in_array($key,order_allowed_statuses(($o)?.["status"]),true)))){
continue;
}
out+="                                                <option value=\"";
out+=string(e($key));
out+="\" ";
out+=string((truth((($o)?.["status"]===$key))?"selected":""));
out+=">";
out+=string(e($label));
out+="</option>\n                                            ";
}
out+="                                        </select>\n                                        <button class=\"a-btn a-btn-primary\" style=\"width:100%\" type=\"submit\">Enregistrer</button>\n                                    </form>\n                                </div>\n                            </div>\n                        </td>\n                    </tr>\n                ";
}
out+="            </tbody>\n        </table>\n    </div>\n</div>\n\n<script>\nfunction toggleOrder(id){\n    var row = document.getElementById('order-detail-'+id);\n    if(row) row.style.display = row.style.display === 'none' ? 'table-row' : 'none';\n}\n</script>\n\n";
return out;
}

export function admin_settings(ctx: ViewContext): string {
 const {string,truth,entries,int,e,product_image,url,t,is_demo_product,money,csrf_field,in_array,is_string,whatsapp_link,date,array_sum,cart,is_ar,http_build_query,array_merge,array_diff_key,flash_take,sprintf,max,min,number_format,preg_replace,nl2br,array_filter,count,substr,SITE_TAGLINE,SITE_NAME,FREE_DELIVERY_THRESHOLD,CONTACT_PHONE,CONTACT_EMAIL,CURRENCY,order_allowed_statuses,adminFooter}=helpers(ctx);
 let out="";
 let $_SESSION=ctx["_SESSION"];
out+="\n<div class=\"a-page-head\">\n    <div>\n        <h1>Paramètres</h1>\n        <p>Gérez votre compte administrateur.</p>\n    </div>\n</div>\n\n<div class=\"a-form-layout\" style=\"grid-template-columns:1fr 300px\">\n    <div class=\"a-card\">\n        <div class=\"a-card-head\"><h2>Changer le mot de passe</h2></div>\n        <div class=\"a-card-body\">\n            <form method=\"post\">\n                ";
out+=string(csrf_field());
out+="                <div class=\"a-field\">\n                    <label for=\"username\">Identifiant administrateur <span class=\"req\">*</span></label>\n                    <input id=\"username\" name=\"username\" type=\"text\" class=\"a-input\"\n                           value=\"";
out+=string(e((($_SESSION)?.["admin_username"]??"admin")));
out+="\" required maxlength=\"60\">\n                </div>\n                <div class=\"a-field\">\n                    <label for=\"new_password\">Nouveau mot de passe <span class=\"req\">*</span></label>\n                    <input id=\"new_password\" name=\"new_password\" type=\"password\" class=\"a-input\"\n                           placeholder=\"8 caractères minimum\" required minlength=\"8\">\n                </div>\n                <div class=\"a-field\" style=\"margin-top:14px\">\n                    <label for=\"confirm_password\">Confirmer le mot de passe <span class=\"req\">*</span></label>\n                    <input id=\"confirm_password\" name=\"confirm_password\" type=\"password\" class=\"a-input\"\n                           placeholder=\"Répétez le mot de passe\" required>\n                </div>\n                <div style=\"margin-top:18px\">\n                    <button class=\"a-btn a-btn-primary\" type=\"submit\">Enregistrer le nouveau mot de passe</button>\n                </div>\n            </form>\n        </div>\n    </div>\n\n    <div class=\"a-card\">\n        <div class=\"a-card-head\"><h2>Infos du compte</h2></div>\n        <div class=\"a-card-body\">\n            <p style=\"font-size:.88rem;color:var(--a-muted)\">Connecté en tant que :</p>\n            <p style=\"font-weight:600;margin-top:4px\">";
out+=string(e((($_SESSION)?.["admin_username"]??"admin")));
out+="</p>\n            <div style=\"margin-top:16px\">\n                <a href=\"logout.php\" class=\"a-btn a-btn-danger a-btn-sm\">Se déconnecter</a>\n            </div>\n        </div>\n    </div>\n</div>\n\n";
return out;
}
