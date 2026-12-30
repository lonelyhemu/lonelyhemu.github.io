---
layout: null
---
{% assign domains = site.pages | where: 'kind', 'domain' | sort: 'position' %}
const SVC = {
  {% for item in domains %}{{ item.key | jsonify }}: {{ item.service | jsonify }}{% unless forloop.last %},{% endunless %}
  {% endfor %}
};
