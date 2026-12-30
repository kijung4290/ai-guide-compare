// 비교 자료에서 스킬의 근거 파일을 만들고 내려받을 파일을 묶습니다.
// 자료나 스킬 본문을 고친 뒤 저장소 루트에서 node build-skill.mjs를 실행합니다.
import {readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync} from 'node:fs';
import {crc32} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {runInNewContext} from 'node:vm';

const dir='skills/welfare-ai-guide/';
const read=file=>readFileSync(file,'utf8').replaceAll('\r\n','\n');
const written=['references/policy-draft.md','references/work-check.md','references/forms-draft.md'];
const generated=/^(evidence-[a-z]+|sources)\.md$/;

function load(){
  const code=['data.js','institutions.js','sources.js','evidence.js','welfare.js','forms.js','differences.js','skill.js'].map(read).join('\n');
  return runInNewContext(code+'\n;({guides,groups,topics,sourceFiles,translatedPages,contrasts,additionalContrasts,forms,uses,differences,careOrgs,skill})');
}
const site=load();
const {guides,groups,topics,sourceFiles,translatedPages,contrasts,additionalContrasts,forms,uses,differences,careOrgs,skill}=site;
const label=id=>groups[guides[id].org][0]+(guides[id].badge?` (${guides[id].badge})`:sourceFiles[id]?.press?' (보도자료)':'');

