// 저장소 루트에서 node verify.mjs로 실행합니다. 원문 대조는 별도로 진행합니다.
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import {outputs} from './build-skill.mjs';
const data = ['data.js','institutions.js','sources.js','evidence.js','welfare.js','forms.js','differences.js','skill.js'].map(f=>readFileSync(f,'utf8')).join('\n');
const {guides,groups,topics,sourceFiles,translatedPages,contrasts,additionalContrasts,forms,uses,differences,pairings,careOrgs,skill,skillTools,skillTasks,agencyTypes,formKinds,skillPrompt} =
  runInNewContext(data+'\n;({guides,groups,topics,sourceFiles,translatedPages,contrasts,additionalContrasts,forms,uses,differences,pairings,careOrgs,skill,skillTools,skillTasks,agencyTypes,formKinds,skillPrompt})');
const pdfs=new Set();
const docs=Object.keys(guides);
for(const [id,file] of Object.entries(sourceFiles)){
  assert(guides[id] || id==='108ko',id);
  assert(file.direct || file.path || (file.portal && guides[id]?.url),id);
  assert(file.pages>0 && file.bytes>0 && /^[a-f0-9]{64}$/.test(file.sha256),id);
  if(file.direct) assert.equal(new URL(file.direct).protocol,'https:');
  if(!file.path) continue;
  assert(file.license && file.terms,id);
  assert(!pdfs.has(file.path),file.path);
  pdfs.add(file.path);
  const bytes=readFileSync(file.path);
  assert.equal(bytes.length,file.bytes,file.path);
  assert.equal(bytes.subarray(0,5).toString(),'%PDF-',file.path);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),file.sha256,file.path);
}
assert.deepEqual(pdfs,new Set(readdirSync('pdf').map(f=>'pdf/'+f)));
function checkPages(id,pages,key){
  assert(/^\d+(?:–\d+)?(?:, \d+(?:–\d+)?)*$/.test(pages),key+' '+pages);
  for(const range of pages.split(', ')){
    const [from,to=from]=range.split('–').map(Number);
    assert(1<=from && from<=to && to<=sourceFiles[id].pages, id+' '+key+' '+range);
  }
}
const seen=new Set();
const keys=new Set();
for(const f of forms){
  const g=guides[f.id];
  assert(g && Number.isInteger(f.id),f.key+' 문서 번호');
  assert(/^[a-z0-9-]+$/.test(f.key)&&!keys.has(f.key),f.key);
  keys.add(f.key);
  assert(f.name&&f.type&&f.text&&Object.hasOwn(uses,f.use)&&f.use!=='all',f.key);
  const file=sourceFiles[f.id];
  if(file) {
    assert(f.pages&&!f.place,f.key);
    checkPages(f.id,f.pages,f.key);
    assert(file.path||file.direct||f.url,f.key+' 열기 주소');
  } else assert(f.place&&!f.pages&&(f.anchor||f.url),f.key);
  if(f.url)assert.equal(new URL(f.url).protocol,'https:');
}
for(const t of topics){
  const ids=new Set();
  for(const [id,location,kind,title,body] of t.rows){
    assert(guides[id] && !ids.has(id),t.key+' '+id);
    assert(location && kind && title && body,t.key+' '+id);
    ids.add(id);
    seen.add(String(id));
    if(sourceFiles[id]) checkPages(id,location,t.key);
    if(id===108) checkPages('108ko',translatedPages[t.key]||location,t.key);
  }
  for(const id of [108,114,115])assert(ids.has(id),t.key+' '+id);
  for(const [a,b] of [contrasts[t.key],...(additionalContrasts[t.key]||[])]) assert(ids.has(a)&&ids.has(b),t.key+' 대조');
}
assert.deepEqual(seen,new Set(docs));
const pairs=new Set();
for(const [key,a,b,question,left,right] of differences){
  const t=topics.find(t=>t.key===key);
  for(const id of [a,b])assert(t?.rows.some(r=>r[0]===id),key+' 근거 누락 '+id);
  const orgs=[guides[a].org,guides[b].org].sort();
  assert.notEqual(...orgs);
  assert(question&&left&&right&&left!==right,question);
  const pair=key+' '+orgs.join(' ');
  assert(!pairs.has(pair),pair);
  pairs.add(pair);
  const reverse=pairings(guides[b].org,'').find(p=>p.t===t&&p.first===b&&p.second===a);
  assert(reverse?.texts[b]===right&&reverse?.texts[a]===left,pair);
}
for(const first of Object.keys(groups)){
  assert(pairings(first,'').length>0,first+' 대표 비교 누락');
  for(const second of Object.keys(groups)){
    if(first===second)continue;
    const expected=topics.filter(t=>[first,second].every(org=>t.rows.some(r=>guides[r[0]].org===org)));
    const actual=pairings(first,second);
    assert.equal(actual.length,expected.length);
    assert(expected.every(t=>actual.some(p=>p.t===t&&guides[p.first].org===first&&guides[p.second].org===second)),first+' '+second);
  }
}
console.log(`기관별 특징 ${pairs.size}쌍 · 모든 기관 조합 검증 완료`);
assert.deepEqual(new Set(docs.map(id=>guides[id].org)),new Set(Object.keys(groups)));
for(const id of docs){
  assert.equal(new URL(guides[id].url).protocol,'https:');
  for(const [url] of guides[id].resources||[])assert.equal(new URL(url).protocol,'https:');
}
const count=topics.flatMap(t=>t.rows).length;
for(const file of ['README.md','index.html']){
  const text=readFileSync(file,'utf8');
  const orgCount=Object.keys(groups).length;
  const numbers=[`근거 ${count}건`,`${forms.length}건`,`자료 ${docs.length}종`,`${topics.length}개 주제`,
    file==='index.html'?`${orgCount}개 기관`:`기관 ${orgCount}곳`];
  for(const phrase of numbers){
    assert(text.includes(phrase),file+' 집계 '+phrase);
  }
}
// 스킬이 비교 자료와 어긋나지 않았는지, 안내한 파일이 모두 있는지 확인합니다.
const built=outputs();
const same='node build-skill.mjs를 다시 실행하세요: ';
for(const [path,text] of built.sources)assert.equal(readFileSync(path,'utf8').replaceAll('\r\n','\n'),text,same+path);
for(const [path,bytes] of built.downloads){
  const file=readFileSync(path);
  assert(path.endsWith('.txt')?file.toString().replaceAll('\r\n','\n')===bytes.toString():file.equals(bytes),same+path);
}
const folder='skills/'+skill.name;
assert.deepEqual(new Set(readdirSync(folder+'/references').map(f=>'references/'+f)),new Set([...built.files.keys()].filter(f=>f!=='SKILL.md')));
const main=built.files.get('SKILL.md');
const front=main.match(/^---\nname: ([a-z0-9-]{1,64})\ndescription: (.+)\n/);
assert.equal(front?.[1],skill.name);
assert(front[2].length<=1024&&!/: | #|[<>]/.test(front[2]),'스킬 설명');
assert(main.includes(`version: "${skill.version}"`),'스킬 버전');
for(const [path,text] of built.files){
  for(const [,name] of text.matchAll(/`(?:references\/)?([a-z-]+\.md)`/g))
    assert(name==='our-rules.md'||built.files.has('references/'+name),path+' 없는 파일 '+name);
  assert(!/undefined|\[object/.test(text),path);
}
for(const id of careOrgs)assert(groups[id],id);
for(const [key,t] of Object.entries(skillTools)){
  assert(t.name&&t.where&&t.plan&&t.use&&t.steps.length&&(t.file||t.commands),key);
  if(t.file)assert(built.downloads.has(t.file.href),key);
  for(const [,url] of t.docs)assert.equal(new URL(url).protocol,'https:');
  for(const task of Object.keys(skillTasks))for(const agency of agencyTypes){
    const text=skillPrompt({tool:key,task,agency,topic:topics[0].name,form:formKinds[0],refs:['가'],detail:''});
    assert(!text.includes('undefined')&&text.includes(agency),key+' '+task);
  }
}
console.log(`AI 스킬 ${skill.version} · 파일 ${built.files.size}개 · 안내 ${Object.keys(skillTools).length}가지`);
console.log(`양식·예시 ${forms.length}건`);
console.log(`검증 완료 · 기관 ${Object.keys(groups).length}곳 · 자료 ${docs.length}종 · 주제 ${topics.length}개 · 근거 ${topics.flatMap(t=>t.rows).length}건 · 저장 PDF ${pdfs.size}개`);
