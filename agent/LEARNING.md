# Learning log

Short, durable lessons. One entry per surprise, failure or rule worth keeping.

### 2026-12-03 - CV numbers that the paper does not contain

- **What happened:** 사이트와 PDF CV에 "TensorRT로 0.2 s 단축", "EO/IR 융합으로 정확도 8% 향상"이 있었으나 논문(`assets/pdf/kim2024drone.pdf`)에는 둘 다 없고, 실험은 주간 EO·야간 IR을 각각 사용했다.
- **Why:** CV 문구가 원 자료와 대조되지 않은 채 사이트로 옮겨졌다.
- **Fix / evidence:** 사이트에서 삭제, 논문 기준으로 서술 (EO/IR 프로젝트 페이지).
- **Rule from now on:** 수치는 논문·저장소 실행 결과·최신 포트폴리오 중 하나로 확인한 것만 싣는다. 테스트 개수는 다시 실행해서 쓴다.

### 2026-12-03 - Local Jekyll build needs two overrides

- **What happened:** 로컬 빌드가 medium.com RSS 접근 실패, 이어서 `.bib` 한글 주석 때문에 `invalid byte sequence in US-ASCII`로 실패.
- **Why:** `external_sources`가 빌드 중 외부 RSS를 받음; 컨테이너 기본 로캘이 ASCII.
- **Fix / evidence:** `LANG=C.UTF-8 LC_ALL=C.UTF-8`, `--config _config.yml,override.yml`(`external_sources: []`). CI는 네트워크와 UTF-8이 있어 그대로 동작.
- **Rule from now on:** 네트워크 제한 환경에서는 위 두 설정으로 빌드한다. `_config.yml`은 바꾸지 않는다.

### 2026-12-03 - Escaped ids in a link checker

- **What happened:** 프로젝트 카테고리 앵커(`Applied AI & Software`)가 깨진 링크로 잡혔다.
- **Why:** HTML의 `id`는 `&amp;`로 이스케이프되는데 검사 스크립트가 unescape하지 않았다.
- **Rule from now on:** 링크 검사 오류는 실제 페이지에서 한 번 확인한 뒤 보고한다.

### 2026-12-03 - Do not use git stash inside a check command

- **What happened:** 확인용 명령에 불필요한 `git stash && git stash pop`이 들어가 작업 트리를 잠시 건드렸다. 복원은 정상(`stash list` 0, diff 유지)이었다.
- **Rule from now on:** 읽기 전용 확인 명령에 작업 트리를 바꾸는 git 명령을 섞지 않는다.

### 2026-12-03 - agent-kit README lists six skills, repo ships five

- **What happened:** README는 `build` 스킬을 포함한 6개를 말하지만 `skills/`에는 5개(`plan`, `review`, `verify`, `handoff`, `wrapup`)만 있다.
- **Rule from now on:** 구현 단위는 PLAN의 slice로 관리하고, agent-kit 저장소 README를 고칠지 사용자에게 알린다.

## Rules collected so far

- 수치는 1차 자료(논문, 실행 결과, 최신 포트폴리오)로 확인한 것만 싣는다.
- 근거가 없는 항목(AI 활용 등)은 추정해서 채우지 않고 비워 둔 뒤 사용자에게 묻는다.
