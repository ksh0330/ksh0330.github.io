---
layout: page
title: Related-Party Incentive Payout Workflow
description: An AX Talent War (Samil PwC round) entry that finds related dealers, routes approval by combined amount, and reconciles mock payouts line by line.
img: assets/img/projects/ax-incentive-flow.png
importance: 10
category: AI-Assisted Playground
keywords: [Workflow Automation, Graph Analysis, Reconciliation, LLM]
permalink: /projects/ax-incentive-payout/
period: Nov 9 – 15, 2026
team: Individual entry, AX Talent War (online, Samil PwC round)
role: Problem selection, relationship analysis, approval and payout workflow, tests, deployment to AXHub
stack: [Deterministic workflow and reconciliation logic, LLM for evidence review, AXHub deployment]
ai_use: >-
  In the product, an LLM reads dealers' free-text explanations to spot missing evidence and
  suggest follow-up questions; cited sentences are checked against the original reply.
  Relationships, approvers, and reconciliation are computed in code and always give the same
  result for the same input.
highlights:
  - "**1,225** dealer pairs compared across 50 synthetic dealers"
  - "Re-submission bug found and fixed: corrected relations now update totals and the approver"
  - "Reconciliation by line, not by total: matching totals can still hide wrong payouts"
links:
  - name: Write-up (Velog, KR)
    url: https://velog.io/@ksh0330/ax-talentwar-w07
---

## The Task

AX Talent War is a hiring-linked contest for FDE (developer and consultant) roles. In the Samil PwC round, each participant picked one business problem at a fictional cosmetics group and built an AI-assisted operating system for it. The task asked for the evidence behind each judgment, the follow-up actions after it (approval requests, new tasks), and separate scenarios for the normal case, a changed condition, and missing information or rejection.

I chose **W07: identifying related dealers and paying sales incentives**. I also considered W03 (supply recovery after a quality issue), but implementing recovery would have needed more assumptions about alternative supply schedules. W07 could be tested end to end with the given data and mock replies: how approvers and payment plans change when dealer relationships change.

## Why Relationships Matter

Incentives are paid to dealers by sales performance. I compared the 50 synthetic dealers pairwise (**1,225 pairs**). Following two direct links joined three dealers into one group. Each dealer's amount alone was within a manager's approval limit, but the group's combined monthly incentive required **executive approval**. The review screen shows which dealers the link passed through and which items were added up.

## Workflow

| Stage | On screen | Passed on |
| --- | --- | --- |
| Sales review | Link evidence and monthly incentive per dealer | Items to combine and the required approver |
| Approval | Approve, or reject with a reason or a request for documents | Approved items go to accounting; others return to review |
| Mock payout | Accounting checks receipt evidence and schedule slack | Payout booked, or moved if the schedule is closed |
| Reconciliation | Each payout request vs. the mock bank reply | Done if every line matches; otherwise held for review |

## Bugs Found in Testing

**Stale list on re-submission.** After correcting a dealer's information and re-submitting, a payout went missing: the list saved at the first submission was reused, so unpaid items from a newly linked dealer never came in. Re-submission now reloads relationships and unpaid items, so the total *and* the approver change together, and the same check runs again just before approval and payout.

**Totals that hide errors.** A simplified example of the mock test:

| Dealer | Requested | Bank reply | Difference |
| --- | ---: | ---: | ---: |
| A | ₩600,000 | ₩700,000 | +₩100,000 |
| B | ₩400,000 | ₩300,000 | −₩100,000 |
| Total | ₩1,000,000 | ₩1,000,000 | ₩0 |

The total matches, yet both payments are wrong. Reconciliation compares amount and payee per request and holds the batch if any line differs. I also tested the normal path from approval to closed reconciliation, and a closed payout window that keeps the approval but moves the payout date and the re-notification task.

## What I Would Change

Include "dealer data changes mid-approval" in the very first demo. Fixing the re-submission bug showed me that a review screen can show a new total while an earlier saved approval or payout list still carries the old data.

The deployed demo used synthetic data only.
