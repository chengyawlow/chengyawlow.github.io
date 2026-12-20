---
layout: lab
title: "Selected Publications"
permalink: /publications/
scene: publications
excerpt: "Selected conference and journal articles by Cheng-Yaw Low and collaborators."
papers:
  - year: 2026
    venue: ECCV
    title: "Dual-Margin Embedding for Fine-Grained Long-Tailed Plant Taxonomy"
    url: "https://link.springer.com/chapter/10.1007/978-3-032-37196-6_29"
    authors: "Cheng-Yaw Low, Heejoon Koo, Jaewoo Park, Meeyoung Cha"
    reference: "19th European Conference on Computer Vision (ECCV), pp. 535–552, Sep. 2026."
  - year: 2026
    venue: ICML
    title: "Textual Supervision Enhances Geospatial Representations in Vision-Language Models"
    url: "https://arxiv.org/abs/2606.07172"
    authors: "Marcelo Sartori Locatelli, Fernando Tonucci, Jea Kwon, Luiz Felipe Vecchietti, Bryan Nathanael Wijaya, Cheng-Yaw Low, Virgilio Almeida, Meeyoung Cha"
    reference: "43rd International Conference on Machine Learning (ICML), July 2026."
  - year: 2025
    venue: Information Fusion
    title: "Second FRCSyn-onGoing: Winning Solutions and Post-Challenge Analysis to Improve Face Recognition with Synthetic Data"
    url: "https://www.sciencedirect.com/science/article/pii/S1566253525001721"
    authors: "Ivan DeAndres-Tame et al., including Cheng-Yaw Low"
    reference: "Information Fusion, vol. 120, Art. no. 103099, Aug. 2025, doi: 10.1016/j.inffus.2025.103099."
  - year: 2024
    venue: IEEE TIFS
    title: "Uncertainty-Aware Face Embedding with Contrastive Learning for Open-Set Evaluation"
    url: "https://ieeexplore.ieee.org/document/10595448/"
    authors: "Kyeongjin Ahn, Seungeon Lee, Sungwon Han, Cheng-Yaw Low, Meeyoung Cha"
    reference: "IEEE Transactions on Information Forensics and Security, vol. 19, pp. 7176–7186, July 2024, doi: 10.1109/TIFS.2024.3426973."
  - year: 2023
    venue: BMVC
    title: "SlackedFace: Learning a Slacked Margin for Low-Resolution Face Recognition"
    url: "https://papers.bmvc2023.org/0282.pdf"
    authors: "Cheng-Yaw Low, Jacky Chen Long Chai, Jaewoo Park, Kyeongjin An, Meeyoung Cha"
    reference: "34th British Machine Vision Conference (BMVC), Nov. 2023."
---

<div class="lead">
  <span>{{ page.papers | size }} selected papers</span>
  <a id="publication-list" href="{{ site.author.googlescholar }}">Full list on Google Scholar ↗</a>
</div>

{% for paper in page.papers %}
<div class="entry">
  <div class="label">{{ paper.year }}<small>{{ paper.venue | escape }}</small></div>
  <div>
    <h2><a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a></h2>
    <p>{{ paper.authors | escape | replace: "Cheng-Yaw Low", "<strong>Cheng-Yaw Low</strong>" }}</p>
    <p class="detail">{{ paper.reference | escape }}</p>
  </div>
</div>
{% endfor %}
