/* NightFox Studio v2.6 — motion preference control */
(function () {
  'use strict';
  const root = document.documentElement;
  const headerActions = document.querySelector('.header-actions');
  const nav = document.querySelector('.main-nav');
  const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function currentEnabled() {
    return root.dataset.effects !== 'off';
  }
  function setEnabled(enabled, persist) {
    root.dataset.effects = enabled ? 'on' : 'off';
    if (persist) {
      try { localStorage.setItem('nf-effects', enabled ? 'on' : 'off'); } catch (_) {}
    }
    syncButtons();
    window.dispatchEvent(new CustomEvent('nightfox:effectschange', {
      detail: { enabled: Boolean(enabled) }
    }));
  }
  function labelText(enabled) {
    const en = root.lang === 'en';
    if (enabled) return en ? 'Turn motion effects off' : 'Hareketli efektleri kapat';
    return en ? 'Turn motion effects on' : 'Hareketli efektleri aç';
  }
  function syncButtons() {
    const enabled = currentEnabled();
    document.querySelectorAll('.effects-toggle, .effects-nav-toggle').forEach((button) => {
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', labelText(enabled));
      button.setAttribute('title', labelText(enabled));
      const text = button.querySelector('[data-effects-label]');
      if (text) text.textContent = enabled
        ? (root.lang === 'en' ? 'Motion: on' : 'Hareket: açık')
        : (root.lang === 'en' ? 'Motion: off' : 'Hareket: kapalı');
    });
  }
  function makeButton(className, compact) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-pressed', String(currentEnabled()));
    button.innerHTML = compact
      ? '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.34-5.66" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4 4v4h4M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<span aria-hidden="true">✧</span><span data-effects-label></span>';
    button.addEventListener('click', () => setEnabled(!currentEnabled(), true));
    return button;
  }

  if (headerActions && !headerActions.querySelector('.effects-toggle')) {
    const button = makeButton('icon-btn effects-toggle', true);
    const themeButton = headerActions.querySelector('.theme-toggle');
    if (themeButton && themeButton.nextSibling) headerActions.insertBefore(button, themeButton.nextSibling);
    else headerActions.appendChild(button);
  }
  if (nav && !nav.querySelector('.effects-nav-toggle')) {
    nav.appendChild(makeButton('effects-nav-toggle', false));
  }

  syncButtons();
  const langObserver = new MutationObserver(syncButtons);
  langObserver.observe(root, { attributes: true, attributeFilter: ['lang'] });

  // If the visitor changes the OS motion preference during the session,
  // only update the default when they have not explicitly chosen a setting.
  const onSystemMotionChange = () => {
    let saved = null;
    try { saved = localStorage.getItem('nf-effects'); } catch (_) {}
    if (saved === null) setEnabled(!mediaReduced.matches, false);
  };
  if (mediaReduced.addEventListener) mediaReduced.addEventListener('change', onSystemMotionChange);
  else if (mediaReduced.addListener) mediaReduced.addListener(onSystemMotionChange);
})();


/* v2.7 — subtle page transitions. Disabled with motion effects or reduced-motion. */
(function () {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (root.dataset.effects === 'off' || reduced) return;

  document.body.classList.add('nf-page-enter');
  requestAnimationFrame(() => document.body.classList.add('nf-page-ready'));

  const overlay = document.createElement('div');
  overlay.className = 'nf-page-transition';
  overlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(overlay);

  let navigating = false;
  document.addEventListener('click', (event) => {
    if (root.dataset.effects === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
    if (link.closest('[data-no-transition]')) return;

    let destination;
    try { destination = new URL(link.href, location.href); } catch (_) { return; }
    if (destination.origin !== location.origin) return;
    if (destination.pathname === location.pathname && destination.hash) return;
    if (destination.pathname === location.pathname || !/\.html?$/i.test(destination.pathname)) return;

    event.preventDefault();
    if (navigating) return;
    navigating = true;
    overlay.classList.add('is-visible');
    window.setTimeout(() => { location.href = destination.href; }, 190);
  });
})();


/* v2.8 — optional low-power mode for mobile and slower devices. */
(function () {
  const root = document.documentElement;
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  let saved = null;
  try { saved = localStorage.getItem('nf-performance'); } catch (_) {}
  root.dataset.performance = saved || (mobile ? 'low' : 'full');

  const headerActions = document.querySelector('.header-actions');
  const nav = document.querySelector('.main-nav');
  const isLow = () => root.dataset.performance === 'low';

  function updateLabels() {
    const en = root.lang === 'en';
    const label = isLow()
      ? (en ? 'Disable performance mode' : 'Performans modunu kapat')
      : (en ? 'Enable performance mode' : 'Performans modunu aç');
    document.querySelectorAll('.performance-toggle,.performance-nav-toggle').forEach(button => {
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(isLow()));
      const text = button.querySelector('[data-performance-label]');
      if (text) text.textContent = isLow()
        ? (en ? 'Performance: on' : 'Performans: açık')
        : (en ? 'Performance: off' : 'Performans: kapalı');
    });
  }

  function setLowPower(next) {
    root.dataset.performance = next ? 'low' : 'full';
    try { localStorage.setItem('nf-performance', next ? 'low' : 'full'); } catch (_) {}
    updateLabels();
    window.dispatchEvent(new CustomEvent('nightfox:performancechange', {
      detail: { lowPower: Boolean(next) }
    }));
  }

  function buildButton(className, compact) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.innerHTML = compact
      ? '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
      : '<span aria-hidden="true">◌</span><span data-performance-label></span>';
    button.addEventListener('click', () => setLowPower(!isLow()));
    return button;
  }

  if (headerActions && !headerActions.querySelector('.performance-toggle')) {
    const button = buildButton('icon-btn performance-toggle', true);
    const effects = headerActions.querySelector('.effects-toggle');
    if (effects && effects.nextSibling) headerActions.insertBefore(button, effects.nextSibling);
    else headerActions.appendChild(button);
  }
  if (nav && !nav.querySelector('.performance-nav-toggle')) {
    nav.appendChild(buildButton('performance-nav-toggle', false));
  }

  updateLabels();
  const observer = new MutationObserver(updateLabels);
  observer.observe(root, { attributes: true, attributeFilter: ['lang'] });
})();

/* v2.8 — branded, short intro loader; never blocks the site if a resource stalls. */
(function () {
  const loader = document.getElementById('site-loader');
  if (!loader) return;
  let removed = false;
  const remove = () => {
    if (removed) return;
    removed = true;
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 520);
  };
  if (document.readyState === 'complete') {
    window.setTimeout(remove, 260);
  } else {
    window.addEventListener('load', () => window.setTimeout(remove, 320), { once: true });
    window.setTimeout(remove, 2400);
  }
})();

/* v2.8 — subtle pointer spotlight. */
(function () {
  const root = document.documentElement;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!canHover) return;
  let scheduled = false;
  window.addEventListener('pointermove', event => {
    if (root.dataset.effects === 'off' || root.dataset.performance === 'low') return;
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      root.style.setProperty('--nf-pointer-x', `${event.clientX}px`);
      root.style.setProperty('--nf-pointer-y', `${event.clientY}px`);
      scheduled = false;
    });
  }, { passive: true });
})();
