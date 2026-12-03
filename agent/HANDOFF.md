# Handoff — 2026-12-03

**Goal:** 포트폴리오 사이트 콘텐츠 최신화 ([PLAN.md](PLAN.md)). **Base:** `5649a01` (= origin/main).
**Branch:** `claude/serene-feynman-4yl8gk` — 로컬 커밋 `4cef76e`, `bbe477f`, `f749111`과 이 문서 커밋. **아직 push되지 않음.**

## Done, with evidence

- 슬라이스 1–6 완료. 검증 결과는 [BOARD.md](BOARD.md) "Last verification" 참고.
- `python -m agentkit guard scan origin/main..HEAD` → clean.

## Not done

- push·배포·공개 페이지 확인 (A7, A8): GitHub가 push를 403으로 거부했다 (Claude GitHub App이 이 저장소에 설치·연결되지 않음).
- 외부 링크 4개(gritedu.kr, YouTube 2, LinkedIn) 미검증: 세션 네트워크 정책 밖.

## Next action

GitHub 연결을 고친 뒤, 이 브랜치에서:

```bash
git push -u origin claude/serene-feynman-4yl8gk
git push origin HEAD:main
```

그다음 GitHub Actions의 `Deploy site` 성공을 확인하고, https://ksh0330.github.io/cv/ 와 /projects/grit-edu-lms/ 에서 HTML CV와 요약 박스가 보이는지 확인한다.

## Local build in a restricted network

```bash
printf 'external_sources: []\n' > /tmp/override.yml
LANG=C.UTF-8 LC_ALL=C.UTF-8 JEKYLL_ENV=production bundle exec jekyll build --config _config.yml,/tmp/override.yml
```

## Open questions for the user

[BOARD.md](BOARD.md)의 D5, Q1–Q4.
