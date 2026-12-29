# AI 가이드맵

[기관별 AI 가이드 비교](https://kijung4290.github.io/ai-guide-compare/) · [원문 자료실](https://kijung4290.github.io/ai-guide-compare/#view=library) · [WHO 비교표](https://kijung4290.github.io/ai-guide-compare/#view=map&org=who)

2026년 12월 29일 기준으로 발행기관 19곳의 공개 자료 22종에서 11개 주제의 근거 164건을 정리했습니다. 공동 발행처는 한 묶음으로 셉니다.

- 비교표의 숫자는 해당 주제에서 인용한 문서 수입니다. 빈칸은 근거를 싣지 않은 범위이며 기관의 허용·금지 여부를 뜻하지 않습니다.
- 기관별 항목을 누르면 발행처와 근거 위치를 확인할 수 있습니다. PDF는 표지를 첫 쪽으로 세고, 범위로 표시한 링크는 첫 쪽에서 열립니다. 일부 모바일 뷰어는 쪽 이동을 지원하지 않습니다.
- 검색어는 브라우저 안에서만 처리합니다. 링크로 화면과 주제, 선택한 기관, 자료실 필터를 공유할 수 있습니다.
- 공통 원칙과 차이는 편집한 요약입니다. 분류는 법적 효력이나 기관별 우열을 평가하지 않습니다. 실제 적용 전 해당 기관의 최신 원문을 확인하세요.

## 자료 범위

발행처의 게시물과 파일을 기준으로 대조했습니다. 22종 중 17종은 지침·안내서 전문이 담긴 PDF, 2종은 한국보건복지인재원과 법원행정처의 발간 보도자료 PDF, 3종은 웹·그림 자료입니다. 방송미디어통신위원회는 보도자료 붙임에 윤리원칙 전문이 있어 17종에 포함했습니다. 보도자료만 확인한 두 건은 교재·가이드북 전문의 내용을 추정하지 않았습니다. 이 비교는 각 자료의 관련 항목을 선별한 것으로, 모든 문장을 망라하지 않습니다.

- [직접 다운로드](https://kijung4290.github.io/ai-guide-compare/#view=library&format=stored)에서 8종의 파일 9개를 제공합니다. WHO의 영문 원본과 한국어 번역본은 한 종으로 집계합니다.
- [발행처 PDF](https://kijung4290.github.io/ai-guide-compare/#view=library&format=publisher) 11종 중 10종은 발행처 파일로 연결합니다. 고려대와 영국사회복지사협회는 PDF를 연 뒤 브라우저에서 저장합니다. 서울대는 자료실 게시물에서 국문 PDF를 선택합니다.
- [웹·그림 자료](https://kijung4290.github.io/ai-guide-compare/#view=library&format=web)는 해당 판의 원문 페이지로 연결합니다. 이전 판의 PDF로 대체하거나 웹 화면을 PDF로 변환하지 않았습니다.

## PDF 출처와 이용 조건

발행처가 제공한 파일을 수정 없이 보관합니다. 발행처별 이용 조건을 따르며 각 원문 링크와 SHA-256 확인값은 자료실에서 확인할 수 있습니다. 이 프로젝트는 비영리 비교 자료이며 발행기관의 승인이나 후원을 의미하지 않습니다.

- 서울특별시 「서울시 데이터·AI 실무 길라잡이」, 교육부·과학기술정보통신부 「학교에서의 안전한 생성형 AI 활용 가이드(교사용)」, 방송미디어통신위원회 「방송 분야 인공지능(AI) 활용 윤리원칙」은 [공공누리 제1유형](https://www.kogl.or.kr/info/licenseType1.do)을 따릅니다.
- 문화체육관광부·한국저작권위원회 「생성형 인공지능 결과물에 의한 저작권 분쟁 예방 안내서」와 경기도교육청 「생성형 인공지능 활용교육 가이드라인(교사용)」은 [공공누리 제4유형](https://www.kogl.or.kr/info/licenseType4.do)을 따릅니다.
- 법원행정처 「법관을 위한 AI 가이드북」 발간 보도자료는 [법원 저작권보호정책](https://sc.scourt.go.kr/portal/popup/jeojak_pop.html)을 참고하세요.
- [Ethics and governance of artificial intelligence for health. Guidance on large multi-modal models](https://www.who.int/publications/i/item/9789240084759). Geneva, World Health Organization, 2024. [CC BY-NC-SA 3.0 IGO](https://creativecommons.org/licenses/by-nc-sa/3.0/igo/). [국가생명윤리정책원 한국어 번역본](https://nibp.kr/board/post?bbsOid=30&bbsPstOid=10273911&menuCd=BOARD30)은 [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)을 따릅니다. 해석에 차이가 있을 때는 WHO 영문판을 확인하세요.
- AI Playbook for the UK Government. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

## 실행과 검증

별도 빌드 없이 `index.html`을 엽니다. GitHub Pages에서 main 브랜치의 루트를 게시합니다. `data.js`와 `institutions.js`에 기관·자료·비교 주제, `evidence.js`에 추가 근거와 번역본 쪽수, `sources.js`에 발행처 PDF 정보를 관리합니다. 한 주제에서 문서당 한 행을 사용합니다.

저장소에서 `node verify.mjs`를 실행하면 문서 누락과 중복, 인용 쪽수 범위, 비교 대상, 보관 PDF의 크기와 해시를 검사합니다. 발행처 사이트의 변경 여부와 인용 내용의 정확성은 따로 대조해야 합니다.

## 디자인

[박주임 Clay Kit](https://github.com/kijung4290/parkjuimdesign)의 캐릭터와 아이콘, 스타일, 알림 기능을 사용했습니다. CLAY-LICENSE.txt는 Clay Kit, LICENSE.txt는 Pretendard, LUCIDE-LICENSE.txt는 Lucide 아이콘의 이용 조건입니다.
