#!/usr/bin/env python3
"""Lane C: Indian History (8 ch) + Geography (7 ch) bank expansion.
Programmatic from notes-data.json TBL rows (same-column distractors),
bold-fact cloze from B lines, timeline/barchart/hier, and flash facts
(only flash facts corroborated by chapter notes text).
Output: history-geography.json  (NEW questions, target 100/chapter)
Schema: {q,o[4],a,s,ch,d,src:'notes-table-v2',q_hi,o_hi,exp,exp_hi}
"""
import json, re, random, collections, hashlib, os

BASE = os.path.expanduser('~/workspace/ukssc-portal-web')
notes = json.load(open(f'{BASE}/notes-data.json'))
data = json.load(open(f'{BASE}/data.json'))
SUBJECTS = ['Indian History', 'Geography']
TARGET = 100

# ---------- Hindi helpers ----------
HEADER_HI = {
 'Period':'काल','Main Feature':'मुख्य विशेषता','Key Site':'प्रमुख स्थल','Site':'स्थल',
 'River / Region':'नदी / क्षेत्र','Famous For':'प्रसिद्धि','Text':'ग्रंथ','Subject':'विषय',
 'Remember':'याद रखें','Fact':'तथ्य','Details':'विवरण','Mahajanapada':'महाजनपद',
 'Capital':'राजधानी','Note':'टिप्पणी','Buddhist Council':'बौद्ध संगिति',
 'Place and King':'स्थान और राजा','Work':'कार्य','Mauryan King':'मौर्य राजा',
 'Gupta King':'गुप्त राजा','Title / Work':'उपाधि / कार्य','Invader / King':'आक्रमणकारी / राजा',
 'Year':'वर्ष','Dynasty':'वंश','Founder':'संस्थापक','Kingdom':'राज्य',
 'Capital / Monument':'राजधानी / स्मारक','Battle':'युद्ध','Result':'परिणाम',
 'Emperor':'सम्राट','Maratha Term / Person':'मराठा शब्द / व्यक्ति','Meaning':'अर्थ',
 'European Power':'यूरोपीय शक्ति','First Arrival / Centre':'पहला आगमन / केंद्र',
 'Act':'अधिनियम','Main Point':'मुख्य बिंदु','System':'प्रणाली','Area':'क्षेत्र',
 'Settlement With':'बंदोबस्त किसके साथ','Cause Type':'कारण का प्रकार','Example':'उदाहरण',
 'Centre':'केंद्र','Indian Leader':'भारतीय नेता','British Commander / End':'ब्रिटिश सेनापति / अंत',
 'Change After 1857':'1857 के बाद का परिवर्तन','Detail':'विवरण','Organisation':'संगठन',
 'Event':'घटना','Leader / Note':'नेता / टिप्पणी','Movement / Pact':'आंदोलन / समझौता',
 'State / Issue':'राज्य / मुद्दा','How Resolved':'कैसे सुलझा','War':'युद्ध',
 'Result / Note':'परिणाम / टिप्पणी','World Event':'विश्व घटना',
 'Key Figure / Result':'प्रमुख व्यक्ति / परिणाम','Feature':'विशेषता',
 'Neighbour':'पड़ोसी देश','Border length (km)':'सीमा लंबाई (किमी)','Special point':'विशेष बात',
 'Extreme':'चरम बिंदु','Place':'स्थान','State/UT':'राज्य/केंद्र शासित प्रदेश',
 'Range':'श्रेणी','Average height':'औसत ऊँचाई','Key peaks / places':'प्रमुख चोटियाँ / स्थान',
 'Plateau / Hill':'पठार / पहाड़ी','Location':'स्थिति','Highest peak / note':'सर्वोच्च चोटी / टिप्पणी',
 'River':'नदी','Origin':'उद्गम','Length / Note':'लंबाई / टिप्पणी',
 'Peninsular River':'प्रायद्वीपीय नदी','Flows into':'कहाँ गिरती है','Dam / Project':'बाँध / परियोजना',
 'State':'राज्य','Season':'ऋतु','Months':'महीने','Main feature':'मुख्य विशेषता',
 'Rainfall Zone':'वर्षा क्षेत्र','Amount':'मात्रा','Areas':'क्षेत्र','Soil':'मिट्टी',
 'Main areas':'मुख्य क्षेत्र','Best crops':'सर्वोत्तम फसलें','Crop':'फसल',
 'Season / Soil':'ऋतु / मिट्टी','Leading State(s)':'अग्रणी राज्य','Mineral':'खनिज',
 'Leading State / Place':'अग्रणी राज्य / स्थान','Use':'उपयोग','Industry':'उद्योग',
 'Major Centres':'प्रमुख केंद्र','Continent':'महाद्वीप','Largest country':'सबसे बड़ा देश',
 'Highest peak':'सर्वोच्च चोटी','Country':'देश','Currency':'मुद्रा','Name':'नाम',
 'Strait / Canal':'जलडमरूमध्य / नहर','Connects / Separates':'जोड़ता / अलग करता है',
 'Planet':'ग्रह','Special name / fact':'विशेष नाम / तथ्य','Revolution period':'परिक्रमा काल',
 'Line':'रेखा','Degree':'डिग्री','Phenomenon':'घटना','Alignment':'स्थिति','When':'कब',
}
# common-word translation for options (proper nouns stay as-is)
WORD_HI = [
 ('first excavated','सबसे पहले उत्खनित'),('great bath','महान स्नानागार'),('dancing girl','नर्तकी मूर्ति'),
 ('dockyard','गोदी'),('water reservoirs','जलाशय'),('signboard','नामपट्ट'),('ploughed field','जुता हुआ खेत'),
 ('fire altars','अग्नि वेदियाँ'),('bead-making','मनका निर्माण'),('no citadel','कोई दुर्ग नहीं'),
 ('horse bones reported','घोड़े की हड्डियाँ मिलीं'),('dog buried with human','मनुष्य के साथ कुत्ता दफ़न'),
 ('granary','अन्न भंडार'),('hunting','शिकार'),('stone tools','पत्थर के औज़ार'),('microliths','सूक्ष्म पाषाण उपकरण'),
 ('farming begins','खेती की शुरुआत'),('copper + stone','ताँबा + पत्थर'),('hymns to gods','देवताओं के स्तोत्र'),
 ('musical chants','संगीतात्मक मंत्र'),('origin of indian music','भारतीय संगीत का उद्गम'),
 ('sacrificial rituals','यज्ञ अनुष्ठान'),('prose + verse','गद्य + पद्य'),('charms, medicine','मंत्र-तंत्र, चिकित्सा'),
 ('latest veda','सबसे बाद का वेद'),('philosophy','दर्शन'),('oldest','सबसे पुराना'),('most powerful','सबसे शक्तिशाली'),
 ('republic','गणराज्य'),('north-west','उत्तर-पश्चिम'),('learning centre','विद्या केंद्र'),
 ('tripitaka compiled','त्रिपिटक संकलित'),('split begins','विभाजन शुरू'),('missions sent','धर्मप्रचारक भेजे गए'),
 ('founder','संस्थापक'),('last king','अंतिम राजा'),('golden age','स्वर्ण युग'),
 ('woman ruler','महिला शासक'),('market control','बाज़ार नियंत्रण'),('token currency','सांकेतिक मुद्रा'),
 ('capital','राजधानी'),('river','नदी'),('state','राज्य'),('district','ज़िला'),('king','राजा'),
 ('queen','रानी'),('temple','मंदिर'),('fort','किला'),('battle','युद्ध'),('war','युद्ध'),
 ('years','वर्ष'),('year','वर्ष'),('days','दिन'),('months','महीने'),('about','लगभग'),
 ('largest','सबसे बड़ा'),('smallest','सबसे छोटा'),('longest','सबसे लंबा'),('highest','सबसे ऊँचा'),
 ('hottest','सबसे गर्म'),('brightest','सबसे चमकीला'),('closest to sun','सूर्य के सबसे निकट'),
 ('bay of bengal','बंगाल की खाड़ी'),('arabian sea','अरब सागर'),('indian ocean','हिंद महासागर'),
 ('pacific ocean','प्रशांत महासागर'),('atlantic ocean','अटलांटिक महासागर'),('estuary','ज्वारनदमुख'),
 ('glacier','हिमनद'),('plateau','पठार'),('desert','मरुस्थल'),('coast','तट'),('island','द्वीप'),
 ('islands','द्वीप'),('soil','मिट्टी'),('cotton','कपास'),('rice','चावल'),('wheat','गेहूँ'),
 ('sugarcane','गन्ना'),('tea','चाय'),('coffee','कॉफ़ी'),('steel','इस्पात'),
 ('fuel','ईंधन'),('refineries','रिफ़ाइनरी'),('electrical goods','विद्युत सामान'),
 ('electrical insulation','विद्युत रोधन'),('aluminium','एल्युमिनियम'),('steel alloy','इस्पात मिश्रधातु'),
 ('new moon day','अमावस्या का दिन'),('full moon day','पूर्णिमा का दिन'),
 ('new and full moon','अमावस्या और पूर्णिमा'),('quarter moons','अर्धचंद्र चरण'),
 ('latitude','अक्षांश'),('longitude','देशांतर'),('hemispheres','गोलार्ध'),
 ('passes through india','भारत से गुजरती है'),('southern tropic','दक्षिणी उष्णकटिबंध'),
 ('midnight sun region','मध्यरात्रि सूर्य क्षेत्र'),('date changes here','यहाँ तिथि बदलती है'),
 ('divides earth into n/s hemispheres','पृथ्वी को उत्तरी/दक्षिणी गोलार्ध में बाँटती है'),
 ('january','जनवरी'),('february','फ़रवरी'),
 ('june','जून'),('july','जुलाई'),('august','अगस्त'),('september','सितंबर'),('october','अक्टूबर'),
 ('november','नवंबर'),('december','दिसंबर'),
 ('western disturbances','पश्चिमी विक्षोभ'),('cool north','ठंडा उत्तर'),('annual rain','वार्षिक वर्षा'),
 ('cyclones','चक्रवात'),('over','से अधिक'),('below','से कम'),
 ('music and songs','संगीत और गीत'),('undeciphered','अपठित'),('pictographic','चित्रलिपि'),
 ('right to left','दाएँ से बाएँ'),('woman sultan','महिला सुल्तान'),('only woman','एकमात्र महिला'),
 ('revenue','राजस्व'),('tax','कर'),('one-fourth','एक-चौथाई'),('one-tenth','दसवाँ भाग'),
 ('council of 8 ministers','8 मंत्रियों की परिषद'),('northern expansion','उत्तरी विस्तार'),
 ('temples and ghats','मंदिर और घाट'),('trade monopoly','व्यापार एकाधिकार'),
 ('open competition for civil services','सिविल सेवा के लिए खुली प्रतियोगिता'),
 ('board of control in london','लंदन में नियंत्रण बोर्ड'),
 ('supreme court','सर्वोच्च न्यायालय'),('fixed forever','हमेशा के लिए निश्चित'),
 ('individual ryot','व्यक्तिगत रैयत'),('village / mahal community','गाँव / महाल समुदाय'),
 ('first to arrive, last to leave','सबसे पहले आए, सबसे अंत में गए'),
 ('defeated','पराजित'),('annexed','विलय किया गया'),('abolished','समाप्त किया गया'),
 ('founded','स्थापित'),('movement','आंदोलन'),('agreement','समझौता'),('treaty','संधि'),
 ('independence','स्वतंत्रता'),('partition','विभाजन'),('president','राष्ट्रपति'),
 ('prime minister','प्रधानमंत्री'),('constitution','संविधान'),('adopted','अंगीकृत'),
 ('enforced','लागू'),('ceasefire','युद्धविराम'),('intervention','हस्तक्षेप'),
 ('plebiscite','जनमत संग्रह'),('became','बना'),('signed','हस्ताक्षर किए'),
 ('trigger','कारण'),('crash','मंदी/गिरावट'),('precursor to un','संयुक्त राष्ट्र का पूर्ववर्ती'),
 ('geneva','जेनेवा'),('wall street','वॉल स्ट्रीट'),
 ('longest border','सबसे लंबी सीमा'),('shortest border','सबसे छोटी सीमा'),
 ('open border','खुली सीमा'),('touch it','उसे छूते हैं'),('states touch it','राज्य उसे छूते हैं'),
 ('southern tip','दक्षिणी सिरा'),('difference','अंतर'),('with islands','द्वीपों सहित'),
 ('has longest coast','सबसे लंबा तट है'),('through','से होकर'),
 ('youngest range','सबसे युवा श्रेणी'),('discontinuous, lower','खंडित, नीची'),
 ('black soil, cotton region','काली मिट्टी, कपास क्षेत्र'),('coal, iron, mica rich','कोयला, लोहा, अभ्रक से समृद्ध'),
 ('rainfall below','वर्षा इससे कम'),('backwaters, lagoons','पश्चजल, लैगून'),
 ('cyclone-prone','चक्रवात-प्रवण'),('volcano','ज्वालामुखी'),('coral islands','प्रवाल द्वीप'),
 ('sorrow of bihar','बिहार का शोक'),('sorrow of bengal','बंगाल का शोक'),
 ('longest in india','भारत में सबसे लंबी'),('joins ganga at','गंगा से मिलती है'),
 ('total','कुल'),('origin','उद्गम'),('tributary','सहायक नदी'),
 ('heavy rain','भारी वर्षा'),('alluvial','जलोढ़'),('black soil','काली मिट्टी'),
 ('deltaic','डेल्टाई'),('plantation','बागान'),('hill slopes','पहाड़ी ढलान'),
 ('long duration','लंबी अवधि'),('mineral belt','खनिज पट्टी'),
 ('busiest trade route','सबसे व्यस्त व्यापार मार्ग'),('oil route','तेल मार्ग'),
 ('opened','खुली'),('between','के बीच'),('no country','कोई देश नहीं'),
 ('fully in europe','पूरी तरह यूरोप में'),('also europe','यूरोप में भी'),('in asia','एशिया में'),
 ('red planet','लाल ग्रह'),('blue planet','नीला ग्रह'),('life','जीवन'),
 ('rings, lowest density','वलय, सबसे कम घनत्व'),('tilted on its side','अपनी ओर झुका हुआ'),
 ('farthest, windiest','सबसे दूर, सबसे तेज़ हवाएँ'),('great red spot','महान लाल धब्बा'),
 ('retrograde','वक्री गति'),('smallest, closest','सबसे छोटा, सबसे निकट'),
 ('hottest, brightest','सबसे गर्म, सबसे चमकीला'),
 ('in line','एक सीध में'),('at right angle','समकोण पर'),
 ('tilted to sun','सूर्य की ओर झुका'),('tilted away','सूर्य से दूर झुका'),
 ('north pole','उत्तरी ध्रुव'),
 ('country','देश'),('ocean','महासागर'),('hot','गर्म'),('cold','ठंडा'),('peak','चोटी'),
 ('coastline','तटरेखा'),('populous','जनसंख्या वाला'),('least','सबसे कम'),('most','सबसे अधिक'),
 ('northernmost','सबसे उत्तरी'),('southernmost','सबसे दक्षिणी'),('easternmost','सबसे पूर्वी'),
 ('westernmost','सबसे पश्चिमी'),('overall','समग्र'),('mainland','मुख्य भूमि'),
 ('winter','सर्दी'),('summer','गर्मी'),('monsoon','मानसून'),('retreating','लौटता हुआ'),
 ('very heavy','अति भारी'),('heavy','भारी'),('moderate','मध्यम'),('low','कम'),
 ('mountain','पर्वतीय'),('arid','शुष्क'),('laterite','लैटेराइट'),('red & yellow','लाल और पीली'),
 ('black','काली'),('cashew','काजू'),('apple','सेब'),('potato','आलू'),('soybean','सोयाबीन'),
 ('jowar','ज्वार'),('groundnut','मूंगफली'),('millets','मोटे अनाज'),('pulses','दालें'),
 ('bajra','बाजरा'),('with irrigation','सिंचाई के साथ'),('best for','के लिए सर्वोत्तम'),
 ('leached','निक्षालित'),('usually','आमतौर पर'),('weak monsoon','कमज़ोर मानसून'),
 ('pre-monsoon','पूर्व-मानसून'),('storms','तूफ़ान'),('rain','वर्षा'),('per year','प्रति वर्ष'),
 ('hill slopes','पहाड़ी ढलान'),('stops erosion','कटाव रोकती है'),('erosion','कटाव'),
 ('book','पुस्तक'),('died','मृत्यु'),('founded','स्थापित'),('subject','विषय'),
 ('first mentioned','पहली बार उल्लेख'),('four varnas','चार वर्ण'),('script','लिपि'),
 ('states','राज्य'),('indian','भारतीय'),('north-eastern','उत्तर-पूर्वी'),
 
 ('president','राष्ट्रपति'),('leader','नेता'),('slogan','नारा'),('hanged','फाँसी'),
 ('formed','गठित'),('plan','योजना'),('trigger','कारण'),('liberation','मुक्ति'),
 ('period','काल'),('emergency','आपातकाल'),('agreement','समझौता'),
 ('permanent members','स्थायी सदस्य'),('security council','सुरक्षा परिषद'),
 ('longest river','सबसे लंबी नदी'),('largest continent','सबसे बड़ा महाद्वीप'),
 ('smallest continent','सबसे छोटा महाद्वीप'),('largest ocean','सबसे बड़ा महासागर'),
 ('smallest ocean','सबसे छोटा महासागर'),('largest country','सबसे बड़ा देश'),
 ('smallest country','सबसे छोटा देश'),('deepest point','सबसे गहरा बिंदु'),
 ('connects','जोड़ती है'),('capital/currency','राजधानी/मुद्रा'),
 ('largest planet','सबसे बड़ा ग्रह'),('smallest planet','सबसे छोटा ग्रह'),
 ('hottest planet','सबसे गर्म ग्रह'),('dwarf planet','बौना ग्रह'),('since','से'),
 ('sunlight to earth','सूर्य का प्रकाश पृथ्वी तक'),('rotation period','घूर्णन काल'),
 ('revolution period','परिक्रमा काल'),('axial tilt','अक्षीय झुकाव'),
 ('equinox dates','विषुव तिथियाँ'),('day','दिन'),('night','रात'),
 ('climate type','जलवायु प्रकार'),('tropical','उष्णकटिबंधीय'),('onset','आगमन'),
 ('wettest place','सबसे आर्द्र स्थान'),('winter rain in nw','उत्तर-पश्चिम में सर्दियों की वर्षा'),
 ('effect','प्रभाव'),('average rainfall','औसत वर्षा'),('most widespread soil','सबसे व्यापक मिट्टी'),
 ('other name','दूसरा नाम'),('terrace farming','सीढ़ीदार खेती'),
 ('kharif examples','खरीफ़ उदाहरण'),('rabi examples','रबी उदाहरण'),
 ('father of green revolution','हरित क्रांति के जनक'),('golden fibre','सुनहरा रेशा'),
 ('leader','अग्रणी'),('largest milk producer','सबसे बड़ा दुग्ध उत्पादक'),
 ('iron ore leader','लौह अयस्क अग्रणी'),('coal fields','कोयला क्षेत्र'),
 ('oldest refinery','सबसे पुरानी रिफ़ाइनरी'),('largest oilfield','सबसे बड़ा तेल क्षेत्र'),
 ('first large steel plant','पहला बड़ा इस्पात संयंत्र'),
 ('longest peninsular river','सबसे लंबी प्रायद्वीपीय नदी'),
 ('formed at','पर बनती है'),('joins','मिलती है'),('sorrow','शोक'),
 ('in tibet','तिब्बत में'),('in bangladesh','बांग्लादेश में'),('tributaries','सहायक नदियाँ'),
 ('west-flowing major rivers','पश्चिम की ओर बहने वाली प्रमुख नदियाँ'),
 ('world\'s largest delta','विश्व का सबसे बड़ा डेल्टा'),('tallest dam','सबसे ऊँचा बाँध'),
 ('dam river','बाँध की नदी'),('first multipurpose project','पहली बहुउद्देशीय परियोजना'),
 ('origin','उद्गम'),('formation','निर्माण'),('length','लंबाई'),('three ranges','तीन श्रेणियाँ'),
 ('oldest landmass','सबसे पुराना भूभाग'),('highest south india peak','दक्षिण भारत की सर्वोच्च चोटी'),
 ('highest peak','सर्वोच्च चोटी'),('active volcano','सक्रिय ज्वालामुखी'),
 ('largest river island','सबसे बड़ा नदी द्वीप'),('mineral-rich plateau','खनिज-समृद्ध पठार'),
 ('largest / smallest state','सबसे बड़ा / सबसे छोटा राज्य'),
 ('most / least populous state','सबसे अधिक / सबसे कम जनसंख्या वाला राज्य'),
 ('newest state','नवीनतम राज्य'),('largest / smallest ut','सबसे बड़ा / सबसे छोटा केंद्र शासित प्रदेश'),
 ('longest coastline state','सबसे लंबी तटरेखा वाला राज्य'),('southernmost point','सबसे दक्षिणी बिंदु'),
 ('highest peak in india','भारत की सर्वोच्च चोटी'),('line','रेखा'),
 ('tropic of cancer','कर्क रेखा'),('standard meridian','मानक मध्याह्न रेखा'),
 ('longest border','सबसे लंबी सीमा'),('shortest border','सबसे छोटी सीमा'),
 ('by area','क्षेत्रफल से'),('by population','जनसंख्या से'),
 ('new alluvium','नया जलोढ़'),('old alluvium','पुराना जलोढ़'),('range','श्रेणी'),
 ('highest range','सबसे ऊँची श्रेणी'),('in bangladesh','बांग्लादेश में'),
]
WORD_HI.sort(key=lambda x: -len(x[0]))
def hi_opt(s):
    out = s
    for en, hi in WORD_HI:
        out = re.sub(r'(?i)(?<![A-Za-z])' + re.escape(en) + r'(?![A-Za-z])', hi, out)
    return out

