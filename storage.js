/* === Robust progress storage: versioned sync, merge-never-overwrite, offline queue, export/import === */
(function(){
const hi=()=>S.lang==='hi';
const LS=localStorage;
if(!LS.uksssc_device)LS.uksssc_device='d'+Math.random().toString(36).slice(2,10);
let lastSyncedHash='';
let knownVer=+(LS.uksssc_state_ver||0)||0, dirty=false, syncing=false, retryN=0, retryT=null, lastSavedAt=+(LS.uksssc_last_saved||0)||0;
let applyingRemote=false;
S._v=2;S._updatedAt=S._updatedAt||0;S._tomb=S._tomb||{bookmarks:{},covered:{}};S._flashTs=S._flashTs||{};S._seenTs=S._seenTs||{};

const clean=st=>{const c=JSON.parse(JSON.stringify(st||{}));delete c.users;delete c.user;return c};
const attKey=a=>a.id||[a.date,a.title,a.score,a.total,a.correct,a.wrong,(a.qids||[]).join(',')].join('|');
function mergeStates(a,b){ /* merge b into a copy; newer _updatedAt wins scalars/conflicts; unions never drop */
 a=clean(a||{});b=clean(b||{});
 const newer=(b._updatedAt||0)>=(a._updatedAt||0)?b:a, older=newer===b?a:b;
 const out={...older,...newer};
 const union=(x,y)=>[...new Set([...(x||[]),...(y||[])])];
 out.notifRead=union(a.notifRead,b.notifRead);
 /* tombstones: deletion wins unless re-added after deletion time (tracked by _addTs) */
 out._tomb={bookmarks:{},covered:{}};
 for(const k of['bookmarks','covered']){
  const tomb={...(a._tomb?.[k]||{}),...(b._tomb?.[k]||{})};
  for(const id in tomb){const t=Math.max(a._tomb?.[k]?.[id]||0,b._tomb?.[k]?.[id]||0);tomb[id]=t}
  out._tomb[k]=tomb;
  out[k]=union(a[k],b[k]).filter(id=>{const t=tomb[id];if(!t)return true;
   const add=Math.max(a._addTs?.[k]?.[id]||0,b._addTs?.[k]?.[id]||0);return add>t});
 }
 out._addTs={bookmarks:{...(a._addTs?.bookmarks||{}),...(b._addTs?.bookmarks||{})},
             covered:{...(a._addTs?.covered||{}),...(b._addTs?.covered||{})}};
 const att=new Map();[...(older.attempts||[]),...(newer.attempts||[])].forEach(x=>att.set(attKey(x),x));
 out.attempts=[...att.values()].sort((x,y)=>(x.ts||0)-(y.ts||0)).slice(-1000);
 const maxMap=(x,y)=>{const o={...(x||{})};for(const k in(y||{}))o[k]=Math.max(+o[k]||0,+y[k]||0);return o};
 out.days=maxMap(a.days,b.days);out.mins=maxMap(a.mins,b.mins);
 out.bestStreak=Math.max(a.bestStreak||0,b.bestStreak||0);
 const tsMap=(x,y,ax,by)=>{const o={},ts={};const keys=new Set([...Object.keys(x||{}),...Object.keys(y||{})]);
  keys.forEach(k=>{const ta=(ax||{})[k]||0,tb=(by||{})[k]||0;
   if(tb>=ta&&y&&k in y){o[k]=y[k];ts[k]=tb}else if(x&&k in x){o[k]=x[k];ts[k]=ta}});
  return[o,ts]};
 [out.flashStats,out._flashTs]=tsMap(a.flashStats,b.flashStats,a._flashTs,b._flashTs);
 [out.seenQ,out._seenTs]=tsMap(a.seenQ,b.seenQ,a._seenTs,b._seenTs);
 out.docs={...(a.docs||{}),...(b.docs||{})};
 for(const k in out.docs)out.docs[k]=!!((a.docs||{})[k]||(b.docs||{})[k]);
 out._v=2;out._updatedAt=Math.max(a._updatedAt||0,b._updatedAt||0);
 return out}
window.__mergeStates=mergeStates;

function applyState(st,ver){applyingRemote=true;
 const user=S.user,lang=S.lang,theme=S.theme;
 const merged=mergeStates(S,st);
 for(const k of Object.keys(S))delete S[k];
 Object.assign(S,merged);S.user=user;S.lang=S.lang||lang;S.theme=S.theme||theme;
 if(ver!=null){knownVer=ver;LS.uksssc_state_ver=ver}
 save();applyingRemote=false}

/* stamp mutations: tombstones/add-times/flash+seen timestamps/attempt ids, bump _updatedAt only on real change */
window.__stampSave=function(prev,next){
 if(applyingRemote||!prev)return;
 if(prev.user&&!next.user)return; /* logout reset is not a user deletion */
 const strip=o=>{const c={...o};delete c._updatedAt;return JSON.stringify(c)};
 if(strip(prev)===strip(next))return;
 const now=Date.now();next._v=2;next._updatedAt=now;
 next._tomb=next._tomb||{bookmarks:{},covered:{}};next._addTs=next._addTs||{bookmarks:{},covered:{}};
 for(const k of['bookmarks','covered']){
  const before=new Set(prev[k]||[]),after=new Set(next[k]||[]);
  before.forEach(id=>{if(!after.has(id))next._tomb[k][id]=now});
  after.forEach(id=>{if(!before.has(id)){next._addTs[k][id]=now;delete next._tomb[k][id]}});
 }
 next._flashTs=next._flashTs||{};next._seenTs=next._seenTs||{};
 for(const k in(next.flashStats||{}))if((prev.flashStats||{})[k]!==next.flashStats[k])next._flashTs[k]=now;
 for(const k in(next.seenQ||{}))if((prev.seenQ||{})[k]!==next.seenQ[k])next._seenTs[k]=now;
 (next.attempts||[]).forEach(a=>{if(!a.id){a.id='a'+now.toString(36)+Math.random().toString(36).slice(2,7);a.ts=a.ts||now}});
 dirty=true;stashPending();setStatus()};
window.__afterSave=function(){setStatus();scheduleSync()};
window.__saveError=function(e){setStatus('error');
 toast(hi()?'⚠️ डिवाइस स्टोरेज भरा है — प्रगति बैकअप में रखी गई है, निर्यात करें':'⚠️ Device storage full — progress kept in backup, please export')};

function stashPending(){if(!LS.uksssc_token||!S.user)return;
 try{LS.uksssc_pending=JSON.stringify({email:S.user.email,state:clean(S),ts:Date.now()})}catch(e){}}
function clearPending(){LS.removeItem('uksssc_pending')}

/* --- visible saved status pill --- */
const css=document.createElement('style');css.textContent=`
#savestatus{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:65;display:flex;gap:7px;align-items:center;
 background:var(--card,#fff);color:var(--g-body,#333);border:1px solid var(--line,#e2e8f0);border-radius:999px;padding:7px 13px;
 font-size:12px;font-weight:700;box-shadow:0 4px 18px rgba(0,0,0,.13);cursor:pointer;max-width:78vw}
#savestatus .dot{width:9px;height:9px;border-radius:50%;background:#22c55e;flex:none}
#savestatus.saving .dot{background:#f59e0b}#savestatus.offline .dot{background:#dc2626}#savestatus.guest .dot{background:#94a3b8}
body.intest #savestatus{display:none}
@media(max-width:820px){#savestatus{bottom:calc(70px + env(safe-area-inset-bottom));left:10px;padding:5px 10px;font-size:11px;max-width:62vw;opacity:.96}}
html[data-theme=dark] #savestatus{background:#2e2e2e;border-color:#454545;color:#e8e8e8}`;
document.head.appendChild(css);
const pill=document.createElement('button');pill.id='savestatus';pill.type='button';
pill.onclick=()=>window.__storageModal();document.body.appendChild(pill);
function fmtTime(ts){return ts?new Date(ts).toLocaleTimeString(hi()?'hi-IN':'en-IN',{hour:'2-digit',minute:'2-digit'}):''}
function setStatus(mode){
 const guest=!LS.uksssc_token;
 let cls='',txt;
 if(mode==='error'){cls='offline';txt=hi()?'⚠ स्टोरेज समस्या — टैप करें':'⚠ Storage issue — tap'}
 else if(guest){cls='guest';txt=innerWidth<=820?(hi()?'अतिथि • लॉगिन':'Guest • Login to sync'):(hi()?'इस डिवाइस पर सुरक्षित • सिंक हेतु लॉगिन':'Saved on this device • Login to sync')}
 else if(syncing){cls='saving';txt=hi()?'सुरक्षित हो रहा है…':'Saving…'}
 else if(dirty||!navigator.onLine){cls='offline';txt=hi()?'ऑफ़लाइन — जुड़ते ही सिंक होगा':'Offline — will sync when connected'}
 else txt=(hi()?'✓ सुरक्षित':'✓ Saved')+(lastSavedAt?' '+fmtTime(lastSavedAt):'');
 pill.className=cls;pill.innerHTML='<span class="dot"></span><span>'+txt+'</span>';
 pill.title=hi()?'स्टोरेज व बैकअप':'Storage & backup'}
window.__setSaveStatus=setStatus;

/* --- versioned sync with conflict merge + offline retry --- */
let syncT=null;
function scheduleSync(){if(!LS.uksssc_token||!dirty)return;clearTimeout(syncT);syncT=setTimeout(()=>sync(),1200)}
async function sync(keepalive){
 if(!LS.uksssc_token||syncing)return true;
 if(!dirty&&!keepalive)return true;
 syncing=true;setStatus();
 try{
  const r=await fetch('/api/state',{method:'PUT',keepalive:!!keepalive,
   headers:{'Content-Type':'application/json',Authorization:'Bearer '+LS.uksssc_token},
   body:JSON.stringify({state:clean(S),baseVersion:knownVer,updatedAt:S._updatedAt,device:LS.uksssc_device})});
  const d=await r.json().catch(()=>({}));
  if(r.status===409&&d.state){ /* someone newer on server: merge, never overwrite, retry */
   applyState(d.state,d.version);dirty=true;syncing=false;return sync()}
  if(r.status===401){syncing=false;setStatus();return false}
  if(!r.ok)throw new Error(d.error||'sync failed');
  knownVer=d.version;LS.uksssc_state_ver=d.version;
  dirty=false;retryN=0;lastSyncedHash=JSON.stringify(clean(S));lastSavedAt=Date.now();LS.uksssc_last_saved=lastSavedAt;clearPending();
  syncing=false;setStatus();return true;
 }catch(e){syncing=false;stashPending();setStatus();
  const wait=Math.min(60000,5000*Math.pow(2,retryN++));
  clearTimeout(retryT);retryT=setTimeout(()=>sync(),wait);return false}}
window.__syncNow=function(){if(JSON.stringify(clean(S))!==lastSyncedHash)dirty=true;if(dirty)stashPending();return sync()};
window.addEventListener('online',()=>{setStatus();sync()});
window.addEventListener('offline',setStatus);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(dirty)sync(true)}else pullThrottled()});
window.addEventListener('pagehide',()=>{if(dirty)sync(true)});
setInterval(()=>{if(dirty)sync()},30000);

