#!/usr/bin/env python3
"""Lane B bank expansion: General Hindi (8 ch) + Reasoning (6 ch), 100 NEW/chapter.
Reasoning answers are computed procedurally and asserted; Hindi from curated
notes-based pools. Output: hindi-reasoning.json (array). Does not touch data.json.
"""
import json, random, re, collections, math, itertools, os

RNG = random.Random(20270102)
BASE = os.path.dirname(os.path.abspath(__file__))
DATA = json.load(open(os.path.join(BASE, "..", "data.json"), encoding="utf-8"))
HINDI_CH = DATA["subjects"]["General Hindi"]
REAS_CH = DATA["subjects"]["Reasoning"]

CANDS = collections.defaultdict(list)   # (s,ch) -> candidate dicts
SEEN_Q = set()

def norm(t): return re.sub(r"\s+", " ", str(t).strip().lower())

EXISTING_Q = set()
for q in DATA["questions"]:
    EXISTING_Q.add(norm(q.get("q", ""))); EXISTING_Q.add(norm(q.get("q_hi", "")))

def add(s, ch, q, q_hi, ans, ans_hi, distractors, exp, exp_hi, d="medium", form=""):
    """ans/distractors: en strings; *_hi parallel. distractors = [(en,hi),...] >=3"""
    if norm(q) in SEEN_Q or norm(q_hi) in SEEN_Q: return False
    if norm(q) in EXISTING_Q or norm(q_hi) in EXISTING_Q: return False
    ds, seen = [], {norm(ans), norm(ans_hi)}
    for _d in distractors:
        en, hi = _d if isinstance(_d, tuple) else (_d, _d)
        if norm(en) in seen or norm(hi) in seen: continue
        seen.add(norm(en)); seen.add(norm(hi)); ds.append((str(en), str(hi)))
        if len(ds) == 3: break
    if len(ds) < 3: return False
    SEEN_Q.add(norm(q)); SEEN_Q.add(norm(q_hi))
    CANDS[(s, ch)].append(dict(q=q, q_hi=q_hi, ans=str(ans), ans_hi=str(ans_hi),
        ds=ds, exp=exp, exp_hi=exp_hi, d=d, form=form, s=s, ch=ch))
    return True

def pick(pool, exclude, k=3):
    """pool/exclude: lists of (en,hi) tuples or plain strings (hi=en)."""
    def tup(x): return x if isinstance(x, tuple) else (x, x)
    ex = {norm(tup(x)[0]) for x in exclude} | {norm(tup(x)[1]) for x in exclude}
    cands = [tup(x) for x in pool if norm(tup(x)[0]) not in ex and norm(tup(x)[1]) not in ex]
    RNG.shuffle(cands)
    out, seen = [], set()
    for en, hi in cands:
        if norm(en) in seen: continue
        seen.add(norm(en)); out.append((en, hi))
        if len(out) == k: break
    return out

def num_ds(ans, spread=None, positive=True):
    ans = int(ans); out = []
    offs = spread or [1, -1, 2, -2, 3, -3, 5, -5, 10, -10, 4, -4, 6, -6, 20, -20]
    RNG.shuffle(offs)
    for o in offs:
        v = ans + o
        if positive and v < 0: continue
        if v != ans and str(v) not in [x[0] for x in out]:
            out.append((str(v), str(v)))
        if len(out) == 3: break
    return out

DIFFS = ["easy", "medium", "easy", "medium", "hard", "medium"]
def diff(i): return DIFFS[i % len(DIFFS)]

NAMES = [("Ram","राम"),("Sita","सीता"),("Amit","अ Amit".replace(" ","")),("Priya","प्रिया"),
         ("Rahul","राहुल"),("Anita","अनीता"),("Vijay","विजय"),("Kavita","कविता"),
         ("Arun","अरुण"),("Meena","मीना"),("Rohan","रोहन"),("Pooja","पूजा"),
         ("Kiran","किरण"),("Deepak","दीपक"),("Sunita","सुनीता"),("Manoj","मनोज")]
NAMES[2] = ("Amit", "अमित")

# ============================================================ REASONING
S = "Reasoning"

# ---------- 1. Number and Letter Series ----------
def gen_series():
    ch = REAS_CH[0]; i = 0
    def series_q(terms, ans, rule_en, rule_hi, d="medium", missing_mid=False):
        nonlocal i; i += 1
        disp = ", ".join(str(t) for t in terms)
        if missing_mid:
            q = f"Series: {disp} — what is the missing term?"
            qh = f"श्रेणी: {disp} — लुप्त पद क्या है?"
        else:
            q = f"Series: {disp}, ? — what is the next term?"
            qh = f"श्रेणी: {disp}, ? — अगला पद क्या है?"
        assert isinstance(ans, int)
        if missing_mid: form = "series-missing"
        elif "each term changes" in rule_en: form = "series-ap"
        elif "differences increase" in rule_en: form = "series-diff-inc"
        elif rule_en.startswith("subtract"): form = "series-diff-dec"
        elif "consecutive primes" in rule_en: form = "series-prime"
        elif "alternately add" in rule_en: form = "series-alt-add"
        elif "alternately multiply" in rule_en: form = "series-alt-mul"
        elif "terms are squares" in rule_en or "terms are cubes" in rule_en: form = "series-powers"
        else: form = "series-geo"
        add(S, ch, q, qh, str(ans), str(ans), num_ds(ans),
            f"Rule: {rule_en}. So the term is {ans}.",
            f"नियम: {rule_hi}। अतः पद {ans} है।", d, form)
    # AP
    for _ in range(14):
        a, dlt = RNG.randint(2, 60), RNG.choice([3,4,5,6,7,8,9,11,12,15,-3,-4,-6,-7])
        terms = [a + dlt*k for k in range(5)]; ans = a + dlt*5
        if ans < 0: continue
        series_q(terms, ans, f"each term changes by {dlt:+d}", f"प्रत्येक पद में {dlt:+d} का परिवर्तन होता है", "easy")
    # increasing differences
    for _ in range(14):
        a, d0, inc = RNG.randint(1, 30), RNG.randint(2, 9), RNG.choice([1,2,3])
        terms, cur, dlt = [a], a, d0
        for k in range(4): cur += dlt; terms.append(cur); dlt += inc
        ans = cur + dlt
        series_q(terms, ans, f"differences increase by {inc} each time ({d0}, {d0+inc}, {d0+2*inc}, ...); next difference is {dlt}",
                 f"अंतर हर बार {inc} बढ़ता है ({d0}, {d0+inc}, {d0+2*inc}, ...); अगला अंतर {dlt} है", "medium")
    # decreasing differences (descending)
    for _ in range(8):
        a, d0 = RNG.randint(90, 160), RNG.randint(9, 14)
        terms, cur, dlt = [a], a, d0
        for k in range(4): cur -= dlt; terms.append(cur); dlt -= 1
        ans = cur - dlt
        series_q(terms, ans, f"subtract {d0}, then {d0-1}, {d0-2}, ...; next subtract {dlt}",
                 f"पहले {d0}, फिर {d0-1}, {d0-2}, ... घटाएँ; अगली बार {dlt} घटेगा", "medium")
    # geometric / x a + b
    for _ in range(16):
        a, m, b = RNG.randint(1, 9), RNG.choice([2,2,3]), RNG.choice([-1,0,1,2,3,-2])
        terms, cur = [a], a
        for k in range(4): cur = cur*m + b; terms.append(cur)
        ans = cur*m + b
        if ans > 5000: continue
        rule = f"multiply by {m}" + (f" and add {b}" if b > 0 else f" and subtract {-b}" if b < 0 else "")
        ruleh = f"{m} से गुणा करें" + (f" और {b} जोड़ें" if b > 0 else f" और {-b} घटाएँ" if b < 0 else "")
        series_q(terms, ans, rule + " each time", ruleh + " — हर बार यही करें", "medium" if m == 2 else "hard")
    # squares / cubes +- c
    for _ in range(16):
        kind = RNG.choice(["sq", "sq", "cu"]); start = RNG.randint(1, 6); c = RNG.choice([-2,-1,0,1,2,3])
        f = (lambda n: n*n + c) if kind == "sq" else (lambda n: n**3 + c)
        terms = [f(start+k) for k in range(5)]; ans = f(start+5)
        base_en = "squares" if kind == "sq" else "cubes"
        base_hi = "वर्ग" if kind == "sq" else "घन"
        adj = "" if c == 0 else (f" {'+' if c>0 else '−'} {abs(c)}")
        series_q(terms, ans, f"terms are {base_en} of {start}, {start+1}, {start+2}, ...{adj}; next is {start+5} {'squared' if kind=='sq' else 'cubed'}{adj} = {ans}",
                 f"पद {start}, {start+1}, {start+2}, ... के {base_hi} हैं{adj}; अगला {start+5} का {base_hi}{adj} = {ans} है", "medium")
    # add primes / odd numbers
    primes = [2,3,5,7,11,13,17,19,23,29,31,37]
    for _ in range(10):
        a, si = RNG.randint(2, 40), RNG.randint(0, 5)
        terms, cur = [a], a
        for k in range(4): cur += primes[si+k]; terms.append(cur)
        ans = cur + primes[si+4]
        series_q(terms, ans, f"add consecutive primes {primes[si]}, {primes[si+1]}, {primes[si+2]}, ...; next add {primes[si+4]}",
                 f"क्रमागत अभाज्य संख्याएँ {primes[si]}, {primes[si+1]}, {primes[si+2]}, ... जोड़ें; अगली बार {primes[si+4]} जोड़ें", "hard")
    # alternating operations
    for _ in range(12):
        a, p, qq = RNG.randint(3, 30), RNG.randint(2, 9), RNG.randint(2, 9)
        if p == qq: continue
        terms, cur = [a], a
        for k in range(4): cur += (p if k % 2 == 0 else qq); terms.append(cur)
        ans = cur + p
        series_q(terms, ans, f"alternately add {p} and {qq}; the next step adds {p}",
                 f"बारी-बारी से {p} और {qq} जोड़ें; अगला चरण {p} जोड़ना है", "medium")
    for _ in range(8):
        a, p = RNG.randint(2, 12), RNG.randint(3, 15)
        terms, cur = [a], a
        for k in range(4):
            cur = cur*2 if k % 2 == 0 else cur + p; terms.append(cur)
        ans = cur*2
        series_q(terms, ans, f"alternately multiply by 2 and add {p}; the next step multiplies by 2",
                 f"बारी-बारी से 2 से गुणा और {p} जोड़ें; अगला चरण 2 से गुणा है", "hard")
    # missing middle term (AP / squares)
    for _ in range(10):
        a, dlt = RNG.randint(3, 50), RNG.choice([4,5,6,7,8,9,12])
        full = [a + dlt*k for k in range(6)]; pos = RNG.choice([2,3])
        terms = [("?" if k == pos else t) for k, t in enumerate(full)]
        series_q(terms, full[pos], f"each term increases by {dlt}; {full[pos-1]} + {dlt} = {full[pos]}",
                 f"प्रत्येक पद {dlt} बढ़ता है; {full[pos-1]} + {dlt} = {full[pos]}", "easy", missing_mid=True)
    # letter series
    for _ in range(18):
        start, step = RNG.randint(0, 15), RNG.choice([1,2,3,-1,-2,-3,4])
        idx = [start + step*k for k in range(6)]
        if min(idx) < 0 or max(idx) > 25: continue
        letters = [chr(65+x) for x in idx]
        ans = letters[5]
        ds = pick([chr(65+x) for x in range(26)], [ans])
        add(S, ch, f"Letter series: {', '.join(letters[:5])}, ? — what is the next letter?",
            f"अक्षर श्रेणी: {', '.join(letters[:5])}, ? — अगला अक्षर क्या है?",
            ans, ans, ds,
            f"Each letter moves {step:+d} place(s) in the alphabet ({letters[0]}={idx[0]+1}, {letters[1]}={idx[1]+1}, ...), so next is {ans} (position {idx[5]+1}).",
            f"प्रत्येक अक्षर वर्णमाला में {step:+d} स्थान आगे बढ़ता है ({letters[0]}={idx[0]+1}, {letters[1]}={idx[1]+1}, ...), अतः अगला {ans} (स्थान {idx[5]+1}) है।",
            "easy" if abs(step) <= 2 else "medium", "letter-series")
    # letter alternating steps
    for _ in range(10):
        start, p, qq = RNG.randint(0, 8), RNG.choice([2,3,4]), RNG.choice([1,2,5])
        if p == qq: continue
        idx, cur = [start], start
        for k in range(5): cur += (p if k % 2 == 0 else qq); idx.append(cur)
        if max(idx) > 25: continue
        letters = [chr(65+x) for x in idx]; ans = letters[5]
        add(S, ch, f"Letter series: {', '.join(letters[:5])}, ? — what is the next letter?",
            f"अक्षर श्रेणी: {', '.join(letters[:5])}, ? — अगला अक्षर क्या है?",
            ans, ans, pick([chr(65+x) for x in range(26)], [ans]),
            f"Steps alternate +{p}, +{qq}, +{p}, +{qq}; the next step is +{p}, giving {ans}.",
            f"चरण बारी-बारी से +{p}, +{qq}, +{p}, +{qq} हैं; अगला चरण +{p} है, जिससे {ans} मिलता है।",
            "medium", "letter-series-alt")
    # letter-number mixed: A1, C3, E5...
    for _ in range(8):
        start, step = RNG.randint(0, 10), RNG.choice([2,3])
        pairs = [(chr(65+start+step*k), start+step*k+1) for k in range(5)]
        if pairs[-1][1] > 26: continue
        disp = ", ".join(f"{l}{n}" for l, n in pairs)
        al, an = chr(65+start+step*5), start+step*5+1
        if an > 26: continue
        ans = f"{al}{an}"
        ds = [(f"{chr(65+RNG.randint(0,25))}{RNG.randint(1,26)}",)*2 for _ in range(6)]
        add(S, ch, f"Series: {disp}, ? — what is the next term?",
            f"श्रेणी: {disp}, ? — अगला पद क्या है?", ans, ans, ds,
            f"The letter advances {step} places each time and the number is the letter's alphabet position, so next is {ans}.",
            f"अक्षर हर बार {step} स्थान आगे बढ़ता है और संख्या अक्षर का वर्णमाला-स्थान है, अतः अगला पद {ans} है।",
            "medium", "letter-number")

# ---------- 2. Analogy and Classification ----------
WORD_ANALOGY = [
    # (a_en,a_hi,b_en,b_hi, c_en,c_hi, d_en,d_hi, relation_en, relation_hi, pool_en_hi)
    ("Doctor","डॉक्टर","Hospital","अस्पताल","Teacher","शिक्षक","School","विद्यालय","workplace","कार्यस्थल"),
    ("Chef","रसोइया","Kitchen","रसोई","Farmer","किसान","Field","खेत","workplace","कार्यस्थल"),
    ("Bird","पक्षी","Nest","घोंसला","Bee","मधुमक्खी","Hive","छत्ता","home","घर"),
    ("Dog","कुत्ता","Puppy","पिल्ला","Cat","बिल्ली","Kitten","बिल्ली का बच्चा","young one","बच्चा"),
    ("Cow","गाय","Calf","बछड़ा","Horse","घोड़ा","Foal","बछेड़ा","young one","बच्चा"),
    ("Pen","कलम","Write","लिखना","Knife","चाकू","Cut","काटना","use","उपयोग"),
    ("Key","चाबी","Lock","ताला","Password","पासवर्ड","Account","खाता","opens","खोलता है"),
    ("Book","पुस्तक","Pages","पृष्ठ","Wall","दीवार","Bricks","ईंटें","made of parts","भागों से बना"),
    ("Wheel","पहिया","Car","कार","Wing","पंख","Aeroplane","हवाई जहाज़","part of","का भाग"),
    ("India","भारत","New Delhi","नई दिल्ली","Japan","जापान","Tokyo","टोक्यो","capital","राजधानी"),
    ("France","फ्रांस","Paris","पेरिस","Italy","इटली","Rome","रोम","capital","राजधानी"),
    ("Uttarakhand","उत्तराखंड","Dehradun","देहरादून","Uttar Pradesh","उत्तर प्रदेश","Lucknow","लखनऊ","capital","राजधानी"),
    ("Rajasthan","राजस्थान","Jaipur","जयपुर","Gujarat","गुजरात","Gandhinagar","गांधीनगर","capital","राजधानी"),
    ("Hot","गरम","Cold","ठंडा","Day","दिन","Night","रात","opposite","विलोम"),
    ("Big","बड़ा","Small","छोटा","Tall","लंबा","Short","छोटा कद","opposite","विलोम"),
    ("Happy","खुश","Sad","उदास","Rich","अमीर","Poor","गरीब","opposite","विलोम"),
    ("Fast","तेज़","Quick","शीघ्र","Slow","धीमा","Gradual","मंद","synonym","पर्यायवाची"),
    ("Begin","आरंभ","Start","शुरू","End","अंत","Finish","समाप्त","synonym","पर्यायवाची"),
    ("Eye","आँख","See","देखना","Ear","कान","Hear","सुनना","sense organ function","इंद्रिय का कार्य"),
    ("Hand","हाथ","Glove","दस्ताना","Foot","पैर","Sock","मोज़ा","worn on","पर पहना जाता है"),
    ("Fish","मछली","Water","पानी","Bird","पक्षी","Sky","आकाश","lives/moves in","में रहता/उड़ता है"),
    ("Author","लेखक","Book","पुस्तक","Painter","चित्रकार","Painting","चित्र","creator and creation","रचयिता और रचना"),
    ("Tailor","दर्ज़ी","Clothes","कपड़े","Carpenter","बढ़ई","Furniture","फ़र्नीचर","makes","बनाता है"),
    ("Sun","सूर्य","Day","दिन","Moon","चंद्रमा","Night","रात","associated time","संबंधित समय"),
    ("Thermometer","थर्मामीटर","Temperature","तापमान","Barometer","बैरोमीटर","Pressure","दाब","measures","मापता है"),
    ("Scale","तराज़ू","Weight","वज़न","Clock","घड़ी","Time","समय","measures","मापता है"),
    ("Soldier","सैनिक","Army","सेना","Sailor","नाविक","Navy","नौसेना","member of force","सेना का सदस्य"),
    ("Rose","गुलाब","Flower","फूल","Mango","आम","Fruit","फल","category","वर्ग"),
    ("Cricket","क्रिकेट","Bat","बल्ला","Football","फ़ुटबॉल","Ball","गेंद","main equipment","मुख्य उपकरण"),
    ("Teacher","शिक्षक","Student","छात्र","Doctor","डॉक्टर","Patient","रोगी","serves","की सेवा करता है"),
]
ODD_WORDS = [
    ("Fruits","फल",[("Mango","आम"),("Apple","सेब"),("Banana","केला"),("Orange","संतरा"),("Grapes","अंगूर")],("Potato","आलू")),
    ("Vegetables","सब्ज़ियाँ",[("Potato","आलू"),("Onion","प्याज़"),("Carrot","गाजर"),("Cabbage","पत्तागोभी")],("Mango","आम")),
    ("Metals","धातुएँ",[("Iron","लोहा"),("Copper","ताँबा"),("Gold","सोना"),("Silver","चाँदी")],("Wood","लकड़ी")),
    ("Rivers","नदियाँ",[("Ganga","गंगा"),("Yamuna","यमुना"),("Godavari","गोदावरी"),("Kaveri","कावेरी")],("Himalaya","हिमालय")),
    ("Planets","ग्रह",[("Mars","मंगल"),("Venus","शुक्र"),("Jupiter","बृहस्पति"),("Saturn","शनि")],("Moon","चंद्रमा")),
    ("Birds","पक्षी",[("Sparrow","गौरैया"),("Pigeon","कबूतर"),("Parrot","तोता"),("Crow","कौआ")],("Bat","चमगादड़")),
    ("Animals (mammals)","स्तनधारी",[("Dog","कुत्ता"),("Cow","गाय"),("Horse","घोड़ा"),("Elephant","हाथी")],("Snake","साँप")),
    ("Professions","पेशे",[("Teacher","शिक्षक"),("Doctor","डॉक्टर"),("Engineer","अभियंता"),("Lawyer","वकील")],("Hospital","अस्पताल")),
    ("Colours","रंग",[("Red","लाल"),("Blue","नीला"),("Green","हरा"),("Yellow","पीला")],("Circle","वृत्त")),
    ("Shapes","आकृतियाँ",[("Circle","वृत्त"),("Square","वर्ग"),("Triangle","त्रिभुज"),("Rectangle","आयत")],("Red","लाल")),
    ("Days","दिन",[("Monday","सोमवार"),("Tuesday","मंगलवार"),("Friday","शुक्रवार"),("Sunday","रविवार")],("January","जनवरी")),
    ("Months","महीने",[("January","जनवरी"),("March","मार्च"),("August","अगस्त"),("December","दिसंबर")],("Monday","सोमवार")),
    ("Instruments (musical)","वाद्य यंत्र",[("Tabla","तबला"),("Flute","बाँसुरी"),("Violin","वायलिन"),("Harmonium","हारमोनियम")],("Camera","कैमरा")),
    ("Vehicles","वाहन",[("Bus","बस"),("Train","रेलगाड़ी"),("Car","कार"),("Bicycle","साइकिल")],("Road","सड़क")),
    ("Grains","अनाज",[("Wheat","गेहूँ"),("Rice","चावल"),("Maize","मक्का"),("Barley","जौ")],("Milk","दूध")),
    ("Trees","पेड़",[("Mango tree","आम का पेड़"),("Neem","नीम"),("Peepal","पीपल"),("Banyan","बरगद")],("Rose plant","गुलाब का पौधा")),
]
def gen_analogy():
    ch = REAS_CH[1]
    # number analogy
    rules = [
        (lambda n: n*n, "square of the number", "संख्या का वर्ग"),
        (lambda n: n*n+1, "square plus 1", "वर्ग जमा 1"),
        (lambda n: n*n-1, "square minus 1", "वर्ग घटा 1"),
        (lambda n: n*(n+1), "number × (number+1)", "संख्या × (संख्या+1)"),
        (lambda n: n*(n-1), "number × (number−1)", "संख्या × (संख्या−1)"),
        (lambda n: n**3, "cube of the number", "संख्या का घन"),
        (lambda n: 2*n+3, "twice the number plus 3", "संख्या का दोगुना जमा 3"),
        (lambda n: 3*n-2, "three times the number minus 2", "संख्या का तिगुना घटा 2"),
        (lambda n: n*n+n, "square plus the number", "वर्ग जमा संख्या"),
    ]
    for _ in range(30):
        f, ren, rhi = RNG.choice(rules); a, b = RNG.sample(range(3, 21), 2)
        if f(a) > 9000 or f(b) > 9000: continue
        ans = f(b)
        add(S, ch, f"Analogy: {a} : {f(a)} :: {b} : ?", f"सादृश्य: {a} : {f(a)} :: {b} : ?",
            str(ans), str(ans), num_ds(ans),
            f"The second number is the {ren}: {a} → {f(a)}, so {b} → {ans}.",
            f"दूसरी संख्या {rhi} है: {a} → {f(a)}, अतः {b} → {ans}।",
            "hard", "num-analogy")
    # letter analogy shift
    for _ in range(16):
        shift = RNG.choice([1,2,3,4,-1,-2,5])
        a = RNG.randint(0, 20); c = RNG.randint(0, 20)
        if not (0 <= a+shift <= 25 and 0 <= c+shift <= 25) or a == c: continue
        A, B, C, D = chr(65+a), chr(65+a+shift), chr(65+c), chr(65+c+shift)
        add(S, ch, f"Analogy: {A} : {B} :: {C} : ?", f"सादृश्य: {A} : {B} :: {C} : ?",
            D, D, pick([chr(65+x) for x in range(26)], [D]),
            f"{A} moves {shift:+d} place(s) to become {B}; applying the same shift to {C} gives {D}.",
            f"{A} {shift:+d} स्थान आगे बढ़कर {B} बनता है; वही परिवर्तन {C} पर लगाने से {D} मिलता है।",
            "medium", "letter-analogy")
    # opposite letter analogy
    for _ in range(8):
        a, c = RNG.sample(range(26), 2)
        A, B, C, D = chr(65+a), chr(90-a), chr(65+c), chr(90-c)
        add(S, ch, f"Analogy: {A} : {B} :: {C} : ?", f"सादृश्य: {A} : {B} :: {C} : ?",
            D, D, pick([chr(65+x) for x in range(26)], [D]),
            f"{B} is the opposite letter of {A} (A↔Z, B↔Y, ...), so the opposite of {C} is {D}.",
            f"{B}, {A} का विपरीत अक्षर है (A↔Z, B↔Y, ...), अतः {C} का विपरीत {D} है।",
            "medium", "opposite-analogy")
    # word analogy
    all_d = [(r[6], r[7]) for r in WORD_ANALOGY] + [(r[2], r[3]) for r in WORD_ANALOGY]
    for r in WORD_ANALOGY:
        a_en,a_hi,b_en,b_hi,c_en,c_hi,d_en,d_hi,rel_en,rel_hi = r
        add(S, ch, f"Analogy: {a_en} : {b_en} :: {c_en} : ?",
            f"सादृश्य: {a_hi} : {b_hi} :: {c_hi} : ?",
            d_en, d_hi, pick(all_d, [(d_en, d_hi), (c_en, c_hi), (b_en, b_hi)]),
            f"The relation is '{rel_en}': {a_en} → {b_en}, so {c_en} → {d_en}.",
            f"संबंध '{rel_hi}' है: {a_hi} → {b_hi}, अतः {c_hi} → {d_hi}।",
            "medium", "word-analogy")
        # reversed direction form for some
        add(S, ch, f"Analogy: {c_en} : {d_en} :: {a_en} : ?",
            f"सादृश्य: {c_hi} : {d_hi} :: {a_hi} : ?",
            b_en, b_hi, pick(all_d, [(b_en, b_hi), (a_en, a_hi), (d_en, d_hi)]),
            f"The relation is '{rel_en}': {c_en} → {d_en}, so {a_en} → {b_en}.",
            f"संबंध '{rel_hi}' है: {c_hi} → {d_hi}, अतः {a_hi} → {b_hi}।",
            "medium", "word-analogy-rev")
    # odd one out: numbers
    def is_prime(n): return n > 1 and all(n % p for p in range(2, int(n**0.5)+1))
    primes = [n for n in range(3, 80) if is_prime(n)]
    comps = [n for n in range(4, 80) if not is_prime(n)]
    for _ in range(14):
        grp = RNG.sample(primes, 3); odd = RNG.choice(comps)
        opts = grp + [odd]; RNG.shuffle(opts)
        add(S, ch, f"Choose the odd one out: {', '.join(map(str, opts))}",
            f"विषम संख्या चुनिए: {', '.join(map(str, opts))}",
            str(odd), str(odd), [(str(x), str(x)) for x in grp],
            f"{grp[0]}, {grp[1]} and {grp[2]} are prime numbers, but {odd} is not prime.",
            f"{grp[0]}, {grp[1]} और {grp[2]} अभाज्य संख्याएँ हैं, परंतु {odd} अभाज्य नहीं है।",
            "easy", "odd-prime")
    for _ in range(12):
        kind = RNG.choice(["square", "cube", "even", "multiple"])
        if kind == "square":
            grp = [n*n for n in RNG.sample(range(3, 16), 3)]
            odd = RNG.choice([n for n in range(10, 200) if int(n**0.5)**2 != n])
            ren, rhi = "perfect squares", "पूर्ण वर्ग"
        elif kind == "cube":
            grp = [n**3 for n in RNG.sample(range(2, 9), 3)]
            odd = RNG.choice([n for n in range(10, 500) if round(n ** (1/3))**3 != n])
            ren, rhi = "perfect cubes", "पूर्ण घन"
        elif kind == "even":
            grp = [RNG.randrange(4, 100, 2) for _ in range(3)]
            odd = RNG.randrange(5, 100, 2); ren, rhi = "even numbers", "सम संख्याएँ"
        else:
            m = RNG.choice([3,4,5,6,7,9])
            grp = [m*n for n in RNG.sample(range(3, 20), 3)]
            odd = RNG.choice([n for n in range(10, 150) if n % m != 0])
            ren, rhi = f"multiples of {m}", f"{m} के गुणज"
        if len(set(grp)) < 3 or odd in grp: continue
        opts = grp + [odd]; RNG.shuffle(opts)
        add(S, ch, f"Choose the odd one out: {', '.join(map(str, opts))}",
            f"विषम संख्या चुनिए: {', '.join(map(str, opts))}",
            str(odd), str(odd), [(str(x), str(x)) for x in grp],
            f"Except {odd}, all the numbers are {ren}.",
            f"{odd} को छोड़कर सभी संख्याएँ {rhi} हैं।", "easy", "odd-num")
    # odd one out: words (two variants each)
    for cat_en, cat_hi, members, odd in ODD_WORDS:
        for trial in range(2):
            grp = RNG.sample(members, 3)
            opts = grp + [odd]; RNG.shuffle(opts)
            add(S, ch, f"Choose the odd one out: {', '.join(x[0] for x in opts)}",
                f"विषम शब्द चुनिए: {', '.join(x[1] for x in opts)}",
                odd[0], odd[1], grp,
                f"Except {odd[0]}, all belong to the group '{cat_en}'.",
                f"{odd[1]} को छोड़कर सभी '{cat_hi}' वर्ग के हैं।", "easy", "odd-word")
    # classification: which belongs to group
    for cat_en, cat_hi, members, odd in ODD_WORDS:
        grp = RNG.sample(members, 1)[0]
        others = [x[3] for x in ODD_WORDS if x[0] != cat_en]
        add(S, ch, f"Which of the following belongs to the group '{cat_en}'?",
            f"निम्नलिखित में से कौन '{cat_hi}' वर्ग में आता है?",
            grp[0], grp[1], pick(others, [grp]),
            f"{grp[0]} belongs to '{cat_en}'; the others do not.",
            f"{grp[1]} '{cat_hi}' वर्ग में आता है; अन्य नहीं आते।", "easy", "classify")

# ---------- 3. Coding-Decoding ----------
WORDS = ["SUN","MOON","STAR","BOOK","TREE","RIVER","HILL","ROAD","KING","QUEEN","FISH","BIRD",
         "LION","TIGER","APPLE","MANGO","WATER","EARTH","LIGHT","NIGHT","HOUSE","SCHOOL","TRAIN",
         "INDIA","DELHI","GANGA","HINDI","POLICE","ARMY","DOCTOR","TEACHER","FRIEND","GARDEN",
         "MARKET","VILLAGE","MOUNTAIN","CAPTAIN","JOURNEY","MORNING","EVENING","WINTER","SUMMER"]
