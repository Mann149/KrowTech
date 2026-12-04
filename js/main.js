(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var projects = window.KROW_PROJECTS || [];
  var grid = document.getElementById('work');
  var total = String(projects.length).padStart(2, '0');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  grid.innerHTML = projects.map(function (p, i) {
    var n = String(i + 1).padStart(2, '0');
    var media = p.image
      ? '<img class="card__img" src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy" decoding="async">'
      : '<div class="card__img art ' + esc(p.art) + '" role="img" aria-label="' + esc(p.alt || p.title) + '"></div>';
    return '<a class="card" href="' + esc(p.url || '#') + '" data-tags="' + p.tags.join(' ') + '">' +
      '<div class="card__media">' + media + '</div><div class="card__shade"></div>' +
      '<div class="card__top"><span class="card__cat">Project / ' + esc(p.category) + '</span><h3 class="card__title">' + esc(p.title) + '</h3></div>' +
      '<span class="card__arrow" aria-hidden="true">↗</span>' +
      '<div class="card__bottom"><p class="card__desc">' + esc(p.desc) + '</p><span class="card__num">' + n + ' / ' + total + '</span></div></a>';
  }).join('');

  var cats = document.querySelectorAll('.cat');
  var cards = grid.querySelectorAll('.card');
  cats.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.filter;
      cats.forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
      cards.forEach(function (c) {
        var show = f === 'all' || c.dataset.tags.split(' ').indexOf(f) > -1;
        c.hidden = !show;
        if (show && !reduce) { c.classList.remove('fade-in'); void c.offsetWidth; c.classList.add('fade-in'); }
      });
    });
  });
  document.getElementById('cats').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var list = Array.prototype.slice.call(cats), i = list.indexOf(document.activeElement);
    if (i < 0) return;
    var next = list[(i + (e.key === 'ArrowRight' ? 1 : list.length - 1)) % list.length];
    next.focus(); next.click();
  });

  var nav = document.querySelector('.nav'), toggle = document.querySelector('.nav__toggle');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  document.querySelectorAll('.nav__mobile a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }
})();
