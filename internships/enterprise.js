(function () {
  /* ---------- Internship page ---------- */
  function renderIntern(key) {
    var d = DOMAIN_DATA[key],
      i = KEYS.indexOf(key),
      n = KEYS.length,
      pK = KEYS[(i + n - 1) % n],
      nK = KEYS[(i + 1) % n],
      ent = key === 'enterprise',
      pr = prog(key);
    document.getElementById('ipBody').innerHTML =
      '<div class="dp-head"><div>' +
      '<p class="eyebrow">05&nbsp;/&nbsp;internships&nbsp;/&nbsp;' +
      pad(i + 1) +
      '</p><h2>' +
      internName(key) +
      '</h2><p class="intro">' +
      d.internDesc +
      '</p>' +
      '<div class="dp-actions"><button class="btn-solid" type="button" data-join="' +
      d.formValue +
      '">Register now <b>&rarr;</b></button>' +
      '<a class="btn-outline" href="/domain-' +
      key +
      '/" data-go="' +
      key +
      '">Explore the domain <b>&rarr;</b></a></div>' +
      '</div><div class="dp-art" id="ipArt"></div></div>' +
      '<div class="dp-facts"><div><small>Length</small><b>' +
      (ent ? 'Alongside the seven engineering internships' : '96 days, hands on') +
      '</b></div>' +
      '<div><small>Path</small><b>' +
      (pr || 'Guided learning') +
      '</b></div>' +
      '<div><small>Finale</small><b>' +
      (ent ? 'Practice across business workflows' : 'Capstone shown on Demo Day') +
      '</b></div>' +
      '<div><small>Toolkit</small><b>' +
      (ent ? 'SAP and ERP tools' : 'Free and open source') +
      '</b></div></div>' +
      '<div class="dp-sec"><small>Toolchain</small><div class="dp-chips">' +
      chipsFor(key) +
      '</div></div>' +
      flowFor(key, 'How the programme flows') +
      '<div class="internship-panel dp-intern"><div class="internship-copy"><span class="internship-kicker">Next batch</span><h3>Ready to start?</h3><p>Register for ' +
      internName(key) +
      ' and tell us a little about your interests and experience. The team will guide you from there.</p></div>' +
      '<div class="internship-actions"><button class="btn-solid" type="button" data-join="' +
      d.formValue +
      '">Register now <b>&rarr;</b></button><a class="btn-outline" href="/internships/">All internships <b>&rarr;</b></a></div></div>' +
      '<div class="dp-nav" aria-label="Other internships"><a href="/internship-' +
      pK +
      '/"><span>&larr; Previous</span><strong>' +
      internName(pK) +
      '</strong></a><a href="/internship-' +
      nK +
      '/"><span>Next &rarr;</span><strong>' +
      internName(nK) +
      '</strong></a></div>';
    artFor(key, document.getElementById('ipArt'), 'ip', 'static');
  }
  renderIntern('enterprise');
})();
