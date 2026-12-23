---
layout: lab
title: Sitemap
permalink: /sitemap/
scene: people
excerpt: "Explore RAISE Lab, our people, research, talks and teaching."
---

<div class="entry site-index">
  <h2><a href="{{ site.baseurl }}/">Home</a></h2>
  <p>{{ site.description | escape }}</p>
</div>
{% for item in site.data.navigation.main %}
{% assign section = site.pages | where: 'url', item.url | first %}
<div class="entry site-index">
  <h2><a href="{{ site.baseurl }}{{ item.url }}">{{ item.title }}</a></h2>
  <p>{{ section.excerpt | escape }}{% if item.url == '/news/' %} <a href="{{ site.baseurl }}/feed.xml">News feed (Atom)</a>{% endif %}</p>
</div>
{% endfor %}
<div class="entry site-index">
  <h2>Contact</h2>
  <p><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></p>
</div>
