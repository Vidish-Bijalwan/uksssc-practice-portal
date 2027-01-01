/* Realtime leaderboard Option 1 podium (2027-01-01). Real registered users only. */
(function(){
'use strict';
var period='week',data=null,loading=false,timer=null;
function hi(){try{return S.lang==='hi'}catch(e){return false}}
function L(a,b){return hi()?b:a}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function initials(n){return esc(String(n||'?').trim().split(/\s+/).map(function(x){return x[0]}).join('').slice(0,2).toUpperCase()||'?')}
var css=document.createElement('style');css.id='leaderboard-css';
css.textContent=[
'.lb-wrap{max-width:1180px;margin:0 auto;padding:8px 4px 44px}',
'.lb-head{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;justify-content:space-between}',
'.lb-head h1{margin:0;font-size:clamp(26px,4vw,38px);color:var(--g-head,#0a2a5e);display:flex;gap:12px;align-items:center;flex-wrap:wrap}',
'.lb-live{background:#e7f6ec;color:#137333;border:1px solid #b7e1c4;font-size:12px;font-weight:900;padding:5px 12px;border-radius:999px}',
'.lb-live i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#1e9e4a;margin-right:6px}',
'.lb-sub{color:var(--g-sec,#7d6a4f);margin-top:6px;font-size:15px}',
'.lb-updated{color:var(--g-sec,#7d6a4f);font-size:13px;font-weight:650;padding-top:10px}',
'.lb-tabs{display:inline-flex;gap:4px;background:var(--ivory,#fffaf0);border:1px solid var(--tan,#e7d3ac);border-radius:14px;padding:5px;margin:18px 0;flex-wrap:wrap}',
'.lb-tab{border:0;background:transparent;color:var(--g-body,#453723);font-weight:750;padding:10px 20px;border-radius:10px;cursor:pointer;min-height:44px;font-size:15px}',
'.lb-tab.on{background:#0a2a5e;color:#fff7e8}',
'.lb-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}',
'.lb-card{background:linear-gradient(180deg,#fffaf0,#fdf3df);border:1px solid var(--tan,#e7d3ac);border-radius:22px;padding:26px 22px 0;box-shadow:0 14px 34px rgba(90,60,20,.08);overflow:hidden}',
'.lb-top-label{text-align:center;letter-spacing:.22em;font-weight:900;color:#c2541b;font-size:13px}',
'.lb-podium{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:14px;align-items:end;margin-top:18px}',
'.lb-person{text-align:center;min-width:0}',
'.lb-ava{width:104px;height:104px;border-radius:50%;margin:0 auto;display:grid;place-items:center;font-size:34px;font-weight:900;color:#fff7e8;background:linear-gradient(135deg,#7a8aa0,#46586e);border:5px solid #d8dde3;position:relative}',
'.lb-person.first .lb-ava{width:132px;height:132px;font-size:42px;background:linear-gradient(135deg,#e8a33d,#c2541b);border-color:#f2c14e}',
'.lb-person.third .lb-ava{background:linear-gradient(135deg,#c97b4a,#8a4b26);border-color:#e0a173}',
'.lb-crown{font-size:34px;line-height:1;color:#e8a33d}',
'.lb-badge{position:absolute;right:-4px;bottom:2px;width:34px;height:34px;border-radius:50%;background:#e8a33d;color:#fff;display:grid;place-items:center;font-size:16px;border:3px solid #fffaf0}',
'.lb-person.second .lb-badge{background:#7a8aa0}.lb-person.third .lb-badge{background:#c97b4a}',
'.lb-name{font-size:clamp(17px,2.4vw,24px);font-weight:900;color:var(--g-head,#0a2a5e);margin-top:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.lb-meta{color:var(--g-sec,#7d6a4f);font-size:13px;margin:3px 0 10px}',
'.lb-xp{display:inline-block;background:#c2541b;color:#fff7e8;font-weight:900;border-radius:999px;padding:7px 16px}',
'.lb-person.second .lb-xp{background:#0a2a5e}',
'.lb-streak{color:#c2541b;font-weight:800;margin:10px 0 16px;font-size:14px}',
'.lb-step{border-radius:16px 16px 0 0;display:grid;place-items:center;font-size:54px;font-weight:900;min-height:92px}',
'.lb-step.s1{background:linear-gradient(180deg,#0d3a7d,#0a2a5e);color:#fff7e8;min-height:132px}',
'.lb-step.s2{background:#f3e3c4;color:#8a7a63}.lb-step.s3{background:#f7e8d2;color:#c97b4a}',
'.lb-empty{padding:44px 20px;text-align:center;color:var(--g-sec,#7d6a4f)}',
'.lb-side p{color:#fff7e8!important}.lb-side{background:linear-gradient(160deg,#0d3a7d,#0a2a5e);color:#fff7e8;border-radius:22px;padding:24px}',
'.lb-side small{letter-spacing:.18em;font-weight:800;opacity:.85}',
'.lb-rank{font-size:52px;font-weight:900;line-height:1.1;margin:8px 0}',
'.lb-side .bar{height:8px;background:rgba(255,247,232,.25);border-radius:99px;overflow:hidden;margin:14px 0}',
'.lb-side .bar i{display:block;height:100%;background:#f2a65a;border-radius:99px}',
'.lb-cta{display:block;text-align:center;background:#d95d1e;color:#fff7e8!important;font-weight:900;border:0;width:100%;padding:15px;border-radius:13px;cursor:pointer;font-size:16px;min-height:52px}',
'.lb-list{background:var(--ivory,#fffaf0);border:1px solid var(--tan,#e7d3ac);border-radius:22px;margin-top:20px;overflow:hidden}',
'.lb-list-head{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:20px 22px 8px;flex-wrap:wrap}',
'.lb-list-head h2{margin:0;color:var(--g-head,#0a2a5e);font-size:24px}',
'.lb-row{display:grid;grid-template-columns:52px minmax(150px,1fr) 110px 80px 100px 90px;gap:10px;align-items:center;padding:14px 22px;border-top:1px solid #f0dfc2}',
'.lb-row.head{font-size:11px;letter-spacing:.12em;color:var(--g-sec,#7d6a4f);font-weight:900;border-top:0}',
'.lb-row.me{background:#fdeeda;box-shadow:inset 4px 0 0 #d95d1e}',
'.lb-rnum{font-size:22px;font-weight:900;color:#0a2a5e;text-align:center}',
'.lb-learner{display:flex;gap:12px;align-items:center;min-width:0}',
'.lb-mini{width:46px;height:46px;border-radius:50%;flex:none;display:grid;place-items:center;background:linear-gradient(135deg,#0d3a7d,#46586e);color:#fff7e8;font-weight:900}',
'.lb-learner b{color:var(--g-head,#0a2a5e);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.lb-learner small{color:var(--g-sec,#7d6a4f)}',
'.lb-you{background:#fdeeda;color:#c2541b;border:1px solid #f2c14e;font-size:10px;font-weight:900;border-radius:999px;padding:2px 8px;margin-left:6px}',
'.lb-num{font-weight:800;color:var(--g-body,#453723)}',
'html[data-theme=dark] .lb-card,html[data-theme=dark] .lb-list{background:#332619;border-color:#57432c}',
'html[data-theme=dark] .lb-row{border-color:#57432c}html[data-theme=dark] .lb-row.me{background:#45331f}',
'html[data-theme=dark] .lb-step.s2{background:#45331f;color:#d8c6a8}html[data-theme=dark] .lb-step.s3{background:#3a2c1c}',
'html[data-theme=dark] .lb-tabs{background:#332619;border-color:#57432c}html[data-theme=dark] .lb-tab{color:#f3e7d3}',
'@media(max-width:900px){.lb-grid{grid-template-columns:1fr}.lb-row{grid-template-columns:40px minmax(120px,1fr) 90px 70px}.lb-row .hide-m{display:none}}',
'@media(max-width:560px){.lb-podium{gap:6px}.lb-ava{width:72px;height:72px;font-size:24px}.lb-person.first .lb-ava{width:92px;height:92px}.lb-card{padding:20px 10px 0}.lb-step{font-size:36px;min-height:70px}.lb-step.s1{min-height:100px}.lb-row{padding:12px 14px;grid-template-columns:34px minmax(105px,1fr) 82px 62px}}'
].join('');
document.head.appendChild(css);
function load(){
 if(loading)return;loading=true;
 var h={'Content-Type':'application/json'};
 try{if(localStorage.uksssc_token)h.Authorization='Bearer '+localStorage.uksssc_token}catch(e){}
 fetch('/api/leaderboard?period='+period,{headers:h}).then(function(r){return r.json()}).then(function(d){
  loading=false;data=d;if(typeof view!=='undefined'&&view==='leaderboard')render();
 }).catch(function(){loading=false;data={rows:[],total:0,error:true};if(typeof view!=='undefined'&&view==='leaderboard')render()});
}
window.__lbPeriod=function(p){period=p;data=null;render();load()};
function person(r,cls,step){
 if(!r)return '<div class="lb-person '+cls+'"><div class="lb-empty">—</div><div class="lb-step '+step+'">'+step.slice(1)+'</div></div>';
 return '<div class="lb-person '+cls+'">'+(cls==='first'?'<div class="lb-crown">♛</div>':'')+
 '<div class="lb-ava">'+initials(r.name)+'<span class="lb-badge">'+r.rank+'</span></div>'+
 '<div class="lb-name">'+esc(r.name)+(r.me?'<span class="lb-you">'+L('YOU','आप')+'</span>':'')+'</div>'+
 '<div class="lb-meta">'+L('Police Constable 2027','पुलिस कांस्टेबल 2027')+' • '+r.tests+' '+L('tests','टेस्ट')+'</div>'+
 '<span class="lb-xp">⚡ '+r.xp.toLocaleString('en-IN')+' XP</span>'+
 '<div class="lb-streak">🔥 '+r.streak+' '+L('day streak','दिन स्ट्रीक')+'</div>'+
 '<div class="lb-step '+step+'">'+r.rank+'</div></div>';
}
window.leaderboardHTML=function(){
 if(!data){load();return '<div class="lb-wrap"><div class="lb-empty">'+L('Loading leaderboard…','लीडरबोर्ड लोड हो रहा है…')+'</div></div>'}
 var rows=data.rows||[],me=data.me;
 var tabs=[['today',L('Today','आज')],['week',L('This Week','इस सप्ताह')],['month',L('This Month','इस माह')],['all',L('All Time','सभी समय')]];
 var upd=data.updatedAt?new Date(data.updatedAt).toLocaleTimeString(hi()?'hi-IN':'en-IN',{hour:'numeric',minute:'2-digit'}):'';
 var side=me?'<div class="lb-side"><small>'+L('YOUR CURRENT RANK','आपकी वर्तमान रैंक')+'</small><div class="lb-rank">#'+me.rank+'</div>'+
  '<div style="font-size:20px;font-weight:900">★ '+me.xp.toLocaleString('en-IN')+' XP</div><div style="opacity:.85">'+me.tests+' '+L('tests','टेस्ट')+' • '+me.accuracy+'% '+L('accuracy','सटीकता')+'</div>'+
  '<div class="bar"><i style="width:'+Math.min(100,me.accuracy)+'%"></i></div>'+
  '<button class="lb-cta" onclick="go(\'practice\')">'+L('Keep Practicing','अभ्यास जारी रखें')+' →</button></div>'
 :'<div class="lb-side"><small>'+L('YOUR CURRENT RANK','आपकी वर्तमान रैंक')+'</small><div class="lb-rank">—</div><p style="opacity:.9">'+L('Login and complete a test to appear on the leaderboard.','लीडरबोर्ड में आने के लिए लॉगिन करके टेस्ट पूरा करें।')+'</p><button class="lb-cta" onclick="go(\'practice\')">'+L('Start Practice','अभ्यास शुरू करें')+' →</button></div>';
 var list=rows.slice(3).map(function(r){
  return '<div class="lb-row'+(r.me?' me':'')+'"><div class="lb-rnum">'+r.rank+'</div>'+
  '<div class="lb-learner"><span class="lb-mini">'+initials(r.name)+'</span><span style="min-width:0"><b>'+esc(r.name)+(r.me?'<span class="lb-you">'+L('YOU','आप')+'</span>':'')+'</b><small>'+L('Police Constable 2027','पुलिस कांस्टेबल 2027')+'</small></span></div>'+
  '<div class="lb-num">⚡ '+r.xp.toLocaleString('en-IN')+'</div><div class="lb-num">🔥 '+r.streak+'</div>'+
  '<div class="lb-num hide-m">'+r.answered+'</div><div class="lb-num hide-m">'+r.accuracy+'%</div></div>'}).join('');
 return '<div class="lb-wrap"><div class="lb-head"><div><h1>'+L('Realtime Leaderboard','रियलटाइम लीडरबोर्ड')+' <span class="lb-live"><i></i>LIVE</span></h1>'+
 '<div class="lb-sub">'+L("See who's topping the charts in UKSSSC practice.",'देखिए UKSSSC अभ्यास में कौन आगे है।')+'</div></div>'+
 '<div class="lb-updated">↻ '+L('Updated','अपडेट')+' '+upd+'</div></div>'+
 '<div class="lb-tabs">'+tabs.map(function(t){return '<button class="lb-tab'+(period===t[0]?' on':'')+'" onclick="__lbPeriod(\''+t[0]+'\')">'+t[1]+'</button>'}).join('')+'</div>'+
 '<div class="lb-grid"><div><div class="lb-card"><div class="lb-top-label">✦ '+L('TOP 3','शीर्ष 3')+' ✦</div>'+
 (rows.length?'<div class="lb-podium">'+person(rows[1],'second','s2')+person(rows[0],'first','s1')+person(rows[2],'third','s3')+'</div>'
  :'<div class="lb-empty">'+L('No ranked learners yet in this period. Complete a test to be first.','इस अवधि में अभी कोई रैंक नहीं है। पहला स्थान पाने के लिए टेस्ट पूरा करें।')+'</div>')+
 '</div><div class="lb-list"><div class="lb-list-head"><h2>'+L('Rankings','रैंकिंग')+'</h2><span class="lb-sub">'+(data.total||0)+' '+L('learners ranked','शिक्षार्थी रैंक में')+'</span></div>'+
 '<div class="lb-row head"><div>'+L('RANK','रैंक')+'</div><div>'+L('LEARNER','शिक्षार्थी')+'</div><div>XP</div><div>'+L('STREAK','स्ट्रीक')+'</div><div class="hide-m">'+L('PRACTICE (QNS)','अभ्यास (प्रश्न)')+'</div><div class="hide-m">'+L('ACCURACY','सटीकता')+'</div></div>'+
 (list||'<div class="lb-empty">'+L('More ranks will appear as learners complete tests.','जैसे-जैसे शिक्षार्थी टेस्ट पूरे करेंगे, रैंक दिखेंगी।')+'</div>')+
 '</div></div>'+side+'</div></div>';
};
/* sidebar link + view routing */
function inject(){
 var nav=document.querySelector('.sidenav');if(!nav||document.getElementById('side-lb-row'))return;
 var a=document.createElement('a');a.id='side-lb-row';a.href='#';a.className='sitem';
 a.innerHTML='<span style="width:21px;text-align:center;flex:none">♛</span><span>'+L('Leaderboard','लीडरबोर्ड')+'</span>';
 a.onclick=function(e){e.preventDefault();go('leaderboard')};
 var blog=nav.querySelector('a[href="/blog"]');
 if(blog)nav.insertBefore(a,blog);else nav.appendChild(a);
}
setInterval(inject,800);inject();
if(typeof render==='function'){
 var _render=render;
 render=function(){
  if(typeof view!=='undefined'&&view==='leaderboard'){
   if(typeof navHTML==='function')navHTML();
   var m=document.getElementById('main');if(m)m.innerHTML=leaderboardHTML();
   inject();
   var row=document.getElementById('side-lb-row');if(row)row.classList.add('on');
   if(!timer)timer=setInterval(function(){if(view==='leaderboard')load();else{clearInterval(timer);timer=null}},30000);
   return;
  }
  return _render.apply(this,arguments);
 };
}
})();
