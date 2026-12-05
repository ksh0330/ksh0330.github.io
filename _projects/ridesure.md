---
layout: page
title: RideSure — Bus Boarding Likelihood
description: A transit prototype that judges boarding likelihood from historical bus load data in a Neo4j graph and recommends alternative routes.
img: assets/img/projects/ridesure-alternative.jpg
importance: 2
category: Applied AI & Software
keywords: [Neo4j, Knowledge Graph, FastAPI, Public Data]
permalink: /projects/ridesure/
period: Sep – Nov 2025 (contest), 2026 (personal rebuild)
team: Contest team (team lead); rebuild done solo
role: >-
  Contest: problem definition, service planning, graph modeling direction, role division,
  presentation. Rebuild: data model, stop verification, decision logic, tests
stack: [Python, FastAPI, Neo4j 5, Kakao Maps, EXAONE (local, optional)]
ai_use: >-
  The post-contest rebuild was developed with AI coding assistance. In the product, a local
  EXAONE model only explains a result in words; it never computes routes or congestion.
highlights:
  - "**Special Award**, 2025 DSC Platform University × KT Open Data Startup Challenge (team)"
  - "**273,000** hourly load observations with fixed IDs and source provenance"
  - "**43 / 53** B1 stop occurrences linked to official stops (41 automatic, 2 after review)"
  - "**126** automated tests passing (pytest, Dec 2026)"
links:
  - name: GitHub
    url: https://github.com/ksh0330/RideSure
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/ridesure-stop-occurrence
---

## Overview

Bus apps say when the next bus arrives, not whether you can get on it. At Daejeon Station, the B1 line starts with no information on passenger load or free seats, a full bus simply passes, and riders cannot tell whether to wait or switch routes.

RideSure answers _"Can I take this bus, how crowded will it be, and is there a better option?"_ It started as a team MVP at the 2025 DSC Platform University × KT Open Data Startup Challenge, and I later rebuilt the data model, validation, and decision logic on my own as a reproducible project.

The available load snapshot is from November 8, 2025. It gives hourly onboard counts, with no live feed or vehicle capacity. RideSure uses those observations to show four levels of boarding likelihood.

<div class="row">
  <div class="col-md-7">
    {% include figure.liquid loading="eager" path="assets/img/projects/ridesure-alternative.jpg" title="Alternative route recommendation" alt="RideSure comparing a low-likelihood current route with a better alternative route" caption="The current route rates low, so a route with more room is recommended." class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-md-5">
    {% include figure.liquid path="assets/img/projects/ridesure-transfer.jpg" title="Verified one-transfer route" alt="RideSure showing a one-transfer route at a verified shared stop" caption="A one-transfer route at a verified shared stop." class="img-fluid rounded z-depth-1" %}
  </div>
</div>

## Contest Version vs. Rebuild

The contest demo screen showed "boarding probability 70%" for the B1 bus. That number was demo copy, not something the data could support. The rebuild replaced it with a judgment the data does support:

- **Relative congestion.** For the same line, date, and hour, a load is placed in the percentile distribution of past observations: up to the 33rd percentile → spare, up to 67 → normal, up to 90 → crowded, above 90 → very crowded. These map to boarding likelihood high / medium / low / very low.
- **No occupancy rate.** Vehicle capacity is not in the data, so the app never shows "% full".
- **Missing is not zero.** No observation means "insufficient data", never an empty bus.
- **Alternatives** are recommended only when they are at least one level better.
- **Travel time and map geometry** come from Kakao transit only when line, boarding stop, alighting stop, and coordinates all match; transfer waiting time is never invented.

## Rebuilding the Graph

The three source CSVs hold 11,375 rows × 24 hourly values = **273,000** observations. The first version keyed observations by stop name and hour, which produced **83,688** colliding keys: direction, stop order, and repeated visits to the same stop were lost.

In Neo4j, each line has route patterns, each pattern links its visits in order, and a verified visit points to its physical stop. This lets the same route pass a stop twice and lets multiple routes share a verified transfer stop. Each hourly observation belongs to a visit and keeps a stable ID derived from the source file hash, row, and hour. An import record preserves where it came from.

| Entity | Count |
| --- | ---: |
| Line | 148 |
| RoutePattern | 154 |
| Stop | 2,049 |
| StopOccurrence | 11,375 |
| LoadObservation | 273,000 |

## Two Stations Called "Daejeon Station"

The historical CSV has no official stop IDs, so stops must be matched to the official TAGO route by name and order. B1 is a loop that passes "Daejeon Station" twice, at two different physical stops (`DJB8007412` outbound, `DJB8001420` inbound). Matching by name merges them into one.

- **Approach.** Align the historical stop sequence with the official route sequence using the **longest common subsequence (LCS)**. This compares the order of stops along the whole route while allowing added or missing stops.
- **Rule.** Link an ID only when the stop sits at the same position in *every* optimal alignment; if the alignments disagree, leave it unlinked.
- **Result.** Comparing only previous/next neighbours linked 17 of 53 B1 occurrences automatically (one differing neighbour made it undecidable). Whole-route alignment linked **41**; two more were linked after manual review, for **43 of 53**. The remaining 10 stay unlinked for lack of evidence.

One-transfer routes are allowed only where two route patterns share the **same verified official stop**, so transfers never rely on name similarity or distance.

Route selection and congestion categories are computed by rules. The optional local EXAONE model turns the computed result into a short explanation. The result is still available when the model is off.

## Validation

- **126** automated tests pass with mocks and fixtures, no Neo4j or API keys needed (`python -m pytest -q`, re-run Dec 3, 2026); GitHub Actions runs the same suite on every push
- Clean-room rebuild from a fresh clone, new virtual environment, and empty Neo4j volume
- Graph integrity checks (orphans, provenance, sequence, coordinates) with zero errors

## My Role in the Contest

As team lead I defined the problem and the service plan, set the direction of modelling lines, stops, and stop order in Neo4j, used the CSV stop order to separate loop segments, divided roles, and gave the presentation. I also rode the target buses at specific times to compare the service's guidance with actual conditions on board.
