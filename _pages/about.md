---
layout: home
permalink: /
title: "About"
excerpt: "Responsible AI for Sustainability & Equity at Changwon National University."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

The **RAISE Lab** is led by Cheng-Yaw Low, Assistant Professor in the Department of AI Convergence Engineering at <a href="https://www.changwon.ac.kr/international/main.do" target="_blank">Changwon National University</a>. Guided by "Responsible AI (for Sustainability & Equity)," the lab advances AI research that promotes social good and contributes to the UN Sustainable Development Goals (SDGs).

+ **Research Areas:** Computer vision and generative models; multimodal data learning; remote-sensing and applications; computational science and data-driven modeling.

+ **Emerging Directions:** <u>Ecological AI</u> for biodiversity conservation and environmental monitoring; <u>geospatial AI</u> for spatiotemporal modeling and Earth observation; <u>maritime AI</u> for maritime security using remote sensing and multimodal perception; <u>responsible AI</u> learning frameworks (FATE principles with robustness) for real-world deployment.

## News

<ul>
{% for item in site.data.news %}
  <li id="news-{{ item.id }}">
    <strong>{{ item.date | date: "%b %d" }}{% if item.end_day %}–{{ item.end_day }}{% endif %}, {{ item.date | date: "%Y" }}</strong>:
    {{ item.title | markdownify | remove: '<p>' | remove: '</p>' | strip }}
    {% if item.details %}{{ item.details | markdownify }}{% endif %}
  </li>
{% endfor %}
</ul>

<details>
<summary><strong>2024 and earlier</strong></summary>

<ul>
  <li>
    <strong>Nov. 22, 2024</strong>: Announced plans to join the Max Planck Institute for Security and Privacy (MPI-SP) in Germany in 2025.
  </li>

  <li>
    <strong>Sep. 23, 2024</strong>: Delivering an invited talk (special lecture series in AI) with Seoul National University of Science and Technology (SeoulTech), South Korea.<br>
    Talk Title: Ensuring Privacy and Fairness: Face Recognition in the Era of Synthetic Data
  </li>

  <li>
    <strong>Sep. 07, 2024</strong>: Securing a position as one of the winning teams in the
    <a href="https://eval.ai/web/challenges/challenge-page/2292/overview">Computer Vision for Ecology - Marine Species Classification Challenge</a>,
    held in conjunction with the European Conference on Computer Vision (ECCV) 2024.
  </li>

  <li>
    <strong>June 25, 2024</strong>: Our journal article has been accepted by the IEEE TIFS (SCIE, IF 6.3).<br>
    Paper Title: Uncertainty-Aware Face Embedding with Contrastive Learning for Open-Set Evaluation
  </li>

  <li>
    <strong>June 18, 2024</strong>: Attending the CVPR 2024 for an oral presentation.<br>
    Paper Title:
    <a href="https://openaccess.thecvf.com/content/CVPR2024W/FRCSyn/papers/Deandres-Tame_Second_Edition_FRCSyn_Challenge_at_CVPR_2024_Face_Recognition_Challenge_CVPRW_2024_paper.pdf">Face Recognition Challenge in the Era of Synthetic Data</a>
  </li>

  <li>
    <strong>May 13, 2024</strong>: Delivering an invited talk (online) with Anhui University, China.<br>
    Talk Title: Ensuring Privacy and Fairness: Face Recognition in the Era of Synthetic Data
  </li>

  <li>
    <strong>May 02, 2024</strong>: Visiting the Max Planck Institute for Security and Privacy, Bochum, Germany.<br>
    Talk Title: Unlocking Fairness: Progressing Beyond Bias in Generative Models
  </li>

  <li>
    <strong>Apr. 29, 2024</strong>: Attending Machine Behavior Conference, Berlin, Germany.
  </li>

  <li>
    <strong>Apr. 11, 2024</strong>: Securing a position as one of the winning teams in the
    <a href="https://codalab.lisn.upsaclay.fr/competitions/16970">Face Recognition Challenge in the Era of Synthetic Data</a>,
    held in conjunction with the IEEE / CVF Computer Vision and Pattern Recognition Conference (CVPR) 2024.
  </li>

  <li>
    <strong>Feb. 01, 2024</strong>: Our journal article has been published in the IEEE TIFS (SCIE, IF 6.3).<br>
    Paper Title:
    <a href="https://ieeexplore.ieee.org/document/10418204">Self-Attentive Contrastive Learning for Conditioned Periocular and Face Biometrics</a>
  </li>

  <li>
    <strong>Dec. 20–22, 2023</strong>: Attended KSC 2023 (represented by undergraduate intern Kaleb Asfaw) for an oral presentation.<br>
    Paper Title:
    <a href="https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE11705225">
      Relaxing Gender Constraint for Identity-Consistent Face Synthesis
    </a>
  </li>

  <li>
    <strong>Nov. 29, 2023</strong>: Visited the University of Cambridge for a project discussion.<br>
    Project Title: Bridging the Gap: Advancement in Biometrics for Forest Management
  </li>

  <li>
    <strong>Nov. 20–24, 2023</strong>: Attended BMVC 2023 for an oral presentation.<br>
    Paper Title:
    <a href="https://papers.bmvc2023.org/0282.pdf">
      SlackedFace: Learning a Slacked Margin for Low-Resolution Face Recognition
    </a>
  </li>

  <li>
    <strong>Nov. 03, 2023</strong>: Delivered a talk in the KAIST Urban X Seminar Series.<br>
    Talk Title: Cultivating Greener Cities: Unveiling the Power of Forest Biometrics in Urbanization
  </li>

  <li>
    <strong>June 18–22, 2023</strong>: Attended CVPR 2023 for a poster presentation.<br>
    Paper Title:
    <a href="https://openaccess.thecvf.com/content/CVPR2023/papers/Chai_Recognizability_Embedding_Enhancement_for_Very_Low-Resolution_Face_Recognition_and_Quality_CVPR_2023_paper.pdf">
      Recognizability Embedding Enhancement for Very Low-Resolution Face Recognition and Quality Estimation
    </a>
  </li>
</ul>

</details>
