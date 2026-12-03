# Board

**Updated:** 2026-12-03 by agent session (Claude Code)
**Base commit:** `5649a01`

## Now

- Current slice: 7 — 커밋·배포·공개 페이지 확인 ([PLAN.md](PLAN.md))
- Owner: agent session, 작업 브랜치 `claude/serene-feynman-4yl8gk`

## Next

1. GitHub 접근 복구 후: `git push -u origin claude/serene-feynman-4yl8gk` → `git push origin HEAD:main` (fast-forward) → Actions `Deploy site` 확인 → 공개 페이지에서 신규 문구·요약 박스·CV 확인

## Blocked / waiting

| Item | Waiting on | Since |
|------|------------|-------|
| push·배포 (A7, A8) | GitHub가 push를 403으로 거부: Claude GitHub App 미설치/미연결. 커밋 3개는 로컬에만 있음 | 2026-12-03 |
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
| R1 | low | `_config.yml`의 `external_sources`(al-folio 데모 RSS)와 `/books`, `/people`, `/repositories` 데모 페이지가 남아 있음. 빌드가 외부 RSS에 의존 | deferred: 이번 범위 밖, 사용자 확인 후 정리 |
| R2 | low | 같은 세션이 작성과 검토를 함께 수행 — 독립 리뷰 아님 | noted |

## Last verification

- Command: `JEKYLL_ENV=production bundle exec jekyll build --config _config.yml,<override: external_sources: []>` → exit 0
- Links: 내부 검사 스크립트 0건(데모 페이지 제외), Velog 16/16 200, `git ls-remote` 13/13
- Mobile: Playwright 390px·1280px, 16페이지 가로 넘침 0, purgecss 적용본
- Tests re-run for cited numbers: RideSure 126 passed / 9 subtests; agent-kit 37; sk-harness 109; ex-harness 53 (2 skipped)
