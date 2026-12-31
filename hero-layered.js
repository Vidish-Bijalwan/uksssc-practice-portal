/* Hero Option 2 — layered mountain, one-to-one with reference
   (deep navy, snow peaks, big orange sun, pine forest, cream wave,
   serif headline, cream card right) adapted to dashboard real data.
   Unofficial practice portal — no official claim. */
(function(){
'use strict';
var css=document.createElement('style');css.id='hero-layered';
css.textContent=[
'#main .d-hero.tgt-banner,html[data-theme=dark] #main .d-hero.tgt-banner{position:relative;overflow:hidden;border-radius:20px!important;border:1px solid #0a2a5e!important;background:linear-gradient(180deg,#02143a 0%,#06245c 46%,#0a2e6e 78%,#082452 100%)!important;color:#fff3df!important;padding:30px 38px 46px!important;min-height:330px;gap:34px;align-items:center;box-shadow:0 18px 40px -18px #7a5a2066}',
'#main .d-hero .d-mount{position:absolute;inset:0;width:100%;height:100%;opacity:1!important;filter:none!important;pointer-events:none}',
'#main .d-hero .hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,#02143ae8 0%,#02143ab8 34%,#02143a38 58%,transparent 78%);pointer-events:none}',
'#main .tgt-banner-l{position:relative;z-index:2;flex:1 1 auto;min-width:0;max-width:640px}',
'#main .tgt-pill{display:inline-flex;align-items:center;gap:9px;background:transparent!important;border:1px solid #f0ddba99!important;color:#f7ecd8!important;border-radius:999px!important;padding:8px 17px!important;font-size:11px;font-weight:700;letter-spacing:.32em;text-transform:uppercase}',
'#main .tgt-pill i{width:7px;height:7px;border-radius:50%;background:#e86a24;flex:none}',
'#main .tgt-banner h2{font-family:Georgia,"Times New Roman",serif!important;font-weight:500!important;font-size:44px!important;line-height:1.12!important;letter-spacing:.1px;color:#fff7e8!important;margin:20px 0 12px!important;text-shadow:0 2px 18px #02143a99}',
'#main .tgt-banner h2 .yr{color:#e86a24;font-style:italic;position:relative;white-space:nowrap}',
'#main .tgt-banner h2 .yr:after{content:"";position:absolute;left:2px;right:-4px;bottom:2px;height:4px;border-radius:4px;background:#d95d1e;transform:rotate(-1.2deg)}',
'#main .tgt-meta-top{color:#dbe7fb!important;font-size:14.5px;line-height:1.55;max-width:520px}',
'#main .tgt-meta-row{gap:30px;margin:20px 0 18px}',
'#main .tgt-meta-row small{color:#b9cdea!important;letter-spacing:.04em}',
'#main .tgt-meta-row b{color:#fff7e8!important}',
'#main .tgt-prog{max-width:500px}',
'#main .tgt-prog-h{color:#e8eefb!important}#main .tgt-prog-h b{color:#fff7e8!important}',
'#main .tgt-prog-bar{background:#ffffff2e!important;height:7px}',
'#main .tgt-prog-bar i{background:linear-gradient(90deg,#e86a24,#f2a65a)!important}',
'#main .tgt-prog small{color:#c9d8f2!important}',
'#main .hero-disclaimer{margin-top:16px;font-size:12px;line-height:1.55;color:#b9cdea;max-width:520px}',
'#main .hero-disclaimer a{color:#f2a65a;font-weight:700;text-decoration:none}',
'#main .hero-disclaimer a:hover{text-decoration:underline}',
/* cream candidate-style card (right), like reference */
'#main .tgt-banner-r{position:relative;z-index:2;flex:none;width:424px;max-width:100%;text-align:left;background:linear-gradient(180deg,#fff6e3,#f9ecd4)!important;border:1px solid #e7d3ac;border-radius:18px;padding:22px 24px 18px;box-shadow:0 24px 48px -18px #00000080;color:#3d2f1d}',
'html[data-theme=dark] #main .tgt-banner-r{background:linear-gradient(180deg,#fff6e3,#f3e3c4)!important;color:#3d2f1d}',
'#main .hero-card-h{display:flex;align-items:center;gap:12px;margin-bottom:16px}',
'#main .hero-card-ic{width:44px;height:44px;border-radius:50%;background:#0a2a5e;color:#fff7e8;display:grid;place-items:center;font-size:19px;flex:none}',
'#main .hero-card-h b{display:block;color:#0a2a5e!important;font-size:17px;line-height:1.2}',
'#main .hero-card-h small{display:block;color:#7d6a4f!important;font-size:12.5px;margin-top:2px}',
'#main .hero-card-pill{margin-left:auto;background:linear-gradient(135deg,#e86a24,#c24e12);color:#fff7e8;border-radius:999px;padding:6px 13px;font-size:11.5px;font-weight:800;white-space:nowrap}',
'#main .tgt-starts{color:#7d6a4f!important;font-size:11px;font-weight:800;letter-spacing:.24em;margin:0 0 10px;text-align:left}',
'#main .tgt-count{justify-content:flex-start;gap:7px}',
'#main .tgt-count>div{background:#fffaf0!important;border:1px solid #e7d3ac!important;border-radius:12px;width:76px;padding:13px 2px 10px;box-shadow:0 4px 14px -8px #7a5a2055;text-align:center;box-sizing:border-box}',
'#main .tgt-count b{color:#0a2a5e!important;font-size:36px}',
'#main .tgt-count small{color:#99835f!important;letter-spacing:.12em;font-size:9.5px;white-space:nowrap}',
'#main .tgt-count>span{color:#c24e12!important;font-size:28px;padding-top:12px}',
'#main .tgt-banner-btns{justify-content:stretch;margin-top:18px;gap:10px}',
'#main .tgt-banner-btns button{flex:1;border-radius:999px!important;padding:14px 18px!important;font-size:14.5px}',
'#main .tgt-btn-white{background:linear-gradient(135deg,#e86a24,#c24e12)!important;color:#fff7e8!important;border:0!important;box-shadow:0 10px 22px -10px #c24e12aa}',
'#main .tgt-btn-outline{background:#0a2a5e!important;color:#fff7e8!important;border:1.5px solid #0a2a5e!important}',
'#main .tgt-week{color:#7d6a4f!important;text-align:center;margin-top:14px;font-size:12.5px}',
'#main .tgt-week b{color:#0a2a5e!important}',
'#main .hero-wave{fill:#f6ead3}',
'html[data-theme=dark] #main .hero-wave{fill:#241a10}',
'html[lang=hi] #main .tgt-pill,html[lang=hi] #main .tgt-starts,html[lang=hi] #main .tgt-count small{letter-spacing:0!important;text-transform:none}',
'@media(max-width:1180px){#main .tgt-banner-r{width:384px}#main .tgt-banner h2{font-size:40px!important}}',
'@media(max-width:1100px){#main .d-hero.tgt-banner{flex-direction:column;align-items:stretch;padding:30px 26px 54px!important}#main .tgt-banner-l{max-width:none}#main .tgt-banner-r{align-self:stretch;width:auto}#main .tgt-count{justify-content:center}#main .tgt-starts{text-align:center}}',
'@media(max-width:640px){#main .d-hero.tgt-banner{padding:24px 18px 48px!important;min-height:0;border-radius:16px!important}#main .tgt-banner h2{font-size:31px!important}#main .tgt-pill{letter-spacing:.18em;font-size:10px;padding:7px 13px!important}#main .tgt-meta-row{gap:16px}#main .tgt-count>div{flex:1;width:auto;padding:11px 1px 9px}#main .tgt-count{gap:4px}#main .tgt-count>span{font-size:20px;padding-top:10px}#main .tgt-count b{font-size:28px}#main .tgt-banner-r{padding:18px 16px 14px}#main .hero-card-pill{display:none}#main .d-hero .hero-shade{background:linear-gradient(180deg,#02143ad9,#02143a66 62%,#02143a26)}}'
].join('\n');
document.body.appendChild(css);

/* Site-wide unofficial disclaimer footer (static node, survives re-renders) */
function addDisclaimer(){
  if(document.getElementById('unofficial-disclaimer'))return;
  var layout=document.querySelector('.layout');if(!layout)return;
  var hi=false;try{hi=(window.S&&S.lang==='hi')}catch(e){}
  var d=document.createElement('div');d.id='unofficial-disclaimer';
  d.style.cssText='max-width:1320px;margin:6px auto 26px;padding:14px 22px;font-size:12.5px;line-height:1.65;color:var(--warm-mut,#7d6a4f);text-align:center';
  d.innerHTML=hi
    ? 'यह एक <b>स्वतंत्र, अनौपचारिक अभ्यास पोर्टल</b> है — यह आधिकारिक पोर्टल नहीं है। आधिकारिक सूचनाएँ केवल <a href="https://sssc.uk.gov.in" target="_blank" rel="noopener" style="color:var(--rust2,#c24e12);font-weight:700">sssc.uk.gov.in</a> पर देखें।'
    : 'This is an <b>independent, unofficial practice portal</b> — not an official portal. For official notices, visit <a href="https://sssc.uk.gov.in" target="_blank" rel="noopener" style="color:var(--rust2,#c24e12);font-weight:700">sssc.uk.gov.in</a>.';
  layout.after(d);
}
addDisclaimer();
/* keep disclaimer language in sync without flicker */
setInterval(function(){
  var d=document.getElementById('unofficial-disclaimer');if(!d)return;
  var hi=false;try{hi=(window.S&&S.lang==='hi')}catch(e){}
  var want=hi?'hi':'en';
  if(d.dataset.lang!==want){d.dataset.lang=want;d.remove();addDisclaimer();
    var n=document.getElementById('unofficial-disclaimer');if(n)n.dataset.lang=want;}
},1200);
})();
