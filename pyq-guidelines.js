/* Real PYQ papers + Official Guidelines (Advt 84/2026).
   Data: pyq-extracted.json (29 Dec 2026) + UKSSSC-Official-Guidelines-Complete.md.
   Every fact carries its source label: official-verified / third-party / not found.
   Verbatim question text is NOT reproduced; it lives at the source links. */
const L=(en,hi)=>S.lang==='hi'?hi:en;
let pyqPaper=null, pyqOmr=null, omrFilter='all', pyqShow=6;
function pyqPapers(){return [
{id:'p2025',exam:L('UKSSSC Police Constable (District Police Male + PAC/IRB Male)','UKSSSC पुलिस कांस्टेबल (जिला पुलिस पुरुष + PAC/IRB पुरुष)'),advt:'Advt 65/2024',date:'2025-08-03',dateLabel:L('3 Aug 2025','3 अगस्त 2025'),qs:100,
 src:'https://www.studyfry.com/uksssc-uttarakhand-police-constable-exam-03-august-2025-answer-key',srcName:'Studyfry (Set A)',
 srcType:L('Third-party transcription of the real paper','वास्तविक प्रश्न-पत्र का तृतीय-पक्ष प्रतिलेखन'),
 keyNote:L('Official REVISED (final) answer key dated 29 Dec 2025 obtained from sssc.uk.gov.in result PDF (page 51) — supersedes provisional key of 5 Aug 2025. Set A key: 1:A 2:B 3:D 4:B 5:C 6:C 7:A 8:A 9:D 10:B 11:B 12:D 13:A 14:B 15:D 16:A 17:B 18:D 19:C 20:A 21:C 22:DELETE 23:C 24:A 25:A 26:D 27:B 28:B 29:C 30:A 31:C 32:D 33:C 34:C 35:D 36:B 37:A 38:D 39:D 40:D 41:D 42:C 43:DELETE 44:A 45:D 46:C 47:A 48:B 49:B 50:C 51:A 52:B 53:A 54:C 55:C 56:B 57:D 58:A 59:A 60:B 61:A 62:C 63:A 64:C 65:D 66:C 67:D 68:A 69:A 70:C 71:A 72:DELETE 73:C 74:C 75:C 76:B 77:C 78:D 79:C 80:B 81:C 82:D 83:B 84:A 85:B 86:D 87:A 88:D 89:B&C 90:D 91:D 92:B 93:B 94:DELETE 95:C 96:D 97:B 98:D 99:D 100:D. DELETE = question cancelled (4), Q89 = B&C both correct.','आधिकारिक संशोधित (अंतिम) उत्तर-कुंजी 29 दिसंबर 2025, sssc.uk.gov.in परिणाम PDF (पृष्ठ 51) से प्राप्त — 5 अगस्त 2025 की अनंतिम कुंजी का स्थान लेती है। सेट A कुंजी: 1:A 2:B 3:D 4:B 5:C 6:C 7:A 8:A 9:D 10:B 11:B 12:D 13:A 14:B 15:D 16:A 17:B 18:D 19:C 20:A 21:C 22:DELETE 23:C 24:A 25:A 26:D 27:B 28:B 29:C 30:A 31:C 32:D 33:C 34:C 35:D 36:B 37:A 38:D 39:D 40:D 41:D 42:C 43:DELETE 44:A 45:D 46:C 47:A 48:B 49:B 50:C 51:A 52:B 53:A 54:C 55:C 56:B 57:D 58:A 59:A 60:B 61:A 62:C 63:A 64:C 65:D 66:C 67:D 68:A 69:A 70:C 71:A 72:DELETE 73:C 74:C 75:C 76:B 77:C 78:D 79:C 80:B 81:C 82:D 83:B 84:A 85:B 86:D 87:A 88:D 89:B&C 90:D 91:D 92:B 93:B 94:DELETE 95:C 96:D 97:B 98:D 99:D 100:D। DELETE = प्रश्न निरस्त (4), Q89 = B व C दोनों सही।'),
 sections:[[L('General Studies (GK Q1–30 + Reasoning Q31–40)','सामान्य अध्ययन (सामान्य ज्ञान प्रश्न 1–30 + तर्कशक्ति प्रश्न 31–40)'),40,'#0a4da8'],[L('Uttarakhand GK (Q41–80)','उत्तराखण्ड सामान्य ज्ञान (प्रश्न 41–80)'),40,'#f97316'],[L('General Hindi (Q81–100)','सामान्य हिंदी (प्रश्न 81–100)'),20,'#16a34a']],
 topics:[[L('General Studies','सामान्य अध्ययन'),[[L('History','इतिहास'),6],[L('Polity','राजव्यवस्था'),4],[L('Geography','भूगोल'),5],[L('Economy / schemes','अर्थव्यवस्था / योजनाएँ'),6],[L('Computer','कंप्यूटर'),6],[L('Science','विज्ञान'),1],[L('Current / sports','समसामयिक / खेल'),2],[L('Reasoning','तर्कशक्ति'),10]]],
 [L('Uttarakhand GK','उत्तराखण्ड सामान्य ज्ञान'),[[L('History / movements','इतिहास / आंदोलन'),10],[L('Culture / folk / fairs / literature','संस्कृति / लोक / मेले / साहित्य'),10],[L('Geography / environment','भूगोल / पर्यावरण'),5],[L('Polity / police / admin','राजव्यवस्था / पुलिस / प्रशासन'),5],[L('Current / schemes / persons / institutes','समसामयिक / योजनाएँ / व्यक्ति / संस्थान'),9],[L('Land-revenue term','भू-राजस्व शब्दावली'),1]]],
 [L('General Hindi','सामान्य हिंदी'),[[L('Local dialect / vocabulary','स्थानीय बोली / शब्दावली'),7],[L('Literature','साहित्य'),2],[L('Idiom','मुहावरा'),1],[L('Grammar / official Hindi','व्याकरण / राजभाषा हिंदी'),10]]]],
 diff:[26,45,29],
 cutoff:L('Qualifying written minimum: 45% UR/OBC/EWS, 35% SC/ST (reported official). No official separate cutoff table found. Derived (not official): lowest combined PET 100 + written 100 recommended — District Open 139.50, PAC/IRB Open 136.75 (list 27 Feb 2026, rev. 13 Mar 2026; sarkaribuddy.in derivation).','लिखित परीक्षा न्यूनतम योग्यता: 45% अनारक्षित/OBC/EWS, 35% SC/ST (आधिकारिक रिपोर्ट अनुसार)। अलग आधिकारिक कट-ऑफ तालिका नहीं मिली। व्युत्पन्न (आधिकारिक नहीं): न्यूनतम संयुक्त PET 100 + लिखित 100 अनुशंसित — जिला अनारक्षित 139.50, PAC/IRB अनारक्षित 136.75 (सूची 27 फ़रवरी 2026, संशोधन 13 मार्च 2026; sarkaribuddy.in व्युत्पत्ति)।')},
{id:'p2022',exam:L('UKPSC Uttarakhand Police Constable + PAC/IRB + Fireman','UKPSC उत्तराखण्ड पुलिस कांस्टेबल + PAC/IRB + अग्निशमन कर्मी'),advt:'UKPSC 2022',date:'2022-12-18',dateLabel:L('18 Dec 2022','18 दिसंबर 2022'),qs:100,
 src:'https://theexampillar.com/ukgk/uttarakhand-police-constable-exam-paper-18-dec-2022-answer-key/',srcName:'TheExamPillar (Set A)',
 srcHi:'https://www.studyfry.com/uttarakhand-police-constable-exam-paper-18-december-2022-answer-key',
 srcType:L('Third-party transcription of the real paper','वास्तविक प्रश्न-पत्र का तृतीय-पक्ष प्रतिलेखन'),
 keyNote:L('Q21–100 answers as transcribed (provisional-key based). Q1–20 Hindi answers not extracted. Q72 and Q86 conflict with known facts — flagged unverified and excluded from OMR scoring. Official UKPSC provisional key 26–28 Dec 2022 on psc.uk.gov.in (reported).','प्रश्न 21–100 के उत्तर प्रतिलेखन अनुसार (अनंतिम कुंजी आधारित)। प्रश्न 1–20 हिंदी उत्तर नहीं निकाले गए। प्रश्न 72 व 86 ज्ञात तथ्यों से विरोधाभासी — असत्यापित चिह्नित व OMR मूल्यांकन से बाहर। आधिकारिक UKPSC अनंतिम कुंजी 26–28 दिसंबर 2022, psc.uk.gov.in पर (रिपोर्ट अनुसार)।'),
 sections:[[L('General Hindi (Q1–20)','सामान्य हिंदी (प्रश्न 1–20)'),20,'#16a34a'],[L('General Studies (Q21–60)','सामान्य अध्ययन (प्रश्न 21–60)'),40,'#0a4da8'],[L('Uttarakhand GK (Q61–100)','उत्तराखण्ड सामान्य ज्ञान (प्रश्न 61–100)'),40,'#f97316']],
 topics:[[L('General Hindi','सामान्य हिंदी'),[[L('Grammar / vocabulary','व्याकरण / शब्दावली'),11],[L('Computer','कंप्यूटर'),1],[L('Literature','साहित्य'),5],[L('Language / dialect / script','भाषा / बोली / लिपि'),3]]],
 [L('General Studies','सामान्य अध्ययन'),[[L('Current / awards / sports','समसामयिक / पुरस्कार / खेल'),5],[L('Computer','कंप्यूटर'),4],[L('History','इतिहास'),4],[L('Geography / environment','भूगोल / पर्यावरण'),4],[L('Science','विज्ञान'),5],[L('Polity','राजव्यवस्था'),4],[L('Economy','अर्थव्यवस्था'),4],[L('Reasoning / maths','तर्कशक्ति / गणित'),10]]],
 [L('Uttarakhand GK','उत्तराखण्ड सामान्य ज्ञान'),[[L('Geography','भूगोल'),11],[L('Polity / statehood','राजव्यवस्था / राज्य गठन'),8],[L('History','इतिहास'),10],[L('Current / economy / persons','समसामयिक / अर्थव्यवस्था / व्यक्ति'),10],[L('Literature','साहित्य'),1]]]],
 diff:[46,38,16],
 cutoff:L('No official cutoff found in searches — not stated.','खोज में कोई आधिकारिक कट-ऑफ नहीं मिला — उल्लेख नहीं किया गया।'),
 omr:{from:21,answers:'BCBAACAADADBDCDADBBCBCBDCBBDCABCDBDBCDDABADACCBBABCBDACDBAAADCCDCBDABCBDCDCBACDC',
  flagged:[72,86],
  topics:['science-space','science-health','science-biology','current-polity','current-award','current-defence','sports','current-operation','computer','computer','computer','computer-law','history','history','science-environment','world-history','geography','geography-forest','geography-ocean','geography-river','polity','polity','polity','polity','economy','economy','economy-banking','economy-federal','history','reasoning','reasoning','maths-speed','reasoning-ordering','reasoning-clock','reasoning-venn','maths','reasoning-triangles','reasoning-direction','science','maths-sequence','uk-geography','uk-geography','uk-geography-soil','uk-geography-lakes','uk-geography-passes','uk-geography-glaciers','uk-polity','uk-polity','uk-polity','uk-polity','uk-polity','uk-polity','uk-law','uk-geography','uk-geography','uk-statehood','uk-current','uk-current','uk-person','uk-culture-award','uk-current','uk-current-place','uk-economy','uk-census','uk-admin','uk-economy','uk-history','uk-history','uk-history','uk-history-movement','uk-history','uk-history','uk-history-press','uk-history','uk-history','uk-history','uk-geography-rivers','uk-geography','uk-geography','uk-literature']}}
]};
function pyqRelated(){return [
['UKPSC Forest Guard (Van Arakshi)','UKPSC वन आरक्षी','9 Apr 2023','https://theexampillar.com/ukgk/uttarakhand-forest-guard-van-arakshi-exam-09-april-2023-answer-key/',L('Third-party transcription, official key claimed','तृतीय-पक्ष प्रतिलेखन, आधिकारिक कुंजी का दावा'),L('100 Q • Hindi 1–20 / GS 21–60 / UK 61–100 • answers inline','100 प्रश्न • हिंदी 1–20 / सामान्य अध्ययन 21–60 / उत्तराखण्ड 61–100 • उत्तर अंतर्निहित')],
['UKPSC Jail Warder (Bandi Rakshak)','UKPSC बंदी रक्षक','15 Oct 2023','https://www.studyfry.com/ukpsc-jail-bandi-rakshak-exam-15-october-2023-answer-key',L('Third-party transcription; official key 19 Oct 2023 per Studyfry','तृतीय-पक्ष प्रतिलेखन; आधिकारिक कुंजी 19 अक्टूबर 2023, Studyfry अनुसार'),L('100 Q • Hindi 1–20 seen; rest not opened','100 प्रश्न • हिंदी 1–20 देखे गए; शेष नहीं खोला गया')],
['UKSSSC Secretariat Guard','UKSSSC सचिवालय रक्षक','21 May 2023','https://theexampillar.com/ukgk/uksssc-secretariat-guard-sachivalaya-rakshak-exam-21-may-2023-answer-key/2/',L('Third-party transcription, official key claimed','तृतीय-पक्ष प्रतिलेखन, आधिकारिक कुंजी का दावा'),L('100 Q • GS incl. Q41–60, UK Q61–100 in snippets; Hindi/GS split not directly verified','100 प्रश्न • अंशों में सामान्य अध्ययन प्रश्न 41–60, उत्तराखण्ड प्रश्न 61–100; हिंदी/सामान्य अध्ययन विभाजन सीधे सत्यापित नहीं')],
['UKSSSC Abkari Sipahi / Parivahan Arakshi','UKSSSC आबकारी सिपाही / परिवहन आरक्षी','30 Jun 2024','https://www.studyfry.com/uksssc-abkari-sipahi-parivahan-arakshi-exam-30-june-2024-answer-key',L('Third-party transcription Set C, official key claimed','तृतीय-पक्ष प्रतिलेखन सेट C, आधिकारिक कुंजी का दावा'),L('100 Q • mixed order on page 1; counts not verified — do not assume 20/40/40','100 प्रश्न • पृष्ठ 1 पर मिश्रित क्रम; संख्या सत्यापित नहीं — 20/40/40 न मानें')],
['UKSSSC Forest Guard re-exam','UKSSSC वन आरक्षी पुनर्परीक्षा','14 Feb 2021','https://www.studyfry.com/uksssc-forest-guard-exam-14-february-2021-answer-key-re-exam',L('Third-party transcription','तृतीय-पक्ष प्रतिलेखन'),L('100 Q • sections not verified • official key claimed','100 प्रश्न • खंड सत्यापित नहीं • आधिकारिक कुंजी का दावा')],
['UKSSSC Forest Guard Shift 1','UKSSSC वन आरक्षी पाली 1','16 Feb 2020','https://www.studyfry.com/uksssc-uttarakhand-forest-guard-exam-paper-16-february-2020-answer-key-shift-1',L('Third-party transcription','तृतीय-पक्ष प्रतिलेखन'),L('100 Q • sections not verified • official key 19 Feb 2020 claimed','100 प्रश्न • खंड सत्यापित नहीं • आधिकारिक कुंजी 19 फ़रवरी 2020 का दावा')],
['UKSSSC Enforcement / Excise Constable','UKSSSC प्रवर्तन / आबकारी कांस्टेबल','10 Jan 2021','https://prepp.in/uksssc-exam/practice-papers',L('Third-party listing only','केवल तृतीय-पक्ष सूची'),L('Paper not opened • official A–D keys reported Jan 2021','प्रश्न-पत्र नहीं खोला गया • आधिकारिक A–D कुंजियाँ जनवरी 2021 में रिपोर्ट')],
['Uttarakhand Police Constable','उत्तराखण्ड पुलिस कांस्टेबल','10 Jul 2016','https://www.adda247.com/exams/uttarakhand/uttarakhand-police-constable-previous-year-paper/',L('Third-party PDF listing (Adda247/Testbook label it official paper); PDF text/key not extracted here','तृतीय-पक्ष PDF सूची (Adda247/Testbook इसे आधिकारिक प्रश्न-पत्र कहते हैं); PDF पाठ/कुंजी यहाँ नहीं निकाली गई'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['Uttarakhand Women Police Constable','उत्तराखण्ड महिला पुलिस कांस्टेबल','2016','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing with answer key claimed','तृतीय-पक्ष सूची, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['Uttarakhand Police Constable','उत्तराखण्ड पुलिस कांस्टेबल','Oct 2014','https://www.adda247.com/exams/uttarakhand/uttarakhand-police-constable-previous-year-paper/',L('Third-party PDF listing (Adda247/Testbook label it official paper); PDF text/key not extracted here','तृतीय-पक्ष PDF सूची (Adda247/Testbook इसे आधिकारिक प्रश्न-पत्र कहते हैं); PDF पाठ/कुंजी यहाँ नहीं निकाली गई'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UKSSSC Fireman & Constable','UKSSSC अग्निशमन कर्मी व कांस्टेबल','2012','https://www.adda247.com/exams/uttarakhand/uttarakhand-police-constable-previous-year-paper/',L('Third-party PDF listing (Adda247/Testbook label it official paper); PDF text/key not extracted here','तृतीय-पक्ष PDF सूची (Adda247/Testbook इसे आधिकारिक प्रश्न-पत्र कहते हैं); PDF पाठ/कुंजी यहाँ नहीं निकाली गई'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UKSSSC Fireman & Constable','UKSSSC अग्निशमन कर्मी व कांस्टेबल','2010','https://www.adda247.com/exams/uttarakhand/uttarakhand-police-constable-previous-year-paper/',L('Third-party PDF listing (Adda247/Testbook label it official paper); PDF text/key not extracted here','तृतीय-पक्ष PDF सूची (Adda247/Testbook इसे आधिकारिक प्रश्न-पत्र कहते हैं); PDF पाठ/कुंजी यहाँ नहीं निकाली गई'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['Police Constable 2019 / 2018 / 2023 claims','पुलिस कांस्टेबल 2019 / 2018 / 2023 दावे','2018–2023','https://allexampyqs.com/uttarakhand-police-constable-previous-year-question-papers/',L('UNVERIFIED listing — no constable exam in those years verified in official/adda247 lists; do not treat as real paper','असत्यापित सूची — उन वर्षों में कांस्टेबल परीक्षा आधिकारिक/Adda247 सूची में सत्यापित नहीं; वास्तविक प्रश्न-पत्र न मानें'),L('Unavailable / not verified — excluded from attemptable papers','अनुपलब्ध / असत्यापित — हल योग्य प्रश्न-पत्रों से बाहर')],
['UKSSSC Secretariat Guard','UKSSSC सचिवालय रक्षक','26 Sep 2021','https://theexampillar.com/uksssc-previous-year-question-papers/',L('Third-party transcription, answer key claimed','तृतीय-पक्ष प्रतिलेखन, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UKSSSC Forest Guard Shift 2','UKSSSC वन आरक्षी पाली 2','16 Feb 2020','https://www.studyfry.com/uttarakhand-exam-solved-papers-in-hindi',L('Third-party transcription, answer key claimed','तृतीय-पक्ष प्रतिलेखन, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UKSSSC Enforcement / Excise Constable (direct)','UKSSSC प्रवर्तन / आबकारी कांस्टेबल (सीधा)','10 Jan 2021','https://www.studyfry.com/uttarakhand-exam-solved-papers-in-hindi',L('Third-party transcription, answer key claimed','तृतीय-पक्ष प्रतिलेखन, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['Uttarakhand Jail Bandi Rakshak','उत्तराखण्ड जेल बंदी रक्षक','2016','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing','तृतीय-पक्ष सूची'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UK Police Head Constable Telecommunication','उत्तराखण्ड पुलिस मुख्य आरक्षी दूरसंचार','31 Jul 2022','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing, official answer key claimed','तृतीय-पक्ष सूची, आधिकारिक उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UK Police Head Constable','उत्तराखण्ड पुलिस मुख्य आरक्षी','21 Feb 2021','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing, answer key claimed','तृतीय-पक्ष सूची, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['Uttarakhand Police SI','उत्तराखण्ड पुलिस उपनिरीक्षक','12 Jan 2025','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing, answer key claimed','तृतीय-पक्ष सूची, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['Uttarakhand Women Police SI','उत्तराखण्ड महिला पुलिस उपनिरीक्षक','2016','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing','तृतीय-पक्ष सूची'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['Uttarakhand Police SI','उत्तराखण्ड पुलिस उपनिरीक्षक','2015','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing','तृतीय-पक्ष सूची'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UK Police Assistant Operator (Telecom)','उत्तराखण्ड पुलिस सहायक परिचालक (दूरसंचार)','2016','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing','तृतीय-पक्ष सूची'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UK Police Reserve PAC / Reserve Fireman','उत्तराखण्ड पुलिस रिज़र्व PAC / रिज़र्व अग्निशमन कर्मी','2007','https://theexampillar.com/uttarakhand-police-previous-year-question-papers/',L('Third-party listing','तृतीय-पक्ष सूची'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UKSSSC Van Daroga (Forester)','UKSSSC वन दरोगा','22 Jun 2025','https://www.studyfry.com/uttarakhand-exam-solved-papers-in-hindi',L('Third-party transcription, answer key claimed','तृतीय-पक्ष प्रतिलेखन, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UKSSSC Van Daroga (Forester) Re-Exam','UKSSSC वन दरोगा पुनर्परीक्षा','11 Jun 2023','https://www.studyfry.com/uttarakhand-exam-solved-papers-in-hindi',L('Third-party transcription, answer key claimed','तृतीय-पक्ष प्रतिलेखन, उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')],
['UKSSSC Van Daroga (Forester) shifts','UKSSSC वन दरोगा पालियाँ','Jul 2021','https://theexampillar.com/uksssc-previous-year-question-papers/',L('Third-party listing, official answer key claimed','तृतीय-पक्ष सूची, आधिकारिक उत्तर-कुंजी का दावा'),L('Questions / sections / answer key not verified — open source to attempt','प्रश्न / खंड / उत्तर-कुंजी सत्यापित नहीं — हल करने हेतु स्रोत खोलें')]]};
function pyqRepeat(){return [
[L('Computer basics — OS, IPv4','कंप्यूटर मूलभूत — OS, IPv4'),'Forest Guard 2023 Q40 + Constable 2025 Q6; OS 2022 Q29, 2025 Q8'],
[L('Hindi sandhi / gender / synonym / idiom / alankar-rupak','हिंदी संधि / लिंग / पर्यायवाची / मुहावरा / अलंकार-रूपक'),'Jail Warder 2023 Q6, Constable 2025 Q95'],
[L('Official Hindi — tippan / prarupan (noting & drafting)','राजभाषा हिंदी — टिप्पण / प्रारूपण'),'2022 Q10, 2025 Q85, Jail Warder 2023 Q11'],
[L('Uttarakhand lowest sex-ratio district','उत्तराखण्ड न्यूनतम लिंगानुपात ज़िला'),'2022 Q84, Secretariat Guard 2023 Q81'],
[L('Uttarakhand Rajya Sabha / Assembly seats','उत्तराखण्ड राज्यसभा / विधानसभा सीटें'),'2022 Q67/Q72, 2025 Q46'],
[L('Passes / prayag / rivers, UK books-authors, fairs, movements','दर्रे / प्रयाग / नदियाँ, उत्तराखण्ड पुस्तक-लेखक, मेले, आंदोलन'),''],
[L('Reasoning — height-ordering, Venn, mirror/clock, direction','तर्कशक्ति — ऊँचाई-क्रम, वेन आरेख, दर्पण/घड़ी, दिशा'),'2022 Q53, 2025 Q34'],
[L('Uttarakhand Police Act 2007 — heavy in 2025, absent 2022','उत्तराखण्ड पुलिस अधिनियम 2007 — 2025 में अधिक, 2022 में अनुपस्थित'),'2025 Q43, Q71, Q79']]};
function srcBadge(txt,cls){return `<span class="srcbadge ${cls||'src-third'}">${esc(txt)}</span>`}
function barRow(label,n,max,col){return `<div class="barrow"><span>${esc(label)}</span><div class="accbar"><i style="width:${max?Math.round(n/max*100):0}%;background:${col}"></i></div><b>${n}</b></div>`}
function pyqListHTML(){
 const cards=pyqPapers().slice(0,pyqShow).map(p=>`<article class="card papercard">
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${srcBadge(p.srcType)}${srcBadge(p.advt,'src-info')}<span class="badge" style="margin:0">${p.dateLabel}</span></div>
  <h3 style="margin-top:12px;font-size:19px">${esc(p.exam)}</h3>
  <p class="sub">${p.qs} ${L('questions','प्रश्न')} • ${p.sections.map(s=>esc(s[0].split('(')[0].trim())+' '+s[1]).join(' • ')}</p>
  <p style="line-height:1.65">${esc(p.keyNote)}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
   <button class="btn btn-blue" onclick="pyqPaper='${p.id}';render();window.scrollTo(0,0)">${L('Paper Breakdown','प्रश्न-पत्र विश्लेषण')} →</button>
   <button class="btn btn-orange" onclick="startPyqOmr('${p.id}')">${L('Attempt Full 100Q OMR','पूर्ण 100 प्रश्न OMR हल करें')} →</button>
   <a class="btn btn-ghost" target="_blank" rel="noopener" href="${p.src}">${L('Source Paper','स्रोत प्रश्न-पत्र')} ↗</a>
   ${p.srcHi?`<a class="btn btn-ghost" target="_blank" rel="noopener" href="${p.srcHi}">${L('Hindi Q1–20 Source','हिंदी प्रश्न 1–20 स्रोत')} ↗</a>`:''}
  </div><p class="sub" style="margin-top:10px">${L('Source','स्रोत')}: ${esc(p.srcName)} — ${esc(p.src)}</p></article>`).join('');
 const rel=pyqRelated().map(r=>`<div class="rowcard" style="align-items:flex-start"><div class="sic" style="background:#0a4da8;width:48px;height:48px"><img src="icons/pyq.svg" alt=""></div>
  <div style="flex:1;min-width:0"><b>${esc(L(r[0],r[1]||r[0]))}</b> <span class="sub">• ${esc(r[2])}</span><div style="margin:6px 0">${srcBadge(r[4])}</div><div class="sub">${esc(r[5])}</div></div>
  <a class="reg" target="_blank" rel="noopener" href="${r[3]}">${L('Open Source','स्रोत खोलें')} ↗</a></div>`).join('');
 return `<h1>${t('pyq')}</h1>
 <p class="sub" style="max-width:860px;line-height:1.65">${L('Real previous papers with section, topic and difficulty breakdowns. Question text stays at the source link (third-party transcription of the real paper) — nothing here is memory-based or invented. Where answers were extracted, you can attempt on an OMR sheet here.','वास्तविक पिछले प्रश्न-पत्र, खंड, विषय व कठिनाई विश्लेषण सहित। प्रश्न-पाठ स्रोत लिंक पर ही है (वास्तविक प्रश्न-पत्र का तृतीय-पक्ष प्रतिलेखन) — यहाँ कुछ भी स्मृति-आधारित या गढ़ा हुआ नहीं है। जहाँ उत्तर निकाले गए हैं, वहाँ आप यहाँ OMR उत्तर-पत्रक पर हल कर सकते हैं।')}</p>
 <div class="list">${cards}</div>
 <div class="card" style="margin-top:18px"><h3>${L('Repeat Topics Across Papers','प्रश्न-पत्रों में दोहराए गए विषय')}</h3>
 <p class="sub">${L('Observed across the extracted papers above — study these first.','ऊपर निकाले गए प्रश्न-पत्रों में देखे गए — पहले इन्हें पढ़ें।')}</p>
 <div class="repeatgrid">${pyqRepeat().map(r=>`<div class="repeatitem"><b>${esc(r[0])}</b>${r[1]?`<div class="sub">${esc(r[1])}</div>`:''}</div>`).join('')}</div></div>
 <h2 style="margin:26px 0 4px;font-size:21px">${L('Related Uniformed-Post Papers','संबंधित वर्दीधारी-पद प्रश्न-पत्र')}</h2>
 <p class="sub">${L('Same 20/40/40 family where verified; unverified splits are labelled, not assumed. Breakdowns were not extracted for these — source link only.','जहाँ सत्यापित है वहाँ वही 20/40/40 परिवार; असत्यापित विभाजन चिह्नित हैं, माने नहीं गए। इनका विश्लेषण नहीं निकाला गया — केवल स्रोत लिंक।')}</p>
 <div class="list">${rel}</div>
 <div class="card hero" style="margin-top:18px"><span class="rec">${L('PATTERN PRACTICE','पैटर्न अभ्यास')}</span><h2 style="font-size:26px">${L('Previous-Pattern Mock — 40Q','पिछले पैटर्न का मॉक — 40 प्रश्न')}</h2><p>48 ${L('min','मिनट')} • +1 / −0.25 • OMR</p><button class="btn btn-orange" onclick="startMock('pyq')">${t('register')} →</button></div>
 <p class="sub" style="margin-top:16px;line-height:1.65">${L('Honesty note: official key was visually transcribed from the image-only result PDF (p.51); official question-paper text was not extractable from sssc.uk.gov.in / psc.uk.gov.in in this research; a 2019 constable paper could not be verified and is excluded rather than guessed.','ईमानदारी टिप्पणी: इस शोध में sssc.uk.gov.in / psc.uk.gov.in से कोई आधिकारिक प्रश्न-पत्र/कुंजी PDF पाठ नहीं निकल सका; 2019 का कांस्टेबल प्रश्न-पत्र सत्यापित नहीं हो सका, अतः अनुमान के बजाय बाहर रखा गया है।')}</p>${pyqPapers().length>pyqShow?`<button class="btn btn-blue showmore" onclick="pyqShow+=6;render()">${L('Show more papers','और प्रश्न-पत्र दिखाएँ')} (${pyqShow}/${pyqPapers().length})</button>`:''}`;
}
function pyqBreakdownHTML(p){
 const total=p.sections.reduce((a,s)=>a+s[1],0);
 const stack=p.sections.map(s=>`<i style="width:${s[1]/total*100}%;background:${s[2]}" title="${esc(s[0])}: ${s[1]}"></i>`).join('');
 const legend=p.sections.map(s=>`<div class="legenditem"><span class="dot" style="background:${s[2]}"></span><span style="flex:1">${esc(s[0])}</span><b>${s[1]}</b><span class="sub">${Math.round(s[1]/total*100)}%</span></div>`).join('');
 const topics=p.topics.map(([sec,rows],si)=>{const max=Math.max(...rows.map(r=>r[1]));const col=p.sections[si]?p.sections[si][2]:'#0a4da8';
  return `<div class="card"><h3>${esc(sec)}</h3><p class="sub">${rows.reduce((a,r)=>a+r[1],0)} ${L('questions by topic','प्रश्न, विषयवार')}</p><div style="margin-top:12px">${rows.slice().sort((a,b)=>b[1]-a[1]).map(r=>barRow(r[0],r[1],max,col)).join('')}</div></div>`}).join('');
 const [e,m,h]=p.diff,dt=e+m+h;
 return `<button class="btn btn-ghost" onclick="pyqPaper=null;render();window.scrollTo(0,0)">← ${L('All Papers','सभी प्रश्न-पत्र')}</button>
 <h1 style="margin-top:16px">${esc(p.exam)}</h1>
 <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${srcBadge(p.srcType)}${srcBadge(p.advt,'src-info')}<span class="badge" style="margin:0">${p.dateLabel}</span><span class="badge" style="margin:0">${p.qs} ${L('questions','प्रश्न')}</span></div>
 <div class="grid2 breakdown-grid" style="grid-template-columns:1fr 1fr">
  <div class="card"><h3>${L('Section-wise Count','खंडवार संख्या')}</h3><div class="stackbar">${stack}</div>${legend}</div>
  <div class="card"><h3>${L('Difficulty Split','कठिनाई विभाजन')}</h3>
   <div class="stackbar"><i style="width:${e/dt*100}%;background:#16a34a"></i><i style="width:${m/dt*100}%;background:#f59e0b"></i><i style="width:${h/dt*100}%;background:#dc2626"></i></div>
   <div class="legenditem"><span class="dot" style="background:#16a34a"></span><span style="flex:1">${L('Easy','सरल')}</span><b>${e}</b></div>
   <div class="legenditem"><span class="dot" style="background:#f59e0b"></span><span style="flex:1">${L('Medium','मध्यम')}</span><b>${m}</b></div>
   <div class="legenditem"><span class="dot" style="background:#dc2626"></span><span style="flex:1">${L('Hard','कठिन')}</span><b>${h}</b></div>
   <p class="sub" style="line-height:1.6;margin-top:10px">${L('Method (assessor judgement from the actual questions, not official statistics): easy = direct common recall / single step; medium = specific fact, date or article, or 2-step; hard = obscure specific, multi-statement/matching with obscure pairs, or complex reasoning.','विधि (वास्तविक प्रश्न पढ़कर मूल्यांकनकर्ता का निर्णय, आधिकारिक आँकड़े नहीं): सरल = सीधा सामान्य स्मरण / एक चरण; मध्यम = विशिष्ट तथ्य, तिथि या अनुच्छेद, या दो चरण; कठिन = दुर्लभ विशिष्ट, बहु-कथन/मिलान दुर्लभ युग्मों सहित, या जटिल तर्कशक्ति।')}</p></div>
 </div>
 <h2 style="margin:24px 0 0;font-size:21px">${L('Topic-wise Distribution','विषयवार वितरण')}</h2>
 <div class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr))">${topics}</div>
 <div class="card" style="margin-top:18px"><h3>${L('What UKSSSC Likes to Ask — Pattern Evidence (2025 + 2022 papers)','UKSSSC क्या पूछना पसंद करता है — पैटर्न प्रमाण (2025 + 2022 प्रश्न-पत्र)')}</h3>
 <p style="line-height:1.75">${L('Evidence from the actual 200 questions (2025 Q1–40 GS, Q41–80 Uttarakhand GK, Q81–100 Hindi; 2022 Hindi first, then GS, Uttarakhand GK last): <b>History</b> is fact-and-person based (who coined Industrial Revolution, Simon Commission year, first newspaper) — dates, persons, movements, not analysis. <b>Current/world affairs</b> converts through schemes (Hub-and-Spoke, Mega Food Park), awards, appointments, indices and Uttarakhand rankings — that is why CA here is tagged Must-Know for Uttarakhand/schemes/awards/appointments/Budget/ISRO/sports, High for national government/courts/elections/defence. <b>Polity</b> asks exact Articles and mismatched pairs. <b>Computer</b> asks MS-DOS commands, IPv4, OS functions, full forms — basics, repeated. <b>Uttarakhand GK</b> is the biggest block: dialect words, folk songs/fairs, temples, rivers/prayags, districts, Police Act. <b>Hindi</b> leans on local dialect vocabulary, vakya shuddhi, sandhi/samas, tippan-prarupan. Matching and statement questions increased in 2025 (Easy 26 / Medium 45 / Hard 29) vs direct recall in 2022 (Easy 46 / Medium 38 / Hard 16).','वास्तविक 200 प्रश्नों से प्रमाण (2025 प्रश्न 1–40 सामान्य अध्ययन, 41–80 उत्तराखंड GK, 81–100 हिंदी; 2022 में हिंदी पहले, फिर सामान्य अध्ययन, अंत में उत्तराखंड GK): <b>इतिहास</b> तथ्य व व्यक्ति आधारित है — तिथियाँ, व्यक्ति, आंदोलन। <b>समसामयिकी</b> योजनाओं, पुरस्कारों, नियुक्तियों, सूचकांकों व उत्तराखंड रैंकिंग से आती है — इसलिए यहाँ उत्तराखंड/योजना/पुरस्कार/नियुक्ति/बजट/इसरो/खेल Must-Know और राष्ट्रीय सरकार/न्यायालय/चुनाव/रक्षा High टैग हैं। <b>राजव्यवस्था</b> में सटीक अनुच्छेद व बेमेल युग्म। <b>कंप्यूटर</b> में MS-DOS कमांड, IPv4, OS कार्य, पूर्ण रूप — मूलभूत, दोहराए जाने वाले। <b>उत्तराखंड GK</b> सबसे बड़ा खंड: बोली शब्द, लोकगीत/मेले, मंदिर, नदियाँ/प्रयाग, जिले, पुलिस अधिनियम। <b>हिंदी</b> में स्थानीय बोली शब्दावली, वाक्य शुद्धि, संधि/समास, टिप्पण-प्रारूपण। 2025 में सुमेलन व कथन प्रश्न बढ़े (सरल 26 / मध्यम 45 / कठिन 29), 2022 में सीधा स्मरण अधिक था (सरल 46 / मध्यम 38 / कठिन 16)।')}</p></div>
 <div class="card" style="margin-top:18px"><h3>${L('Cutoff / Marks Context','कट-ऑफ / अंक संदर्भ')}</h3><p style="line-height:1.7">${esc(p.cutoff)}</p>
 <p style="line-height:1.7">${esc(p.keyNote)}</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
 <button class="btn btn-orange" onclick="startPyqOmr('${p.id}')">${L('Attempt Full 100Q OMR','पूर्ण 100 प्रश्न OMR हल करें')} →</button>
 <a class="btn btn-blue" target="_blank" rel="noopener" href="${p.src}">${L('Open Source Paper','स्रोत प्रश्न-पत्र खोलें')} ↗</a>
 ${p.srcHi?`<a class="btn btn-ghost" target="_blank" rel="noopener" href="${p.srcHi}">${L('Hindi Q1–20 Source','हिंदी प्रश्न 1–20 स्रोत')} ↗</a>`:''}</div>
 <p class="sub" style="margin-top:10px">${L('Source','स्रोत')}: ${esc(p.srcName)} — ${esc(p.src)}</p></div>`;
}
function pyqHTML2(){const p=pyqPapers().find(x=>x.id===pyqPaper);return p?pyqBreakdownHTML(p):pyqListHTML()}
/* ---- Attemptable full 100Q OMR: 2025 (official revised key) + 2022 (extracted Q21-100) ---- */
function pyqKey2025(){const k={};const m=(pyqPapers()[0].keyNote||'').match(/(\d+):(DELETE|B&C|[A-D])/g)||[];m.forEach(x=>{const[a,b]=x.split(':');k[+a]=b});return k}
function startPyqOmr(id){id=id||'p2022';const saved=JSON.parse(localStorage.getItem('uksssc_pyq_omr_'+id)||'null');
 pyqOmr=saved&&saved.ans?saved:{paper:id,ans:{},done:false,started:Date.now()};pyqOmr.paper=id;omrFilter='all';
 view='pyqomr';render();window.scrollTo(0,0)}
function omrSave(){localStorage.setItem('uksssc_pyq_omr_'+pyqOmr.paper,JSON.stringify(pyqOmr))}
function omrPick(n,letter){if(pyqOmr.done)return;if(pyqOmr.ans[n]===letter)delete pyqOmr.ans[n];else pyqOmr.ans[n]=letter;omrSave();render()}
function omrSubmit(){pyqOmr.done=true;omrSave();render();window.scrollTo(0,0)}
function omrReset(){pyqOmr={paper:pyqOmr.paper,ans:{},done:false,started:Date.now()};omrSave();render()}
function pyqOmrHTML(){
 const p=pyqPapers().find(x=>x.id===(pyqOmr.paper||'p2022'))||pyqPapers()[1];
 const is25=p.id==='p2025';const key25=is25?pyqKey2025():null;
 const keyOf=n=>is25?key25[n]:(n>=21?p.omr.answers[n-21]:null);
 const flagged=new Set(is25?[]:p.omr.flagged);
 const secOf=n=>is25?(n<=40?L('GS','सामान्य अध्ययन'):n<=80?L('UK GK','उत्तराखण्ड GK'):L('Hindi','हिंदी')):(n<=20?L('Hindi','हिंदी'):n<=60?L('GS','सामान्य अध्ययन'):L('UK GK','उत्तराखण्ड GK'));
 const stateOf=n=>{const k=keyOf(n),mine=pyqOmr.ans[n];if(k==='DELETE')return'delete';if(!k||flagged.has(n))return'flag';if(!mine)return'blank';return(k.split('&').includes(mine))?'right':'wrong'};
 const rows=Array.from({length:100},(_,i)=>i+1).map(n=>{const k=keyOf(n),mine=pyqOmr.ans[n],st=pyqOmr.done?stateOf(n):'';
  if(pyqOmr.done&&omrFilter!=='all'&&omrFilter!==st)return'';
  return `<div class="omrrow ${st}"><b class="omrn">${n}</b><span class="sub omrsec">${secOf(n)}</span>
   <span class="omrbubbles">${'ABCD'.split('').map(ch=>`<button class="omrb ${mine===ch?'sel':''} ${pyqOmr.done&&k&&k.split('&').includes(ch)?'key':''}" ${pyqOmr.done?'disabled':''} onclick="omrPick(${n},'${ch}')" aria-label="Q${n} ${ch}">${ch}</button>`).join('')}</span>
   ${k==='DELETE'?srcBadge(L('DELETE — cancelled, not scored','निरस्त — मूल्यांकन नहीं'),'src-warn'):flagged.has(n)?srcBadge(L('unverified answer','असत्यापित उत्तर'),'src-warn'):!k?srcBadge(L('key not extracted — not scored','कुंजी नहीं निकाली — मूल्यांकन नहीं'),'src-warn'):''}
   ${pyqOmr.done?`<span class="sub omrtopic">${is25?'':esc(p.omr.topics[n-21]||'')} • ${L('key','कुंजी')} ${k||'—'}${mine?' • '+L('you','आप')+' '+mine:''}</span>`:''}</div>`}).join('');
 let result='';
 if(pyqOmr.done){let right=0,wrong=0,skip=0,scored=0;
  for(let n=1;n<=100;n++){const st=stateOf(n);if(st==='delete'||st==='flag')continue;scored++;if(st==='right')right++;else if(st==='wrong')wrong++;else skip++}
  const score=right-wrong*0.25;
  result=`<div class="card" style="margin:18px 0"><h3>${L('Your OMR Result','आपका OMR परिणाम')}</h3>
   <div class="stats3"><div><b>${score.toFixed(2)}</b><small>${L('score of','अंक, कुल')} ${scored} ${L('scored questions','मूल्यांकित प्रश्न')} (+1 / −0.25)</small></div>
   <div><b>${right}</b><small>${L('correct','सही')}</small></div><div><b>${wrong}</b><small>${L('wrong','गलत')}</small></div><div><b>${skip}</b><small>${L('blank','रिक्त')}</small></div></div>
   <p class="sub" style="line-height:1.65;margin-top:12px">${is25?L('Scored with official REVISED final key Set A (29 Dec 2025): 4 DELETE questions excluded, Q89 B&C both correct. Question text at source paper.','आधिकारिक संशोधित अंतिम कुंजी सेट A (29 दिसंबर 2025) से मूल्यांकन: 4 निरस्त प्रश्न बाहर, प्रश्न 89 B व C दोनों सही। प्रश्न-पाठ स्रोत प्रश्न-पत्र पर है।'):L('Full 100 attemptable. Scoring: Q21–100 extracted key, Q72/Q86 excluded (unverified), Q1–20 Hindi key not extracted so not scored — labelled per row.','पूर्ण 100 हल योग्य। मूल्यांकन: प्रश्न 21–100 निकाली कुंजी, प्रश्न 72/86 बाहर (असत्यापित), प्रश्न 1–20 हिंदी कुंजी नहीं निकाली अतः मूल्यांकन नहीं — हर पंक्ति में चिह्नित।')}</p>
   <div class="revtabs">${[['all',L('All','सभी')],['right','✓ '+L('Correct','सही')],['wrong','✗ '+L('Wrong','गलत')],['blank','— '+L('Skipped','छोड़े गए')]].map(([k,lb])=>`<button class="revtab ${k==='right'?'correct':k==='wrong'?'wrong':k==='blank'?'skipped':''} ${omrFilter===k?'on':''}" onclick="omrFilter='${k}';render()">${lb}</button>`).join('')}</div>
   <button class="btn btn-ghost" onclick="omrReset()">${L('Reset OMR Sheet','OMR उत्तर-पत्रक रीसेट करें')}</button></div>`}
 const answered=Object.keys(pyqOmr.ans).length;
 const submitBtn=pyqOmr.done?'':`<button class="btn btn-orange" onclick="appConfirm(L('Submit OMR sheet? Answers cannot be changed after submission.','OMR उत्तर-पत्रक जमा करें? जमा करने के बाद उत्तर बदले नहीं जा सकेंगे।'),omrSubmit,'📝')">${L('Submit OMR','OMR जमा करें')} (${answered}/100)</button>`;
 return `<button class="btn btn-ghost" onclick="go('pyq')">← ${t('pyq')}</button>
 <h1 style="margin-top:16px">${L('OMR Attempt','OMR प्रयास')} — ${esc(p.exam)} (${esc(p.dateLabel)})</h1>
 <p class="sub" style="max-width:880px;line-height:1.65">${L('Full 100 questions attemptable here. Question text is at the source paper — open it in a new tab, solve, mark A–D here. +1 / −0.25, suggested 120 minutes. Answers saved in this browser per paper.','पूर्ण 100 प्रश्न यहाँ हल योग्य। प्रश्न-पाठ स्रोत प्रश्न-पत्र पर है — नए टैब में खोलें, हल करें, यहाँ A–D चिह्नित करें। +1 / −0.25, सुझाया समय 120 मिनट। उत्तर प्रति प्रश्न-पत्र इस ब्राउज़र में सुरक्षित।')}</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0">
  <a class="btn btn-blue" target="_blank" rel="noopener" href="${p.src}">${L('Open Source Paper (100Q)','स्रोत प्रश्न-पत्र खोलें (100 प्रश्न)')} ↗</a>
  ${p.srcHi?`<a class="btn btn-ghost" target="_blank" rel="noopener" href="${p.srcHi}">${L('Hindi Q1–20 Source','हिंदी प्रश्न 1–20 स्रोत')} ↗</a>`:''}
  <button class="btn btn-ghost" onclick="pyqPaper='${p.id}';go('pyq')">${L('Paper Breakdown','प्रश्न-पत्र विश्लेषण')}</button>${submitBtn}</div>
 ${result}<div class="card omrsheet">${rows}</div>
 ${submitBtn?`<div style="margin-top:16px">${submitBtn}</div>`:''}`;
}

/* ---- Official Guidelines, Advt 84/UKSSSC/2026 ---- */
const SRC_OFFICIAL='https://ukssscrecruitment.in/UKSSSC_PAGES/Instructions.aspx';
const SRC_ADV_PDF='https://ukssscrecruitment.in/PDF_Documents/Adv_84.pdf';
function srcLine(label,url){return `<p class="sub srcline">${srcBadge(label,label.startsWith('Official')||label.startsWith('आधिकारिक')?'src-official':'src-third')} <a target="_blank" rel="noopener" href="${url}">${esc(url)} ↗</a></p>`}
function gTable(head,rows){return `<div class="tablewrap"><table class="gtable"><thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
let gOpen={glance:true};
function gCard(id,title,inner){return `<section class="card gcard ${gOpen[id]?'open':''}" id="g-${id}"><button class="ghead" onclick="gOpen['${id}']=!gOpen['${id}'];render()"><h3>${esc(title)}</h3><span class="chev">›</span></button><div class="gbody" style="margin-top:14px">${inner}</div></section>`}
function guideHTML(){
 const off=L('Official-verified','आधिकारिक सत्यापित'),third=L('Third-party (reports official advertisement)','तृतीय-पक्ष (आधिकारिक विज्ञापन रिपोर्ट)');
 const glance=gCard('glance',L('At a Glance — Advt 84/UKSSSC/2026','एक नज़र में — विज्ञापन 84/UKSSSC/2026'),
  `<div class="glancegrid">
   <div><b>1,684</b><span>${L('total posts (was 1,694; Secretariat Guard 54 → 44, 16 Dec 2026)','कुल पद (पहले 1,694; सचिवालय रक्षक 54 → 44, 16 दिसंबर 2026)')}</span></div>
   <div><b>${L('Class 12','कक्षा 12')}</b><span>${L('Intermediate pass, all posts','इंटरमीडिएट उत्तीर्ण, सभी पद')}</span></div>
   <div><b>₹21,700–69,100</b><span>${L('Level-3 pay, all 11 posts','लेवल-3 वेतन, सभी 11 पद')}</span></div>
   <div><b>8–30 Dec 2026</b><span>${L('application window on portal','पोर्टल पर आवेदन अवधि')}</span></div>
   <div><b>${L('4 Apr 2027','4 अप्रैल 2027')}</b><span>${L('written exam (tentative)','लिखित परीक्षा (संभावित)')}</span></div>
   <div><b>25% + 75%</b><span>${L('final merit: PET + written','अंतिम मेधा: PET + लिखित')}</span></div></div>
  <p style="line-height:1.65">${L('वर्दीधारी सिपाही (समूह ‘ग’) — Direct Recruitment Group C, Uttarakhand Subordinate Service Selection Commission (UKSSSC). Selection: Stage 1 PST + PET (100 marks) → Stage 2 written (100 marks) → document verification + medical.','वर्दीधारी सिपाही (समूह ‘ग’) — सीधी भर्ती समूह ग, उत्तराखण्ड अधीनस्थ सेवा चयन आयोग (UKSSSC)। चयन: चरण 1 PST + PET (100 अंक) → चरण 2 लिखित (100 अंक) → अभिलेख सत्यापन + चिकित्सा परीक्षण।')}</p>
  ${srcLine(off+': '+L('portal lists Advt 84, 08/12/2026–30/12/2026','पोर्टल पर विज्ञापन 84, 08/12/2026–30/12/2026'),SRC_OFFICIAL)}
  ${srcLine(third+': '+L('posts, pay, merit','पद, वेतन, मेधा'),'https://nvshq.org/uksssc-recruitment-2026-uniformed-group-c/')}
  <p class="sub" style="line-height:1.65">${L('Labelling rule on this page: “official-verified” only where the official page text itself was read; everything from the scanned Hindi advertisement PDF is third-party-reported until you verify it in the PDF.','इस पृष्ठ पर लेबल नियम: “आधिकारिक सत्यापित” केवल वहाँ जहाँ आधिकारिक पृष्ठ का पाठ स्वयं पढ़ा गया; स्कैन किए गए हिंदी विज्ञापन PDF की हर जानकारी PDF में सत्यापन तक तृतीय-पक्ष रिपोर्ट है।')} <a target="_blank" rel="noopener" href="${SRC_ADV_PDF}">${L('Official advertisement PDF','आधिकारिक विज्ञापन PDF')} ↗</a></p>`);
 const dates=gCard('dates',L('Dates Timeline','तिथि समय-रेखा'),
  gTable([L('Event','घटना'),L('Date','तिथि'),L('Source','स्रोत')],[
   [L('Advertisement published','विज्ञापन प्रकाशित'),'17 Nov 2026',third],
   [L('Original application window','मूल आवेदन अवधि'),'25 Nov – 25 Dec 2026',third],
   [L('Corrigendum No. 2903 — Forest Guard / Special Tiger Guard age 18–28; dates revised','शुद्धिपत्र सं. 2903 — वन आरक्षी / विशेष बाघ रक्षक आयु 18–28; तिथियाँ संशोधित'),'4 Dec 2026',third],
   [`<b>${L('Revised application window','संशोधित आवेदन अवधि')}</b>`,'<b>8–30 Dec 2026</b>',off],
   [L('Corrigendum No. 3011 — Secretariat Guard 54 → 44, total 1,694 → 1,684','शुद्धिपत्र सं. 3011 — सचिवालय रक्षक 54 → 44, कुल 1,694 → 1,684'),'16 Dec 2026',third],
   [L('Correction window (one opportunity, existing applications)','संशोधन अवधि (एक अवसर, विद्यमान आवेदन)'),'31 Dec 2026 – 2 Jan 2027',third],
   [L('PST / PET','PST / PET'),L('tentatively from 15 Feb 2027','संभावित 15 फ़रवरी 2027 से'),third],
   [L('Written exam','लिखित परीक्षा'),L('4 Apr 2027 (tentative)','4 अप्रैल 2027 (संभावित)'),third],
   [L('Admit card / DV / medical / result dates','प्रवेश-पत्र / अभिलेख सत्यापन / चिकित्सा / परिणाम तिथियाँ'),L('not found — admit card by download only, nothing by post','नहीं मिलीं — प्रवेश-पत्र केवल डाउनलोड से, डाक से कुछ नहीं'),L('Not found','नहीं मिला')]])+
  `<p class="warnbox">${L('⚠ Scope conflict: the portal shows one window for Advt 84 (8–30 Dec). Some third-party pages say the 4 Dec corrigendum revised dates only for Forest Guard / Special Tiger Guard, with other posts closing 25 Dec. Post-wise scope is not official-verified here — check the corrigendum / Important Dates page before relying on “all posts till 30 Dec”.','⚠ दायरा विरोधाभास: पोर्टल विज्ञापन 84 हेतु एक अवधि दिखाता है (8–30 दिसंबर)। कुछ तृतीय-पक्ष पृष्ठ कहते हैं कि 4 दिसंबर शुद्धिपत्र ने केवल वन आरक्षी / विशेष बाघ रक्षक की तिथियाँ बदलीं, अन्य पद 25 दिसंबर को बंद हुए। पदवार दायरा यहाँ आधिकारिक सत्यापित नहीं है — “सभी पद 30 दिसंबर तक” मानने से पहले शुद्धिपत्र / महत्वपूर्ण तिथियाँ पृष्ठ देखें।')}</p>`+
  srcLine(off,SRC_OFFICIAL)+srcLine(third,'https://jobcareerupdates.in/blog/uksssc-constable-recruitment-2026/'));
 const posts=gCard('posts',L('Posts — 1,684 Vacancies','पद — 1,684 रिक्तियाँ'),
  gTable([L('Post','पद'),L('Posts','पद संख्या'),L('Age (1 Jul 2026)','आयु (1 जुलाई 2026)')],[
   [L('District Police Constable (Male)','जिला पुलिस कांस्टेबल (पुरुष)'),'464','18–25'],
   [L('PAC/IRB Constable (Male)','PAC/IRB कांस्टेबल (पुरुष)'),'284','18–25'],
   [L('District Police Constable (Female)','जिला पुलिस कांस्टेबल (महिला)'),'238','18–25'],
   [L('Fireman (Male/Female)','अग्निशमन कर्मी (पुरुष/महिला)'),'201','18–25'],
   [L('Forest Guard (Van Arakshi)','वन आरक्षी'),'171',L('18–28 (revised)','18–28 (संशोधित)')],
   [L('Special Tiger Guard','विशेष बाघ रक्षक'),'75',L('18–28 (revised)','18–28 (संशोधित)')],
   [L('Jail Warder (Male)','बंदी रक्षक (पुरुष)'),'117','21–35'],
   [L('Female Jail Warder','महिला बंदी रक्षक'),'27','21–35'],
   [L('Secretariat Guard','सचिवालय रक्षक'),L('44 (revised from 54)','44 (54 से संशोधित)'),'18–30'],
   [L('Excise Constable (Abkari Sipahi)','आबकारी सिपाही'),'45','18–35'],
   [L('Transport Constable (Parivahan Arakshi)','परिवहन आरक्षी'),'18','18–30'],
   [`<b>${L('Total','कुल')}</b>`,'<b>1,684</b>','']])+
  `<p style="line-height:1.65">${L('Police constable subtotal 986 (464 + 284 + 238). Pay Level-3 ₹21,700–69,100 for all posts. Vacancy numbers can change if departments revise requisitions.','पुलिस कांस्टेबल उप-कुल 986 (464 + 284 + 238)। सभी पदों हेतु लेवल-3 वेतन ₹21,700–69,100। विभाग अधियाचना संशोधित करें तो रिक्तियाँ बदल सकती हैं।')}</p>`+
  `<h4>${L('Reservation','आरक्षण')}</h4><p style="line-height:1.7">${L('Vertical: SC 19% • ST 4% • OBC 14% • EWS 10% • Unreserved remainder (roster-based). Horizontal: Uttarakhand women 30% • ex-servicemen 5% • freedom-fighter dependents 2% • Divyang 4% • orphans 5% • skilled sportspersons 4% • statehood agitators/dependents 10% • Home Guards 5%. Benefit only if claimed in the form with the correct certificate; OBC certificate valid 3 years and valid on the last application date.','ऊर्ध्वाधर: SC 19% • ST 4% • OBC 14% • EWS 10% • अनारक्षित शेष (रोस्टर आधारित)। क्षैतिज: उत्तराखण्ड महिलाएँ 30% • भूतपूर्व सैनिक 5% • स्वतंत्रता सेनानी आश्रित 2% • दिव्यांग 4% • अनाथ 5% • कुशल खिलाड़ी 4% • राज्य आंदोलनकारी/आश्रित 10% • होम गार्ड 5%। लाभ केवल तभी जब फ़ॉर्म में सही प्रमाण-पत्र सहित दावा हो; OBC प्रमाण-पत्र 3 वर्ष वैध व अंतिम आवेदन तिथि पर वैध हो।')}</p>`+
  srcLine(third,'https://nvshq.org/uksssc-recruitment-2026-uniformed-group-c/'));
 const elig=gCard('eligibility',L('Eligibility + Fee','पात्रता + शुल्क'),
  gTable([L('Criterion','मानदंड'),L('Rule','नियम')],[
   [L('Education','शिक्षा'),L('Intermediate (Class 12) pass or equivalent, all posts','इंटरमीडिएट (कक्षा 12) उत्तीर्ण या समकक्ष, सभी पद')],
   [L('Age counted on','आयु गणना तिथि'),'1 Jul 2026'],
   [L('Preference (other things equal)','वरीयता (अन्य बातें समान हों तो)'),L('2 years Territorial Army service OR NCC ‘B’/‘C’ certificate (not compulsory)','2 वर्ष प्रादेशिक सेना सेवा या NCC ‘B’/‘C’ प्रमाण-पत्र (अनिवार्य नहीं)')],
   [L('Uttarakhand link (any one route, clause 11 as reported)','उत्तराखण्ड संबंध (कोई एक मार्ग, धारा 11 रिपोर्ट अनुसार)'),L('(a) employment-exchange registration in Uttarakhand, OR (b) domicile/permanent residence certificate, OR (c) High School + Intermediate from recognised institutions in Uttarakhand','(क) उत्तराखण्ड में सेवायोजन पंजीकरण, या (ख) मूल निवास/स्थायी निवास प्रमाण-पत्र, या (ग) उत्तराखण्ड के मान्यता-प्राप्त संस्थानों से हाई स्कूल + इंटरमीडिएट')],
   [L('Service bond','सेवा बंध-पत्र'),L('Police Constable, PAC/IRB, Fireman: 5-year bond from start of training; early leaving → repay training cost + stipend/pay','पुलिस कांस्टेबल, PAC/IRB, अग्निशमन कर्मी: प्रशिक्षण प्रारंभ से 5 वर्ष का बंध-पत्र; शीघ्र छोड़ने पर प्रशिक्षण व्यय + वृत्तिका/वेतन वापसी')]])+
  `<p class="warnbox">${L('⚠ Wording conflict: some pages phrase the Uttarakhand condition as all three (domicile AND exchange AND Uttarakhand schooling), others as any-one route. Verify clause 11 in the official PDF.','⚠ शब्दावली विरोधाभास: कुछ पृष्ठ उत्तराखण्ड शर्त को तीनों (मूल निवास व सेवायोजन व उत्तराखण्ड शिक्षा) कहते हैं, अन्य कोई-एक मार्ग। आधिकारिक PDF में धारा 11 सत्यापित करें।')}</p>`+
  `<h4>${L('Age relaxation (upper limit)','आयु छूट (अधिकतम सीमा)')}</h4><p style="line-height:1.7">${L('Uttarakhand SC/ST/OBC +5 years • Divyang +10 • freedom-fighter dependents +5 • ex-servicemen: service period deducted, eligible if result ≤3 years over limit • Home Guards (3 years regular service, District Police & PAC/IRB only) +5.','उत्तराखण्ड SC/ST/OBC +5 वर्ष • दिव्यांग +10 • स्वतंत्रता सेनानी आश्रित +5 • भूतपूर्व सैनिक: सेवा अवधि घटाकर, परिणाम सीमा से ≤3 वर्ष अधिक हो तो पात्र • होम गार्ड (3 वर्ष नियमित सेवा, केवल जिला पुलिस व PAC/IRB) +5।')}</p>`+
  `<h4>${L('Application fee','आवेदन शुल्क')}</h4>`+
  gTable([L('Category','वर्ग'),L('Fee','शुल्क')],[
   [L('Unreserved / Uttarakhand OBC','अनारक्षित / उत्तराखण्ड OBC'),'₹300'],
   [L('Uttarakhand SC / ST / EWS','उत्तराखण्ड SC / ST / EWS'),'₹150'],
   [L('Uttarakhand Divyang (PwD)','उत्तराखण्ड दिव्यांग'),'₹150'],
   [L('Orphan candidates','अनाथ अभ्यर्थी'),L('Nil','शून्य')]])+
  `<p style="line-height:1.65">${L('Online payment only (card / net banking / UPI). One application per post — more than one cancels all. Correction window: name, parents’ names, age and exam centre cannot be changed.','केवल ऑनलाइन भुगतान (कार्ड / नेट बैंकिंग / UPI)। प्रति पद एक आवेदन — एक से अधिक होने पर सभी निरस्त। संशोधन अवधि: नाम, माता-पिता के नाम, आयु व परीक्षा केंद्र नहीं बदले जा सकते।')}</p>`+
  srcLine(third,'https://www.dekhojobupdate.in/2026/12/uksssc-constable-recruitment-2026'));
 const pst=gCard('pst',L('PST — Physical Standard Test (qualifying, no marks)','PST — शारीरिक मानक परीक्षण (योग्यता मात्र, अंक नहीं)'),
  `<h4>${L('Police, PAC/IRB, Fireman, Jail Warder, Secretariat Guard, Excise, Transport','पुलिस, PAC/IRB, अग्निशमन कर्मी, बंदी रक्षक, सचिवालय रक्षक, आबकारी, परिवहन')}</h4>`+
  gTable([L('Standard','मानक'),L('General / SC / OBC','सामान्य / SC / OBC'),'ST',L('Hill area','पर्वतीय क्षेत्र')],[
   [L('Height — Male','ऊँचाई — पुरुष'),'<b>165 cm</b>','157.5 cm','160 cm'],
   [L('Height — Female','ऊँचाई — महिला'),'<b>152 cm</b>','147 cm','147 cm'],
   [L('Chest — Male (unexpanded / expanded)','छाती — पुरुष (बिना फुलाए / फुलाकर)'),'<b>78.8 / 83.8 cm</b> '+L('(5 cm expansion)','(5 cm विस्तार)'),'76.5 / 81.5 cm','76.5 / 81.5 cm'],
   [L('Weight — Female','वज़न — महिला'),L('minimum 45 kg','न्यूनतम 45 kg'),L('minimum 45 kg','न्यूनतम 45 kg'),L('minimum 45 kg','न्यूनतम 45 kg')],
   [L('Chest — Female','छाती — महिला'),L('no chest standard','कोई छाती मानक नहीं'),'—','—']])+
  `<h4>${L('Forest Guard & Special Tiger Guard','वन आरक्षी व विशेष बाघ रक्षक')}</h4>`+
  gTable([L('Standard','मानक'),L('General / SC / OBC','सामान्य / SC / OBC'),L('ST / Hill area','ST / पर्वतीय क्षेत्र')],[
   [L('Height — Male','ऊँचाई — पुरुष'),'163 cm','152 cm'],
   [L('Height — Female','ऊँचाई — महिला'),'150 cm','145 cm'],
   [L('Chest — Male (unexpanded / expanded)','छाती — पुरुष (बिना फुलाए / फुलाकर)'),'78.8 / 83.8 cm','76.5 / 81.5 cm'],
   [L('Weight — Female','वज़न — महिला'),L('minimum 45 kg','न्यूनतम 45 kg'),L('minimum 45 kg','न्यूनतम 45 kg')]])+
  `<p class="sub" style="line-height:1.65">${L('One source reports a Fireman expanded-chest variant (84.3 cm general / 82 cm ST-hill) — uncorroborated; verify in the official PDF. Male weight standard: not found.','एक स्रोत अग्निशमन कर्मी फुली छाती भिन्न बताता है (84.3 cm सामान्य / 82 cm ST-पर्वतीय) — अपुष्ट; आधिकारिक PDF में सत्यापित करें। पुरुष वज़न मानक: नहीं मिला।')}</p>`+
  srcLine(third,'https://dailyjobindia.in/uksssc-constable-syllabus-2026/'));
 const petBand=(rows)=>rows.map(r=>`<div class="petrow"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('');
 const pet=gCard('pet',L('PET — Physical Efficiency Test (100 marks, scoring)','PET — शारीरिक दक्षता परीक्षण (100 अंक, अंक-आधारित)'),
  `<p class="warnbox">${L('Participate in every event and reach the minimum marks in each event — failing the minimum in even one event disqualifies you, regardless of total.','प्रत्येक स्पर्धा में भाग लें व प्रत्येक में न्यूनतम अंक पाएँ — एक भी स्पर्धा में न्यूनतम से कम होने पर कुल अंक चाहे जो हों, अयोग्य होंगे।')}</p>`+
  gTable([L('Post group','पद समूह'),L('Male events (max)','पुरुष स्पर्धाएँ (अधिकतम)'),L('Female events (max)','महिला स्पर्धाएँ (अधिकतम)')],[
   [L('Police, PAC/IRB, Jail Warder, Secretariat Guard, Excise, Transport','पुलिस, PAC/IRB, बंदी रक्षक, सचिवालय रक्षक, आबकारी, परिवहन'),
    L('Ball throw 20 + Long jump 20 + Chin-ups 20 + 5 km run 40 = 100','गेंद फेंक 20 + लंबी कूद 20 + चिन-अप 20 + 5 km दौड़ 40 = 100'),
    L('Ball throw 20 + Long jump 20 + Shuttle 25×4 m 30 + 2 km run 30 = 100','गेंद फेंक 20 + लंबी कूद 20 + शटल 25×4 m 30 + 2 km दौड़ 30 = 100')],
   [L('Fireman','अग्निशमन कर्मी'),
    L('Ball throw 20 + Long jump 20 + Chin-ups 20 + 90 m with 65 kg 20 + Rope climb 20 = 100','गेंद फेंक 20 + लंबी कूद 20 + चिन-अप 20 + 65 kg सहित 90 m 20 + रस्सी चढ़ाई 20 = 100'),
    L('Ball throw 20 + Long jump 20 + Shuttle 30 + 90 m with 45 kg 20 + Rope climb 10 = 100','गेंद फेंक 20 + लंबी कूद 20 + शटल 30 + 45 kg सहित 90 m 20 + रस्सी चढ़ाई 10 = 100')],
   [L('Forest Guard, Special Tiger Guard','वन आरक्षी, विशेष बाघ रक्षक'),
    L('Ball throw 20 + Long jump 20 + Chin-ups 20 + 25 km in 4 hrs 40 = 100','गेंद फेंक 20 + लंबी कूद 20 + चिन-अप 20 + 4 घंटे में 25 km 40 = 100'),
    L('Ball throw 20 + Long jump 20 + Shuttle 30 + 14 km in 4 hrs 30 = 100','गेंद फेंक 20 + लंबी कूद 20 + शटल 30 + 4 घंटे में 14 km 30 = 100')]])+
  `<h4>${L('Marks table — Male','अंक तालिका — पुरुष')}</h4><div class="petgrid">
   <div class="petbox"><b>${L('Cricket ball throw (m) • max 20, min 10','क्रिकेट गेंद फेंक (m) • अधिकतम 20, न्यूनतम 10')}</b>${petBand([['50–54.99','10'],['55–59.99','12'],['60–64.99','14'],['65–69.99','16'],['70+','20']])}</div>
   <div class="petbox"><b>${L('Long jump (ft) • max 20, min 10','लंबी कूद (ft) • अधिकतम 20, न्यूनतम 10')}</b>${petBand([['13–13.99','10'],['14–14.99','12'],['15–15.99','14'],['16–16.99','16'],['17–17.99','18'],['18+','20']])}</div>
   <div class="petbox"><b>${L('Chin-ups (count) • max 20, min 10','चिन-अप (संख्या) • अधिकतम 20, न्यूनतम 10')}</b>${petBand([['5','10'],['6','12'],['7','14'],['8','16'],['9','18'],['10','20']])}</div>
   <div class="petbox"><b>${L('5 km run/walk (min:sec) • max 40, min 24','5 km दौड़/पैदल (मिनट:सेकंड) • अधिकतम 40, न्यूनतम 24')}</b>${petBand([['32:00–34:00','24'],['30:00–31:59','28'],['28:00–29:59','32'],['24:00–27:59','36'],['21:00–23:59','40']])}</div></div>
  <h4>${L('Marks table — Female','अंक तालिका — महिला')}</h4><div class="petgrid">
   <div class="petbox"><b>${L('Cricket ball throw (m) • max 20, min 10','क्रिकेट गेंद फेंक (m) • अधिकतम 20, न्यूनतम 10')}</b>${petBand([['16–19.99','10'],['20–23.99','12'],['24–27.99','14'],['28–31.99','16'],['32+','20']])}</div>
   <div class="petbox"><b>${L('Long jump (ft) • max 20, min 10','लंबी कूद (ft) • अधिकतम 20, न्यूनतम 10')}</b>${petBand([['8–8.99','10'],['9–9.99','12'],['10–10.99','14'],['11–11.99','16'],['12–12.99','18'],['13+','20']])}</div>
   <div class="petbox"><b>${L('2 km run/walk (min:sec) • max 30, min 15','2 km दौड़/पैदल (मिनट:सेकंड) • अधिकतम 30, न्यूनतम 15')}</b>${petBand([['15:00–17:00','15'],['14:00–14:59','18'],['13:00–13:59','21'],['12:00–12:59','24'],['11:00–11:59','26'],['10:00–10:59','30']])}</div>
   <div class="petbox"><b>${L('Shuttle race 25 m × 4 (sec) • max 30, min 15','शटल दौड़ 25 m × 4 (सेकंड) • अधिकतम 30, न्यूनतम 15')}</b>${petBand([['30','15'],['29','18'],['28','21'],['27','24'],['26','30']])}</div></div>
  <p class="sub" style="line-height:1.65">${L('⚠ Shuttle conflict: one page reports the female minimum as 15 marks at 33–35 sec, against 30 sec → 15 in multiple pages (used here). Verify in the official PDF. Ball-throw scale jumps 16 → 20 at the top band (no 18) in all sources read.','⚠ शटल विरोधाभास: एक पृष्ठ महिला न्यूनतम 33–35 सेकंड पर 15 अंक बताता है, जबकि कई पृष्ठों में 30 सेकंड → 15 है (यहाँ वही लिया गया)। आधिकारिक PDF में सत्यापित करें। गेंद फेंक पैमाना शीर्ष पर 16 → 20 जाता है (18 नहीं) सभी स्रोतों में।')}</p>
  <h4>${L('Fireman-specific events','अग्निशमन कर्मी विशेष स्पर्धाएँ')}</h4>`+
  gTable([L('Event','स्पर्धा'),L('Male','पुरुष'),L('Female','महिला')],[
   [L('90 m run with weight (sec → marks), max 20, min 10','वज़न सहित 90 m दौड़ (सेकंड → अंक), अधिकतम 20, न्यूनतम 10'),
    L('65 kg: 65–69 → 10 • 60–64 → 12 • 55–59 → 14 • 50–54 → 16 • 45–49 → 18 • 40–44 → 20','65 kg: 65–69 → 10 • 60–64 → 12 • 55–59 → 14 • 50–54 → 16 • 45–49 → 18 • 40–44 → 20'),
    L('45 kg: same time bands / marks','45 kg: वही समय-खंड / अंक')],
   [L('Rope climbing in 120 sec (ft → marks)','120 सेकंड में रस्सी चढ़ाई (ft → अंक)'),
    L('max 20, min 10: 10–11.99 → 10 • 12–13.99 → 12 • 14–15.99 → 14 • 16–17.99 → 16 • 18–19.99 → 18 • 20+ → 20','अधिकतम 20, न्यूनतम 10: 10–11.99 → 10 • 12–13.99 → 12 • 14–15.99 → 14 • 16–17.99 → 16 • 18–19.99 → 18 • 20+ → 20'),
    L('max 10, min 5: 8–9.99 → 5 • 10–11.99 → 6 • 12–13.99 → 7 • 14–15.99 → 8 • 16–17.99 → 9 • 18+ → 10','अधिकतम 10, न्यूनतम 5: 8–9.99 → 5 • 10–11.99 → 6 • 12–13.99 → 7 • 14–15.99 → 8 • 16–17.99 → 9 • 18+ → 10')]])+
  `<p style="line-height:1.65"><b>${L('Forest / Tiger Guard endurance:','वन / बाघ रक्षक सहनशक्ति:')}</b> ${L('Male 25 km within 4 hours → flat 40 marks. Female 14 km within 4 hours → flat 30 marks. No graded bands reported; partial marks for non-completion: not found.','पुरुष 4 घंटे में 25 km → निश्चित 40 अंक। महिला 4 घंटे में 14 km → निश्चित 30 अंक। क्रमिक खंड रिपोर्ट नहीं; अपूर्ण पर आंशिक अंक: नहीं मिला।')}</p>`+
  srcLine(third,'https://sarkaribuddy.in/uk-police-constable/physical-test'));
 const written=gCard('written',L('Written Examination Pattern','लिखित परीक्षा पैटर्न'),
  gTable([L('Feature','विशेषता'),L('Rule','नियम')],[
   [L('Stage','चरण'),L('Stage 2 — only PST/PET-qualified candidates','चरण 2 — केवल PST/PET उत्तीर्ण अभ्यर्थी')],
   [L('Mode','माध्यम'),L('Offline, OMR answer sheet in triplicate','ऑफ़लाइन, OMR उत्तर-पत्रक तीन प्रतियों में')],
   [L('Questions / marks','प्रश्न / अंक'),L('100 objective MCQs / 100 marks','100 वस्तुनिष्ठ बहुविकल्पीय प्रश्न / 100 अंक')],
   [L('Duration','अवधि'),L('2 hours (120 minutes)','2 घंटे (120 मिनट)')],
   [L('Correct / wrong / blank','सही / गलत / रिक्त'),'<b>+1</b> / <b>−0.25</b> / 0'],
   [L('More than one option marked','एक से अधिक विकल्प चिह्नित'),L('treated as wrong, −0.25 (even if one is correct)','गलत माना जाएगा, −0.25 (एक सही हो तब भी)')],
   [L('Qualifying marks','योग्यता अंक'),L('<b>45%</b> Unreserved, EWS, OBC • <b>35%</b> SC, ST','<b>45%</b> अनारक्षित, EWS, OBC • <b>35%</b> SC, ST')],
   [L('Tentative date','संभावित तिथि'),L('4 April 2027','4 अप्रैल 2027')]])+
  `<h4>${L('OMR rules','OMR नियम')}</h4><p style="line-height:1.7">${L('No whitener / blade / eraser / scratching on the OMR (attracts negative marking). Wrong or missing roll number / booklet series → OMR not evaluated. Three copies: hand original + 2nd copy to the invigilator, keep the 3rd. Question booklet may be taken home. Provisional answer key on the Commission website; online objections at ₹50 per question within the set time. No mobile, camera, calculator or electronic devices in the centre. Reporting time, ID, dress code, centres and paper language: not found — expected on the admit card.','OMR पर व्हाइटनर / ब्लेड / रबड़ / खुरचना वर्जित (ऋणात्मक अंकन)। अनुक्रमांक / पुस्तिका श्रृंखला गलत या अनुपस्थित → OMR मूल्यांकित नहीं। तीन प्रतियाँ: मूल + दूसरी प्रति वीक्षक को दें, तीसरी अपने पास रखें। प्रश्न-पुस्तिका घर ले जा सकते हैं। अनंतिम उत्तर-कुंजी आयोग वेबसाइट पर; निर्धारित समय में ₹50 प्रति प्रश्न ऑनलाइन आपत्ति। केंद्र में मोबाइल, कैमरा, कैलकुलेटर या इलेक्ट्रॉनिक उपकरण वर्जित। रिपोर्टिंग समय, पहचान-पत्र, वेशभूषा, केंद्र व प्रश्न-पत्र भाषा: नहीं मिली — प्रवेश-पत्र पर अपेक्षित।')}</p>`+
  srcLine(third,'https://sarkaribuddy.in/uk-police-constable/exam-pattern'));
 const syllabus=gCard('syllabus',L('Syllabus & Weightage — Read the Caveat','पाठ्यक्रम व भारांश — सावधानी पढ़ें'),
  `<p class="warnbox">${L('The advertisement reportedly defers the syllabus to a separate notice; as of 24 Dec 2026 no separate Advt 84 syllabus was visible on sssc.uk.gov.in. The 20/40/40 split below is third-party only and matches the 2024 pattern — treat it as unconfirmed for Advt 84 until UKSSSC publishes the syllabus. Topic-wise weightage is not official.','विज्ञापन कथित रूप से पाठ्यक्रम अलग सूचना पर छोड़ता है; 24 दिसंबर 2026 तक sssc.uk.gov.in पर विज्ञापन 84 का अलग पाठ्यक्रम नहीं दिखा। नीचे का 20/40/40 विभाजन केवल तृतीय-पक्ष है व 2024 पैटर्न से मेल खाता है — UKSSSC पाठ्यक्रम प्रकाशित करे तब तक विज्ञापन 84 हेतु अपुष्ट मानें। विषयवार भारांश आधिकारिक नहीं है।')}</p>
  <div class="stackbar"><i style="width:20%;background:#16a34a"></i><i style="width:40%;background:#0a4da8"></i><i style="width:40%;background:#f97316"></i></div>
  <div class="legenditem"><span class="dot" style="background:#16a34a"></span><span style="flex:1">${L('General Hindi','सामान्य हिंदी')}</span><b>20</b><span class="sub">20%</span></div>
  <div class="legenditem"><span class="dot" style="background:#0a4da8"></span><span style="flex:1">${L('General Knowledge & General Studies','सामान्य ज्ञान व सामान्य अध्ययन')}</span><b>40</b><span class="sub">40%</span></div>
  <div class="legenditem"><span class="dot" style="background:#f97316"></span><span style="flex:1">${L('Uttarakhand-related General Knowledge','उत्तराखण्ड संबंधी सामान्य ज्ञान')}</span><b>40</b><span class="sub">40%</span></div>
  <p style="line-height:1.65">${L('Selection Rules 2025 (Rule 13, as reported) name the areas — General Hindi, General Knowledge, General Studies, Uttarakhand-related knowledge, General Intelligence Test — with no marks split reported. The real 2025 and 2022 papers both followed Hindi 20 / GS 40 / UK GK 40 (see Previous Papers).','चयन नियम 2025 (नियम 13, रिपोर्ट अनुसार) क्षेत्र बताते हैं — सामान्य हिंदी, सामान्य ज्ञान, सामान्य अध्ययन, उत्तराखण्ड संबंधी ज्ञान, सामान्य बुद्धि परीक्षण — अंक विभाजन रिपोर्ट नहीं। वास्तविक 2025 व 2022 प्रश्न-पत्र दोनों हिंदी 20 / सामान्य अध्ययन 40 / उत्तराखण्ड GK 40 पर थे (पिछले प्रश्न-पत्र देखें)।')}</p>
  <button class="btn btn-blue" onclick="go('pyq')">${L('See Real Paper Breakdowns','वास्तविक प्रश्न-पत्र विश्लेषण देखें')} →</button>`+
  srcLine(third,'https://dailyjobindia.in/uksssc-constable-syllabus-2026/'));
 const merit=gCard('merit',L('Merit, Tie-Break & Medical','मेधा, बराबरी-निर्णय व चिकित्सा'),
  gTable([L('Item','मद'),L('Rule','नियम')],[
   [L('Final merit','अंतिम मेधा'),L('<b>PET 25% weightage + Written 75% weightage</b> (both of 100). Example: PET 80 + Written 60 → 20 + 45 = 65','<b>PET 25% भारांश + लिखित 75% भारांश</b> (दोनों 100 में से)। उदाहरण: PET 80 + लिखित 60 → 20 + 45 = 65')],
   [L('Written gate','लिखित द्वार'),L('Below 45% (UR/EWS/OBC) / 35% (SC/ST) → disqualified regardless of PET','45% (अनारक्षित/EWS/OBC) / 35% (SC/ST) से नीचे → PET चाहे जो हो, अयोग्य')],
   [L('Tie-break','बराबरी-निर्णय'),L('1) higher written marks → 2) older age → 3) Territorial Army / NCC ‘B’/‘C’ preference','1) लिखित अंक अधिक → 2) आयु अधिक → 3) प्रादेशिक सेना / NCC ‘B’/‘C’ वरीयता')],
   [L('Allotment','आवंटन'),L('By merit + post preferences filled in the form','मेधा + फ़ॉर्म में भरी पद वरीयताओं से')],
   [L('Normalisation / waiting list','सामान्यीकरण / प्रतीक्षा सूची'),L('not found','नहीं मिला')]])+
  `<h4>${L('Medical standards','चिकित्सा मानक')}</h4><p style="line-height:1.7">${L('Vision 6/6 in one eye, not below 6/9 in the other, without glasses. Disqualifying: colour blindness, knock knee, flat foot, bow legs, varicose veins (stammering listed in one source). Hearing and distant/near vision checked by the medical board; must be found physically and mentally fit. Detailed parameters (BP, BMI, tattoo, pregnancy, appeal process): not found.','दृष्टि एक आँख में 6/6, दूसरी में 6/9 से नीचे नहीं, बिना चश्मे। अयोग्य करने वाले: वर्णांधता, घुटने टकराना (knock knee), चपटा पैर, धनुषाकार पैर, वैरिकोज़ नसें (एक स्रोत में हकलाहट भी)। श्रवण व दूर/निकट दृष्टि चिकित्सा बोर्ड द्वारा जाँच; शारीरिक व मानसिक रूप से स्वस्थ पाया जाना आवश्यक। विस्तृत मानदंड (BP, BMI, टैटू, गर्भावस्था, अपील प्रक्रिया): नहीं मिले।')}</p>`+
  srcLine(third,'https://www.dekhojobupdate.in/2026/12/uksssc-constable-recruitment-2026'));
 const docItems=[
  L('High School certificate (name / date-of-birth proof)','हाई स्कूल प्रमाण-पत्र (नाम / जन्म-तिथि प्रमाण)'),
  L('Intermediate certificate / marksheet','इंटरमीडिएट प्रमाण-पत्र / अंक-पत्र'),
  L('Aadhaar card — both sides','आधार कार्ड — दोनों पक्ष'),
  L('Category certificate if claimed (SC/ST/OBC/EWS) — OBC valid ≤3 years, valid on last date','वर्ग प्रमाण-पत्र यदि दावा हो (SC/ST/OBC/EWS) — OBC ≤3 वर्ष वैध, अंतिम तिथि पर वैध'),
  L('Horizontal reservation certificate(s) if claimed (women, ex-serviceman, orphan, sportsperson, statehood agitator, Home Guard, Divyang)','क्षैतिज आरक्षण प्रमाण-पत्र यदि दावा हो (महिला, भूतपूर्व सैनिक, अनाथ, खिलाड़ी, राज्य आंदोलनकारी, होम गार्ड, दिव्यांग)'),
  L('Hill-area certificate if claiming PST relaxation','पर्वतीय क्षेत्र प्रमाण-पत्र यदि PST छूट का दावा हो'),
  L('Domicile / permanent residence and/or employment-exchange registration, as applicable','मूल निवास / स्थायी निवास व/या सेवायोजन पंजीकरण, यथालागू'),
  L('NCC ‘B’/‘C’ or Territorial Army proof, if claiming preference','NCC ‘B’/‘C’ या प्रादेशिक सेना प्रमाण, यदि वरीयता का दावा हो'),
  L('Live photograph (camera capture with face detection — not an upload)','लाइव फ़ोटो (चेहरा-पहचान कैमरा कैप्चर — अपलोड नहीं)'),
  L('Signature scan — JPG/JPEG, 150×100 px','हस्ताक्षर स्कैन — JPG/JPEG, 150×100 px'),
  L('Left thumb impression scan — JPG/JPEG, 150×100 px','बाएँ अँगूठे का निशान स्कैन — JPG/JPEG, 150×100 px'),
  L('Application printout + fee receipt (Status: Completed)','आवेदन प्रिंट + शुल्क रसीद (स्थिति: पूर्ण)'),
  L('Admit card(s) — PST/PET and written (downloaded)','प्रवेश-पत्र — PST/PET व लिखित (डाउनलोड किए हुए)'),
  L('NOC from employer, if government/PSU employee','नियोक्ता से अनापत्ति प्रमाण-पत्र, यदि सरकारी/PSU कर्मचारी हों')];
 S.docs=S.docs||{};
 const docs=gCard('documents',L('Documents Checklist','अभिलेख जाँच-सूची'),
  `<p class="sub">${L('Tick as you arrange each document — saved in this browser. Uploads at application stage; originals at document verification. Exact DV photocopy/self-attestation rules: not found beyond this list.','प्रत्येक अभिलेख तैयार होने पर टिक करें — इस ब्राउज़र में सुरक्षित। आवेदन चरण में अपलोड; अभिलेख सत्यापन पर मूल। DV फ़ोटोकॉपी/स्व-प्रमाणन नियम इस सूची से आगे नहीं मिले।')}</p>
  <div class="doclist">${docItems.map((d,i)=>`<label class="chk docchk"><input type="checkbox" ${S.docs[i]?'checked':''} onchange="S.docs[${i}]=this.checked;save();render()"><span>${esc(d)}</span></label>`).join('')}</div>
  <p class="sub" style="margin-top:10px"><b>${Object.values(S.docs).filter(Boolean).length} / ${docItems.length}</b> ${L('ready','तैयार')}</p>`+
  srcLine(third,'https://www.dekhojobupdate.in/2026/12/uksssc-constable-recruitment-2026'));
 const gaps=gCard('gaps',L('Gaps & Conflicts — Not Published as Fact','अंतराल व विरोधाभास — तथ्य के रूप में प्रकाशित नहीं'),
  `<ol class="gaplist">${[
   L('Official PDF contents (36 pp., scanned Hindi) not extractable as text here — PDF-derived facts are third-party-reported.','आधिकारिक PDF सामग्री (36 पृष्ठ, स्कैन हिंदी) यहाँ पाठ रूप में नहीं निकल सकी — PDF-आधारित तथ्य तृतीय-पक्ष रिपोर्ट हैं।'),
   L('4 Dec corrigendum scope: whole Advt 84 vs only Forest/Tiger Guard dates — conflict (see Dates).','4 दिसंबर शुद्धिपत्र दायरा: संपूर्ण विज्ञापन 84 या केवल वन/बाघ रक्षक तिथियाँ — विरोधाभास (तिथियाँ देखें)।'),
   L('Syllabus split Hindi 20 / GS 40 / UK GK 40 — third-party only; advertisement defers syllabus to a separate notice.','पाठ्यक्रम विभाजन हिंदी 20 / सामान्य अध्ययन 40 / उत्तराखण्ड GK 40 — केवल तृतीय-पक्ष; विज्ञापन पाठ्यक्रम अलग सूचना पर छोड़ता है।'),
   L('Topic-wise syllabus & weightage — not found official.','विषयवार पाठ्यक्रम व भारांश — आधिकारिक नहीं मिला।'),
   L('Uttarakhand-link condition: any-one route vs all-three — conflict (see Eligibility).','उत्तराखण्ड संबंध शर्त: कोई-एक मार्ग या तीनों — विरोधाभास (पात्रता देखें)।'),
   L('Female shuttle minimum: 30 sec → 15 vs 33–35 sec → 15 — conflict (see PET).','महिला शटल न्यूनतम: 30 सेकंड → 15 या 33–35 सेकंड → 15 — विरोधाभास (PET देखें)।'),
   L('Fireman expanded chest 84.3/82 cm — single-source, uncorroborated.','अग्निशमन कर्मी फुली छाती 84.3/82 cm — एकल-स्रोत, अपुष्ट।'),
   L('EWS certificate end date after the date revision — not found.','तिथि संशोधन के बाद EWS प्रमाण-पत्र अंतिम तिथि — नहीं मिली।'),
   L('PST/PET exact dates, venues, admit-card dates — not found (one tentative “from 15 Feb 2027”).','PST/PET निश्चित तिथियाँ, स्थान, प्रवेश-पत्र तिथियाँ — नहीं मिलीं (एक संभावित “15 फ़रवरी 2027 से”)।'),
   L('Exam-day reporting time, ID, dress code, centres, paper language — not found.','परीक्षा-दिवस रिपोर्टिंग समय, पहचान-पत्र, वेशभूषा, केंद्र, प्रश्न-पत्र भाषा — नहीं मिले।'),
   L('Male weight standard; detailed medical parameters; medical appeal — not found.','पुरुष वज़न मानक; विस्तृत चिकित्सा मानदंड; चिकित्सा अपील — नहीं मिले।'),
   L('Normalisation, waiting list, DV photocopy rules — not found.','सामान्यीकरण, प्रतीक्षा सूची, DV फ़ोटोकॉपी नियम — नहीं मिले।'),
   L('Nationality / marital / other eligibility clauses — not found in sources read.','राष्ट्रीयता / वैवाहिक / अन्य पात्रता धाराएँ — पढ़े गए स्रोतों में नहीं मिलीं।')
  ].map(g=>`<li>${esc(g)}</li>`).join('')}</ol>`);
 const sources=gCard('sources',L('Source Index','स्रोत सूची'),
  `<h4>${L('Official','आधिकारिक')}</h4><ul class="srclist">
   <li><a target="_blank" rel="noopener" href="${SRC_OFFICIAL}">${L('Recruitment portal — Instructions / Advertisement Details','भर्ती पोर्टल — निर्देश / विज्ञापन विवरण')} ↗</a> ${srcBadge(off,'src-official')}</li>
   <li><a target="_blank" rel="noopener" href="${SRC_ADV_PDF}">${L('Advertisement PDF (Advt 84)','विज्ञापन PDF (विज्ञापन 84)')} ↗</a> <span class="sub">${L('official URL via third-party','आधिकारिक URL तृतीय-पक्ष द्वारा')}</span></li>
   <li><a target="_blank" rel="noopener" href="https://sssc.uk.gov.in/recruitment-notification/">sssc.uk.gov.in — ${L('recruitment notifications','भर्ती सूचनाएँ')} ↗</a></li></ul>
  <h4>${L('Third-party pages used','प्रयुक्त तृतीय-पक्ष पृष्ठ')}</h4><ul class="srclist">${[
   'https://nvshq.org/uksssc-recruitment-2026-uniformed-group-c/',
   'https://jobcareerupdates.in/blog/uksssc-constable-recruitment-2026/',
   'https://www.dekhojobupdate.in/2026/12/uksssc-constable-recruitment-2026',
   'https://dailyjobindia.in/uksssc-constable-syllabus-2026/',
   'https://sarkaribuddy.in/uk-police-constable/physical-test',
   'https://sarkaribuddy.in/uk-police-constable/exam-pattern',
   'https://www.mintaffairs.com/govt-jobs/uksssc-constable-2026'
  ].map(u=>`<li><a target="_blank" rel="noopener" href="${u}">${esc(u)} ↗</a></li>`).join('')}</ul>`);
 const chips=[['glance',L('At a Glance','एक नज़र में')],['dates',L('Dates','तिथियाँ')],['posts',L('Posts','पद')],['eligibility',L('Eligibility','पात्रता')],['pst','PST'],['pet','PET'],['written',L('Written Pattern','लिखित पैटर्न')],['syllabus',L('Syllabus','पाठ्यक्रम')],['merit',L('Merit & Medical','मेधा व चिकित्सा')],['documents',L('Documents','अभिलेख')],['gaps',L('Gaps','अंतराल')],['sources',L('Sources','स्रोत')]];
 return `<h1>${L('Official Guidelines — Police Constable Advt 84/2026','आधिकारिक दिशानिर्देश — पुलिस कांस्टेबल विज्ञापन 84/2026')}</h1>
 <p class="sub" style="max-width:880px;line-height:1.65">${L('Complete breakdown with a source label on every section. Compiled 29 Dec 2026. Always verify against the official advertisement PDF before acting.','प्रत्येक खंड पर स्रोत लेबल सहित पूर्ण विश्लेषण। संकलित 29 दिसंबर 2026। कार्रवाई से पहले सदैव आधिकारिक विज्ञापन PDF से सत्यापित करें।')}</p>
 <div class="chipfilter">${chips.map(c=>`<button class="fchip" onclick="document.getElementById('g-${c[0]}').scrollIntoView({behavior:'smooth',block:'start'})">${esc(c[1])}</button>`).join('')}</div>
 <div class="list">${glance}${dates}${posts}${elig}${pst}${pet}${written}${syllabus}${merit}${docs}${gaps}${sources}</div>`;
}

/* === PYQ Option 1: paper cards + selected paper + answer-key bubble grid === */
let pyqSel='p2025',pyqYear='all';
const _pyqListOrig=pyqListHTML;
pyqListHTML=function(){const hi=S.lang==='hi';const papers=pyqPapers();
 const sel=papers.find(p=>p.id===pyqSel)||papers[0];
 const key={};const m=(sel.keyNote||'').match(/(\d+):(DELETE|B&C|[A-D])/g)||[];
 m.forEach(x=>{const[a,b]=x.split(':');key[a]=b});
 const years=['all',...new Set(papers.map(p=>p.date.slice(0,4)))];
 const shown=papers.filter(p=>pyqYear==='all'||p.date.startsWith(pyqYear));
 const card=p=>{const hard=p.diff[2];return `<article class="card" style="padding:24px;${p.id===sel.id?'border:1.5px solid var(--g-head)':''}">
  <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="badge" style="margin:0;background:linear-gradient(135deg,#4a4a4a,#333);color:#f5f5f5">${p.date.slice(0,4)}</span>
  <b style="font-size:19px;color:var(--g-head);flex:1;min-width:200px">${esc(p.exam)}</b>${p.id===papers[0].id?`<span class="badge" style="margin:0">${hi?'नवीनतम':'Latest'}</span>`:''}</div>
  <p class="sub" style="margin:12px 0">? ${p.qs} ${hi?'प्रश्न':'Questions'} • ◷ 120 ${hi?'मिनट':'Min'} • ◎ 100 ${hi?'अंक':'Marks'} • ${esc(p.dateLabel)} • ${esc(p.advt)}</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="badge" style="margin:0">${hi?'पैटर्न':'Pattern'}</span>${p.sections.map(s=>`<span class="badge" style="margin:0">${esc(s[0].split('(')[0].trim())} <b>${s[1]}</b></span>`).join('')}</div>
  <div style="display:flex;align-items:center;gap:14px;margin:20px 0"><span class="sub">${hi?'कठिनाई':'Difficulty'}</span>
  <span class="accbar" style="flex:1"><i style="width:${hard}%"></i></span><b>${hard>=25?(hi?'कठिन':'Hard'):hard>=15?(hi?'मध्यम':'Moderate'):(hi?'सरल–मध्यम':'Easy–Moderate')} ●●${hard>=25?'●':'○'}</b><span class="sub">${hard} / 100 ${hi?'कठिन':'hard'}</span></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
   <button class="btn btn-ghost" onclick="pyqSel='${p.id}';render()">▦ ${hi?'विश्लेषण':'Breakdown'}</button>
   <button class="btn btn-blue" onclick="pyqPaper='${p.id}';render();window.scrollTo(0,0)">${hi?'प्रश्न-पत्र देखें':'View Breakdown'} →</button>
   <button class="btn btn-orange" onclick="startPyqOmr('${p.id}')">⠿ ${hi?'पूर्ण 100Q OMR हल करें':'Attempt Full 100Q OMR'}</button>
   <span style="flex:1"></span><a class="link" target="_blank" rel="noopener" href="${p.src}">${hi?'स्रोत':'Source'} ↗</a></div>
  <p class="sub" style="margin-top:10px">${esc(p.srcName)} — ${esc(p.srcType)}</p></article>`};
 const bubbles=Object.keys(key).length?`<div class="card" style="padding:24px"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">${hi?'उत्तर-कुंजी':'Answer Key'}</h3><span class="badge" style="margin:0">100 ${hi?'प्रश्न':'Questions'}</span></div>
  <div style="display:flex;gap:8px;margin:16px 0">${['A','B','C','D'].map((x,i)=>`<span style="width:34px;height:34px;border-radius:50%;display:grid;place-content:center;${i===0?'background:linear-gradient(135deg,#4a4a4a,#333);color:#f5f5f5':'border:1px solid var(--line)'}">${x}</span>`).join('')}
  <span class="sub" style="margin-left:auto">${hi?'आधिकारिक संशोधित कुंजी (सेट A), 29 दिसंबर 2025':'Official revised key (Set A), 29 Dec 2025 — other sets differ'}</span></div>
  <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:7px">${Array.from({length:100},(_,i)=>{const v=key[i+1]||'—';const del=v==='DELETE';
   return `<span title="Q${i+1}: ${v}" style="text-align:center"><small class="sub" style="display:block;font-size:9.5px">${i+1}</small>
   <span style="width:100%;aspect-ratio:1;max-width:38px;margin:2px auto 0;border-radius:50%;display:grid;place-content:center;font-size:${del||v.length>1?'8px':'12px'};font-weight:700;${del?'background:#f3d9d7;color:#8c2f28':v==='A'?'background:linear-gradient(135deg,#4a4a4a,#333);color:#f5f5f5':'border:1px solid var(--line);color:var(--g-body)'}">${del?'✕':v}</span></span>`}).join('')}</div>
  <p class="sub" style="margin-top:16px">● A &nbsp;○ B/C/D &nbsp;<span style="color:#8c2f28">✕ ${hi?'निरस्त (4)':'DELETE (4)'}</span> &nbsp;•&nbsp; Q89 = B&C</p></div>`:'';
 return `<span class="badge">▤ ${hi?'परीक्षा अभिलेख':'EXAM ARCHIVE'}</span>
 <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px"><div>
 <h1 style="font-size:clamp(34px,4.5vw,50px);margin:12px 0 6px">${hi?'पिछले वर्ष के प्रश्न-पत्र':'Previous Year Papers'}</h1>
 <p class="sub">${hi?'वास्तविक प्रश्न-पत्र हल करें, पैटर्न व कठिनाई विश्लेषण करें, उत्तर-कुंजी से दोहराएँ।':'Real papers — breakdown + source, analyse pattern & difficulty, and revise with answer keys.'}</p></div>
 <div style="text-align:right"><b style="color:var(--g-head)">${papers.length}+${pyqRelated().length} ${hi?'प्रश्न-पत्र':'papers'}</b><div class="sub">UKSSSC • UKPSC • ${hi?'वर्दीधारी पद':'Uniformed posts'}</div></div></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:22px 0">
 ${years.map(y=>`<button class="fchip ${pyqYear===y?'on':''}" onclick="pyqYear='${y}';render()">${y==='all'?(hi?'सभी वर्ष':'All Years'):y}</button>`).join('')}
 <span style="flex:1"></span><span class="badge" style="margin:0">⇅ ${hi?'नवीनतम पहले':'Most Recent'}</span></div>
 <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:18px;align-items:start" class="pyqgrid">
 <div style="display:grid;gap:16px">${shown.map(card).join('')}
  <div class="card hero" style="padding:26px"><span class="rec">${hi?'पैटर्न अभ्यास':'PATTERN PRACTICE'}</span>
  <h2 style="font-size:26px;margin:12px 0 4px">${hi?'पिछले पैटर्न का मॉक — 40 प्रश्न':'Previous-Pattern Mock — 40Q'}</h2><p>48 ${hi?'मिनट':'min'} • +1 / −0.25 • OMR</p>
  <button class="btn btn-orange" onclick="startMock('pyq')">${t('register')} →</button></div></div>
 <div style="display:grid;gap:16px;position:sticky;top:96px">
  <div class="card" style="padding:24px"><div style="display:flex;justify-content:space-between"><span class="sub" style="letter-spacing:.14em;font-size:11px">${hi?'चयनित प्रश्न-पत्र':'SELECTED PAPER'}</span><span class="badge" style="margin:0">${sel.date.slice(0,4)} • ${esc(sel.advt)}</span></div>
  <h3 style="font-size:23px;margin:12px 0 4px">${esc(sel.exam)}</h3><p class="sub">${esc(sel.dateLabel)}</p>
  <h4 style="margin:22px 0 6px">${hi?'प्रश्न-पत्र विश्लेषण':'Paper Breakdown'}</h4>
  ${sel.sections.map(s=>`<div style="margin-top:14px"><div style="display:flex;justify-content:space-between"><span>${esc(s[0].split('(')[0].trim())}</span><b>${s[1]} Qs</b></div>
  <div class="accbar" style="margin-top:6px"><i style="width:${s[1]}%"></i></div></div>`).join('')}
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">
   <button class="btn btn-blue" onclick="pyqPaper='${sel.id}';render();window.scrollTo(0,0)">▶ ${hi?'विश्लेषण खोलें':'Open Breakdown'}</button>
   <button class="btn btn-orange" onclick="startPyqOmr('${sel.id}')">⠿ ${hi?'पूर्ण 100Q OMR':'Full 100Q OMR'}</button>
   <a class="btn btn-ghost" target="_blank" rel="noopener" href="${sel.src}">⇩ ${hi?'स्रोत प्रश्न-पत्र':'Source Paper'} ↗</a></div></div>
  ${bubbles}
 </div></div>
 <div class="card" style="margin-top:18px"><h3 style="color:var(--g-head)">${hi?'सभी संबंधित प्रश्न-पत्र, दोहराए विषय व ईमानदारी टिप्पणी':'All related papers, repeat topics & honesty note'}</h3>
 <div style="margin-top:16px">${(()=>{const o=_pyqListOrig();const i=o.indexOf('repeatgrid');return o.slice(o.lastIndexOf('<div class="card"',i))})()}</div></div>
 <style>@media(max-width:1020px){.pyqgrid{grid-template-columns:1fr!important}.pyqgrid>div:last-child{position:static!important}}</style>`};

/* === Guidelines Option D: contents nav + info strip + tables/checklist === */
const _guideOrig=guideHTML;
guideHTML=function(){const hi=S.lang==='hi';
 const secs=[['glance',hi?'अवलोकन':'Overview'],['dates',hi?'महत्वपूर्ण तिथियाँ':'Important Dates'],['posts',hi?'रिक्ति विवरण':'Vacancy Details'],['eligibility',hi?'पात्रता + शुल्क':'Eligibility + Fee'],['pst',hi?'शारीरिक मानक (PST)':'Physical Standards (PST)'],['pet',hi?'शारीरिक परीक्षण (PET)':'Physical Test (PET)'],['written',hi?'लिखित परीक्षा पैटर्न':'Written Exam Pattern'],['syllabus',hi?'पाठ्यक्रम':'Syllabus'],['merit',hi?'मेधा व परिणाम':'Merit & Result'],['documents',hi?'आवश्यक अभिलेख':'Documents Required'],['gaps',hi?'अज्ञात बिंदु':'Not Found / Gaps'],['sources',hi?'स्रोत':'Sources']];
 const body=_guideOrig().replace(/<h1[\s\S]*?<\/h1>/,'');
 return `<div class="sub" style="font-size:13px">${hi?'मुख्य':'Home'} › ${hi?'परीक्षाएँ':'Exams'} › UKSSSC › ${hi?'पुलिस कांस्टेबल 2026-27':'Police Constable 2026-27'} › <b>${hi?'जानकारी':'Information'}</b></div>
 <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-top:14px"><div>
 <span class="badge" style="background:linear-gradient(135deg,#4a4a4a,#333);color:#f5f5f5;margin:0">UKSSSC • ${hi?'कांस्टेबल':'CONSTABLE'}</span>
 <span class="sub" style="margin-left:10px">${hi?'विज्ञापन 84/UKSSSC/2026':'Advt 84/UKSSSC/2026'}</span>
 <h1 style="font-size:clamp(28px,4vw,42px);margin:12px 0 6px">${hi?'UKSSSC पुलिस कांस्टेबल 2026-27 — परीक्षा जानकारी':'UKSSSC Police Constable 2026-27 — Exam Information'}</h1>
 <p class="sub" style="max-width:760px;line-height:1.6">${hi?'शारीरिक परीक्षण अंक, लिखित परीक्षा पैटर्न व आवश्यक अभिलेखों का पूर्ण विवरण — वर्दीधारी सिपाही (समूह ग) सीधी भर्ती।':'Complete details on Physical Test Marks, Written Exam Pattern and Documents Required for the Uniformed Constable (Group C) direct recruitment.'}</p></div>
 <button class="btn btn-ghost" onclick="document.querySelectorAll('.gbody').forEach(e=>e.style.display='block');window.print()">⎙ ${hi?'प्रिंट':'Print'}</button></div>
 <div class="card" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0;padding:6px 22px;margin:18px 0">
 ${[[hi?'आयोजक संस्था':'Conducting Body','UKSSSC'],[hi?'कुल रिक्तियाँ':'Total Vacancies','1,684 '+(hi?'पद':'Posts')],[hi?'लिखित परीक्षा':'Written Exam',hi?'4 अप्रैल 2027 (संभावित)':'4 Apr 2027 (tentative)'],[hi?'योग्यता':'Qualification',hi?'कक्षा 12 (इंटरमीडिएट)':'Class 12 (Intermediate)']].map(([l,v],i)=>`<div style="padding:16px 14px;${i?'border-left:1px solid var(--line)':''}"><div class="sub" style="font-size:12px">${l}</div><b style="color:var(--g-head)">${v}</b></div>`).join('')}</div>
 <div class="guidegrid"><aside class="card guidenav"><b style="letter-spacing:.14em;font-size:12px">☰ ${hi?'विषय-सूची':'CONTENTS'}</b>
 ${secs.map(([id,l])=>`<button onclick="gOpen['${id}']=true;render();setTimeout(()=>document.getElementById('g-${id}')?.scrollIntoView({behavior:'smooth',block:'start'}),60)"><span>${l}</span><span>›</span></button>`).join('')}
 <div style="margin-top:18px;background:var(--g-soft);border-radius:14px;padding:18px;text-align:center"><b style="color:var(--g-head)">${hi?'पुलिस कांस्टेबल 2026-27':'Police Constable 2026-27'}</b>
 <p class="sub">${hi?'पूर्ण अध्ययन सामग्री + मॉक टेस्ट':'Complete Study Material + Mock Tests'}</p>
 <button class="btn btn-blue" onclick="go('mock')">${hi?'मॉक टेस्ट':'Mock Tests'} →</button></div></aside>
 <div style="display:grid;gap:16px;min-width:0">${body}</div></div>`};

/* === Breakdown redesign: readable + question-by-question attempt/review === */
let pyqQSel=1,pyqQReveal={};
function pyqQState(p,n){const saved=JSON.parse(localStorage.getItem('uksssc_pyq_omr_'+p.id)||'{"ans":{}}');return saved}
function pyqQPick(pid,n,ch){const k='uksssc_pyq_omr_'+pid;const s=JSON.parse(localStorage.getItem(k)||'{"ans":{}}');s.paper=pid;if(s.ans[n]===ch)delete s.ans[n];else s.ans[n]=ch;localStorage.setItem(k,JSON.stringify(s));pyqQReveal[pid+n]=true;render()}
pyqBreakdownHTML=function(p){const hi=S.lang==='hi';const is25=p.id==='p2025';
 const key25=is25?pyqKey2025():null;const keyOf=n=>is25?key25[n]:(n>=21?p.omr.answers[n-21]:null);
 const saved=pyqQState(p);const secOf=n=>is25?(n<=40?0:n<=80?1:2):(n<=20?0:n<=60?1:2);
 const topicOf=n=>!is25&&n>=21?p.omr.topics[n-21]:(p.topics[secOf(n)]?p.topics[secOf(n)][1].map(r=>r[0]+' '+r[1]).join(' • '):'');
 const n=pyqQSel,k=keyOf(n),mine=saved.ans[n],revealed=pyqQReveal[p.id+n]||saved.done;
 const qState=q=>{const kk=keyOf(q),mm=saved.ans[q];if(kk==='DELETE')return'del';if(!kk||(!is25&&p.omr.flagged.includes(q)))return'unv';if(!mm)return'';return kk.split('&').includes(mm)?'right':'wrong'};
 const answered=Object.keys(saved.ans).length;
 const grid=[0,1,2].map(si=>{const range=is25?[[1,40],[41,80],[81,100]][si]:[[1,20],[21,60],[61,100]][si];
  return `<div style="margin-top:16px"><b style="color:var(--g-head)">${esc(p.sections[si][0])}</b>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:7px;margin-top:10px">
  ${Array.from({length:range[1]-range[0]+1},(_,i)=>range[0]+i).map(q=>{const st=qState(q);
   return `<button onclick="pyqQSel=${q};render()" title="Q${q}" style="height:42px;border-radius:11px;cursor:pointer;font:inherit;font-weight:700;border:1.5px solid ${q===n?'var(--g-head)':'var(--line)'};background:${st==='right'?'#dcfce7':st==='wrong'?'#fee2e2':st==='del'?'#f3d9d7':saved.ans[q]?'#e8f0fd':'var(--card)'};color:${st==='right'?'#166534':st==='wrong'?'#991b1b':'var(--g-body)'}">${q}${st==='right'?' ✓':st==='wrong'?' ✗':st==='del'?' ✕':''}</button>`}).join('')}
  </div></div>`}).join('');
 const topics=p.topics.map(([sec,rows],si)=>{const max=Math.max(...rows.map(r=>r[1]));
  return `<div class="card" style="padding:20px"><h3 style="margin:0 0 4px">${esc(sec)}</h3><p class="sub">${rows.reduce((a,r)=>a+r[1],0)} ${hi?'प्रश्न':'questions'}</p>
  <div style="margin-top:12px;display:grid;gap:9px">${rows.slice().sort((a,b)=>b[1]-a[1]).map(r=>barRow(r[0],r[1],max,p.sections[si][2])).join('')}</div></div>`}).join('');
 const [e,m,h]=p.diff;
 return `<button class="btn btn-ghost" onclick="pyqPaper=null;render();window.scrollTo(0,0)">← ${hi?'सभी प्रश्न-पत्र':'All Papers'}</button>
 <h1 style="margin:16px 0 8px">${esc(p.exam)}</h1>
 <div style="display:flex;gap:8px;flex-wrap:wrap">${srcBadge(p.srcType)}${srcBadge(p.advt,'src-info')}<span class="badge" style="margin:0">${esc(p.dateLabel)}</span><span class="badge" style="margin:0">100 ${hi?'प्रश्न':'Questions'} • 120 ${hi?'मिनट':'Min'}</span><span class="badge" style="margin:0">${answered}/100 ${hi?'हल किए':'attempted'}</span></div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-top:18px">
  ${p.sections.map(s=>`<div class="card" style="padding:18px;border-top:4px solid ${s[2]}"><b style="font-size:28px;color:var(--g-head)">${s[1]}</b><div>${esc(s[0])}</div></div>`).join('')}
  <div class="card" style="padding:18px"><b style="font-size:28px;color:var(--g-head)">${e}/${m}/${h}</b><div>${hi?'सरल / मध्यम / कठिन':'Easy / Medium / Hard'}</div><div class="stackbar" style="margin-top:10px"><i style="width:${e}%;background:#16a34a"></i><i style="width:${m}%;background:#f59e0b"></i><i style="width:${h}%;background:#dc2626"></i></div></div>
 </div>
 <h2 style="margin:26px 0 0;font-size:21px">${hi?'विषयवार वितरण':'Topic-wise Distribution'}</h2>
 <div class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr))">${topics}</div>
 <div class="card" style="margin-top:18px;padding:22px"><h3 style="margin-top:0">${hi?'प्रश्न-दर-प्रश्न — हल व समीक्षा':'Question-by-Question — Attempt & Review'}</h3>
 <p class="sub" style="line-height:1.6">${hi?'प्रश्न संख्या चुनें, स्रोत प्रश्न-पत्र से हल करें, A–D चुनते ही सही/गलत व कुंजी दिखेगी। उत्तर OMR शीट से जुड़े हैं।':'Pick a question number, solve from the source paper, tap A–D for instant right/wrong + key. Answers sync with the OMR sheet.'}</p>
 <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:20px;align-items:start" class="pyqgrid"><div>${grid}</div>
 <div class="card" style="padding:20px;position:sticky;top:96px"><span class="badge" style="margin:0">${esc(p.sections[secOf(n)][0])}</span>
 <h3 style="font-size:26px;margin:14px 0 4px">${hi?'प्रश्न':'Question'} ${n}</h3>
 <p class="sub" style="line-height:1.6">${esc(topicOf(n))}</p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0">
 ${'ABCD'.split('').map(ch=>`<button onclick="pyqQPick('${p.id}',${n},'${ch}')" style="padding:16px;border-radius:13px;cursor:pointer;font:inherit;font-weight:800;border:1.5px solid ${mine===ch?'var(--g-head)':'var(--line)'};background:${revealed&&k&&k.split('&').includes(ch)?'#dcfce7':revealed&&mine===ch?'#fee2e2':'var(--card)'};color:var(--g-body)">${ch}${revealed&&k&&k.split('&').includes(ch)?' ✓':revealed&&mine===ch?' ✗':''}</button>`).join('')}</div>
 ${revealed?`<p style="line-height:1.6"><b>${k==='DELETE'?(hi?'निरस्त प्रश्न — मूल्यांकन नहीं':'DELETE — cancelled, not scored'):!k?(hi?'कुंजी नहीं निकाली — मूल्यांकन नहीं':'Key not extracted — not scored'):(hi?'सही उत्तर':'Correct answer')+': '+k}</b>${mine?' • '+(hi?'आपका उत्तर':'Your answer')+': '+mine:''}</p>`:''}
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
 <button class="btn btn-ghost" ${n<=1?'disabled':''} onclick="pyqQSel=${n-1};render()">← ${hi?'पिछला':'Prev'}</button>
 <button class="btn btn-ghost" ${n>=100?'disabled':''} onclick="pyqQSel=${n+1};render()">${hi?'अगला':'Next'} →</button>
 <a class="btn btn-blue" target="_blank" rel="noopener" href="${p.src}">${hi?'स्रोत प्रश्न-पत्र':'Source Paper'} ↗</a></div></div></div></div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px;margin-top:18px">
  <div class="card" style="padding:20px"><h3 style="margin-top:0">${hi?'कट-ऑफ / अंक संदर्भ':'Cutoff / Marks Context'}</h3><p style="line-height:1.7">${esc(p.cutoff)}</p></div>
  <div class="card" style="padding:20px"><h3 style="margin-top:0">${hi?'उत्तर-कुंजी स्थिति':'Answer Key Status'}</h3>
  <p style="line-height:1.7">${is25?(hi?'आधिकारिक संशोधित अंतिम कुंजी सेट A, 29 दिसंबर 2025। 4 निरस्त प्रश्न, प्रश्न 89 B व C दोनों सही। ऊपर प्रश्न-दर-प्रश्न कुंजी देखें।':'Official REVISED final key Set A, 29 Dec 2025. 4 DELETE, Q89 B&C both correct. See key question-by-question above.'):(hi?'प्रश्न 21–100 कुंजी निकाली गई; प्रश्न 72/86 असत्यापित व बाहर; प्रश्न 1–20 हिंदी कुंजी नहीं निकाली।':'Q21–100 key extracted; Q72/Q86 unverified & excluded; Q1–20 Hindi key not extracted.')}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-orange" onclick="startPyqOmr('${p.id}')">${hi?'पूर्ण 100Q OMR':'Full 100Q OMR'} →</button>
  <a class="btn btn-ghost" target="_blank" rel="noopener" href="${p.src}">${hi?'स्रोत':'Source'}: ${esc(p.srcName)} ↗</a></div></div>
 </div>`};

/* === PYQ archive v2 (31 Dec 2026): ALL papers visible as cards ===
   Why only 2 showed before: header counted 2 extracted + 27 related, but
   archive cards rendered only pyqPapers() (2); the 27 were buried in a
   bottom list. Now every paper is a card with honest status:
   omr = answer key extracted, attemptable here; source = real paper at
   source link, key not extracted; unavailable = not verified, labelled. */
const PYQ_EXTRA={"0": {"url": "https://www.studyfry.com/ukpsc-forest-guard-exam-paper-9-april-2023-answer-key/", "qs": 100, "key": "DCBDDAADBDCCDACCDBABABABCCBADBABCBABCDBDCABCBCCDDADDCACDBABABDBACDACBADCABDCDCBBCBBCCDBBCCCCCBCABADB", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "1": {"url": "https://www.studyfry.com/ukpsc-jail-bandi-rakshak-exam-15-october-2023-answer-key/", "qs": 100, "key": "BADCBDCDDABACDBACACDBDACBCCADACDCCCDBADADCCDCCBCBBDCCDCDDBABADCBBCCABAADDCDDBCBCCCAACCBBCADCCABABBCC", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "2": {"url": "https://www.studyfry.com/uttarakhand-sachivalaya-rakshak-exam-21-may-2023-answer-key/", "qs": 100, "key": "AAADCBCBACBBCDBCBCCBCCABDADDDBDDDACCBACDADDABCBBBDDCABCBACCACBBBAAAADABADABAACDABAAACCCCCCBACABAABAC", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "3": {"url": "https://www.studyfry.com/uksssc-abkari-sipahi-parivahan-arakshi-exam-30-june-2024-answer-key/", "qs": 100, "key": "BBDACDCBCCBDADCDBBABABBBBCAACDBCCAABDCCCBBCCADABDACDBCACBBADBCBBDBDDBCACCACCDCCBBCBDABBCCCDBDBCBDBAC", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "4": {"url": "https://www.studyfry.com/uksssc-forest-guard-exam-14-february-2021-answer-key-re-exam/", "qs": 100, "key": "BDDBCADBDACBAACACBCADDCDBABDDCCCBAABBBBAACACACBCDCAADDACBBDCCDBABBCDABDDCAAACBBADCBACCACABCDDDDDBABC", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "5": {"url": "https://www.studyfry.com/uksssc-uttarakhand-forest-guard-exam-paper-16-february-2020-answer-key-shift-1/", "qs": 100, "key": "CCCCDABAACAAABCABDDDBDBDCDAADDBDDBABDCABBACABCBDCBCADCCCADABDBDCBCCDCDABCBADCBAACADBDCCABDCABADBDADB", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "6": {"url": "https://theexampillar.com/uksssc-pravartan-sipahi-aabkari-sipahi-exam-10-jan-2021-answer-key/", "qs": 100, "key": "BCDDDAABADCADCDBABCDCDBBABBABC-BCDABDCDCDABCDACDCADCDBCBADBBACDCABBAACDADCBACDABCBDA-DBCACDCBAABBCAA", "status": "omr", "srcName": "TheExamPillar", "note": "100Q • answer key extracted & counted (98/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (98/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "7": {"status": "source", "qs": 100, "srcName": "Adda247 listing", "note": "100Q paper listed (PDF) — answer key not extracted here; open source to attempt", "noteHi": "100 प्रश्न-पत्र सूचीबद्ध (PDF) — उत्तर-कुंजी यहाँ नहीं निकाली; हल हेतु स्रोत खोलें"}, "8": {"url": "https://www.studyfry.com/police-constable-hindi-solved-paper/", "qs": 100, "key": "CDACABCBACABDBCBACDACBAAC-DBDBCABCABDACADBACBDACDAACBDACACCBDACBCDCBA-DABCDADBCCBDBBACACDACDCBDCABDD", "status": "omr", "srcName": "Studyfry + TheExamPillar", "note": "100Q • answer key extracted & counted (98/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (98/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "9": {"status": "source", "srcName": "Adda247 listing", "note": "Paper listed (PDF) — questions/key not extracted here; open source to attempt. Pattern may differ from current", "noteHi": "प्रश्न-पत्र सूचीबद्ध (PDF) — प्रश्न/कुंजी यहाँ नहीं निकाले; हल हेतु स्रोत खोलें। पैटर्न वर्तमान से भिन्न हो सकता है"}, "10": {"status": "source", "srcName": "Adda247 listing", "note": "Paper listed (PDF) — questions/key not extracted here; open source to attempt. Pattern may differ from current", "noteHi": "प्रश्न-पत्र सूचीबद्ध (PDF) — प्रश्न/कुंजी यहाँ नहीं निकाले; हल हेतु स्रोत खोलें। पैटर्न वर्तमान से भिन्न हो सकता है"}, "11": {"status": "source", "srcName": "Adda247 listing", "note": "Paper listed (PDF) — questions/key not extracted here; open source to attempt. Pattern may differ from current", "noteHi": "प्रश्न-पत्र सूचीबद्ध (PDF) — प्रश्न/कुंजी यहाँ नहीं निकाले; हल हेतु स्रोत खोलें। पैटर्न वर्तमान से भिन्न हो सकता है"}, "12": {"status": "unavailable", "note": "UNVERIFIED claims — no constable exam in 2018/2019/2023 verified; excluded from attemptable papers", "noteHi": "असत्यापित दावे — 2018/2019/2023 में कांस्टेबल परीक्षा सत्यापित नहीं; हल योग्य से बाहर"}, "13": {"url": "https://www.studyfry.com/uksssc-secretariat-guard-exam-26-09-2021-answer-key/", "qs": 100, "key": "BCDBDCDBABCBBADDDDACBACBAACBADAADBCCDBADDABCABBBBAABCDBBCDBADBADDCCADCACCBBCBDC-CBDCCDDACCDAABACDCCC", "status": "omr", "srcName": "Studyfry", "note": "100Q • key extracted 99/100 (Q81 not extracted, unscored) • exam later cancelled (paper leak), re-exam 21 May 2023", "noteHi": "100 प्रश्न • कुंजी 99/100 निकाली (प्रश्न 81 नहीं, मूल्यांकन नहीं) • परीक्षा बाद में निरस्त, पुनर्परीक्षा 21 मई 2023"}, "14": {"url": "https://www.studyfry.com/uksssc-uttarakhand-forest-guard-exam-paper-16-february-2020-answer-key-shift-2/", "qs": 100, "key": "BBCBADDAACBBDCCDCCBDCABDADDDCAADAABDCABACDBBDABCCCCCBDBDCCACCAAABDBBADCBDCADBADBBDBACDDCADBACCDAABBA", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "15": {"url": "https://theexampillar.com/uksssc-pravartan-sipahi-aabkari-sipahi-exam-10-jan-2021-answer-key/", "qs": 100, "key": "BCDDDAABADCADCDBABCDCDBBABBABC-BCDABDCDCDABCDACDCADCDBCBADBBACDCABBAACDADCBACDABCBDA-DBCACDCBAABBCAA", "status": "omr", "srcName": "TheExamPillar", "note": "Same 10 Jan 2021 paper as Enforcement/Excise above (duplicate listing) — same OMR key 98/100", "noteHi": "ऊपर प्रवर्तन/आबकारी वाला ही 10 जनवरी 2021 प्रश्न-पत्र (दोहरी सूची) — वही OMR कुंजी 98/100"}, "16": {"url": "https://www.studyfry.com/jail-bandi-rakshak-previous-year-exam-paper-2016/", "qs": 100, "key": "ABDACCCBCDBCDAACCABCABAACBADCCCCCBAACBAACCCCBBDBCDCDCCDADBBDCBDDCCCBCCCCADCADCCDCAABBBBCDBBBDADABBBD", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "17": {"url": "https://www.studyfry.com/uksssc-police-mukhya-aarakshi-exam-31-july-2022-answer-key/", "qs": 100, "key": "CCCDADCBBDDAACABCBBDBCCDCCCDDACCCCDCBADBBCDAABBBBCBAAACAACCCCCAACDAABDBCACADBBDCACDDADBBCBCDABCCCBBA", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "18": {"status": "unavailable", "qs": 100, "note": "Listed on TheExamPillar police index (21 Feb 2021) but direct paper/key not verified — unavailable here, not guessed", "noteHi": "TheExamPillar पुलिस सूची में है (21 फ़रवरी 2021) परंतु सीधा प्रश्न-पत्र/कुंजी सत्यापित नहीं — यहाँ अनुपलब्ध, अनुमान नहीं"}, "19": {"status": "source", "qs": 300, "url": "https://drive.google.com/file/d/1xGnvDMDYb8L1Zx1K4TVNMZr-4tmPq4ge/view", "srcName": "UKPSC provisional key PDF (Drive)", "note": "300Q (Hindi 100 + GK/Aptitude 200) • official provisional key PDF at source — key not extracted to OMR here", "noteHi": "300 प्रश्न (हिंदी 100 + सामान्य ज्ञान/योग्यता 200) • आधिकारिक अनंतिम कुंजी PDF स्रोत पर — OMR कुंजी यहाँ नहीं निकाली"}, "20": {"url": "https://www.studyfry.com/%e0%a4%ae%e0%a4%b9%e0%a4%bf%e0%a4%b2%e0%a4%be-%e0%a4%b8%e0%a4%ac-%e0%a4%87%e0%a4%82%e0%a4%b8%e0%a5%8d%e0%a4%aa%e0%a5%87%e0%a4%95%e0%a5%8d%e0%a4%9f%e0%a4%b0-2016/", "qs": 300, "key": "CABDCCBBCABCDADBCAAABDBDCCBDBACACDDBCDCBCCADADBCBADCBDDBACDABCCBABCABACBADACBDDBABACACCDABCDBDAABBBCCBDDDBCABADCCBADBCBBABADBCACBCADDCBABCCABCAAACABBBDCBBBDADBBDBBACBDCCBCDDABCDABBBABCCCACBABDBACBCCADCDCBBCCDABCABABAACBBCDBDCCADAADBCDAABCDDABABCDCAACBDAAACCBCABDCCADBCBACDBACDACAACCCDBDACBACBBBADCBAC", "status": "omr", "srcName": "Studyfry", "note": "300Q • answer key extracted & counted (300/300) from source transcription — questions + options in portal — attempt here", "noteHi": "300 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (300/300) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "21": {"url": "https://www.studyfry.com/uttarakhand-sub-inspector-exam-paper-2015/", "qs": 300, "key": "DBBDCABDCACCBBBBCBCDADCDCABBDCACACDABDCBABDBBACBADCBACCCCDACDCDBDCABADBCBCCACDCBBDBADCCBCDABCDCDACDACCDBBDAABAACBCCDBBDBBDBACADBCBDAACABBBCCCCABACCDCBACBBADBBBDCADABAACDACAAACDAAB-CABDDCCADBBCDCACBBDABDCCDDBCABCBCBCCCCBDCDAACACBADBCACCABBDBABCBBCCABADBDABCAADCBDBACDCBBBCCABADBDC-DDBDCADBACBCCAABCDCD", "status": "omr", "srcName": "Studyfry", "note": "300Q • answer key extracted & counted (298/300) from source transcription — questions + options in portal — attempt here", "noteHi": "300 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (298/300) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "22": {"status": "source", "qs": 90, "srcName": "Studyfry listing", "note": "90Q paper at source — answer key not extracted here; open source to attempt", "noteHi": "90 प्रश्न स्रोत पर — उत्तर-कुंजी यहाँ नहीं निकाली; हल हेतु स्रोत खोलें"}, "23": {"url": "https://www.studyfry.com/police-aarakshi-pac-arakshi-fireman-bharti-2007/", "qs": 100, "key": "BCADCCBCBDADCAABCDACCBCACBCBAABDCACBABBDDCDCCBCDCABABBCBCDBCACCDACBDBAACCDBBABCCCAACBAAACABCDBACBBBC", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "24": {"url": "https://www.studyfry.com/uksssc-van-daroga-forester-exam-22-june-2025-answer-key/", "qs": 100, "key": "CADDBCDCBDBCABAACDBCDACCDCBDBDCCDAABCDABCBAADABBCABCBAABCCDABCDCDCADDACCBCBDCCBCCDDADBABDAADACACBBBD", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "25": {"url": "https://www.studyfry.com/uksssc-van-daroga-exam-paper-11-june-2023-answer-key/", "qs": 100, "key": "BDAABCCDBBCDBDBBBBCCBACBABADBDDCDABCCCCABDBBBBABCCBAADBAABDCCCACCDBBCBCBCABCCCCCDBDDBCABCCABCADADBDB", "status": "omr", "srcName": "Studyfry", "note": "100Q • answer key extracted & counted (100/100) from source transcription — questions + options in portal — attempt here", "noteHi": "100 प्रश्न • उत्तर-कुंजी स्रोत प्रतिलेखन से निकाली व गिनी गई (100/100) — प्रश्न व विकल्प पोर्टल में — यहाँ हल करें"}, "26": {"status": "source", "qs": 100, "url": "https://theexampillar.com/uksssc-forest-si-exam-paper-18-july-2021-1st-shift-answer-key/", "srcName": "TheExamPillar", "note": "Jul 2021 multiple shifts (memory-based online exam) — 18 Jul 1st shift at source; key not extracted to OMR here", "noteHi": "जुलाई 2021 कई पालियाँ (स्मृति-आधारित ऑनलाइन परीक्षा) — 18 जुलाई प्रथम पाली स्रोत पर; OMR कुंजी यहाँ नहीं निकाली"}};
let pyqStatus='all';
function pyqAll(){
 const main=pyqPapers().map(p=>({id:p.id,exam:p.exam,dateLabel:p.dateLabel,year:p.date.slice(0,4),src:p.src,srcName:p.srcName,srcType:p.srcType,note:(p.id==='p2025'?L('Official REVISED final answer key (Set A, 29 Dec 2025) extracted — hidden here, shown only after you attempt / in breakdown. 4 DELETE, Q89 B&C.','आधिकारिक संशोधित अंतिम उत्तर-कुंजी (सेट A, 29 दिसंबर 2025) निकाली गई — यहाँ छिपी है, हल करने के बाद / विश्लेषण में ही दिखेगी। 4 निरस्त, प्रश्न 89 B व C।'):L('Answer key extracted Q21–100 (Q72/Q86 unverified, excluded; Q1–20 Hindi key not extracted) — hidden here until attempt.','उत्तर-कुंजी प्रश्न 21–100 निकाली (प्रश्न 72/86 असत्यापित, बाहर; प्रश्न 1–20 हिंदी कुंजी नहीं) — हल करने तक यहाँ छिपी है।')),qs:p.qs,status:'omr',main:p,advt:p.advt}));
 const rel=pyqRelated().map((r,i)=>{const x=PYQ_EXTRA[i]||{};const yr=(r[2].match(/20\d\d/)||[''])[0];
  return {id:'r'+i,exam:L(r[0],r[1]||r[0]),dateLabel:r[2],year:x.year||yr,src:x.url||r[3],srcName:x.srcName||'',srcType:x.srcType?L(x.srcType,x.srcTypeHi||x.srcType):r[4],note:x.note?L(x.note,x.noteHi||x.note):r[5],qs:x.qs||null,key:x.key||null,status:x.status||(x.key?'omr':'source'),advt:x.advt||''}});
 return [...main,...rel].sort((a,b)=>(b.year||'').localeCompare(a.year||''));
}
function pyqStatusBadge(p){const hi=S.lang==='hi';
 if(p.status==='omr')return `<span class="badge" style="margin:0;background:#dcfce7;color:#166534">✓ ${hi?'OMR हल योग्य':'Attemptable OMR'}${p.key?' • '+p.key.length+'Q':''}</span>`;
 if(p.status==='unavailable')return `<span class="badge" style="margin:0;background:#fee2e2;color:#991b1b">${hi?'अनुपलब्ध / असत्यापित':'Unavailable / unverified'}</span>`;
 return `<span class="badge" style="margin:0;background:#fef3c7;color:#92400e">${hi?'स्रोत प्रश्न-पत्र — कुंजी नहीं निकाली':'Source paper — key not extracted'}</span>`}
pyqListHTML=function(){const hi=S.lang==='hi';const all=pyqAll();
 const sel=all.find(p=>p.id===pyqSel)||all[0];
 const years=['all',...new Set(all.map(p=>p.year).filter(Boolean))].sort((a,b)=>a==='all'?-1:b==='all'?1:b.localeCompare(a));
 const shown=all.filter(p=>(pyqYear==='all'||p.year===pyqYear)&&(pyqStatus==='all'||p.status===pyqStatus));
 const nOmr=all.filter(p=>p.status==='omr').length,nSrc=all.filter(p=>p.status==='source').length,nUn=all.filter(p=>p.status==='unavailable').length;
 const card=p=>`<article class="card" style="padding:22px;${p.id===sel.id?'border:1.5px solid var(--g-head)':''}">
  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="badge" style="margin:0;background:linear-gradient(135deg,#4a4a4a,#333);color:#f5f5f5">${esc(p.year||'—')}</span>
  <b style="font-size:18px;color:var(--g-head);flex:1;min-width:200px">${esc(p.exam)}</b>${pyqStatusBadge(p)}</div>
  <p class="sub" style="margin:12px 0">${p.qs?'? '+p.qs+' '+(hi?'प्रश्न':'Questions')+' • ':''}${esc(p.dateLabel)}${p.advt?' • '+esc(p.advt):''}</p>
  <p class="sub" style="line-height:1.6">${esc(p.note)}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:14px">
   <button class="btn btn-ghost" onclick="pyqSel='${p.id}';render()">${hi?'चयन करें':'Select'}</button>
   ${p.main?`<button class="btn btn-blue" onclick="pyqPaper='${p.id}';render();window.scrollTo(0,0)">${hi?'प्रश्न-पत्र देखें':'View Breakdown'} →</button>`:''}
   ${p.status==='omr'?`<button class="btn btn-orange" onclick="startPyqOmr('${p.id}')">⠿ ${hi?'प्रश्न हल करें':'Attempt Paper'}${p.qs?' '+p.qs+'Q':''}</button>`:''}
   <span style="flex:1"></span><a class="link" target="_blank" rel="noopener" href="${p.src}">${hi?'स्रोत':'Source'} ↗</a></div>
  <p class="sub" style="margin-top:10px">${esc(p.srcName?p.srcName+' — ':'')}${esc(p.srcType)}</p></article>`;
 const selMain=sel.main;
 return `<span class="badge">▤ ${hi?'परीक्षा अभिलेख':'EXAM ARCHIVE'}</span>
 <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px"><div>
 <h1 style="font-size:clamp(34px,4.5vw,50px);margin:12px 0 6px">${hi?'पिछले वर्ष के प्रश्न-पत्र':'Previous Year Papers'}</h1>
 <p class="sub" style="max-width:760px;line-height:1.6">${hi?'सभी वास्तविक प्रश्न-पत्र एक ही सूची में। जहाँ उत्तर-कुंजी निकाली गई है वहाँ OMR हल करें; जहाँ नहीं, वहाँ स्रोत प्रश्न-पत्र खोलें — स्थिति हर कार्ड पर स्पष्ट है।':'Every real paper in one list. Attempt OMR where the answer key is extracted; open the source paper where it is not — status is labelled on every card, nothing invented.'}</p></div>
 <div style="text-align:right"><b style="color:var(--g-head)">${all.length} ${hi?'प्रश्न-पत्र':'papers'}</b><div class="sub">${nOmr} OMR • ${nSrc} ${hi?'स्रोत':'source'} • ${nUn} ${hi?'अनुपलब्ध':'unavailable'}</div><div class="sub">UKSSSC • UKPSC • ${hi?'वर्दीधारी पद':'Uniformed posts'}</div></div></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:22px 0 10px">
 ${years.map(y=>`<button class="fchip ${pyqYear===y?'on':''}" onclick="pyqYear='${y}';render()">${y==='all'?(hi?'सभी वर्ष':'All Years'):y}</button>`).join('')}</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px">
 ${[['all',hi?'सभी स्थिति':'All status'],['omr','✓ OMR'],['source',hi?'स्रोत प्रश्न-पत्र':'Source paper'],['unavailable',hi?'अनुपलब्ध':'Unavailable']].map(([k,lb])=>`<button class="fchip ${pyqStatus===k?'on':''}" onclick="pyqStatus='${k}';render()">${lb}</button>`).join('')}
 <span class="sub" style="align-self:center">${shown.length}/${all.length} ${hi?'दिख रहे हैं':'shown'}</span></div>
 <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:18px;align-items:start" class="pyqgrid">
 <div style="display:grid;gap:16px">${shown.length?shown.map(card).join(''):`<div class="card" style="padding:24px">${hi?'इस फ़िल्टर में कोई प्रश्न-पत्र नहीं।':'No papers in this filter.'}</div>`}
  <div class="card hero" style="padding:26px"><span class="rec">${hi?'पैटर्न अभ्यास':'PATTERN PRACTICE'}</span>
  <h2 style="font-size:26px;margin:12px 0 4px">${hi?'पिछले पैटर्न का मॉक — 40 प्रश्न':'Previous-Pattern Mock — 40Q'}</h2><p>48 ${hi?'मिनट':'min'} • +1 / −0.25 • OMR</p>
  <button class="btn btn-orange" onclick="startMock('pyq')">${t('register')} →</button></div></div>
 <div style="display:grid;gap:16px;position:sticky;top:96px">
  <div class="card" style="padding:24px"><div style="display:flex;justify-content:space-between"><span class="sub" style="letter-spacing:.14em;font-size:11px">${hi?'चयनित प्रश्न-पत्र':'SELECTED PAPER'}</span><span class="badge" style="margin:0">${esc(sel.year||'')}</span></div>
  <h3 style="font-size:23px;margin:12px 0 4px">${esc(sel.exam)}</h3><p class="sub">${esc(sel.dateLabel)}</p>
  <div style="margin:14px 0">${pyqStatusBadge(sel)}</div>
  ${selMain?`<h4 style="margin:18px 0 6px">${hi?'प्रश्न-पत्र विश्लेषण':'Paper Breakdown'}</h4>
  ${selMain.sections.map(s=>`<div style="margin-top:14px"><div style="display:flex;justify-content:space-between"><span>${esc(s[0].split('(')[0].trim())}</span><b>${s[1]} Qs</b></div>
  <div class="accbar" style="margin-top:6px"><i style="width:${s[1]}%"></i></div></div>`).join('')}`:`<p class="sub" style="line-height:1.65">${esc(sel.note)}</p>`}
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">
   ${selMain?`<button class="btn btn-blue" onclick="pyqPaper='${sel.id}';render();window.scrollTo(0,0)">▶ ${hi?'विश्लेषण खोलें':'Open Breakdown'}</button>`:''}
   ${sel.status==='omr'?`<button class="btn btn-orange" onclick="startPyqOmr('${sel.id}')">⠿ ${hi?'प्रश्न हल करें':'Attempt Paper'}</button>`:''}
   <a class="btn btn-ghost" target="_blank" rel="noopener" href="${sel.src}">⇩ ${hi?'स्रोत प्रश्न-पत्र':'Source Paper'} ↗</a></div>
  <p class="sub" style="margin-top:12px;line-height:1.6">${esc(sel.srcName?sel.srcName+' — ':'')}${esc(sel.srcType)}</p></div>
 </div></div>
 <div class="card" style="margin-top:18px"><h3 style="color:var(--g-head)">${hi?'दोहराए विषय व ईमानदारी टिप्पणी':'Repeat topics & honesty note'}</h3>
 <div class="repeatgrid" style="margin-top:14px">${pyqRepeat().map(r=>`<div class="repeatitem"><b>${esc(r[0])}</b>${r[1]?`<div class="sub">${esc(r[1])}</div>`:''}</div>`).join('')}</div>
 <p class="sub" style="margin-top:16px;line-height:1.65">${hi?'वास्तविक प्रश्न व विकल्प पोर्टल के अंदर हैं जहाँ स्रोत प्रतिलेखन से निकाले गए; वहीं हल करें। जहाँ नहीं निकाले, कार्ड पर स्पष्ट लिखा है व स्रोत लिंक है। 2018/2019/2023 कांस्टेबल दावे सत्यापित नहीं — अनुपलब्ध चिह्नित।':'Actual questions + options are inside the portal where extracted from the source transcription; attempt there. Where not extracted, the card says so plainly and links the source. 2018/2019/2023 constable claims are unverified — labelled unavailable.'}</p></div>
 <style>@media(max-width:1020px){.pyqgrid{grid-template-columns:1fr!important}.pyqgrid>div:last-child{position:static!important}}</style>`};
/* Generic OMR for extracted-key papers beyond the main two */
const _pyqOmrOrig=pyqOmrHTML;
pyqOmrHTML=function(){const id=pyqOmr.paper||'p2022';
 if(id==='p2025'||id==='p2022')return _pyqOmrOrig();
 const p=pyqAll().find(x=>x.id===id);if(!p||!p.key)return _pyqOmrOrig();
 const hi=S.lang==='hi',qs=p.qs||p.key.length;
 const stateOf=n=>{const k=p.key[n-1],mine=pyqOmr.ans[n];if(!k||k==='-')return'flag';if(!mine)return'blank';return k===mine?'right':'wrong'};
 const rows=Array.from({length:qs},(_,i)=>i+1).map(n=>{const k=p.key[n-1],mine=pyqOmr.ans[n],st=pyqOmr.done?stateOf(n):'';
  if(pyqOmr.done&&omrFilter!=='all'&&omrFilter!==st)return'';
  return `<div class="omrrow ${st}"><b class="omrn">${n}</b>
   <span class="omrbubbles">${'ABCD'.split('').map(ch=>`<button class="omrb ${mine===ch?'sel':''} ${pyqOmr.done&&k===ch?'key':''}" ${pyqOmr.done?'disabled':''} onclick="omrPick(${n},'${ch}')" aria-label="Q${n} ${ch}">${ch}</button>`).join('')}</span>
   ${!k||k==='-'?srcBadge(L('key not extracted — not scored','कुंजी नहीं निकाली — मूल्यांकन नहीं'),'src-warn'):''}
   ${pyqOmr.done?`<span class="sub omrtopic">• ${L('key','कुंजी')} ${k||'—'}${mine?' • '+L('you','आप')+' '+mine:''}</span>`:''}</div>`}).join('');
 let result='';
 if(pyqOmr.done){let right=0,wrong=0,skip=0,scored=0;
  for(let n=1;n<=qs;n++){const st=stateOf(n);if(st==='flag')continue;scored++;if(st==='right')right++;else if(st==='wrong')wrong++;else skip++}
  const score=right-wrong*0.25;
  result=`<div class="card" style="margin:18px 0"><h3>${L('Your OMR Result','आपका OMR परिणाम')}</h3>
   <div class="stats3"><div><b>${score.toFixed(2)}</b><small>${L('score of','अंक, कुल')} ${scored} ${L('scored questions','मूल्यांकित प्रश्न')} (+1 / −0.25)</small></div>
   <div><b>${right}</b><small>${L('correct','सही')}</small></div><div><b>${wrong}</b><small>${L('wrong','गलत')}</small></div><div><b>${skip}</b><small>${L('blank','रिक्त')}</small></div></div>
   <p class="sub" style="line-height:1.65;margin-top:12px">${esc(p.note)}</p>
   <div class="revtabs">${[['all',L('All','सभी')],['right','✓ '+L('Correct','सही')],['wrong','✗ '+L('Wrong','गलत')],['blank','— '+L('Skipped','छोड़े गए')]].map(([k,lb])=>`<button class="revtab ${k==='right'?'correct':k==='wrong'?'wrong':k==='blank'?'skipped':''} ${omrFilter===k?'on':''}" onclick="omrFilter='${k}';render()">${lb}</button>`).join('')}</div>
   <button class="btn btn-ghost" onclick="omrReset()">${L('Reset OMR Sheet','OMR उत्तर-पत्रक रीसेट करें')}</button></div>`}
 const answered=Object.keys(pyqOmr.ans).length;
 const submitBtn=pyqOmr.done?'':`<button class="btn btn-orange" onclick="appConfirm(L('Submit OMR sheet? Answers cannot be changed after submission.','OMR उत्तर-पत्रक जमा करें? जमा करने के बाद उत्तर बदले नहीं जा सकेंगे।'),omrSubmit,'📝')">${L('Submit OMR','OMR जमा करें')} (${answered}/${qs})</button>`;
 return `<button class="btn btn-ghost" onclick="go('pyq')">← ${t('pyq')}</button>
 <h1 style="margin-top:16px">${L('OMR Attempt','OMR प्रयास')} — ${esc(p.exam)} (${esc(p.dateLabel)})</h1>
 <p class="sub" style="max-width:880px;line-height:1.65">${L('Question text is at the source paper — open it in a new tab, solve, mark A–D here. +1 / −0.25. Answers saved in this browser per paper.','प्रश्न-पाठ स्रोत प्रश्न-पत्र पर है — नए टैब में खोलें, हल करें, यहाँ A–D चिह्नित करें। +1 / −0.25। उत्तर प्रति प्रश्न-पत्र इस ब्राउज़र में सुरक्षित।')}</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0">
  <a class="btn btn-blue" target="_blank" rel="noopener" href="${p.src}">${L('Open Source Paper','स्रोत प्रश्न-पत्र खोलें')} (${qs}Q) ↗</a>${submitBtn}</div>
 ${result}<div class="card omrsheet">${rows}</div>
 ${submitBtn?`<div style="margin-top:16px">${submitBtn}</div>`:''}`};
/* Correction 31 Dec: 2016 constable = women constable same paper; direct PDFs 2014/2012/2010 */
PYQ_EXTRA[8].key="CDACABCBACABDBCBA--ACBAACDDBDBCABCABDACADBACBDACDAACBDACACCBDACBCDCBADDABCDADBCCBDBBACACDACDCBDCABDD";
PYQ_EXTRA[8].note="100Q • key extracted 98/100 (Q18/Q19 marked no valid answer in transcription, unscored) — questions + options in portal — attempt here";
PYQ_EXTRA[7]={url:"https://drive.google.com/file/d/13dmGz2462kX2Wh1BbXDs-ALhdRAH2hVM/view?usp=drivesdk",qs:100,key:PYQ_EXTRA[8].key,status:"omr",srcName:"Drive PDF + TheExamPillar/Studyfry transcription",note:"Same 10 Jul 2016 paper as Women Police Constable below (duplicate listing, verified) — direct PDF at source, same OMR key 98/100",noteHi:"नीचे महिला पुलिस कांस्टेबल वाला ही 10 जुलाई 2016 प्रश्न-पत्र (दोहरी सूची, सत्यापित) — सीधा PDF स्रोत पर, वही OMR कुंजी 98/100"};
PYQ_EXTRA[9].url="https://drive.google.com/file/d/1eOLsiXWkUbwL3Gfx9YUInobrTC57QH_w/view?usp=drivesdk";PYQ_EXTRA[9].srcName="Drive PDF (direct)";PYQ_EXTRA[9].qs=100;
PYQ_EXTRA[10].url="https://drive.google.com/file/d/1-1QzdsCe8E8fn_Pjjp2IGFONBZozkiL4/view?usp=drivesdk";PYQ_EXTRA[10].srcName="Drive PDF (direct)";
PYQ_EXTRA[11].url="https://drive.google.com/file/d/1aJ9mpQP4e5MLHG9rErMHk_lLRu9Et9AM/view?usp=drivesdk";PYQ_EXTRA[11].srcName="Drive PDF (direct)";
