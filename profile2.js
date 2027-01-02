/* Profile: best of Option 5 (candidate rail, weekly activity, mastery rings,
   recent activity, bookmarks) + Option 6 (level hero, study-goal ring,
   streak calendar, achievements). Real data only — no fake rank/leaderboard. */
(function(){
const hi=()=>S.lang==='hi';
const css=`
.pfx{--pf-card:#fff;--pf-line:#e6ebf5;--pf-ink:#12233f;--pf-mut:#64748b;--pf-soft:#f4f7fd;--pf-navy:#0b2a5b;--pf-blue:#2563eb;--pf-vio:#7c3aed;--pf-org:#f97316;color:var(--pf-ink)}
html[data-theme=dark] .pfx{--pf-card:#242424;--pf-line:#3d3d3d;--pf-ink:#f0f0f0;--pf-mut:#a8a8a8;--pf-soft:#2e2e2e}
.pfx *{box-sizing:border-box}
.pfx-card{background:var(--pf-card);border:1px solid var(--pf-line);border-radius:18px;padding:20px;box-shadow:0 6px 24px rgba(11,42,91,.05)}
.pfx-card h3{margin:0;font-size:17px;font-weight:800;letter-spacing:-.01em}
.pfx-sub{color:var(--pf-mut);font-size:12.5px;line-height:1.5}
.pfx-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:12px;padding:11px 18px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;border:1px solid transparent;transition:transform .15s,box-shadow .15s;text-decoration:none}
.pfx-btn:hover{transform:translateY(-1px)}
.pfx-btn-pri{background:linear-gradient(120deg,#1d4ed8,#7c3aed);color:#fff;box-shadow:0 8px 20px rgba(80,70,229,.28)}
.pfx-btn-navy{background:var(--pf-navy);color:#fff}
.pfx-btn-ghost{background:var(--pf-card);border-color:var(--pf-line);color:var(--pf-ink)}
.pfx-btn-soft{background:#eef2ff;color:#4338ca;width:100%}
html[data-theme=dark] .pfx-btn-soft{background:#333;color:#c7d2fe}
.pfx-pill{display:inline-flex;align-items:center;gap:7px;background:var(--pf-card);border:1px solid var(--pf-line);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:800;box-shadow:0 4px 14px rgba(11,42,91,.06)}
.pfx-pill small{color:var(--pf-mut);font-weight:600;font-size:11px;display:block;line-height:1}
.pfx-layout{display:grid;grid-template-columns:318px minmax(0,1fr);gap:18px;align-items:start;margin-top:16px}
.pfx-rail{display:grid;gap:16px}
.pfx-main{display:grid;gap:16px;min-width:0}
.pfx-cover{height:118px;border-radius:18px 18px 0 0;background:linear-gradient(130deg,#1e3a8a,#6d28d9 60%,#9333ea);position:relative;overflow:hidden}
.pfx-cover:after{content:"";position:absolute;inset:auto -30px -70px auto;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.14)}
.pfx-idcard{padding:0;overflow:hidden}
.pfx-idbody{padding:0 20px 20px;text-align:center;margin-top:-52px;position:relative}
.pfx-ava{width:104px;height:104px;margin:0 auto;border-radius:50%;padding:4px;background:conic-gradient(from 210deg,#2563eb,#9333ea,#f97316,#2563eb);position:relative}
.pfx-ava img,.pfx-ava .pfx-initial{width:100%;height:100%;border-radius:50%;object-fit:cover;display:flex;align-items:center;justify-content:center;background:linear-gradient(140deg,#1e3a8a,#6d28d9);color:#fff;font-size:42px;font-weight:900;border:3px solid var(--pf-card)}
.pfx-lvlbadge{position:absolute;right:-8px;bottom:-4px;background:linear-gradient(140deg,#6d28d9,#9333ea);color:#fff;border:2px solid var(--pf-card);border-radius:10px;padding:2px 8px;font-size:11px;font-weight:900;line-height:1.25}
.pfx-name{font-size:23px;font-weight:900;margin:12px 0 6px;letter-spacing:-.02em}
.pfx-targetpill{display:inline-flex;gap:6px;align-items:center;background:#eef2ff;color:#4338ca;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:800}
html[data-theme=dark] .pfx-targetpill{background:#333;color:#c7d2fe}
.pfx-bio{color:var(--pf-mut);font-size:13px;line-height:1.6;margin:12px 2px 0}
.pfx-tri{display:grid;grid-template-columns:1fr 1fr 1fr;border:1px solid var(--pf-line);border-radius:14px;margin-top:16px;overflow:hidden}
.pfx-tri div{padding:12px 4px}
.pfx-tri div+div{border-left:1px solid var(--pf-line)}
.pfx-tri b{font-size:19px;display:block}
.pfx-tri span{font-size:10.5px;color:var(--pf-mut);font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.pfx-rows{margin-top:14px;text-align:left;display:grid;gap:2px}
.pfx-row{display:flex;align-items:center;gap:12px;padding:9px 2px;border-bottom:1px solid var(--pf-line);font-size:13px}
.pfx-row:last-child{border-bottom:0}
.pfx-row .ic{width:34px;height:34px;flex:none;border-radius:50%;background:var(--pf-soft);display:grid;place-items:center}
.pfx-row .ic img{width:17px;height:17px}
.pfx-row small{display:block;color:var(--pf-mut);font-size:11px}
.pfx-row b{font-weight:700;word-break:break-word}
.pfx-row .end{margin-left:auto;color:var(--pf-mut);font-size:12px;text-align:right;flex:none}
.pfx-examcard{background:linear-gradient(130deg,#1e3a8a,#6d28d9);color:#fff;border:0}
.pfx-examcard .pfx-sub{color:#c7d2fe}
.pfx-examcard h3,.pfx-examcard b{color:#fff!important}
.pfx-bar{height:9px;border-radius:99px;background:var(--pf-soft);overflow:hidden}
.pfx-bar i{display:block;height:100%;border-radius:99px;transition:width .6s}
.pfx-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.pfx-stat{display:flex;gap:14px;align-items:center;padding:18px}
.pfx-stat .ic{width:50px;height:50px;flex:none;border-radius:14px;display:grid;place-items:center}
.pfx-stat .ic img{width:25px;height:25px}
.pfx-stat small{color:var(--pf-mut);font-weight:700;font-size:12px;display:block}
.pfx-stat b{font-size:23px;white-space:nowrap;letter-spacing:-.02em;line-height:1.15}
.pfx-stat .delta{font-size:12px;font-weight:700;color:#16a34a}
.pfx-grid2{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px}
.pfx-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.pfx-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}
.pfx-link{color:var(--pf-blue);font-size:12.5px;font-weight:800;cursor:pointer;background:none;border:0;font:inherit;padding:0}
.pfx-week{display:flex;align-items:flex-end;gap:10px;height:170px;margin-top:18px;padding:0 2px}
.pfx-day{flex:1;display:flex;flex-direction:column;align-items:center;gap:7px;height:100%;justify-content:flex-end}
.pfx-day .col{width:100%;max-width:44px;border-radius:8px 8px 3px 3px;background:linear-gradient(180deg,#7c3aed,#4f46e5);min-height:4px;position:relative}
.pfx-day.today .col{background:linear-gradient(180deg,#fb923c,#f97316)}
.pfx-day .v{font-size:11px;font-weight:800;color:var(--pf-mut)}
.pfx-day .d{font-size:11.5px;color:var(--pf-mut);font-weight:700}
.pfx-rings{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:8px;margin-top:16px;text-align:center}
.pfx-ring{position:relative;width:84px;height:84px;margin:0 auto}
.pfx-ring svg{transform:rotate(-90deg)}
.pfx-ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:19px}
.pfx-insight{margin-top:16px;background:#fffbeb;border:1px solid #fde68a;color:#92400e;border-radius:12px;padding:11px 14px;font-size:12.5px;line-height:1.55}
html[data-theme=dark] .pfx-insight{background:#33302a;border-color:#57503a;color:#fcd34d}
.pfx-goalring{position:relative;width:158px;height:158px;margin:14px auto 6px}
.pfx-goalring svg{transform:rotate(-90deg)}
.pfx-goalring .c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.pfx-goalring .c b{font-size:34px;letter-spacing:-.03em}
.pfx-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px;text-align:center}
.pfx-cal span{font-size:10.5px;color:var(--pf-mut);font-weight:800;padding:2px 0}
.pfx-cal i{font-style:normal;font-size:11.5px;font-weight:700;border-radius:8px;padding:6px 0;background:var(--pf-soft);color:var(--pf-mut)}
.pfx-cal i.on{background:linear-gradient(140deg,#fb923c,#ea580c);color:#fff}
.pfx-cal i.today{outline:2px solid var(--pf-org);outline-offset:1px;color:var(--pf-ink)}
.pfx-cal i.blank{background:transparent}
.pfx-ach{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}
.pfx-ach div{border:1px solid var(--pf-line);border-radius:14px;padding:14px 8px;text-align:center;background:var(--pf-soft)}
.pfx-ach div.unlocked{background:linear-gradient(160deg,#fffbeb,#fef3c7);border-color:#fde68a}
html[data-theme=dark] .pfx-ach div.unlocked{background:#33302a;border-color:#57503a}
.pfx-ach .e{font-size:27px;line-height:1.2}
.pfx-ach div.locked .e{filter:grayscale(1);opacity:.45}
.pfx-ach b{display:block;font-size:12px;margin-top:5px}
.pfx-ach small{color:var(--pf-mut);font-size:10.5px;line-height:1.4;display:block;margin-top:2px}
.pfx-mrow{display:flex;align-items:center;gap:12px;margin-top:15px}
.pfx-mrow .ic{width:38px;height:38px;flex:none;border-radius:11px;display:grid;place-items:center}
.pfx-mrow .ic img{width:20px;height:20px}
.pfx-mrow .grow{flex:1;min-width:0}
.pfx-mrow b{font-size:13.5px}
.pfx-mrow .pfx-bar{margin-top:6px}
.pfx-act{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--pf-line);align-items:flex-start}
.pfx-act:last-child{border-bottom:0}
.pfx-act .ic{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:#eef2ff}
html[data-theme=dark] .pfx-act .ic{background:#333}
.pfx-act .ic img{width:18px;height:18px}
.pfx-tag{margin-left:auto;flex:none;font-size:11px;font-weight:800;border-radius:8px;padding:4px 9px;background:#dcfce7;color:#15803d}
.pfx-tag.mid{background:#fef3c7;color:#b45309}.pfx-tag.low{background:#fee2e2;color:#b91c1c}
.pfx-xpbar{height:16px;border-radius:99px;background:var(--pf-soft);position:relative;margin-top:14px}
.pfx-xpbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#6d28d9,#2563eb,#38bdf8)}
.pfx-xpbar .knob{position:absolute;top:50%;width:24px;height:24px;border-radius:50%;background:#fff;border:5px solid #2563eb;transform:translate(-50%,-50%);box-shadow:0 3px 10px rgba(37,99,235,.4)}
.pfx-table{width:100%;border-collapse:collapse;font-size:12.5px;min-width:400px}
.pfx-table th{text-align:left;background:var(--pf-soft);padding:10px}
.pfx-table td{padding:10px;border-bottom:1px solid var(--pf-line)}
.pfx-empty{text-align:center;padding:26px 10px;color:var(--pf-mut);font-size:13px;line-height:1.6}
.pfx-editwrap .card{border-radius:18px;border:1px solid var(--pf-line);box-shadow:0 6px 24px rgba(11,42,91,.05)}
.pfx-editwrap .btn{border-radius:12px!important;font-weight:700}
@media(max-width:1180px){.pfx-layout{grid-template-columns:1fr}.pfx-rail{grid-template-columns:repeat(auto-fit,minmax(290px,1fr))}.pfx-grid3{grid-template-columns:1fr}.pfx-stats{grid-template-columns:repeat(2,1fr)}}
@media(max-width:760px){.pfx-grid2{grid-template-columns:1fr}.pfx-rings{grid-template-columns:repeat(2,1fr);gap:16px}.pfx-ach{grid-template-columns:repeat(2,1fr)}.pfx-card{padding:16px}}
@media(max-width:460px){.pfx-stats{grid-template-columns:1fr}.pfx-tri b{font-size:16px}}
`;
const styleEl=document.createElement('style');styleEl.textContent=css;document.head.appendChild(styleEl);

const TITLES=['Rising Constable','Constable Cadet','Head Constable Track','Senior Cadet','Inspector Track','Circle Inspector Track','DSP Track','SP Track'];
const titleFor=l=>TITLES[Math.min(TITLES.length-1,l-1)];
const COLS=['#2563eb','#7c3aed','#f97316','#16a34a','#0f766e','#db2777','#b45309','#0891b2'];
const fmtH=m=>{m=Math.round(m||0);return Math.floor(m/60)+'h '+(m%60?String(m%60).padStart(2,'0')+'m':'00m')};
profileHTML=function(){
 const H=hi(),p=S.profile||{},st=stats(),sk=streak();
 const total=allChapters().length,covPct=total?Math.round(S.covered.length/total*100):0;
 const name=S.user?S.user.name:(p.displayName||(H?'अतिथि':'Guest'));
 const email=S.user?S.user.email:(H?'लॉगिन करें — डेटा सर्वर पर सुरक्षित':'Login — data saved on server');
 const daysTo=Math.max(0,Math.ceil((new Date('2027-04-04T00:00:00+05:30')-Date.now())/86400000));
 const xp=st.solved*2+S.attempts.length*50,level=Math.floor(xp/300)+1,xpIn=xp%300,xpPct=Math.round(xpIn/3);
 const minsTotal=Object.values(S.mins||{}).reduce((a,b)=>a+(+b||0),0);
 const best=S.attempts.length?Math.max(...S.attempts.map(a=>Math.round(a.score/a.total*100))):0;
 const avg=S.attempts.length?Math.round(S.attempts.reduce((a,x)=>a+x.score/x.total*100,0)/S.attempts.length):0;
 const norm=x=>({'Hindi':'General Hindi','Uttarakhand Gk':'Uttarakhand GK','GK':'GK/GS'}[x]||x);
 const merged={};Object.entries(st.bySubj).forEach(([k,v])=>{const n=norm(k);merged[n]=merged[n]||{c:0,n:0};merged[n].c+=v.c;merged[n].n+=v.n});
 const rows=Object.entries(merged).map(([s,v])=>[s,v.n?Math.round(v.c/v.n*100):0,v]).sort((a,b)=>b[2].n-a[2].n);
 const rings=[...rows].slice(0,4);
 const strong=[...rows].sort((a,b)=>b[1]-a[1])[0],weak=[...rows].sort((a,b)=>a[1]-b[1])[0];
 const chap={};S.attempts.forEach(a=>Object.entries(a.byChap||{}).forEach(([c,v])=>{chap[c]=chap[c]||{c:0,n:0};chap[c].c+=v.c;chap[c].n+=v.n}));
 const weakChap=Object.entries(chap).map(([c,v])=>[c,Math.round(v.c/v.n*100)]).sort((a,b)=>a[1]-b[1]).slice(0,4);
 const last=S.attempts.slice(-12);
 const pts=last.map((a,i)=>{const x=40+i*(520/Math.max(1,last.length-1||1)),y=190-(a.score/a.total*100)*1.6;return x+','+y}).join(' ');
 const bank=DATA.questions.length,bm=S.bookmarks.length;
 const seen=S.seenQ||{},seenIds=Object.keys(seen).map(Number).filter(i=>DATA.questions[i]);
 const attemptedQ=seenIds.length,correctQ=seenIds.filter(i=>seen[i]===1).length;
 const subjCov={};DATA.questions.forEach((q,i)=>{const s2=norm(q.s);subjCov[s2]=subjCov[s2]||{t:0,a:0};subjCov[s2].t++;if(seen[i]!==undefined)subjCov[s2].a++});
 /* weekly activity Mon..Sun (real S.mins) */
 const now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));
 const week=[0,1,2,3,4,5,6].map(i=>{const d=new Date(mon);d.setDate(mon.getDate()+i);return{d,mins:+S.mins[todayKey(d)]||0}});
 const weekTotal=week.reduce((a,w)=>a+w.mins,0),goalHrs=+p.goalHrs||6,goalMins=goalHrs*60;
 const maxWeek=Math.max(goalMins,...week.map(w=>w.mins),1);
 const bestDay=week.reduce((a,w)=>w.mins>a.mins?w:a,week[0]);
 const todayMins=+S.mins[todayKey()]||0,goalPct=Math.min(100,Math.round(todayMins/goalMins*100));
 const activeDays=Object.keys(S.days||{}).length;
 const last7=[0,1,2,3,4,5,6].filter(i=>{const d=new Date();d.setDate(d.getDate()-i);return S.days[todayKey(d)]}).length;
 /* streak calendar: current month */
 const y=now.getFullYear(),mo=now.getMonth(),first=new Date(y,mo,1),dim=new Date(y,mo+1,0).getDate();
 const calCells=[];
 for(let i=0;i<(first.getDay()+6)%7;i++)calCells.push('<i class="blank"></i>');
 for(let d=1;d<=dim;d++){const k=todayKey(new Date(y,mo,d));calCells.push(`<i class="${S.days[k]?'on':''} ${d===now.getDate()?'today':''}">${S.days[k]?'✓':d}</i>`)}
 const monthName=now.toLocaleDateString(H?'hi-IN':'en-IN',{month:'long',year:'numeric'});
 /* profile strength: real filled fields */
 const strengthFields=[p.photo,p.bio,p.phone,p.city,p.district,p.education,p.target,p.goalHrs,S.user];
 const strength=Math.round(strengthFields.filter(Boolean).length/strengthFields.length*100);
 const strengthNext=!p.photo?(H?'फ़ोटो जोड़ें':'Add a photo'):!p.bio?(H?'बायो जोड़ें':'Add a bio'):!S.user?(H?'लॉगिन करके सिंक करें':'Login to sync everywhere'):!p.phone?(H?'फ़ोन जोड़ें (वैकल्पिक)':'Add phone (optional)'):(H?'प्रोफ़ाइल पूर्ण है':'Profile complete');
 /* achievements: real thresholds only */
 const ach=[
  ['🌱',H?'पहला कदम':'First Steps',H?'पहला टेस्ट पूरा करें':'Complete your first test',S.attempts.length>=1],
  ['🔥',H?'आग लगी है':'On Fire!',H?'7-दिन निरंतरता':'7-day streak',(S.bestStreak||sk)>=7],
  ['🎯',H?'क्विज़ मास्टर':'Quiz Master',H?'किसी टेस्ट में 80%+':'Score 80%+ in a test',best>=80],
  ['📚',H?'पुस्तक-प्रेमी':'Bookworm',H?'10 प्रश्न बुकमार्क करें':'Bookmark 10 questions',bm>=10],
  ['💯',H?'शतक':'Century',H?'100 प्रश्न हल करें':'Solve 100 questions',st.solved>=100],
  ['🗺️',H?'आधा पाठ्यक्रम':'Half Syllabus',H?'50% अध्याय पूर्ण':'Cover 50% chapters',covPct>=50],
  ['📅',H?'परफेक्ट सप्ताह':'Perfect Week',H?'7 दिन लगातार अभ्यास':'Practice 7 days in a row',last7>=7],
  ['🏆',H?'सटीक निशाना':'Sharpshooter',H?'70%+ शुद्धता (50+ प्रश्न)':'70%+ accuracy (50+ Qs)',st.acc>=70&&st.solved>=50]];
 const achDone=ach.filter(a=>a[3]).length;
 const ringSvg=(pct,col,size,sw)=>{const r=(size-sw)/2,c=2*Math.PI*r;return `<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--pf-soft)" stroke-width="${sw}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(100,pct)/100)}"/></svg>`};
 const statCard=(ic,bg,label,val,sub)=>`<div class="pfx-card pfx-stat"><div class="ic" style="background:${bg}"><img src="icons/${ic}.svg" alt=""></div><div><small>${label}</small><b>${val}</b><div class="delta">${sub}</div></div></div>`;
 const bmItems=S.bookmarks.map(gi=>DATA.questions[gi]).filter(Boolean).slice(0,4);
 const editing=window.profileEditing&&profileEditing();
 return `<div class="pfx">
 <div class="pfx-sub">Home / ${H?'मेरी प्रोफ़ाइल':'My Profile'}</div>
 <div class="pfx-head" style="margin-top:4px">
  <div><h1 style="margin:0;font-size:30px;letter-spacing:-.02em">${H?'अभ्यर्थी अवलोकन':'Candidate Overview'}</h1>
  <div class="pfx-sub" style="margin-top:4px">${H?'वापस स्वागत है':'Welcome back'}, ${esc(name.split(' ')[0])}. ${H?'आपकी प्रगति एक नज़र में।':'Here is your progress at a glance.'}</div></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
   <span class="pfx-pill">🔥 ${sk}<span><small>${H?'दिन निरंतरता':'day streak'}</small></span></span>
   <span class="pfx-pill">⚡ ${xp.toLocaleString('en-IN')}<span><small>XP</small></span></span>
   ${S.user?'':`<button class="pfx-btn pfx-btn-ghost" onclick="authOpen('login')">${H?'लॉगिन':'Login'}</button><button class="pfx-btn pfx-btn-pri" onclick="authOpen('register')">${H?'नया खाता':'Create account'}</button>`}
   <button class="pfx-btn pfx-btn-navy" onclick="go('practice')">${H?'अभ्यास जारी रखें':'Continue Practice'} →</button>
  </div></div>
 ${editing&&window.profileEditCard?`<div class="pfx-editwrap">${profileEditCard()}</div>`:''}
 <div class="pfx-layout">
  <div class="pfx-rail">
   <div class="pfx-card pfx-idcard">
    <div class="pfx-cover"></div>
    <div class="pfx-idbody">
     <div class="pfx-ava">${p.photo?`<img src="${p.photo}" alt="">`:`<span class="pfx-initial">${esc((name||'G')[0].toUpperCase())}</span>`}<span class="pfx-lvlbadge">${level}<br><small style="font-size:8px;letter-spacing:.08em">LEVEL</small></span></div>
     <div class="pfx-name">${esc(name)} ${S.user?'<span style="color:#2563eb" title="Verified account">✔</span>':''}</div>
     <span class="pfx-targetpill">🎯 ${esc(p.target||(H?'UKSSSC पुलिस कांस्टेबल 2027':'UKSSSC Police Constable 2027'))}</span>
     <p class="pfx-bio">${p.bio?esc(p.bio):(H?'फ़ोटो, बायो व विवरण जोड़कर प्रोफ़ाइल पूर्ण करें — फ़ोन नंबर वैकल्पिक है।':'Add your photo, bio and details to complete your profile — phone number is optional.')}</p>
     <div class="pfx-tri">
      <div><b>${level}</b><span>${H?'स्तर':'Level'}</span></div>
      <div><b>${xp.toLocaleString('en-IN')}</b><span>XP ${H?'अंक':'Points'}</span></div>
      <div><b>${best}%</b><span>${H?'सर्वश्रेष्ठ स्कोर':'Best Score'}</span></div>
     </div>
     <div class="pfx-rows">
      <div class="pfx-row"><span class="ic"><img src="icons/bell.svg" alt=""></span><div><small>${H?'फ़ोन':'Phone'}</small><b>${p.phone?esc(p.phone):(H?'नहीं जोड़ा (वैकल्पिक)':'Not added (optional)')}</b></div></div>
      <div class="pfx-row"><span class="ic"><img src="icons/mountain.svg" alt=""></span><div><small>${H?'शहर':'City'}</small><b>${esc(p.city||'Uttarakhand')}${p.district?', '+esc(p.district):''}</b></div><span class="end">India</span></div>
      <div class="pfx-row"><span class="ic"><img src="icons/notes.svg" alt=""></span><div><small>Email</small><b>${esc(email)}</b></div></div>
      <div class="pfx-row"><span class="ic"><img src="icons/calendar.svg" alt=""></span><div><small>${H?'लक्ष्य परीक्षा':'Target Exam'}</small><b>4 Apr 2027 (${H?'संभावित':'tentative'})</b></div><span class="end">${daysTo} ${H?'दिन शेष':'days left'}</span></div>
     </div>
     <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px">
      <button class="pfx-btn pfx-btn-pri" onclick="profileEditToggle(true)">✎ ${H?'प्रोफ़ाइल संपादित करें':'Edit Profile'}</button>
      <button class="pfx-btn pfx-btn-ghost" onclick="window.print()">⬇ ${H?'रिपोर्ट':'Report'}</button>
     </div>
    </div>
   </div>
   <div class="pfx-card">
    <div class="pfx-head"><h3>${H?'शिक्षा':'Education'}</h3><button class="pfx-link" onclick="profileEditToggle(true)">${H?'संपादित करें':'Edit'}</button></div>
    ${p.education?`<div class="pfx-act"><span class="ic"><img src="icons/book.svg" alt=""></span><div><b style="font-size:14px">${esc(p.education)}</b><div class="pfx-sub">${H?'आपके द्वारा जोड़ा गया':'Added by you'}</div></div><span class="pfx-tag">${H?'सुरक्षित':'Saved'}</span></div>`
    :`<div class="pfx-empty">${H?'शिक्षा विवरण अभी नहीं जोड़ा गया।':'No education details added yet.'}<br><button class="pfx-link" onclick="profileEditToggle(true)">${H?'अभी जोड़ें →':'Add now →'}</button></div>`}
   </div>
   <div class="pfx-card pfx-examcard">
    <div class="pfx-head"><h3>${H?'लक्ष्य परीक्षा':'Target Exam'}</h3><button class="pfx-link" style="color:#c7d2fe" onclick="profileEditToggle(true)">${H?'संपादित करें':'Edit'}</button></div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:12px">
     <div><b style="font-size:17px">${esc(p.target||'UKSSSC Police Constable 2027')}</b><div class="pfx-sub">100 Qs • Hindi 20 + GK/GS 40 + UK GK 40</div></div>
     <div style="text-align:center;background:rgba(255,255,255,.16);border-radius:12px;padding:8px 14px"><b style="font-size:22px">${daysTo}</b><div class="pfx-sub">${H?'दिन शेष':'Days Left'}</div></div>
    </div>
    <div class="pfx-bar" style="background:rgba(255,255,255,.25);margin-top:14px"><i style="width:${covPct}%;background:#fff"></i></div>
    <div class="pfx-sub" style="margin-top:7px">${covPct}% ${H?'पाठ्यक्रम पूर्ण':'Syllabus Covered'} • ${S.covered.length}/${total} ${H?'अध्याय':'chapters'}</div>
   </div>
   <div class="pfx-card" style="display:flex;gap:16px;align-items:center">
    <div class="pfx-ring" style="width:74px;height:74px;flex:none">${ringSvg(strength,'#7c3aed',74,8)}<b style="font-size:16px">${strength}%</b></div>
    <div><h3>${H?'प्रोफ़ाइल मजबूती':'Profile Strength'}</h3><div class="pfx-sub" style="margin-top:4px">${strength}% ${H?'पूर्ण':'Complete'}<br>${strengthNext} ${H?'करके 100% करें':'to reach 100%'}</div></div>
   </div>
  </div>
  <div class="pfx-main">
   <div class="pfx-card">
    <div class="pfx-head">
     <div><span class="pfx-targetpill">⭐ LEVEL ${level}</span>
      <div style="font-size:20px;font-weight:900;margin-top:9px">${H?'वर्तमान उपाधि':'Current Title'}: ${titleFor(level)}</div>
      <div class="pfx-sub">${H?'अगला':'Next'}: ${titleFor(level+1)} • Level ${level+1} ${H?'पर':'at'} ${(level)*300} XP</div></div>
     <div style="text-align:right"><b style="font-size:17px">${xpIn} / 300 XP</b><div class="pfx-sub">${300-xpIn} XP ${H?'अगले स्तर तक':'to Level '+(level+1)}</div>
      <div style="color:#7c3aed;font-weight:800;font-size:13px;margin-top:4px">${xpPct}% ${H?'अगले स्तर तक':'to next level'}</div></div>
    </div>
    <div class="pfx-xpbar"><i style="width:${xpPct}%"></i><span class="knob" style="left:${Math.max(2,Math.min(98,xpPct))}%"></span></div>
    <div class="pfx-head pfx-sub" style="margin-top:8px"><span>Level ${level}</span><span>XP = ${H?'हल प्रश्न×2 + टेस्ट×50':'questions answered×2 + tests×50'}</span><span>Level ${level+1}</span></div>
   </div>
   <div class="pfx-stats">
    ${statCard('streak','#fff1e6',H?'अध्ययन निरंतरता':'Study Streak',sk+' '+(H?'दिन':'Days'),(H?'सर्वश्रेष्ठ':'Personal best')+': '+(S.bestStreak||sk)+' '+(H?'दिन':'days'))}
    ${statCard('timer','#eef2ff',H?'कुल अध्ययन समय':'Total Study Time',fmtH(minsTotal),(H?'इस सप्ताह':'This week')+' '+fmtH(weekTotal))}
    ${statCard('notes','#ecfdf5',H?'पूर्ण टेस्ट':'Tests Completed',S.attempts.length,(H?'औसत स्कोर':'Avg. score')+' '+avg+'%')}
    ${statCard('target','#fdf2f8',H?'कुल शुद्धता':'Overall Accuracy',st.acc+'%',st.correct+' / '+st.solved+' '+(H?'सही':'correct'))}
   </div>
   <div class="pfx-grid2">
    <div class="pfx-card">
     <div class="pfx-head"><div><h3>${H?'साप्ताहिक गतिविधि':'Weekly Activity'}</h3><div class="pfx-sub">${H?'प्रति दिन अध्ययन • लक्ष्य':'Study per day • Goal'}: ${goalHrs}h/${H?'दिन':'day'}</div></div>
      <span class="pfx-pill" style="padding:6px 12px">↑ ${fmtH(weekTotal)} ${H?'कुल':'total'}</span></div>
     <div class="pfx-week">${week.map(w=>`<div class="pfx-day ${todayKey(w.d)===todayKey()?'today':''}"><span class="v">${w.mins?fmtH(w.mins):''}</span><div class="col" style="height:${Math.max(3,Math.round(w.mins/maxWeek*118))}px"></div><span class="d">${w.d.toLocaleDateString(H?'hi-IN':'en-IN',{weekday:'short'})}</span></div>`).join('')}</div>
     <div class="pfx-insight">⚡ ${H?'सर्वश्रेष्ठ दिन':'Best Day'}: <b>${bestDay.d.toLocaleDateString(H?'hi-IN':'en-IN',{weekday:'long'})}</b> • ${fmtH(bestDay.mins)}${weekTotal?'':' — '+(H?'इस सप्ताह अभी कोई अध्ययन दर्ज नहीं, एक टेस्ट से शुरू करें।':'no study logged this week yet, start with one test.')}</div>
    </div>
    <div class="pfx-card">
     <div class="pfx-head"><div><h3>${H?'विषयवार महारत':'Mastery by Subject'}</h3><div class="pfx-sub">${H?'टेस्ट व अभ्यास पर आधारित':'Based on tests & practice'}</div></div>
      <button class="pfx-link" onclick="go('practice')">${H?'सभी देखें':'View all'} →</button></div>
     ${rings.length?`<div class="pfx-rings">${rings.map(([s,pct,v],i)=>`<div><div class="pfx-ring">${ringSvg(pct,COLS[i%COLS.length],84,10)}<b>${pct}%</b></div>
      <b style="font-size:13px;display:block;margin-top:9px">${sname(s)}</b>
      <span class="pfx-sub">${pct>=75?(H?'उन्नत':'Advanced'):pct>=60?(H?'अच्छा':'Good'):pct>=40?(H?'सुधर रहा है':'Improving'):(H?'प्रगति पर':'In Progress')}<br>${v.n} Qs</span></div>`).join('')}</div>
      ${strong&&weak&&strong[0]!==weak[0]?`<div class="pfx-insight">💡 <b>${sname(strong[0])}</b> ${H?'आपका सबसे मज़बूत विषय है।':'is your strongest subject.'} ${H?'कुल महारत बढ़ाने हेतु':'Focus on'} <b>${sname(weak[0])}</b> ${H?'पर ध्यान दें।':'to improve overall mastery.'}</div>`:''}`
     :`<div class="pfx-empty">${t('nodata')}</div>`}
    </div>
   </div>
   <div class="pfx-grid3">
    <div class="pfx-card">
     <div class="pfx-head"><div><h3>${H?'अध्ययन लक्ष्य':'Study Goal'}</h3><div class="pfx-sub">${H?'आज':'Today'} • ${goalHrs}h ${H?'लक्ष्य':'goal'}</div></div>
      <button class="pfx-link" onclick="profileEditToggle(true)">${H?'लक्ष्य बदलें':'Change'} ›</button></div>
     <div class="pfx-goalring">${ringSvg(goalPct,'#7c3aed',158,14)}<div class="c"><span style="font-size:20px">🔥</span><b>${goalPct}%</b><span class="pfx-sub">${fmtH(todayMins)}<br>${H?'of':'of'} ${goalHrs}h ${H?'लक्ष्य':'goal'}</span></div></div>
     <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center">
      <div style="background:var(--pf-soft);border-radius:12px;padding:10px"><small class="pfx-sub">✓ ${H?'पूर्ण':'Completed'}</small><b style="display:block">${fmtH(todayMins)}</b></div>
      <div style="background:var(--pf-soft);border-radius:12px;padding:10px"><small class="pfx-sub">◷ ${H?'शेष':'Remaining'}</small><b style="display:block">${fmtH(Math.max(0,goalMins-todayMins))}</b></div>
     </div>
     <button class="pfx-btn pfx-btn-soft" style="margin-top:14px" onclick="go('practice')">+ ${H?'अध्ययन शुरू करें':'Start Studying'}</button>
    </div>
    <div class="pfx-card">
     <div class="pfx-head"><div><h3>${H?'निरंतरता':'Streak'}</h3><div style="font-size:21px;font-weight:900;margin-top:3px">${sk}-${H?'दिन निरंतरता':'Day Streak'} 🔥</div></div>
      <span class="pfx-pill" style="background:linear-gradient(140deg,#fb923c,#ea580c);color:#fff;border:0">${sk} ${H?'दिन':'days'}</span></div>
     <div class="pfx-sub" style="text-align:center;margin-top:8px;font-weight:800;color:var(--pf-ink)">${monthName}</div>
     <div class="pfx-cal">${(H?['सो','मं','बु','गु','शु','श','र']:['M','T','W','T','F','S','S']).map(d=>`<span>${d}</span>`).join('')}${calCells.join('')}</div>
     <div class="pfx-head pfx-sub" style="margin-top:12px"><span>🔥 ${H?'अभ्यास किया':'Studied'}</span><span>🏆 ${H?'सर्वश्रेष्ठ':'Best streak'}: ${S.bestStreak||sk} ${H?'दिन':'days'}</span></div>
    </div>
    <div class="pfx-card">
     <div class="pfx-head"><div><h3>${H?'उपलब्धियाँ':'Achievements'}</h3><div class="pfx-sub">${achDone} / ${ach.length} ${H?'अनलॉक':'unlocked'}</div></div>
      <b style="color:#7c3aed">${Math.round(achDone/ach.length*100)}%</b></div>
     <div class="pfx-bar" style="margin-top:10px"><i style="width:${Math.round(achDone/ach.length*100)}%;background:linear-gradient(90deg,#7c3aed,#2563eb)"></i></div>
     <div class="pfx-ach" style="grid-template-columns:repeat(2,1fr)">${ach.slice(0,4).map(a=>`<div class="${a[3]?'unlocked':'locked'}"><span class="e">${a[0]}</span><b>${a[1]}</b><small>${a[2]}</small></div>`).join('')}</div>
     <div class="pfx-ach" style="grid-template-columns:repeat(2,1fr)">${ach.slice(4).map(a=>`<div class="${a[3]?'unlocked':'locked'}"><span class="e">${a[0]}</span><b>${a[1]}</b><small>${a[2]}</small></div>`).join('')}</div>
    </div>
   </div>
   <div class="pfx-grid2">
    <div class="pfx-card">
     <div class="pfx-head"><div><h3>${H?'विषय महारत':'Subject Mastery'}</h3><div class="pfx-sub">${H?'विषयों में आपकी प्रगति':'Your progress across subjects'}</div></div>
      <button class="pfx-link" onclick="go('practice')">${H?'सभी देखें':'See all'} ›</button></div>
     ${rows.length?rows.map(([s,pct,v],i)=>`<div class="pfx-mrow"><span class="ic" style="background:${COLS[i%COLS.length]}1f"><img src="icons/${subjIcon(s)}.svg" alt=""></span>
      <div class="grow"><b>${sname(s)}</b><div class="pfx-sub">${v.n} ${H?'प्रश्न':'questions'} • ${v.c} ${H?'सही':'correct'}</div>
      <div class="pfx-bar"><i style="width:${pct}%;background:${COLS[i%COLS.length]}"></i></div></div>
      <b style="min-width:44px;text-align:right">${pct}%</b></div>`).join('')
     :`<div class="pfx-empty">${t('nodata')}</div>`}
    </div>
    <div style="display:grid;gap:16px">
     <div class="pfx-card">
      <div class="pfx-head"><div><h3>${H?'हाल की गतिविधि':'Recent Activity'}</h3><div class="pfx-sub">${H?'आपके नवीनतम टेस्ट':'Your latest tests'}</div></div>
       <button class="pfx-link" onclick="go('mock')">${H?'सभी देखें':'View all'} →</button></div>
      ${S.attempts.length?[...S.attempts].reverse().slice(0,4).map(a=>{const pc=Math.round(a.score/a.total*100);return `<div class="pfx-act"><span class="ic"><img src="icons/check.svg" alt=""></span>
       <div style="min-width:0"><b style="font-size:13.5px">${esc(a.title)}</b><div class="pfx-sub">${H?'स्कोर':'Score'}: ${a.score}/${a.total} • ${a.date}</div></div>
       <span class="pfx-tag ${pc>=65?'':pc>=40?'mid':'low'}">${pc}%</span></div>`}).join('')
      :`<div class="pfx-empty">${t('nodata')}</div>`}
     </div>
     <div class="pfx-card">
      <div class="pfx-head"><div><h3>${H?'बुकमार्क':'Bookmarks'}</h3><div class="pfx-sub">${H?'त्वरित दोहराव हेतु सुरक्षित':'Saved for quick revision'} • ${bm}</div></div>
       <button class="pfx-link" onclick="go('bookmarks')">${H?'प्रबंधित करें':'Manage'} →</button></div>
      ${bmItems.length?bmItems.map(q=>`<div class="pfx-act"><span class="ic"><img src="icons/bookmark.svg" alt=""></span>
       <div style="min-width:0"><b style="font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:340px">${esc(q.q||q.question||'')}</b><div class="pfx-sub">${sname(norm(q.s))}${q.c?' • '+esc(q.c):''}</div></div></div>`).join('')
      :`<div class="pfx-empty">${H?'अभी कोई बुकमार्क नहीं — अभ्यास में प्रश्न सुरक्षित करें।':'No bookmarks yet — save questions while practicing.'}</div>`}
     </div>
    </div>
   </div>
   <div class="pfx-grid2">
    <div class="pfx-card"><h3>${H?'स्कोर प्रवृत्ति':'Score Trend'}</h3><div class="pfx-sub">${H?'पिछले':'Last'} ${last.length} ${H?'टेस्ट':'tests'} • <span style="color:#2563eb">●</span> ${H?'आपका स्कोर':'Your Score'} <span style="color:#f97316">- -</span> ${H?'लक्ष्य':'Target'} 70%</div>
     ${last.length?`<svg viewBox="0 0 600 230" style="width:100%;height:auto;margin-top:8px"><line x1="40" y1="78" x2="580" y2="78" stroke="#f97316" stroke-dasharray="6 5"/><polygon points="40,200 ${pts} 560,200" fill="#2563eb18"/><polyline points="${pts}" fill="none" stroke="#2563eb" stroke-width="3"/>${last.map((a,i)=>`<text x="${40+i*(520/Math.max(1,last.length-1||1))}" y="222" font-size="11" fill="#64748b" text-anchor="middle">T-${S.attempts.length-last.length+i+1}</text>`).join('')}</svg>`
     :`<div class="pfx-empty">${t('nodata')}</div>`}</div>
    <div class="pfx-card"><h3>${t('weak')}</h3><div class="pfx-sub">${H?'तेज़ सुधार हेतु यहाँ ध्यान दें':'Focus here to improve faster'}</div>
     ${weakChap.length?weakChap.map(([c,pct])=>`<div class="pfx-act"><span class="ic" style="background:#fee2e2"><img src="icons/target.svg" alt=""></span>
      <div style="flex:1;min-width:0"><b style="font-size:13.5px">${esc(c)}</b><div class="pfx-sub">${pct}% ${H?'शुद्धता':'accuracy'}</div></div>
      <span class="pfx-tag ${pct<50?'low':'mid'}">${pct<50?(H?'कम':'Low'):(H?'मध्यम':'Medium')}</span>
      <button class="pfx-btn pfx-btn-ghost" style="padding:8px 13px" onclick="practiceChapter('${encodeURIComponent(c)}')">${H?'अभ्यास':'Practice'}</button></div>`).join('')
     :`<div class="pfx-empty">${t('nodata')}</div>`}</div>
   </div>
   <div class="pfx-grid2">
    <div class="pfx-card" style="overflow-x:auto"><h3>${t('history')}</h3>
     ${S.attempts.length?`<table class="pfx-table" style="margin-top:12px"><tr><th>${H?'टेस्ट':'Test Name'}</th><th>${H?'दिनांक':'Date'}</th><th>${H?'स्कोर':'Score'}</th><th>${H?'स्थिति':'Status'}</th></tr>
      ${S.attempts.map((a,i)=>[a,i]).reverse().map(([a,i])=>`<tr><td><b>${esc(a.title)}</b><div class="pfx-sub">✓ ${a.correct} • ✗ ${a.wrong} • — ${a.skipped??(a.total-a.correct-a.wrong)}${a.durationSec?' • '+Math.round(a.durationSec/60)+' min':''}</div></td><td>${a.date}${a.ts?'<div class="pfx-sub">'+new Date(a.ts).toLocaleTimeString(H?'hi-IN':'en-IN',{hour:'numeric',minute:'2-digit'})+'</div>':''}</td><td>${a.score}/${a.total} (${Math.round(a.score/a.total*100)}%)</td><td><button class="pfx-btn pfx-btn-ghost" style="padding:7px 12px" onclick="viewAttempt(${i})">${H?'परिणाम देखें':'View Result'} →</button></td></tr>`).join('')}</table>
     <div class="pfx-sub" style="margin-top:8px">${H?'सभी प्रयास सर्वर पर सुरक्षित हैं — किसी भी ब्राउज़र से लॉगिन करने पर यही इतिहास मिलेगा।':'All attempts are stored on the server — login from any browser to see the same history.'}</div>`
     :`<div class="pfx-empty">${t('nodata')}</div>`}</div>
    <div class="pfx-card"><h3>${H?'प्रश्न बैंक कवरेज':'Question Bank Coverage'}</h3><div class="pfx-sub">${H?'अद्वितीय प्रश्न — दोहराव एक ही बार':'Unique questions — repeats counted once'}</div>
     <div style="display:flex;align-items:center;gap:14px;margin:14px 0 8px;flex-wrap:wrap"><span style="font-size:38px;font-weight:900;color:#2563eb;white-space:nowrap">${bank?Math.round(attemptedQ/bank*100):0}%</span>
     <span class="pfx-sub"><b>${attemptedQ}</b> / ${bank} ${H?'अद्वितीय प्रश्न प्रयास किए':'unique questions attempted'} • ${correctQ} ${H?'सही':'correct'} • ${bm} ${H?'बुकमार्क':'bookmarked'}</span></div>
     <div style="display:flex;height:15px;border-radius:8px;overflow:hidden;background:var(--pf-soft)"><div style="background:#16a34a;width:${bank?correctQ/bank*100:0}%"></div><div style="background:#2563eb;width:${bank?(attemptedQ-correctQ)/bank*100:0}%"></div></div>
     <div style="margin-top:8px">${Object.entries(subjCov).sort((a,b)=>b[1].t-a[1].t).map(([s,v],i)=>`<div class="pfx-mrow"><span class="ic" style="background:${COLS[i%COLS.length]}1f"><img src="icons/${subjIcon(s)}.svg" alt=""></span>
      <div class="grow"><b style="font-size:13px">${sname(s)}</b><div class="pfx-bar"><i style="width:${v.t?Math.round(v.a/v.t*100):0}%;background:${COLS[i%COLS.length]}"></i></div></div>
      <span class="pfx-sub" style="min-width:76px;text-align:right">${v.a}/${v.t} • ${v.t?Math.round(v.a/v.t*100):0}%</span></div>`).join('')}</div>
    </div>
   </div>
  </div>
 </div></div>`;
};
})();
