const {Pool}=require('pg');const crypto=require('crypto');
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:3});
const q=(t,p)=>pool.query(t,p);
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function hashPw(pw,salt){return crypto.pbkdf2Sync(pw,salt,120000,32,'sha256').toString('hex')}
async function user(req){const t=(req.headers.authorization||'').replace('Bearer ','');if(!t)return null;
 const r=await q('SELECT u.id,u.email,u.name,u.role FROM uksssc_sessions s JOIN uksssc_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()',[sha(t)]);
 return r.rows[0]||null}
async function newSession(uid,days=90){const t=crypto.randomBytes(32).toString('hex');const d=[1,90].includes(days)?days:90;
 await q(`INSERT INTO uksssc_sessions(token_hash,user_id,expires_at) VALUES($1,$2,now()+interval '${d} days')`,[sha(t),uid]);return t}
const safeEq=(x,y)=>{try{return crypto.timingSafeEqual(Buffer.from(x),Buffer.from(y))}catch(e){return false}};

/* merge-never-overwrite: union progress, newer scalars win (mirrors client storage.js) */
function mergeStates(a,b){a=a||{};b=b||{};delete a.users;delete a.user;delete b.users;delete b.user;
 const newer=(b._updatedAt||0)>=(a._updatedAt||0)?b:a,older=newer===b?a:b;
 const out={...older,...newer};
 const union=(x,y)=>[...new Set([...(x||[]),...(y||[])])];
 out.notifRead=union(a.notifRead,b.notifRead);
 out._tomb={bookmarks:{},covered:{}};
 for(const k of['bookmarks','covered']){
  const tomb={...((a._tomb||{})[k]||{}),...((b._tomb||{})[k]||{})};
  for(const id in tomb)tomb[id]=Math.max(((a._tomb||{})[k]||{})[id]||0,((b._tomb||{})[k]||{})[id]||0);
  out._tomb[k]=tomb;
  out[k]=union(a[k],b[k]).filter(id=>{const t=tomb[id];if(!t)return true;
   return Math.max(((a._addTs||{})[k]||{})[id]||0,((b._addTs||{})[k]||{})[id]||0)>t});
 }
 out._addTs={bookmarks:{...((a._addTs||{}).bookmarks||{}),...((b._addTs||{}).bookmarks||{})},
             covered:{...((a._addTs||{}).covered||{}),...((b._addTs||{}).covered||{})}};
 const attKey=x=>x.id||[x.date,x.title,x.score,x.total,x.correct,x.wrong,(x.qids||[]).join(',')].join('|');
 const att=new Map();[...(older.attempts||[]),...(newer.attempts||[])].forEach(x=>att.set(attKey(x),x));
 out.attempts=[...att.values()].sort((x,y)=>(x.ts||0)-(y.ts||0)).slice(-1000);
 const maxMap=(x,y)=>{const o={...(x||{})};for(const k in(y||{}))o[k]=Math.max(+o[k]||0,+y[k]||0);return o};
 out.days=maxMap(a.days,b.days);out.mins=maxMap(a.mins,b.mins);
 out.bestStreak=Math.max(a.bestStreak||0,b.bestStreak||0);
 const tsMap=(x,y,ax,by)=>{const o={},ts={};new Set([...Object.keys(x||{}),...Object.keys(y||{})]).forEach(k=>{
  const ta=(ax||{})[k]||0,tb=(by||{})[k]||0;
  if(tb>=ta&&y&&k in y){o[k]=y[k];ts[k]=tb}else if(x&&k in x){o[k]=x[k];ts[k]=ta}});return[o,ts]};
 [out.flashStats,out._flashTs]=tsMap(a.flashStats,b.flashStats,a._flashTs,b._flashTs);
 [out.seenQ,out._seenTs]=tsMap(a.seenQ,b.seenQ,a._seenTs,b._seenTs);
 out.docs={...(a.docs||{}),...(b.docs||{})};
 for(const k in out.docs)out.docs[k]=!!((a.docs||{})[k]||(b.docs||{})[k]);
 out._v=2;out._updatedAt=Math.max(a._updatedAt||0,b._updatedAt||0);
 return out}


/* ---- analytics + admin CRM (privacy: no IP, no name/email in analytics) ---- */
const ADMIN_EMAILS=(process.env.ADMIN_EMAILS||'vidishofficial@gmail.com').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
const isAdmin=u=>!!u&&(u.role==='admin'||ADMIN_EMAILS.includes(String(u.email||'').toLowerCase()));
let __schemaReady=false;
async function ensureSchema(){if(__schemaReady)return;
 await q(`CREATE TABLE IF NOT EXISTS uksssc_analytics(id BIGSERIAL PRIMARY KEY,event_id TEXT UNIQUE,ts TIMESTAMPTZ NOT NULL DEFAULT now(),day DATE NOT NULL,path TEXT NOT NULL,event TEXT NOT NULL DEFAULT 'pageview',referrer_host TEXT NOT NULL DEFAULT '',device TEXT NOT NULL DEFAULT 'desktop',lang TEXT NOT NULL DEFAULT 'en',visitor_hash TEXT NOT NULL DEFAULT '')`);
 await q('CREATE INDEX IF NOT EXISTS uksssc_analytics_day_idx ON uksssc_analytics(day)');
 await q('CREATE INDEX IF NOT EXISTS uksssc_analytics_path_idx ON uksssc_analytics(path)');
 await q(`CREATE TABLE IF NOT EXISTS uksssc_complaints(id BIGSERIAL PRIMARY KEY,ts TIMESTAMPTZ NOT NULL DEFAULT now(),user_id BIGINT,category TEXT NOT NULL DEFAULT 'other',message TEXT NOT NULL,name TEXT NOT NULL DEFAULT '',email TEXT NOT NULL DEFAULT '',status TEXT NOT NULL DEFAULT 'open',visitor_hash TEXT NOT NULL DEFAULT '')`);
 await q(`CREATE TABLE IF NOT EXISTS uksssc_admin_audit(id BIGSERIAL PRIMARY KEY,ts TIMESTAMPTZ NOT NULL DEFAULT now(),admin_id BIGINT,action TEXT NOT NULL,detail TEXT NOT NULL DEFAULT '')`);
 await q(`CREATE TABLE IF NOT EXISTS uksssc_analytics_excluded(kind TEXT NOT NULL,hash TEXT NOT NULL,reason TEXT NOT NULL DEFAULT '',created_at TIMESTAMPTZ NOT NULL DEFAULT now(),last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),PRIMARY KEY(kind,hash))`);
 await q("ALTER TABLE uksssc_users ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user'").catch(()=>{});
 await q('ALTER TABLE uksssc_users ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ').catch(()=>{});
 await q('ALTER TABLE uksssc_users ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMPTZ').catch(()=>{});
 __schemaReady=true}
