#!/usr/bin/env python3
"""UKSSSC portal bank expansion lane A: Uttarakhand GK.

Generates NEW questions programmatically from notes-data.json (TBL rows with
same-column distractors, B/S bold-fact cloze, timeline/barchart/river lines)
plus mapped flash facts from data.json. Output: ukgk.json (array).
Target 100 questions per chapter x 41 chapters. Does not touch data.json.
"""
import json, re, random, collections, os, sys

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
RNG = random.Random(20270102)
TARGET = 100

data = json.load(open(os.path.join(BASE, 'data.json')))
notes = json.load(open(os.path.join(BASE, 'notes-data.json')))['Uttarakhand GK']
CHAPTERS = data['subjects']['Uttarakhand GK']
EXISTING_STEMS = {re.sub(r'\W+', ' ', q['q'].lower()).strip() for q in data['questions']}

# ---------------------------------------------------------------- helpers
def clean(s):
    s = s.replace('*', '').strip()
    s = re.sub(r'\s+', ' ', s)
    return s.rstrip('.').strip()

def norm(s):
    return re.sub(r'\W+', ' ', s.lower()).strip()

META = re.compile(r'\b(exam|examination|notes|remember|trick|favourite|favorite|asked|revision|this chapter|you must|do not|don\'t|memory hook|one-liner|one liner)\b', re.I)

def bad_cell(s, maxlen=95):
    if not s or len(s) > maxlen or len(s) < 1:
        return True
    if s in ('-', '—', 'etc', 'Etc') or '?' in s or '|' in s:
        return True
    if META.search(s):
        return True
    return False

def type_class(s):
    t = s.strip()
    if re.fullmatch(r'[\d,]+(\.\d+)?', t):
        return 'number'
    if re.search(r'\b(1[0-9]{3}|20[0-9]{2})\b', t) and len(t) <= 42:
        return 'yearish'
    if '%' in t or 'percent' in t.lower():
        return 'percent'
    if re.search(r'\d', t):
        return 'numphrase'
    words = t.split()
    if words and all(w[0].isupper() or w in ('of', 'the', 'and', '-', '/') for w in words if w[0].isalpha()):
        return 'proper'
    return 'phrase'

def similar(ans, cand):
    """same type / length class guard"""
    if norm(ans) == norm(cand):
        return False
    na, nc = norm(ans), norm(cand)
    if len(na) > 3 and len(nc) > 3 and (na in nc or nc in na):
        return False
    la, lc = len(ans), len(cand)
    if lc < max(2, la * 0.32) or lc > la * 3.0 + 12:
        return False
    if re.search(r'\d', ans) and not re.search(r'\d', cand):
        return False
    if re.match(r'^(about\s+)?[\d,]', ans, re.I) and not re.match(r'^(about\s+)?[\d,]', cand, re.I):
        return False
    ta, tc = type_class(ans), type_class(cand)
    if ta in ('number', 'yearish', 'percent') and tc not in (ta, 'numphrase'):
        return False
    if ta == 'proper' and tc == 'phrase' and lc > la * 1.8:
        return False
    return True

def pick_distractors(ans, pools, n=3):
    """pools: list of lists in priority order. Returns list or None."""
    seen, out = {norm(ans)}, []
    for pool in pools:
        cands = [c for c in pool if norm(c) not in seen and not bad_cell(c) and similar(ans, c)]
        # prefer length-close candidates, with seeded jitter
        cands.sort(key=lambda c: abs(len(c) - len(ans)) + RNG.random() * 14)
        for c in cands:
            if len(out) >= n:
                break
            if any(norm(c) in norm(o) or norm(o) in norm(c) for o in out if len(norm(c)) > 3):
                continue
            out.append(c); seen.add(norm(c))
        if len(out) >= n:
            break
    if len(out) < n:
        # numeric perturbation fallback
        pert = perturb(ans)
        for c in pert:
            if norm(c) not in seen and len(out) < n:
                out.append(c); seen.add(norm(c))
    return out if len(out) == n else None

def perturb(ans):
    out = []
    m = re.fullmatch(r'([\d,]+(?:\.\d+)?)(\s*%|\s*percent)?', ans.strip())
    if m:
        v = float(m.group(1).replace(',', ''))
        suffix = m.group(2) or ''
        if 1000 <= v <= 2099 and v == int(v):  # year
            for d in (1, -1, 2, 5, -5, 10):
                out.append(str(int(v + d)))
        else:
            for f in (0.8, 1.25, 0.6, 1.5, 2, 0.5):
                nv = v * f
                out.append((str(int(nv)) if nv == int(nv) else f'{nv:.2f}'.rstrip('0').rstrip('.')) + suffix)
        RNG.shuffle(out)
    return out

# ------------------------------------------------------------- Hindi maps
HEADER_HI = [
    ('district', 'जिला'), ('where found', 'पाया जाने वाला स्थान'), ('location', 'स्थान'),
    ('place', 'स्थान'), ('headquarters', 'मुख्यालय'), ('known for', 'प्रसिद्धि का कारण'),
    ('famous for', 'प्रसिद्धि का कारण'), ('established', 'स्थापना वर्ष'), ('founded', 'स्थापना'),
    ('year', 'वर्ष'), ('date', 'तिथि'), ('period', 'अवधि'), ('reign', 'शासनकाल'),
    ('tenure', 'कार्यकाल'), ('height', 'ऊँचाई'), ('river', 'नदी'), ('origin', 'उद्गम'),
    ('capital', 'राजधानी'), ('full form', 'पूरा नाम'), ('meaning', 'अर्थ'),
    ('purpose', 'उद्देश्य'), ('work', 'कार्य'), ('function', 'कार्य'), ('role', 'भूमिका'),
    ('use', 'उपयोग'), ('note', 'विशेष बात'), ('importance', 'महत्त्व'),
    ('significance', 'महत्त्व'), ('feature', 'विशेषता'), ('example', 'उदाहरण'),
    ('population', 'जनसंख्या'), ('density', 'जनघनत्व'), ('literacy', 'साक्षरता'),
    ('sex ratio', 'लिंगानुपात'), ('share', 'हिस्सा'), ('figure', 'आँकड़ा'),
    ('capacity', 'क्षमता'), ('route', 'मार्ग'), ('connects', 'जोड़ने वाला स्थान'),
    ('main area', 'मुख्य क्षेत्र'), ('main centre', 'मुख्य केंद्र'), ('main crop', 'मुख्य फसल'),
    ('main produce', 'मुख्य उपज'), ('main mineral', 'मुख्य खनिज'), ('main vegetation', 'मुख्य वनस्पति'),
    ('main river', 'मुख्य नदी'), ('main point', 'मुख्य बिंदु'), ('main use', 'मुख्य उपयोग'),
    ('main work', 'मुख्य कार्य'), ('main function', 'मुख्य कार्य'), ('main evidence', 'मुख्य प्रमाण'),
    ('main district', 'मुख्य जिला'), ('region', 'क्षेत्र'), ('trait', 'विशेषता'),
    ('habitat', 'आवास'), ('source', 'स्रोत'), ('scientific name', 'वैज्ञानिक नाम'),
    ('name', 'नाम'), ('subject', 'विषय'), ('article', 'अनुच्छेद'), ('seats', 'सीटें'),
    ('party', 'दल'), ('chairman', 'अध्यक्ष'), ('head', 'प्रमुख'), ('level', 'स्तर'),
    ('type', 'प्रकार'), ('achievement', 'उपलब्धि'), ('contribution', 'योगदान'),
    ('aim', 'उद्देश्य'), ('leader', 'नेता'), ('founder', 'संस्थापक'), ('via', 'मार्ग'),
    ('goods', 'वस्तुएँ'), ('climate', 'जलवायु'), ('months', 'महीने'),
    ('special', 'विशेष बात'), ('key', 'मुख्य बात'), ('evidence', 'प्रमाण'),
    ('neighbour', 'पड़ोसी'), ('division', 'मंडल'), ('identity', 'पहचान'),
    ('status', 'स्थिति'), ('example areas', 'उदाहरण क्षेत्र'), ('companies', 'कंपनियाँ'),
    ('destinations', 'पर्यटन स्थल'), ('tributaries', 'सहायक नदियाँ'),
    ('winter seat', 'शीतकालीन स्थान'), ('sport', 'खेल'), ('removal', 'हटाने की प्रक्रिया'),
    ('created under', 'गठन का आधार'), ('conducted by', 'संचालन करने वाला'),
    ('who decides', 'निर्णय लेने वाला'), ('first holder', 'प्रथम पदाधिकारी'),
    ('chief minister formed', 'बने मुख्यमंत्री'), ('winning party', 'विजेता दल'),
    ('ruler defeated', 'पराजित शासक'), ('unifier', 'एकता लाने वाला'),
    ('medieval units', 'मध्यकालीन इकाइयाँ'), ('what it proves', 'इससे सिद्ध होने वाली बात'),
    ('best example', 'सर्वोत्तम उदाहरण'), ('local name', 'स्थानीय नाम'),
    ('number', 'संख्या'), ('for', 'के लिए'), ('details', 'विवरण'), ('answer', 'उत्तर'),
]
def header_hi(h):
    hl = h.lower()
    for k, v in HEADER_HI:
        if k in hl:
            return v
    return h

