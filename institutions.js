// 모음 사이트 외에 발행기관에서 직접 확인한 자료입니다.
const additions = [
  {
    "id": 101,
    "name": "한국보건복지인재원",
    "icon": "heart",
    "color": "#b53564",
    "org": "kohi",
    "date": "2026.12",
    "user": "복지·돌봄 종사자",
    "title": "복지·돌봄 AI 윤리 표준교재",
    "country": "한국",
    "alias": "KOHI",
    "url": "https://www.kohi.or.kr/user/bbs/BD_selectBbs.do?q_bbsCode=1011&q_bbscttSn=20261216164441042",
    "summary": "교재 개발 발표에서 공개한 기본 원칙만 다룹니다."
  },
  {
    "id": 102,
    "name": "법원행정처",
    "icon": "hall",
    "color": "#395690",
    "org": "court",
    "date": "2026.02",
    "user": "재판·사법행정 담당 법관",
    "title": "법관을 위한 AI 가이드북",
    "country": "한국",
    "alias": "대법원",
    "url": "https://sc.scourt.go.kr/portal/news/NewsViewAction.work?gubun=6&searchOption=&searchWord=&seqnum=2936",
    "summary": "대법원 발간 안내의 2. TF 운영 결과 중 가이드북 주요 내용에 근거합니다."
  },
  {
    "id": 103,
    "name": "방송미디어통신위원회",
    "icon": "city",
    "color": "#bc5524",
    "org": "kmcc",
    "date": "2026.12",
    "user": "방송사업자",
    "title": "방송 분야 인공지능(AI) 활용 윤리원칙",
    "country": "한국",
    "alias": "방미통위",
    "url": "https://www.kmcc.go.kr/download.do?fileSeq=72949",
    "pdf": "https://www.kmcc.go.kr/download.do?fileSeq=72949",
    "note": "보도자료 붙임 1에 윤리원칙 전문이 있습니다. 발행처에서 PDF가 다운로드될 수 있습니다."
  },
  {
    "id": 104,
    "name": "서울대학교",
    "icon": "school",
    "color": "#266cc5",
    "org": "snu",
    "date": "2026.01",
    "user": "대학 구성원",
    "title": "서울대학교 AI 가이드라인",
    "country": "한국",
    "alias": "SNU",
    "url": "https://www.snu.ac.kr/about/downloads?md=v&bbsidx=166508",
    "paper": true,
    "note": "서울대 자료실에서 국문 제정 전문 PDF를 열어 주세요. 제정일 기준입니다."
  },
  {
    "id": 105,
    "name": "고려대학교",
    "icon": "book",
    "color": "#9c3053",
    "org": "ku",
    "date": "2026.11",
    "user": "연구자·평가자",
    "title": "고려대학교 연구자를 위한 생성형 AI 활용 연구윤리 가이드",
    "country": "한국",
    "alias": "고려대",
    "url": "https://research.korea.ac.kr/front/board/10/post/172",
    "pdf": "https://research.korea.ac.kr/front/attach/preview/be8921ad-90e5-40d0-bfdc-72250a716bd9"
  },
  {
    "id": 106,
    "name": "영국사회복지사협회",
    "icon": "heart",
    "color": "#bc4668",
    "org": "basw",
    "date": "2025.03",
    "user": "사회복지사·고용기관",
    "title": "사회복지 실천과 윤리를 위한 생성형 AI 초기 지침",
    "country": "영국",
    "alias": "BASW",
    "url": "https://basw.co.uk/sites/default/files/2025-03/181372%20Generative%20AI%20and%20Social%20Work%20Practice%20Guidance_0.pdf",
    "pdf": "https://basw.co.uk/sites/default/files/2025-03/181372%20Generative%20AI%20and%20Social%20Work%20Practice%20Guidance_0.pdf",
    "original": "Generative AI and Social Work: Initial Guidance for Practice and Ethics"
  },
  {
    "id": 107,
    "name": "잉글랜드 NHS",
    "icon": "heart",
    "color": "#195bb0",
    "org": "nhs",
    "date": "2026.05",
    "user": "의료·돌봄 종사자",
    "title": "진료·돌봄 대화를 AI로 기록할 때의 실무 지침",
    "country": "영국 잉글랜드",
    "alias": "NHS England",
    "url": "https://digital.nhs.uk/data-and-information/information-governance/guidance/using-ai-enabled-ambient-scribing-products-in-health-and-care-settings/guidance-for-health-and-care-professionals",
    "original": "Using AI-enabled ambient scribing products in health and care settings — guidance for health and care professionals"
  },
  {
    "id": 108,
    "name": "세계보건기구",
    "icon": "shield",
    "color": "#007e87",
    "org": "who",
    "date": "2024.01",
    "user": "보건 정책 담당자·개발자",
    "title": "보건의료 AI 윤리와 거버넌스 및 대규모 멀티모달 모델 지침",
    "country": "국제",
    "alias": "WHO",
    "url": "https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models",
    "original": "Ethics and governance of artificial intelligence for health: Guidance on large multi-modal models",
    "summary": "WHO가 발표한 정부와 개발자 대상 핵심 권고를 요약했습니다.",
    "full": "https://www.who.int/publications/i/item/9789240084759"
  },
  {
    "id": 109,
    "name": "캐나다 연방정부",
    "icon": "hall",
    "color": "#bd3345",
    "org": "ca",
    "date": "2026.09",
    "user": "연방기관 직원·도입 담당자",
    "title": "생성형 AI 사용 가이드",
    "country": "캐나다",
    "alias": "TBS",
    "url": "https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/generative-ai/guide-use-generative-ai.html",
    "original": "Guide on the use of generative artificial intelligence"
  },
  {
    "id": 110,
    "name": "영국 정부",
    "icon": "hall",
    "color": "#3b5fa4",
    "org": "uk",
    "date": "2025.02",
    "user": "정부기관·기술 담당자",
    "title": "영국 정부 AI 실무 지침",
    "country": "영국",
    "alias": "GOV.UK",
    "url": "https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html",
    "original": "Artificial Intelligence Playbook for the UK Government"
  },
  {
    "id": 111,
    "name": "호주 정보위원회",
    "icon": "shield",
    "color": "#136f61",
    "org": "au",
    "date": "2025.01",
    "user": "상용 AI 도입 기관·기업",
    "title": "상용 AI 제품 사용과 개인정보 보호 지침",
    "country": "호주",
    "alias": "OAIC",
    "url": "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products",
    "original": "Guidance on privacy and the use of commercially available AI products"
  },
  {
    "id": 112,
    "name": "뉴질랜드 개인정보보호위원회",
    "icon": "shield",
    "color": "#427360",
    "org": "nz",
    "date": "2023.06",
    "user": "생성형 AI 도입 기관",
    "title": "생성형 AI와 개인정보 보호에 관한 기대사항",
    "country": "뉴질랜드",
    "alias": "OPC",
    "url": "https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/",
    "original": "Generative Artificial Intelligence"
  },
  {
    "id": 113,
    "name": "미국 국립보건원",
    "icon": "book",
    "color": "#7045b4",
    "org": "nih",
    "date": "2023.06",
    "user": "NIH 연구비·계약 심사위원",
    "title": "NIH 동료 심사에서 생성형 AI 사용 금지 공지",
    "country": "미국",
    "alias": "NIH",
    "url": "https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html",
    "original": "NOT-OD-23-149 · The Use of Generative Artificial Intelligence Technologies is Prohibited for the NIH Peer Review Process"
  }
];
for(const {id,name,icon,color,...guide} of additions){
  groups[guide.org]=[name,icon,color];
  guides[id]=guide;
}

