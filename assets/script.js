(function () {
  var root = document.documentElement;

  // Tema claro/escuro (lembrado no navegador)
  try {
    var saved = localStorage.getItem('tema');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}
  if (!root.getAttribute('data-theme')) {
    root.setAttribute('data-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  document.querySelector('.theme-toggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('tema', next); } catch (e) {}
  });

  // Filtro dos estudos de caso
  var chips = document.querySelectorAll('.chip');
  var cases = document.querySelectorAll('.case');
  var empty = document.querySelector('.empty');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      var f = chip.dataset.filter, shown = 0;
      cases.forEach(function (el) {
        var ok = f === 'todos' || el.dataset.tags.split(' ').indexOf(f) !== -1;
        el.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown > 0;
    });
  });

  // Animação de entrada
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.case, .skill, .steps li, .stats li').forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  document.getElementById('ano').textContent = new Date().getFullYear();
})();
