(function () {
  var BADGE = {
    uav: 'UAV',
    robotics: 'Robotics',
    embedded: 'Embedded Systems',
    ai: 'Computer Vision',
    cad: 'CAD',
  };
  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }
  /* Social icons. A link of '#' is a placeholder: the icon shows but does not navigate until a real URL is set in PEOPLE. */
  var SOCIAL_SVG = {
      li: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
      gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
      ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    },
    SOCIAL_NAME = { li: 'LinkedIn', gh: 'GitHub', ig: 'Instagram' };
  function socials(p) {
    var out = '';
    ['li', 'gh', 'ig'].forEach(function (k) {
      if (p[k])
        out +=
          '<a class="soc" href="' +
          p[k] +
          '"' +
          (p[k] === '#' ? ' data-pending="1"' : ' target="_blank" rel="noopener"') +
          ' aria-label="' +
          p.name +
          ' on ' +
          SOCIAL_NAME[k] +
          '">' +
          SOCIAL_SVG[k] +
          '</a>';
    });
    return out ? '<div class="soc-row">' + out + '</div>' : '';
  }

  /* ---------- Person page ---------- */
  function fbImg(img) {
    var d = document.createElement('div');
    d.className = 'photo-fallback';
    d.textContent = (img.alt || '')
      .split(/\s+/)
      .map(function (w) {
        return w.replace(/[^A-Za-z]/g, '').charAt(0);
      })
      .join('')
      .slice(0, 2);
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', img.alt);
    img.replaceWith(d);
  }
  function renderPerson(slug) {
    var i = 0;
    PEOPLE.forEach(function (p, k) {
      if (p.slug === slug) i = k;
    });
    var p = PEOPLE[i],
      n = PEOPLE.length,
      pr = PEOPLE[(i + n - 1) % n],
      nx = PEOPLE[(i + 1) % n],
      d = DOMAIN_DATA[p.domain];
    document.getElementById('ppBody').innerHTML =
      '<div class="pp-head"><div class="pp-photo"><img src="' +
      p.img +
      '" alt="' +
      p.name +
      '"><span class="person-badge">' +
      BADGE[p.domain] +
      '</span></div><div>' +
      '<p class="eyebrow">people&nbsp;/&nbsp;' +
      pad(i + 1) +
      '</p><h2>' +
      p.name +
      '</h2><p class="pp-role">' +
      p.role +
      '</p>' +
      '<div class="pp-domain"><small>Works in</small><h3>' +
      d.title +
      '</h3><p>' +
      d.overview +
      '</p></div>' +
      socials(p) +
      '<div class="dp-actions"><a class="btn-solid" href="/domain-' +
      p.domain +
      '/" data-go="' +
      p.domain +
      '">Explore ' +
      d.title +
      ' <b>&rarr;</b></a>' +
      '<button class="btn-outline" type="button" id="ppContact">Contact the team <b>&rarr;</b></button></div>' +
      '<p class="pp-note">A longer profile for ' +
      p.name +
      ' will appear here.</p></div></div>' +
      '<div class="dp-nav" aria-label="Other team members"><a href="/person-' +
      pr.slug +
      '/"><span>&larr; Previous</span><strong>' +
      pr.name +
      '</strong></a><a href="/person-' +
      nx.slug +
      '/"><span>Next &rarr;</span><strong>' +
      nx.name +
      '</strong></a></div>';
    [].forEach.call(document.querySelectorAll('#ppBody [data-pending]'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
      });
    });
    var img = document.querySelector('#ppBody .pp-photo img');
    img.addEventListener('error', function () {
      fbImg(img);
    });
    document.getElementById('ppContact').onclick = function () {
      document.getElementById('openContactPopup').click();
    };
  }

  const slug = document.body.dataset.key;
  if (slug) renderPerson(slug);
  document.querySelectorAll('.person-card').forEach(function (card) {
    const person = PEOPLE.find((p) => p.slug === card.dataset.person);
    if (!person) return;
    card.style.cursor = 'pointer';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'link');
    const go = () => location.assign('/person-' + person.slug + '/');
    card.querySelector('.person-info').insertAdjacentHTML('beforeend', socials(person));
    card.addEventListener('click', function (e) {
      if (e.target.closest('.soc')) {
        if (e.target.closest('[data-pending]')) e.preventDefault();
        return;
      }
      go();
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.target.closest('.soc')) {
        go();
      }
    });
  });
  /* Portraits that are not available fall back to initials */
  document.querySelectorAll('.person-photo img').forEach(function (img) {
    img.addEventListener('error', function () {
      fbImg(img);
    });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fbImg(img);
  });
})();
