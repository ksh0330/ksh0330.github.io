---
layout: page
title: YouTube Live Transcript STT
description: A Chrome extension that transcribes YouTube live audio in real time with a local Whisper server, even when no captions are available.
img: assets/img/projects/youtube-live-stt-panel.png
importance: 7
category: AI-Assisted Playground
keywords: [Chrome Extension, faster-whisper, WebSocket, Streaming STT]
permalink: /projects/youtube-live-stt/
period: Aug – Nov 2026 (v0.1 – v0.4.4)
team: Solo personal project
role: Extension, streaming server, measurement, releases
stack: [Chrome Extension (MV3), JavaScript, Python, FastAPI, WebSocket, faster-whisper, NLLB-200]
ai_use: >-
  Speech recognition and translation run on local models (faster-whisper, NLLB-200).
  Development used AI coding assistance; every result on this page was measured with the real
  server code and models.
highlights:
  - "**3.3 s** average time to commit a finished sentence (large-v3-turbo, GPU, sentence mode)"
  - "Seek delay kept under **1 s** after the v0.4.4 reset fix (was up to 484 s)"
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

Many YouTube live streams have no captions. This Chrome extension captures the audio of the current tab, sends it to a local `faster-whisper` server, and shows a running transcript in the Chrome side panel and on top of the video.

Audio never leaves the PC; transcription runs entirely on the local machine.

