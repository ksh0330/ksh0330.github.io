# Plan — 포트폴리오 웹사이트 콘텐츠 최신화 (2026-12-03)

## Goal

채용 담당자와 연구자가 PDF 포트폴리오(12쪽)보다 더 다양한 경험과 상세한 기술 근거를 웹사이트에서 확인할 수 있게, 학력·수상·장학·연구·리더십·해외 연수·프로젝트 내용을 최신 자료 기준으로 갱신한다.

## Scope

- In: About, CV(HTML화), Projects(기존 7개 갱신 + 신규 4개), News, README, 프로젝트 요약 박스(기간·역할·팀·기술·AI 활용·성과·링크), 모바일 표시 개선, agent-kit 적용
- Out: 디자인 테마 교체, PDF CV 재생성(원본 LaTeX 없음), 포트폴리오 PDF 공개 업로드(사용자 결정 필요), 블로그 글 이전

## Sources (우선순위 순)

1. 최신 포트폴리오 PDF (2026-11-26 기준 수치, 사용자 첨부)
2. 논문 원문 `assets/pdf/kim2024drone.pdf`, `assets/pdf/kim2025risk.pdf`
3. GitHub 저장소 README·코드·테스트 (git clone으로 확인)
4. Velog 글 15편 (RSS, 2026-11-17 ~ 11-25)
5. 기존 CV PDF (`assets/pdf/Seunghyun_Kim_CV.pdf`, 2026-08-21 생성) — 1~4와 충돌하면 사용하지 않음

## Facts, assumptions, open questions

| Kind | Statement | Source / how to confirm |
|------|-----------|-------------------------|
| Fact | ETRI 논문은 24패치(세로 640×100 중첩), IR 640×128 선형 보간 패딩, 배치 최소화, 취득→표시 0.6 s를 기술한다 | `kim2024drone.pdf` 본문 |
| Fact | ETRI 논문에 "TensorRT로 0.2 s 단축", "EO/IR 융합으로 정확도 8% 향상"은 없다. 주간 EO·야간 IR을 각각 사용하며 융합 실험이 없다 | 같은 논문, 포트폴리오 p.8 |
| Fact | RideSure 테스트: 126 passed, 9 subtests (사이트 기존 표기 121) | `python -m pytest -q` 실행 (2026-12-03) |
| Fact | agent-kit 37 tests OK, sk-harness 109 OK, ex-harness 53 OK(2 skipped) | `unittest discover` 실행 |
| Fact | GRIT Edu 가입 제한: 이메일 5회/시간, 네트워크(IP) 30회/시간 보조, IP 확인 불가 시 이메일만 | `functions/signup-rate-limit-policy.js` |
| Fact | YouTube STT 테스트 64 Python + 11 Node (정적 계수, README와 일치) | grep |
| Fact | 실도로 속도 검증: 구간 4종 × 목표 속도 3종 = 12조건, 최대 절대 오차 5.66 km/h | 포트폴리오 p.10, Velog |
| Assumption | CV의 "Academic Excellence Award (Top 4/285), 충남대" = 포트폴리오의 "DSC 공유대학 최우수상(개인)" (DSC 주관 대학이 충남대) | 사용자 확인 필요 |
| Question | 학부연구 기간: 포트폴리오 2024.02–2025.02 vs 기존 CV Jun 2023–Feb 2025 | 포트폴리오(최신)를 사용, 사용자 확인 필요 |
| Question | TeleGuideRAG 테스트 수(사이트 기존 "10") — 의존성(torch) 때문에 실행 안 함 | 수치를 빼고 테스트 방식만 기술 |

## Acceptance criteria