def norm(s): return re.sub(r'[^a-z0-9]+', ' ', str(s).lower()).strip()
def clean(s): return re.sub(r'\s+', ' ', str(s).replace('**', '')).strip(' ;')

FLASH_MAP = {
 'Ancient India I — Indus Valley and Vedic Age': ['Indus Valley','Vedic Age'],
 'Ancient India II — Mahajanapadas to Gupta and Sangam South': ['Mahajanapadas','Maurya-Gupta'],
 'Medieval India — Delhi Sultanate, Vijayanagara, Bhakti-Sufi': ['Delhi Sultanate','Khalji-Tughlaq','Vijayanagara','Bhakti-Sufi'],
 'Mughals and Marathas': ['Early Mughals','Akbar Reforms','Later Mughals','Marathas'],
 'British Conquest and Administration (1757–1857)': ['Company Conquest','Administration','Economic Drain','Wars-Annexation'],
 'Revolt of 1857 and Socio-Religious Reform': ['Revolt of 1857','Social Reform','Reform Movements'],
 'Freedom Movement 1885–1947': ['Early Nationalism','1905-1919 Phase','Gandhi Movements','Revolutionaries','Towards Freedom'],
 'Post-Independence India and World History': ['Constitution Era','Integration','Wars-Events','Modern India','World Wars','Revolutions','Cold War Era','World Firsts'],
 'India — Location, Neighbours, States and Extremes': ['Location','Extent','Neighbours','Extreme Points'],
 'Physical Features of India': ['Himalayas','Northern Plains','Peninsular Plateau','Coasts & Islands'],
 'Rivers of India and Major Dams': ['Ganga System','Other North Rivers','South Rivers','Major Dams'],
 'Climate, Monsoon and Soils of India': ['Monsoon','Seasons','Soil Types','Crops by Soil'],
 'Agriculture, Minerals and Industries of India': ['Food Crops','Cash Crops','Minerals','Energy'],
 'World Geography — Continents, Oceans and Countries': ['Continents','Oceans','Superlatives','Countries'],
 'Solar System and Earth Basics': ['Solar System','Earth Motions','Latitude-Longitude'],
}

