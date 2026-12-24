---
layout: lab
title: "Talks & Presentations"
permalink: /talks/
scene: maritime
excerpt: "Conference presentations, visiting talks and invited lectures by Cheng-Yaw Low."
presentations:
  - year: 2026
    title: "Dual-Margin Embedding for Fine-Grained Long-Tailed Plant Taxonomy"
    url: "https://link.springer.com/chapter/10.1007/978-3-032-37196-6_29"
    kind: "Conference Presentation (Poster)"
    detail: "the European Conference on Computer Vision (ECCV), Malmö, September 2026."
  - year: 2026
    title: "When Foundation Models Fall Short: Insights from Ecological AI"
    kind: "Visiting Talk"
    detail: "Max Planck Institute for Security and Privacy (MPI-SP), Sep. 03-08, 2026."
  - year: 2026
    title: "When Foundation Models Fall Short: Insights from Ecological AI"
    kind: "Invited Talk"
    detail: "Public Lecture, University of Nottingham Ningbo China, May 27-29, 2026."
  - year: 2025
    title: "Responsible AI: Ensuring Privacy and Fairness in Face Recognition"
    kind: "Invited Talk"
    detail: "Guest Lecture, Ruhr University Bochum (RUB), Bochum, Germany, July 4, 2025."
  - year: 2025
    title: "From Known to Rare and Unknown: Toward More Inclusive Biodiversity Monitoring"
    kind: "Internal Retreat Presentation (Poster)"
    detail: "Max Planck Institute for Security and Privacy, Bochum, Germany, June 11, 2025."
  - year: 2024
    title: "Ensuring Privacy and Fairness: Face Recognition in the Era of Synthetic Data"
    kind: "Invited Talk"
    detail: "Special Lecture Series in AI, Seoul National University of Science and Technology (SeoulTech), South Korea, Sep. 23, 2024."
  - year: 2024
    title: "Face Recognition Challenge in the Era of Synthetic Data"
    url: "https://ieeexplore.ieee.org/abstract/document/10678240"
    kind: "Conference Presentation (Oral)"
    detail: "the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), Seattle, June 2024."
  - year: 2024
    title: "Ensuring Privacy and Fairness: Face Recognition in the Era of Synthetic Data"
    kind: "Invited Talk"
    detail: "Anhui University, China, May 13, 2024."
  - year: 2024
    title: "Unlocking Fairness: Progressing Beyond Bias in Generative Models"
    kind: "Visiting Talk"
    detail: "Max Planck Institute for Security and Privacy, Bochum, Germany, May 02, 2024."
  - year: 2023
    title: "Bridging the Gap: Advancements in Biometrics for Forest Management"
    kind: "Visiting Talk"
    detail: "University of Cambridge, UK, Nov. 29, 2023."
  - year: 2023
    title: "SlackedFace: Learning a Slacked Margin for Low-Resolution Face Recognition"
    url: "https://papers.bmvc2023.org/0282.pdf"
    kind: "Conference Presentation (Oral)"
    detail: "the 34th British Machine Vision Conference (BMVC), Aberdeen, UK, Nov. 23, 2023."
  - year: 2023
    title: "Cultivating Greener Cities: Unveiling the Power of Forest Biometrics in Urbanization"
    kind: "Invited Talk"
    detail: "KAIST Urban X Seminar Series, Korea Advanced Institute of Science & Technology (KAIST), Republic of Korea, Nov. 03, 2023."
  - year: 2023
    title: "Empowered Embedding Learning for Very Low-Resolution Face Recognition"
    kind: "Invited Talk"
    detail: "AXEL Summer Camp, Gwangju Institute of Science and Technology (GIST), Republic of Korea, July 20, 2023."
  - year: 2023
    title: "Recognizability Embedding Enhancement for Very Low-Resolution Face Recognition and Quality Estimation"
    url: "https://openaccess.thecvf.com/content/CVPR2023/papers/Chai_Recognizability_Embedding_Enhancement_for_Very_Low-Resolution_Face_Recognition_and_Quality_CVPR_2023_paper.pdf"
    kind: "Conference Presentation (Poster)"
    detail: "the IEEE / CVF Computer Vision and Pattern Recognition Conference (CVPR), Vancouver, Canada, June 21, 2023."
  - year: 2023
    title: "Away from Unrecognizable Face Images for Empowered Embedding Learning"
    kind: "Internal Talk"
    detail: "IBS Data Science Seminar, Institute for Basic Science, Republic of Korea, Apr. 28, 2023."
---

{% for talk in page.presentations %}
<div class="entry">
  <div class="label">{{ talk.year }}</div>
  <div>
    <h2>
      {% if talk.url %}<a href="{{ talk.url | escape }}">{% endif %}
      {{ talk.title | escape }}
      {% if talk.url %}</a>{% endif %}
    </h2>
    <p><strong>{{ talk.kind | escape }}</strong> · {{ talk.detail | escape }}</p>
  </div>
</div>
{% endfor %}

<details>
<summary><strong>Prior to 2022</strong></summary>

<ul>
  <li>
    <strong>New Challenges in Periocular Recognition and Surveillance Face Recognition</strong><br>
    <u>Invited Talk</u>, Summer School Program, Gachon University, Republic of Korea, July 15, 2021.
  </li>
  <li>
    <strong>Revisiting Face Recognition and New Challenges</strong><br>
    <u>Invited Talk</u>, Malaysia–Germany Webinar – InnovationLabs.my, March 11, 2021.
  </li>
</ul>

</details>
