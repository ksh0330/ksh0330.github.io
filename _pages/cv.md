---
layout: page
permalink: /cv/
title: CV
nav: true
nav_order: 4
cv_pdf: Seunghyun_Kim_CV.pdf
description: Education, experience, research, awards, scholarships, leadership, and international programs.
---

<div class="cv-page">

<div class="cv-stats" role="list">
  <div class="cv-stat" role="listitem"><span class="num">4.47 / 4.5</span><span class="label">GPA, ranked 1st in cumulative standing</span></div>
  <div class="cv-stat" role="listitem"><span class="num">7×</span><span class="label">academic scholarships (plus 4× DSC talent scholarship)</span></div>
  <div class="cv-stat" role="listitem"><span class="num">2</span><span class="label">papers, incl. a first-author journal paper</span></div>
  <div class="cv-stat" role="listitem"><span class="num">242</span><span class="label">students on the LMS I built and operate</span></div>
</div>

<p class="cv-pdf-note">
  This page is the current version.
  <a href="{{ page.cv_pdf | prepend: 'assets/pdf/' | relative_url }}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-pdf"></i> One-page PDF summary</a>
  (last updated Aug 2026).
</p>

<h2 id="education">Education</h2>

<div class="cv-item">
  <div class="cv-date">Jul 2026 – present</div>
  <div>
    <p class="cv-title">SSAFY (Samsung SW·AI Academy For Youth), 16th cohort</p>
  </div>
</div>

<div class="cv-item">
  <div class="cv-date">Mar 2019 – Feb 2026</div>
  <div>
    <p class="cv-title">Daejeon University — B.S. in Electronics, Information &amp; Communications Engineering</p>
    <ul>
      <li>GPA <strong>4.47 / 4.5</strong>, ranked <strong>1st</strong> in cumulative standing across all semesters (1 of 90)</li>
      <li>Double major: Next-Generation Communication Convergence, DSC Platform University</li>
      <li>Coursework: Artificial Intelligence; Deep Learning &amp; Computer Vision; Applied AI for Autonomous Driving; Internet of Things</li>
      <li>Military service: Republic of Korea Army, Signal Corps (Oct 2019 – May 2021)</li>
    </ul>
  </div>
</div>

<h2 id="experience">Experience</h2>

<div class="cv-item">
  <div class="cv-date">Jun – Jul 2026<br>operated since</div>
  <div>
    <p class="cv-title">GRIT Edu — academy LMS and website (solo, paid client project)</p>
    <p class="cv-sub">Planning, development, deployment, operation</p>
    <ul>
      <li>Role-based access for five user types enforced in Firestore Security Rules, including per-resource checks</li>
      <li>Static hosting plus serverless functions for a ₩0/month operating target; 242 students and 22 instructors registered (Nov 2026)</li>
      <li>Redesigned a sign-up rate limit that blocked students on shared Wi-Fi, keeping abuse protection</li>
    </ul>
    <p class="cv-sub"><a href="{{ '/projects/grit-edu-lms/' | relative_url }}">Project page</a></p>
  </div>
</div>

<div class="cv-item">
  <div class="cv-date">Jul – Dec 2024</div>
  <div>
    <p class="cv-title">Research Intern — ETRI DNA+Drone Platform Research Center</p>
    <p class="cv-sub">DSC Platform University–ETRI internship program</p>
    <ul>
      <li>Sensor-specific preprocessing for drone video: 4K EO frames sliced into 24 overlapping 640 × 640 patches; IR frames padded by linear interpolation</li>
      <li>Trained and validated YOLOv9 per sensor; about 0.6 s from capture to detection display over private 5G (NR n79) in day and night tests</li>
      <li>Best Paper Presentation Award, IEMEK 2024 Fall Conference</li>
    </ul>
    <p class="cv-sub"><a href="{{ '/projects/eo-ir-drone-object-detection/' | relative_url }}">Project page</a></p>
  </div>
</div>

<h2 id="research">Research</h2>

<div class="cv-item">
  <div class="cv-date">Feb 2024 – Feb 2025</div>
  <div>
    <p class="cv-title">Undergraduate Researcher — Image &amp; Intelligent Information Lab, Daejeon University</p>
    <p class="cv-sub">Advisor: Prof. Changseok Bae</p>
    <ul>
      <li>Per-lane perspective transformation of oblique CCTV video for vehicle speed estimation; maximum error 5.66 km/h over 12 real-road conditions</li>
      <li>MLP risk classifier on position and speed features: 0.89 accuracy and 5 ms classification time on model-intersection test videos, 1/224 of a video-classification baseline's time</li>
      <li>Built the datasets: 1,162 detection images (3,944 annotations) and 216 balanced risk clips filmed on a 1/10-scale intersection</li>
    </ul>
    <p class="cv-sub"><a href="{{ '/projects/lane-speed-risk-research/' | relative_url }}">Project page</a></p>
  </div>
