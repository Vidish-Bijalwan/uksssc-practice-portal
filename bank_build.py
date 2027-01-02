#!/usr/bin/env python3
"""Merge bank-expansion lanes + fix existing + PYQ mix into data.json. Audit counts."""
import json, re, collections, os, random
ROOT=os.path.dirname(os.path.abspath(__file__))
random.seed(20270102)
d=json.load(open(f"{ROOT}/data.json"))
tax={s:set(chs) for s,chs in d['subjects'].items()}

REMAP={
 ('General Hindi','Notes Mock'):'Hindi Language and Rajbhasha',
 ('General Hindi','Dialects'):'Hindi Language and Rajbhasha',
 ('General Hindi','Shabd Bhed'):'Parts of Speech - Sangya, Sarvnam, Visheshan, Kriya',
 ('General Hindi','Kaal-Vachya'):'Ling, Vachan, Karak and Kaal',
 ('General Hindi','Vilom Shabd'):'Vocabulary - Tatsam, Tadbhav, Synonyms, Antonyms',
 ('General Hindi','Muhavare'):'Sentence Correction, Idioms, Alankar and Official Hindi',
 ('General Hindi','Alankar'):'Sentence Correction, Idioms, Alankar and Official Hindi',
 ('General Hindi','One-Word'):'Vocabulary - Tatsam, Tadbhav, Synonyms, Antonyms',
 ('General Hindi','Anekarthi'):'Vocabulary - Tatsam, Tadbhav, Synonyms, Antonyms',
 ('General Hindi','Word Origin'):'Vocabulary - Tatsam, Tadbhav, Synonyms, Antonyms',
 ('General Hindi','UK Dialects'):'Hindi Language and Rajbhasha',
 ('General Hindi','Deergh Sandhi'):'Sandhi',('General Hindi','Gun-Vriddhi'):'Sandhi',
 ('General Hindi','Yan-Ayadi'):'Sandhi',('General Hindi','Swar'):'Devanagari Script and Varnamala',
 ('General Hindi','Vyanjan'):'Devanagari Script and Varnamala',
 ('General Hindi','Vyanjan-Visarg'):'Devanagari Script and Varnamala',
 ('General Hindi','Sound Types'):'Devanagari Script and Varnamala',
 ('General Hindi','Samas Types'):'Sandhi',
 ('Polity Economy','Notes Mock'):'Constitution Basics and Preamble',
 ('Polity Economy','Amendments'):'Constitution Basics and Preamble',
 ('Polity Economy','Key Articles'):'Fundamental Rights, Duties and Directive Principles',
 ('Polity Economy','Writs'):'Judiciary of India',
 ('Polity Economy','Banking'):'Economy Basics, RBI and Banking',
 ('Uttarakhand GK','Notes Mock'):'Location and Extent of Uttarakhand',
 ('Uttarakhand GK','Geography Set'):'Location and Extent of Uttarakhand',
 ('Uttarakhand GK','Peaks'):'Relief Features of Uttarakhand',
 ('Uttarakhand GK','Passes'):'Relief Features of Uttarakhand',
 ('Uttarakhand GK','Glaciers'):'Relief Features of Uttarakhand',
 ('Uttarakhand GK','Relief Belts'):'Physiographic Division of Uttarakhand',
 ('Uttarakhand GK','Panch Prayag'):'Drainage System of Uttarakhand',
 ('Uttarakhand GK','Lakes'):'Drainage System of Uttarakhand',
 ('Uttarakhand GK','Other Rivers'):'Drainage System of Uttarakhand',
 ('Uttarakhand GK','Dams'):'Energy and Hydroelectricity',
 ('Uttarakhand GK','Fairs-Festivals'):'Tourism and Major Tourist Destinations in Uttarakhand',
 ('Uttarakhand GK','Folk Dance-Music'):'Tourism and Major Tourist Destinations in Uttarakhand',
 ('Uttarakhand GK','Food-Craft'):'Industries in Uttarakhand',
 ('Uttarakhand GK','Tribes'):'Ancient Tribes of Uttarakhand',
 ('Uttarakhand GK','Temples'):'Tourism and Major Tourist Destinations in Uttarakhand',
 ('Uttarakhand GK','Agriculture'):'Agriculture and Allied Sector in Uttarakhand',
 ('Uttarakhand GK','Languages'):'Ancient Tribes of Uttarakhand',
 ('Uttarakhand GK','District Extremes'):'Location and Extent of Uttarakhand',
 ('Uttarakhand GK','State Symbols'):'Basic Information of Uttarakhand Polity',
 ('Uttarakhand GK','Ancient'):'Ancient Dynasties of Uttarakhand',
 ('Geography','Crops by Soil'):'Climate, Monsoon and Soils of India',
 ('Geography','Major Dams'):'Rivers of India and Major Dams',
 ('Geography','Minerals'):'Agriculture, Minerals and Industries of India',
 ('Geography','Ports'):'India — Location, Neighbours, States and Extremes',
 ('Geography','Other North Rivers'):'Rivers of India and Major Dams',
 ('Geography','Cash Crops'):'Agriculture, Minerals and Industries of India',
 ('Geography','Energy'):'Agriculture, Minerals and Industries of India',
 ('Geography','Soil Types'):'Climate, Monsoon and Soils of India',
 ('Indian History','Early Mughals'):'Mughals and Marathas',
 ('Indian History','Bhakti-Sufi'):'Medieval India — Delhi Sultanate, Vijayanagara, Bhakti-Sufi',
 ('Indian History','Reform Movements'):'Revolt of 1857 and Socio-Religious Reform',
 ('Computer Science','Basic Formulas'):'Physics One-Liners',
 ('Computer Science','Chemistry-Bio'):'Chemistry One-Liners',
 ('Computer Science','Diseases'):'Biology and Human Body',
 ('Computer Science','Elements'):'Chemistry One-Liners',
 ('Computer Science','Memory'):'Computer Fundamentals',
 ('Computer Science','Space Firsts'):'Space, Defence and Science Organisations',
 ('Computer Science','File Basics'):'Computer Fundamentals',
 ('Computer Science','Physics Discoveries'):'Physics One-Liners',
 ('Computer Science','Vitamins'):'Biology and Human Body',
 ('Computer Science','Missiles'):'Space, Defence and Science Organisations',
 ('Current Affairs','Important Days - Must Revise'):'Daily Current Affairs Bulletin',
 ('Current Affairs','Sports 2026 - Major Winners'):'Sports',
 ('Current Affairs','Appointments and Office Holders 2026'):'Appointments',
 ('Current Affairs','ISRO and Space 2026'):'Daily Current Affairs Bulletin',
 ('Current Affairs','Nobel Prizes and Books 2026'):'Awards and Honours',
 ('Current Affairs','One-Liner Revision 2026'):'Monthly Compilation',
 ('Current Affairs','Current Affairs Capsule 2026'):'Monthly Compilation',
 ('Current Affairs','GI Tags of Uttarakhand'):'Uttarakhand Schemes',
 ('Current Affairs','Union Budget 2026-27'):'Monthly Compilation',
 ('Current Affairs','Uttarakhand Budget 2026-27'):'Uttarakhand Schemes',
}
def remap(q):
    if q['ch'] in tax.get(q['s'],set()): return q
    q['ch']=REMAP.get((q['s'],q['ch']), list(d['subjects'][q['s']])[0])
    return q

