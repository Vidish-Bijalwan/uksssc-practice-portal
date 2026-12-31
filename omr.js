/* === OMR Option 1 Classic Exam Hall (desktop) + Option 4 Mobile Bottom Sheet === */
(function(){
const hi=()=>S.lang==='hi';
const css=document.createElement('style');css.textContent=`
/* --- desktop: Classic Exam Hall --- */
#testwrap{grid-template-columns:minmax(0,1fr) 384px;gap:20px}
#testwrap .qcard{border-top:4px solid #0a2a5e;padding:22px 26px}
#testwrap .badge{background:#e8f0fe;color:#0a2a5e;border:1px solid #c7dbfc}
#qhead{color:#0a2a5e;font-size:19px}
#timer{background:#fef2f2;border:1.5px solid #fecaca;color:#dc2626;border-radius:12px;padding:6px 16px;display:inline-block}
#timer.warn{background:#fffbeb;border-color:#fde68a;color:#d97706}
#timer.low{background:#fef2f2;border-color:#fca5a5;color:#dc2626}
#testwrap .qprog{height:7px;background:#e6ecf5}
#testwrap .qprog i{background:#0a4da8}
#testwrap .qtext{font-size:21px;font-weight:700;color:#12233f}
#testwrap .opt{border:1.5px solid #dbe3ef;border-radius:13px;padding:15px 18px;background:#fff;position:relative}
#testwrap .opt::after{content:'';width:19px;height:19px;border:2px solid #c3cede;border-radius:50%;margin-left:auto;flex:none}
#testwrap .opt .bubble{width:38px;height:38px;border-radius:9px;border:0;background:#e8f0fe;color:#0a2a5e;font-size:16px}
#testwrap .opt.sel{border-color:#0a4da8;background:#eaf2ff;box-shadow:inset 0 0 0 1px #0a4da8}
#testwrap .opt.sel .bubble{background:#0a2a5e;color:#fff}
#testwrap .opt.sel::after{border-color:#0a4da8;background:radial-gradient(circle,#0a4da8 0 6px,transparent 7px)}
#testwrap .qfoot2{border-top:1px solid #e6ecf5;padding-top:18px}
#testwrap [data-act="mark"]{border:1.5px solid #c4b5fd;color:#6d28d9;background:#faf5ff}
#testwrap [data-act="next"]{background:#0a2a5e;border-color:#0a2a5e;color:#fff;padding-left:26px;padding-right:26px}
#testwrap .palcard{padding:20px 20px 18px}
#testwrap .palcard h3{color:#0a2a5e;font-size:19px;display:flex;align-items:center;gap:9px}
#testwrap .palcard h3::before{content:'▦';background:#e8f0fe;color:#0a2a5e;border-radius:8px;padding:3px 8px;font-size:15px}
.omrstats{display:grid;grid-template-columns:repeat(4,1fr);gap:0;background:#f2f6fc;border-radius:13px;padding:12px 4px;margin:14px 0 4px;text-align:center}
.omrstats div+div{border-left:1px solid #e0e9f5}
.omrstats small{display:block;font-size:11px;font-weight:700;color:#5b6b82;margin-bottom:6px}
.omrstats b{display:inline-grid;place-items:center;min-width:34px;height:34px;border-radius:50%;font-size:15px;background:#fff}
.omrstats .oa b{border:2px solid #22c55e;color:#15803d}.omrstats .ol b{border:2px solid #fca5a5;color:#dc2626}
.omrstats .om b{border:2px solid #a78bfa;color:#6d28d9}.omrstats .ov b{border:2px solid #c3cede;color:#64748b}
#testwrap .palette{grid-template-columns:repeat(8,1fr);gap:8px;margin-top:14px}
#testwrap .pal{height:38px;border-radius:50%;border:1.5px solid #d5deeb;background:#fff;font-weight:700;color:#42536b}
#testwrap .pal.ans{background:#16a34a;border-color:#16a34a;color:#fff}
#testwrap .pal.visited{background:#fff;border-color:#f59e0b;color:#b45309}
#testwrap .pal.mark{background:#7c3aed;border-color:#7c3aed;color:#fff;border-radius:50% 50% 50% 7px}
#testwrap .pal.ansmark{background:#16a34a;border-color:#7c3aed;color:#fff;border-radius:50% 50% 50% 7px;box-shadow:inset 0 0 0 2.5px #7c3aed}
#testwrap .pal.cur{outline:3px solid #f97316;outline-offset:1.5px;color:#ea580c}
#testwrap .pal.ans.cur,#testwrap .pal.mark.cur,#testwrap .pal.ansmark.cur{color:#fff}
.omrbar{margin-top:16px}
.omrbar .lab{display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#42536b;margin-bottom:7px}
.omrbar .track{display:flex;height:9px;border-radius:99px;overflow:hidden;background:#e6ecf5}
.omrbar .track i{display:block;height:100%}
.omrbar .ba{background:#22c55e}.omrbar .bm{background:#8b5cf6}.omrbar .bl{background:#fca5a5}
#omrsubmit{width:100%;margin-top:16px;background:#f97316;border-color:#f97316;color:#fff;font-size:16px;padding:15px;border-radius:12px}
.omrnote{text-align:center;font-size:12px;color:#7c8aa0;margin-top:9px}
@media(min-width:1101px){#testwrap #submitbtn{display:none}}
/* dark: gray gradient, navy softened */
html[data-theme=dark] #testwrap .qcard{border-top-color:#7db3f0}
html[data-theme=dark] #qhead,html[data-theme=dark] #testwrap .palcard h3{color:#dbeafe}
html[data-theme=dark] #testwrap .qtext{color:#f0f0f0}
html[data-theme=dark] #testwrap .opt{background:#333;border-color:#4a4a4a;color:#ececec}
html[data-theme=dark] #testwrap .opt .bubble{background:#3d4c63;color:#dbeafe}
html[data-theme=dark] #testwrap .opt.sel{background:#2c3a4d;border-color:#7db3f0}
html[data-theme=dark] #testwrap .opt.sel .bubble{background:#7db3f0;color:#12233f}
html[data-theme=dark] #testwrap .badge{background:#2c3a4d;color:#dbeafe;border-color:#3d4c63}
html[data-theme=dark] .omrstats{background:#333}html[data-theme=dark] .omrstats div+div{border-color:#454545}
html[data-theme=dark] .omrstats small{color:#b8b8b8}html[data-theme=dark] .omrstats b{background:#2a2a2a}
html[data-theme=dark] #testwrap .pal{background:#333;border-color:#4f4f4f;color:#d4d4d4}
html[data-theme=dark] #testwrap .pal.visited{background:#333}
html[data-theme=dark] #timer{background:#3a2c2c;border-color:#6b3a3a}
html[data-theme=dark] .omrbar .track{background:#454545}
/* --- mobile: Bottom Sheet (Option 4) --- */
#omrscrim{display:none}
@media(max-width:1100px){
 #testwrap{grid-template-columns:minmax(0,1fr)}
 #testwrap .qcard{padding:16px 16px 12px;border-radius:18px}
 #qhead{display:inline-block;background:#f97316;color:#fff;border-radius:8px;padding:3px 12px;font-size:15px}
 #testwrap .qtext{font-size:18.5px}
 #testwrap .opt{padding:13px 15px;border-radius:14px}
 #testwrap .opt .bubble{width:42px;height:42px;border-radius:50%;background:#fff;border:2px solid #0a2a5e;color:#0a2a5e}
 #testwrap .opt.sel{border-color:#f97316;background:#fff4ea;box-shadow:inset 0 0 0 1px #f97316}
 #testwrap .opt.sel .bubble{background:#f97316;border-color:#f97316;color:#fff}
 #testwrap .opt.sel::after{border-color:#f97316;background:radial-gradient(circle,#f97316 0 6px,transparent 7px)}
 html[data-theme=dark] #testwrap .opt.sel{background:#3d3226}
 html[data-theme=dark] #testwrap .opt .bubble{background:#333;border-color:#7db3f0;color:#dbeafe}
 html[data-theme=dark] #testwrap .opt.sel .bubble{background:#f97316;border-color:#f97316;color:#fff}
 /* palette = bottom sheet */
 #testwrap .palcard{display:flex!important;position:fixed;left:0;right:0;bottom:0;z-index:80;max-height:78vh;
  border-radius:22px 22px 0 0;padding:12px 18px calc(16px + env(safe-area-inset-bottom));
  transform:translateY(106%);transition:transform .28s cubic-bezier(.32,.72,.24,1);
  box-shadow:0 -12px 44px rgba(10,42,94,.28);overflow-y:auto}
 #testwrap .palcard.open{transform:translateY(0)}
 #testwrap .palcard::before{content:'';display:block;width:46px;height:5px;border-radius:99px;background:#cbd5e1;margin:0 auto 12px;flex:none}
 #testwrap .palette{grid-template-columns:repeat(6,1fr);gap:9px;overflow:visible;max-height:none}
 #testwrap .pal{height:46px;font-size:15px}
 #omrscrim{display:block;position:fixed;inset:0;background:rgba(10,25,50,.45);z-index:79;opacity:0;pointer-events:none;transition:opacity .25s}
 #omrscrim.on{opacity:1;pointer-events:auto}
 #omrclose{display:block!important}
 /* sticky action bar: 2-col grid, Submit full width (31 Dec mobile fix) */
 #testwrap .qfoot2{position:sticky;bottom:0;z-index:6;background:var(--card,#fff);
  padding:10px 0 calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line);
  display:grid;grid-template-columns:1fr 1fr;gap:8px}
 #testwrap .qfoot2 .btn{min-height:50px;padding:10px 8px;font-size:14px;border-radius:12px;
  min-width:0;width:100%;white-space:normal;overflow-wrap:break-word;line-height:1.25}
 #testwrap [data-act="prev"]{grid-column:1;order:1}#testwrap [data-act="mark"]{grid-column:2;order:2}
 #testwrap [data-act="clear"]{grid-column:1;order:3;min-height:46px}
 #testwrap [data-act="next"]{grid-column:2;order:4;background:#f97316;border-color:#f97316}
 #testwrap #submitbtn{display:block;grid-column:1/-1;order:5;background:#0a2a5e;border-color:#0a2a5e;color:#fff;margin:0!important}
 #omrsubmit{display:none}
}
#omrclose{display:none;width:100%;margin-top:10px;background:#0a2a5e;color:#fff;border-color:#0a2a5e;padding:13px;border-radius:12px;font-size:15px}
@media(max-width:380px){#testwrap .palette{grid-template-columns:repeat(5,1fr)}}
`;document.head.appendChild(css);

/* inject Option-1 palette furniture (stat strip, attempted bar, orange submit, sheet close) */
function counts(){let a=0,m=0,v=0;test.qs.forEach((_,i)=>{if(test.ans[i]!==undefined)a++;if(test.marked[i])m++;if(test.visited&&test.visited[i])v++});
 return{a,m,left:test.qs.length-a,nv:test.qs.length-v,total:test.qs.length}}
function syncOmr(){if(!test||view!=='test')return;const c=counts(),set=(id,v)=>{const e=document.getElementById(id);if(e&&e.textContent!=v)e.textContent=v};
 set('omr-a',c.a);set('omr-l',c.left);set('omr-m',c.m);set('omr-nv',c.nv);
 set('omr-att',(hi()?'प्रयास किए':'Attempted')+' '+c.a+' / '+c.total);
 set('omr-pct',Math.round(c.a/c.total*100)+'%');
 const w=(id,n)=>{const e=document.getElementById(id);if(e)e.style.width=(n/c.total*100)+'%'};
 w('omr-ba',c.a);w('omr-bm',c.m);w('omr-bl',c.left)}
function enhance(){const pal=document.querySelector('#testwrap .palcard');
 if(!pal||document.getElementById('omrstats'))return;
 const stats=document.createElement('div');stats.className='omrstats';stats.id='omrstats';
 stats.innerHTML=`<div class="oa"><small>${hi()?'उत्तर दिए':'Answered'}</small><b id="omr-a">0</b></div>
 <div class="ol"><small>${hi()?'बिना उत्तर':'Not Answered'}</small><b id="omr-l">0</b></div>
 <div class="om"><small>${hi()?'चिह्नित':'Marked'}</small><b id="omr-m">0</b></div>
 <div class="ov"><small>${hi()?'नहीं देखे':'Not Visited'}</small><b id="omr-nv">0</b></div>`;
 const summary=document.getElementById('palsummary');
 if(summary)summary.after(stats);else pal.prepend(stats);
 const bar=document.createElement('div');bar.className='omrbar';
 bar.innerHTML=`<div class="lab"><span id="omr-att"></span><span id="omr-pct"></span></div>
 <div class="track"><i class="ba" id="omr-ba"></i><i class="bm" id="omr-bm"></i><i class="bl" id="omr-bl"></i></div>`;
 pal.appendChild(bar);
 const sub=document.createElement('button');sub.type='button';sub.id='omrsubmit';sub.className='btn';
 sub.textContent='↑ '+t('submit');sub.onclick=()=>confirmSubmitTest();pal.appendChild(sub);
 const note=document.createElement('div');note.className='omrnote';
 note.textContent=hi()?'जमा करने से पहले छोड़े प्रश्न देख लें।':'Review unanswered questions before submitting.';
 pal.appendChild(note);
 const close=document.createElement('button');close.type='button';close.id='omrclose';close.className='btn';
 close.textContent=hi()?'बंद करें':'Close';close.onclick=()=>toggleSheet(false);pal.appendChild(close);
 if(!document.getElementById('omrscrim')){const sc=document.createElement('div');sc.id='omrscrim';
  sc.onclick=()=>toggleSheet(false);document.body.appendChild(sc)}
 const tog=document.getElementById('palToggle');
 if(tog)tog.onclick=()=>toggleSheet();
 syncOmr()}
function toggleSheet(force){const pal=document.querySelector('#testwrap .palcard'),sc=document.getElementById('omrscrim');
 if(!pal)return;const open=force!==undefined?force:!pal.classList.contains('open');
 pal.classList.toggle('open',open);if(sc)sc.classList.toggle('on',open);
 if(open)syncOmr()}
window.__toggleOmrSheet=toggleSheet;
/* close sheet when jumping to a question on mobile */
const prevGoto=window.gotoQ;
window.gotoQ=function(i){prevGoto(i);if(innerWidth<=1100)toggleSheet(false);syncOmr()};
const prevAnswer=answer;
answer=function(i){prevAnswer(i);syncOmr()};
const prevRefresh=window.refreshTest;
window.refreshTest=function(){prevRefresh();enhance();syncOmr()};
const mo=new MutationObserver(()=>{if(view==='test'&&test){enhance();syncOmr()}
 else{const sc=document.getElementById('omrscrim');if(sc)sc.classList.remove('on')}});
mo.observe(document.body,{childList:true,subtree:true});
enhance();
})();
