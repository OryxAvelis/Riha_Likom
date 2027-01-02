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
  const play=gallery.querySelector('[data-gallery-play]');
  const caption=gallery.querySelector('[data-gallery-caption]');
  if(cards.length<2||!controls||!play)return;
  const INTERVAL=5000;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const stage=gallery.querySelector('.gallery-stage');
  const hero=gallery.closest('.hero-modern');
  const rtl=document.documentElement.dir==='rtl';
  const desktop=window.matchMedia('(min-width: 961px) and (hover: hover) and (pointer: fine)');
  const lowPower=navigator.deviceMemory<=2 || navigator.hardwareConcurrency<=2;
  let saveData=!!navigator.connection?.saveData;
  const preferStill=()=>motion.matches||lowPower||saveData;
  // Ordinary touch devices rotate the photos without the desktop effects.
  const enhanced=()=>desktop.matches&&!preferStill()&&!!stage.animate;

  // A pair of gilded lines echo the keyhole arch in the courtyard. Only the
  // three cut-out photographs have room for the inlay (see campaign.css).
  stage.insertAdjacentHTML('afterbegin', `<svg class="riad-inlay" viewBox="0 0 260 360" fill="none"
    stroke="currentColor" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="riad-gold" x2="0" y2="1">
        <stop stop-color="#fff4d1"/><stop offset=".65" stop-color="#ffe4ac" stop-opacity=".8"/>
        <stop offset="1" stop-color="#ffdda0" stop-opacity="0"/>
      </linearGradient>
      <path id="riad-curve" pathLength="1" d="M118 21 C95 43 16 48 16 130 Q16 166 37 192 L28 200 V345"/>
    </defs>
    <g stroke="url(#riad-gold)">
      <use href="#riad-curve"/><use href="#riad-curve" transform="translate(260) scale(-1 1)"/>
      <use href="#riad-curve" transform="translate(9 10) scale(.93 .96)" opacity=".52"/>
      <use href="#riad-curve" transform="translate(251 10) scale(-.93 .96)" opacity=".52"/>
    </g>
    <g transform="translate(130 18)"><g class="riad-star">
      <rect x="-6" y="-6" width="12" height="12"/><rect x="-6" y="-6" width="12" height="12" transform="rotate(45)"/>
      <circle r="2" fill="currentColor"/>
    </g></g>
  </svg>`);
  const inlay=stage.querySelector('.riad-inlay');
  let effects=[];
  function stopReveal(){
    effects.forEach(effect=>effect.cancel());
    effects=[];
  }
  function reveal(previous,step){
    if(!enhanced()||document.hidden||!onScreen||previous===cards[active])return;
    stopReveal();
    const direction=(rtl?-1:1)*step;
    const playOnce=(element,frames,duration,delay=0)=>{
      effects.push(element.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.22,.7,.22,1)'}));
    };
    // Pivot at the stone ledge. Transform the whole card, leaving all photo
    // masks, label proportions and the contact shadow in the same space.
    const pose=(x,z,angle)=>`perspective(920px) translate3d(${direction*x}px,0,${z}px) rotateY(${direction*angle}deg)`;
    if(previous)playOnce(previous,[
      {transform:pose(0,0,0),opacity:1},{transform:pose(-88,-150,-24),opacity:0}
    ],360);
    playOnce(cards[active],[
      {transform:pose(previous?116:48,-210,26),opacity:previous?0:.6},
      {opacity:1,offset:.45},
      {transform:pose(0,0,0),opacity:1}
    ],820,previous?35:0);
    playOnce(inlay.querySelector('g'),[{strokeDashoffset:1},{strokeDashoffset:0}],920);
    playOnce(inlay.querySelector('.riad-star'),[{opacity:0,rotate:'-45deg'},{opacity:1,rotate:'0deg'}],520);
    playOnce(caption,[{transform:'translateY(70%)'},{transform:'translateY(0)'}],440);
  }
  // CSS interpolates the three depth planes. Only pointer input updates them.
  let frame=0;
  hero.addEventListener('pointermove',event=>{
    if(!enhanced()||event.pointerType!=='mouse'||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const rect=hero.getBoundingClientRect();
      hero.style.setProperty('--look-x',String(2*(event.clientX-rect.left)/rect.width-1));
      hero.style.setProperty('--look-y',String(2*(event.clientY-rect.top)/rect.height-1));
    });
  });
  function resetPointer(){
    cancelAnimationFrame(frame);
    frame=0;
    hero.style.removeProperty('--look-x');
    hero.style.removeProperty('--look-y');
  }
  hero.addEventListener('pointerleave',resetPointer);
  let active=0,timer=null,hovered=false,focused=false,touching=false,onScreen=true;
  let manualPause=false,paused=preferStill();
  const canRun=()=>!paused&&!hovered&&!focused&&!touching&&!document.hidden&&onScreen;
  const clearTimer=()=>{
    if(timer!==null){clearTimeout(timer);timer=null;}
  };
  const syncPlay=()=>{
    const label=paused?play.dataset.playLabel:play.dataset.pauseLabel;
    play.setAttribute('aria-label',label||'');play.title=label||'';play.dataset.paused=String(paused);
    play.querySelector('[data-play-icon]').textContent=paused?'▶︎':'Ⅱ';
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
  };
  function schedule(){
    clearTimer();
    if(!canRun())return;
    timer=setTimeout(()=>{
      timer=null;
      if(!canRun())return;
      const next=cards[(active+1)%cards.length].querySelector('img');
      if(!next.complete||!next.naturalWidth){schedule();return;}
      select(active+1,false);
    },INTERVAL);
  }
  function select(index,manual=true){
    const previous=cards[active];
    const step=index<active?-1:1;
    active=(index+cards.length)%cards.length;
    render(manual);
    reveal(previous,step);
    schedule();
  }
  controls.hidden=false;
  gallery.querySelector('[data-gallery-prev]').addEventListener('click',()=>select(active-1));
  gallery.querySelector('[data-gallery-next]').addEventListener('click',()=>select(active+1));
  dots.forEach(dot=>dot.addEventListener('click',()=>select(Number(dot.dataset.galleryDot))));
  play.addEventListener('click',()=>{
    paused=!paused;
    manualPause=paused;
    syncPlay();
    // Explicit play is allowed even while the play/pause control has focus.
    focused=false;hovered=false;schedule();
  });
  gallery.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
      event.preventDefault();select(active+((event.key==='ArrowRight')===!rtl?1:-1));
    }
  });
  gallery.addEventListener('pointerenter',event=>{if(desktop.matches&&event.pointerType==='mouse'){hovered=true;clearTimer();}});
  gallery.addEventListener('pointerleave',()=>{hovered=false;schedule();});
  gallery.addEventListener('focusin',()=>{focused=true;clearTimer();});
  gallery.addEventListener('focusout',event=>{if(!gallery.contains(event.relatedTarget)){focused=false;schedule();}});
  document.addEventListener('visibilitychange',schedule);
  function updateMode(){
    if(!desktop.matches)hovered=false;
    hero.classList.toggle('has-depth',enhanced());
    stopReveal();
    resetPointer();
    syncPlay();
    schedule();
  }
  function updatePreference(){
    // Resume after an OS-imposed pause only if the shopper did not pause.
    paused=manualPause||preferStill();
    updateMode();
  }
  motion.addEventListener?.('change',updatePreference);
  navigator.connection?.addEventListener?.('change',()=>{
    if(saveData===navigator.connection.saveData)return;
    saveData=navigator.connection.saveData;
    updatePreference();
  });
  desktop.addEventListener?.('change',updateMode);
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{const next=entries[0].isIntersecting;if(next!==onScreen){onScreen=next;schedule();}},{threshold:.15}).observe(gallery);
  }
  let x=0,y=0;
  stage.addEventListener('touchstart',event=>{
    touching=true;
    clearTimer();
    x=event.touches[0].clientX;
    y=event.touches[0].clientY;
  },{passive:true});
  stage.addEventListener('touchend',event=>{
    touching=false;
    const dx=event.changedTouches[0].clientX-x,dy=event.changedTouches[0].clientY-y;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))select(active+((dx<0)!==rtl?1:-1));
    else schedule();
  },{passive:true});
  stage.addEventListener('touchcancel',()=>{touching=false;schedule();},{passive:true});
  render();
  updateMode();
  const first=cards[0].querySelector('img');
  const intro=()=>{if(first.naturalWidth&&active===0&&!paused)reveal(null,1);};
  if(first.complete)intro();
  else first.addEventListener('load',intro,{once:true});
})();
