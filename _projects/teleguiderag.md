---
layout: page
title: TeleGuideRAG — Telecom Technology Guide
description: A RAG service that explains networking and telecom technologies with cited sources, side-by-side comparisons, and device connection checklists.
img: assets/img/projects/teleguiderag-compare.png
importance: 6
category: AI-Assisted Playground
keywords: [RAG, LangGraph, ChromaDB, Streamlit, Networking]
permalink: /projects/teleguiderag/
period: Oct 2026 (4-hour focused build)
team: Solo personal project
role: Feature scope, retrieval and validation design, source review, and final decisions
stack: [Python 3.12, Streamlit, LangGraph, ChromaDB, Sentence Transformers, OpenAI-compatible API]
ai_use: >-
  Coding agents helped build the app, retrieval pipeline, and tests. At run time, an OpenAI-compatible
  model drafts answers and comparisons from retrieved excerpts, with citations shown in the interface.
highlights:
  - "**125** technology items and **140** Wikipedia pages, each with revision ID and license"
  - "**225** document chunks from a fresh index of the bundled data"
  - "Verified the MiniLM retrieval and LLM answer path against a cited TCP source on Windows"
links:
  - name: GitHub
    url: https://github.com/ksh0330/TeleGuideRAG
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/teleguiderag-topic-and-citations
---

## Overview

Questions about networking mix protocols, layers, and product names, so it is hard for users to know which technology to look up first. A general LLM answer also tends to blur the line between what a source says and what the model guesses.

I built a four-hour prototype for beginners and people outside the field. They can browse a glossary, ask questions with citations, compare technologies, or work through a device connection checklist. A logical network diagram and CIDR calculator make it possible to plan a setup before touching the devices.

{% include figure.liquid loading="eager" path="assets/img/projects/teleguiderag-compare.png" title="Technology comparison" alt="TeleGuideRAG comparing Wi-Fi 6 and Wi-Fi 7 with numbered citations" caption="Wi-Fi 6 vs. Wi-Fi 7 comparison layout with numbered sources." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## How It Works

- **Intent first:** the question is matched to technology items before retrieval, so a pinned item (e.g., IPv4) does not hijack an unrelated question (e.g., "What is TCP?")
- **Retrieval:** MiniLM embeds the question and source passages. ChromaDB searches separate technology and document indexes, and the app merges and de-duplicates the evidence.
- **Generation and citations:** LangGraph passes the retrieved passages to an OpenAI-compatible LLM for the answer. The app maps the citation numbers in the response back to the retrieved source revisions.
- **Grounded data:** 125 technology items, 146 item-to-document links, and 140 Wikipedia pages, each recorded with revision ID, check date, and CC BY-SA 4.0 license in a source manifest

{% include figure.liquid path="assets/img/projects/teleguiderag-tcp-verified.png" title="Verified TCP example" alt="A real TCP answer with a citation to a specific Wikipedia revision" caption="Actual Windows run using MiniLM and an LLM. The cited revision supports the TCP connection, reliability, and ordering explanation." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Tools and Edge Cases

CIDR calculation, logical diagram generation and SVG export, and the device checklist follow deterministic code. The checklist uses known setup steps and leaves model-specific values to the device documentation.

- **Pinned item vs. new question:** detected topic conflicts so a selected item is not mixed into an answer it does not support
- **Misleading comparisons:** checked whether one technology contains or succeeds the other before presenting any "better/worse" judgment
- **Guessing device settings:** when no source covers a specific camera model, the app does not invent ports or default accounts; it gives a read-only check order to run on the PC instead
- **Irrelevant documents:** added a title-relevance gate for extra Wikipedia candidates, which excluded 14 low-relevance documents in validation

{% include figure.liquid path="assets/img/projects/teleguiderag-device-guide.png" title="Device connection guide" alt="TeleGuideRAG step-by-step checklist for connecting a Windows PC and an IP camera" caption="A connection checklist for a Windows PC and an IP camera. The checklist shows the order of checks on the PC." max-width="760px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Validation

On Windows I exercised the real MiniLM index → retrieval → LLM → citation flow. I checked the TCP response against the cited source and confirmed that it supported connection setup, reliability, and ordering. [Cited Wikipedia revision](https://en.wikipedia.org/w/index.php?oldid=1379364197) Some speed and frequency claims from the Wi-Fi comparison did not match their cited passages. Citation links make those discrepancies traceable, and generated answers still need source review.

I also checked CIDR outputs, the camera checklist, and SVG export separately. Automated retrieval and citation-mapping tests use an in-memory index with mocked model calls. A fresh index of the bundled documents produced 225 chunks.
