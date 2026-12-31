/* Focus Mode redesign 2026-12-31.
   Root cause of the squeezed profile screenshot: focus capped .main at
   980px while the profile grid is a 318px rail + a 4-up stat row, so stat
   labels wrapped letter-by-letter and values clipped; the top bar also
   stayed visible with only orphan theme/focus/language toggles.
   Fix: focus is a proper full-width shell — sidebar/topbar/bottomnav all
   hidden, content centered at the normal readable width (1360px), one
   sticky focus bar carrying page name + theme + language + Exit, and the
   profile/dashboard/mock grids reflow instead of squeezing. */
(function(){
'use strict';
var css=document.createElement('style');css.id='focus-mode-css';
css.textContent=[
/* ---- focus shell: full width, centered, no orphan chrome ---- */
'body.focus .top,body.focus .side,body.focus .bottomnav,body.focus .scrim{display:none!important}',
'body.focus .layout{display:block!important;margin-left:0!important;width:100%!important;max-width:none!important}',
'body.focus .main{max-width:1360px!important;width:100%!important;margin:0 auto!important;padding:20px 28px 56px!important;box-sizing:border-box!important}',
'body.focus #savestatus{display:none!important}',
/* ---- focus bar ---- */
'.focusbar{display:none}',
'body.focus .focusbar{display:flex!important;align-items:center;gap:14px;flex-wrap:wrap;position:sticky;top:14px;z-index:80;margin:0 0 20px;padding:12px 16px;border-radius:18px;background:linear-gradient(120deg,#08224e,#0d3a7d 58%,#7a3c14)!important;color:#fff3df!important;border:1px solid #0a2a5e;box-shadow:0 14px 34px -16px rgba(8,34,78,.55);animation:none!important}',
'.focusbar .fb-title{display:flex;align-items:center;gap:10px;font-weight:900;font-size:15px;color:#fff7e8;white-space:nowrap}',
'.focusbar .fb-dot{width:10px;height:10px;border-radius:50%;background:#f08a4b;box-shadow:0 0 0 5px rgba(240,138,75,.22);flex:none}',
'.focusbar .fb-page{font-size:13px;font-weight:700;color:#f0ddba;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.focusbar .fb-hint{font-size:12.5px;color:#e2c491;white-space:nowrap}',
'.focusbar .fb-actions{margin-left:auto;display:flex;align-items:center;gap:8px;flex:none}',
'.focusbar .fb-btn{border:1px solid rgba(240,221,186,.45);background:rgba(255,250,240,.1);color:#fff3df;font:inherit;font-size:13px;font-weight:800;border-radius:999px;padding:8px 14px;cursor:pointer;min-height:38px}',
'.focusbar .fb-btn:hover{background:rgba(255,250,240,.2)}',
'.focusbar .fb-exit{background:linear-gradient(135deg,#e86a24,#c24e12)!important;border-color:transparent;color:#fff7e8;padding:8px 20px}',
/* ---- profile: reflow, never squeeze/clip (all modes) ---- */
'.pfx-layout{grid-template-columns:318px minmax(0,1fr)!important}',
'.pfx-main,.pfx-rail{min-width:0!important}',
'.pfx-stats{grid-template-columns:repeat(auto-fit,minmax(205px,1fr))!important}',
'.pfx-stat{min-width:0!important}',
'.pfx-stat>div{min-width:0}',
'.pfx-stat small{white-space:normal!important;overflow-wrap:normal!important;word-break:normal!important;line-height:1.35}',
'.pfx-stat b{white-space:normal!important;overflow-wrap:normal!important}',
'.pfx-grid2{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)!important}',
'.pfx-grid3{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))!important}',
'@media(max-width:1180px){.pfx-layout{grid-template-columns:280px minmax(0,1fr)!important}.pfx-grid2{grid-template-columns:minmax(0,1fr)!important}}',
'@media(max-width:900px){.pfx-layout{grid-template-columns:minmax(0,1fr)!important}.pfx-rail{order:0}}',
'@media(max-width:560px){.pfx-stats{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))!important}.pfx-stat{padding:14px!important;gap:10px!important}.pfx-stat .ic{width:42px!important;height:42px!important}.pfx-stat b{font-size:19px!important}}',
/* ---- dashboard / mock / test grids inside focus ---- */
'body.focus .dashgrid,body.focus .dashgrid2{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr)!important}',
'body.focus .grid1,body.focus .grid2,body.focus .grid3{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))!important}',
'body.focus .testwrap{grid-template-columns:minmax(0,1fr) 340px!important}',
'body.focus .mockcards{grid-template-columns:repeat(auto-fit,minmax(270px,1fr))!important}',
'@media(max-width:1024px){body.focus .dashgrid,body.focus .dashgrid2{grid-template-columns:minmax(0,1fr)!important}body.focus .testwrap{grid-template-columns:minmax(0,1fr)!important}}',
/* ---- sidebar logo header: premium lockup, aligned at all widths ---- */
'.sidelogo{display:flex!important;align-items:center!important;gap:13px!important;box-sizing:border-box!important}',
'.sidelogo img{width:48px!important;height:48px!important;flex:0 0 48px!important;border-radius:13px!important;object-fit:cover!important;border:1px solid var(--tan)!important;box-shadow:0 6px 16px -8px rgba(122,90,32,.55)!important;background:var(--ivory)!important}',
'.sidelogo>div{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:1px}',
'.sidelogo b{font-size:23px!important;font-weight:900!important;letter-spacing:.6px!important;line-height:1.05!important;color:var(--navy)!important;display:block;white-space:nowrap}',
'.sidelogo span{font-size:10.5px!important;font-weight:800!important;letter-spacing:2.7px!important;line-height:1.3!important;color:var(--rust2)!important;display:block;white-space:nowrap}',
'.sidelogo small{font-size:11px!important;font-weight:600!important;letter-spacing:.2px!important;line-height:1.35!important;color:var(--warm-mut)!important;display:block;white-space:nowrap;margin-top:1px}',
'html[data-theme=dark] .sidelogo b{color:#f7ecd8!important}',
'html[data-theme=dark] .sidelogo span{color:#f08a4b!important}',
'html[data-theme=dark] .sidelogo small{color:#c4ab84!important}',
'@media(max-width:820px){.sidelogo img{width:42px!important;height:42px!important;flex-basis:42px!important;border-radius:11px!important}.sidelogo b{font-size:20px!important}.sidelogo span{font-size:9.5px!important;letter-spacing:2.3px!important}.sidelogo small{font-size:10.5px!important}}',
/* ---- mobile focus ---- */
'@media(max-width:820px){body.focus .main{padding:14px 14px 40px!important}.focusbar{top:10px;border-radius:16px;padding:10px 12px;gap:8px}.focusbar .fb-hint{display:none}.focusbar .fb-page{max-width:34vw}.focusbar .fb-btn{padding:8px 12px;min-height:42px}}'
].join('\n');
document.body.appendChild(css);

var PAGES={dashboard:['Dashboard','डैशबोर्ड'],mock:['Mock Tests','मॉक टेस्ट'],practice:['Practice','अभ्यास'],pyq:['Previous Papers','पिछले प्रश्नपत्र'],guidelines:['Guidelines','दिशानिर्देश'],notes:['Study Material','अध्ययन सामग्री'],flash:['Study Flash','फ्लैश नोट्स'],current:['Current Affairs','समसामयिकी'],covered:['Syllabus Tracker','पाठ्यक्रम ट्रैकर'],profile:['My Profile','मेरी प्रोफ़ाइल'],bookmarks:['Bookmarks','बुकमार्क'],test:['Test','टेस्ट'],result:['Result','परिणाम'],admin:['Admin CRM','एडमिन CRM']};
function hi(){return typeof S!=='undefined'&&S.lang==='hi'}
function barHTML(){
  var p=PAGES[(typeof view!=='undefined'?view:'dashboard')]||PAGES.dashboard;
  var dark=document.documentElement.dataset.theme==='dark';
  return '<span class="fb-title"><span class="fb-dot"></span>'+(hi()?'एकाग्रता मोड':'Focus Mode')+'</span>'
    +'<span class="fb-page">'+(hi()?p[1]:p[0])+'</span>'
    +'<span class="fb-hint">'+(hi()?'विकर्षण छिपाए गए हैं • Esc से बाहर निकलें':'Distractions hidden • Esc to exit')+'</span>'
    +'<span class="fb-actions">'
    +'<button type="button" class="fb-btn" onclick="toggleTheme();setTimeout(window.__focusSync,60)" aria-label="'+(hi()?'थीम बदलें':'Toggle theme')+'">'+(dark?'☀':'☾')+'</button>'
    +'<button type="button" class="fb-btn" onclick="toggleLang()" aria-label="Language">'+(hi()?'EN':'हिंदी')+'</button>'
    +'<button type="button" class="fb-btn fb-exit" onclick="toggleFocus()">'+(hi()?'बाहर निकलें':'Exit')+'</button>'
    +'</span>';
}
function sync(){
  document.body.classList.toggle('focus',!!(typeof S!=='undefined'&&S.focus));
  var b=document.getElementById('focusbtn');
  if(b){b.classList.toggle('on',!!S.focus);b.setAttribute('aria-checked',!!S.focus);b.title=hi()?'एकाग्रता मोड':'Focus mode'}
  var row=document.getElementById('side-focus-row');
  if(row)row.classList.toggle('on',!!S.focus);
  var bars=document.querySelectorAll('.focusbar');
  if(!S.focus){bars.forEach(function(e){e.remove()});return}
  var main=document.getElementById('main');if(!main)return;
  var bar=bars[0];
  if(!bar){bar=document.createElement('div');bar.className='focusbar';main.prepend(bar)}
  for(var i=1;i<bars.length;i++)bars[i].remove();
  if(bar.parentNode!==main)main.prepend(bar);
  var html=barHTML();
  if(bar.innerHTML!==html)bar.innerHTML=html;
}
window.__focusSync=sync;
window.applyFocus=sync;
var fsOwned=false;
function fsEnter(){
  if(document.fullscreenElement)return;
  if(navigator.userActivation&&!navigator.userActivation.isActive)return; /* programmatic restore: layout only, no denied-toast */
  var el=document.documentElement;
  if(!el.requestFullscreen){if(typeof toast==='function')toast(hi()?'इस ब्राउज़र में पूर्ण स्क्रीन उपलब्ध नहीं — एकाग्रता लेआउट चालू है':'Fullscreen not available in this browser — focus layout is on');return}
  el.requestFullscreen().then(function(){fsOwned=true}).catch(function(){
    fsOwned=false;
    if(typeof toast==='function')toast(hi()?'ब्राउज़र ने पूर्ण स्क्रीन रोकी — एकाग्रता लेआउट फिर भी चालू है':'Browser blocked fullscreen — focus layout is still on');
  });
}
function fsExit(){
  if(fsOwned&&document.fullscreenElement){fsOwned=false;document.exitFullscreen().catch(function(){})}
  else fsOwned=false;
}
/* Esc / browser UI exiting fullscreen also exits focus (state stays in sync) */
document.addEventListener('fullscreenchange',function(){
  if(!document.fullscreenElement&&fsOwned){
    fsOwned=false;
    if(typeof S!=='undefined'&&S.focus){S.focus=false;save();sync();
      if(typeof toast==='function')toast(hi()?'एकाग्रता मोड बंद':'Focus mode off');}
  }
});
window.toggleFocus=function(){
  S.focus=!S.focus;save();
  var y=window.scrollY;sync();window.scrollTo(0,y);
  if(S.focus)fsEnter();else fsExit();
  if(typeof toast==='function')toast(S.focus?(hi()?'एकाग्रता मोड चालू — Esc से बाहर निकलें':'Focus mode on — press Esc to exit'):(hi()?'एकाग्रता मोड बंद':'Focus mode off'));
};
/* keep the bar correct after every render / language / theme change */
if(typeof render==='function'){
  var prevRender=render;
  render=function(){prevRender();sync()};
}
sync();
})();