{% include figure.liquid loading="eager" path="assets/img/projects/youtube-live-stt-overlay.jpg" title="Video overlay" alt="Transcript overlay shown at the bottom of a video player" caption="Roll-up captions on the video: the end of the previous sentence, then the sentence being spoken, in two short lines like YouTube CC. (Visual QA fixture)" max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Pipeline

```text
YouTube tab audio → chrome.tabCapture → offscreen document (16 kHz mono PCM16)
→ WebSocket (127.0.0.1) → faster-whisper → commit → sentence assembly → side panel / overlay
```

- **Two streaming modes, chosen by device:** on a GPU, *sentence mode* re-transcribes all audio since the last finished sentence every 2 s and commits only words that two consecutive passes agree on (LocalAgreement); on a CPU, *rolling mode* sends 4 s of new audio with the previous 2 s as context and commits text older than 2 s
- **Sentence-level subtitles:** committed text is grouped into sentences at punctuation, a 0.8 s pause, or 60 characters. The sentence being spoken stays on one line with its still-changing tail faded. The overlay rolls up two short (about 26-character) lines like YouTube CC, with line lengths balanced so no one-word orphan is left, and SRT/VTT files use the same rule. The caption text grows with the player in theater mode and fullscreen
- **De-duplication:** text is merged only when it matches and its timestamps fall within about 1 s of the earlier recognition, so real repeated speech is kept
- **Other languages (v0.4.2):** the speech language is auto-detected and locked after two confident detections in a row (detected again after a jump), and non-Korean speech is translated into Korean sentence by sentence with a local NLLB-200 1.3B model (CTranslate2 int8), with the original text kept beside it
- **Exports:** TXT, SRT, VTT, and JSON with timestamps mapped from Whisper segments to the video timeline

## Problems I Solved

- **Chrome capture permission:** a start button inside the side panel does not reliably grant `activeTab`, so capture starts from the toolbar popup in the same synchronous call as the user's click, with server checks and model warm-up done beforehand
- **Falling behind in real time:** receiving audio and running inference were split, and the audio queue is capped at 16 s with an oldest-drop policy, so a slow CPU never leaves the transcript minutes behind the stream
- **Missing CUDA libraries on Windows:** the model runs a short real inference at load time and falls back to CPU `int8` if CUDA libraries fail
- **UI slowing down over long sessions:** the panel renders only the latest 500 lines and saves state every 8 s instead of on every segment
- **The same sentence printed twice (v0.3.1):** when the next window re-recognized the provisional tail, Whisper shifted its timestamps by a few hundred milliseconds or dropped the last word, so de-duplication missed it. I reproduced both cases in tests, matched re-recognitions with a 1 s tolerance and containment checks, and confirmed with a real-model streaming run that the duplicate disappeared while an intentionally repeated sentence was kept. Whisper repetition loops on music or silence are now collapsed as well.
- **Fragments at window boundaries (v0.4.0):** even without duplicates, fixed windows cut sentences into pieces such as "3." or "할 수 있습니다.", which read worse than YouTube captions. I measured that the GPU made a larger model affordable (0.29 s per window with large-v3-turbo vs. 1.85 s for small on the CPU), and used that headroom for the sentence mode above, so each sentence is recognized with its full context.
- **Korean subtitles for English and Japanese streams (v0.4.2):** Whisper can only translate into English, so I added a separate local translator and translated whole sentences rather than fragments. Testing it with a real model exposed two bugs: English sentences were split at 60 characters (a limit tuned for Korean) and translated in halves, and a 10 s re-transcription buffer sometimes made Whisper skip the last sentence. Measuring sentence length by display width and trimming the buffer at 6 s fixed both. The translation model loads in the background, and the original text is shown until it is ready.
- **Translation too slow on a CPU (v0.4.3):** translating the sentence being spoken on every update made the CPU take 3.64 s on average (4.84 s at worst) to process 4 s of audio, so it could fall behind. On a CPU the sentence being spoken now stays in the original language and is translated once it ends, which brought it to 2.92 s (3.90 s at worst). The GPU still translates every update.
- **Jumping around a video broke the transcript (v0.4.4):** testing on a BBC video showed two problems. A short Korean ad at the start locked the English stream to Korean, so Whisper produced loops like "전국의 전국의 …", and after a seek the server kept the old audio and time base, so the delay jumped to 484 s. Now the page reports time jumps over 2.5 s and ad changes; the server drops queued audio, the sentence in progress, and the locked language, and the timeline is re-anchored using how much audio had been sent. Results are tagged with a reset counter so late results from the old position are ignored. A language now needs two confident detections in a row before it is locked. After the fix, seeking several times kept the delay under 1 s with English detected correctly.

{% include figure.liquid path="assets/img/projects/youtube-live-stt-sidepanel.jpg" title="Side panel" alt="Chrome side panel showing server status, live delay, search, and the transcript list" caption="The side panel with server status, live delay, search, and the full transcript. (Visual QA fixture with mock data)" max-width="420px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Results

**Sentence mode (measured again with v0.4.2).** I streamed a 48-second Korean lecture clip with 8 reference sentences through the real server code in real-time order (RTX 5060 Ti, i7-11700):

| Setting | Committed sentences | Avg. inference | Time to commit after a sentence ends (avg / max) |
| --- | ---: | ---: | ---: |
| small · CPU · rolling | 10 | 2,329 ms | 3.2 s / 4.8 s |
| large-v3-turbo · GPU · rolling | 10 | 323 ms | 4.0 s / 5.9 s |
| **large-v3-turbo · GPU · sentence** | **8** | 312 ms | **3.3 s** / 6.1 s |

Rolling mode left boundary fragments; sentence mode returned the same 8 sentences as the reference, e.g. "C 언어의 인트와 롱 자료형, C89와 C99 표준도 비교하겠습니다."

**Translation (v0.4.2).** An 18-second English clip with 4 sentences, with the language on auto-detect, was detected as English and all 4 sentences were translated into Korean on both the CPU and the GPU. Translation adds about 0.4 s per update on the GPU. On the CPU, processing 4 s of audio takes 2.9 s on average with translation (v0.4.3), so it stays real-time.

**Window setting (v0.3.0).** On a 48-second Korean TTS lecture clip (`small` model, CPU `int8`), I compared four window settings and chose 4 s + 2 s overlap:

| New audio + overlap | Avg. inference | p95 | Duplicate rate | CER |
| --- | ---: | ---: | ---: | ---: |
| 5 + 1 s | 2.147 s | 2.641 s | 0% | 0.1749 |
| 3 + 1.5 s | 1.925 s | 2.061 s | 2.62% | 0.2915 |
| **4 + 2 s** | **1.976 s** | **2.190 s** | **0%** | **0.2466** |
| 5 + 2 s | 1.933 s | 2.094 s | 8.61% | 0.2780 |

5 + 1 s had the lowest CER on this short clip but updates about a second later; 4 + 2 s gave no duplicates with the lowest CER among the rolling options. In 30-minute to 3-hour overload simulations, the queue stayed at 16 s and the panel at 500 lines. Peak memory was about 440 MB including the model.

CER here is only for comparing settings on the same synthetic clip; it does not represent real broadcast audio.

## Tech Stack

Chrome Extension (Manifest V3, tabCapture, offscreen, side panel), JavaScript, Python, FastAPI, WebSocket, faster-whisper (CTranslate2), NLLB-200, GitHub Actions (64 Python and 11 Node tests on every push)
