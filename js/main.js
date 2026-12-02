(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const goal = name => { if (typeof ym === 'function' && window.METRIKA_ID) ym(window.METRIKA_ID, 'reachGoal', name); };
  document.addEventListener('click', e => { const g = e.target.closest('[data-goal]'); if (g) goal(g.dataset.goal); });
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Slow fade-in of blocks on scroll */
  const hasIO = 'IntersectionObserver' in window;
  const reveal = !hasIO ? null : new IntersectionObserver((entries, obs) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => (hasIO ? reveal.observe(el) : el.classList.add('is-visible')));

  /* Nav appears after the hero */
  const nav = $('.site-nav');
  if (hasIO) new IntersectionObserver(([e]) => nav.classList.toggle('is-visible', !e.isIntersecting), { threshold: 0.02 }).observe($('.hero'));

  /* Scroll progress (nav) + light parallax (intro) */
  const parallax = $('[data-parallax]');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty('--progress', max > 0 ? (scrollY / max).toFixed(3) : 0);
    if (parallax && !reduceMotion) {
      const r = parallax.parentElement.getBoundingClientRect();
      parallax.style.transform = `translate3d(0, ${((r.top + r.height / 2 - innerHeight / 2) * -0.12).toFixed(1)}px, 0)`;
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Work dialog. Title and price are read from the caption; size from data-size. */
  const dialog = $('#work-dialog');
  const dImage = $('#work-dialog-image');
  const dContact = $('#work-dialog-contact');
  const footerContact = $('[data-assistant]'); /* single source of the representative's link */

  const contactUrl = (title, series) => {
    const base = footerContact.href.split('?')[0];
    if (base.startsWith('tel:')) return base;
    const key = base.startsWith('mailto:') ? 'body' : 'text';
    const text = `Здравствуйте! Интересует работа «${title}» из серии «${series}».`;
    return `${base}${base.includes('?') ? '&' : '?'}${key}=${encodeURIComponent(text)}`;
  };

  const openWork = item => {
    const title = $('.caption__title', item).textContent;
    const series = $('.series__title', item.closest('.series')).textContent;
    const img = $('img', item);
    dImage.src = img.src;
    dImage.alt = img.alt;
    $('#work-dialog-title').textContent = title;
    $('#work-dialog-series').textContent = `Серия «${series}»`;
    $('#work-dialog-size').textContent = item.dataset.size;
    $('#work-dialog-price').textContent = $('.caption__price', item).textContent;
    dContact.href = contactUrl(title, series);
    dialog.showModal();
    goal('work_open');
  };

  $$('.item').forEach(item => {
    const open = () => openWork(item);
    $('.link-button', item).addEventListener('click', open);
    const frame = $('.frame', item);
    frame.addEventListener('click', open);
    frame.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  $('#work-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  /* Lightbox: click the picture in the dialog to open full screen; click again to zoom */
  const lightbox = $('#lightbox');
  const lImage = $('#lightbox-image');
  const scroller = $('.lightbox__scroller');
  const openLightbox = (src = dImage.src, alt = dImage.alt) => { lImage.src = src; lImage.alt = alt; lightbox.classList.remove('is-zoomed'); lightbox.showModal(); };
  dImage.addEventListener('click', () => { openLightbox(); goal('work_zoom'); });
  $$('[data-lightbox]').forEach(b => b.addEventListener('click', () => openLightbox(b.dataset.src, b.dataset.alt)));
  dImage.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(); } });
  lImage.addEventListener('click', () => {
    lightbox.classList.toggle('is-zoomed');
    scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;
    scroller.scrollTop = (scroller.scrollHeight - scroller.clientHeight) / 2;
  });
  $('#lightbox-close').addEventListener('click', () => lightbox.close());
})();
