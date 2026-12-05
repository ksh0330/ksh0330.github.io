---
layout: page
title: YouTube Live Transcript STT
description: A Chrome extension for live YouTube captions, searchable transcripts, and subtitle exports with a local Whisper server.
img: assets/img/projects/youtube-live-stt-panel.png
importance: 7
category: AI-Assisted Playground
keywords: [Chrome Extension, faster-whisper, WebSocket, Streaming STT]
permalink: /projects/youtube-live-stt/
period: Aug – Nov 2026 (v0.1 – v0.4.4)
team: Solo personal project
role: Requirements, device-specific processing choices, benchmark design, result review, and releases
stack: [Chrome Extension (MV3), JavaScript, Python, FastAPI, WebSocket, faster-whisper, NLLB-200]
ai_use: >-
  AI coding agents helped implement the extension and local server and write measurement scripts and automated tests.
  I defined the test conditions, reviewed the output, and chose the defaults. Speech recognition and translation use local models.
highlights:
  - "**3.3 s** average after sentence end on an RTX 5060 Ti in the controlled Korean clip test"
  - "Confirmed actual YouTube tab transcription and four export formats on a separate low-spec laptop"
  - "**64** Python and **11** Node tests on every push (GitHub Actions)"
links:
  - name: GitHub
    url: https://github.com/ksh0330/youtube-live-transcript-stt
  - name: Latest release
    url: https://github.com/ksh0330/youtube-live-transcript-stt/releases/latest
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/youtube-live-transcript-stt
  - name: Windows CUDA DLL fix (Velog, KR)
    url: https://velog.io/@ksh0330/windows-faster-whisper-cuda-dll
---

## Overview

I built this Chrome extension to read live captions while watching YouTube streams, including SSAFY classes broadcast on YouTube, and to find and save parts of a session afterward. The side panel keeps a searchable transcript, while the video overlay shows recent captions. TXT, SRT, VTT, and JSON exports use the video timeline.

<div class="row align-items-center">
  <div class="col-md-7">
    {% include figure.liquid loading="eager" path="assets/img/projects/youtube-live-stt-live-overlay.png" title="Live transcript overlay" alt="An original English subtitle from the extension on a masked video area" caption="Actual English speech recognition in the overlay. The video is masked." class="img-fluid rounded z-depth-1 d-block mx-auto" %}
  </div>
  <div class="col-md-5">
    {% include figure.liquid path="assets/img/projects/youtube-live-stt-live-panel.png" title="Transcript and export controls" alt="Side panel with original timestamped English transcript, search field, and TXT, SRT, VTT, JSON buttons" caption="Actual transcript in the side panel and the four export controls." max-width="336px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}
  </div>
</div>

## Local Processing

The extension captures tab audio as 16 kHz mono PCM and sends it over a WebSocket to the local faster-whisper server. Audio stays on the computer.

- **GPU sentence mode.** The server rechecks audio since the last sentence boundary every 2 seconds and commits words when two consecutive passes agree.
- **CPU rolling mode.** Each update uses 4 seconds of new audio and 2 seconds of overlap for context. The server commits text once it is outside the overlap. A 16-second queue cap keeps delays bounded by dropping older audio under load.
- **Translation.** Optional local NLLB translation updates drafts on GPU and waits for finished sentences on CPU.
- **Seeking.** Jumps and ad transitions now clear stale audio, reset the timestamps and detected language, and discard late results from the previous position. In the v0.4.4 seek check, delay stayed below one second after the fix.

## Results

**Controlled comparison on desktop (v0.4.2).** I fed the same 48-second Korean text-to-speech clip, with eight reference sentences, through the server in real-time order. The desktop had an RTX 5060 Ti and i7-11700. The update time and the delay after a speaker finishes a sentence measure different steps.

| Setting | Committed sentences | Avg. processing / new audio per update | Time to commit after a sentence ends (avg / max) |
| --- | ---: | ---: | ---: |
| small · CPU · rolling | 10 | 2.33 s / 4 s | 3.2 s / 4.8 s |
| large-v3-turbo · GPU · rolling | 10 | 0.33 s / 4 s | 4.0 s / 5.9 s |
| **large-v3-turbo · GPU · sentence** | **8** | **0.31 s / 2 s** | **3.3 s** / 6.1 s |

Both rolling runs split some sentences at window boundaries. GPU sentence mode produced eight segments matching the reference sentence boundaries, so I made it the GPU default.

**Actual YouTube capture on a low-spec laptop (December 2026).** On a Windows Core i5-7200U using small, CPU int8, and rolling mode, a public recorded video produced English text in both views. I checked that all four exported formats contained the same transcript and that timed formats followed the video. Under load the queue dropped about 16 seconds of audio, interrupting continuous transcription. Search was checked separately with a sample transcript, and the software displayed the original English during this capture.