def shift_word(w, k): return "".join(chr(65 + (ord(c)-65+k) % 26) for c in w)
def opp_word(w): return "".join(chr(90-(ord(c)-65)) for c in w)
def gen_coding():
    ch = REAS_CH[2]
    for _ in range(22):
        w, k = RNG.choice(WORDS), RNG.choice([1,2,3,-1,-2,-3,4,-4,5])
        code = shift_word(w, k)
        ds = [shift_word(w, k+d) for d in RNG.sample([-2,-1,1,2,3], 3)]
        add(S, ch, f"If each letter of {w} is shifted by {k:+d} place(s) in the alphabet, what is the code?",
            f"यदि {w} के प्रत्येक अक्षर को वर्णमाला में {k:+d} स्थान खिसकाया जाए, तो कूट क्या होगा?",
            code, code, [(x, x) for x in ds],
            f"Shifting every letter of {w} by {k:+d} gives {code} (e.g. {w[0]} → {code[0]}).",
            f"{w} के प्रत्येक अक्षर को {k:+d} स्थान खिसकाने से {code} मिलता है (जैसे {w[0]} → {code[0]})।",
            "easy" if abs(k) <= 2 else "medium", "shift")
    for _ in range(16):
        w, k = RNG.choice(WORDS), RNG.choice([1,2,3,-1,-2])
        code = shift_word(w, k); w2 = RNG.choice([x for x in WORDS if x != w])
        ans = shift_word(w2, k)
        ds = [shift_word(w2, k+d) for d in RNG.sample([-2,-1,1,2], 3)]
        add(S, ch, f"In a code, {w} is written as {code}. How is {w2} written in the same code?",
            f"एक कूट भाषा में {w} को {code} लिखा जाता है। उसी कूट में {w2} कैसे लिखा जाएगा?",
            ans, ans, [(x, x) for x in ds],
            f"Each letter of {w} is shifted by {k:+d} to get {code}; applying the same shift to {w2} gives {ans}.",
            f"{w} का प्रत्येक अक्षर {k:+d} स्थान खिसककर {code} बनता है; वही नियम {w2} पर लगाने से {ans} मिलता है।",
            "medium", "shift-example")
    for _ in range(12):
        w = RNG.choice(WORDS); code = opp_word(w)
        ds = [shift_word(w, d) for d in RNG.sample([1,2,-1,3], 3)]
        add(S, ch, f"If A is coded as Z, B as Y, C as X and so on (opposite letters), how is {w} coded?",
            f"यदि A का कूट Z, B का Y, C का X आदि (विपरीत अक्षर) है, तो {w} का कूट क्या होगा?",
            code, code, [(x, x) for x in ds],
            f"Replace each letter by its opposite (A↔Z, B↔Y, ...): {w} → {code}.",
            f"प्रत्येक अक्षर को उसके विपरीत अक्षर से बदलें (A↔Z, B↔Y, ...): {w} → {code}।",
            "medium", "opposite")
    for _ in range(14):
        w = RNG.choice(WORDS)
        total = sum(ord(c)-64 for c in w)
        parts = "+".join(str(ord(c)-64) for c in w)
        add(S, ch, f"If A = 1, B = 2, ..., Z = 26, what is the sum of the letter values of {w}?",
            f"यदि A = 1, B = 2, ..., Z = 26 है, तो {w} के अक्षरों के मानों का योग क्या है?",
            str(total), str(total), num_ds(total),
            f"{w} = {parts} = {total}.", f"{w} = {parts} = {total}।", "medium", "pos-sum")
    for _ in range(12):
        w = RNG.choice([x for x in WORDS if len(x) <= 5])
        code = "".join(str(ord(c)-64) for c in w)
        variants = []
        for _t in range(8):
            v = list(code); p = RNG.randrange(len(v)); v[p] = str(RNG.randint(0, 9))
            if "".join(v) != code: variants.append("".join(v))
        add(S, ch, f"If A = 1, B = 2, ..., Z = 26, how is {w} coded (writing each letter's number)?",
            f"यदि A = 1, B = 2, ..., Z = 26 है, तो {w} का कूट क्या होगा (प्रत्येक अक्षर का अंक लिखकर)?",
            code, code, [(x, x) for x in variants],
            f"{', '.join(f'{c}={ord(c)-64}' for c in w)}, so {w} = {code}.",
            f"{', '.join(f'{c}={ord(c)-64}' for c in w)}, अतः {w} = {code}।", "easy", "pos-concat")
    for _ in range(10):
        w = RNG.choice(WORDS); ans = w[::-1]
        ds = [shift_word(w, 1), w[1:] + w[0], w[-1] + w[:-1]]
        add(S, ch, f"In a code the letters of a word are written in reverse order. How is {w} written?",
            f"एक कूट में शब्द के अक्षर उल्टे क्रम में लिखे जाते हैं। {w} कैसे लिखा जाएगा?",
            ans, ans, [(x, x) for x in ds],
            f"Reversing the order of letters in {w} gives {ans}.",
            f"{w} के अक्षरों का क्रम उलटने से {ans} मिलता है।", "easy", "reverse")
    for _ in range(12):
        w, k = RNG.choice(WORDS), RNG.choice([1,2,-1])
        ans = shift_word(w[::-1], k)
        ds = [shift_word(w, k), w[::-1], shift_word(w[::-1], k+1)]
        add(S, ch, f"A word is coded by reversing its letters and then shifting each letter by {k:+d}. How is {w} coded?",
            f"एक शब्द का कूट अक्षरों को उलटकर फिर प्रत्येक अक्षर को {k:+d} स्थान खिसकाकर बनाया जाता है। {w} का कूट क्या होगा?",
            ans, ans, [(x, x) for x in ds],
            f"Reverse {w} → {w[::-1]}, then shift each letter by {k:+d} → {ans}.",
            f"{w} को उलटें → {w[::-1]}, फिर प्रत्येक अक्षर {k:+d} स्थान खिसकाएँ → {ans}।",
            "hard", "reverse-shift")
    for _ in range(10):
        w = RNG.choice(WORDS)
        total = sum(27-(ord(c)-64) for c in w)
        parts = "+".join(str(27-(ord(c)-64)) for c in w)
        add(S, ch, f"If A = 26, B = 25, ..., Z = 1 (reverse positions), what is the sum of the letter values of {w}?",
            f"यदि A = 26, B = 25, ..., Z = 1 (उल्टा क्रम) है, तो {w} के अक्षरों के मानों का योग क्या है?",
            str(total), str(total), num_ds(total),
            f"In reverse positions {w} = {parts} = {total}.",
            f"उल्टे क्रम में {w} = {parts} = {total}।", "hard", "rev-pos-sum")
    for _ in range(10):
        # decode: given code, find word (shift back)
        w, k = RNG.choice(WORDS), RNG.choice([1,2,3,-1,-2])
        code = shift_word(w, k)
        ds = [shift_word(w, d) for d in RNG.sample([-2,-1,1,2], 3) if shift_word(w, d) != w]
        add(S, ch, f"In a code each letter is shifted by {k:+d} place(s). The code word is {code}. What is the original word?",
            f"एक कूट में प्रत्येक अक्षर {k:+d} स्थान खिसकाया जाता है। कूट शब्द {code} है। मूल शब्द क्या है?",
            w, w, [(x, x) for x in ds],
            f"Shift each letter of {code} back by {-k:+d} to get {w}.",
            f"{code} के प्रत्येक अक्षर को {-k:+d} स्थान वापस खिसकाने से {w} मिलता है।",
            "medium", "decode")
    for _ in range(8):
        w = RNG.choice([x for x in WORDS if len(x) >= 4])
        ans = w[-1] + w[1:-1] + w[0]
        if ans == w: continue
        ds = [w[::-1], w[1:] + w[0], shift_word(w, 1)]
        add(S, ch, f"In a code the first and last letters of a word are interchanged. How is {w} coded?",
            f"एक कूट में शब्द के पहला और अंतिम अक्षर आपस में बदल दिए जाते हैं। {w} का कूट क्या होगा?",
            ans, ans, [(x, x) for x in ds],
            f"Interchanging the first letter {w[0]} and last letter {w[-1]} of {w} gives {ans}.",
            f"{w} के पहले अक्षर {w[0]} और अंतिम अक्षर {w[-1]} को बदलने से {ans} मिलता है।",
            "easy", "swap-ends")

# ---------- 4. Direction, Blood Relation and Ranking ----------
DIRS = [("North","उत्तर"),("East","पूर्व"),("South","दक्षिण"),("West","पश्चिम")]
def gen_direction():
    ch = REAS_CH[3]
    for _ in range(20):
        start = RNG.randrange(4); turns = [RNG.choice(["right","left"]) for _ in range(RNG.choice([2,3,3,4]))]
        cur = start; steps_en, steps_hi = [], []
        for t in turns:
            cur = (cur + (1 if t == "right" else -1)) % 4
            steps_en.append(f"turn {t} → {DIRS[cur][0]}")
            steps_hi.append(f"{'दाएँ' if t=='right' else 'बाएँ'} मुड़ें → {DIRS[cur][1]}")
        ans = DIRS[cur]
        turn_en = ", then ".join(f"turn {t}" for t in turns)
        turn_hi = ", फिर ".join("दाएँ मुड़ते हैं" if t == "right" else "बाएँ मुड़ते हैं" for t in turns)
        add(S, ch, f"Facing {DIRS[start][0].lower()}, you {turn_en}. Which direction are you facing now?",
            f"{DIRS[start][1]} की ओर मुँह करके आप {turn_hi}। अब आपका मुँह किस दिशा की ओर है?",
            ans[0], ans[1], [d for d in DIRS if d != ans],
            f"Start facing {DIRS[start][0]}: " + "; ".join(steps_en) + f". So you face {ans[0]}.",
            f"{DIRS[start][1]} से शुरू करें: " + "; ".join(steps_hi) + f"। अतः मुँह {ans[1]} की ओर है।",
            "medium", "turns")
    for _ in range(16):
        # walk: north a, east b, south c ... net displacement / direction from start
        a, b, c = RNG.randint(3, 15), RNG.randint(3, 15), RNG.randint(1, 14)
        if a == c: continue
        net_n = a - c
        dist = abs(net_n) + b if False else None
        # ask straight-line? use Manhattan-free: ask direction of end point wrt start (NE/SE) and east distance
        name, h1 = RNG.choice(NAMES)
        quad_en = "north-east" if net_n > 0 else "south-east"
        quad_hi = "उत्तर-पूर्व" if net_n > 0 else "दक्षिण-पूर्व"
        opts = [("north-east","उत्तर-पूर्व"),("south-east","दक्षिण-पूर्व"),("north-west","उत्तर-पश्चिम"),("south-west","दक्षिण-पश्चिम")]
        add(S, ch, f"{name} walks {a} km north, then {b} km east, then {c} km south. In which direction is {name} from the starting point?",
            f"{h1} {a} किमी उत्तर, फिर {b} किमी पूर्व, फिर {c} किमी दक्षिण चलते हैं। {h1} प्रारंभिक बिंदु से किस दिशा में है?",
            quad_en, quad_hi, [o for o in opts if o[0] != quad_en],
            f"North-south balance = {a} − {c} = {net_n} km, i.e. {abs(net_n)} km {'north' if net_n>0 else 'south'}, and {b} km east. So the end point is {quad_en} of the start.",
            f"उत्तर-दक्षिण संतुलन = {a} − {c} = {net_n} किमी, अर्थात {abs(net_n)} किमी {'उत्तर' if net_n>0 else 'दक्षिण'}, और {b} किमी पूर्व। अतः अंतिम बिंदु प्रारंभ से {quad_hi} में है।",
            "medium", "walk-direction")
        # distance east / net questions
        add(S, ch, f"{name} walks {a} km north, then {b} km east, then {a} km south. How far is {name} from the starting point?",
            f"{h1} {a} किमी उत्तर, फिर {b} किमी पूर्व, फिर {a} किमी दक्षिण चलते हैं। {h1} प्रारंभिक बिंदु से कितनी दूर है?",
            f"{b} km", f"{b} किमी",
            [(f"{v} km", f"{v} किमी") for v in {a+b, 2*a+b, abs(a-b)} if v != b],
            f"The {a} km north and {a} km south cancel out, leaving only {b} km east. So the distance from the start is {b} km.",
            f"{a} किमी उत्तर और {a} किमी दक्षिण एक-दूसरे को काट देते हैं, केवल {b} किमी पूर्व बचता है। अतः प्रारंभ से दूरी {b} किमी है।",
            "easy", "walk-distance")
    for _ in range(10):
        # shadow / sunrise-sunset direction logic
        kind = RNG.choice(["sunrise", "sunset"])
        facing = RNG.choice([0, 1, 2, 3])  # person facing this; shadow opposite sun
        # At sunrise sun in east, shadow points west. If shadow is to person's left/right...
        shadow_dir = 3 if kind == "sunrise" else 1  # west / east
        # relation of shadow to facing: compute left/right/front/back
        rel = (shadow_dir - facing) % 4
        rel_en = ["in front of", "to the right of", "behind", "to the left of"][rel]
        rel_hi = ["के सामने", "के दाएँ ओर", "के पीछे", "के बाएँ ओर"][rel]
        sun_en = "east (sunrise)" if kind == "sunrise" else "west (sunset)"
        sun_hi = "पूर्व (सूर्योदय)" if kind == "sunrise" else "पश्चिम (सूर्यास्त)"
        add(S, ch, f"At {kind} the sun is in the {sun_en.split(' ')[0]}. A person faces {DIRS[facing][0].lower()}. The person's shadow falls:",
            f"{'सूर्योदय' if kind=='sunrise' else 'सूर्यास्त'} के समय सूर्य {sun_hi} में होता है। एक व्यक्ति का मुँह {DIRS[facing][1]} की ओर है। उसकी परछाई पड़ती है:",
            rel_en + " the person", "व्यक्ति " + rel_hi,
            [(x + " the person", "व्यक्ति " + y) for x, y in
             [("in front of","के सामने"),("to the right of","के दाएँ ओर"),("behind","के पीछे"),("to the left of","के बाएँ ओर")]
             if x != rel_en],
            f"At {kind} the sun is in the {sun_en.split(' ')[0]}, so the shadow points {DIRS[shadow_dir][0].lower()}. Facing {DIRS[facing][0].lower()}, {DIRS[shadow_dir][0].lower()} is {rel_en} the person.",
            f"{'सूर्योदय' if kind=='sunrise' else 'सूर्यास्त'} पर सूर्य {sun_hi} में होता है, इसलिए परछाई {DIRS[shadow_dir][1]} की ओर पड़ती है। {DIRS[facing][1]} की ओर मुँह होने पर {DIRS[shadow_dir][1]} व्यक्ति {rel_hi} होता है।",
            "hard", "shadow")
    # blood relations: templates (statement_en, statement_hi, ans_en, ans_hi, pool, why_en, why_hi)
    blood = [
        ("{A} is the father of {B}. {B} is the mother of {C}. {A} is {C}'s:",
         "{A}, {B} के पिता हैं। {B}, {C} की माता है। {A}, {C} के क्या लगते हैं?",
         "Grandfather (maternal)","नाना", "father of mother = maternal grandfather","माता के पिता = नाना"),
        ("{A} is the father of {B}. {B} is the father of {C}. {A} is {C}'s:",
         "{A}, {B} के पिता हैं। {B}, {C} के पिता हैं। {A}, {C} के क्या लगते हैं?",
         "Grandfather (paternal)","दादा", "father of father = paternal grandfather","पिता के पिता = दादा"),
        ("{A} is the mother of {B}. {B} is the mother of {C}. {A} is {C}'s:",
         "{A}, {B} की माता है। {B}, {C} की माता है। {A}, {C} की क्या लगती है?",
         "Grandmother (maternal)","नानी", "mother of mother = maternal grandmother","माता की माता = नानी"),
        ("{A} is the mother of {B}. {B} is the father of {C}. {A} is {C}'s:",
         "{A}, {B} की माता है। {B}, {C} के पिता हैं। {A}, {C} की क्या लगती है?",
         "Grandmother (paternal)","दादी", "mother of father = paternal grandmother","पिता की माता = दादी"),
        ("{A} is the brother of {B}. {B} is the mother of {C}. {A} is {C}'s:",
         "{A}, {B} का भाई है। {B}, {C} की माता है। {A}, {C} के क्या लगते हैं?",
         "Maternal uncle","मामा", "mother's brother = maternal uncle (mama)","माता का भाई = मामा"),
        ("{A} is the brother of {B}. {B} is the father of {C}. {A} is {C}'s:",
         "{A}, {B} का भाई है। {B}, {C} के पिता हैं। {A}, {C} के क्या लगते हैं?",
         "Paternal uncle","चाचा/ताऊ", "father's brother = paternal uncle","पिता का भाई = चाचा/ताऊ"),
        ("{A} is the sister of {B}. {B} is the mother of {C}. {A} is {C}'s:",
         "{A}, {B} की बहन है। {B}, {C} की माता है। {A}, {C} की क्या लगती है?",
         "Maternal aunt","मौसी", "mother's sister = maternal aunt (mausi)","माता की बहन = मौसी"),
        ("{A} is the sister of {B}. {B} is the father of {C}. {A} is {C}'s:",
         "{A}, {B} की बहन है। {B}, {C} के पिता हैं। {A}, {C} की क्या लगती है?",
         "Paternal aunt","बुआ", "father's sister = paternal aunt (bua)","पिता की बहन = बुआ"),
        ("{A} is the son of {B}. {C} is the brother of {B}. {C} is {A}'s:",
         "{A}, {B} का पुत्र है। {C}, {B} का भाई है। {C}, {A} के क्या लगते हैं?",
         "Maternal uncle","मामा", "mother's brother = maternal uncle (mama)","माता का भाई = मामा"),
        ("{A} is the daughter of {B}. {B} is the daughter of {C}. {C} is {A}'s:",
         "{A}, {B} की पुत्री है। {B}, {C} की पुत्री है। {C}, {A} के क्या लगते हैं?",
         "Grandfather (maternal)","नाना", "mother's father = maternal grandfather (nana)","माता के पिता = नाना"),
        ("{A} is the wife of {B}. {B} is the son of {C}. {A} is {C}'s:",
         "{A}, {B} की पत्नी है। {B}, {C} का पुत्र है। {A}, {C} की क्या लगती है?",
         "Daughter-in-law","बहू", "son's wife = daughter-in-law","पुत्र की पत्नी = बहू"),
        ("{A} is the husband of {B}. {B} is the daughter of {C}. {A} is {C}'s:",
         "{A}, {B} का पति है। {B}, {C} की पुत्री है। {A}, {C} के क्या लगते हैं?",
         "Son-in-law","दामाद", "daughter's husband = son-in-law","पुत्री का पति = दामाद"),
    ]
    rel_pool = [("Grandfather (paternal)","दादा"),("Grandmother (paternal)","दादी"),
                ("Grandfather (maternal)","नाना"),("Grandmother (maternal)","नानी"),
                ("Maternal uncle","मामा"),("Paternal uncle","चाचा/ताऊ"),
                ("Maternal aunt","मौसी"),("Paternal aunt","बुआ"),
                ("Daughter-in-law","बहू"),("Son-in-law","दामाद"),
                ("Brother","भाई"),("Sister","बहन"),("Father","पिता"),("Mother","माता"),
                ("Grandfather","दादा/नाना"),("Maternal uncle/aunt","मामा/मौसी")]
    for trial in range(3):
        for (qe, qh, ae, ah, we, wh) in blood:
            (n1,h1),(n2,h2),(n3,h3) = RNG.sample(NAMES, 3)
            add(S, ch, qe.format(A=n1,B=n2,C=n3), qh.format(A=h1,B=h2,C=h3),
                ae, ah, pick(rel_pool, [(ae,ah)]),
                f"Relation chain: {we}, so the answer is {ae}.",
                f"संबंध-शृंखला: {wh}, अतः उत्तर {ah} है।", "medium", "blood")
    # ranking
    for _ in range(18):
        total = RNG.randint(20, 60); top = RNG.randint(2, total-2)
        bottom = total - top + 1
        name, hn = RNG.choice(NAMES)
        if RNG.random() < 0.5:
            add(S, ch, f"In a class of {total} students, {name} ranks {top} from the top. What is {name}'s rank from the bottom?",
                f"{total} विद्यार्थियों की कक्षा में {hn} का स्थान ऊपर से {top}वाँ है। नीचे से {hn} का स्थान क्या है?",
                str(bottom), str(bottom), num_ds(bottom),
                f"Rank from bottom = total − rank from top + 1 = {total} − {top} + 1 = {bottom}.",
                f"नीचे से स्थान = कुल − ऊपर से स्थान + 1 = {total} − {top} + 1 = {bottom}।",
                "medium", "rank")
        else:
            add(S, ch, f"In a row of {total} students, {name} is {top}th from the left and {bottom}th from the right. How many students are in the row?",
                f"{total} विद्यार्थियों की पंक्ति में {hn} बाएँ से {top}वाँ और दाएँ से {bottom}वाँ है। पंक्ति में कुल कितने विद्यार्थी हैं?",
                str(total), str(total), num_ds(total),
                f"Total = left rank + right rank − 1 = {top} + {bottom} − 1 = {total}.",
                f"कुल = बाएँ से स्थान + दाएँ से स्थान − 1 = {top} + {bottom} − 1 = {total}।",
                "medium", "rank-total")
    for _ in range(10):
        # between two ranks
        a = RNG.randint(3, 15); gap = RNG.randint(4, 12); b = a + gap
        n1, h1 = RNG.choice(NAMES)
        between = gap - 1
        add(S, ch, f"In a queue, {n1} is {a}th from the front. Another person is {b}th from the front. How many people are between them?",
            f"एक कतार में {h1} आगे से {a}वाँ है। दूसरा व्यक्ति आगे से {b}वाँ है। दोनों के बीच कितने लोग हैं?",
            str(between), str(between), num_ds(between),
            f"People between = {b} − {a} − 1 = {between}.",
            f"बीच के लोग = {b} − {a} − 1 = {between}।", "easy", "rank-between")
    for _ in range(12):
        # order comparison: chain of taller-than, ask tallest/shortest/middle
        people = RNG.sample(NAMES, 4)
        order = people[:]  # tallest -> shortest
        stmts = [(order[i], order[i+1]) for i in range(3)]
        RNG.shuffle(stmts)
        q_en = ". ".join(f"{x[0]} is taller than {y[0]}" for x, y in stmts) + "."
        q_hi = "। ".join(f"{x[1]}, {y[1]} से लंबे हैं" for x, y in stmts) + "।"
        ask = RNG.choice([0, 3, 1, 2])
        ask_en = ["Who is the tallest?", "Who is the shortest?", "Who is the second tallest?", "Who is the second shortest?"][[0,3,1,2].index(ask)]
        ask_hi = ["सबसे लंबे कौन हैं?", "सबसे छोटे कौन हैं?", "दूसरे सबसे लंबे कौन हैं?", "दूसरे सबसे छोटे कौन हैं?"][[0,3,1,2].index(ask)]
        chain_en = " > ".join(p[0] for p in order); chain_hi = " > ".join(p[1] for p in order)
        add(S, ch, f"{q_en} {ask_en}", f"{q_hi} {ask_hi}",
            order[ask][0], order[ask][1], [p for p in people if p != order[ask]],
            f"Arranging by height: {chain_en}. So the answer is {order[ask][0]}.",
            f"लंबाई के क्रम में: {chain_hi}। अतः उत्तर {order[ask][1]} है।", "medium", "order")
    for _ in range(8):
        # weekday offset
        days_en = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
        days_hi = ["सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार","रविवार"]
        start, off = RNG.randrange(7), RNG.choice([1,2,3,5,8,10,15,20])
        ans_i = (start + off) % 7
        add(S, ch, f"If today is {days_en[start]}, what day will it be after {off} day(s)?",
            f"यदि आज {days_hi[start]} है, तो {off} दिन बाद कौन-सा दिन होगा?",
            days_en[ans_i], days_hi[ans_i],
            pick(list(zip(days_en, days_hi)), [(days_en[ans_i], days_hi[ans_i])]),
            f"{off} days = {off//7} full week(s) and {off%7} extra day(s); {days_en[start]} + {off%7} day(s) = {days_en[ans_i]}.",
            f"{off} दिन = {off//7} पूरे सप्ताह और {off%7} अतिरिक्त दिन; {days_hi[start]} + {off%7} दिन = {days_hi[ans_i]}।",
            "medium", "weekday")

# ---------- 5. Seating Arrangement and Syllogism ----------
CATS = [("roses","गुलाब"),("flowers","फूल"),("plants","पौधे"),("books","पुस्तकें"),
         ("novels","उपन्यास"),("stories","कहानियाँ"),("dogs","कुत्ते"),("animals","जानवर"),
         ("mammals","स्तनधारी"),("students","विद्यार्थी"),("players","खिलाड़ी"),("singers","गायक"),
         ("teachers","शिक्षक"),("graduates","स्नातक"),("cars","कारें"),("vehicles","वाहन"),
         ("mangoes","आम"),("fruits","फल"),("pens","कलमें"),("tools","औज़ार"),
         ("doctors","डॉक्टर"),("professionals","पेशेवर"),("birds","पक्षी"),("sparrows","गौरैया")]
def gen_seating():
    ch = REAS_CH[4]
    # linear seating: generate arrangement, state clues (positions of some + adjacency), ask
    for _ in range(34):
        people = RNG.sample(NAMES, 5)
        # clues: full order described via relative statements that uniquely fix? Use direct position clues for 3 + ends
        pos = {p: i for i, p in enumerate(people)}  # 0=leftmost
        ask_person = RNG.choice(people)
        clue_people = [p for p in people if p != ask_person]
        # give positions of all others -> ask position/neighbour (deterministic, easy-medium)
        kind = RNG.choice(["position", "neighbour-right", "neighbour-left", "middle", "ends"])
        clues_en = "; ".join(f"{p[0]} is {pos[p]+1}{'st' if pos[p]==0 else 'nd' if pos[p]==1 else 'rd' if pos[p]==2 else 'th'} from the left" for p in clue_people)
        clues_hi = "; ".join(f"{p[1]} बाएँ से {pos[p]+1}वें स्थान पर है" for p in clue_people)
        order_en = "-".join(p[0] for p in people); order_hi = "-".join(p[1] for p in people)
        if kind == "position":
            ans = f"{pos[ask_person]+1}th" if pos[ask_person] > 2 else ["1st","2nd","3rd"][pos[ask_person]]
            ans_hi = f"{pos[ask_person]+1}वाँ"
            ds = [(f"{k}th" if k > 3 else ["1st","2nd","3rd"][k-1], f"{k}वाँ") for k in range(1, 6) if k != pos[ask_person]+1]
            add(S, ch, f"Five people sit in a row facing north. {clues_en}. What is {ask_person[0]}'s position from the left?",
                f"पाँच लोग उत्तर की ओर मुँह करके एक पंक्ति में बैठे हैं। {clues_hi}। बाएँ से {ask_person[1]} का स्थान क्या है?",
                ans, ans_hi, ds[:3],
                f"The only vacant place is position {pos[ask_person]+1}, so the order is {order_en} and {ask_person[0]} is {ans} from the left.",
                f"एकमात्र खाली स्थान {pos[ask_person]+1}वाँ है, अतः क्रम {order_hi} है और {ask_person[1]} बाएँ से {ans_hi} है।",
                "easy", "seat-position")
        elif kind in ("neighbour-right", "neighbour-left"):
            # pick person not at that end
            cand = [p for p in people[1:]] if kind == "neighbour-left" else people[:-1]
            p = RNG.choice(cand)
            nb = people[pos[p]-1] if kind == "neighbour-left" else people[pos[p]+1]
            side_en = "immediately to the left of" if kind == "neighbour-left" else "immediately to the right of"
            side_hi = "के ठीक बाएँ" if kind == "neighbour-left" else "के ठीक दाएँ"
            add(S, ch, f"Five people sit in a row facing north in this order from the left: {order_en}. Who sits {side_en} {p[0]}?",
                f"पाँच लोग उत्तर की ओर मुँह करके बाएँ से इस क्रम में बैठे हैं: {order_hi}। {p[1]} {side_hi} कौन बैठे हैं?",
                nb[0], nb[1], [x for x in people if x != nb][:3],
                f"In the order {order_en}, {nb[0]} sits {side_en} {p[0]}.",
                f"क्रम {order_hi} में {nb[1]}, {p[1]} {side_hi} बैठा है।", "easy", "seat-neighbour")
        elif kind == "middle":
            mid = people[2]
            add(S, ch, f"Five people sit in a row facing north in this order from the left: {order_en}. Who sits in the middle?",
                f"पाँच लोग उत्तर की ओर मुँह करके बाएँ से इस क्रम में बैठे हैं: {order_hi}। बीच में कौन बैठे हैं?",
                mid[0], mid[1], [x for x in people if x != mid][:3],
                f"With five people the middle is the 3rd place: {mid[0]} in {order_en}.",
                f"पाँच लोगों में बीच का स्थान तीसरा है: {order_hi} में {mid[1]}।", "easy", "seat-middle")
        else:
            add(S, ch, f"Five people sit in a row facing north in this order from the left: {order_en}. Who sits at the right end?",
                f"पाँच लोग उत्तर की ओर मुँह करके बाएँ से इस क्रम में बैठे हैं: {order_hi}। दाएँ सिरे पर कौन बैठे हैं?",
                people[-1][0], people[-1][1], [x for x in people if x != people[-1]][:3],
                f"The last person in the order {order_en} is {people[-1][0]}, at the right end.",
                f"क्रम {order_hi} में अंतिम व्यक्ति {people[-1][1]} है, जो दाएँ सिरे पर है।", "easy", "seat-end")
    # relative-clue seating (chain): A left of B, B left of C... shuffled, ask middle/end
    for _ in range(16):
        people = RNG.sample(NAMES, 5)
        stmts = [(people[i], people[i+1]) for i in range(4)]
        RNG.shuffle(stmts)
        q_en = ". ".join(f"{x[0]} sits immediately to the left of {y[0]}" for x, y in stmts) + "."
        q_hi = "। ".join(f"{x[1]}, {y[1]} के ठीक बाएँ बैठे हैं" for x, y in stmts) + "।"
        ask = RNG.choice([0, 2, 4])
        ask_en = ["Who sits at the left end?", "Who sits in the middle?", "Who sits at the right end?"][[0,2,4].index(ask)]
        ask_hi = ["बाएँ सिरे पर कौन बैठे हैं?", "बीच में कौन बैठे हैं?", "दाएँ सिरे पर कौन बैठे हैं?"][[0,2,4].index(ask)]
        order_en = "-".join(p[0] for p in people); order_hi = "-".join(p[1] for p in people)
        add(S, ch, f"Five people sit in a row facing north. {q_en} {ask_en}",
            f"पाँच लोग उत्तर की ओर मुँह करके एक पंक्ति में बैठे हैं। {q_hi} {ask_hi}",
            people[ask][0], people[ask][1], [p for p in people if p != people[ask]][:3],
            f"Joining the clues gives the order {order_en}, so the answer is {people[ask][0]}.",
            f"संकेतों को जोड़ने से क्रम {order_hi} मिलता है, अतः उत्तर {people[ask][1]} है।",
            "medium", "seat-chain")
    # circular seating opposite
    for _ in range(12):
        people = RNG.sample(NAMES, 6)
        order_en = ", ".join(p[0] for p in people); order_hi = ", ".join(p[1] for p in people)
        i = RNG.randrange(6); opp = people[(i+3) % 6]
        add(S, ch, f"Six people sit around a circular table facing the centre, in clockwise order: {order_en}. Who sits opposite {people[i][0]}?",
            f"छह लोग एक गोल मेज़ के चारों ओर केंद्र की ओर मुँह करके दक्षिणावर्त क्रम में बैठे हैं: {order_hi}। {people[i][1]} के सामने कौन बैठे हैं?",
            opp[0], opp[1], [p for p in people if p != opp and p != people[i]][:3],
            f"With six seats, the person opposite is three places away: opposite {people[i][0]} is {opp[0]}.",
            f"छह स्थानों में सामने वाला व्यक्ति तीन स्थान दूर होता है: {people[i][1]} के सामने {opp[1]} है।",
            "medium", "seat-circle")
    # syllogisms with verified logic templates
    # templates: (premise builder, conclusion, verdict) using A,B,C categories
    for _ in range(40):
        (a_en,a_hi),(b_en,b_hi),(c_en,c_hi) = RNG.sample(CATS, 3)
        kind = RNG.choice(["all-all", "some-all", "all-some", "no-all", "all-no", "some-no-uncertain", "all-all-rev-uncertain"])
        if kind == "all-all":
            pe = f"All {a_en} are {b_en}. All {b_en} are {c_en}."
            ph = f"सभी {a_hi}, {b_hi} हैं। सभी {b_hi}, {c_hi} हैं।"
            ce, chh = f"All {a_en} are {c_en}", f"सभी {a_hi}, {c_hi} हैं"
            verdict, vh = "True", "सत्य"
            why_e = f"Every {a_en[:-1] if a_en.endswith('s') else a_en} is inside {b_en}, which is inside {c_en}, so all {a_en} are {c_en}."
            why_h = f"प्रत्येक {a_hi}, {b_hi} के अंदर है और {b_hi}, {c_hi} के अंदर है, अतः सभी {a_hi}, {c_hi} हैं।"
        elif kind == "some-all":
            pe = f"Some {a_en} are {b_en}. All {b_en} are {c_en}."
            ph = f"कुछ {a_hi}, {b_hi} हैं। सभी {b_hi}, {c_hi} हैं।"
            ce, chh = f"Some {a_en} are {c_en}", f"कुछ {a_hi}, {c_hi} हैं"
            verdict, vh = "True", "सत्य"
            why_e = f"The {a_en} that are {b_en} must also be {c_en}, since all {b_en} are {c_en}."
            why_h = f"जो {a_hi}, {b_hi} हैं, वे {c_hi} भी होंगे, क्योंकि सभी {b_hi}, {c_hi} हैं।"
        elif kind == "all-some":
            pe = f"All {a_en} are {b_en}. Some {b_en} are {c_en}."
            ph = f"सभी {a_hi}, {b_hi} हैं। कुछ {b_hi}, {c_hi} हैं।"
            ce, chh = f"Some {a_en} are {c_en}", f"कुछ {a_hi}, {c_hi} हैं"
            verdict, vh = "Cannot say", "कहा नहीं जा सकता"
            why_e = f"The {b_en} that are {c_en} may or may not include any {a_en}, so this does not follow surely."
            why_h = f"जो {b_hi}, {c_hi} हैं, उनमें {a_hi} हों या न हों — निश्चित नहीं कहा जा सकता।"
        elif kind == "no-all":
            pe = f"No {a_en} are {b_en}. All {b_en} are {c_en}."
            ph = f"कोई {a_hi}, {b_hi} नहीं है। सभी {b_hi}, {c_hi} हैं।"
            ce, chh = f"Some {a_en} are {c_en}", f"कुछ {a_hi}, {c_hi} हैं"
            verdict, vh = "Cannot say", "कहा नहीं जा सकता"
            why_e = f"{a_en.capitalize()} are outside {b_en}, but they may still overlap {c_en} outside {b_en}; nothing is certain."
            why_h = f"{a_hi}, {b_hi} से बाहर हैं, परंतु {b_hi} से बाहर {c_hi} से मिल सकते हैं; कुछ निश्चित नहीं है।"
        elif kind == "all-no":
            pe = f"All {a_en} are {b_en}. No {b_en} are {c_en}."
            ph = f"सभी {a_hi}, {b_hi} हैं। कोई {b_hi}, {c_hi} नहीं है।"
            ce, chh = f"No {a_en} are {c_en}", f"कोई {a_hi}, {c_hi} नहीं है"
            verdict, vh = "True", "सत्य"
            why_e = f"All {a_en} lie inside {b_en} and {b_en} never meet {c_en}, so no {a_en} are {c_en}."
            why_h = f"सभी {a_hi}, {b_hi} के अंदर हैं और {b_hi} कभी {c_hi} से नहीं मिलते, अतः कोई {a_hi}, {c_hi} नहीं है।"
        elif kind == "some-no-uncertain":
            pe = f"Some {a_en} are {b_en}. No {b_en} are {c_en}."
            ph = f"कुछ {a_hi}, {b_hi} हैं। कोई {b_hi}, {c_hi} नहीं है।"
            ce, chh = f"Some {a_en} are not {c_en}", f"कुछ {a_hi}, {c_hi} नहीं हैं"
            verdict, vh = "True", "सत्य"
            why_e = f"The {a_en} that are {b_en} cannot be {c_en}, so some {a_en} are not {c_en}."
            why_h = f"जो {a_hi}, {b_hi} हैं, वे {c_hi} नहीं हो सकते, अतः कुछ {a_hi}, {c_hi} नहीं हैं।"
        else:
            pe = f"All {a_en} are {b_en}. All {b_en} are {c_en}."
            ph = f"सभी {a_hi}, {b_hi} हैं। सभी {b_hi}, {c_hi} हैं।"
            ce, chh = f"All {c_en} are {a_en}", f"सभी {c_hi}, {a_hi} हैं"
            verdict, vh = "Cannot say", "कहा नहीं जा सकता"
            why_e = f"{c_en.capitalize()} is the biggest group; it may contain things outside {a_en}, so the reverse does not follow."
            why_h = f"{c_hi} सबसे बड़ा वर्ग है; उसमें {a_hi} से बाहर की चीज़ें भी हो सकती हैं, अतः उल्टा निष्कर्ष नहीं निकलता।"
        opts = [("True","सत्य"),("False","असत्य"),("Cannot say","कहा नहीं जा सकता"),
                ("Only some of them","केवल कुछ ही")]
        add(S, ch, f"Statements: {pe} Conclusion: {ce}. The conclusion is:",
            f"कथन: {ph} निष्कर्ष: {chh}। यह निष्कर्ष है:",
            verdict, vh, [o for o in opts if o[0] != verdict],
            why_e + f" Hence the conclusion is: {verdict}.",
            why_h + f" अतः निष्कर्ष: {vh}।", "medium" if verdict == "True" else "hard", f"syllogism-{kind}")

