---
layout: lab
title: "People"
permalink: /people/
scene: people
excerpt: "Meet the lab director, students and research mentors at RAISE Lab."
members:
  - name: "Lei, Han"
    role: "Master’s Student"
    enrolled: March 2026
    photo: leah.jpg
  - name: "Oh, Sunghan"
    role: "Master’s Student"
    enrolled: March 2026
    photo: sh_oh.jpg
  - name: "Lee, Jiyoon"
    role: "Undergraduate Student"
    enrolled: March 2026
    photo: jy_lee.jpg
  - name: "Shah, Nawaz Hasham"
    role: "Undergraduate Student"
    enrolled: March 2026
    photo: shah.jpg?v=2
  - name: "Won, Hwalhwal"
    role: "Undergraduate Student"
    enrolled: June 2026
    photo: won-hwalhwal.jpg
  - name: "Jang, Hangyeol"
    role: "Undergraduate Student"
    enrolled: June 2026
    photo: hg_jang.jpg
  - name: "Seon, Joonbeen"
    role: "Undergraduate Student"
    enrolled: September 2026
    photo: jb_seon.jpg
  - name: "Zhang, Ming"
    role: "Ph.D. Student"
    enrolled: September 2025
  - name: "Zhang, Jun"
    role: "Ph.D. Student"
    enrolled: September 2025
  - name: "Xie, Jin Chi"
    role: "Integrated Master’s and Ph.D. Student"
    enrolled: September 2026
  - name: "Zhang, Sheng Feng"
    role: "Ph.D. Student"
    enrolled: September 2026
  - name: "Li, Kaichen"
    role: "Ph.D. Student"
    enrolled: September 2026
    photo: li-kaichen.jpg
  - name: "Lan, Bin"
    role: "Ph.D. Student"
    enrolled: September 2026
  - name: "Hu, Zhao Wei"
    role: "Integrated Master’s and Ph.D. Student"
    enrolled: September 2026
---

<div class="director">
  <img src="{{ site.baseurl }}/images/{{ site.author.avatar }}" alt="{{ site.author.name }}">
  <div>
    <span class="label">Lab director</span>
    <h2>{{ site.author.name }}</h2>
    <p>Assistant Professor · Department of AI Convergence Engineering</p>
    <p>Changwon National University</p>
  </div>
  <div class="links">
    <a href="{{ site.baseurl }}/background/">Academic background</a>
    <a href="{{ site.author.googlescholar | escape }}">Google Scholar ↗</a>
    <a href="mailto:{{ site.author.email }}">Email ↗</a>
  </div>
</div>

## Students & Lab Members

<ul class="members" role="list">
  {% for member in page.members %}
  {% if member.photo %}
  <li class="person">
    <img src="{{ site.baseurl }}/images/{{ member.photo }}" alt="{{ member.name | escape }}" loading="lazy">
    <div>
      <b>{{ member.name | escape }}</b> {{ member.role | escape }}
      <small>Enrolled {{ member.enrolled }}</small>
    </div>
  </li>
  {% endif %}
  {% endfor %}
</ul>
<ul class="members more" role="list">
  {% for member in page.members %}
  {% unless member.photo %}
  <li>
    <b>{{ member.name | escape }}</b> {{ member.role | escape }}
    <small>Enrolled {{ member.enrolled }}</small>
  </li>
  {% endunless %}
  {% endfor %}
</ul>

## Open Positions

The RAISE Lab welcomes motivated postdoctoral researchers, Ph.D. students, Master’s students, and research interns. Preference will be given to candidates proficient in both Korean and English. Contact [{{ site.author.email }}](mailto:{{ site.author.email }}).

## Research Mentors

+ [**Prof. Meeyoung Cha 차미영**](https://www.mpi-sp.org/cha) &nbsp; • &nbsp; Scientific Director &nbsp; • &nbsp; Max Planck Institute for Security and Privacy (MPI-SP), Germany

+ [**Prof. Andrew Beng Jin Teoh**](https://ee.yonsei.ac.kr/faculty/member.do?mode=view&userId=PNDOpHWNFR2NJhjZkX8ROA%3D%3D) &nbsp; • &nbsp; Professor &nbsp; • &nbsp; Yonsei University, Republic of Korea
