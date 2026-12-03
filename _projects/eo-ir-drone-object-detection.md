---
layout: page
title: Real-Time EO/IR Drone Object Detection
description: Sensor-specific preprocessing and YOLOv9 detection for 4K visible-light and thermal drone video sent over a private 5G network.
img: assets/img/projects/eo-ir-day-eo.jpg
importance: 3
category: Research & Real-Time AI
keywords: [YOLOv9, EO/IR, Computer Vision, Private 5G]
permalink: /projects/eo-ir-drone-object-detection/
period: Jul – Dec 2024
team: Research intern, ETRI DNA+Drone Platform Research Center
role: >-
  EO/IR data sorting and preprocessing, YOLOv9 training and inference validation.
  The team provided the drone, 5G transmission, and test environment
stack: [Python, YOLOv9, OpenCV, TensorRT, 5G NR n79]
highlights:
  - "**24** overlapping 640 × 640 patches per 4K EO frame"
  - "**0.6 s** from capture to detection display in the day and night test environment"
  - "**Best Paper Presentation Award**, IEMEK 2024 Fall Conference"
links:
  - name: Paper (PDF, KR)
    url: /assets/pdf/kim2024drone.pdf
  - name: Publication entry
    url: /publications/
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/etri-drone-eo-ir-object-detection
---

## Overview

During a research internship at the ETRI DNA+Drone Platform Research Center, I worked on a mission service in which a drone sends visible-light (EO) and thermal (IR) video to a server over a private 5G network (NR n79), and the server detects objects with YOLOv9: people in daytime, and heat-emitting objects such as drones at night.

My part was the input side and the models: sorting and preprocessing EO and IR data, training a YOLOv9 model for each sensor, and validating inference.

## Problem

Both sensors had to become a 640 × 640 model input, but the right way to get there was different for each.

- **EO is 3840 × 2160 (4K).** Shrinking a full frame to 640 px wide is a 1/6 reduction; a small person becomes a few blurred pixels.
- **IR is 640 × 512.** Stretching it to a square distorts the aspect ratio.
- Detection time on its own does not say how fast a result appears on screen; capture, transfer, preprocessing, and display all count.

## What I Did

{% include figure.liquid path="assets/img/publication_preview/drone.png" title="EO/IR preprocessing and inference" alt="EO frames sliced into patches and IR frames padded, each feeding its own training and inference path" caption="EO frames are sliced and IR frames are padded; each sensor has its own YOLOv9 training and inference path." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

- **EO slicing.** Each 4K frame is cut 6 × 4 into **24 patches of 640 × 640**. Vertically neighbouring patches overlap by 640 × 100 px, so an object on a tile boundary still falls fully inside a neighbour.
- **IR padding.** The missing 640 × 128 region is filled by **linear interpolation**, which keeps the original aspect ratio. Detections are mapped back to source coordinates with the padding offset.
- **Per-sensor YOLOv9.** EO and IR are trained and deployed as separate models instead of forcing one preprocessing onto both.
- **Batching.** Slicing multiplies the number of inputs per frame. The system minimized batch size to avoid batching overhead on the time to a visible result, and the inference configuration used TensorRT.
- **Measuring the whole path.** In team tests I separated what each time measurement covered: input preparation, inference, and display.

<div class="row">
  <div class="col-md-6">
    {% include figure.liquid path="assets/img/projects/eo-ir-day-eo.jpg" title="Daytime EO detection" alt="Person detected in daytime EO imagery" caption="Daytime EO: person detection." class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-md-6">
    {% include figure.liquid path="assets/img/projects/eo-ir-night-ir.jpg" title="Nighttime IR detection" alt="Drone detected in nighttime IR imagery" caption="Nighttime IR: drone detection (detection region enlarged)." class="img-fluid rounded z-depth-1" %}
  </div>
</div>

## Results

- About **0.6 s** from the lens capturing a scene to the detection being displayed, measured in the 5G test environment in both day and night runs
- Paper at the **2024 Fall Conference of IEMEK**, which received the **Best Paper Presentation Award**

The 0.6 s is one end-to-end number from that configuration. It does not break down per-stage latency or show variation over long runs, and it is not a commercial deployment result.

## What I Would Do Next

Log preprocessing, transfer, inference, and display time per frame, and look at how small-object detection and latency change together when the slicing changes. That would explain *why* the total moves, not only that it does.
