// S S Trading Corporation: small progressive enhancements. The site works without this file.
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header shadow once the page scrolls
  var header = document.querySelector('[data-header]');
  function onScroll() { header && header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector('[data-nav-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = doc.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        doc.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  document.querySelectorAll('[data-submenu-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var menu = btn.parentElement.querySelector('.mega');
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  });

  // Years since founding, from the visitor's own date, so it stays right between site rebuilds
  document.querySelectorAll('[data-since]').forEach(function (el) {
    var years = String(new Date().getFullYear() - parseInt(el.getAttribute('data-since'), 10));
    el.setAttribute('data-count', years);
    el.textContent = years;
  });

  // Reveal on scroll and count-up numbers
  var items = document.querySelectorAll('[data-reveal]');
  var counters = document.querySelectorAll('[data-count]');
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });

  function countUp(el) {
    var raw = el.getAttribute('data-count');
    var target = parseInt(raw.replace(/[^0-9]/g, ''), 10);
    var suffix = raw.replace(/[0-9,]/g, '');
    if (!target) return;
    var start = null, dur = 1400;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var co = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      countUp(e.target);
      co.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  counters.forEach(function (el) { co.observe(el); });
})();