KEYTYPE_HI = [
    ('soil', 'मिट्टी'), ('peak', 'चोटी'), ('pass', 'दर्रा'), ('glacier', 'हिमनद'),
    ('river', 'नदी'), ('lake', 'झील'), ('district', 'जिला'), ('king', 'राजा'),
    ('ruler', 'शासक'), ('dynasty', 'वंश'), ('capital', 'राजधानी'), ('tribe', 'जनजाति'),
    ('tree', 'पेड़'), ('animal', 'पशु'), ('bird', 'पक्षी'), ('species', 'प्रजाति'),
    ('park', 'राष्ट्रीय उद्यान'), ('sanctuary', 'अभयारण्य'), ('crop', 'फसल'),
    ('fruit', 'फल'), ('mineral', 'खनिज'), ('project', 'परियोजना'), ('dam', 'बाँध'),
    ('highway', 'राजमार्ग'), ('airport', 'हवाई अड्डा'), ('bridge', 'पुल'),
    ('ropeway', 'रोपवे'), ('city', 'शहर'), ('town', 'कस्बा'), ('hill station', 'पहाड़ी स्थान'),
    ('place', 'स्थान'), ('region', 'क्षेत्र'), ('zone', 'क्षेत्र'), ('season', 'ऋतु'),
    ('body', 'संस्था'), ('court', 'न्यायालय'), ('law', 'कानून'), ('personality', 'व्यक्तित्व'),
    ('leader', 'नेता'), ('governor', 'राज्यपाल'), ('chief minister', 'मुख्यमंत्री'),
    ('commissioner', 'आयुक्त'), ('movement', 'आंदोलन'), ('event', 'घटना'),
    ('incident', 'घटना'), ('milestone', 'मील का पत्थर'), ('organisation', 'संगठन'),
    ('organization', 'संगठन'), ('institution', 'संस्था'), ('scheme', 'योजना'),
    ('industry', 'उद्योग'), ('estate', 'औद्योगिक क्षेत्र'), ('sector', 'क्षेत्र'),
    ('product', 'उत्पाद'), ('valley', 'घाटी'), ('bugyal', 'बुग्याल'), ('dham', 'धाम'),
    ('prayag', 'प्रयाग'), ('waterfall', 'झरना'), ('site', 'स्थल'), ('inscription', 'अभिलेख'),
    ('people', 'जनसमूह'), ('route', 'मार्ग'), ('type', 'प्रकार'), ('feature', 'विशेषता'),
    ('category', 'श्रेणी'), ('group', 'समूह'), ('indicator', 'संकेतक'), ('tier', 'स्तर'),
    ('service', 'सेवा'), ('facility', 'सुविधा'), ('forum', 'मंच'), ('post', 'पद'),
    ('article', 'अनुच्छेद'), ('election', 'चुनाव'), ('constituency', 'निर्वाचन क्षेत्र'),
    ('direction', 'दिशा'), ('symbol', 'प्रतीक'), ('activity', 'गतिविधि'),
    ('attraction', 'आकर्षण'), ('phase', 'चरण'), ('power', 'शक्ति'), ('source', 'स्रोत'),
    ('part of village', 'गाँव का भाग'), ('ancient name', 'प्राचीन नाम'),
    ('finance commission', 'वित्त आयोग'), ('station', 'स्टेशन'), ('terminal', 'टर्मिनल'),
    ('range', 'पर्वत श्रेणी'), ('massif', 'पर्वत समूह'), ('produce', 'उपज'),
    ('situation', 'स्थिति'), ('point', 'बिंदु'), ('fact', 'तथ्य'),
    ('tributary', 'सहायक नदी'), ('waterfall', 'झरना'), ('spring', 'झरना'),
    ('dam / project', 'बाँध परियोजना'), ('sanctuary / area', 'अभयारण्य'),
    ('organisation / event', 'संगठन'), ('body / post', 'संस्था'),
    ('district / town', 'जिला'), ('airport or airstrip', 'हवाई अड्डा'),
    ('scheme or institution', 'योजना'), ('communication service', 'संचार सेवा'),
    ('irrigation source', 'सिंचाई स्रोत'), ('forest produce', 'वन उपज'),
    ('health indicator', 'स्वास्थ्य संकेतक'), ('social indicator', 'सामाजिक संकेतक'),
    ('main river', 'मुख्य नदी'), ('metallic mineral', 'धात्विक खनिज'),
    ('gi product', 'GI उत्पाद'), ('rail terminal', 'रेल स्टेशन'),
    ('education fact', 'शिक्षा तथ्य'), ('chipko fact', 'चिपको तथ्य'),
    ('question', 'प्रश्न'), ('dynasty/power', 'वंश'),
]
def keytype_hi(h):
    hl = h.lower()
    for k, v in KEYTYPE_HI:
        if k in hl:
            return v
    return h

