(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- Domain transition ---------- */
  var tr = document.getElementById('tr'),
    trStage = document.getElementById('trStage'),
    trTitle = document.getElementById('trTitle'),
    trSub = document.getElementById('trSub'),
    trKicker = document.getElementById('trKicker'),
    trBar = document.getElementById('trBar'),
    trSkip = document.getElementById('trSkip');
  var busy = false,
    timer = null,
    pending = null;
  function openDomain(key) {
    if (busy || !Object.hasOwn(DOMAIN_DATA, key)) return;
    if (reduce) {
      location.assign('/domain-' + key + '/');
      return;
    }
    busy = true;
    var d = DOMAIN_DATA[key],
      total = 3300;
    trKicker.textContent = 'Reaperotics  /  Domain ' + d.num.slice(0, 2);
    trTitle.textContent = d.title;
    trSub.textContent = d.overview;
    trStage.innerHTML = SCENES[key].svg('tr');
    tr.hidden = false;
    void tr.offsetWidth;
    tr.classList.add('on');
    document.body.style.overflow = 'hidden';
    trSkip.focus({ preventScroll: true });
    playScene(key, trStage.firstChild, 'build');
    trTitle.animate(
      [
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 700, delay: total - 1400, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }
    );
    trSub.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 600,
      delay: total - 1150,
      fill: 'both',
    });
    trBar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      duration: total,
      easing: 'linear',
      fill: 'both',
    });
    pending = key;
    timer = setTimeout(finish, total);
  }

  function clearTransition() {
    clearTimeout(timer);
    tr.classList.remove('on');
    document.body.style.overflow = '';
    tr.hidden = true;
    trStage.replaceChildren();
    pending = null;
    busy = false;
  }
  function finish() {
    if (!pending) return;
    const key = pending;
    clearTransition();
    location.assign('/domain-' + key + '/');
  }
  window.addEventListener('pageshow', clearTransition);
  trSkip.addEventListener('click', finish);
  document.addEventListener('keydown', function (e) {
    if (pending && (e.key === 'Escape' || e.key === 'Enter')) finish();
  });

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-go]');
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      reduce ||
      !Object.hasOwn(DOMAIN_DATA, link.dataset.go)
    )
      return;
    event.preventDefault();
    openDomain(link.dataset.go);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === ' ' && event.target.matches('.domain-card[data-go]')) {
      event.preventDefault();
      event.target.click();
    }
  });
})();