topics.push({
  key:'choices',icon:'heart',name:'이용자 고지와 선택',question:'상담이나 돌봄에서 AI를 쓸 때 이용자에게 무엇을 설명할까요?',
  common:'이용자가 AI의 역할을 알고 의견을 낼 수 있게 합니다. 안내 시점과 거부 의사를 처리하는 방식은 서비스와 지역에 따라 다릅니다.',
  rows:[
    [107,'사용 안내·거부','지침','회기마다 시작할 때 알리고 거부 의사 존중','잉글랜드의 개별 돌봄에서는 상담 대화를 AI로 기록한다는 사실을 매회 시작할 때 알립니다. 이용자가 원하지 않으면 그 의사를 존중합니다.','Being transparent · When someone objects to the use of ambient scribes'],
    [106,'5','원칙','서비스 이용자가 직접 선택할 수 있게 설명','자신의 정보 처리에 생성형 AI를 쓰는 것을 모두가 원하는 것은 아닙니다. 사회복지사의 결정이 미치는 영향을 설명해 이용자가 스스로 선택하도록 돕습니다.'],
    [112,'투명성','지침','정보 수집 전 쉬운 말로 설명','이용자와 그 개인정보에 영향을 줄 가능성이 있다면 언제, 왜, 어떻게 AI를 쓰고 위험을 줄이는지 정보를 받기 전에 쉽게 설명합니다. 아동에게는 특히 주의합니다.','Be transparent'],
    [111,'핵심 2번','권고','고객이 챗봇을 사람으로 오인하지 않게 표시','고객용 챗봇 등이 AI임을 명확히 알리고, 개인정보 처리방침과 안내문에도 AI를 어떻게 쓰는지 반영하도록 권합니다.','Top five takeaways · 2'],
    [109,'정확성','권고','생성형 AI와 대화 중임을 알림','연방기관에서 대화형 서비스를 제공할 때 이용자가 생성형 AI와 상호작용하고 있음을 알리고 도구의 기능과 한계를 설명합니다.','c. Quality']
  ]
},{
  key:'impact',icon:'shield',name:'영향평가와 점검',question:'도입 전후 누가 위험을 점검하고 어떤 근거로 운영을 결정할까요?',
  common:'AI가 이용자에게 미칠 영향을 살핍니다. 도입 전에 점검할 사항과 운영을 시작한 뒤 검토할 결과를 나누어 볼 수 있습니다.',
  rows:[
    [106,'4–5','권고','사회복지기관의 평등·개인정보 영향평가','생성형 AI를 도입하려는 고용기관에 차별 위험을 살피는 평등 영향평가와 개인정보 보호 영향평가를 권합니다.'],
    [112,'영향평가','권고','영향을 받는 공동체가 참여하는 평가','사용에 앞서 개인정보 또는 알고리즘 영향평가를 진행하고, 마오리 공동체를 포함해 영향을 받는 집단의 의견을 받도록 합니다.','Conduct a Privacy Impact Assessment'],
    [109,'편향 점검','지침','편향 위험을 관리할 수 없다면 도입 보류','설계와 평가·감사 단계에 영향을 받는 당사자를 참여시킵니다. 집단별 영향을 살피고 편향된 결과를 통제할 수 없을 때는 배포하지 않습니다.','b. Bias'],
    [108,'정부 권고','권고','대규모 도입 후 독립적인 외부 평가','보건 분야의 대규모 멀티모달 모델을 널리 배치할 경우 독립적인 사후 감사와 인권·정보 보호 영향평가를 의무화하도록 각국에 권고합니다. 연령·장애 등 집단별 결과 공개도 포함합니다.','Key recommendations for governments · post-release auditing'],
    [107,'제품 승인','지침','소속 기관이 승인한 기록 도구 사용','의료·돌봄 담당자는 대화를 기록하기 전에 기관의 제품 승인 여부를 확인합니다. 도구가 수집한 정보에 대한 전문가의 책임은 유지됩니다.','Before using an ambient scribe'],
    [111,'핵심 1번','권고','구입 전 실제 용도에 맞는 검증 확인','구매할 제품이 도입 목적에 맞게 시험됐는지, 사람이 어떻게 감독할지, 어떤 개인정보·보안 위험이 있는지 검토합니다.','Top five takeaways · 1'],
    [13,'16–17','예시','금융서비스의 위험 등급에 따라 심사 차등화','고위험 서비스에 윤리위원회 사전 승인과 사후 검증, 제3자 평가를 더하고 저위험 서비스에는 승인 절차를 간소화하는 방식을 예로 듭니다.']
  ]
});

