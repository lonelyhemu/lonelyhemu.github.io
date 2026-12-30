(() => {
  var root = document.documentElement,
    tb = document.getElementById('theme'),
    mb = document.getElementById('menu'),
    nv = document.getElementById('nav');
  function label() {
    var s = 'Switch to ' + (root.dataset.theme === 'dark' ? 'light' : 'dark') + ' theme';
    tb.title = s;
    tb.setAttribute('aria-label', s);
  }
  label();
  tb.onclick = function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch (e) {}
    label();
  };
  function menu(o) {
    nv.classList.toggle('open', o);
    mb.setAttribute('aria-expanded', o);
  }
  mb.onclick = function () {
    menu(!nv.classList.contains('open'));
  };
  nv.onclick = function (e) {
    if (e.target.tagName === 'A') menu(false);
  };

  // Keep old bookmarks usable without turning regular links into hash navigation.
  const hash = location.hash.slice(1);
  const paths = JSON.parse(document.getElementById('site-paths').textContent);
  const to = hash === 'home' ? '/' : '/' + hash + '/';
  if (hash && paths.includes(to)) {
    if (to !== location.pathname) location.replace(to + location.search);
    else history.replaceState(null, '', to + location.search);
  }
  const jumps = {
    overview: '#overview',
    vision: '.vision-panel',
    mission: '.mission-list',
    people: '.people-grid',
  };
  const jump = jumps[document.body.dataset.jump];
  if (jump) {
    const scrollToTarget = () => document.querySelector(jump)?.scrollIntoView({ behavior: 'instant' });
    scrollToTarget();
    document.fonts.ready.then(scrollToTarget);
  }
  window.addEventListener('pageshow', () => menu(false));
})();
