---
layout: null
---
{% assign programmes = site.pages | where: 'kind', 'programme' | sort: 'position' %}
const PROGRAMMES = {
  {% for course in programmes %}{{ course.key | jsonify }}: {{ course.programme | jsonify }}{% unless forloop.last %},{% endunless %}
  {% endfor %}
};