const istDay=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
/* Owner/testing exclusion: raw IP is never stored. Only an HMAC of the IP and
   the already-hashed anonymous visitor id are kept in the exclusion table. */
const hmac=s=>crypto.createHmac('sha256',process.env.ANALYTICS_HASH_SECRET||process.env.DATABASE_URL||'uksssc').update(s).digest('hex');
const clientIpHash=req=>{const raw=String(req.headers['x-forwarded-for']||req.headers['x-real-ip']||'').split(',')[0].trim();
 return raw?hmac('uksssc-ip:'+raw):''};
const hasOptOutCookie=req=>/(?:^|;\s*)uksssc_analytics_optout=1(?:;|$)/.test(String(req.headers.cookie||''));
async function registerExclusion(kind,hash,reason){if(!hash)return;
 await q(`INSERT INTO uksssc_analytics_excluded(kind,hash,reason) VALUES($1,$2,$3)
  ON CONFLICT(kind,hash) DO UPDATE SET last_seen_at=now(),reason=EXCLUDED.reason`,[kind,hash,reason])}
async function isExcluded(vid,ipHash){
 const r=await q(`SELECT 1 FROM uksssc_analytics_excluded WHERE (kind='visitor' AND hash=$1) OR (kind='ip' AND hash=$2) LIMIT 1`,[vid||'',ipHash||'']);
 return !!r.rows[0]}
async function trafficSummary(days){days=[7,30,90].includes(+days)?+days:30;
 const since=`(now() AT TIME ZONE 'Asia/Kolkata')::date - ${days-1}`;
 const tot=await q(`SELECT count(*) FILTER(WHERE event='pageview')::int pv,count(DISTINCT visitor_hash) FILTER(WHERE event='pageview' AND visitor_hash<>'')::int visitors,
  count(*) FILTER(WHERE event='pageview' AND day=(now() AT TIME ZONE 'Asia/Kolkata')::date)::int today_pv,
  count(DISTINCT visitor_hash) FILTER(WHERE event='pageview' AND visitor_hash<>'' AND day=(now() AT TIME ZONE 'Asia/Kolkata')::date)::int today_visitors
  FROM uksssc_analytics WHERE day>=${since} AND path<>'/app/admin' AND visitor_hash NOT IN (SELECT hash FROM uksssc_analytics_excluded WHERE kind='visitor')`);
 const daily=await q(`SELECT d::date::text AS "day",count(a.id) FILTER(WHERE a.event='pageview')::int pv,count(DISTINCT a.visitor_hash) FILTER(WHERE a.event='pageview' AND a.visitor_hash<>'')::int visitors
  FROM generate_series(${since},(now() AT TIME ZONE 'Asia/Kolkata')::date,'1 day') d LEFT JOIN uksssc_analytics a ON a.day=d::date AND a.path<>'/app/admin' AND a.visitor_hash NOT IN (SELECT hash FROM uksssc_analytics_excluded WHERE kind='visitor') GROUP BY d ORDER BY d`);
 const top=await q(`SELECT path,count(*)::int pv,count(DISTINCT visitor_hash)::int visitors FROM uksssc_analytics WHERE event='pageview' AND path<>'/app/admin' AND visitor_hash NOT IN (SELECT hash FROM uksssc_analytics_excluded WHERE kind='visitor') AND day>=${since} GROUP BY path ORDER BY pv DESC LIMIT 15`);
 const refs=await q(`SELECT referrer_host host,count(*)::int pv FROM uksssc_analytics WHERE event='pageview' AND path<>'/app/admin' AND visitor_hash NOT IN (SELECT hash FROM uksssc_analytics_excluded WHERE kind='visitor') AND day>=${since} AND referrer_host<>'' GROUP BY referrer_host ORDER BY pv DESC LIMIT 10`);
 const devs=await q(`SELECT device,count(*)::int pv FROM uksssc_analytics WHERE event='pageview' AND path<>'/app/admin' AND visitor_hash NOT IN (SELECT hash FROM uksssc_analytics_excluded WHERE kind='visitor') AND day>=${since} GROUP BY device ORDER BY pv DESC`);
 const langs=await q(`SELECT lang,count(*)::int pv FROM uksssc_analytics WHERE event='pageview' AND path<>'/app/admin' AND visitor_hash NOT IN (SELECT hash FROM uksssc_analytics_excluded WHERE kind='visitor') AND day>=${since} GROUP BY lang ORDER BY pv DESC`);
 const evs=await q(`SELECT event,count(*)::int n FROM uksssc_analytics WHERE day>=${since} AND path<>'/app/admin' AND visitor_hash NOT IN (SELECT hash FROM uksssc_analytics_excluded WHERE kind='visitor') GROUP BY event ORDER BY n DESC`);
 return{days,totals:tot.rows[0],daily:daily.rows,topPages:top.rows,referrers:refs.rows,devices:devs.rows,langs:langs.rows,events:evs.rows}}