WEIRD=re.compile(r"Which option is correct for (.+?)\?$|As per the notes, which (?:is correct|of the following is correct) for (.+?)\?$|Which entry matches (.+?) in the notes\?$|As per the notes, what is (.+?) famous for\?$")
def fix_stem(q):
    m=WEIRD.search(q['q'].strip())
    if m:
        term=next(g for g in m.groups() if g).strip().strip("'")
        q['q']=f"Which of the following is correctly matched with '{term}'?"
        q['q_hi']=f"‘{term}’ के साथ सही मेल कौन-सा है?"
    q['q']=q['q'].replace(' is associated with which of the following?',' is related to which of the following?')
    return q

qs=[fix_stem(remap(q)) for q in d['questions']]
# dedupe existing by stem+answer
seen=set(); uniq=[]
for q in qs:
    k=(re.sub(r'\W+','',q['q'].lower()),tuple(sorted(str(x).lower() for x in q['o'])))
    if k in seen: continue
    seen.add(k); uniq.append(q)
print('existing after dedupe',len(uniq))
qs=uniq

# merge lanes
lane_files=['ukgk.json','hindi-reasoning.json','history-geography.json','polity-computer-ca.json']
added=0
for f in lane_files:
    p=f"{ROOT}/bank-expansion/{f}"
    if not os.path.exists(p): print('MISSING LANE',f); continue
    new=json.load(open(p)); n0=added
    for q in new:
        if q.get('s') not in tax or q.get('ch') not in tax[q['s']]: continue
        if len(q.get('o',[]))!=4 or len(set(map(lambda x:str(x).strip().lower(),q['o'])))<4: continue
        if not (0<=q.get('a',-1)<4): continue
        k=(re.sub(r'\W+','',q['q'].lower()),tuple(sorted(str(x).lower() for x in q['o'])))
        if k in seen: continue
        seen.add(k); qs.append(q); added+=1
    print(f,'added',added-n0,'of',len(new))

