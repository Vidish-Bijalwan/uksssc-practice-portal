#!/usr/bin/env python3
"""Generate prerendered SEO pages: landing, blog, news. Real exam facts only."""
import os, html, json, datetime
ROOT=os.path.dirname(os.path.abspath(__file__)); BASE="https://uksssc-practice-portal.vercel.app"
TODAY="2026-12-30"
CSS="""
*{box-sizing:border-box}body{margin:0;font-family:Inter,'Noto Sans Devanagari',system-ui,sans-serif;background:#f4f7fc;color:#12233f;line-height:1.65}
a{color:#0a4da8}header{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid #e2e8f2}
.nav{max-width:1180px;margin:auto;display:flex;align-items:center;gap:22px;padding:12px 20px;flex-wrap:wrap}
.brand{display:flex;gap:10px;align-items:center;font-weight:900;color:#0a4da8;text-decoration:none}.brand img{width:42px;height:42px}
.nav nav{display:flex;gap:18px;flex-wrap:wrap;margin-left:auto}.nav nav a{color:#24344e;text-decoration:none;font-weight:650;font-size:15px}
.cta{background:#f97316;color:#fff!important;padding:10px 18px;border-radius:10px}
main{max-width:1180px;margin:auto;padding:34px 20px 70px}.crumb{font-size:13px;color:#64748b;margin-bottom:14px}
h1{font-size:clamp(30px,5vw,52px);line-height:1.12;margin:8px 0 14px;color:#073a7d}h2{color:#073a7d;margin-top:34px}h3{margin-bottom:6px}
.lead{font-size:19px;color:#475569;max-width:820px}.hero{background:linear-gradient(135deg,#0a4da8,#062f66);color:#fff;border-radius:24px;padding:42px;margin:18px 0}
.hero h1{color:#fff}.hero .lead{color:#dbeafe}.btn{display:inline-block;background:#f97316;color:#fff;padding:13px 22px;border-radius:11px;font-weight:800;text-decoration:none;margin:8px 8px 0 0}
.btn2{background:#fff;color:#0a4da8}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin:24px 0}
.card{background:#fff;border:1px solid #e2e8f2;border-radius:18px;padding:22px;box-shadow:0 10px 30px #12233f0d}.card a{text-decoration:none}
.tag{display:inline-block;background:#fff7ed;color:#c2410c;font-weight:800;font-size:12px;padding:4px 10px;border-radius:999px}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden}th,td{padding:12px 14px;border-bottom:1px solid #e2e8f2;text-align:left}th{background:#eff6ff}
.article{max-width:820px}.article p{font-size:17px}.callout{background:#eff6ff;border-left:5px solid #0a4da8;padding:16px 20px;border-radius:12px;margin:22px 0}
footer{background:#0b2447;color:#dbeafe;padding:34px 20px}footer div{max-width:1180px;margin:auto;display:flex;gap:22px;flex-wrap:wrap}footer a{color:#fff}
.newsgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}.news img{width:100%;height:170px;object-fit:cover;border-radius:12px;background:#e2e8f2}
.meta{font-size:13px;color:#64748b}.imp{color:#c2410c;font-weight:900}
@media(max-width:640px){.hero{padding:26px 20px}.nav{gap:12px}.nav nav{margin-left:0}main{padding:24px 14px 56px}}
@media(prefers-color-scheme:dark){body{background:#1c1c1c;color:#e5e5e5}header,.card,table{background:#2a2a2a;border-color:#404040}h1,h2{color:#f0f0f0}.lead,.meta{color:#b8b8b8}.nav nav a{color:#e5e5e5}th{background:#333}th,td{border-color:#404040}.callout{background:#26303d}}
"""
def page(path,title,desc,body,schema=None,article=False):
    url=BASE+"/"+path.replace("index.html","").replace(".html","")
    if path=="index.html": url=BASE+"/"
    sch=schema or {"@context":"https://schema.org","@type":"WebPage","name":title,"description":desc,"url":url,"inLanguage":["en","hi"]}
    doc=f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{url}"><meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="{'article' if article else 'website'}"><meta property="og:site_name" content="UKSSSC Practice Portal">
<meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}/icons/icon-512.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{html.escape(title)}">
<meta name="twitter:description" content="{html.escape(desc)}"><meta name="twitter:image" content="{BASE}/icons/icon-512.png">
<link rel="icon" href="/icons/favicon.ico"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<script type="application/ld+json">{json.dumps(sch,ensure_ascii=False)}</script><style>{CSS}</style></head><body>
<header><div class="nav"><a class="brand" href="/"><img src="/icons/logo-192.png" alt="UKSSSC Practice Portal logo">UKSSSC Practice Portal</a>
<nav><a href="/mock-tests">Mock Tests</a><a href="/previous-papers">Previous Papers</a><a href="/current-affairs">Current Affairs</a><a href="/study-material">Study Material</a><a href="/blog">Blog</a><a href="/news">News</a><a class="cta" href="/">Start Practice</a></nav></div></header>
<main>{body}</main>
<footer><div><span>UKSSSC Practice Portal — Police Constable preparation, English / हिन्दी.</span>
<a href="/mock-tests">Mock Tests</a><a href="/blog">Blog</a><a href="/news">Daily News</a><a href="/current-affairs">Current Affairs</a><a href="/previous-papers">PYQ</a></div></footer>
</body></html>"""
    p=os.path.join(ROOT,path); os.makedirs(os.path.dirname(p),exist_ok=True)
    open(p,"w").write(doc); return url

ARTICLES=[
 ("uksssc-police-constable-syllabus-2027","UKSSSC Police Constable Syllabus 2027: Hindi 20, GK/GS 40, Uttarakhand GK 40","Complete UKSSSC Police Constable syllabus and exam pattern: 100 MCQs, 2 hours, +1 / −0.25, section-wise topics and what to study first.","Syllabus",
  """<p>The written paper has <b>100 MCQs for 100 marks in 2 hours</b>, offline OMR: <b>General Hindi 20, General Knowledge &amp; General Studies 40, Uttarakhand-related Knowledge 40</b>. Scoring is <b>+1 correct, −0.25 wrong</b>, 0 for skipped. Qualifying is 45% for UR/EWS/OBC and 35% for SC/ST.</p>
  <h2>General Hindi (20)</h2><p>Hindi development, Rajbhasha, Devanagari, Kumaoni/Garhwali/Jaunsari vocabulary, grammar (vartani, upsarg/pratyay, ling, vachan, karak, kaal, sandhi), tatsam/tadbhav, synonyms/antonyms, one-word substitution, vakya shuddhi, muhavare/lokoktiyan, alankar, tippan/prarupan, government letters and Hindi computing.</p>
  <h2>GK &amp; GS (40)</h2><p>Reasoning (series, analogy, coding-decoding, directions, blood relations, seating, syllogism, data interpretation), Indian and world history/geography, polity and Constitution, economy, banking, Budget, NITI Aayog, schemes, computer/MS Office/internet/cybersecurity and current affairs.</p>
  <h2>Uttarakhand GK (40)</h2><p>Geography (Himalayas, Shivalik, Bhabar-Terai, peaks, passes, glaciers, rivers, lakes, national parks), history (Kuninda, Katyuri, Chand, Panwar, Gorkha, British Kumaon-Garhwal, Tehri, statehood movement), water and environment, economy, culture, tribes, fairs, temples, dialects, personalities, state administration and Uttarakhand current affairs.</p>
  <div class="callout"><b>Study order:</b> Uttarakhand GK first (40 fact-based marks), then reasoning + computer, then Hindi grammar rules. Practise chapter-wise, then full OMR mocks.</div>
  <p><a class="btn" href="/">Start chapter-wise practice</a> <a class="btn btn2" href="/study-material">Read study material</a></p>"""),
 ("uksssc-pet-physical-test-marks","UKSSSC Police Constable PET: Ball Throw, Long Jump, Chin-Ups and 5 km Marks","UKSSSC PET marking explained: cricket ball throw 20, long jump 20, chin-ups 20, 5 km run 40, with minimum qualifying standards.","Physical Test",
  """<p>PST and PET come <b>before</b> the written exam and carry <b>100 marks</b>. Final merit is <b>25% PET + 75% written</b>, so physical marks directly move your rank.</p>
  <table><tr><th>Event</th><th>Marks</th><th>Minimum</th><th>Full marks</th></tr>
  <tr><td>Cricket ball throw</td><td>20</td><td>50 m = 10</td><td>70 m+ = 20</td></tr>
  <tr><td>Long jump</td><td>20</td><td>13 ft = 10</td><td>18 ft+ = 20</td></tr>
  <tr><td>Chin-ups</td><td>20</td><td>5 = 10</td><td>10 = 20</td></tr>
  <tr><td>5 km run</td><td>40</td><td>32–34 min = 24; slower than 34 is out</td><td>Under 24 min = 40</td></tr></table>
  <p>Male height minimum is <b>165 cm</b> (General/SC/OBC), chest <b>78.8 cm unexpanded / 83.8 cm expanded</b> with at least 5 cm expansion. Barely passing everything gives about 54/100; a solid performance (60 m throw, 15 ft jump, 8 chin-ups, 28 min run) gives about 76/100 — worth roughly 7 written questions in final merit.</p>
  <div class="callout"><b>Safe targets:</b> throw 58–60 m, jump 15 ft, chin-ups 8, 5 km under 29 minutes. Train running 4 days a week; never hard-run daily.</div>"""),
 ("uksssc-previous-paper-2025-breakdown","UKSSSC Police Constable Paper 3 August 2025: Breakdown and Answer Key","2025 UKSSSC Police Constable paper breakdown: section weightage, difficulty, repeat topics and the official revised answer key status.","Previous Papers",
  """<p>The 3 August 2025 Police Constable paper (Advt 65/2024) followed the same 20/40/40 structure. Difficulty split from the actual paper: <b>Easy 26, Medium 45, Hard 29</b>. Matching and statement questions increased, Garhwali/Kumaoni vocabulary was heavy, and the Uttarakhand Police Act 2007 alone carried 3 questions.</p>
  <p>The official <b>revised final answer key dated 29 December 2025</b> (sssc.uk.gov.in) supersedes the provisional key. Four questions were deleted and one question accepted two correct options — always check the revised key, not screenshots of the provisional one.</p>
  <h2>Repeat topics across papers</h2><p>Computer basics, sandhi/alankar, tippan/prarupan, district sex ratio, mountain passes, prayags and rivers repeat across the 2022 and 2025 papers.</p>
  <p><a class="btn" href="/previous-papers">Open paper breakdowns</a></p>"""),
 ("uttarakhand-gk-most-asked-topics","Uttarakhand GK Most-Asked Topics for UKSSSC: Rivers, Passes, Districts, Culture","High-yield Uttarakhand GK topics for UKSSSC Police Constable: borders, rivers and prayags, passes, glaciers, national parks, Census facts and culture.","Uttarakhand GK",
  """<p>Five districts share an international border: China — Uttarkashi, Chamoli, Pithoragarh (345 km); Nepal — Pithoragarh, Champawat, Udham Singh Nagar (275 km). <b>Pithoragarh is the only district bordering two countries.</b></p>
  <p>Census 2011 final values are a favourite exam trap: literacy <b>78.82%</b> (79.63% is the old provisional figure), population 1,00,86,292, density 189, sex ratio 963.</p>
  <h2>Revise these first</h2><p>Rivers and prayags, passes and glaciers, lakes and dams, national parks and wildlife sanctuaries, Katyuri/Chand/Panwar history, statehood movement dates, folk dances and fairs, tribes, temples, dialects and famous personalities.</p>
  <p><a class="btn" href="/study-material">Read 41 Uttarakhand GK chapters</a></p>"""),
 ("general-hindi-grammar-strategy","General Hindi 20 Marks Strategy: Sandhi, Alankar, Tippan and Dialect Vocabulary","How to score in UKSSSC General Hindi: grammar rules, Garhwali/Kumaoni vocabulary, tippan-prarupan and daily practice method.","General Hindi",
  """<p>Hindi is 20 marks and the most rule-based section. The 2025 paper leaned on <b>Garhwali/Kumaoni vocabulary</b> and official-Hindi terms, so dialect words are not optional.</p>
  <h2>Priority order</h2><p>Sandhi and samas, upsarg/pratyay, tatsam/tadbhav, synonyms/antonyms, one-word substitution, muhavare/lokoktiyan, alankar identification, vakya shuddhi, then tippan/prarupan/vigyapti formats and Rajbhasha/Devanagari facts.</p>
  <div class="callout">Practise Hindi questions in Hindi mode so terminology matches the actual paper exactly — सामान्य हिंदी, ऋणात्मक अंकन, राजभाषा, देवनागरी लिपि.</div>
  <p><a class="btn" href="/">Practise Hindi chapters</a></p>"""),
 ("daily-current-affairs-method","Daily Current Affairs for UKSSSC: 30-Minute Method and What Actually Gets Asked","A practical daily current-affairs routine for UKSSSC: Uttarakhand news, schemes, awards, appointments, sports and revision cycles.","Current Affairs",
  """<p>Current affairs questions favour <b>Uttarakhand schemes and appointments, national awards, Budget and government schemes, ISRO/science, sports medals and GI tags</b>. Random national politics rarely converts to questions.</p>
  <h2>30-minute daily method</h2><p>10 minutes Uttarakhand news, 10 minutes national (PIB, Hindu, Indian Express), 10 minutes revising yesterday's items and attempting a 10-question quiz. Mark important items and revise the month compilation before mocks.</p>
  <p>Our news portal pulls real feeds daily — The Hindu, Indian Express, Amar Ujala Uttarakhand, Dainik Jagran, BBC Hindi and PIB — organised day-wise with importance tags.</p>
  <p><a class="btn" href="/news">Read today's news</a> <a class="btn btn2" href="/current-affairs">Current affairs archive</a></p>"""),
 ("omr-mock-test-strategy","OMR Mock Strategy: Negative Marking, Attempt Order and the 65–70 Selection Zone","How to attempt the UKSSSC OMR paper: section order, guessing maths with −0.25, time splits and mock analysis.","Mock Tests",
  """<p>With <b>+1 / −0.25</b>, a blind guess among 4 options has expected value 0.25 − 0.75×0.25 = <b>+0.0625</b> — slightly positive, but only if you have eliminated nothing and time is free. Eliminating one option makes guessing clearly profitable.</p>
  <h2>Attempt order</h2><p>Uttarakhand GK first (fact recall, fast), Hindi second (rule-based), GK/GS last (reasoning takes time). Mark doubtful questions, finish the paper, then return to marked ones. Never spend over 90 seconds on one question in the first pass.</p>
  <p>Qualifying is 45%, but the selection zone in recent cycles sits around <b>65–70 written marks</b>. Analyse every mock: wrong chapter, silly mistake, or never studied — each needs a different fix.</p>
  <p><a class="btn" href="/mock-tests">Take a full OMR mock</a></p>"""),
 ("90-day-study-plan","90-Day UKSSSC Police Constable Study Plan: 6 Hours a Day","A realistic 90-day plan: Uttarakhand GK 2.5h, GK/GS 1.5h, Hindi 1h, MCQ revision 1h, Sunday mocks and PET running.","Study Plan",
  """<table><tr><th>Block</th><th>Time</th></tr><tr><td>Uttarakhand GK chapters</td><td>2.5 hours</td></tr>
  <tr><td>GK/GS + reasoning + computer</td><td>1.5 hours</td></tr><tr><td>General Hindi</td><td>1 hour</td></tr>
  <tr><td>MCQ practice + revision + current affairs</td><td>1 hour</td></tr></table>
  <p>First round finishes all chapters in about 4 weeks, second round is revision plus chapter tests, final month is full mocks every Sunday with analysis. Keep phone on DND, take a 10-minute break every 50 minutes, and never double up after a missed day.</p>
  <p>Physical training runs parallel: easy run, intervals, tempo and a long slow run across the week, with a timed 5 km every second Sunday.</p>
  <p><a class="btn" href="/">Track covered chapters</a></p>"""),
]
urls=[]
# Landing pages
landings=[
 ("mock-tests.html","UKSSSC Police Constable Mock Tests — Free OMR Practice Online","Full 100-question UKSSSC Police Constable OMR mocks (Hindi 20 + GK/GS 40 + Uttarakhand GK 40), sectional tests, −0.25 marking, instant analysis in English and Hindi.",
  """<div class="hero"><span class="tag">100Q • 2 Hours • OMR</span><h1>UKSSSC Police Constable Mock Tests</h1>
  <p class="lead">Full-length OMR mocks on the real pattern — General Hindi 20, GK/GS 40, Uttarakhand GK 40 — with +1 / −0.25 marking, section tabs, question palette, proctored timer and instant subject-wise analysis.</p>
  <a class="btn" href="/">Start Free Mock Test</a><a class="btn btn2" href="/previous-papers">Previous Papers</a></div>
  <div class="grid"><div class="card"><h3>Full Mock</h3><p>100 questions, 120 minutes, strict timer, auto-submit, result with cutoff-zone verdict.</p></div>
  <div class="card"><h3>Sectional Tests</h3><p>Hindi, GK/GS and Uttarakhand GK separately to fix weak sections.</p></div>
  <div class="card"><h3>Chapter Practice</h3><p>91 chapters, easy/medium/hard, hints and explanations from real notes.</p></div>
  <div class="card"><h3>Custom Builder</h3><p>Pick covered chapters, difficulty mix and strict timing; build your own test.</p></div></div>
  <h2>Why OMR practice matters</h2><p>The real exam is offline OMR. Palette states (answered, marked, visited), Save &amp; Next flow and negative-marking discipline are skills — practise them here before exam day.</p>"""),
 ("previous-papers.html","UKSSSC Previous Year Papers — 2025 & 2022 Police Constable with Answer Key","Real UKSSSC/UKPSC Police Constable previous papers with breakdown, difficulty analysis, official revised answer key and repeat topics.",
  """<div class="hero"><span class="tag">Real Papers • Official Key</span><h1>UKSSSC Previous Year Papers</h1>
  <p class="lead">Police Constable 3 August 2025 and 18 December 2022 papers with section breakdown, topic distribution, difficulty split and answer keys — honestly labelled by source.</p>
  <a class="btn" href="/">Attempt Previous Papers</a></div>
  <div class="grid"><div class="card"><h3>2025 Paper</h3><p>Easy 26 / Medium 45 / Hard 29. Official revised final key 29 Dec 2025, 4 deleted questions.</p></div>
  <div class="card"><h3>2022 Paper</h3><p>Easy 46 / Medium 38 / Hard 16. More direct recall than 2025.</p></div>
  <div class="card"><h3>Repeat Topics</h3><p>Computer basics, sandhi/alankar, tippan/prarupan, passes, prayags, rivers, sex-ratio districts.</p></div></div>
  <p>Read the full analysis: <a href="/blog/uksssc-previous-paper-2025-breakdown">2025 paper breakdown</a>.</p>"""),
 ("current-affairs.html","UKSSSC Current Affairs — Daily Day-Wise Archive with Important Tags","Day-wise current affairs for UKSSSC Police Constable from The Hindu, Indian Express, Amar Ujala, Jagran, BBC Hindi and PIB, with importance tags.",
  """<div class="hero"><span class="tag">Updated Daily • Real Feeds</span><h1>Daily Current Affairs for UKSSSC</h1>
  <p class="lead">Real news pulled daily from The Hindu, Indian Express, Amar Ujala Uttarakhand, Dainik Jagran, BBC Hindi and PIB — organised day-wise, important items tagged, English and Hindi.</p>
  <a class="btn" href="/news">Read Today's News</a><a class="btn btn2" href="/">Open CA Archive</a></div>
  <h2>What gets asked</h2><p>Uttarakhand schemes and appointments, awards, Budget, ISRO and science, sports, GI tags and government schemes. See the <a href="/blog/daily-current-affairs-method">30-minute daily method</a>.</p>"""),
 ("study-material.html","UKSSSC Study Material — 91 Chapters Notes, Uttarakhand GK, Hindi, GS","Chapter-wise UKSSSC notes for 91 chapters: Uttarakhand GK 41, General Hindi 8, Reasoning, History, Geography, Polity, Computer and Current Affairs.",
  """<div class="hero"><span class="tag">91 Chapters • English / हिन्दी</span><h1>UKSSSC Study Material</h1>
  <p class="lead">Complete chapter-wise notes with tables, flowcharts and exam traps — Uttarakhand GK 41 chapters, General Hindi, Reasoning, Indian History, Geography, Polity &amp; Economy, Computer Science and Current Affairs.</p>
  <a class="btn" href="/">Read Notes &amp; Practise</a></div>
  <div class="grid"><div class="card"><h3>Uttarakhand GK — 41</h3><p>Geography, history, culture, economy, administration and state current affairs.</p></div>
  <div class="card"><h3>General Hindi — 8</h3><p>Grammar, vocabulary, dialect words, tippan/prarupan with Devanagari examples.</p></div>
  <div class="card"><h3>GK/GS — 34</h3><p>Reasoning, history, geography, polity, economy and computer.</p></div>
  <div class="card"><h3>Flash Notes — 1,217</h3><p>One-liner revision cards for last-minute recall.</p></div></div>"""),
]
for path,title,desc,body in landings:
    urls.append(page(path,title,desc,f'<div class="crumb"><a href="/">Home</a> / {html.escape(title.split("—")[0])}</div>'+body))