</div>

<h2 id="publications">Publications</h2>

<div class="cv-item">
  <div class="cv-date">Feb 2025</div>
  <div>
    <p class="cv-title">Classification of Accident Risk Situations based on Vehicle Speed Estimation through Lane-Specific Coordinate Transformation</p>
    <p class="cv-sub"><strong>Seunghyun Kim</strong>, Hanbin Kang, Jonggyu Kang, Changseok Bae. <em>Journal of Korean Institute of Next Generation Computing</em>, 21(1), 7–27. First author. <a href="{{ '/assets/pdf/kim2025risk.pdf' | relative_url }}">PDF</a></p>
  </div>
</div>

<div class="cv-item">
  <div class="cv-date">Nov 2024</div>
  <div>
    <p class="cv-title">Real-Time Object Detection Service of Drone with Electro-Optics / Infra-Red Image Sensors</p>
    <p class="cv-sub"><strong>Seunghyun Kim</strong>, Byungbog Lee. <em>Proceedings of the 2024 Fall Conference of IEMEK</em>, 300–302. Best Paper Presentation Award. <a href="{{ '/assets/pdf/kim2024drone.pdf' | relative_url }}">PDF</a></p>
  </div>
</div>

<h2 id="awards">Awards &amp; Honors</h2>

<div class="cv-item">
  <div class="cv-date">Nov 2026</div>
  <div>
    <p class="cv-title">Finalist — SK hynix AI Hackathon 2026</p>
    <p class="cv-sub">Individual; one of 200 selected through two online rounds for the COEX finals</p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">Feb 2026</div>
  <div>
    <p class="cv-title">Top Excellence Award — DSC Platform University</p>
    <p class="cv-sub">Individual; recognized as an outstanding regional talent (top 4 of 285)</p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">Nov 2025</div>
  <div>
    <p class="cv-title">Special Award — DSC Platform University × KT Open Data Startup Challenge</p>
    <p class="cv-sub">Team lead; top 10 of 30+ teams; <a href="{{ '/projects/ridesure/' | relative_url }}">RideSure</a></p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">Dec 2024</div>
  <div>
    <p class="cv-title">Grand Prize — AIoT Service Design Competition, Daejeon University</p>
    <p class="cv-sub">Team; 1st of 15+ teams; <a href="{{ '/projects/vitas/' | relative_url }}">VITAS</a></p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">2024</div>
  <div>
    <p class="cv-title">Grand Prize — Capstone Design Competition, Dept. of Electronics, Information &amp; Communications Engineering</p>
    <p class="cv-sub">Team; 1st of 30+ teams; <a href="{{ '/projects/vitas/' | relative_url }}">VITAS</a></p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">2024</div>
  <div>
    <p class="cv-title">Finalist — Hanium ICT Project Contest, FKII</p>
    <p class="cv-sub">Team; <a href="{{ '/projects/vitas/' | relative_url }}">VITAS</a></p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">Nov 2024</div>
  <div>
    <p class="cv-title">Best Paper Presentation Award — IEMEK 2024 Fall Conference</p>
    <p class="cv-sub">Institute of Embedded Engineering of Korea; <a href="{{ '/projects/eo-ir-drone-object-detection/' | relative_url }}">EO/IR drone detection</a></p>
  </div>
</div>

<h2 id="scholarships">Scholarships</h2>

<div class="cv-item">
  <div class="cv-date">2019 – 2024</div>
  <div>
    <p class="cv-title">Academic Excellence Scholarship ×5 and Academic Achievement Scholarship ×2</p>
    <p class="cv-sub">Daejeon University, Dept. of Electronics, Information &amp; Communications Engineering; 1st and 2nd in department standing</p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">2023 – 2024</div>
  <div>
    <p class="cv-title">DSC Scholarship for Innovative Talents ×4</p>
    <p class="cv-sub">DSC Platform University</p>
  </div>
</div>

<h2 id="activities">Leadership &amp; Activities</h2>

