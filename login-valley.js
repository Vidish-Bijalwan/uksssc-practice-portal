/* Login Option 2 — Himalaya valley bg + centered cream card. No Govt claim. */
(function(){
const css=document.createElement('style');css.textContent=`
body #authpage{background:url(images/login-valley.webp) center/cover no-repeat!important}
#authpage:before{content:"";position:fixed;inset:0;background:linear-gradient(180deg,#2a16084d,transparent 22%,transparent 78%,#1c0f0666);pointer-events:none}
html[data-theme=dark] body #authpage{background:url(images/login-valley.webp) center/cover no-repeat!important}html[data-theme=dark] #authpage:before{background:linear-gradient(180deg,#120a04b3,#120a0466 40%,#120a04b3)}
.authsplit{display:flex!important;align-items:center;justify-content:center;min-height:100%;padding:34px 16px 54px;position:relative;z-index:1}
.authbrand{display:none!important}
.authformside{background:transparent!important;padding:0!important;width:min(620px,100%)}
.authformtop{position:fixed;top:16px;left:20px;right:20px;z-index:3}
.authback,.authpill button{background:#fffaf0e6!important;border-color:#d9c39a!important;color:#12325e!important;backdrop-filter:blur(6px)}
.authmobilelogo{display:none!important}
.authbox{background:linear-gradient(180deg,#fffaf0,#fdf3df)!important;border:1px solid #e7d3ab;border-radius:22px;box-shadow:0 34px 80px -18px #1c0f0680,0 4px 18px #1c0f0633;padding:38px clamp(26px,5vw,58px) 30px!important;width:100%!important;margin:0!important}
html[data-theme=dark] .authbox{background:linear-gradient(180deg,#2e2114,#241a10)!important;border-color:#5a4226}
.authcardhead{text-align:center;margin-bottom:6px}
.authcardhead img{width:74px;height:74px;border-radius:50%;object-fit:cover;border:2px solid #d9c39a;background:#fffaf0}
.authcardhead .brandname{font-family:Georgia,'Times New Roman',serif;font-size:34px;font-weight:700;color:#0d2f5e;letter-spacing:1px;line-height:1.05;margin-top:8px}
html[data-theme=dark] .authcardhead .brandname{color:#f3e3c2}
.authcardhead .brandsub{font-size:11px;font-weight:800;letter-spacing:3px;color:#c24e12;margin-top:4px}
.authcardhead .unofficial{display:inline-block;margin-top:10px;font-size:10.5px;font-weight:800;letter-spacing:1.6px;color:#7a5a22;border:1px solid #d9c39a;border-radius:999px;padding:4px 12px;background:#f6ead3}
.authdivider{display:flex;align-items:center;gap:12px;color:#c24e12;margin:16px auto 4px;max-width:280px}
.authdivider:before,.authdivider:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,#c99a55)}
.authdivider:after{background:linear-gradient(90deg,#c99a55,transparent)}
.authbox h2{font-family:Georgia,'Times New Roman',serif!important;font-size:40px!important;text-align:center;color:#0d2f5e!important;font-weight:700}
html[data-theme=dark] .authbox h2{color:#f3e3c2!important}
.authbox .sub2{text-align:center}
.authbox label{color:#0d2f5e!important}
html[data-theme=dark] .authbox label{color:#f3e3c2!important}
.authfield input{background:#fffdf7!important;border-color:#ddc69c!important;border-radius:10px!important;padding:15px 48px 15px 16px!important}
html[data-theme=dark] .authfield input{background:#1c130b!important;border-color:#5a4226!important;color:#f3e3c2!important}
#authpage .authmainbtn{background:linear-gradient(180deg,#0d3a7d,#082a5e)!important;border-radius:10px!important;padding:16px!important;font-size:17px!important;box-shadow:0 14px 28px -10px #082a5e99!important}
.authguest{border-color:#ddc69c!important;color:#0d2f5e!important;background:#fffaf0!important;border-radius:10px!important}
html[data-theme=dark] .authguest{background:#2e2114!important;color:#f3e3c2!important;border-color:#5a4226!important}
.authlink{color:#c24e12!important}
body.authpage #toast,body.authpage .toast{display:none!important}.authcorner{position:fixed;z-index:2;color:#fff7e8;text-shadow:0 2px 12px #000a;pointer-events:none}
.authcorner.tl{top:64px;left:28px}.authcorner.tl b{color:#fff7e8;font-family:Georgia,serif;font-size:30px;font-weight:500;display:block}
.authcorner.tl span{font-size:11px;letter-spacing:3.5px}
.authcorner.bl{bottom:20px;left:28px;font-family:Georgia,serif;font-size:17px;line-height:1.35}
.authcorner.bl small{display:block;font-family:inherit;font-size:11px;letter-spacing:2px;margin-top:5px;border-top:1px solid #fff7e899;padding-top:5px}
.authcorner.br{bottom:20px;right:28px;font-size:12px;text-align:right;max-width:430px;line-height:1.5}
.authcorner.br a{color:#ffd9a8;font-weight:700}
@media(max-width:900px){.authcorner.tl,.authcorner.bl{display:none}.authcorner.br{left:16px;right:16px;text-align:center;bottom:12px}
 .authsplit{padding:74px 12px 64px}.authbox h2{font-size:32px!important}.authcardhead .brandname{font-size:28px}}
`;document.head.appendChild(css);
const prev=window.renderAuth;
window.renderAuth=function(){prev&&prev();
 const host=document.getElementById('authpage');if(!host)return;
 const hi=S.lang==='hi';
 const box=host.querySelector('.authbox');
 if(box&&!box.querySelector('.authcardhead')){
  const h=document.createElement('div');h.className='authcardhead';
  h.innerHTML=`<img src="icons/logo-192.png?v=2" alt="UKSSSC Practice Portal logo">
   <div class="brandname">UKSSSC</div><div class="brandsub">${hi?'अभ्यास पोर्टल':'PRACTICE PORTAL'}</div>
   <div><span class="unofficial">● ${hi?'अनौपचारिक अभ्यास पोर्टल':'UNOFFICIAL PRACTICE PORTAL'}</span></div>
   <div class="authdivider">▲▲</div>`;
  box.insertBefore(h,box.firstChild);
 }
 if(!host.querySelector('.authcorner')){
  host.insertAdjacentHTML('beforeend',`
   <div class="authcorner tl"><b>Uttarakhand</b><span>DEV BHOOMI • HIMALAYAS</span></div>
   <div class="authcorner bl">Himalaya Valley,<br>Uttarakhand<small>N 30.0668°&nbsp;&nbsp;E 79.0193°</small></div>
   <div class="authcorner br">${hi?'स्वतंत्र अभ्यास पोर्टल — यह आधिकारिक पोर्टल नहीं है। आधिकारिक सूचनाएँ:':'Independent practice portal — this is not an official portal. Official notices:'} <a href="https://sssc.uk.gov.in" target="_blank" rel="noopener">sssc.uk.gov.in</a></div>`);
 }
};
if(document.body.classList.contains('authpage'))window.renderAuth();
})();