# Blog index + articles
cards="".join(f'<div class="card"><span class="tag">{cat}</span><h3><a href="/blog/{slug}">{html.escape(t)}</a></h3><p>{html.escape(d)}</p><p class="meta">Updated {TODAY} • UKSSSC Police Constable</p></div>' for slug,t,d,cat,_ in ARTICLES)
urls.append(page("blog.html","UKSSSC Blog — Syllabus, PET, PYQ Analysis, Study Plans","UKSSSC Police Constable blog: syllabus, PET marks, previous paper analysis, Uttarakhand GK topics, Hindi strategy, current affairs method and study plans.",
 f'<div class="crumb"><a href="/">Home</a> / Blog</div><h1>UKSSSC Preparation Blog</h1><p class="lead">Syllabus, physical test, previous-paper analysis and study strategy — written from the real exam pattern, no fake cutoffs or invented data.</p><div class="grid">{cards}</div>'))
for slug,t,d,cat,body in ARTICLES:
    schema={"@context":"https://schema.org","@type":"Article","headline":t,"description":d,"datePublished":TODAY,"dateModified":TODAY,
      "author":{"@type":"Organization","name":"UKSSSC Practice Portal"},"publisher":{"@type":"Organization","name":"UKSSSC Practice Portal","logo":{"@type":"ImageObject","url":BASE+"/icons/icon-512.png"}},
      "mainEntityOfPage":BASE+"/blog/"+slug,"image":BASE+"/icons/icon-512.png"}
    urls.append(page(f"blog/{slug}.html",t+" | UKSSSC Practice Portal",d,
      f'<div class="crumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / {cat}</div><article class="article"><span class="tag">{cat}</span><h1>{html.escape(t)}</h1><p class="meta">Updated {TODAY} • English / हिन्दी portal</p>{body}</article>',schema,True))

