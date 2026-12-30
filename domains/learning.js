---
layout: null
---
{% assign domains = site.pages | where: 'kind', 'domain' | sort: 'position' %}
const TOOLS = {
  {% for item in domains %}{{ item.key | jsonify }}: {{ item.toolkit | jsonify }}{% unless forloop.last %},{% endunless %}
  {% endfor %}
};
const FLOW = {
  {% for item in domains %}{{ item.key | jsonify }}: {{ item.flow | jsonify }}{% unless forloop.last %},{% endunless %}
  {% endfor %}
};

var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var KEYS = Object.keys(DOMAIN_DATA);
function personFor(key) {
  return PEOPLE.filter(function (p) {
    return p.domain === key;
  })[0];
}
function internName(k) {
  return DOMAIN_DATA[k].internTitle.replace(/^Join\s+/, '');
}
function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function prog(k) {
  return (DOMAIN_DATA[k].internDesc.match(/\(([^)]+)\)/) || [])[1];
}
function pad(n) {
  return (n < 10 ? '0' : '') + n;
}
/* ---------- Shared builders ---------- */
function artFor(key, target, uid, mode) {
  target.innerHTML = SCENES[key].svg(uid);
  var svg = target.firstChild;
  if (reduce || mode === 'static') showLabelsStatic(svg);
  else playScene(key, svg, mode || 'idle');
}
function chipsFor(key) {
  return (TOOLS[key] || [])
    .map(function (t) {
      return '<span>' + t + '</span>';
    })
    .join('');
}
function flowFor(key, title) {
  var f = FLOW[key];
  if (!f) return '';
  return (
    '<div class="dp-pipe"><small>' +
    title +
    '</small><ol class="dp-steps" style="--n:' +
    f.length +
    '">' +
    f
      .map(function (p) {
        return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>';
      })
      .join('') +
    '</ol></div>'
  );
}