# ------------------------------------------------------------- templates
def fwd_question(key, header):
    """returns (q, q_hi) for key -> value under header"""
    h = header.lower()
    if h == 'district' or h == 'districts' or h.endswith('district'):
        return (f'In which district is {key} located?',
                f'{key} किस जिले में स्थित है?')
    if 'where found' in h:
        return (f'Where is {key} found?', f'{key} कहाँ पाया जाता है?')
    if h in ('location', 'place') or h.endswith(' place'):
        return (f'Where is {key} located?', f'{key} कहाँ स्थित है?')
    if 'headquarters' in h:
        return (f'Where is the headquarters of {key}?', f'{key} का मुख्यालय कहाँ है?')
    if 'known for' in h or 'famous for' in h:
        return (f'What is {key} known for?', f'{key} किसके लिए प्रसिद्ध है?')
    if 'established' in h:
        return (f'In which year was {key} established?', f'{key} की स्थापना किस वर्ष हुई?')
    if h == 'founded':
        return (f'When was {key} founded?', f'{key} की स्थापना कब हुई?')
    if h == 'year' or h.startswith('year'):
        return (f'In which year did {key} take place?' if False else f'What is the year of {key}?',
                f'{key} का वर्ष क्या है?')
    if h == 'date':
        return (f'On which date did {key} take place?', f'{key} किस तिथि को हुआ?')
    if 'reign' in h:
        return (f'What was the reign period of {key}?', f'{key} का शासनकाल क्या था?')
    if 'tenure' in h:
        return (f'What was the tenure of {key}?', f'{key} का कार्यकाल क्या था?')
    if 'period' in h:
        return (f'What was the period of {key}?', f'{key} की अवधि क्या थी?')
    if 'height' in h:
        return (f'What is the height of {key}?', f'{key} की ऊँचाई कितनी है?')
    if h == 'river':
        return (f'{key} is situated on which river?', f'{key} किस नदी पर स्थित है?')
    if 'river originating' in h:
        return (f'Which river originates from {key}?', f'{key} से कौन-सी नदी निकलती है?')
    if 'joins kali at' in h:
        return (f'The {key} joins the Kali river at which place?', f'{key} काली नदी से किस स्थान पर मिलती है?')
    if 'origin' in h:
        return (f'Where does {key} originate?', f'{key} का उद्गम कहाँ है?')
    if 'full form' in h:
        return (f'What is the full form of {key}?', f'{key} का पूरा नाम क्या है?')
    if h == 'meaning':
        return (f"What does '{key}' mean?", f"'{key}' का अर्थ क्या है?")
    if 'scientific name' in h:
        return (f'What is the scientific name of {key}?', f'{key} का वैज्ञानिक नाम क्या है?')
    if 'capital' in h and 'captured' not in h:
        return (f'What was the capital of {key}?', f'{key} की राजधानी क्या थी?')
    if h == 'article':
        return (f'{key} is related to which Article of the Constitution?',
                f'{key} संविधान के किस अनुच्छेद से संबंधित है?')
    if h == 'seats':
        return (f'How many seats are there for {key}?', f'{key} के लिए कितनी सीटें हैं?')
    if h == 'neighbour':
        return (f'Which neighbour lies to the {key.lower()} of Uttarakhand?',
                f'उत्तराखंड के {key} दिशा में कौन-सा पड़ोसी है?')
    if h == 'name':
        return (f'What is the name of the state {key.lower()} of Uttarakhand?',
                f'उत्तराखंड के राज्य {key} का नाम क्या है?')
    if 'main area' in h or 'main centre' in h or 'main places' in h:
        return (f'What are the main areas for {key}?', f'{key} के मुख्य क्षेत्र कौन-से हैं?')
    if 'main district' in h:
        return (f'In which districts is {key} mainly found?', f'{key} मुख्य रूप से किन जिलों में पाया जाता है?')
    if 'main crop' in h:
        return (f'What are the main crops of the {key.lower()} season in Uttarakhand?',
                f'उत्तराखंड में {key} ऋतु की मुख्य फसलें कौन-सी हैं?')
    if h == 'via':
        return (f'Through which places does the {key} pass?', f'{key} किन स्थानों से होकर जाता है?')
    if 'route' in h:
        return (f'What is the route of {key}?', f'{key} का मार्ग क्या है?')
    if 'connects' in h:
        return (f'What does {key} connect?', f'{key} किसे जोड़ता है?')
    if 'chairman' in h:
        return (f'Who was the chairman of {key}?', f'{key} के अध्यक्ष कौन थे?')
    if 'first holder' in h:
        return (f'Who was the first holder of the post of {key}?', f'{key} पद के प्रथम पदाधिकारी कौन थे?')
    if 'founder' in h:
        return (f'Who founded {key}?', f'{key} के संस्थापक कौन थे?')
    if 'leader' in h and 'year' not in h:
        return (f'Who led {key}?', f'{key} का नेतृत्व किसने किया?')
    if 'conducted by' in h:
        return (f'Who conducts elections to {key}?', f'{key} के चुनाव का संचालन कौन करता है?')
    if 'who decides' in h:
        return (f'In the situation of {key.lower()}, who decides?',
                f'{key} की स्थिति में निर्णय कौन लेता है?')
    if 'head appointed by' in h:
        return (f'Who appoints the head of {key}?', f'{key} के प्रमुख की नियुक्ति कौन करता है?')
    if h == 'head':
        return (f'Who heads {key}?', f'{key} के प्रमुख कौन हैं?')
    if 'winning party' in h:
        return (f'Which party won the {key} election?', f'{key} चुनाव किस दल ने जीता?')
    if 'chief minister formed' in h:
        return (f'Who became Chief Minister after the {key} election?',
                f'{key} चुनाव के बाद मुख्यमंत्री कौन बने?')
    if 'ruler defeated' in h:
        return (f'Which ruler was defeated in {key}?', f'{key} में कौन-सा शासक पराजित हुआ?')
    if 'capital captured' in h:
        return (f'Which capital was captured in {key}?', f'{key} में कौन-सी राजधानी पर अधिकार हुआ?')
    if 'present link' in h:
        return (f"The ancient name '{key}' refers to which present-day region?",
                f"प्राचीन नाम '{key}' आज के किस क्षेत्र को दर्शाता है?")
    if 'winter seat' in h:
        return (f'What is the winter seat of {key}?', f'{key} का शीतकालीन स्थान कौन-सा है?')
    if 'rivers meeting' in h:
        return (f'Which rivers meet at {key}?', f'{key} पर कौन-सी नदियाँ मिलती हैं?')
    if 'tributaries' in h:
        return (f'What are the tributaries of the {key} in Uttarakhand?',
                f'उत्तराखंड में {key} की सहायक नदियाँ कौन-सी हैं?')
    if 'main river' in h:
        return (f'What is the main river of {key}?', f'{key} की मुख्य नदी कौन-सी है?')
    if 'main minerals' in h:
        return (f'What are the main minerals of {key} district?', f'{key} जिले के मुख्य खनिज कौन-से हैं?')
    if 'main vegetation' in h:
        return (f'What is the main vegetation of the {key} region?', f'{key} क्षेत्र की मुख्य वनस्पति क्या है?')
    if 'main produce' in h:
        return (f'What is the main produce of the {key} region?', f'{key} क्षेत्र की मुख्य उपज क्या है?')
    if 'industrial identity' in h:
        return (f'What is the industrial identity of {key} district?', f'{key} जिले की औद्योगिक पहचान क्या है?')
    if 'special identity' in h:
        return (f'What is the special identity of {key}?', f'{key} की विशेष पहचान क्या है?')
    if 'climate' in h:
        return (f'What is the climate of {key}?', f'{key} की जलवायु कैसी है?')
    if h == 'months':
        return (f'Which months does the {key.lower()} season cover in Uttarakhand?',
                f'उत्तराखंड में {key} ऋतु किन महीनों में होती है?')
    if 'population' in h:
        return (f'What was the population of {key}?', f'{key} की जनसंख्या कितनी थी?')
    if 'density' in h:
        return (f'What is the population density of {key}?', f'{key} का जनघनत्व कितना है?')
    if 'literacy' in h:
        return (f'What is the literacy percentage of {key}?', f'{key} की साक्षरता प्रतिशत कितनी है?')
    if 'sex ratio' in h:
        return (f'What is the sex ratio of {key}?', f'{key} का लिंगानुपात कितना है?')
    if 'share' in h:
        return (f'What is the population share of {key}?', f'{key} की जनसंख्या का हिस्सा कितना है?')
    if 'capacity' in h:
        return (f'What is the capacity of {key}?', f'{key} की क्षमता कितनी है?')
    if 'achievement' in h:
        return (f'What is the achievement of {key}?', f'{key} की उपलब्धि क्या है?')
    if 'contribution' in h:
        return (f'What was the contribution of {key}?', f'{key} का योगदान क्या था?')
    if 'purpose' in h or h == 'aim':
        return (f'What is the purpose of {key}?', f'{key} का उद्देश्य क्या है?')
    if h in ('work', 'main work', 'main function', 'function'):
        return (f'What is the main work of {key}?', f'{key} का मुख्य कार्य क्या है?')
    if 'role' in h:
        return (f'What is the role of {key} in Uttarakhand?', f'उत्तराखंड में {key} की भूमिका क्या है?')
    if 'use' in h:
        return (f'What is the main use of {key}?', f'{key} का मुख्य उपयोग क्या है?')
    if 'example' in h:
        return (f'What is an example of {key}?', f'{key} का एक उदाहरण क्या है?')
    if 'feature' in h:
        return (f'What are the main features of {key}?', f'{key} की मुख्य विशेषताएँ क्या हैं?')
    if 'importance' in h or 'significance' in h:
        return (f'What is the importance of {key}?', f'{key} का महत्त्व क्या है?')
    if 'habitat' in h:
        return (f'Where is {key} found?', f'{key} कहाँ पाया जाता है?')
    if h == 'source':
        return (f'What is the source of {key}?', f'{key} का स्रोत क्या है?')
    if h == 'party':
        return (f'{key} belonged to which party?', f'{key} किस दल से थे?')
    if h == 'sport':
        return (f'{key} is associated with which sport?' if False else f'In which sport did {key} make a name?',
                f'{key} किस खेल से जुड़े हैं?')
    if h == 'level':
        return (f'At which level does {key} work?', f'{key} किस स्तर पर कार्य करता है?')
    if h == 'type':
        return (f'What type of product is {key}?', f'{key} किस प्रकार का उत्पाद है?')
    if h == 'region':
        return (f'In which region is {key} located?', f'{key} किस क्षेत्र में स्थित है?')
    if h == 'division':
        return (f'{key} district lies in which division?', f'{key} जिला किस मंडल में है?')
    if h == 'prayag':
        return (f'Which Prayag is at position {key} in the Panch Prayag order?',
                f'पंच प्रयाग के क्रम में {key} स्थान पर कौन-सा प्रयाग है?')
    if h == 'mountain peak':
        return (f'Which mountain peak is at rank {key} in Uttarakhand?',
                f'उत्तराखंड में {key} स्थान पर कौन-सी पर्वत चोटी है?')
    if h in ('note', 'special point', 'key point', 'main point', 'feature', 'features',
             'main features', 'what it proves', 'year note', 'leader / year',
             'local name or area', 'origin / note', 'founder / note', 'capacity and note',
             'scientific name / note', 'connects / note', 'main use / note',
             'region / trait', 'india or note', 'gorkha period', 'british arrangement'):
        return (f'Which statement about {key} is correct?',
                f'{key} के बारे में कौन-सा कथन सही है?')
    if 'uttarakhand figure' in h or h == 'uttarakhand':
        return (f'What is the figure for Uttarakhand in {key}?',
                f'{key} में उत्तराखंड का आँकड़ा क्या है?')
    if 'india figure' in h:
        return (f'What is the corresponding figure for India in {key}?',
                f'{key} में भारत का आँकड़ा क्या है?')
    if 'figure' in h:
        return (f'What is the figure for {key}?', f'{key} का आँकड़ा क्या है?')
    if 'evidence' in h:
        return (f'What is the main evidence for {key}?', f'{key} का मुख्य प्रमाण क्या है?')
    if 'medieval units' in h:
        return (f'What were the medieval units of {key}?', f'{key} की मध्यकालीन इकाइयाँ कौन-सी थीं?')
    if 'unifier' in h:
        return (f'Who is remembered as the unifier of {key}?',
                f'{key} को एक करने वाले के रूप में किसे याद किया जाता है?')
    if 'best example' in h:
        return (f'What is the best example of {key}?', f'{key} का सर्वोत्तम उदाहरण क्या है?')
    if 'main evidence' in h:
        return (f'What is the main evidence of {key}?', f'{key} का मुख्य प्रमाण क्या है?')
    # generic fallback
    return (f'What is the {header.lower()} of {key}?',
            f'{key} का {header_hi(header)} क्या है?')