# PYQ mix: 2025 official revised key + 2022 Q21-100 key
pyq=json.load(open(f"{ROOT}/pyq-questions.json"))
key25=json.load(open(f"{ROOT}/pyq-2025-key.json"))['answers_set_A_only']
ans22='BCBAACAADADBDCDADBBCBCBDCBBDCABCDBDBCDDABADACCBBABCBDACDBAAADCCDCBDABCBDCDCBACDC'
def classify(text):
    t=text
    if re.search(r'उत्तराखण्ड|उत्तराखंड|गढ़वाल|कुमाऊँ|कुमाऊं|देहरादून|नैनीताल|अल्मोड़ा|चमोली|पिथौरागढ़|हरिद्वार|केदारनाथ|बदरीनाथ|गंगा|यमुना',t):
        return 'Uttarakhand GK','Important Personalities of Uttarakhand'
    if re.search(r'सन्धि|संधि|समास|उपसर्ग|प्रत्यय|पर्यायवाची|विलोम|मुहावरा|लोकोक्ति|अलंकार|वाक्य|शब्द|वर्ण|हिन्दी|हिंदी|कवि|कविता|उपन्यास|साहित्य',t):
        return 'General Hindi','Sentence Correction, Idioms, Alankar and Official Hindi'
    if re.search(r'कंप्यूटर|कम्प्यूटर|MS |इंटरनेट|ईमेल|सॉफ्टवेयर|हार्डवेयर',t):
        return 'Computer Science','Computer Fundamentals'
    if re.search(r'अनुच्छेद|संविधान|संसद|राष्ट्रपति|प्रधानमंत्री|न्यायालय|पंचायत|बैंक|रिजर्व|बजट|योजना',t):
        return 'Polity Economy','Constitution Basics and Preamble'
    if re.search(r'नदी|पर्वत|जिला|राजधानी|देश|महाद्वीप|महासागर|जलवायु|मिट्टी',t):
        return 'Geography','India — Location, Neighbours, States and Extremes'
    return 'Indian History','Freedom Movement 1885–1947'
pyq_added=0
for i,item in enumerate(pyq.get('p2025',[]),1):
    if not item: continue
    k=key25.get(str(i))
    if k not in 'ABCD' or len(k)!=1: continue
    s,ch=classify(item[0])
    q={'q':item[0],'o':item[1],'a':'ABCD'.index(k),'s':s,'ch':ch,'d':'medium',
       'src':'PYQ • Police Constable 3 Aug 2025 (official revised key)','q_hi':item[0],'o_hi':item[1],
       'exp':f"Previous year question — Police Constable exam, 3 August 2025. Correct answer: {item[1]['ABCD'.index(k)]}.",
       'exp_hi':f"विगत वर्ष का प्रश्न — पुलिस कांस्टेबल परीक्षा, 3 अगस्त 2025। सही उत्तर: {item[1]['ABCD'.index(k)]}।"}
    kk=(re.sub(r'\W+','',q['q'].lower()),tuple(sorted(str(x).lower() for x in q['o'])))
    if kk in seen: continue
    seen.add(kk); qs.append(q); pyq_added+=1
for i,item in enumerate(pyq.get('p2022',[]),1):
    if not item or i<21: continue
    k=ans22[i-21]
    s,ch=classify(item[0])
    q={'q':item[0],'o':item[1],'a':'ABCD'.index(k),'s':s,'ch':ch,'d':'medium',
       'src':'PYQ • Police Constable 18 Dec 2022','q_hi':item[0],'o_hi':item[1],
       'exp':f"Previous year question — Police Constable exam, 18 December 2022. Correct answer: {item[1]['ABCD'.index(k)]}.",
       'exp_hi':f"विगत वर्ष का प्रश्न — पुलिस कांस्टेबल परीक्षा, 18 दिसंबर 2022। सही उत्तर: {item[1]['ABCD'.index(k)]}।"}
    kk=(re.sub(r'\W+','',q['q'].lower()),tuple(sorted(str(x).lower() for x in q['o'])))
    if kk in seen: continue
    seen.add(kk); qs.append(q); pyq_added+=1
print('pyq added',pyq_added)

for i,q in enumerate(qs,1):
    q['id']=f"q{i:05d}"
    q.setdefault('exp',f"Correct answer: {q['o'][q['a']]}.")
    q.setdefault('exp_hi',f"सही उत्तर: {q['o_hi'][q['a']]}।" if q.get('o_hi') else q['exp'])
d['questions']=qs
json.dump(d,open(f"{ROOT}/data.json",'w'),ensure_ascii=False,separators=(',',':'))
print('TOTAL',len(qs),'size MB',round(os.path.getsize(f"{ROOT}/data.json")/1e6,2))
print('subjects',dict(collections.Counter(q['s'] for q in qs)))
c=collections.Counter((q['s'],q['ch']) for q in qs)
rows=[]
for s,chs in d['subjects'].items():
    for ch in chs: rows.append((c.get((s,ch),0),s,ch))
rows.sort()
print('chapters',len(rows),'min',rows[0],'max',rows[-1])
print('chapters <100:',sum(r[0]<100 for r in rows),'<50:',sum(r[0]<50 for r in rows))
for r in rows[:25]: print(r)
json.dump([{'count':r[0],'subject':r[1],'chapter':r[2]} for r in rows],open(f"{ROOT}/bank-expansion/counts.json",'w'),ensure_ascii=False,indent=1)
