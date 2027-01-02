/* Cloud sync + proctored exam system (cross-browser) */
(function(){
const api=async(action,method='GET',body)=>{const r=await fetch('/api/'+action,{method,headers:{'Content-Type':'application/json',...(localStorage.uksssc_token?{Authorization:'Bearer '+localStorage.uksssc_token}:{})},body:body?JSON.stringify(body):undefined});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Server error');return d};
window.__api=api;
const origSave=save;
let lastSync='';
function syncNow(){if(window.__syncNow&&window.__storageReady)return window.__syncNow();if(!localStorage.uksssc_token)return;const st={...S};delete st.users;const j=JSON.stringify(st);if(j===lastSync)return;lastSync=j;api('state','PUT',{state:st}).catch(()=>{lastSync=''})}
setInterval(syncNow,4000);document.addEventListener('visibilitychange',()=>{if(document.hidden)syncNow()});window.__syncNow=syncNow;
async function pull(){if(window.__pullState)return window.__pullState();if(!localStorage.uksssc_token)return;try{const d=await api('me');
 if(d.state){const keep={lang:S.lang};S=Object.assign(S,d.state);S.lang=S.lang||keep.lang}
 S.user=d.user;origSave();
 if(d.activeAttempt&&d.activeAttempt.state&&d.activeAttempt.state.qs){
   test=d.activeAttempt.state;test.attemptId=d.activeAttempt.id;test.deadline=new Date(d.activeAttempt.deadline).getTime();
   if(test.deadline>Date.now()){view='test';toast(S.lang==='hi'?'परीक्षा पुनः प्रारंभ — सर्वर समय जारी है':'Exam resumed — server timer running')}
 }
 try{const al=await api('attempts-list');let changed=false;
  (al.attempts||[]).forEach(sa=>{const st=sa.state||{},rs=sa.result||{};if(!st.qs||!st.qs.length)return;
   const ts=sa.submittedAt?new Date(sa.submittedAt).getTime():(st.started||0);
   if(S.attempts.some(x=>x.serverId===sa.serverId||Math.abs((x.ts||0)-ts)<120000&&x.title===sa.title))return;
   let correct=rs.correct,wrong=rs.wrong;
   if(correct==null){correct=0;wrong=0;st.qs.forEach((q,i)=>{if(st.ans&&st.ans[i]===q.a)correct++;else if(st.ans&&st.ans[i]!==undefined)wrong++})}
   S.attempts.push({id:'srv'+sa.serverId,serverId:sa.serverId,ts,title:sa.title,score:rs.score??+(correct-wrong*0.25).toFixed(2),
    total:st.qs.length,correct,wrong,skipped:st.qs.length-correct-wrong,answered:correct+wrong,
    qids:st.qs.map(q=>q.id||q.q),ans:st.ans||{},marked:st.marked||{},durationSec:rs.durationSec||0,
    date:new Date(ts).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}),bySubj:rs.bySubj||{},byChap:rs.byChap||{}});changed=true});
  if(changed){S.attempts.sort((x,y)=>(x.ts||0)-(y.ts||0));origSave();syncNow()}}catch(e){}
 render()}catch(e){if(/Login/.test(e.message)){localStorage.removeItem('uksssc_token');S.user=null;origSave();render()}}}
window.addEventListener('load',()=>setTimeout(pull,600));
/* Login via server */
loginModal=function(){if(S.user){api('logout','POST',{}).catch(()=>{});localStorage.removeItem('uksssc_token');S.user=null;origSave();render();toast(S.lang==='hi'?'लॉगआउट हो गया':'Logged out');return}
 $('#modalbox').innerHTML=`<div style="text-align:center"><img src="icons/logo-192.png?v=2" width="72" style="border-radius:18px"><h2>${t('login')}</h2></div>
 <label>${S.lang==='hi'?'नाम':'Name'}</label><input type="text" id="lname" placeholder="Your name">
 <label style="margin-top:12px">Email</label><input type="email" id="lemail" autocomplete="email">
 <label style="margin-top:12px">${S.lang==='hi'?'पासवर्ड':'Password'}</label><input type="password" id="lpass" autocomplete="current-password">
 <button class="btn btn-orange" style="width:100%;margin-top:20px" onclick="doLogin()">${t('login')}</button>
 <button class="btn btn-ghost" style="width:100%;margin-top:10px" onclick="doRegister()">${S.lang==='hi'?'नया खाता बनाएँ':'Create new account'}</button>
 <button class="btn btn-ghost" style="width:100%;margin-top:10px" onclick="$('#modal').classList.remove('on')">${S.lang==='hi'?'बंद करें':'Close'}</button>
 <p class="sub" style="text-align:center">${S.lang==='hi'?'आपका डेटा सर्वर पर सुरक्षित है — किसी भी ब्राउज़र/डिवाइस से लॉगिन करें, वही प्रगति मिलेगी।':'Your data is saved on the server — login from any browser/device, same progress.'}</p>`;
 $('#modal').classList.add('on')};
async function auth(action){const name=$('#lname').value.trim(),email=$('#lemail').value.trim().toLowerCase(),pw=$('#lpass').value;
 if(!email||pw.length<4){appAlert(S.lang==='hi'?'ईमेल व कम से कम 4 अक्षरों का पासवर्ड आवश्यक है।':'Email and 4+ character password required.','⚠️');return}
 try{const guest={...S};delete guest.users;delete guest.user;
  const d=await api(action,'POST',{name,email,password:pw,state:action==='register'?guest:undefined});
  localStorage.uksssc_token=d.token;S.user=d.user;
  if(d.state)S=Object.assign(S,d.state),S.user=d.user;
  origSave();$('#modal').classList.remove('on');toast((S.lang==='hi'?'स्वागत है, ':'Welcome, ')+d.user.name+'!');pull();render();
 }catch(e){appAlert(e.message,'⚠️')}}
doLogin=()=>auth('login');window.doRegister=()=>auth('register');
/* Proctored exam */
const origStart=startCustom;
startCustom=function(qs,title,mins,perQ){origStart(qs,title,mins,perQ);if(!test)return;
 test.proctor={warnings:0,tabSwitches:0,startedAt:Date.now(),perQTime:{},events:[]};test.qStart=Date.now();
 const proctored=qs.length>=20&&!/practice|अभ्यास|bookmarks|question of/i.test(title||'');test.proctored=proctored;if(proctored&&innerWidth>820&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
 toast(proctored?(S.lang==='hi'?'🔒 प्रॉक्टर्ड परीक्षा — टैब बदलने पर चेतावनी मिलेगी':'🔒 Proctored exam — tab switch = warning'):(S.lang==='hi'?'अभ्यास मोड — प्रॉक्टरिंग नहीं':'Practice mode — no proctoring'));
 if(localStorage.uksssc_token){const _t=test,_m=test.mins||mins;api('attempt-start','POST',{title,mins:_m,state:test}).then(d=>{if(test!==_t||test.submitted)return;test.attemptId=d.attemptId;const dl=+d.deadline;if(dl>Date.now()+(_m-2)*60000&&dl<Date.now()+(_m+2)*60000)test.deadline=dl;saveActive();render()}).catch(()=>{})}};
const origSaveActive=saveActive;
saveActive=function(){origSaveActive();if(test&&test.attemptId&&localStorage.uksssc_token){
 clearTimeout(window.__at);window.__at=setTimeout(()=>api('attempt-sync','POST',{attemptId:test.attemptId,state:test,warnings:(test.proctor||{}).warnings||0}).catch(()=>{}),500)}};
const origAnswer=answer;
answer=function(i){if(test&&test.proctor){const now=Date.now();test.proctor.perQTime[test.idx]=((test.proctor.perQTime[test.idx]||0)+Math.round((now-(test.qStart||now))/1000));test.qStart=now}origAnswer(i)};
const origSubmit=submitTest;
submitTest=function(){const p=test?test.proctor:null,aid=test?test.attemptId:null,state=test?{...test}:null;
 const t0=performance.now();origSubmit();
 if(test&&p&&test.result)test.result.proctor=p;
 window.__lastSubmitMs=Math.round(performance.now()-t0);
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 const defer=window.requestIdleCallback?cb=>requestIdleCallback(cb,{timeout:2000}):cb=>setTimeout(cb,50);
 defer(()=>{if(aid&&localStorage.uksssc_token)api('attempt-submit','POST',{attemptId:aid,state,warnings:p?p.warnings:0,result:test?test.result:{}}).catch(()=>{});syncNow()})};
function warn(kind){if(view!=='test'||!test||test.result||!test.proctored)return;const now=Date.now();if(test.__lastWarn&&now-test.__lastWarn<3000)return;test.__lastWarn=now;test.proctor=test.proctor||{warnings:0,tabSwitches:0,perQTime:{},events:[]};test.proctor.events=test.proctor.events||[];test.proctor.events.push({at:Date.now(),kind});
 test.proctor.warnings++;if(kind==='tab')test.proctor.tabSwitches++;
 const left=3-test.proctor.warnings;
 const msg=(S.lang==='hi'?'⚠️ चेतावनी ':'⚠️ Warning ')+test.proctor.warnings+'/3 — '+(kind==='tab'?(S.lang==='hi'?'टैब/विंडो बदली गई':'Tab/window switched'):(S.lang==='hi'?'पूर्ण स्क्रीन से बाहर':'Exited fullscreen'))+(left>0?(' • '+left+(S.lang==='hi'?' शेष':' left')):'');
 toast(msg);saveActive();render();
 const main=document.querySelector('#main');if(main&&view==='test'){const b=document.createElement('div');b.className='warnbanner';b.textContent=msg;main.prepend(b);setTimeout(()=>b.remove(),5000)}
 if(test.proctor.warnings>=3){submitTest();appModal('🚨',S.lang==='hi'?'परीक्षा स्वतः जमा की गई':'Exam Auto-Submitted',S.lang==='hi'?'3 चेतावनियाँ पूरी हुईं — नियम उल्लंघन के कारण आपकी परीक्षा स्वतः जमा कर दी गई है। आपका परिणाम नीचे है।':'3 warnings reached — your exam has been auto-submitted for rule violation. Your result is below.',`<button class="btn btn-orange" onclick="closeModal()">${S.lang==='hi'?'परिणाम देखें':'View Result'}</button>`)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)warn('tab')});
window.addEventListener('blur',()=>warn('tab'));
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&view==='test'&&test&&!test.result&&test.proctor&&Date.now()-test.proctor.startedAt>3000)warn('fs')});
['copy','paste','cut','contextmenu'].forEach(ev=>document.addEventListener(ev,e=>{if(view==='test'&&test&&test.proctored){e.preventDefault();toast(S.lang==='hi'?'परीक्षा में यह अनुमत नहीं है':'Not allowed during exam')}}));
document.addEventListener('keydown',e=>{if(view!=='test')return;
 if((e.ctrlKey||e.metaKey)&&['c','v','x','u','s','p'].includes(e.key.toLowerCase())){e.preventDefault();toast(S.lang==='hi'?'परीक्षा में यह अनुमत नहीं है':'Not allowed during exam')}
 if(e.key==='F12'||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c'].includes(e.key.toLowerCase())))e.preventDefault()});
/* Proctoring shown in result Proctoring tab */
})();

/* Real-time current affairs */
window.__caUpdated=null;
let __caRefreshing=false;
async function loadLiveCA(refresh,manual){const hi=S.lang==='hi';
 if(refresh){if(__caRefreshing)return null;__caRefreshing=true;
  const btn=document.getElementById('carefreshbtn');
  if(btn){btn.disabled=true;btn.style.opacity='.75';btn.textContent='⟳ '+(hi?'ताज़ा समाचार लाए जा रहे हैं…':'Fetching fresh news…')}
  if(manual)toast(hi?'ताज़ा समाचार लाए जा रहे हैं…':'Fetching fresh news…')}
 const before=DATA?DATA.ca.length:0;
 try{const d=await Promise.race([window.__api(refresh?'ca-refresh':'ca'),
   new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),45000))]);
  window.__caUpdated=d.lastUpdated;
 const live=d.items.map(x=>({sec:x.source+' • Live',secHi:x.source+' • लाइव',title:x.title,text:x.summary||(x.title+' — '+x.source),image:x.image||'',summary:x.summary||'',date:String(x.pub_date).slice(0,10),dateLabel:new Date(x.pub_date).toLocaleDateString(S.lang==='hi'?'hi-IN':'en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'}),imp:x.importance,link:x.link,live:true}));
 const seen=new Set(live.map(x=>x.link));
 DATA.ca=[...live,...DATA.ca.filter(x=>!seen.has(x.link))];
 if(view==='current'||view==='dashboard')render();
 if(refresh){__caRefreshing=false;const added=Math.max(0,DATA.ca.length-before);
  const srv=d.added;if(manual)toast((srv||added)?(hi?'✓ '+(srv??added)+' नए समाचार जोड़े गए':'✓ '+(srv??added)+' new items added'):(hi?'✓ अद्यतन पूर्ण — कोई नया समाचार नहीं':'✓ Up to date — no new items'))}
 return d}catch(e){if(refresh){__caRefreshing=false;
   if(manual)toast(e.message==='timeout'?(hi?'समय समाप्त — नेटवर्क धीमा है, पुनः प्रयास करें':'Timed out — network slow, please retry'):(hi?'ताज़ा नहीं हो सका — पुनः प्रयास करें':'Refresh failed — please retry'));
   if(view==='current'||view==='dashboard')render()}return null}}
