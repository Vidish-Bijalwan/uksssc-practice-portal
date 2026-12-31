/* Privacy analytics + Admin CRM (2026-12-31).
   Tracks page/event, referrer host, device class, language, date and a random
   anonymous visitor id (hashed server-side). No IP, name or email is stored
   in analytics. Respects Do Not Track. Admin data is enforced server-side. */
(function(){
'use strict';
var LS=window.localStorage;
/* Owner/testing exclusion: admin browsers auto opt out (cookie + local flag).
   Server also excludes authenticated admin + hashed IP/visitor, no raw IP. */
function cookieOptOut(){return /(?:^|;\s*)uksssc_analytics_optout=1(?:;|$)/.test(document.cookie||'')}
function isAdminBrowser(){try{return !!LS.uksssc_token&&(LS.getItem('uksssc_admin')==='1'||(typeof S!=='undefined'&&S.user&&S.user.role==='admin'))}catch(e){return false}}
function analyticsOptedOut(){try{return LS.getItem('uksssc_analytics_optout')==='1'||cookieOptOut()||isAdminBrowser()}catch(e){return cookieOptOut()}}
function setAnalyticsOptOut(on){
 try{
  if(on){LS.setItem('uksssc_analytics_optout','1');
   document.cookie='uksssc_analytics_optout=1; Max-Age=63072000; Path=/; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');
  }else{LS.removeItem('uksssc_analytics_optout');
   document.cookie='uksssc_analytics_optout=; Max-Age=0; Path=/; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');}
 }catch(e){}
}
if(isAdminBrowser())setAnalyticsOptOut(true);
window.__analyticsOptOut={get:analyticsOptedOut,set:setAnalyticsOptOut};
function vid(){try{var v=LS.getItem('uksssc_vid');if(!v){v=(crypto.randomUUID?crypto.randomUUID():'v'+Date.now()+'-'+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2));LS.setItem('uksssc_vid',v)}return v}catch(e){return ''}}
function eid(){try{return crypto.randomUUID?crypto.randomUUID():'e'+Date.now()+'-'+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)}catch(e){return ''}}
function lang(){try{return (typeof S!=='undefined'&&S.lang==='hi')?'hi':'en'}catch(e){return document.documentElement.lang==='hi'?'hi':'en'}}
function device(){var w=Math.min(screen.width||innerWidth,innerWidth||9999);return w<768?'mobile':(w<1100?'tablet':'desktop')}
var lastPath='',lastAt=0;
function track(path,event){
 try{
  if(navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  if(isAdminBrowser())setAnalyticsOptOut(true);
  if(analyticsOptedOut()){
   /* one ping per session so server registers hashed visitor/IP exclusion
      and purges any earlier rows from this browser; never counted */
   try{if(!sessionStorage.getItem('uksssc_excl_ping')){
    sessionStorage.setItem('uksssc_excl_ping','1');
    var ph={'Content-Type':'application/json'};
    if(LS.uksssc_token)ph.Authorization='Bearer '+LS.uksssc_token;
    fetch('/api/track',{method:'POST',headers:ph,keepalive:true,body:JSON.stringify({path:'/app/admin',event:'pageview',visitor:vid(),eventId:eid(),optOut:true,device:device(),lang:lang()})}).catch(function(){});
   }}catch(e){}
   return}
  path=path||location.pathname||'/';event=event||'pageview';
  var now=Date.now();
  if(event==='pageview'&&path===lastPath&&now-lastAt<1500)return;
  lastPath=path;lastAt=now;
  var body=JSON.stringify({path:path,event:event,referrer:document.referrer||'',device:device(),lang:lang(),visitor:vid(),eventId:eid(),optOut:analyticsOptedOut()});
  var headers={'Content-Type':'application/json'};
  try{if(LS.uksssc_token)headers.Authorization='Bearer '+LS.uksssc_token}catch(e){}
  fetch('/api/track',{method:'POST',headers:headers,body:body,keepalive:true}).catch(function(){});
 }catch(e){}
}
window.__track=track;
/* initial pageview: SPA dashboard or static page */
function initialPath(){
 var p=location.pathname||'/';
 if(p==='/'||p==='/index.html'||p==='/login'||p==='/register'||p==='/reset-password'){
  if(p!=='/'&&p!=='/index.html')return p;
  return '/app/dashboard';
 }
 return p.replace(/\.html$/,'');
}
track(initialPath(),'pageview');
/* SPA view changes */
if(typeof go==='function'){
 var _go=go;
 go=function(v){var r=_go.apply(this,arguments);try{track('/app/'+v,'pageview')}catch(e){}return r};
}

/* ---------- shared helpers ---------- */
function hi(){return lang()==='hi'}
function L(en,hn){return hi()?hn:en}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function api(action,method,body){
 return fetch('/api/'+action,{method:method||'GET',
  headers:Object.assign({'Content-Type':'application/json'},LS.uksssc_token?{Authorization:'Bearer '+LS.uksssc_token}:{}),
  body:body?JSON.stringify(body):undefined}).then(function(r){
   return r.text().then(function(t){var d;try{d=JSON.parse(t)}catch(e){d={error:t}}
    if(!r.ok)throw new Error(d.error||('HTTP '+r.status));return d})});
}
var css=document.createElement('style');css.id='analytics-admin-css';
css.textContent=[
'.adm-wrap{max-width:1180px;margin:0 auto;padding:8px 4px 40px}',
'.adm-head{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin:6px 0 14px}',
'.adm-head h1{margin:0;font-size:26px;color:var(--g-head,#0a2a5e)}',
'.adm-sub{color:var(--g-sec,#7d6a4f);font-size:13px;margin-top:3px}',
'.adm-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}',
'.adm-tab{border:1px solid var(--tan,#e7d3ac);background:var(--ivory,#fffaf0);color:var(--g-body,#453723);border-radius:999px;padding:9px 16px;font-weight:700;cursor:pointer;min-height:42px}',
'.adm-tab.on{background:var(--navy,#0a2a5e);color:#fff7e8;border-color:var(--navy,#0a2a5e)}',
'html[data-theme=dark] .adm-tab.on{color:#241a10;background:#f2a65a;border-color:#f2a65a}',
'.adm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:14px}',
'.adm-card{background:var(--ivory,#fffaf0);border:1px solid var(--tan,#e7d3ac);border-radius:16px;padding:16px;box-shadow:var(--shadow,0 8px 24px -18px #7a5a2066)}',
'.adm-card .n{font-size:30px;font-weight:800;color:var(--g-head,#0a2a5e);line-height:1.1}',
'.adm-card .t{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--g-sec,#7d6a4f);margin-top:5px}',
'.adm-sec{background:var(--ivory,#fffaf0);border:1px solid var(--tan,#e7d3ac);border-radius:16px;padding:18px;margin-bottom:14px}',
'.adm-sec h2{margin:0 0 12px;font-size:18px;color:var(--g-head,#0a2a5e)}',
'.adm-bars{display:flex;align-items:flex-end;gap:3px;height:130px;border-bottom:2px solid var(--tan,#e7d3ac);padding-top:8px;overflow-x:auto}',
'.adm-bar{flex:1 0 10px;background:linear-gradient(180deg,#f08a4b,#d95d1e);border-radius:5px 5px 0 0;min-height:3px;position:relative}',
'.adm-bar:hover{filter:brightness(1.12)}',
'.adm-row{display:flex;justify-content:space-between;gap:14px;padding:8px 0;border-bottom:1px dashed var(--tan,#e7d3ac);font-size:14px;color:var(--g-body,#453723)}',
'.adm-row:last-child{border-bottom:0}.adm-row b{color:var(--g-head,#0a2a5e)}',
'.adm-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}',
'.adm-table{width:100%;border-collapse:collapse;font-size:14px;color:var(--g-body,#453723)}',
'.adm-table th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--g-sec,#7d6a4f);padding:8px;border-bottom:2px solid var(--tan,#e7d3ac)}',
'.adm-table td{padding:9px 8px;border-bottom:1px solid var(--tan,#e7d3ac);vertical-align:top}',
'.adm-scroll{overflow-x:auto}',
'.adm-search{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}',
'.adm-search input,.adm-search select,.adm-form input,.adm-form select,.adm-form textarea{border:1px solid var(--tan2,#dcc08d);background:var(--ivory2,#fdf3df);color:var(--g-body,#453723);border-radius:12px;padding:11px 13px;font-size:15px;min-height:46px;box-sizing:border-box}',
'.adm-btn{border:0;border-radius:12px;padding:11px 18px;font-weight:800;cursor:pointer;min-height:46px;background:#d95d1e;color:#fff7e8}',
'.adm-btn.ghost{background:var(--ivory2,#fdf3df);color:var(--g-head,#0a2a5e);border:1px solid var(--tan2,#dcc08d)}',
'.adm-badge{display:inline-block;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;background:#f7e3bd;color:#7a3c14}',
'.adm-badge.open{background:#fbd9c8;color:#8a2c07}.adm-badge.resolved{background:#d9ecd2;color:#245c1e}.adm-badge.in_progress{background:#f7e3bd;color:#7a3c14}',
'.adm-err{background:#fde8dd;border:1px solid #e8a37c;color:#7c2d0c;border-radius:14px;padding:16px;font-weight:600}',
'.adm-form{display:grid;gap:10px}.adm-form textarea{min-height:110px;resize:vertical}',
'.adm-modal-bg{position:fixed;inset:0;background:rgba(36,26,16,.55);z-index:320;display:flex;align-items:center;justify-content:center;padding:16px}',
'.adm-modal{background:var(--ivory,#fffaf0);color:var(--g-body,#453723);border-radius:20px;padding:22px;width:min(480px,100%);max-height:92dvh;overflow:auto;box-shadow:0 24px 60px -20px rgba(0,0,0,.5)}',
'.adm-modal h2{margin:0 0 6px;color:var(--g-head,#0a2a5e)}',
/* sidebar Report Issue / Admin CRM rows: same cream nav row as every other
   .sitem (42px, 20px line icon, 14px label). Navy pill ONLY when .on. */
'#side-report-row,#side-admin-row{display:flex!important;align-items:center!important;gap:12px!important;min-height:42px!important;padding:9px 14px!important;margin:1px 0!important;border-radius:10px!important;border:0!important;box-sizing:border-box!important;background:transparent!important;color:var(--warm-ink,#3d2f1d)!important;font-size:14px!important;font-weight:600!important;line-height:1.25!important;cursor:pointer;box-shadow:none!important}',
'#side-report-row:hover,#side-admin-row:hover{background:#f3e3c4!important}',
'html[data-theme=dark] #side-report-row,html[data-theme=dark] #side-admin-row{color:#f3e7d3!important}',
'html[data-theme=dark] #side-report-row:hover,html[data-theme=dark] #side-admin-row:hover{background:#382818!important}',
'#side-admin-row.on{background:linear-gradient(135deg,#0d3a7d,#0a2a5e)!important;color:#fff7e8!important;box-shadow:inset 3px 0 0 #d95d1e!important}',
'#side-report-row .side-ic,#side-admin-row .side-ic{width:20px;height:20px;flex:0 0 20px;display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.85}',
'#side-admin-row.on .side-ic{opacity:1}',
'#side-report-row .side-label,#side-admin-row .side-label{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#side-admin-row .schev{margin-left:auto;flex:none}',
'@media(max-width:820px){#side-report-row,#side-admin-row{min-height:48px!important}}',
'@media(max-width:640px){.adm-head h1{font-size:22px}.adm-card .n{font-size:25px}.adm-sec{padding:14px}}'
].join('\n');
document.head.appendChild(css);

/* ---------- report issue (complaints) ---------- */
function openComplaint(){
 if(document.getElementById('adm-complaint-bg'))return;
 var bg=document.createElement('div');bg.className='adm-modal-bg';bg.id='adm-complaint-bg';
 bg.innerHTML='<div class="adm-modal" role="dialog" aria-modal="true"><h2>'+L('Report an issue','समस्या बताएँ')+'</h2>'+
 '<p style="margin:0 0 14px;color:var(--g-sec,#7d6a4f);font-size:14px">'+L('Tell us what went wrong. It goes straight to the admin CRM.','बताइए क्या समस्या हुई। यह सीधे एडमिन CRM में जाएगी।')+'</p>'+
 '<form class="adm-form" id="adm-complaint-form">'+
 '<select name="category" aria-label="Category">'+
 '<option value="test">'+L('Test / OMR problem','टेस्ट / OMR समस्या')+'</option>'+
 '<option value="ui">'+L('Design / screen problem','डिज़ाइन / स्क्रीन समस्या')+'</option>'+
 '<option value="content">'+L('Question / notes problem','प्रश्न / नोट्स समस्या')+'</option>'+
 '<option value="current-affairs">'+L('Current affairs / news','समसामयिक / समाचार')+'</option>'+
 '<option value="login">'+L('Login / account','लॉगिन / खाता')+'</option>'+
 '<option value="other">'+L('Other','अन्य')+'</option></select>'+
 '<textarea name="message" required maxlength="2000" placeholder="'+L('Describe the issue…','समस्या का विवरण लिखें…')+'"></textarea>'+
 '<input name="name" maxlength="60" placeholder="'+L('Your name (optional)','आपका नाम (वैकल्पिक)')+'">'+
 '<input name="email" type="email" maxlength="120" placeholder="'+L('Email for reply (optional)','जवाब हेतु ईमेल (वैकल्पिक)')+'">'+
 '<input name="hp" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">'+
 '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="adm-btn" type="submit">'+L('Send report','रिपोर्ट भेजें')+'</button>'+
 '<button class="adm-btn ghost" type="button" id="adm-complaint-close">'+L('Cancel','रद्द करें')+'</button></div>'+
 '<div id="adm-complaint-msg" style="font-size:14px;font-weight:700"></div></form></div>';
 document.body.appendChild(bg);
 function close(){bg.remove()}
 bg.addEventListener('click',function(e){if(e.target===bg)close()});
 bg.querySelector('#adm-complaint-close').onclick=close;
 bg.querySelector('#adm-complaint-form').onsubmit=function(e){
  e.preventDefault();var f=e.target,msg=bg.querySelector('#adm-complaint-msg');
  msg.textContent=L('Sending…','भेजा जा रहा है…');
  if(analyticsOptedOut()){msg.textContent=L('Excluded browser: test report was not saved or counted.','बहिष्कृत ब्राउज़र: परीक्षण रिपोर्ट सहेजी/गिनी नहीं गई।');setTimeout(close,1600);return}
  api('complaint','POST',{category:f.category.value,message:f.message.value,name:f.name.value,email:f.email.value,hp:f.hp.value,visitor:vid(),optOut:false})
   .then(function(){track('/app/report-issue','complaint');
    msg.textContent=L('✓ Report received. Thank you!','✓ रिपोर्ट मिल गई। धन्यवाद!');
    setTimeout(close,1400);})
   .catch(function(err){msg.textContent='✗ '+err.message;});
 };
}
window.__reportIssue=openComplaint;

/* ---------- admin CRM ---------- */
var adm={tab:'overview',days:30,overview:null,users:null,search:'',complaints:null,userDetail:null,error:''};
function fmtDate(x){if(!x)return '—';try{return new Date(x).toLocaleDateString(hi()?'hi-IN':'en-IN',{day:'numeric',month:'short',year:'numeric'})}catch(e){return String(x).slice(0,10)}}
function stat(n,t){return '<div class="adm-card"><div class="n">'+esc(n)+'</div><div class="t">'+esc(t)+'</div></div>'}
function rows(list,fn){return list&&list.length?list.map(fn).join(''):'<div class="adm-row"><span>'+L('No data yet','अभी डेटा नहीं')+'</span></div>'}
function trafficHTML(t){
 if(!t)return '';
 var max=Math.max.apply(null,t.daily.map(function(d){return d.pv}).concat([1]));
 var bars=t.daily.map(function(d){return '<div class="adm-bar" style="height:'+Math.max(3,Math.round(d.pv/max*118))+'px" title="'+esc(d.day)+': '+d.pv+' '+L('pageviews','पेजव्यू')+', '+d.visitors+' '+L('visitors','आगंतुक')+'"></div>'}).join('');
 var ex=(adm.overview&&adm.overview.excluded)||{visitors:0,ips:0};
 return '<div class="adm-sec"><h2>'+L('Your traffic is excluded','आपका ट्रैफ़िक बहिष्कृत है')+'</h2>'+
 '<label style="display:flex;gap:12px;align-items:flex-start;cursor:pointer;font-weight:700;color:var(--g-body,#453723)">'+
 '<input type="checkbox" id="adm-optout" '+(analyticsOptedOut()?'checked':'')+' style="width:22px;height:22px;flex:none;margin-top:2px">'+
 '<span>'+L('Exclude this browser from analytics','इस ब्राउज़र को एनालिटिक्स से बहिष्कृत करें')+
 '<small style="display:block;font-weight:500;margin-top:4px;color:var(--g-sec,#7d6a4f)">'+
 L('Admin visits are never counted. This sets an opt-out cookie; the server also excludes your hashed visitor/IP identifiers (raw IP is never stored). Excluded identifiers: ',
   'एडमिन विज़िट कभी नहीं गिनी जातीं। इससे ऑप्ट-आउट कुकी लगती है; सर्वर आपके हैश किए आगंतुक/IP पहचानकर्ता भी बहिष्कृत करता है (कच्चा IP कभी नहीं रखा जाता)। बहिष्कृत पहचानकर्ता: ')+
 ex.visitors+' '+L('browser(s)','ब्राउज़र')+', '+ex.ips+' IP</small></span></label></div>'+
 '<div class="adm-grid">'+
  stat(t.totals.today_visitors,L('Visitors today','आज के आगंतुक'))+
  stat(t.totals.today_pv,L('Pageviews today','आज के पेजव्यू'))+
  stat(t.totals.visitors,L('Visitors ('+t.days+'d)','आगंतुक ('+t.days+' दिन)'))+
  stat(t.totals.pv,L('Pageviews ('+t.days+'d)','पेजव्यू ('+t.days+' दिन)'))+'</div>'+
 '<div class="adm-sec"><h2>'+L('Daily traffic','दैनिक ट्रैफ़िक')+'</h2><div class="adm-bars">'+bars+'</div>'+
 '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--g-sec,#7d6a4f);margin-top:6px"><span>'+esc(t.daily[0]?t.daily[0].day:'')+'</span><span>'+esc(t.daily.length?t.daily[t.daily.length-1].day:'')+'</span></div></div>'+
 '<div class="adm-cols"><div class="adm-sec"><h2>'+L('Top pages','शीर्ष पेज')+'</h2>'+
  rows(t.topPages,function(p){return '<div class="adm-row"><span>'+esc(p.path)+'</span><b>'+p.pv+'</b></div>'})+'</div>'+
 '<div class="adm-sec"><h2>'+L('Referrers','रेफ़रर')+'</h2>'+
  rows(t.referrers,function(p){return '<div class="adm-row"><span>'+esc(p.host)+'</span><b>'+p.pv+'</b></div>'})+
  '<h2 style="margin-top:18px">'+L('Devices','डिवाइस')+'</h2>'+
  rows(t.devices,function(p){return '<div class="adm-row"><span>'+esc(p.device)+'</span><b>'+p.pv+'</b></div>'})+
  '<h2 style="margin-top:18px">'+L('Language','भाषा')+'</h2>'+
  rows(t.langs,function(p){return '<div class="adm-row"><span>'+esc(p.lang==='hi'?'हिंदी':'English')+'</span><b>'+p.pv+'</b></div>'})+
  '</div></div>';
}
function contentHTML(){
 var q=0,flash=0,chs=0,bySubj={};
 try{if(typeof DATA!=='undefined'&&DATA){q=(DATA.questions||[]).length;flash=(DATA.flash||[]).length;
  Object.keys(DATA.subjects||{}).forEach(function(s){chs+=DATA.subjects[s].length});
  (DATA.questions||[]).forEach(function(x){bySubj[x.subject||x.subj||'—']=(bySubj[x.subject||x.subj||'—']||0)+1});}}catch(e){}
 var ca=adm.overview?adm.overview.ca:{total:0,latest:null};
 return '<div class="adm-grid">'+stat(q,L('Questions in bank','प्रश्न बैंक'))+stat(chs,L('Chapters','अध्याय'))+
  stat(flash,L('Flash cards','फ़्लैश कार्ड'))+stat(ca.total,L('Current affairs items','समसामयिक आइटम'))+'</div>'+
 '<div class="adm-sec"><h2>'+L('Bank by subject','विषयवार प्रश्न बैंक')+'</h2>'+
  rows(Object.keys(bySubj).sort().map(function(s){return{s:s,n:bySubj[s]}}),function(x){return '<div class="adm-row"><span>'+esc(x.s)+'</span><b>'+x.n+'</b></div>'})+
  '<div class="adm-row"><span>'+L('Latest current-affairs date','नवीनतम समसामयिक तिथि')+'</span><b>'+esc(ca.latest||'—')+'</b></div></div>';
}
function usersHTML(){
 var list=adm.users?adm.users.users:[];
 var detail='';
 if(adm.userDetail){var u=adm.userDetail;
  detail='<div class="adm-sec"><h2>'+esc(u.user.name)+' <span class="adm-badge">'+esc(u.user.role)+'</span></h2>'+
  '<div class="adm-row"><span>'+esc(u.user.email)+'</span><span>'+L('Joined','जुड़े')+': '+fmtDate(u.user.created_at)+'</span></div>'+
  '<div class="adm-grid" style="margin-top:12px">'+stat(u.progress.attempts,L('Attempts','प्रयास'))+stat(u.progress.covered,L('Chapters covered','पूर्ण अध्याय'))+
  stat(u.progress.bookmarks,L('Bookmarks','बुकमार्क'))+stat(u.progress.seen,L('Questions seen','देखे प्रश्न'))+stat(u.progress.studyDays,L('Study days','अध्ययन दिन'))+'</div>'+
  '<h2>'+L('Recent attempts','हाल के प्रयास')+'</h2>'+
  rows(u.attempts.slice(0,15),function(a){return '<div class="adm-row"><span>'+esc(a.title)+' <small>'+esc(a.date||'')+'</small></span><b>'+(a.score==null?'—':a.score+'/'+a.total)+'</b></div>'})+'</div>';
 }
 return '<div class="adm-sec"><h2>'+L('Users','उपयोगकर्ता')+(adm.users?' ('+adm.users.total+')':'')+'</h2>'+
 '<form class="adm-search" id="adm-user-search"><input name="q" value="'+esc(adm.search)+'" placeholder="'+L('Search name or email…','नाम या ईमेल खोजें…')+'" style="flex:1;min-width:200px">'+
 '<button class="adm-btn" type="submit">'+L('Search','खोजें')+'</button>'+
 '<button class="adm-btn ghost" type="button" data-export="users">CSV ↓</button></form>'+
 '<div class="adm-scroll"><table class="adm-table"><thead><tr><th>'+L('User','उपयोगकर्ता')+'</th><th>'+L('Role','भूमिका')+'</th><th>'+L('Attempts','प्रयास')+'</th><th>'+L('Covered','पूर्ण')+'</th><th>'+L('Last login','अंतिम लॉगिन')+'</th><th></th></tr></thead><tbody>'+
 rows(list,function(u){return '<tr><td><b>'+esc(u.name)+'</b><br><small>'+esc(u.email)+'</small></td><td><span class="adm-badge">'+esc(u.role)+'</span></td><td>'+u.attempts+'</td><td>'+u.covered+'</td><td>'+fmtDate(u.last_login_at)+'</td><td><button class="adm-btn ghost" data-user="'+u.id+'">'+L('View','देखें')+'</button></td></tr>'})+
 '</tbody></table></div></div>'+detail;
}
function complaintsHTML(){
 var list=adm.complaints?adm.complaints.complaints:[];
 return '<div class="adm-sec"><h2>'+L('Complaints / reports','शिकायतें / रिपोर्ट')+'</h2>'+
 '<div class="adm-search"><button class="adm-btn ghost" data-export="complaints">CSV ↓</button></div>'+
 rows(list,function(c){return '<div style="padding:12px 0;border-bottom:1px dashed var(--tan,#e7d3ac)">'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="adm-badge '+esc(c.status)+'">'+esc(c.status.replace('_',' '))+'</span>'+
  '<span class="adm-badge">'+esc(c.category)+'</span><small>'+fmtDate(c.ts)+'</small>'+
  '<span style="margin-left:auto"><select data-complaint-status="'+c.id+'" style="min-height:40px;border-radius:10px;border:1px solid var(--tan2,#dcc08d);background:var(--ivory2,#fdf3df);color:var(--g-body,#453723);padding:6px 9px">'+
  ['open','in_progress','resolved'].map(function(s){return '<option value="'+s+'"'+(c.status===s?' selected':'')+'>'+s.replace('_',' ')+'</option>'}).join('')+'</select></span></div>'+
  '<div style="margin-top:8px;white-space:pre-wrap">'+esc(c.message)+'</div>'+
  '<small style="color:var(--g-sec,#7d6a4f)">'+esc(c.user_name||c.name||L('Guest','अतिथि'))+(c.user_email||c.email?' • '+esc(c.user_email||c.email):'')+'</small></div>'})+'</div>';
}
function adminHTML(){
 var tabs=[['overview',L('Overview','सारांश')],['users',L('Users','उपयोगकर्ता')],['traffic',L('Traffic','ट्रैफ़िक')],['content',L('Content','सामग्री')],['complaints',L('Complaints','शिकायतें')]];
 var body='';
 if(adm.error)body='<div class="adm-err">'+esc(adm.error)+'<div style="margin-top:8px;font-weight:500">'+
   (/Admin access only|Login/i.test(adm.error)
     ?L('Login with the owner email to open the Admin CRM.','एडमिन CRM खोलने हेतु मालिक ईमेल से लॉगिन करें।')
     :L('Something failed on the server. Your admin access is fine — please retry.','सर्वर पर कुछ विफल हुआ। आपकी एडमिन पहुँच ठीक है — पुनः प्रयास करें।'))+
   '</div><button class="adm-btn" id="adm-retry" style="margin-top:12px">'+L('Retry','पुनः प्रयास')+'</button></div>';
 else if(!adm.overview)body='<div class="adm-sec">'+L('Loading admin data…','एडमिन डेटा लोड हो रहा है…')+'</div>';
 else if(adm.tab==='overview'){var o=adm.overview;
  body='<div class="adm-grid">'+stat(o.users.total,L('Registered users','पंजीकृत उपयोगकर्ता'))+
   stat(o.users.new7,L('New users (7d)','नए उपयोगकर्ता (7 दिन)'))+
   stat(o.users.active_today,L('Active today','आज सक्रिय'))+
   stat(o.attempts.submitted,L('Tests submitted','जमा टेस्ट'))+
   stat(o.complaints.open,L('Open complaints','खुली शिकायतें'))+'</div>'+trafficHTML(o.traffic);}
 else if(adm.tab==='users')body=usersHTML();
 else if(adm.tab==='traffic')body=trafficHTML(adm.overview.traffic)+
  '<div class="adm-search"><button class="adm-btn ghost" data-export="traffic">CSV ↓</button></div>';
 else if(adm.tab==='content')body=contentHTML();
 else if(adm.tab==='complaints')body=complaintsHTML();
 return '<div class="adm-wrap"><div class="adm-head"><div><h1>'+L('Admin CRM','एडमिन CRM')+'</h1>'+
 '<div class="adm-sub">'+L('Traffic, users, progress, content and complaints — owner only. Analytics stores no IP or personal data.',
   'ट्रैफ़िक, उपयोगकर्ता, प्रगति, सामग्री व शिकायतें — केवल मालिक हेतु। एनालिटिक्स में IP या व्यक्तिगत डेटा नहीं रखा जाता।')+'</div></div>'+
 '<select id="adm-days" aria-label="Range" style="width:auto;min-height:46px;border-radius:12px;border:1px solid var(--tan2,#dcc08d);background:var(--ivory,#fffaf0);color:var(--g-body,#453723);padding:8px 12px;font-weight:700">'+
 [7,30,90].map(function(d){return '<option value="'+d+'"'+(adm.days===d?' selected':'')+'>'+d+' '+L('days','दिन')+'</option>'}).join('')+'</select></div>'+
 '<div class="adm-tabs">'+tabs.map(function(t){return '<button class="adm-tab'+(adm.tab===t[0]?' on':'')+'" data-adm-tab="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'+body+'</div>';
}
function bindAdmin(main){
 var retry=main.querySelector('#adm-retry');
 if(retry)retry.onclick=function(){adm.error='';adm.overview=null;adm.users=null;adm.complaints=null;renderAdmin();loadOverview();loadAdminTab()};
 main.querySelectorAll('[data-adm-tab]').forEach(function(b){b.onclick=function(){adm.tab=b.dataset.admTab;loadAdminTab();renderAdmin()}});
 var opt=main.querySelector('#adm-optout');
 if(opt)opt.onchange=function(){setAnalyticsOptOut(opt.checked);
  /* ping server once so hashed visitor/IP exclusion is registered + prior rows purged */
  try{var h={'Content-Type':'application/json'};if(LS.uksssc_token)h.Authorization='Bearer '+LS.uksssc_token;
   fetch('/api/track',{method:'POST',headers:h,keepalive:true,body:JSON.stringify({path:'/app/admin',event:'pageview',visitor:vid(),eventId:eid(),optOut:opt.checked,device:device(),lang:lang()})}).catch(function(){})}catch(e){}
  renderAdmin();};
 var days=main.querySelector('#adm-days');
 if(days)days.onchange=function(){adm.days=+days.value;adm.overview=null;renderAdmin();loadOverview()};
 var form=main.querySelector('#adm-user-search');
 if(form)form.onsubmit=function(e){e.preventDefault();adm.search=form.q.value;adm.users=null;renderAdmin();loadUsers()};
 main.querySelectorAll('[data-user]').forEach(function(b){b.onclick=function(){
  api('admin-user?id='+b.dataset.user).then(function(d){adm.userDetail=d;renderAdmin()}).catch(function(e){adm.error=e.message;renderAdmin()})}});
 main.querySelectorAll('[data-complaint-status]').forEach(function(sel){sel.onchange=function(){
  api('admin-complaint-status','POST',{id:+sel.dataset.complaintStatus,status:sel.value})
   .then(loadComplaints).catch(function(e){adm.error=e.message;renderAdmin()})}});
 main.querySelectorAll('[data-export]').forEach(function(b){b.onclick=function(){exportCSV(b.dataset.export)}});
}
function exportCSV(type){
 fetch('/api/admin-export?type='+type+'&days='+adm.days,{headers:LS.uksssc_token?{Authorization:'Bearer '+LS.uksssc_token}:{}})
 .then(function(r){if(!r.ok)throw new Error('Export failed ('+r.status+')');return r.blob()})
 .then(function(blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='uksssc-'+type+'.csv';document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000)})
 .catch(function(e){adm.error=e.message;renderAdmin()});
}
var probedToken='',probing=false;
function loadOverview(){
 if(probing)return;probing=true;
 var tok='';try{tok=LS.uksssc_token||''}catch(e){}
 api('admin-overview?days='+adm.days).then(function(d){probing=false;probedToken=tok;adm.overview=d;adm.error='';
  try{LS.setItem('uksssc_admin','1')}catch(e){}setAnalyticsOptOut(true);
  if(typeof view!=='undefined'&&view==='admin')renderAdmin();injectLinks();})
 .catch(function(e){probing=false;adm.error=e.message;
  if(/Admin access only|Login/i.test(e.message)){probedToken=tok;try{LS.removeItem('uksssc_admin')}catch(_){}}
  injectLinks();
  if(typeof view!=='undefined'&&view==='admin')renderAdmin();});
}
/* Re-probe whenever the login token appears/changes (register/login happens
   after first page load, so a load-only probe never sees the admin). */
function probeAdmin(){
 try{
  var tok=LS.uksssc_token||'';
  if(!tok){probedToken='';adm.overview=null;try{LS.removeItem('uksssc_admin')}catch(e){}return}
  var role=(typeof S!=='undefined'&&S.user)?S.user.role:'';
  if(role==='admin'){try{LS.setItem('uksssc_admin','1')}catch(e){}setAnalyticsOptOut(true)}
  if(tok!==probedToken&&!adm.overview)loadOverview();
 }catch(e){}
}
window.__probeAdmin=probeAdmin;
function loadUsers(){api('admin-users?search='+encodeURIComponent(adm.search)+'&limit=50')
 .then(function(d){adm.users=d;if(view==='admin')renderAdmin()}).catch(function(e){adm.error=e.message;renderAdmin()})}
function loadComplaints(){api('admin-complaints')
 .then(function(d){adm.complaints=d;if(view==='admin')renderAdmin()}).catch(function(e){adm.error=e.message;renderAdmin()})}
function loadAdminTab(){if(adm.tab==='users'&&!adm.users)loadUsers();
 if(adm.tab==='complaints'&&!adm.complaints)loadComplaints();}
function renderAdmin(){
 var main=document.getElementById('main');if(!main)return;
 try{if(typeof navHTML==='function')navHTML()}catch(e){}
 main.innerHTML=adminHTML();bindAdmin(main);injectLinks();
}
window.__openAdmin=function(){
 if(typeof go==='function'&&typeof view!=='undefined'){view='admin';renderAdmin();window.scrollTo(0,0);
  if(!adm.overview)loadOverview();loadAdminTab();}
};
/* intercept render/go for admin view (SPA only) */
if(typeof render==='function'&&typeof view!=='undefined'){
 var _render=render;
 render=function(){if(view==='admin'){renderAdmin();return}return _render.apply(this,arguments)};
 var _go2=go;
 go=function(v){if(v==='admin'){view='admin';try{document.querySelector('.side').classList.remove('open')}catch(e){}
   renderAdmin();window.scrollTo(0,0);track('/app/admin','pageview');
   if(!adm.overview)loadOverview();loadAdminTab();return}
  return _go2.apply(this,arguments)};
 if(location.hash==='#/admin'){setTimeout(function(){go('admin')},600)}
}
/* sidebar links: Report issue (all) + Admin CRM (owner, after probe).
   Proper 20px line SVG icons like the rest of the sidebar — the old text
   glyphs (⚑ / ▦) rendered as a tiny flag and a solid white square. */
var ICON_REPORT='<svg class="side-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/></svg>';
var ICON_ADMIN='<svg class="side-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/><path d="M13 16v-3M17 16V9"/></svg>';
function sideRow(id,icon,label,fn){
 var el=document.getElementById(id);
 if(!el){el=document.createElement('div');el.id=id}
 el.className='sitem'+(el.classList.contains('on')?' on':'');
 if(!el.querySelector('.side-ic'))
  el.innerHTML=icon+'<span class="side-label"></span>'+(id==='side-admin-row'?'<span class="schev" style="display:none">›</span>':'');
 var lab=el.querySelector('.side-label');
 if(lab&&lab.textContent!==label)lab.textContent=label;
 el.tabIndex=0;el.setAttribute('role','button');
 el.onclick=fn;
 el.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}};
 return el;
}
function injectLinks(){
 try{
  var side=document.querySelector('.side .sidenav')||document.querySelector('.side');
  if(!side)return;
  var rep=sideRow('side-report-row',ICON_REPORT,L('Report Issue','समस्या बताएँ'),openComplaint);
  if(rep.classList.contains('on'))rep.classList.remove('on'); /* modal action, never active */
  if(rep.parentNode!==side)side.appendChild(rep);
  var isAdm=false;try{isAdm=!!LS.uksssc_token&&(LS.getItem('uksssc_admin')==='1'||(typeof S!=='undefined'&&S.user&&S.user.role==='admin'))}catch(e){}
  var existing=document.getElementById('side-admin-row');
  if(isAdm){
   var a=sideRow('side-admin-row',ICON_ADMIN,L('Admin CRM','एडमिन CRM'),function(){go('admin')});
   var on=(typeof view!=='undefined'&&view==='admin');
   if(a.classList.contains('on')!==on)a.classList.toggle('on',on);
   var chev=a.querySelector('.schev');
   if(chev)chev.style.display=on?'':'none';
   if(on){if(a.getAttribute('aria-current')!=='page')a.setAttribute('aria-current','page')}
   else if(a.hasAttribute('aria-current'))a.removeAttribute('aria-current');
   if(a.parentNode!==side||a.previousElementSibling!==rep)side.insertBefore(a,rep.nextSibling);
  }else if(existing){existing.remove()}
 }catch(e){}
}
if(document.querySelector('.side')){
 probeAdmin();injectLinks();
 /* subtree: navHTML() rebuilds the sidebar on every render, wiping these
    rows; re-inject immediately (injectLinks is write-free when correct) */
 new MutationObserver(function(){injectLinks()}).observe(document.body,{childList:true,subtree:true});
 /* watch for login/register/logout after page load, then probe + inject */
 setInterval(function(){probeAdmin();injectLinks()},1000);
}
})();