/* --- pull: merge, never overwrite local newer/offline work --- */
let lastPull=0;
async function pull(){
 if(!LS.uksssc_token)return;
 lastPull=Date.now();
 try{const d=await window.__api('me');
  S.user=d.user;
  /* recover unsynced stash from crash/logout for same account */
  try{const p=JSON.parse(LS.uksssc_pending||'null');
   if(p&&p.email===d.user.email&&p.state){applyState(p.state);dirty=true}}catch(e){}
  if(d.state)applyState(d.state,d.stateVersion);
  save();setStatus();
  if(dirty)sync();
  if(d.activeAttempt&&d.activeAttempt.state&&d.activeAttempt.state.qs&&view!=='test'){
   const local=(()=>{try{return JSON.parse(LS.uksssc_active||'null')}catch(e){return null}})();
   const srvTs=d.activeAttempt.state._ts||0,locTs=(local&&local._ts)||0;
   if(srvTs>=locTs){const _dl=new Date(d.activeAttempt.deadline).getTime();
    if(_dl>Date.now()&&_dl-Date.now()<=240*60000){test=d.activeAttempt.state;test.attemptId=d.activeAttempt.id;test.deadline=_dl;
     localStorage.uksssc_active=JSON.stringify(test);
     if(view==='dashboard'){view='test';toast(hi()?'परीक्षा पुनः प्रारंभ — सर्वर समय जारी है':'Exam resumed — server timer running')}
     else toast(hi()?'पिछला टेस्ट जारी रखने हेतु उपलब्ध है — डैशबोर्ड से जारी रखें':'Previous test available to resume from Dashboard')}}}
  render();
 }catch(e){if(/Login/.test(e.message)){LS.removeItem('uksssc_token');S.user=null;save();render();setStatus()}}}