function place(id,pages,key){
  const file=sourceFiles[id];
  if(!file)return pages;
  const text=`${file.press?'보도자료 PDF':id===108?'영문 PDF':'PDF'} ${pages}쪽`;
  return id===108?`${text}, 한국어판 ${translatedPages[key]||pages}쪽`:text;
}
function evidence(t){
  const line=([id,pages,kind,title,body,article])=>
    `- **${label(id)}** · 자료 ${id} · ${place(id,pages,t.key)}${article?` · ${article}`:''}\n  [${kind}] ${title}. ${body}`;
  const care=t.rows.filter(r=>careOrgs.includes(guides[r[0]].org));
  const rest=t.rows.filter(r=>!careOrgs.includes(guides[r[0]].org));
  const notes=[contrasts[t.key],...(additionalContrasts[t.key]||[])].map(([, ,note])=>`- ${note}`);
  const pairs=differences.filter(d=>d[0]===t.key).map(([,a,b,question,left,right])=>
    `- ${question}\n  - ${label(a)} (자료 ${a}): ${left}\n  - ${label(b)} (자료 ${b}): ${right}`);
  return `# ${t.name} 근거

${t.question}

**공통 원칙** (편집한 요약): ${t.common}

자료 번호의 제목과 원문 주소는 \`sources.md\`에 있다. PDF 쪽수는 표지를 1쪽으로 센다. 대괄호는 편집상 분류이며 법적 효력을 뜻하지 않는다.

## 복지·돌봄 자료

${care.map(line).join('\n')}

## 다른 분야 자료

${rest.map(line).join('\n')}

## 기관마다 다른 점

${[...notes,...pairs].join('\n')}
`;
}
function sources(){
  const ids=Object.keys(guides).map(Number);
  const order=[...ids.filter(id=>careOrgs.includes(guides[id].org)),...ids.filter(id=>!careOrgs.includes(guides[id].org))];
  const doc=id=>{
    const g=guides[id];
    return `- **자료 ${id}** ${label(id)}, 「${g.title}」${g.original?` (${g.original})`:''}, ${g.date}, 대상: ${g.user}\n  ${g.url}${g.summary||g.note?`\n  ${g.summary||g.note}`:''}`;
  };
  const form=f=>`- **${f.name}** · ${label(f.id)} · ${uses[f.use]} · ${f.type} · ${f.pages?`PDF ${f.pages}쪽`:f.place}\n  ${f.text}\n  ${f.url||guides[f.id].url}`;
  return `# 자료 목록

${skill.checked}에 확인한 공개 자료 ${ids.length}종이다. 규정에 인용하기 전에 원문이 개정됐는지 확인한다.

## 원문 자료

${order.map(doc).join('\n')}

## 기관이 공개한 양식과 예시 ${forms.length}건

발행 기관의 이용 조건을 따른다. 그대로 옮기지 말고 원문을 열어 확인하도록 안내한다.

${forms.map(form).join('\n')}
`;
}
function body(){
  const rows=topics.map(t=>`| ${t.name} | \`references/evidence-${t.key}.md\` | ${t.question} |`);
  const block=`<!-- 자동 생성 시작 -->\n| 주제 | 파일 | 답할 수 있는 질문 |\n|---|---|---|\n${rows.join('\n')}\n\n확인한 날: ${skill.checked}\n<!-- 자동 생성 끝 -->`;
  const text=read(dir+'SKILL.md');
  const pattern=/<!-- 자동 생성 시작 -->[\s\S]*<!-- 자동 생성 끝 -->/;
  if(!pattern.test(text))throw Error('SKILL.md의 자동 생성 구역을 찾지 못했습니다.');
  return text.replace(pattern,()=>block);
}
// 압축하지 않고 시각을 고정해, 내용이 같으면 언제 만들어도 같은 파일이 나옵니다.
function zip(files){
  const parts=[],index=[];
  let offset=0;
  for(const [path,text] of files){
    const name=Buffer.from(path), data=Buffer.from(text);
    const head=Buffer.alloc(26);
    head.writeUInt16LE(20,0);
    head.writeUInt16LE(0x800,2);
    head.writeUInt16LE(0,4);
    head.writeUInt16LE(0,6);
    head.writeUInt16LE((2026-1980)<<9|12<<5|30,8);
    head.writeUInt32LE(crc32(data),10);
    head.writeUInt32LE(data.length,14);
    head.writeUInt32LE(data.length,18);
    head.writeUInt16LE(name.length,22);
    const tail=Buffer.alloc(14);
    tail.writeUInt32LE(offset,10);
    parts.push(Buffer.from('PK\x03\x04','latin1'),head,name,data);
    index.push(Buffer.from('PK\x01\x02\x14\x00','latin1'),head,tail,name);
    offset+=30+name.length+data.length;
  }
  const directory=Buffer.concat(index);
  const end=Buffer.alloc(18);
  end.writeUInt16LE(files.length,4);
  end.writeUInt16LE(files.length,6);
  end.writeUInt32LE(directory.length,8);
  end.writeUInt32LE(offset,12);
  return Buffer.concat([...parts,directory,Buffer.from('PK\x05\x06','latin1'),end]);
}
export function outputs(){
  const files=new Map([['SKILL.md',body()]]);
  for(const file of written)files.set(file,read(dir+file));
  for(const t of topics)files.set(`references/evidence-${t.key}.md`,evidence(t));
  files.set('references/sources.md',sources());
  const list=[...files];
  const single=`이 파일은 사회복지기관 AI 가이드 스킬(${skill.name} ${skill.version})을 하나로 합친 것입니다.
AI 대화에 첨부하고 "첨부한 파일의 지침을 따라 줘"라고 요청하세요. 실제 이용자 정보는 입력하지 마세요.
${skill.site}

${list.map(([path,text])=>`========== 파일: ${path} ==========\n\n${path==='SKILL.md'?text.replace(/^---\n[\s\S]*?\n---\n+/,''):text}`).join('\n')}`;
  return {
    files,
    sources:new Map(list.map(([path,text])=>[dir+path,text])),
    downloads:new Map([[skill.zip,zip(list.map(([path,text])=>[`${skill.name}/${path}`,text]))],[skill.text,Buffer.from(single)]])
  };
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
  const {sources:texts,downloads}=outputs();
  for(const name of readdirSync(dir+'references'))
    if(generated.test(name)&&!texts.has(dir+'references/'+name))unlinkSync(dir+'references/'+name);
  for(const [path,text] of texts)writeFileSync(path,text);
  mkdirSync('downloads',{recursive:true});
  for(const [path,data] of downloads){
    writeFileSync(path,data);
    console.log(path,data.length.toLocaleString('ko-KR')+'바이트');
  }
  console.log(`스킬 파일 ${texts.size}개`);
}
