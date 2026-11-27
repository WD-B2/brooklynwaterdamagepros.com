(function () {
  var d = document, root = d.documentElement;
  var btn = d.querySelector('.hamburger'), drawer = d.getElementById('mob-drawer'), ov = d.getElementById('mob-overlay');
  var closeBtn = d.querySelector('.mob-close');
  function setOpen(o) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', o);
    ov.classList.toggle('is-open', o);
    btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    root.style.overflow = o ? 'hidden' : '';
  }
  if (btn) btn.addEventListener('click', function () { setOpen(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
  if (ov) ov.addEventListener('click', function () { setOpen(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  if (drawer) drawer.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
  var mq = window.matchMedia('(min-width: 769px)');
  function onMq() { if (mq.matches) setOpen(false); }
  if (mq.addEventListener) mq.addEventListener('change', onMq);
  var foot = d.querySelector('.sitefoot'), fab = d.querySelector('.fab-call'), bar = d.querySelector('.mobile-sticky-call');
  if (foot && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      var hide = es[0].isIntersecting;
      if (fab) fab.classList.toggle('is-hidden', hide);
      if (bar) bar.classList.toggle('is-hidden', hide);
    }).observe(foot);
  }
})();
