/* Final polish 2026-12-31: book reader restore + anti-flicker + refined cream template.
   Loaded last. Root causes fixed:
   1) study-books.js replaced notesHTML and dropped the reader branch -> book click re-rendered shelf.
   2) Every render() replayed pageIn (opacity 0->1, .38s) + rebuilt sidebar/topnav DOM -> flicker. */
(function(){
'use strict';
/* ---------- 1. Cream template + anti-flicker CSS (last in cascade) ---------- */
var css=document.createElement('style');css.id='cream-final';
css.textContent=[
/* palette vars */
':root{color-scheme:light;--cream-bg:#f6ead3;--cream-bg2:#f1dfc0;--ivory:#fffaf0;--ivory2:#fdf3df;--tan:#e7d3ac;--tan2:#dcc08d;--navy:#0a2a5e;--navy2:#0d3a7d;--rust:#d95d1e;--rust2:#c24e12;--warm-ink:#3d2f1d;--warm-mut:#7d6a4f;--g-head:#0a2a5e;--g-body:#453723;--g-sec:#7d6a4f;--g-mut:#99835f;--g-faint:#b39a6e;--ink:#2c2113;--mut:#7d6a4f;--line:#e7d3ac;--card:#fffaf0;--deep:#0a2a5e;--blue:#0d3a7d;--orange:#d95d1e;--grad-dark:linear-gradient(120deg,#08224e,#0d3a7d 58%,#7a3c14);--grad-mid:linear-gradient(135deg,#0d3a7d,#0a2a5e);--grad-card:linear-gradient(180deg,#fffaf0,#fdf3df);--grad-soft:linear-gradient(180deg,#fdf3df,#f7ead2);--shadow:0 1px 2px #7a5a2014,0 10px 26px -14px #7a5a2040}',
'html[data-theme=dark]{color-scheme:dark;--cream-bg:#241a10;--cream-bg2:#1c130b;--ivory:#2e2114;--ivory2:#382818;--tan:#57401f;--tan2:#6d5128;--navy:#d9e6ff;--warm-ink:#f3e7d3;--warm-mut:#c4ab84;--g-head:#f7ecd8;--g-body:#e8d9bf;--g-sec:#c4ab84;--g-mut:#a98f66;--g-faint:#8a7350;--ink:#f3e7d3;--mut:#c4ab84;--line:#57401f;--card:#2e2114;--deep:#f7ecd8;--blue:#9db9e8;--orange:#f08a4b;--grad-dark:linear-gradient(120deg,#0a1f42,#123a75 58%,#6d3410);--grad-mid:linear-gradient(135deg,#123a75,#0a2a5e);--grad-card:linear-gradient(180deg,#332514,#2a1e10);--grad-soft:linear-gradient(180deg,#382818,#2e2114);--shadow:0 1px 2px #0006,0 10px 26px -14px #000a}',
/* page + shell surfaces: cream everywhere, no white */
'body{background:linear-gradient(180deg,var(--cream-bg),var(--cream-bg2))!important;color:var(--g-body)!important}',
'html[data-theme=dark] body{background:linear-gradient(180deg,var(--cream-bg),var(--cream-bg2))!important}',
'.top{background:linear-gradient(180deg,#fff6e3,#f9ecd4)!important;border-bottom:1px solid var(--tan)!important;backdrop-filter:none!important;box-shadow:0 1px 0 var(--tan)!important}',
'.side .sitem span{flex:1 1 auto;min-width:0;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.25}',
'.sidelogo>div{min-width:0;flex:1 1 auto}.sidelogo small,.sidelogo span{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;letter-spacing:.14em}.sidelogo span{white-space:nowrap!important;letter-spacing:.8px!important;font-size:10.5px!important}',
'.toast{cursor:pointer}',
'html[data-theme=dark] .top{background:linear-gradient(180deg,#2e2114,#241a10)!important}',
'.side{background:linear-gradient(180deg,#f9ecd4,#f4e2c2)!important;border-right:1px solid var(--tan)!important}',
'html[data-theme=dark] .side{background:linear-gradient(180deg,#2a1e10,#20160c)!important}',
'.sidelogo,.sideprofile{border-color:var(--tan)!important}',
'.layout,#main{background:transparent!important}',
'.bottomnav{background:#fff6e3!important;border-top:1px solid var(--tan)!important}',
'html[data-theme=dark] .bottomnav{background:#2a1e10!important}',
/* cards + rows ivory */
'.card,.rowcard,.mockcard,.caday,.modal .box,.moredrop,.usermenu,.notifpanel,.pfx-card,.sb-continue,.accsummary,.glancegrid div,.petbox,.repeatitem,.qodoopt,.revq,.revopt,.opt,.tablewrap{background:var(--grad-card)!important;border-color:var(--tan)!important;color:var(--g-body)!important;box-shadow:var(--shadow)}',
'.card:hover,.mockcard:hover{border-color:var(--tan2)!important}',
'h1,h2,h3,h4,.logo b,.greet h1,.card h3,.sb-sec h3,.sb-shelf-head b,.sb-under b{color:var(--g-head)!important}',
'p,li,td,th,label{color:var(--g-body)}b,strong{color:var(--g-head)}',
'.sub,small,.datechip{color:var(--g-sec)}',
/* inputs / chips / buttons */
'.search,.iconbtn,.datechip,.fchip,.revtab,.btn-ghost,.reg,.authback,.authpill button,.sb-filter{background:var(--ivory)!important;border-color:var(--tan)!important;color:var(--g-head)!important}',
'.search input{color:var(--g-body)!important}',
'input,select,textarea{background:var(--ivory)!important;border-color:var(--tan)!important;color:var(--g-body)!important}',
'.btn-blue,.cabtn,.fchip.on,.revtab.on,.sitem.on,.sb-circle.on .ring{background:linear-gradient(135deg,#0d3a7d,#0a2a5e)!important;color:#fff7e8!important;border-color:transparent!important}',
'.btn-orange,.sb-explore,.authmainbtn{background:linear-gradient(135deg,#e86a24,#c24e12)!important;color:#fff7e8!important;border-color:transparent!important}',
'.link,.sb-viewall,.sb-under button{color:var(--rust2)!important}',
'html[data-theme=dark] .link,html[data-theme=dark] .sb-viewall,html[data-theme=dark] .sb-under button{color:#f08a4b!important}',
'.sitem{color:var(--warm-ink)!important}.sitem:hover{background:#f3e3c4!important}',
'html[data-theme=dark] .sitem:hover{background:#382818!important}',
'.sitem.on{color:#fff7e8!important}.sitem.on img{filter:brightness(0) invert(1)}',
'#topnav a,.moremenu>button{color:var(--warm-mut)!important}#topnav a.on,.moremenu>button.on{background:#f3e3c4!important;color:var(--navy)!important}',
'html[data-theme=dark] #topnav a.on,html[data-theme=dark] .moremenu>button.on{background:#382818!important;color:#f7ecd8!important}',
'.moredrop a{color:var(--g-body)!important}.moredrop a:hover,.notif:hover{background:var(--ivory2)!important}',
/* hero / target / flash: navy-to-rust like template */
'.hero,.side .target,.flashcard,.focusbar{background:var(--grad-dark)!important;color:#fff3df!important}',
'.hero h2,.side .target h3,.side .target h3 span,.hero b,.hero strong{color:#fff7e8!important}',
'.hero p{color:#f0ddba!important}.hero .rec,.herofoot{color:#e2c491!important}',
'html[data-theme=dark] .hero,html[data-theme=dark] .side .target,html[data-theme=dark] .flashcard{background:var(--grad-dark)!important;color:#fff3df!important}',
'html[data-theme=dark] .hero h2{color:#fff7e8!important}html[data-theme=dark] .hero p{color:#f0ddba!important}',
'.toast{background:#0a2a5e!important;color:#fff3df!important}',
/* study books */
'.sb-foot{background:var(--ivory)!important;color:var(--warm-mut)!important}',
'.sb-hero{background:linear-gradient(100deg,#08224e,#0d3a7d 52%,#8a4416)!important}',
'.sb-play{background:linear-gradient(135deg,#0d3a7d,#0a2a5e)!important}',
'.sb-circle span{color:var(--warm-ink)!important}',
/* auth */
'#authpage{background:linear-gradient(160deg,#f6ead3,#eed9b4)!important}',
'html[data-theme=dark] #authpage{background:linear-gradient(160deg,#241a10,#1c130b)!important}',
'.authbrand{background:linear-gradient(155deg,#0d3a7d,#0a2a5e 55%,#7a3c14)!important}',
'.authformside{background:transparent!important}',
'.authbox,.authfield input{background:var(--ivory)!important}',
/* reader paper warm */
'.v6paper{background:linear-gradient(180deg,#fffaf0,#fdf3df)!important;border:1px solid var(--tan)!important;color:#453723!important}',
'html[data-theme=dark] .v6paper{background:linear-gradient(180deg,#332514,#2a1e10)!important;color:#e8d9bf!important}',
'.v6title{color:var(--g-head)!important}',
/* inline white surfaces generated in templates -> ivory (light only; dark handled by vars above where possible) */
'html:not([data-theme=dark]) [style*="background:#fff"],html:not([data-theme=dark]) [style*="background: #fff"],html:not([data-theme=dark]) [style*="background:#ffffff"],html:not([data-theme=dark]) [style*="background:#fbfcfe"],html:not([data-theme=dark]) [style*="background:#fafafa"],html:not([data-theme=dark]) [style*="background:#f7f7f7"],html:not([data-theme=dark]) [style*="background:#f5f5f5"],html:not([data-theme=dark]) [style*="background:#eef2f8"],html:not([data-theme=dark]) [style*="background:#f0f0f0"],html:not([data-theme=dark]) [style*="background:#ececec"]{background:var(--ivory)!important}',
'html[data-theme=dark] [style*="background:#fff"],html[data-theme=dark] [style*="background: #fff"],html[data-theme=dark] [style*="background:#ffffff"],html[data-theme=dark] [style*="background:#fbfcfe"],html[data-theme=dark] [style*="background:#fafafa"],html[data-theme=dark] [style*="background:#f7f7f7"]{background:var(--ivory)!important;color:var(--g-body)!important}',
/* progress / bars rust-navy */
'.qprog i,.progressline i,.accbar i,.tbar i,.sb-bar i{background:linear-gradient(90deg,#d95d1e,#0d3a7d)!important}',
'.weekdots i{background:#e7d3ac!important}.weekdots i.on{background:#d95d1e!important}',
'.d-hero,.tgt-banner{background:linear-gradient(115deg,#08224e 0%,#0d3a7d 55%,#8a4416 130%)!important;color:#fff3df!important;border:1px solid #0a2a5e!important}',
'.d-hero h2,.tgt-banner h2,.tgt-banner b{color:#fff7e8!important}.tgt-meta-top,.tgt-meta-row small,.tgt-prog small,.tgt-week{color:#f0ddba!important}',
'.tgt-pill{background:#d95d1e!important;color:#fff7e8!important;border-color:transparent!important}',
'.tgt-btn-white{background:linear-gradient(135deg,#e86a24,#c24e12)!important;color:#fff7e8!important;border-color:transparent!important}',
'.tgt-btn-outline{background:transparent!important;color:#fff7e8!important;border:1.5px solid #f0ddba88!important}',
'.tgt-count div{background:#ffffff14!important;border:1px solid #f0ddba44!important}.tgt-count b{color:#fff7e8!important}.tgt-count small{color:#f0ddba!important}',
'.regb{background:linear-gradient(135deg,#0d3a7d,#0a2a5e)!important;color:#fff7e8!important;border-color:transparent!important}',
'.loginb{background:var(--ivory)!important;color:var(--navy)!important;border:1.5px solid var(--tan)!important}',
'html[data-theme=dark] .loginb{color:#f7ecd8!important}',
'.switch{background:#f3e3c4!important;border:1px solid var(--tan)!important;color:var(--warm-mut)!important}',
'.switch .sw-thumb{background:var(--ivory)!important;box-shadow:0 1px 4px #7a5a2040!important}',
'html[data-theme=dark] .switch{background:#382818!important}',
'.examdrop,.exampill{background:var(--ivory)!important;border-color:var(--tan)!important;color:var(--g-head)!important}',
'.d-stats .card,.statcard{background:var(--grad-card)!important}',
'.sidelogo{padding-top:6px!important}.sidelogo img{background:var(--ivory);border-radius:10px}',
'#main .d-hero.tgt-banner,html[data-theme=dark] #main .d-hero.tgt-banner{background:linear-gradient(115deg,#08224e 0%,#0d3a7d 55%,#8a4416 130%)!important}',
'html[data-theme=dark] .card,html[data-theme=dark] .rowcard,html[data-theme=dark] .mockcard,html[data-theme=dark] .caday,html[data-theme=dark] .modal .box,html[data-theme=dark] .pfx-card,html[data-theme=dark] .sb-continue,html[data-theme=dark] .opt,html[data-theme=dark] .revq,html[data-theme=dark] .revopt{background:var(--grad-card)!important;border-color:var(--tan)!important;color:var(--g-body)!important}',
'html[data-theme=dark] .regb{background:linear-gradient(135deg,#0d3a7d,#0a2a5e)!important;color:#fff7e8!important}',
'html[data-theme=dark] .loginb{background:var(--ivory)!important;color:#f7ecd8!important;border-color:var(--tan)!important}',
'html[data-theme=dark] .btn-blue,html[data-theme=dark] .fchip.on,html[data-theme=dark] .sitem.on{background:linear-gradient(135deg,#0d3a7d,#0a2a5e)!important;color:#fff7e8!important}',
'html[data-theme=dark] .btn-orange{background:linear-gradient(135deg,#e86a24,#c24e12)!important;color:#fff7e8!important}',
'html[data-theme=dark] .search,html[data-theme=dark] .iconbtn,html[data-theme=dark] .datechip,html[data-theme=dark] .fchip,html[data-theme=dark] .btn-ghost,html[data-theme=dark] .reg{background:var(--ivory)!important;border-color:var(--tan)!important;color:var(--g-head)!important}',
/* ---------- anti-flicker ---------- */
'#main.pagein{animation:none!important}',
'#main .card,#main .rowcard,.focusbar,.warnbanner,.notifpanel,.usermenu,.modal.on,.modal.on .box{animation:none!important}',
'.opt.sel .bubble,.pal.cur,.omrb.sel{animation:none!important}',
'img{image-rendering:auto}',
'.sb-cover img.ph,.sb-continue img,.cathumb img.real{background:#e7d3ac}',
'html{scrollbar-gutter:stable}',
'@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}'
].join('\n');
document.body.appendChild(css);

/* ---------- 2. Book reader restore ---------- */
if(typeof notesHTML==='function'&&typeof openNote==='function'){
  var shelfHTML=notesHTML;
  var readerHTML=function(){
    var hi=S.lang==='hi',s=notesOpen.s,c=notesOpen.c;
    var chs=(DATA.subjects&&DATA.subjects[s])||[],idx=chs.indexOf(c);
    var blocks=(typeof notesData!=='undefined'&&notesData&&notesData[s])?notesData[s][c]:null;
    var qn=DATA.questions.filter(function(q){return q.ch.toLowerCase()===c.toLowerCase()}).length;
    var covered=S.covered&&S.covered.includes(s+'|'+c);
    var h='<div class="sub" style="font-size:13px">'+(hi?'अध्ययन सामग्री':'Study Material')+' › '+sname(s)+' › <b>'+esc(c)+'</b></div>'
    +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin:16px 0;align-items:center">'
    +'<button class="btn btn-ghost" onclick="closeNote()">← '+(hi?'सभी पुस्तकें':'All Books')+'</button>'
    +'<button class="btn '+(covered?'btn-ghost':'btn-orange')+'" onclick="toggleCovered(\''+s+'|'+c.replace(/'/g,"\\'")+'\',!'+covered+');render()">'+(covered?'✓ '+(hi?'पूरा किया गया':'Covered'):(hi?'पूरा चिह्नित करें':'Mark Covered'))+'</button>'
    +'<span style="flex:1"></span>'
    +(idx>0?'<button class="btn btn-ghost" onclick="openNote(\''+s+'\',\''+encodeURIComponent(chs[idx-1])+'\')">← '+(hi?'पिछला':'Previous')+'</button>':'')
    +(idx>=0&&idx<chs.length-1?'<button class="btn btn-ghost" onclick="openNote(\''+s+'\',\''+encodeURIComponent(chs[idx+1])+'\')">'+(hi?'अगला':'Next')+' →</button>':'')
    +'<button class="btn btn-orange" onclick="practiceChapter(\''+encodeURIComponent(c)+'\',\''+s+'\')">▶ '+(hi?'अभ्यास':'Practice')+(qn?' ('+qn+'Q)':'')+'</button></div>';
    if(!blocks){
      h+='<div class="card" style="text-align:center;padding:52px"><div style="font-size:34px">📖</div><p class="sub">'+(hi?'नोट्स लोड हो रहे हैं…':'Loading notes…')+'</p></div>';
    }else{
      h+='<article class="v6paper"><div class="v6head"><div class="v6num"><small>CHAPTER</small><b>'+(idx+1)+'</b></div>'
      +'<div><div class="v6title">'+esc(c)+'</div><div class="v6subj">'+sname(s)+' • '+(hi?'उत्तराखण्ड पुलिस कांस्टेबल नोट्स':'UKSSSC Police Constable Notes')+(hi?' • नोट्स अंग्रेज़ी में (हिंदी शीर्षक सहित)':'')+'</div></div></div>'
      +v6blocks(blocks,hi)
      +'<div style="text-align:center;color:var(--g-mut);margin-top:36px">— '+(idx+1)+' —</div></article>';
    }
    h+='<div style="display:flex;gap:10px;justify-content:center;margin:22px 0;flex-wrap:wrap">'
    +'<button class="btn btn-orange" onclick="practiceChapter(\''+encodeURIComponent(c)+'\',\''+s+'\')">▶ '+(hi?'इस अध्याय का अभ्यास':'Practice This Chapter')+(qn?' ('+qn+'Q)':'')+'</button>'
    +'<button class="btn btn-ghost" onclick="closeNote()">'+(hi?'पुस्तक शेल्फ़ पर लौटें':'Back to Book Shelf')+'</button></div>';
    return h;
  };
  notesHTML=function(){
    if(typeof notesOpen!=='undefined'&&notesOpen)return readerHTML();
    return shelfHTML();
  };
}

/* ---------- 3. Render without DOM churn flicker ----------
   If sidebar/topnav/main HTML is unchanged by a render, restore the exact
   same DOM nodes (no image reload, no repaint flash). Same-task restore
   happens before paint. */
if(typeof render==='function'){
  var prevRender=render;
  var snap=function(el){return el?{html:el.innerHTML,nodes:[].slice.call(el.childNodes)}:null};
  var restore=function(el,s){if(el&&s&&el.innerHTML===s.html&&s.nodes.length){el.replaceChildren.apply(el,s.nodes)}};
  render=function(){
    var side=document.getElementById('sidebar'),top=document.getElementById('topnav'),main=document.getElementById('main');
    var a=snap(side),b=snap(top),m=(main&&view!=='test')?snap(main):null;
    prevRender();
    restore(side,a);restore(top,b);if(m)restore(main,m);
    var mm=document.getElementById('main');if(mm)mm.classList.remove('pagein');
  };
}
})();
