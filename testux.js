/* === Test UX overhaul: competitor patterns (Testbook/Adda247/SSC-style), no-jitter === */
(function(){
const hi=()=>S.lang==='hi';
const css=document.createElement('style');css.textContent=`
#testwrap .opt{width:100%;text-align:left;font:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;transition:border-color .12s,background .12s}
#testwrap .opt:active{transform:none}
#testwrap .opt.sel{border-color:#0a4da8;background:#eef5ff;box-shadow:inset 0 0 0 1px #0a4da8}
html[data-theme=dark] #testwrap .opt.sel{background:#2c3a4d;border-color:#7db3f0;box-shadow:inset 0 0 0 1px #7db3f0}
#testwrap .pal{position:relative;touch-action:manipulation}
#testwrap .pal.visited{background:#fde68a;border-color:#f59e0b;color:#92400e}
#testwrap .pal.ans{background:#16a34a;border-color:#16a34a;color:#fff}
#testwrap .pal.mark{background:#7c3aed;border-color:#7c3aed;color:#fff;border-radius:50% 50% 50% 6px}
#testwrap .pal.ansmark{background:#16a34a;border-color:#7c3aed;color:#fff;border-radius:50% 50% 50% 6px;box-shadow:inset 0 0 0 2.5px #7c3aed}
#testwrap .pal.cur{outline:3px solid #f97316;outline-offset:1.5px}
html[data-theme=dark] #testwrap .pal.visited{background:#5c4a1f;color:#fde68a}
.sectabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
.sectab{border:1.5px solid var(--line);background:transparent;border-radius:10px;padding:8px 14px;font-weight:750;cursor:pointer;color:inherit}
.sectab.on{background:#0a4da8;border-color:#0a4da8;color:#fff}
.sectab small{opacity:.85;font-weight:650}.sectab.on small{opacity:1;color:#dbeafe}
.testmeta{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}
.testmeta .tm{font-size:12px;font-weight:750;border:1px solid var(--line);border-radius:999px;padding:4px 10px}
.tm.ans{color:#15803d}.tm.mark{color:#7c3aed}.tm.left{color:#b45309}
#autosave{font-size:12px;color:var(--mut);font-weight:650}
.timer.warn{color:#d97706!important}.timer.low{color:#dc2626!important}
.qfoot2{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.qfoot2 .btn{min-height:48px}
.pallegend2{display:grid;grid-template-columns:1fr 1fr;gap:7px 12px;margin-top:14px;font-size:12px;font-weight:650}
.pallegend2 span{display:flex;gap:7px;align-items:center}
.pallegend2 i{width:17px;height:17px;border-radius:50%;border:2px solid #cbd5e1;flex:none;display:inline-block}
#palToggle{display:none}
@media(max-width:640px){body.intest .logo div{display:none!important}body.intest .top{gap:8px}}
@media(max-width:1100px){#palToggle{display:inline-flex}
 #testwrap .palcard{display:none}#testwrap .palcard.open{display:flex}
 .qfoot2{position:sticky;bottom:0;background:var(--card,#fff);padding:10px 0 calc(10px + env(safe-area-inset-bottom));z-index:6;border-top:1px solid var(--line)}
 .qfoot2 .btn{flex:1 1 auto;padding:13px 10px;font-size:13.5px}
 #submitbtn{flex:1 1 100%!important;margin-left:0!important}}
html[data-theme=dark] .qfoot2{background:#2a2a2a}
.resumechip{display:flex;gap:12px;align-items:center;flex-wrap:wrap;border:1.5px solid #fb923c;background:#fff7ed;border-radius:14px;padding:14px 16px;margin-bottom:16px}
html[data-theme=dark] .resumechip{background:#3a2c20}
/* anti-glitch: no entrance/pop animation or layout transition inside test */
#testwrap .card{animation:none!important}
#testwrap .pal{transition:background-color .08s linear,color .08s linear,border-color .08s linear!important;animation:none!important;contain:layout style}
#testwrap .opt{transition:border-color .08s linear,background-color .08s linear!important}
#testwrap .opt.sel .bubble{animation:none!important}
#testwrap .btn,#testwrap .sectab{transition:background-color .08s linear,color .08s linear,border-color .08s linear!important}
#testwrap .qprog i{transition:width .15s linear!important}
#timer{font-variant-numeric:tabular-nums;min-width:92px}
#autosave{display:inline-block;min-width:118px}
#testwrap .palette{scroll-behavior:auto;overscroll-behavior:contain}
body.intest{scroll-behavior:auto}
`;document.head.appendChild(css);

let qIndex=null;
function giOf(q){if(!qIndex)qIndex=new Map(DATA.questions.map((x,i)=>[x,i]));return qIndex.get(q)??-1}
function catOf(q){return /hindi/i.test(q.s)?'hindi':/uttarakhand/i.test(q.s)?'uk':'gs'}
function sections(){const secs=[];test.qs.forEach((q,i)=>{const c=catOf(q);const last=secs[secs.length-1];
 if(last&&last.cat===c)last.end=i;else secs.push({cat:c,start:i,end:i})});
 if(secs.length===1){const bySubj=[];test.qs.forEach((q,i)=>{const last=bySubj[bySubj.length-1];
  if(last&&last.cat===q.s)last.end=i;else bySubj.push({cat:q.s,start:i,end:i})});return bySubj}
 return secs}
function secLabel(c){const m={hindi:hi()?'सामान्य हिंदी':'General Hindi',gs:'GK / GS',uk:hi()?'उत्तराखंड GK':'Uttarakhand GK'};return m[c]||sname(c)}
function counts(){let a=0,m=0,am=0,v=0;test.qs.forEach((_,i)=>{const has=test.ans[i]!==undefined,mk=!!test.marked[i];
 if(has)a++;if(mk)m++;if(has&&mk)am++;if(test.visited&&test.visited[i])v++});
 return{answered:a,marked:m,ansMarked:am,visited:v,left:test.qs.length-a,notVisited:test.qs.length-v}}
function palClass(i){const has=test.ans[i]!==undefined,mk=!!test.marked[i];
 return 'pal '+(has&&mk?'ansmark':has?'ans':mk?'mark':(test.visited&&test.visited[i])?'visited':'')+(i===test.idx?' cur':'')}

/* --- debounced autosave (flush on submit/leave/hide) --- */
const cloudSaveActive=saveActive;let saveT=null;
function flushSave(){if(saveT){clearTimeout(saveT);saveT=null}if(test&&!test.submitted)cloudSaveActive();
 const el=document.getElementById('autosave');if(el)el.textContent='✓ '+(hi()?'स्वतः सुरक्षित':'Auto-saved')+' '+new Date().toLocaleTimeString(hi()?'hi-IN':'en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}
window.__flushSave=flushSave;
saveActive=function(){const el=document.getElementById('autosave');if(el)el.textContent='… '+(hi()?'सुरक्षित हो रहा है':'Saving');
 clearTimeout(saveT);saveT=setTimeout(flushSave,350)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()});
window.addEventListener('beforeunload',()=>{if(saveT)flushSave()});

/* --- instructions before big tests (competitor pattern) --- */
const prevStart=startCustom;
startCustom=function(qs,title,mins,perQ){
 if(qs.length>=40&&!window.__skipInstr){window.__pendingTest=[qs,title,mins,perQ];
  const secs={};qs.forEach(q=>{const c=catOf(q);secs[c]=(secs[c]||0)+1});
  appModal('📋',hi()?'परीक्षा निर्देश':'Test Instructions','',
   `<div style="text-align:left;line-height:1.75;font-size:14.5px">
   <b>${esc(title)}</b><br>
   ${hi()?'कुल प्रश्न':'Total questions'}: <b>${qs.length}</b> • ${hi()?'समय':'Time'}: <b>${mins} ${hi()?'मिनट':'min'}</b> • +1 / −0.25<br>
   ${Object.entries(secs).map(([c,n])=>secLabel(c)+': <b>'+n+'</b>').join(' • ')}<br><br>
   <span style="color:#15803d">●</span> ${hi()?'उत्तर दिया':'Answered'} &nbsp;<span style="color:#d97706">●</span> ${hi()?'देखा, उत्तर नहीं':'Visited, not answered'} &nbsp;<span style="color:#7c3aed">●</span> ${hi()?'पुनरावलोकन चिह्नित':'Marked for review'}<br>
   ${hi()?'विकल्प चुनते ही उत्तर स्वतः सुरक्षित हो जाता है। Save & Next, Mark for Review & Next और Clear Response बटन उपलब्ध हैं। समय समाप्त होते ही टेस्ट स्वतः जमा होगा।':'Your answer auto-saves the moment you select an option. Save & Next, Mark for Review & Next and Clear Response are available. The test auto-submits when time ends.'}
   </div>
   <button class="btn btn-ghost" onclick="closeModal()">${hi()?'रद्द करें':'Cancel'}</button>
   <button class="btn btn-orange" id="instrstart" onclick="closeModal();window.__skipInstr=true;startCustom(...window.__pendingTest);window.__skipInstr=false">${hi()?'टेस्ट प्रारंभ करें':'Start Test'} →</button>`);
  return}
 prevStart(qs,title,mins,perQ);
 if(test){test.visited=test.visited||{};test.visited[0]=1;test.qLang=test.qLang||S.lang;flushSave()}
};

/* --- test screen --- */
testHTML=function(){const q=test.qs[test.idx];
 test.visited=test.visited||{};test.visited[test.idx]=1;
 const remain=Math.max(0,Math.round((test.deadline-Date.now())/1000)),c=counts();
 const secs=sections(),curSec=secs.findIndex(s=>test.idx>=s.start&&test.idx<=s.end);
 const qlang=test.qLang||S.lang,useHi=qlang==='hi'&&q.q_hi;
 const opts=useHi?q.o_hi:q.o,gi=giOf(q),bm=S.bookmarks.includes(gi);
 const pal=test.qs.map((_,i)=>`<button type="button" class="${palClass(i)}" data-pal="${i}" aria-label="${hi()?'प्रश्न':'Question'} ${i+1}" onclick="gotoQ(${i})">${i+1}</button>`).join('');
 const pace=test.qs.length?Math.round((Date.now()-test.started)/1000/Math.max(1,c.answered+1)):0;
 return `<div class="testwrap" id="testwrap"><div class="card qcard">
 ${secs.length>1?`<div class="sectabs" role="tablist">${secs.map((s,i)=>{const done=test.qs.slice(s.start,s.end+1).filter((_,j)=>test.ans[s.start+j]!==undefined).length;
   return `<button type="button" class="sectab ${i===curSec?'on':''}" data-sec="${i}" onclick="gotoQ(${s.start})">${secLabel(s.cat)} <small>${done}/${s.end-s.start+1}</small></button>`}).join('')}</div>`:''}
 <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><div>
  <span class="badge">${esc(test.title)}</span>
  <h3 style="margin-top:12px" tabindex="-1" id="qhead">${hi()?'प्रश्न':'Question'} ${test.idx+1} / ${test.qs.length}</h3>
  <div class="sub" id="qsub">${sname(q.s)} • ${esc(q.ch)} • ${hi()?({easy:'सरल',medium:'मध्यम',hard:'कठिन'}[q.d]||q.d):q.d} • +1 / −0.25</div>
  <div class="testmeta"><span class="tm ans" id="tm-ans">✓ ${c.answered} ${hi()?'उत्तर दिए':'Answered'}</span>
  <span class="tm left" id="tm-left">${c.left} ${hi()?'बाकी':'Left'}</span>
  <span class="tm mark" id="tm-mark">⚑ ${c.marked} ${hi()?'चिह्नित':'Marked'}</span>
  <span id="autosave">✓ ${hi()?'स्वतः सुरक्षित':'Auto-saved'}</span></div></div>
 <div style="text-align:right"><div class="timer ${remain<300?'low':remain<600?'warn':''}" id="timer">${fmt(remain)}</div>
  <div class="sub">${test.paused?('⏸ '+(hi()?'रुका हुआ':'Paused')):(hi()?'शेष समय':'Time left')}${test.perQ?' • '+(hi()?'प्रति-प्रश्न':'per-question')+' <span id="qtimer"></span>':''}</div>
  <div id="qtools" style="display:flex;gap:7px;justify-content:flex-end;margin-top:8px;flex-wrap:wrap">
  ${q.q_hi?`<button type="button" class="sectab" style="padding:6px 11px" id="qlangbtn" onclick="test.qLang='${useHi?'en':'hi'}';S.lang=test.qLang;save();refreshTest()">${useHi?'EN primary':'हिंदी प्राथमिक'}</button>`:''}
  <button type="button" class="sectab" id="testbm" style="padding:6px 11px" onclick="testBookmark(${gi})">${bm?'★':'☆'} ${hi()?'बुकमार्क':'Bookmark'}</button>
  ${!(test.proctored||(test.qs.length>=20&&!/practice|अभ्यास|bookmarks|question of/i.test(test.title||'')))?`<button type="button" class="sectab" style="padding:6px 11px" id="pausebtn" onclick="togglePause()">${test.paused?'▶ '+(hi()?'जारी रखें':'Resume'):'⏸ '+(hi()?'रोकें':'Pause')}</button>`:''}
  ${test.proctored&&!document.fullscreenElement?`<button type="button" class="sectab" style="padding:6px 11px" onclick="document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})">⛶ ${hi()?'पूर्ण स्क्रीन':'Fullscreen'}</button>`:''}
  <button type="button" class="sectab" id="palToggle" style="padding:6px 11px" onclick="document.querySelector('.palcard').classList.toggle('open')">▦ ${hi()?'प्रश्न सूची':'Palette'}</button>
  </div></div></div>
 <div class="qprog"><i id="qprogbar" style="width:${Math.round(c.answered/test.qs.length*100)}%"></i></div>
 <p class="qtext" id="qtext">${esc(useHi?q.q_hi:q.q)}</p>
 ${q.q_hi&&q.q_hi!==q.q?`<p class="qtext qtext2" id="qtext2" style="font-size:.92em;opacity:.82;margin-top:-6px">${esc(useHi?q.q:q.q_hi)}</p>`:'<p id="qtext2" style="display:none"></p>'}
 <div class="qopts" id="qopts" role="radiogroup">${opts.map((o,i)=>{const alt=(useHi?q.o:q.o_hi)||[];return `<button type="button" class="opt ${test.ans[test.idx]===i?'sel':''}" data-opt="${i}" role="radio" aria-checked="${test.ans[test.idx]===i}" onclick="answer(${i})"><span class="bubble">${'ABCD'[i]}</span><span>${esc(o)}${alt[i]&&alt[i]!==o?`<small style="display:block;opacity:.75;font-weight:600">${esc(alt[i])}</small>`:''}</span></button>`}).join('')}</div>
 <div class="qinstr"><span>+1 ${hi()?'सही':'correct'}</span><span>−0.25 ${hi()?'गलत':'wrong'}</span><span>0 ${hi()?'छोड़ा':'skipped'}</span><span>${hi()?'कुंजी 1–4 / A–D':'Keys 1–4 / A–D'}</span>${pace?`<span>⏱ ~${pace}s/${hi()?'प्रश्न':'question'}</span>`:''}</div>
 <div class="qfoot qfoot2">
  <button type="button" class="btn btn-ghost" data-act="prev" ${test.idx===0?'disabled style="opacity:.45"':''} onclick="prevQ()">← ${t('prev')}</button>
  <button type="button" class="btn btn-ghost" data-act="clear" onclick="clearResponse()">${hi()?'उत्तर साफ़ करें':'Clear Response'}</button>
  <button type="button" class="btn btn-ghost" data-act="mark" onclick="markNext()">${test.marked[test.idx]?'⚑ '+(hi()?'चिह्न हटाएँ व आगे':'Unmark & Next'):'⚑ '+(hi()?'चिह्नित करें व आगे':'Mark & Next')}</button>
  <button type="button" class="btn btn-blue" data-act="next" onclick="nextQ()">${test.idx===test.qs.length-1?(hi()?'समीक्षा व जमा करें':'Review & Submit'):(hi()?'सुरक्षित करें व आगे':'Save & Next')} →</button>
  <button type="button" id="submitbtn" class="btn submitbtn" style="margin-left:auto" onclick="confirmSubmitTest()">${t('submit')} ✓${c.left?' ('+c.left+' '+(hi()?'बाकी':'left')+')':''}</button>
 </div></div>
 <div class="card palcard"><h3>${t('palette')}</h3>
 <div class="sub" id="palsummary">${c.answered} ${t('answered')} • ${c.marked} ${t('marked')} • ${c.left} ${t('left')} • ${c.notVisited} ${hi()?'नहीं देखे':'not visited'}</div>
 <div class="palette" id="palette">${pal}</div>
 <div class="pallegend2">
  <span><i style="background:#16a34a;border-color:#16a34a"></i>${hi()?'उत्तर दिया':'Answered'}</span>
  <span><i style="background:#fde68a;border-color:#f59e0b"></i>${hi()?'देखा, उत्तर नहीं':'Visited, no answer'}</span>
  <span><i style="background:#7c3aed;border-color:#7c3aed;border-radius:50% 50% 50% 4px"></i>${hi()?'चिह्नित':'Marked'}</span>
  <span><i style="background:#16a34a;border-color:#7c3aed;box-shadow:inset 0 0 0 2px #7c3aed;border-radius:50% 50% 50% 4px"></i>${hi()?'उत्तर + चिह्नित':'Answered + marked'}</span>
  <span><i></i>${hi()?'नहीं देखा':'Not visited'}</span>
  <span><i style="outline:3px solid #f97316;outline-offset:1px"></i>${hi()?'वर्तमान प्रश्न':'Current'}</span>
 </div></div></div>`};

function syncCounts(){const c=counts(),set=(id,txt)=>{const e=document.getElementById(id);if(e&&e.textContent!==txt)e.textContent=txt};
 set('tm-ans','✓ '+c.answered+' '+(hi()?'उत्तर दिए':'Answered'));
 set('tm-left',c.left+' '+(hi()?'बाकी':'Left'));
 set('tm-mark','⚑ '+c.marked+' '+(hi()?'चिह्नित':'Marked'));
 set('palsummary',`${c.answered} ${t('answered')} • ${c.marked} ${t('marked')} • ${c.left} ${t('left')} • ${c.notVisited} ${hi()?'नहीं देखे':'not visited'}`);
 const bar=document.getElementById('qprogbar');if(bar)bar.style.width=Math.round(c.answered/test.qs.length*100)+'%';
 const sb=document.getElementById('submitbtn');if(sb)sb.textContent=t('submit')+' ✓'+(c.left?' ('+c.left+' '+(hi()?'बाकी':'left')+')':'');
 sections().forEach((sec,i)=>{const b=document.querySelector(`[data-sec="${i}"]`);if(!b)return;
  const done=test.qs.slice(sec.start,sec.end+1).filter((_,j)=>test.ans[sec.start+j]!==undefined).length;
  b.classList.toggle('on',test.idx>=sec.start&&test.idx<=sec.end);
  const sm=b.querySelector('small');if(sm)sm.textContent=done+'/'+(sec.end-sec.start+1)});
 return c}
function scrollPalToCur(){const pal=document.getElementById('palette'),cur=pal&&pal.querySelector('.pal.cur');
 if(!pal||!cur)return;const top=cur.offsetTop-pal.offsetTop;
 if(top<pal.scrollTop)pal.scrollTop=top-8;
 else if(top+cur.offsetHeight>pal.scrollTop+pal.clientHeight)pal.scrollTop=top+cur.offsetHeight-pal.clientHeight+8}
/* incremental update: only changed text/classes, palette DOM nodes preserved */
function updateTestUI(){const q=test.qs[test.idx];
 test.visited=test.visited||{};test.visited[test.idx]=1;
 const qlang=test.qLang||S.lang,useHi=qlang==='hi'&&q.q_hi,opts=useHi?q.o_hi:q.o,gi=giOf(q);
 const set=(id,txt)=>{const e=document.getElementById(id);if(e)e.textContent=txt};
 set('qhead',(hi()?'प्रश्न':'Question')+' '+(test.idx+1)+' / '+test.qs.length);
 set('qsub',sname(q.s)+' • '+q.ch+' • '+(hi()?({easy:'सरल',medium:'मध्यम',hard:'कठिन'}[q.d]||q.d):q.d)+' • +1 / −0.25');
 set('qtext',useHi?q.q_hi:q.q);const q2=document.getElementById('qtext2');if(q2){const alt=q.q_hi&&q.q_hi!==q.q?(useHi?q.q:q.q_hi):'';q2.textContent=alt;q2.style.display=alt?'':'none'}
 const box=document.getElementById('qopts');
 if(box.children.length!==opts.length){box.innerHTML=opts.map((o,i)=>`<button type="button" class="opt" data-opt="${i}" role="radio" onclick="answer(${i})"><span class="bubble">${'ABCD'[i]}</span><span></span></button>`).join('')}
 [...box.children].forEach((el,i)=>{el.classList.toggle('sel',test.ans[test.idx]===i);
  el.setAttribute('aria-checked',test.ans[test.idx]===i);
  const tx=el.children[1];const alt=((useHi?q.o:q.o_hi)||[])[i];const html=esc(opts[i])+(alt&&alt!==opts[i]?'<small style="display:block;opacity:.75;font-weight:600">'+esc(alt)+'</small>':'');if(tx&&tx.innerHTML!==html)tx.innerHTML=html});
 document.querySelectorAll('#palette .pal').forEach((el,i)=>{const cls=palClass(i);if(el.className!==cls)el.className=cls});
 const prev=document.querySelector('[data-act="prev"]');if(prev){prev.disabled=test.idx===0;prev.style.opacity=test.idx===0?.45:''}
 const mark=document.querySelector('[data-act="mark"]');if(mark)mark.textContent=test.marked[test.idx]?'⚑ '+(hi()?'चिह्न हटाएँ व आगे':'Unmark & Next'):'⚑ '+(hi()?'चिह्नित करें व आगे':'Mark & Next');
 const next=document.querySelector('[data-act="next"]');if(next)next.textContent=(test.idx===test.qs.length-1?(hi()?'समीक्षा व जमा करें':'Review & Submit'):(hi()?'सुरक्षित करें व आगे':'Save & Next'))+' →';
 const lb=document.getElementById('qlangbtn');
 if(lb){if(q.q_hi){lb.style.display='';lb.textContent=useHi?'EN primary':'हिंदी प्राथमिक';lb.onclick=()=>{test.qLang=useHi?'en':'hi';S.lang=test.qLang;save();refreshTest()}}else lb.style.display='none'}
 const bm=document.getElementById('testbm');if(bm){const on=S.bookmarks.includes(gi);
  bm.textContent=(on?'★':'☆')+' '+(hi()?'बुकमार्क':'Bookmark');bm.onclick=()=>testBookmark(gi)}
 const pb=document.getElementById('pausebtn');if(pb)pb.textContent=test.paused?'▶ '+(hi()?'जारी रखें':'Resume'):'⏸ '+(hi()?'रोकें':'Pause');
 syncCounts();scrollPalToCur()}
window.refreshTest=function(){if(view!=='test'||!test)return;
 const pal=document.getElementById('palette');
 if(document.getElementById('testwrap')&&pal&&pal.children.length===test.qs.length&&document.getElementById('qopts')){
  updateTestUI();startTimer();return}
 const m=document.getElementById('main');m.innerHTML=testHTML();scrollPalToCur();startTimer()};
const prevRender=render;
render=function(){if(view==='test'&&test&&document.getElementById('testwrap')&&!window.__forceFullRender){refreshTest();return}prevRender()};

/* --- instant option select: DOM-only, zero re-render --- */
answer=function(i){if(!test||test.submitted||test.paused)return;
 if(test.proctor){const now=Date.now();test.proctor.perQTime=test.proctor.perQTime||{};
  test.proctor.perQTime[test.idx]=(test.proctor.perQTime[test.idx]||0)+Math.round((now-(test.qStart||now))/1000);test.qStart=now}
 test.ans[test.idx]=i;test.visited=test.visited||{};test.visited[test.idx]=1;
 document.querySelectorAll('#testwrap .opt').forEach((el,j)=>{el.classList.toggle('sel',j===i);el.setAttribute('aria-checked',j===i)});
 const pal=document.querySelector(`[data-pal="${test.idx}"]`);if(pal)pal.className=palClass(test.idx);
 syncCounts();
 saveActive()};
window.gotoQ=function(i){if(!test||test.paused)return;flushSave();test.idx=Math.max(0,Math.min(test.qs.length-1,i));
 test.visited=test.visited||{};test.visited[test.idx]=1;
 if(test.perQ)test.qDeadline=Date.now()+test.perQ*1000;
 if(test.proctor)test.qStart=Date.now();
 refreshTest();saveActive()};
window.prevQ=function(){gotoQ(test.idx-1)};
nextQ=function(){if(test.paused)return;flushSave();
 if(test.idx<test.qs.length-1)gotoQ(test.idx+1);else confirmSubmitTest()};
window.markNext=function(){if(test.paused)return;test.marked[test.idx]=!test.marked[test.idx];flushSave();
 if(test.idx<test.qs.length-1)gotoQ(test.idx+1);else refreshTest()};
window.clearResponse=function(){if(!test||test.paused)return;delete test.ans[test.idx];flushSave();refreshTest()};
window.togglePause=function(){if(!test||test.proctored)return;
 if(test.paused){test.deadline+=Date.now()-test.pausedAt;if(test.perQ&&test.qDeadline)test.qDeadline+=Date.now()-test.pausedAt;
  test.paused=false;toast(hi()?'टेस्ट जारी है':'Test resumed')}
 else{test.paused=true;test.pausedAt=Date.now();flushSave();toast(hi()?'टेस्ट रुका है — समय नहीं घटेगा':'Paused — timer stopped')}
 refreshTest()};
window.testBookmark=function(gi){if(gi<0)return;const on=S.bookmarks.includes(gi);
 S.bookmarks=on?S.bookmarks.filter(x=>x!==gi):[...S.bookmarks,gi];save();
 const b=document.getElementById('testbm');if(b)b.textContent=(on?'☆':'★')+' '+(hi()?'बुकमार्क':'Bookmark');
 toast(on?(hi()?'बुकमार्क हटाया गया':'Bookmark removed'):(hi()?'★ बुकमार्क सुरक्षित':'★ Bookmark saved'))};

/* --- timer with warnings, text-only updates --- */
startTimer=function(){clearInterval(timerInt);timerInt=setInterval(()=>{
 if(view!=='test'||!test||test.submitted||test.paused)return;
 const remain=Math.round((test.deadline-Date.now())/1000),el=document.getElementById('timer');
 if(el){const tx=fmt(Math.max(0,remain));if(el.textContent!==tx)el.textContent=tx;el.classList.toggle('low',remain<300);
  el.classList.toggle('warn',remain>=300&&remain<600)}
 test.__warned=test.__warned||{};
 [[600,'10'],[300,'5'],[60,'1']].forEach(([at,lab])=>{
  if(remain<=at&&remain>at-3&&!test.__warned[at]){test.__warned[at]=1;
   toast('⏰ '+(hi()?lab+' मिनट शेष हैं!':lab+' minute'+(lab==='1'?'':'s')+' left!'))}});
 if(test.perQ){const qr=Math.round((test.qDeadline-Date.now())/1000),qe=document.getElementById('qtimer');
  if(qe)qe.textContent=fmt(Math.max(0,qr));
  if(qr<=0){if(test.idx<test.qs.length-1)gotoQ(test.idx+1);else submitTest();return}}
 if(remain<=0)submitTest()},250)};

/* --- submit summary: section-wise + jump to left/marked --- */
confirmSubmitTest=function(){if(!test||test.submitted)return;flushSave();
 const c=counts(),secs=sections();
 const secRows=secs.map(s=>{const tot=s.end-s.start+1;
  const done=test.qs.slice(s.start,s.end+1).filter((_,j)=>test.ans[s.start+j]!==undefined).length;
  return `${secLabel(s.cat)}: <b>${done}/${tot}</b>`}).join(' • ');
 const firstLeft=test.qs.findIndex((_,i)=>test.ans[i]===undefined);
 const firstMarked=test.qs.findIndex((_,i)=>test.marked[i]);
 appModal('📝',hi()?'टेस्ट जमा करें?':'Submit test?','',
  `<div style="text-align:left;line-height:1.8;font-size:14.5px">
   ✓ ${hi()?'उत्तर दिए':'Answered'}: <b>${c.answered}/${test.qs.length}</b> &nbsp; ⚑ ${hi()?'चिह्नित':'Marked'}: <b>${c.marked}</b> &nbsp; ${hi()?'बिना उत्तर':'Not answered'}: <b>${c.left}</b><br>
   ${secRows}<br>
   <span class="sub">${hi()?'जमा करने के बाद उत्तर बदले नहीं जा सकेंगे।':'Answers cannot be changed after submission.'}</span></div>
   ${firstLeft>=0?`<button class="btn btn-ghost" onclick="closeModal();gotoQ(${firstLeft})">${hi()?'पहला छोड़ा प्रश्न':'First unanswered'} (${firstLeft+1})</button>`:''}
   ${firstMarked>=0?`<button class="btn btn-ghost" onclick="closeModal();gotoQ(${firstMarked})">${hi()?'चिह्नित देखें':'Review marked'} (${firstMarked+1})</button>`:''}
   <button class="btn btn-ghost" onclick="closeModal()">${hi()?'रद्द करें':'Cancel'}</button>
   <button type="button" id="confirmsubmit" class="btn submitbtn">${hi()?'हाँ, जमा करें':'Yes, Submit'} ✓</button>`);
 const b=document.getElementById('confirmsubmit');
 if(b)b.addEventListener('click',()=>{if(b.disabled)return;b.disabled=true;
  b.textContent=hi()?'जमा हो रहा है…':'Submitting…';
  requestAnimationFrame(()=>setTimeout(()=>{closeModal();submitTest()},0))})};
const prevSubmit=submitTest;
submitTest=function(){flushSave();prevSubmit()};

/* --- keyboard: A-D / 1-4 / arrows / M / C, capture to avoid double-fire --- */
document.addEventListener('keydown',e=>{
 if(view!=='test'||!test||test.submitted)return;
 if(e.target.matches&&e.target.matches('input,select,textarea'))return;
 const k=e.key.toLowerCase();
 if(['1','2','3','4'].includes(k)){e.preventDefault();e.stopPropagation();answer(+k-1)}
 else if(['a','b','c','d'].includes(k)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();e.stopPropagation();answer('abcd'.indexOf(k))}
 else if(k==='arrowright'){e.preventDefault();e.stopPropagation();nextQ()}
 else if(k==='arrowleft'){e.preventDefault();e.stopPropagation();prevQ()}
 else if(k==='m'){e.preventDefault();e.stopPropagation();test.marked[test.idx]=!test.marked[test.idx];flushSave();refreshTest()}
 else if(k==='c'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();e.stopPropagation();clearResponse()}
},true);

/* --- resume chip on dashboard when a test is in progress --- */
const mo=new MutationObserver(()=>{
 if(view!=='dashboard'||document.getElementById('resumechip'))return;
 let act=null;try{act=JSON.parse(localStorage.getItem('uksssc_active')||'null')}catch(e){}
 if(!act||!act.qs||act.deadline<Date.now())return;
 const main=document.getElementById('main');if(!main||!main.children.length)return;
 const answered=Object.keys(act.ans||{}).length;
 const d=document.createElement('div');d.className='resumechip';d.id='resumechip';
 d.innerHTML=`<span style="font-size:24px">⏸</span><div style="flex:1"><b>${hi()?'अधूरा टेस्ट चल रहा है':'Test in progress'}</b>
 <div class="sub">${esc(act.title||'')} • ${answered}/${act.qs.length} ${hi()?'उत्तर दिए':'answered'} • ${fmt(Math.max(0,Math.round((act.deadline-Date.now())/1000)))} ${hi()?'शेष':'left'}</div></div>
 <button class="btn btn-orange" onclick="test=JSON.parse(localStorage.getItem('uksssc_active'));view='test';window.__forceFullRender=true;render();window.__forceFullRender=false">${hi()?'जारी रखें':'Resume'} →</button>
 <button class="btn btn-ghost" onclick="localStorage.removeItem('uksssc_active');document.getElementById('resumechip').remove()">${hi()?'छोड़ दें':'Discard'}</button>`;
 main.prepend(d)});
mo.observe(document.body,{childList:true,subtree:true});
})();