def rev_question(value, header, keytype):
    h = header.lower(); kt = keytype.lower(); kth = keytype_hi(keytype)
    if h == 'district' or h.endswith('district'):
        return (f'Which {kt} is located in {value} district?',
                f'{value} जिले में स्थित {kth} कौन-सा है?')
    if 'where found' in h or 'habitat' in h:
        return (f"Which {kt} is found in '{value}'?",
                f"'{value}' में पाया जाने वाला {kth} कौन-सा है?")
    if 'known for' in h or 'famous for' in h:
        return (f"Which {kt} is known for '{value}'?",
                f"'{value}' के लिए प्रसिद्ध {kth} कौन-सा है?")
    if 'established' in h or h == 'founded':
        return (f'Which {kt} was established in {value}?',
                f'{value} में स्थापित {kth} कौन-सा है?')
    if h == 'year' or h.startswith('year'):
        return (f"Which {kt} belongs to the year {value}?",
                f'{value} वर्ष से जुड़ा {kth} कौन-सा है?')
    if ('reign' in h or 'tenure' in h or 'period' in h) and re.search(r'\d{3,4}', value):
        return (f'Which {kt} had the period {value}?',
                f'{value} अवधि वाला {kth} कौन-सा है?')
    if 'height' in h:
        return (f'Which {kt} has a height of {value}?',
                f'{value} ऊँचाई वाला {kth} कौन-सा है?')
    if h == 'river':
        return (f'Which {kt} is situated on the {value} river?',
                f'{value} नदी पर स्थित {kth} कौन-सा है?')
    if 'river originating' in h:
        return (f'The {value} river originates from which {kt}?',
                f'{value} नदी किस {kth} से निकलती है?')
    if 'headquarters' in h or h in ('location', 'place'):
        return (f"Which {kt} is located at '{value}'?",
                f"'{value}' में स्थित {kth} कौन-सा है?")
    if 'full form' in h:
        return (f"'{value}' is the full form of which institution?",
                f"'{value}' किस संस्था का पूरा नाम है?")
    if h == 'meaning':
        return (f"Which term means '{value}'?",
                f"'{value}' का अर्थ किस शब्द से है?")
    if 'scientific name' in h:
        return (f"'{value}' is the scientific name of which {kt}?",
                f"'{value}' किस {kth} का वैज्ञानिक नाम है?")
    if 'capital' in h:
        return (f"'{value}' was the capital of which {kt}?",
                f"'{value}' किस {kth} की राजधानी थी?")
    # descriptive columns: note / feature / importance / work / purpose ...
    return (f"Which {kt} is described as '{value}'?",
            f"'{value}' — यह विवरण किस {kth} का है?")

PERSON_KEY = re.compile(r'\b(founder|leader|chairman|governor|chief minister|author|poet|head|president|speaker|lokayukta|commissioner|director|king|ruler|queen|martyr|activist|saint|writer|player|singer|artist|heroine|hero)\b|\b(first|last)\s+(woman|man|chief|governor|speaker|president|king|ruler|leader|chairman|lokayukta|commissioner|director|head|poet|author)\b', re.I)
VERB_KEY = re.compile(r'\b(shifted|implemented|founded|formed|merged|died|discovered|enacted|passed|began|started|held|signed|launched|introduced|created|established|built|opened|closed|won|lost|defeated|captured|renamed|declared|given|granted|visited|came|went|took|made|became|joined|left|arrived|attacked|conquered|united|divided|separated|abolished|restored|conducted|organised|organized)\b', re.I)

def fact_question(key, value):
    """Fact/Details row -> natural question."""
    k = key.strip()
    kl = k.lower()
    # key ends with preposition -> fill blank
    if re.search(r'\b(at|in|by|from|to|due to|on|for)$', kl):
        return (f'{k} ____.', f'रिक्त स्थान भरिए: {k} ____।')
    # verb phrase + date/year value -> blank with in/on
    if VERB_KEY.search(k) and re.search(r'\b(1[0-9]{3}|20[0-9]{2})\b', value):
        return (f'{k} in ____.', f'रिक्त स्थान भरिए: {k} in ____।')
    if VERB_KEY.search(k):
        return (f'{k} — ____.', f'रिक्त स्थान भरिए: {k} — ____।')
    # pure number answer + plural noun key
    if re.fullmatch(r'[\d,]+', value) and kl.endswith('s') and len(k.split()) <= 3:
        return (f'How many {kl} are there in Uttarakhand?',
                f"उत्तराखंड में '{k}' कितने हैं?")
    COMMON_FIRST = {'the','state','largest','highest','lowest','smallest','first','last','main',
                    'total','second','third','most','least','famous','ancient','modern','new','old',
                    'urban','rural','women','assembly','district','area','capital','official',
                    'national','winter','summer','middle','lower','upper','eastern','western',
                    'northern','southern','central','longest','shortest','biggest','reni'}
    if re.search(r'\b(19|20)\d{2}$', k):
        return (f'Regarding {k}, which statement is correct?',
                f'{k} के बारे में कौन-सा कथन सही है?')
    k_disp = (k[0].lower() + k[1:]) if k.split()[0].lower() in COMMON_FIRST else k
    if PERSON_KEY.search(k):
        return (f'Who is the {k_disp}?', f"'{k}' कौन हैं?")
    # proper-name key: event / tenure / description
    if type_class(k) == 'proper' and len(k.split()) <= 5 and not re.search(r'\b(of|in|the)\b', kl):
        if re.search(r'\b(war|battle|treaty|movement|revolt|incident|massacre|agreement)\b', kl) and \
           re.search(r'\b(1[0-9]{3}|20[0-9]{2})\b', value):
            return (f'The {k} took place in ____.', f'रिक्त स्थान भरिए: The {k} took place in ____।')
        if re.fullmatch(r'\d{4}\s*[-–]\s*\d{2,4}', value) and len(k.split()) >= 2:
            return (f'What was the tenure of {k}?', f'{k} का कार्यकाल क्या था?')
        return (f'Which description fits {k}?', f'{k} का सही विवरण कौन-सा है?')
    # noun phrase (preserve internal capitals)
    verb = 'are' if k_disp.lower().endswith('s') and not k_disp.lower().endswith(('ss', 'us')) else 'is'
    return (f'What {verb} the {k_disp}?', f"'{k}' क्या है?")