| ID | Criterion | How it is verified | Status |
|----|-----------|--------------------|--------|
| A1 | 사이트가 오류 없이 빌드된다 | `bundle exec jekyll build` exit 0 | met locally (외부 RSS 비활성 override, UTF-8); CI 확인 대기 |
| A2 | CV 페이지가 PDF iframe이 아니라 HTML로 학력·경력·연구·수상·장학·리더십·해외 연수·기술을 보여준다 | `_site/cv/index.html` 섹션 grep + 스크린샷 | met: 9개 섹션, iframe 0 |
| A3 | 모든 프로젝트 페이지 상단에 기간·역할·팀·기술·AI 활용·주요 수치·링크 요약이 있다 | 빌드 결과에서 `.project-summary` 개수 = 프로젝트 수 | met: 11/11 (AI 활용은 근거 있는 7개만, D4) |
| A4 | 근거 없는 수치(8%, 0.2 s, 121 tests 등)가 사이트에서 제거된다 | `grep -r` on `_site` | met: 0건 |
| A5 | 내부·외부 링크가 깨지지 않는다 | 내부: 빌드 결과 href 검사 스크립트, 외부: HTTP 상태 확인 | partial: 내부 0건(기존 데모 페이지 /books, /people 2건 제외), Velog 16/16 200, GitHub 저장소 13/13 존재; gritedu.kr·YouTube 2·LinkedIn은 네트워크 정책으로 미검증 |
| A6 | 모바일(390px)에서 가로 스크롤 없이 읽힌다 | Playwright, `scrollWidth <= innerWidth`, 스크린샷 | met: 16페이지 × 390/1280px, purgecss 적용본 |
| A7 | 커밋이 commit-guard를 통과하고 main에 배포된다 | `guard scan`, GitHub Actions 결과 | met: 5 commits clean, main fast-forward `5649a01..683cd17`, Deploy site run 47094992061 success, Pages run 47095712292 success |
| A8 | 공개 페이지(ksh0330.github.io)에 변경이 반영된다 | 배포 후 curl/Playwright로 신규 문구 확인 | met: 16 pages × 390/1280px, 32/32 (200, 신규 문구, 삭제 수치 없음, 넘침·깨진 이미지 0) |

## Slices

| # | Slice | Criteria | Status |
|---|-------|----------|--------|
| 1 | agent-kit 설치, 계획 문서 | A7 | done |
| 2 | 프로젝트 요약 박스(레이아웃) + 카드에 기간 표시 | A3, A6 | done |
| 3 | 기존 프로젝트 내용 갱신·수치 정정, 학부연구 페이지 분리 | A3, A4 | done |
| 4 | 신규 프로젝트(agent 도구, AX인재전쟁, RFID) | A3 | done |
| 5 | CV HTML화, About, News, README | A2 | done |
| 6 | 빌드·링크·모바일 검증 | A1, A5, A6 | done (A5 partial) |
| 7 | 커밋·배포·공개 페이지 확인 | A7, A8 | done |

## Decisions

| ID | Decision | Alternatives considered | Why | Decided by |
|----|----------|-------------------------|-----|------------|
| D1 | 커밋 작성자는 기존 기록과 같은 Seunghyun Kim, 도구 트레일러 없음 | 도구 계정·co-author 트레일러 | 사용자가 agent-kit 적용을 지시했고 commit-guard 기본 규칙이 이를 금지 | user (agent-kit 적용 지시) |
| D2 | 학부연구와 VITAS 시제품을 별도 페이지로 분리 | 한 페이지 유지 | 포트폴리오가 둘을 분리하고, 연구(MLP)와 시연(규칙 기반) 판정 방식이 다름 | delegated |
| D3 | 출처가 서로 다르면 최신 포트폴리오·논문·저장소 순으로 따르고, 확인 안 되는 수치는 삭제 | 기존 CV 수치 유지 | 사용자가 정량적 성과의 정확성 확인을 요청 | delegated |
| D4 | AI 활용 범위는 근거 문서가 있는 프로젝트에만 표기 | 모든 프로젝트에 추정 기재 | 추정 기재는 부정확할 위험 | delegated |
| D5 | 포트폴리오 PDF는 사이트에 올리지 않음 | 다운로드 제공 | 공개 배포는 사용자 결정 | pending (user) |
| D7 | Verified 표시를 위해 작성자를 바꾸거나 commit-guard를 완화하지 않음 | Claude 계정으로 재작성 | 사용자 지시 (2026-12-03) | user |
| D6 | 배포는 작업 브랜치 push 후 main fast-forward | PR | 사용자가 커밋·배포까지 지시 | user |

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| PDF CV가 HTML CV와 다른 수치를 담음 | 방문자 혼란 | CV 페이지에 PDF 기준일 표기, 사용자에게 갱신 필요 항목 보고 |
| purgecss가 새 CSS 클래스를 제거 | 배포본 스타일 누락 | 배포 후 공개 페이지에서 요약 박스 스타일 확인 |
| 이미지 용량 증가 | 모바일 로딩 | JPEG로 변환, 1600px 이하 |
