---
layout: null
---
{% assign domains = site.pages | where: 'kind', 'domain' | sort: 'position' %}
{% assign profiles = site.pages | where: 'kind', 'person' | sort: 'position' %}
const DOMAIN_DATA = {
  {% for item in domains %}{{ item.key | jsonify }}: {{ item.domain | jsonify }}{% unless forloop.last %},{% endunless %}
  {% endfor %}
};
const PEOPLE = {{ profiles | map: 'member' | jsonify }};
