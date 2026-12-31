/* PYQ questions in-portal (31 Dec 2026): clicking a paper shows the actual
   questions + options here, extracted from the source transcription
   (Studyfry / TheExamPillar, credited per paper) into pyq-questions.json.
   No OMR-only view. Missing extractions are labelled honestly per question. */
let PYQ_Q=null, PYQ_Q_LOADING=false;
function pyqLoadQ(cb){
 if(PYQ_Q){cb&&cb();return}
 if(PYQ_Q_LOADING)return; PYQ_Q_LOADING=true;
 fetch('pyq-questions.json').then(r=>r.json()).then(j=>{PYQ_Q=j;PYQ_Q_LOADING=false;render();cb&&cb()})
 .catch(()=>{PYQ_Q_LOADING=false;PYQ_Q={};render()});
}
const _startPyqOmr=startPyqOmr;
startPyqOmr=function(id){pyqLoadQ();_startPyqOmr(id)};
function pyqKeyOf(p,n){
 if(p.id==='p2025')return pyqKey2025()[n];
 if(p.id==='p2022')return n>=21?pyqPapers()[1].omr.answers[n-21]:null;
 return p.key?p.key[n-1]:null;
}
pyqOmrHTML=function(){
 const hi=S.lang==='hi';
 const id=pyqOmr.paper||'p2022';
 const p=pyqAll().find(x=>x.id===id);
 if(!p)return `<div class="card" style="padding:24px">${hi?'प्रश्न-पत्र नहीं मिला।':'Paper not found.'}</div>`;
 const qs=p.qs||100;
 const questions=PYQ_Q?PYQ_Q[id]:null;
 const have=questions?questions.filter(Boolean).length:0;
 const answered=Object.keys(pyqOmr.ans).length;
 const flagged=id==='p2022'?new Set(pyqPapers()[1].omr.flagged):new Set();
 const stateOf=n=>{const k=pyqKeyOf(p,n),mine=pyqOmr.ans[n];
  if(k==='DELETE')return'delete'; if(!k||k==='-'||flagged.has(n))return'flag';
  if(!mine)return'blank'; return k.split('&').includes(mine)?'right':'wrong'};
 let result='';
 if(pyqOmr.done){let right=0,wrong=0,skip=0,scored=0;
  for(let n=1;n<=qs;n++){const st=stateOf(n);if(st==='delete'||st==='flag')continue;scored++;
   if(st==='right')right++;else if(st==='wrong')wrong++;else skip++}
  result=`<div class="card" style="margin:18px 0;padding:24px"><h3 style="margin-top:0">${hi?'आपका परिणाम':'Your Result'}</h3>
   <div class="stats3"><div><b>${(right-wrong*0.25).toFixed(2)}</b><small>${hi?'अंक':'score'} / ${scored} (+1 / −0.25)</small></div>
   <div><b>${right}</b><small>${hi?'सही':'correct'}</small></div><div><b>${wrong}</b><small>${hi?'गलत':'wrong'}</small></div><div><b>${skip}</b><small>${hi?'रिक्त':'blank'}</small></div></div>
   <div class="revtabs" style="margin-top:14px">${[['all',hi?'सभी':'All'],['right','✓ '+(hi?'सही':'Correct')],['wrong','✗ '+(hi?'गलत':'Wrong')],['blank','— '+(hi?'छोड़े':'Skipped')]].map(([k,lb])=>`<button class="revtab ${omrFilter===k?'on':''}" onclick="omrFilter='${k}';render()">${lb}</button>`).join('')}</div>
   <button class="btn btn-ghost" onclick="omrReset()">${hi?'फिर से हल करें':'Attempt Again'}</button></div>`}
 const submitBtn=pyqOmr.done?'':`<button class="btn btn-orange" onclick="appConfirm(L('Submit paper? Answers cannot be changed after submission.','प्रश्न-पत्र जमा करें? जमा करने के बाद उत्तर बदले नहीं जा सकेंगे।'),omrSubmit,'📝')">${hi?'प्रश्न-पत्र जमा करें':'Submit Paper'} (${answered}/${qs})</button>`;
 const cards=!PYQ_Q
  ?`<div class="card" style="padding:32px;text-align:center"><b>${hi?'प्रश्न लोड हो रहे हैं…':'Loading questions…'}</b></div>`
  :Array.from({length:qs},(_,i)=>i+1).map(n=>{
   const item=questions?questions[n-1]:null, k=pyqKeyOf(p,n), mine=pyqOmr.ans[n], st=pyqOmr.done?stateOf(n):'';
   if(pyqOmr.done&&omrFilter!=='all'&&omrFilter!==st)return'';
   const opts=item?item[1]:['','','',''];
   return `<article class="card" style="padding:22px" id="pyqq${n}">
    <div style="display:flex;gap:10px;align-items:flex-start">
     <span class="badge" style="margin:0;flex:none;background:${st==='right'?'#dcfce7':st==='wrong'?'#fee2e2':'var(--g-soft,#eef2f7)'};color:${st==='right'?'#166534':st==='wrong'?'#991b1b':'var(--g-head)'}">Q${n}${st==='right'?' ✓':st==='wrong'?' ✗':''}</span>
     <b style="font-size:17px;line-height:1.55;color:var(--g-head)">${item?esc(item[0]):(hi?'इस प्रश्न का पाठ स्रोत प्रतिलेखन से नहीं निकल सका — स्रोत प्रश्न-पत्र पर देखें।':'Question text could not be extracted from the source transcription — see the source paper.')}</b></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-top:16px">
    ${'ABCD'.split('').map((ch,i)=>{const isKey=pyqOmr.done&&k&&k.split('&').includes(ch),isMine=mine===ch;
     return `<button ${pyqOmr.done?'disabled':''} onclick="omrPick(${n},'${ch}')" style="text-align:left;padding:14px 16px;border-radius:13px;cursor:${pyqOmr.done?'default':'pointer'};font:inherit;line-height:1.5;border:1.5px solid ${isKey?'#16a34a':isMine?(pyqOmr.done?'#dc2626':'var(--g-head)'):'var(--line)'};background:${isKey?'#dcfce7':isMine?(pyqOmr.done?'#fee2e2':'#e8f0fd'):'var(--card)'};color:var(--g-body)">
      <b style="color:var(--g-head)">${ch}.</b> ${esc(opts[i]||'—')}${isKey?' ✓':''}</button>`}).join('')}
    </div>
    ${k==='DELETE'?`<p class="sub" style="margin-top:12px">${hi?'निरस्त प्रश्न — मूल्यांकन नहीं':'DELETE — cancelled, not scored'}</p>`
     :flagged.has(n)?`<p class="sub" style="margin-top:12px">${hi?'असत्यापित उत्तर — मूल्यांकन नहीं':'Unverified answer — not scored'}</p>`
     :(!k||k==='-')?`<p class="sub" style="margin-top:12px">${hi?'उत्तर-कुंजी नहीं निकाली — मूल्यांकन नहीं':'Answer key not extracted — not scored'}</p>`
     :pyqOmr.done?`<p class="sub" style="margin-top:12px"><b>${hi?'सही उत्तर':'Correct answer'}: ${k}</b>${mine?' • '+(hi?'आपका उत्तर':'Your answer')+': '+mine:''}</p>`:''}
   </article>`}).join('');
 return `<button class="btn btn-ghost" onclick="go('pyq')">← ${t('pyq')}</button>
 <h1 style="margin:16px 0 8px">${esc(p.exam)} (${esc(p.dateLabel)})</h1>
 <p class="sub" style="max-width:880px;line-height:1.65">${hi?`वास्तविक प्रश्न व विकल्प यहीं पोर्टल में हैं — विकल्प चुनकर हल करें। ${have}/${qs} प्रश्न स्रोत प्रतिलेखन से निकाले गए। +1 / −0.25। उत्तर इस ब्राउज़र में सुरक्षित।`:`Actual questions and options are right here in the portal — tap an option to answer. ${have}/${qs} questions extracted from the source transcription. +1 / −0.25. Answers saved in this browser.`}</p>
 <div style="position:sticky;top:84px;z-index:5;display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:16px 0;padding:12px 16px;border-radius:14px;background:var(--card);border:1px solid var(--line);box-shadow:0 8px 24px rgba(15,23,42,.08)">
  <b style="color:var(--g-head)">${answered}/${qs} ${hi?'हल किए':'answered'}</b>
  <div class="accbar" style="flex:1;min-width:120px"><i style="width:${qs?Math.round(answered/qs*100):0}%"></i></div>
  ${submitBtn}
  <a class="btn btn-ghost" target="_blank" rel="noopener" href="${p.src}">${hi?'स्रोत':'Source'}: ${esc(p.srcName||'paper')} ↗</a></div>
 ${result}
 <div style="display:grid;gap:16px">${cards}</div>
 ${submitBtn?`<div style="margin-top:18px">${submitBtn}</div>`:''}
 <p class="sub" style="margin-top:18px;line-height:1.65">${esc(p.note)} ${hi?'प्रश्न-पाठ स्रोत':'Question text source'}: ${esc(p.srcName||'')} — ${esc(p.src)}</p>`;
};
