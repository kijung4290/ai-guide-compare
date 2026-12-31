# AI 가이드맵

[기관별 AI 가이드 비교](https://kijung4290.github.io/ai-guide-compare/) · [기관별 특징](https://kijung4290.github.io/ai-guide-compare/#view=distinct&focus=scrc) · [자료실](https://kijung4290.github.io/ai-guide-compare/#view=library) · [AI 스킬](https://kijung4290.github.io/ai-guide-compare/#view=skill) · [WHO 비교표](https://kijung4290.github.io/ai-guide-compare/#view=map&org=who)

2026년 12월 31일 기준으로 발행기관 25곳의 공개 자료 29종에서 11개 주제의 근거 216건을 정리했습니다. 공동 발행처는 한 묶음으로 셉니다.

[복지·돌봄 비교표](https://kijung4290.github.io/ai-guide-compare/#view=map&org=scrc,sasw,seongsu,nurim,cj,kohi,mohw,basw,who,civil) · [양식·예시 19건](https://kijung4290.github.io/ai-guide-compare/#view=forms) · [서울장애인종합복지관 양식·예시](https://kijung4290.github.io/ai-guide-compare/#view=forms&org=scrc)

- 비교표의 숫자는 해당 주제에서 인용한 문서 수입니다. 빈칸은 근거를 싣지 않은 범위이며 기관의 허용·금지 여부를 뜻하지 않습니다.
- 기관별 항목을 누르면 발행처와 근거 위치를 확인할 수 있습니다. PDF는 표지를 첫 쪽으로 세고, 범위로 표시한 링크는 첫 쪽에서 열립니다. 일부 모바일 뷰어는 쪽 이동을 지원하지 않습니다.
- 검색어는 브라우저 안에서만 처리합니다. 링크로 화면과 주제, 선택한 기관, 자료실 필터를 공유할 수 있습니다.
- 공통 원칙과 차이는 편집한 요약입니다. 분류는 법적 효력이나 기관별 우열을 평가하지 않습니다. 실제 적용 전 해당 기관의 최신 원문을 확인하세요.

## 기관별 특징과 자료실

‘기관별 특징’은 공개된 근거에서 적용 대상, 시점, 절차 등의 차이가 뚜렷한 38쌍을 골라 같은 질문에 대한 답을 나란히 보여 줍니다. 각 조항을 누르면 원문 위치와 발행처를 확인할 수 있습니다. 한 기관의 고유한 규정이라고 단정하지 않습니다.

[서울장애인종합복지관과 서울특별시사회복지사협회 초안 비교](https://kijung4290.github.io/ai-guide-compare/#view=distinct&focus=scrc&peer=sasw)처럼 상대 기관을 직접 지정하면 양쪽 근거가 있는 모든 공통 주제를 볼 수 있습니다. 비교표에서 기관명을 눌러서도 이동할 수 있습니다. 대표 비교는 `differences.js`에서 주제와 문서 번호로 원문 근거를 연결합니다.

자료실은 ‘원문 자료’와 ‘양식·예시’를 한곳에 모았습니다. 두 목록 사이를 이동해도 선택한 기관은 유지됩니다. 기존 `#view=library`와 `#view=forms` 링크도 그대로 열립니다.

## 우리 기관 AI 가이드 스킬

[AI 스킬](https://kijung4290.github.io/ai-guide-compare/#view=skill)은 이 사이트에서 비교한 근거를 담아, 쓰고 있는 AI에서 우리 기관의 규정을 만들고 업무를 점검하도록 돕는 파일 묶음입니다. 규정·조항·양식 초안 쓰기, 업무에 AI를 써도 되는지 점검하기, AI로 만든 결과물 검토하기의 세 가지 일을 합니다. 초안은 참고 자료이며 기관의 검토와 승인이 필요합니다.

| 쓰는 AI | 설치 방법 | 조건 |
|---|---|---|
| [Claude](https://kijung4290.github.io/ai-guide-compare/#view=skill&ai=claude) | 플러그인 화면에 ZIP 올리기 | 코드 실행 및 파일 생성 켜기 |
| [ChatGPT](https://kijung4290.github.io/ai-guide-compare/#view=skill&ai=chatgpt) | 플러그인의 스킬 탭에 ZIP 올리기 | Business·Enterprise·Healthcare·Edu |
| [Gemini](https://kijung4290.github.io/ai-guide-compare/#view=skill&ai=gemini) | 압축을 푼 폴더 올리기 | 만 18세 이상 개인 Google 계정 |
| [클로드 코드](https://kijung4290.github.io/ai-guide-compare/#view=skill&ai=claude-code) | `~/.claude/skills`에 풀기 | – |
| [코덱스](https://kijung4290.github.io/ai-guide-compare/#view=skill&ai=codex), [Gemini CLI·Antigravity·Copilot](https://kijung4290.github.io/ai-guide-compare/#view=skill&ai=others) | `~/.agents/skills`에 풀기 | – |
| [설치 없이 쓰기](https://kijung4290.github.io/ai-guide-compare/#view=skill&ai=file) | 한 파일로 합친 텍스트를 대화에 첨부 | 파일 첨부 기능 |

- 내려받기: [스킬 ZIP](https://kijung4290.github.io/ai-guide-compare/downloads/welfare-ai-guide.zip) · [한 파일](https://kijung4290.github.io/ai-guide-compare/downloads/welfare-ai-guide.txt) · [스킬 내용](skills/welfare-ai-guide/SKILL.md)
- 비교 화면과 기관별 특징, 양식 목록의 ‘스킬로 이어가기’를 누르면 보고 있던 주제와 기관이 담긴 요청문을 만들어 줍니다. 입력한 기관 상황은 브라우저 밖으로 보내지 않습니다.
- 승인된 우리 기관 규정을 `references/our-rules.md`로 넣으면 업무 점검이 그 기준을 먼저 따릅니다. 이 파일은 배포본에 없으므로 위 폴더에 새 버전을 풀어도 덮어쓰지 않습니다.
- 메뉴 이름과 이용 조건은 2026년 12월 30일에 각 서비스의 공식 도움말에서 확인했습니다.

## 자료 범위

발행처의 게시물과 파일을 기준으로 대조했습니다. 29종 중 22종은 지침·안내서·토론회 초안 등이 담긴 PDF, 2종은 한국보건복지인재원과 법원행정처의 발간 보도자료 PDF, 5종은 웹·그림·전자책 자료입니다. 방송미디어통신위원회는 보도자료 붙임에 윤리원칙 전문이 있습니다. 보도자료만 확인한 두 건은 교재·가이드북 전문의 내용을 추정하지 않았습니다. 이 비교는 각 자료의 관련 항목을 선별한 것으로, 모든 문장을 망라하지 않습니다.

- [직접 다운로드](https://kijung4290.github.io/ai-guide-compare/#view=library&format=stored)에서 재배포가 허용된 8종의 파일 9개를 제공하며, 내장 PDF 뷰어(`viewer.html`)로 모바일과 PC 모두에서 해당 쪽으로 바로 이동할 수 있습니다. WHO의 영문 원본과 한국어 번역본은 한 종으로 집계합니다.
- [발행처 PDF](https://kijung4290.github.io/ai-guide-compare/#view=library&format=publisher) 16종 중 14종은 공개 파일을 연결합니다. 서울대와 서울장애인종합복지관은 게시물에서 첨부파일을 선택합니다. 재배포가 허용되지 않았거나 확인되지 않은 자료는 화면에 ‘재배포 미허용·미확인’으로 표기하고 기존 방식대로 발행처로 연결합니다. PDF가 브라우저에서 열리면 뷰어의 다운로드 버튼을 이용하세요.
- [웹·그림·전자책 자료](https://kijung4290.github.io/ai-guide-compare/#view=library&format=web)는 해당 판의 원문 페이지로 연결합니다. 이전 판의 PDF로 대체하거나 웹 화면을 PDF로 변환하지 않았습니다.

## 사회복지 현장 자료와 양식

- [서울장애인종합복지관](https://seoulcbid.or.kr/bbs/board.php?bo_table=nshare&wr_id=48)의 5장 22조와 별표를 확인했습니다. [온라인 자가점검표](https://aiscrc.netlify.app/)와 [직원 교육 사례](https://scrcaiguide.netlify.app/#cases)는 기관이 안내한 서비스로 연결합니다.
- [서울특별시사회복지사협회 정책토론회 자료집](https://ai-ethics-guide-2026.vercel.app/book/)은 초안입니다. 본문 46–70쪽과 79쪽 현장 적용 메모를 반영했습니다. 별지 2·별표 3·부록은 자료집에 없어 양식 목록에서 제외했습니다.
- [성수종합사회복지관](https://www.seongsuwc.or.kr/main/sub.html?Mode=view&bCate=&boardID=www20&key=&keyfield=&num=2391&page=3) 게시물의 두 번째 이미지에서 헌장을 확인했습니다. [누림센터](https://www.ggnurim.or.kr/main/cop/bbs/selectBoardArticle.do?nttId=83772&bbsId=B002_main)는 전자책 본편과 지원자용 부록을 한 종으로 묶고, 부록 11쪽의 안전 약속 카드를 연결했습니다.
- [보건복지부 정신건강 목적 생성형 AI 이용 가이드라인](https://eiec.kdi.re.kr/policy/materialView.do?num=287931)은 모든 이용자용과 아동·청소년 및 보호자용 두 종을 구분했습니다. [시민사회를 위한 생성형 AI 가이드](https://guide.jinbo.net/generative-ai/)는 비영리 조직에서 참고할 정책 예시로 표시했습니다.
- 양식 모음은 직원 점검, 이용자 지원·동의, 기관 규정, 사고 보고, 표시 문구에 쓸 수 있는 서식과 사례를 담았습니다. 같은 원문의 웹 점검표와 온라인 점검 도구도 별도 항목으로 셉니다. 원문을 새로 편집해 배포하지 않으며 이용 조건은 각 카드에서 확인할 수 있습니다.

## PDF 출처와 이용 조건

발행처가 제공한 파일을 수정 없이 보관합니다. 발행처별 이용 조건을 따르며 각 원문 링크와 SHA-256 확인값은 자료실에서 확인할 수 있습니다. 이 프로젝트는 비영리 비교 자료이며 발행기관의 승인이나 후원을 의미하지 않습니다.

- 서울특별시 「서울시 데이터·AI 실무 길라잡이」, 교육부·과학기술정보통신부 「학교에서의 안전한 생성형 AI 활용 가이드(교사용)」, 방송미디어통신위원회 「방송 분야 인공지능(AI) 활용 윤리원칙」은 [공공누리 제1유형](https://www.kogl.or.kr/info/licenseType1.do)을 따릅니다.
- 문화체육관광부·한국저작권위원회 「생성형 인공지능 결과물에 의한 저작권 분쟁 예방 안내서」와 경기도교육청 「생성형 인공지능 활용교육 가이드라인(교사용)」은 [공공누리 제4유형](https://www.kogl.or.kr/info/licenseType4.do)을 따릅니다.
- 법원행정처 「법관을 위한 AI 가이드북」 발간 보도자료는 [법원 저작권보호정책](https://sc.scourt.go.kr/portal/popup/jeojak_pop.html)을 참고하세요.
- [Ethics and governance of artificial intelligence for health. Guidance on large multi-modal models](https://www.who.int/publications/i/item/9789240084759). Geneva, World Health Organization, 2024. [CC BY-NC-SA 3.0 IGO](https://creativecommons.org/licenses/by-nc-sa/3.0/igo/). [국가생명윤리정책원 한국어 번역본](https://nibp.kr/board/post?bbsOid=30&bbsPstOid=10273911&menuCd=BOARD30)은 [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)을 따릅니다. 해석에 차이가 있을 때는 WHO 영문판을 확인하세요.
- AI Playbook for the UK Government. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

## 실행과 검증

별도 빌드 없이 `index.html`을 엽니다. GitHub Pages에서 main 브랜치의 루트를 게시합니다. `data.js`와 `institutions.js`에 기관·자료·비교 주제, `evidence.js`에 추가 근거와 번역본 쪽수, `sources.js`에 발행처 PDF 정보를 관리합니다. 한 주제에서 문서당 한 행을 사용합니다.

복지·돌봄 자료와 비교 근거는 `welfare.js`에, 양식과 작성 예시는 `forms.js`에 있습니다. 스킬 본문은 `skills/welfare-ai-guide/`의 `SKILL.md`와 `policy-draft.md`, `work-check.md`, `forms-draft.md`에서 고칩니다. `evidence-*.md`와 `sources.md`, `downloads/`의 파일은 비교 자료에서 자동으로 만들므로 직접 고치지 않습니다. 비교 자료나 스킬 본문을 바꾼 뒤에는 `node build-skill.mjs`를 실행합니다. 화면의 설치 안내와 버전은 `skill.js`에 있습니다.

저장소에서 `node verify.mjs`를 실행하면 문서 누락과 중복, 양식의 문서 번호와 쪽수 범위, 인용 쪽수, 비교 대상, 보관 PDF의 크기와 해시, 공개 수치, 스킬과 비교 자료의 일치 여부를 검사합니다. 발행처 사이트의 변경 여부와 인용 내용의 정확성은 따로 대조해야 합니다.

## 디자인

[박주임 Clay Kit](https://github.com/kijung4290/parkjuimdesign)의 캐릭터와 아이콘, 스타일, 알림 기능을 사용했습니다. CLAY-LICENSE.txt는 Clay Kit, LICENSE.txt는 Pretendard, LUCIDE-LICENSE.txt는 Lucide 아이콘의 이용 조건입니다.
