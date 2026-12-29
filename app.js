const $ = selector => document.querySelector(selector);
const icon = (key, size=19) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${drawings[key]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.replaceWith(document.createRange().createContextualFragment(icon(el.dataset.icon))));
const main = $('#main'), dialog = $('dialog'), input = $('#query'), results = $('#results');
const all = Object.keys(groups);
const orgOf = row => guides[row[0]].org;
const orgs = rows => [...new Set(rows.map(orgOf))];
const allRows = topics.flatMap(t=>t.rows);
const orgName = id => groups[id][0];
const mark = id => `<span class="mark" style="--org:${groups[id][2]}">${icon(groups[id][1],21)}</span>`;
const publisher = id => `<span class="publisher">${mark(id)}<b>${orgName(id)}</b></span>`;
const isPdf = g=>g.viewer || g.pdf || g.paper;
const locationText = ([id,page]) => isPdf(guides[id]) ? `PDF ${page}쪽` : page;
const metadata = g=>[g.date,g.country||'한국',g.user,g.summary?'발행기관 요약':''].filter(Boolean).join(' · ');
const international=additions.filter(g=>g.country!=='한국').map(g=>g.org);
const presets={
  '전체 기관':all,
  '추가 기관':additions.map(g=>g.org),
  '국내':all.filter(id=>!international.includes(id)),
  '해외·국제':international,
  '복지·돌봄': ['cj','kohi','basw','nhs','who']
};
$('.presets').innerHTML=Object.entries(presets).map(([label,ids])=>`<button data-set="${label}">${label}<span>${ids.length}</span></button>`).join('');
const external = (url,text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ${icon('out',15)}</a>`;
const total = n => `<span class="total">${n}</span>`;
const guideList = Object.keys(guides).sort((a,b)=>guides[b].date.localeCompare(guides[a].date));
let view, topic, selected;

function readState() {
  const p = new URLSearchParams(location.hash.slice(1));
  view = ['map','library'].includes(p.get('view')) ? p.get('view') : 'compare';
  topic = topics.find(t=>t.key===p.get('topic')) || topics[0];
  selected = all.filter(id=>p.get('org')?.split(',').includes(id));
  if (!selected.length) selected = all;
}
function change(newView, newTopic=topic, ids=selected) {
  view=newView; topic=newTopic; selected=ids;
  const hash = '#view='+view+'&topic='+topic.key+(ids.length===all.length?'':'&org='+ids.join(','));
  if (hash!==location.hash) history.pushState(null,'',hash);
  render();
}
const inScope = row=>selected.includes(orgOf(row));
function filterButton() {
  return `<div class="filters">${selected.length<all.length?'<button class="reset" data-reset>초기화</button>':''}
    <button class="raised" data-filter>${icon('sliders',17)}기관 선택${selected.length<all.length?total(selected.length):''}</button></div>`;
}
function record(row) {
  const [id,,kind,title,body] = row;
  const klass = {제한:'red',주의:'gold',권고:'green',실무:'purple',예시:'purple'}[kind]||'blue';
  return `<button class="record" data-source="${id}">
    ${publisher(orgOf(row))}
    <span class="description"><span class="line"><span class="kind ${klass}">${kind}</span><b>${title}</b></span><span>${body}</span></span>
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
  </section>`;
}
function matrix() {
  return `<section class="panel wide"><div class="heading"><h2>기관별 주제 비교표</h2>${filterButton()}</div>
    <p class="hint">숫자는 이 페이지에서 정리한 문서 수입니다. 숫자를 누르면 해당 근거를, 주제를 누르면 기관별 차이를 볼 수 있습니다.</p>
    <div class="tablebox"><table><thead><tr><th>발행 기관</th>${topics.map(t=>`<th><button data-topic="${t.key}">${icon(t.icon)}${t.name}</button></th>`).join('')}</tr></thead>
    <tbody>${selected.map(id=>`<tr><th>${publisher(id)}</th>${topics.map(t=>{
      const rows=t.rows.filter(r=>orgOf(r)===id);
      return `<td>${rows.length?`<button class="cell level${rows.length}" data-cell="${t.key}" data-org="${id}" aria-label="${orgName(id)} ${t.name} ${rows.length}건">${rows.length}</button>`:'–'}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="hint">– 표시는 이번 비교에서 다루지 않은 항목입니다. 해당 기관의 허용 여부를 의미하지 않습니다.</p></section>`;
}
function links(g, pages) {
  let viewer='';
  if(g.viewer){
    viewer=pages?pages.split(', ').map(range=>{
      const page=parseInt(range,10);
      return external(g.viewer.replace('#viewer','?page='+page+'#viewer'),'PDF '+page+'쪽 열기');
    }).join(''):external(g.viewer,'PDF 원문 보기');
  }
  if(g.pdf){
    viewer=pages?pages.split(', ').map(range=>{
      const page=parseInt(range,10);
      return external(g.pdf+'#page='+page,'PDF '+page+'쪽 열기');
    }).join(''):external(g.pdf,'PDF 원문 보기');
  }
  const official=g.url===g.pdf?'':external(g.url,g.summary?'발행기관 안내':'발행처 바로가기');
  const notice=['nhs','au','nih'].includes(g.org)?'<small>접속 시 브라우저 확인 절차가 있을 수 있습니다.</small>':'';
  return `<div class="links">${official}${viewer}${g.full?external(g.full,'지침 전문 보기'):''}${notice}</div>`;
}
function library() {
  const list=guideList.filter(id=>selected.includes(guides[id].org));
  return `<section class="panel wide"><div class="heading"><h2>원문 자료실 ${total(list.length+'종')}</h2>${filterButton()}</div>
    <p class="hint">제정·발행 또는 웹페이지 게시·갱신 월을 표시합니다. 해외 지침은 각 지역과 기관의 적용 대상을 확인하세요.</p>
    ${list.map(id=>{
      const g=guides[id];
      return `<article>${publisher(g.org)}<div><small>${metadata(g)}</small><h3>${g.title}</h3>${g.original?`<small lang="en">${g.original}</small>`:''}
      <div class="tags">${topics.filter(t=>t.rows.some(r=>r[0]==id)).map(t=>`<button data-jump="${t.key}" data-doc="${id}">${t.name}</button>`).join('')}</div></div>${links(g)}</article>`;
    }).join('')}</section>`;
}
function render() {
  document.querySelectorAll('[data-set]').forEach(button=>{
    const ids=presets[button.dataset.set];
    button.setAttribute('aria-pressed',ids.length===selected.length && ids.every(id=>selected.includes(id)));
  });
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
  main.className='wrap '+view;
  main.innerHTML=({compare:comparison,map:matrix,library})[view]();
  document.title=(view==='compare'?topic.name:view==='map'?'비교표':'원문 자료실')+' | AI 가이드맵';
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
  <div class="citation"><small>${metadata(g)}</small><b>${g.title}</b>
  ${g.original?`<small lang="en">${g.original}</small>`:''}
  <strong>${locationText(row)}${row[5]?' · '+row[5]:''}</strong></div>
  ${g.summary||g.note?`<small>${g.summary||g.note}</small>`:''}
  ${isPdf(g)?'<small>표지를 1쪽으로 센 PDF 순서입니다. 인쇄된 쪽수와 다를 수 있습니다.</small>':''}${links(g,row[1])}</div>`;
}
function showFilter(){
  openBox('비교할 기관 선택',`<div class="choices"><label><input type="checkbox" id="every">전체 기관</label>${all.map(id=>`<label><input type="checkbox" value="${id}" ${selected.includes(id)?'checked':''}>${orgName(id)}</label>`).join('')}</div><button class="apply"></button>`);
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
  <h3>어떤 자료를 비교했나요?</h3>
  <p>2026년 12월 29일 기준, ${external('https://guides.modernweblabs.com/','모던웹연구소 공공 AI 가이드 라이브러리')}에서 고른 11종과 별도로 조사한 15종을 다룹니다. 공동 발행처는 한 묶음으로 셉니다. ‘추가 기관’은 이번에 더한 국내 5곳과 해외·국제기관 8곳입니다.</p>
  <h3>자료의 범위</h3><p>한국보건복지인재원·법원행정처·WHO는 발행기관이 공개한 설명에서 확인된 내용만 반영했습니다. 해외 지침은 각 지역과 발행기관의 기준이며 한국에서의 의무를 뜻하지 않습니다.</p>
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
  const matches=[];
  for(const t of topics) for(const row of t.rows) {
    const g=guides[row[0]];
    const haystack=[t.name,t.question,t.common,orgName(g.org),g.title,g.alias,g.original,metadata(g),...row.slice(2)].join(' ').toLowerCase();
    if(words.every(w=>haystack.includes(w))) matches.push(`<button data-jump="${t.key}" data-doc="${row[0]}">${mark(g.org)}<span>${row[3]}<small>${orgName(g.org)} · ${t.name}</small></span>${icon('next',15)}</button>`);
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
  if(d.view){change(d.view);window.scrollTo(0,0)}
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
