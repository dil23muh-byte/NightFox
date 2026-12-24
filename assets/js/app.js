(function(){
  const cfg = window.NIGHTFOX_CONFIG || {};
  const toast = document.getElementById('toast');
  let toastTimer;
  function notify(message){
    if(!toast) return;
    toast.textContent = window.NightFoxI18n ? window.NightFoxI18n.translate(message) : message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>toast.classList.remove('show'), 3600);
  }
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if(menuButton && nav){
    menuButton.addEventListener('click',()=>{
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      const en = document.documentElement.lang === 'en';
      menuButton.setAttribute('aria-label', open ? (en ? 'Close menu' : 'Menüyü kapat') : (en ? 'Open menu' : 'Menüyü aç'));
      menuButton.textContent = open ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); menuButton.textContent='☰';
      menuButton.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Open menu' : 'Menüyü aç');
    }));
  }
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(a=>{
    const target = (a.getAttribute('href')||'').split('#')[0];
    if(target === current || (current === '' && target === 'index.html')) a.classList.add('active');
  });
  document.querySelectorAll('[data-download]').forEach(el=>el.addEventListener('click',e=>{
    e.preventDefault();
    const key = el.getAttribute('data-download');
    if(el.dataset.status === 'soon'){
      const label = el.dataset.appName || (cfg.appNames && cfg.appNames[key]) || 'Bu uygulama';
      const en = document.documentElement.lang === 'en';
      notify(en
        ? `${label} has not been released yet. Follow the Updates page for announcements.`
        : `${label} henüz yayımlanmadı. Duyurular için Güncellemeler sayfasını takip et.`);
      return;
    }
    const url = (cfg.downloads && cfg.downloads[key]) || '';
    if(url){ window.open(url,'_blank','noopener,noreferrer'); }
    else notify('İndirme bağlantısı henüz eklenmedi. assets/js/config.js dosyasından bağlantıyı tanımlayabilirsin.');
  }));
  document.querySelectorAll('[data-support]').forEach(el=>el.addEventListener('click',e=>{
    e.preventDefault();
    if(cfg.supportUrl){ window.open(cfg.supportUrl,'_blank','noopener,noreferrer'); }
    else notify('Destek/ödeme bağlantısı henüz aktif değil. Güvenilir ödeme altyapısı hazır olduğunda buraya eklenecek.');
  }));
  document.querySelectorAll('[data-github]').forEach(el=>{
    const url = cfg.links && cfg.links.github;
    if(url){ el.href=url; el.target='_blank'; el.rel='noopener noreferrer'; }
    else el.addEventListener('click',e=>{e.preventDefault();notify('GitHub bağlantısı henüz eklenmedi. assets/js/config.js dosyasını düzenleyebilirsin.');});
  });
  const contact = document.getElementById('contact-form');
  if(contact){
    contact.addEventListener('submit',e=>{
      e.preventDefault();
      const email = cfg.supportEmail || '';
      if(!email){notify('İletişim e-posta adresi henüz ayarlanmamış. assets/js/config.js içindeki supportEmail alanını doldur.');return;}
      const fd = new FormData(contact);
      const subject = encodeURIComponent('[NightFox Studio] '+fd.get('subject'));
      const en = document.documentElement.lang === 'en';
      const body = encodeURIComponent((en ? 'Name: ' : 'Ad: ')+fd.get('name')+'\n'+(en ? 'Reply email: ' : 'Yanıt e-postası: ')+fd.get('reply')+'\n\n'+fd.get('message'));
      location.href = 'mailto:'+email+'?subject='+subject+'&body='+body;
    });
  }

  // FAQ search and category filters.
  const faqList = document.getElementById('faq-list');
  if(faqList){
    const items=[...faqList.querySelectorAll('.faq-item')];
    const search=document.getElementById('faq-search');
    const count=document.getElementById('faq-count');
    const empty=document.getElementById('faq-empty');
    const filters=[...document.querySelectorAll('[data-faq-filter]')];
    let category='all';
    function filterFaq(){
      const q=(search?.value||'').trim().toLocaleLowerCase('tr'); let visible=0;
      items.forEach(item=>{const matchesCategory=category==='all'||item.dataset.category===category;const matchesText=!q||item.textContent.toLocaleLowerCase('tr').includes(q);const show=matchesCategory&&matchesText;item.hidden=!show;if(show)visible++;});
      if(count)count.textContent = document.documentElement.lang === 'en' ? `${visible} questions` : `${visible} soru`;
      if(empty)empty.hidden=visible!==0;
    }
    search?.addEventListener('input',filterFaq);
    filters.forEach(btn=>btn.addEventListener('click',()=>{category=btn.dataset.faqFilter;filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});filterFaq();}));
    filterFaq();
    window.addEventListener('nightfox:languagechange', filterFaq);
  }
  document.querySelectorAll('[data-copy-email]').forEach(btn=>btn.addEventListener('click',async()=>{
    const email='support.nightfox@gmail.com';
    try{await navigator.clipboard.writeText(email);notify('E-posta adresi kopyalandı.');}
    catch(e){window.location.href='mailto:'+email;notify('Kopyalama desteklenmiyor; e-posta uygulaman açılıyor.');}
  }));


  // v2.8 — application catalogue filters.
  const appsGrid = document.querySelector('.apps-grid');
  if (appsGrid) {
    const appCards = [...appsGrid.querySelectorAll('[data-app-state]')];
    const appFilters = [...document.querySelectorAll('[data-app-filter]')];
    const appCount = document.getElementById('apps-filter-count');
    let appState = 'all';
    const updateApps = () => {
      let visible = 0;
      appCards.forEach(card => {
        const show = appState === 'all' || card.dataset.appState === appState;
        card.hidden = !show;
        if (show) visible++;
      });
      if (appCount) {
        const en = document.documentElement.lang === 'en';
        appCount.textContent = en ? `Showing ${visible} projects` : `${visible} proje gösteriliyor`;
      }
    };
    appFilters.forEach(button => button.addEventListener('click', () => {
      appState = button.dataset.appFilter || 'all';
      appFilters.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateApps();
    }));
    window.addEventListener('nightfox:languagechange', updateApps);
    updateApps();
  }

  // v2.8 — development lab filters.
  const labGrid = document.getElementById('lab-grid');
  if (labGrid) {
    const labCards = [...labGrid.querySelectorAll('[data-lab-status]')];
    const labFilters = [...document.querySelectorAll('[data-lab-filter]')];
    const labCount = document.getElementById('lab-count');
    let labState = 'all';
    const updateLab = () => {
      let visible = 0;
      labCards.forEach(card => {
        const show = labState === 'all' || card.dataset.labStatus === labState;
        card.hidden = !show;
        if (show) visible++;
      });
      if (labCount) {
        const en = document.documentElement.lang === 'en';
        labCount.textContent = en ? `Showing ${visible} projects` : `${visible} çalışma gösteriliyor`;
      }
    };
    labFilters.forEach(button => button.addEventListener('click', () => {
      labState = button.dataset.labFilter || 'all';
      labFilters.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateLab();
    }));
    window.addEventListener('nightfox:languagechange', updateLab);
    updateLab();
  }

  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

  // Interactive perspective logo: follows pointer and can be inspected by dragging.
  const logoStage = document.querySelector('.logo-stage');
  if (logoStage && document.documentElement.dataset.effects !== 'off') {
    let drag = false, startX = 0, startY = 0, baseX = 0, baseY = 0, rotX = 0, rotY = 0;
    const applyTilt = () => { logoStage.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`; };
    logoStage.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = true; startX = e.clientX; startY = e.clientY; baseX = rotX; baseY = rotY;
      logoStage.setPointerCapture?.(e.pointerId);
    });
    logoStage.addEventListener('pointermove', e => {
      const r = logoStage.getBoundingClientRect();
      if (drag) { rotY = Math.max(-24, Math.min(24, baseY + (e.clientX-startX)*.16)); rotX = Math.max(-16, Math.min(16, baseX - (e.clientY-startY)*.12)); }
      else if (e.pointerType === 'mouse') { const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; rotY=x*9; rotX=-y*7; }
      applyTilt();
    });
    const release = () => { drag=false; rotX*=.35; rotY*=.35; applyTilt(); };
    logoStage.addEventListener('pointerup', release); logoStage.addEventListener('pointercancel', release);
    logoStage.addEventListener('pointerleave', () => { if(!drag){rotX=0;rotY=0;applyTilt();} });
  }

  // Mouse-following purple tail. Canvas stays decorative and never blocks links.
  const canvas = document.getElementById('cursor-trail');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let w=0,h=0,dpr=1,points=[],raf=0;
    let trailEnabled = document.documentElement.dataset.effects !== 'off' && document.documentElement.dataset.performance !== 'low';
    function resize(){dpr=Math.min(window.devicePixelRatio||1,2);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);}
    function addPoint(x,y){if(!trailEnabled)return;points.push({x,y,life:1});if(points.length>30)points.shift();}
    window.addEventListener('resize',resize,{passive:true});
    window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse' || e.pointerType==='pen') addPoint(e.clientX,e.clientY);},{passive:true});
    window.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')addPoint(e.clientX,e.clientY);},{passive:true});
    function draw(){
      raf=0;
      if(!trailEnabled || document.hidden){ctx.clearRect(0,0,w,h);return;}
      ctx.clearRect(0,0,w,h);
      for(let i=0;i<points.length;i++) points[i].life*=.965;
      points=points.filter(p=>p.life>.08);
      if(points.length>1){
        ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
        for(let i=1;i<points.length;i++){
          const a=points[i-1],b=points[i],fade=(i/points.length)*b.life;
          ctx.beginPath();ctx.moveTo(a.x,a.y);
          const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
          ctx.quadraticCurveTo(a.x,a.y,mx,my);
          ctx.strokeStyle='rgba(175,105,255,'+(fade*.46)+')';
          ctx.lineWidth=1+fade*5;ctx.shadowBlur=12;ctx.shadowColor='rgba(168,85,247,.72)';ctx.stroke();
        }
        const p=points[points.length-1];ctx.beginPath();ctx.arc(p.x,p.y,3.2,0,Math.PI*2);ctx.fillStyle='rgba(224,169,255,.82)';ctx.shadowBlur=18;ctx.shadowColor='#a855f7';ctx.fill();ctx.restore();
      }
      raf=requestAnimationFrame(draw);
    }
    function startTrail(){if(trailEnabled && !document.hidden && !raf)raf=requestAnimationFrame(draw);}
    function stopTrail(){if(raf){cancelAnimationFrame(raf);raf=0;}points=[];ctx.clearRect(0,0,w,h);}
    window.addEventListener('nightfox:effectschange',e=>{trailEnabled=Boolean(e.detail?.enabled) && document.documentElement.dataset.performance !== 'low';if(trailEnabled)startTrail();else stopTrail();});
    window.addEventListener('nightfox:performancechange',e=>{trailEnabled=Boolean(e.detail?.lowPower) ? false : document.documentElement.dataset.effects !== 'off';if(trailEnabled)startTrail();else stopTrail();});
    resize();startTrail();
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTrail();else startTrail();});
  }

  // v1.8 — scroll progress, reveal-on-scroll, card spotlight, "/" search shortcut.
  const calm = document.documentElement.dataset.effects === 'off';
  if(!calm){
    const bar = document.createElement('div'); bar.className='scroll-progress'; bar.setAttribute('aria-hidden','true'); document.body.appendChild(bar);
    let ticking=false;
    const paint=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';ticking=false;};
    addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(paint);}},{passive:true}); paint();
    if('IntersectionObserver' in window){
      const io=new IntersectionObserver(es=>es.forEach(en=>{
        if(!en.isIntersecting)return; const el=en.target; io.unobserve(el); el.classList.add('in');
        if(!el.classList.contains('release-card')) setTimeout(()=>{el.classList.remove('reveal','in');el.style.removeProperty('--d');},1000);
      }),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
      document.querySelectorAll('main .card, main .feature-panel, main .quote-panel, main .section-head, main .faq-item, main .release-card').forEach(el=>{
        const sibs=[...el.parentElement.children].filter(c=>c.matches('.card,.faq-item')); const i=Math.max(0,sibs.indexOf(el));
        el.style.setProperty('--d',Math.min(i,5)*90+'ms'); el.classList.add('reveal'); io.observe(el);
      });
    }
  }
  if(window.matchMedia('(hover: hover)').matches){
    document.querySelectorAll('.card').forEach(card=>{
      const g=document.createElement('span'); g.className='spot-glow'; g.setAttribute('aria-hidden','true'); card.appendChild(g);
      const tilt = card.classList.contains('product-card');
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect();
        card.style.setProperty('--mx',(e.clientX-r.left)+'px');card.style.setProperty('--my',(e.clientY-r.top)+'px');
        if(tilt){
          const nx=(e.clientX-r.left)/r.width-.5, ny=(e.clientY-r.top)/r.height-.5;
          card.style.setProperty('--ry',(nx*12).toFixed(2)+'deg');
          card.style.setProperty('--rx',(-ny*10).toFixed(2)+'deg');
        }
      },{passive:true});
      if(tilt){
        card.addEventListener('pointerenter',()=>card.style.setProperty('--ty','-6px'));
        card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');card.style.setProperty('--ty','0px');});
      }
    });
  }

  // Announcement banner: shown above the header until the user dismisses it (per-message key).
  const ann = cfg.announcement;
  if(ann && ann.enabled && ann.message){
    let dismissed=false; try{dismissed = localStorage.getItem('nf-ann-dismissed')===ann.key;}catch(e){}
    if(!dismissed){
      const bar=document.createElement('div'); bar.className='announce-bar'; bar.setAttribute('role','note');
      const link=document.createElement(ann.href?'a':'span'); link.className='announce-text'; link.textContent=ann.message;
      if(ann.href){link.href=ann.href;}
      const close=document.createElement('button'); close.type='button'; close.className='announce-close'; close.setAttribute('aria-label','Duyuruyu kapat'); close.textContent='✕';
      close.addEventListener('click',()=>{bar.classList.add('closing'); try{localStorage.setItem('nf-ann-dismissed',ann.key);}catch(e){} setTimeout(()=>bar.remove(),220);});
      bar.appendChild(link); bar.appendChild(close); document.body.prepend(bar);
      document.body.classList.add('has-announce');
    }
  }

  // Scroll-to-top button, appears after scrolling past one viewport.
  const toTop=document.createElement('button'); toTop.type='button'; toTop.className='to-top'; toTop.setAttribute('aria-label','Sayfanın başına dön'); toTop.innerHTML='↑';
  toTop.addEventListener('click',()=>scrollTo({top:0,behavior:calm?'auto':'smooth'}));
  document.body.appendChild(toTop);
  let topTicking=false;
  addEventListener('scroll',()=>{if(!topTicking){topTicking=true;requestAnimationFrame(()=>{toTop.classList.toggle('show',scrollY>innerHeight*.6);topTicking=false;});}},{passive:true});
  document.addEventListener('keydown',e=>{
    const t=e.target; if(e.key!=='/'||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA/.test(t.tagName))return;
    e.preventDefault();
    const s=document.getElementById('faq-search');
    if(s) s.focus(); else if(window.__nfOpenSearch) window.__nfOpenSearch();
  });

  // v2.0 — theme toggle, global search, header icon buttons.
  (function(){
    const themeBtns=[...document.querySelectorAll('.theme-toggle')];
    const metaColor=document.querySelector('meta[name="theme-color"]');
    function currentTheme(){
      const explicit=document.documentElement.getAttribute('data-theme');
      if(explicit) return explicit;
      return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    function syncThemeUI(){
      const light = currentTheme()==='light';
      const en = document.documentElement.lang === 'en';
      themeBtns.forEach(b=>b.setAttribute('aria-label', light ? (en ? 'Switch to dark theme' : 'Koyu temaya geç') : (en ? 'Switch to light theme' : 'Açık temaya geç')));
      if(metaColor) metaColor.setAttribute('content', light ? '#f7f3ff' : '#090710');
    }
    function setTheme(t){
      document.documentElement.setAttribute('data-theme', t);
      try{localStorage.setItem('nf-theme', t);}catch(e){}
      syncThemeUI();
    }
    themeBtns.forEach(b=>b.addEventListener('click',()=>setTheme(currentTheme()==='light'?'dark':'light')));
    syncThemeUI();
    window.addEventListener('nightfox:languagechange', syncThemeUI);

    // v2.9 — independent snow & background-light toggles.
    function makeSimpleToggle(attr, storageKey, btnSelector, eventName, labelOn, labelOff){
      const btns=[...document.querySelectorAll(btnSelector)];
      function enabled(){ return document.documentElement.getAttribute(attr) !== 'off'; }
      function sync(){
        const en = document.documentElement.lang === 'en';
        const on = enabled();
        btns.forEach(b=>{
          b.setAttribute('aria-pressed', String(on));
          const label = on ? (en?labelOn.en:labelOn.tr) : (en?labelOff.en:labelOff.tr);
          b.setAttribute('aria-label', label);
          b.setAttribute('title', label);
        });
      }
      function set(on, persist){
        document.documentElement.setAttribute(attr, on ? 'on' : 'off');
        if(persist){ try{ localStorage.setItem(storageKey, on ? 'on' : 'off'); }catch(e){} }
        sync();
        window.dispatchEvent(new CustomEvent(eventName, { detail: { enabled: Boolean(on) } }));
      }
      btns.forEach(b=>b.addEventListener('click', ()=> set(!enabled(), true)));
      sync();
      window.addEventListener('nightfox:languagechange', sync);
    }
    makeSimpleToggle('data-snow','nf-snow','[data-nf-snow-btn]','nightfox:snowchange',
      {en:'Turn snow off', tr:'Kar efektini kapat'}, {en:'Turn snow on', tr:'Kar efektini aç'});
    makeSimpleToggle('data-glow','nf-glow','[data-nf-glow-btn]','nightfox:glowchange',
      {en:'Turn background lights off', tr:'Arkaplan ışıklarını kapat'}, {en:'Turn background lights on', tr:'Arkaplan ışıklarını aç'});

    const data = window.NIGHTFOX_SEARCH || [];
    let overlay, input, resultsBox, activeIndex=-1, currentItems=[];
    function buildModal(){
      overlay=document.createElement('div'); overlay.className='search-overlay'; overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-modal','true');
      overlay.innerHTML =
        '<div class="search-modal">'+
          '<input type="text" class="search-input" placeholder="'+(document.documentElement.lang==='en'?'Search pages…':'Sayfa ara…')+'" aria-label="'+(document.documentElement.lang==='en'?'Search the site':'Sitede ara')+'">'+
          '<div class="search-divider"></div>'+
          '<div class="search-results"></div>'+
          '<div class="search-hint"><span>'+(document.documentElement.lang==='en'?'↑↓ to navigate · Enter to open':'↑↓ gezin · Enter aç')+'</span><span><kbd>Esc</kbd> '+(document.documentElement.lang==='en'?'to close':'kapat')+'</span></div>'+
        '</div>';
      document.body.appendChild(overlay);
      input=overlay.querySelector('.search-input'); resultsBox=overlay.querySelector('.search-results');
      overlay.addEventListener('click',e=>{if(e.target===overlay) closeSearch();});
      input.addEventListener('input',render);
      input.addEventListener('keydown',e=>{
        if(e.key==='ArrowDown'){e.preventDefault(); move(1);}
        else if(e.key==='ArrowUp'){e.preventDefault(); move(-1);}
        else if(e.key==='Enter'){e.preventDefault(); const it=currentItems[activeIndex]||currentItems[0]; if(it) location.href=it.url;}
        else if(e.key==='Escape'){closeSearch();}
      });
    }
    function move(dir){
      if(!currentItems.length) return;
      activeIndex=(activeIndex+dir+currentItems.length)%currentItems.length;
      paintActive();
    }
    function paintActive(){
      [...resultsBox.children].forEach((el,i)=>el.classList.toggle('active', i===activeIndex));
      const el=resultsBox.children[activeIndex]; if(el) el.scrollIntoView({block:'nearest'});
    }
    function render(){
      const en=document.documentElement.lang==='en';
      const q=input.value.trim().toLocaleLowerCase('tr');
      currentItems = !q ? data : data.filter(item=>{
        const hay=[en?item.title_en:item.title_tr, en?item.desc_en:item.desc_tr, ...(en?item.kw_en:item.kw_tr)].join(' ').toLocaleLowerCase('tr');
        return hay.includes(q);
      });
      activeIndex = currentItems.length ? 0 : -1;
      if(!currentItems.length){
        resultsBox.innerHTML = '<div class="search-empty">'+(en?'No matching page found.':'Eşleşen bir sayfa bulunamadı.')+'</div>';
        return;
      }
      resultsBox.innerHTML = currentItems.map((item,i)=>(
        '<a class="search-result'+(i===0?' active':'')+'" href="'+item.url+'">'+
          '<span class="sr-icon">'+item.icon+'</span>'+
          '<span><b>'+(en?item.title_en:item.title_tr)+'</b><span>'+(en?item.desc_en:item.desc_tr)+'</span></span>'+
        '</a>'
      )).join('');
      [...resultsBox.querySelectorAll('.search-result')].forEach((el,i)=>el.addEventListener('mouseenter',()=>{activeIndex=i;paintActive();}));
    }
    function openSearch(){
      if(!overlay) buildModal();
      overlay.classList.add('open'); input.value=''; render(); input.focus();
      document.body.style.overflow='hidden';
    }
    function closeSearch(){
      if(!overlay) return;
      overlay.classList.remove('open'); document.body.style.overflow='';
    }
    document.querySelectorAll('.search-trigger').forEach(b=>b.addEventListener('click',openSearch));
    document.addEventListener('keydown',e=>{
      if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){e.preventDefault(); openSearch();}
    });
    window.addEventListener('nightfox:languagechange', () => {
      const en = document.documentElement.lang === 'en';
      if (input) {
        input.placeholder = en ? 'Search pages…' : 'Sayfa ara…';
        input.setAttribute('aria-label', en ? 'Search the site' : 'Sitede ara');
      }
      const hint = overlay?.querySelector('.search-hint');
      if (hint) hint.innerHTML = en
        ? '<span>↑↓ to navigate · Enter to open</span><span><kbd>Esc</kbd> to close</span>'
        : '<span>↑↓ gezin · Enter aç</span><span><kbd>Esc</kbd> kapat</span>';
      if (overlay?.classList.contains('open')) render();
    });
    window.__nfOpenSearch = openSearch;
  })();
})();