window.loadLiveCA=loadLiveCA;
(function retryCA(n){if(DATA){loadLiveCA(false).then(d=>{const age=d&&d.lastUpdated?Date.now()-new Date(d.lastUpdated).getTime():1e15;if(age>2*3600*1000)loadLiveCA(true,false)})}else if(n<20)setTimeout(()=>retryCA(n+1),700)})(0);
const origCA=currentHTML2;
currentHTML2=function(){let h=origCA();
 const upd=window.__caUpdated?new Date(window.__caUpdated).toLocaleString(S.lang==='hi'?'hi-IN':'en-IN'):'—';
 const banner=`<div class="card" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:16px"><span style="width:10px;height:10px;border-radius:50%;background:#22c55e;display:inline-block"></span><b>${S.lang==='hi'?'लाइव समसामयिक घटनाएँ':'Live Current Affairs'}</b><span class="sub">${S.lang==='hi'?'अंतिम अद्यतन':'Last updated'}: ${upd} • The Hindu / Indian Express / Amar Ujala / Jagran / BBC Hindi / PIB (EN+HI)</span><button id="carefreshbtn" class="btn submitbtn" style="margin-left:auto" onclick="loadLiveCA(true,true)">↻ ${S.lang==='hi'?'अभी ताज़ा करें':'Refresh now'}</button></div>`;
 return banner+h};