// 마지막 칸에는 원문을 다시 찾기 위한 절 제목이나 조문 번호를 넣습니다.
const additionalRows = {
  privacy:[
    [102,'발간 안내 2항','주의','재판에 쓰인 소송기록은 직접 입력하지 않기','상용 AI 활용 사례에서 소송기록을 바로 넣지 않고 가명·비식별 처리를 거쳐 개인정보 침해를 피하도록 강조합니다.','2. TF 운영 결과 · 2) 가이드북 주요 내용'],
    [106,'4','제한','민감한 사례 정보와 학습 가능성','당사자가 충분히 설명을 듣고 동의하지 않은 상태에서 향후 학습에 쓰일 수 있는 범용 생성형 AI에 민감한 개인정보를 넣지 않도록 합니다.'],
    [107,'제3자 정보','지침','기록 초안에 들어간 가족·지인 정보 검토','상담 중 나온 제3자 이야기가 진료·돌봄 기록에 필요한지 판단합니다. 기록할 필요가 없다고 판단하면 검토 단계에서 해당 내용을 뺍니다.','Reviewing third party information'],
    [109,'정보 보호','제한','연방정부가 관리하지 않는 도구에는 입력 제한','연방기관 사용자는 정부 관리 범위 밖의 도구에 민감정보나 개인정보를 넣지 않도록 합니다.','a. Protection of information'],
    [111,'핵심 5번','권고','공개형 도구에 개인정보를 넣지 않도록 권고','호주 정보위원회는 공개형 생성형 AI 사용 시 개인정보, 특히 민감정보를 입력하지 않는 것을 모범 관행으로 제시합니다.','Top five takeaways · 5'],
    [112,'보관·공개','지침','제공사의 보관·공개 여부 확인','입력 정보가 보관되거나 공개되지 않는다는 명확한 확인이 없으면 개인정보와 기밀을 넣지 않습니다. 식별 단서를 뺀 뒤에도 출력에서 다시 알아볼 위험을 확인합니다.','Ensure that personal or confidential information is not retained or disclosed']
  ],
  internal:[
    [104,'6–7','주의','연구개발계획과 행정 정보자산 보호','연구데이터나 기밀을 불필요하게 공유하지 않으며, 대학 행정에서 외부 서버 기반 AI를 쓸 때 교내 정보자산과 개인정보가 새지 않도록 합니다.','제2장 3(4), 4(3)'],
    [105,'16','제한','기밀 심사자료의 외부 입력 제한','비밀유지 대상인 논문이나 계획서는 저자나 평가기관의 허가 없이 외부 AI에 넣지 않습니다. 학회와 연구지원기관이 사용을 금지하면 그 기준을 따릅니다.','Ⅶ. 논문심사 및 연구평가'],
    [113,'공지 목적','제한','제안서의 독창적인 아이디어도 보호','NIH 심사자는 신청서·제안서·평가서 내용뿐 아니라 그 안의 독창적 구상도 온라인 생성형 AI에 공유하지 못합니다.','NOT-OD-23-149 · Purpose'],
    [109,'정보 보호','지침','보호 대상 정보 처리 전 보안 책임자 승인','보호 대상이거나 민감한 정보를 다루기 위한 생성형 AI의 사용·구매·배치 전에는 기관 보안 책임자의 승인을 구합니다.','a. Protection of information']
  ],
  history:[
    [110,'조직 데이터','실무','보관 기간과 접근 목적을 함께 확인','기관 자료가 어디로 전송되고 모델 학습에 쓰이는지 확인합니다. 저장 기간, 기록을 열람하는 사람과 그 목적까지 질문 목록에 넣습니다.','Working with your organisational data'],
    [109,'정보 보호','권고','공급자가 입력 내용을 볼 수 있는지 점검','시스템의 입력 데이터 처리 방식을 파악할 때 모델 학습에 사용하는지와 서비스 공급자의 열람 가능성을 함께 확인합니다.','a. Protection of information'],
    [112,'보관·공개','주의','학습용 자료의 민감정보 경계','생성형 AI를 학습시킬 때 민감하거나 비밀로 유지해야 할 데이터를 사용하지 않도록 강하게 권합니다.','The training data used by the generative AI']
  ],
  facts:[
    [106,'4','실무','녹취록의 고유명사와 비언어적 단서','이름과 지명이 잘못 옮겨질 수 있습니다. 녹음에 잡히지 않는 비언어적 단서와 사회복지사가 사례를 직접 정리하며 얻는 이해도 중요합니다.'],
    [107,'정확성 확인','지침','기록에 반영하기 전에 매회 검토','AI가 만든 상담 기록은 사용할 때마다 검토하고 틀린 부분을 고친 뒤 반영합니다. 통역까지 거친 기록이라면 해당 언어를 아는 사람의 추가 확인이 필요할 수 있습니다.','Checking for accuracy'],
    [103,'6','원칙','검증되지 않은 내용의 사실 보도 제한','사람이 AI의 오류와 편향을 확인합니다. 검증되지 않은 내용을 사실처럼 내보내 시청자에게 혼동을 주지 않도록 합니다.','제4조 제2·3항'],
    [104,'6','지침','문헌·실험·전문가 의견과 교차 검증','연구자는 AI가 만든 결과와 인용 자료를 재검토하고 문헌, 실험, 전문가 의견에 비추어 확인합니다.','제2장 3(2)'],
    [105,'7','지침','AI 추천 목록 밖의 선행연구 탐색','논문이 학술 데이터베이스에 있는지와 서지사항을 확인하고 인용할 원문을 읽습니다. AI가 추천한 문헌만으로 문헌고찰을 구성하지 않습니다.','Ⅳ. 1. 선행연구 검토'],
    [109,'품질','권고','공용어별 결과 품질을 따로 확인','같은 모델도 영어와 프랑스어에 따라 결과가 다를 수 있습니다. 공용어별로 품질을 평가하고 출처가 없어 검증할 수 없는 도구는 검색용으로 쓰지 않도록 합니다.','c. Quality']
  ],
  rights:[
    [103,'7','제한','기자·진행자의 목소리와 이미지 재현','방송사가 기자·앵커·진행자·실연자 등의 음성이나 이미지를 AI로 재현할 때는 당사자의 동의가 필요합니다.','제7조 제4항'],
    [104,'3','주의','프롬프트에 포함된 타인의 저작물 확인','첨부 자료뿐 아니라 입력한 문장에 포함된 저작물이 타인의 권리를 침해하거나 법령·학칙을 위반하는지도 유의합니다.','제2장 1(3)']
  ],
  disclosure:[
    [103,'6, 11','지침','프로그램 종류에 맞춰 표시 시점 구분','표시 대상인 TV 보도·시사물에는 화면 표시를 합니다. 라디오 보도·시사물은 AI 생성물을 내보내기 직전에 음성으로 고지합니다.','제5조, 제15조 제1항'],
    [104,'6','주의','외국어 교정만 했을 때의 예외','기관·학술지 등의 정책에 어긋나지 않는다면 외국어 표현이나 문법만 교정한 사실을 밝히지 않았다는 이유만으로 연구부정이 되지는 않는다고 설명합니다.','제2장 3(3) 각주 1'],
    [105,'13–14','원칙','연구 기록과 대외 공개를 구분','연구에 의미 있는 영향을 준 활용은 기록하고 필요한 범위에서 공개합니다. 학술지나 지원기관이 정한 기준부터 확인합니다.','Ⅴ. AI 활용의 기록 및 공개'],
    [107,'정확성 확인','권고','진료·상담 요약에 작성 방식 명시','AI 기록 도구의 도움을 받았고 담당 전문가가 검토했다는 문구를 편지나 요약 끝에 넣는 방식을 권합니다.','Checking for accuracy'],
    [109,'편향·품질','권고','생성 사실과 신뢰할 수 있는 출처 제공','생성형 AI로 만든 콘텐츠임을 알리고, 이용자가 맥락과 근거를 확인할 수 있게 신뢰할 만한 자료의 링크를 제공합니다.','b. Bias · c. Quality']
  ],
  oversight:[
    [101,'교재 소개','원칙','돌봄 종사자의 판단과 책임','복지·돌봄 종사자가 판단과 책임을 맡는다는 원칙을 제시합니다. 이용자 권리를 지키면서 AI를 쓸 수 있는 조건을 사례로 검토합니다.','교재 개발 발표 · 윤리 기본 원칙'],
    [106,'4','원칙','사회복지 사정과 일반 회의록의 검토 강도 구분','사정 기록에서 지원 방안을 제안받는 일은 행정회의를 받아쓰는 일보다 엄격히 검토합니다. 결과를 사용하는 사회복지사가 판단 근거를 설명할 책임을 집니다.'],
    [103,'8','지침','보도 전 책임자의 확인과 승인','AI는 기자의 직접 취재를 대신할 수 없습니다. 보도·시사 프로그램에서 AI를 활용한 보도 내용은 방송 전에 책임자가 확인·승인합니다.','제9조 제1·2항'],
    [105,'16','제한','평가 보조가 허용돼도 그대로 제출 금지','AI가 도운 심사 의견을 그대로 내지 않습니다. 평가자가 최종 판단과 근거에 책임을 집니다.','Ⅶ. 2. 평가 책임'],
    [113,'공지 목적','제한','연구비 심사 의견 작성 자체에 사용 금지','NIH 과학 심사위원이 연구비 신청서와 연구개발 계약 제안서를 분석하거나 심사평을 작성할 때 생성형 AI를 쓰는 것을 금지합니다.','NOT-OD-23-149 · Purpose']
  ],
  access:[
    [110,'도구 관리','지침','AI 지원 도구도 최소 권한으로 운영','모델 학습·운영 도구에 대해 보안팀 승인을 확인합니다. 사용자 인증을 적용하고 불필요한 관리자 권한으로 실행하지 않도록 점검합니다.','Insecure AI tool chain'],
  ],
  incident:[
    [103,'6–7','지침','방송 이후 오류 정정과 시청자 고지','AI 활용으로 생긴 오류가 방송 후 확인되면 신속히 바로잡고 시청자에게 알립니다. 타인의 권리를 침해했다면 삭제나 정정 등 필요한 조치를 취합니다.','제4조 제4항, 제7조 제5항'],
    [109,'정보 보호','권고','연방정부 대응 체계와 기관 계획 연결','기관은 보안 사건을 기록하고 대응할 계획을 연방정부의 대응 체계에 맞춰 수립합니다. 위험이 달라지면 계획도 갱신합니다.','a. Protection of information']
  ]
};
for (const topic of topics) topic.rows.push(...(additionalRows[topic.key] || []));
contrasts.choices=[107,112,'잉글랜드 NHS는 상담을 시작할 때마다 기록 도구 사용을 알리고 거부 의사를 존중하도록 합니다. 뉴질랜드 지침은 정보를 모으기 전 사용 목적과 위험을 쉬운 말로 설명하는 데 초점을 둡니다.'];
contrasts.impact=[106,108,'영국사회복지사협회는 기관이 도구를 도입하기 전에 미칠 영향을 평가하도록 권합니다. WHO는 의료 AI를 널리 배치한 뒤에도 독립적인 외부 평가가 필요하다고 봅니다.'];