<div class="cv-item">
  <div class="cv-date">Mar 2022 – Feb 2024</div>
  <div>
    <p class="cv-title">HuMechanic Robotics Club, Daejeon University — Vice President (2022), President (2023)</p>
    <ul>
      <li>Planned and ran semester activities for a club of 20+ members</li>
      <li>Organized C and algorithm study groups and OpenCV image-processing workshops</li>
      <li>Ran an autonomous-driving study group on the AIoT AutoCAR II kit and designed the plan and report templates it used</li>
      <li>Shared exhibitions and contests related to the major with members</li>
    </ul>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">Nov 2026</div>
  <div>
    <p class="cv-title">SK hynix AI Hackathon 2026 — finals</p>
    <ul>
      <li>Built a requirement and decision ledger with role-based skills before the finals, then ran one Codex session to implement and another to review shared documents and diffs</li>
      <li>Submitted a document-search prototype that shows the evidence paragraph next to each result, with an HTML presentation</li>
    </ul>
    <p class="cv-sub"><a href="{{ '/projects/agent-workflow-tools/' | relative_url }}">Harness tools</a> · <a href="https://velog.io/@ksh0330/sk-hynix-ai-hackathon-2026">Write-up (KR)</a></p>
  </div>
</div>
<div class="cv-item">
  <div class="cv-date">Nov 2026</div>
  <div>
    <p class="cv-title">AX Talent War, Samil PwC round — individual entry</p>
    <ul>
      <li>Related-dealer detection, approval routing by combined amount, mock payout, and line-by-line reconciliation, deployed to the contest platform</li>
    </ul>
    <p class="cv-sub"><a href="{{ '/projects/ax-incentive-payout/' | relative_url }}">Project page</a></p>
  </div>
</div>

<h2 id="international">International Programs</h2>

<div class="cv-item">
  <div class="cv-date">Jan 2026</div>
  <div>
    <p class="cv-title">DSC Platform University Global PBL — Hokkaido, Japan</p>
    <p class="cv-sub">Team lead of four</p>
    <ul>
      <li>Topic: a pilot for drone delivery on a university campus, building on the ETRI drone research</li>
      <li>Designed a staged pilot that respects regulations such as visual line of sight and daytime-only flight: rooftop platforms, limited segment flights, safety rules, then data-driven expansion</li>
      <li>Checked spatial fit during a site visit to Hokkaido University</li>
      <li>Divided roles and led the team through the interim and final presentations</li>
    </ul>
    {% include figure.liquid path="assets/img/projects/dsc-global-pbl-proposal.jpg" title="Global PBL final proposal" alt="Slide titled final proposed model with four steps: platform, segment flight pilot, safety and regulation, data-driven expansion" caption="Final proposal slide (team work, reconstructed)." max-width="560px" class="img-fluid rounded z-depth-1" %}
  </div>
</div>

<div class="cv-item">
  <div class="cv-date">Jan 2024</div>
  <div>
    <p class="cv-title">International Training Program — University of Nevada, Las Vegas (4 weeks)</p>
    <ul>
      <li>Wrote and presented an English technical report comparing camera, radar, and lidar across road and weather conditions (team of two)</li>
      <li>Vision lab: object detection with TensorFlow SSD-MobileNet</li>
      <li>Language lab: an LSTM translation model running on a Raspberry Pi</li>
      <li>Visited CES 2024 to survey autonomous driving and mobility technology</li>
    </ul>
    {% include figure.liquid path="assets/img/projects/unlv-sensor-comparison.jpg" title="Sensor comparison presentation" alt="Slide comparing features, advantages, and disadvantages of camera, radar, and lidar" caption="English presentation: camera, radar, and lidar compared." max-width="560px" class="img-fluid rounded z-depth-1" %}
  </div>
</div>

<h2 id="skills">Skills</h2>

<dl class="cv-skills">
  <dt>Languages</dt><dd>Python, C, JavaScript</dd>
  <dt>Vision AI</dt><dd>PyTorch, OpenCV, YOLO (v8, v9), TensorRT</dd>
  <dt>Web &amp; backend</dt><dd>Firebase (Auth, Firestore, Cloud Functions, Security Rules), FastAPI, Streamlit</dd>
  <dt>AI applications</dt><dd>LangGraph, ChromaDB, faster-whisper, local LLMs</dd>
  <dt>Data</dt><dd>Firestore, Neo4j, pandas</dd>
  <dt>Deployment</dt><dd>Cloudflare Pages, Cloudflare R2, GitHub Actions</dd>
  <dt>Embedded</dt><dd>Arduino, Raspberry Pi</dd>
</dl>

</div>