/* === Proper auth pages (login/register/reset/account) === */
(function(){
const hi=()=>S.lang==='hi';
let authTab='login',authErr='',authMsg='',authErrTab='',authBusy=false;
window.clearAuthErr=()=>{if(authErr){authErr='';authErrTab='';const e=document.getElementById('autherr');if(e)e.remove()}};
function authErrText(m){const map={'Wrong password':hi()?'गलत पासवर्ड। कृपया पुनः प्रयास करें या पासवर्ड रीसेट करें।':'Wrong password. Please try again or reset your password.','Account already exists. Login instead.':hi()?'इस ईमेल से खाता पहले से है — लॉगिन करें।':'An account with this email already exists — login instead.','No account with this email. Register first.':hi()?'इस ईमेल से कोई खाता नहीं है। पहले खाता बनाएँ।':'No account with this email. Create an account first.','Invalid email or recovery code':hi()?'ईमेल या रिकवरी कोड गलत है।':'Invalid email or recovery code.'};return map[m]||m}
window.authTabSet=t=>{authTab=t;authErr='';authErrTab='';authMsg='';renderAuth()};
function field(id,label,type,ph,extra=''){return `<label for="${id}" style="margin-top:14px">${label}</label><div style="position:relative"><input id="${id}" type="${type}" placeholder="${ph||''}" ${extra} oninput="clearAuthErr()" style="padding-right:46px">${type==='password'?`<button type="button" aria-label="Show or hide password" aria-pressed="false" onclick="const i=document.getElementById('${id}');i.type=i.type==='password'?'text':'password';this.textContent=i.type==='password'?'👁':'🙈'" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;font-size:17px;cursor:pointer">👁</button>`:''}</div>`}
window.renderAuth=function(){
 view='auth';
 const tabs=[['login',hi()?'लॉगिन':'Login'],['register',hi()?'नया खाता':'Create account'],['reset',hi()?'पासवर्ड रीसेट':'Reset password']];
 let form='';
 if(authTab==='login')form=field('aemail','Email','email','you@example.com','autocomplete="email"')+field('apass',hi()?'पासवर्ड':'Password','password','','autocomplete="current-password"')
  +`<label style="display:flex;gap:9px;align-items:center;margin-top:14px;font-weight:600"><input type="checkbox" id="aremember" checked style="width:18px;height:18px;accent-color:#0a4da8">${hi()?'मुझे याद रखें (90 दिन)':'Remember me (90 days)'}</label>
  <button class="btn authsubmit" ${authBusy?'disabled':''} onclick="authSubmit('login')">${hi()?'लॉगिन करें':'Login'}</button>
  <p class="sub" style="text-align:center;margin-top:14px"><a class="link" onclick="authTabSet('reset')">${hi()?'पासवर्ड भूल गए?':'Forgot password?'}</a> • <a class="link" onclick="authTabSet('register')">${hi()?'नया खाता बनाएँ':'Create account'}</a></p>`;
 else if(authTab==='register')form=field('aname',hi()?'पूरा नाम':'Full name','text','Your name','autocomplete="name"')+field('aemail','Email','email','you@example.com','autocomplete="email"')+field('apass',hi()?'पासवर्ड (कम से कम 6 अक्षर)':'Password (6+ characters)','password','','autocomplete="new-password"')
  +`<button class="btn authsubmit" ${authBusy?'disabled':''} onclick="authSubmit('register')">${hi()?'खाता बनाएँ':'Create account'}</button>
  <p class="sub" style="margin-top:12px">${hi()?'खाता बनने पर एक रिकवरी कोड मिलेगा — उसे सुरक्षित रखें, पासवर्ड रीसेट उसी से होगा। अतिथि प्रगति खाते में जुड़ जाएगी।':'You will get a recovery code — save it, password reset uses it. Guest progress will be claimed into your account.'}</p>`;
 else form=field('aemail','Email','email','you@example.com','autocomplete="email"')+field('acode',hi()?'रिकवरी कोड':'Recovery code','text','XXXX-XXXX-XXXX')+field('apass',hi()?'नया पासवर्ड (6+ अक्षर)':'New password (6+ characters)','password','','autocomplete="new-password"')
  +`<button class="btn authsubmit" ${authBusy?'disabled':''} onclick="authSubmit('reset')">${hi()?'पासवर्ड रीसेट करें':'Reset password'}</button>`;
 $('#main').innerHTML=`<div class="authcard"><div class="card">
  <div style="text-align:center"><img src="icons/logo-192.png?v=2" width="76" height="76" style="border-radius:18px" alt="UKSSSC Practice Portal">
  <h1 style="margin:14px 0 4px">${hi()?'UKSSSC अभ्यास पोर्टल':'UKSSSC Practice Portal'}</h1>
  <p class="sub">${hi()?'किसी भी ब्राउज़र/डिवाइस से लॉगिन करें — वही प्रगति, वही डेटा।':'Login from any browser/device — same progress, same data.'}</p></div>
  <div class="authtabs">${tabs.map(([k,l])=>`<button class="fchip ${authTab===k?'on':''}" style="flex:1" onclick="authTabSet('${k}')">${l}</button>`).join('')}</div>
  ${authErr&&authErrTab===authTab?`<div class="autherr" id="autherr" role="alert">${authErr}</div>`:''}
  ${authMsg?`<div class="authmsg" role="status">${authMsg}</div>`:''}
  ${form}</div></div>`;
 navHTML();applyFocus();
};
window.authSubmit=async function(kind){
 if(authBusy)return;authErr='';authErrTab='';authMsg='';
 const email=($('#aemail')?.value||'').trim().toLowerCase(),pw=$('#apass')?.value||'',name0=($('#aname')?.value||'').trim(),code0=($('#acode')?.value||'').trim(),remember=$('#aremember')?$('#aremember').checked:true;
 const bad=m=>{authBusy=false;authErr=authErrText(m);authErrTab=kind;renderAuth();const set=(id,v)=>{const e=document.getElementById(id);if(e&&v)e.value=v};set('aemail',email);set('aname',name0);set('acode',code0);const er=document.getElementById('autherr');if(er){er.tabIndex=-1;er.focus()}};
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return bad(hi()?'सही ईमेल दर्ज करें।':'Enter a valid email address.');
 if(pw.length<6)return bad(hi()?'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।':'Password must be at least 6 characters.');
 authBusy=true;renderAuth();
 try{
  if(kind==='reset'){
   const code=code0;if(!code)return bad(hi()?'रिकवरी कोड दर्ज करें।':'Enter your recovery code.');
   const d=await window.__api('reset-password','POST',{email,code,password:pw});
   authBusy=false;authTab='login';authMsg=(hi()?'पासवर्ड बदल गया। नया रिकवरी कोड: ':'Password changed. New recovery code: ')+d.recoveryCode+(hi()?' — इसे सुरक्षित रखें।':' — save it safely.');renderAuth();return;
  }
  const name=name0;if(kind==='register'&&!name)return bad(hi()?'नाम आवश्यक है।':'Name is required.');
  const guest={...S};delete guest.users;delete guest.user;
  const d=await window.__api(kind,'POST',{name,email,password:pw,remember,state:kind==='register'?guest:undefined});
  localStorage.uksssc_token=d.token;
  if(d.state)S=Object.assign(S,d.state);S.user=d.user;save();
  authBusy=false;if(d.recoveryCode){authMsg=(hi()?'खाता बन गया! आपका रिकवरी कोड: ':'Account created! Your recovery code: ')+d.recoveryCode+(hi()?' — इसे अभी सुरक्षित लिख लें।':' — write it down now.');authTab='login';renderAuth();
   const b=document.createElement('button');b.className='btn btn-blue';b.style.cssText='width:100%;margin-top:14px';b.textContent=hi()?'कोड सुरक्षित कर लिया — डैशबोर्ड जाएँ':'Saved my code — go to dashboard';b.onclick=()=>go('dashboard');document.querySelector('#main .card').appendChild(b);return}
  authBusy=false;toast((hi()?'स्वागत है, ':'Welcome, ')+d.user.name+'!');go('dashboard');
 }catch(e){bad(e.message)}
};
window.renderAccount=function(){
 view='account';const u=S.user;
 if(!u){authTab='login';renderAuth();return}
 $('#main').innerHTML=`<div style="max-width:620px;margin:10px auto"><h1>${hi()?'मेरा खाता':'My Account'}</h1>
 <div class="card" style="padding:28px"><div style="display:flex;gap:16px;align-items:center"><div class="avatar" style="width:58px;height:58px;font-size:23px">${esc(u.name[0].toUpperCase())}</div>
 <div><b style="font-size:19px">${esc(u.name)}</b><div class="sub">${esc(u.email)} • ${hi()?'पुलिस कांस्टेबल 2027':'Police Constable 2027'}</div></div></div>
 ${authErr?`<div style="background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;border-radius:11px;padding:12px;margin-top:16px;font-weight:600">${authErr}</div>`:''}
 ${authMsg?`<div style="background:#f0fdf4;border:1px solid #86efac;color:#15803d;border-radius:11px;padding:12px;margin-top:16px;font-weight:600">${authMsg}</div>`:''}
 ${field('accname',hi()?'नाम':'Name','text','',`value="${esc(u.name)}"`)}
 <button class="btn btn-blue" style="margin-top:14px" onclick="accSaveName()">${hi()?'नाम सुरक्षित करें':'Save name'}</button>
 <hr style="border:0;border-top:1px solid #e2e8f2;margin:26px 0">
 <h3>${hi()?'पासवर्ड बदलें':'Change password'}</h3>
 ${field('acccur',hi()?'वर्तमान पासवर्ड':'Current password','password','','autocomplete="current-password"')}
 ${field('accnew',hi()?'नया पासवर्ड (6+ अक्षर)':'New password (6+ characters)','password','','autocomplete="new-password"')}
 <button class="btn btn-blue" style="margin-top:14px" onclick="accChangePw()">${hi()?'पासवर्ड बदलें':'Change password'}</button>
 <hr style="border:0;border-top:1px solid #e2e8f2;margin:26px 0">
 <h3>${hi()?'रिकवरी कोड':'Recovery code'}</h3><p class="sub">${hi()?'नया कोड बनाने पर पुराना कोड अमान्य हो जाएगा।':'Generating a new code invalidates the old one.'}</p>
 <button class="btn btn-ghost" onclick="accRecovery()">${hi()?'नया रिकवरी कोड बनाएँ':'Generate new recovery code'}</button>
 <hr style="border:0;border-top:1px solid #e2e8f2;margin:26px 0">
 <button class="btn" style="background:#dc2626;color:#fff" onclick="accLogout()">${hi()?'लॉगआउट':'Logout'}</button></div></div>`;
 navHTML();applyFocus();
};
window.accSaveName=async()=>{try{const d=await window.__api('update-profile','POST',{name:$('#accname').value});S.user=d.user;save();authMsg=hi()?'नाम सुरक्षित हो गया।':'Name saved.';authErr='';renderAccount()}catch(e){authErr=authErrText(e.message);renderAccount()}};
window.accChangePw=async()=>{try{await window.__api('change-password','POST',{current:$('#acccur').value,password:$('#accnew').value});authMsg=hi()?'पासवर्ड बदल गया।':'Password changed.';authErr='';renderAccount()}catch(e){authErr=authErrText(e.message);renderAccount()}};
window.accRecovery=async()=>{try{const d=await window.__api('recovery-code','POST',{});authMsg=(hi()?'नया रिकवरी कोड: ':'New recovery code: ')+d.recoveryCode;authErr='';renderAccount()}catch(e){authErr=authErrText(e.message);renderAccount()}};
window.accLogout=async()=>{await window.__api('logout','POST',{}).catch(()=>{});localStorage.removeItem('uksssc_token');const keepLang=S.lang,keepTheme=S.theme;S={lang:keepLang,theme:keepTheme,attempts:[],bookmarks:[],covered:[],seenQ:{},flashStats:{},days:{},mins:{},users:{},notifRead:[],focus:false,user:null};save();authMsg='';authErr='';go('dashboard');toast(hi()?'लॉगआउट हो गया':'Logged out')};
const origGo=go;
go=function(v){if(v==='auth'){authErr='';authErrTab='';authMsg='';renderAuth();window.scrollTo(0,0);return}if(v==='account'){authErr='';authMsg='';renderAccount();window.scrollTo(0,0);return}origGo(v)};
loginModal=function(){if(S.user)go('account');else{authTab='login';go('auth')}};
window.authOpen=function(tab){authTab=tab||'login';authErr='';authErrTab='';authMsg='';go('auth')};
})();
