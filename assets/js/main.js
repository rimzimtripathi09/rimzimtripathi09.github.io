(function () {
  // ── Mobile nav toggle
  var t = document.querySelector('.nav-toggle');
  var l = document.querySelector('.nav-links');
  if (t && l) {
    t.addEventListener('click', function () {
      var open = l.classList.toggle('open');
      t.setAttribute('aria-expanded', open);
    });
    l.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { l.classList.remove('open'); });
    });
  }

  // ── Nav shadow + back-to-top on scroll
  var nav = document.querySelector('.nav');
  var top = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (top) top.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── AOS: tag every .reveal element, staggering siblings in a grid
  if (window.AOS) {
    document.querySelectorAll('.reveal').forEach(function (el) {
      if (el.hasAttribute('data-aos')) return;
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
      var i = sibs.indexOf(el);
      el.setAttribute('data-aos', 'fade-up');
      if (sibs.length > 1) el.setAttribute('data-aos-delay', String(Math.min(i, 3) * 100));
    });
    AOS.init({ duration: 750, easing: 'ease-out-cubic', once: true, offset: 60 });
  } else {
    // AOS failed to load: make sure nothing stays hidden
    document.querySelectorAll('[data-aos]').forEach(function (el) { el.removeAttribute('data-aos'); });
  }

  // ── Rotating role text
  var typed = document.getElementById('typed');
  if (typed) {
    var words = ['PHP & MySQL', 'ASP.NET & C#', 'SQL Server', 'APIs & Integrations'];
    var wi = 0;
    setInterval(function () {
      typed.classList.add('swap');
      setTimeout(function () {
        wi = (wi + 1) % words.length;
        typed.textContent = words[wi];
        typed.classList.remove('swap');
      }, 300);
    }, 2600);
  }

  // ── Count-up numbers
  var counters = document.querySelectorAll('[data-count]');
  function runCount(el) {
    var end = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '', n = 0;
    var step = Math.max(1, Math.ceil(end / 20));
    var iv = setInterval(function () {
      n = Math.min(end, n + step);
      el.textContent = n + suf;
      if (n >= end) clearInterval(iv);
    }, 60);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-count') + (c.getAttribute('data-suffix') || ''); });
  }

  // ── Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
