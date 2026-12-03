---
layout: page
title: Lane-Specific Speed Estimation & Accident-Risk Classification
description: Undergraduate research that turns oblique CCTV video into per-lane road coordinates, estimates vehicle speed, and classifies intersection risk with an MLP.
img: assets/img/projects/research-model-intersection.jpg
importance: 4
category: Research & Real-Time AI
keywords: [YOLOv8, Perspective Transform, Speed Estimation, MLP]
permalink: /projects/lane-speed-risk-research/
period: Feb 2024 – Feb 2025
team: Image & Intelligent Information Lab, Daejeon University
role: >-
  First author. Data collection and labeling, lane-specific coordinate transformation,
  speed estimation and real-road validation, YOLOv8 training, MLP design and tuning
stack: [Python, YOLOv8, OpenCV, PyTorch, MLP]
highlights:
  - "**0.89** accuracy and **5 ms** classification time on model-intersection test videos (YOLO + MLP)"
  - "**1/224** of the classification time of a video-classification baseline (1,120 ms)"
  - "**5.66 km/h** maximum speed error over 12 real-road conditions"
  - "First-author paper, Journal of Korean Institute of Next Generation Computing (Feb 2025)"
links:
  - name: Paper (PDF)
    url: /assets/pdf/kim2025risk.pdf
  - name: Publication entry
    url: /publications/
  - name: Research code
    url: https://github.com/ksh0330/24SummerResearch
  - name: Speed estimation code
    url: https://github.com/ksh0330/Speed-Estimation-YOLOv8
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/lane-wise-vehicle-speed-estimation
---

## Problem

A car moving at a constant speed covers only a few pixels when it is far from an oblique CCTV camera, and many more pixels when it is close. My first version multiplied pixel movement by one calibration factor; it was right at the point where I calibrated it and wrong elsewhere in the frame.

Two more things made a single fix impossible:

- The two lanes that meet at an intersection appear in **different directions** in the image, so one transformation cannot serve both.
- A risk model should use what actually causes an accident (where each vehicle is and how fast it approaches), not only the raw video.

## Method

1. **Detection and tracking.** YOLOv8 detects and tracks vehicles in a fixed camera view.
2. **Per-lane perspective transform.** Each lane gets its own region of interest and its own four reference points. The region is warped into a top-down rectangle (A → A′, B → B′ below), so distance on the road plane is measured in the same unit everywhere in that lane.
3. **Speed.** Distance travelled in road coordinates divided by elapsed time. Track coordinates are collected over a short window instead of using one or two frames, because jitter in a single step is amplified into a large speed error, especially far from the camera.
4. **Risk classification.** An MLP receives six features: the four entry-position coordinates of the two vehicles and two speed slopes. It outputs **safe**, **caution**, or **danger**.

{% include figure.liquid path="assets/img/projects/vitas-lane-bev.png" title="Lane-specific coordinate transformation" alt="Two intersection lanes, each warped by its own perspective transform into a rectangular top-down window" caption="Lanes A and B are each transformed into their own rectangular window (A′, B′) before speed is measured." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Data

I filmed every scenario on a 1/10-scale model intersection with robot vehicles, so that dangerous situations could be staged repeatedly and safely.

{% include figure.liquid loading="eager" path="assets/img/projects/research-model-intersection.jpg" title="Model intersection" alt="Two robot cars on a 1/10-scale model intersection with tracking boxes" caption="1/10-scale model intersection with robot vehicles, filmed for each risk situation." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

| Dataset | Size | Notes |
| --- | ---: | --- |
| Object detection (YOLOv8) | 1,162 images | 3,944 annotations; vehicle, bus, person, bicycle |
| Risk classification (MLP) | 216 clips | 72 per class (balanced), split 8:1:1 into train / validation / test |

## Results

**Model comparison** on the model-intersection test set (paper, Table 7). Time is the classification step only; detection and tracking are excluded.

| Input + model | Accuracy | Classification time |
| --- | ---: | ---: |
| **Position & speed + MLP (proposed)** | **0.89** | **5 ms** |
| Position & speed + GRU | 0.64 | 10 ms |
| Video + Inception-v3 & GRU | 0.86 | 1,120 ms |

The MLP was the most accurate and needed 1/224 of the classification time of the video model. Its main weakness was the **caution** class: with a small number of clips and a fuzzy boundary between caution and its neighbours, caution situations were the ones most often misclassified.

**Real-road speed check.** Speed estimation was validated separately on four real roads with measured sections of 20, 30, 40, and 50 m, at target speeds of 10, 20, and 30 km/h (12 conditions). The reference was the section-average speed read from the vehicle. The maximum absolute error was **5.66 km/h**, in the 50 m section (actual 28.34 km/h, estimated 34 km/h).

{% include figure.liquid path="assets/img/projects/research-real-road-speed.jpg" title="Real-road speed validation" alt="Grid of dashboard speeds and video-estimated speeds for four road sections" caption="Top of each pair: dashboard speed. Bottom: speed estimated from video. (a) 50 m, (b) 40 m, (c) 30 m, (d) 20 m sections." max-width="640px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Limits

- Risk accuracy comes from staged model-intersection video with a small test set. It is not evidence that the same accuracy holds at a real intersection.
- The real-road test checked speed only, not risk classification.
- The reference points must be set again whenever a camera moves.
- The 5 ms figure is the classifier alone. End-to-end latency from video input through detection, tracking, and transformation is a separate number.

## What I Learned

Camera geometry mattered as much as the detector. Measuring speed and judging risk also had to be validated separately: the model intersection told me how well risk was classified, and the real roads told me how close the transformed coordinates came to true speed.

The same pipeline was later wired into a monitoring screen and an alert device in the [VITAS prototype]({{ '/projects/vitas/' | relative_url }}).
