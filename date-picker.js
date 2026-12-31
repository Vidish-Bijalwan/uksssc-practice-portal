/* Dashboard date chip: real calendar picker (31 Dec 2026).
   The chip was a plain <span> with a decorative ▾ — clicking did nothing.
   Selecting a date filters the dashboard Current Affairs card (and QOD)
   to that date and points the CA archive at the same day. */
(function(){
"use strict";
function isoLocal(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
window.dashDate=window.dashDate||isoLocal(new Date());
let calMonth=null,anchorEl=null;
const css=document.createElement('style');
css.textContent=`
.datechip{cursor:pointer;font:inherit}
.datechip:hover{border-color:#c96f2e!important}
.datechip:focus-visible{outline:3px solid rgba(201,111,46,.45);outline-offset:2px}
#datepicker{position:fixed;z-index:340;width:min(340px,calc(100vw - 24px));background:var(--ivory,#fffaf0);color:var(--g-body,#44403c);border:1px solid var(--tan,#e7d8bd);border-radius:18px;box-shadow:0 24px 60px rgba(60,40,10,.28);padding:16px;box-sizing:border-box}
#datepicker .dp-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
#datepicker .dp-title{font-weight:800;color:var(--g-head,#1c2b4a);font-size:16px;text-transform:capitalize}
#datepicker .dp-nav{width:38px;height:38px;border-radius:11px;border:1px solid var(--tan,#e7d8bd);background:transparent;color:var(--g-head,#1c2b4a);font-size:18px;cursor:pointer}
#datepicker .dp-nav:hover{border-color:#c96f2e}
#datepicker .dp-sub{font-size:12px;opacity:.78;margin:0 0 10px}
#datepicker .dp-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
#datepicker .dp-wd{text-align:center;font-size:11px;font-weight:700;opacity:.65;padding:4px 0;text-transform:capitalize}
#datepicker .dp-day{position:relative;min-height:42px;border:1px solid transparent;border-radius:11px;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:4px 0 8px}
#datepicker .dp-day:hover:not(:disabled){border-color:#c96f2e}
#datepicker .dp-day:disabled{opacity:.28;cursor:not-allowed}
#datepicker .dp-day.today{border-color:#c96f2e}
#datepicker .dp-day.sel{background:#1c2b4a;color:#fff7e8}
#datepicker .dp-dot{position:absolute;left:50%;bottom:5px;transform:translateX(-50%);width:6px;height:6px;border-radius:50%;background:#c96f2e}
#datepicker .dp-day.sel .dp-dot{background:#ffb26b}
#datepicker .dp-foot{display:flex;gap:8px;margin-top:14px}
#datepicker .dp-foot button{flex:1;min-height:42px;border-radius:11px;font:inherit;font-weight:700;cursor:pointer;border:1px solid var(--tan,#e7d8bd);background:transparent;color:var(--g-head,#1c2b4a)}
#datepicker .dp-foot .dp-today{background:#c96f2e;border-color:#c96f2e;color:#fff}
@media(max-width:560px){#datepicker{left:12px!important;right:12px;width:auto;top:auto!important;bottom:calc(12px + env(safe-area-inset-bottom))}}
`;
document.head.appendChild(css);
function hi(){try{return S.lang==='hi'}catch(e){return false}}
function groupsByDate(){const m={};try{(window.caGroups?caGroups():[]).forEach(([label,g])=>{if(g&&g.date)m[g.date]={label,count:g.items.length}})}catch(e){}return m}
function closeDatePicker(){const el=document.getElementById('datepicker');if(el)el.remove();if(anchorEl)anchorEl.setAttribute('aria-expanded','false');document.removeEventListener('click',outside,true);document.removeEventListener('keydown',keys,true)}
function outside(e){const el=document.getElementById('datepicker');if(el&&!el.contains(e.target)&&e.target!==anchorEl&&!anchorEl.contains(e.target))closeDatePicker()}
function keys(e){if(e.key==='Escape'){closeDatePicker();if(anchorEl)anchorEl.focus()}}
function renderCal(){
 const el=document.getElementById('datepicker');if(!el)return;
 const y=calMonth.getFullYear(),mo=calMonth.getMonth(),avail=groupsByDate(),today=isoLocal(new Date());
 const title=calMonth.toLocaleDateString(hi()?'hi-IN':'en-IN',{month:'long',year:'numeric'});
 const first=new Date(y,mo,1),start=(first.getDay()+6)%7,days=new Date(y,mo+1,0).getDate();
 const wd=[...Array(7)].map((_,i)=>new Date(2026,11,28+i).toLocaleDateString(hi()?'hi-IN':'en-IN',{weekday:'short'}));
 let cells=wd.map(w=>`<span class="dp-wd">${w}</span>`).join('')+'<span></span>'.repeat(start);
 for(let d=1;d<=days;d++){const iso=isoLocal(new Date(y,mo,d)),a=avail[iso];
  cells+=`<button type="button" class="dp-day${iso===window.dashDate?' sel':''}${iso===today?' today':''}" data-date="${iso}" ${iso>today?'disabled':''} aria-label="${iso}${a?', '+a.count+(hi()?' समाचार':' current affairs items'):''}" aria-pressed="${iso===window.dashDate}">${d}${a?'<i class="dp-dot"></i>':''}</button>`}
 el.innerHTML=`<div class="dp-h"><button type="button" class="dp-nav" data-nav="-1" aria-label="${hi()?'पिछला महीना':'Previous month'}">‹</button><span class="dp-title">${title}</span><button type="button" class="dp-nav" data-nav="1" aria-label="${hi()?'अगला महीना':'Next month'}">›</button></div>
 <p class="dp-sub">${hi()?'तिथि चुनें — डैशबोर्ड के समसामयिक समाचार उसी दिन के दिखेंगे। बिंदु = उस दिन समाचार उपलब्ध।':'Pick a date — dashboard current affairs will show that day. Dot = news available that day.'}</p>
 <div class="dp-grid">${cells}</div>
 <div class="dp-foot"><button type="button" class="dp-today" data-today="1">${hi()?'आज':'Today'}</button><button type="button" data-close="1">${hi()?'बंद करें':'Close'}</button></div>`;
 el.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{calMonth=new Date(y,mo+ +b.dataset.nav,1);renderCal()});
 el.querySelectorAll('.dp-day').forEach(b=>b.onclick=()=>selectDate(b.dataset.date));
 el.querySelector('[data-today]').onclick=()=>selectDate(today);
 el.querySelector('[data-close]').onclick=closeDatePicker;
}
function selectDate(iso){
 window.dashDate=iso;
 const a=groupsByDate()[iso];
 if(a&&typeof caDay!=='undefined'){caDay=a.label;if(typeof caDayShow!=='undefined')caDayShow=10}
 closeDatePicker();
 if(window.render)render();
 if(window.toast)toast(a?(hi()?`${a.count} समाचार — ${iso}`:`${a.count} current affairs items — ${iso}`):(hi()?`इस तिथि का कोई समाचार नहीं — ${iso}`:`No current affairs for ${iso}`));
 const chip=document.querySelector('.datechip');if(chip)chip.focus();
}
window.openDatePicker=function(btn){
 if(document.getElementById('datepicker')){closeDatePicker();return}
 anchorEl=btn;btn.setAttribute('aria-expanded','true');
 const sel=new Date(window.dashDate+'T12:00:00');calMonth=new Date(sel.getFullYear(),sel.getMonth(),1);
 const el=document.createElement('div');el.id='datepicker';el.setAttribute('role','dialog');el.setAttribute('aria-label',hi()?'तिथि चुनें':'Choose date');
 document.body.appendChild(el);renderCal();
 if(window.innerWidth>560){const r=btn.getBoundingClientRect();el.style.top=(r.bottom+8)+'px';el.style.left=Math.max(12,Math.min(r.right-el.offsetWidth,window.innerWidth-el.offsetWidth-12))+'px'}
 setTimeout(()=>{document.addEventListener('click',outside,true);document.addEventListener('keydown',keys,true);
  const f=el.querySelector('.dp-day.sel')||el.querySelector('.dp-today');if(f)f.focus()},0);
};
window.openDashCaDate=function(){
 const a=groupsByDate()[window.dashDate];
 if(a){if(typeof caDay!=='undefined')caDay=a.label;if(typeof caDayShow!=='undefined')caDayShow=10;go('current')}
 else if(window.toast)toast(hi()?'चुनी तिथि का कोई समाचार नहीं — दूसरी तिथि चुनें':'No current affairs for the selected date — pick another date');
};
})();
