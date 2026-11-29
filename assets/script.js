(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

  // Barra do topo ganha fundo ao rolar
  var bar = document.querySelector('.topbar');
  function onScroll() { bar.classList.toggle('is-scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Entrada suave dos blocos
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Luz que segue o mouse nos visuais dos casos
  document.querySelectorAll('.viz, .photo-stack').forEach(function (el) {
    el.addEventListener('pointermove', function (ev) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      el.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });

  // Visualizador: vídeos do YouTube e fotos ampliadas
  var dlg = document.querySelector('.viewer');
  var stage = dlg.querySelector('.viewer__stage');
  var caption = dlg.querySelector('.viewer__caption');

  function open(html, text) {
    stage.innerHTML = html;
    caption.textContent = text || '';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function close() {
    stage.innerHTML = '';
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-yt], [data-full]');
    if (!t) return;
    if (t.dataset.yt) {
      var title = t.closest('.talk').querySelector('h3').textContent;
      open('<iframe src="https://www.youtube-nocookie.com/embed/' + t.dataset.yt +
        '?autoplay=1&rel=0" title="' + title + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>',
        title + ' · Thales Hajes');
    } else {
      var alt = (t.querySelector('img') || {}).alt || '';
      open('<img src="' + t.dataset.full + '" alt="' + alt.replace(/"/g, '&quot;') + '">', t.dataset.caption);
    }
  });
  dlg.querySelector('.viewer__close').addEventListener('click', close);
  dlg.addEventListener('click', function (ev) { if (ev.target === dlg) close(); });
  dlg.addEventListener('close', function () { stage.innerHTML = ''; });

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
