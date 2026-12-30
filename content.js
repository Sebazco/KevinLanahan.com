---
---
{%- comment -%} Built by GitHub Pages from _data/site.yml, _books and _posts. Nothing to edit here. {%- endcomment -%}
window.SITE_CONTENT = {
  site: {
    name: {{ site.data.site.name | jsonify }},
    tagline: {{ site.data.site.tagline | jsonify }},
    bio: {{ site.data.site.bio | markdownify | strip | jsonify }}
  },
  books: [
    {%- for b in site.books %}
    { title: {{ b.title | jsonify }}, status: {{ b.status | jsonify }}, year: {{ b.year | jsonify }}, blurb: {{ b.blurb | jsonify }}, link: {{ b.link | jsonify }}, cloth: {{ b.cloth | jsonify }}, pic: {{ b.pic | jsonify }} },
    {%- endfor %}
  ],
  posts: [
    {%- for p in site.posts %}
    { id: {{ p.path | split: "/" | last | split: "." | first | jsonify }}, title: {{ p.title | jsonify }}, date: {{ p.date | date: "%Y-%m-%d" | jsonify }}, tags: {{ p.tags | jsonify }}, html: {{ p.content | strip | jsonify }} },
    {%- endfor %}
  ]
};
