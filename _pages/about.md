---
layout: lab
title: About
heading: About RAISE Lab
permalink: /about/
scene: background
excerpt: "Meet the lab director and explore our research in responsible AI for sustainability and equity."
redirect_from:
  - /about.html
---

<div class="about-lab">
  <aside aria-label="Lab director">
    <img
      src="{{ site.baseurl }}/images/{{ site.author.avatar }}"
      alt="{{ site.author.name }}"
      width="144"
      height="144"
    />
    <div>
      <h2>{{ site.author.name }}</h2>
      <p>{{ site.author.bio | replace: ' | ', '<br />' }}</p>
      <p>{{ site.author.affiliation | strip_html }}, {{ site.author.location }}</p>
      <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
      <div class="profiles">
        <a href="{{ site.baseurl }}/background/">Background</a>
        <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>
        <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}">LinkedIn</a>
      </div>
    </div>
  </aside>
  <div class="overview" markdown="1">
The **RAISE Lab** is led by Cheng-Yaw Low, Assistant Professor in the Department of AI Convergence Engineering at <a href="https://www.changwon.ac.kr/international/main.do" target="_blank" rel="noopener">Changwon National University</a>. Guided by "Responsible AI (for Sustainability & Equity)," the lab advances AI research that promotes social good and contributes to the UN Sustainable Development Goals (SDGs).

## Research Areas

Computer vision and generative models; multimodal data learning; remote-sensing and applications; computational science and data-driven modeling.

## Emerging Directions

*Ecological AI* for biodiversity conservation and environmental monitoring; *geospatial AI* for spatiotemporal modeling and Earth observation; *maritime AI* for maritime security using remote sensing and multimodal perception; *responsible AI* learning frameworks (FATE principles with robustness) for real-world deployment.
  </div>
</div>
