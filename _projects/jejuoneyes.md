---
layout: page
title: JeJuOneEyes - Jeju Data Analysis Agent
description: A natural-language data exploration agent for Jeju public data, built by a two-person contest team in five hours.
img: assets/img/projects/jejuoneyes-result.png
importance: 8
category: AI-Assisted Playground
keywords: [Streamlit, Python, Open Data, Natural-Language Interface]
permalink: /projects/jejuoneyes/
period: Nov 2026 (5-hour contest build)
team: 2-person contest team
role: >-
  Problem definition, data selection, system design, role division, agent instructions,
  cross-checks, and final decisions
stack: [Python, Streamlit, pandas]
ai_use: >-
  Coding agents implemented the app. My agents built the data and analysis modules, and
  my teammate worked with Claude on the planner and Streamlit UI/UX. The submitted app uses rules at run time.
highlights:
  - "Same data and conditions always give the same result: no LLM or API key at run time"
  - "**25** tests passed with both public datasets in the clean macOS run and the December cloud recheck"
links:
  - name: GitHub
    url: https://github.com/ksh0330/JeJuOneEyes
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/jejuoneeyes-data-compatibility
---

## Overview

{% include figure.liquid path="assets/img/projects/jejuoneyes-wordmark.png" alt="JejuOneEyes project wordmark" max-width="220px" class="img-fluid rounded" %}

JeJuOneEyes (제주한눈) is a natural-language data exploration and analysis agent for visitors of the Jeju Big Data Center. A merchant, resident, or public-sector worker types a business question or picks a guided option, and the app finds the registered data, aggregates it locally, and shows the result together with how it was calculated.

We built the contest prototype in five hours. The target was a repeatable local run at the data center, with no external model or API key needed during analysis.

{% include figure.liquid loading="eager" path="assets/img/projects/jejuoneyes-result.png" title="Analysis result" alt="JeJuOneEyes showing a market comparison result with its calculation basis" caption="A one-sentence answer, followed by figures and the calculation basis." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## What It Does

- **Market comparison and re-analysis:** compares card spending between neighborhoods and industries for 2019, and recalculates after follow-ups such as excluding certain months
- **Year-over-year arrivals:** compares Jeju visitor arrivals with the same month of the previous year
- **Join review:** explains the differences in region units and observation periods before two datasets are combined
- **Transparent results:** each answer shows the source, the months actually observed, and the calculation method, and can be viewed as text or as figures and charts

## Data and Team Workflow

I set a shared JSON format for the analysis plan and the result so the planner, calculation engine, and UI could be implemented in parallel. I set the agents' working rules and split responsibilities by module. We used Git branches and worktrees to keep changes separate and reviewed pull requests before merging.

The planner translates a question into filters, and the local engine checks those filters against its data catalog before aggregating. Combining sources requires compatible geographic units, a shared observation period, and a verified join key. The 2019 neighborhood spending CSV and the island-wide visitor workbook fail those checks for the example below, so the interface offers analyses that each source can support.

{% include figure.liquid path="assets/img/projects/jejuoneyes-join-review.png" title="Join checks in JeJuOneEyes" alt="JeJuOneEyes shows the two sources' geographic units and date ranges and offers alternatives after declining the join" caption="The app explains why a requested join fails and suggests a separate question for each source." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Fixes Kept as Regression Tests

- **Separate months.** "January and December only" was first read as one January–December range, so February–November slipped in. Separate months are now aggregated individually.
- **Partly unsupported requests.** A request mixing supported and unsupported industries used to drop the unsupported ones silently. It now explains what cannot be answered.
- **Follow-ups.** A follow-up keeps the plan's region and industry and changes only what the user changed (e.g. "again without July and August" adds `exclude_months: [7, 8]`).
- **Joins the data cannot support.** Island-wide visitor arrivals and a single neighbourhood's card spending differ in region unit and observation period, so the app refuses the join, says why, and offers questions each dataset *can* answer.

## Verification

I checked the app against independent totals from the public CSV and XLSX, including the card-spending comparison before and after dropping July and August and the September year-over-year visitor totals. Visitor headcounts repeat across rows for different industries, so the engine checks that the values agree and counts them once per region, month, and gender. All 25 automated checks passed with both sources present. We verified execution on macOS and Linux. The data center's own PC was outside the test.
