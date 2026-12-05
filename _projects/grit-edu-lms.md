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
  - "Static hosting and usage-based services kept fixed infrastructure costs low"
  - "Migrated live instructor records and restored sign-up on shared Wi-Fi"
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

The academy had no website of its own. Staff and teaching assistants answered repeat calls about classes and schedules, sent lesson links individually, and looked up student information for instructors. I built one service for the public website, online courses, offline classes, and day-to-day administration. Since launch I have kept taking staff feedback and updating the service.

{% include figure.liquid loading="eager" path="assets/img/projects/gritedu-admin-dashboard.jpg" title="GRIT Edu administrator dashboard" alt="Administrator dashboard showing 242 students, 22 instructors, 13 published online courses, 69 offline classes; the enrollment and assignment counts are masked" caption="Staff dashboard. Status counts load only when refreshed, to save database reads (Nov 2026; some counts masked)." max-width="860px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

## Requirements and Scope

The owner wanted search visibility, low ongoing costs, and room to expand online courses later. The director wanted a service the academy could use immediately that addressed gaps in its existing tools. Staff and teaching assistants needed fewer repeat inquiries and a simpler way to manage accounts, enrollment, classes, and schedules. Instructors needed direct access to information for the classes they taught.

I walked through each role's workflow on a test site. We compared the benefit, development effort, running cost, and existing options before agreeing on scope.

| Built into the site | Kept on existing channels | Automated |
| --- | --- | --- |
| Search-friendly public pages, timetable, and staff-editable CMS | Announcements and photos on the blog and social channels | Verification emails |
| Accounts, online courses, offline classes, and instructor access to assigned classes | Inquiries via KakaoTalk and phone | Parent–child account linking and daily cleanup of expired records |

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
- **Server-side enforcement.** Firestore Security Rules check access on each request.
- **Per-resource authorization.** The same role can still be refused depending on its relation to the document: an instructor reaches only their own classes and students, a parent only the classes of an *actively linked* child, and only approved enrollees read a course's video URL.

{% include figure.liquid path="assets/img/projects/gritedu-admin-menu.jpg" title="Administrator menu" alt="Administrator menu grouped into account management, course and class management, and site management" caption="Admin menu: accounts, courses and classes, site content, popups, image cleanup, and scheduled record cleanup." max-width="820px" class="img-fluid rounded z-depth-1 d-block mx-auto" %}

**Architecture.** Cloudflare Pages serves the pages; Firebase Auth handles login; Firestore and its Rules hold data and permissions; Cloud Functions run verification, account linking, and cleanup; Cloudflare R2 stores public images that staff replace from the CMS, so changing a popup image no longer means a redeploy. The site started on GitHub Pages and moved through Firebase Hosting to this setup.

## Moving Live Instructor Data

Public instructor profiles originally mixed display information with account and contact metadata. I split the records into public profiles, staff-only internal details, and sign-in records restricted to the account owner and staff. Firestore Rules enforce those boundaries. The workflows support creating either the public profile or the sign-in account first, then linking the two.

I inspected the existing fields and course and account links before migrating production data. I used a verifier to check the migrated records and Rules tests to cover access and existing workflows, including course assignments. After the transfer and checks, I removed the one-time migration script.

## Shared Wi-Fi Sign-up Failure

After launch, the academy reported that students could not sign up: several were blocked by the rate limit on their **first** attempt.

- **Cause.** Verification requests were counted per public IP. Behind the academy router (NAT), every device shares one IP, so different students were added up as one requester.
- **Fix.** Count per **email** (5 per hour) and per **network** as a secondary limit (30 per hour). A code is sent only if *both* are under the limit; if no usable IP is available, the email limit alone applies. A single combined key was rejected because changing either part would bypass it.
- **Design.** The decision is a pure function separated from the database; reading and recording attempts happen in one transaction. Boundary-condition unit tests guard against regressions.
- **Result.** Sign-up through verification was re-checked on the same shared network, and abuse protection for email sending stays in place.

## Keeping Database Reads Down

Firestore bills by documents read. Many values had started as dynamic data so staff could edit them, which made every public page view read them. I grouped rarely changed menus and catalog settings, replaced live subscriptions on admin lists with one-time queries, and deferred dashboard counts and class rosters until staff needed them.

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