window.__pullState=pull;
function pullThrottled(){if(Date.now()-lastPull>60000)pull()}
window.addEventListener('focus',pullThrottled);
setTimeout(pull,900);

/* login/register merge hook (authpages) */
window.__mergeRemote=function(state,version){
 if(state)applyState(state,version);
 try{const p=JSON.parse(LS.uksssc_pending||'null');
  if(p&&S.user&&p.email===S.user.email&&p.state)applyState(p.state)}catch(e){}
 dirty=true;stashPending();sync();setStatus()};

/* logout: flush first, stash if offline so nothing is lost */
const prevLogout=window.accLogout;
window.accLogout=async function(){
 if(LS.uksssc_token){dirty=true;const ok=await Promise.race([sync(),new Promise(r=>setTimeout(()=>r(false),3500))]);
  if(!ok)stashPending()}
 applyingRemote=true;
 try{if(prevLogout)await prevLogout()}finally{applyingRemote=false}
 dirty=false;knownVer=0;LS.removeItem('uksssc_state_ver');lastSyncedHash='';setStatus();return;
 LS.removeItem('uksssc_token');S.user=null;save();render()};

/* active test timestamp so server never rolls back answers */
const prevSaveActive=saveActive;
saveActive=function(){if(test)test._ts=Date.now();prevSaveActive()};