# ------------------------------------------------------------- parsing
GENERIC_FIRST = {'Fact', 'Question Point', 'Question cue', 'Education Fact', 'Chipko Fact'}
SKIP_HEADERS = {'memory hook', 'what to write in exam', 'what not to claim', 'exam point', 's.r', 'order'}
ENTITY_COL_TABLES = {('Feature', 'Bhabar', 'Terai'), ('Feature', 'UKPSC', 'UKSSSC'),
                     ('Point', 'Constitutional Body', 'Statutory Body')}

def parse_chapter(lines):
    tables, sentences, timelines, barcharts, rivers, hiers = [], [], [], [], [], []
    section = ''
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith('H:'):
            section = clean(line[2:])
        elif line.startswith('TBL:'):
            block = []
            while i < len(lines) and lines[i].startswith('TBL:'):
                block.append([clean(c) for c in lines[i][4:].split(';')])
                i += 1
            if len(block) >= 2:
                first = block[0]
                # headerless fact table? first row looks like data
                if len(first) == 2 and first[0] not in GENERIC_FIRST and \
                   first[1].lower() not in ('details', 'answer', 'one-line answer', 'one line answer') and \
                   not any(first[0].lower() == h.lower() for h in
                           ['direction', 'symbol', 'article', 'post', 'body', 'court', 'forum',
                            'facility', 'leader', 'activity', 'bird', 'division', 'election',
                            'service', 'group', 'category', 'type', 'feature', 'point']):
                    tables.append((['Fact', 'Details'], block, section))
                else:
                    tables.append((first, block[1:], section))
            continue
        elif line.startswith(('B:', 'S:', 'INTRO:', 'CALL:', 'P:')):
            text = line.split(':', 1)[1].strip()
            if line.startswith('CALL:') and '|' in text:
                text = text.split('|', 1)[1].strip()
            sentences.append(text)
        elif line.startswith('TIMELINE:'):
            body = line.split(':', 1)[1]
            title, _, rest = body.partition('|')
            items = []
            for part in rest.split(';'):
                part = clean(part)
                m = re.match(r'^((?:c\.\s*)?\d{3,4}(?:s|\s*[-–/]\s*\d{2,4})?(?:\s*(?:BCE|CE|AD))?|\d{1,2}\s+\w+\s+\d{4}|\w+\s+\d{4})\s*[-–—]\s*(.+)$', part)
                if m:
                    items.append((m.group(1).strip(), m.group(2).strip()))
            if items:
                timelines.append((clean(title), items))
        elif line.startswith('BARCHART:'):
            body = line.split(':', 1)[1]
            title, _, rest = body.partition('|')
            items = []
            for part in rest.split(';'):
                if ':' in part:
                    lab, val = part.rsplit(':', 1)
                    items.append((clean(lab), clean(val)))
            if len(items) >= 4:
                barcharts.append((clean(title), items))
        elif line.startswith('RIVER:'):
            body = line.split(':', 1)[1]
            river, _, rest = body.partition('|')
            items = []
            for part in rest.split(';'):
                if '@' in part:
                    trib, place = part.split('@', 1)
                    items.append((clean(trib), clean(place)))
            if items:
                rivers.append((clean(river), items))
        elif line.startswith('HIER:'):
            body = line.split(':', 1)[1]
            title, _, rest = body.partition('|')
            items = [clean(p) for p in rest.split(';') if clean(p)]
            if items:
                hiers.append((clean(title), items))
        i += 1
    return tables, sentences, timelines, barcharts, rivers, hiers

FLASH_MAP = {
    'Districts': 'Location and Extent of Uttarakhand',
    'Peaks': 'Relief Features of Uttarakhand', 'Passes': 'Relief Features of Uttarakhand',
    'Glaciers': 'Relief Features of Uttarakhand', 'Relief Belts': 'Physiographic Division of Uttarakhand',
    'Panch Prayag': 'Drainage System of Uttarakhand', 'Ganga System': 'Drainage System of Uttarakhand',
    'Other Rivers': 'Drainage System of Uttarakhand', 'Lakes': 'Drainage System of Uttarakhand',
    'Dams': 'Energy and Hydroelectricity',
    'Ancient': 'Ancient Dynasties of Uttarakhand', 'Katyuri Dynasty': 'Ancient Dynasties of Uttarakhand',
    'Chand Dynasty': 'Chand Rule in Kumaun', 'Panwar Dynasty': 'Parmar (Panwar) or Shah Dynasty Rule in Garhwal',
    'Modern-Statehood': 'Statehood Movement of Uttarakhand',
    'Basics': 'Basic Information of Uttarakhand Polity', 'Legislature': 'Uttarakhand : Legislature',
    'Chief Ministers': 'Uttarakhand : Executive', 'Governor-Admin': 'Uttarakhand : Executive',
    'Recent Laws': 'Important Recent Legislations of Uttarakhand',
    'Agriculture': 'Agriculture and Allied Sector in Uttarakhand',
    'Industry': 'Industries in Uttarakhand', 'Minerals-Energy': 'Mineral Resources of Uttarakhand',
    'Tourism': 'Tourism and Major Tourist Destinations in Uttarakhand',
    'National Parks': 'Wildlife of Uttarakhand and Their Conservation',
    'Sanctuaries': 'Wildlife of Uttarakhand and Their Conservation',
    'State Symbols': 'Basic Information of Uttarakhand Polity',
    'Movements': 'Various Popular Peoples Movement in Uttarakhand',
    'Forest Facts': 'Natural Vegetation of Uttarakhand',
    'Census 2011': 'Demographic Profile Population and Census',
    'District Extremes': 'Demographic Profile Population and Census',
    'Sex Ratio': 'Demographic Profile Population and Census',
    'Tribes': 'Ancient Tribes of Uttarakhand',
    'Temples': 'Tourism and Major Tourist Destinations in Uttarakhand',
}

# ------------------------------------------------------------- candidate gen
def make_cand(q, q_hi, ans, distractors, diff, fact_id, exp, exp_hi=None):
    if distractors is None or bad_cell(ans) or len(q) > 230 or META.search(q):
        return None
    if norm(q) in EXISTING_STEMS:
        return None
    return dict(q=q, q_hi=q_hi, ans=ans, dis=distractors, d=diff,
                fact=fact_id, exp=exp, exp_hi=exp_hi or f'सही उत्तर: {ans}।')

