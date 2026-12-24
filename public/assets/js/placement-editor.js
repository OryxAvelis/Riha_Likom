(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const model = JSON.parse($('placement-data').textContent);
  const products = new Map(model.products.map(p => [p.id, p]));
  const saved = {home:[...model.home],shop:[...model.shop]};
  let draft={home:[...saved.home],shop:[...saved.shop]}, page='home', viewport=window.innerWidth<=800?'mobile':'desktop', selected=products.has(model.selectedId)?model.selectedId:null, position=0, frameReady=false, submitting=false;
  const frame=$('store-frame'), frameViewport=$('frame-viewport');
  const live=$('announcement');
  const safe=(v)=>typeof v==='string'?v:'';
  const add=(parent,tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;parent.append(node);return node;};
  const max=()=>page==='home'?4:Math.max(1,draft.shop.length);
  const dirty=()=>JSON.stringify(draft)!==JSON.stringify(saved);
  const msg=(text)=>{live.textContent=text;};
  const label=(id)=>products.get(id)?.name||'Parfum';
  const cleanDrag=(data)=>{const m=String(data||'').match(/^riha:(\d+)$/);const id=m?Number(m[1]):0;return products.has(id)?id:null;};
  function selectProduct(id){
    if(!products.has(id))return;
    selected=id;
    const here=draft[page].indexOf(id);position=here>=0?here:Math.min(draft[page].length,max()-1);
    renderCatalog();renderInspector();renderSlots(false);
    msg(label(id)+' sélectionné. Cliquez sur une place.');
  }
  function renderCatalog(){
    const q=$('product-search').value.toLocaleLowerCase().trim(),list=$('catalog-list');
    list.replaceChildren();
    const visible=model.products.filter(p=>(p.name+' '+p.category).toLocaleLowerCase().includes(q));
    $('product-count').textContent=visible.length;
    for(const p of visible){
      const card=add(list,'button','pe-product');
      card.type='button';card.draggable=true;card.dataset.productId=p.id;
      card.setAttribute('aria-pressed',String(p.id===selected));card.setAttribute('aria-label','Sélectionner '+p.name);
      const img=add(card,'img');img.src=safe(p.image);img.alt='';img.loading='lazy';img.draggable=false;
      const copy=add(card,'span');add(copy,'strong',null,p.name);const here=draft[page].indexOf(p.id);add(copy,'small',null,p.price+(here>=0?' · position '+String(here+1).padStart(2,'0'):''));
      add(card,'span','pe-grip',p.id===selected?'✓':'›').setAttribute('aria-hidden','true');
      card.addEventListener('click',()=>{selectProduct(p.id);if(window.innerWidth<=800)$('preview-panel').scrollIntoView({block:'start',behavior:'auto'});});
      card.addEventListener('dragstart',ev=>{
        // Keep the drag source mounted until the drop; re-rendering during drag cancels it in Chromium.
        ev.dataTransfer.setData('text/plain','riha:'+p.id);ev.dataTransfer.effectAllowed='move';selected=p.id;position=Math.min(draft[page].length,max()-1);
        list.querySelectorAll('.pe-product').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.productId)===selected)));
        renderInspector();
      });
      card.addEventListener('dragend',()=>renderSlots(false));
    }
    if(!visible.length)add(list,'div','pe-no-products','Aucun parfum trouvé.');
  }
  function renderInspector(){
    const positions=$('position-select');positions.replaceChildren();
    position=Math.max(0,Math.min(max()-1,position));
    for(let i=0;i<max();i++){const product=draft[page][i];positions.add(new Option(String(i+1).padStart(2,'0')+(product?' · '+label(product):' · libre'),String(i)));}
    positions.value=String(position);
    const box=$('selection-box');box.replaceChildren();const p=products.get(selected);
    if(p){const img=add(box,'img');img.src=p.image;img.alt='';const info=add(box,'div');add(info,'strong',null,p.name);add(info,'small',null,p.price+' · '+p.category);}
    else add(box,'span','pe-empty-selection','Choisissez un parfum.');
    const current=selected===null?-1:draft[page].indexOf(selected);
    $('place-product').disabled=!p;
    $('remove-product').hidden=!(page==='home'&&current>=0);
    $('next-instruction').classList.toggle('has-selection',!!p);
    $('next-title').textContent=p?'Cliquez sur la place souhaitée.':'Commencez par choisir un parfum.';
    $('placement-info').textContent=p?(page==='home'&&current<0&&draft.home.length===4?'La case choisie sera remplacée par ce parfum.':current>=0?'Ce parfum est actuellement en place '+(current+1)+'. Choisissez une autre place.':'Choisissez une place libre ou une carte.'):'Ensuite, cliquez sur une place numérotée ci-dessous.';
    $('clear-selection').hidden=!p;
    $('step-page').classList.toggle('pe-step-active',!p);
    $('step-product').classList.toggle('pe-step-active',!p);
    $('step-position').classList.toggle('pe-step-active',!!p);
    const quick=$('quick-positions');quick.replaceChildren();quick.hidden=page!=='home';
    $('manual-position').hidden=page!=='shop';
    if(page==='home'){
      for(let i=0;i<4;i++){const id=draft.home[i],slot=add(quick,'button','pe-quick-slot');slot.type='button';slot.disabled=!p||i>draft.home.length;slot.classList.toggle('pe-quick-current',id===selected);slot.setAttribute('aria-label','Choisir la place '+(i+1)+(id?' : '+label(id):' : libre'));add(slot,'span','pe-quick-num',String(i+1));add(slot,'span','pe-quick-label',id?label(id):'Place libre');slot.addEventListener('click',()=>assign(selected,i));}
    }
    $('view-store').href='/index.php?page='+(page==='home'?'home':'shop');
    $('draft-status').classList.toggle('dirty',dirty());$('draft-status').lastElementChild.textContent=dirty()?'Non enregistré':'À jour';$('save-help').textContent=dirty()?'C’est prêt ! Enregistrez pour appliquer votre nouvel ordre.':'Vos changements apparaîtront après enregistrement.';
    $('undo').disabled=!dirty();$('publish').disabled=!dirty();$('home-order').value=JSON.stringify(model.homeCustomized||JSON.stringify(draft.home)!==JSON.stringify(saved.home)?draft.home:null);$('shop-order').value=JSON.stringify(model.shopCustomized||JSON.stringify(draft.shop)!==JSON.stringify(saved.shop)?draft.shop:null);
  }
  function assign(id,target){
    if(!products.has(id)||page==='shop'&&!draft.shop.includes(id))return;
    const list=draft[page],current=list.indexOf(id);
    const limit=page==='home'?Math.min(3,list.length):Math.max(0,list.length-1);
    target=Math.max(0,Math.min(limit,target));
    if(current>=0){
      if(current!==target){list.splice(current,1);list.splice(Math.min(target,list.length),0,id);}
    }else if(page==='home'){
      if(list.length===4)list[target]=id;
      else list.splice(Math.min(target,list.length),0,id);
    }
    selected=id;position=draft[page].indexOf(id);
    renderAll(false);
    $('next-title').textContent='✓ '+label(id)+' est en place '+String(position+1)+'.';
    $('placement-info').textContent=dirty()?'Enregistrez vos changements ou continuez à organiser vos parfums.':'Ce parfum est déjà à cette place.';
    msg(label(id)+' placé en position '+String(position+1)+'.');
  }
  function remove(){
    if(page!=='home'||selected===null)return;
    const i=draft.home.indexOf(selected);if(i<0)return;draft.home.splice(i,1);position=Math.min(i,draft.home.length);
    renderAll(false);msg(label(selected)+' retiré de la section. Le produit reste disponible dans la boutique.');
  }
  const iframeStyle=`html{overflow:auto;scroll-behavior:auto!important}body{margin:0}.product-card a,.product-card button,.product-card input{pointer-events:none}.favorite-button{display:none!important}.pe-edit-grid{align-items:stretch}.pe-edit-slot{position:relative;min-width:0;border:2px dashed transparent;border-radius:13px;display:flex;flex-direction:column;padding:26px 3px 3px;cursor:pointer;transition:background .18s,border-color .18s}.pe-edit-slot:focus-visible,.pe-edit-slot:hover{border-color:#b08d58;background:#f5eee1}.pe-edit-slot.drag-over{border-color:#a77b3f;background:#f7e9cf;box-shadow:0 0 0 3px #b08d5833}.pe-edit-slot.is-target{border-color:#b99a68;border-style:dashed}.pe-edit-slot.is-selected{border-color:#ae8048;background:#f7efe2}.pe-edit-slot .pe-slot-index{position:absolute;top:3px;left:5px;font:700 11px/1.2 system-ui;background:#1d4238;color:#fff;padding:5px 8px;border-radius:18px;z-index:3}.pe-edit-slot.is-empty{min-height:230px;border:2px dashed #c49c64;background:#fcf7ed;display:flex;align-items:center;justify-content:center;padding:26px 12px;text-align:center;color:#966a2c;font:600 15px system-ui}.pe-empty-mark{font-size:30px;display:block}.pe-slot-hint{color:#69776f;font:11px system-ui;margin:7px 0}.pe-edit-slot[draggable=true]{cursor:grab}.pe-edit-slot[draggable=true]:active{cursor:grabbing}.pe-edit-slot>.product-card{display:flex!important;flex-direction:column;flex:1}.pe-edit-slot .product-card-img{height:auto}.pe-editor-iframe-note{background:#183d34;color:#fff;font:700 11px system-ui;text-align:center;padding:8px}`;
  function frameHtml(){
    // srcdoc never executes storefront scripts or posts forms. The app owns the document and product markup.
    return model.frames[page].replace('<head>','<head><base href="/">').replace('</head>','<style>'+iframeStyle+'</style></head>').replace('<main id="main-content">','<div class="pe-editor-iframe-note">APERÇU DE PLACEMENT · Les liens de la boutique sont désactivés dans cet éditeur.</div><main id="main-content">');
  }
  function frameGrid(){
    const doc=frame.contentDocument;if(!doc)return null;
    let root=doc.querySelector(page==='home'?'.featured-section .products-grid':'.shop-page .products-grid');
    if(!root&&page==='shop'){const host=doc.querySelector('.shop-results');if(host){root=doc.createElement('div');root.className='products-grid';host.after(root);doc.querySelector('.shop-page .empty-state')?.remove();}}
    return root;
  }
  function focusZone(){
    const root=frameGrid(),doc=frame.contentDocument;if(root&&doc?.scrollingElement){const head=root.parentElement?.querySelector('.section-heading')||root;const top=head.getBoundingClientRect().top+doc.scrollingElement.scrollTop;doc.scrollingElement.scrollTop=Math.max(0,top-95);}
  }
  function renderSlots(scroll){
    if(!frameReady)return;const root=frameGrid();if(!root)return;
    const doc=frame.contentDocument;const pos=doc.scrollingElement?.scrollTop||0;
    root.classList.add('pe-edit-grid');root.replaceChildren();
    const length=page==='home'?4:draft.shop.length;
    for(let i=0;i<length;i++){
      const id=draft[page][i]||null,slot=doc.createElement('div');
      slot.className='pe-edit-slot'+(id===selected?' is-selected':'')+(!id?' is-empty':'')+(selected!==null&&id!==selected?' is-target':'');
      slot.dataset.position=String(i);if(id)slot.dataset.productId=String(id);
      slot.setAttribute('role','button');slot.setAttribute('tabindex','0');slot.setAttribute('aria-label','Position '+(i+1)+(id?' : '+label(id):' : libre'));
      const pill=doc.createElement('span');pill.className='pe-slot-index';pill.textContent=String(i+1).padStart(2,'0');slot.append(pill);
      if(id&&model.cards[id]){const content=doc.createElement('template');content.innerHTML=model.cards[id];slot.append(content.content);slot.draggable=true;slot.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain','riha:'+id);e.dataTransfer.effectAllowed='move';selected=id;position=i;renderInspector();});}
      else{const inner=doc.createElement('div');inner.innerHTML='<span class="pe-empty-mark" aria-hidden="true">↓</span>Déposer ici';slot.append(inner);}
      slot.addEventListener('dragover',ev=>{ev.preventDefault();ev.dataTransfer.dropEffect='move';slot.classList.add('drag-over');});
      slot.addEventListener('dragleave',ev=>{if(!slot.contains(ev.relatedTarget))slot.classList.remove('drag-over');});
      slot.addEventListener('drop',ev=>{ev.preventDefault();ev.stopPropagation();slot.classList.remove('drag-over');const item=cleanDrag(ev.dataTransfer.getData('text/plain'));if(item!==null)assign(item,i);});
      const activate=ev=>{ev.preventDefault();if(selected!==null&&selected!==id)assign(selected,i);else if(id)selectProduct(id);else{position=i;renderInspector();msg('Sélectionnez un parfum dans la liste.');}};
      slot.addEventListener('click',activate);slot.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')activate(ev);});
      root.append(slot);
    }
    if(length===0){const p=doc.createElement('p');p.textContent='Aucun produit actif. Ajoutez ou rendez visible un produit.';root.append(p);}
    if(scroll)focusZone();else if(doc.scrollingElement)doc.scrollingElement.scrollTop=pos;
  }
  function fit(){
    const target=viewport==='desktop'?1280:390;
    const w=frameViewport.clientWidth,h=frameViewport.clientHeight;const scale=Math.min(w/target,1),scaled=target*scale;
    frame.style.width=target+'px';frame.style.height=Math.round(h/scale)+'px';frame.style.left=Math.max(0,(w-scaled)/2)+'px';frame.style.transform='scale('+scale+')';
  }
  function loadFrame(){
    frameReady=false;frame.srcdoc=frameHtml();
  }
  frame.addEventListener('load',()=>{
    frameReady=true;
    const doc=frame.contentDocument;
    doc.addEventListener('click',ev=>{if(ev.target.closest('a,button,input,select'))ev.preventDefault();});
    doc.addEventListener('submit',ev=>ev.preventDefault());
    fit();renderSlots(true);
  });
  function setPage(next){
    if(next===page||!['home','shop'].includes(next))return;
    page=next;position=selected!==null&&draft[page].includes(selected)?draft[page].indexOf(selected):0;
    $('page-home').setAttribute('aria-pressed',String(page==='home'));$('page-shop').setAttribute('aria-pressed',String(page==='shop'));
    renderCatalog();renderInspector();loadFrame();msg('Page '+(page==='home'?'Accueil':'Boutique')+'.');
  }
  function renderAll(scroll){renderCatalog();renderInspector();renderSlots(scroll);}
  $('product-search').addEventListener('input',renderCatalog);
  $('clear-selection').addEventListener('click',()=>{selected=null;renderAll(false);$('product-search').focus();msg('Choisissez un autre parfum.');});
  $('page-home').addEventListener('click',()=>setPage('home'));$('page-shop').addEventListener('click',()=>setPage('shop'));
  $('position-select').addEventListener('change',ev=>{position=Number(ev.target.value);renderInspector();});
  $('place-product').addEventListener('click',()=>{if(selected!==null)assign(selected,position);});
  $('remove-product').addEventListener('click',remove);
  $('focus-zone').addEventListener('click',focusZone);
  $('undo').addEventListener('click',()=>{draft={home:[...saved.home],shop:[...saved.shop]};position=0;renderAll(true);msg('Brouillon annulé. La disposition publiée est restaurée.');});
  for(const mode of ['desktop','mobile'])$(mode+'-toggle').addEventListener('click',()=>{viewport=mode;$('desktop-toggle').setAttribute('aria-pressed',String(mode==='desktop'));$('mobile-toggle').setAttribute('aria-pressed',String(mode==='mobile'));fit();focusZone();msg('Aperçu '+(mode==='desktop'?'bureau':'mobile')+'.');});
  $('publish-form').addEventListener('submit',ev=>{if(!dirty()){ev.preventDefault();return;}submitting=true;renderInspector();$('publish').disabled=true;$('publish').textContent='Enregistrement…';});
  window.addEventListener('beforeunload',ev=>{if(dirty()&&!submitting){ev.preventDefault();ev.returnValue='';}});
  $('desktop-toggle').setAttribute('aria-pressed',String(viewport==='desktop'));$('mobile-toggle').setAttribute('aria-pressed',String(viewport==='mobile'));new ResizeObserver(fit).observe(frameViewport);renderCatalog();renderInspector();loadFrame();
})();
