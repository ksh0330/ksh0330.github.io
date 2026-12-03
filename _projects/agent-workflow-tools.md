---
layout: page
title: Coding-Agent Workflow Tools
description: Three small standard-library Python tools for working with coding agents. They record decisions and evidence between sessions and keep unwanted attribution out of Git history.
img: assets/img/projects/agent-kit-guard.png
importance: 9
category: AI-Assisted Playground
keywords: [Python, Git Hooks, Coding Agents, Codex]
permalink: /projects/agent-workflow-tools/
period: Oct – Nov 2026
team: Solo personal projects
role: Design, implementation, tests, and documentation
stack: [Python 3.10+ (standard library only), Git hooks, Markdown skills]
ai_use: >-
  These are tools *for* AI coding agents (Codex and others) and were built with them. The tools
  keep a human decision separate from what an agent proposes or reports as done.
highlights:
  - "**sk-harness** — **109** tests passing; prepared for the SK hynix AI Hackathon 2026 finals"
  - "**ex-harness** — **53** tests passing (2 skipped)"
  - "**agent-kit** — **37** tests passing, including real `git commit` / `git push` through the installed hooks"
links:
  - name: agent-kit
    url: https://github.com/ksh0330/agent-kit
  - name: sk-harness
    url: https://github.com/ksh0330/sk-harness
  - name: ex-harness
    url: https://github.com/ksh0330/ex-harness
  - name: Harness write-up (Velog, KR)
    url: https://velog.io/@ksh0330/codex-harness-handoff
  - name: agent-kit write-up (Velog, KR)
    url: https://velog.io/@ksh0330/agent-kit-git-commit-guard
---

## Why

When one coding-agent session hands work to another, the last chat message is not enough. "Implementation done" means different things depending on which requirement it was checked against, whether the tests actually ran, and whether the user really confirmed a choice. In timed contests I also found that a long, uncommitted agent run made it hard to see how far it had got, and that piling on instructions mid-run drifted from the original intent.

All three tools keep **implementation, decisions, and verification** as separate records in the working folder.

## sk-harness — ledger and shared board

Built before the [SK hynix AI Hackathon 2026]({{ '/cv/' | relative_url }}#activities) finals. `hx init` adds skills and shared documents to a project: `BOARD.md` (status), `PLAN.md` (next steps), and `LEARNING.md` (reasons and evidence).

- **Ledger.** Requirements, answers to stakeholder questions, decisions, and verification evidence are stored as records; the board is generated from them.
- **Four roles as skills.** `hx-main` records requirements and implements, tests, and commits. `hx-mediator` runs in a separate session and compares the shared documents, the code, and the Git history to find missed conditions. `hx-design` compares implementation options, and `hx-ship` checks the submission against what was actually built and verified.
- **Gates.** An open decision blocks a stage transition even if the code runs. Tests cover two sessions writing the ledger at the same time and an unsupported "done" claim being caught in review.

In the finals I used two Codex sessions: one implementing, one reviewing the shared documents and the diff. The sessions were not connected, so I read each review first, chose what to apply, and directed the main session myself.

## ex-harness — staged handoff

Reads the project's own README and agent instructions first. Large tasks run through seven stages: explore, agree on scope, minimum flow, implement, verify, harden, and deliver. At each stage change the agent writes down what was finished, what was actually verified, what remains, and which decisions matter. Small fixes skip the ceremony and check only the affected files.

## agent-kit — Git guard and shared docs

Agent tools can add co-author trailers, "generated with" footers, session links, or a different author identity to commits, and once pushed this is tedious to undo. agent-kit installs two hooks:

| Hook | When | Checks |
| --- | --- | --- |
| `commit-msg` | Before the commit exists | Message lines against denied patterns; co-author names and emails; author and committer against an allow-list |
| `pre-push` | Before commits leave the machine | The same checks, only on commits the remote does not have yet |

Existing hooks are backed up and **chained**, not overwritten; if the old hook fails, the commit still fails. It also ships `plan`, `review`, `verify`, `handoff`, and `wrapup` skills with the same `BOARD` / `PLAN` / `LEARNING` documents. This site's own updates are managed with it.

{% include figure.liquid path="assets/img/projects/agent-kit-guard.png" title="commit-guard output" alt="Terminal output of agent-kit guard check and scan reporting clean hooks and commits" caption="Real output from installing commit-guard in this site's repository: hooks installed, existing history scanned clean." max-width="720px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

**Limits, stated in the README:** `--no-verify` skips local hooks, hooks are not cloned with a repository, and this is a personal safety net rather than server-side enforcement. Attribution that a team requires should still be kept.

## What I Learned

The most useful question at a handoff is the same in every tool: *what is finished, what evidence supports that, and what should be re-checked first?* Writing the answer into the repository is what lets the next session start.
