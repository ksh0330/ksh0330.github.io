---
layout: about
title: About
permalink: /
subtitle: AI & Software Engineer · Computer Vision, Real-Time AI, Web Services in Production

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false # crops the image to make it circular
  more_info:
    # <p>555 your office number</p>
    # <p>123 your address street</p>
    # <p>Your City, State 12345</p>

selected_projects: true # includes compact previews of the featured projects
selected_papers: true # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 3 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<!--
Previous About content (archived on 2026-08-21)

I am an AI engineer with a background in Electronics, Information & Communications Engineering.

My work focuses on building practical AI systems using **deep learning** and **computer vision**. I am particularly interested in designing efficient perception–decision pipelines that operate reliably under real-world constraints, with a strong emphasis on balancing accuracy and latency.

During my undergraduate research, I developed a YOLOv8 + MLP-based risk classification system using lane-specific speed estimation, achieving real-time performance and publishing the work as a first author.

At ETRI, I worked on a 5G-based EO/IR drone detection system, where I designed data preprocessing and inference pipelines to improve both detection performance and system efficiency.

These experiences shaped my approach to AI engineering: focusing not only on model performance, but also on building end-to-end systems that function robustly in real environments.

I am interested in developing adaptive AI systems that allocate computation efficiently based on context and uncertainty, enabling scalable and reliable decision-making.

My goal is to build deployable AI systems that integrate perception, optimization, and decision-making into a unified pipeline.
-->

I build AI-powered software end to end, from real-time vision models to web services that people use every day. I studied Electronics, Information & Communications Engineering at Daejeon University (GPA 4.47 / 4.5, ranked 1st) and am now in the 16th cohort of SSAFY.

- **Live service:** built and operate the [GRIT Edu]({{ '/projects/grit-edu-lms/' | relative_url }}) academy LMS and CMS on my own: role-based access enforced in Firestore Security Rules, static hosting with serverless functions, **242** students and **22** instructors registered.
- **Research:** a [first-author journal paper]({{ '/projects/lane-speed-risk-research/' | relative_url }}) on per-lane speed estimation and accident-risk classification (**0.89** accuracy, **5 ms** classification on model-intersection videos; **5.66 km/h** maximum speed error on real roads).
- **ETRI:** [EO/IR drone object detection]({{ '/projects/eo-ir-drone-object-detection/' | relative_url }}) over private 5G, about **0.6 s** from capture to display; Best Paper Presentation Award, IEMEK 2024.
- **Data you can trust:** in [RideSure]({{ '/projects/ridesure/' | relative_url }}) I rebuilt a Neo4j graph of 273,000 bus-load observations and showed "unknown" instead of numbers the data could not support.

I use AI coding agents daily and build tools that keep their work checkable: decisions, evidence, and clean Git history. Each project page states my role, how results were measured, and, where AI tools were involved, what they did. Details are in the [CV]({{ '/cv/' | relative_url }}), and longer write-ups in Korean are on [Velog](https://velog.io/@ksh0330/posts).

---
