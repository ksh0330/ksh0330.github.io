# Board

**Updated:** 2026-12-03 by agent session (Claude Code)
**Base commit:** `5649a01`

## Now

- Current slice: none — 슬라이스 1–7 완료 ([PLAN.md](PLAN.md))
- Owner: agent session, 작업 브랜치 `claude/serene-feynman-4yl8gk`

## Next

1. 사용자 답변(D5, Q1–Q4)을 받으면 해당 페이지와 PDF CV를 고친다.

## Blocked / waiting

| Item | Waiting on | Since |
|------|------------|-------|
| gritedu.kr, YouTube 2건, LinkedIn 링크 확인 | 이 세션 네트워크 정책 밖 (사용자 브라우저 확인 필요) | 2026-12-03 |

## Decisions needed from the user

| ID | Question | Options | Recommendation | Answer |
|----|----------|---------|----------------|--------|
| D5 | 포트폴리오 PDF를 사이트에서 내려받게 할까? | 올림 / 올리지 않음 | 올림 (CV 페이지 상단 링크) — 단, 공개 배포는 본인 결정 | pending |
| Q1 | CV의 "Academic Excellence Award (Top 4/285), 충남대"와 포트폴리오의 "DSC 공유대학 최우수상(개인)"이 같은 상인가? | 같음 / 다름 | 같다고 보고 하나로 합쳐 "top 4 of 285" 표기 | pending |
| Q2 | 학부연구 기간: 2024.02–2025.02 (포트폴리오) vs Jun 2023–Feb 2025 (기존 CV) | — | 포트폴리오 기준 사용 | pending |
| Q3 | 기존 PDF CV에 남은 "TensorRT 0.2 s 단축", "EO/IR 융합 8% 향상", "98% mAP", "$150K testbed", "accuracy +35%"를 유지할 근거가 있나? | 근거 제공 / PDF 수정 | PDF 갱신 시 삭제 또는 근거 명시 | pending |
| Q4 | ETRI·학부연구·VITAS·RFID의 개발 중 AI 도구 사용 여부 | — | 근거가 없어 표기하지 않음 | pending |

## Open review findings

| ID | Severity | Summary | Status |
|----|----------|---------|--------|
| R5 | info | `Update TOCs` 워크플로가 외부 스크립트의 비인증 GitHub API 호출로 rate limit 실패 가능 | deferred: 배포와 무관, 사용자 판단 |
| R1 | low | `_config.yml`의 `external_sources`(al-folio 데모 RSS)와 `/books`, `/people`, `/repositories` 데모 페이지가 남아 있음. 빌드가 외부 RSS에 의존 | deferred: 이번 범위 밖, 사용자 확인 후 정리 |
| R2 | low | 같은 세션이 작성과 검토를 함께 수행 — 독립 리뷰 아님 | noted |
| R3 | low | `.post article table` 규칙이 테마의 뉴스 표(`table.table`)까지 `display:block`으로 바꿈 (현재 내용에서는 시각 차이 없음) | fixed: `table:not(.table)`로 한정, 뉴스 표 `display:table` 확인 |
| R4 | low | `agent/HANDOFF.md`가 push 이후에도 "push되지 않음"으로 기록 | fixed |

## Last verification

- Deploy (2026-12-03): main `683cd17`, `Deploy site` run 47094992061 success (build, purgecss, deploy), `pages build and deployment` run 47095712292 success
- Live https://ksh0330.github.io: Playwright 16 pages × 390/1280px → 32/32 pass (HTTP 200, new text present, removed figures absent, no overflow, no broken images). jQuery CDN load failure seen only because this sandbox cannot reach cdn.jsdelivr.net (curl 000); no script changes in this diff
- `Update TOCs` run 47094992052 failed: GitHub API hourly rate limit in the third-party gh-md-toc script, triggered by README.md; not part of deployment, README has no TOC markers

- Command: `JEKYLL_ENV=production bundle exec jekyll build --config _config.yml,<override: external_sources: []>` → exit 0
- Links: 내부 검사 스크립트 0건(데모 페이지 제외), Velog 16/16 200, `git ls-remote` 13/13
- Mobile: Playwright 390px·1280px, 16페이지 가로 넘침 0, purgecss 적용본
- Tests re-run for cited numbers: RideSure 126 passed / 9 subtests; agent-kit 37; sk-harness 109; ex-harness 53 (2 skipped)