# forward-question templates by target header: (en, hi) with {x}=key
FWD = {
 'Capital': ("What is the capital of {x}?", "{x} की राजधानी क्या है?"),
 'Founder': ("Who was the founder of {x}?", "{x} के संस्थापक कौन थे?"),
 'Period': ("What was the period of {x}?", "{x} का काल क्या था?"),
 'Meaning': ("What does '{x}' mean?", "'{x}' का अर्थ क्या है?"),
 'Main Feature': ("What is the main feature of {x}?", "{x} की मुख्य विशेषता क्या है?"),
 'Main feature': ("What is the main feature of {x}?", "{x} की मुख्य विशेषता क्या है?"),
 'Key Site': ("Which is the key site of {x}?", "{x} का प्रमुख स्थल कौन-सा है?"),
 'River / Region': ("On which river, or in which region, is {x} located?", "{x} किस नदी पर या किस क्षेत्र में स्थित है?"),
 'Famous For': ("{x} is famous for what?", "{x} किसके लिए प्रसिद्ध है?"),
 'Subject': ("What is the subject of {x}?", "{x} का विषय क्या है?"),
 'Place and King': ("Where was {x} held, and under which king?", "{x} कहाँ हुई थी और किस राजा के समय में?"),
 'Work': ("What was the main work of {x}?", "{x} का मुख्य कार्य क्या था?"),
 'Capital / Monument': ("What is the capital or famous monument of {x}?", "{x} की राजधानी या प्रसिद्ध स्मारक क्या है?"),
 'Result': ("What was the result of {x}?", "{x} का परिणाम क्या था?"),
 'First Arrival / Centre': ("Where did the {x} first arrive or set up their centre in India?", "भारत में {x} सबसे पहले कहाँ आए या उन्होंने अपना केंद्र कहाँ बनाया?"),
 'Main Point': ("What was the main point of the {x}?", "{x} का मुख्य बिंदु क्या था?"),
 'Area': ("In which area was the {x} system applied?", "{x} प्रणाली किस क्षेत्र में लागू थी?"),
 'Settlement With': ("In the {x} system, settlement was made with whom?", "{x} प्रणाली में बंदोबस्त किसके साथ किया जाता था?"),
 'Example': ("Which example belongs to the '{x}' cause?", "'{x}' कारण का उदाहरण कौन-सा है?"),
 'Indian Leader': ("Who led the revolt at {x} in 1857?", "1857 में {x} में विद्रोह का नेतृत्व किसने किया?"),
 'British Commander / End': ("How did the 1857 revolt at {x} end, or who commanded the British there?", "{x} में 1857 का विद्रोह कैसे समाप्त हुआ, या वहाँ ब्रिटिश सेनापति कौन था?"),
 'Detail': ("Which detail is correct for '{x}'?", "'{x}' के लिए कौन-सा विवरण सही है?"),
 'How Resolved': ("How was the {x} issue resolved?", "{x} का मुद्दा कैसे सुलझा?"),
 'Border length (km)': ("What is the length of India's border with {x}?", "भारत की {x} के साथ सीमा की लंबाई कितनी है?"),
 'Place': ("Which place is India's {x} point?", "भारत का {x} बिंदु कौन-सा स्थान है?"),
 'State/UT': ("In which State or UT is {x} located?", "{x} किस राज्य या केंद्र शासित प्रदेश में है?"),
 'Average height': ("What is the average height of {x}?", "{x} की औसत ऊँचाई कितनी है?"),
 'Key peaks / places': ("Which peaks or places belong to {x}?", "{x} में कौन-सी चोटियाँ या स्थान हैं?"),
 'Location': ("Where is {x} located?", "{x} कहाँ स्थित है?"),
 'Highest peak / note': ("What is the highest peak or special note of {x}?", "{x} की सर्वोच्च चोटी या विशेष बात क्या है?"),
 'Origin': ("Where does the {x} originate?", "{x} का उद्गम कहाँ से होता है?"),
 'Flows into': ("Into which sea does the {x} flow?", "{x} किस सागर में गिरती है?"),
 'River': ("On which river is the {x} dam built?", "{x} बाँध किस नदी पर बना है?"),
 'State': ("In which State is {x} located?", "{x} किस राज्य में स्थित है?"),
 'Months': ("Which months form the {x} season in India?", "भारत में {x} ऋतु किन महीनों में होती है?"),
 'Amount': ("How much rainfall falls in the '{x}' rainfall zone?", "'{x}' वर्षा क्षेत्र में कितनी वर्षा होती है?"),
 'Areas': ("Which areas fall in the '{x}' rainfall zone?", "'{x}' वर्षा क्षेत्र में कौन-से क्षेत्र आते हैं?"),
 'Main areas': ("Where is {x} soil mainly found?", "{x} मिट्टी मुख्य रूप से कहाँ पाई जाती है?"),
 'Best crops': ("Which crops grow best in {x} soil?", "{x} मिट्टी में कौन-सी फसलें सबसे अच्छी होती हैं?"),
 'Season / Soil': ("In which season and soil does {x} grow?", "{x} किस ऋतु और मिट्टी में उगती है?"),
 'Leading State(s)': ("Which State or States lead in {x} production?", "{x} उत्पादन में कौन-सा राज्य या राज्य आगे हैं?"),
 'Leading State / Place': ("Which State or place leads in {x}?", "{x} में कौन-सा राज्य या स्थान आगे है?"),
 'Use': ("What is {x} mainly used for?", "{x} का मुख्य उपयोग क्या है?"),
 'Major Centres': ("Which are the major centres of the {x} industry?", "{x} उद्योग के प्रमुख केंद्र कौन-से हैं?"),
 'Largest country': ("Which is the largest country of {x}?", "{x} का सबसे बड़ा देश कौन-सा है?"),
 'Highest peak': ("Which is the highest peak of {x}?", "{x} की सर्वोच्च चोटी कौन-सी है?"),
 'Currency': ("What is the currency of {x}?", "{x} की मुद्रा क्या है?"),
 'Name': ("Which name fits the description '{x}'?", "'{x}' विवरण के लिए कौन-सा नाम सही है?"),
 'Connects / Separates': ("What does the {x} connect or separate?", "{x} क्या जोड़ता है या अलग करता है?"),
 'Revolution period': ("What is the revolution period of {x}?", "{x} का परिक्रमा काल कितना है?"),
 'Degree': ("At what degree is the {x} located?", "{x} कितनी डिग्री पर स्थित है?"),
 'Alignment': ("What is the alignment during a {x}?", "{x} के समय सूर्य, चंद्रमा और पृथ्वी की स्थिति क्या होती है?"),
 'When': ("When does a {x} occur?", "{x} कब होता है?"),
}
YEAR_FWD = {  # by key header
 'Battle': ("In which year was {x} fought?", "{x} किस वर्ष में लड़ा गया था?"),
 'Invader / King': ("Which years belong to {x}?", "{x} से कौन-से वर्ष जुड़े हैं?"),
 'Act': ("In which year was the {x} passed?", "{x} किस वर्ष में पारित हुआ था?"),
 'Organisation': ("In which year was {x} founded?", "{x} की स्थापना किस वर्ष में हुई थी?"),
 'Event': ("In which year did {x} take place?", "{x} किस वर्ष में हुआ?"),
 'Movement / Pact': ("In which year did {x} take place?", "{x} किस वर्ष में हुआ?"),
 'State / Issue': ("In which year was {x} settled?", "{x} का मामला किस वर्ष में सुलझा?"),
 'War': ("In which year or years was the {x} fought?", "{x} किस वर्ष या वर्षों में लड़ा गया था?"),
 'World Event': ("In which year or years did {x} take place?", "{x} किस वर्ष या वर्षों में हुआ?"),
}
VAGUE = {'Note','Remember','Title / Work','Leader / Note','Result / Note',
         'Key Figure / Result','Special point','Length / Note','Special name / fact','Details'}

