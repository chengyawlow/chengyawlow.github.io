---
layout: lab
title: "People"
permalink: /people/
scene: biometrics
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

<section class="director-awards" aria-labelledby="awards" markdown="1">
### Awards

+ Winning Team (Team Name: CWNU AIX),
  <a href="https://cv4e-workshop.github.io/competition.html" target="_blank" rel="noopener noreferrer">
    Computer Vision for Ecology Challenge, ECCV 2026
  </a>
+ Recipient of the 3MT People’s Choice Award,
  <a href="https://sites.google.com/view/globalsouthai-aaai-26/home" target="_blank" rel="noopener noreferrer">
    Empowering Global South AI, AAAI 2026
  </a>
+ Amazon Research Award 2025,
  <a href="https://www.amazon.science/research-awards/recipients/cheng-yaw-low" target="_blank" rel="noopener noreferrer">
    Forest-Blossom (Sustainability Track)
  </a>
+ Winning Team,
  <a href="https://frcsyn.github.io/" target="_blank" rel="noopener noreferrer">
    Face Recognition Challenge in the Era of Synthetic Data, CVPR 2024
  </a>
+ Winning Team,
  <a href="https://cv4e.netlify.app/papers/" target="_blank" rel="noopener noreferrer">
    Computer Vision for Ecology Challenge, ECCV 2024
  </a>
+ Korean Research Fellowship Brain Pool (2019-2022), National Research Foundation of Korea, Republic of Korea
+ Global Leader Fellowship (2014-2018), Yonsei University, Republic of Korea
</section>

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