# ---------- 6. Data Interpretation and Shortcut Tricks ----------
def gen_di():
    ch = REAS_CH[5]
    items = [("pens","कलमें"),("books","पुस्तकें"),("students","विद्यार्थी"),("cars","कारें"),
             ("bags","बैग"),("chairs","कुर्सियाँ"),("mobiles","मोबाइल"),("shirts","शर्ट")]
    for _ in range(26):
        years = [2021, 2022, 2023, 2024]
        vals = [RNG.randrange(20, 200, 5) for _ in years]
        item_en, item_hi = RNG.choice(items)
        table_en = ", ".join(f"{y}: {v}" for y, v in zip(years, vals))
        kind = RNG.choice(["total", "average", "diff", "max", "min", "pct-inc"])
        if kind == "total":
            ans = sum(vals)
            qe = f"Sales of {item_en} were — {table_en}. What was the total sale in these four years?"
            qh = f"{item_hi} की बिक्री थी — {table_en}। इन चार वर्षों में कुल बिक्री कितनी थी?"
            ee = f"Total = {' + '.join(map(str, vals))} = {ans}."
            eh = f"कुल = {' + '.join(map(str, vals))} = {ans}।"
            ds = num_ds(ans, [5,-5,10,-10,15,-15,20])
        elif kind == "average":
            if sum(vals) % 4: continue
            ans = sum(vals)//4
            qe = f"Sales of {item_en} were — {table_en}. What was the average yearly sale?"
            qh = f"{item_hi} की बिक्री थी — {table_en}। औसत वार्षिक बिक्री कितनी थी?"
            ee = f"Average = total ÷ 4 = {sum(vals)} ÷ 4 = {ans}."
            eh = f"औसत = कुल ÷ 4 = {sum(vals)} ÷ 4 = {ans}।"
            ds = num_ds(ans, [5,-5,10,-10,2,-2])
        elif kind == "diff":
            i, j = RNG.sample(range(4), 2); ans = abs(vals[i]-vals[j])
            qe = f"Sales of {item_en} were — {table_en}. What is the difference between the sales of {years[i]} and {years[j]}?"
            qh = f"{item_hi} की बिक्री थी — {table_en}। {years[i]} और {years[j]} की बिक्री में कितना अंतर है?"
            ee = f"Difference = |{vals[i]} − {vals[j]}| = {ans}."
            eh = f"अंतर = |{vals[i]} − {vals[j]}| = {ans}।"
            ds = num_ds(ans, [5,-5,10,-10,15])
        elif kind in ("max", "min"):
            if len(set(vals)) < 4: continue
            idx = vals.index(max(vals) if kind == "max" else min(vals)); ans = years[idx]
            qe = f"Sales of {item_en} were — {table_en}. In which year was the sale {'highest' if kind=='max' else 'lowest'}?"
            qh = f"{item_hi} की बिक्री थी — {table_en}। किस वर्ष बिक्री {'सबसे अधिक' if kind=='max' else 'सबसे कम'} थी?"
            ee = f"The {'largest' if kind=='max' else 'smallest'} value is {vals[idx]}, in {ans}."
            eh = f"{'सबसे बड़ा' if kind=='max' else 'सबसे छोटा'} मान {vals[idx]} है, जो {ans} में है।"
            ds = [(str(y), str(y)) for y in years if y != ans]
        else:
            base = RNG.choice([40, 50, 80, 100, 120, 200]); pct = RNG.choice([10, 20, 25, 50])
            new = base + base*pct//100; ans = pct
            qe = f"Sales of {item_en} rose from {base} in 2023 to {new} in 2024. What is the percentage increase?"
            qh = f"{item_hi} की बिक्री 2023 में {base} से बढ़कर 2024 में {new} हो गई। प्रतिशत वृद्धि कितनी है?"
            ee = f"Increase = {new} − {base} = {new-base}; percentage = ({new-base} ÷ {base}) × 100 = {pct}%."
            eh = f"वृद्धि = {new} − {base} = {new-base}; प्रतिशत = ({new-base} ÷ {base}) × 100 = {pct}%।"
            ds = [(f"{v}%", f"{v}%") for v in [5,10,15,20,25,30,40,50,60] if v != pct]
            add(S, ch, qe, qh, f"{pct}%", f"{pct}%", ds[:3], ee, eh, "hard", "di-pct")
            continue
        add(S, ch, qe, qh, str(ans), str(ans), ds, ee, eh, "easy" if kind in ("max","min") else "medium", "di")
    # percentage / average / ratio shortcuts
    for _ in range(16):
        base = RNG.choice([80,120,150,200,240,300,400,500,600,800,1000])
        pct = RNG.choice([5,10,12,15,20,25,30,40,45,60,75])
        if base*pct % 100: continue
        ans = base*pct//100
        add(S, ch, f"What is {pct}% of {base}?", f"{base} का {pct}% कितना है?",
            str(ans), str(ans), num_ds(ans),
            f"{pct}% of {base} = ({pct} ÷ 100) × {base} = {ans}. Shortcut: {pct}% = {pct}/100, cancel with {base}.",
            f"{base} का {pct}% = ({pct} ÷ 100) × {base} = {ans}। शॉर्टकट: {pct}% = {pct}/100 लेकर {base} से काटें।",
            "easy", "percent")
    for _ in range(14):
        n = RNG.choice([4,5]); avg = RNG.randint(12, 60)
        vals = [avg + d for d in RNG.sample(range(-12, 13), n)]
        vals[-1] += n*avg - sum(vals)
        if min(vals) <= 0 or len(set(vals)) < n: continue
        assert sum(vals) == n*avg
        add(S, ch, f"What is the average of {', '.join(map(str, vals))}?",
            f"{', '.join(map(str, vals))} का औसत क्या है?",
            str(avg), str(avg), num_ds(avg),
            f"Sum = {' + '.join(map(str, vals))} = {n*avg}; average = {n*avg} ÷ {n} = {avg}.",
            f"योग = {' + '.join(map(str, vals))} = {n*avg}; औसत = {n*avg} ÷ {n} = {avg}।",
            "easy", "average")
    for _ in range(12):
        a, b = RNG.sample(range(2, 16), 2); total = (a+b) * RNG.choice([5,10,15,20,25])
        part = total * a // (a+b)
        add(S, ch, f"₹{total} is divided between two persons in the ratio {a} : {b}. What is the first person's share?",
            f"₹{total} दो व्यक्तियों में {a} : {b} के अनुपात में बाँटे जाते हैं। पहले व्यक्ति का हिस्सा कितना है?",
            f"₹{part}", f"₹{part}",
            [(f"₹{v}", f"₹{v}") for v in {total-part, total//2, part + total//(a+b), part - total//(a+b)} if v != part and 0 < v < total],
            f"Total parts = {a} + {b} = {a+b}; one part = ₹{total} ÷ {a+b} = ₹{total//(a+b)}; first share = {a} × ₹{total//(a+b)} = ₹{part}.",
            f"कुल भाग = {a} + {b} = {a+b}; एक भाग = ₹{total} ÷ {a+b} = ₹{total//(a+b)}; पहला हिस्सा = {a} × ₹{total//(a+b)} = ₹{part}।",
            "hard", "ratio")
    for _ in range(12):
        cp = RNG.choice([200,250,400,500,800,1000,1200,1500]); pct = RNG.choice([10,15,20,25,30])
        if cp*pct % 100: continue
        profit = cp*pct//100; sp = cp + profit
        if RNG.random() < 0.5:
            add(S, ch, f"An article bought for ₹{cp} is sold at {pct}% profit. What is the selling price?",
                f"₹{cp} में खरीदी वस्तु {pct}% लाभ पर बेची जाती है। विक्रय मूल्य क्या है?",
                f"₹{sp}", f"₹{sp}", [(f"₹{v}", f"₹{v}") for v in {cp-profit, cp+pct, sp+50} if v != sp],
                f"Profit = {pct}% of ₹{cp} = ₹{profit}; selling price = ₹{cp} + ₹{profit} = ₹{sp}.",
                f"लाभ = ₹{cp} का {pct}% = ₹{profit}; विक्रय मूल्य = ₹{cp} + ₹{profit} = ₹{sp}।",
                "easy", "profit")
        else:
            add(S, ch, f"An article is bought for ₹{cp} and sold for ₹{sp}. What is the profit percentage?",
                f"एक वस्तु ₹{cp} में खरीदकर ₹{sp} में बेची जाती है। लाभ प्रतिशत कितना है?",
                f"{pct}%", f"{pct}%", [(f"{v}%", f"{v}%") for v in [5,10,15,20,25,30,40] if v != pct][:3],
                f"Profit = ₹{sp} − ₹{cp} = ₹{profit}; profit % = ({profit} ÷ {cp}) × 100 = {pct}%.",
                f"लाभ = ₹{sp} − ₹{cp} = ₹{profit}; लाभ % = ({profit} ÷ {cp}) × 100 = {pct}%।",
                "medium", "profit-pct")
    for _ in range(10):
        P = RNG.choice([1000,2000,4000,5000,8000,10000]); R = RNG.choice([5,6,8,10,12]); T = RNG.choice([2,3,4,5])
        si = P*R*T//100
        add(S, ch, f"What is the simple interest on ₹{P} at {R}% per year for {T} years?",
            f"₹{P} पर {R}% वार्षिक दर से {T} वर्षों का साधारण ब्याज कितना है?",
            f"₹{si}", f"₹{si}", [(f"₹{v}", f"₹{v}") for v in {si//2, si+R*10, P*R//100} if v != si and v > 0],
            f"SI = (P × R × T) ÷ 100 = ({P} × {R} × {T}) ÷ 100 = ₹{si}.",
            f"साधारण ब्याज = (मूलधन × दर × समय) ÷ 100 = ({P} × {R} × {T}) ÷ 100 = ₹{si}।",
            "hard", "si")
    for _ in range(10):
        speed = RNG.choice([30,40,45,50,60,72,80]); t = RNG.choice([2,3,4,5])
        dist = speed*t
        if RNG.random() < 0.5:
            add(S, ch, f"A bus travels at {speed} km/h for {t} hours. How much distance does it cover?",
                f"एक बस {speed} किमी/घंटा की चाल से {t} घंटे चलती है। वह कितनी दूरी तय करती है?",
                f"{dist} km", f"{dist} किमी",
                [(f"{v} km", f"{v} किमी") for v in {dist+speed, dist-speed, speed+t} if v != dist and v > 0],
                f"Distance = speed × time = {speed} × {t} = {dist} km.",
                f"दूरी = चाल × समय = {speed} × {t} = {dist} किमी।", "easy", "speed")
        else:
            add(S, ch, f"A train covers {dist} km in {t} hours. What is its speed?",
                f"एक रेलगाड़ी {t} घंटे में {dist} किमी दूरी तय करती है। उसकी चाल क्या है?",
                f"{speed} km/h", f"{speed} किमी/घंटा",
                [(f"{v} km/h", f"{v} किमी/घंटा") for v in {speed+10, speed-10, dist//2} if v != speed and v > 0],
                f"Speed = distance ÷ time = {dist} ÷ {t} = {speed} km/h.",
                f"चाल = दूरी ÷ समय = {dist} ÷ {t} = {speed} किमी/घंटा।", "easy", "speed")
    for _ in range(12):
        a, b = RNG.sample(range(6, 40), 2)
        g, l = math.gcd(a, b), a*b//math.gcd(a, b)
        if RNG.random() < 0.5:
            add(S, ch, f"What is the HCF of {a} and {b}?", f"{a} और {b} का महत्तम समापवर्तक (HCF) क्या है?",
                str(g), str(g), num_ds(g),
                f"The largest number dividing both {a} and {b} is {g}.",
                f"{a} और {b} दोनों को विभाजित करने वाली सबसे बड़ी संख्या {g} है।", "medium", "hcf")
        else:
            add(S, ch, f"What is the LCM of {a} and {b}?", f"{a} और {b} का लघुत्तम समापवर्त्य (LCM) क्या है?",
                str(l), str(l), num_ds(l, [a,-a,b,-b,10,-10]),
                f"LCM = (product) ÷ HCF = ({a} × {b}) ÷ {g} = {l}.",
                f"LCM = (गुणनफल) ÷ HCF = ({a} × {b}) ÷ {g} = {l}।", "hard", "lcm")
    for _ in range(10):
        n = RNG.randint(11, 30); sq = n*n
        if RNG.random() < 0.5:
            add(S, ch, f"What is {n}² (square of {n})?", f"{n}² ({n} का वर्ग) कितना है?",
                str(sq), str(sq), num_ds(sq, [2*n-1, -(2*n-1), 10, -10, 20]),
                f"{n}² = {n} × {n} = {sq}. Shortcut: ({n-10}+10)² style splitting also gives {sq}.",
                f"{n}² = {n} × {n} = {sq}।", "easy", "square")
        else:
            add(S, ch, f"The square of which number is {sq}?", f"किस संख्या का वर्ग {sq} है?",
                str(n), str(n), num_ds(n),
                f"{n} × {n} = {sq}, so the number is {n}.",
                f"{n} × {n} = {sq}, अतः संख्या {n} है।", "easy", "sqrt")
    for _ in range(8):
        # divisibility
        m = RNG.choice([3, 9, 5, 10, 11])
        good = m * RNG.randint(12, 90)
        bads = [good + d for d in [1, 2, 4] if (good+d) % m != 0]
        opts = [good] + bads[:3]; RNG.shuffle(opts)
        add(S, ch, f"Which of the following numbers is divisible by {m}? {', '.join(map(str, opts))}",
            f"निम्नलिखित में से कौन-सी संख्या {m} से विभाज्य है? {', '.join(map(str, opts))}",
            str(good), str(good), [(str(x), str(x)) for x in bads[:3]],
            f"{good} ÷ {m} = {good//m} exactly, so {good} is divisible by {m}; the others leave a remainder.",
            f"{good} ÷ {m} = {good//m} ठीक-ठीक आता है, अतः {good}, {m} से विभाज्य है; अन्य में शेष बचता है।",
            "easy", "divisibility")

# ============================================================ GENERAL HINDI
H = "General Hindi"
# pair helper: most Hindi options are Devanagari in both languages
def P(*words): return [(w, w) for w in words]

# ---------- H1. Hindi Language and Rajbhasha ----------
def gen_rajbhasha():
    ch = HINDI_CH[0]
    # facts: (q_en, q_hi, ans_en, ans_hi, pool[(en,hi)], exp_en, exp_hi, d)
    dates = [("14 September 1949","14 सितंबर 1949"),("26 January 1950","26 जनवरी 1950"),
             ("15 August 1947","15 अगस्त 1947"),("14 September 1950","14 सितंबर 1950"),
             ("10 January 1975","10 जनवरी 1975"),("26 November 1949","26 नवंबर 1949")]
    articles = [(f"Article {n}", f"अनुच्छेद {n}") for n in ["343","344","345","346","348","350A","351","370","356","21"]]
    facts = [
        ("On which date did the Constituent Assembly accept Hindi in Devanagari script as the official language of the Union?",
         "संविधान सभा ने देवनागरी लिपि में हिंदी को संघ की राजभाषा के रूप में किस तिथि को स्वीकार किया?",
         "14 September 1949","14 सितंबर 1949", dates,
         "Hindi was accepted as the official language on 14 September 1949; that is why Hindi Diwas is celebrated on 14 September.",
         "हिंदी को 14 सितंबर 1949 को राजभाषा स्वीकार किया गया; इसलिए 14 सितंबर को हिंदी दिवस मनाया जाता है।","easy"),
        ("Hindi Diwas is celebrated every year on:",
         "हिंदी दिवस प्रतिवर्ष किस तिथि को मनाया जाता है?",
         "14 September","14 सितंबर", [("10 January","10 जनवरी"),("26 January","26 जनवरी"),("15 August","15 अगस्त"),("5 September","5 सितंबर")],
         "Hindi Diwas is celebrated on 14 September, the date Hindi was accepted as the official language in 1949.",
         "हिंदी दिवस 14 सितंबर को मनाया जाता है, जिस दिन 1949 में हिंदी को राजभाषा स्वीकार किया गया था।","easy"),
        ("Vishwa Hindi Diwas (World Hindi Day) is celebrated on:",
         "विश्व हिंदी दिवस किस तिथि को मनाया जाता है?",
         "10 January","10 जनवरी", [("14 September","14 सितंबर"),("26 January","26 जनवरी"),("21 February","21 फ़रवरी"),("15 August","15 अगस्त")],
         "Vishwa Hindi Diwas is celebrated on 10 January, marking the first World Hindi Conference at Nagpur in 1975.",
         "विश्व हिंदी दिवस 10 जनवरी को मनाया जाता है, जो 1975 में नागपुर में हुए प्रथम विश्व हिंदी सम्मेलन की स्मृति में है।","easy"),
        ("The first World Hindi Conference (1975) was held at:",
         "प्रथम विश्व हिंदी सम्मेलन (1975) कहाँ हुआ था?",
         "Nagpur","नागपुर", [("Delhi","दिल्ली"),("Bhopal","भोपाल"),("Mauritius","मॉरीशस"),("Lucknow","लखनऊ")],
         "The first World Hindi Conference was held at Nagpur in 1975.",
         "प्रथम विश्व हिंदी सम्मेलन 1975 में नागपुर में हुआ था।","medium"),
        ("Which Article of the Constitution declares Hindi in Devanagari script as the official language of the Union?",
         "संविधान का कौन-सा अनुच्छेद देवनागरी लिपि में हिंदी को संघ की राजभाषा घोषित करता है?",
         "Article 343","अनुच्छेद 343", articles,
         "Article 343 declares Hindi in Devanagari script as the official language of the Union.",
         "अनुच्छेद 343 देवनागरी लिपि में हिंदी को संघ की राजभाषा घोषित करता है।","easy"),
        ("Which Article deals with the official language of a State?",
         "राज्य की राजभाषा से संबंधित अनुच्छेद कौन-सा है?",
         "Article 345","अनुच्छेद 345", articles,
         "Article 345 allows a State legislature to adopt Hindi or a regional language as the State's official language.",
         "अनुच्छेद 345 राज्य विधानमंडल को हिंदी या किसी क्षेत्रीय भाषा को राज्य की राजभाषा अपनाने का अधिकार देता है।","medium"),
        ("Which Article makes it the duty of the Union to promote and enrich Hindi?",
         "हिंदी के प्रसार और समृद्धि को संघ का कर्तव्य बनाने वाला अनुच्छेद कौन-सा है?",
         "Article 351","अनुच्छेद 351", articles,
         "Article 351 directs the Union to promote the spread and development of Hindi.",
         "अनुच्छेद 351 संघ को हिंदी के प्रसार और विकास का निर्देश देता है।","medium"),
        ("Which Article provides for a Commission and Committee on official language?",
         "राजभाषा आयोग और समिति का प्रावधान किस अनुच्छेद में है?",
         "Article 344","अनुच्छेद 344", articles,
         "Article 344 provides for a Commission and a Committee of Parliament on official language.",
         "अनुच्छेद 344 में राजभाषा आयोग और संसदीय समिति का प्रावधान है।","hard"),
        ("The language of the Supreme Court and High Courts (English, unless Parliament provides otherwise) is covered by:",
         "उच्चतम न्यायालय और उच्च न्यायालयों की भाषा (अंग्रेज़ी, जब तक संसद अन्यथा न कहे) किस अनुच्छेद में है?",
         "Article 348","अनुच्छेद 348", articles,
         "Article 348 covers the language of the Supreme Court and High Courts.",
         "अनुच्छेद 348 उच्चतम न्यायालय और उच्च न्यायालयों की भाषा से संबंधित है।","hard"),
        ("Facility for primary education in the mother tongue is covered by:",
         "मातृभाषा में प्राथमिक शिक्षा की सुविधा किस अनुच्छेद में है?",
         "Article 350A","अनुच्छेद 350A", articles,
         "Article 350A provides facilities for instruction in the mother tongue at the primary stage.",
         "अनुच्छेद 350A प्राथमिक स्तर पर मातृभाषा में शिक्षा की सुविधा देता है।","hard"),
        ("Official language provisions are in which Part of the Constitution?",
         "राजभाषा संबंधी प्रावधान संविधान के किस भाग में हैं?",
         "Part XVII","भाग XVII (17)", [("Part III","भाग III (3)"),("Part IV","भाग IV (4)"),("Part XV","भाग XV (15)"),("Part XX","भाग XX (20)")],
         "Part XVII (Articles 343 to 351) deals with official language.",
         "भाग XVII (अनुच्छेद 343 से 351) राजभाषा से संबंधित है।","medium"),
        ("How many languages are there at present in the Eighth Schedule of the Constitution?",
         "संविधान की आठवीं अनुसूची में वर्तमान में कितनी भाषाएँ हैं?",
         "22","22", [("14","14"),("18","18"),("21","21"),("24","24")],
         "The Eighth Schedule presently lists 22 scheduled languages; originally there were 14.",
         "आठवीं अनुसूची में वर्तमान में 22 भाषाएँ हैं; मूल रूप से 14 थीं।","easy"),
        ("Originally, how many languages were there in the Eighth Schedule?",
         "मूल रूप से आठवीं अनुसूची में कितनी भाषाएँ थीं?",
         "14","14", [("22","22"),("12","12"),("16","16"),("18","18")],
         "Originally the Eighth Schedule had 14 languages; later additions took the total to 22.",
         "मूल रूप से आठवीं अनुसूची में 14 भाषाएँ थीं; बाद में जुड़कर कुल 22 हो गईं।","medium"),
        ("Sindhi was added to the Eighth Schedule in:",
         "सिंधी भाषा आठवीं अनुसूची में किस वर्ष जोड़ी गई?",
         "1967","1967", [("1950","1950"),("1992","1992"),("2004","2004"),("1975","1975")],
         "Sindhi was added to the Eighth Schedule in 1967.",
         "सिंधी 1967 में आठवीं अनुसूची में जोड़ी गई।","hard"),
        ("Konkani, Manipuri and Nepali were added to the Eighth Schedule in:",
         "कोंकणी, मणिपुरी और नेपाली आठवीं अनुसूची में किस वर्ष जोड़ी गईं?",
         "1992","1992", [("1967","1967"),("2004","2004"),("1987","1987"),("2000","2000")],
         "Konkani, Manipuri and Nepali were added in 1992.",
         "कोंकणी, मणिपुरी और नेपाली 1992 में जोड़ी गईं।","hard"),
        ("Bodo, Dogri, Maithili and Santhali were added to the Eighth Schedule in:",
         "बोडो, डोगरी, मैथिली और संथाली आठवीं अनुसूची में किस वर्ष जोड़ी गईं?",
         "2004","2004", [("1992","1992"),("1967","1967"),("2011","2011"),("2000","2000")],
         "Bodo, Dogri, Maithili and Santhali were added in 2004, taking the total to 22.",
         "बोडो, डोगरी, मैथिली और संथाली 2004 में जोड़ी गईं, जिससे कुल संख्या 22 हो गई।","hard"),
        ("The Official Languages Act, which continued English along with Hindi for Union purposes, was passed in:",
         "संघ के कार्यों के लिए हिंदी के साथ अंग्रेज़ी जारी रखने वाला राजभाषा अधिनियम किस वर्ष पारित हुआ?",
         "1963","1963", [("1950","1950"),("1949","1949"),("1967","1967"),("1976","1976")],
         "The Official Languages Act, 1963 provided for the continued use of English along with Hindi.",
         "राजभाषा अधिनियम, 1963 ने हिंदी के साथ अंग्रेज़ी के प्रयोग को जारी रखा।","medium"),
        ("Modern standard Hindi is based on which dialect?",
         "आधुनिक मानक हिंदी किस बोली पर आधारित है?",
         "Khadi Boli","खड़ी बोली", [("Brajbhasha","ब्रजभाषा"),("Awadhi","अवधी"),("Bundeli","बुंदेली"),("Maithili","मैथिली")],
         "Modern standard Hindi is based on Khadi Boli, the dialect of the Delhi-Meerut region.",
         "आधुनिक मानक हिंदी दिल्ली-मेरठ क्षेत्र की बोली खड़ी बोली पर आधारित है।","easy"),
        ("Khadi Boli is the dialect of which region?",
         "खड़ी बोली किस क्षेत्र की बोली है?",
         "Delhi-Meerut","दिल्ली-मेरठ", [("Mathura-Agra","मथुरा-आगरा"),("Lucknow-Ayodhya","लखनऊ-अयोध्या"),("Bundelkhand","बुंदेलखंड"),("Bihar","बिहार")],
         "Khadi Boli belongs to the Delhi-Meerut region and became the base of standard Hindi.",
         "खड़ी बोली दिल्ली-मेरठ क्षेत्र की है और मानक हिंदी का आधार बनी।","easy"),
        ("Hindi developed mainly from which Apabhransh?",
         "हिंदी का विकास मुख्यतः किस अपभ्रंश से हुआ?",
         "Shauraseni Apabhransh","शौरसेनी अपभ्रंश", [("Ardhamagadhi Apabhransh","अर्धमागधी अपभ्रंश"),("Magadhi Apabhransh","मागधी अपभ्रंश"),("Pali","पालि"),("Prakrit","प्राकृत")],
         "Hindi developed mainly from Shauraseni Apabhransh in western India.",
         "हिंदी का विकास मुख्यतः पश्चिमी भारत की शौरसेनी अपभ्रंश से हुआ।","medium"),
        ("Eastern Hindi dialects developed from which Apabhransh?",
         "पूर्वी हिंदी की बोलियाँ किस अपभ्रंश से विकसित हुईं?",
         "Ardhamagadhi Apabhransh","अर्धमागधी अपभ्रंश", [("Shauraseni Apabhransh","शौरसेनी अपभ्रंश"),("Magadhi Apabhransh","मागधी अपभ्रंश"),("Sanskrit","संस्कृत"),("Pali","पालि")],
         "Eastern Hindi dialects developed from Ardhamagadhi Apabhransh.",
         "पूर्वी हिंदी की बोलियाँ अर्धमागधी अपभ्रंश से विकसित हुईं।","hard"),
        ("The correct order of development of Hindi is:",
         "हिंदी के विकास का सही क्रम कौन-सा है?",
         "Sanskrit → Pali → Prakrit → Apabhransh → Hindi","संस्कृत → पालि → प्राकृत → अपभ्रंश → हिंदी",
         [("Pali → Sanskrit → Apabhransh → Prakrit → Hindi","पालि → संस्कृत → अपभ्रंश → प्राकृत → हिंदी"),
          ("Sanskrit → Prakrit → Pali → Hindi → Apabhransh","संस्कृत → प्राकृत → पालि → हिंदी → अपभ्रंश"),
          ("Apabhransh → Prakrit → Sanskrit → Pali → Hindi","अपभ्रंश → प्राकृत → संस्कृत → पालि → हिंदी")],
         "The development order is Sanskrit → Pali → Prakrit → Apabhransh → Hindi.",
         "विकास क्रम है: संस्कृत → पालि → प्राकृत → अपभ्रंश → हिंदी।","medium"),
        ("The word 'Hindi' itself comes from which language's word for the land of the Sindhu river?",
         "'हिंदी' शब्द स्वयं सिंधु नदी के देश के लिए प्रयुक्त किस भाषा के शब्द से आया है?",
         "Persian","फ़ारसी", [("Arabic","अरबी"),("Sanskrit","संस्कृत"),("Urdu","उर्दू"),("Turkish","तुर्की")],
         "The word Hindi comes from the Persian word 'Hind', meaning the land of the Sindhu (Indus) river.",
         "'हिंदी' शब्द फ़ारसी शब्द 'हिंद' से आया है, जिसका अर्थ सिंधु नदी का देश है।","medium"),
        ("Hindi belongs to which branch of the Indo-European language family?",
         "हिंदी भारोपीय भाषा-परिवार की किस शाखा से संबंधित है?",
         "Indo-Aryan","भारतीय आर्य", [("Dravidian","द्रविड़"),("Sino-Tibetan","चीनी-तिब्बती"),("Austro-Asiatic","आस्ट्रिक"),("Semitic","सामी")],
         "Hindi belongs to the Indo-Aryan (Bharatiya Arya) branch.",
         "हिंदी भारतीय आर्य शाखा से संबंधित है।","medium"),
        ("Who is called the father of modern Hindi literature?",
         "आधुनिक हिंदी साहित्य का जनक किसे कहा जाता है?",
         "Bharatendu Harishchandra","भारतेंदु हरिश्चंद्र",
         [("Munshi Premchand","मुंशी प्रेमचंद"),("Jaishankar Prasad","जयशंकर प्रसाद"),("Tulsidas","तुलसीदास"),("Surdas","सूरदास")],
         "Bharatendu Harishchandra is called the father of modern Hindi literature.",
         "भारतेंदु हरिश्चंद्र को आधुनिक हिंदी साहित्य का जनक कहा जाता है।","easy"),
        ("Which statement about Hindi's constitutional status is correct?",
         "हिंदी की संवैधानिक स्थिति के बारे में कौन-सा कथन सही है?",
         "Hindi is the official language (Rajbhasha), not the national language",
         "हिंदी राजभाषा है, राष्ट्रभाषा नहीं",
         [("Hindi is the national language of India","हिंदी भारत की राष्ट्रभाषा है"),
          ("The Constitution declares two national languages","संविधान दो राष्ट्रभाषाएँ घोषित करता है"),
          ("English is the national language","अंग्रेज़ी राष्ट्रभाषा है")],
         "India has no national language declared in the Constitution; Hindi is the official language (Rajbhasha) of the Union.",
         "संविधान में कोई राष्ट्रभाषा घोषित नहीं है; हिंदी संघ की राजभाषा है।","medium"),
        ("The second official language of Uttarakhand is:",
         "उत्तराखंड की दूसरी राजभाषा कौन-सी है?",
         "Sanskrit","संस्कृत", [("Garhwali","गढ़वाली"),("Kumaoni","कुमाऊँनी"),("Urdu","उर्दू"),("English","अंग्रेज़ी")],
         "Sanskrit is the second official language of Uttarakhand (since 2010); Hindi is the first.",
         "संस्कृत उत्तराखंड की दूसरी राजभाषा है (2010 से); हिंदी पहली है।","easy"),
        ("Sanskrit was made the second official language of Uttarakhand in:",
         "संस्कृत को उत्तराखंड की दूसरी राजभाषा किस वर्ष बनाया गया?",
         "2010","2010", [("2000","2000"),("2005","2005"),("2015","2015"),("2020","2020")],
         "Sanskrit was made the second official language of Uttarakhand in 2010.",
         "संस्कृत को 2010 में उत्तराखंड की दूसरी राजभाषा बनाया गया।","medium"),
        ("Pali was mainly the language of which literature?",
         "पालि मुख्यतः किस साहित्य की भाषा थी?",
         "Buddhist literature","बौद्ध साहित्य", [("Jain literature","जैन साहित्य"),("Vedic literature","वैदिक साहित्य"),("Sufi literature","सूफ़ी साहित्य"),("Court poetry","दरबारी काव्य")],
         "Pali was the language of Buddhist literature.",
         "पालि बौद्ध साहित्य की भाषा थी।","medium"),
        ("Apabhransh is best described as:",
         "अपभ्रंश का सर्वोत्तम वर्णन कौन-सा है?",
         "The stage just before modern Indian languages like Hindi",
         "हिंदी जैसी आधुनिक भारतीय भाषाओं से ठीक पहले की अवस्था",
         [("The language of the Vedas","वेदों की भाषा"),
          ("A dialect of Urdu","उर्दू की एक बोली"),
          ("The script of Hindi","हिंदी की लिपि")],
         "Apabhransh is the stage just before modern Indian languages and is called the bridge between Prakrit and Hindi.",
         "अपभ्रंश आधुनिक भारतीय भाषाओं से ठीक पहले की अवस्था है और प्राकृत व हिंदी के बीच का सेतु कहलाती है।","medium"),
    ]
    for (qe,qh,ae,ah,pool,ee,eh,d) in facts:
        add(H, ch, qe, qh, ae, ah, pick(pool, [(ae,ah)]), ee, eh, d, "fact")
    # dialect groups
    groups = [
        ("Western Hindi","पश्चिमी हिंदी",[("Khadi Boli","खड़ी बोली"),("Brajbhasha","ब्रजभाषा"),("Bundeli","बुंदेली"),("Kannauji","कन्नौजी"),("Haryanvi","हरियाणवी")],"Delhi, Meerut, Mathura-Agra, Bundelkhand, Haryana","दिल्ली, मेरठ, मथुरा-आगरा, बुंदेलखंड, हरियाणा"),
        ("Eastern Hindi","पूर्वी हिंदी",[("Awadhi","अवधी"),("Bagheli","बघेली"),("Chhattisgarhi","छत्तीसगढ़ी")],"Lucknow-Ayodhya, Rewa, Chhattisgarh","लखनऊ-अयोध्या, रीवा, छत्तीसगढ़"),
        ("Rajasthani","राजस्थानी",[("Marwari","मारवाड़ी"),("Mewari","मेवाड़ी"),("Malvi","मालवी"),("Dhundhari","ढूँढाड़ी")],"Rajasthan and Malwa","राजस्थान और मालवा"),
        ("Bihari","बिहारी",[("Bhojpuri","भोजपुरी"),("Maithili","मैथिली"),("Magahi","मगही")],"Bihar and eastern UP","बिहार और पूर्वी उत्तर प्रदेश"),
        ("Pahari","पहाड़ी",[("Garhwali","गढ़वाली"),("Kumaoni","कुमाऊँनी"),("Jaunsari","जौनसारी")],"Uttarakhand hills","उत्तराखंड की पहाड़ियाँ"),
    ]
    group_pool = [(g[0], g[1]) for g in groups]
    all_dialects = [d for g in groups for d in g[2]]
    for g_en, g_hi, dialects, reg_en, reg_hi in groups:
        for d_en, d_hi in dialects:
            add(H, ch, f"'{d_en}' belongs to which dialect group of Hindi?",
                f"'{d_hi}' हिंदी के किस बोली-वर्ग में आती है?",
                g_en, g_hi, pick(group_pool, [(g_en,g_hi)]),
                f"{d_en} is a dialect of the {g_en} group ({reg_en}).",
                f"{d_hi}, {g_hi} वर्ग की बोली है ({reg_hi})।", "medium", "dialect-group")
            # which is NOT in group / which belongs
            others = [x for x in all_dialects if x not in dialects]
            add(H, ch, f"Which of the following is a dialect of the {g_en} group?",
                f"निम्नलिखित में से कौन-सी {g_hi} वर्ग की बोली है?",
                d_en, d_hi, pick(others, [d_en]),
                f"{d_en} belongs to the {g_en} group; the others belong to different groups.",
                f"{d_hi}, {g_hi} वर्ग की बोली है; अन्य दूसरे वर्गों की हैं।", "medium", "dialect-belong")
        # region question
        add(H, ch, f"The {g_en} dialect group is mainly spoken in:",
            f"{g_hi} बोली-वर्ग मुख्यतः कहाँ बोला जाता है?",
            reg_en, reg_hi, pick([(x[3],x[4]) for x in groups], [(reg_en,reg_hi)]),
            f"The {g_en} group ({', '.join(d[0] for d in dialects)}) is spoken in {reg_en}.",
            f"{g_hi} वर्ग ({', '.join(d[1] for d in dialects)}) {reg_hi} में बोला जाता है।", "medium", "dialect-region")
        # odd one out within group list
        if len(dialects) >= 3:
            odd = RNG.choice([x for x in all_dialects if x not in dialects])
            grp = RNG.sample(dialects, 3)
            add(H, ch, f"Which dialect does NOT belong to the {g_en} group?",
                f"कौन-सी बोली {g_hi} वर्ग में नहीं आती?",
                odd[0], odd[1], grp,
                f"{odd[0]} is not a {g_en} dialect; {', '.join(x[0] for x in grp)} are.",
                f"{odd[1]}, {g_hi} वर्ग की बोली नहीं है; {', '.join(x[1] for x in grp)} हैं।", "medium", "dialect-odd")
    # writers and works
    writers = [
        ("Tulsidas","तुलसीदास","Ramcharitmanas","रामचरितमानस","Awadhi","अवधी"),
        ("Surdas","सूरदास","Sursagar","सूरसागर","Brajbhasha","ब्रजभाषा"),
        ("Kabir","कबीर","Bijak","बीजक","mixed (sadhukkadi) language","मिश्रित (सधुक्कड़ी) भाषा"),
        ("Bharatendu Harishchandra","भारतेंदु हरिश्चंद्र","Andher Nagari","अंधेर नगरी","Khadi Boli prose","खड़ी बोली गद्य"),
        ("Munshi Premchand","मुंशी प्रेमचंद","Godaan","गोदान","Hindi novel","हिंदी उपन्यास"),
        ("Munshi Premchand","मुंशी प्रेमचंद","Gaban","गबन","Hindi novel","हिंदी उपन्यास"),
        ("Jaishankar Prasad","जयशंकर प्रसाद","Kamayani","कामायनी","Chhayavaad poetry","छायावादी काव्य"),
        ("Sumitranath Pant","सुमित्रानंदन पंत","Chidambara","चिदंबरा","Chhayavaad poetry","छायावादी काव्य"),
        ("Mahadevi Varma","महादेवी वर्मा","Yama","यामा","Chhayavaad poetry","छायावादी काव्य"),
        ("Malik Muhammad Jayasi","मलिक मुहम्मद जायसी","Padmavat","पद्मावत","Awadhi","अवधी"),
    ]
    writer_pool = list({(w[0],w[1]) for w in writers})
    work_pool = [(w[2],w[3]) for w in writers]
    for w_en,w_hi,work_en,work_hi,note_en,note_hi in writers:
        add(H, ch, f"'{work_en}' is the famous work of:",
            f"'{work_hi}' किसकी प्रसिद्ध रचना है?",
            w_en, w_hi, pick(writer_pool, [(w_en,w_hi)]),
            f"{work_en} was written by {w_en} ({note_en}).",
            f"{work_hi}, {w_hi} की रचना है ({note_hi})।", "easy", "writer-work")
        add(H, ch, f"Which of the following is a famous work of {w_en}?",
            f"निम्नलिखित में से कौन-सी {w_hi} की प्रसिद्ध रचना है?",
            work_en, work_hi, pick(work_pool, [(work_en,work_hi)]),
            f"{work_en} is a famous work of {w_en}.",
            f"{work_hi}, {w_hi} की प्रसिद्ध रचना है।", "easy", "work-writer")
    # language of work
    for work_en,work_hi,lang_en,lang_hi,auth_en,auth_hi in [
        ("Ramcharitmanas","रामचरितमानस","Awadhi","अवधी","Tulsidas","तुलसीदास"),
        ("Padmavat","पद्मावत","Awadhi","अवधी","Malik Muhammad Jayasi","मलिक मुहम्मद जायसी"),
        ("Sursagar","सूरसागर","Brajbhasha","ब्रजभाषा","Surdas","सूरदास"),
    ]:
        add(H, ch, f"'{work_en}' by {auth_en} is written in which dialect?",
            f"{auth_hi} की '{work_hi}' किस बोली में रचित है?",
            lang_en, lang_hi, pick([("Brajbhasha","ब्रजभाषा"),("Awadhi","अवधी"),("Khadi Boli","खड़ी बोली"),("Bundeli","बुंदेली"),("Maithili","मैथिली")], [(lang_en,lang_hi)]),
            f"{work_en} is written in {lang_en}.",
            f"{work_hi}, {lang_hi} में रचित है।", "easy", "work-language")
    # Uttarakhand writers / dialects
    uk_writers = [("Sumitranath Pant","सुमित्रानंदन पंत"),("Shivani (Gaura Pant)","शिवानी (गौरा पंत)"),
                  ("Manohar Shyam Joshi","मनोहर श्याम जोशी"),("Shailesh Matiyani","शैलेश मटियानी"),
                  ("Pitambar Dutt Barthwal","पीतांबर दत्त बड़थ्वाल")]
    for w_en,w_hi in uk_writers:
        add(H, ch, f"Which of the following Hindi writers is connected with Uttarakhand? ({w_hi} is one such name — pick it.)",
            f"निम्नलिखित में से कौन-सा हिंदी लेखक उत्तराखंड से संबंधित है?",
            w_en, w_hi, pick(writer_pool, [(w_en,w_hi)]),
            f"{w_en} is a Hindi writer connected with Uttarakhand.",
            f"{w_hi} उत्तराखंड से संबंधित हिंदी लेखक हैं।", "medium", "uk-writer")
    # fix: above EN gives away answer; regenerate cleaner variants below are deduped by q_hi, so replace EN
    for c in CANDS[(H,ch)]:
        if c["form"] == "uk-writer":
            c["q"] = "Which of the following Hindi writers is connected with Uttarakhand?"
            SEEN_Q.discard(norm(c["q"]))  # allow same EN stem? keep unique by writer in exp only -> instead make unique:
            c["q"] = "Which of the following Hindi writers is connected with Uttarakhand?"
    add(H, ch, "Sumitranath Pant received the Jnanpith Award for which work?",
        "सुमित्रानंदन पंत को ज्ञानपीठ पुरस्कार किस रचना के लिए मिला?",
        "Chidambara","चिदंबरा", pick(work_pool, [("Chidambara","चिदंबरा")]),
        "Sumitranath Pant, from Kausani (Almora), received the Jnanpith Award for Chidambara.",
        "कौसानी (अल्मोड़ा) के सुमित्रानंदन पंत को चिदंबरा के लिए ज्ञानपीठ पुरस्कार मिला।", "medium", "pant")
    add(H, ch, "Maithili's present status is:",
        "मैथिली की वर्तमान स्थिति क्या है?",
        "A separate scheduled language in the Eighth Schedule",
        "आठवीं अनुसूची में अलग अनुसूचित भाषा",
        [("Only a dialect with no recognition","केवल एक बोली, कोई मान्यता नहीं"),
         ("The official language of Bihar","बिहार की राजभाषा"),
         ("A dialect of Bengali","बंगाली की एक बोली")],
        "Maithili is now a separate scheduled language in the Eighth Schedule, though old books group it with Bihari dialects.",
        "मैथिली अब आठवीं अनुसूची में अलग अनुसूचित भाषा है, यद्यपि पुरानी पुस्तकों में इसे बिहारी बोलियों में रखा जाता है।", "hard", "maithili")
    # pair-correct forms from articles
    art_pairs = [("343","official language of the Union","संघ की राजभाषा"),
                 ("345","official language of a State","राज्य की राजभाषा"),
                 ("348","language of Supreme Court and High Courts","उच्चतम/उच्च न्यायालयों की भाषा"),
                 ("351","development and promotion of Hindi","हिंदी का विकास और प्रसार"),
                 ("344","Commission and Committee on official language","राजभाषा आयोग और समिति")]
    for num, subj_en, subj_hi in art_pairs:
        wrong = RNG.sample([x for x in art_pairs if x[0] != num], 3)
        add(H, ch, f"Which pair is correctly matched? (Article — subject)",
            f"कौन-सा युग्म सही सुमेलित है? (अनुच्छेद — विषय)",
            f"Article {num} — {subj_en}", f"अनुच्छेद {num} — {subj_hi}",
            [(f"Article {num} — {w[1]}", f"अनुच्छेद {num} — {w[2]}") for w in wrong],
            f"Article {num} deals with: {subj_en}.",
            f"अनुच्छेद {num} का विषय है: {subj_hi}।", "hard", "article-pair")

    # extra: odd-one dialect sets (options listed in stem for uniqueness)
    for g_en, g_hi, dialects, reg_en, reg_hi in groups:
        for trial in range(2):
            if len(dialects) < 3: continue
            grp = RNG.sample(dialects, 3)
            odd = RNG.choice([x for x in all_dialects if x not in dialects])
            opts = grp + [odd]; RNG.shuffle(opts)
            add(H, ch, f"Which dialect does NOT belong to the {g_en} group? ({', '.join(x[0] for x in opts)})",
                f"कौन-सी बोली {g_hi} वर्ग में नहीं आती? ({', '.join(x[1] for x in opts)})",
                odd[0], odd[1], grp,
                f"{', '.join(x[0] for x in grp)} are {g_en} dialects; {odd[0]} belongs to another group.",
                f"{', '.join(x[1] for x in grp)}, {g_hi} वर्ग की बोलियाँ हैं; {odd[1]} दूसरे वर्ग की है।", "medium", "dialect-odd-set")
    extra_facts = [
        ("Which set of languages was added to the Eighth Schedule in 1992?",
         "1992 में आठवीं अनुसूची में कौन-सा भाषा-समूह जोड़ा गया?",
         "Konkani, Manipuri, Nepali","कोंकणी, मणिपुरी, नेपाली",
         [("Bodo, Dogri, Maithili, Santhali","बोडो, डोगरी, मैथिली, संथाली"),
          ("Sindhi, Konkani, Nepali","सिंधी, कोंकणी, नेपाली"),
          ("Maithili, Santhali, Nepali","मैथिली, संथाली, नेपाली")],
         "Konkani, Manipuri and Nepali were added in 1992.",
         "कोंकणी, मणिपुरी और नेपाली 1992 में जोड़ी गईं।","hard"),
        ("Which set of languages was added to the Eighth Schedule in 2004?",
         "2004 में आठवीं अनुसूची में कौन-सा भाषा-समूह जोड़ा गया?",
         "Bodo, Dogri, Maithili, Santhali","बोडो, डोगरी, मैथिली, संथाली",
         [("Konkani, Manipuri, Nepali","कोंकणी, मणिपुरी, नेपाली"),
          ("Sindhi, Bodo, Dogri","सिंधी, बोडो, डोगरी"),
          ("Nepali, Maithili, Konkani","नेपाली, मैथिली, कोंकणी")],
         "Bodo, Dogri, Maithili and Santhali were added in 2004, taking the total to 22.",
         "बोडो, डोगरी, मैथिली और संथाली 2004 में जोड़ी गईं, जिससे कुल 22 हो गईं।","hard"),
        ("'Rajbhasha' means:","'राजभाषा' का अर्थ है:",
         "Official language used for government work","सरकारी कार्य में प्रयुक्त आधिकारिक भाषा",
         [("National language","राष्ट्रभाषा"),("Mother tongue of all citizens","सभी नागरिकों की मातृभाषा"),
          ("Language of literature only","केवल साहित्य की भाषा")],
         "Rajbhasha is the official language for government work; it differs from Rashtrabhasha (national language).",
         "राजभाषा सरकारी कार्य की आधिकारिक भाषा है; यह राष्ट्रभाषा से भिन्न है।","easy"),
        ("Articles 343 to 351 of the Constitution deal with:",
         "संविधान के अनुच्छेद 343 से 351 किससे संबंधित हैं?",
         "Official language","राजभाषा",
         [("Fundamental rights","मौलिक अधिकार"),("Elections","चुनाव"),("Finance","वित्त")],
         "Part XVII, Articles 343 to 351, deals with official language.",
         "भाग XVII के अनुच्छेद 343 से 351 राजभाषा से संबंधित हैं।","medium"),
        ("Hindi is written in which script?","हिंदी किस लिपि में लिखी जाती है?",
         "Devanagari","देवनागरी",
         [("Roman","रोमन"),("Persian (Nastaliq)","फ़ारसी (नस्तालीक़)"),("Bengali","बंगाली")],
         "Hindi in Devanagari script is the official language of the Union (Article 343).",
         "देवनागरी लिपि में हिंदी संघ की राजभाषा है (अनुच्छेद 343)।","easy"),
        ("Brajbhasha was mainly the literary language of:",
         "ब्रजभाषा मुख्यतः किसकी साहित्यिक भाषा थी?",
         "Medieval Hindi poetry (Surdas)","मध्यकालीन हिंदी काव्य (सूरदास)",
         [("Modern prose","आधुनिक गद्य"),("Ramcharitmanas","रामचरितमानस"),("Official work","सरकारी कार्य")],
         "Brajbhasha was the main literary language of medieval Hindi poetry; Surdas wrote in Brajbhasha.",
         "ब्रजभाषा मध्यकालीन हिंदी काव्य की मुख्य साहित्यिक भाषा थी; सूरदास ने ब्रजभाषा में लिखा।","medium"),
        ("Munshi Premchand is best known as:","मुंशी प्रेमचंद मुख्यतः किस रूप में प्रसिद्ध हैं?",
         "Greatest Hindi novelist and story writer","हिंदी के महानतम उपन्यासकार और कथाकार",
         [("Chhayavaad poet","छायावादी कवि"),("Sant poet","संत कवि"),("Father of modern Hindi","आधुनिक हिंदी के जनक")],
         "Premchand (Godaan, Gaban) is regarded as the greatest Hindi novelist-story writer.",
         "प्रेमचंद (गोदान, गबन) हिंदी के महानतम उपन्यासकार-कथाकार माने जाते हैं।","easy"),
        ("Jaishankar Prasad, Sumitranath Pant and Mahadevi Varma are associated with:",
         "जयशंकर प्रसाद, सुमित्रानंदन पंत और महादेवी वर्मा किससे संबंधित हैं?",
         "Chhayavaad poetry","छायावादी काव्य",
         [("Sant poetry","संत काव्य"),("Bhakti poetry of Surdas","सूरदास का भक्ति काव्य"),("Modern Hindi prose of Bharatendu","भारतेंदु का आधुनिक गद्य")],
         "Prasad (Kamayani), Pant (Chidambara) and Mahadevi Varma (Yama) are Chhayavaad poets.",
         "प्रसाद (कामायनी), पंत (चिदंबरा) और महादेवी वर्मा (यामा) छायावादी कवि हैं।","medium"),
        ("Kabir's compositions are collected in:","कबीर की रचनाएँ किसमें संकलित हैं?",
         "Bijak","बीजक",
         [("Sursagar","सूरसागर"),("Kamayani","कामायनी"),("Godaan","गोदान")],
         "Kabir's Bijak and Sakhiyan are in mixed (sadhukkadi) language.",
         "कबीर का बीजक और साखियाँ मिश्रित (सधुक्कड़ी) भाषा में हैं।","medium"),
        ("Surdas is associated with:","सूरदास किससे संबंधित हैं?",
         "Krishna bhakti in Brajbhasha","ब्रजभाषा में कृष्ण भक्ति",
         [("Ram bhakti in Awadhi","अवधी में राम भक्ति"),("Chhayavaad","छायावाद"),("Hindi novel","हिंदी उपन्यास")],
         "Surdas wrote Sursagar in Brajbhasha, centred on Krishna bhakti.",
         "सूरदास ने ब्रजभाषा में सूरसागर लिखा, जो कृष्ण भक्ति पर केंद्रित है।","easy"),
        ("The official languages of Uttarakhand are:","उत्तराखंड की राजभाषाएँ कौन-सी हैं?",
         "Hindi and Sanskrit","हिंदी और संस्कृत",
         [("Hindi and Garhwali","हिंदी और गढ़वाली"),("Hindi and Kumaoni","हिंदी और कुमाऊँनी"),("Hindi and Urdu","हिंदी और उर्दू")],
         "Uttarakhand has two official languages: Hindi and Sanskrit (Sanskrit since 2010).",
         "उत्तराखंड की दो राजभाषाएँ हैं: हिंदी और संस्कृत (संस्कृत 2010 से)।","easy"),
        ("Sumitranath Pant belonged to which place in Uttarakhand?",
         "सुमित्रानंदन पंत उत्तराखंड के किस स्थान से थे?",
         "Kausani, Almora","कौसानी, अल्मोड़ा",
         [("Dehradun","देहरादून"),("Nainital","नैनीताल"),("Haridwar","हरिद्वार")],
         "Sumitranath Pant was from Kausani in Almora district.",
         "सुमित्रानंदन पंत अल्मोड़ा ज़िले के कौसानी से थे।","medium"),
        ("Prakrit was mainly the language of:","प्राकृत मुख्यतः किसकी भाषा थी?",
         "Common people in ancient India","प्राचीन भारत के सामान्य लोगों की",
         [("Buddhist literature only","केवल बौद्ध साहित्य की"),("The Mughal court","मुग़ल दरबार की"),("Modern newspapers","आधुनिक समाचार पत्रों की")],
         "Prakrit was the language of common people; Pali was the language of Buddhist literature.",
         "प्राकृत सामान्य लोगों की भाषा थी; पालि बौद्ध साहित्य की भाषा थी।","medium"),
        ("Which pair is correctly matched? (Dialect — region)",
         "कौन-सा युग्म सही सुमेलित है? (बोली — क्षेत्र)",
         "Bundeli — Bundelkhand","बुंदेली — बुंदेलखंड",
         [("Bundeli — Bihar","बुंदेली — बिहार"),("Awadhi — Rajasthan","अवधी — राजस्थान"),("Garhwali — Haryana","गढ़वाली — हरियाणा")],
         "Bundeli is spoken in Bundelkhand (Western Hindi group).",
         "बुंदेली बुंदेलखंड में बोली जाती है (पश्चिमी हिंदी वर्ग)।","medium"),
        ("Which pair is correctly matched? (Dialect — region)",
         "कौन-सा युग्म सही सुमेलित है? (बोली — क्षेत्र)",
         "Bhojpuri — Bihar and eastern UP","भोजपुरी — बिहार और पूर्वी उत्तर प्रदेश",
         [("Bhojpuri — Uttarakhand hills","भोजपुरी — उत्तराखंड की पहाड़ियाँ"),("Marwari — Bihar","मारवाड़ी — बिहार"),("Kumaoni — Haryana","कुमाऊँनी — हरियाणा")],
         "Bhojpuri (Bihari group) is spoken in Bihar and eastern UP.",
         "भोजपुरी (बिहारी वर्ग) बिहार और पूर्वी उत्तर प्रदेश में बोली जाती है।","medium"),
    ]
    for qe,qh,ae,ah,pool,ee,eh,d in extra_facts:
        add(H, ch, qe, qh, ae, ah, pool, ee, eh, d, "fact-extra")

# ---------- H2. Devanagari Script and Varnamala ----------
def gen_varnamala():
    ch = HINDI_CH[1]
    swar = [  # letter, matra, example, meaning_en, meaning_hi, type_en, type_hi
        ("अ","(no matra)","अमर","immortal","अमर","hrasva (short)","ह्रस्व"),
        ("आ","ा","आम","mango","आम","deergh (long)","दीर्घ"),
        ("इ","ि","किताब","book","पुस्तक","hrasva (short)","ह्रस्व"),
        ("ई","ी","नदी","river","नदी","deergh (long)","दीर्घ"),
        ("उ","ु","गुरु","teacher","शिक्षक","hrasva (short)","ह्रस्व"),
        ("ऊ","ू","फूल","flower","फूल","deergh (long)","दीर्घ"),
        ("ऋ","ृ","कृपा","kindness","दया","hrasva (short)","ह्रस्व"),
        ("ए","े","मेला","fair","मेला","sanyukt (compound)","संयुक्त"),
        ("ऐ","ै","पैसा","money","धन","sanyukt (compound)","संयुक्त"),
        ("ओ","ो","मोहन","name (Mohan)","नाम (मोहन)","sanyukt (compound)","संयुक्त"),
        ("औ","ौ","औरत","woman","महिला","sanyukt (compound)","संयुक्त"),
    ]
    swar_letters = [s[0] for s in swar]
    for letter, matra, ex, men, mhi, ten, thi in swar:
        add(H, ch, f"What is the matra (sign) of the swar '{letter}'?",
            f"स्वर '{letter}' की मात्रा क्या है?",
            matra, matra, pick([s[1] for s in swar], [matra]),
            f"The matra of {letter} is '{matra}', as in {ex}.",
            f"{letter} की मात्रा '{matra}' है, जैसे {ex} में।", "easy", "matra")
        add(H, ch, f"'{letter}' belongs to which type of swar?",
            f"'{letter}' किस प्रकार का स्वर है?",
            ten, thi, [x for x in [("hrasva (short)","ह्रस्व"),("deergh (long)","दीर्घ"),("sanyukt (compound)","संयुक्त"),("ayogavah","अयोगवाह")] if x[0] != ten],
            f"{letter} is a {ten} swar (example: {ex}).",
            f"{letter}, {thi} स्वर है (उदाहरण: {ex})।", "easy", "swar-type")
        add(H, ch, f"Which word is an example of the swar '{letter}' (matra {matra})?",
            f"कौन-सा शब्द स्वर '{letter}' (मात्रा {matra}) का उदाहरण है?",
            ex, ex, pick([s[2] for s in swar], [ex]),
            f"{ex} contains the swar {letter} with matra '{matra}'.",
            f"{ex} में स्वर {letter} की मात्रा '{matra}' है।", "easy", "swar-example")
    vargas = [
        ("कवर्ग","क ख ग घ ङ","Kanth (throat)","कंठ"),
        ("चवर्ग","च छ ज झ ञ","Talu (palate)","तालु"),
        ("टवर्ग","ट ठ ड ढ ण","Moordha (top of palate)","मूर्धा"),
        ("तवर्ग","त थ द ध न","Dant (teeth)","दंत"),
        ("पवर्ग","प फ ब भ म","Oshth (lips)","ओष्ठ"),
    ]
    all_cons = []
    for vname, letters, pen, phi in vargas:
        ls = letters.split(); all_cons += ls
        for L in ls:
            add(H, ch, f"The letter '{L}' belongs to which varga?",
                f"'{L}' अक्षर किस वर्ग में आता है?",
                vname, vname, pick([v[0] for v in vargas], [vname]),
                f"{L} is in {vname} ({letters}), pronounced from {pen}.",
                f"{L}, {vname} ({letters}) में है, जिसका उच्चारण-स्थान {phi} है।", "easy", "varga")
            add(H, ch, f"What is the place of pronunciation of '{L}'?",
                f"'{L}' का उच्चारण-स्थान क्या है?",
                pen, phi, pick([(v[2],v[3]) for v in vargas], [(pen,phi)]),
                f"{L} ({vname}) is pronounced from {pen}.",
                f"{L} ({vname}) का उच्चारण-स्थान {phi} है।", "medium", "place")
        add(H, ch, f"Which set of letters forms the {vname}?",
            f"{vname} के अक्षर कौन-से हैं?",
            letters, letters, pick([v[1] for v in vargas], [letters]),
            f"{vname} = {letters} (place: {pen}).",
            f"{vname} = {letters} (स्थान: {phi})।", "easy", "varga-set")
        add(H, ch, f"Letters of {vname} ({letters}) are pronounced from:",
            f"{vname} ({letters}) के अक्षरों का उच्चारण-स्थान है:",
            pen, phi, pick([(v[2],v[3]) for v in vargas], [(pen,phi)]),
            f"{vname} letters are pronounced from {pen}.",
            f"{vname} के अक्षरों का उच्चारण-स्थान {phi} है।", "easy", "varga-place")
    # antahstha / ushma / nasal / alpapran / mahapran / saghosh / aghosh
    groups2 = [
        ("antahstha (semi-vowels)","अंतःस्थ", ["य","र","ल","व"]),
        ("ushma (hissing sounds)","ऊष्म", ["श","ष","स","ह"]),
        ("nasal (anunasik) — last letter of each varga","अनुनासिक (प्रत्येक वर्ग का अंतिम अक्षर)", ["ङ","ञ","ण","न्".replace("्",""),"म"]),
    ]
    groups2[2] = ("nasal (anunasik) — last letter of each varga","अनुनासिक (प्रत्येक वर्ग का अंतिम अक्षर)", ["ङ","ञ","ण","न","म"])
    for gen, ghi, letters in groups2:
        add(H, ch, f"Which letters belong to the '{gen}' group?",
            f"'{ghi}' वर्ग के अक्षर कौन-से हैं?",
            " ".join(letters), " ".join(letters),
            pick([" ".join(x[2]) for x in groups2] + [v[1] for v in vargas], [" ".join(letters)]),
            f"The {gen} letters are {' '.join(letters)}.",
            f"{ghi} अक्षर हैं: {' '.join(letters)}।", "easy", "group-set")
        for L in letters:
            add(H, ch, f"'{L}' is classified as:",
                f"'{L}' का वर्गीकरण है:",
                gen, ghi, pick([(x[0],x[1]) for x in groups2] + [("sanyukt swar","संयुक्त स्वर")], [(gen,ghi)]),
                f"{L} belongs to the {gen} group ({' '.join(letters)}).",
                f"{L}, {ghi} वर्ग में आता है ({' '.join(letters)})।", "medium", "group-letter")
    # pran / ghosh classification per varga position
    for vname, letters, pen, phi in vargas:
        ls = letters.split()
        for idx, L in enumerate(ls):
            pran_en = "alpapran (soft breath)" if idx in (0,2) else ("mahapran (strong breath)" if idx in (1,3) else "nasal (anunasik)")
            pran_hi = "अल्पप्राण" if idx in (0,2) else ("महाप्राण" if idx in (1,3) else "अनुनासिक")
            add(H, ch, f"By breath (pran), the letter '{L}' is:",
                f"प्राण के आधार पर '{L}' अक्षर है:",
                pran_en, pran_hi,
                [x for x in [("alpapran (soft breath)","अल्पप्राण"),("mahapran (strong breath)","महाप्राण"),("nasal (anunasik)","अनुनासिक"),("antahstha","अंतःस्थ")] if x[0] != pran_en],
                f"In each varga the 1st and 3rd letters are alpapran, 2nd and 4th mahapran, 5th nasal. {L} is the {idx+1} letter of {vname}, so it is {pran_en}.",
                f"प्रत्येक वर्ग में पहला व तीसरा अक्षर अल्पप्राण, दूसरा व चौथा महाप्राण, पाँचवाँ अनुनासिक होता है। {L}, {vname} का {idx+1}वाँ अक्षर है, अतः {pran_hi} है।",
                "hard", "pran")
            ghosh_en = "saghosh (voiced)" if idx in (2,3,4) else "aghosh (voiceless)"
            ghosh_hi = "सघोष" if idx in (2,3,4) else "अघोष"
            add(H, ch, f"By voice (ghosh), the letter '{L}' is:",
                f"घोष के आधार पर '{L}' अक्षर है:",
                ghosh_en, ghosh_hi,
                [x for x in [("saghosh (voiced)","सघोष"),("aghosh (voiceless)","अघोष"),("antahstha","अंतःस्थ"),("ushma","ऊष्म")] if x[0] != ghosh_en],
                f"In each varga the 3rd, 4th and 5th letters are saghosh; 1st and 2nd are aghosh. {L} is {ghosh_en}.",
                f"प्रत्येक वर्ग में तीसरा, चौथा व पाँचवाँ अक्षर सघोष; पहला व दूसरा अघोष होता है। {L}, {ghosh_hi} है।",
                "hard", "ghosh")
    # signs
    signs = [
        ("ं","Anuswar","अनुस्वार","गंगा, हिंदी, अंक","nasal sound after a vowel; dot above the letter","स्वर के बाद अनुनासिक ध्वनि; अक्षर के ऊपर बिंदु"),
        ("ँ","Chandrabindu","चंद्रबिंदु","चाँद, गाँव, हँसी","nasalised vowel; moon-dot above the letter","अनुनासिक स्वर; अक्षर के ऊपर चंद्रबिंदु"),
        ("ः","Visarg","विसर्ग","दुःख, प्रातः, अतः","breath sound after a vowel","स्वर के बाद श्वास ध्वनि"),
        ("्","Halant / Viram","हलंत / विराम","राम्","kills the inherent 'अ' of a consonant","व्यंजन के अंतर्निहित 'अ' को समाप्त करता है"),
    ]
    for sign, nen, nhi, ex, ren, rhi in signs:
        add(H, ch, f"The sign '{sign}' (as in {ex.split(',')[0]}) is called:",
            f"'{sign}' चिह्न (जैसे {ex.split(',')[0]} में) क्या कहलाता है?",
            nen, nhi, pick([(s[1],s[2]) for s in signs], [(nen,nhi)]),
            f"'{sign}' is {nen}: {ren}. Examples: {ex}.",
            f"'{sign}' {nhi} है: {rhi}। उदाहरण: {ex}।", "easy", "sign-name")
        add(H, ch, f"Which words correctly show {nen} ({sign})?",
            f"कौन-से शब्द {nhi} ({sign}) का सही उदाहरण हैं?",
            ex, ex, pick([s[3] for s in signs], [ex]),
            f"{ex} show {nen} ({sign}).",
            f"{ex} में {nhi} ({sign}) है।", "easy", "sign-example")
    # spelling trap pairs
    traps = [("गंगा",["गँगा","गन्गा","गगा"],"anuswar","अनुस्वार"),
             ("गाँव",["गंव","गावँ","गाव"],"chandrabindu","चंद्रबिंदु"),
             ("हिंदी",["हिँदी","हींदी","हिदी"],"anuswar","अनुस्वार"),
             ("हँसी",["हंसी","हसीँ","हसी"],"chandrabindu","चंद्रबिंदु"),
             ("चाँद",["चांद","चादँ","चाद"],"chandrabindu","चंद्रबिंदु"),
             ("आँख",["आंख","आखँ","आख"],"chandrabindu","चंद्रबिंदु"),
             ("अंक",["अँक","अक","अंंक"],"anuswar","अनुस्वार"),
             ("संत",["सँत","सत","सनत"],"anuswar","अनुस्वार")]
    for correct, wrongs, ten, thi in traps:
        add(H, ch, f"Which spelling is correct? (The word takes {ten}.)",
            f"कौन-सी वर्तनी सही है? (शब्द में {thi} आता है।)",
            correct, correct, [(w, w) for w in wrongs],
            f"The correct spelling is {correct} with {ten}; forms like {wrongs[0]} are wrong.",
            f"सही वर्तनी {correct} है, जिसमें {thi} है; {wrongs[0]} जैसा रूप गलत है।", "medium", "spelling")
    # sanyuktakshar
    sanyukt = [("क्ष","क + ष"),("त्र","त + र"),("ज्ञ","ज + ञ"),("श्र","श + र")]
    for letter, split in sanyukt:
        add(H, ch, f"The combined letter '{letter}' is made of:",
            f"संयुक्ताक्षर '{letter}' किन अक्षरों से बना है?",
            split, split, pick([s[1] for s in sanyukt], [split]),
            f"{letter} = {split}.", f"{letter} = {split}।", "easy", "sanyuktakshar")
        add(H, ch, f"'{split}' joins to form which combined letter?",
            f"'{split}' मिलकर कौन-सा संयुक्ताक्षर बनता है?",
            letter, letter, pick([s[0] for s in sanyukt], [letter]),
            f"{split} = {letter}.", f"{split} = {letter}।", "easy", "sanyuktakshar-rev")
    # counts and rules
    rules = [
        ("How many swar (vowels) are there in standard Hindi?","मानक हिंदी में कितने स्वर हैं?","11","11",["10","12","13","33"],
         "Standard Hindi has 11 swar: अ आ इ ई उ ऊ ऋ ए ऐ ओ औ.","मानक हिंदी में 11 स्वर हैं: अ आ इ ई उ ऊ ऋ ए ऐ ओ औ।","easy"),
        ("How many basic vyanjan (consonants) are there in Hindi?","हिंदी में मूल व्यंजन कितने हैं?","33","33",["25","30","36","11"],
         "There are 33 basic vyanjan, arranged in vargas of five plus antahstha and ushma.",
         "मूल व्यंजन 33 हैं — पाँच-पाँच के वर्ग तथा अंतःस्थ और ऊष्म।","easy"),
        ("Anuswar (ं) and visarg (ः) together are called:","अनुस्वार (ं) और विसर्ग (ः) मिलकर क्या कहलाते हैं?",
         "Ayogavah","अयोगवाह",["Antahstha","Ushma","Sanyukt swar","Anunasik"],
         "Anuswar and visarg are ayogavah — neither pure swar nor pure vyanjan.",
         "अनुस्वार और विसर्ग अयोगवाह हैं — न शुद्ध स्वर, न शुद्ध व्यंजन।","medium"),
        ("The matra of 'इ' (ि) is written ___ the consonant but pronounced after it.",
         "'इ' (ि) की मात्रा व्यंजन के ___ लिखी जाती है, परंतु उच्चारण बाद में होता है।",
         "before","पहले",["after","above","below"],
         "The ि matra is written before the consonant (कि = क + ि) but pronounced after it.",
         "ि की मात्रा व्यंजन से पहले लिखी जाती है (कि = क + ि), परंतु उच्चारण बाद में होता है।","easy"),
        ("Which sounds never come at the start of a Hindi word?",
         "कौन-सी ध्वनियाँ हिंदी शब्द के प्रारंभ में कभी नहीं आतीं?",
         "ड़ and ढ़","ड़ और ढ़",["क़ and ख़","क्ष and त्र","य and र"],
         "ड़ and ढ़ never come at the start of a word: लड़का, पढ़ना are correct forms.",
         "ड़ और ढ़ शब्द के प्रारंभ में कभी नहीं आते: लड़का, पढ़ना सही रूप हैं।","medium"),
        ("Devanagari script is written from:","देवनागरी लिपि किस दिशा में लिखी जाती है?",
         "left to right","बाएँ से दाएँ",["right to left","ऊपर से नीचे","नीचे से ऊपर"],
         "Devanagari is written from left to right with a headline (shirorekha) over letters.",
         "देवनागरी बाएँ से दाएँ लिखी जाती है और अक्षरों के ऊपर शिरोरेखा होती है।","easy"),
        ("The smallest unit of sound that cannot be divided further is called:",
         "ध्वनि की सबसे छोटी इकाई, जिसे और विभाजित नहीं किया जा सकता, क्या कहलाती है?",
         "Varna","वर्ण",["Varnamala","Matra","Shabd","Vakya"],
         "The smallest indivisible unit of sound is varna; their ordered collection is varnamala.",
         "ध्वनि की सबसे छोटी अविभाज्य इकाई वर्ण है; उनका क्रमबद्ध समूह वर्णमाला है।","easy"),
        ("Every vyanjan carries an inherent ___ sound unless halant is used.",
         "हलंत न हो तो प्रत्येक व्यंजन में अंतर्निहित ___ ध्वनि होती है।",
         "अ","अ",["आ","इ","उ"],
         "Every vyanjan carries an inherent अ: क = क् + अ, unless halant removes it.",
         "प्रत्येक व्यंजन में अंतर्निहित अ होता है: क = क् + अ, जब तक हलंत उसे न हटाए।","medium"),
        ("Sounds pronounced without the help of any other sound are called:",
         "जो ध्वनियाँ किसी अन्य ध्वनि की सहायता के बिना बोली जाती हैं, वे कहलाती हैं:",
         "Swar","स्वर",["Vyanjan","Ayogavah","Antahstha","Ushma"],
         "Swar are pronounced without the help of any other sound; vyanjan need a swar.",
         "स्वर बिना किसी अन्य ध्वनि की सहायता के बोले जाते हैं; व्यंजन को स्वर की सहायता चाहिए।","easy"),
        ("The nukta sounds क़ ख़ ग़ ज़ फ़ mainly come from words of which origin?",
         "नुक्ता ध्वनियाँ क़ ख़ ग़ ज़ फ़ मुख्यतः किस मूल के शब्दों में आती हैं?",
         "Urdu-Persian","उर्दू-फ़ारसी",["Sanskrit","English","Portuguese","Tamil"],
         "क़ ख़ ग़ ज़ फ़ are nukta sounds from Urdu-Persian words; ड़ ढ़ are pure Hindi sounds.",
         "क़ ख़ ग़ ज़ फ़ उर्दू-फ़ारसी शब्दों की नुक्ता ध्वनियाँ हैं; ड़ ढ़ शुद्ध हिंदी ध्वनियाँ हैं।","medium"),
    ]
    for qe,qh,ae,ah,pool,ee,eh,d in rules:
        pool_pairs = [(x, x) for x in pool]
        # Hindi option labels for known English terms
        hi_map = {"Antahstha":"अंतःस्थ","Ushma":"ऊष्म","Sanyukt swar":"संयुक्त स्वर","Anunasik":"अनुनासिक",
                  "after":"बाद में","above":"ऊपर","below":"नीचे","Varnamala":"वर्णमाला","Matra":"मात्रा",
                  "Shabd":"शब्द","Vakya":"वाक्य","Vyanjan":"व्यंजन","Ayogavah":"अयोगवाह",
                  "Sanskrit":"संस्कृत","English":"अंग्रेज़ी","Portuguese":"पुर्तगाली","Tamil":"तमिल",
                  "right to left":"दाएँ से बाएँ"}
        pool_pairs = [(x, hi_map.get(x, x)) for x in pool]
        add(H, ch, qe, qh, ae, ah, pick(pool_pairs, [(ae,ah)]), ee, eh, d, "rule")
    # place groups ए ऐ / ओ औ / व
    for letters, pen, phi in [("ए ऐ","Kanth-Talu (throat + palate)","कंठ-तालु"),
                              ("ओ औ","Kanth-Oshth (throat + lips)","कंठ-ओष्ठ"),
                              ("व","Dant-Oshth (teeth + lips)","दंत-ओष्ठ")]:
        add(H, ch, f"The place of pronunciation of '{letters}' is:",
            f"'{letters}' का उच्चारण-स्थान है:",
            pen, phi, pick([(v[2],v[3]) for v in vargas] + [("Kanth-Talu (throat + palate)","कंठ-तालु"),("Kanth-Oshth (throat + lips)","कंठ-ओष्ठ"),("Dant-Oshth (teeth + lips)","दंत-ओष्ठ")], [(pen,phi)]),
            f"{letters} is pronounced from {pen}.",
            f"{letters} का उच्चारण-स्थान {phi} है।", "hard", "place-special")

# ---------- H3. Sandhi ----------
def gen_sandhi():
    ch = HINDI_CH[2]
    # (word, split, type_en, type_hi, rule_en, rule_hi)
    entries = [
        ("विद्यालय","विद्या + आलय","Deergh","दीर्घ","आ + आ = आ","आ + आ = आ"),
        ("हिमालय","हिम + आलय","Deergh","दीर्घ","अ + आ = आ","अ + आ = आ"),
        ("रवीन्द्र","रवि + इन्द्र","Deergh","दीर्घ","इ + इ = ई","इ + इ = ई"),
        ("भानूदय","भानु + उदय","Deergh","दीर्घ","उ + उ = ऊ","उ + उ = ऊ"),
        ("कवीन्द्र","कवि + इन्द्र","Deergh","दीर्घ","इ + इ = ई","इ + इ = ई"),
        ("गिरीश","गिरि + ईश","Deergh","दीर्घ","इ + ई = ई","इ + ई = ई"),
        ("महीश","मही + ईश","Deergh","दीर्घ","ई + ई = ई","ई + ई = ई"),
        ("सूर्यास्त","सूर्य + अस्त","Deergh","दीर्घ","अ + अ = आ","अ + अ = आ"),
        ("पुस्तकालय","पुस्तक + आलय","Deergh","दीर्घ","अ + आ = आ","अ + आ = आ"),
        ("देवालय","देव + आलय","Deergh","दीर्घ","अ + आ = आ","अ + आ = आ"),
        ("शिवालय","शिव + आलय","Deergh","दीर्घ","अ + आ = आ","अ + आ = आ"),
        ("भोजनालय","भोजन + आलय","Deergh","दीर्घ","अ + आ = आ","अ + आ = आ"),
        ("परीक्षार्थी","परीक्षा + अर्थी","Deergh","दीर्घ","आ + अ = आ","आ + अ = आ"),
        ("महेन्द्र","महा + इन्द्र","Gun","गुण","आ + इ = ए","आ + इ = ए"),
        ("महोत्सव","महा + उत्सव","Gun","गुण","आ + उ = ओ","आ + उ = ओ"),
        ("महर्षि","महा + ऋषि","Gun","गुण","आ + ऋ = अर्","आ + ऋ = अर्"),
        ("सूर्योदय","सूर्य + उदय","Gun","गुण","अ + उ = ओ","अ + उ = ओ"),
        ("परमेश्वर","परम + ईश्वर","Gun","गुण","अ + ई = ए","अ + ई = ए"),
        ("नरेश","नर + ईश","Gun","गुण","अ + ई = ए","अ + ई = ए"),
        ("सुरेश","सुर + ईश","Gun","गुण","अ + ई = ए","अ + ई = ए"),
        ("देवेश","देव + ईश","Gun","गुण","अ + ई = ए","अ + ई = ए"),
        ("महेश","महा + ईश","Gun","गुण","आ + ई = ए","आ + ई = ए"),
        ("गणेश","गण + ईश","Gun","गुण","अ + ई = ए","अ + ई = ए"),
        ("सप्तर्षि","सप्त + ऋषि","Gun","गुण","अ + ऋ = अर्","अ + ऋ = अर्"),
        ("राजर्षि","राजा + ऋषि","Gun","गुण","आ + ऋ = अर्","आ + ऋ = अर्"),
        ("जलोर्मि","जल + ऊर्मि","Gun","गुण","अ + ऊ = ओ","अ + ऊ = ओ"),
        ("सदैव","सदा + एव","Vriddhi","वृद्धि","आ + ए = ऐ","आ + ए = ऐ"),
        ("महौषधि","महा + औषधि","Vriddhi","वृद्धि","आ + औ = औ","आ + औ = औ"),
        ("एकैक","एक + एक","Vriddhi","वृद्धि","अ + ए = ऐ","अ + ए = ऐ"),
        ("तथैव","तथा + एव","Vriddhi","वृद्धि","आ + ए = ऐ","आ + ए = ऐ"),
        ("मतैक्य","मत + ऐक्य","Vriddhi","वृद्धि","अ + ऐ = ऐ","अ + ऐ = ऐ"),
        ("जलौघ","जल + ओघ","Vriddhi","वृद्धि","अ + ओ = औ","अ + ओ = औ"),
        ("अत्यधिक","अति + अधिक","Yan","यण","इ + अ = य","इ + अ = य"),
        ("स्वागत","सु + आगत","Yan","यण","उ + आ = व","उ + आ = व"),
        ("पित्रादेश","पितृ + आदेश","Yan","यण","ऋ + आ = र","ऋ + आ = र"),
        ("प्रत्येक","प्रति + एक","Yan","यण","इ + ए = य","इ + ए = य"),
        ("अन्वेषण","अनु + एषण","Yan","यण","उ + ए = व","उ + ए = व"),
        ("इत्यादि","इति + आदि","Yan","यण","इ + आ = य","इ + आ = य"),
        ("अत्यंत","अति + अंत","Yan","यण","इ + अ = य","इ + अ = य"),
        ("स्वल्प","सु + अल्प","Yan","यण","उ + अ = व","उ + अ = व"),
        ("अन्वय","अनु + अय","Yan","यण","उ + अ = व","उ + अ = व"),
        ("नयन","ने + अन","Ayadi","अयादि","ए + अ = अय","ए + अ = अय"),
        ("गायक","गै + अक","Ayadi","अयादि","ऐ + अ = आय","ऐ + अ = आय"),
        ("पवन","पो + अन","Ayadi","अयादि","ओ + अ = अव","ओ + अ = अव"),
        ("पावक","पौ + अक","Ayadi","अयादि","औ + अ = आव","औ + अ = आव"),
        ("नायक","नै + अक","Ayadi","अयादि","ऐ + अ = आय","ऐ + अ = आय"),
        ("भवन","भो + अन","Ayadi","अयादि","ओ + अ = अव","ओ + अ = अव"),
        ("शयन","शे + अन","Ayadi","अयादि","ए + अ = अय","ए + अ = अय"),
        ("चयन","चे + अन","Ayadi","अयादि","ए + अ = अय","ए + अ = अय"),
        ("श्रवण","श्रो + अन","Ayadi","अयादि","ओ + अ = अव","ओ + अ = अव"),
        ("पावन","पौ + अन","Ayadi","अयादि","औ + अ = आव","औ + अ = आव"),
        ("सच्चरित्र","सत् + चरित्र","Vyanjan","व्यंजन","त् + च = च्च","त् + च = च्च"),
        ("सज्जन","सत् + जन","Vyanjan","व्यंजन","त् + ज = ज्ज","त् + ज = ज्ज"),
        ("उल्लास","उत् + लास","Vyanjan","व्यंजन","त् + ल = ल्ल","त् + ल = ल्ल"),
        ("उद्धार","उत् + हार","Vyanjan","व्यंजन","त् + ह = द्ध","त् + ह = द्ध"),
        ("दिग्गज","दिक् + गज","Vyanjan","व्यंजन","क् + ग = ग्ग","क् + ग = ग्ग"),
        ("षडानन","षट् + आनन","Vyanjan","व्यंजन","ट् + आ = डा","ट् + आ = डा"),
        ("संयोग","सम् + योग","Vyanjan","व्यंजन","म् + य = ंय (अनुस्वार)","म् + य = ंय (अनुस्वार)"),
        ("शंकर","शम् + कर","Vyanjan","व्यंजन","म् + क = ङ्क/ंक","म् + क = ङ्क/ंक"),
        ("स्वच्छ","स्व + छ","Vyanjan","व्यंजन","स्वर के बाद छ से पहले च्","स्वर के बाद छ से पहले च्"),
        ("जगदीश","जगत् + ईश","Vyanjan","व्यंजन","त् + ई = दी","त् + ई = दी"),
        ("वागीश","वाक् + ईश","Vyanjan","व्यंजन","क् + ई = गी","क् + ई = गी"),
        ("षड्यंत्र","षट् + यंत्र","Vyanjan","व्यंजन","ट् + य = ड्य","ट् + य = ड्य"),
        ("तन्मय","तत् + मय","Vyanjan","व्यंजन","त् + म = न्म","त् + म = न्म"),
        ("चिन्मय","चित् + मय","Vyanjan","व्यंजन","त् + म = न्म","त् + म = न्म"),
        ("दिगंबर","दिक् + अंबर","Vyanjan","व्यंजन","क् + अ = ग","क् + अ = ग"),
        ("उज्ज्वल","उत् + ज्वल","Vyanjan","व्यंजन","त् + ज = ज्ज","त् + ज = ज्ज"),
        ("तल्लीन","तत् + लीन","Vyanjan","व्यंजन","त् + ल = ल्ल","त् + ल = ल्ल"),
        ("निश्चल","निः + चल","Visarg","विसर्ग","ः + च = श्च","ः + च = श्च"),
        ("निष्ठुर","निः + ठुर","Visarg","विसर्ग","ः + ठ = ष्ठ","ः + ठ = ष्ठ"),
        ("नमस्ते","नमः + ते","Visarg","विसर्ग","ः + त = स्त","ः + त = स्त"),
        ("मनोहर","मनः + हर","Visarg","विसर्ग","अः + ह = ओह","अः + ह = ओह"),
        ("यशोदा","यशः + दा","Visarg","विसर्ग","अः + द = ओद","अः + द = ओद"),
        ("निर्जन","निः + जन","Visarg","विसर्ग","इः + ज = र्ज","इः + ज = र्ज"),
        ("दुर्जन","दुः + जन","Visarg","विसर्ग","उः + ज = र्ज","उः + ज = र्ज"),
        ("मनोरथ","मनः + रथ","Visarg","विसर्ग","अः + र = ओर","अः + र = ओर"),
        ("अंतर्गत","अंतः + गत","Visarg","विसर्ग","अः + ग = र्ग (अंतः का र्)","अंतः + गत = अंतर्गत"),
        ("पुनर्जन्म","पुनः + जन्म","Visarg","विसर्ग","अः + ज = र्ज (पुनः का र्)","पुनः + जन्म = पुनर्जन्म"),
        ("आशीर्वाद","आशीः + वाद","Visarg","विसर्ग","ईः + व = र्व","ईः + व = र्व"),
        ("निष्कपट","निः + कपट","Visarg","विसर्ग","ः + क = ष्क","ः + क = ष्क"),
        ("दुष्कर","दुः + कर","Visarg","विसर्ग","ः + क = ष्क","ः + क = ष्क"),
        ("मनोबल","मनः + बल","Visarg","विसर्ग","अः + ब = ओब","अः + ब = ओब"),
    ]
    swar_types = [("Deergh","दीर्घ"),("Gun","गुण"),("Vriddhi","वृद्धि"),("Yan","यण"),("Ayadi","अयादि")]
    all_types = swar_types + [("Vyanjan","व्यंजन"),("Visarg","विसर्ग")]
    words_by_type = collections.defaultdict(list)
    for e in entries: words_by_type[e[2]].append(e[0])
    for word, split, ten, thi, ren, rhi in entries:
        # type identification
        pool = swar_types if ten in [x[0] for x in swar_types] else all_types
        add(H, ch, f"'{word}' ({split}) is an example of which sandhi?",
            f"'{word}' ({split}) किस संधि का उदाहरण है?",
            f"{ten} sandhi", f"{thi} संधि",
            [(f"{x[0]} sandhi", f"{x[1]} संधि") for x in pool if x[0] != ten],
            f"{word} = {split}; the joining follows {ren}, which is {ten} sandhi.",
            f"{word} = {split}; यहाँ {rhi} नियम है, जो {thi} संधि है।", "medium", "sandhi-type")
        # join parts -> word (distractors: same-type words)
        add(H, ch, f"What word is formed by joining '{split}'?",
            f"'{split}' के संधि-योग से कौन-सा शब्द बनेगा?",
            word, word, pick(words_by_type[ten], [word]),
            f"{split} joins to form {word} ({ten} sandhi: {ren}).",
            f"{split} मिलकर {word} बनता है ({thi} संधि: {rhi})।", "medium", "sandhi-join")
    # split identification with same-suffix distractors where possible, else same type splits
    for word, split, ten, thi, ren, rhi in entries:
        same = [e[1] for e in entries if e[2] == ten and e[1] != split]
        add(H, ch, f"What is the correct sandhi-vichhed (split) of '{word}'?",
            f"'{word}' का सही संधि-विच्छेद कौन-सा है?",
            split, split, pick(same, [split]),
            f"{word} = {split} ({ten} sandhi: {ren}).",
            f"{word} = {split} ({thi} संधि: {rhi})।", "hard", "sandhi-split")
    # example of type / odd one
    for ten, thi in all_types:
        for trial in range(3):
            correct = RNG.choice(words_by_type[ten])
            others = [w for t, ws in words_by_type.items() if t != ten for w in ws]
            add(H, ch, f"Which of the following is an example of {ten} sandhi?",
                f"निम्नलिखित में से कौन-सा {thi} संधि का उदाहरण है?",
                correct, correct, pick(others, [correct]),
                f"{correct} shows {ten} sandhi; the other words show different sandhi types.",
                f"{correct} में {thi} संधि है; अन्य शब्दों में भिन्न संधि है।", "medium", "sandhi-example")
        # odd one: 3 of type + 1 other (only if >=3 words)
        if len(words_by_type[ten]) >= 3:
            for trial in range(2):
                grp = RNG.sample(words_by_type[ten], 3)
                odd = RNG.choice([w for t, ws in words_by_type.items() if t != ten for w in ws])
                add(H, ch, f"Which word does NOT show {ten} sandhi?",
                    f"कौन-सा शब्द {thi} संधि का उदाहरण नहीं है?",
                    odd, odd, [(g, g) for g in grp],
                    f"{', '.join(grp)} show {ten} sandhi, but {odd} does not.",
                    f"{', '.join(grp)} में {thi} संधि है, परंतु {odd} में नहीं।", "hard", "sandhi-odd")
    # rule-result questions
    rule_qs = [
        ("अ/आ + इ/ई = ?","ए",["ऐ","ओ","आ"],"Gun sandhi: अ/आ + इ/ई = ए (महेन्द्र).","गुण संधि: अ/आ + इ/ई = ए (महेन्द्र)।"),
        ("अ/आ + उ/ऊ = ?","ओ",["औ","ए","ऊ"],"Gun sandhi: अ/आ + उ/ऊ = ओ (महोत्सव).","गुण संधि: अ/आ + उ/ऊ = ओ (महोत्सव)।"),
        ("अ/आ + ऋ = ?","अर्",["आर्","ए","ऐ"],"Gun sandhi: अ/आ + ऋ = अर् (महर्षि).","गुण संधि: अ/आ + ऋ = अर् (महर्षि)।"),
        ("अ/आ + ए/ऐ = ?","ऐ",["ए","औ","आ"],"Vriddhi sandhi: अ/आ + ए/ऐ = ऐ (सदैव).","वृद्धि संधि: अ/आ + ए/ऐ = ऐ (सदैव)।"),
        ("अ/आ + ओ/औ = ?","औ",["ओ","ऐ","आ"],"Vriddhi sandhi: अ/आ + ओ/औ = औ (महौषधि).","वृद्धि संधि: अ/आ + ओ/औ = औ (महौषधि)।"),
        ("इ/ई + other vowel = ?","य",["व","र","अय"],"Yan sandhi: इ/ई before another vowel becomes य (अत्यधिक).","यण संधि: अन्य स्वर से पहले इ/ई का य हो जाता है (अत्यधिक)।"),
        ("उ/ऊ + other vowel = ?","व",["य","र","अव"],"Yan sandhi: उ/ऊ before another vowel becomes व (स्वागत).","यण संधि: अन्य स्वर से पहले उ/ऊ का व हो जाता है (स्वागत)।"),
        ("ए + vowel = ?","अय",["आय","अव","आव"],"Ayadi sandhi: ए + vowel = अय (नयन).","अयादि संधि: ए + स्वर = अय (नयन)।"),
        ("ऐ + vowel = ?","आय",["अय","अव","आव"],"Ayadi sandhi: ऐ + vowel = आय (गायक).","अयादि संधि: ऐ + स्वर = आय (गायक)।"),
        ("ओ + vowel = ?","अव",["अय","आय","आव"],"Ayadi sandhi: ओ + vowel = अव (पवन).","अयादि संधि: ओ + स्वर = अव (पवन)।"),
        ("औ + vowel = ?","आव",["अय","आय","अव"],"Ayadi sandhi: औ + vowel = आव (पावक).","अयादि संधि: औ + स्वर = आव (पावक)।"),
    ]
    for qtxt, ans, pool, ee, eh in rule_qs:
        add(H, ch, f"In sandhi, {qtxt}", f"संधि में {qtxt}", ans, ans, pick(pool, [ans]), ee, eh, "easy", "sandhi-rule")
    # concepts
    concepts = [
        ("Sandhi mainly occurs in words of which origin?","संधि मुख्यतः किस मूल के शब्दों में होती है?",
         "Sanskrit-origin (tatsam) words","संस्कृत-मूल (तत्सम) शब्द",
         [("Everyday Hindi words like लड़का, किताब","रोज़मर्रा के हिंदी शब्द जैसे लड़का, किताब"),
          ("English words","अंग्रेज़ी शब्द"),("Urdu words only","केवल उर्दू शब्द")],
         "Sandhi mainly happens in Sanskrit-origin (tatsam) words; everyday words like लड़का, किताब have no sandhi.",
         "संधि मुख्यतः तत्सम शब्दों में होती है; लड़का, किताब जैसे रोज़मर्रा के शब्दों में संधि नहीं होती।","medium"),
        ("Splitting a joined word back into its parts is called:","जुड़े हुए शब्द को वापस भागों में तोड़ना क्या कहलाता है?",
         "Sandhi-vichhed","संधि-विच्छेद",[("Samas","समास"),("Upsarg","उपसर्ग"),("Pratyay","प्रत्यय")],
         "Splitting the joined word is sandhi-vichhed: विद्यालय = विद्या + आलय.",
         "जुड़े शब्द को तोड़ना संधि-विच्छेद है: विद्यालय = विद्या + आलय।","easy"),
        ("How many types of swar sandhi are there?","स्वर संधि के कितने भेद हैं?",
         "5","5",["3","4","6"],
         "Swar sandhi has five types: Deergh, Gun, Vriddhi, Yan and Ayadi.",
         "स्वर संधि के पाँच भेद हैं: दीर्घ, गुण, वृद्धि, यण और अयादि।","easy"),
        ("In 'विद्यालय', the difference between sandhi and samas is:",
         "'विद्यालय' में संधि और समास का अंतर है:",
         "Sandhi: विद्या + आलय (sounds join); Samas: विद्या का आलय (joining word drops)",
         "संधि: विद्या + आलय (ध्वनियाँ जुड़ती हैं); समास: विद्या का आलय (विभक्ति लुप्त होती है)",
         [("Both mean exactly the same","दोनों का अर्थ बिल्कुल एक है"),
          ("Sandhi drops the vibhakti, samas joins sounds","संधि में विभक्ति लुप्त होती है, समास में ध्वनियाँ जुड़ती हैं"),
          ("विद्यालय has neither sandhi nor samas","विद्यालय में न संधि है, न समास")],
         "In sandhi sounds join and change (विद्या + आलय); in samas the joining word drops (विद्या का आलय). विद्यालय shows both.",
         "संधि में ध्वनियाँ जुड़कर बदलती हैं (विद्या + आलय); समास में विभक्ति लुप्त होती है (विद्या का आलय)। विद्यालय में दोनों हैं।","hard"),
    ]
    for qe,qh,ae,ah,pool,ee,eh,d in concepts:
        add(H, ch, qe, qh, ae, ah, pool, ee, eh, d, "sandhi-concept")

# ---------- H4. Upsarg and Pratyay ----------
def gen_upsarg():
    ch = HINDI_CH[3]
    # upsarg: (upsarg, meaning_en, meaning_hi, origin_en, origin_hi, [words])
    upsargs = [
        ("प्र","more / forward","अधिक / आगे","Sanskrit","संस्कृत",["प्रहार","प्रगति","प्रसिद्ध","प्रयोग","प्रचार","प्रबल"]),
        ("परा","opposite / away","विपरीत / दूर","Sanskrit","संस्कृत",["पराजय","परामर्श","पराभव"]),
        ("अप","bad / away","बुरा / दूर","Sanskrit","संस्कृत",["अपमान","अपयश","अपकार","अपवाद"]),
        ("सम्","together / well","साथ / अच्छी तरह","Sanskrit","संस्कृत",["संयोग","सम्मान","संग्रह","संयम"]),
        ("अनु","after / along","बाद में / साथ","Sanskrit","संस्कृत",["अनुकरण","अनुभव","अनुज","अनुराग","अनुशासन"]),
        ("अव","down / bad","नीचे / बुरा","Sanskrit","संस्कृत",["अवनति","अवगुण","अवतार","अवस्था"]),
        ("नि","down / in","नीचे / अंदर","Sanskrit","संस्कृत",["निवास","निषेध","नियुक्ति","नियम"]),
        ("निर्/निस्","without","बिना","Sanskrit","संस्कृत",["निर्जन","निरपराध","निर्भय","निर्दोष","निष्कपट"]),
        ("दुर्/दुस्","bad / difficult","बुरा / कठिन","Sanskrit","संस्कृत",["दुर्जन","दुष्कर","दुर्बल","दुर्गम"]),
        ("वि","special / opposite","विशेष / विपरीत","Sanskrit","संस्कृत",["विज्ञान","विदेश","विशेष","विभाग","विमान"]),
        ("आ","towards / till","ओर / तक","Sanskrit","संस्कृत",["आगमन","आजीवन","आहार","आमरण","आजन्म"]),
        ("उप","near / small","पास / छोटा","Sanskrit","संस्कृत",["उपकार","उपमंत्री","उपवन","उपदेश","उपस्थित"]),
        ("प्रति","against / each","विरुद्ध / प्रत्येक","Sanskrit","संस्कृत",["प्रतिकूल","प्रतिदिन","प्रतिकार","प्रतिनिधि"]),
        ("परि","around / full","चारों ओर / पूर्ण","Sanskrit","संस्कृत",["परिक्रमा","परिपूर्ण","परिवार","परिश्रम","परिणाम"]),
        ("अधि","above / over","ऊपर / अधिक","Sanskrit","संस्कृत",["अधिकार","अध्यक्ष","अधिनियम","अधिपति"]),
        ("अति","excess","अधिकता","Sanskrit","संस्कृत",["अत्यधिक","अतिक्रमण","अत्याचार"]),
        ("सु","good","अच्छा","Sanskrit","संस्कृत",["सुगम","सुपुत्र","सुकर्म","सुयश","सुलभ"]),
        ("कु","bad","बुरा","Sanskrit","संस्कृत",["कुपुत्र","कुकर्म","कुपात्र","कुदृष्टि"]),
        ("अभि","towards","ओर","Sanskrit","संस्कृत",["अभिमान","अभिनय","अभियुक्त","अभिषेक","अभिलाषा"]),
        ("उत्","up","ऊपर","Sanskrit","संस्कृत",["उत्थान","उत्पत्ति","उत्साह","उत्कर्ष"]),
        ("अ/अन","not / without","नहीं / बिना","Hindi","हिंदी",["अज्ञान","अनपढ़","अनजान","अधर्म"]),
        ("अध","half","आधा","Hindi","हिंदी",["अधपका","अधमरा","अधजला"]),
        ("भर","full","पूरा","Hindi","हिंदी",["भरपूर","भरसक","भरपेट"]),
        ("बे","without","बिना","Urdu","उर्दू",["बेईमान","बेकार","बेरहम","बेवकूफ़","बेसहारा"]),
        ("ना","not","नहीं","Urdu","उर्दू",["नालायक","नापसंद","नासमझ"]),
        ("बद","bad","बुरा","Urdu","उर्दू",["बदनाम","बदतमीज़","बदबू","बदकिस्मत"]),
        ("कम","less","कम","Urdu","उर्दू",["कमज़ोर","कमउम्र","कमखर्च"]),
        ("हर","each","प्रत्येक","Urdu","उर्दू",["हरदिन","हरएक","हरसाल"]),
        ("गैर","non- / other","गैर / अन्य","Urdu","उर्दू",["गैरहाज़िर","गैरकानूनी","गैरसरकारी"]),
        ("हम","same / together","समान / साथ","Urdu","उर्दू",["हमदर्द","हमउम्र","हमसफ़र"]),
    ]
    ups_pool = [u[0] for u in upsargs]
    all_up_words = [(w, u[0]) for u in upsargs for w in u[5]]
    for up, men, mhi, oen, ohi, words in upsargs:
        for w in words:
            add(H, ch, f"What is the upsarg (prefix) in the word '{w}'?",
                f"'{w}' शब्द में उपसर्ग कौन-सा है?",
                up, up, pick(ups_pool, [up]),
                f"{w} is formed with the upsarg '{up}' ({men}); removing it leaves a meaningful root.",
                f"{w} में उपसर्ग '{up}' ({mhi}) है; उसे हटाने पर सार्थक मूल शब्द बचता है।", "easy", "upsarg-in-word")
        add(H, ch, f"Which word is formed with the upsarg '{up}' ({men})?",
            f"कौन-सा शब्द '{up}' उपसर्ग ({mhi}) से बना है?",
            words[0], words[0],
            pick([w for w, u in all_up_words if u != up], [words[0]]),
            f"{words[0]} contains the upsarg '{up}'; the others contain different upsargs.",
            f"{words[0]} में '{up}' उपसर्ग है; अन्य में भिन्न उपसर्ग हैं।", "easy", "word-with-upsarg")
        add(H, ch, f"The upsarg '{up}' (as in {words[0]}) generally means:",
            f"'{up}' उपसर्ग (जैसे {words[0]} में) का सामान्य अर्थ है:",
            men, mhi, pick([(u[1], u[2]) for u in upsargs], [(men, mhi)]),
            f"'{up}' means '{men}', as in {', '.join(words[:3])}.",
            f"'{up}' का अर्थ '{mhi}' है, जैसे {', '.join(words[:3])}।", "medium", "upsarg-meaning")
        add(H, ch, f"The upsarg '{up}' in '{words[0]}' is of which origin?",
            f"'{words[0]}' में '{up}' उपसर्ग किस मूल का है?",
            oen, ohi, [x for x in [("Sanskrit","संस्कृत"),("Hindi","हिंदी"),("Urdu","उर्दू"),("English","अंग्रेज़ी")] if x[0] != oen],
            f"'{up}' is a {oen} upsarg (examples: {', '.join(words[:3])}).",
            f"'{up}' {ohi} उपसर्ग है (उदाहरण: {', '.join(words[:3])})।", "medium", "upsarg-origin")
    # pratyay: (pratyay, type_en, type_hi, [(base, word)])
    pratyays = [
        ("वाला","Krit","कृत",[("पढ़ना","पढ़नेवाला"),("लिखना","लिखनेवाला")]),
        ("हार","Krit","कृत",[("रखना","रखनहार"),("पालना","पालनहार")]),
        ("आई","Krit","कृत",[("पढ़ना","पढ़ाई"),("लिखना","लिखाई"),("सीना","सिलाई"),("बुनना","बुनाई")]),
        ("आवट","Krit","कृत",[("लिखना","लिखावट"),("बनना","बनावट"),("सजना","सजावट")]),
        ("आहट","Krit","कृत",[("घबराना","घबराहट"),("मुस्कराना","मुस्कराहट"),("चिल्लाना","चिल्लाहट")]),
        ("अन","Krit","कृत",[("चलना","चलन"),("भजना","भजन"),("गम्","गमन")]),
        ("आकू","Krit","कृत",[("लड़ना","लड़ाकू"),("पढ़ना","पढ़ाकू")]),
        ("औना","Krit","कृत",[("खेलना","खिलौना"),("बिछाना","बिछौना")]),
        ("अक","Krit","कृत",[("पठ्","पाठक"),("लिख्","लेखक"),("चलना","चालक"),("पालना","पालक")]),
        ("इत","Krit","कृत",[("लिखना","लिखित"),("पढ़ना","पठित")]),
        ("आऊ","Krit","कृत",[("टिकना","टिकाऊ"),("बिकना","बिकाऊ")]),
        ("एरा","Krit","कृत",[("लूटना","लुटेरा")]),
        ("पन","Taddhit","तद्धित",[("लड़का","लड़कपन"),("बच्चा","बचपन"),("अपना","अपनापन")]),
        ("पा","Taddhit","तद्धित",[("बूढ़ा","बुढ़ापा"),("मोटा","मोटापा")]),
        ("ता","Taddhit","तद्धित",[("सुंदर","सुंदरता"),("मित्र","मित्रता"),("मानव","मानवता")]),
        ("त्व","Taddhit","तद्धित",[("मनुष्य","मनुष्यत्व"),("महत्त्","महत्व"),("अपना","अपनत्व")]),
        ("ई","Taddhit","तद्धित",[("दोस्त","दोस्ती"),("खुश","खुशी"),("गरीब","गरीबी")]),
        ("इक","Taddhit","तद्धित",[("समाज","सामाजिक"),("इतिहास","ऐतिहासिक"),("भूगोल","भौगोलिक"),("नीति","नैतिक"),("धर्म","धार्मिक")]),
        ("वान","Taddhit","तद्धित",[("धन","धनवान"),("बल","बलवान"),("गुण","गुणवान")]),
        ("दार","Taddhit (Urdu)","तद्धित (उर्दू)",[("दुकान","दुकानदार"),("ज़मीन","ज़मींदार"),("ईमान","ईमानदार")]),
        ("बाज़","Taddhit (Urdu)","तद्धित (उर्दू)",[("चाल","चालबाज़"),("धोखा","धोखेबाज़")]),
        ("खाना","Taddhit (Urdu)","तद्धित (उर्दू)",[("दवा","दवाखाना"),("डाक","डाकखाना"),("कार","कारखाना")]),
        ("आलु","Taddhit","तद्धित",[("कृपा","कृपालु"),("दया","दयालु")]),
        ("ईय","Taddhit","तद्धित",[("भारत","भारतीय"),("राष्ट्र","राष्ट्रीय")]),
        ("मान","Taddhit","तद्धित",[("बुद्धि","बुद्धिमान"),("शक्ति","शक्तिमान")]),
        ("हीन","Taddhit","तद्धित",[("बल","बलहीन"),("धन","धनहीन")]),
        ("मय","Taddhit","तद्धित",[("जल","जलमय")]),
        ("कार","Taddhit","तद्धित",[("कला","कलाकार"),("चित्र","चित्रकार")]),
    ]
    prat_pool = list({p[0] for p in pratyays})
    for prat, ten, thi, pairs in pratyays:
        for base, word in pairs:
            add(H, ch, f"What is the pratyay (suffix) in the word '{word}'?",
                f"'{word}' शब्द में प्रत्यय कौन-सा है?",
                prat, prat, pick(prat_pool, [prat]),
                f"{word} = {base} + {prat}; '{prat}' is a {ten} pratyay.",
                f"{word} = {base} + {prat}; '{prat}' {thi} प्रत्यय है।", "easy", "pratyay-in-word")
            add(H, ch, f"'{word}' is formed from which base word?",
                f"'{word}' किस मूल शब्द से बना है?",
                base, base,
                pick([b for p in pratyays for b, w in p[3]], [base]),
                f"{word} = {base} + {prat} ({ten} pratyay).",
                f"{word} = {base} + {prat} ({thi} प्रत्यय)।", "medium", "pratyay-base")
        add(H, ch, f"The pratyay '{prat}' (as in {pairs[0][1]}) is of which type?",
            f"'{prat}' प्रत्यय (जैसे {pairs[0][1]} में) किस प्रकार का है?",
            f"{ten} pratyay", f"{thi} प्रत्यय",
            [x for x in [("Krit pratyay","कृत प्रत्यय"),("Taddhit pratyay","तद्धित प्रत्यय"),("Taddhit (Urdu) pratyay","तद्धित (उर्दू) प्रत्यय"),("Upsarg","उपसर्ग")] if x[0] != f"{ten} pratyay"],
            f"'{prat}' is a {ten} pratyay: {pairs[0][0]} + {prat} = {pairs[0][1]}. Krit pratyay joins a verb root; taddhit joins a noun/adjective.",
            f"'{prat}' {thi} प्रत्यय है: {pairs[0][0]} + {prat} = {pairs[0][1]}। कृत प्रत्यय धातु से, तद्धित संज्ञा/विशेषण से जुड़ता है।",
            "hard", "pratyay-type")
    concepts = [
        ("A word-part added BEFORE a root word is called:","मूल शब्द से पहले जुड़ने वाला शब्दांश क्या कहलाता है?",
         "Upsarg (prefix)","उपसर्ग",[("Pratyay","प्रत्यय"),("Sandhi","संधि"),("Samas","समास")],
         "A part added before the root is upsarg: प्र + हार = प्रहार. Added after, it is pratyay.",
         "मूल शब्द से पहले जुड़ने वाला अंश उपसर्ग है: प्र + हार = प्रहार। बाद में जुड़ने वाला प्रत्यय है।","easy"),
        ("A word-part added AFTER a root word is called:","मूल शब्द के बाद जुड़ने वाला शब्दांश क्या कहलाता है?",
         "Pratyay (suffix)","प्रत्यय",[("Upsarg","उपसर्ग"),("Sandhi","संधि"),("Vibhakti","विभक्ति")],
         "A part added after the root is pratyay: पढ़ + आई = पढ़ाई.",
         "मूल शब्द के बाद जुड़ने वाला अंश प्रत्यय है: पढ़ + आई = पढ़ाई।","easy"),
        ("How many Sanskrit upsargs are there?","संस्कृत उपसर्ग कितने हैं?",
         "22","22",["20","21","25"],
         "Sanskrit upsargs are 22 in number; Hindi and Urdu upsargs are also used in common words.",
         "संस्कृत उपसर्ग 22 हैं; हिंदी और उर्दू उपसर्ग भी प्रचलित शब्दों में आते हैं।","easy"),
        ("Krit pratyay is added to:","कृत प्रत्यय किससे जुड़ता है?",
         "A verb root (dhatu)","धातु (क्रिया-मूल) से",
         [("A noun or adjective","संज्ञा या विशेषण से"),("A pronoun only","केवल सर्वनाम से"),("The start of a word","शब्द के प्रारंभ में")],
         "Krit pratyay joins a verb root (पढ़ना + आई = पढ़ाई); taddhit joins nouns/adjectives (लड़का + पन = लड़कपन).",
         "कृत प्रत्यय धातु से जुड़ता है (पढ़ना + आई = पढ़ाई); तद्धित संज्ञा/विशेषण से (लड़का + पन = लड़कपन)।","medium"),
        ("With the 'इक' pratyay, what usually happens to the first vowel (समाज → सामाजिक)?",
         "'इक' प्रत्यय लगने पर पहले स्वर में सामान्यतः क्या परिवर्तन होता है (समाज → सामाजिक)?",
         "It lengthens (vriddhi)","वह दीर्घ (वृद्धि) हो जाता है",
         [("It disappears","वह लुप्त हो जाता है"),("It becomes nasal","वह अनुनासिक हो जाता है"),("Nothing changes","कोई परिवर्तन नहीं होता")],
         "With इक the first vowel often lengthens: समाज → सामाजिक, इतिहास → ऐतिहासिक, भूगोल → भौगोलिक, नीति → नैतिक.",
         "इक प्रत्यय से पहला स्वर प्रायः दीर्घ होता है: समाज → सामाजिक, इतिहास → ऐतिहासिक, भूगोल → भौगोलिक, नीति → नैतिक।","hard"),
        ("'निरभिमान' is formed by joining which upsargs to 'मान'?",
         "'निरभिमान' में 'मान' से कौन-से उपसर्ग जुड़े हैं?",
         "निर् + अभि","निर् + अभि",[("नि + अभि","नि + अभि"),("निर् + आ","निर् + आ"),("अ + अभि","अ + अभि")],
         "Two upsargs can come together: निर् + अभि + मान = निरभिमान.",
         "दो उपसर्ग एक साथ आ सकते हैं: निर् + अभि + मान = निरभिमान।","hard"),
    ]
    for qe,qh,ae,ah,pool,ee,eh,d in concepts:
        add(H, ch, qe, qh, ae, ah, pool, ee, eh, d, "upsarg-concept")

# ---------- H5. Parts of Speech ----------
def gen_parts():
    ch = HINDI_CH[4]
    sangya = [
        ("vyaktivachak (proper noun)","व्यक्तिवाचक संज्ञा","a particular person or place","किसी विशेष व्यक्ति या स्थान का नाम",
         ["राम","गंगा","भारत","सोमवार","दिल्ली","हिमालय","गीता","कृष्ण"]),
        ("jativachak (common noun)","जातिवाचक संज्ञा","a whole class","पूरे वर्ग का नाम",
         ["लड़का","नदी","शहर","किताब","पेड़","घोड़ा","विद्यालय","मेज़"]),
        ("bhavvachak (abstract noun)","भाववाचक संज्ञा","a quality, state or feeling","गुण, अवस्था या भाव का नाम",
         ["ईमानदारी","बचपन","मिठास","क्रोध","सुंदरता","अपनापन","दौड़","खुशी"]),
        ("samuhvachak (collective noun)","समूहवाचक संज्ञा","a group","समूह का नाम",
         ["सेना","भीड़","कक्षा","झुंड","झुंड".replace("झुंड","गुच्छा"),"परिवार","दल","मेला"]),
        ("dravyavachak (material noun)","द्रव्यवाचक संज्ञा","a substance/material","पदार्थ/द्रव्य का नाम",
         ["सोना","पानी","दूध","लोहा","चाँदी","तेल","घी","लकड़ी"]),
    ]
    sangya_pool = [(s[0], s[1]) for s in sangya]
    for ten, thi, men, mhi, words in sangya:
        for w in words:
            add(H, ch, f"'{w}' is which type of sangya (noun)?",
                f"'{w}' किस प्रकार की संज्ञा है?",
                ten, thi, pick(sangya_pool, [(ten, thi)]),
                f"{w} is {ten} because it names {men}.",
                f"{w}, {thi} है क्योंकि यह {mhi} है।", "easy", "sangya-type")
        add(H, ch, f"Which word is an example of {ten}?",
            f"कौन-सा शब्द {thi} का उदाहरण है?",
            words[0], words[0],
            pick([w for s in sangya if s[0] != ten for w in s[4]], [words[0]]),
            f"{words[0]} is {ten} ({men}).",
            f"{words[0]}, {thi} है ({mhi})।", "easy", "sangya-example")
    sarvnam = [
        ("purushvachak (personal pronoun)","पुरुषवाचक सर्वनाम",["मैं","हम","तुम","आप","वह","वे"]),
        ("nishchayvachak (demonstrative pronoun)","निश्चयवाचक सर्वनाम",["यह","वह","ये","वे"]),
        ("anishchayvachak (indefinite pronoun)","अनिश्चयवाचक सर्वनाम",["कोई","कुछ","किसी","किसी ने".split()[0]]),
        ("prashnvachak (interrogative pronoun)","प्रश्नवाचक सर्वनाम",["कौन","क्या","किसने","किसको"]),
        ("sambandhvachak (relative pronoun)","संबंधवाचक सर्वनाम",["जो-सो","जैसा-वैसा","जिसने-उसने"]),
        ("nijvachak (reflexive pronoun)","निजवाचक सर्वनाम",["स्वयं","खुद","अपने आप"]),
    ]
    sarv_pool = [(s[0], s[1]) for s in sarvnam]
    # वह/वे appear in two types in notes; ask only unambiguous ones for type-of-word
    ambiguous = {"वह", "वे", "यह", "ये"}
    for ten, thi, words in sarvnam:
        for w in words:
            if w in ambiguous: continue
            add(H, ch, f"'{w}' is which type of sarvnam (pronoun)?",
                f"'{w}' किस प्रकार का सर्वनाम है?",
                ten, thi, pick(sarv_pool, [(ten, thi)]),
                f"{w} is a {ten}.",
                f"{w}, {thi} है।", "medium", "sarvnam-type")
        ex = ([w for w in words if w not in ambiguous] or words)[0]
        add(H, ch, f"Which word is an example of {ten}?",
            f"कौन-सा शब्द {thi} का उदाहरण है?",
            ex, ex, pick([w for s in sarvnam if s[0] != ten for w in s[2] if w not in ambiguous], [ex]),
            f"{ex} is a {ten}.", f"{ex}, {thi} है।", "medium", "sarvnam-example")
    visheshan = [
        ("gunvachak (quality adjective)","गुणवाचक विशेषण","quality","गुण",
         [("लाल फूल","लाल"),("अच्छा लड़का","अच्छा"),("ईमानदार आदमी","ईमानदार"),("बड़ा घर","बड़ा"),("मीठा आम","मीठा")]),
        ("sankhyavachak (number adjective)","संख्यावाचक विशेषण","number","संख्या",
         [("चार लड़के","चार"),("पहला स्थान","पहला"),("दुगुना लाभ","दुगुना"),("पाँच किताबें","पाँच"),("दूसरा अध्याय","दूसरा")]),
        ("parimanvachak (quantity adjective)","परिमाणवाचक विशेषण","quantity/measure","मात्रा/माप",
         [("दो किलो चावल","दो किलो"),("थोड़ा पानी","थोड़ा"),("चार मीटर कपड़ा","चार मीटर"),("बहुत दूध","बहुत")]),
        ("sarvnamik (pronominal adjective)","सार्वनामिक विशेषण","a pronoun used as adjective","सर्वनाम के रूप में विशेषण",
         [("यह किताब","यह"),("कोई आदमी","कोई"),("कौन लड़का","कौन"),("वह घर","वह")]),
    ]
    vish_pool = [(v[0], v[1]) for v in visheshan]
    for ten, thi, men, mhi, phrases in visheshan:
        for phrase, word in phrases:
            add(H, ch, f"In '{phrase}', the word '{word}' is which type of visheshan (adjective)?",
                f"'{phrase}' में '{word}' किस प्रकार का विशेषण है?",
                ten, thi, pick(vish_pool, [(ten, thi)]),
                f"In '{phrase}', {word} tells the {men} of the noun, so it is {ten}.",
                f"'{phrase}' में {word}, संज्ञा का {mhi} बताता है, अतः {thi} है।", "medium", "visheshan-type")
            # visheshya
            noun = phrase.split()[-1]
            add(H, ch, f"In '{phrase}', what is the visheshya (the noun described)?",
                f"'{phrase}' में विशेष्य (वर्णित संज्ञा) कौन-सा है?",
                noun, noun, pick(["फूल","लड़का","आदमी","घर","आम","किताब","चावल","पानी"], [noun]),
                f"The adjective {word} describes {noun}, so {noun} is the visheshya.",
                f"विशेषण {word}, {noun} की विशेषता बताता है, अतः {noun} विशेष्य है।", "medium", "visheshya")
    kriya = [
        ("sakarmak kriya (transitive verb)","सकर्मक क्रिया",
         [("राम ने पत्र लिखा","लिखा","पत्र"),("सीता ने खाना खाया","खाया","खाना"),
          ("अध्यापक ने पाठ पढ़ाया","पढ़ाया","पाठ"),("माँ ने रोटी बनाई","बनाई","रोटी"),
          ("राहुल ने गेंद फेंकी","फेंकी","गेंद"),("प्रिया ने गीत गाया","गाया","गीत")]),
        ("akarmak kriya (intransitive verb)","अकर्मक क्रिया",
         [("बच्चा सोता है","सोता है",None),("वह हँसा","हँसा",None),
          ("पक्षी उड़ता है","उड़ता है",None),("बच्ची रोती है","रोती है",None),
          ("सूरज निकलता है","निकलता है",None),("वह दौड़ता है","दौड़ता है",None)]),
        ("dvikarmak kriya (verb with two objects)","द्विकर्मक क्रिया",
         [("अध्यापक ने छात्र को पुस्तक दी","दी","पुस्तक"),("गुरु ने शिष्य को ज्ञान दिया","दिया","ज्ञान"),
          ("राम ने मोहन को पत्र भेजा","भेजा","पत्र")]),
        ("prernarthak kriya (causative verb)","प्रेरणार्थक क्रिया",
         [("माँ ने बच्चे को सुलाया","सुलाया",None),("उसने पत्र लिखवाया","लिखवाया",None),
          ("अध्यापक ने छात्रों से पाठ पढ़वाया","पढ़वाया",None)]),
        ("sanyukt kriya (compound verb)","संयुक्त क्रिया",
         [("वह खा चुका है","खा चुका है",None),("मैं पढ़ रहा हूँ","पढ़ रहा हूँ",None),
          ("वह आ गया है","आ गया है",None)]),
    ]
    kriya_pool = [(k[0], k[1]) for k in kriya]
    for ten, thi, sents in kriya:
        for sent, verb, obj in sents:
            why_en = (f"The action passes to the object '{obj}' (ask: क्या {verb}? — {obj}), so it is {ten}."
                      if obj and "sakarmak" in ten else
                      f"In '{sent}' the verb '{verb}' is {ten}.")
            why_hi = (f"क्रिया का फल कर्म '{obj}' पर पड़ता है (पूछिए: क्या {verb}? — {obj}), अतः {thi} है।"
                      if obj and "sakarmak" in ten else
                      f"'{sent}' में क्रिया '{verb}', {thi} है।")
            add(H, ch, f"In the sentence '{sent}', the verb '{verb}' is:",
                f"'{sent}' वाक्य में क्रिया '{verb}' है:",
                ten, thi, pick(kriya_pool, [(ten, thi)]), why_en, why_hi, "hard", "kriya-type")
    # other word classes in sentences
    others = [
        ("kriya-visheshan (adverb)","क्रिया-विशेषण",
         [("धीरे-धीरे चलो","धीरे-धीरे"),("वह आज आएगा","आज"),("राम यहाँ बैठा है","यहाँ"),("वह बहुत तेज़ दौड़ता है","बहुत")]),
        ("sambandhbodhak (postposition)","संबंधबोधक",
         [("घर के पास पेड़ है","के पास"),("वह मेरे लिए आया","के लिए"),("नदी की ओर चलो","की ओर"),("पानी के बिना जीवन नहीं","के बिना")]),
        ("samuchchaybodhak (conjunction)","समुच्चयबोधक",
         [("राम और श्याम आए","और"),("वह आया लेकिन रुका नहीं","लेकिन"),("मैं नहीं गया क्योंकि वर्षा थी","क्योंकि"),("मेहनत करो इसलिए सफल होगे","इसलिए")]),
        ("vismayadibodhak (interjection)","विस्मयादिबोधक",
         [("वाह! क्या बात है","वाह!"),("अरे! तुम आ गए","अरे!"),("शाबाश! बहुत बढ़िया","शाबाश!"),("हाय! यह क्या हुआ","हाय!")]),
    ]
    other_pool = [(o[0], o[1]) for o in others] + [("sangya (noun)","संज्ञा"),("sarvnam (pronoun)","सर्वनाम"),("visheshan (adjective)","विशेषण")]
    for ten, thi, sents in others:
        for sent, word in sents:
            add(H, ch, f"In '{sent}', the word '{word}' is:",
                f"'{sent}' में '{word}' शब्द है:",
                ten, thi, pick(other_pool, [(ten, thi)]),
                f"In '{sent}', '{word}' works as {ten}. Judge a word by its work in the sentence.",
                f"'{sent}' में '{word}', {thi} का कार्य करता है। शब्द को वाक्य में उसके कार्य से पहचानिए।",
                "medium", "other-class")
    # definitions / concepts
    concepts = [
        ("A word used in place of a sangya (noun) is called:","संज्ञा के स्थान पर प्रयुक्त शब्द क्या कहलाता है?",
         "Sarvnam (pronoun)","सर्वनाम",[("Visheshan","विशेषण"),("Kriya","क्रिया"),("Sangya","संज्ञा")],
         "Sarvnam is used in place of sangya: मैं, तुम, वह, यह, कौन, कोई.",
         "सर्वनाम संज्ञा के स्थान पर आता है: मैं, तुम, वह, यह, कौन, कोई।","easy"),
        ("The word whose quality an adjective describes is called:","विशेषण जिस शब्द की विशेषता बताता है, वह क्या कहलाता है?",
         "Visheshya","विशेष्य",[("Visheshan","विशेषण"),("Kriya","क्रिया"),("Karak","कारक")],
         "In लाल फूल, लाल is visheshan and फूल is visheshya.",
         "लाल फूल में लाल विशेषण और फूल विशेष्य है।","easy"),
        ("To test whether a kriya is sakarmak, we ask:","क्रिया सकर्मक है या नहीं, यह जानने के लिए पूछते हैं:",
         "क्या / किसको (what / whom)","क्या / किसको",[("कब (when)","कब"),("कहाँ (where)","कहाँ"),("कैसे (how)","कैसे")],
         "Ask क्या or किसको after the verb: राम ने क्या लिखा? पत्र — so लिखा is sakarmak.",
         "क्रिया के बाद क्या या किसको पूछिए: राम ने क्या लिखा? पत्र — अतः लिखा सकर्मक है।","medium"),
        ("'ईमानदारी, बचपन, मिठास' are examples of:","'ईमानदारी, बचपन, मिठास' किसके उदाहरण हैं?",
         "Bhavvachak sangya","भाववाचक संज्ञा",[("Vyaktivachak sangya","व्यक्तिवाचक संज्ञा"),("Samuhvachak sangya","समूहवाचक संज्ञा"),("Dravyavachak sangya","द्रव्यवाचक संज्ञा")],
         "ईमानदारी, बचपन, मिठास name qualities/states, so they are bhavvachak sangya.",
         "ईमानदारी, बचपन, मिठास गुण/अवस्था के नाम हैं, अतः भाववाचक संज्ञा हैं।","easy"),
        ("In 'यह मेरी किताब है', the word 'यह' is:","'यह मेरी किताब है' में 'यह' शब्द है:",
         "Sarvnamik visheshan","सार्वनामिक विशेषण",[("Sarvnam","सर्वनाम"),("Sangya","संज्ञा"),("Kriya-visheshan","क्रिया-विशेषण")],
         "Here यह points to the noun किताब, so it is sarvnamik visheshan. In 'यह मेरी है' it would be sarvnam.",
         "यहाँ यह, किताब संज्ञा की ओर संकेत करता है, अतः सार्वनामिक विशेषण है। 'यह मेरी है' में यह सर्वनाम होता।","hard"),
        ("'भारत → भारतीय, समाज → सामाजिक' shows visheshan formed from:","'भारत → भारतीय, समाज → सामाजिक' में विशेषण किससे बने हैं?",
         "Sangya (noun)","संज्ञा से",[("Kriya (verb)","क्रिया से"),("Sarvnam (pronoun)","सर्वनाम से"),("Avyay","अव्यय से")],
         "Visheshan can be formed from sangya: भारत → भारतीय, समाज → सामाजिक, सोना → सुनहरा.",
         "विशेषण संज्ञा से बन सकते हैं: भारत → भारतीय, समाज → सामाजिक, सोना → सुनहरा।","medium"),
        ("The comparative/superlative of 'सुंदर' is:","'सुंदर' की उत्तरावस्था/उत्तमावस्था है:",
         "सुंदरतर – सुंदरतम","सुंदरतर – सुंदरतम",[("सुंदरता – सुंदरत्व","सुंदरता – सुंदरत्व"),("सुंदरी – सुंदरियाँ","सुंदरी – सुंदरियाँ"),("अति सुंदर – बहुत सुंदर","अति सुंदर – बहुत सुंदर")],
         "Degrees: सुंदर → सुंदरतर → सुंदरतम; similarly अच्छा → बेहतर → सर्वोत्तम.",
         "अवस्थाएँ: सुंदर → सुंदरतर → सुंदरतम; इसी प्रकार अच्छा → बेहतर → सर्वोत्तम।","medium"),
        ("Uttam purush (first person) sarvnam are:","उत्तम पुरुष सर्वनाम कौन-से हैं?",
         "मैं, हम","मैं, हम",[("तुम, आप","तुम, आप"),("वह, वे","वह, वे"),("यह, ये","यह, ये")],
         "Purushvachak: uttam purush मैं, हम; madhyam तुम, आप; anya वह, वे, यह, ये.",
         "पुरुषवाचक: उत्तम पुरुष मैं, हम; मध्यम तुम, आप; अन्य वह, वे, यह, ये।","medium"),
        ("Madhyam purush (second person) sarvnam are:","मध्यम पुरुष सर्वनाम कौन-से हैं?",
         "तुम, आप","तुम, आप",[("मैं, हम","मैं, हम"),("वह, वे","वह, वे"),("कोई, कुछ","कोई, कुछ")],
         "Madhyam purush is तुम, आप (the person spoken to).",
         "मध्यम पुरुष तुम, आप हैं (जिससे बात की जाए)।","medium"),
        ("'हाथ → हथियाना, बात → बतियाना' are examples of:","'हाथ → हथियाना, बात → बतियाना' किसके उदाहरण हैं?",
         "Namdhatu kriya","नामधातु क्रिया",[("Prernarthak kriya","प्रेरणार्थक क्रिया"),("Sanyukt kriya","संयुक्त क्रिया"),("Dvikarmak kriya","द्विकर्मक क्रिया")],
         "A verb formed from a noun/adjective is namdhatu kriya: हाथ → हथियाना.",
         "संज्ञा/विशेषण से बनी क्रिया नामधातु क्रिया है: हाथ → हथियाना।","hard"),
    ]
    for qe,qh,ae,ah,pool,ee,eh,d in concepts:
        add(H, ch, qe, qh, ae, ah, pool, ee, eh, d, "parts-concept")
    # sentence word-class mixed: noun/pronoun/adjective/verb identification
    mixed = [
        ("राम स्कूल जाता है","राम","sangya (noun)","संज्ञा"),
        ("राम स्कूल जाता है","जाता है","kriya (verb)","क्रिया"),
        ("वह मेरी किताब है","वह","sarvnam (pronoun)","सर्वनाम"),
        ("लाल फूल सुंदर है","लाल","visheshan (adjective)","विशेषण"),
        ("लाल फूल सुंदर है","फूल","sangya (noun)","संज्ञा"),
        ("मैं कल आऊँगा","मैं","sarvnam (pronoun)","सर्वनाम"),
        ("बच्चा धीरे चलता है","धीरे","kriya-visheshan (adverb)","क्रिया-विशेषण"),
        ("सीता गीत गाती है","गाती है","kriya (verb)","क्रिया"),
        ("यह घर बड़ा है","बड़ा","visheshan (adjective)","विशेषण"),
        ("कौन आया है?","कौन","sarvnam (pronoun)","सर्वनाम"),
    ]
    class_pool = [("sangya (noun)","संज्ञा"),("sarvnam (pronoun)","सर्वनाम"),
                  ("visheshan (adjective)","विशेषण"),("kriya (verb)","क्रिया"),
                  ("kriya-visheshan (adverb)","क्रिया-विशेषण")]
    for sent, word, ten, thi in mixed:
        add(H, ch, f"In the sentence '{sent}', the word '{word}' is a:",
            f"'{sent}' वाक्य में '{word}' शब्द है:",
            ten, thi, pick(class_pool, [(ten, thi)]),
            f"In '{sent}', '{word}' works as {ten}.",
            f"'{sent}' में '{word}', {thi} का कार्य करता है।", "easy", "mixed-class")

# ---------- H6. Ling, Vachan, Karak and Kaal ----------
def gen_ling():
    ch = HINDI_CH[5]
    pulling = ["पानी","दही","घी","मोती","हाथी","सोना","लोहा","दिन","महीना","साल","घर","गाँव",
               "पहाड़","समुद्र","आकाश","सूरज","लड़का","घोड़ा","पिता","राजा","कवि","भाई","अध्यापक","लेखक"]
    striling = ["चाय","हवा","किताब","नदी","सरकार","चाँदी","मिट्टी","चीनी","हल्दी","सरसों",
                "रात","सुबह","शाम","दोपहर","धरती","बिजली","बारिश","आग","लड़की","रानी","माता","बहन"]
    for w in pulling:
        add(H, ch, f"The word '{w}' is of which ling (gender)?",
            f"'{w}' शब्द किस लिंग का है?",
            "Pulling (masculine)","पुल्लिंग",
            [("Striling (feminine)","स्त्रीलिंग"),("Napunsak ling (neuter)","नपुंसक लिंग"),("Both genders equally","दोनों लिंग समान रूप से")],
            f"{w} is pulling (masculine). Hindi has only two ling — pulling and striling; there is no neuter.",
            f"{w} पुल्लिंग है। हिंदी में केवल दो लिंग हैं — पुल्लिंग और स्त्रीलिंग; नपुंसक लिंग नहीं होता।", "easy", "ling")
    for w in striling:
        add(H, ch, f"The word '{w}' is of which ling (gender)?",
            f"'{w}' शब्द किस लिंग का है?",
            "Striling (feminine)","स्त्रीलिंग",
            [("Pulling (masculine)","पुल्लिंग"),("Napunsak ling (neuter)","नपुंसक लिंग"),("Both genders equally","दोनों लिंग समान रूप से")],
            f"{w} is striling (feminine). Hindi has only two ling — pulling and striling.",
            f"{w} स्त्रीलिंग है। हिंदी में केवल दो लिंग हैं — पुल्लिंग और स्त्रीलिंग।", "easy", "ling")
    # odd one by gender
    for trial in range(6):
        grp = RNG.sample(pulling, 3); odd = RNG.choice(striling)
        add(H, ch, f"Which word is different in ling from the others? ({', '.join(grp + [odd])})",
            f"कौन-सा शब्द लिंग में अन्य से भिन्न है? ({', '.join(grp + [odd])})",
            odd, odd, [(g, g) for g in grp],
            f"{', '.join(grp)} are pulling, but {odd} is striling.",
            f"{', '.join(grp)} पुल्लिंग हैं, परंतु {odd} स्त्रीलिंग है।", "medium", "ling-odd")
        grp = RNG.sample(striling, 3); odd = RNG.choice(pulling)
        add(H, ch, f"Which word is different in ling from the others? ({', '.join(grp + [odd])})",
            f"कौन-सा शब्द लिंग में अन्य से भिन्न है? ({', '.join(grp + [odd])})",
            odd, odd, [(g, g) for g in grp],
            f"{', '.join(grp)} are striling, but {odd} is pulling.",
            f"{', '.join(grp)} स्त्रीलिंग हैं, परंतु {odd} पुल्लिंग है।", "medium", "ling-odd")
    pairs = [("लड़का","लड़की"),("राजा","रानी"),("पिता","माता"),("भाई","बहन"),("कवि","कवयित्री"),
             ("अध्यापक","अध्यापिका"),("लेखक","लेखिका"),("श्रीमान","श्रीमती"),("विद्वान","विदुषी"),
             ("अभिनेता","अभिनेत्री"),("घोड़ा","घोड़ी"),("बेटा","बेटी"),("नाना","नानी"),("दादा","दादी"),
             ("मामा","मामी"),("चाचा","चाची"),("गायक","गायिका"),("नायक","नायिका"),("सेवक","सेविका"),("बालक","बालिका")]
    for masc, fem in pairs:
        add(H, ch, f"What is the striling (feminine) form of '{masc}'?",
            f"'{masc}' का स्त्रीलिंग रूप क्या है?",
            fem, fem, pick([p[1] for p in pairs], [fem]),
            f"The feminine of {masc} is {fem}.",
            f"{masc} का स्त्रीलिंग {fem} है।", "easy", "ling-pair")
        add(H, ch, f"What is the pulling (masculine) form of '{fem}'?",
            f"'{fem}' का पुल्लिंग रूप क्या है?",
            masc, masc, pick([p[0] for p in pairs], [masc]),
            f"The masculine of {fem} is {masc}.",
            f"{fem} का पुल्लिंग {masc} है।", "easy", "ling-pair-rev")
    # vachan
    plurals = [("लड़का","लड़के","आ becomes ए"),("किताब","किताबें","consonant ending adds एँ"),
               ("नदी","नदियाँ","ई becomes इयाँ"),("लड़की","लड़कियाँ","ई becomes इयाँ"),
               ("घोड़ा","घोड़े","आ becomes ए"),("मेज़","मेज़ें","consonant ending adds एँ"),
               ("कुर्सी","कुर्सियाँ","ई becomes इयाँ"),("बच्चा","बच्चे","आ becomes ए"),
               ("कलम","कलमें","consonant ending adds एँ"),("टोपी","टोपियाँ","ई becomes इयाँ"),
               ("गाय","गाएँ","य ending adds एँ"),("बहन","बहनें","consonant ending adds एँ"),
               ("रात","रातें","consonant ending adds एँ"),("बात","बातें","consonant ending adds एँ"),
               ("सड़क","सड़कें","consonant ending adds एँ"),("आँख","आँखें","consonant ending adds एँ")]
    for sing, plur, rule in plurals:
        add(H, ch, f"What is the bahuvachan (plural) of '{sing}'?",
            f"'{sing}' का बहुवचन क्या है?",
            plur, plur, pick([p[1] for p in plurals], [plur]),
            f"The plural of {sing} is {plur} ({rule}).",
            f"{sing} का बहुवचन {plur} है।", "easy", "vachan")
        add(H, ch, f"What is the ekvachan (singular) of '{plur}'?",
            f"'{plur}' का एकवचन क्या है?",
            sing, sing, pick([p[0] for p in plurals], [sing]),
            f"The singular of {plur} is {sing}.",
            f"{plur} का एकवचन {sing} है।", "easy", "vachan-rev")
    always_plural = ["आँसू","प्राण","दर्शन","हस्ताक्षर","समाचार"]
    for w in always_plural:
        add(H, ch, f"Which statement about '{w}' is correct?",
            f"'{w}' के बारे में कौन-सा कथन सही है?",
            f"'{w}' is always used in plural form", f"'{w}' सदैव बहुवचन में प्रयुक्त होता है",
            [("It is always singular","यह सदैव एकवचन में होता है"),
             ("It has no plural","इसका बहुवचन नहीं होता"),
             ("It is used only in questions","यह केवल प्रश्नों में आता है")],
            f"{w} is always plural in use (e.g. मैंने हस्ताक्षर किए; उसके प्राण निकल गए).",
            f"{w} सदैव बहुवचन में प्रयुक्त होता है (जैसे मैंने हस्ताक्षर किए; उसके प्राण निकल गए)।", "medium", "always-plural")
    # karak
    karaks = [
        ("Karta","कर्ता","ने","राम ने पत्र लिखा","doer of the action","क्रिया करने वाला"),
        ("Karma","कर्म","को","राम ने पत्र को पढ़ा","object of the action","क्रिया का फल जिस पर पड़े"),
        ("Karan","करण","से / द्वारा","वह कलम से लिखता है","instrument/means","साधन"),
        ("Sampradan","संप्रदान","को / के लिए","गरीब को दान दो","receiver of giving","जिसे दिया जाए"),
        ("Apadan","अपादान","से (separation)","पेड़ से पत्ता गिरा","separation/source","पृथक्करण/स्रोत"),
        ("Sambandh","संबंध","का, के, की","राम की किताब","relation/possession","संबंध/अधिकार"),
        ("Adhikaran","अधिकरण","में, पर","किताब मेज़ पर है","base/place/time","आधार/स्थान/समय"),
        ("Sambodhan","संबोधन","हे, अरे","हे राम!","addressing/calling","पुकारना"),
    ]
    karak_pool = [(k[0], k[1]) for k in karaks]
    for ken, khi, sign, ex, men, mhi in karaks:
        add(H, ch, f"What is the vibhakti sign (case marker) of {ken} karak?",
            f"{khi} कारक का विभक्ति चिह्न क्या है?",
            sign, sign, pick([k[2] for k in karaks], [sign]),
            f"{ken} karak ({men}) takes the sign '{sign}', as in: {ex}.",
            f"{khi} कारक ({mhi}) का चिह्न '{sign}' है, जैसे: {ex}।", "easy", "karak-sign")
        add(H, ch, f"In the sentence '{ex}', the marked relation shows which karak? (Sign: {sign})",
            f"'{ex}' वाक्य में चिह्न '{sign}' किस कारक को दर्शाता है?",
            ken, khi, pick(karak_pool, [(ken, khi)]),
            f"In '{ex}', '{sign}' shows {ken} karak ({men}).",
            f"'{ex}' में '{sign}', {khi} कारक ({mhi}) दर्शाता है।", "medium", "karak-example")
    # karak in generated sentences
    karak_sents = [
        ("सीता ने गीत गाया","ने","Karta","कर्ता"),("मोहन ने खाना खाया","ने","Karta","कर्ता"),
        ("राम को बुलाओ","को","Karma","कर्म"),("अध्यापक ने छात्र को बुलाया","को (छात्र को)","Karma","कर्म"),
        ("वह चाकू से फल काटता है","से (चाकू से)","Karan","करण"),("मैं बस से विद्यालय जाता हूँ","से (बस से)","Karan","करण"),
        ("बच्चे को मिठाई दो","को (बच्चे को)","Sampradan","संप्रदान"),("वह गरीबों के लिए भोजन लाया","के लिए","Sampradan","संप्रदान"),
        ("छत से पानी टपकता है","से (छत से)","Apadan","अपादान"),("वह गाँव से आया है","से (गाँव से)","Apadan","अपादान"),
        ("यह मेरी पुस्तक है","मेरी","Sambandh","संबंध"),("राम का घर बड़ा है","का","Sambandh","संबंध"),
        ("पक्षी पेड़ पर बैठा है","पर","Adhikaran","अधिकरण"),("मछली पानी में रहती है","में","Adhikaran","अधिकरण"),
        ("अरे मोहन! इधर आओ","अरे","Sambodhan","संबोधन"),("हे ईश्वर! दया करो","हे","Sambodhan","संबोधन"),
    ]
    for sent, sign, ken, khi in karak_sents:
        add(H, ch, f"In '{sent}', the sign '{sign}' shows which karak?",
            f"'{sent}' में चिह्न '{sign}' किस कारक को दर्शाता है?",
            ken, khi, pick(karak_pool, [(ken, khi)]),
            f"In '{sent}', '{sign}' shows {ken} karak.",
            f"'{sent}' में '{sign}', {khi} कारक दर्शाता है।", "medium", "karak-sentence")
    # kaal: verb forms
    verbs = [  # base, present habitual, present continuous, past, future (वह + masc)
        ("पढ़ना","पढ़ता है","पढ़ रहा है","पढ़ा","पढ़ेगा"),
        ("लिखना","लिखता है","लिख रहा है","लिखा","लिखेगा"),
        ("खेलना","खेलता है","खेल रहा है","खेला","खेलेगा"),
        ("दौड़ना","दौड़ता है","दौड़ रहा है","दौड़ा","दौड़ेगा"),
        ("गाना","गाता है","गा रहा है","गाया","गाएगा"),
        ("सुनना","सुनता है","सुन रहा है","सुना","सुनेगा"),
        ("देखना","देखता है","देख रहा है","देखा","देखेगा"),
        ("सीखना","सीखता है","सीख रहा है","सीखा","सीखेगा"),
    ]
    kaal_forms = [
        (1, "Samanya vartaman kaal (simple present)", "सामान्य वर्तमान काल", "ता है"),
        (2, "Apoorn / tatkalik vartaman kaal (present continuous)", "अपूर्ण / तात्कालिक वर्तमान काल", "रहा है"),
        (3, "Samanya bhoot kaal (simple past)", "सामान्य भूतकाल", "simple past form"),
        (4, "Samanya bhavishya kaal (simple future)", "सामान्य भविष्य काल", "गा"),
    ]
    kaal_pool = [(k[1], k[2]) for k in kaal_forms] + [
        ("Poorn bhoot kaal (past perfect)","पूर्ण भूतकाल"),
        ("Aasann bhoot kaal (present perfect)","आसन्न भूतकाल"),
        ("Sandeh vartaman kaal","संदेह वर्तमान काल")]
    for base, pres, cont, past, fut in verbs:
        forms = [pres, cont, past, fut]
        for (idx, ken, khi, marker), form in zip(kaal_forms, forms):
            sent = f"वह {form}"
            add(H, ch, f"The sentence '{sent}' is in which kaal (tense)?",
                f"'{sent}' वाक्य किस काल में है?",
                ken, khi, pick(kaal_pool, [(ken, khi)]),
                f"'{sent}' shows {ken} (marker: {marker}).",
                f"'{sent}' में {khi} है।", "medium", "kaal")
        # derived forms: पढ़ा है / पढ़ा था / पढ़ रहा था / पढ़ता होगा
        derived = [
            (f"उसने {past} है", "Aasann bhoot kaal (present perfect)", "आसन्न भूतकाल", "आ है"),
            (f"उसने {past} था", "Poorn bhoot kaal (past perfect)", "पूर्ण भूतकाल", "आ था"),
            (f"वह {cont.replace('रहा है','रहा था')}", "Apoorn bhoot kaal (past continuous)", "अपूर्ण भूतकाल", "रहा था"),
            (f"वह {pres.replace('ता है','ता होगा')}", "Sandeh vartaman kaal", "संदेह वर्तमान काल", "ता होगा"),
        ]
        for sent, ken, khi, marker in derived:
            add(H, ch, f"The sentence '{sent}' is in which kaal (tense)?",
                f"'{sent}' वाक्य किस काल में है?",
                ken, khi, pick(kaal_pool + [("Apoorn bhoot kaal (past continuous)","अपूर्ण भूतकाल")], [(ken, khi)]),
                f"'{sent}' shows {ken} (marker: {marker}).",
                f"'{sent}' में {khi} है (पहचान: {marker})।", "hard", "kaal-derived")
    # vachya
    vachya = [
        ("राम पत्र लिखता है","Kartri vachya","कर्तृवाच्य","centres on the doer (karta)","कर्ता प्रधान है"),
        ("सीता गीत गाती है","Kartri vachya","कर्तृवाच्य","centres on the doer (karta)","कर्ता प्रधान है"),
        ("राम द्वारा पत्र लिखा जाता है","Karma vachya","कर्मवाच्य","centres on the object (karma); verb agrees with karma","कर्म प्रधान है; क्रिया कर्म के अनुसार है"),
        ("किताब पढ़ी जाती है","Karma vachya","कर्मवाच्य","centres on the object (karma)","कर्म प्रधान है"),
        ("मुझसे चला नहीं जाता","Bhav vachya","भाववाच्य","centres on the action/feeling itself","भाव/क्रिया प्रधान है"),
        ("उससे बैठा नहीं जाता","Bhav vachya","भाववाच्य","centres on the action/feeling itself","भाव/क्रिया प्रधान है"),
    ]
    for sent, ven, vhi, men, mhi in vachya:
        add(H, ch, f"The sentence '{sent}' is in which vachya (voice)?",
            f"'{sent}' वाक्य किस वाच्य में है?",
            ven, vhi,
            [x for x in [("Kartri vachya","कर्तृवाच्य"),("Karma vachya","कर्मवाच्य"),("Bhav vachya","भाववाच्य"),("Kaal","काल")] if x[0] != ven],
            f"'{sent}' is {ven} because it {men}.",
            f"'{sent}' {vhi} है क्योंकि इसमें {mhi}।", "hard", "vachya")
    concepts = [
        ("How many karak are there in Hindi?","हिंदी में कितने कारक हैं?","8","8",["6","7","9"],
         "Hindi has 8 karak: karta, karma, karan, sampradan, apadan, sambandh, adhikaran, sambodhan.",
         "हिंदी में 8 कारक हैं: कर्ता, कर्म, करण, संप्रदान, अपादान, संबंध, अधिकरण, संबोधन।","easy"),
        ("In 'राम ने रोटी खाई', why is the verb 'खाई' (feminine)?",
         "'राम ने रोटी खाई' में क्रिया 'खाई' (स्त्रीलिंग) क्यों है?",
         "In past tense with ने, the verb agrees with the object (रोटी)",
         "भूतकाल में 'ने' के साथ क्रिया कर्म (रोटी) के अनुसार होती है",
         [("राम is feminine","राम स्त्रीलिंग है"),("रोटी is masculine","रोटी पुल्लिंग है"),("It is a printing mistake","यह छपाई की भूल है")],
         "In bhoot kaal sakarmak sentences with ने, the verb follows the karma: रोटी (feminine) → खाई.",
         "भूतकाल सकर्मक वाक्य में 'ने' के साथ क्रिया कर्म के अनुसार होती है: रोटी (स्त्रीलिंग) → खाई।","medium"),
        ("'से' shows karan karak in which sentence?","'से' किस वाक्य में करण कारक दर्शाता है?",
         "वह कलम से लिखता है","वह कलम से लिखता है",
         ["पेड़ से पत्ता गिरा","वह गाँव से आया","छत से पानी टपका"],
         "कलम से = instrument, so karan. In the others से shows separation (apadan).",
         "कलम से = साधन, अतः करण। अन्य में से पृथक्करण (अपादान) दर्शाता है।","medium"),
        ("'से' shows apadan karak in which sentence?","'से' किस वाक्य में अपादान कारक दर्शाता है?",
         "पेड़ से पत्ता गिरा","पेड़ से पत्ता गिरा",
         ["वह कलम से लिखता है","मैं बस से जाता हूँ","चाकू से फल काटो"],
         "पेड़ से गिरा = separation, so apadan. In the others से is the instrument (karan).",
         "पेड़ से गिरा = पृथक्करण, अतः अपादान। अन्य में से साधन (करण) है।","medium"),
        ("A single respected person takes which verb form? (गुरुजी ___ हैं)",
         "एक सम्मानित व्यक्ति के लिए क्रिया किस रूप में आती है? (गुरुजी ___ हैं)",
         "आए (plural form)","आए (बहुवचन रूप)",["आया (singular form)","आती (feminine form)","आऊँगा (future form)"],
         "Respect takes plural verb: गुरुजी आए हैं; पिताजी घर पर हैं.",
         "सम्मान में बहुवचन क्रिया आती है: गुरुजी आए हैं; पिताजी घर पर हैं।","medium"),
        ("Hindi has how many ling (genders)?","हिंदी में कितने लिंग हैं?","2","2",["3","1","4"],
         "Hindi has two ling: pulling and striling. There is no neuter gender.",
         "हिंदी में दो लिंग हैं: पुल्लिंग और स्त्रीलिंग। नपुंसक लिंग नहीं होता।","easy"),
    ]
    for qe,qh,ae,ah,pool,ee,eh,d in concepts:
        add(H, ch, qe, qh, ae, ah, [(x, x) for x in pool], ee, eh, d, "ling-concept")

# ---------- H7. Vocabulary ----------
def gen_vocab():
    ch = HINDI_CH[6]
    tatsam_pairs = [("अग्नि","आग"),("सूर्य","सूरज"),("चंद्र","चाँद"),("हस्त","हाथ"),("कर्ण","कान"),
                    ("दुग्ध","दूध"),("ग्राम","गाँव"),("कर्म","काम"),("धर्म","धरम"),("क्षेत्र","खेत"),
                    ("पत्र","पत्ता"),("मुख","मुँह"),("रात्रि","रात"),("भ्राता","भाई"),("माता","माँ"),
                    ("सर्प","साँप"),("अश्रु","आँसू"),("ओष्ठ","होंठ"),("जिह्वा","जीभ"),("पुत्र","पूत"),
                    ("नासिका","नाक"),("दंत","दाँत"),("पाद","पैर"),("स्कंध","कंधा"),("वर्ष","बरस"),
                    ("मित्र","मीत"),("शत्रु","दुश्मन"),("गृह","घर"),("विद्या","विद्या"),("पुस्तक","पोथी")]
    tatsam_pairs = [(a,b) for a,b in tatsam_pairs if a != b]
    for tat, tad in tatsam_pairs:
        add(H, ch, f"What is the tadbhav form of the tatsam word '{tat}'?",
            f"तत्सम शब्द '{tat}' का तद्भव रूप क्या है?",
            tad, tad, pick([p[1] for p in tatsam_pairs], [tad]),
            f"{tat} (tatsam, taken from Sanskrit as it is) became {tad} (tadbhav) in Hindi.",
            f"{tat} (तत्सम) हिंदी में {tad} (तद्भव) बन गया।", "easy", "tadbhav")
        add(H, ch, f"'{tad}' is the tadbhav of which tatsam word?",
            f"'{tad}' किस तत्सम शब्द का तद्भव है?",
            tat, tat, pick([p[0] for p in tatsam_pairs], [tat]),
            f"{tad} comes from the Sanskrit tatsam {tat}.",
            f"{tad}, संस्कृत तत्सम {tat} से बना है।", "easy", "tatsam-rev")
    origin_words = [
        ("Tatsam","तत्सम",["अग्नि","सूर्य","विद्या","हस्त","कर्ण","चंद्र","ग्राम","धर्म"]),
        ("Tadbhav","तद्भव",["आग","सूरज","हाथ","कान","दूध","गाँव","काम","रात"]),
        ("Deshaj","देशज",["लोटा","पगड़ी","झाड़ू","खिड़की","डिबिया","झोला"]),
        ("Videshaj","विदेशज",["किताब","स्कूल","ट्रेन","अदालत","चाय","कानून","ज़मीन","बस","डॉक्टर","पुलिस","अलमारी","बाल्टी","चाबी","तौलिया"]),
    ]
    origin_pool = [(o[0], o[1]) for o in origin_words]
    for oen, ohi, words in origin_words:
        for w in words:
            add(H, ch, f"By origin, the word '{w}' is:",
                f"उत्पत्ति के आधार पर '{w}' शब्द है:",
                oen, ohi, pick(origin_pool, [(oen, ohi)]),
                f"{w} is a {oen} word.",
                f"{w}, {ohi} शब्द है।", "medium", "origin")
    # foreign source detail
    foreign = [("किताब","Urdu-Persian","उर्दू-फ़ारसी"),("अदालत","Urdu-Persian","उर्दू-फ़ारसी"),
               ("कानून","Urdu-Persian","उर्दू-फ़ारसी"),("ज़मीन","Urdu-Persian","उर्दू-फ़ारसी"),
               ("स्कूल","English","अंग्रेज़ी"),("ट्रेन","English","अंग्रेज़ी"),("बस","English","अंग्रेज़ी"),
               ("डॉक्टर","English","अंग्रेज़ी"),("पुलिस","English","अंग्रेज़ी"),
               ("अलमारी","Portuguese","पुर्तगाली"),("बाल्टी","Portuguese","पुर्तगाली"),
               ("चाबी","Portuguese","पुर्तगाली"),("तौलिया","Portuguese","पुर्तगाली")]
    for w, sen, shi in foreign:
        add(H, ch, f"The videshaj word '{w}' comes from which language?",
            f"विदेशज शब्द '{w}' किस भाषा से आया है?",
            sen, shi, [x for x in [("Urdu-Persian","उर्दू-फ़ारसी"),("English","अंग्रेज़ी"),("Portuguese","पुर्तगाली"),("Sanskrit","संस्कृत")] if x[0] != sen],
            f"{w} is a videshaj word from {sen}.",
            f"{w}, {shi} से आया विदेशज शब्द है।", "hard", "foreign-source")
    synonyms = [
        ("सूर्य",["सूरज","रवि","दिनकर","भास्कर","आदित्य"]),
        ("चंद्रमा",["चाँद","शशि","इंदु","सुधाकर","राकेश"]),
        ("अग्नि",["आग","पावक","अनल","ज्वाला","हुताशन"]),
        ("जल",["पानी","नीर","वारि","सलिल","तोय"]),
        ("पृथ्वी",["धरती","भूमि","धरा","वसुधा","अवनि"]),
        ("आकाश",["गगन","नभ","अंबर","व्योम"]),
        ("हवा",["वायु","पवन","समीर","अनिल"]),
        ("कमल",["पंकज","जलज","सरोज","नीरज","अंबुज"]),
        ("राजा",["नृप","भूप","नरेश","महीप"]),
        ("ईश्वर",["भगवान","प्रभु","परमात्मा","जगदीश"]),
        ("स्त्री",["नारी","महिला","वनिता","रमणी"]),
        ("पुत्र",["बेटा","सुत","तनय","आत्मज"]),
        ("मित्र",["दोस्त","सखा","मीत","सहचर"]),
        ("शत्रु",["दुश्मन","अरि","रिपु","वैरी"]),
        ("घर",["गृह","भवन","निवास","आलय","सदन"]),
        ("सोना",["स्वर्ण","कनक","हेम","कुंदन"]),
        ("पेड़",["वृक्ष","तरु","पादप","द्रुम"]),
        ("फूल",["पुष्प","सुमन","कुसुम","प्रसून"]),
        ("रात",["रात्रि","निशा","रजनी","यामिनी"]),
        ("दिन",["दिवस","दिवा","वार"]),
    ]
    all_syn_words = [w for _, ws in synonyms for w in ws] + [w for w, _ in synonyms]
    for word, syns in synonyms:
        for syn in syns[:3]:
            others = [w for w2, ws in synonyms if w2 != word for w in ws]
            add(H, ch, f"Which word is a paryayvachi (synonym) of '{word}'?",
                f"कौन-सा शब्द '{word}' का पर्यायवाची है?",
                syn, syn, pick(others, [syn]),
                f"{syn} is a synonym of {word} (synonyms: {', '.join(syns)}).",
                f"{syn}, {word} का पर्यायवाची है (पर्याय: {', '.join(syns)})।", "easy", "synonym")
        # odd one: 3 synonyms + 1 other
        grp = RNG.sample(syns, 3)
        odd = RNG.choice([w for w2, ws in synonyms if w2 != word for w in ws])
        add(H, ch, f"Which word is NOT a synonym of '{word}'?",
            f"कौन-सा शब्द '{word}' का पर्यायवाची नहीं है?",
            odd, odd, [(g, g) for g in grp],
            f"{', '.join(grp)} are synonyms of {word}, but {odd} is not.",
            f"{', '.join(grp)}, {word} के पर्यायवाची हैं, परंतु {odd} नहीं है।", "medium", "synonym-odd")
    vilom = [("दिन","रात"),("सुख","दुःख"),("जन्म","मृत्यु"),("आदि","अंत"),("अमृत","विष"),
             ("आकाश","पाताल"),("उदय","अस्त"),("उत्थान","पतन"),("कठिन","सरल"),("कृत्रिम","प्राकृतिक"),
             ("गुप्त","प्रकट"),("जड़","चेतन"),("नवीन","प्राचीन"),("निर्गुण","सगुण"),("प्रत्यक्ष","परोक्ष"),
             ("बंधन","मुक्ति"),("यश","अपयश"),("लाभ","हानि"),("सजीव","निर्जीव"),("स्वर्ग","नरक"),
             ("आस्तिक","नास्तिक"),("अल्प","अधिक"),("अनुकूल","प्रतिकूल"),("आय","व्यय"),
             ("सत्य","असत्य"),("धर्म","अधर्म"),("ज्ञान","अज्ञान"),("प्रकाश","अंधकार"),("शांति","अशांति"),
             ("जीवन","मरण"),("आरंभ","समाप्ति"),("उन्नति","अवनति"),("मित्र","शत्रु"),("उच्च","निम्न"),
             ("स्थूल","सूक्ष्म"),("साकार","निराकार"),("सकर्मक","अकर्मक"),("सघोष","अघोष")]
    # dedupe pairs both directions keep one canonical for reverse forms
    vilom_words = [w for p in vilom for w in p]
    for a, b in vilom:
        add(H, ch, f"What is the vilom (antonym) of '{a}'?",
            f"'{a}' का विलोम शब्द क्या है?",
            b, b, pick(vilom_words, [b, a]),
            f"The antonym of {a} is {b}.",
            f"{a} का विलोम {b} है।", "easy", "vilom")
    anekarthi = [
        ("कल",["आने वाला दिन (tomorrow)","बीता दिन (yesterday)","मशीन","चैन/आराम"]),
        ("अंबर",["आकाश","वस्त्र"]),
        ("अर्थ",["अभिप्राय","धन","प्रयोजन"]),
        ("उत्तर",["जवाब","उत्तर दिशा"]),
        ("कर",["हाथ","कर (tax)","किरण"]),
        ("काल",["समय","मृत्यु"]),
        ("गुरु",["शिक्षक","भारी","बृहस्पति"]),
        ("पत्र",["चिट्ठी","पत्ता"]),
        ("फल",["फल (fruit)","परिणाम"]),
        ("वर्ण",["रंग","अक्षर","जाति"]),
        ("हार",["माला","पराजय"]),
        ("सोना",["स्वर्ण","सोना (to sleep)"]),
        ("आम",["आम (फल)","साधारण"]),
        ("घट",["घड़ा","कमी होना"]),
        ("तीर",["बाण","नदी का किनारा"]),
        ("पानी",["जल","इज़्ज़त","चमक"]),
        ("कनक",["सोना","धतूरा"]),
    ]
    all_meanings = [m for _, ms in anekarthi for m in ms]
    for word, meanings in anekarthi:
        for meaning in meanings:
            others = [m for w2, ms in anekarthi if w2 != word for m in ms]
            add(H, ch, f"Which of the following is a meaning of the anekarthi word '{word}'?",
                f"निम्नलिखित में से कौन-सा अनेकार्थी शब्द '{word}' का एक अर्थ है?",
                meaning, meaning, pick(others, [meaning]),
                f"'{word}' has several meanings: {', '.join(meanings)}. One of them is {meaning}.",
                f"'{word}' के कई अर्थ हैं: {', '.join(meanings)}। उनमें से एक {meaning} है।", "hard", "anekarthi")
        add(H, ch, f"The word '{word}' with meanings '{', '.join(meanings)}' is an example of:",
            f"'{word}' शब्द, जिसके अर्थ '{', '.join(meanings)}' हैं, किसका उदाहरण है?",
            "Anekarthi shabd (one word, many meanings)","अनेकार्थी शब्द (एक शब्द, अनेक अर्थ)",
            [("Paryayvachi shabd (many words, one meaning)","पर्यायवाची शब्द (अनेक शब्द, एक अर्थ)"),
             ("Vilom shabd (antonym)","विलोम शब्द"),("Tatsam shabd","तत्सम शब्द")],
            f"One word with many meanings is anekarthi; many words with one meaning is paryayvachi.",
            f"एक शब्द के अनेक अर्थ अनेकार्थी है; अनेक शब्दों का एक अर्थ पर्यायवाची है।", "medium", "anekarthi-type")
    one_word = [
        ("जो कभी न मरे","अमर"),("जो दिखाई न दे","अदृश्य"),("जिसका कोई शत्रु न हो","अजातशत्रु"),
        ("जो ईश्वर में विश्वास रखे","आस्तिक"),("जो ईश्वर में विश्वास न रखे","नास्तिक"),
        ("कम बोलने वाला","मितभाषी"),("अधिक बोलने वाला","वाचाल"),("जिसका वर्णन न हो सके","अवर्णनीय"),
        ("जो सब कुछ जानता हो","सर्वज्ञ"),("जो कम जानता हो","अल्पज्ञ"),("विदेश में रहने वाला","प्रवासी"),
        ("सौ वर्षों का समय","शताब्दी"),("पन्द्रह दिनों का समय","पखवाड़ा"),("जो उपकार माने","कृतज्ञ"),
        ("जो उपकार न माने","कृतघ्न"),("हाथ से लिखा हुआ","हस्तलिखित"),("जो युद्ध में स्थिर रहे","युधिष्ठिर"),
        ("जिसका कोई आकार न हो","निराकार"),("जिसका कोई अंत न हो","अनंत"),("जो सब जगह व्याप्त हो","सर्वव्यापी"),
        ("जिसे जीता न जा सके","अजेय"),("जो पढ़ा-लिखा न हो","अनपढ़"),("सप्ताह में एक बार होने वाला","साप्ताहिक"),
        ("प्रतिदिन होने वाला","दैनिक"),("जिसका मूल्य बहुत अधिक हो","अमूल्य"),("जो देखने योग्य हो","दर्शनीय"),
        ("जिसकी तुलना न हो सके","अतुलनीय"),("दूर की सोचने वाला","दूरदर्शी"),("अपने देश से प्रेम करने वाला","देशभक्त"),
        ("जो दूसरों की भलाई करे","परोपकारी"),
    ]
    ow_words = [w for _, w in one_word]
    for phrase, word in one_word:
        add(H, ch, f"Choose the one word for: '{phrase}'",
            f"'{phrase}' के लिए एक शब्द चुनिए:",
            word, word, pick(ow_words, [word]),
            f"'{phrase}' = {word}.",
            f"'{phrase}' के लिए एक शब्द {word} है।", "easy", "one-word")
        add(H, ch, f"The word '{word}' means:",
            f"'{word}' शब्द का अर्थ है:",
            phrase, phrase, pick([p for p, _ in one_word], [phrase]),
            f"{word} means '{phrase}'.",
            f"{word} का अर्थ है: {phrase}।", "easy", "one-word-rev")

# ---------- H8. Sentence Correction, Idioms, Alankar, Official Hindi ----------
def gen_sentence():
    ch = HINDI_CH[7]
    muhavare = [
        ("आँखों का तारा","बहुत प्यारा"),("ईद का चाँद होना","बहुत दिनों बाद दिखाई देना"),
        ("नौ दो ग्यारह होना","भाग जाना"),("हाथ-पाँव फूलना","घबरा जाना"),
        ("दाँत खट्टे करना","हरा देना"),("पेट में चूहे दौड़ना","बहुत भूख लगना"),
        ("लोहे के चने चबाना","बहुत कठिन काम करना"),("अंगूठा दिखाना","साफ मना करना"),
        ("कान भरना","चुगली करना"),("सिर पर कफ़न बाँधना","मरने को तैयार होना"),
        ("मिट्टी में मिलाना","बर्बाद करना"),("हवा से बातें करना","बहुत तेज़ दौड़ना"),
        ("आँखें खुलना","सच्चाई समझ में आना"),("कमर कसना","तैयार होना"),
        ("दाल में काला होना","कुछ गड़बड़ होना"),("नाम कमाना","प्रसिद्धि पाना"),
        ("पानी-पानी होना","बहुत शर्मिंदा होना"),("बाग-बाग होना","बहुत खुश होना"),
        ("मुँह में पानी आना","लालच आना"),("रंग में भंग पड़ना","खुशी में बाधा आना"),
        ("सिर उठाना","विरोध करना"),("हाथ मलना","पछताना"),
        ("आकाश-पाताल एक करना","बहुत प्रयास करना"),("उँगली पर नचाना","वश में रखना"),
        ("कान पर जूँ न रेंगना","बिल्कुल ध्यान न देना"),("घी के दीये जलाना","खुशी मनाना"),
        ("चाँदी होना","बहुत लाभ होना"),("दिन फिरना","अच्छे दिन आना"),
        ("पहाड़ टूटना","बड़ी मुसीबत आना"),("फूला न समाना","बहुत प्रसन्न होना"),
    ]
    meanings = [m for _, m in muhavare]
    for idiom, meaning in muhavare:
        add(H, ch, f"What is the meaning of the muhavara (idiom) '{idiom}'?",
            f"'{idiom}' मुहावरे का अर्थ क्या है?",
            meaning, meaning, pick(meanings, [meaning]),
            f"'{idiom}' means: {meaning}. A muhavara's meaning differs from its literal words.",
            f"'{idiom}' का अर्थ है: {meaning}। मुहावरे का अर्थ शाब्दिक शब्दों से भिन्न होता है।", "easy", "muhavara")
        add(H, ch, f"Which muhavara means '{meaning}'?",
            f"कौन-सा मुहावरा '{meaning}' अर्थ देता है?",
            idiom, idiom, pick([i for i, _ in muhavare], [idiom]),
            f"'{idiom}' means {meaning}.",
            f"'{idiom}' का अर्थ {meaning} है।", "easy", "muhavara-rev")
    lokokti = [
        ("ऊँट के मुँह में जीरा","आवश्यकता से बहुत कम"),
        ("घर का भेदी लंका ढाए","अपने ही व्यक्ति से हानि"),
        ("नाच न जाने आँगन टेढ़ा","काम न आए तो बहाना"),
        ("अंधा बाँटे रेवड़ी, फिर-फिर अपनों को दे","अपनों को ही लाभ देना"),
        ("जैसा देश वैसा वेश","परिस्थिति के अनुसार ढलना"),
        ("दूर के ढोल सुहावने","दूर की चीज़ अच्छी लगती है"),
        ("अधजल गगरी छलकत जाए","कम ज्ञान वाला अधिक दिखावा करता है"),
        ("खोदा पहाड़ निकली चुहिया","मेहनत अधिक, फल कम"),
        ("एक पंथ दो काज","एक काम से दो लाभ"),
        ("आम के आम गुठलियों के दाम","दोहरा लाभ"),
        ("चोर की दाढ़ी में तिनका","दोषी स्वयं डरता है"),
        ("जल में रहकर मगर से बैर","आश्रयदाता से शत्रुता ठीक नहीं"),
        ("दूध का दूध पानी का पानी","सही न्याय करना"),
        ("बंदर क्या जाने अदरक का स्वाद","मूर्ख गुण नहीं पहचानता"),
        ("साँच को आँच नहीं","सच्चे को डर नहीं"),
    ]
    lok_meanings = [m for _, m in lokokti]
    for prov, meaning in lokokti:
        add(H, ch, f"What is the meaning of the lokokti (proverb) '{prov}'?",
            f"'{prov}' लोकोक्ति का अर्थ क्या है?",
            meaning, meaning, pick(lok_meanings, [meaning]),
            f"'{prov}' means: {meaning}. A lokokti is a complete saying based on experience.",
            f"'{prov}' का अर्थ है: {meaning}। लोकोक्ति अनुभव पर आधारित पूर्ण कहावत होती है।", "easy", "lokokti")
    alankar = [
        ("Anupras","अनुप्रास","same letter/sound repeated","एक ही वर्ण की आवृत्ति",
         ["चारु चंद्र की चंचल किरणें","कल-कल करती सरिता","मधुर-मधुर मुस्कान"]),
        ("Yamak","यमक","same word repeated with different meanings","एक शब्द, भिन्न अर्थों में दोहराव",
         ["कनक कनक ते सौ गुनी (कनक = सोना, धतूरा)"]),
        ("Shlesh","श्लेष","one word giving two meanings together","एक शब्द से दो अर्थ एक साथ",
         ["रहिमन पानी राखिए (पानी = जल, इज़्ज़त, चमक)"]),
        ("Upama","उपमा","comparison with सा, जैसे, समान","सा, जैसे, समान से तुलना",
         ["मुख चंद्रमा के समान है","वह सिंह जैसा वीर है","चरण कमल के समान कोमल हैं"]),
        ("Rupak","रूपक","one thing called the other directly","एक वस्तु को सीधे दूसरी कहना",
         ["मुख चंद्रमा है","चरण-कमल","विद्या-धन सबसे बड़ा है"]),
        ("Utpreksha","उत्प्रेक्षा","imagination with मानो, जानो","मानो, जानो से कल्पना",
         ["मानो मुख चंद्रमा है","जानो वह देवदूत हो"]),
        ("Atishayokti","अतिशयोक्ति","exaggeration","बढ़ा-चढ़ाकर वर्णन",
         ["हनुमान की पूँछ में न लगी आग, लंका सारी जल गई"]),
        ("Manavikaran","मानवीकरण","non-living given human actions","निर्जीव को मानवीय क्रिया देना",
         ["फूल हँस रहे हैं","बादल गरजकर रो पड़े","हवा गीत गा रही है"]),
    ]
    alankar_pool = [(a[0] + " alankar", a[1] + " अलंकार") for a in alankar]
    for aen, ahi, men, mhi, examples in alankar:
        for ex in examples:
            add(H, ch, f"In '{ex}', which alankar (figure of speech) is used?",
                f"'{ex}' में कौन-सा अलंकार है?",
                f"{aen} alankar", f"{ahi} अलंकार",
                pick(alankar_pool, [(f"{aen} alankar", f"{ahi} अलंकार")]),
                f"'{ex}' shows {aen} alankar ({men}).",
                f"'{ex}' में {ahi} अलंकार है ({mhi})।", "medium", "alankar-example")
        add(H, ch, f"{aen} alankar is recognised by:",
            f"{ahi} अलंकार की पहचान है:",
            men, mhi, pick([(a[2], a[3]) for a in alankar], [(men, mhi)]),
            f"{aen} alankar: {men} (example: {examples[0]}).",
            f"{ahi} अलंकार: {mhi} (उदाहरण: {examples[0]})।", "medium", "alankar-def")
    # shabd vs arth alankar
    for aen, ahi, kind_en, kind_hi in [
        ("Anupras","अनुप्रास","Shabd alankar","शब्द अलंकार"),("Yamak","यमक","Shabd alankar","शब्द अलंकार"),
        ("Shlesh","श्लेष","Shabd alankar","शब्द अलंकार"),("Upama","उपमा","Arth alankar","अर्थ अलंकार"),
        ("Rupak","रूपक","Arth alankar","अर्थ अलंकार"),("Utpreksha","उत्प्रेक्षा","Arth alankar","अर्थ अलंकार"),
        ("Atishayokti","अतिशयोक्ति","Arth alankar","अर्थ अलंकार")]:
        add(H, ch, f"{aen} alankar belongs to which main type?",
            f"{ahi} अलंकार किस मुख्य प्रकार में आता है?",
            kind_en, kind_hi,
            [x for x in [("Shabd alankar","शब्द अलंकार"),("Arth alankar","अर्थ अलंकार"),("Varnamala","वर्णमाला")] if x[0] != kind_en],
            f"{aen} is a {kind_en}. Shabd alankar rests on words; arth alankar on meaning.",
            f"{ahi}, {kind_hi} है। शब्द अलंकार शब्द पर, अर्थ अलंकार अर्थ पर आधारित होता है।", "hard", "alankar-type")
    # vakya shuddhi
    shuddhi = [
        ("राम ने रोटी खाया","राम ने रोटी खाई","ling — verb follows the object रोटी","लिंग — क्रिया कर्म रोटी के अनुसार"),
        ("मैंने हस्ताक्षर किया","मैंने हस्ताक्षर किए","vachan — हस्ताक्षर is always plural","वचन — हस्ताक्षर सदैव बहुवचन"),
        ("वह स्कूल को गया","वह स्कूल गया","extra को","अनावश्यक 'को'"),
        ("मेरे को किताब दो","मुझे किताब दो","pronoun form","सर्वनाम का रूप"),
        ("कृपया करके आइए","कृपया आइए","repetition of meaning","अर्थ की पुनरावृत्ति"),
        ("वह सज्जन पुरुष है","वह सज्जन है","repetition — सज्जन already means good man","पुनरावृत्ति — सज्जन का अर्थ ही सज्जन पुरुष है"),
        ("मैं सप्रमाण सहित कहता हूँ","मैं प्रमाण सहित कहता हूँ","repetition — स + सहित","पुनरावृत्ति — 'स' और 'सहित'"),
        ("उसके प्राण निकल गया","उसके प्राण निकल गए","vachan — प्राण is always plural","वचन — प्राण सदैव बहुवचन"),
        ("चाय ठंडा है","चाय ठंडी है","ling — चाय is striling","लिंग — चाय स्त्रीलिंग है"),
        ("पानी ठंडी है","पानी ठंडा है","ling — पानी is pulling","लिंग — पानी पुल्लिंग है"),
        ("यह लोग अच्छे हैं","ये लोग अच्छे हैं","pronoun number","सर्वनाम का वचन"),
        ("गुरुजी आया है","गुरुजी आए हैं","respect takes plural verb","सम्मान में बहुवचन क्रिया"),
        ("लड़की ने पत्र लिखी","लड़की ने पत्र लिखा","ling — verb follows object पत्र (pulling)","लिंग — क्रिया कर्म पत्र (पुल्लिंग) के अनुसार"),
        ("मैंने खाना खाई","मैंने खाना खाया","ling — verb follows object खाना (pulling)","लिंग — क्रिया कर्म खाना (पुल्लिंग) के अनुसार"),
        ("वह अपना काम स्वयं करता है","वह अपना काम स्वयं करता है","no error — sentence is correct","कोई त्रुटि नहीं — वाक्य शुद्ध है"),
    ]
    correct_pool = [s[1] for s in shuddhi]
    for wrong, correct, err_en, err_hi in shuddhi:
        if wrong == correct:
            add(H, ch, f"Which of the following sentences is correct?",
                f"निम्नलिखित में से कौन-सा वाक्य शुद्ध है?",
                correct, correct, pick([s[0] for s in shuddhi if s[0] != s[1]], [correct]),
                f"'{correct}' is correct; the others contain errors of ling, vachan or repetition.",
                f"'{correct}' शुद्ध है; अन्य में लिंग, वचन या पुनरावृत्ति की त्रुटि है।", "medium", "shuddhi-correct")
            continue
        add(H, ch, f"Choose the correct form of the sentence: '{wrong}'",
            f"वाक्य का शुद्ध रूप चुनिए: '{wrong}'",
            correct, correct, pick(correct_pool + [wrong], [correct]),
            f"Correct: '{correct}'. The error was: {err_en}.",
            f"शुद्ध रूप: '{correct}'। त्रुटि थी: {err_hi}।", "medium", "shuddhi")
        add(H, ch, f"The sentence '{wrong}' contains an error of:",
            f"'{wrong}' वाक्य में किस प्रकार की त्रुटि है?",
            err_en, err_hi, pick([(s[2], s[3]) for s in shuddhi], [(err_en, err_hi)]),
            f"'{wrong}' → '{correct}'; the error is {err_en}.",
            f"'{wrong}' → '{correct}'; त्रुटि है: {err_hi}।", "hard", "shuddhi-error")
    # official Hindi
    official = [
        ("टिप्पण","Tippan","noting on a file","फ़ाइल पर टिप्पणी लिखना"),
        ("प्रारूपण","Prarupan","drafting a letter/order","पत्र/आदेश का प्रारूप तैयार करना"),
        ("विज्ञप्ति","Vigyapti","official notification / press release","सरकारी घोषणा/प्रेस विज्ञप्ति"),
        ("अधिसूचना","Adhisuchna","gazette notification","राजपत्र में अधिसूचना"),
        ("परिपत्र","Paripatra","circular to many offices","अनेक कार्यालयों को भेजा गया पत्र"),
        ("कार्यालय आदेश","Karyalaya Aadesh","office order","आंतरिक आदेश/स्थानांतरण"),
        ("अर्धसरकारी पत्र","Ardhasarkari Patra","demi-official (D.O.) letter","अधिकारियों के बीच D.O. पत्र"),
        ("अनुस्मारक","Anusmarak","reminder","लंबित कार्य की याद दिलाना"),
        ("ज्ञापन","Gyapan","memorandum","ज्ञापन/स्मरण-पत्र"),
        ("अभिलेख","Abhilekh","record","रिकॉर्ड/दस्तावेज़"),
        ("पंजिका","Panjika","register","रजिस्टर"),
        ("संस्तुति","Sanstuti","recommendation","सिफ़ारिश"),
        ("अनुमोदन","Anumodan","approval","स्वीकृति"),
        ("कार्यवाही","Karyavahi","proceedings / action taken","कार्यवाही/की गई कार्रवाई"),
        ("संगणक","Sanganak","computer","कंप्यूटर"),
        ("कुंजीपटल","Kunjipatal","keyboard","कीबोर्ड"),
        ("मुद्रक","Mudrak","printer","प्रिंटर"),
        ("अंतर्जाल","Antarjal","internet","इंटरनेट"),
        ("समाचार पत्र","Samachar Patra","newspaper","अख़बार"),
        ("दूरदर्शन","Doordarshan","television","टेलीविज़न"),
        ("आकाशवाणी","Akashvani","radio (All India Radio)","रेडियो"),
        ("संपादक","Sampadak","editor","पत्र-पत्रिका का संपादन करने वाला"),
        ("संवाददाता","Sanvaddata","correspondent / reporter","रिपोर्टर"),
    ]
    for term, translit, men, mhi in official:
        add(H, ch, f"In official Hindi, '{term}' ({translit}) means:",
            f"कार्यालयीन हिंदी में '{term}' का अर्थ है:",
            men, mhi, pick([(o[2], o[3]) for o in official], [(men, mhi)]),
            f"{term} ({translit}) means {men}.",
            f"{term} का अर्थ है: {mhi}।", "medium", "official-meaning")
        add(H, ch, f"Which official Hindi term means '{men}'?",
            f"कौन-सा कार्यालयीन हिंदी शब्द '{mhi}' अर्थ देता है?",
            term, term, pick([o[0] for o in official], [term]),
            f"'{men}' is {term} ({translit}) in official Hindi.",
            f"'{mhi}' के लिए कार्यालयीन हिंदी शब्द {term} है।", "medium", "official-term")
    # UK dialects
    uk_dialects = [
        ("Garhwali","गढ़वाली","Garhwal — Pauri, Tehri, Chamoli, Uttarkashi, Rudraprayag","गढ़वाल — पौड़ी, टिहरी, चमोली, उत्तरकाशी, रुद्रप्रयाग","associated with Jagar songs and Pandava folk tales","जागर गीतों और पांडव लोककथाओं से जुड़ी है"),
        ("Kumaoni","कुमाऊँनी","Kumaon — Almora, Nainital, Bageshwar, Pithoragarh, Champawat","कुमाऊँ — अल्मोड़ा, नैनीताल, बागेश्वर, पिथौरागढ़, चंपावत","associated with Nyoli songs and Chanchari dance songs","न्योली गीतों और छाँचरी नृत्य-गीतों से जुड़ी है"),
        ("Jaunsari","जौनसारी","Jaunsar-Bawar, Dehradun district","जौनसार-बावर, देहरादून ज़िला","linked with Mahasu devta culture","महासू देवता संस्कृति से जुड़ी"),
        ("Rang/Bhotia boli","रंग/भोटिया बोली","border valleys of Pithoragarh-Chamoli","पिथौरागढ़-चमोली की सीमांत घाटियाँ","spoken by Bhotia/Rang community","भोटिया/रंग समुदाय द्वारा बोली जाती है"),
    ]
    for den, dhi, ren, rhi, nen, nhi in uk_dialects:
        add(H, ch, f"The {den} dialect is spoken mainly in:",
            f"{dhi} बोली मुख्यतः कहाँ बोली जाती है?",
            ren, rhi, pick([(x[2], x[3]) for x in uk_dialects], [(ren, rhi)]),
            f"{den} is spoken in {ren} ({nen}).",
            f"{dhi}, {rhi} में बोली जाती है ({nhi})।", "medium", "uk-dialect-region")
        add(H, ch, f"Which Uttarakhand dialect is {nen}?",
            f"कौन-सी उत्तराखंड की बोली {nhi}?",
            den, dhi, pick([(x[0], x[1]) for x in uk_dialects], [(den, dhi)]),
            f"{den} ({ren}) is {nen}.",
            f"{dhi} ({rhi}) {nhi}।", "hard", "uk-dialect-note")
    concepts = [
        ("The difference between muhavara and lokokti is:","मुहावरे और लोकोक्ति में अंतर है:",
         "Muhavara is a phrase used inside a sentence; lokokti is a complete independent saying",
         "मुहावरा वाक्य के अंदर प्रयुक्त वाक्यांश है; लोकोक्ति पूर्ण स्वतंत्र कहावत है",
         [("Both are exactly the same","दोनों बिल्कुल एक हैं"),
          ("Muhavara is always longer","मुहावरा सदैव लंबा होता है"),
          ("Lokokti is used only in poetry","लोकोक्ति केवल कविता में आती है")],
         "A muhavara is a phrase inside a sentence (आँखों का तारा); a lokokti is a full saying (ऊँट के मुँह में जीरा).",
         "मुहावरा वाक्य के अंदर का वाक्यांश है (आँखों का तारा); लोकोक्ति पूर्ण कहावत है (ऊँट के मुँह में जीरा)।","medium"),
        ("In upama alankar, the four parts are:","उपमा अलंकार के चार अंग हैं:",
         "Upameya, upaman, sadharna dharma, vachak shabd","उपमेय, उपमान, साधारण धर्म, वाचक शब्द",
         [("Karta, karma, karan, karak","कर्ता, कर्म, करण, कारक"),
          ("Sangya, sarvnam, visheshan, kriya","संज्ञा, सर्वनाम, विशेषण, क्रिया"),
          ("Deergh, gun, vriddhi, yan","दीर्घ, गुण, वृद्धि, यण")],
         "In मुख चंद्रमा के समान है: upameya मुख, upaman चंद्रमा, sadharna dharma सुंदरता, vachak shabd समान.",
         "मुख चंद्रमा के समान है में: उपमेय मुख, उपमान चंद्रमा, साधारण धर्म सुंदरता, वाचक शब्द समान।","hard"),
        ("Garhwali and Kumaoni belong to which dialect group?","गढ़वाली और कुमाऊँनी किस बोली-वर्ग में आती हैं?",
         "Pahari group","पहाड़ी वर्ग",[("Western Hindi","पश्चिमी हिंदी"),("Bihari","बिहारी"),("Rajasthani","राजस्थानी")],
         "Garhwali and Kumaoni belong to the Pahari group and developed under Khas Prakrit influence of the hills.",
         "गढ़वाली और कुमाऊँनी पहाड़ी वर्ग में आती हैं और पहाड़ों के खस प्राकृत प्रभाव से विकसित हुईं।","medium"),
    ]
    for qe,qh,ae,ah,pool,ee,eh,d in concepts:
        add(H, ch, qe, qh, ae, ah, pool, ee, eh, d, "sentence-concept")

# ---------- selection + output ----------
def select(chapter_cands, n=100):
    by_form = collections.defaultdict(list)
    for c in chapter_cands: by_form[c["form"]].append(c)
    for v in by_form.values(): RNG.shuffle(v)
    forms = list(by_form.keys()); RNG.shuffle(forms)
    picked, idx = [], {f: 0 for f in forms}
    while len(picked) < n:
        progressed = False
        for f in forms:
            if idx[f] < len(by_form[f]) and len(picked) < n:
                picked.append(by_form[f][idx[f]]); idx[f] += 1; progressed = True
        if not progressed: break
    return picked

def main():
    gen_series(); gen_analogy(); gen_coding(); gen_direction(); gen_seating(); gen_di()
    gen_rajbhasha(); gen_varnamala(); gen_sandhi(); gen_upsarg(); gen_parts()
    gen_ling(); gen_vocab(); gen_sentence()
    out, report = [], {}
    chapters = [(H, c) for c in HINDI_CH] + [(S, c) for c in REAS_CH]
    for s, ch in chapters:
        cands = CANDS[(s, ch)]
        picked = select(cands, 100)
        positions = [0, 1, 2, 3] * 25; RNG.shuffle(positions)
        for c, pos in zip(picked, positions):
            opts = [(c["ans"], c["ans_hi"])] + c["ds"][:]
            RNG.shuffle(opts[1:]) if False else None
            ds = c["ds"][:]; RNG.shuffle(ds)
            final = ds[:]; final.insert(pos, (c["ans"], c["ans_hi"]))
            assert final[pos][0] == c["ans"]
            out.append({
                "q": c["q"], "o": [x[0] for x in final], "a": pos,
                "s": s, "ch": ch, "d": c["d"], "src": "notes-v2",
                "q_hi": c["q_hi"], "o_hi": [x[1] for x in final],
                "exp": c["exp"], "exp_hi": c["exp_hi"],
            })
        report[f"{s} | {ch}"] = {
            "candidates": len(cands), "picked": len(picked),
            "forms": dict(collections.Counter(c["form"] for c in picked)),
            "difficulty": dict(collections.Counter(c["d"] for c in picked)),
            "answer_positions": dict(collections.Counter(positions[:len(picked)])),
        }
    RNG.shuffle(out)
    path = os.path.join(BASE, "hindi-reasoning.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(json.dumps(report, ensure_ascii=False, indent=1))
    print("TOTAL", len(out), "->", path)

if __name__ == "__main__":
    main()
