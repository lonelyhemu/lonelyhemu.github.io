(function () {
  function offers(key) {
    var d = DOMAIN_DATA[key],
      t = TOOLS[key],
      pr = prog(key),
      ent = key === 'enterprise',
      who = personFor(key),
      o = [];
    if (ent)
      o.push([
        'Guided learning track',
        'Structured learning across SAP, ERP workflows and business-systems integration, alongside our seven engineering internships.',
      ]);
    else {
      var parts = pr ? pr.split(/\s+to\s+/) : [];
      o.push([
        'A 96-day guided programme',
        'Hands-on engineering' +
          (parts.length === 2 ? ' from ' + parts[0] + ' to ' + parts[1] : '') +
          ', built around ' +
          t.slice(0, 3).join(', ') +
          ' and more.',
      ]);
      o.push([
        'A real build to finish',
        'Every programme ends in a capstone that you present on Demo Day.',
      ]);
      o.push([
        'Free, open-source toolkit',
        t.join(', ') + '. Everything you need to follow along is open source.',
      ]);
    }
    o.push([
      'Mentors from the team',
      who
        ? 'Learn alongside ' + who.name + ', ' + who.role + ', who works in ' + d.title + '.'
        : 'Guidance from the Reaperotics team as you work through the domain.',
    ]);
    o.push(['Live projects', 'Join the team as our first ' + d.title + ' projects take shape.']);
    return o;
  }

  /* ---------- Domain page ---------- */
  var PSTEPS = ['Understand', 'Scope', 'Design', 'Build', 'Test', 'Deliver'];
  var HOWWE = [
    ['Simulation first', 'Ideas are tested on screen before hardware or spend.'],
    ['Milestone reviews', 'You see progress and approve each stage.'],
    ['Open formats', 'Files you can open and edit without us.'],
    ['Clear documentation', 'So anyone can maintain what we hand over.'],
  ];
  function renderDomain(key) {
    var d = DOMAIN_DATA[key],
      S = SVC[key],
      i = KEYS.indexOf(key),
      n = KEYS.length,
      pK = KEYS[(i + n - 1) % n],
      nK = KEYS[(i + 1) % n];
    var focus = d.overview
      .replace(/\.$/, '')
      .replace(/,\s*and\s+/, ', ')
      .split(/,\s*/)
      .map(cap);
    var tools = (TOOLS[key] || []).join(', ');
    var client = [
      ['Solutions we build', S.solutions],
      ['What you receive', S.deliver.join('; ') + '.'],
      ['Practical value', S.value],
      [
        key === 'enterprise' ? 'Tools we work with' : 'Toolchain with no licence fees',
        key === 'enterprise'
          ? tools + '.'
          : tools + '. Open-source tools, so there is nothing extra for you to buy.',
      ],
    ];
    var learn = offers(key);
    document.getElementById('dpBody').innerHTML =
      '<div class="dp-head"><div>' +
      '<p class="eyebrow">' +
      d.num.replace('/', '&nbsp;/&nbsp;') +
      '</p><h2>' +
      d.title +
      '</h2><p class="intro">' +
      d.overview +
      '</p>' +
      '<div class="dp-actions"><button class="btn-solid" type="button" data-request="' +
      key +
      '">Request for Service <b>&rarr;</b></button>' +
      '<a class="btn-outline" href="/internship-' +
      key +
      '/">Internship programme <b>&rarr;</b></a></div>' +
      '</div><div class="dp-art" id="dpArt"></div></div>' +
      '<div class="dp-sec"><small>What Reaperotics provides</small>' +
      '<div class="dp-offers">' +
      client
        .map(function (o, k) {
          return (
            '<div class="dp-offer" style="--d:' + k + '"><h4>' + o[0] + '</h4><p>' + o[1] + '</p></div>'
          );
        })
        .join('') +
      '</div>' +
      '<p class="dp-sub">Learning and programmes</p>' +
      '<div class="dp-offers' +
      (learn.length === 5 ? ' n5' : '') +
      '">' +
      learn
        .map(function (o, k) {
          return (
            '<div class="dp-offer" style="--d:' + k + '"><h4>' + o[0] + '</h4><p>' + o[1] + '</p></div>'
          );
        })
        .join('') +
      '</div></div>' +
      '<div class="dp-sec"><small>Services we offer</small><div class="dp-offers">' +
      S.services
        .map(function (o, k) {
          return (
            '<div class="dp-offer" style="--d:' + k + '"><h4>' + o[0] + '</h4><p>' + o[1] + '</p></div>'
          );
        })
        .join('') +
      '</div></div>' +
      '<div class="dp-sec"><small>How we deliver</small><div class="dp-split">' +
      '<div class="dp-block"><small>What you receive</small><ul class="dp-focus">' +
      S.deliver
        .map(function (f) {
          return '<li>' + f + '</li>';
        })
        .join('') +
      '</ul></div>' +
      '<div class="dp-block" style="--d:1"><small>How we work with you</small><ul class="dp-rules">' +
      HOWWE.map(function (r) {
        return '<li><b>' + r[0] + '</b>' + r[1] + '</li>';
      }).join('') +
      '</ul></div>' +
      '</div></div>' +
      '<div class="dp-pipe"><small>Our working process: from requirement to delivery</small><ol class="dp-steps six">' +
      S.steps
        .map(function (t, k) {
          return '<li><em>0' + (k + 1) + '</em><b>' + PSTEPS[k] + '</b><span>' + t + '</span></li>';
        })
        .join('') +
      '</ol></div>' +
      '<div class="dp-grid">' +
      '<div class="dp-block" style="--d:0"><small>What we work on</small><ul class="dp-focus">' +
      focus
        .map(function (f) {
          return '<li>' + f + '</li>';
        })
        .join('') +
      '</ul></div>' +
      '<div class="dp-block" style="--d:1"><small>Toolchain</small><div class="dp-chips">' +
      chipsFor(key) +
      '</div></div>' +
      '<div class="dp-block" style="--d:2"><small>Projects</small><p>' +
      d.projects +
      '</p><div class="dp-status"><i></i>In progress</div></div>' +
      '</div>' +
      flowFor(key, 'How the learning programme flows') +
      '<div class="internship-panel dp-intern"><div class="internship-copy"><span class="internship-kicker">Have a requirement?</span><h3>Tell us what you need in ' +
      d.title +
      '</h3><p>Describe your requirements and we will reply with the next steps.</p></div>' +
      '<div class="internship-actions"><button class="btn-solid" type="button" data-request="' +
      key +
      '">Request for Service <b>&rarr;</b></button></div></div>' +
      '<div class="dp-nav" aria-label="Other domains"><a href="/domain-' +
      pK +
      '/" data-go="' +
      pK +
      '"><span>&larr; Previous</span><strong>' +
      DOMAIN_DATA[pK].title +
      '</strong></a><a href="/domain-' +
      nK +
      '/" data-go="' +
      nK +
      '"><span>Next &rarr;</span><strong>' +
      DOMAIN_DATA[nK].title +
      '</strong></a></div>';
    artFor(key, document.getElementById('dpArt'), 'pg');
  }

  renderDomain(document.body.dataset.key);
})();
