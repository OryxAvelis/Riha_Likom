(() => {
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('main-navigation');
  const searchBtn = document.querySelector('[data-search-toggle]');
  const search = document.getElementById('header-search');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const arabic=document.documentElement.lang==='ar';
  let menuTimer=null,searchTimer=null;
  function closeMenu(immediate=false){
    if(!menuBtn||!nav)return;
    menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-label',arabic?'فتح القائمة':'Ouvrir le menu');
    clearTimeout(menuTimer);
    if(!nav.classList.contains('open'))return;
    if(immediate||reduced.matches){nav.classList.remove('open','is-closing');return;}
    nav.classList.add('is-closing');
    menuTimer=setTimeout(()=>nav.classList.remove('open','is-closing'),190);
  }
  function openMenu(){
    clearTimeout(menuTimer);nav.classList.remove('is-closing');nav.classList.add('open');
    menuBtn.setAttribute('aria-expanded','true');menuBtn.setAttribute('aria-label',arabic?'إغلاق القائمة':'Fermer le menu');
    closeSearch(true);
  }
  function closeSearch(immediate=false){
    if(!search||!searchBtn)return;
    searchBtn.setAttribute('aria-expanded','false');clearTimeout(searchTimer);
    if(search.hidden)return;
    if(immediate||reduced.matches){search.hidden=true;search.classList.remove('is-closing');return;}
    search.classList.add('is-closing');
    searchTimer=setTimeout(()=>{search.hidden=true;search.classList.remove('is-closing');},190);
  }
  function openSearch(){
    clearTimeout(searchTimer);search.classList.remove('is-closing');search.hidden=false;
    searchBtn.setAttribute('aria-expanded','true');closeMenu(true);search.querySelector('input[type=search]')?.focus();
  }
  if(menuBtn&&nav){
    menuBtn.addEventListener('click',()=>menuBtn.getAttribute('aria-expanded')==='true'?closeMenu():openMenu());
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeMenu(true)));
  }
  if(searchBtn&&search){searchBtn.addEventListener('click',()=>searchBtn.getAttribute('aria-expanded')==='true'?closeSearch():openSearch());}
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){
    const menuOpen=menuBtn?.getAttribute('aria-expanded')==='true';
    const searchOpen=searchBtn?.getAttribute('aria-expanded')==='true';
    closeMenu();closeSearch();if(menuOpen)menuBtn.focus();else if(searchOpen)searchBtn.focus();
  }});
  document.addEventListener('click',ev=>{
    if(!ev.target.closest('.site-header')){
      if(menuBtn?.getAttribute('aria-expanded')==='true')closeMenu();
      if(searchBtn?.getAttribute('aria-expanded')==='true')closeSearch();
    }
  });
  document.querySelectorAll('[data-step]').forEach(btn => btn.addEventListener('click', () => { const input = btn.parentElement.querySelector('input[type=number]'); if (!input) return; const min = Number(input.min || 1), max = Number(input.max || 99), step = Number(btn.dataset.step || 0); input.value = String(Math.max(min, Math.min(max, (Number(input.value) || min) + step))); input.dispatchEvent(new Event('change', {bubbles:true})); }));
  document.querySelectorAll('form[data-confirm]').forEach(form => form.addEventListener('submit', ev => { if (!window.confirm(form.dataset.confirm)) ev.preventDefault(); }));
})();

(() => {
  const cartForm = document.querySelector('#cart-form');
  const checkout = document.querySelector('[data-checkout-from-cart]');
  if (cartForm && checkout) {
    const quantityFields = [...cartForm.querySelectorAll('input[name^="qty["]')];
    checkout.addEventListener('click', event => {
      if (!quantityFields.some(input => input.value !== input.defaultValue)) return;
      event.preventDefault();
      if (!cartForm.reportValidity()) return;
      const next = document.createElement('input'); next.type='hidden'; next.name='next'; next.value='checkout';cartForm.append(next);
      cartForm.requestSubmit();
    });
  }
  const copy=document.querySelector('[data-copy-code]');
  copy?.addEventListener('click',async()=>{
    const code=document.getElementById('tracking-value');
    if(!code)return;
    try{await navigator.clipboard.writeText(code.textContent.trim());copy.textContent=copy.dataset.copyLabel;}
    catch(_){const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}
  });
})();