const csvCell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
const toCSV=(rows,cols)=>'\ufeff'+[cols.join(','),...rows.map(r=>cols.map(c=>csvCell(r[c])).join(','))].join('\n');

module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const action=(req.query&&req.query.action)||'';
 let body={};try{body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{})}catch(e){}
 try{
  await q('ALTER TABLE uksssc_users ADD COLUMN IF NOT EXISTS recovery_hash TEXT').catch(()=>{});
  await q('ALTER TABLE uksssc_state ADD COLUMN IF NOT EXISTS version BIGINT DEFAULT 0').catch(()=>{});
  if(action==='img'){const u=String(req.query.u||'');
   if(!/^https?:\/\//.test(u)||/localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\./.test(u))return res.status(400).json({error:'bad url'});
   try{const r=await fetch(u,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(10000)});
    const ct=r.headers.get('content-type')||'';
    if(!r.ok||!ct.startsWith('image/'))return res.status(404).json({error:'not image'});
    const buf=Buffer.from(await r.arrayBuffer());
    if(buf.length>4000000)return res.status(413).json({error:'too large'});
    res.setHeader('Content-Type',ct);res.setHeader('Cache-Control','public,max-age=86400');
    return res.status(200).send(buf)}catch(e){return res.status(502).json({error:'fetch failed'})}}

  if(action==='track'&&req.method==='POST'){
   const ua=String(req.headers['user-agent']||'');
   if(/bot|crawler|spider|headless|lighthouse|pingdom|uptime/i.test(ua))return res.json({ok:true,skipped:'bot'});
   await ensureSchema();
   let path=String(body.path||'/').split('?')[0].slice(0,160);
   if(!/^\/[A-Za-z0-9\-_\/]*$/.test(path))path='/other';
   const event=['pageview','test_start','test_submit','register','login','complaint'].includes(body.event)?body.event:'pageview';
   let ref='';try{const h=new URL(String(body.referrer||'')).hostname.replace(/^www\./,'');if(h&&h!=='uksssc-practice-portal.vercel.app')ref=h.slice(0,80)}catch(e){}
   const device=['mobile','tablet','desktop'].includes(body.device)?body.device:'desktop';
   const lang=['en','hi'].includes(body.lang)?body.lang:'en';
   const vid=/^[A-Za-z0-9-]{16,64}$/.test(String(body.visitor||''))?sha('uksssc:'+body.visitor):'';
   const eid=/^[A-Za-z0-9-]{16,64}$/.test(String(body.eventId||''))?String(body.eventId):null;
   const ipHash=clientIpHash(req);
   const tu=await user(req).catch(()=>null);
   if(isAdmin(tu)||body.optOut===true||hasOptOutCookie(req)){
    const reason=isAdmin(tu)?'admin':'optout';
    await registerExclusion('visitor',vid,reason);
    await registerExclusion('ip',ipHash,reason);
    if(vid)await q('DELETE FROM uksssc_analytics WHERE visitor_hash=$1',[vid]);
    return res.json({ok:true,skipped:reason,excluded:true})}
   if(path==='/app/admin')return res.json({ok:true,skipped:'admin-page',excluded:true});
   if(await isExcluded(vid,ipHash))return res.json({ok:true,skipped:'excluded',excluded:true});
   await q('INSERT INTO uksssc_analytics(event_id,day,path,event,referrer_host,device,lang,visitor_hash) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT(event_id) DO NOTHING',
    [eid,istDay(),path,event,ref,device,lang,vid]);
   return res.json({ok:true})}
  if(action==='complaint'&&req.method==='POST'){
   if(body.hp)return res.json({ok:true});
   await ensureSchema();
   const msg=String(body.message||'').trim().slice(0,2000);
   if(msg.length<5)return res.status(400).json({error:'Please describe the issue (5+ characters)'});
   const cat=['test','ui','content','current-affairs','login','other'].includes(body.category)?body.category:'other';
   const vid=/^[A-Za-z0-9-]{16,64}$/.test(String(body.visitor||''))?sha('uksssc:'+body.visitor):'';
   const cu0=await user(req).catch(()=>null);
   if(isAdmin(cu0)||body.optOut===true||hasOptOutCookie(req)||await isExcluded(vid,clientIpHash(req)))
    return res.json({ok:true,skipped:'excluded',excluded:true});
   if(vid){const c=await q("SELECT count(*)::int n FROM uksssc_complaints WHERE visitor_hash=$1 AND ts>now()-interval '1 hour'",[vid]);
    if(c.rows[0].n>=5)return res.status(429).json({error:'Too many reports in an hour. Please try later.'})}
   const cu=await user(req).catch(()=>null);
   const r=await q('INSERT INTO uksssc_complaints(user_id,category,message,name,email,visitor_hash) VALUES($1,$2,$3,$4,$5,$6) RETURNING id',
    [cu?cu.id:null,cat,msg,String(body.name||'').trim().slice(0,60),String(body.email||'').trim().toLowerCase().slice(0,120),vid]);
   return res.json({ok:true,id:+r.rows[0].id})}

  if(action==='leaderboard'){
   const me=await user(req).catch(()=>null);
   const period=['today','week','month','all'].includes(req.query.period)?req.query.period:'all';
   const days={today:1,week:7,month:30,all:36500}[period];
   const cutoff=Date.now()-days*86400000;
   const r=await q(`SELECT u.id,u.name,st.state FROM uksssc_users u LEFT JOIN uksssc_state st ON st.user_id=u.id
    WHERE u.email NOT LIKE '%@example.com' AND u.email NOT LIKE '%@example.org' AND u.email NOT LIKE '%@test.local'`);
   const rows=r.rows.map(u=>{
    const at=((u.state||{}).attempts||[]).filter(a=>(a.ts||new Date(a.date||0).getTime()||0)>=cutoff);
    const answered=at.reduce((n,a)=>n+(+a.answered||(+a.correct||0)+(+a.wrong||0)),0);
    const correct=at.reduce((n,a)=>n+(+a.correct||0),0);
    const xp=answered*2+at.length*50;
    const best=at.length?Math.max(...at.map(a=>a.total?Math.round((+a.score||0)/a.total*100):0)):0;
    const streak=(()=>{const d=(u.state||{}).days||{};let n=0;const t=new Date();for(let i=0;i<365;i++){const k=new Date(t-i*86400000).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});if(d[k])n++;else if(i>0)break}return n})();
    return{id:u.id,name:String(u.name||'Candidate').slice(0,40),xp,tests:at.length,answered,accuracy:answered?Math.round(correct/answered*100):0,best,streak};
   }).filter(x=>x.tests>0||x.xp>0).sort((a,b)=>b.xp-a.xp||b.accuracy-a.accuracy||b.tests-a.tests);
   rows.forEach((x,i)=>{x.rank=i+1;x.me=!!me&&x.id===me.id;delete x.id});
   return res.json({ok:true,period,total:rows.length,updatedAt:Date.now(),rows:rows.slice(0,100),me:rows.find(x=>x.me)||null});
  }
  if(action==='health'){await q('SELECT 1');return res.json({ok:true,db:true})}
  if(action==='register'||action==='login'){
   const email=String(body.email||'').trim().toLowerCase(),pw=String(body.password||''),name=String(body.name||'').trim();
   if(!email||pw.length<6)return res.status(400).json({error:'Email and 6+ character password required'});
   if(action==='register'&&!name)return res.status(400).json({error:'Name is required'});
   let r=await q('SELECT * FROM uksssc_users WHERE email=$1',[email]);
   if(action==='register'&&!r.rows[0]){const salt=crypto.randomBytes(16).toString('hex');
    await ensureSchema().catch(()=>{});r=await q('INSERT INTO uksssc_users(email,name,pass_hash,salt,created_at,last_login_at,role) VALUES($1,$2,$3,$4,now(),now(),$5) RETURNING *',[email,name,hashPw(pw,salt),salt,ADMIN_EMAILS.includes(email)?'admin':'user']);
    if(body.state)await q('INSERT INTO uksssc_state(user_id,state) VALUES($1,$2) ON CONFLICT(user_id) DO NOTHING',[r.rows[0].id,JSON.stringify(body.state)]);
   }else if(action==='register'&&r.rows[0])return res.status(409).json({error:'Account already exists. Login instead.'});
   else if(!r.rows[0])return res.status(401).json({error:'Invalid email or password.'});
   const u=r.rows[0];
   if(!safeEq(hashPw(pw,u.salt),u.pass_hash))return res.status(401).json({error:'Invalid email or password.'});
   let recoveryCode=null;
   if(action==='register'&&!u.recovery_hash){recoveryCode=crypto.randomBytes(8).toString('hex').toUpperCase().replace(/(.{4})(?=.)/g,'$1-');
    await q('UPDATE uksssc_users SET recovery_hash=$2 WHERE id=$1',[u.id,sha(recoveryCode.replace(/-/g,''))])}
   await ensureSchema().catch(()=>{});await q('UPDATE uksssc_users SET last_login_at=now(),role=CASE WHEN $2 THEN \'admin\' ELSE role END WHERE id=$1',[u.id,ADMIN_EMAILS.includes(email)]).catch(()=>{});const token=await newSession(u.id,body.remember===false?1:90);
   const st=await q('SELECT state,version FROM uksssc_state WHERE user_id=$1',[u.id]);
   return res.json({token,recoveryCode,user:{name:u.name,email:u.email,role:(u.role==='admin'||ADMIN_EMAILS.includes(email))?'admin':'user'},state:st.rows[0]?st.rows[0].state:null,stateVersion:st.rows[0]?+st.rows[0].version||0:0});
  }

  if(action==='ca'||action==='ca-refresh'||action==='cron-ca'){
   await q('ALTER TABLE uksssc_ca ADD COLUMN IF NOT EXISTS image TEXT').catch(()=>{});
   await q('ALTER TABLE uksssc_ca ADD COLUMN IF NOT EXISTS summary TEXT').catch(()=>{});
   await q("UPDATE uksssc_ca SET image='' WHERE image LIKE '%indian-emblem%' OR image LIKE '%og-image.png%' OR image LIKE '%fav-icon%'").catch(()=>{});
   let added,feedStats;
   if(action!=='ca'){
    const feeds=[['The Hindu','https://www.thehindu.com/news/national/feeder/default.rss'],['The Hindu States','https://www.thehindu.com/news/national/other-states/feeder/default.rss'],['Indian Express','https://indianexpress.com/section/india/feed/'],['Amar Ujala Uttarakhand','https://www.amarujala.com/rss/uttarakhand.xml'],['Amar Ujala','https://www.amarujala.com/rss/breaking-news.xml'],['Dainik Jagran','https://rss.jagran.com/rss/news/national.xml'],['BBC Hindi','https://feeds.bbci.co.uk/hindi/rss.xml'],['PIB','https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3&reg=3'],['PIB Hindi','https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=2&Regid=3&reg=3']];
    const must=/uttarakhand|dehradun|award|padma|budget|scheme|yojana|isro|olympic|medal|appoint|governor|chief minister|cabinet|gi tag|unesco|world cup|उत्तराखंड|देहरादून|पुरस्कार|पद्म|बजट|योजना|इसरो|ओलंपिक|पदक|नियुक्ति|राज्यपाल|मुख्यमंत्री|मंत्रिमंडल/i;
    const high=/india|government|minister|supreme court|election|railway|defence|army|police|exam|recruit|भारत|सरकार|मंत्री|सुप्रीम कोर्ट|चुनाव|रेलवे|रक्षा|सेना|पुलिस|परीक्षा|भर्ती/i;
    added=0;feedStats={};
    await Promise.all(feeds.map(async([src,url])=>{try{
      const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(12000)});
      const xml=await r.text();
      const items=[...xml.matchAll(/<item>[\s\S]*?<\/item>/g)].slice(0,40);feedStats[src]={seen:items.length,added:0};
      for(const m of items){const x=m[0];
        const pick=t=>{const mm=x.match(new RegExp('<'+t+'[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/'+t+'>'));return mm?mm[1].replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#0?39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim():''};
        const title=pick('title'),link=pick('link'),pd=pick('pubDate');
        if(!title||!link)continue;
        let desc=(pick('description')||pick('content:encoded')||'').replace(/\s+/g,' ').slice(0,600);
        let image='';
        const im=x.match(/<enclosure[^>]+url=["']([^"']+)["']/i)||x.match(/<media:content[^>]+url=["']([^"']+)["']/i)||x.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i)||x.match(/<img[^>]+src=["']([^"']+)["']/i);
        if(im)image=im[1].replace(/&amp;/g,'&');
        if((!image||!desc)&&/uttarakhand|award|budget|scheme|isro|medal|उत्तराखंड|पुरस्कार|बजट|योजना/i.test(title)){try{const pr=await fetch(link,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(3000)});
          const html=(await pr.text()).slice(0,250000);
          if(!image){const og=html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)||html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
           if(og)image=og[1].replace(/&amp;/g,'&')}
          if(!desc){const od=html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i)||html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
           if(od)desc=od[1].replace(/&amp;/g,'&').replace(/&#0?39;/g,"'").slice(0,600)}}catch(e){}}
        image=image.replace(/^https:\/(?!\/)/,'https://');
        if(/indian-emblem|og-image\.png|fav-icon|\/logo/i.test(image))image='';
        const date=pd?new Date(pd):new Date();if(isNaN(date))continue;const istDate=date.toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
        const imp=must.test(title)?'must':high.test(title)?'high':'medium';
        const ex=await q('SELECT id FROM uksssc_ca WHERE link=$1',[link.slice(0,600)]);const ins=await q('INSERT INTO uksssc_ca(title,link,source,pub_date,importance,image,summary) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(link) DO UPDATE SET image=COALESCE(NULLIF(EXCLUDED.image,\'\'),uksssc_ca.image),summary=COALESCE(NULLIF(EXCLUDED.summary,\'\'),uksssc_ca.summary) RETURNING id',
          [title.slice(0,400),link.slice(0,600),src,istDate,imp,image.slice(0,900),desc]);
        if(ins.rows[0]&&!ex.rows[0]){added++;feedStats[src].added++}
      }}catch(e){console.error(src,e.message);feedStats[src]={error:e.message}}}));
    if(action==='cron-ca')return res.json({ok:true,added,feedStats});
   }
   const r=await q('SELECT title,link,source,pub_date,importance,image,summary,fetched_at FROM uksssc_ca ORDER BY pub_date DESC,id DESC LIMIT 600');
   const counts={};r.rows.forEach(x=>{const d=new Date(x.pub_date).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});counts[d]=(counts[d]||0)+1});return res.json({items:r.rows,counts,added,feedStats,lastUpdated:r.rows.length?r.rows.reduce((a,x)=>x.fetched_at>a?x.fetched_at:a,r.rows[0].fetched_at):null,serverNow:Date.now()});
  }
  if(action==='reset-password'){
   const email=String(body.email||'').trim().toLowerCase(),code=String(body.code||'').replace(/[^A-Za-z0-9]/g,'').toUpperCase(),pw=String(body.password||'');
   if(!email||!code||pw.length<6)return res.status(400).json({error:'Email, recovery code and 6+ character new password required'});
   const r=await q('SELECT * FROM uksssc_users WHERE email=$1',[email]);
   if(!r.rows[0]||!r.rows[0].recovery_hash||!safeEq(sha(code),r.rows[0].recovery_hash))return res.status(401).json({error:'Invalid email or recovery code'});
   const salt=crypto.randomBytes(16).toString('hex');
   const newCode=crypto.randomBytes(8).toString('hex').toUpperCase().replace(/(.{4})(?=.)/g,'$1-');
   await q('UPDATE uksssc_users SET pass_hash=$2,salt=$3,recovery_hash=$4 WHERE id=$1',[r.rows[0].id,hashPw(pw,salt),salt,sha(newCode.replace(/-/g,''))]);
   await q('DELETE FROM uksssc_sessions WHERE user_id=$1',[r.rows[0].id]);
   return res.json({ok:true,recoveryCode:newCode})}
  const u=await user(req);if(!u)return res.status(401).json({error:'Login required'});

  if(action.startsWith('admin-')){
   await ensureSchema();
   if(!isAdmin(u))return res.status(403).json({error:'Admin access only'});
   if(u.role!=='admin')await q("UPDATE uksssc_users SET role='admin' WHERE id=$1",[u.id]).catch(()=>{});
   const audit=(a,d='')=>q('INSERT INTO uksssc_admin_audit(admin_id,action,detail) VALUES($1,$2,$3)',[u.id,a,String(d).slice(0,200)]).catch(()=>{});
   if(action==='admin-overview'){
    /* fail-soft per section: one bad query must never blank the whole CRM */
    const warnings=[];const soft=async(name,fallback,fn)=>{try{return await fn()}catch(e){console.error('admin-overview',name,e);warnings.push(name);return fallback}};
    const users=await soft('users',{total:0,new7:0,active_today:0,admins:0},async()=>(await q(`SELECT count(*)::int total,count(*) FILTER(WHERE created_at>now()-interval '7 days')::int new7,
     count(*) FILTER(WHERE last_login_at>(now() AT TIME ZONE 'Asia/Kolkata')::date)::int active_today,
     count(*) FILTER(WHERE role='admin')::int admins FROM uksssc_users WHERE email NOT ILIKE '%@example.com' AND email NOT ILIKE '%@example.org' AND email NOT ILIKE '%@test.local'`)).rows[0]);
    const att=await soft('attempts',{total:0,submitted:0,active:0},async()=>(await q(`SELECT count(*)::int total,count(*) FILTER(WHERE status='submitted')::int submitted,count(*) FILTER(WHERE status='active')::int active FROM uksssc_attempts a JOIN uksssc_users u ON u.id=a.user_id WHERE u.email NOT ILIKE '%@example.com' AND u.email NOT ILIKE '%@example.org' AND u.email NOT ILIKE '%@test.local'`)).rows[0]);
    const ca=await soft('ca',{total:0,latest:null},async()=>(await q(`SELECT count(*)::int total,max(pub_date)::text latest FROM uksssc_ca`)).rows[0]);
    const comp=await soft('complaints',{total:0,open:0},async()=>(await q(`SELECT count(*)::int total,count(*) FILTER(WHERE status='open')::int open FROM uksssc_complaints WHERE message NOT ILIKE '[verification]%' AND message NOT ILIKE '[test]%'`)).rows[0]);
    const excluded=await soft('excluded',{visitors:0,ips:0},async()=>(await q(`SELECT count(*) FILTER(WHERE kind='visitor')::int visitors,count(*) FILTER(WHERE kind='ip')::int ips FROM uksssc_analytics_excluded`)).rows[0]);
    const traffic=await soft('traffic',{days:30,totals:{pv:0,visitors:0,today_pv:0,today_visitors:0},daily:[],topPages:[],referrers:[],devices:[],langs:[],events:[]},()=>trafficSummary(req.query.days));
    return res.json({ok:true,admin:{name:u.name,email:u.email},users,attempts:att,ca,complaints:comp,traffic,excluded,warnings})}
   if(action==='admin-traffic')return res.json({ok:true,traffic:await trafficSummary(req.query.days)});
   if(action==='admin-users'){
    const search='%'+String(req.query.search||'').trim().toLowerCase().slice(0,80)+'%';
    const limit=Math.min(100,Math.max(1,+req.query.limit||50)),off=Math.max(0,+req.query.offset||0);
    const r=await q(`SELECT u.id,u.name,u.email,u.role,u.created_at,u.last_login_at,
     COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(st.state::jsonb->'attempts')='array' THEN st.state::jsonb->'attempts' ELSE '[]'::jsonb END),0)::int attempts,
     COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(st.state::jsonb->'covered')='array' THEN st.state::jsonb->'covered' ELSE '[]'::jsonb END),0)::int covered,
     COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(st.state::jsonb->'bookmarks')='array' THEN st.state::jsonb->'bookmarks' ELSE '[]'::jsonb END),0)::int bookmarks,
     (SELECT count(*)::int FROM uksssc_attempts a WHERE a.user_id=u.id AND a.status='submitted') server_submitted
     FROM uksssc_users u LEFT JOIN uksssc_state st ON st.user_id=u.id
     WHERE (lower(u.name) LIKE $1 OR lower(u.email) LIKE $1) AND u.email NOT ILIKE '%@example.com' AND u.email NOT ILIKE '%@example.org' AND u.email NOT ILIKE '%@test.local' ORDER BY u.id DESC LIMIT $2 OFFSET $3`,[search,limit,off]);
    const total=await q("SELECT count(*)::int n FROM uksssc_users WHERE (lower(name) LIKE $1 OR lower(email) LIKE $1) AND email NOT ILIKE '%@example.com' AND email NOT ILIKE '%@example.org' AND email NOT ILIKE '%@test.local'",[search]);
    return res.json({ok:true,users:r.rows,total:total.rows[0].n})}
   if(action==='admin-user'){
    const id=+req.query.id;if(!id)return res.status(400).json({error:'id required'});
    const r=await q('SELECT id,name,email,role,created_at,last_login_at FROM uksssc_users WHERE id=$1',[id]);
    if(!r.rows[0])return res.status(404).json({error:'User not found'});
    const st=await q('SELECT state,updated_at FROM uksssc_state WHERE user_id=$1',[id]);
    const state=(st.rows[0]&&st.rows[0].state)||{};
    const attempts=(Array.isArray(state.attempts)?state.attempts:[]).slice(-50).reverse().map(a=>({title:a.title||'Test',date:a.date||null,score:a.score??null,total:a.total??null,correct:a.correct??null,wrong:a.wrong??null}));
    const server=await q('SELECT id,title,status,created_at,submitted_at FROM uksssc_attempts WHERE user_id=$1 ORDER BY id DESC LIMIT 20',[id]).catch(()=>({rows:[]}));
    await audit('admin-user',id);
    return res.json({ok:true,user:r.rows[0],progress:{attempts:attempts.length,covered:(state.covered||[]).length,bookmarks:(state.bookmarks||[]).length,
     seen:Object.keys(state.seenQ||{}).length,studyDays:Object.keys(state.days||{}).length,updatedAt:st.rows[0]?st.rows[0].updated_at:null},attempts,serverAttempts:server.rows})}
   if(action==='admin-complaints'){
    const status=['open','in_progress','resolved'].includes(req.query.status)?req.query.status:null;
    const r=await q(`SELECT c.id,c.ts,c.category,c.message,c.name,c.email,c.status,u.name user_name,u.email user_email
     FROM uksssc_complaints c LEFT JOIN uksssc_users u ON u.id=c.user_id
     WHERE ($1::text IS NULL OR c.status=$1) AND c.message NOT ILIKE '[verification]%' AND c.message NOT ILIKE '[test]%' ORDER BY c.id DESC LIMIT 200`,[status]);
    return res.json({ok:true,complaints:r.rows})}
   if(action==='admin-complaint-status'&&req.method==='POST'){
    const status=['open','in_progress','resolved'].includes(body.status)?body.status:null;
    if(!status||!+body.id)return res.status(400).json({error:'id and valid status required'});
    await q('UPDATE uksssc_complaints SET status=$2 WHERE id=$1',[+body.id,status]);
    await audit('complaint-status',body.id+':'+status);
    return res.json({ok:true})}
   if(action==='admin-export'){
    const type=['users','traffic','complaints'].includes(req.query.type)?req.query.type:'users';let csv,name;
    if(type==='users'){const r=await q(`SELECT u.id,u.name,u.email,u.role,u.created_at,u.last_login_at,
      COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(st.state::jsonb->'attempts')='array' THEN st.state::jsonb->'attempts' ELSE '[]'::jsonb END),0)::int attempts,
      COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(st.state::jsonb->'covered')='array' THEN st.state::jsonb->'covered' ELSE '[]'::jsonb END),0)::int covered
      FROM uksssc_users u LEFT JOIN uksssc_state st ON st.user_id=u.id WHERE u.email NOT ILIKE '%@example.com' AND u.email NOT ILIKE '%@example.org' AND u.email NOT ILIKE '%@test.local' ORDER BY u.id`);
     csv=toCSV(r.rows,['id','name','email','role','created_at','last_login_at','attempts','covered']);name='uksssc-users.csv'}
    else if(type==='traffic'){const t=await trafficSummary(req.query.days);csv=toCSV(t.daily,['day','pv','visitors']);name='uksssc-traffic.csv'}
    else{const r=await q("SELECT id,ts,category,status,name,email,message FROM uksssc_complaints WHERE message NOT ILIKE '[verification]%' AND message NOT ILIKE '[test]%' ORDER BY id DESC LIMIT 1000");
     csv=toCSV(r.rows,['id','ts','category','status','name','email','message']);name='uksssc-complaints.csv'}
    await audit('export',type);
    res.setHeader('Content-Type','text/csv; charset=utf-8');
    res.setHeader('Content-Disposition','attachment; filename="'+name+'"');
    return res.status(200).send(csv)}
   return res.status(404).json({error:'Unknown admin action'})}

  if(action==='change-password'){
   const cur=String(body.current||''),pw=String(body.password||'');
   if(pw.length<6)return res.status(400).json({error:'New password must be 6+ characters'});
   const r=await q('SELECT * FROM uksssc_users WHERE id=$1',[u.id]);
   if(hashPw(cur,r.rows[0].salt)!==r.rows[0].pass_hash)return res.status(401).json({error:'Current password is wrong'});
   const salt=crypto.randomBytes(16).toString('hex');
   await q('UPDATE uksssc_users SET pass_hash=$2,salt=$3 WHERE id=$1',[u.id,hashPw(pw,salt),salt]);await q('DELETE FROM uksssc_sessions WHERE user_id=$1 AND token_hash<>$2',[u.id,sha((req.headers.authorization||'').replace('Bearer ',''))]);
   return res.json({ok:true})}
  if(action==='update-profile'){
   const name=String(body.name||'').trim().slice(0,60);if(!name)return res.status(400).json({error:'Name required'});
   await q('UPDATE uksssc_users SET name=$2 WHERE id=$1',[u.id,name]);
   return res.json({ok:true,user:{name,email:u.email}})}
  if(action==='recovery-code'){
   const code=crypto.randomBytes(8).toString('hex').toUpperCase().replace(/(.{4})(?=.)/g,'$1-');
   await q('UPDATE uksssc_users SET recovery_hash=$2 WHERE id=$1',[u.id,sha(code.replace(/-/g,''))]);
   return res.json({ok:true,recoveryCode:code})}
  if(action==='me'){const st=await q('SELECT state,version FROM uksssc_state WHERE user_id=$1',[u.id]);
   const at=await q("SELECT id,title,deadline,state FROM uksssc_attempts WHERE user_id=$1 AND status='active' ORDER BY created_at DESC LIMIT 1",[u.id]);
   return res.json({user:{name:u.name,email:u.email,role:isAdmin(u)?'admin':'user'},state:st.rows[0]?st.rows[0].state:null,stateVersion:st.rows[0]?+st.rows[0].version||0:0,activeAttempt:at.rows[0]||null,serverNow:Date.now()})}
  if(action==='logout'){await q('DELETE FROM uksssc_sessions WHERE token_hash=$1',[sha((req.headers.authorization||'').replace('Bearer ',''))]);return res.json({ok:true})}
  if(action==='state'&&req.method==='PUT'){if(JSON.stringify(body.state||{}).length>2000000)return res.status(413).json({error:'State too large'});
   const cur=await q('SELECT state,version FROM uksssc_state WHERE user_id=$1',[u.id]);
   if(!cur.rows[0]){const r=await q('INSERT INTO uksssc_state(user_id,state,updated_at,version) VALUES($1,$2,now(),1) ON CONFLICT(user_id) DO UPDATE SET state=EXCLUDED.state,updated_at=now(),version=uksssc_state.version+1 RETURNING version',[u.id,JSON.stringify(body.state||{})]);
    return res.json({ok:true,version:+r.rows[0].version})}
   const curVer=+cur.rows[0].version||0;
   if(body.baseVersion==null){ /* legacy client: merge server-side, never overwrite */
    const merged=mergeStates(cur.rows[0].state,body.state||{});
    const r=await q('UPDATE uksssc_state SET state=$2,updated_at=now(),version=version+1 WHERE user_id=$1 RETURNING version',[u.id,JSON.stringify(merged)]);
    return res.json({ok:true,version:+r.rows[0].version,merged:true})}
   if(+body.baseVersion!==curVer)return res.status(409).json({error:'Version conflict',state:cur.rows[0].state,version:curVer});
   const r=await q('UPDATE uksssc_state SET state=$2,updated_at=now(),version=version+1 WHERE user_id=$1 AND version=$3 RETURNING version',[u.id,JSON.stringify(body.state||{}),curVer]);
   if(!r.rows[0]){const c2=await q('SELECT state,version FROM uksssc_state WHERE user_id=$1',[u.id]);
    return res.status(409).json({error:'Version conflict',state:c2.rows[0].state,version:+c2.rows[0].version||0})}
   return res.json({ok:true,version:+r.rows[0].version})}
  if(action==='attempt-start'){
   await q("UPDATE uksssc_attempts SET status='abandoned' WHERE user_id=$1 AND status='active'",[u.id]);
   const mins=Math.min(240,Math.max(1,Math.round(+body.mins)||24));
   await q("UPDATE uksssc_attempts SET status='abandoned' WHERE user_id=$1 AND status='active'",[u.id]);
   const r=await q("INSERT INTO uksssc_attempts(user_id,title,deadline,state) VALUES($1,$2,now()+($3||' minutes')::interval,$4) RETURNING id,deadline",
    [u.id,String(body.title||'Test').slice(0,200),String(mins),JSON.stringify(body.state||{})]);
   return res.json({attemptId:r.rows[0].id,deadline:new Date(r.rows[0].deadline).getTime(),serverNow:Date.now()})}
  if(action==='attempt-sync'){
   const ex=await q("SELECT state,deadline FROM uksssc_attempts WHERE id=$1 AND user_id=$2 AND status='active'",[body.attemptId,u.id]);
   if(!ex.rows[0])return res.status(404).json({error:'Attempt not active'});
   if(((ex.rows[0].state||{})._ts||0)>((body.state||{})._ts||0))
    return res.json({ok:true,stale:true,deadline:new Date(ex.rows[0].deadline).getTime(),serverNow:Date.now()});
   const r=await q("UPDATE uksssc_attempts SET state=$3,warnings=$4 WHERE id=$1 AND user_id=$2 AND status='active' RETURNING deadline",
    [body.attemptId,u.id,JSON.stringify(body.state||{}),+body.warnings||0]);
   if(!r.rows[0])return res.status(404).json({error:'Attempt not active'});
   return res.json({ok:true,deadline:new Date(r.rows[0].deadline).getTime(),serverNow:Date.now()})}
  if(action==='attempts-list'){
   const r=await q("SELECT id,title,status,state,result,submitted_at,created_at FROM uksssc_attempts WHERE user_id=$1 AND status='submitted' ORDER BY submitted_at DESC NULLS LAST LIMIT 200",[u.id]);
   return res.json({ok:true,attempts:r.rows.map(x=>({serverId:x.id,title:x.title,submittedAt:x.submitted_at,state:x.state,result:x.result}))})}
  if(action==='attempt-submit'){
   const r=await q("UPDATE uksssc_attempts SET status='submitted',state=$3,warnings=$4,result=$5,submitted_at=now() WHERE id=$1 AND user_id=$2 AND status='active' RETURNING id",
    [body.attemptId,u.id,JSON.stringify(body.state||{}),+body.warnings||0,JSON.stringify(body.result||{})]);
   return res.json({ok:!!r.rows[0]})}
  return res.status(404).json({error:'Unknown action'});
 }catch(e){console.error(e);return res.status(500).json({error:'Server error'})}
};