def parse_tables(lines):
    tables, cur = [], []
    for l in lines:
        if l.startswith('TBL:'):
            cur.append([c.strip() for c in l[4:].split(';')])
        else:
            if cur: tables.append(cur); cur = []
    if cur: tables.append(cur)
    out = []
    for t in tables:
        header, rows = t[0], []
        for r in t[1:]:
            if len(r) > len(header): r = r[:len(header)-1] + ['; '.join(r[len(header)-1:])]
            if len(r) == len(header) and all(r): rows.append(r)
        if len(rows) >= 3: out.append((header, rows))
    return out

def type_key(s):
    if re.match(r'^[\d]', s) or (re.search(r'\d', s) and len(re.sub(r'\D','',s)) >= len(re.sub(r'[^A-Za-z]','',s))): return 'num'
    if re.match(r'^[A-Z]', s): return 'name'
    return 'term'

def pick_distractors(pool, answer, rng, n=3):
    """same-column pool; prefer same type, similar length; reject containment ambiguity"""
    cands = []
    seen = set()
    for c in pool:
        if c == answer or norm(c) == norm(answer) or norm(c) in seen: continue
        if norm(answer) in norm(c) or norm(c) in norm(answer): continue
        seen.add(norm(c)); cands.append(c)
    if len(cands) < n: return None
    # hard type gates when pool allows: digit-ness, % sign
    preds = [lambda x: ('%' in x) == ('%' in answer)]
    if type_key(answer) == 'num':
        preds.insert(0, lambda x: type_key(x) == 'num')
    for pred in preds:
        gated = [c for c in cands if pred(c)]
        if len(gated) >= n: cands = gated
    at = type_key(answer)
    def score(c):
        s = 0
        if type_key(c) == at: s -= 2
        s += abs(len(c) - len(answer)) / 40.0
        da = len(re.sub(r'\D','',answer)); dc = len(re.sub(r'\D','',c))
        if da and dc: s += abs(da-dc) * 0.8
        return s + rng.random() * 0.9
    cands.sort(key=score)
    # take from best ~7 with some variety so repeated rows differ
    top = cands[:max(n, min(7, len(cands)))]
    rng.shuffle(top)
    return top[:n]

