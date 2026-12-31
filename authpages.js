/* === Dedicated full-page Login / Register / Reset (app-style, not modal) === */
(function(){
const hi=()=>S.lang==='hi';
let tab='login',err='',msg='',busy=false,success=null,vals={};
const ROUTE={login:'#/login',register:'#/register','reset':'#/reset-password'};
const css=document.createElement('style');css.textContent=`
body.authpage .top,body.authpage .layout,body.authpage .bottomnav,body.authpage .skip{display:none!important}
#authpage{position:fixed;inset:0;z-index:90;overflow-y:auto;background:#eef3fa;font-family:Inter,'Noto Sans Devanagari',system-ui,sans-serif}
html[data-theme=dark] #authpage{background:linear-gradient(160deg,#2b2b2b,#1f1f1f)}
.authsplit{min-height:100%;display:grid;grid-template-columns:minmax(380px,46%) 1fr}
.authbrand{position:relative;overflow:hidden;background:linear-gradient(155deg,#0b55b8 0%,#073a7d 55%,#052a5c 100%);color:#fff;padding:44px 52px;display:flex;flex-direction:column}
.authbrand:before{content:"";position:absolute;inset:0;background:radial-gradient(560px 380px at 85% -10%,#f9731655,transparent 60%),radial-gradient(700px 500px at -20% 110%,#38bdf833,transparent 60%)}
.authbrand>*{position:relative;z-index:1}
.authlogo{display:flex;align-items:center;gap:14px}.authlogo img{width:58px;height:58px;border-radius:15px;background:#fff;padding:3px}
.authlogo b{color:#fff;font-size:27px;letter-spacing:.6px;display:block;line-height:1}.authlogo span{color:#fdba74;font-weight:800;letter-spacing:2.6px;font-size:11.5px}
.authbrand h1{color:#fff;font-size:clamp(30px,3.4vw,44px);line-height:1.16;margin:26px 0 14px;letter-spacing:-.5px;max-width:520px}
.authbrand .lead{color:#dbeafe;font-size:16.5px;line-height:1.65;max-width:500px;margin:0 0 30px}
.authfeat{display:grid;gap:15px;margin-bottom:34px}.authfeat div{display:flex;gap:13px;align-items:flex-start}
.authfeat .fi{width:38px;height:38px;flex:none;border-radius:11px;background:#ffffff1f;border:1px solid #ffffff33;display:grid;place-items:center;font-size:18px}
.authfeat b{color:#fff;display:block;font-size:15px}.authfeat small{color:#bfdbfe;font-size:13px;line-height:1.5}
.authpattern{display:flex;gap:9px;flex-wrap:wrap}.authpattern span{border:1px solid #ffffff44;background:#ffffff14;border-radius:999px;padding:7px 13px;font-size:12.5px;font-weight:700}
.authstats{display:flex;gap:14px;margin:auto 0 8px;flex-wrap:wrap}
.authstats div{border:1px solid #ffffff33;background:#ffffff14;border-radius:14px;padding:14px 18px;min-width:128px}
.authstats b{color:#fff;font-size:25px;display:block}.authstats small{color:#bfdbfe;font-size:12px;font-weight:650}
.authdays{margin-top:22px;display:flex;align-items:center;gap:12px;color:#dbeafe;font-size:13.5px}.authdays b{font-size:30px;color:#fff}
.authformside{display:flex;flex-direction:column;padding:26px clamp(20px,5vw,72px) 34px}
.authformtop{display:flex;align-items:center;gap:10px}
.authback{border:1px solid #cbd8ea;background:#fff;color:#1e3a5f;border-radius:10px;padding:9px 15px;font-weight:700;cursor:pointer}
.authpill{margin-left:auto;display:flex;gap:8px}.authpill button{border:1px solid #cbd8ea;background:#fff;color:#334155;border-radius:999px;padding:8px 14px;font-weight:750;cursor:pointer}
html[data-theme=dark] .authback,html[data-theme=dark] .authpill button{background:#333;border-color:#555;color:#f0f0f0}
.authbox{width:min(460px,100%);margin:auto;padding:34px 0}
.authbox h2{font-size:31px;margin:0 0 8px;letter-spacing:-.4px;color:#12233f}
.authbox .sub2{color:#64748b;font-size:14.5px;line-height:1.6;margin:0 0 24px}
html[data-theme=dark] .authbox h2{color:#f2f2f2}html[data-theme=dark] .authbox .sub2{color:#b5b5b5}
.authbox label{font-weight:700;font-size:13.5px;display:block;margin:16px 0 7px;color:#24344e}
html[data-theme=dark] .authbox label{color:#e5e5e5}
.authfield{position:relative}.authfield input{width:100%;padding:14px 48px 14px 15px;border:1.5px solid #cbd8ea;border-radius:12px;font:inherit;font-size:15.5px;background:#fff;color:#12233f;outline:none;transition:border-color .18s,box-shadow .18s}
.authfield input:focus{border-color:#0a4da8;box-shadow:0 0 0 4px #0a4da81f}
.authfield input.bad{border-color:#dc2626;box-shadow:0 0 0 4px #dc26261a}
html[data-theme=dark] .authfield input{background:#2e2e2e;border-color:#555;color:#f5f5f5}
.authfield .eye{position:absolute;right:7px;top:50%;transform:translateY(-50%);border:0;background:none;font-size:18px;cursor:pointer;padding:7px;border-radius:8px}
.fielderr{color:#dc2626;font-size:12.5px;font-weight:650;margin-top:6px;display:none}.fielderr.on{display:block}
.authrow{display:flex;align-items:center;gap:10px;margin-top:17px;font-size:13.5px}
.authrow label{display:flex;gap:8px;align-items:center;margin:0;font-weight:600;cursor:pointer}
.authrow input[type=checkbox]{width:18px;height:18px;accent-color:#f97316}
.authlink{color:#0a4da8;font-weight:750;cursor:pointer;background:none;border:0;font:inherit;padding:0}
html[data-theme=dark] .authlink{color:#fdba74}
.authmainbtn{width:100%;margin-top:22px;border:0;border-radius:12px;padding:15px;font-size:16px;font-weight:850;color:#fff;background:linear-gradient(90deg,#fb7c1c,#f97316);box-shadow:0 10px 24px -8px #f9731680;cursor:pointer;transition:transform .15s,filter .15s}
.authmainbtn:hover{filter:brightness(1.06)}.authmainbtn:active{transform:scale(.99)}
.authmainbtn:disabled{opacity:.65;cursor:wait}
.authguest{width:100%;margin-top:12px;border:1.5px solid #cbd8ea;background:transparent;color:#1e3a5f;border-radius:12px;padding:13px;font-weight:750;cursor:pointer}
html[data-theme=dark] .authguest{border-color:#555;color:#e5e5e5}
.authswitch{text-align:center;margin-top:22px;color:#64748b;font-size:14px}
html[data-theme=dark] .authswitch{color:#b5b5b5}
.authalert{border-radius:12px;padding:13px 15px;margin-top:16px;font-weight:650;line-height:1.55;font-size:14px}
.authalert.err{background:#fef2f2;border:1px solid #fecaca;color:#991b1b}
.authalert.ok{background:#f0fdf4;border:1px solid #86efac;color:#166534}
html[data-theme=dark] .authalert.err{background:#3d2a2a;border-color:#5c3d3a;color:#f0c9c9}
html[data-theme=dark] .authalert.ok{background:#26382c;border-color:#3d5546;color:#c9ecd4}
.pwmeter{height:6px;border-radius:6px;background:#e2e8f0;margin-top:9px;overflow:hidden}.pwmeter i{display:block;height:100%;width:0;border-radius:6px;transition:width .25s,background .25s}
html[data-theme=dark] .pwmeter{background:#444}
.pwlab{font-size:12px;color:#64748b;margin-top:5px;font-weight:650}
.reccode{font-family:'IBM Plex Mono',monospace;font-size:clamp(19px,4.6vw,26px);font-weight:700;letter-spacing:1.5px;text-align:center;background:#fff7ed;border:2px dashed #fb923c;color:#9a3412;border-radius:14px;padding:19px 10px;margin:20px 0;overflow-wrap:anywhere}
html[data-theme=dark] .reccode{background:#3a2c20;color:#fdba74}
.authfoot{text-align:center;color:#94a3b8;font-size:12.5px;margin-top:8px}
.authmobilelogo{display:none}
@media(max-width:900px){.authsplit{grid-template-columns:1fr}.authbrand{display:none}
 .authmobilelogo{display:flex;align-items:center;gap:11px}.authmobilelogo img{width:44px;height:44px;border-radius:12px}
 .authmobilelogo b{font-size:20px;color:#0a4da8;display:block;line-height:1}.authmobilelogo span{font-size:10px;letter-spacing:2px;color:#f97316;font-weight:850}
 html[data-theme=dark] .authmobilelogo b{color:#f2f2f2}
 .authformside{padding:18px 20px 30px}.authbox{margin:0 auto;padding:26px 0}.authbox h2{font-size:27px}
 .authfield input{font-size:16px;padding:15px 48px 15px 15px}.authmainbtn{padding:16px}}
`;document.head.appendChild(css);

function errText(m){const map={'Invalid email or password':hi()?'ईमेल या पासवर्ड गलत है। कृपया पुनः प्रयास करें या पासवर्ड रीसेट करें।':'Invalid email or password. Please try again or reset your password.','Wrong password':hi()?'गलत पासवर्ड। कृपया पुनः प्रयास करें या पासवर्ड रीसेट करें।':'Wrong password. Please try again or reset your password.','Account already exists. Login instead.':hi()?'इस ईमेल से खाता पहले से है — लॉगिन करें।':'An account with this email already exists — login instead.','No account with this email. Register first.':hi()?'इस ईमेल से कोई खाता नहीं है। पहले खाता बनाएँ।':'No account with this email. Create an account first.','Invalid email or recovery code':hi()?'ईमेल या रिकवरी कोड गलत है।':'Invalid email or recovery code.'};return map[m]||m}
function capture(){['aname','aemail','acode','apass','apass2'].forEach(id=>{const e=document.getElementById(id);if(e)vals[id]=e.value});const r=document.getElementById('aremember');if(r)vals.remember=r.checked}
function field(id,label,type,ph,extra){return `<label for="${id}">${label}</label><div class="authfield"><input id="${id}" type="${type}" placeholder="${ph||''}" value="${esc(vals[id]||'')}" ${extra||''} oninput="authFieldInput('${id}')">${type==='password'?`<button type="button" class="eye" aria-label="${hi()?'पासवर्ड दिखाएँ/छिपाएँ':'Show or hide password'}" onclick="const i=document.getElementById('${id}');i.type=i.type==='password'?'text':'password';this.textContent=i.type==='password'?'👁':'🙈'">${'👁'}</button>`:''}</div><div class="fielderr" id="fe-${id}"></div>`}
window.authFieldInput=function(id){const e=document.getElementById(id);if(e){e.classList.remove('bad');const f=document.getElementById('fe-'+id);if(f)f.classList.remove('on')}if(id==='apass')pwStrength();const a=document.getElementById('authalert');if(a)a.remove();err=''};
function pwStrength(){const v=(document.getElementById('apass')||{}).value||'';const bar=document.getElementById('pwbar'),lab=document.getElementById('pwlab');if(!bar)return;
 let s=0;if(v.length>=6)s++;if(v.length>=10)s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
 const pct=[0,22,42,62,82,100][s],col=['#e2e8f0','#dc2626','#f97316','#eab308','#22c55e','#16a34a'][s];
 bar.style.width=pct+'%';bar.style.background=col;
 lab.textContent=!v?'':(hi()?['','कमज़ोर','ठीक है','मध्यम','मज़बूत','बहुत मज़बूत'][s]:['','Weak','Fair','Medium','Strong','Very strong'][s])}
function brand(){const days=Math.max(0,Math.floor((new Date('2027-04-04T09:00:00+05:30')-Date.now())/86400000));
 const feats=hi()?[['icons/target.svg','OMR मॉक टेस्ट','100 प्रश्न • 2 घंटे • +1 / −0.25, असली पैटर्न पर'],['icons/book.svg','91 अध्यायों के नोट्स','उत्तराखंड GK, हिंदी, GS — अध्यायवार अभ्यास'],['icons/current.svg','रोज़ समसामयिक घटनाएँ','दिन-वार, IMPORTANT टैग के साथ'],['icons/chart.svg','प्रगति हर डिवाइस पर','लॉगिन करते ही वही डेटा, किसी भी ब्राउज़र में']]
 :[['icons/target.svg','OMR Mock Tests','100 questions • 2 hours • +1 / −0.25, real exam pattern'],['icons/book.svg','Notes for all 91 chapters','Uttarakhand GK, Hindi, GS — chapter-wise practice'],['icons/current.svg','Daily Current Affairs','Day-wise archive with IMPORTANT tags'],['icons/chart.svg','Progress on every device','Login anywhere — same data, same progress']];
 return `<section class="authbrand"><div class="authlogo"><img src="icons/logo-192.png?v=2" alt="UKSSSC Practice Portal logo"><div><b>UKSSSC</b><span>PRACTICE PORTAL</span></div></div>
 <div class="authstats"><div><b>1,115</b><small>${hi()?'प्रश्न बैंक':'Questions in bank'}</small></div><div><b>91</b><small>${hi()?'अध्याय नोट्स':'Chapter notes'}</small></div><div><b>1,217</b><small>${hi()?'त्वरित नोट्स':'Flash notes'}</small></div></div>
 <h1>${hi()?'पुलिस कांस्टेबल 2027 की तैयारी, एक ही जगह।':'Your Police Constable 2027 preparation, in one place.'}</h1>
 <p class="lead">${hi()?'मॉक टेस्ट, पिछले प्रश्न-पत्र, नोट्स और रोज़ की समसामयिक घटनाएँ — हिंदी और अंग्रेज़ी दोनों में।':'Mock tests, previous papers, notes and daily current affairs — in Hindi and English.'}</p>
 <div class="authfeat">${feats.map(f=>`<div><span class="fi"><img src="${f[0]}" alt="" width="22" height="22"></span><div><b>${f[1]}</b><small>${f[2]}</small></div></div>`).join('')}</div>
 <div class="authpattern"><span>${hi()?'सामान्य हिंदी':'General Hindi'} 20</span><span>GK / GS 40</span><span>${hi()?'उत्तराखंड GK':'Uttarakhand GK'} 40</span><span>100 ${hi()?'प्रश्न':'Qs'} • 2 ${hi()?'घंटे':'hrs'}</span></div>
 <div class="authdays"><b>${days}</b><span>${hi()?'दिन शेष — संभावित परीक्षा 4 अप्रैल 2027':'days left — tentative exam 4 April 2027'}</span></div></section>`}
function formHTML(){
 if(success)return `<div style="text-align:center;font-size:52px">✅</div>
  <h2 style="text-align:center">${success.kind==='register'?(hi()?'खाता बन गया!':'Account created!'):(hi()?'पासवर्ड बदल गया':'Password changed')}</h2>
  <p class="sub2" style="text-align:center">${hi()?'यह आपका रिकवरी कोड है। पासवर्ड भूलने पर रीसेट इसी से होगा — इसे अभी सुरक्षित लिख लें, यह फिर नहीं दिखेगा।':'This is your recovery code. Password reset uses it — write it down now, it will not be shown again.'}</p>
  <div class="reccode" id="reccode">${esc(success.code)}</div>
  <button class="authguest" style="margin-top:0" onclick="authCopyCode(this)">📋 ${hi()?'कोड कॉपी करें':'Copy code'}</button>
  <button class="authmainbtn" onclick="authSuccessGo()">${success.kind==='register'?(hi()?'कोड सुरक्षित कर लिया — डैशबोर्ड जाएँ':'Saved my code — go to dashboard'):(hi()?'लॉगिन करें':'Go to login')} →</button>`;
 const H={login:[hi()?'वापस स्वागत है':'Welcome back',hi()?'अपने खाते में लॉगिन करें — आपकी प्रगति वहीं से आगे बढ़ेगी जहाँ छोड़ी थी।':'Login to your account — your progress continues right where you left it.'],
  register:[hi()?'नया खाता बनाएँ':'Create your account',hi()?'एक मिनट में खाता बनाएँ। अतिथि प्रगति अपने आप खाते में जुड़ जाएगी।':'Create an account in a minute. Your guest progress is claimed automatically.'],
  reset:[hi()?'पासवर्ड रीसेट करें':'Reset password',hi()?'ईमेल और रिकवरी कोड डालें, नया पासवर्ड सेट करें।':'Enter your email and recovery code, then set a new password.']}[tab];
 let f='';
 if(tab==='login')f=field('aemail','Email','email','you@example.com','autocomplete="email" inputmode="email"')
  +field('apass',hi()?'पासवर्ड':'Password','password','','autocomplete="current-password"')
  +`<div class="authrow"><label><input type="checkbox" id="aremember" ${vals.remember===false?'':'checked'}>${hi()?'मुझे याद रखें (90 दिन)':'Remember me (90 days)'}</label>
    <button type="button" class="authlink" style="margin-left:auto" onclick="authOpen('reset')">${hi()?'पासवर्ड भूल गए?':'Forgot password?'}</button></div>
  <button class="authmainbtn" ${busy?'disabled':''}>${busy?(hi()?'लॉगिन हो रहा है…':'Logging in…'):(hi()?'लॉगिन करें':'Login')} →</button>
  <div class="authswitch">${hi()?'खाता नहीं है?':'New here?'} <button type="button" class="authlink" onclick="authOpen('register')">${hi()?'नया खाता बनाएँ':'Create account'}</button></div>`;
 else if(tab==='register')f=field('aname',hi()?'पूरा नाम':'Full name','text',hi()?'आपका नाम':'Your name','autocomplete="name"')
  +field('aemail','Email','email','you@example.com','autocomplete="email" inputmode="email"')
  +field('apass',hi()?'पासवर्ड (कम से कम 6 अक्षर)':'Password (6+ characters)','password','','autocomplete="new-password"')
  +`<div class="pwmeter"><i id="pwbar"></i></div><div class="pwlab" id="pwlab"></div>`
  +field('apass2',hi()?'पासवर्ड फिर से डालें':'Confirm password','password','','autocomplete="new-password"')
  +`<button class="authmainbtn" ${busy?'disabled':''}>${busy?(hi()?'खाता बन रहा है…':'Creating account…'):(hi()?'खाता बनाएँ':'Create account')} →</button>
  <p class="sub2" style="margin:14px 0 0;font-size:13px">${hi()?'खाता बनने पर एक रिकवरी कोड मिलेगा — उसे सुरक्षित रखें।':'You will get a recovery code — save it safely.'}</p>
  <div class="authswitch">${hi()?'पहले से खाता है?':'Already have an account?'} <button type="button" class="authlink" onclick="authOpen('login')">${hi()?'लॉगिन करें':'Login'}</button></div>`;
 else f=field('aemail','Email','email','you@example.com','autocomplete="email" inputmode="email"')
  +field('acode',hi()?'रिकवरी कोड':'Recovery code','text','XXXX-XXXX-XXXX','autocomplete="off" autocapitalize="characters"')
  +field('apass',hi()?'नया पासवर्ड (6+ अक्षर)':'New password (6+ characters)','password','','autocomplete="new-password"')
  +`<div class="pwmeter"><i id="pwbar"></i></div><div class="pwlab" id="pwlab"></div>`
  +field('apass2',hi()?'नया पासवर्ड फिर से डालें':'Confirm new password','password','','autocomplete="new-password"')
  +`<button class="authmainbtn" ${busy?'disabled':''}>${busy?(hi()?'रीसेट हो रहा है…':'Resetting…'):(hi()?'पासवर्ड रीसेट करें':'Reset password')} →</button>
  <div class="authswitch"><button type="button" class="authlink" onclick="authOpen('login')">← ${hi()?'लॉगिन पर वापस':'Back to login'}</button></div>`;
 return `<h2>${H[0]}</h2><p class="sub2">${H[1]}</p>
 ${err?`<div class="authalert err" id="authalert" role="alert">${esc(err)}</div>`:''}
 ${msg?`<div class="authalert ok" role="status">${esc(msg)}</div>`:''}
 <form id="authform" novalidate onsubmit="event.preventDefault();authSubmitPage()">${f}</form>
 <button class="authguest" onclick="authGuest()">${hi()?'अतिथि के रूप में जारी रखें':'Continue as guest'} →</button>
 <div class="authfoot">${hi()?'आपका डेटा सर्वर पर सुरक्षित है — किसी भी ब्राउज़र/डिवाइस से वही प्रगति।':'Your data is saved on the server — same progress on any browser/device.'}</div>`;
}
window.renderAuth=function(){
 capture();view='auth';document.body.classList.add('authpage');
 let host=document.getElementById('authpage');
 if(!host){host=document.createElement('div');host.id='authpage';document.body.appendChild(host)}
 host.innerHTML=`<div class="authsplit">${brand()}<section class="authformside">
  <div class="authformtop"><button class="authback" onclick="authGuest()">← ${hi()?'डैशबोर्ड':'Dashboard'}</button>
  <div class="authmobilelogo"><img src="icons/logo-192.png?v=2" alt=""><div><b>UKSSSC</b><span>PRACTICE PORTAL</span></div></div>
  <div class="authpill"><button onclick="toggleLang()" aria-label="Language">${hi()?'EN':'हिंदी'}</button>
  <button onclick="toggleTheme();renderAuth()" aria-label="Theme">${S.theme==='dark'?'☀':'☾'}</button></div></div>
  <div class="authbox">${formHTML()}</div></section></div>`;
 document.title=(tab==='register'?(hi()?'खाता बनाएँ':'Create account'):tab==='reset'?(hi()?'पासवर्ड रीसेट':'Reset password'):(hi()?'लॉगिन':'Login'))+' — UKSSSC Practice Portal';
 const first=document.querySelector('#authform input');if(first&&innerWidth>900)first.focus();
};
function closeAuthPage(){document.body.classList.remove('authpage');const h=document.getElementById('authpage');if(h)h.remove();
 if(/^#\/(login|register|reset-password)/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)}
window.authGuest=function(){success=null;err='';msg='';closeAuthPage();go('dashboard')};
window.authCopyCode=function(btn){const c=(document.getElementById('reccode')||{}).textContent||'';
 const done=()=>{btn.textContent='✓ '+(hi()?'कॉपी हो गया':'Copied')};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c.trim()).then(done).catch(()=>{});
 else{const ta=document.createElement('textarea');ta.value=c.trim();document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}ta.remove()}};
window.authSuccessGo=function(){const k=success&&success.kind;success=null;err='';msg='';
 if(k==='register'){closeAuthPage();go('dashboard')}else authOpen('login')};
function badField(id,m){const e=document.getElementById(id),f=document.getElementById('fe-'+id);
 if(e){e.classList.add('bad');e.focus()}if(f){f.textContent=m;f.classList.add('on')}return false}
window.authSubmitPage=async function(){
 if(busy)return;capture();err='';msg='';
 const email=(vals.aemail||'').trim().toLowerCase(),pw=(document.getElementById('apass')||{}).value||'',
  pw2=(document.getElementById('apass2')||{}).value,name=(vals.aname||'').trim(),code=(vals.acode||'').trim();
 if(tab==='register'&&!name)return badField('aname',hi()?'नाम आवश्यक है।':'Name is required.');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return badField('aemail',hi()?'सही ईमेल दर्ज करें।':'Enter a valid email address.');
 if(tab==='reset'&&!code)return badField('acode',hi()?'रिकवरी कोड दर्ज करें।':'Enter your recovery code.');
 if(pw.length<6)return badField('apass',hi()?'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।':'Password must be at least 6 characters.');
 if((tab==='register'||tab==='reset')&&pw!==pw2)return badField('apass2',hi()?'दोनों पासवर्ड मेल नहीं खाते।':'Passwords do not match.');
 busy=true;renderAuth();
 try{
  if(tab==='reset'){const d=await window.__api('reset-password','POST',{email,code,password:pw});
   busy=false;success={kind:'reset',code:d.recoveryCode};renderAuth();return}
  const guest={...S};delete guest.users;delete guest.user;
  const d=await window.__api(tab,'POST',{name,email,password:pw,remember:vals.remember!==false,state:tab==='register'?guest:undefined});
  localStorage.uksssc_token=d.token;
  S.user=d.user;if(window.__mergeRemote)window.__mergeRemote(d.state,d.stateVersion);else if(d.state)S=Object.assign(S,d.state);save();busy=false;
  if(d.recoveryCode){success={kind:'register',code:d.recoveryCode};renderAuth();return}
  toast((hi()?'स्वागत है, ':'Welcome, ')+d.user.name+'!');closeAuthPage();go('dashboard');
 }catch(e){busy=false;err=errText(e.message);renderAuth();
  if(/already exists|पहले से/.test(err))badField('aemail',err);
  else if(/Wrong password|गलत पासवर्ड/.test(err))badField('apass',err);
  else if(/No account|कोई खाता नहीं/.test(err))badField('aemail',err);
  else if(/recovery|रिकवरी/.test(err))badField('acode',err)}
};
window.authOpen=function(t){capture();delete vals.apass;delete vals.apass2;tab=t||'login';err='';msg='';success=null;
 if(location.hash!==ROUTE[tab])history.pushState(null,'',ROUTE[tab]);
 view='auth';renderAuth();window.scrollTo(0,0)};
window.authTabSet=window.authOpen;
loginModal=function(){if(S.user)go('account');else authOpen('login')};
const prevGo=go;
go=function(v){if(v==='auth'){authOpen(tab);return}if(v!=='auth')closeAuthPage();prevGo(v)};
function routeFromHash(){const m=location.hash.match(/^#\/(login|register|reset-password)/);if(!m)return false;
 tab=m[1]==='reset-password'?'reset':m[1];err='';msg='';success=null;view='auth';renderAuth();return true}
window.addEventListener('hashchange',()=>{if(!routeFromHash()&&view==='auth'){closeAuthPage();prevGo('dashboard')}});
window.addEventListener('popstate',()=>{if(!routeFromHash()&&view==='auth'){closeAuthPage();prevGo('dashboard')}});
if(/^\/(login|register|reset-password)\/?$/.test(location.pathname)){
 tab=location.pathname.includes('register')?'register':location.pathname.includes('reset')?'reset':'login';
 history.replaceState(null,'','/'+ROUTE[tab]);view='auth';setTimeout(renderAuth,0);
}else if(/^#\/(login|register|reset-password)/.test(location.hash)){view='auth';setTimeout(routeFromHash,0)}
})();