# News page: static shell + real API fetch, designed portal
news_body="""<div class="crumb"><a href="/">Home</a> / News</div>
<h1>Uttarakhand &amp; India News for UKSSSC</h1>
<p class="lead">Real headlines pulled from The Hindu, Indian Express, Amar Ujala Uttarakhand, Dainik Jagran, BBC Hindi and PIB. Important exam items are tagged. Updated through the day.</p>
<p><button class="btn" id="refresh" type="button">Refresh News</button> <span class="meta" id="status">Loading latest news…</span></p>
<p><label>Filter <select id="imp"><option value="">All</option><option value="must">★ Important</option><option value="high">High</option><option value="medium">Medium</option></select></label>
<label>Language <select id="lang"><option value="">All</option><option value="en">English</option><option value="hi">हिन्दी</option></select></label></p>
<div class="newsgrid" id="grid"></div>
<noscript><p>Enable JavaScript for live headlines, or open the <a href="/current-affairs">current affairs archive</a>.</p></noscript>
<script>
const grid=document.getElementById('grid'),status=document.getElementById('status');let items=[];
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function render(){const imp=document.getElementById('imp').value,lang=document.getElementById('lang').value;
 const list=items.filter(x=>(!imp||x.importance===imp)&&(!lang||((/[\\u0900-\\u097F]/.test(x.title))===(lang==='hi')))).slice(0,60);
 grid.innerHTML=list.map(x=>`<article class="card news">${x.image?`<img loading="lazy" src="/api/img?u=${encodeURIComponent(x.image)}" alt="">`:''}
 <p class="meta">${esc(x.source)} • ${esc(String(x.pub_date).slice(0,10))} ${x.importance==='must'?'<span class="imp">★ IMPORTANT</span>':esc(x.importance||'')}</p>
 <h3><a href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.title)}</a></h3>
 ${x.summary?`<p>${esc(x.summary).slice(0,220)}…</p>`:''}<p><a href="${esc(x.link)}" target="_blank" rel="noopener">Read at source →</a></p></article>`).join('')
 ||'<p>No items match this filter yet. Try Refresh.</p>';
 status.textContent=items.length+' items loaded • '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata'})+' IST';}
async function load(refresh){status.textContent=refresh?'Refreshing from 9 feeds…':'Loading latest news…';
 try{const r=await fetch(refresh?'/api/ca-refresh':'/api/ca');const d=await r.json();items=d.items||[];render();if(!refresh&&d.lastUpdated&&Date.now()-new Date(d.lastUpdated).getTime()>2*3600*1000)load(true);}
 catch(e){status.textContent='Could not load news. Check connection and retry.';}}
document.getElementById('refresh').onclick=()=>load(true);
document.getElementById('imp').onchange=render;document.getElementById('lang').onchange=render;load(false);
</script>"""
urls.append(page("news.html","UKSSSC News Portal — Uttarakhand & India Daily Headlines","Live Uttarakhand and India news for UKSSSC aspirants from The Hindu, Indian Express, Amar Ujala, Jagran, BBC Hindi and PIB with important tags.",news_body))

# robots + sitemap
open(os.path.join(ROOT,"robots.txt"),"w").write(f"User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /login\nDisallow: /register\nDisallow: /reset-password\nSitemap: {BASE}/sitemap.xml\n")
allurls=[BASE+"/"]+urls
sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
for u in dict.fromkeys(allurls):
    pr="1.0" if u==BASE+"/" else "0.8"
    sm+=f"<url><loc>{u}</loc><lastmod>{TODAY}</lastmod><changefreq>daily</changefreq><priority>{pr}</priority></url>\n"
sm+="</urlset>\n"; open(os.path.join(ROOT,"sitemap.xml"),"w").write(sm)
print("generated",len(urls),"pages + robots + sitemap",len(allurls),"urls")
