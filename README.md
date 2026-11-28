# JULIET'S LAB

이주리애(이화여자대학교 통역번역대학원)의 개인 연구·개발 홈페이지입니다.
주소: https://juliets-lab.github.io

이화여자대학교 공식 사이트가 아닙니다.

## 내용을 고치는 방법
글과 목록은 모두 `content` 폴더의 두 파일에서 고칩니다. 화면 디자인 파일(`assets`)은 건드리지 않아도 됩니다.

| 고치고 싶은 것 | 파일 | 찾을 곳 |
|---|---|---|
| 업데이트 소식 | `content/site.js` | `news:` |
| 연구 연혁 | `content/site.js` | `timeline:` |
| 논문 | `content/site.js` | `publications:` |
| 특허·소프트웨어 | `content/site.js` | `patents:`, `software:` |
| AI 도구 목록 | `content/site.js` | `tools:` |
| 강연 | `content/site.js` | `lectures:` |
| 공개 연락처 | `content/site.js` | `contact:`의 `email` |
| 블로그 글 | `content/notes.js` | 맨 위에 새 글 추가 |
| 소개·TalkTrack 설명 | `about.html`, `talktrack.html` | 본문 문장 |

GitHub 웹에서 파일을 연 뒤 연필(Edit) 버튼으로 고치고 **Commit changes**를 누르면 1–2분 뒤 사이트에 반영됩니다.

### 항목 추가 요령
- 비슷한 항목 하나를 통째로 복사해 바로 아래에 붙이고 내용만 바꿉니다.
- `{ ... },`의 중괄호와 끝의 쉼표를 지우지 않도록 주의합니다.
- 글 안에 작은따옴표(')를 쓸 때는 앞에 `\`를 붙입니다. 예: `JULIET\'S LAB`
- 서지 확인이 끝나지 않은 논문은 `check: true`를 붙이면 ‘서지 정보 보완 중’으로 표시됩니다.

## 원칙
- 확인되지 않은 실적·등록 사실은 넣지 않습니다.
- API 키, 학생 데이터, 음성 파일, 전사문은 이 저장소에 올리지 않습니다.
- TalkTrack 공동연구 성과와 생성형 AI로 새로 만든 도구를 구분해 표시합니다.

## 이용 조건
© 2026 이주리애. 사이트의 글과 도구는 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.ko) 조건으로 공개합니다. 관련 특허권 등 다른 권리에는 적용되지 않습니다.
