---
layout: page
title: GRIT Edu — Academy LMS & CMS
description: A live academy website, LMS, and CMS with role-based access for members, students, parents, instructors, and staff, run on static hosting and serverless functions.
img: assets/img/projects/gritedu-admin-dashboard.jpg
importance: 1
category: Applied AI & Software
keywords: [JavaScript, Firebase, Firestore Rules, Cloudflare]
permalink: /projects/grit-edu-lms/
period: Jun – Jul 2026 (build), operated since
team: Solo, paid client project
role: Requirements, planning, development, deployment, and operation
stack: [JavaScript, Firebase Auth, Firestore & Security Rules, Cloud Functions, Cloudflare Pages, Cloudflare R2, PWA]
ai_use: >-
  ChatGPT, Cursor, and Codex for organizing requirements, implementation help, code review,
  debugging, and test planning. I checked changes against the requirements, tested them on the
  service, and made every release decision.
highlights:
  - "**242** students and **22** instructors registered; **13** published online courses and **69** offline classes (as of Nov 26, 2026)"
  - "Target operating cost of **₩0/month** on static hosting and serverless functions"
  - "Shared-Wi-Fi sign-up block fixed without removing abuse protection"
links:
  - name: Live site
    url: https://gritedu.kr
  - name: Code snapshot (GitHub)
    url: https://github.com/ksh0330/gritedu-lms
  - name: Development & operations (Velog, KR)
    url: https://velog.io/@ksh0330/grit-edu-development-operations
  - name: Course-completion records (Velog, KR)
    url: https://velog.io/@ksh0330/grit-edu-course-completion
---

## Overview

An academy asked for more than a brochure site: online courses, offline-class management, accounts for students and parents, instructor tools, and an admin console. I built the public site and the management system as one service and have kept operating and improving it since launch.

Three goals shaped the build:

1. **Minimal running cost** — static hosting and serverless functions, no always-on server
2. **Promotion and real operations in one site** — public pages plus enrollment and class management
3. **Keep existing channels** — the blog, social media, and KakaoTalk consultations stay where they already work

{% include figure.liquid loading="eager" path="assets/img/projects/gritedu-admin-dashboard.jpg" title="GRIT Edu administrator dashboard" alt="Administrator dashboard showing 242 students, 22 instructors, 13 published online courses, 69 offline classes; the enrollment and assignment counts are masked" caption="Staff dashboard. Status counts load only when refreshed, to save database reads (Nov 2026; some counts masked)." max-width="860px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Requirements: Director vs. Staff

The director wanted a site with no extra running cost that promoted the academy and was usable on day one. Staff wanted *less* work, were wary of a new system, and asked for a board, photo albums, and inquiries.

Instead of building everything or refusing, I **demoed a test page** that walked through each user's flow, **explained the extra budget and running cost** of each requested feature, and **agreed on scope** together:

| Built into the site | Linked to existing channels | Automated |
| --- | --- | --- |
| Accounts and enrollment | Board, photos → blog and social media | Verification email sending and checking |
| Class assignment and public timetable | Inquiries → KakaoTalk and phone | Parent–child account linking |
| Promo pages and popups, edited by clicking | | Daily cleanup of expired records |
| *Staff maintain it without a developer* | *No extra admin screens or cost* | *Cloud Functions; no staff action needed* |

## Role-Based Access and Per-User Screens

{% include figure.liquid path="assets/img/projects/gritedu-schedule.png" title="Public timetable" alt="Public timetable page with tabs for middle school and each high-school grade" caption="Public timetable: no login, classes by school and grade." max-width="820px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

| Role | Sees |
| --- | --- |
| Member | Enrolled online courses, profile |
| Student | Online courses, offline classes and schedule |
| Parent | Linked children and their classes |
| Instructor | Own courses and classes |
| Staff | Accounts, courses, classes, site content |

- **Role (RBAC).** Each role has its own account collection (`admins`, `students`, `members`, `instructorAccounts`); the role document decides the base scope.
- **Server-side enforcement.** Firestore Security Rules decide access. Hiding a menu in the UI is not treated as protection.
- **Per-resource authorization.** The same role can still be refused depending on its relation to the document: an instructor reaches only their own classes and students, a parent only the classes of an *actively linked* child, and only approved enrollees read a course's video URL.

{% include figure.liquid path="assets/img/projects/gritedu-admin-menu.jpg" title="Administrator menu" alt="Administrator menu grouped into account management, course and class management, and site management" caption="Admin menu: accounts, courses and classes, site content, popups, image cleanup, and scheduled record cleanup." max-width="820px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

**Architecture.** Cloudflare Pages serves the pages; Firebase Auth handles login; Firestore and its Rules hold data and permissions; Cloud Functions run verification, account linking, and cleanup; Cloudflare R2 stores public images that staff replace from the CMS, so changing a popup image no longer means a redeploy. The site started on GitHub Pages and moved through Firebase Hosting to this setup.

## Troubleshooting: Shared Wi-Fi Blocked Sign-ups

After launch, the academy reported that students could not sign up: several were blocked by the rate limit on their **first** attempt.

- **Cause.** Verification requests were counted per public IP. Behind the academy router (NAT), every device shares one IP, so different students were added up as one requester.
- **Fix.** Count per **email** (5 per hour) and per **network** as a secondary limit (30 per hour). A code is sent only if *both* are under the limit; if no usable IP is available, the email limit alone applies. A single combined key was rejected because changing either part would bypass it.
- **Design.** The decision is a pure function separated from the database; reading and recording attempts happen in one transaction. Boundary-condition unit tests guard against regressions.
- **Result.** Sign-up through verification was re-checked on the same shared network, and abuse protection for email sending stays in place.

## Keeping Database Reads Down

Firestore bills by documents read. Many values had started as dynamic data so staff could edit them, which made every public page view read them. I separated rarely changing content from operational data, removed real-time listeners, narrowed admin queries, and made dashboard counts load only on request.

{% include figure.liquid path="assets/img/projects/gritedu-offline-classes.jpg" title="Offline class management" alt="Offline class management table with search filters and per-class actions; class names, schools, instructors and counts are masked" caption="Offline class management. Archiving hides a class but keeps its records; permanent deletion removes linked records." max-width="820px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Course Progress That Survives Edits

A student who finished both videos of a course kept seeing 100% after staff added a third. Worse, videos were identified by position, so deleting one and adding another could attach an old completion to the new video.

- Each video now keeps a **stable completion ID**. Existing videos get an ID derived from their old position the first time the course is edited, so earlier records stay valid without a bulk migration; new videos get a fresh unique ID.
- Progress is recomputed as the intersection of the **current** video list and the completed IDs. A rounded 100% with one video left is shown as 99%.
- Marking a video complete merges into the latest record inside a Firestore transaction, so two open tabs cannot overwrite each other.

## Other Operating Work

- Draft / published / archived states for courses and approval-based enrollment, with matching Security Rules
- Installable PWA, checked through install and removal in Chrome
- API key use restricted to allowed domains
- An operations guide so staff can update content without code

{% include figure.liquid path="assets/img/projects/gritedu-site-cms.jpg" title="Site management CMS" alt="Site management screen with tabs for academy information, instructors, D-Day, and footer" caption="Site CMS: staff edit the introduction, instructors, D-Day, and footer themselves." max-width="820px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## What I Learned

A live service is judged on running cost and on what staff can maintain without me, not only on features. Making every value dynamic was not free. AI tools sped up implementation and review, but the requirements check and the final test on the real service stayed with me.