/* --- export / import backup --- */
window.__exportProgress=function(){
 const data={app:'uksssc-practice-portal',format:2,exportedAt:new Date().toISOString(),
  user:S.user?{name:S.user.name,email:S.user.email}:null,state:clean(S)};
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,1)],{type:'application/json'}));
 a.download='uksssc-progress-'+new Date().toISOString().slice(0,10)+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 toast(hi()?'✓ प्रगति बैकअप डाउनलोड हो गया':'✓ Progress backup downloaded')};
window.__importProgress=function(file){
 const rd=new FileReader();
 rd.onload=()=>{try{const d=JSON.parse(rd.result);
   const st=d.state||d;
   if(!st||typeof st!=='object'||(!st.attempts&&!st.covered&&!st.bookmarks))throw new Error('bad file');
   const before=(S.attempts||[]).length;
   applyState(st);dirty=true;stashPending();sync();render();
   toast((hi()?'✓ बैकअप जुड़ गया — कुल प्रयास ':'✓ Backup merged — total attempts ')+(S.attempts||[]).length+' ('+(hi()?'पहले ':'was ')+before+')');
  }catch(e){toast(hi()?'⚠️ यह सही बैकअप फ़ाइल नहीं है':'⚠️ Not a valid backup file')}};
 rd.readAsText(file)};
window.__storageModal=function(){
 const n=(S.attempts||[]).length,b=(S.bookmarks||[]).length,c=(S.covered||[]).length;
 appModal('💾',hi()?'स्टोरेज व बैकअप':'Storage & Backup','',
 `<div style="text-align:left;line-height:1.85;font-size:14.5px">
  ${S.user?('👤 <b>'+esc(S.user.name)+'</b> ('+esc(S.user.email)+')<br>'):(hi()?'अतिथि मोड — प्रगति इस डिवाइस पर है। लॉगिन करने पर सर्वर पर सिंक होगी।<br>':'Guest mode — progress is on this device. Login to sync it to the server.<br>')}
  ${hi()?'प्रयास':'Attempts'}: <b>${n}</b> • ${hi()?'बुकमार्क':'Bookmarks'}: <b>${b}</b> • ${hi()?'पूर्ण अध्याय':'Covered chapters'}: <b>${c}</b><br>
  ${hi()?'अंतिम सर्वर सिंक':'Last server sync'}: <b>${lastSavedAt?new Date(lastSavedAt).toLocaleString(hi()?'hi-IN':'en-IN'):'—'}</b>
  ${dirty?'<br><span style="color:#b45309">⏳ '+(hi()?'कुछ बदलाव सिंक बाकी हैं':'Some changes waiting to sync')+'</span>':''}
  <br><span class="sub">${hi()?'हर बदलाव पहले डिवाइस पर, फिर सर्वर पर सुरक्षित होता है। दो डिवाइस से बदलाव जुड़ जाते हैं — नया डेटा पुराने से कभी नहीं मिटता।':'Every change saves on-device first, then syncs to the server. Changes from two devices merge — newer data is never erased by older.'}</span></div>
  <button class="btn btn-blue" onclick="__exportProgress()">⬇ ${hi()?'बैकअप डाउनलोड करें':'Download backup'}</button>
  <label class="btn btn-ghost" style="cursor:pointer">⬆ ${hi()?'बैकअप जोड़ें':'Import backup'}<input type="file" accept="application/json,.json" style="display:none" onchange="if(this.files[0])__importProgress(this.files[0]);closeModal()"></label>
  ${LS.uksssc_token?`<button class="btn btn-ghost" onclick="__syncNow();closeModal()">↻ ${hi()?'अभी सिंक करें':'Sync now'}</button>`:''}
  <button class="btn btn-ghost" onclick="closeModal()">${hi()?'बंद करें':'Close'}</button>`)};
setStatus();window.__storageReady=true;
})();
