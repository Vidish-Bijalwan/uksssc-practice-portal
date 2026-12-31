/* Profile system: photo upload, bio, details, optional phone.
   Persisted in S.profile -> localStorage via save() and cloud state sync
   (cloud.js/storage.js sync whole S minus users) when logged in. */
(function(){
const hi=()=>S.lang==='hi';
window.__profile=function(){S.profile=S.profile||{};return S.profile};
window.profileAvatar=function(size,fs){
  const p=__profile(),name=S.user?S.user.name:(hi()?'अतिथि':'Guest');
  if(p.photo)return `<img src="${p.photo}" alt="" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;flex:none;display:block">`;
  return `<span class="avatar" style="width:${size}px;height:${size}px;font-size:${fs||Math.round(size*.42)}px">${esc((name||'G')[0].toUpperCase())}</span>`;
};
let editing=false,pendingPhoto=null;
window.profileEditing=function(){return editing};
window.profileEditToggle=function(v){editing=v===undefined?!editing:v;pendingPhoto=null;render()};
window.profilePhotoPick=function(input){
  const f=input.files&&input.files[0];if(!f)return;
  if(!/^image\//.test(f.type)){toast(hi()?'केवल छवि फ़ाइल चुनें':'Please choose an image file');return}
  if(f.size>8*1024*1024){toast(hi()?'फ़ोटो 8 MB से छोटी हो':'Photo must be under 8 MB');return}
  const url=URL.createObjectURL(f),img=new Image();
  img.onload=function(){
    const S2=256,c=document.createElement('canvas');c.width=S2;c.height=S2;
    const ctx=c.getContext('2d'),side=Math.min(img.width,img.height);
    ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,S2,S2);
    URL.revokeObjectURL(url);
    pendingPhoto=c.toDataURL('image/jpeg',0.82);
    const prev=document.getElementById('pf-photo-prev');
    if(prev)prev.innerHTML=`<img src="${pendingPhoto}" alt="" style="width:96px;height:96px;border-radius:50%;object-fit:cover;display:block">`;
    const rm=document.getElementById('pf-photo-remove');if(rm)rm.style.display='';
  };
  img.onerror=function(){URL.revokeObjectURL(url);toast(hi()?'फ़ोटो पढ़ी नहीं जा सकी':'Could not read that photo')};
  img.src=url;
};
window.profilePhotoRemove=function(){
  pendingPhoto='';
  const prev=document.getElementById('pf-photo-prev');
  if(prev)prev.innerHTML=profileAvatar(96,40);
  const rm=document.getElementById('pf-photo-remove');if(rm)rm.style.display='none';
};
window.profileSave=function(){
  const g=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
  const phone=g('pf-phone').replace(/[\s-]/g,'');
  if(phone&&!/^\+?\d{10,13}$/.test(phone)){toast(hi()?'फ़ोन नंबर सही नहीं है (वैकल्पिक है)':'Phone number looks invalid (it is optional)');return}
  const p=__profile();
  if(pendingPhoto!==null){if(pendingPhoto)p.photo=pendingPhoto;else delete p.photo}
  p.bio=g('pf-bio').slice(0,240);
  p.phone=phone;
  p.city=g('pf-city').slice(0,60);
  p.district=g('pf-district').slice(0,60);
  p.education=g('pf-education').slice(0,80);
  p.target=g('pf-target').slice(0,80);
  p.goalHrs=Math.min(16,Math.max(0,+g('pf-goal')||0))||'';
  const nm=g('pf-name');
  if(nm&&S.user&&nm!==S.user.name){S.user.name=nm.slice(0,60);
    if(window.__api&&localStorage.uksssc_token)__api('update-profile','POST',{name:S.user.name}).catch(()=>{})}
  else if(nm&&!S.user){p.displayName=nm.slice(0,60)}
  save();if(window.__syncNow)__syncNow();
  editing=false;pendingPhoto=null;render();
  toast(hi()?'प्रोफ़ाइल सुरक्षित हो गई':'Profile saved');
};
function field(id,label,val,ph,type,extra){
  return `<label style="display:block;font-weight:700;font-size:13px">${label}
   <input id="${id}" type="${type||'text'}" value="${esc(val||'')}" placeholder="${esc(ph||'')}" ${extra||''}
    style="display:block;width:100%;margin-top:6px;padding:11px 12px;border:1px solid #cbd8ea;border-radius:10px;font:inherit;font-weight:500;background:var(--g-card,#fff);color:inherit"></label>`;
}
window.profileEditCard=function(){
  const p=__profile(),name=S.user?S.user.name:(p.displayName||(hi()?'अतिथि':'Guest'));
  if(!editing){
    const chips=[p.city&&('📍 '+p.city+(p.district?', '+p.district:'')),p.education&&('🎓 '+p.education),
      p.target&&('🎯 '+p.target),p.goalHrs&&('⏱ '+(hi()?'रोज़ ':'')+p.goalHrs+(hi()?' घंटे लक्ष्य':' hrs/day goal')),
      p.phone&&('📞 '+p.phone)].filter(Boolean);
    return `<div class="card" style="margin-top:16px">
     <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
      <h3 style="margin:0">${hi()?'मेरी जानकारी':'About me'}</h3>
      <button class="btn btn-orange" style="padding:10px 18px" onclick="profileEditToggle(true)">✎ ${hi()?'प्रोफ़ाइल संपादित करें':'Edit profile'}</button></div>
     ${p.bio?`<p style="margin:12px 0 0;line-height:1.6">${esc(p.bio)}</p>`:`<p class="sub" style="margin:12px 0 0">${hi()?'फ़ोटो, बायो व विवरण जोड़ें — फ़ोन नंबर वैकल्पिक है।':'Add your photo, bio and details — phone number is optional.'}</p>`}
     ${chips.length?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${chips.map(c=>`<span class="badge" style="margin:0;background:var(--g-soft,#eef2f7);color:var(--g-sec,#475569);padding:6px 12px">${esc(c)}</span>`).join('')}</div>`:''}
    </div>`;
  }
  return `<div class="card" style="margin-top:16px">
   <h3 style="margin:0 0 4px">${hi()?'प्रोफ़ाइल संपादित करें':'Edit profile'}</h3>
   <p class="sub" style="margin:0 0 16px">${hi()?'सभी विवरण वैकल्पिक हैं। लॉगिन होने पर सर्वर पर भी सुरक्षित होता है।':'Everything is optional. Saved on this device, and on the server when you are logged in.'}</p>
   <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
    <div id="pf-photo-prev">${profileAvatar(96,40)}</div>
    <div style="display:grid;gap:8px">
     <label class="btn btn-blue" style="padding:10px 18px;cursor:pointer;text-align:center">📷 ${hi()?'फ़ोटो अपलोड करें':'Upload photo'}
      <input type="file" accept="image/*" style="display:none" onchange="profilePhotoPick(this)"></label>
     <button id="pf-photo-remove" class="btn btn-ghost" style="padding:9px 18px;${p.photo?'':'display:none'}" onclick="profilePhotoRemove()">${hi()?'फ़ोटो हटाएँ':'Remove photo'}</button>
     <small class="sub">${hi()?'JPG/PNG, अधिकतम 8 MB — अपने आप छोटा हो जाएगा':'JPG/PNG up to 8 MB — resized automatically'}</small>
    </div></div>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-top:18px">
    ${field('pf-name',hi()?'नाम':'Name',name,hi()?'आपका नाम':'Your name')}
    ${field('pf-phone',(hi()?'फ़ोन नंबर':'Phone number')+' ('+(hi()?'वैकल्पिक':'optional')+')',p.phone,'+91 …','tel','inputmode="tel" autocomplete="tel"')}
    ${field('pf-city',hi()?'शहर / गाँव':'City / village',p.city,'Dehradun')}
    ${field('pf-district',hi()?'ज़िला':'District',p.district,'Tehri Garhwal')}
    ${field('pf-education',hi()?'शिक्षा':'Education',p.education,'B.Tech / 12th / BA…')}
    ${field('pf-target',hi()?'लक्ष्य परीक्षा':'Target exam',p.target,'UKSSSC Police Constable 2027')}
    ${field('pf-goal',hi()?'रोज़ पढ़ाई लक्ष्य (घंटे)':'Daily study goal (hours)',p.goalHrs,'6','number','min="0" max="16" step="0.5"')}
   </div>
   <label style="display:block;font-weight:700;font-size:13px;margin-top:14px">${hi()?'बायो':'Bio'}
    <textarea id="pf-bio" maxlength="240" rows="3" placeholder="${hi()?'अपने बारे में कुछ पंक्तियाँ…':'A few lines about yourself…'}"
     style="display:block;width:100%;margin-top:6px;padding:11px 12px;border:1px solid #cbd8ea;border-radius:10px;font:inherit;font-weight:500;resize:vertical;background:var(--g-card,#fff);color:inherit">${esc(p.bio||'')}</textarea></label>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
    <button class="btn btn-orange" onclick="profileSave()">✓ ${hi()?'सुरक्षित करें':'Save profile'}</button>
    <button class="btn btn-ghost" onclick="profileEditToggle(false)">${hi()?'रद्द करें':'Cancel'}</button>
   </div></div>`;
};
})();
