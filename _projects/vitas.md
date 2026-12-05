---
layout: page
title: VITAS — Intersection Risk Alert Prototype
description: A model-intersection prototype that shows tracked vehicles, speed, and risk on a monitoring screen and drives an LED and buzzer alert over TCP.
img: assets/img/projects/vitas-demo-screen.jpg
importance: 5
category: Research & Real-Time AI
keywords: [YOLOv8, PyQt, TCP, Arduino]
permalink: /projects/vitas/
period: Sep – Nov 2024 (focused implementation)
team: 3-person team (capstone design and competitions)
role: >-
  Video processing and PyQt monitoring, rule-based risk judgment, integration of a teammate's TCP code,
  and Arduino alert circuit, firmware, and hardware tests
stack: [Python, YOLOv8, OpenCV, PyQt5, TCP sockets, Arduino]
highlights:
  - "**AIoT Service Design Grand Prize** and **Capstone Design Grand Prize** (team, 2024)"
  - "**Hanium ICT Contest** finalist (team, 2024)"
  - "The same computed risk state feeds the monitoring screen and the physical alert"
links:
  - name: Demo video
    url: https://www.youtube.com/watch?v=Ftj3xZvBPxM
  - name: GitHub (project hub)
    url: https://github.com/ksh0330/Project-VITAS
  - name: Hanium prototype code
    url: https://github.com/ksh0330/2024_Hanium_ICT_Contest
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/vitas-intersection-alert-prototype
  - name: Underlying research
    url: /projects/lane-speed-risk-research/
---

## Overview

My [undergraduate research]({{ '/projects/lane-speed-risk-research/' | relative_url }}) produced vehicle positions, speeds, and a risk class from intersection video. VITAS asked the next question: can a person watching the screen read that result immediately, and does the same risk state reach a physical alert at the intersection?

Three of us built the prototype on a model intersection. From September through November 2024, I integrated the video processing, monitoring screen, risk rules, and physical alert. The processing ran on the demo PC.

{% include figure.liquid loading="eager" path="assets/img/projects/vitas-demo-screen.jpg" title="VITAS demo" alt="Monitoring screen with the CCTV view, tracked vehicles, a risk label, the vehicle's front camera, and a judgment log" caption="Demo frame: the CCTV monitoring screen I built, the vehicle's front camera, and the judgment log." max-width="860px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## System Flow

```text
Camera → YOLOv8 tracking → per-lane coordinates and speed → risk judgment (rule-based)
                                                             ├→ PyQt monitoring screen
                                                             └→ TCP → Arduino alert (LED + buzzer)
```

- **Monitoring screen (mine).** I attached the research code's detection, tracking, and speed calculation to PyQt, so tracked vehicles, estimated speed, and risk state appear on the video frame, with per-region tables of track ID, class, position, and speed.
- **One source of truth.** A teammate wrote the TCP socket code; I connected it to the analysis loop at the point where the screen is updated. I used the same state for the PyQt display and the outgoing TCP message. During the demo, I checked that each state reached the device and triggered the matching LED and buzzer behavior.
- **Message framing.** TCP does not guarantee that one send is read as one chunk, so each state message is newline-terminated and the receiver parses one line at a time.
- **Alert device (mine).** I built the circuit, chose the LED library, soldered it, and wrote the lighting code: green for safe, yellow for caution, red plus buzzer for danger.

{% include figure.liquid path="assets/img/projects/vitas-alarm-states.jpg" title="Alert device states" alt="The alert device lit green, yellow, and red" caption="Alert device states: safe (green), caution (yellow), danger (red with buzzer)." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Rule-Based Judgment in the Demo

The research evaluated an MLP classifier. The public Hanium demo build uses a **separate, simpler rule**: when two vehicles approach the crossing area, the gap between their positions decides the risk state. This kept the live demo predictable. The accuracy reported on the research page is from the MLP evaluation.

{% include figure.liquid path="assets/img/projects/vitas-system-architecture.png" title="VITAS system overview" alt="VITAS system connecting CCTV analysis, risk classification, monitoring, and alerts" caption="System overview used in the competition materials." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## What Was Verified

| Flow | Checked in the demo |
| --- | --- |
| Video analysis → PyQt | Tracking, speed, and risk state followed moving model vehicles |
| Risk state → device | LEDs changed with the analysis result; the buzzer sounded in the danger state |

Everything above ran on the school's model intersection. Real-road testing was limited to speed estimation in the research. Alert accuracy and operating stability at a real intersection were not tested.
