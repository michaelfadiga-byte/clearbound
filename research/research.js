// Clearbound Research: small page behaviours. No dependencies.
(function () {
  var preview = document.body.getAttribute('data-mode') === 'preview';

  // Contents rail: open on wide screens, collapsed on narrow ones.
  function setToc() {
    var narrow = window.matchMedia('(max-width: 1000px)').matches;
    document.querySelectorAll('details.toc').forEach(function (d) {
      if (narrow) { d.removeAttribute('open'); } else { d.setAttribute('open', ''); }
    });
  }
  setToc();
  window.matchMedia('(max-width: 1000px)').addEventListener('change', setToc);

  // Highlight the section being read.
  if ('IntersectionObserver' in window) {
    var links = {};
    document.querySelectorAll('.toc a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        var a = links[e.target.id];
        if (!a) { return; }
        a.closest('ol').querySelectorAll('a').forEach(function (x) { x.classList.remove('is-active'); });
        a.classList.add('is-active');
      });
    }, { rootMargin: '-90px 0px -65% 0px', threshold: 0 });
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { io.observe(el); }
    });
  }

  if (!preview) { return; }

  // Preview only: the three pages live in one file and switch on the hash.
  var views = { 'research': 'view-research', 'market-turn': 'view-note', 'infrastructure': 'view-paper' };
  var titles = {
    'view-research': 'Clearbound research preview',
    'view-note': 'The 2027 cyber market turn',
    'view-paper': 'Insurance as Infrastructure'
  };
  function route() {
    var id = views[location.hash.replace('#', '')] || 'view-research';
    document.querySelectorAll('[data-view]').forEach(function (v) { v.hidden = v.id !== id; });
    document.title = titles[id];
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  window.addEventListener('hashchange', route);
  route();

  // In the preview the hash is used for page switching, so in-page links scroll by script.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-scroll]');
    if (!a) { return; }
    var el = document.getElementById(a.getAttribute('href').slice(1));
    if (!el) { return; }
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
