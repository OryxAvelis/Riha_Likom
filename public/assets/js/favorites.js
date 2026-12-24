(() => {
  const dialog = document.getElementById('favorites-dialog');
  const opener = document.querySelector('[data-favorite-open]');
  const list = document.querySelector('[data-favorite-list]');
  const notice = document.querySelector('[data-favorite-announcement]');
  const counter = document.querySelector('[data-favorite-count]');
  if (!dialog || !opener || !list || !dialog.showModal) return;
  const ar = document.documentElement.lang === 'ar';
  const t = (fr, arabic) => ar ? arabic : fr;
  const preview = document.body.classList.contains('preview-page');
  const key = preview ? 'riha-likom:preview-favorites:v1' : 'riha-likom:favorites:v1';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let toastTimer = null, closeTimer = null;
  let toast = null;
  function pop(el) {
    if (!el || reducedMotion.matches) return;
    el.classList.remove('is-popping'); void el.offsetWidth; el.classList.add('is-popping');
    el.addEventListener('animationend', () => el.classList.remove('is-popping'), {once:true});
  }
  function showToast(message) {
    if (!toast) { toast = document.createElement('div'); toast.className='favorites-toast'; toast.setAttribute('aria-hidden','true'); document.body.append(toast); }
    clearTimeout(toastTimer);
    toast.classList.remove('visible','leaving'); toast.textContent=message; toast.hidden=false;
    void toast.offsetWidth;toast.classList.add('visible');
    toastTimer=setTimeout(()=>{
      if(reducedMotion.matches){toast.hidden=true;return;}
      toast.classList.remove('visible');toast.classList.add('leaving');
      toastTimer=setTimeout(()=>{toast.hidden=true;toast.classList.remove('leaving');},250);
    },2300);
  }
  function finishClose() {
    if(closeTimer!==null){clearTimeout(closeTimer);closeTimer=null;}
    dialog.classList.remove('is-closing');
    if(dialog.open)dialog.close();
  }
  function closeDrawer() {
    if(!dialog.open||dialog.classList.contains('is-closing'))return;
    if(reducedMotion.matches){finishClose();return;}
    dialog.classList.add('is-closing');
    closeTimer=setTimeout(finishClose,265);
  }
  function openDrawer() {
    if(dialog.open)return;
    if(closeTimer!==null){clearTimeout(closeTimer);closeTimer=null;}
    dialog.classList.remove('is-closing');
    update();dialog.showModal();dialog.querySelector('[data-favorite-close]').focus();
  }
  let saved = [];
  try {
    const items = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(items)) saved = items.filter(x => x && /^\d+$/.test(x.id) && typeof x.name === 'string').slice(0,100);
  } catch (_) {}
  const persist = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch (_) {} };
  const buttons = [...document.querySelectorAll('[data-favorite-id]')];
  const safeImage = (value) => {
    if(typeof value !== 'string') return '/assets/img/placeholder.svg';
    if (/^\/?(uploads\/products\/|assets\/img\/)[a-zA-Z0-9_.%\-]+$/.test(value)) return value;
    try { const u=new URL(value); const origin=document.querySelector('meta[name="riha-image-origin"]')?.content; if(origin&&u.origin===origin&&/^\/storage\/v1\/object\/public\/product-images\/[a-zA-Z0-9_.%\-]+$/.test(u.pathname))return value; }catch(_){}
    return '/assets/img/placeholder.svg';
  };
  const productURL = (id) => preview ? (document.body.dataset.previewPrefix ? 'product.html' : '#catalogue') : '/index.php?page=product&id=' + encodeURIComponent(id) + (ar?'&lang=ar':'');
  function update() {
    buttons.forEach(btn => {
      const on = saved.some(x => x.id === btn.dataset.favoriteId);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', (on ? t('Retirer des favoris : ', 'إزالة من المفضلة: ') : t('Ajouter aux favoris : ', 'إضافة إلى المفضلة: ')) + btn.dataset.favoriteName);
    });
    if (counter) { counter.textContent = String(saved.length); counter.hidden = saved.length === 0; }
    opener.setAttribute('aria-label', t('Mes favoris', 'المفضلة') + ' (' + saved.length + ')');
    list.replaceChildren();
    if (!saved.length) {
      const empty = document.createElement('div'); empty.className = 'favorites-empty';
      const heart = document.createElement('span'); heart.textContent = '♡'; heart.setAttribute('aria-hidden','true');
      const p = document.createElement('p'); p.textContent = t('Pas encore de favoris. Touchez le cœur d’un parfum pour le retrouver ici.', 'لا توجد مفضلات بعد. اضغط على قلب العطر ليظهر هنا.');
      empty.append(heart,p); list.append(empty); return;
    }
    saved.forEach((item,index) => {
      const row = document.createElement('div'); row.className = 'favorites-row'; row.style.setProperty('--row-delay', Math.min(index,5)*38+'ms');
      const link = document.createElement('a'); link.href = productURL(item.id);
      if (preview) link.addEventListener('click', () => dialog.close());
      const img = document.createElement('img'); img.src = (preview && document.body.dataset.previewPrefix ? document.body.dataset.previewPrefix : '') + safeImage(item.image); img.alt = ''; img.loading = 'lazy';
      const detail = document.createElement('div');
      const title = document.createElement('strong'); title.textContent = item.name;
      const category = document.createElement('small'); category.textContent = typeof item.category === 'string' ? item.category : '';
      detail.append(title,category); link.append(img,detail);
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'icon-button'; remove.textContent = '×'; remove.setAttribute('aria-label',t('Retirer ', 'إزالة ') + item.name);
      remove.addEventListener('click', async () => {
        if(remove.disabled)return;
        remove.disabled=true;
        if(!reducedMotion.matches&&row.animate){
          try { await row.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(ar?'-':'')+'16px)'}],{duration:180,easing:'ease-in',fill:'forwards'}).finished; } catch(_){}
        }
        if(saved.some(x=>x.id===item.id))toggle(item);
        (list.querySelector('button') || dialog.querySelector('[data-favorite-close]')).focus();
      });
      row.append(link,remove); list.append(row);
    });
  }
  function toggle(item) {
    const exists = saved.some(x => x.id === item.id);
    if (exists) saved = saved.filter(x => x.id !== item.id);
    else if (saved.length < 100) saved = [item, ...saved];
    else { if(notice) notice.textContent = t('Limite de 100 favoris atteinte.', 'تم بلوغ حد 100 عنصر مفضل.'); return; }
    persist(); update();
    buttons.filter(btn=>btn.dataset.favoriteId===item.id).forEach(pop);
    if(counter&&!counter.hidden)pop(counter);
    const message=exists ? t('Parfum retiré des favoris.', 'تمت إزالة العطر من المفضلة.') : t('Parfum ajouté aux favoris.', 'تمت إضافة العطر إلى المفضلة.');
    if(notice)notice.textContent=message;
    if(!dialog.open)showToast(message);
  }
  buttons.forEach(btn => {
    btn.hidden = false;
    btn.addEventListener('click', () => toggle({id:btn.dataset.favoriteId,name:btn.dataset.favoriteName,image:btn.dataset.favoriteImage,category:btn.dataset.favoriteCategory}));
  });
  opener.hidden = false;
  opener.addEventListener('click',openDrawer);
  dialog.querySelector('[data-favorite-close]').addEventListener('click',closeDrawer);
  dialog.addEventListener('cancel',e=>{e.preventDefault();closeDrawer();});
  dialog.addEventListener('click',e=>{
    if(e.target !== dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDrawer();
  });
  dialog.addEventListener('animationend',e=>{if(e.target===dialog&&e.animationName==='rl-drawer-out')finishClose();});
  dialog.addEventListener('close',()=>{dialog.classList.remove('is-closing');if(closeTimer!==null){clearTimeout(closeTimer);closeTimer=null;}opener.focus();});
  window.addEventListener('storage', e => { if(e.key === key) { try { const items = JSON.parse(e.newValue || '[]'); saved = Array.isArray(items) ? items.filter(x => x && /^\d+$/.test(x.id) && typeof x.name === 'string').slice(0,100) : []; } catch (_) { saved = []; } update(); } });
  update();
})();
