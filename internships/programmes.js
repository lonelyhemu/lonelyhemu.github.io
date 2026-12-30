(function () {
  const D = PROGRAMMES;
  const rail = document.getElementById('hubRail');
  const body = document.getElementById('hubBody');
  let cur;
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }
  function list(a) {
    return (
      '<ul>' +
      a
        .map(function (x) {
          return '<li>' + (x.push ? '<b>' + x[0] + '</b>' + x[1] : x) + '</li>';
        })
        .join('') +
      '</ul>'
    );
  }
  function level(i) {
    var l = D[cur].levels[i];
    body.querySelector('.hb-level').textContent = l[2];
    [].forEach.call(body.querySelectorAll('.hb-weeks button'), function (b, j) {
      b.setAttribute('aria-pressed', i === j);
    });
  }
  function show(k) {
    cur = k;
    var d = D[k],
      key = k;
    [].forEach.call(rail.children, function (b) {
      b.setAttribute('aria-pressed', b.dataset.k === k);
    });
    body.innerHTML =
      '<div class="hb-top"><div><h3>' +
      d.name +
      '</h3><p>' +
      d.desc +
      '</p><button type="button" class="btn-solid">Register for this programme</button></div><div class="hb-art">' +
      SCENES[key].svg('hub') +
      '</div></div>' +
      '<h4 class="hb-h">Your 16 weeks</h4><div class="hb-weeks">' +
      d.levels
        .map(function (l, i) {
          return (
            '<button type="button" data-i="' +
            i +
            '"><b>' +
            l[0] +
            '</b><span>' +
            l[1] +
            '</span></button>'
          );
        })
        .join('') +
      '</div><p class="hb-level" aria-live="polite"></p>' +
      '<div class="hb-two"><div><h4 class="hb-h">What you leave with</h4>' +
      list(d.out) +
      '</div><div><h4 class="hb-h">Where these skills are used</h4>' +
      list(d.apps) +
      '</div></div>' +
      '<h4 class="hb-h">Your free toolkit</h4><div class="hb-tools">' +
      d.tools
        .map(function (t) {
          return (
            '<details><summary>' +
            t[0] +
            '</summary><p>' +
            t[1] +
            '</p><pre>' +
            esc(t[3]) +
            '</pre><p>' +
            t[4] +
            '</p><a href="' +
            t[2] +
            '" target="_blank" rel="noopener">Official site</a></details>'
          );
        })
        .join('') +
      '</div>';
    showLabelsStatic(body.querySelector('svg'));
    body.querySelector('.btn-solid').onclick = function () {
      openRegPopup(d.formVal || DOMAIN_DATA[key].formValue);
    };
    [].forEach.call(body.querySelectorAll('.hb-weeks button'), function (b) {
      b.onclick = function () {
        level(+b.dataset.i);
      };
    });
    level(0);
  }
  Object.keys(D).forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.k = k;
    b.textContent = D[k].tab;

    b.onclick = function () {
      if (cur === k && location.pathname === '/internship-' + k + '/') return;
      history.pushState(null, '', '/internship-' + k + '/');
      syncProgramme();
    };
    rail.appendChild(b);
  });
  function syncProgramme() {
    const match = location.pathname.match(/^\/internship-([a-z]+)\/?$/);
    const key = match && Object.hasOwn(D, match[1]) ? match[1] : 'vlsi';
    show(key);
    document.title = (match ? D[key].name : 'Internships') + ' | Reaperotics';
    document.querySelector('link[rel="canonical"]').href = 'https://reaperotics.me' + location.pathname;
  }
  syncProgramme();
  addEventListener('popstate', syncProgramme);
})();