// 한 쌍의 출처가 모두 선택된 경우에만 표시할 비교입니다.
const additionalContrasts = {
  privacy:[
    [8,106,'청주복지재단은 상담 기록 원문을 그대로 올리지 말라고 안내합니다. 영국사회복지사협회는 당사자에게 어떤 설명을 했는지, 입력 내용이 학습에 다시 쓰일 수 있는지도 따집니다.'],
    [111,112,'호주 정보위원회는 공개형 도구에 개인정보를 넣지 않도록 권합니다. 뉴질랜드는 제공사가 정보를 보관하거나 공개하지 않는다고 명확히 확인했는지를 기준으로 제시합니다.']
  ],
  internal:[[105,113,'고려대는 허가 없이 비밀 심사자료를 입력하는 것을 금지합니다. 미국 NIH는 심사 대상의 독창적인 구상까지 온라인 도구와 공유하지 않도록 합니다.']],
  facts:[[106,107,'영국사회복지사협회는 표정이나 몸짓처럼 녹취로 놓치기 쉬운 맥락을 짚습니다. 잉글랜드 NHS는 기록을 확정하기 전에 오류를 고치고 번역 결과까지 점검하도록 안내합니다.']],
  disclosure:[[103,107,'방송에서는 시청자가 알아차릴 수 있는 표시 시점이 중요합니다. NHS는 의료·돌봄 기록을 읽는 사람이 AI의 도움과 전문가 검토 사실을 함께 알 수 있게 하는 방식을 권합니다.']],
  oversight:[[105,113,'고려대는 허용된 평가 보조에도 심사자가 최종 책임을 진다고 정합니다. 미국 NIH는 연구비 심사에서 AI에 분석이나 심사평 작성을 맡기는 것 자체를 금지합니다.'],
    [101,106,'한국보건복지인재원은 판단과 책임을 종사자에게 둡니다. 영국사회복지사협회는 단순 회의 기록과 지원 방안 제안을 구별해 후자를 더 꼼꼼히 검토하도록 합니다.']]
};