existing_q = set()
existing_pairs = []  # (chapter, q_norm, correct_norm)
for q in data['questions']:
    existing_q.add(norm(q['q']))
    if q.get('o') and isinstance(q.get('a'), int) and q['a'] < len(q['o']):
        existing_pairs.append((q.get('ch'), norm(q['q']), norm(q['o'][q['a']])))

def blocked_existing(ch, key, answer):
    kn, an = norm(key), norm(answer)
    if len(kn) < 4: return False
    for ech, eq, ea in existing_pairs:
        if ech == ch and kn in eq and ea == an:
            return True
    return False

candidates = []  # dict with internal fields _type,_sem,_src_line
def add(subj, ch, q, q_hi, answer, distractors, exp_ctx, typ, sem, diff):
    if not distractors or len(distractors) != 3: return
    if norm(q) in existing_q: return
    opts = [answer] + distractors
    if len({norm(o) for o in opts}) != 4: return
    candidates.append(dict(s=subj, ch=ch, q=q, q_hi=q_hi, answer=answer,
        distractors=distractors, exp_ctx=exp_ctx, _type=typ, _sem=sem, d=diff))

for subj in SUBJECTS:
    for ch, lines in notes[subj].items():
        rng = random.Random(hashlib.md5((subj+ch).encode()).hexdigest())
        notes_text = ' '.join(clean(l) for l in lines)
        tables = parse_tables(lines)
        for ti, (header, rows) in enumerate(tables):
            is_fact = header == ['Fact', 'Details']
            for ri, row in enumerate(rows):
                ctx = '; '.join(f'{header[i]}: {row[i]}' for i in range(len(header)))
                for ci in range(1, len(header)):
                    ans, pool = row[ci], [r[ci] for r in rows]
                    # forward
                    if header[ci] == 'Year' and header[0] in YEAR_FWD:
                        en, hi = YEAR_FWD[header[0]]
                        q, q_hi = en.format(x=row[0]), hi.format(x=hi_opt(row[0]))
                    elif header[ci] in VAGUE or is_fact:
                        q = f"Which of these is true about {row[0]}?"
                        q_hi = f"{hi_opt(row[0])} के बारे में कौन-सा कथन सही है?"
                    elif header[ci] in FWD:
                        en, hi = FWD[header[ci]]
                        # State/UT forward needs place name, key col is Extreme -> use Place col
                        x = row[1] if header[ci] == 'State/UT' and len(row) > 1 else row[0]
                        q, q_hi = en.format(x=x), hi.format(x=hi_opt(x))
                    else:
                        continue
                    if [r[0] for r in rows].count(row[0]) > 1:
                        pass  # ambiguous key, pair-match still covers it
                    elif not blocked_existing(ch, row[0], ans):
                        add(subj, ch, q, q_hi, ans, pick_distractors(pool, ans, rng),
                            ctx, 'fact_fwd' if is_fact else 'tbl_fwd',
                            ('fwd', ti, ri, ci), 'easy' if ci == 1 else 'medium')
                    # reverse (clue must be unique in column)
                    if pool.count(ans) == 1 and len(ans) >= 3:
                        kh, th = header[0], header[ci]
                        if is_fact:
                            q = f"Which topic matches the detail '{ans}'?"
                            q_hi = f"'{hi_opt(ans)}' — यह विवरण किस विषय से मेल खाता है?"
                        elif th in ('Note','Remember','Famous For','Special name / fact'):
                            q = f"'{ans}' — which {kh} does this describe?"
                            q_hi = f"'{hi_opt(ans)}' — यह विवरण किस {HEADER_HI.get(kh,kh)} का है?"
                        else:
                            q = f"'{ans}' is the {th} of which {kh}?"
                            q_hi = f"'{hi_opt(ans)}' किस {HEADER_HI.get(kh,kh)} से जुड़ा है?"
                        # reverse answer is key col; if key duplicated (Charter Act) skip
                        if [r[0] for r in rows].count(row[0]) == 1:
                            add(subj, ch, q, q_hi, row[0],
                                pick_distractors([r[0] for r in rows], row[0], rng),
                                ctx, 'fact_rev' if is_fact else 'tbl_rev',
                                ('rev', ti, ri, ci), 'medium')
                    # pair-match (two variants per row/col with different swaps)
                    for variant in range(2):
                        others = [r for r in rows if r is not row and r[ci] != ans and r[0] != row[0]]
                        if len(others) < 3: continue
                        rng.shuffle(others)
                        swaps = others[:3]
                        # ensure swapped pair is not itself a true pair in table
                        true_pairs = {(r[0], r[ci]) for r in rows}
                        if any((s[0], ans) in true_pairs or (row[0], s[ci]) in true_pairs for s in swaps):
                            continue
                        correct_pair = f"{row[0]} — {ans}"
                        wrong = [f"{s[0]} — {s[ci]}" if variant == 0 else f"{row[0]} — {s[ci]}" for s in swaps]
                        # variant1: same key, wrong values -> tests value; variant0: other true-looking pairs but shuffled below
                        if variant == 0:
                            # make them false by rotating values
                            vals = [s[ci] for s in swaps]
                            wrong = [f"{swaps[i][0]} — {vals[(i+1) % 3]}" for i in range(3)]
                            if any((swaps[i][0], vals[(i+1) % 3]) in true_pairs for i in range(3)): continue
                        kh, th = header[0], header[ci]
                        q = f"Which {kh} — {th} pair is correctly matched?"
                        q_hi = f"कौन-सा {HEADER_HI.get(kh,kh)} — {HEADER_HI.get(th,th)} युग्म सही सुमेलित है?"
                        add(subj, ch, q, q_hi, correct_pair, wrong, ctx, 'pair',
                            ('pair', ti, ri, ci, variant, tuple(sorted(norm(w) for w in wrong))),
                            'hard' if variant == 0 else 'medium')
        # ---- bold-fact cloze from B lines ----
        bolds_all = []
        for l in lines:
            if l.startswith('B:'):
                bolds_all += [clean(b) for b in re.findall(r'\*\*(.+?)\*\*', l)]
        for li, l in enumerate(lines):
            if not l.startswith('B:'): continue
            body = l[2:].strip()
            clauses = re.split(r'(?<=[.;])\s+', body)
            made = 0
            for clause in clauses:
                if made >= 2: break
                for b in re.findall(r'\*\*(.+?)\*\*', clause):
                    ans = clean(b)
                    if made >= 2: break
                    if not (3 <= len(ans) <= 55) or ans.count(',') > 2: continue
                    plain = clean(clause).rstrip('.')
                    if not (40 <= len(plain) <= 190): continue
                    if not (plain[0].isupper() or plain[0].isdigit()): continue
                    if len(plain.split()) < 6: continue
                    if plain.lower().count(ans.lower()) != 1: continue
                    # skip answers that are generic lowercase phrases
                    if type_key(ans) == 'term' and len(ans.split()) > 4: continue
                    blanked = re.sub(re.escape(ans), '____', plain, count=1, flags=re.I)
                    if re.match(r'^____\s*(→|,|:)', blanked): continue
                    if '→' in ans: continue
                    pool = [x for x in bolds_all if x != ans]
                    dis = pick_distractors(pool, ans, rng)
                    if not dis: continue
                    add(subj, ch, f"Fill in the blank: {blanked}.",
                        f"रिक्त स्थान भरिए: {blanked}.", ans, dis, plain + '.',
                        'cloze', ('cloze', li, norm(ans)), 'medium')
                    made += 1
        # ---- timeline ----
        for l in lines:
            if l.startswith('TIMELINE:'):
                items = [clean(x) for x in l.split('|', 1)[1].split(';')]
                pairs = []
                for it in items:
                    m = re.match(r'^(.+?)\s*-\s*(.+)$', it)
                    if m: pairs.append((m.group(1).strip(), m.group(2).strip()))
                for yr, ev in pairs:
                    add(subj, ch, f"In which year did this happen: {ev}?",
                        f"यह घटना किस वर्ष में हुई: {ev}?", yr,
                        pick_distractors([p[0] for p in pairs], yr, rng),
                        f"{yr} - {ev}.", 'timeline', ('tl-yr', norm(ev)), 'easy')
                    add(subj, ch, f"What happened in {yr}?",
                        f"{yr} में क्या हुआ था?", ev,
                        pick_distractors([p[1] for p in pairs], ev, rng),
                        f"{yr} - {ev}.", 'timeline', ('tl-ev', yr), 'easy')
            if l.startswith('BARCHART:'):
                title, rest = l[len('BARCHART:'):].split('|', 1)
                pairs = []
                for it in rest.split(';'):
                    if ':' in it:
                        k, v = it.rsplit(':', 1); pairs.append((clean(k), clean(v)))
                for k, v in pairs:
                    add(subj, ch, f"What is the value for {k} in '{clean(title)}'?",
                        f"'{clean(title)}' में {k} का मान क्या है?", v,
                        pick_distractors([p[1] for p in pairs], v, rng),
                        f"{clean(title)}: {k} = {v}.", 'barchart', ('bc', norm(k)), 'medium')
                if len(pairs) >= 4:
                    try:
                        top = max(pairs, key=lambda p: float(p[1].replace(',', '')))
                        add(subj, ch, f"Which is the highest in '{clean(title)}'?",
                            f"'{clean(title)}' में सबसे अधिक किसका है?", top[0],
                            pick_distractors([p[0] for p in pairs], top[0], rng),
                            f"{clean(title)}: highest is {top[0]} ({top[1]}).",
                            'barchart', ('bc-top', clean(title)), 'easy')
                    except ValueError:
                        pass
            if l.startswith('HIER:'):
                title, rest = l[len('HIER:'):].split('|', 1)
                items = [clean(x) for x in rest.split(';')]
                simple = [x for x in items if ':' not in x and len(x) <= 45]
                if len(simple) >= 4 and len(simple) == len(items):
                    for i in range(len(simple) - 1):
                        add(subj, ch,
                            f"In '{clean(title)}', what comes after {simple[i]}?",
                            f"'{clean(title)}' में {simple[i]} के बाद क्या आता है?",
                            simple[i+1], pick_distractors(simple, simple[i+1], rng),
                            f"{clean(title)}: {' → '.join(simple)}.",
                            'hier', ('hier', norm(simple[i])), 'medium')
            if l.startswith('RIVER:'):
                # RIVER: Ganga | Alaknanda @ Devprayag ; Yamuna @ Prayagraj ...
                river, rest = l[len('RIVER:'):].split('|', 1)
                pairs = []
                for it in rest.split(';'):
                    if '@' in it:
                        a, b = it.split('@', 1); pairs.append((clean(a), clean(b)))
                for trib, place in pairs:
                    add(subj, ch, f"Where does the {trib} join the {clean(river)}?",
                        f"{trib} नदी {clean(river)} से कहाँ मिलती है?", place,
                        pick_distractors([p[1] for p in pairs], place, rng),
                        f"{trib} joins the {clean(river)} at {place}.",
                        'river', ('river', norm(trib)), 'medium')
        # ---- flash (corroborated by notes text) ----
        flash = [f for f in data['flash'] if f['s'] == subj and f['t'] in FLASH_MAP.get(ch, [])]
        notes_norm = norm(notes_text)
        for f in flash:
            fact = f['f'].strip()
            # corroboration: at least half of content tokens appear in notes
            toks = [t for t in norm(fact).split() if len(t) > 2]
            if not toks or sum(t in notes_norm for t in toks) / len(toks) < 0.5:
                continue
            same_topic = [x['f'].strip() for x in flash if x['t'] == f['t'] and x['f'] != f['f']]
            chapter_flash = [x['f'].strip() for x in flash if x['f'] != f['f']]
            if ':' in fact:
                key, val = [clean(x) for x in fact.split(':', 1)]
                if len(key) < 3 or len(val) < 3: continue
                pool_vals = [clean(x.split(':', 1)[1]) for x in chapter_flash if ':' in x]
                pool_keys_all = [clean(x.split(':', 1)[0]) for x in chapter_flash if ':' in x]
                if pool_keys_all.count(key) == 0 and not blocked_existing(ch, key, val):
                    add(subj, ch, f"Which of these is true about {key}?",
                        f"{key} के बारे में कौन-सा कथन सही है?", val,
                        pick_distractors(pool_vals, val, rng), fact + '.',
                        'flash', ('flash-fwd', norm(key), norm(val)), 'easy')
                pool_keys = [clean(x.split(':', 1)[0]) for x in chapter_flash if ':' in x]
                if pool_vals.count(val) == 0:
                    add(subj, ch, f"'{val}' — which topic does this describe?",
                        f"'{hi_opt(val)}' — यह विवरण किस विषय का है?", key,
                        pick_distractors(pool_keys, key, rng), fact + '.',
                        'flash', ('flash-rev', norm(val)), 'medium')
            else:
                # cloze on a number or final content word
                if len(fact.split()) < 4: continue
                m = re.search(r'(\d[\d,]*\.?\d*\s*(?:km|m|%|days|years|million sq km)?)', fact)
                if m and len(m.group(1).strip()) >= 2:
                    ans = m.group(1).strip()
                    blanked = fact.replace(ans, '____', 1)
                    pool = []
                    for x in chapter_flash:
                        mm = re.search(r'(\d[\d,]*\.?\d*\s*(?:km|m|%|days|years|million sq km)?)', x)
                        if mm: pool.append(mm.group(1).strip())
                    add(subj, ch, f"Fill in the blank: {blanked}.",
                        f"रिक्त स्थान भरिए: {blanked}.", ans,
                        pick_distractors(pool, ans, rng), fact + '.',
                        'flash', ('flash-cloze', norm(fact)), 'easy')

