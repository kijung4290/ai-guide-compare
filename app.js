const $ = selector => document.querySelector(selector);
const icon = (key, size=19) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${drawings[key]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.replaceWith(document.createRange().createContextualFragment(icon(el.dataset.icon))));
const main = $('#main'), dialog = $('dialog'), input = $('#query'), results = $('#results');
const all = [...Object.keys(welfareGroups),...Object.keys(groups).filter(id=>!welfareGroups[id])];
const orgOf = row => guides[row[0]].org;
const orgs = rows => [...new Set(rows.map(orgOf))];
const allRows = topics.flatMap(t=>t.rows);
const orgName = id => groups[id][0];
const mark = id => `<span class="mark" style="--org:${groups[id][2]}">${icon(groups[id][1],21)}</span>`;
const publisher = id => `<span class="publisher">${mark(id)}<b>${orgName(id)}</b></span>`;
for (const [id,g] of Object.entries(guides)) { g.id=id; g.source=sourceFiles[id]; }
const viewerUrl = (docId, page=1, allPages='') =>
  `viewer.html?doc=${encodeURIComponent(docId)}&page=${parseInt(page,10)||1}${allPages&&allPages.includes(',')?'&pages='+encodeURIComponent(allPages):''}`;
const noRedistribute = g => Boolean(g.source && !g.source.path && !g.source.usage);
const redistributionBadge = g => !g.source ? ''
  : g.source.path ? '<span class="kind green">쪽 바로 이동</span> '
  : noRedistribute(g) ? '<span class="kind gray">재배포 미허용·미확인</span> '
  : '';
