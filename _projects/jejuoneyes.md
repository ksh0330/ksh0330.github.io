---
layout: page
title: JeJuOneEyes - Jeju Data Analysis Agent
description: A natural-language data exploration agent for Jeju public data, built as a one-day team contest MVP.
img: assets/img/projects/jejuoneyes-result.png
importance: 8
category: AI-Assisted Playground
keywords: [Streamlit, Python, Open Data, Natural-Language Interface]
permalink: /projects/jejuoneyes/
period: Nov 2026 (about one day)
team: 2-person contest team
role: >-
  Analysis-plan and data contracts, the aggregation engine for the 2019 public commerce CSV,
  and the link to official visitor-arrival statistics (XLSX). My teammate built the planner
  and Streamlit screens
stack: [Python, Streamlit, pandas]
ai_use: >-
  Claude Code and OpenAI Codex for implementation, review, and documentation; numbers were
  checked against real runs. The submitted app calls no LLM. A small local model
  (Qwen2.5-0.5B) was tested for parsing questions and dropped.
highlights:
  - "Same data and conditions always give the same result: no LLM or API key at run time"
  - "**25** tests passing when the final ZIP was re-run from a clean folder on macOS"
links:
  - name: GitHub
    url: https://github.com/ksh0330/JeJuOneEyes
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/jejuoneeyes-data-compatibility
---

## Overview

JeJuOneEyes (제주한눈) is a natural-language data exploration and analysis agent for visitors of the Jeju Big Data Center. A merchant, resident, or public-sector worker types a business question or picks a guided option, and the app finds the registered data, aggregates it locally, and shows the result together with how it was calculated.

It was built in about a day as a contest MVP with AI-assisted coding, so I treat it as a prototype rather than a production system.

{% include figure.liquid loading="eager" path="assets/img/projects/jejuoneyes-result.png" title="Analysis result" alt="JeJuOneEyes showing a market comparison result with its calculation basis" caption="A one-sentence answer, followed by figures and the calculation basis." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## What It Does

- **Market comparison and re-analysis:** compares card spending between neighborhoods and industries for 2019, and recalculates after follow-ups such as excluding certain months
- **Year-over-year arrivals:** compares Jeju visitor arrivals with the same month of the previous year
- **Join review:** explains the differences in region units and observation periods before two datasets are combined
- **Transparent results:** each answer shows the source, the months actually observed, and the calculation method, and can be viewed as text or as figures and charts

## Technical Notes

- Streamlit app with a rule-based planner and a local analysis engine
- No language model calls and no API keys; nothing is sent out while the app runs
- Public source files are downloaded by the user and kept out of the repository

## Fixes Kept as Regression Tests

- **Separate months.** "January and December only" was first read as one January–December range, so February–November slipped in. Separate months are now aggregated individually.
- **Partly unsupported requests.** A request mixing supported and unsupported industries used to drop the unsupported ones silently. It now explains what cannot be answered.
- **Follow-ups.** A follow-up keeps the plan's region and industry and changes only what the user changed (e.g. "again without July and August" adds `exclude_months: [7, 8]`).
- **Joins the data cannot support.** Island-wide visitor arrivals and a single neighbourhood's card spending differ in region unit and observation period, so the app refuses the join, says why, and offers questions each dataset *can* answer.

The repository is kept as submitted for the contest.