def chapter_candidates(ch):
    tables, sentences, timelines, barcharts, rivers, hiers = parse_chapter(notes[ch])
    cands = collections.defaultdict(list)

    # chapter-wide value pools by header name and by type
    header_pool = collections.defaultdict(list)
    all_values, all_keys = [], []
    for headers, rows, sec in tables:
        for r in rows:
            if r and not bad_cell(r[0], 80):
                all_keys.append(r[0])
            for j, cell in enumerate(r):
                if j < len(headers) and not bad_cell(cell):
                    header_pool[headers[j].lower()].append(cell)
                    all_values.append(cell)
    bold_spans = []
    for s in sentences:
        bold_spans += [clean(b) for b in re.findall(r'\*\*(.+?)\*\*', s)]
    bold_pool = [b for b in bold_spans if not bad_cell(b, 60)]

    def pools_for(header, col_values):
        return [col_values, header_pool.get(header.lower(), []),
                [v for v in all_values if type_class(v) == type_class(col_values[0])] if col_values else [],
                bold_pool, all_values]

    for ti, (headers, rows, sec) in enumerate(tables):
        rows = [r for r in rows if len(r) >= 2 and not bad_cell(r[0], 80)]
        if len(rows) < 3:
            continue
        generic = headers[0] in GENERIC_FIRST and len(headers) == 2
        entity_cols = tuple(headers) in ENTITY_COL_TABLES
        # serial-number first column: key is second column
        serial = headers[0].lower() in ('s.r', 'order')
        key_idx = 1 if serial else 0
        keytype = headers[key_idx]
        col_vals = {j: [r[j] for r in rows if j < len(r)] for j in range(len(headers))}

        for ri, r in enumerate(rows):
            key = r[key_idx]
            fid = f'{ch}|t{ti}|r{ri}'
            for j, header in enumerate(headers):
                if j == key_idx or j >= len(r) or header.lower() in SKIP_HEADERS:
                    continue
                val = r[j]
                if bad_cell(val) or bad_cell(key, 80):
                    continue
                if len(norm(val)) > 3 and norm(val) in norm(key):
                    continue
                # conflict guard: same key+header elsewhere with different value
                if generic:
                    q, q_hi = fact_question(key, val)
                    dis = pick_distractors(val, pools_for(header, col_vals[j]))
                    exp = f'Correct answer: {val}. {key} — {val}.'
                    c = make_cand(q, q_hi, val, dis, 'easy' if len(val) <= 40 else 'medium', fid, exp)
                    if c: cands['fact_fwd'].append(c)
                    if col_vals[j].count(val) == 1 and len(val) <= 70 and len(key) <= 55:
                        q2 = f"Which description matches '{val}'?"
                        q2_hi = f"'{val}' का सही विवरण कौन-सा है?"
                        dis2 = pick_distractors(key, [col_vals[key_idx], all_keys])
                        c2 = make_cand(q2, q2_hi, key, dis2, 'medium', fid,
                                       f'Correct answer: {key}. {key} — {val}.')
                        if c2: cands['fact_rev'].append(c2)
                elif entity_cols:
                    q = f'For {key.lower()}, what is true of {header}?'
                    q_hi = f'{key} के बारे में {header} के लिए क्या सही है?'
                    dis = pick_distractors(val, [col_vals[j], all_values])
                    c = make_cand(q, q_hi, val, dis, 'medium', fid,
                                  f'Correct answer: {val}. {header} — {key}: {val}.')
                    if c: cands['tbl_fwd'].append(c)
                else:
                    q, q_hi = fwd_question(key, header)
                    dis = pick_distractors(val, pools_for(header, col_vals[j]))
                    diff = 'easy' if header.lower() in ('district', 'year', 'height (m)', 'river') else 'medium'
                    c = make_cand(q, q_hi, val, dis, diff, fid,
                                  f'Correct answer: {val}. {key} — {header}: {val}.')
                    if c: cands['tbl_fwd'].append(c)
                    # reverse: value unique in column
                    if col_vals[j].count(val) == 1 and not generic and \
                       not (type_class(val) in ('number', 'percent', 'numphrase')
                            and not any(w in header.lower() for w in ('height', 'year', 'established', 'founded'))):
                        q2, q2_hi = rev_question(val, header, keytype)
                        dis2 = pick_distractors(key, [col_vals[key_idx], all_keys])
                        c2 = make_cand(q2, q2_hi, key, dis2, 'medium', fid,
                                       f'Correct answer: {key}. {key} — {header}: {val}.')
                        if c2: cands['tbl_rev'].append(c2)
                    # cross-clue: key + another column value -> this column
                    others = [k for k in range(len(headers))
                              if k not in (key_idx, j) and k < len(r)
                              and headers[k].lower() not in SKIP_HEADERS
                              and not bad_cell(r[k], 60) and len(r[k]) <= 45]
                    if others and not generic:
                        k = others[0]
                        hl = header.lower()
                        if hl in ('note', 'special point', 'key point', 'main point', 'feature',
                                  'features', 'main features', 'india or note', 'origin / note'):
                            tail, tail_hi = 'Which statement about it is correct?', 'इसके बारे में कौन-सा कथन सही है?'
                        elif 'uttarakhand' in hl:
                            tail, tail_hi = 'What is its figure for Uttarakhand?', 'इसमें उत्तराखंड का आँकड़ा क्या है?'
                        elif 'india' in hl:
                            tail, tail_hi = 'What is the corresponding figure for India?', 'इसमें भारत का आँकड़ा क्या है?'
                        elif hl == 'district':
                            tail, tail_hi = 'In which district is it located?', 'यह किस जिले में स्थित है?'
                        elif 'known for' in hl or 'famous for' in hl:
                            tail, tail_hi = 'What is it known for?', 'यह किसके लिए प्रसिद्ध है?'
                        elif 'height' in hl:
                            tail, tail_hi = 'What is its height?', 'इसकी ऊँचाई कितनी है?'
                        elif hl == 'river':
                            tail, tail_hi = 'It is situated on which river?', 'यह किस नदी पर स्थित है?'
                        else:
                            tail = f'What is its {hl}?'
                            tail_hi = f'इसका {header_hi(header)} क्या है?'
                        q3 = f'{key} ({headers[k]}: {r[k]}). {tail}'
                        q3_hi = f'{key} ({header_hi(headers[k])}: {r[k]}) — {tail_hi}'
                        dis3 = pick_distractors(val, pools_for(header, col_vals[j]))
                        c3 = make_cand(q3, q3_hi, val, dis3, 'hard', fid,
                                       f'Correct answer: {val}. {key} — {header}: {val}.')
                        if c3: cands['cross'].append(c3)
            # serial order question
            if serial:
                q = f'What is the position of {key} in this order?'
                # handled via fwd on serial col below instead
                pass
        if serial:
            for ri, r in enumerate(rows):
                key, val = r[1], r[0]
                q = (f'In the Panch Prayag order, at which position is {key}?'
                     if 'prayag' in ' '.join(headers).lower()
                     else f'What is the height rank of {key} among the major peaks of Uttarakhand?')
                q_hi = f'{key} का क्रम में स्थान कौन-सा है?'
                dis = pick_distractors(val, [col_vals[0]])
                c = make_cand(q, q_hi, val, dis, 'medium', f'{ch}|t{ti}|r{ri}',
                              f'Correct answer: {val}. {key} is at position {val}.')
                if c: cands['tbl_fwd'].append(c)

        # pair-match / NOT-pair from this table (first value column)
        j = 1 if not serial else 2
        if j < len(headers) and len(rows) >= 5:
            pairs = [(r[key_idx], r[j]) for r in rows
                     if j < len(r) and not bad_cell(r[j], 55) and not bad_cell(r[key_idx], 55)]
            key2val = {}
            for k, v in pairs:
                key2val.setdefault(norm(k), set()).add(norm(v))
            if len(pairs) >= 5:
                idx = list(range(len(pairs)))
                for trial in range(min(80, len(pairs) * 8)):
                    RNG.shuffle(idx)
                    sel = idx[:4]
                    # correctly matched
                    correct_i = sel[0]
                    opts = [f'{pairs[correct_i][0]} — {pairs[correct_i][1]}']
                    ok = True
                    for pos, s_i in enumerate(sel[1:]):
                        # mismatch: cycle values among the three wrong pairs only
                        wrong_val = pairs[sel[1:][(pos + 1) % 3]][1]
                        if norm(wrong_val) in key2val.get(norm(pairs[s_i][0]), set()):
                            ok = False; break
                        opts.append(f'{pairs[s_i][0]} — {wrong_val}')
                    if ok and len({norm(o) for o in opts}) == 4 and \
                       len({norm(o.split(' — ',1)[1]) for o in opts}) == 4 and \
                       len({norm(pairs[s][0]) for s in sel}) == 4:
                        c = make_cand('Which pair is correctly matched?',
                                      'कौन-सा युग्म सही सुमेलित है?',
                                      opts[0], opts[1:], 'medium',
                                      f'{ch}|pair|t{ti}|{trial}',
                                      f'Correct answer: {opts[0]}.')
                        if c: cands['pair'].append(c)
                    # NOT correctly matched: 3 correct + 1 mismatched
                    opts2 = [f'{pairs[s_i][0]} — {pairs[s_i][1]}' for s_i in sel[:3]]
                    outside = [p[1] for i2, p in enumerate(pairs) if i2 not in sel]
                    wrong_val = RNG.choice(outside) if outside else pairs[sel[0]][1]
                    if norm(wrong_val) not in key2val.get(norm(pairs[sel[3]][0]), set()):
                        bad_pair = f'{pairs[sel[3]][0]} — {wrong_val}'
                        if len({norm(o) for o in opts2 + [bad_pair]}) == 4 and \
                           len({norm(o.split(' — ',1)[1]) for o in opts2 + [bad_pair]}) == 4:
                            c = make_cand('Which pair is NOT correctly matched?',
                                          'कौन-सा युग्म सही सुमेलित नहीं है?',
                                          bad_pair, opts2, 'hard',
                                          f'{ch}|pairnot|t{ti}|{trial}',
                                          f'Correct answer: {bad_pair}. The other three pairs are correctly matched.')
                            if c: cands['pair_not'].append(c)

    # ---- bold cloze from sentences
    for si, s in enumerate(sentences):
        # split into sentences keeping bold markers
        parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9"\'])', s)
        for part in parts:
            part = part.strip()
            bolds = re.findall(r'\*\*(.+?)\*\*', part)
            if not bolds or len(part) < 45 or len(part) > 240:
                continue
            if META.search(part) or '|' in part:
                continue
            for b in bolds[:2]:
                ans = clean(b)
                if bad_cell(ans, 55) or len(ans) < 2:
                    continue
                stem = part.replace(f'**{b}**', '____', 1)
                stem = clean(stem)
                if norm(ans) in norm(stem):
                    continue
                if not stem.endswith(('.', '?')):
                    stem += '.'
                dis = pick_distractors(ans, [[x for x in bold_pool if type_class(x) == type_class(ans)],
                                             bold_pool, all_values])
                c = make_cand(stem, f'रिक्त स्थान भरिए: {stem}', ans, dis, 'medium',
                              f'{ch}|cloze|{si}|{norm(ans)[:24]}',
                              f'Correct answer: {ans}. {clean(part)}')
                if c: cands['cloze'].append(c)
            # numeric cloze (number+unit / year) when no bold number used
            for m in re.finditer(r'\b(\d[\d,]*\.?\d*\s*(?:%|percent|km|sq km|metres|meters|m\b|MW|years?|districts?|seats?|crore|lakh|mm|°C))', part):
                ans = m.group(1).strip()
                if any(ans in b for b in bolds):
                    continue
                stem = clean(part[:m.start()] + '____' + part[m.end():])
                if len(stem) < 40 or norm(ans) in norm(stem):
                    continue
                if not stem.endswith(('.', '?')):
                    stem += '.'
                unit = re.sub(r'^[\d,\.]+\s*', '', ans)
                pool = [x for x in bold_pool + all_values if unit and unit in x]
                dis = pick_distractors(ans, [pool, bold_pool])
                if dis is None:
                    # perturb numeric part keeping unit
                    num = re.match(r'([\d,]+\.?\d*)', ans).group(1)
                    pert = perturb(num)
                    if len(pert) >= 3:
                        dis = [p + ans[len(num):] for p in pert[:3]]
                c = make_cand(stem, f'रिक्त स्थान भरिए: {stem}', ans, dis, 'medium',
                              f'{ch}|numcloze|{si}|{ans}',
                              f'Correct answer: {ans}. {clean(part)}')
                if c: cands['cloze_num'].append(c)
                break

    # ---- proper-noun cloze from sentences without bold answer overlap
    proper_pool = [k for k in all_keys if type_class(k) == 'proper' and 3 <= len(k) <= 45]
    SKIP_PROPER = {'Uttarakhand', 'India', 'Garhwal', 'Kumaon', 'January', 'February', 'March',
                   'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November',
                   'December', 'The', 'This', 'It', 'In', 'On', 'At', 'After', 'Before', 'During'}
    for si, s in enumerate(sentences):
        parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9"\'])', s)
        for part in parts:
            part = clean(part)
            if len(part) < 50 or len(part) > 220 or META.search(part) or '|' in part:
                continue
            for m in re.finditer(r'(?<!^)(?<![.!?]\s)\b([A-Z][a-z]+(?:\s+(?:[A-Z][a-z]+|Shah|Chand|Singh|Devi|Nagar|Garhwal|Kumaon)){1,3})\b', part):
                ans = m.group(1)
                if ans in SKIP_PROPER or part.count(ans) > 1:
                    continue
                stem = part[:m.start()] + '____' + part[m.end():]
                if not stem.endswith(('.', '?')):
                    stem += '.'
                same_words = [p for p in proper_pool if abs(len(p.split()) - len(ans.split())) <= 1]
                dis = pick_distractors(ans, [same_words, proper_pool, bold_pool])
                c = make_cand(stem, f'रिक्त स्थान भरिए: {stem}', ans, dis, 'medium',
                              f'{ch}|propcloze|{si}|{norm(ans)[:24]}',
                              f'Correct answer: {ans}. {part}')
                if c: cands['cloze_proper'].append(c)
                break

    # ---- timelines
    for title, items in timelines:
        years = [y for y, e in items]
        events = [e for y, e in items]
        for y, e in items:
            if bad_cell(e, 80) or bad_cell(y, 30):
                continue
            q = f'{e[0].upper() + e[1:]} — in which year?'
            q_hi = f'{e} — यह किस वर्ष हुआ?'
            dis = pick_distractors(y, [years, [v for v in all_values if type_class(v) == 'yearish']])
            c = make_cand(q, q_hi, y, dis, 'easy', f'{ch}|tl|{norm(e)[:30]}',
                          f'Correct answer: {y}. {y} — {e}.')
            if c: cands['timeline'].append(c)
            if years.count(y) == 1:
                q2 = f'What happened in {y}?'
                q2_hi = f'{y} में क्या हुआ था?'
                dis2 = pick_distractors(e, [events, all_values])
                c2 = make_cand(q2, q2_hi, e, dis2, 'medium', f'{ch}|tl|{norm(e)[:30]}',
                               f'Correct answer: {e}. {y} — {e}.')
                if c2: cands['timeline'].append(c2)
        # earliest / latest
        dated = [(int(re.search(r'(1[0-9]{3}|20[0-9]{2})', y).group(1)), y, e)
                 for y, e in items if re.search(r'(1[0-9]{3}|20[0-9]{2})', y) and not bad_cell(e, 70)]
        if len(dated) >= 4:
            for label, pick in (('earliest', min), ('latest', max)):
                sel = RNG.sample(dated, 4)
                target = pick(sel)
                if sum(1 for d in sel if d[0] == target[0]) > 1:
                    continue
                q = f'Which of these events happened {"first" if label=="earliest" else "last"}?'
                q_hi = 'इन घटनाओं में से कौन-सी घटना सबसे पहले हुई?' if label == 'earliest' \
                    else 'इन घटनाओं में से कौन-सी घटना सबसे बाद में हुई?'
                dis = [d[2] for d in sel if d is not target]
                c = make_cand(q, q_hi, target[2], dis, 'hard', f'{ch}|order|{label}|{target[1]}',
                              f'Correct answer: {target[2]} ({target[1]}).')
                if c: cands['order'].append(c)

    # ---- barcharts
    for title, items in barcharts:
        labels = [l for l, v in items]; vals = [v for l, v in items]
        try:
            nums = [float(v.replace(',', '')) for v in vals]
        except ValueError:
            continue
        metric = title.split('-')[-1].strip() if '-' in title else ''
        subj = title.split('-')[0].strip()
        for (lab, val) in items:
            if metric and len(metric) <= 45 and any(w in metric.lower() for w in ('height', 'index', 'count', 'percent', 'share', 'metres', 'meters')):
                q = f'What is the {metric.lower()} of {lab}?'
                q_hi = f'{lab} का मान कितना है?'
            elif subj:
                q = f'In {subj[0].lower() + subj[1:]}, what is the value for {lab}?'
                q_hi = f'{lab} का मान कितना है?'
            else:
                continue
            dis = pick_distractors(val, [vals])
            c = make_cand(q, q_hi, val, dis, 'medium', f'{ch}|bar|{norm(lab)}',
                          f'Correct answer: {val}. {title}: {lab} — {val}.')
            if c: cands['barchart'].append(c)
        for label, idx in (('highest', nums.index(max(nums))), ('lowest', nums.index(min(nums)))):
            if nums.count(nums[idx]) > 1:
                continue
            subj = title.split('-')[0].strip()
            q = f'In {subj[0].lower() + subj[1:]}, which has the {label} value?'
            q_hi = f'{subj} में सबसे {"अधिक" if label=="highest" else "कम"} मान किसका है?'
            dis = pick_distractors(labels[idx], [labels])
            c = make_cand(q, q_hi, labels[idx], dis, 'easy', f'{ch}|bar|{label}|{norm(title)[:20]}',
                          f'Correct answer: {labels[idx]} ({vals[idx]}).')
            if c: cands['barchart'].append(c)

    # ---- rivers
    for river, items in rivers:
        rname = river.split('(')[0].strip()
        places = [p for t, p in items]; tribs = [t for t, p in items]
        for trib, place in items:
            q = f'The {trib} joins the {rname} at which place?'
            q_hi = f'{trib} {rname} से किस स्थान पर मिलती है?'
            dis = pick_distractors(place, [places, all_values])
            c = make_cand(q, q_hi, place, dis, 'medium', f'{ch}|river|{norm(trib)}',
                          f'Correct answer: {place}. {trib} joins {rname} at {place}.')
            if c: cands['tbl_fwd'].append(c)
            if places.count(place) == 1:
                q2 = f'Which tributary joins the {rname} at {place}?'
                q2_hi = f'{place} पर {rname} से कौन-सी सहायक नदी मिलती है?'
                dis2 = pick_distractors(trib, [tribs, all_keys])
                c2 = make_cand(q2, q2_hi, trib, dis2, 'medium', f'{ch}|river|{norm(trib)}',
                               f'Correct answer: {trib}. {trib} joins {rname} at {place}.')
                if c2: cands['tbl_rev'].append(c2)

    # ---- hier "Label - detail" items as fact pairs
    for title, items in hiers:
        pairs = []
        for it in items:
            m = re.match(r'^(.+?)\s*[-–—]\s*(.+)$', it)
            if m and not bad_cell(m.group(1).strip(), 50) and not bad_cell(m.group(2).strip(), 60):
                pairs.append((m.group(1).strip(), m.group(2).strip()))
        if len(pairs) >= 4:
            vals = [v for k, v in pairs]
            for k, v in pairs:
                q, q_hi = fact_question(k, v)
                dis = pick_distractors(v, [vals, all_values])
                c = make_cand(q, q_hi, v, dis, 'medium', f'{ch}|hier|{norm(k)[:24]}',
                              f'Correct answer: {v}. {k} — {v}.')
                if c: cands['fact_fwd'].append(c)

    # ---- flash facts mapped to this chapter
    flash_items = []
    for f in data['flash']:
        if f.get('s') == 'Uttarakhand GK' and FLASH_MAP.get(f.get('t')) == ch:
            flash_items.append(f)
    by_topic = collections.defaultdict(list)
    for f in flash_items:
        by_topic[f['t']].append(f['f'])
    for f in flash_items:
        text = f['f'].strip()
        m = re.match(r'^(.+?)\s*[-–—:]\s*(.+)$', text)
        if not m:
            continue
        key, val = clean(m.group(1)), clean(m.group(2))
        if bad_cell(key, 55) or bad_cell(val, 60) or len(key.split()) > 6:
            continue
        # topic values pool
        topic_vals = []
        for other in by_topic[f['t']]:
            mm = re.match(r'^(.+?)\s*[-–—:]\s*(.+)$', other.strip())
            if mm:
                topic_vals.append(clean(mm.group(2)))
        q, q_hi = fact_question(key, val)
        dis = pick_distractors(val, [topic_vals, all_values, bold_pool])
        c = make_cand(q, q_hi, val, dis, 'easy', f'{ch}|flash|{norm(text)[:30]}',
                      f'Correct answer: {val}. {key} — {val}.')
        if c: cands['flash'].append(c)

    return cands