# ---------- selection: balanced round-robin per chapter ----------
TYPE_ORDER = ['tbl_fwd','cloze','pair','tbl_rev','fact_fwd','flash','fact_rev','timeline','barchart','hier','river']
TYPE_CAP = {'tbl_fwd':26,'cloze':26,'pair':22,'tbl_rev':20,'fact_fwd':16,'flash':16,
            'fact_rev':12,'timeline':10,'barchart':8,'hier':6,'river':8}
by_ch = collections.defaultdict(list)
for c in candidates: by_ch[(c['s'], c['ch'])].append(c)

selected = []
report = {}
for subj in SUBJECTS:
    for ch in notes[subj]:
        pool = by_ch[(subj, ch)]
        rng = random.Random(hashlib.md5(('sel'+ch).encode()).hexdigest())
        rng.shuffle(pool)
        # dedupe semantic + exact q (pair questions share q text -> allow repeats of q
        # only when options differ; dedupe on q+answer+options)
        seen_q, seen_sem, uniq = set(), set(), []
        for c in pool:
            qk = (norm(c['q']), norm(c['answer']))
            if qk in seen_q or (c['_type'], c['_sem']) in seen_sem: continue
            # forward/true-about same key+answer across types = semantic dup
            seen_q.add(qk); seen_sem.add((c['_type'], c['_sem'])); uniq.append(c)
        by_type = collections.defaultdict(list)
        for c in uniq: by_type[c['_type']].append(c)
        chosen, counts = [], collections.Counter()
        # round robin
        while len(chosen) < TARGET:
            progressed = False
            for t in TYPE_ORDER:
                if len(chosen) >= TARGET: break
                if counts[t] >= TYPE_CAP.get(t, 99): continue
                if by_type[t]:
                    chosen.append(by_type[t].pop(0)); counts[t] += 1; progressed = True
            if not progressed: break
        # fill ignoring caps
        if len(chosen) < TARGET:
            rest = [c for t in TYPE_ORDER for c in by_type[t]]
            rng.shuffle(rest)
            for c in rest:
                if len(chosen) >= TARGET: break
                chosen.append(c); counts[c['_type']] += 1
        report[ch] = dict(pool=len(uniq), chosen=len(chosen), types=dict(counts))
        # balanced answer positions
        positions = [i % 4 for i in range(len(chosen))]
        rng.shuffle(positions)
        for c, pos in zip(chosen, positions):
            opts = list(c['distractors'])
            opts.insert(pos, c['answer'])
            exp = f"Correct answer: {c['answer']}. {c['exp_ctx']}"
            ctx_hi = c['exp_ctx']
            for en_h, hi_h in sorted(HEADER_HI.items(), key=lambda x: -len(x[0])):
                ctx_hi = ctx_hi.replace(en_h + ':', hi_h + ':')
            exp_hi = f"सही उत्तर: {hi_opt(c['answer'])}। {hi_opt(ctx_hi)}"
            selected.append({
                'q': c['q'], 'o': opts, 'a': pos, 's': c['s'], 'ch': c['ch'],
                'd': c['d'], 'src': 'notes-table-v2', 'q_hi': c['q_hi'],
                'o_hi': [hi_opt(o) for o in opts], 'exp': exp, 'exp_hi': exp_hi,
                '_type': c['_type'],
            })

print(json.dumps(report, indent=1, ensure_ascii=False))
print('TOTAL', len(selected))
print('answer positions', collections.Counter(q['a'] for q in selected))
print('difficulty', collections.Counter(q['d'] for q in selected))
print('types', collections.Counter(q['_type'] for q in selected))
for q in selected: q.pop('_type', None)
out = f'{BASE}/bank-expansion/history-geography.json'
json.dump(selected, open(out, 'w'), ensure_ascii=False, indent=1)
print('wrote', out)
