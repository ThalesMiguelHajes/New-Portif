(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

  /* ---------------------------------------------------------------
     Idioma (PT-BR / EN)
     O português está no HTML; o inglês fica em data-en (conteúdo) e
     data-en-<atributo> (alt, aria-label, data-caption, content, href).
     ?lang=en abre direto em inglês; a escolha fica salva no navegador.
     --------------------------------------------------------------- */
  var store = {
    get: function () { try { return localStorage.getItem('lang'); } catch (e) { return null; } },
    set: function (v) { try { localStorage.setItem('lang', v); } catch (e) {} }
  };

  var textEls = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  var attrEls = [];
  Array.prototype.forEach.call(document.querySelectorAll('*'), function (el) {
    var list = [];
    for (var i = 0; i < el.attributes.length; i++) {
      var n = el.attributes[i].name;
      // data-en-caption traduz o atributo data-caption; os demais têm o mesmo nome
      if (n.indexOf('data-en-') === 0) list.push(n === 'data-en-caption' ? 'data-caption' : n.slice(8));
    }
    if (list.length) attrEls.push({ el: el, attrs: list });
  });

  // guarda o português original na primeira troca
  textEls.forEach(function (el) { el._pt = el.innerHTML; });
  attrEls.forEach(function (o) {
    o.pt = {};
    o.attrs.forEach(function (a) { o.pt[a] = o.el.getAttribute(a); });
  });

  var current = 'pt';
  function setLang(lang, save) {
    if (lang !== 'en') lang = 'pt';
    current = lang;
    var en = lang === 'en';
    textEls.forEach(function (el) {
      el.innerHTML = en ? el.getAttribute('data-en') : el._pt;
    });
    attrEls.forEach(function (o) {
      o.attrs.forEach(function (a) {
        var v = en ? o.el.getAttribute(a === 'data-caption' ? 'data-en-caption' : 'data-en-' + a) : o.pt[a];
        if (v === null) o.el.removeAttribute(a); else o.el.setAttribute(a, v);
      });
    });
    doc.lang = en ? 'en' : 'pt-BR';
    document.title = document.querySelector('title').textContent;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    if (save) {
      store.set(lang);
      try {
        var url = new URL(location.href);
        if (en) url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) {}
    }
    refreshCv();
    doc.classList.remove('lang-en-pending');
  }

  var q = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  var initial = q === 'en' || q === 'pt' ? q : store.get();
  if (q === 'en' || q === 'pt') store.set(q);

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
  });

  /* ---------------------------------------------------------------
     Currículos: só viram link quando data-pronto="sim".
     --------------------------------------------------------------- */
  function refreshCv() {
    document.querySelectorAll('[data-cv]').forEach(function (el) {
      var ready = el.getAttribute('data-pronto') === 'sim';
      var label = el.querySelector('[data-en]') || el;
      var name = label.textContent.trim();
      var soon = current === 'en' ? 'coming soon' : 'em breve';
      if (ready) {
        var a = el.tagName === 'A' ? el : null;
        if (!a) {
          a = document.createElement('a');
          for (var i = 0; i < el.attributes.length; i++) a.setAttribute(el.attributes[i].name, el.attributes[i].value);
          a.innerHTML = el.innerHTML;
          el.parentNode.replaceChild(a, el);
          // o rótulo dentro do link continua sendo traduzido
          var inner = a.querySelector('[data-en]');
          if (inner) { inner._pt = label._pt; textEls[textEls.indexOf(label)] = inner; }
        }
        a.href = a.getAttribute('data-cv');
        a.setAttribute('download', '');
        a.classList.add('is-ready');
        a.setAttribute('aria-label', (current === 'en' ? 'Download résumé (PDF): ' : 'Baixar currículo (PDF): ') + name);
      } else {
        el.setAttribute('aria-disabled', 'true');
        el.setAttribute('data-soon', soon);
        el.setAttribute('title', current === 'en' ? 'Coming soon' : 'Em breve');
        el.setAttribute('aria-label', name + ': ' + soon);
      }
    });
  }

  setLang(initial === 'en' ? 'en' : 'pt', false);

  /* ---------------------------------------------------------------
     Menu no celular
     --------------------------------------------------------------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function closeMenu(focusBtn) {
    if (!doc.classList.contains('menu-open')) return;
    doc.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (focusBtn) menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () {
    var open = !doc.classList.contains('menu-open');
    doc.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
  });
  menu.addEventListener('click', function (ev) { if (ev.target.closest('a')) closeMenu(false); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeMenu(true); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1060) closeMenu(false); });

  /* ---------------------------------------------------------------
     Barra do topo ganha fundo ao rolar
     --------------------------------------------------------------- */
  var bar = document.querySelector('.topbar');
  function onScroll() { bar.classList.toggle('is-scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------------------------------------------------------
     Entrada suave dos blocos
     --------------------------------------------------------------- */
  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }
  // quem chega por âncora (ex.: #curriculos) vê o bloco na hora
  document.addEventListener('focusin', function (ev) {
    var r = ev.target.closest && ev.target.closest('.reveal');
    if (r) r.classList.add('is-visible');
  });

  /* ---------------------------------------------------------------
     Luz que segue o mouse nos visuais dos casos
     --------------------------------------------------------------- */
  document.querySelectorAll('.viz, .photo-stack').forEach(function (el) {
    el.addEventListener('pointermove', function (ev) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      el.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });

  /* ---------------------------------------------------------------
     Visualizador: vídeos do YouTube e fotos ampliadas
     --------------------------------------------------------------- */
  var dlg = document.querySelector('.viewer');
  var stage = dlg.querySelector('.viewer__stage');
  var caption = dlg.querySelector('.viewer__caption');
  var opener = null;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function open(html, text, from) {
    opener = from || null;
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
      var title = t.closest('.talk').querySelector('h3').textContent.replace(/\s+/g, ' ').trim();
      open('<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(t.dataset.yt) +
        '?autoplay=1&rel=0&hl=' + (current === 'en' ? 'en' : 'pt-BR') + '" title="' + esc(title) +
        '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>',
        title + ' · Thales Hajes', t);
    } else {
      var alt = (t.querySelector('img') || {}).alt || '';
      open('<img src="' + esc(t.dataset.full) + '" alt="' + esc(alt) + '">', t.getAttribute('data-caption'), t);
    }
  });
  dlg.querySelector('.viewer__close').addEventListener('click', close);
  dlg.addEventListener('click', function (ev) { if (ev.target === dlg) close(); });
  dlg.addEventListener('close', function () {
    stage.innerHTML = '';
    if (opener && opener.focus) opener.focus();
  });

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
