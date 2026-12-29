// 발행처에서 받은 원본의 파일 크기, 쪽수 및 SHA-256 확인값입니다.
const sourceFiles = {
  "1": {
    "pages": 119,
    "bytes": 8083641,
    "sha256": "8b5bc5f855278104cccdcf74831bc23ba70ca137063324600c291b1e35e923b3",
    "path": "pdf/seoul-data-ai.pdf",
    "license": "공공누리 제1유형",
    "terms": "https://www.kogl.or.kr/info/licenseType1.do"
  },
  "4": {
    "pages": 71,
    "bytes": 4132474,
    "sha256": "07a47682279527b446beedc13e6a3ee6f43dddd2de6531c8c368fa1013cc7edf",
    "direct": "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=FILE_000000000561874&fileSn=1&fileExtsn=pdf"
  },
  "5": {
    "pages": 51,
    "bytes": 3196840,
    "sha256": "aa4cb6d847d57790ded32650ab62a5ef5e0efb0d5ec1ff7db0d0658f99f206e5",
    "path": "pdf/school-ai-teachers.pdf",
    "license": "공공누리 제1유형",
    "terms": "https://www.kogl.or.kr/info/licenseType1.do",
    "direct": "https://www.moe.go.kr/boardCnts/fileDown.do?m=020402&s=moe&fileSeq=d5a95bcf84c9d15d05806dca275da951"
  },
  "11": {
    "pages": 38,
    "bytes": 1590649,
    "sha256": "3533850237bc7d5a0cfa89efef73013778a70424ef03b31abcf8aeeb9bb8447b",
    "direct": "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=FILE_000000000561396&fileSn=1&fileExtsn=pdf"
  },
  "13": {
    "pages": 91,
    "bytes": 1129780,
    "sha256": "c8879912a12d491356dbe482d0ff48eecee8fd47093cf0e7f284b14c2329c2f5",
    "direct": "https://www.fsc.go.kr/comm/getFile?srvcId=BBSTY1&upperNo=87142&fileTy=ATTACH&fileNo=6"
  },
  "15": {
    "pages": 22,
    "bytes": 2154315,
    "sha256": "9dfe5ea4815b0a412d4c8a2f627e4b1e193769e66141c394ec9d1ef5c747cbb1",
    "direct": "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=FILE_000000000560841&fileSn=2&fileExtsn=pdf"
  },
  "17": {
    "pages": 109,
    "bytes": 11527622,
    "sha256": "59bbca8c3f3ec12d6da023f3d59a4403ce13e5b9ef5be37bfd15f8a49f398aa4",
    "direct": "https://www.nis.go.kr/common/download.do?seq=E6521054BD4487C1CF1FDAADA00F3A07"
  },
  "23": {
    "pages": 66,
    "bytes": 2212557,
    "sha256": "c5ff7d72549c6132ca4e3877986c38052286d08b4d5abe1c6dcd9737954d87cb",
    "path": "pdf/copyright-disputes.pdf",
    "license": "공공누리 제4유형",
    "terms": "https://www.kogl.or.kr/info/licenseType4.do",
    "direct": "https://www.copyright.or.kr/gov/nuri/download.do?brdctsno=54252&brdctsfileno=25589"
  },
  "25": {
    "pages": 161,
    "bytes": 5155882,
    "sha256": "6a0f04133927613289897a122132150f6ee5f59dfa037bef7a1c285b680b0728",
    "direct": "https://www.mpm.go.kr/board/file/bbs_0000000000000036/920/FILE_000000100049079/721304b5e08a17cf0"
  },
  "26": {
    "pages": 88,
    "bytes": 6787575,
    "sha256": "27d29bd547dff9686962c23366ed7ca30c915ffdb45d77491878bc5d77fd6f82",
    "path": "pdf/gyeonggi-ai-teachers.pdf",
    "license": "공공누리 제4유형",
    "terms": "https://www.kogl.or.kr/info/licenseType4.do",
    "direct": "https://www.goe.go.kr/resource/old/BBSMSTR_000000000126/BBS_202502240135524570.pdf"
  },
  "88": {
    "pages": 5,
    "bytes": 3757849,
    "sha256": "173249bac78d411a4552a7c84ef9c954027a83daf6a5a427595dc33c1b82dcf8",
    "direct": "https://www.cjwf.or.kr/base/download/bbs.php?fno=%29%0D%BE9&bid=%2A%0B%BD9%E6%BCHk&did=%2A%0B%BD8%E6%B5Li"
  },
  "101": {
    "pages": 4,
    "bytes": 380174,
    "sha256": "1509ab1e6fe0ff9bb8405b4185ae43e30cc8fee144d2d1004b81a0d8b8b13e32",
    "direct": "https://www.kohi.or.kr/commons/file/ND_fileDownload.do?q_fileSn=171380&q_fileId=1a1dba0e-b133-4bcd-bc15-9fccbb2e4e9b",
    "press": true
  },
  "102": {
    "pages": 3,
    "bytes": 121250,
    "sha256": "8d9984e2fa655c514f12b350d67e5cbb3f0f14140f8fc8428740368682ebd07b",
    "path": "pdf/court-publication-notice.pdf",
    "license": "법원 저작권보호정책",
    "terms": "https://sc.scourt.go.kr/portal/popup/jeojak_pop.html",
    "press": true
  },
  "103": {
    "pages": 12,
    "bytes": 513832,
    "sha256": "8f9666d86666ab6d2f993ace5efc8c1335ededd5c19a6bc60ed9976b0427ad2a",
    "path": "pdf/broadcast-ai-principles.pdf",
    "license": "공공누리 제1유형",
    "terms": "https://www.kogl.or.kr/info/licenseType1.do",
    "direct": "https://www.kmcc.go.kr/download.do?fileSeq=72949"
  },
  "104": {
    "portal": "서울대 국문 PDF 자료실",
    "pages": 7,
    "bytes": 106736,
    "sha256": "515d38de61eb30ce5068df95686d37d0ed5069cf5949d8db1b7224db952d48eb"
  },
  "105": {
    "pages": 20,
    "bytes": 214368,
    "sha256": "e6195bc89c0fcc0cea1776605664625cc8a487ce2b1a28c167b248318dbd9c1e",
    "direct": "https://research.korea.ac.kr/front/attach/preview/be8921ad-90e5-40d0-bfdc-72250a716bd9",
    "inline": true
  },
  "106": {
    "pages": 7,
    "bytes": 7649017,
    "sha256": "73289b7b4a93135f34b59753a83f8f7cc51a01924b0a916c761f8e24d85d7867",
    "direct": "https://basw.co.uk/sites/default/files/2025-03/181372%20Generative%20AI%20and%20Social%20Work%20Practice%20Guidance_0.pdf",
    "inline": true
  },
  "108": {
    "pages": 98,
    "bytes": 1219926,
    "sha256": "b85c025219cc483f1e05427290660f7c6cffc7830bf2e9f5af46e4045e011d41",
    "path": "pdf/who-lmm-en.pdf",
    "license": "CC BY-NC-SA 3.0 IGO",
    "terms": "https://creativecommons.org/licenses/by-nc-sa/3.0/igo/",
    "direct": "https://iris.who.int/server/api/core/bitstreams/e9e62c65-6045-481e-bd04-20e206bc5039/content"
  },
  "108ko": {
    "pages": 98,
    "bytes": 794814,
    "sha256": "546ca09359e86c97bae94c389a7640d0ae07c7bca661a886cc7960641de30b6b",
    "path": "pdf/who-lmm-ko.pdf",
    "license": "CC BY-NC-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    "direct": "https://nibp.kr/files/attach/binaries/223480/911/273/b500a3232435ebd44f49455def2c2148"
  },
  "110": {
    "pages": 118,
    "bytes": 2447202,
    "sha256": "3417156b104aa32ef795491739b7790eefe5e6f83f2f15a95e3872c4693cb5c0",
    "path": "pdf/uk-ai-playbook.pdf",
    "license": "Open Government Licence v3.0",
    "terms": "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
    "direct": "https://assets.publishing.service.gov.uk/media/67a4cdea8259d52732f6adeb/AI_Playbook_for_the_UK_Government__PDF_.pdf"
  },
  "114": {
    "pages": 24,
    "bytes": 5405369,
    "sha256": "36b2258f636cae649c497bb0ee0a3972dd7af5b7e04cb1310c91f0c401af9898",
    "portal": "복지관 PDF 게시물"
  },
  "115": {
    "pages": 80,
    "bytes": 3952166,
    "sha256": "726e727b3acb488125dfbbd00f753ae4574ca6d5f8405c7957e5b2000fe74374",
    "direct": "https://ai-ethics-guide-2026.vercel.app/book/2026-ai-ethics-forum.pdf",
    "inline": true
  },
  "116": {
    "pages": 104,
    "bytes": 1437216,
    "sha256": "5634d159600be4bf2383e278491e627c4da045c5ef8b26ff853470b9baa3725e",
    "direct": "https://guide.jinbo.net/generative-ai/wp-content/uploads/sites/10/2025/12/시민사회를-위한-생성현-AI가이드.pdf",
    "inline": true,
    "usage": "별도 표시가 없으면 정보공유라이선스 2.0 허용 적용 (2쪽)"
  },
  "118": {
    "pages": 21,
    "bytes": 1533476,
    "sha256": "0c269b06931eda68f2d38fa30e361b0d33826c8afa1a09a90f9fbccc776896e8",
    "direct": "https://eiec.kdi.re.kr/policy/callDownload.do?num=287931&filenum=2"
  },
  "119": {
    "pages": 17,
    "bytes": 1412776,
    "sha256": "9b79bb7786f0d40a30641b24c4e188182ecc7efafa7acb92a2362add93ea8321",
    "direct": "https://eiec.kdi.re.kr/policy/callDownload.do?num=287931&filenum=3"
  }
};
