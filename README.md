# NOVABOSSA

박형준(Marco Park)의 디지털 명함이자 개인 허브입니다.
507미술관 실장으로서 만들고 있는 것들, 기록과 링크를 한 페이지에 모았습니다.

- 주소: https://novabossa.co.kr

## 구성

- `index.html` — 페이지 전체가 들어 있는 단일 파일입니다. 스타일과 동작도 이 파일 안에 있습니다. (외부 의존: Pretendard 웹폰트 CDN 하나)
- `scent.html` — 「Essenza di Marco · 향 노트」 페이지. 스타일은 `index.html`과 같은 팔레트·폰트 토큰을 씁니다.
- `photo.html` — 「Photo · 사진가 서가」 페이지. 좋아하는 사진가 다섯 명의 소개와 공식 아카이브 링크를 담았습니다(작품 이미지 없음).
- `assets/` — `scent.html`에 쓰는 최적화 이미지(병 사진, 레시피 그림, 4711 사진).
- `.nojekyll` — GitHub Pages에서 Jekyll 처리를 건너뛰게 하는 빈 파일입니다.
- `CNAME` — GitHub Pages 커스텀 도메인(`novabossa.co.kr`) 한 줄이 든 파일입니다.

## 수정 방법

`index.html`을 고쳐 커밋하고 `main` 브랜치에 푸시하면 GitHub Pages에 반영됩니다.
