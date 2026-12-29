// 저장소 루트에서 node verify.mjs로 실행합니다. 원문 대조는 별도로 진행합니다.
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const data = ['data.js','institutions.js','sources.js','evidence.js'].map(f=>readFileSync(f,'utf8')).join('\n');
const {guides,groups,topics,sourceFiles,translatedPages,contrasts,additionalContrasts} =
  runInNewContext(data+'\n;({guides,groups,topics,sourceFiles,translatedPages,contrasts,additionalContrasts})');
const pdfs=new Set();
const docs=Object.keys(guides);
for(const [id,file] of Object.entries(sourceFiles)){
  assert(guides[id] || id==='108ko',id);
  assert(file.direct || file.path || id==='104',id);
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
  assert(ids.has(108),t.key+' WHO');
  for(const [a,b] of [contrasts[t.key],...(additionalContrasts[t.key]||[])]) assert(ids.has(a)&&ids.has(b),t.key+' 대조');
}
assert.deepEqual(seen,new Set(docs));
assert.deepEqual(new Set(docs.map(id=>guides[id].org)),new Set(Object.keys(groups)));
for(const id of docs) assert.equal(new URL(guides[id].url).protocol,'https:');
console.log(`검증 완료 · 기관 ${Object.keys(groups).length}곳 · 자료 ${docs.length}종 · 주제 ${topics.length}개 · 근거 ${topics.flatMap(t=>t.rows).length}건 · 저장 PDF ${pdfs.size}개`);
