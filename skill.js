// AI 스킬 화면의 안내입니다. 메뉴 이름과 이용 조건은 각 서비스의 공식 도움말에서 확인했습니다.
const skill={
  name:'welfare-ai-guide', version:'1.0', checked:'2026년 12월 31일',
  zip:'downloads/welfare-ai-guide.zip', text:'downloads/welfare-ai-guide.txt',
  site:'https://kijung4290.github.io/ai-guide-compare/',
  source:'https://github.com/kijung4290/ai-guide-compare/tree/main/skills/welfare-ai-guide'
};
const zipUrl=skill.site+skill.zip;
const install=folder=>[
  ['Windows PowerShell',`$zip = "$env:TEMP\\${skill.name}.zip"
Invoke-WebRequest ${zipUrl} -OutFile $zip -UseBasicParsing
Expand-Archive $zip "$HOME\\${folder.replace('/','\\')}" -Force`],
  ['Mac·Linux 터미널',`curl -L ${zipUrl} -o /tmp/${skill.name}.zip
mkdir -p ~/${folder}
unzip -o /tmp/${skill.name}.zip -d ~/${folder}`]
];
const zipFile={label:'스킬 ZIP 받기',href:skill.zip};
const textFile={label:'한 파일로 받기',href:skill.text};
const skillTools={
  claude:{
    name:'Claude', where:'웹·데스크톱 앱', plan:'무료 요금제부터 사용',
    file:zipFile,
    steps:['설정 → 기능에서 <b>코드 실행 및 파일 생성</b>을 켭니다. 새 설정 화면에서는 ‘파일 생성 및 편집’으로 보입니다.',
      '사이드바의 <b>플러그인 → 추가 → 플러그인 업로드</b>에서 받은 ZIP을 압축을 풀지 않고 올립니다.',
      '‘내 플러그인’에 welfare-ai-guide가 보이는지 확인합니다.'],
    use:'평소처럼 요청하면 내용에 맞춰 스킬을 불러옵니다. 불러오지 않으면 요청에 스킬 이름을 적어 주세요.',
    note:'사이드바에 플러그인 대신 ‘사용자 정의’가 보이면 <b>사용자 정의 → 스킬 → + → 스킬 만들기 → 스킬 업로드</b>를 누르세요. Team·Enterprise에서는 올린 스킬을 동료와 공유할 수 있습니다. Enterprise는 관리자가 스킬 기능을 켜야 합니다.',
    docs:[['Claude 도움말','https://support.claude.com/ko/articles/12512180']]
  },
  chatgpt:{
    name:'ChatGPT', where:'웹', plan:'Business·Enterprise·Healthcare·Edu',
    file:zipFile,
    steps:['사이드바에서 <b>플러그인</b>을 열고 <b>스킬</b> 탭을 고릅니다.',
      '<b>추가 → 컴퓨터에서 업로드</b>를 누르고 받은 ZIP을 올립니다.',
      '검사가 끝나면 바로 쓸 수 있습니다. ‘검토 필요’가 보이면 안내 내용을 확인하세요.'],
    use:'평소처럼 요청하거나 입력창에 <b>@</b>를 입력해 스킬을 고릅니다.',
    note:'무료·Plus 등 개인 요금제의 웹에서는 올리기 메뉴가 없을 수 있습니다. 데스크톱 앱에서는 ‘코덱스’ 안내의 폴더 설치를, 웹에서는 ‘설치 없이 쓰기’를 이용하세요.',
    docs:[['ChatGPT 도움말','https://help.openai.com/ko-kr/articles/20001066-skills-in-chatgpt']]
  },
  gemini:{
    name:'Gemini', where:'웹', plan:'만 18세 이상 개인 Google 계정',
    file:zipFile,
    steps:['받은 ZIP의 압축을 풉니다. <b>SKILL.md가 바로 보이는 welfare-ai-guide 폴더</b>를 찾아 두세요.',
      'gemini.google.com 사이드바에서 <b>맞춤설정 → 스킬</b>을 엽니다. 보이지 않으면 ‘더보기’를 먼저 누릅니다.',
      '<b>만들기 → 업로드</b>에서 그 폴더를 고르고, 내용을 확인한 뒤 <b>만들기</b>를 누릅니다.'],
    use:'평소처럼 요청하거나 입력창에 <b>/</b>를 입력해 스킬을 고릅니다. 바뀐 화면에서는 <b>@</b>를 씁니다.',
    note:'기관이나 학교에서 만든 Google 계정은 아직 쓸 수 없습니다. ‘설치 없이 쓰기’를 이용하세요. 모바일 앱에서는 파일을 올릴 수 없습니다.',
    docs:[['Gemini 도움말','https://support.google.com/gemini/answer/17094296?hl=ko'],['직장·학교 계정 전환 일정','https://support.google.com/gemini/answer/18560919?hl=ko']]
  },
  'claude-code':{
    name:'클로드 코드', where:'터미널·데스크톱', plan:'Claude Code를 쓰는 계정',
    commands:install('.claude/skills'),
    steps:['아래 명령을 터미널에 붙여 넣습니다. 내 컴퓨터의 모든 프로젝트에서 쓸 수 있습니다.',
      '클로드 코드를 새로 열고 <b>/</b>를 입력해 목록에 welfare-ai-guide가 보이는지 확인합니다.'],
    use:'<code>/welfare-ai-guide</code> 뒤에 요청을 적거나 평소처럼 요청합니다.',
    docs:[['클로드 코드 스킬 문서','https://code.claude.com/docs/en/skills']]
  },
  codex:{
    name:'코덱스', where:'CLI·IDE·ChatGPT 데스크톱', plan:'Codex를 쓰는 계정',
    commands:install('.agents/skills'),
    steps:['아래 명령을 터미널에 붙여 넣습니다.',
      '스킬이 보이지 않으면 코덱스를 다시 시작합니다.'],
    use:'코덱스에서는 <code>$welfare-ai-guide</code>, ChatGPT 데스크톱 앱에서는 <b>@</b>로 스킬을 고른 뒤 요청합니다.',
    docs:[['코덱스 스킬 문서','https://learn.chatgpt.com/docs/build-skills']]
  },
  others:{
    name:'그 밖의 도구', where:'Gemini CLI·Antigravity·Copilot', plan:'~/.agents/skills를 읽는 도구',
    commands:install('.agents/skills'),
    steps:['아래 명령을 한 번 실행하면 Gemini CLI, Antigravity, GitHub Copilot에서 함께 쓸 수 있습니다.',
      '도구를 새로 열고 스킬 목록을 확인합니다. Gemini CLI는 <code>/skills list</code>를 입력합니다.'],
    use:'Antigravity는 <code>/welfare-ai-guide</code>로 부릅니다. Gemini CLI와 Copilot에서는 스킬 이름을 넣어 요청하세요.',
    docs:[['Gemini CLI','https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md'],['Antigravity','https://antigravity.google/docs/skills'],['GitHub Copilot','https://docs.github.com/en/copilot/concepts/agents/about-agent-skills']]
  },
  file:{
    name:'설치 없이 쓰기', where:'파일 첨부가 되는 모든 AI', plan:'설치 권한이 없거나 기관 계정일 때',
    file:textFile,
    steps:['스킬 내용을 한 파일로 합친 텍스트를 받습니다.',
      'AI 대화창에 파일을 첨부하고 아래에서 만든 요청문을 함께 보냅니다.',
      '새 대화를 열 때마다 파일을 다시 첨부합니다. 프로젝트나 노트북 기능이 있으면 그곳에 넣어 두세요.'],
    use:'요청문 앞에 ‘첨부한 파일의 지침을 따라 줘’라고 적습니다.',
    docs:[]
  }
};
// 화면에서 고른 내용을 스킬에 전할 요청문으로 바꿉니다.
const skillTasks={
  policy:{name:'규정 전체 만들기',ask:'AI 활용 규정 초안을 만들어 줘.'},
  clause:{name:'조항 하나 만들기'},
  form:{name:'양식 만들기'},
  check:{name:'업무 점검하기',ask:'이 업무에 AI를 써도 되는지 점검해 줘.'},
  review:{name:'결과물 검토하기',ask:'AI로 만든 이 자료를 밖으로 내보내도 되는지 검토해 줘.'}
};
const agencyTypes=['종합사회복지관','노인복지관','장애인복지관','지역아동센터','지역자활센터','복지재단·협회','사회복지기관'];
const formKinds=['직원 자가점검표','AI 도구 도입 검토서','AI 활용 기록','이용자 안내문과 동의서','문제 보고서','AI 활용 표시 문구'];
function skillPrompt({tool,task,agency,topic,form,refs,detail}){
  const lines=[tool==='file'?'첨부한 파일의 지침을 따라 줘.':skill.name+' 스킬을 사용해 줘.'];
  const closed=(agency.charCodeAt(agency.length-1)-0xAC00)%28;
  lines.push(`우리 기관은 ${agency}${closed?'이야':'야'}.`);
  lines.push(task==='clause'?`‘${topic}’ 조항 초안을 만들어 줘.`:task==='form'?`‘${form}’ 양식 초안을 만들어 줘.`:skillTasks[task].ask);
  const making=task==='policy'||task==='clause';
  if(refs.length&&(making||task==='form'))lines.push(`참고할 기관: ${refs.join(', ')}`);
  if(task==='form')lines.push('우리 기관에서 정해야 할 내용은 빈칸으로 남겨 줘.');
  if(making)lines.push('기관마다 기준이 다른 부분은 먼저 비교해서 보여 주고, 정해지지 않은 내용은 빈칸으로 남겨 줘.');
  if(detail)lines.push((task==='review'?'자료 설명: ':task==='check'?'하려는 일: ':'우리 기관 상황: ')+detail);
  else if(task==='check')lines.push('하려는 일: [업무와 들어가는 정보의 종류를 적어 주세요. 실제 이용자 정보는 적지 마세요.]');
  else if(task==='review')lines.push('자료 설명: [어디에 쓸 자료인지 적고, 개인정보를 지운 내용을 붙여 주세요.]');
  return lines.join('\n');
}
