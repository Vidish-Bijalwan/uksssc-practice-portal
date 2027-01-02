/* Syllabus Tracker — Option 7 simple list (one-to-one with chosen mockup), real data */
(function(){
let selSubj=null,chapFilter='all',showAllCh=false,chapQuery='';
const CSS=`
.s7{--ind:#3d4fd8;--ink:#141a33;--mut:#6b7280;--line:#e6e8f2;max-width:1240px;margin:0 auto;color:var(--ink)}
.s7 *{box-sizing:border-box}
.s7-crumb{font-size:14px;color:var(--mut);margin:2px 0 14px}.s7-crumb b{color:var(--ink);font-weight:600}
.s7-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap}
.s7-head h1{font-size:34px;margin:0;letter-spacing:-.5px}
.s7-head p{color:var(--mut);margin:6px 0 0;font-size:15px}
.s7-actions{display:flex;gap:12px}
.s7-btn{border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:10px;padding:12px 20px;font-weight:600;font-size:14px;cursor:pointer}
.s7-btn.primary{background:var(--ind);border-color:var(--ind);color:#fff}
.s7-btn:hover{filter:brightness(.97)}
.s7-overall{background:#fff;border:1px solid var(--line);border-radius:16px;padding:26px 30px;margin:22px 0 26px;display:flex;align-items:center;gap:34px;flex-wrap:wrap;box-shadow:0 1px 3px rgba(20,26,51,.04)}
.s7-ring{position:relative;width:128px;height:128px;flex:none}
.s7-ring svg{transform:rotate(-90deg)}
.s7-ring .c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.s7-ring .c b{font-size:30px}.s7-ring .c small{color:var(--mut);font-size:12px}
.s7-ov-main{flex:1;min-width:240px}
.s7-ov-main h2{margin:0 0 4px;font-size:20px}.s7-ov-main p{margin:0 0 14px;color:var(--mut);font-size:14px}
.s7-bar{height:8px;background:#e8eaf4;border-radius:99px;overflow:hidden}
.s7-bar i{display:block;height:100%;border-radius:99px;background:var(--ind)}
.s7-ov-stats{display:flex;gap:44px;flex-wrap:wrap}
.s7-ov-stat{display:flex;align-items:center;gap:12px}
.s7-ov-stat .ic{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;flex:none}
.s7-ov-stat b{font-size:21px;display:block;line-height:1.1}.s7-ov-stat small{color:var(--mut);font-size:13px}
.s7-grid{display:grid;grid-template-columns:minmax(320px,5fr) 7fr;gap:26px;align-items:start}
.s7-subj-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.s7-subj-head h2{font-size:19px;margin:0}.s7-subj-head a{color:var(--ind);font-size:14px;font-weight:600;cursor:pointer}
.s7-subj{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px 20px;margin-bottom:14px;cursor:pointer;width:100%;text-align:left;font:inherit;color:inherit}
.s7-subj.sel{border-color:var(--ind);background:#f4f6ff;box-shadow:0 0 0 1px var(--ind) inset}
.s7-subj-top{display:flex;align-items:center;gap:16px}
.s7-subj .sic{width:54px;height:54px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex:none}
.s7-subj .sic img{width:28px;height:28px}
.s7-subj h3{margin:0;font-size:18px}.s7-subj .meta{color:var(--mut);font-size:13px;margin-top:2px}
.s7-subj .pct{margin-left:auto;font-size:19px;font-weight:700;display:flex;align-items:center;gap:8px}
.s7-subj .pct span{color:#9aa1b5;font-size:15px}
.s7-subj .s7-bar{margin-top:14px;height:6px}
.s7-panel{background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px 26px;box-shadow:0 1px 3px rgba(20,26,51,.04)}
.s7-panel-head{display:flex;align-items:center;gap:16px}
.s7-panel-head .sic{width:58px;height:58px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex:none}
.s7-panel-head .sic img{width:30px;height:30px}
.s7-panel-head h2{margin:0;font-size:22px}.s7-panel-head .meta{color:var(--mut);font-size:13px;margin-top:2px}
.s7-panel-pct{margin-left:auto;display:flex;align-items:center;gap:14px;text-align:left}
.s7-panel-pct .ring{position:relative;width:62px;height:62px;flex:none}
.s7-panel-pct .ring svg{transform:rotate(-90deg)}
.s7-panel-pct .ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px}
.s7-panel-pct .big{font-size:24px;font-weight:800}.s7-panel-pct small{color:var(--mut);display:block;font-size:13px}
.s7-filters{display:flex;gap:8px;flex-wrap:nowrap;margin:20px 0 8px;align-items:center}
.s7-chip{border:0;background:#eef0f7;color:var(--ink);border-radius:9px;padding:9px 13px;white-space:nowrap;font-weight:600;font-size:13.5px;cursor:pointer}
.s7-chip.on{background:#17204a;color:#fff}
.s7-search{margin-left:auto;display:flex;align-items:center;gap:7px;border:1px solid var(--line);border-radius:9px;padding:8px 12px}
.s7-search input{border:0;outline:0;font:inherit;font-size:13.5px;width:104px;background:transparent;color:inherit}
.s7-chap{display:flex;align-items:center;gap:14px;padding:15px 10px;border-bottom:1px solid #eef0f6;border-radius:10px}
.s7-chap:last-of-type{border-bottom:0}
.s7-chap.prog{background:#f4f6ff;border:1px solid #dbe1fb}
.s7-check{width:24px;height:24px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-size:13px;cursor:pointer;border:2px solid #c9cede;background:#fff;color:#fff;padding:0}
.s7-check.done{background:#16a34a;border-color:#16a34a}
.s7-check.prog{border-color:var(--ind);color:var(--ind)}
.s7-check.prog i{width:10px;height:10px;border-radius:50%;background:var(--ind);display:block}
.s7-chap .tx{flex:1;min-width:0}.s7-chap .tx b{font-size:15.5px;display:block}
.s7-chap .tx small{color:var(--mut);font-size:13px}
.s7-pill{font-size:11.5px;font-weight:700;border-radius:6px;padding:2px 8px;margin-left:8px;vertical-align:1px}
.s7-pill.easy{background:#dcfce7;color:#15803d}.s7-pill.medium{background:#fef3c7;color:#b45309}.s7-pill.hard{background:#fee2e2;color:#dc2626}
.s7-chap .right{color:var(--mut);font-size:13px;white-space:nowrap;display:flex;align-items:center;gap:14px}
.s7-mark{border:1px solid var(--line);background:#fff;border-radius:9px;padding:8px 16px;font-weight:600;font-size:13px;cursor:pointer;color:var(--ind)}
.s7-progbar{display:flex;align-items:center;gap:10px}.s7-progbar .s7-bar{width:110px;height:6px}
.s7-showall{display:block;margin:14px auto 2px;background:none;border:0;color:var(--ind);font-weight:700;font-size:14.5px;cursor:pointer}
.s7-builder{background:#fff;border:1px solid var(--line);border-radius:16px;padding:22px 26px;margin-top:26px}
.s7-builder h2{margin:0;font-size:19px}.s7-builder p{color:var(--mut);font-size:13.5px;margin:4px 0 16px}
.s7-brow{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.s7-bchip{border:1px solid var(--line);background:#fff;border-radius:99px;padding:8px 14px;font-weight:600;font-size:13px;cursor:pointer}
.s7-bchip.on{background:var(--ind);color:#fff;border-color:var(--ind)}
.s7-bchip:disabled{opacity:.45;cursor:not-allowed}
.s7-bnum{display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--mut);font-weight:600}
.s7-bnum input{width:64px;border:1px solid var(--line);border-radius:9px;padding:9px;font:inherit;text-align:center}
@media(max-width:900px){.s7-filters{flex-wrap:wrap}.s7-grid{grid-template-columns:1fr}.s7-head h1{font-size:27px}.s7-overall{gap:20px;padding:20px}.s7-ov-stats{gap:22px}.s7-search{margin-left:0;width:100%}.s7-search input{flex:1}.s7-chap .right .upd{display:none}}
`;
function ring(pct,size,stroke,color){const r=(size-stroke)/2,c=2*Math.PI*r;
 return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#e8eaf4" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color||'#3d4fd8'}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c*Math.min(100,pct)/100} ${c}"/></svg>`}
window.s7Select=function(s){selSubj=s;showAllCh=false;render()};
window.s7Filter=function(f){chapFilter=f;render()};
window.s7ShowAll=function(){showAllCh=!showAllCh;render()};
window.s7Query=function(v){chapQuery=v;render();const i=document.getElementById('s7q');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}};
window.s7Toggle=function(key,on){toggleCovered(key,on);render()};
const _orig=coveredHTML;
coveredHTML=function(){
 const hi=S.lang==='hi',b=covB(),total=allChapters().length;
 const done=allChapters().filter(k=>S.covered.includes(k)).length;
 const pct=total?Math.round(done/total*100):0;
 if(!selSubj||!SUBJ.some(([s])=>s===selSubj))selSubj=SUBJ[0][0];
 const byChap={};S.attempts.forEach(a=>Object.entries(a.byChap||{}).forEach(([c,v])=>{byChap[c]=byChap[c]||{c:0,n:0};byChap[c].c+=v.c;byChap[c].n+=v.n}));
 const subjData=SUBJ.map(([subj,ic,color])=>{const all=DATA.subjects[subj]||[];
  const d=all.filter(c=>S.covered.includes(subj+'|'+c)).length;
  return{subj,ic,color,all,d,p:all.length?Math.round(d/all.length*100):0}});
 const sel=subjData.find(x=>x.subj===selSubj);
 let chs=sel.all.map(c=>{const key=selSubj+'|'+c,on=S.covered.includes(key);
   const qs=DATA.questions.filter(q=>q.s===selSubj&&q.ch===c);
   const att=byChap[c],acc=att&&att.n?Math.round(att.c/att.n*100):null;
   const dc={easy:0,medium:0,hard:0};qs.forEach(q=>{if(dc[q.d]!=null)dc[q.d]++});
   const diff=qs.length?Object.entries(dc).sort((a,b2)=>b2[1]-a[1])[0][0]:null;
   return{c,key,on,qn:qs.length,acc,diff,status:on?'completed':(att?'inprogress':'notstarted')}});
 if(chapQuery)chs=chs.filter(x=>x.c.toLowerCase().includes(chapQuery.toLowerCase()));
 if(chapFilter!=='all')chs=chs.filter(x=>x.status===chapFilter);
 const visible=showAllCh?chs:chs.slice(0,8);
 const selBuilder=covSelectedSubjects(),pool=covPool(selBuilder);
 return `<style>${CSS}</style><div class="s7">
 <div class="s7-crumb">${hi?'मुख्य पृष्ठ':'Home'} &nbsp;/&nbsp; <b>${hi?'पाठ्यक्रम':'Syllabus'}</b></div>
 <div class="s7-head"><div><h1>${hi?'पाठ्यक्रम ट्रैकर':'Syllabus Tracker'}</h1>
  <p>${hi?'अध्याय-दर-अध्याय अपनी प्रगति देखें।':'Track your progress chapter by chapter.'}</p></div>
  <div class="s7-actions"><button class="s7-btn" onclick="covDownload()">⬇ ${hi?'रिपोर्ट डाउनलोड':'Download Report'}</button>
  <button class="s7-btn primary" onclick="covContinue()">${hi?'पढ़ाई जारी रखें':'Continue Learning'} →</button></div></div>

 <section class="s7-overall">
  <div class="s7-ring">${ring(pct,128,11)}<div class="c"><b>${pct}%</b><small>${hi?'पूर्ण':'Completed'}</small></div></div>
  <div class="s7-ov-main"><h2>${hi?'कुल प्रगति':'Overall Progress'}</h2>
   <p>${done} ${hi?'में से':'of'} ${total} ${hi?'अध्याय पूर्ण':'chapters completed'}</p>
   <div class="s7-bar"><i style="width:${pct}%"></i></div></div>
  <div class="s7-ov-stats">
   <div class="s7-ov-stat"><span class="ic" style="background:#dcfce7;color:#16a34a">✓</span><span><b>${done}</b><small>${hi?'पूर्ण':'Completed'}</small></span></div>
   <div class="s7-ov-stat"><span class="ic" style="background:#fef3c7;color:#d97706">◷</span><span><b>${total-done}</b><small>${hi?'शेष':'Remaining'}</small></span></div>
   <div class="s7-ov-stat"><span class="ic" style="background:#dbeafe;color:#2563eb">▦</span><span><b>${hi?'4 अप्रैल 2027':'4 Apr 2027'}</b><small>${hi?'लक्ष्य तिथि (अस्थायी)':'Target date (tentative)'}</small></span></div>
  </div></section>

 <div class="s7-grid">
  <div><div class="s7-subj-head"><h2>${hi?'विषय':'Subjects'}</h2><a onclick="s7Select('${SUBJ[0][0]}')">${hi?'सभी देखें':'View all'} ›</a></div>
  ${subjData.map(x=>`<button class="s7-subj ${x.subj===selSubj?'sel':''}" onclick="s7Select('${x.subj}')">
    <span class="s7-subj-top"><span class="sic" style="background:${x.color}1f"><img src="icons/${x.ic}.svg" alt=""></span>
    <span><h3>${sname(x.subj)}</h3><span class="meta">${x.d} ${hi?'में से':'of'} ${x.all.length} ${hi?'अध्याय':'chapters'}</span></span>
    <span class="pct">${x.p}% <span>${x.subj===selSubj?'⌃':'›'}</span></span></span>
    <span class="s7-bar" style="display:block"><i style="width:${x.p}%;background:${x.color}"></i></span>
   </button>`).join('')}</div>

  <section class="s7-panel">
   <div class="s7-panel-head"><span class="sic" style="background:${sel.color}1f"><img src="icons/${sel.ic}.svg" alt=""></span>
    <div><h2>${sname(selSubj)}</h2><div class="meta">UKSSSC Police Constable • 2027</div></div>
    <div class="s7-panel-pct"><span class="ring">${ring(sel.p,62,6,sel.color)}<b>${sel.p}%</b></span>
     <span><span class="big">${sel.p}%</span><small>${sel.d} / ${sel.all.length} ${hi?'अध्याय':'chapters'}</small></span></div></div>
   <div class="s7-filters">
    ${[['all',hi?'सभी अध्याय':'All Chapters'],['completed',hi?'पूर्ण':'Completed'],['inprogress',hi?'प्रगति में':'In Progress'],['notstarted',hi?'शुरू नहीं':'Not Started']]
      .map(([k,lab])=>`<button class="s7-chip ${chapFilter===k?'on':''}" onclick="s7Filter('${k}')">${lab}</button>`).join('')}
    <span class="s7-search">⌕ <input id="s7q" value="${esc(chapQuery)}" placeholder="${hi?'अध्याय खोजें...':'Search chapters...'}" oninput="s7Query(this.value)"></span>
   </div>
   ${visible.length?visible.map(x=>`<div class="s7-chap ${x.status==='inprogress'?'prog':''}">
     <button class="s7-check ${x.on?'done':x.status==='inprogress'?'prog':''}" aria-label="${x.on?(hi?'अपूर्ण चिह्नित करें':'Mark not done'):(hi?'पूर्ण चिह्नित करें':'Mark as done')} ${esc(x.c)}" onclick="s7Toggle('${x.key.replace(/'/g,"\\'")}',${!x.on})">${x.on?'✓':x.status==='inprogress'?'<i></i>':''}</button>
     <span class="tx"><b>${esc(x.c)}</b><small>${x.qn?x.qn+' '+(hi?'सटीक प्रश्न':'exact questions'):(hi?'नोट्स अध्याय':'Notes chapter')}${x.diff?`<span class="s7-pill ${x.diff}">${hi?({easy:'सरल',medium:'मध्यम',hard:'कठिन'}[x.diff]):x.diff[0].toUpperCase()+x.diff.slice(1)}</span>`:''}</small></span>
     <span class="right">${x.on?`<span class="upd">✓ ${hi?'पूर्ण':'Completed'}</span>`
       :x.status==='inprogress'?`<span class="s7-progbar"><span class="s7-bar"><i style="width:${x.acc||0}%"></i></span>${x.acc||0}%</span>`
       :`<button class="s7-mark" onclick="s7Toggle('${x.key.replace(/'/g,"\\'")}',true)">${hi?'पूर्ण चिह्नित करें':'Mark as done'}</button>`}
     </span></div>`).join('')
    :`<p style="color:var(--mut);padding:22px 6px">${hi?'इस फ़िल्टर में कोई अध्याय नहीं।':'No chapters in this filter.'}</p>`}
   ${chs.length>8?`<button class="s7-showall" onclick="s7ShowAll()">${showAllCh?(hi?'कम दिखाएँ':'Show less'):(hi?`सभी ${chs.length} अध्याय दिखाएँ`:`Show all ${chs.length} chapters`)} ${showAllCh?'⌃':'⌄'}</button>`:''}
  </section>
 </div>

 <section class="s7-builder"><h2>${hi?'कस्टम टेस्ट निर्माता':'Custom Test Builder'}</h2>
  <p>${hi?'पूर्ण अध्यायों से टेस्ट बनाएँ — विषय चुनें, प्रश्न व समय तय करें।':'Build a test from your covered chapters — pick subjects, questions and time.'}</p>
  <div class="s7-brow">
   ${SUBJ.map(([subj])=>{const has=S.covered.some(k=>k.startsWith(subj+'|')),on=selBuilder.includes(subj);
     return `<button class="s7-bchip ${on?'on':''}" ${has?'':'disabled title="'+(hi?'पहले अध्याय पूर्ण करें':'Mark a chapter covered first')+'"'} onclick="covToggleSubject('${subj}')">${sname(subj)} ${on?'✓':'+'}</button>`}).join('')}
  </div>
  <div class="s7-brow" style="margin-top:16px">
   <label class="s7-bnum">${hi?'प्रश्न':'Questions'} <input id="cov-count" type="number" min="5" max="100" value="${b.count}" oninput="covSetNumLive('count',this.value,5,100)" onchange="covSetNumLive('count',this.value,5,100);this.value=covB().count"></label>
   <label class="s7-bnum">${hi?'मिनट':'Minutes'} <input id="cov-mins" type="number" min="5" max="240" value="${b.mins}" oninput="covSetNumLive('mins',this.value,5,240)" onchange="covSetNumLive('mins',this.value,5,240);this.value=covB().mins"></label>
   <span class="s7-bnum">${hi?'कठिनाई':'Difficulty'} ${b.easy}/${b.medium}/${b.hard}</span>
   <button class="s7-btn primary" ${selBuilder.length&&pool.subj.length?'':'disabled style="opacity:.5"'} onclick="startCovered()">${hi?'कस्टम टेस्ट प्रारंभ करें':'Start Custom Test'} →</button>
  </div></section>
 </div>`};
})();