CAPS = {'fact_fwd': 34, 'fact_rev': 12, 'tbl_fwd': 34, 'tbl_rev': 24, 'cloze': 30, 'cloze_num': 10,
        'cloze_proper': 10,
        'pair': 12, 'pair_not': 8, 'timeline': 14, 'cross': 14, 'barchart': 6,
        'order': 6, 'flash': 8}
PRIORITY = ['fact_fwd', 'tbl_fwd', 'cloze', 'tbl_rev', 'fact_rev', 'timeline', 'pair',
            'cross', 'cloze_proper', 'cloze_num', 'flash', 'barchart', 'pair_not', 'order']

GLOBAL_STEMS = set()
def select(ch, cands):
    for t in cands:
        RNG.shuffle(cands[t])
        # prefer shorter stems slightly (cleaner), keep shuffle within bands
        cands[t].sort(key=lambda c: len(c['q']) // 60)
    chosen, seen_stems, fact_use, type_use = [], GLOBAL_STEMS, collections.Counter(), collections.Counter()
    # round-robin passes with relaxing fact cap
    for fact_cap in (2, 3, 4, 99):
        progress = True
        while len(chosen) < TARGET and progress:
            progress = False
            for t in PRIORITY:
                if len(chosen) >= TARGET:
                    break
                if type_use[t] >= CAPS.get(t, 10) and fact_cap < 99:
                    continue
                for c in list(cands.get(t, [])):
                    # generic stems (pair/order) dedupe on stem+options instead
                    if t in ('pair', 'pair_not', 'order'):
                        ns = norm(c['q']) + '|' + '|'.join(sorted(norm(o) for o in [c['ans']] + c['dis']))
                    else:
                        ns = norm(c['q'])
                    if ns in seen_stems or fact_use[c['fact']] >= fact_cap:
                        continue
                    # pair stems repeat by design: allow with different options
                    chosen.append((t, c)); seen_stems.add(ns)
                    fact_use[c['fact']] += 1; type_use[t] += 1
                    cands[t].remove(c); progress = True
                    break
        if len(chosen) >= TARGET:
            break
    return chosen, type_use

def main():
    out, report = [], []
    for ch in CHAPTERS:
        cands = chapter_candidates(ch)
        pool = {t: len(v) for t, v in cands.items()}
        chosen, type_use = select(ch, cands)
        # balanced answer positions
        positions = [i % 4 for i in range(len(chosen))]
        RNG.shuffle(positions)
        for (t, c), pos in zip(chosen, positions):
            opts = list(c['dis'])
            RNG.shuffle(opts)
            opts.insert(pos, c['ans'])
            out.append({
                'q': c['q'], 'o': opts, 'a': pos, 's': 'Uttarakhand GK', 'ch': ch,
                'd': c['d'], 'src': 'notes-table-v2', 'q_hi': c['q_hi'],
                'o_hi': list(opts), 'exp': c['exp'], 'exp_hi': c['exp_hi'],
            })
        report.append((ch, len(chosen), dict(type_use), pool))
        print(f'{len(chosen):4}  {ch}  types={dict(type_use)}')
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ukgk.json')
    json.dump(out, open(path, 'w'), ensure_ascii=False, indent=1)
    counts = [r[1] for r in report]
    print(f'\nTOTAL {len(out)}  min {min(counts)}  max {max(counts)}  chapters {len(report)}')
    print('difficulty', collections.Counter(q['d'] for q in out))
    print('answer positions', collections.Counter(q['a'] for q in out))
    for ch, n, tu, pool in report:
        if n < TARGET:
            print('UNDER', n, ch, 'pool', pool)

if __name__ == '__main__':
    main()