const locationText = ([id,page]) => {
  const file=sourceFiles[id];
  if (!file) return page;
  return `${file.press?'보도자료':id===108?'영문 PDF':'PDF'} ${page}쪽`;
};
const metadata = g=>[g.date,g.country||'한국',g.user,g.source?.press?'보도자료 기준':''].filter(Boolean).join(' · ');
const badge = g=>g.badge?`<span class="kind ${g.badge==='초안'?'gold':'purple'}">${g.badge}</span> `:'';
const international=additions.filter(g=>g.country!=='한국').map(g=>g.org);
const presets={
  '전체 기관':all,
  '복지·돌봄': careOrgs,
  '국내':all.filter(id=>!international.includes(id)),
  '해외·국제':international,
  '추가 기관':Object.keys(welfareGroups)
};
$('.presets').innerHTML=Object.entries(presets).map(([label,ids])=>`<button data-set="${label}">${label}<span>${ids.length}</span></button>`).join('');
const external = (url,text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ${icon('out',15)}</a>`;
const total = n => `<span class="total">${n}</span>`;
const guideList = Object.keys(guides).sort((a,b)=>guides[b].date.localeCompare(guides[a].date));
const formats={all:'전체',stored:'직접 다운로드',publisher:'발행처 PDF',web:'웹·그림·전자책'};
const formatOf = g=>g.source?.path?'stored':g.source?'publisher':'web';
let view, topic, selected, format;
let focusOrg,peer;
let tool,task,agency=agencyTypes[0],formKind=formKinds[0],situation='';
const isLibrary = v=>v==='library'||v==='forms';
const distinctLink = (id,label='기관별 특징')=>`<button data-distinct="${id}" aria-label="${orgName(id)} 특징 조항 보기">${icon('split',15)}${label}</button>`;

function readState() {
  const p = new URLSearchParams(location.hash.slice(1));
  view = ['map','library','forms','distinct','skill'].includes(p.get('view')) ? p.get('view') : 'compare';
  format = Object.hasOwn(view==='forms'?uses:formats,p.get('format'))?p.get('format'):'all';
  topic = topics.find(t=>t.key===p.get('topic')) || topics[0];
  selected = all.filter(id=>p.get('org')?.split(',').includes(id));
  if (!selected.length) selected = all;
  focusOrg=all.includes(p.get('focus'))?p.get('focus'):selected[0];
  peer=all.includes(p.get('peer'))&&p.get('peer')!==focusOrg?p.get('peer'):'';
  tool=Object.hasOwn(skillTools,p.get('ai'))?p.get('ai'):'claude';
  task=Object.hasOwn(skillTasks,p.get('task'))?p.get('task'):'policy';
}
function change(newView, newTopic=topic, ids=selected, newFormat='all') {
  view=newView; topic=newTopic; selected=ids;
  format=newFormat;
  const hash = view==='distinct'
    ? '#view=distinct&focus='+focusOrg+(peer?'&peer='+peer:'')
    : '#view='+view+'&topic='+topic.key+(ids.length===all.length?'':'&org='+ids.join(','))+(format==='all'?'':'&format='+format)
      +(view==='skill'?'&ai='+tool+'&task='+task:'');
  if (hash!==location.hash) history.pushState(null,'',hash);
  render();
}
const inScope = row=>selected.includes(orgOf(row));
function filterButton() {
  return `<div class="filters">${selected.length<all.length?'<button class="reset" data-reset>초기화</button>':''}
    <button class="raised" data-filter>${icon('sliders',17)}기관 선택${selected.length<all.length?total(selected.length):''}</button></div>`;
}
const kindClass = kind => ({제한:'red',주의:'gold',권고:'green',실무:'purple',예시:'purple'}[kind]||'blue');
const pressOnly = id => Object.values(guides).filter(g=>g.org===id).every(g=>g.source?.press);
function record(row) {
  const [id,,kind,title,body] = row;
  return `<button class="record" data-source="${id}">
    ${publisher(orgOf(row))}
    <span class="description"><span class="line">${badge(guides[id])}<span class="kind ${kindClass(kind)}">${kind}</span><b>${title}</b></span><span>${guides[id].edition?`<b>${guides[id].edition} · </b>`:''}${body}</span></span>
    <span class="source">${locationText(row)} ${icon('next',16)}</span></button>`;
}
function comparison() {
  const rows=topic.rows.filter(inScope);
  const notes=[contrasts[topic.key],...(additionalContrasts[topic.key]||[])].filter(([a,b])=>[a,b].every(id=>rows.some(r=>r[0]===id)));
  return `<aside class="panel">
    <h2>비교 주제 ${total(topics.length)}</h2>
    <div class="topic-list">${topics.map(t=>`<button data-topic="${t.key}" aria-pressed="${t===topic}">${icon(t.icon,20)}${t.name}${selected.length===all.length?icon('next',16):total(orgs(t.rows.filter(inScope)).length)}</button>`).join('')}</div>
    <button class="method" data-method>${icon('info',17)}비교 기준 알아보기</button>
  </aside>
  <section class="panel detail">
    <div class="heading"><h2>${topic.name}</h2>${filterButton()}</div>
    <div class="common"><img alt="" src="icon-approve.png">
      <div><h3>공통 원칙</h3><p>${topic.common}</p></div>
    </div>
    <div class="differences"><h3>기관별 차이 ${total(orgs(rows).length+'곳')}</h3><span>${icon('file',15)}항목을 누르면 근거를 볼 수 있어요</span></div>
    ${selected.length<all.length?`<div class="notice">공통 원칙은 전체 자료 기준입니다. 선택한 ${selected.length}곳 중 이 주제에서 비교한 곳은 ${orgs(rows).length}곳입니다.</div>`:''}
    ${rows.map(record).join('')||'<div class="empty">선택한 기관에서 이 주제로 정리한 내용이 없습니다.<button class="reset" data-reset>전체 기관 보기</button></div>'}
    ${notes.length?`<div class="contrast"><h3>${icon('compare')} 함께 읽어 볼 차이</h3>${notes.map(([, ,note])=>`<p>${note}</p>`).join('')}</div>`:''}
    ${rows.length?skillBanner(`‘${topic.name}’ 조항을 우리 기관에 맞게 만들기`,'clause'):''}
  </section>`;
}
function matrix() {
  return `<section class="panel wide"><div class="heading"><h2>기관별 주제 비교표</h2>${filterButton()}</div>
    <p class="hint">기관명을 누르면 그 기관의 특징 조항을, 숫자를 누르면 해당 주제의 원문 근거를 볼 수 있습니다. 숫자와 색의 진하기는 규제 강도가 아니라 이 페이지에서 정리한 문서 수(1~3종)입니다.</p>
    <div class="tablebox"><table><thead><tr><th>발행 기관</th>${topics.map(t=>`<th><button data-topic="${t.key}">${icon(t.icon)}${t.name}</button></th>`).join('')}</tr></thead>
    <tbody>${selected.map(id=>`<tr><th><button class="matrix-org" data-distinct="${id}" aria-label="${orgName(id)} 특징 조항 보기">${publisher(id)}${icon('next',14)}</button>${id==='sasw'?badge(guides[115]):id==='civil'?badge(guides[116]):pressOnly(id)?'<span class="kind gold">보도자료</span>':''}</th>${topics.map(t=>{
      const rows=t.rows.filter(r=>orgOf(r)===id);
      return `<td>${rows.length?`<button class="cell level${rows.length}" data-cell="${t.key}" data-org="${id}" aria-label="${orgName(id)} ${t.name} ${rows.length}건">${rows.length}</button>`:'–'}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="hint">– 표시는 확인한 자료에서 이 주제의 근거를 따로 싣지 않은 칸입니다. 기관의 허용·금지 여부를 뜻하지 않습니다. 한국보건복지인재원과 법원행정처는 보도자료 범위만 다룹니다.</p></section>`;
}
const translationUrl='https://nibp.kr/board/post?bbsOid=30&bbsPstOid=10273911&menuCd=BOARD30';
const downloadIcon='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>';
function sourceNote(g) {
  const notes=[g.summary||g.note];
  if(g.org==='pipc') notes.push('안내서 무단 전재 금지 · 인용 시 출처 표시');
  if(noRedistribute(g)) notes.push(g.source.inline
    ? '재배포가 허용되지 않았거나 확인되지 않아 내장 PDF 뷰어 대신 기존 방식대로 발행처 PDF로 연결합니다.'
    : '재배포가 허용되지 않았거나 확인되지 않아 PDF 해당 쪽 바로 이동을 지원하지 않으며, 기존 방식대로 발행처에서 내려받아 확인합니다.');
  if(g.source?.inline) notes.push('PDF를 연 뒤 브라우저의 다운로드 버튼으로 저장하세요.');
  return notes.filter(Boolean).map(n=>`<small class="note">${n}</small>`).join('');
}
function fileInfo(g) {
  if(!g.source) return '';
  const files=g.org==='who' ? [['한국어 번역본',sourceFiles['108ko']],['영문 원본',g.source]] : [[g.source.press?'보도자료':'PDF',g.source]];
  return `<details class="file-info"><summary>파일 정보${g.source.license?' · 이용 조건':''}</summary>
    ${files.map(([name,file])=>`<div>${name} · ${file.pages}쪽 · ${file.bytes.toLocaleString('ko-KR')}바이트
      · ${file.license?external(file.terms,file.license):usage(g)}
      <code>SHA-256 ${file.sha256}</code></div>`).join('')}</details>`;
}
function links(g,pages,t) {
  const file=g.source;
  const actions=(g.resources||[]).map(([url,label])=>external(url,label));
  if(!file) {
    if(g.org==='nurim'&&pages) actions.unshift(external(nurimSupport+'#page/'+pages.match(/\d+/)[0],'부록 근거 보기'));
    return `<div class="links">${actions.join('')}${external(g.url,g===guides[8]?'그림 원문 보기':'발행처 웹 원문')}</div>`;
  }
  function local(docId,f,label,position) {
    const name=label+'PDF';
    const jumps=position
      ? position.split(', ').map(range=>external(viewerUrl(docId,range,position),label+range+'쪽 바로 보기')).join('')
      : external(viewerUrl(docId,1),name+' 바로 보기');
    actions.push(`<div class="edition"><a href="${f.path}" download aria-label="${g.title} ${name} 다운로드">${downloadIcon}${name} 다운로드</a>${jumps}</div>`);
  }
  if (g.org==='who') {
    local('108ko',sourceFiles['108ko'],'한국어 ',t?translatedPages[t.key]||pages:null);
    local('108',file,'영문 ',pages);
    actions.push(external(translationUrl,'번역본 발행처'));
  } else if(file.path) {
    local(g.id,file,file.press?'보도자료 ':'',pages);
  } else if(file.direct) {
    const dest=file.inline&&pages?file.direct+'#page='+parseInt(pages,10):file.direct;
    actions.push(external(dest,file.inline?'발행처 PDF 열기':file.press?'보도자료 PDF 다운로드':'발행처 PDF 다운로드'));
  }
  if(g.url!==file.direct) actions.push(external(g.url,file.portal||(g.org==='sasw'?'토론회 자료집':'발행처 바로가기')));
  return `<div class="links">${actions.join('')}</div>`;
}
function usage(g){
  if(g.org==='pipc') return '무단 전재 금지 · 인용 시 출처 표시';
  if(g.source?.license) return external(g.source.terms,g.source.license);
  return g.source?.usage||'복제·수정·배포 조건은 발행처에 확인하세요.';
}
function relatedForms(id) {
  const count=forms.filter(f=>f.id===Number(id)).length;
  return count?`<button data-forms="${id}">${icon('checkfile',15)}양식·예시 ${count}건</button>`:'';
}
function formCard(f){
  const g=guides[f.id], file=g.source;
  const place=f.pages?`PDF ${f.pages}쪽`:f.place;
  const dest=f.url||(f.anchor?g.url+'#'+f.anchor:
    file?.path?viewerUrl(String(f.id),f.pages):
    file?.inline?file.direct+'#page='+parseInt(f.pages,10):file.direct);
  const label=f.link||(f.anchor?'웹에서 보기':file?.path?`${parseInt(f.pages,10)}쪽 바로 보기`:file?.inline?`${parseInt(f.pages,10)}쪽 열기`:'발행처 PDF 받기');
  return `<section class="form-card" id="form-${f.key}" tabindex="-1">
    <div class="form-by">${publisher(g.org)}${badge(g)||redistributionBadge(g)}</div>
    <h3>${f.name}</h3>
    <small class="form-meta">${uses[f.use]} · ${f.type} · ${place}</small>
    <p>${f.text}</p>
    <div class="form-bottom"><small>이용 조건 · ${usage(g)}${noRedistribute(g)?' (재배포 미허용·미확인 · 발행처 연결)':''}</small>
      <div class="links">${external(dest,label)}${external(g.url,f.id===114?'PDF 게시물':f.id===115?'토론회 자료집':'발행처 안내')}</div>
    </div></section>`;
}
function pickInstitutions(id,other='',control=''){
  focusOrg=id;
  peer=id===other?'':other;
  change('distinct');
  if(control) $('#'+control).focus({preventScroll:true});
  else {
    main.scrollIntoView({block:'start'});
    main.focus({preventScroll:true});
  }
}
function pairColumn(pair,id,primary){
  const org=guides[id].org;
  const rows=pair.t.rows.filter(r=>peer?orgOf(r)===org:r[0]===id);
  const multi=rows.length>1;
  const evidence=rows.map(row=>{
    const [doc,,kind]=row,g=guides[doc];
    return `<button class="paired-clause" data-evidence="${doc}" data-key="${pair.t.key}">
      <span class="clause-type">${badge(g)}${g.source?.press?'<span class="kind gold">보도자료</span>':''}<span class="kind ${kindClass(kind)}">${kind}</span>${g.edition?g.edition+' · ':''}${row[3]}</span>
      ${multi&&!g.edition?`<small class="clause-doc">${g.title}</small>`:''}
      <span>${pair.texts[doc]||row[4]}</span>
      <span class="clause-source">${icon('file',15)} ${locationText(row)} · 근거 보기 ${icon('next',15)}</span></button>`;
  }).join('');
  return `<div class="pair-column ${primary?'primary':''}">${publisher(org)}${evidence}</div>`;
}
function distinctView(){
  const entries=pairings(focusOrg,peer);
  const options=(current,exclude='')=>all.filter(id=>id!==exclude).map(id=>`<option value="${id}" ${current===id?'selected':''}>${orgName(id)}${id==='sasw'?' (초안)':''}</option>`).join('');
  return `<section class="panel wide">
    <div class="heading"><h2>기관별 특징 조항</h2><button class="reset" data-method>${icon('info',16)}비교 기준</button></div>
    <p class="hint">같은 주제에서 기관마다 다르게 정한 대상, 시점, 절차를 비교합니다. 다른 기관에도 비슷한 조항이 있을 수 있습니다.</p>
    <div class="pair-controls">
      <label>기준 기관<select id="focus-org">${options(focusOrg)}</select></label>
      <button class="raised swap" data-swap title="두 기관 바꾸기" aria-label="두 기관 바꾸기" ${peer?'':'disabled'}>⇄</button>
      <label>비교 기관<select id="peer-org"><option value="">주제별 추천 기관</option>${options(peer,focusOrg)}</select></label>
    </div>
    <div class="pair-status" aria-live="polite"><h3>${peer?'두 기관에서 확인한 주제':'대표 비교'} ${total(entries.length+(peer?'개':'건'))}</h3>
      ${peer?`<div class="pair-actions"><button class="reset" data-map-pair>${icon('matrix',15)}두 기관 비교표 보기</button><button class="reset" data-suggest>추천 비교로 돌아가기</button></div>`:'<small>비교 기관을 직접 고르면 공통 주제를 모두 볼 수 있어요.</small>'}</div>
    ${entries.map(p=>`<section class="pair"><div class="pair-title"><span class="kind blue">${p.t.name}</span><h3>${p.question}</h3></div>
      <div class="pair-grid">${pairColumn(p,p.first,true)}${pairColumn(p,p.second,false)}</div>
      ${peer?'':`<button class="pair-more" data-peer="${guides[p.second].org}">두 기관의 공통 주제 모두 보기 ${icon('next',15)}</button>`}</section>`).join('')||
      '<div class="empty">현재 수록된 근거 중 두 기관이 함께 다룬 주제가 없습니다. 다른 비교 기관을 선택해 보세요.</div>'}
    ${skillBanner(peer?'두 기관을 참고해 우리 기관 규정 만들기':orgName(focusOrg)+' 자료를 참고해 우리 기관 규정 만들기','policy',peer?[focusOrg,peer]:[focusOrg])}
  </section>`;
}
function skillBanner(title,job,ids){
  return `<div class="skill-banner">${icon('layers',23)}<div><b>${title}</b><small>비교한 근거를 담은 AI 스킬로 초안을 쓰고, 기관에서 검토해 완성하세요.</small></div>
    <button data-skill="${job}" ${ids?`data-orgs="${ids.join(',')}"`:''}>스킬로 이어가기 ${icon('next',16)}</button></div>`;
}
function toolGuide(){
  const t=skillTools[tool];
  return `<div class="tool-guide">
    <div class="tool-head"><div><h4>${t.name}</h4><small>${t.where} · ${t.plan}</small></div>
      ${t.file?`<div class="links"><a href="${t.file.href}" download>${downloadIcon}${t.file.label}</a></div>`:''}</div>
    <ol>${t.steps.map(s=>`<li><span>${s}</span></li>`).join('')}</ol>
    ${(t.commands||[]).map(([label,code],i)=>`<div class="code"><div><b>${label}</b><button data-copy="command${i}">${icon('file',15)}복사</button></div><pre id="command${i}" tabindex="0">${code}</pre></div>`).join('')}
    <p><b>부르는 방법</b>${t.use}</p>
    ${t.note?`<p class="caution"><b>확인하세요</b>${t.note}</p>`:''}
    ${t.docs.length?`<div class="links">${t.docs.map(([name,url])=>external(url,name)).join('')}</div>`:''}</div>`;
}
function references(){
  if(selected.length===all.length)return [];
  return selected.filter(id=>task!=='clause'||topic.rows.some(r=>orgOf(r)===id)).map(id=>orgName(id)+(id==='sasw'?'(초안)':''));
}
function promptText(){
  return skillPrompt({tool,task,topic:topic.name,agency,form:formKind,refs:references(),detail:situation.trim()});
}
function skillView(){
  const making=['policy','clause','form'].includes(task);
  const refs=references();
  const option=(value,label,current)=>`<option value="${value}" ${current?'selected':''}>${label}</option>`;
  return `<section class="panel wide">
    <div class="heading"><h2>우리 기관 AI 가이드 스킬</h2><div class="links">${external(skill.source,'스킬 내용 보기')}</div></div>
    <p class="hint">스킬은 AI가 일하는 순서와 참고 자료를 담은 파일 묶음입니다. 이 사이트에서 비교한 근거 ${allRows.length}건을 넣어, 쓰고 있는 AI에서 우리 기관의 규정과 양식을 만들고 업무를 점검할 수 있습니다. 버전 ${skill.version} · ${skill.checked} 확인</p>
    <div class="jobs">
      <div>${icon('pen',22)}<h3>규정 만들기</h3><p>기관마다 다른 기준을 비교한 뒤 근거를 붙여 규정, 조항, 양식의 초안을 씁니다.</p></div>
      <div>${icon('checkfile',22)}<h3>업무 점검</h3><p>하려는 일과 들어가는 정보를 보고 진행해도 되는지, 무엇을 바꿔야 하는지 답합니다.</p></div>
      <div>${icon('search',22)}<h3>결과물 검토</h3><p>AI로 쓴 글을 내보내기 전에 개인정보, 사실, 표현과 표시 문구를 살핍니다.</p></div>
    </div>
    <h3 class="step"><span>1</span>쓰는 AI에 설치하기</h3>
    <div class="formats" role="group" aria-label="사용하는 AI">${Object.entries(skillTools).map(([key,t])=>`<button data-tool="${key}" aria-pressed="${tool===key}">${t.name}</button>`).join('')}</div>
    ${toolGuide()}
    <h3 class="step"><span>2</span>요청문 만들어 붙여 넣기</h3>
    <div class="formats" role="group" aria-label="할 일">${Object.entries(skillTasks).map(([key,t])=>`<button data-task="${key}" aria-pressed="${task===key}">${t.name}</button>`).join('')}</div>
    <div class="composer"><div class="fields">
      <label>기관 유형<select id="agency">${agencyTypes.map((a,i)=>option(a,i===agencyTypes.length-1?'그 밖의 '+a:a,a===agency)).join('')}</select></label>
      ${task==='clause'?`<label>주제<select id="skill-topic">${topics.map(t=>option(t.key,t.name,t===topic)).join('')}</select></label>`:''}
      ${task==='form'?`<label>양식<select id="form-kind">${formKinds.map(f=>option(f,f,f===formKind)).join('')}</select></label>`:''}
      ${making?`<div class="refs"><span>참고할 기관</span><p>${refs.length?refs.join(', '):selected.length===all.length?'정하지 않으면 AI가 주제에 맞는 기관을 고릅니다.':'선택한 기관에 이 주제의 근거가 없습니다.'}</p>${filterButton()}</div>`:''}
      <label>${task==='check'?'하려는 일':task==='review'?'자료 설명':'우리 기관 상황'} <small>선택</small><textarea id="situation" rows="3" placeholder="${task==='check'?'예) 회의 녹음을 글로 바꾸고 요약하기':task==='review'?'예) 지역 주민에게 보낼 소식지':'예) 직원 20명, 기관 계정 없음, 부서장회의에서 승인'}"></textarea>
      <small>이 화면에서만 쓰며 저장하거나 전송하지 않습니다. 이용자의 실제 정보는 적지 마세요.</small></label>
    </div>
    <div class="code"><div><b>요청문</b><button data-copy="prompt-text">${icon('file',15)}복사</button></div><pre id="prompt-text" tabindex="0"></pre></div></div>
    <h3 class="step"><span>3</span>우리 기관 기준으로 바꾸기</h3>
    <ul class="after">
      <li>초안은 참고 자료입니다. 빈칸을 채우고 법령과 원문을 확인한 뒤 기관의 승인 절차를 거치세요.</li>
      <li>규정이 승인되면 AI에게 <b>“승인된 규정을 our-rules.md로 정리해 줘”</b>라고 요청하세요. 그 파일을 스킬의 references 폴더에 넣으면 업무 점검이 우리 기관 기준으로 바뀝니다. Claude·ChatGPT·Gemini 웹에서는 폴더를 다시 올립니다.</li>
      <li>스킬은 개인정보 입력을 막는 보안 장치가 아닙니다. 이용자 정보는 AI에 보내기 전에 직원이 직접 확인해야 합니다.</li>
    </ul>
  </section>`;
}
function updatePrompt(){
  const box=$('#prompt-text');
  if(box)box.textContent=promptText();
}
function libraryHeading(size){
  const inGroup=id=>selected.includes(guides[id].org);
  const tabs=[['library','lib','원문 자료',guideList.filter(inGroup).length],['forms','checkfile','양식·예시',forms.filter(f=>inGroup(f.id)).length]];
  return `<div class="heading"><h2>자료실</h2>${filterButton()}</div>
    <div class="library-switch" role="group" aria-label="자료실 분류">${tabs.map(([key,glyph,title,n])=>`<button data-shelf="${key}" aria-pressed="${view===key}">${icon(glyph)}${title} ${total(n)}</button>`).join('')}
    <small aria-live="polite">${view==='forms'?'양식·예시':'원문 자료'} ${size}${view==='forms'?'건':'종'} 표시</small></div>`;
}
function formLibrary(){
  const scope=forms.filter(f=>selected.includes(guides[f.id].org));
  const items=key=>scope.filter(f=>key==='all'||key===f.use);
  const list=items(format);
  return `<section class="panel wide">${libraryHeading(list.length)}
    <p class="hint">기관이 공개한 양식과 작성 예시를 쓰임별로 모았습니다. PDF는 표지부터 쪽수를 셉니다. 파일이 내려받아지면 표시된 쪽을 펼쳐 보세요.</p>
    <div class="formats" role="group" aria-label="양식 쓰임">${Object.entries(uses).map(([key,title])=>`<button data-format="${key}" aria-pressed="${format===key}">${title} <span>${items(key).length}</span></button>`).join('')}</div>
    ${list.length?`<div class="form-grid">${list.map(formCard).join('')}</div>`:'<div class="empty">해당하는 양식이 없습니다.<button class="reset" data-reset>모든 기관과 양식 보기</button></div>'}
    ${skillBanner('우리 기관에 맞는 양식 초안 만들기','form')}
  </section>`;
}
function library() {
  const scope=guideList.filter(id=>selected.includes(guides[id].org));
  const items=key=>scope.filter(id=>key==='all'||key===formatOf(guides[id]));
  const list=items(format);
  return `<section class="panel wide">${libraryHeading(list.length)}
    <p class="hint">직접 다운로드는 발행처에서 받은 원본 파일입니다. 다른 PDF는 발행처에서 받을 수 있습니다. 한국보건복지인재원과 법원행정처는 보도자료만 제공하며, WHO는 두 언어판을 한 종으로 셉니다.</p>
    <div class="formats" role="group" aria-label="자료 제공 방식">${Object.entries(formats).map(([key,title])=>`<button data-format="${key}" aria-pressed="${format===key}">${title} <span>${items(key).length}</span></button>`).join('')}</div>
    ${list.map(id=>{
      const g=guides[id];
      return `<article data-guide="${id}">${publisher(g.org)}<div><small>${metadata(g)}</small><h3>${badge(g)}${redistributionBadge(g)}${g.title}</h3>${g.original?`<small lang="en">${g.original}</small>`:''}
      ${sourceNote(g)}
      <div class="tags">${relatedForms(id)}${distinctLink(g.org)}${topics.filter(t=>t.rows.some(r=>r[0]==id)).map(t=>`<button data-jump="${t.key}" data-doc="${id}">${t.name}</button>`).join('')}</div>${fileInfo(g)}</div>${links(g)}</article>`;
    }).join('')||'<div class="empty">선택한 기관에 이 형식의 자료가 없습니다.<button class="reset" data-format="all">모든 형식 보기</button></div>'}</section>`;
}
function render() {
  document.querySelectorAll('[data-set]').forEach(button=>{
    const ids=presets[button.dataset.set];
    button.setAttribute('aria-pressed',ids.length===selected.length && ids.every(id=>selected.includes(id)));
  });
  $('.presets').hidden=view==='distinct'||view==='skill';
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===(isLibrary(view)?'library':view)));
  main.className='wrap '+view;
  main.innerHTML=({compare:comparison,map:matrix,library,forms:formLibrary,distinct:distinctView,skill:skillView})[view]();
  document.title=({compare:topic.name,map:'비교표',forms:'자료실 · 양식과 예시',library:'자료실 · 원문 자료',distinct:orgName(focusOrg)+' 특징 조항',skill:'AI 가이드 스킬 설치와 사용법'})[view]+' | AI 가이드맵';
  if(view==='skill')$('#situation').value=situation;
  updatePrompt();
  const active=$('.topic-list [aria-pressed=true]');
  if(active) active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.offsetLeft-8;
}
function openBox(title,html){
  $('#content').innerHTML=`<div class="heading"><h2 id="dialog-title">${title}</h2><button aria-label="닫기" data-close>${icon('close',23)}</button></div>${html}`;
  dialog.showModal();
  dialog.scrollTop=0;
}
function sourceInfo(row,t){
  const [id,,kind,title,body]=row, g=guides[id];
  return `<div class="evidence">${publisher(g.org)}<h3>${title}</h3><p>${body}</p>
  <div class="citation"><small>${badge(g)}${redistributionBadge(g)}${metadata(g)}</small><b>${g.title}</b>
  ${g.original?`<small lang="en">${g.original}</small>`:''}
  <strong>${locationText(row)}${row[5]?' · '+row[5]:''}</strong></div>
  ${g.source?'<small>표지를 1쪽으로 센 PDF 순서입니다. 인쇄된 쪽수와 다를 수 있습니다.</small>':''}${sourceNote(g)}${links(g,row[1],t)}${fileInfo(g)}<div class="tags">${distinctLink(g.org)}${relatedForms(id)}</div></div>`;
}
function showFilter(){
  openBox(view==='skill'?'참고할 기관 선택':'비교할 기관 선택',`<div class="choices"><label><input type="checkbox" id="every">전체 기관</label>${all.map(id=>`<label><input type="checkbox" value="${id}" ${selected.includes(id)?'checked':''}>${orgName(id)}</label>`).join('')}</div><button class="apply"></button>`);
  const boxes=[...document.querySelectorAll('.choices input[value]')], every=$('#every');
  const checked=()=>boxes.filter(b=>b.checked).map(b=>b.value);
  const update=()=>{
    const n=checked().length;
    every.checked=n===all.length;
    every.indeterminate=n>0&&n<all.length;
    $('.apply').disabled=!n;
    $('.apply').textContent=n?n+'곳 선택 적용':'기관을 선택하세요';
  };
  every.onchange=()=>boxes.forEach(b=>b.checked=every.checked);
  $('.choices').onchange=update;
  $('.apply').onclick=()=>{dialog.close();change(view,topic,checked());$('[data-filter]').focus({preventScroll:true})};
  update();
}
function method(){
  openBox('비교 기준과 출처',`<div class="about">
  <h3>기관별 특징은 어떻게 골랐나요?</h3>
  <p>같은 주제에서 적용 대상이나 시점, 절차에 차이가 있는 조항 ${differences.length}쌍을 골랐습니다. 비교 기관을 직접 지정하면 양쪽 자료에서 근거를 확인한 모든 공통 주제를 보여 줍니다.</p>
  <h3>어떤 자료를 비교했나요?</h3>
  <p>2026년 12월 31일 기준 발행기관 ${all.length}곳의 공개 자료 ${guideList.length}종을 확인했습니다. 공동 발행처는 한 묶음으로 셉니다. ‘추가 기관’에는 새로 조사한 국내 6곳이 들어 있습니다.</p>
  <h3>복지·돌봄 자료와 양식</h3><p>서울특별시사회복지사협회 자료는 정책토론회 초안입니다. 시민사회 정책 모델은 비영리 조직을 위한 참고 사례로 구분했습니다. 자료실의 ‘양식·예시’ ${forms.length}건에는 기관이 공개한 점검표, 안내 문구, 교육 사례도 포함됩니다.</p>
  <h3>자료의 범위</h3><p>한국보건복지인재원과 법원행정처는 발간 보도자료에서 확인한 범위만 다룹니다. WHO는 영문판과 국가생명윤리정책원의 한국어 번역본을 대조해 한 종으로 셉니다. 해외 지침의 적용 범위는 지역과 기관별로 다릅니다.</p>
  <h3>원문은 어떻게 받나요?</h3><p>재배포가 허용된 8종(9개 PDF)은 원본 파일을 보관해 내장 PDF 뷰어로 해당 쪽 바로 이동과 직접 다운로드를 지원합니다. 재배포 조건이 불분명하거나 허락이 필요한 자료는 ‘재배포 미허용·미확인’으로 표시하고 기존 방식대로 발행처로 연결합니다. 파일별 이용 조건과 확인값은 자료실의 ‘원문 자료’에서 볼 수 있습니다.</p>
  <h3>공통 원칙과 기관별 차이</h3><p>${topics.length}개 주제로 묶은 ${allRows.length}개 항목은 편집한 요약입니다. 공통 원칙은 각 주제에서 반복되는 취지이며, 차이는 적용 대상·제한 범위·절차 등 각 문서가 강조한 부분입니다. 한 기관만의 규정이라는 뜻은 아닙니다.</p>
  <h3>표시를 읽는 법</h3><p>제한은 하지 말라는 내용, 주의는 위험 안내, 권고는 권장하는 행동입니다. 원칙과 지침은 판단 기준과 절차를, 실무와 예시는 활용 방법을 뜻합니다. 편집상 분류이며 법적 구속력을 평가하지 않습니다.</p>
  <h3>근거 확인</h3><p>PDF 쪽수는 표지부터 셉니다. 그림과 웹 자료는 항목명을 표시합니다. 실제 적용 전 발행처의 개정본과 내부 규정을 확인하세요.</p>
  <small>시각 디자인 · ${external('https://github.com/kijung4290/parkjuimdesign','박주임 Clay Kit')} · Pretendard · Lucide</small></div>`);
}

function jump(key,id){
  const t=topics.find(t=>t.key===key);
  change('compare',t,selected.includes(guides[id].org)?selected:all);
  const row=main.querySelector(`[data-source="${id}"]`);
  row.scrollIntoView({block:'center'});
  row.focus({preventScroll:true});
}
function hideResults(){
  results.hidden=true;
  input.setAttribute('aria-expanded','false');
}
function search(){
  const words=input.value.toLowerCase().trim().split(/\s+/);
  if(!words[0]) return hideResults();
  const alias=Object.values(guides).find(g=>words.includes(g.alias?.toLowerCase()));
  const matches=[];
  if(words.some(w=>/특징|차이|차별화/.test(w))){
    for(const id of all){
      const docs=Object.values(guides).filter(g=>g.org===id);
      const label=[orgName(id),'기관별 특징 차이 차별화 조항',...docs.map(g=>g.alias)].join(' ').toLowerCase();
      if(words.every(w=>label.includes(w)))matches.push(`<button data-distinct="${id}">${mark(id)}<span>${orgName(id)}<small>기관별 특징 조항 보기</small></span>${icon('next',15)}</button>`);
    }
  }
  for(const [key,t] of Object.entries(skillTools)){
    const label=['AI 스킬 skills 설치 사용 방법',t.name,t.where,key].join(' ').toLowerCase();
    if(words.every(w=>label.includes(w)))matches.push(`<button data-tool="${key}"><span class="mark" style="--org:#2769df">${icon('layers',21)}</span><span>${t.name}<small>AI 스킬 설치와 사용법</small></span>${icon('next',15)}</button>`);
  }
  for(const f of forms){
    const g=guides[f.id];
    if(alias && g.org!==alias.org) continue;
    const haystack=['양식 서식',f.name,f.text,f.type,uses[f.use],g.title,orgName(g.org),g.badge,g.alias].join(' ').toLowerCase();
    if(words.every(w=>haystack.includes(w))) matches.push(`<button data-form="${f.key}">${mark(g.org)}<span>${badge(g)}${f.name}<small>양식·예시 · ${orgName(g.org)}</small></span>${icon('next',15)}</button>`);
  }
  for(const t of topics) for(const row of t.rows) {
    const g=guides[row[0]];
    if(alias && g.org!==alias.org) continue;
    const haystack=[t.name,t.question,t.common,orgName(g.org),g.title,g.alias,g.original,metadata(g),...row.slice(2)].join(' ').toLowerCase();
    if(words.every(w=>(haystack+' '+(g.badge||'')).includes(w))) matches.push(`<button data-jump="${t.key}" data-doc="${row[0]}">${mark(g.org)}<span>${badge(g)}${row[3]}<small>${orgName(g.org)} · ${t.name}</small></span>${icon('next',15)}</button>`);
  }
  results.innerHTML=`<p>전체 자료에서 검색 · ${matches.length}건</p>`+(matches.join('')||'<div class="empty">다른 단어로 검색해 보세요.</div>');
  input.setAttribute('aria-expanded','true');
  results.hidden=false;
  results.scrollTop=0;
}
input.addEventListener('input',search);
input.addEventListener('focus',search);
input.addEventListener('click',search);
document.addEventListener('focusin',e=>{if(!e.target.closest('.search')) hideResults()});
document.addEventListener('keydown',e=>{
  if(dialog.open||e.isComposing) return;
  if(e.key==='/' && document.activeElement!==input){e.preventDefault();input.focus();return}
  if(!e.target.closest('.search'))return;
  if(e.key==='Escape'){input.value='';input.focus();hideResults()}
  if(results.hidden)return;
  if(e.key==='Enter'&&e.target===input){
    e.preventDefault();
    results.querySelector('button')?.click();
  }
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    const items=[input,...results.querySelectorAll('button')];
    items[(items.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus();
  }
});
async function copyFrom(id){
  const box=document.getElementById(id);
  try{await navigator.clipboard.writeText(box.textContent);showToast('복사했습니다.')}
  catch{
    getSelection().selectAllChildren(box);
    showToast('자동으로 복사하지 못했습니다. 선택된 글을 직접 복사하세요.');
  }
}
main.addEventListener('input',e=>{
  if(e.target.id==='agency')agency=e.target.value;
  if(e.target.id==='form-kind')formKind=e.target.value;
  if(e.target.id==='situation')situation=e.target.value;
  if(e.target.closest('.composer'))updatePrompt();
});
main.addEventListener('change',e=>{
  if(e.target.id==='skill-topic'){
    change('skill',topics.find(t=>t.key===e.target.value));
    $('#skill-topic').focus({preventScroll:true});
  }
  if(e.target.id==='focus-org')pickInstitutions(e.target.value,peer,'focus-org');
  if(e.target.id==='peer-org')pickInstitutions(focusOrg,e.target.value,'peer-org');
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!e.target.closest('.search'))hideResults();
  if(e.target===dialog)dialog.close();
  if(!b)return;
  const d=b.dataset;
  if(d.set)change(view,topic,presets[d.set]);
  if('close' in d)dialog.close();
  if('filter' in d)showFilter();
  if('reset' in d)change(view,topic,all);
  if('method' in d||b.id==='method')method();
  if(d.view==='distinct'){
    if(view!=='distinct'){
      focusOrg=selected[0];peer=selected.length===2?selected[1]:'';
      change('distinct');
    }
    window.scrollTo(0,0);
  } else if(d.view){change(d.view);window.scrollTo(0,0)}
  if(d.shelf){
    change(d.shelf);
    main.querySelector('[data-shelf][aria-pressed=true]').focus({preventScroll:true});
  }
  if(d.distinct){
    if(dialog.open)dialog.close();
    input.value='';hideResults();
    pickInstitutions(d.distinct);
  }
  if(d.copy)copyFrom(d.copy);
  if(d.skill){
    task=d.skill;
    change('skill',topic,d.orgs?d.orgs.split(','):selected);
    const target=main.querySelector(`[data-task="${task}"]`);
    target.focus({preventScroll:true});
    main.scrollIntoView({block:'start'});
  }
  if(d.tool||d.task){
    const fromSearch=!!b.closest('#results');
    if(fromSearch){input.value='';hideResults()}
    if(d.tool)tool=d.tool;
    if(d.task)task=d.task;
    change('skill');
    main.querySelector(d.tool?`[data-tool="${tool}"]`:`[data-task="${task}"]`).focus({preventScroll:!fromSearch});
  }
  if('swap' in d)pickInstitutions(peer,focusOrg,'focus-org');
  if('suggest' in d)pickInstitutions(focusOrg,'','peer-org');
  if('mapPair' in d){change('map',topic,[focusOrg,peer]);window.scrollTo(0,0)}
  if(d.peer){pickInstitutions(focusOrg,d.peer);$('#peer-org').focus({preventScroll:true})}
  if(d.evidence){
    const t=topics.find(t=>t.key===d.key);
    openBox(t.name+' · 근거 자료',sourceInfo(t.rows.find(r=>r[0]===Number(d.evidence)),t));
  }
  if(d.forms||d.form){
    if(dialog.open)dialog.close();
    input.value='';hideResults();
    const form=forms.find(f=>d.form?f.key===d.form:f.id===Number(d.forms));
    change('forms',topic,[guides[form.id].org]);
    const target=document.getElementById('form-'+form.key);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'center'});
  }
  if(d.format){change(view,topic,selected,d.format);main.querySelector('[aria-pressed=true][data-format]').focus({preventScroll:true})}
  if(d.topic){
    const oldView=view;
    change('compare',topics.find(t=>t.key===d.topic));
    $('.topic-list [aria-pressed=true]').focus({preventScroll:true});
    if(oldView!=='compare'||main.getBoundingClientRect().top<0) main.scrollIntoView({block:'start'});
  }
  if(d.source)openBox(topic.name+' · 근거 자료',sourceInfo(topic.rows.find(r=>r[0]==d.source),topic));
  if(d.jump){input.value='';hideResults();jump(d.jump,d.doc)}
  if(d.cell){
    const t=topics.find(t=>t.key===d.cell);
    openBox(t.name, t.rows.filter(r=>orgOf(r)===d.org).map(r=>sourceInfo(r,t)).join('')+`<button class="apply" data-compare="${t.key}">이 주제로 기관 비교하기</button>`);
  }
  if(d.compare){
    dialog.close();change('compare',topics.find(t=>t.key===d.compare));main.scrollIntoView();
  }
});
$('#share').onclick=async()=>{
  if(location.protocol==='file:')return showToast('공유 링크는 배포된 웹페이지에서 복사할 수 있습니다.');
  try{await navigator.clipboard.writeText(location.href);showToast('현재 화면의 링크를 복사했습니다.')}
  catch{openBox('공유 링크','<input readonly id="address" aria-label="공유 링크">');$('#address').value=location.href;$('#address').select()}
};
$('#print').onclick=()=>window.print();
window.addEventListener('popstate',()=>{dialog.close();readState();render()});
readState();
render();