/* Gallery: auto-advance every five seconds, manual pause and full keyboard/touch controls. */
(() => {
  const gallery=document.querySelector('[data-hero-gallery]');
  if(!gallery)return;
  const cards=[...gallery.querySelectorAll('[data-gallery-card]')];
  const dots=[...gallery.querySelectorAll('[data-gallery-dot]')];
  const controls=gallery.querySelector('.gallery-tools');
  const orbit=gallery.hasAttribute('data-orbit-hero');
  const play=gallery.querySelector('[data-gallery-play]');
  const progress=gallery.querySelector('[data-gallery-progress]');
  const progressTrack=gallery.querySelector('.gallery-progress');
  const caption=gallery.querySelector('[data-gallery-caption]');
  if(cards.length<2||!controls||!play)return;
  const INTERVAL=5000;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverCapable=window.matchMedia('(hover: hover) and (pointer: fine)');
  let active=0,timer=null,userPaused=motion.matches,hovered=false,focused=false,onScreen=true;
  const canRun=()=>!userPaused&&!hovered&&!focused&&!document.hidden&&onScreen;
  const clearTimer=()=>{
    if(timer!==null){clearTimeout(timer);timer=null;}
    if(progress){progress.classList.remove('running');}
  };
  const syncPlay=()=>{
    const label=userPaused?play.dataset.playLabel:play.dataset.pauseLabel;
    play.setAttribute('aria-label',label||'');play.title=label||'';
    play.querySelector('[data-play-icon]').textContent=userPaused?'▷':'Ⅱ';
    if(progressTrack)progressTrack.hidden=userPaused||motion.matches;
  };
  const render=(manual=false)=>{
    cards.forEach((card,index)=>{
      card.classList.remove('gallery-active','gallery-prev','gallery-next');
      const distance=(index-active+cards.length)%cards.length;
      card.classList.add(distance===0?'gallery-active':distance===1?'gallery-next':'gallery-prev');
      card.setAttribute('aria-hidden',String(distance!==0));
    });
    dots.forEach((dot,index)=>dot.setAttribute('aria-pressed',String(index===active)));
    gallery.querySelector('[data-gallery-number]').textContent='— '+String(active+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
    caption.setAttribute('aria-live',manual?'polite':'off');
    caption.textContent=cards[active].dataset.title;
    if(orbit){
      gallery.dataset.tone=String(active%3);
      gallery.querySelector('[data-gallery-brand]').textContent=cards[active].dataset.brand||'RIHA LIKOM';
      gallery.querySelector('[data-gallery-size]').textContent=cards[active].dataset.size||'';
      gallery.querySelector('[data-gallery-product-link]').setAttribute('href',cards[active].dataset.href);
    }
  };
  function schedule(){
    clearTimer();
    if(!canRun())return;
    if(progress&&!motion.matches){void progress.offsetWidth;progress.classList.add('running');}
    timer=setTimeout(()=>{timer=null;if(canRun()){active=(active+1)%cards.length;render(false);schedule();}},INTERVAL);
  }
  const select=(index,manual=true)=>{active=(index+cards.length)%cards.length;render(manual);schedule();};
  controls.hidden=false;syncPlay();
  gallery.querySelector('[data-gallery-prev]').addEventListener('click',()=>select(active-1));
  gallery.querySelector('[data-gallery-next]').addEventListener('click',()=>select(active+1));
  dots.forEach(dot=>dot.addEventListener('click',()=>select(Number(dot.dataset.galleryDot))));
  play.addEventListener('click',()=>{
    userPaused=!userPaused;syncPlay();
    // Explicit play is allowed even while the play/pause control has focus.
    focused=false;hovered=false;schedule();
  });
  gallery.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
      event.preventDefault();select(active+((event.key==='ArrowRight')===(document.documentElement.dir!=='rtl')?1:-1));
    }
  });
  const hoverZone=orbit?gallery.querySelector('.orbit-wheel'):gallery;
  hoverZone.addEventListener('pointerenter',()=>{if(hoverCapable.matches){hovered=true;clearTimer();}});
  hoverZone.addEventListener('pointerleave',()=>{hovered=false;schedule();});
  gallery.addEventListener('focusin',()=>{focused=true;clearTimer();});
  gallery.addEventListener('focusout',event=>{if(!gallery.contains(event.relatedTarget)){focused=false;schedule();}});
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener?.('change',event=>{if(event.matches)userPaused=true;syncPlay();schedule();});
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{const next=entries[0].isIntersecting;if(next!==onScreen){onScreen=next;schedule();}},{threshold:.15}).observe(gallery);
  }
  let x=0,y=0;const stage=gallery.querySelector('.gallery-stage');
  if(orbit){
    let pointerStart=null;
    stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){pointerStart=e.clientX;stage.setPointerCapture(e.pointerId);}});
    stage.addEventListener('pointerup',e=>{if(pointerStart===null)return;const dx=e.clientX-pointerStart;pointerStart=null;if(Math.abs(dx)>45)select(active+(dx<0?1:-1));});
    stage.addEventListener('pointercancel',()=>{pointerStart=null;});
  }
  stage.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
  stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))select(active+(dx<0?1:-1));},{passive:true});
  render();schedule();
})();

/* Subtle reveal animations on first view; the page is never hidden by JavaScript. */
(() => {
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const nodes=[...document.querySelectorAll('.hero-copy-inner,.section-heading,.page-banner .container,.benefit-strip,.category-tile,.product-card,.story-content,.story-visual,.assurance-grid > div,.bottom-cta-inner,.shop-toolbar,.product-detail-info,.product-detail-img,.cart-shipping-banner,.cart-items-panel,.checkout-summary,.checkout-form-card,.contact-card,.track-card,.order-confirmation,.order-card,.info-side,.info-accordion,.flash-container,.flash,.site-footer .footer-col')];
  if(!nodes.length)return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      const el=entry.target;
      // Reveal only once. Stagger siblings, but never delay access to controls.
      const index=el.matches('.product-card,.category-tile,.assurance-grid > div')?[...el.parentElement.children].indexOf(el)%4:0;
      el.style.setProperty('--motion-delay',Math.min(index,3)*55+'ms');
      el.classList.add('motion-enter');
      el.addEventListener('animationend',()=>{el.classList.remove('motion-enter');el.style.removeProperty('--motion-delay');},{once:true});
      observer.unobserve(el);
    }
  },{threshold:.08});
  nodes.forEach(el=>observer.observe(el));
})();
