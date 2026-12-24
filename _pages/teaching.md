---
layout: lab
title: "Teaching"
permalink: /teaching/
scene: physical
excerpt: "Undergraduate and graduate courses at Changwon National University."
semesters:
  - year: 2026
    term: 2
    courses:
      - level: Undergraduate
        name: "Probability and Statistics"
        korean: 확률통계
      - level: Graduate
        name: "Computer Vision"
        korean: 컴퓨터비전
  - year: 2026
    term: 1
    courses:
      - level: Undergraduate
        name: "Introduction to Artificial Intelligence for Science & Engineering"
        korean: 자연공학계열을위한인공지능입문
      - level: Undergraduate
        name: "Understanding Machine Learning"
        korean: 머신러닝이해
      - level: Graduate
        name: "Deep Learning"
        korean: 딥러닝
  - year: 2025
    term: 2
    courses:
      - level: Undergraduate
        name: "Introduction to Artificial Intelligence"
        korean: 인공지능입문
      - level: Graduate
        name: "AI-Based Behavior Analysis"
        korean: 인공지능기반행동분석론
      - level: Graduate
        name: "Anomaly Behavior Detection and Applications"
        korean: 이상행동탐지및응용
---

{% for semester in page.semesters %}
<div class="entry semester">
  <h2 class="label">{{ semester.year }}<small>Semester {{ semester.term }}</small></h2>
  <div>
    {% for course in semester.courses %}
    <div class="course">
      <span>{{ course.level }}</span>
      <div>
        <h3>{{ course.name | escape }}</h3>
        <p lang="ko">{{ course.korean }}</p>
      </div>
    </div>
    {% endfor %}
  </div>
</div>
{% endfor %}
