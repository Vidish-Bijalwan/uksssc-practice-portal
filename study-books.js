/* Study Material Option 1 — Chapter Books (mockup 5cdf6b29): colorful real-photo covers, subject shelves */
(function(){
const PALETTE=['#e63946','#1d6fb8','#0d9488','#7c3aed','#f97316','#16a34a','#2563eb','#db2777'];
/* Per-chapter cover: image depicts that exact chapter title (audited, Wikimedia Commons licensed) */
const CHAPTER_PHOTOS={
 "Location and Extent of Uttarakhand":"images/books/ch/uttarakhand-gk-01-location-and-extent-of-uttarakhand.jpg",
 "Physiographic Division of Uttarakhand":"images/books/ch/uttarakhand-gk-02-physiographic-division-of-uttarakhand.jpg",
 "Relief Features of Uttarakhand":"images/books/ch/uttarakhand-gk-03-relief-features-of-uttarakhand.jpg",
 "Drainage System of Uttarakhand":"images/books/ch/uttarakhand-gk-04-drainage-system-of-uttarakhand.jpg",
 "Soil":"images/books/ch/uttarakhand-gk-05-soil.jpg",
 "Natural Vegetation of Uttarakhand":"images/books/ch/uttarakhand-gk-06-natural-vegetation-of-uttarakhand.jpg",
 "Wildlife of Uttarakhand and Their Conservation":"images/books/ch/uttarakhand-gk-07-wildlife-of-uttarakhand-and-their-conservation.jpg",
 "Climate of Uttarakhand":"images/books/ch/uttarakhand-gk-08-climate-of-uttarakhand.jpg",
 "Agriculture and Allied Sector in Uttarakhand":"images/books/ch/uttarakhand-gk-09-agriculture-and-allied-sector-in-uttarakhand.jpg",
 "Mineral Resources of Uttarakhand":"images/books/ch/uttarakhand-gk-10-mineral-resources-of-uttarakhand.jpg",
 "Energy and Hydroelectricity":"images/books/ch/uttarakhand-gk-11-energy-and-hydroelectricity.jpg",
 "Transport and Communication":"images/books/ch/uttarakhand-gk-12-transport-and-communication.jpg",
 "Demographic Profile Population and Census":"images/books/ch/uttarakhand-gk-13-demographic-profile-population-and-census.jpg",
 "Tourism and Major Tourist Destinations in Uttarakhand":"images/books/ch/uttarakhand-gk-14-tourism-and-major-tourist-destinations-in-uttarakhand.jpg",
 "Industries in Uttarakhand":"images/books/ch/uttarakhand-gk-15-industries-in-uttarakhand.jpg",
 "Patterns of Rural Settlement in Uttarakhand":"images/books/ch/uttarakhand-gk-16-patterns-of-rural-settlement-in-uttarakhand.jpg",
 "Urban Settlements in Uttarakhand":"images/books/ch/uttarakhand-gk-17-urban-settlements-in-uttarakhand.jpg",
 "Human Development in Uttarakhand":"images/books/ch/uttarakhand-gk-18-human-development-in-uttarakhand.jpg",
 "Sources of History of Uttarakhand":"images/books/ch/uttarakhand-gk-19-sources-of-history-of-uttarakhand.jpg",
 "Pre-Historic Period in Uttarakhand":"images/books/ch/uttarakhand-gk-20-pre-historic-period-in-uttarakhand.jpg",
 "Proto Historic Period of Uttarakhand":"images/books/ch/uttarakhand-gk-21-proto-historic-period-of-uttarakhand.jpg",
 "Ancient Tribes of Uttarakhand":"images/books/ch/uttarakhand-gk-22-ancient-tribes-of-uttarakhand.jpg",
 "Ancient Dynasties of Uttarakhand":"images/books/ch/uttarakhand-gk-23-ancient-dynasties-of-uttarakhand.jpg",
 "Medieval History of Uttarakhand":"images/books/ch/uttarakhand-gk-24-medieval-history-of-uttarakhand.jpg",
 "Parmar (Panwar) or Shah Dynasty Rule in Garhwal":"images/books/ch/uttarakhand-gk-25-parmar-panwar-or-shah-dynasty-rule-in-garhwal.jpg",
 "Chand Rule in Kumaun":"images/books/ch/uttarakhand-gk-26-chand-rule-in-kumaun.jpg",
 "Gorkha Rule in Uttarakhand (Kumaon and Garhwal)":"images/books/ch/uttarakhand-gk-27-gorkha-rule-in-uttarakhand-kumaon-and-garhwal.jpg",
 "British Rule in Uttarakhand":"images/books/ch/uttarakhand-gk-28-british-rule-in-uttarakhand.jpg",
 "Tehri Dynasty and Tehri Freedom Movement":"images/books/ch/uttarakhand-gk-29-tehri-dynasty-and-tehri-freedom-movement.jpg",
 "Role of Uttarakhand in The National Movement":"images/books/ch/uttarakhand-gk-30-role-of-uttarakhand-in-the-national-movement.jpg",
 "Statehood Movement of Uttarakhand":"images/books/ch/uttarakhand-gk-31-statehood-movement-of-uttarakhand.jpg",
 "Various Popular Peoples Movement in Uttarakhand":"images/books/ch/uttarakhand-gk-32-various-popular-peoples-movement-in-uttarakhand.jpg",
 "Basic Information of Uttarakhand Polity":"images/books/ch/uttarakhand-gk-33-basic-information-of-uttarakhand-polity.jpg",
 "Uttarakhand : Executive":"images/books/ch/uttarakhand-gk-34-uttarakhand-executive.jpg",
 "Uttarakhand : Legislature":"images/books/ch/uttarakhand-gk-35-uttarakhand-legislature.jpg",
 "Uttarakhand : Judiciary":"images/books/ch/uttarakhand-gk-36-uttarakhand-judiciary.jpg",
 "Local Self Government":"images/books/ch/uttarakhand-gk-37-local-self-government.jpg",
 "Constitutional Bodies of Uttarakhand":"images/books/ch/uttarakhand-gk-38-constitutional-bodies-of-uttarakhand.jpg",
 "Non-Constitutional Bodies of Uttarakhand":"images/books/ch/uttarakhand-gk-39-non-constitutional-bodies-of-uttarakhand.jpg",
 "Important Recent Legislations of Uttarakhand":"images/books/ch/uttarakhand-gk-40-important-recent-legislations-of-uttarakhand.jpg",
 "Important Personalities of Uttarakhand":"images/books/ch/uttarakhand-gk-41-important-personalities-of-uttarakhand.jpg",
 "Hindi Language and Rajbhasha":"images/books/ch/general-hindi-01-hindi-language-and-rajbhasha.jpg",
 "Devanagari Script and Varnamala":"images/books/ch/general-hindi-02-devanagari-script-and-varnamala.jpg",
 "Sandhi":"images/books/ch/general-hindi-03-sandhi.jpg",
 "Upsarg and Pratyay":"images/books/ch/general-hindi-04-upsarg-and-pratyay.jpg",
 "Parts of Speech - Sangya, Sarvnam, Visheshan, Kriya":"images/books/ch/general-hindi-05-parts-of-speech-sangya-sarvnam-visheshan-kriya.jpg",
 "Ling, Vachan, Karak and Kaal":"images/books/ch/general-hindi-06-ling-vachan-karak-and-kaal.jpg",
 "Vocabulary - Tatsam, Tadbhav, Synonyms, Antonyms":"images/books/ch/general-hindi-07-vocabulary-tatsam-tadbhav-synonyms-antonyms.jpg",
 "Sentence Correction, Idioms, Alankar and Official Hindi":"images/books/ch/general-hindi-08-sentence-correction-idioms-alankar-and-official-hindi.jpg",
 "Number and Letter Series":"images/books/ch/reasoning-01-number-and-letter-series.jpg",
 "Analogy and Classification":"images/books/ch/reasoning-02-analogy-and-classification.jpg",
 "Coding-Decoding":"images/books/ch/reasoning-03-coding-decoding.jpg",
 "Direction, Blood Relation and Ranking":"images/books/ch/reasoning-04-direction-blood-relation-and-ranking.jpg",
 "Seating Arrangement and Syllogism":"images/books/ch/reasoning-05-seating-arrangement-and-syllogism.jpg",
 "Data Interpretation and Shortcut Tricks":"images/books/ch/reasoning-06-data-interpretation-and-shortcut-tricks.jpg",
 "Ancient India I \u2014 Indus Valley and Vedic Age":"images/books/ch/indian-history-01-ancient-india-i-indus-valley-and-vedic-age.jpg",
 "Ancient India II \u2014 Mahajanapadas to Gupta and Sangam South":"images/books/ch/indian-history-02-ancient-india-ii-mahajanapadas-to-gupta-and-sangam-south.jpg",
 "Medieval India \u2014 Delhi Sultanate, Vijayanagara, Bhakti-Sufi":"images/books/ch/indian-history-03-medieval-india-delhi-sultanate-vijayanagara-bhakti-sufi.jpg",
 "Mughals and Marathas":"images/books/ch/indian-history-04-mughals-and-marathas.jpg",
 "British Conquest and Administration (1757\u20131857)":"images/books/ch/indian-history-05-british-conquest-and-administration-1757-1857.jpg",
 "Revolt of 1857 and Socio-Religious Reform":"images/books/ch/indian-history-06-revolt-of-1857-and-socio-religious-reform.jpg",
 "Freedom Movement 1885\u20131947":"images/books/ch/indian-history-07-freedom-movement-1885-1947.jpg",
 "Post-Independence India and World History":"images/books/ch/indian-history-08-post-independence-india-and-world-history.jpg",
 "India \u2014 Location, Neighbours, States and Extremes":"images/books/ch/geography-01-india-location-neighbours-states-and-extremes.jpg",
 "Physical Features of India":"images/books/ch/geography-02-physical-features-of-india.jpg",
 "Rivers of India and Major Dams":"images/books/ch/geography-03-rivers-of-india-and-major-dams.jpg",
 "Climate, Monsoon and Soils of India":"images/books/ch/geography-04-climate-monsoon-and-soils-of-india.jpg",
 "Agriculture, Minerals and Industries of India":"images/books/ch/geography-05-agriculture-minerals-and-industries-of-india.jpg",
 "World Geography \u2014 Continents, Oceans and Countries":"images/books/ch/geography-06-world-geography-continents-oceans-and-countries.jpg",
 "Solar System and Earth Basics":"images/books/ch/geography-07-solar-system-and-earth-basics.jpg",
 "Constitution Basics and Preamble":"images/books/ch/polity-economy-01-constitution-basics-and-preamble.jpg",
 "Fundamental Rights, Duties and Directive Principles":"images/books/ch/polity-economy-02-fundamental-rights-duties-and-directive-principles.jpg",
 "President, Prime Minister and Parliament":"images/books/ch/polity-economy-03-president-prime-minister-and-parliament.jpg",
 "Judiciary of India":"images/books/ch/polity-economy-04-judiciary-of-india.jpg",
 "Federal System and Panchayati Raj":"images/books/ch/polity-economy-05-federal-system-and-panchayati-raj.jpg",
 "Economy Basics, RBI and Banking":"images/books/ch/polity-economy-06-economy-basics-rbi-and-banking.jpg",
 "Budget, Tax and NITI Aayog":"images/books/ch/polity-economy-07-budget-tax-and-niti-aayog.jpg",
 "Government Schemes":"images/books/ch/polity-economy-08-government-schemes.jpg",
 "Computer Fundamentals":"images/books/ch/computer-science-01-computer-fundamentals.jpg",
 "MS Office and Shortcuts":"images/books/ch/computer-science-02-ms-office-and-shortcuts.jpg",
 "Internet, Email and Cybersecurity":"images/books/ch/computer-science-03-internet-email-and-cybersecurity.jpg",
 "Physics One-Liners":"images/books/ch/computer-science-04-physics-one-liners.jpg",
 "Chemistry One-Liners":"images/books/ch/computer-science-05-chemistry-one-liners.jpg",
 "Biology and Human Body":"images/books/ch/computer-science-06-biology-and-human-body.jpg",
 "Space, Defence and Science Organisations":"images/books/ch/computer-science-07-space-defence-and-science-organisations.jpg",
 "Daily Current Affairs Bulletin":"images/books/ch/current-affairs-01-daily-current-affairs-bulletin.jpg",
 "Monthly Compilation":"images/books/ch/current-affairs-02-monthly-compilation.jpg",
 "Uttarakhand Schemes":"images/books/ch/current-affairs-03-uttarakhand-schemes.jpg",
 "Awards and Honours":"images/books/ch/current-affairs-04-awards-and-honours.jpg",
 "Sports":"images/books/ch/current-affairs-05-sports.jpg",
 "Appointments":"images/books/ch/current-affairs-06-appointments.jpg"};
const PASTEL=['#ffe4e6','#dbeafe','#ccfbf1','#ede9fe','#ffedd5','#dcfce7','#e0e7ff','#fce7f3'];
const css=document.createElement('style');css.textContent=`
.sb-search{display:flex;gap:10px;margin:18px 0}
.sb-search .search{flex:1;display:flex;align-items:center;gap:8px;min-width:0}.sb-search .search input{flex:1;min-width:0}
.sb-filter{width:48px;border:0;border-radius:14px;background:#6d28d9;color:#fff;font-size:19px;cursor:pointer;flex:none}
.sb-hero{position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(100deg,#3b1d9e 0%,#5b21b6 52%,#7c3aed 100%);color:#fff;display:grid;grid-template-columns:1.15fr .85fr;min-height:190px}
.sb-hero-txt{padding:30px 34px;align-self:center;position:relative;z-index:2}
.sb-pill{display:inline-block;background:#ffffff2e;border:1px solid #ffffff40;padding:5px 12px;border-radius:99px;font-size:11px;font-weight:800;letter-spacing:.08em}
.sb-hero h2{font-size:clamp(30px,4vw,44px);margin:14px 0 8px;line-height:1.05;color:#fff!important}
.sb-hero p{margin:0 0 20px;opacity:.92;color:#fff!important}
.sb-explore{background:#fff;color:#3b1d9e;border:0;border-radius:99px;padding:12px 22px;font-weight:800;cursor:pointer;font-size:15px}
.sb-hero img{width:100%;height:100%;object-fit:cover;min-height:190px;mask-image:linear-gradient(90deg,transparent,#000 22%)}
.sb-sec{display:flex;justify-content:space-between;align-items:center;margin:28px 0 14px}
.sb-sec h3{margin:0;font-size:21px;color:var(--g-head)}
.sb-viewall{background:none;border:0;color:#6d28d9;font-weight:700;cursor:pointer;font-size:14px}
.sb-continue{display:flex;gap:18px;align-items:center;background:var(--card,#fff);border:1px solid var(--line,#e6eaf2);border-radius:18px;padding:14px 18px;box-shadow:0 8px 24px #1e293b12}
.sb-continue img{width:150px;height:92px;object-fit:cover;border-radius:12px;flex:none}
.sb-continue .mid{flex:1;min-width:0}
.sb-continue .subj{color:#ea580c;font-weight:800;font-size:13px}
.sb-continue h4{margin:3px 0 4px;font-size:20px;color:var(--g-head);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sb-bar{height:7px;background:#e8eaf0;border-radius:99px;overflow:hidden;margin-top:10px}
.sb-bar i{display:block;height:100%;background:linear-gradient(90deg,#f97316,#e63946);border-radius:99px}
.sb-play{width:56px;height:56px;border-radius:50%;border:0;background:#6d28d9;color:#fff;font-size:20px;cursor:pointer;flex:none;box-shadow:0 10px 22px #6d28d955}
.sb-circles{display:flex;gap:14px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:none}
.sb-circles::-webkit-scrollbar{display:none}
.sb-circle{flex:none;text-align:center;background:none;border:0;cursor:pointer;width:86px}
.sb-circle .ring{width:64px;height:64px;margin:0 auto 7px;border-radius:50%;display:grid;place-items:center;border:2px solid transparent}
.sb-circle.on .ring{border-color:#3b1d9e;background:#3b1d9e!important}
.sb-circle.on .ring img{filter:brightness(0) invert(1)}
.sb-circle img{width:28px;height:28px}
.sb-circle span{font-size:12.5px;font-weight:600;color:var(--g-head);display:block;line-height:1.25}
.sb-shelf{margin-top:8px}
.sb-shelf-head{display:flex;align-items:center;gap:12px;margin:22px 0 14px}
.sb-shelf-head .ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;flex:none}
.sb-shelf-head .ic img{width:22px;height:22px;filter:brightness(0) invert(1)}
.sb-shelf-head b{font-size:18px;color:var(--g-head);display:block;line-height:1.2}
.sb-shelf-head small{color:var(--muted,#64748b)}
.sb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:22px 18px}
.sb-book{text-align:left;background:none;border:0;padding:0;cursor:pointer}
.sb-cover{position:relative;aspect-ratio:3/4.15;border-radius:14px;overflow:hidden;box-shadow:0 14px 28px #1e293b2b;display:flex;flex-direction:column;transition:transform .18s}
.sb-book:hover .sb-cover{transform:translateY(-5px)}
.sb-band{padding:14px 14px 10px;color:#fff;min-height:34%}
.sb-band small{font-size:9.5px;font-weight:800;letter-spacing:.14em;color:#ffffffd9;text-transform:uppercase}
.sb-band b{display:block;font-size:16.5px;line-height:1.28;margin-top:5px}
.sb-cover img.ph{width:100%;flex:1;object-fit:cover;min-height:0}
.sb-foot{background:#fff;color:#475569;font-size:11.5px;font-weight:600;padding:8px 12px;display:flex;justify-content:space-between;gap:6px}
.sb-ribbon{position:absolute;right:12px;bottom:34px;width:16px;height:26px;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%)}
.sb-under{margin-top:10px}
.sb-under b{font-size:13.5px;color:var(--g-head);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sb-under small{color:var(--muted,#64748b)}
.sb-under button{background:none;border:0;color:#6d28d9;font-weight:700;cursor:pointer;padding:0;font-size:12.5px}
@media(max-width:700px){.sb-hero{grid-template-columns:1fr}.sb-hero img{max-height:150px;mask-image:none}.sb-grid{grid-template-columns:repeat(2,1fr);gap:18px 12px}.sb-continue img{width:96px;height:76px}.sb-play{width:46px;height:46px}}
`;
document.head.appendChild(css);
notesHTML=function(){
 const hi=S.lang==='hi';
 const totalCh=SUBJ.reduce((a,[s])=>a+(DATA.subjects[s]||[]).length,0);
 /* Continue studying: first uncovered chapter (real progress) */
 let cont=null;
 for(const [s] of SUBJ){const chs=DATA.subjects[s]||[];const idx=chs.findIndex(c=>!S.covered.includes(s+'|'+c));
  if(idx>=0){cont={s,c:chs[idx],i:idx,done:chs.filter(c=>S.covered.includes(s+'|'+c)).length,total:chs.length};break}}
 if(!cont){const [s]=SUBJ[0];cont={s,c:DATA.subjects[s][0],i:0,done:DATA.subjects[s].length,total:DATA.subjects[s].length}}
 const contPct=cont.total?Math.round(cont.done/cont.total*100):0;
 const contQ=DATA.questions.filter(q=>q.ch.toLowerCase()===cont.c.toLowerCase()).length;
 const shelves=SUBJ.filter(([s])=>notesSubj==='all'||notesSubj===s).map(([s,ic],si)=>{
  const all=DATA.subjects[s]||[];
  const chs=all.filter(c=>!notesQuery||c.toLowerCase().includes(notesQuery.toLowerCase())||s.toLowerCase().includes(notesQuery.toLowerCase()));
  if(notesQuery&&!chs.length)return '';
  const shown=chs.slice(0,notesSubj==='all'?8:chs.length);
  
  return `<section class="sb-shelf">
   <div class="sb-shelf-head"><span class="ic" style="background:${PALETTE[si%PALETTE.length]}"><img src="icons/${ic}.svg" alt=""></span>
   <span style="flex:1"><b>${sname(s)}</b><small>${all.length} ${hi?'अध्याय पुस्तकें':'Chapter Books'} • ${DATA.questions.filter(q=>q.s.toLowerCase()===s.toLowerCase()).length} ${hi?'प्रश्न':'questions'}</small></span>
   <button class="sb-viewall" onclick="notesSubj='${s}';render()">${hi?'सभी देखें':'View All'} ›</button></div>
   <div class="sb-grid">${shown.map(c=>{const i=all.indexOf(c);const col=PALETTE[(i+si)%PALETTE.length];
    const qn=DATA.questions.filter(q=>q.ch.toLowerCase()===c.toLowerCase()).length;
    const done=S.covered.includes(s+'|'+c);
    return `<div><button class="sb-book" style="width:100%" onclick="openNote('${s}','${encodeURIComponent(c)}')" title="${esc(c)}">
     <span class="sb-cover"><span class="sb-band" style="background:${col}"><small>${esc(sname(s))}</small><b>${esc(c)}</b></span>
     <img class="ph" loading="lazy" src="${CHAPTER_PHOTOS[c]||'images/books/hero.jpg'}" alt="${esc(c)}">
     <span class="sb-ribbon" style="background:${col}"></span>
     <span class="sb-foot"><span>${hi?'अध्याय':'Chapter'} ${i+1}</span><span>${qn} ${hi?'प्रश्न':'Qs'}${done?' • ✓':''}</span></span></span></button>
     <div class="sb-under"><b>${esc(c)}</b><small>${qn} ${hi?'प्रश्न':'questions'} • </small><button onclick="practiceChapter('${encodeURIComponent(c)}','${s}')">${hi?'अभ्यास करें':'Practice'} →</button></div></div>`}).join('')}
   </div></section>`}).join('');
 return `<div class="sub" style="font-size:13px">${hi?'मुख्य':'Home'} › <b>${hi?'अध्ययन सामग्री':'Study Material'}</b></div>
 <h1 style="font-size:clamp(32px,4.5vw,46px);margin:10px 0 4px">${t('notes')}</h1>
 <p class="sub" style="margin:0">${hi?'आज क्या सीखना चाहते हैं?':'What do you want to learn today?'} • ${totalCh} ${hi?'अध्याय पुस्तकें':'Chapter Books'} • ${DATA.questions.length.toLocaleString()} ${hi?'प्रश्न':'Questions'}</p>
 <div class="sb-search"><span class="search"><img src="icons/search.svg" width="18"><input id="notesearch" value="${esc(notesQuery)}" placeholder="${hi?'अध्याय, विषय खोजें...':'Search chapters, subjects...'}" oninput="notesQuery=this.value;render();const i=document.getElementById('notesearch');i.focus();i.setSelectionRange(i.value.length,i.value.length)"></span>
 <button class="sb-filter" title="${hi?'सभी विषय':'All subjects'}" onclick="notesSubj='all';notesQuery='';render()">⚙</button></div>
 <div class="sb-hero"><div class="sb-hero-txt"><span class="sb-pill">${hi?'नया':'NEW'} • 2027 ${hi?'संस्करण':'EDITION'}</span>
 <h2>${hi?'अध्याय पुस्तकें':'Chapter Books'}</h2><p>${hi?'सभी विषय। अध्यायवार। आसान दोहराव।':'All subjects. Chapter-wise. Easy to revise.'}</p>
 <button class="sb-explore" onclick="document.getElementById('sb-shelves').scrollIntoView({behavior:'smooth'})">${hi?'पुस्तकें देखें':'Explore Books'} →</button></div>
 <img src="images/covers/study.jpg" alt="${hi?'पुस्तकालय में पढ़ते विद्यार्थी':'Students studying in a library'}"></div>
 <div class="sb-sec"><h3>${hi?'पढ़ाई जारी रखें':'Continue Studying'}</h3><button class="sb-viewall" onclick="notesSubj='${cont.s}';render()">${hi?'सभी देखें':'View All'} ›</button></div>
 <div class="sb-continue"><img src="${CHAPTER_PHOTOS[cont.c]||'images/books/hero.jpg'}" alt="">
  <div class="mid"><span class="subj">${sname(cont.s)}</span><h4>${esc(cont.c)}</h4>
  <small class="sub">${hi?'अध्याय':'Chapter'} ${cont.i+1} • ${contQ} ${hi?'प्रश्न':'questions'} • ${cont.done}/${cont.total} ${hi?'पूर्ण':'covered'}</small>
  <div class="sb-bar"><i style="width:${contPct}%"></i></div></div>
  <b style="color:var(--g-head)">${contPct}%</b>
  <button class="sb-play" onclick="openNote('${cont.s}','${encodeURIComponent(cont.c)}')" aria-label="Continue">▶</button></div>
 <div class="sb-sec" id="sb-shelves"><h3>${hi?'विषय शेल्फ़':'Subject Shelves'}</h3><button class="sb-viewall" onclick="notesSubj='all';render()">${hi?'सभी देखें':'See All'} ›</button></div>
 <div class="sb-circles">
  <button class="sb-circle ${notesSubj==='all'?'on':''}" onclick="notesSubj='all';render()"><span class="ring" style="background:#ede9fe"><img src="icons/dashboard.svg" alt=""></span><span>${hi?'सभी':'All'}</span></button>
  ${SUBJ.map(([s,ic],si)=>`<button class="sb-circle ${notesSubj===s?'on':''}" onclick="notesSubj='${s}';render()"><span class="ring" style="background:${PASTEL[si%PASTEL.length]}"><img src="icons/${ic}.svg" alt=""></span><span>${sname(s)}</span></button>`).join('')}
 </div>
 ${shelves||`<div class="card" style="margin-top:18px"><p class="sub">${hi?'कोई अध्याय नहीं मिला।':'No chapters found.'}</p></div>`}
 <p class="sub" style="font-size:11px;margin-top:26px">${hi?'कवर फ़ोटो: Wikimedia Commons (CC BY / CC BY-SA / CC0) — Kedarnath, Himalaya, Corbett, Sansad Bhavan, RBI, Hindi books, puzzle, motherboard आदि।':'Cover photos: Wikimedia Commons (CC BY / CC BY-SA / CC0) — Kedarnath, Himalayas, Corbett, Sansad Bhavan, RBI, Hindi books, puzzle, motherboard and more.'}</p>`;
};
})();
