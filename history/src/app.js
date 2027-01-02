/* ============ CHAPTER MAP (McGraw Hill Indian History themes + AP history) ============ */
const GROUPS = [
 {id:'t1', en:'Ancient India', te:'ప్రాచీన భారతదేశం', ch:[
  ['prehistory','Ancient Prehistory','చరిత్ర పూర్వ యుగం'],
  ['chalco','Chalcolithic and Megalithic Age','తామ్ర శిలా, బృహత్ శిలా యుగాలు'],
  ['indus','Indus Valley Civilisation','సింధూ లోయ నాగరికత'],
  ['vedic','The Vedic Age','వైదిక కాలం'],
  ['sixth','Sixth Century BC: Buddhism and Jainism','క్రీ.పూ. 6వ శతాబ్దం: బౌద్ధం, జైనం'],
  ['maurya','Mauryan Age','మౌర్య యుగం'],
  ['postmaurya','Post-Mauryan Dynasties','మౌర్యానంతర రాజవంశాలు'],
  ['gupta','Gupta Age and Vakatakas','గుప్త యుగం, వాకాటకులు']]},
 {id:'t2', en:'Early Medieval India', te:'పూర్వ మధ్యయుగ భారతదేశం', ch:[
  ['postgupta','Post-Gupta Dynasties','గుప్తానంతర రాజవంశాలు'],
  ['earlymed','Early Medieval Dynasties','పూర్వ మధ్యయుగ రాజవంశాలు']]},
 {id:'t3', en:'Medieval India', te:'మధ్యయుగ భారతదేశం', ch:[
  ['c13','13th–14th Century: Delhi Sultanate','13–14 శతాబ్దాలు: ఢిల్లీ సుల్తానులు'],
  ['c14','14th–15th Century: Regional Kingdoms','14–15 శతాబ్దాలు: ప్రాంతీయ రాజ్యాలు'],
  ['mughal','Mughal India','మొఘల్ భారతదేశం'],
  ['maratha','Marathas and Sikhs','మరాఠాలు, సిక్కులు'],
  ['bhakti','Bhakti and Sufism','భక్తి, సూఫీ ఉద్యమాలు']]},
 {id:'t4', en:'Modern India', te:'ఆధునిక భారతదేశం', ch:[
  ['c18','Eighteenth Century India','18వ శతాబ్దపు భారతదేశం'],
  ['europeans','Advent of Europeans','ఐరోపావారి రాక'],
  ['britraj','Establishment of British Raj','బ్రిటిష్ పాలన స్థాపన'],
  ['consol','Consolidation of British Raj','బ్రిటిష్ పాలన సుస్థిరత'],
  ['econ','Economic Policies of British Raj','బ్రిటిష్ ఆర్థిక విధానాలు'],
  ['reform','Socio-Religious Reform Movements','సామాజిక–మత సంస్కరణ ఉద్యమాలు'],
  ['revolts','Peasant and Tribal Revolts','రైతు, గిరిజన తిరుగుబాట్లు'],
  ['r1857','Revolt of 1857','1857 తిరుగుబాటు'],
  ['nm1','National Movement (1857–1915)','జాతీయోద్యమం (1857–1915)'],
  ['nm2','National Movement (1915–1947)','జాతీయోద్యమం (1915–1947)'],
  ['facts','Press, Congress Sessions, Governors-General','పత్రికలు, కాంగ్రెస్ సమావేశాలు, గవర్నర్ జనరల్స్'],
  ['postind','Post-Independence India','స్వాతంత్ర్యానంతర భారతదేశం']]},
 {id:'tz', en:'Order Master', te:'క్రమం (ఆర్డర్ మాస్టర్)', ch:[
  ['ordermaster','Order: Viceroys, Wars, Committees, Books, Kings, Events','క్రమం: వైస్రాయ్లు, యుద్ధాలు, కమిటీలు, గ్రంథాలు, రాజులు, సంఘటనలు']]},
 {id:'t5', en:'Art and Culture', te:'కళలు, సంస్కృతి', ch:[
  ['caves','Caves, Temples and Architecture','గుహలు, ఆలయాలు, వాస్తుశిల్పం'],
  ['music','Indian Music','భారతీయ సంగీతం'],
  ['dance','Indian Dances','భారతీయ నృత్యాలు'],
  ['crafts','Handicrafts','హస్తకళలు'],
  ['theatre','Theatre Forms','నాటక రూపాలు'],
  ['puppet','Puppetry','తోలుబొమ్మలాట'],
  ['martial','Martial Arts','యుద్ధ కళలు'],
  ['unesco','UNESCO Heritage and GI Tags','యునెస్కో వారసత్వం, జి.ఐ. ట్యాగ్‌లు'],
  ['lang','Languages, Scripts and Literature','భాషలు, లిపులు, సాహిత్యం'],
  ['philo','Schools of Philosophy','తాత్విక సంప్రదాయాలు'],
  ['scitech','Science and Technology (Ancient, Medieval)','ప్రాచీన, మధ్యయుగ విజ్ఞానం'],
  ['fest','Festivals of India','భారతీయ పండుగలు'],
  ['coins','Numismatics (Coins)','నాణేల అధ్యయనం'],
  ['travellers','Foreign Travellers','విదేశీ యాత్రికులు']]},
 {id:'ap', en:'Andhra Pradesh History', te:'ఆంధ్రప్రదేశ్ చరిత్ర', ch:[
  ['ap-geo','Geography and Sources','భౌగోళిక నేపథ్యం, ఆధారాలు'],
  ['ap-pre','Prehistoric Andhra','చరిత్ర పూర్వ ఆంధ్ర'],
  ['ap-sata','Satavahanas','శాతవాహనులు'],
  ['ap-ikshvaku','Ikshvakus','ఇక్ష్వాకులు'],
  ['ap-postik','Post-Ikshvaku Dynasties and Vishnukundins','ఇక్ష్వాకుల తర్వాతి రాజవంశాలు, విష్ణుకుండినులు'],
  ['ap-chalukya','Eastern Chalukyas of Vengi','వేంగి తూర్పు చాళుక్యులు'],
  ['ap-kakatiya','Kakatiyas','కాకతీయులు'],
  ['ap-reddi','Musunuri Nayakas, Reddis, Velamas','ముసునూరి నాయకులు, రెడ్డి రాజ్యాలు, వెలమలు'],
  ['ap-vijay','Vijayanagara Empire','విజయనగర సామ్రాజ్యం'],
  ['ap-qutb','Qutb Shahis of Golconda','గోల్కొండ కుతుబ్ షాహీలు'],
  ['ap-asaf','Asaf Jahis (Nizams)','అసఫ్ జాహీలు (నిజాంలు)'],
  ['ap-british','British Rule in Andhra','ఆంధ్రలో బ్రిటిష్ పాలన'],
  ['ap-reform','Social Reform and Telugu Renaissance','సంఘ సంస్కరణ, తెలుగు పునరుజ్జీవనం'],
  ['ap-national','National Movement in Andhra','ఆంధ్రలో జాతీయోద్యమం'],
  ['ap-andhra','Andhra Movement and Andhra State (1953)','ఆంధ్రోద్యమం, ఆంధ్ర రాష్ట్రం (1953)'],
  ['ap-hyd','Hyderabad State and Telangana Struggle','హైదరాబాద్ రాష్ట్రం, తెలంగాణ సాయుధ పోరాటం'],
  ['ap-1956','Formation of Andhra Pradesh (1956)','ఆంధ్రప్రదేశ్ అవతరణ (1956)'],
  ['ap-after','Movements after 1956','1956 తర్వాతి ఉద్యమాలు'],
  ['ap-2014','Bifurcation (2014)','రాష్ట్ర విభజన (2014)'],
  ['ap-culture','Telugu Literature and Culture','తెలుగు సాహిత్యం, సంస్కృతి']]},
 {id:'ap2', en:'AP History Part 2', te:'ఆంధ్రప్రదేశ్ చరిత్ర – పార్ట్ 2', ch:[
  ['ap2-early','Early Andhras and Stone Age Sites','ఆంధ్రుల తొలి చరిత్ర, శిలాయుగ అవశేషాలు'],
  ['ap2-sata','Satavahanas','శాతవాహనులు'],
  ['ap2-postsata','Post-Satavahana Kingdoms','శాతవాహనానంతర రాజ్యాలు'],
  ['ap2-vengi','Eastern (Vengi) Chalukyas','వేంగీ చాళుక్యులు'],
  ['ap2-kakatiya','Kakatiyas and the Palnadu War','కాకతీయులు, పల్నాటి యుద్ధం'],
  ['ap2-reddi','Reddi Kingdoms','రెడ్డి రాజులు'],
  ['ap2-vijay','Vijayanagara Empire','విజయనగర సామ్రాజ్యం'],
  ['ap2-qutb','Qutb Shahis','కుతుబ్‌షాహీలు'],
  ['ap2-asaf','Asaf Jahis and Salar Jung Reforms','అసఫ్ జాహీ వంశం, సాలార్‌జంగ్ సంస్కరణలు'],
  ['ap2-brit','Europeans, British Power and 1857','యూరోపియన్ల రాక, బ్రిటిష్ అధికారం, 1857'],
  ['ap2-renai','Social and Cultural Awakening','సామాజిక, సాంస్కృతిక జాగృతి'],
  ['ap2-national','National Movement in Andhra (1885–1947)','ఆంధ్రాలో జాతీయోద్యమం (1885–1947)'],
  ['ap2-state','Formation of Andhra State and Andhra Pradesh','ఆంధ్రరాష్ట్ర, ఆంధ్రప్రదేశ్ అవతరణ'],
  ['ap2-after','Events after 1956','1956 తర్వాతి ముఖ్య సంఘటనలు']]}
];

const TIMELINE = [
 ['c. 2600–1900 BCE','Mature Indus Valley Civilisation'],['c. 1500–600 BCE','Vedic age'],['6th century BCE','Mahavira, Buddha; rise of Magadha'],
 ['c. 322 BCE','Mauryan empire founded'],['c. 261 BCE','Kalinga war'],['c. 1st century BCE','Satavahanas rise in the Deccan'],['78 CE','Saka era (Kanishka)'],
 ['c. 320 CE','Gupta era begins'],['606 CE','Harsha’s reign begins'],['624 CE','Eastern Chalukyas of Vengi founded'],['1025','Mahmud of Ghazni attacks Somnath'],
 ['1163','Thousand Pillar temple, Hanumakonda'],['1192','Second Battle of Tarain'],['1206','Delhi Sultanate founded'],['1323','Fall of the Kakatiyas'],
 ['1336','Vijayanagara founded'],['1347','Bahmani kingdom founded'],['1398','Timur sacks Delhi'],['1498','Vasco da Gama at Calicut'],['1509','Krishnadevaraya’s reign begins'],
 ['1518','Qutb Shahi dynasty founded'],['1526','First Battle of Panipat'],['1565','Battle of Talikota'],['1591','Hyderabad and Charminar'],['1611','English factory at Masulipatnam'],
 ['1687','Aurangzeb annexes Golconda'],['1707','Death of Aurangzeb'],['1724','Asaf Jahi dynasty founded'],['1757','Plassey; Bobbili'],['1764','Buxar'],
 ['1798','Subsidiary Alliance (Hyderabad first)'],['1800','Ceded Districts to the British'],['1857','Revolt of 1857'],['1881','First widow remarriage in Andhra'],['1885','INC founded'],
 ['1905','Partition of Bengal'],['1913','First Andhra Mahasabha, Bapatla'],['1917','Champaran'],['1919','Jallianwala Bagh'],['1922–24','Rampa rebellion'],
 ['1930','Dandi March'],['1937','Sri Bagh Pact'],['1942','Quit India'],['1947','Independence'],['1948','Operation Polo'],['1950','Constitution in force'],
 ['15 Dec 1952','Death of Potti Sriramulu'],['1 Oct 1953','Andhra State'],['1 Nov 1956','Andhra Pradesh'],['1973','Article 371D'],['2 Jun 2014','Telangana formed']
];

const TECHNIQUES = [
 ['Anchor dates','Learn the Timeline dates first. Place every other event before or after one of them.'],
 ['Order games','In Kings & Kingdoms, tap the dynasties or kings in the right order. Do it daily until you make no mistakes.'],
 ['Story links','Turn a date into a short story. Example: “1565 — Talikota: the city fell, the stones still stand.”'],
 ['First-letter codes','Make a sentence from first letters. Example: “Some Sweet Tasty Apples” for Vijayanagara’s four dynasties.'],
 ['Cause → effect chains','Read each chapter’s chain aloud. One link reminds you of the next.'],
 ['Map route','Walk across the AP map in your mind, from Srikakulam to Anantapur. Pin each dynasty to the place it ruled.'],
 ['Recall first','In the Daily Prelims, answer before you look. Wrong answers come back on later days until you get them right.'],
 ['Spaced revision','Revise a chapter after 1 day, 3 days, 7 days and 21 days. Progress shows which chapters you read.'],
 ['Teach it','Explain one chapter aloud in Telugu in two minutes. Where you stop is what to revise.']
];

/* ============ STATE ============ */
let S = {};
try{ S = JSON.parse(localStorage.getItem('itihasam_v2')) || {}; }catch(e){ S = {}; }
S.seen = S.seen || []; S.wrong = S.wrong || {};
if(!S.right){ S.right = {}; S.seen.forEach(i => { if(!S.wrong[i]) S.right[i] = 1; }); }
 S.days = S.days || {}; S.read = S.read || {}; S.orders = S.orders || {};
let LANG = S.lang || 'en';
let R = S.route || 'home';
if(/^#paper/.test(location.hash||'')){ R = 'paper'; S.pdate = todayStr(); }
let Z = null;          /* current non-daily quiz (chapter or mock) */
let G = null;          /* current order game */
let TIMER = null;
function save(){ try{ localStorage.setItem('itihasam_v2', JSON.stringify(S)); }catch(e){} }

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T = (en, te) => (LANG === 'te' && te) ? te : en;
const DAILY = 30, MOCK = 50;
const CHAPTERS = []; GROUPS.forEach(g => g.ch.forEach(c => CHAPTERS.push({id:c[0], en:c[1], te:c[2], g})));

/* ============ EXTRA QUESTIONS FROM CHAPTER DATA ============ */
/* Made from timelines, writings, monuments and inscriptions, so every chapter has enough for daily tests.
   Built in a fixed order, so question numbers stay the same on every visit. */
(function(){
 const hash = s => { let h = 2166136261; for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
 const ok = v => v && !/^[—-]/.test(v) && v.length >= 2 && v.length < 95;
 const have = new Set(BANK.map(q => q[0]+'|'+q[1]));
 function wrongs(ans, own, wider, key){
  const a = ans.toLowerCase(), used = new Set([a]), out = [];
  const add = list => { list.filter(ok).slice().sort((x,y) => hash(key+x) - hash(key+y)).forEach(v => { const k = v.toLowerCase(); if(out.length < 3 && !used.has(k) && !k.includes(a) && !a.includes(k)){ used.add(k); out.push(v); } }); };
  add(own); if(out.length < 3) add(wider);
  return out.length === 3 ? out : null;
 }
 function add(ch, q, ans, own, wider, expl, asp){
  if(!ok(ans) || have.has(ch+'|'+q) || q.toLowerCase().includes(ans.toLowerCase())) return;
  const w = wrongs(ans, own, wider, q); if(!w) return;
  have.add(ch+'|'+q); BANK.push([ch, q, [ans].concat(w), expl, asp]);
 }
 const col = (rows, i) => (rows||[]).map(r => r[i]).filter(Boolean);
 const uniq = (rows, i) => { const c = {}; (rows||[]).forEach(r => c[r[i]] = (c[r[i]]||0)+1); return v => c[v] === 1; };
 GROUPS.forEach(g => {
  const all = f => [].concat(...g.ch.map(c => f(c[0])));
  const P = {
   who: all(id => col((TLD[id]||{}).rulers, 1)), yr: all(id => col((TLD[id]||{}).events, 0)),
   au: all(id => col((TLD[id]||{}).writings, 1)), mp: all(id => col((ARTD[id]||{}).monuments, 1)),
   mb: all(id => col((ARTD[id]||{}).monuments, 2)), ip: all(id => col(INSD[id], 1)), it: all(id => col(INSD[id], 3))
  };
  g.ch.forEach(c => {
   const id = c[0], t = TLD[id] || {}, a = ARTD[id] || {}, ins = (INSD[id]||[]).filter(r => ok(r[0]));
   const R = t.rulers || [], E = t.events || [], W = t.writings || [], M = (a.monuments||[]).filter(m => ok(m[0]));
   const oneNote = uniq(R, 2), oneYear = uniq(R, 0), oneDate = uniq(E, 0);
   E.forEach(e => { if(oneDate(e[0])) add(id, 'When did this happen: “'+e[1]+'”?', e[0], col(E,0), P.yr, e[1]+' — '+e[0]+'.', 'Events'); });
   R.forEach(r => {
    const ex = r[1]+' ('+r[0]+')'+(r[2] ? ': '+r[2] : '')+'.';
    if(r[2] && r[2].length >= 8 && oneNote(r[2])) add(id, 'Who is described here: “'+r[2]+'”?', r[1], col(R,1), P.who, ex, 'Rulers');
    if(ok(r[0]) && oneYear(r[0])) add(id, 'Who belongs to the period '+r[0]+'?', r[1], col(R,1), P.who, ex, 'Rulers');
   });
   W.forEach(w => { if(ok(w[1]) && w[1] !== w[0]) add(id, 'Who wrote or composed “'+w[0]+'”?', w[1], col(W,1), P.au, w[0]+' — '+w[1]+(w[2] ? ' ('+w[2]+')' : '')+'.', 'Literature'); });
   M.forEach(m => {
    const ex = m[0]+', '+m[1]+' — '+m[2]+(m[3] ? '. '+m[3] : '')+'.';
    add(id, 'Where is the '+m[0]+'?', m[1], col(M,1), P.mp, ex, 'Art & architecture');
    const mine = col(M,2); add(id, 'Which ruler, dynasty or builder is linked with the '+m[0]+'?', m[2], [], P.mb.filter(v => !mine.includes(v)), ex, 'Art & architecture');
   });
   ins.forEach(r => {
    const ex = r[0]+' ('+r[1]+'; '+r[2]+'): '+r[3]+'.';
    add(id, 'Where is the '+r[0]+' found?', r[1], col(ins,1), P.ip, ex, 'Inscriptions');
    add(id, 'What does the '+r[0]+' tell us?', r[3], col(ins,3), P.it, ex, 'Inscriptions');
   });
  });
 });
 /* Hand-written aspect questions (administration, society & economy, art, culture) */
 ASPQ.forEach(q => { if(!have.has(q[0]+'|'+q[1])){ have.add(q[0]+'|'+q[1]); BANK.push(q); } });
 /* Statement questions from the Life and Art notes. Wrong options come from chapters of a different era, so only one option fits. */
 const ERA = {t1:1, t2:2, t3:3, t4:4};
 const apEra = {'ap-geo':1,'ap-pre':1,'ap-sata':1,'ap-ikshvaku':1,'ap-postik':1,'ap-chalukya':2,'ap-kakatiya':3,'ap-reddi':3,'ap-vijay':3,'ap-qutb':3,'ap2-early':1,'ap2-sata':1,'ap2-postsata':1,'ap2-vengi':2,'ap2-kakatiya':3,'ap2-reddi':3,'ap2-vijay':3,'ap2-qutb':3};
 const era = c => (c.g.id === 'ap' || c.g.id === 'ap2') ? (apEra[c.id] || 4) : (ERA[c.g.id] || 0);
 const LK = [['social life','Society & economy'],['the economy','Society & economy'],['administration and politics','Administration & politics'],['agriculture','Society & economy'],['trade','Society & economy'],['income and taxes','Society & economy']];
 const okS = v => v && v.length >= 12 && v.length < 160;
 const stmt = (id, label, q, ans, pool, asp, key) => {
  if(!okS(ans) || have.has(id+'|'+q)) return;
  const w = []; const seen = new Set([ans]);
  pool.filter(okS).sort((x,y) => hash(key+x) - hash(key+y)).forEach(v => { if(w.length < 3 && !seen.has(v)){ seen.add(v); w.push(v); } });
  if(w.length === 3){ have.add(id+'|'+q); BANK.push([id, q, [ans].concat(w), label+': '+ans, asp]); }
 };
 CHAPTERS.forEach(c => {
  const e = era(c), others = CHAPTERS.filter(o => o.g.id !== 't5' && era(o) && era(o) !== e);
  if(c.g.id !== 't5' && e && LIFE[c.id]) LK.forEach((k, i) => stmt(c.id, c.en+' — '+k[0], 'Which statement fits '+k[0]+' in “'+c.en+'”?', LIFE[c.id][i], others.map(o => (LIFE[o.id]||[])[i]), k[1], c.id+i));
  const ar = ARTD[c.id]; if(!ar) return;
  const pool = c.g.id === 't5' ? CHAPTERS.filter(o => o.g.id === 't5' && o.id !== c.id) : others;
  ar.features.slice(0,3).forEach((f, i) => stmt(c.id, c.en+' — art feature', 'Which is a feature of art and architecture in “'+c.en+'”?', f, [].concat(...pool.map(o => (ARTD[o.id]||{features:[]}).features)), 'Art & architecture', c.id+'f'+i));
 });
})();
/* ============ APPSC-PATTERN QUESTIONS ============ */
/* Same formats as the APPSC Group 1 Prelims paper: match the following, multi-statement codes,
   Statement I / II, incorrect statement, wrongly matched pair, chronology, "which of the above belong". */
const PAT_TYPES = ['Statements','Match the following','Incorrect statement','Chronology','Which belong','Wrongly matched','Concept'];
const RN = ['I','II','III','IV','V'];
function hashS(s){ let h = 2166136261; for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed){ let t = seed >>> 0; return () => { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
function seeded(arr, key){ const r = rng(hashS(String(key))), a = arr.slice(); for(let i = a.length-1; i > 0; i--){ const j = Math.floor(r()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; }
function eraOf(c){ const ap = {'ap-geo':1,'ap-pre':1,'ap-sata':1,'ap-ikshvaku':1,'ap-postik':1,'ap-chalukya':2,'ap-kakatiya':3,'ap-reddi':3,'ap-vijay':3,'ap-qutb':3,'ap2-early':1,'ap2-sata':1,'ap2-postsata':1,'ap2-vengi':2,'ap2-kakatiya':3,'ap2-reddi':3,'ap2-vijay':3,'ap2-qutb':3}; return (c.g.id === 'ap' || c.g.id === 'ap2') ? (ap[c.id] || 4) : ({t1:1,t2:2,t3:3,t4:4}[c.g.id] || 0); }
function yearOf(s){
 if(!s || /lakh|million/i.test(s)) return null;
 const bc = /\bBC/.test(s);
 let m = s.match(/(\d{1,2})(st|nd|rd|th)\s*c/); if(m){ const c = +m[1]*100-50; return bc ? -c : c; }
 m = s.match(/\d{3,4}/) || ((/\b(BC|AD)\b/.test(s)) && s.match(/\d+/)); if(!m) return null;
 return bc ? -Number(m[0]) : Number(m[0]);
}
(function(){
 const okv = v => v && !/^[—-]/.test(v) && v.length >= 2 && v.length < 80;
 const distinct = rows => { const ks = new Set(), vs = []; return rows.filter(r => { const k = r[0].toLowerCase(), v = r[1].toLowerCase(); if(ks.has(k) || vs.some(x => x === v || x.includes(v) || v.includes(x))) return false; ks.add(k); vs.push(v); return true; }); };
 const have = new Set(BANK.map(q => q[0]+'|'+q[1]));
 const push = (ch, q, opts, ex, asp, extra) => { if(have.has(ch+'|'+q) || new Set(opts).size !== 4) return; have.add(ch+'|'+q); BANK.push([ch, q, opts, ex, asp, extra]); };
 const PERMS = []; (function p(a, r){ if(!a.length){ PERMS.push(r); return; } a.forEach((x,i) => p(a.slice(0,i).concat(a.slice(i+1)), r.concat(x))); })([0,1,2,3], []);
 const subsetLabel = (s, n) => { const r = s.map(i => RN[i]); return r.length === n ? (n === 3 ? 'I, II and III' : 'I, II, III and IV') : r.length === 1 ? r[0]+' only' : r.slice(0,-1).join(', ')+' and '+r[r.length-1]+(r.length < n ? ' only' : ''); };
 const subsets = n => { const out = []; for(let m = 1; m < (1<<n); m++){ const s = []; for(let i = 0; i < n; i++) if(m & (1<<i)) s.push(i); out.push(s); } return out; };
 const codeOpts = (correct, n, key) => { const all = subsets(n).map(s => subsetLabel(s, n)).filter(l => l !== correct); return [correct].concat(seeded(all, key).slice(0,3)); };

 CHAPTERS.forEach(c => {
  const id = c.id, en = c.en, t = TLD[id] || {}, a = ARTD[id] || {};
  const F = [
   {n:'w', h1:'Work', h2:'Author', rows:(t.writings||[]).filter(w => okv(w[0]) && okv(w[1]) && w[0] !== w[1]).map(w => [w[0], w[1]]), st:(k,v) => '“'+k+'” was written by '+v+'.'},
   {n:'m', h1:'Monument', h2:'Place', rows:(a.monuments||[]).filter(m => okv(m[0]) && okv(m[1])).map(m => [m[0], m[1]]), st:(k,v) => 'The '+k+' is located at '+v+'.'},
   {n:'i', h1:'Inscription', h2:'Place', rows:(INSD[id]||[]).filter(r => okv(r[0]) && okv(r[1])).map(r => [r[0], r[1]]), st:(k,v) => 'The '+k+' is found at '+v+'.'},
   {n:'r', h1:'Ruler / person', h2:'Known for', rows:(t.rulers||[]).filter(r => okv(r[1]) && r[2] && r[2].length >= 8 && r[2].length < 80).map(r => [r[1], r[2]]), st:(k,v) => k+' is known for: '+v+'.'},
   {n:'e', h1:'Event', h2:'Year', rows:(t.events||[]).filter(e => okv(e[0]) && e[1] && e[1].length < 80).map(e => [e[1], e[0]]), st:(k,v) => 'The event “'+k+'” is dated '+v+'.'}
  ].map(f => Object.assign(f, {rows:distinct(f.rows)}));
  const pair = (k,v) => k+' : '+v;

  /* statements: true or false versions */
  const cands = [];
  F.forEach(f => { if(f.rows.length >= 2) f.rows.forEach((r, i) => { const alt = seeded(f.rows.filter((_,j) => j !== i), id+f.n+i)[0][1]; cands.push({T:f.st(r[0], r[1]), F:f.st(r[0], alt), fix:r[0]+' — '+r[1]}); }); });

  F.forEach(f => {
   const R = seeded(f.rows, id+f.n);
   if(R.length >= 4){ /* match the following */
    const four = R.slice(0,4), l1 = four.map(r => r[0]), l2 = seeded(four.map(r => r[1]), id+f.n+'l2');
    const code = p => p.map((x,i) => 'ABCD'[i]+'–'+RN[x]).join(', ');
    const right = four.map(r => l2.indexOf(r[1]));
    const wrong = seeded(PERMS.filter(p => p.join() !== right.join()), id+f.n+'pm').slice(0,3);
    push(id, 'Match List-I ('+f.h1+') with List-II ('+f.h2+') and choose the correct answer using the codes given below:', [code(right)].concat(wrong.map(code)),
     four.map(r => r[0]+' – '+r[1]).join('; ')+'.', 'Match the following', {match:{h1:f.h1, h2:f.h2, l1, l2}});
   }
   if(R.length >= 5){ /* wrongly matched pair, incorrect statement */
    const four = R.slice(0,4), extra = R[4][1], w = hashS(id+f.n+'w') % 4;
    const pairs = four.map((r,i) => i === w ? pair(r[0], extra) : pair(r[0], r[1]));
    push(id, 'Which of the following pairs is wrongly matched?', [pairs[w]].concat(pairs.filter((_,i) => i !== w)), 'Correct pair: '+pair(four[w][0], four[w][1])+'.', 'Wrongly matched');
    const w2 = (w+1) % 4, sts = four.map((r,i) => i === w2 ? f.st(r[0], extra) : f.st(r[0], r[1]));
    push(id, 'Identify the incorrect statement regarding “'+en+'”:', [sts[w2]].concat(sts.filter((_,i) => i !== w2)), 'Correct: '+f.st(four[w2][0], four[w2][1]), 'Incorrect statement');
   }
  });

  /* multi-statement with codes (3 and 4 statements) */
  [3,4].forEach(n => {
   if(cands.length < n) return;
   const pick = seeded(cands, id+'ms'+n).slice(0,n), mask = hashS(id+'mask'+n) % ((1<<n)-1) + 1; /* at least one true */
   const truth = pick.map((_,i) => !!(mask & (1<<i)));
   const lines = pick.map((s,i) => RN[i]+'. '+(truth[i] ? s.T : s.F));
   const correct = subsetLabel(truth.map((v,i) => v ? i : -1).filter(i => i >= 0), n);
   push(id, 'Consider the following statements regarding “'+en+'”:\n'+lines.join('\n')+'\nWhich of the above statements are correct?', codeOpts(correct, n, id+'co'+n),
    pick.map((s,i) => RN[i]+(truth[i] ? ' is correct.' : ' is wrong — '+s.T)).join(' '), 'Statements');
  });
  /* Statement I / II */
  if(cands.length >= 2){
   const pick = seeded(cands, id+'two').slice(0,2), k = hashS(id+'tk') % 4; /* 0: I only, 1: II only, 2: both, 3: neither */
   const tr = [[1,0],[0,1],[1,1],[0,0]][k], canon = ['Statement I only','Statement II only','Both of them','None of them'];
   const opts = [canon[k]].concat(canon.filter((_,i) => i !== k));
   push(id, 'Consider the following statements:\nI. '+(tr[0] ? pick[0].T : pick[0].F)+'\nII. '+(tr[1] ? pick[1].T : pick[1].F)+'\nWhich of the above statements is/are correct?', opts,
    'I: '+pick[0].T+' II: '+pick[1].T, 'Statements', {fixed:canon.map(x => opts.indexOf(x))});
  }
  /* chronology */
  [['e', (t.events||[]).map(e => [e[1], yearOf(e[0]), e[0]])], ['r', (t.rulers||[]).map(r => [r[1], yearOf(r[0]), r[0]])]].forEach(([n, rows]) => {
   const seen = new Set(), ok = rows.filter(r => okv(r[0]) && r[1] !== null && !seen.has(r[1]) && !seen.has(r[0]) && seen.add(r[1]) && seen.add(r[0]));
   if(ok.length < 4) return;
   const four = seeded(ok, id+'ch'+n).slice(0,4);
   const sorted = four.slice().sort((x,y) => x[1]-y[1]).map(r => four.indexOf(r));
   const fmt = p => p.map(i => RN[i]).join(' – ');
   const wrong = seeded(PERMS.filter(p => p.join() !== sorted.join()), id+'cp'+n).slice(0,3);
   push(id, 'Arrange the following in the correct chronological order:\n'+four.map((r,i) => RN[i]+'. '+r[0]).join('\n'), [fmt(sorted)].concat(wrong.map(fmt)),
    sorted.map(i => four[i][0]+' ('+four[i][2]+')').join(' → '), 'Chronology');
  });
  /* which of the above belong */
  const others = CHAPTERS.filter(o => o.id !== id && eraOf(o) !== eraOf(c) && o.g.id !== 't5');
  [['m', 'monuments', x => (ARTD[x]||{monuments:[]}).monuments.map(m => m[0])], ['w', 'works', x => ((TLD[x]||{}).writings||[]).map(w => w[0])]].forEach(([n, word, get]) => {
   const mine = get(id).filter(okv); if(mine.length < 2) return;
   const k = 2 + hashS(id+'bk'+n) % Math.min(2, mine.length - 1);
   const outside = seeded([].concat(...others.map(o => get(o.id))).filter(v => okv(v) && !mine.includes(v)), id+'bo'+n).slice(0, 4-k);
   if(outside.length < 4-k) return;
   const items = seeded(seeded(mine, id+'bm'+n).slice(0,k).concat(outside), id+'bi'+n);
   const yes = items.map((v,i) => mine.includes(v) ? i : -1).filter(i => i >= 0);
   push(id, 'Consider the following '+word+':\n'+items.map((v,i) => RN[i]+'. '+v).join('\n')+'\nWhich of the above belong to “'+en+'”?', codeOpts(subsetLabel(yes, 4), 4, id+'bc'+n),
    'Belong: '+yes.map(i => items[i]).join(', ')+'.', 'Which belong');
  });
 });
})();

/* ============ HAND-WRITTEN APPSC-PATTERN QUESTIONS (PY) ============ */
(function(){
 const lab = (s, n) => { const r = s.map(i => RN[i]); if(r.length === 1) return r[0]+' only'; const j = r.slice(0,-1).join(', ')+' and '+r[r.length-1]; return r.length === n ? j : j+' only'; };
 const subs = n => { const o = []; for(let m = 1; m < (1<<n); m++){ const s = []; for(let i = 0; i < n; i++) if(m & (1<<i)) s.push(i); o.push(s); } return o; };
 const codes = (yes, n, key) => { const c = lab(yes, n); return [c].concat(seeded(subs(n).map(s => lab(s, n)).filter(l => l !== c), key).slice(0,3)); };
 const PERMS = []; (function p(a, r){ if(!a.length){ PERMS.push(r); return; } a.forEach((x,i) => p(a.slice(0,i).concat(a.slice(i+1)), r.concat(x))); })([0,1,2,3], []);
 const add = (x, q, o, asp, extra) => { if(new Set(o).size !== 4){ console.warn('PY options', x.ch, q); return; } BANK.push([x.ch, q, o, x.e, asp, Object.assign({hand:1}, extra||{})]); };
 PY.forEach((x, k) => {
  const key = 'py'+k+x.ch;
  if(x.t === 'ms'){ x = Object.assign({}, x, {s:seeded(x.s, key+'ord')}); const n = x.s.length, yes = x.s.map((s,i) => s[1] ? i : -1).filter(i => i >= 0);
   add(x, 'Consider the following statements'+(x.about ? ' about '+x.about : '')+':\n'+x.s.map((s,i) => RN[i]+'. '+s[0]).join('\n')+'\nWhich of the above statements '+(yes.length > 1 ? 'are' : 'is/are')+' correct?', codes(yes, n, key), 'Statements'); }
  else if(x.t === 'two'){ const k2 = x.s[0][1] && x.s[1][1] ? 2 : x.s[0][1] ? 0 : x.s[1][1] ? 1 : 3, canon = ['Statement I only','Statement II only','Both of them','None of them'], o = [canon[k2]].concat(canon.filter((_,i) => i !== k2));
   add(x, 'Consider the following statements:\nI. '+x.s[0][0]+'\nII. '+x.s[1][0]+'\nWhich of the above statements is/are correct?', o, 'Statements', {fixed:canon.map(c => o.indexOf(c))}); }
  else if(x.t === 'mt'){ const l1 = x.rows.map(r => r[0]), l2 = seeded(x.rows.map(r => r[1]), key), right = x.rows.map(r => l2.indexOf(r[1])), fmt = p => p.map((v,i) => 'ABCD'[i]+'–'+RN[v]).join(', ');
   add(x, 'Match List-I ('+x.h1+') with List-II ('+x.h2+') and choose the correct answer using the codes given below:', [fmt(right)].concat(seeded(PERMS.filter(p => p.join() !== right.join()), key).slice(0,3).map(fmt)), 'Match the following', {match:{h1:x.h1, h2:x.h2, l1, l2}}); }
  else if(x.t === 'ch'){ const shown = seeded(x.items, key), right = x.items.map(v => shown.indexOf(v)), fmt = p => p.map(i => RN[i]).join(' – ');
   add(x, x.lead+'\n'+shown.map((v,i) => RN[i]+'. '+v).join('\n'), [fmt(right)].concat(seeded(PERMS.filter(p => p.join() !== right.join()), key).slice(0,3).map(fmt)), 'Chronology'); }
  else if(x.t === 'inc') add(x, 'Identify the incorrect statement about '+x.about+':', [x.s[x.w]].concat(x.s.filter((_,i) => i !== x.w)), 'Incorrect statement');
  else if(x.t === 'wr') add(x, 'Which of the following pairs is wrongly matched?', [x.p[x.w]].concat(x.p.filter((_,i) => i !== x.w)), 'Wrongly matched');
  else if(x.t === 'bl'){ const yes = x.items.map((s,i) => s[1] ? i : -1).filter(i => i >= 0);
   add(x, x.lead+'\n'+x.items.map((s,i) => RN[i]+'. '+s[0]).join('\n')+'\n'+x.ask, codes(yes, x.items.length, key), 'Which belong'); }
  else if(x.t === 'mc') add(x, x.q, x.o, 'Concept');
 });
})();

/* ============ DAILY PRELIMS PAPER (APPSC style, downloadable) ============ */
const PAPER_N = 30, PAPER_MIN = 30;
function matchTable(m){
 return '<table class="mt"><tr><th>'+T('List-I','జాబితా-I')+' ('+esc(m.h1)+')</th><th>'+T('List-II','జాబితా-II')+' ('+esc(m.h2)+')</th></tr>'+
  m.l1.map((v,i) => '<tr><td>'+'ABCD'[i]+'. '+esc(v)+'</td><td>'+RN[i]+'. '+esc(m.l2[i])+'</td></tr>').join('')+'</table>';
}
function qBody(q){
 const lines = q[1].split('\n');
 return '<h2 class="q">'+esc(lines[0])+'</h2>'+lines.slice(1).map(l => '<p class="st">'+esc(l)+'</p>').join('')+(q[5] && q[5].match ? matchTable(q[5].match) : '');
}
function fixedOrder(i){ const x = BANK[i][5]; return x && x.fixed ? x.fixed.slice() : null; }
function paperIds(date){
 const chs = seeded(CHAPTERS.map(c => c.id), 'paper'+date).filter(id => BANK.some(q => q[0] === id)).slice(0, PAPER_N).sort((a,b) => CHAPTERS.findIndex(c => c.id === a) - CHAPTERS.findIndex(c => c.id === b));
 return chs.map((ch, k) => {
  const pool = BANK.map((q,i) => q[0] === ch ? i : -1).filter(i => i >= 0);
  const want = PAT_TYPES[hashS(date+ch) % PAT_TYPES.length];
  const hand = pool.filter(i => BANK[i][5] && BANK[i][5].hand);
  const tries = [hand, pool.filter(i => BANK[i][4] === want), pool.filter(i => PAT_TYPES.includes(BANK[i][4])), pool.filter(i => BANK[i][4] && !/Events|Rulers|Inscriptions|Literature/.test(BANK[i][4])), pool];
  const c = tries.find(x => x.length);
  return seeded(c, 'pick'+date)[0];
 });
}
function paperOrder(i, date){ return fixedOrder(i) || seeded([0,1,2,3], 'po'+date+i); }
function paperDate(){ return S.pdate && S.pdate <= todayStr() ? S.pdate : todayStr(); }
function paperHTML(date, withKey){
 const ids = paperIds(date);
 let h = '<div class="ph"><div class="pt">'+T('Itihasam · Daily Prelims Paper','ఇతిహాసం · రోజువారీ ప్రిలిమ్స్ పేపర్')+'</div><div>APPSC Group 1 / Group 2 '+T('pattern','నమూనా')+' · Part A: History and Culture</div>'+
  '<div class="pm"><span>'+T('Date','తేదీ')+': '+date+'</span><span>'+PAPER_N+' '+T('questions','ప్రశ్నలు')+'</span><span>'+PAPER_MIN+' '+T('minutes','నిమిషాలు')+'</span><span>'+T('1 mark each; ⅓ negative','ఒక్కో మార్కు; ⅓ నెగెటివ్')+'</span></div></div>';
 ids.forEach((i, n) => {
  const q = BANK[i], ord = paperOrder(i, date);
  h += '<div class="pq"><div class="pn">'+(n+1)+'.</div><div class="pb">'+qBody(q)+'<ol class="po">'+ord.map((oi,k) => '<li><b>('+(k+1)+')</b> '+esc(q[2][oi])+'</li>').join('')+'</ol></div></div>';
 });
 if(withKey){
  h += '<div class="key"><h2>'+T('Answer key with explanations','జవాబుల కీ, వివరణలు')+' · '+date+'</h2><ol>'+ids.map(i => {
   const q = BANK[i], ord = paperOrder(i, date);
   return '<li><b>('+(ord.indexOf(0)+1)+')</b> '+esc(q[2][0])+' <span class="muted">— '+esc(chName(q[0]))+'. '+esc(q[3])+'</span></li>';
  }).join('')+'</ol></div>';
 }
 return h;
}
function renderPaper(){
 crumb(T('Daily Prelims paper','రోజువారీ ప్రిలిమ్స్ పేపర్'));
 const date = paperDate(), past = (S.papers||{})[date];
 let h = '<div class="card"><h1>'+T('Daily Prelims paper','రోజువారీ ప్రిలిమ్స్ పేపర్')+'</h1><p class="muted">'+T('A new 30-question History and Culture paper every day, in the APPSC Group 1 format: statements with codes, match the following, chronology, incorrect statement and wrongly matched pairs. Questions run in book order, from ancient India to Andhra Pradesh.','ప్రతి రోజు APPSC గ్రూప్ 1 పద్ధతిలో 30 ప్రశ్నల కొత్త చరిత్ర, సంస్కృతి పేపర్.')+'</p>';
 h += '<label class="muted">'+T('Paper date','పేపర్ తేదీ')+' <input type="date" id="pdate" class="pick" value="'+date+'" max="'+todayStr()+'"></label>';
 if(past) h += '<p><span class="badge ok">'+T('Your score','మీ స్కోర్')+': '+past.marks+' / '+PAPER_N+'</span> <span class="muted">✅ '+past.score+' · ❌ '+past.wrong+' · ⏭️ '+past.skip+'</span></p>';
 const att = hasAnswers(date);
 h += '<div class="btns" style="justify-content:flex-start;flex-wrap:wrap"><button class="btn" data-ptake="1">⏱️ '+(past ? T('Write it again online','మళ్లీ ఆన్‌లైన్‌లో రాయండి') : T('Write today\'s exam online','నేటి పరీక్ష ఆన్‌లైన్‌లో రాయండి'))+' (30 min)</button><button class="btn" data-pprint="blank">⬇️ '+T('Download question paper (PDF)','ప్రశ్నపత్రం డౌన్‌లోడ్ (PDF)')+'</button>'+(att ? '<button class="btn alt" data-pprint="1">⬇️ '+T('Download PDF with my answers','నా జవాబులతో PDF')+'</button>' : '')+'<button class="btn alt" data-pfile="1">💾 '+T('Save as file','ఫైల్‌గా సేవ్')+'</button></div>';
 h += '<p class="muted small">'+T('You can download the question paper without writing the exam. It opens the print screen: choose “Save as PDF”. The answer key is on the last pages.','పరీక్ష రాయకపోయినా ప్రశ్నపత్రం డౌన్‌లోడ్ చేసుకోవచ్చు. ప్రింట్ స్క్రీన్‌లో “Save as PDF” ఎంచుకోండి. చివరి పేజీల్లో జవాబుల కీ ఉంటుంది.')+'</p></div>';
 h += '<div class="card paper">'+paperHTML(date, false)+'</div>';
 h += '<details class="card"><summary><b>🔑 '+T('Answer key with explanations','జవాబుల కీ, వివరణలు')+'</b></summary>'+paperHTML(date, true).split('<div class="key">')[1].replace(/<\/div>$/,'')+'</details>';
 view(h);
}
const PAPER_CSS = 'body{font-family:Georgia,"Noto Serif Telugu",serif;color:#111;margin:18px;font-size:13.5px;line-height:1.45}.ph{border:2px solid #111;padding:8px 12px;margin-bottom:12px;text-align:center}.pt{font-size:18px;font-weight:700}.pm{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:6px;font-size:12px}.pq{display:flex;gap:6px;break-inside:avoid;page-break-inside:avoid;margin:0 0 12px}.pn{font-weight:700;min-width:24px}.pb{flex:1}.pb h2.q{font-size:13.5px;font-weight:600;margin:0 0 4px;color:#111}.st{margin:2px 0 2px 10px}.po{list-style:none;padding:0;margin:4px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:2px 16px}table.mt{border-collapse:collapse;margin:4px 0;width:100%}table.mt td,table.mt th{border:1px solid #999;padding:3px 6px;text-align:left;font-size:12.5px}.key{break-before:page;page-break-before:always}.key li{margin-bottom:5px}.muted{color:#555}.foot{margin-top:14px;font-size:11px;color:#666;text-align:center}';
/* Exam booklet for download / print: A4, colour, cover with instructions and OMR sheet, two-column questions, answer key */
const BK_CSS = `
@page{size:A4;margin:14mm 11mm 14mm 11mm;
 @top-left{content:"GS / HC / ITIHASAM";font:600 8pt Arial,sans-serif;color:#1f4e46}
 @top-center{content:"Daily Prelims Test";font:8pt Arial,sans-serif;color:#555}
 @top-right{content:"Series A";font:700 8pt Arial,sans-serif;color:#8a1c1c}
 @bottom-center{content:"( " counter(page) " )";font:9pt Georgia,serif;color:#333}
 @bottom-right{content:"Designed by Sivananda Pujari";font:7pt Arial,sans-serif;color:#888}}
@page:first{@top-left{content:none}@top-center{content:none}@top-right{content:none}}
.bk{font-family:"Times New Roman",Georgia,"Noto Serif Telugu",serif;color:#111;font-size:10.6pt;line-height:1.38;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.bk *{box-sizing:border-box}
.bk .cover{break-after:page;page-break-after:always;border:2.5px solid #1f4e46;padding:0;min-height:262mm;position:relative}
.bk .band{background:#1f4e46;color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center}
.bk .band .t1{font:700 17pt Georgia,serif;letter-spacing:.5px}.bk .band .t2{font:10pt Arial,sans-serif;opacity:.9}
.bk .series{border:2px solid #fff;padding:4px 10px;text-align:center;font:700 9pt Arial,sans-serif}.bk .series b{display:block;font-size:20pt;line-height:1}
.bk .gold{height:5px;background:#c9a227}
.bk .meta{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1.5px solid #1f4e46}
.bk .meta div{padding:6px 8px;border-right:1px solid #cfd8d5;font:9pt Arial,sans-serif}.bk .meta div:last-child{border-right:0}.bk .meta b{display:block;font-size:11pt;color:#1f4e46}
.bk .cand{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:10px;padding:10px 14px}
.bk .cand div{font:9pt Arial,sans-serif;color:#444}.bk .cand span{display:block;border-bottom:1px solid #777;height:18px}
.bk .ins{margin:0 14px;border:1px solid #c9a227;background:#fffaf0;padding:6px 12px 6px 28px;font-size:9.6pt}
.bk .ins h3{margin:0 0 3px -16px;font:700 10pt Arial,sans-serif;color:#8a1c1c;text-transform:uppercase;letter-spacing:.5px}
.bk .ins li{margin:1.5px 0}
.bk .omr{margin:10px 14px 0;border:1.5px solid #1f4e46}
.bk .omr h3{margin:0;background:#e3efec;color:#1f4e46;font:700 10pt Arial,sans-serif;padding:4px 8px;border-bottom:1px solid #1f4e46;display:flex;justify-content:space-between}
.bk .omr .grid{display:grid;grid-template-columns:repeat(3,1fr);padding:6px 4px}
.bk .omr .row{display:flex;align-items:center;gap:9px;padding:5px 8px;font:10pt Arial,sans-serif}
.bk .omr .row b{width:20px;text-align:right;color:#1f4e46}
.bk .bub{width:19px;height:19px;border:1.3px solid #8a1c1c;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font:8pt Arial,sans-serif;color:#8a1c1c}

.bk .yours{margin:12px 14px 0;border:1.5px solid #1f4e46}
.bk .yours h3{margin:0;background:#e3efec;color:#1f4e46;font:700 10pt Arial,sans-serif;padding:5px 8px;border-bottom:1px solid #1f4e46;display:flex;justify-content:space-between}
.bk .ygrid{display:grid;grid-template-columns:repeat(6,1fr);gap:0}
.bk .ygrid div{border:1px solid #cfd8d5;text-align:center;padding:5px 0;font:9pt Arial,sans-serif}
.bk .ygrid div b{display:block;color:#666;font-size:8pt}.bk .ygrid div span{font:700 12pt Arial,sans-serif;color:#1f4e46}.bk .ygrid div i{display:block;font:700 8.5pt Arial,sans-serif;font-style:normal}
.bk .ygrid .ok{background:#e6f4ea}.bk .ygrid .ok i{color:#1b7a3d}.bk .ygrid .no{background:#fde8e8}.bk .ygrid .no i{color:#a32020}.bk .ygrid .sk span{color:#999}.bk .ygrid .an{background:#fff8e1}
.bk .ysum{padding:6px 10px;font:10pt Arial,sans-serif;border-top:1px solid #1f4e46;background:#fffaf0}
.bk .rough{margin:12px 14px 0;border:1.5px dashed #9bb3ad;height:120mm}.bk .rough h3{margin:0;padding:5px 8px;font:700 9pt Arial,sans-serif;color:#9bb3ad}
.bk .q ol li.mine{background:#fff3c4;border-radius:3px}.bk .q ol li.mine.ok{background:#dff3e4}.bk .q ol li.mine.no{background:#fbe0e0}
.bk .q ol li em{font:italic 700 8pt Arial,sans-serif;color:#8a1c1c}
.bk .sign{position:absolute;bottom:8px;left:14px;right:14px;display:flex;justify-content:space-between;font:8.5pt Arial,sans-serif;color:#555}
.bk .qhd{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1f4e46;margin-bottom:8px;padding-bottom:3px}
.bk .qhd .pa{font:700 12pt Georgia,serif;color:#1f4e46}.bk .qhd .pb2{font:9pt Arial,sans-serif;color:#555}
.bk .cols{column-count:2;column-gap:9mm;column-rule:1px solid #444}
.bk .q{break-inside:avoid;page-break-inside:avoid;margin:0 0 9px;display:flex;gap:5px}
.bk .q .n{font-weight:700;min-width:20px;color:#1f4e46}
.bk .q .x{flex:1}.bk .q .s{margin:0 0 2px;font-weight:600}.bk .q .l{margin:1px 0 1px 10px}
.bk .q ol{list-style:none;margin:3px 0 0;padding:0}.bk .q ol li{margin:1.5px 0;padding-left:24px;text-indent:-24px}
.bk .q ol li b{color:#8a1c1c;display:inline-block;width:24px;text-indent:0}
.bk table.mt{width:100%;border-collapse:collapse;margin:3px 0;font-size:9.6pt}
.bk table.mt th{background:#e3efec;color:#1f4e46;font-style:italic;font-weight:600}
.bk table.mt td,.bk table.mt th{border:1px solid #9bb3ad;padding:2px 5px;text-align:left;vertical-align:top}
.bk .end{text-align:center;font:700 9pt Arial,sans-serif;color:#1f4e46;margin:6px 0 0;letter-spacing:2px;column-span:all}
.bk .key{break-before:page;page-break-before:always}
.bk .key h2{font:700 13pt Georgia,serif;color:#fff;background:#8a1c1c;padding:6px 10px;margin:0 0 8px}
.bk .kgrid{display:grid;grid-template-columns:repeat(10,1fr);border:1.5px solid #1f4e46;margin-bottom:10px}
.bk .kgrid div{border:1px solid #9bb3ad;text-align:center;padding:4px 0;font:9pt Arial,sans-serif}
.bk .kgrid div b{display:block;color:#555;font-size:8pt}.bk .kgrid div span{font:700 12pt Arial,sans-serif;color:#1f4e46}
.bk .kgrid div:nth-child(odd){background:#f1f7f5}
.bk .exp{column-count:2;column-gap:8mm;column-rule:1px solid #ccc;font-size:9.3pt}
.bk .exp p{break-inside:avoid;margin:0 0 5px}.bk .exp b{color:#8a1c1c}.bk .exp i{color:#1f4e46;font-style:normal;font-weight:600}
.bk .marks{border:1.5px dashed #c9a227;background:#fffaf0;padding:6px 10px;margin:8px 0;font:9.5pt Arial,sans-serif}
`;
/* blank = plain question paper with the key, without the user's own answers; works whether or not the exam was written */
function bookletHTML(date, blank){
 const ids = paperIds(date), e = esc, att = blank ? null : (S.pans||{})[date], picks = att ? att.picks : {}, done = !att || att.done, has = att && Object.keys(picks).length;
 const pickNo = n => picks[n] === undefined ? 0 : paperOrder(ids[n], date).indexOf(picks[n])+1, keyNo = n => paperOrder(ids[n], date).indexOf(0)+1;
 const d = new Date(date+'T00:00:00Z'), dstr = d.toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric', timeZone:'UTC'});
 let h = '<div class="bk">';
 /* cover */
 h += '<div class="cover"><div class="band"><div><div class="t1">ITIHASAM · DAILY PRELIMS TEST</div><div class="t2">APPSC Group-I / Group-II Pattern · General Studies · Part A: History and Culture</div></div><div class="series">SERIES<b>A</b></div></div><div class="gold"></div>';
 h += '<div class="meta"><div>Date<b>'+dstr+'</b></div><div>Questions<b>'+PAPER_N+'</b></div><div>Time allowed<b>'+PAPER_MIN+' minutes</b></div><div>Maximum marks<b>'+PAPER_N+'</b></div></div>';
 h += '<div class="cand"><div>Name of the candidate<span></span></div><div>Roll number<span></span></div><div>Signature<span></span></div></div>';
 h += '<div class="ins"><h3>Instructions to candidates</h3><ol>'+
  ['This booklet has '+PAPER_N+' questions. Check that no page is missing.','All questions carry equal marks: 1 mark each.','There is negative marking: ⅓ of a mark is deducted for each wrong answer. No marks are deducted for unanswered questions.','Each question has four answers marked (1), (2), (3) and (4). Choose the ONE most appropriate answer.','Write the exam online in the Itihasam app, or write your answers on paper and check them with the key.','Use the margins for rough work.','Questions are arranged from Ancient India to Andhra Pradesh, as in the APPSC paper.','The answer key and explanations are on the last pages. Check them only after finishing the test.'].map(x => '<li>'+x+'</li>').join('')+'</ol></div>';
 if(has){
  const sc = ids.filter((_,n) => picks[n] === 0).length, wr = ids.filter((_,n) => picks[n] !== undefined && picks[n] !== 0).length, sk = ids.length - sc - wr;
  h += '<div class="yours"><h3><span>YOUR ANSWERS — written online</span><span>'+(done ? 'Completed' : 'Not completed · '+(sc+wr)+' of '+ids.length+' answered')+'</span></h3><div class="ygrid">'+
   ids.map((_,n) => { const pk = pickNo(n), cls = !pk ? 'sk' : !done ? 'an' : picks[n] === 0 ? 'ok' : 'no'; return '<div class="'+cls+'"><b>Q '+(n+1)+'</b><span>'+(pk ? '('+pk+')' : '—')+'</span>'+(done && pk ? '<i>'+(picks[n] === 0 ? '✓' : '✗ ('+keyNo(n)+')')+'</i>' : '')+'</div>'; }).join('')+'</div>';
  if(done) h += '<div class="ysum">Correct <b>'+sc+'</b> · Wrong <b>'+wr+'</b> · Not answered <b>'+sk+'</b> · Marks <b>'+(Math.round((sc - wr/3)*100)/100)+' / '+ids.length+'</b></div>';
  h += '</div>';
 } else h += '<div class="rough"><h3>ROUGH WORK</h3></div>';
 h += '<div class="sign"><span>Itihasam · Indian &amp; AP History</span><span>Designed by Sivananda Pujari</span></div></div>';
 /* questions */
 h += '<div class="qhd"><span class="pa">Part A · History and Culture</span><span class="pb2">Series A · '+dstr+'</span></div><div class="cols">';
 ids.forEach((i, n) => {
  const q = BANK[i], ord = paperOrder(i, date), lines = q[1].split('\n');
  h += '<div class="q"><span class="n">'+(n+1)+'.</span><div class="x"><p class="s">'+e(lines[0])+'</p>'+lines.slice(1).map(l => '<p class="l">'+e(l)+'</p>').join('');
  if(q[5] && q[5].match){ const m = q[5].match; h += '<table class="mt"><tr><th>List-I<br>('+e(m.h1)+')</th><th>List-II<br>('+e(m.h2)+')</th></tr>'+m.l1.map((v,k) => '<tr><td>'+'ABCD'[k]+'. '+e(v)+'</td><td>'+RN[k]+'. '+e(m.l2[k])+'</td></tr>').join('')+'</table>'; }
  h += '<ol>'+ord.map((oi,k) => { const mine = picks[n] === oi, cls = mine ? (done ? (oi === 0 ? ' class="mine ok"' : ' class="mine no"') : ' class="mine"') : ''; return '<li'+cls+'><b>('+(k+1)+')</b>'+e(q[2][oi])+(mine ? ' <em>◀ your answer</em>' : '')+'</li>'; }).join('')+'</ol></div></div>';
 });
 h += '<div class="end">— END OF QUESTIONS —</div></div>';
 /* key */
 if(!done){ h += '<div class="key"><h2>ANSWER KEY</h2><div class="marks">You have not finished this paper yet, so the answer key is not included. Finish the exam online, then download again for the key, your score and explanations.</div></div></div>'; return h; }
 h += '<div class="key"><h2>ANSWER KEY · Series A · '+dstr+'</h2><div class="kgrid">'+ids.map((i,n) => '<div><b>Q '+(n+1)+'</b><span>('+(paperOrder(i, date).indexOf(0)+1)+')</span></div>').join('')+'</div>';
 h += '<div class="marks">Marks = Correct − (Wrong ÷ 3). Example: 22 correct, 6 wrong, 2 left → 22 − 2 = <b>20 / 30</b>.</div><div class="exp">'+
  ids.map((i,n) => { const q = BANK[i]; return '<p><b>'+(n+1)+'. ('+(paperOrder(i, date).indexOf(0)+1)+')</b> '+e(q[2][0])+' — <i>'+e(chName(q[0]))+'.</i> '+e(q[3])+'</p>'; }).join('')+'</div></div></div>';
 return h;
}
function hasAnswers(date){ const a = (S.pans||{})[date]; return !!(a && Object.keys(a.picks||{}).length); }
function paperDoc(date, blank){ return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Itihasam-Prelims-Paper-'+date+'</title><style>body{margin:0;background:#fff}@media screen{.bk{max-width:190mm;margin:10px auto;padding:8px}}'+BK_CSS+'</style></head><body>'+bookletHTML(date, blank)+'</body></html>'; }
function printDate(){ return R === 'ptest' && Z && Z.paper ? Z.date : paperDate(); }
function printPaper(blank){
 let d = document.getElementById('printArea');
 if(!d){ d = document.createElement('div'); d.id = 'printArea'; document.body.appendChild(d); }
 const dt = printDate(); d.innerHTML = '<style>@media print{html,body{background:#fff!important;margin:0!important;padding:0!important}'+BK_CSS+'}</style>'+bookletHTML(dt, blank);
 const old = document.title; document.title = 'Itihasam-Prelims-Paper-'+dt;
 setTimeout(() => { window.print(); document.title = old; }, 60);
}
function savePaperFile(){
 const date = printDate(), b = new Blob([paperDoc(date, R !== 'ptest' && !hasAnswers(date))], {type:'text/html'}), a = document.createElement('a');
 a.href = URL.createObjectURL(b); a.download = 'Itihasam-Prelims-Paper-'+date+'.html'; document.body.appendChild(a); a.click();
 setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function startPaper(){
 const date = paperDate(), ids = paperIds(date);
 Z = Object.assign(makeQuiz(ids, ids.map(i => paperOrder(i, date))), {paper:1, date, end:Date.now()+PAPER_MIN*60000, skip:0});
 S.pans = S.pans || {}; S.pans[date] = {picks:{}, done:0}; save();
 go('ptest');
}
function renderPTest(){
 if(!Z || !Z.paper) return go('paper');
 crumb(T('Daily Prelims paper','రోజువారీ ప్రిలిమ్స్ పేపర్')+' · '+Z.date);
 if(Z.i >= Z.ids.length || Date.now() > Z.end){
  const n = Z.ids.length, wrong = Z.wrongIds.length, skip = n - Z.score - wrong, marks = Math.round((Z.score - wrong/3)*100)/100;
  if(!Z.saved){ S.papers = S.papers || {}; S.papers[Z.date] = {score:Z.score, wrong, skip, marks}; S.pans = S.pans || {}; (S.pans[Z.date] = S.pans[Z.date] || {picks:{}}).done = 1; Z.saved = 1; save(); }
  return view(resultHTML(Z, T('Paper finished','పేపర్ పూర్తయింది'), T('Marks with ⅓ negative marking: ','⅓ నెగెటివ్ మార్కింగ్‌తో మార్కులు: ')+marks+' / '+n+' · ✅ '+Z.score+' · ❌ '+wrong+' · ⏭️ '+skip)+
   '<div class="btns"><button class="btn alt" data-go="paper">'+T('Back to paper','పేపర్‌కు')+'</button><button class="btn" data-pprint="1">⬇️ '+T('Download PDF','PDF డౌన్‌లోడ్')+'</button></div>');
 }
 view(quizHTML(Z, T('Prelims paper','ప్రిలిమ్స్ పేపర్'))+'<div class="card"><button class="btn alt wide" data-pprint="1">⬇️ '+T('Download PDF with my answers so far','ఇప్పటివరకు నా జవాబులతో PDF')+'</button><p class="muted small">'+T('The answer key is added to the PDF after you finish the paper.','పేపర్ పూర్తయ్యాక PDFలో జవాబుల కీ వస్తుంది.')+'</p></div>');
 tick();
 if(!TIMER) TIMER = setInterval(() => { if(R !== 'ptest'){ clearInterval(TIMER); TIMER = null; return; } if(Date.now() > Z.end){ clearInterval(TIMER); TIMER = null; render(); } else tick(); }, 1000);
}

const chPool = id => BANK.map((q,i) => q[0] === id ? i : -1).filter(i => i >= 0);
const chMastered = id => chPool(id).filter(i => (S.right||{})[i] && !S.wrong[i]).length;
const chDone = id => chMastered(id) === chPool(id).length;
const chName = id => { const c = CHAPTERS.find(x => x.id === id); return c ? T(c.en, c.te) : id; };
function todayStr(){ try{ return new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}); }catch(e){ return new Date().toISOString().slice(0,10); } }
function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function dayNum(){ return Math.floor(new Date(todayStr()+'T00:00:00Z').getTime()/86400000); }

/* ============ SIDE MENU ============ */
function navBtn(r, label){ return '<button class="nav'+(R===r?' on':'')+'" data-go="'+r+'">'+esc(label)+'</button>'; }
function renderSide(){
 let h = '<div class="brand">Itihasam <span class="te">ఇతిహాసం</span><small>Indian &amp; AP History · Group 1 / 2</small></div>';
 h += '<input id="q" class="search" type="search" placeholder="'+T('Search topics, kings…','అంశాలు, రాజులు వెతకండి…')+'" value="'+esc(S.q||'')+'">';
 h += navBtn('home','🏠 '+T('Home','హోమ్'));
 h += '<details open><summary>'+T('Practice','అభ్యాసం')+'</summary>';
 h += navBtn('daily','📝 '+T('Daily chapter test','రోజువారీ అధ్యాయ పరీక్ష'));
 h += navBtn('paper','📄 '+T('Daily Prelims paper','రోజువారీ ప్రిలిమ్స్ పేపర్'));
 h += navBtn('mock','⏱️ '+T('Mock Test (50)','మాక్ టెస్ట్ (50)'));
 h += navBtn('mains','✍️ '+T('Mains 150 / 250','మెయిన్స్ 150 / 250'));
 h += navBtn('kings','👑 '+T('Kings & Kingdoms','రాజులు, రాజ్యాలు'));
 h += navBtn('timeline','📅 '+T('Timeline','కాలక్రమం'));
 h += navBtn('memory','🧠 '+T('Memory Tricks','జ్ఞాపక చిట్కాలు'));
 h += navBtn('cnotes','📖 '+T('Class notes','క్లాస్ నోట్స్'));
 h += navBtn('books','📚 '+T('Best Books','ఉత్తమ పుస్తకాలు'));
 h += navBtn('progress','📊 '+T('Progress','ప్రగతి'));
 h += '</details>';
 GROUPS.forEach(g => {
  const here = R.startsWith('ch:') && g.ch.some(c => 'ch:'+c[0] === R);
  h += '<details'+(here?' open':'')+'><summary>'+esc(T(g.en,g.te))+' <span class="cnt">'+g.ch.length+'</span></summary>';
  g.ch.forEach(c => { h += '<button class="nav'+(R==='ch:'+c[0]?' on':'')+'" data-go="ch:'+c[0]+'"><span class="dot'+(S.read[c[0]]?' done':'')+'"></span>'+esc(T(c[1],c[2]))+'</button>'; });
  h += '</details>';
 });
 h += '<div class="credit">Designed by Sivananda Pujari</div>';
 $('#side').innerHTML = h;
}

/* ============ ROUTER ============ */
function go(r){ R = r; S.route = r; save(); document.body.classList.remove('menu-open'); render(); window.scrollTo(0,0); }
function render(){
 if(TIMER && R !== 'mock'){ clearInterval(TIMER); TIMER = null; }
 renderSide();
 $('#langBtn').textContent = LANG === 'en' ? 'తెలుగు' : 'English';
 if(R === 'ch:ordermaster') return renderOrderMaster();
 if(R.startsWith('ch:')) return renderChapter(R.slice(3));
 if(R.startsWith('order:')) return renderOrder();
 if(R.startsWith('cnote:')) return renderCNote(R.slice(6));
 const views = {paper:renderPaper, ptest:renderPTest, daily:renderDaily, mock:renderMock, cquiz:renderCQuiz, mains:renderMains, kings:renderKings, timeline:renderTimeline,
   memory:renderMemory, cnotes:renderCNotes, books:renderBooks, progress:renderProgress, search:renderSearch};
 (views[R] || renderHome)();
}
function crumb(t){ $('#crumb').textContent = t; }
function view(h){ $('#view').innerHTML = h; }

/* ============ HOME ============ */
function renderHome(){
 crumb(T('Home','హోమ్'));
 const t = S.today && S.today.date === todayStr() ? S.today : null;
 let h = '<div class="card hero"><h1>'+T('Indian &amp; Andhra Pradesh History','భారత, ఆంధ్రప్రదేశ్ చరిత్ర')+'</h1><p>'+
  T('For APPSC Group 1, Group 2 and civil services. '+CHAPTERS.length+' chapters, '+BANK.length+' Prelims questions, kings in order, and Mains answer practice.',
    'ఏపీపీఎస్సీ గ్రూప్ 1, గ్రూప్ 2, సివిల్ సర్వీసెస్ కోసం. '+CHAPTERS.length+' అధ్యాయాలు, '+BANK.length+' ప్రిలిమ్స్ ప్రశ్నలు, రాజుల క్రమం, మెయిన్స్ సాధన.')+'</p></div>';
 h += '<div class="grid">';
 h += stat(Object.keys(S.read).length+' / '+CHAPTERS.length, T('Chapters read','చదివిన అధ్యాయాలు'));
 h += stat(Object.keys(S.chdone||{}).length+' / '+CHAPTERS.length, T('Chapters complete in tests','పరీక్షల్లో పూర్తైన అధ్యాయాలు'));
 h += stat(Object.keys(S.wrong).length, T('Questions to revise','పునశ్చరణ ప్రశ్నలు'));
 h += stat(streak(), T('Day streak','రోజుల వరుస'));
 h += '</div>';
 h += '<div class="tiles">';
 h += tile('daily','📝',T("Today's chapter test",'నేటి అధ్యాయ పరీక్ష'),chName(dailyCh())+(t && t.i ? ' · '+t.i+' / '+t.ids.length : ''));
 h += tile('paper','📄',T('Today\'s Prelims paper','నేటి ప్రిలిమ్స్ పేపర్'),T('APPSC format · download PDF','APPSC పద్ధతి · PDF డౌన్‌లోడ్'));
 h += tile('kings','👑',T('Kings in order','రాజుల క్రమం'),T('Dynasty charts and order games','రాజవంశ పట్టికలు, క్రమ ఆటలు'));
 h += tile('mains','✍️',T("Today's Mains question",'నేటి మెయిన్స్ ప్రశ్న'),T('150 or 250 words with an outline','150 లేదా 250 పదాలు'));
 h += tile('ch:'+nextUnread(),'📖',T('Continue reading','చదవడం కొనసాగించండి'),chName(nextUnread()));
 h += '</div>';
 h += installCardHTML();
 view(h);
}
const stat = (n, l) => '<div class="card"><div class="big">'+n+'</div><div class="muted">'+l+'</div></div>';
const tile = (r, i, t, s) => '<button class="tile" data-go="'+r+'"><span class="ti">'+i+'</span><b>'+esc(t)+'</b><span class="muted">'+esc(s)+'</span></button>';
function nextUnread(){ const c = CHAPTERS.find(c => !S.read[c.id]); return (c || CHAPTERS[0]).id; }
function streak(){ let n = 0, d = new Date(todayStr()+'T00:00:00Z'); for(;;){ const k = d.toISOString().slice(0,10); if(S.days[k]){ n++; d.setUTCDate(d.getUTCDate()-1); } else break; } return n; }

/* ============ CHAPTER ============ */
function renderChapter(id){
 const idx = CHAPTERS.findIndex(c => c.id === id);
 if(idx < 0) return go('home');
 const c = CHAPTERS[idx], d = CONTENT[id];
 crumb(T(c.g.en, c.g.te)+' › '+T(c.en, c.te));
 S.read[id] = S.read[id] || todayStr(); save();
 const nq = BANK.filter(q => q[0] === id).length;
 const x = EXTRA[id] || {};
 const sec = (key, icon, en, te, body) => body ? '<div class="card" id="s-'+key+'"><h2>'+icon+' '+T(en,te)+'</h2>'+body+'</div>' : '';
 let h = '<div class="card"><span class="tag">'+esc(T(c.g.en,c.g.te))+'</span><h1>'+esc(c.en)+'</h1><div class="te-title">'+esc(c.te)+'</div>';
 const jumps = [['sum','📌 '+T('Summary','సారాంశం')],['ord','🔢 '+T('In order','క్రమంలో')],['notes','📝 '+T('My notes','నా నోట్స్')],['pf','🎯 '+T('Prelims facts','ప్రిలిమ్స్ వాస్తవాలు')],['chron','🧾 '+T('Chronology','కాలక్రమం')],['ordall','🧭 '+T('Full order','పూర్తి క్రమం')],['brief','📘 '+T('NIOS brief','NIOS సారాంశం')],['revise','🔗 '+T('Revision','పునశ్చరణ')],['map','🗺️ '+T('Map','పటం')],['figs','🖼️ '+T('Pictures','చిత్రాలు')],['mind','🧩 '+T('Mind map','మైండ్ మ్యాప్')],['table','📊 '+T('Table','పట్టిక')],['art','🏛️ '+T('Art','కళ')],['ins','📜 '+T('Inscriptions','శాసనాలు')],['tl','🕰️ '+T('Timeline','కాలక్రమం')],['life','👥 '+T('Life','జీవనం')],['extra','➕ '+T('Also important','ఇంకా ముఖ్యమైనవి')],['analysis','🧠 '+T('Analysis','విశ్లేషణ')],['qa','✍️ '+T('Mains Q&A','మెయిన్స్')]];
 h += '<div class="jumps">'+jumps.filter(j => (j[0] !== 'figs' || (x.figs && x.figs.length)) && (j[0] !== 'notes' || NOTED[id]) && (j[0] !== 'ordall' || (typeof ORDD !== 'undefined' && ORDD[id])) && (j[0] !== 'chron' || (typeof CHR !== 'undefined' && CHR[id]))).map(j => '<button class="chip sm" data-jump="s-'+j[0]+'">'+j[1]+'</button>').join('')+'</div></div>';
 h += '<div class="card"><h2>'+T('Introduction','పరిచయం')+'</h2><p>'+esc(d.intro)+'</p></div>';
 const sm = SUMD[id];
 if(sm){
  h += sec('sum','📌','Summary','సారాంశం','<p>'+esc(sm.s)+'</p>');
  h += sec('insight','💡','Insights','అంతర్దృష్టులు','<ul class="anl">'+sm.ins.map(f => '<li>'+esc(f)+'</li>').join('')+'</ul>');
  h += sec('ord','🔢','Points to remember, in order','క్రమంలో గుర్తుంచుకోవాల్సిన అంశాలు','<ol class="ordp">'+sm.ord.map(f => '<li>'+esc(f)+'</li>').join('')+'</ol>');
 }
 h += '<div class="card"><h2>'+T('Key points','ముఖ్యాంశాలు')+'</h2><ul>'+d.points.map(p => '<li>'+esc(p)+'</li>').join('')+'</ul></div>';
 if(NOTED[id]) h += sec('notes','📝','From your notes','మీ నోట్స్ నుండి', NOTED[id].map(b => '<h3>'+esc(b[0])+'</h3><ul>'+b[1].map(f => '<li>'+esc(f)+'</li>').join('')+'</ul>').join(''));
 if(typeof PFD !== 'undefined' && PFD[id]){
  const pf = PFD[id];
  let b = '<h3>'+T('Asked in exams','పరీక్షలలో అడిగినవి')+'</h3><table class="kt"><tr><th>'+T('Question','ప్రశ్న')+'</th><th>'+T('Answer','జవాబు')+'</th><th>'+T('Asked in','ఏ పరీక్షలో')+'</th></tr>'+pf.facts.map(r => '<tr><td>'+esc(r[0])+'</td><td><b>'+esc(r[1])+'</b></td><td>'+esc(r[2])+'</td></tr>').join('')+'</table>';
  b += '<h3>'+T('Remember these links','ఈ సంబంధాలు గుర్తుంచుకోండి')+'</h3><ul>'+pf.tips.map(t => '<li>'+esc(t)+'</li>').join('')+'</ul>';
  b += '<h3>'+T('Self check: try before you look','స్వీయ పరీక్ష: చూడక ముందు ప్రయత్నించండి')+'</h3>'+pf.check.map((q,i) => { const k = (i*3+1)%4, ord = [0,1,2,3].map(j => (j+k)%4), pos = ord.indexOf(q[2]); return '<div class="qa"><p class="qa-q"><b>'+(i+1)+'.</b> '+esc(q[0])+' <span class="muted small">['+esc(q[4])+']</span></p><ol type="a">'+ord.map(j => '<li>'+esc(q[1][j])+'</li>').join('')+'</ol><details><summary>'+T('Show answer','జవాబు చూపించు')+'</summary><p>✅ <b>('+'abcd'[pos]+') '+esc(q[1][q[2]])+'</b></p><p class="muted small">'+esc(q[3])+'</p></details></div>'; }).join('');
  h += sec('pf','🎯','Prelims facts and self check (Magbook)','ప్రిలిమ్స్ వాస్తవాలు, స్వీయ పరీక్ష', b);
 }
 if(typeof CHR !== 'undefined' && CHR[id]){
  const TY = {E:['Event','సంఘటన'],P:['Person','వ్యక్తి'],L:['Law / treaty / document','చట్టం / ఒప్పందం'],B:['Book / journal','గ్రంథం / పత్రిక']};
  const yr = (s, prev) => { s = String(s).replace(/,/g,''); const bce = /BCE|BC\b/.test(s); if(/mya/.test(s)) return -2000000; let m = s.match(/(\d+)\s*(st|nd|rd|th)\b/); if(m){ const v = (+m[1]-1)*100+50; return bce ? -v : v; } m = s.match(/(\d+)\s*lakh/); if(m) return bce ? -m[1]*100000 : m[1]*100000; m = s.match(/\d+/); if(!m) return prev; const v = +m[0]; return bce ? -v : v; };
  let prevY = -3000000; const rows = CHR[id].map((r,i) => { const y = yr(r[0], prevY); prevY = y; return [y, i, r]; }).sort((a,b) => a[0]-b[0] || a[1]-b[1]).map(x => x[2]);
  let b = '<div class="jumps"><button class="chip sm on" onclick="chrF(this,\'*\')">'+T('All','అన్నీ')+'</button>'+Object.keys(TY).map(k => '<button class="chip sm" onclick="chrF(this,\''+k+'\')">'+esc(T(TY[k][0],TY[k][1]))+'</button>').join('')+'</div>';
  b += '<div style="overflow-x:auto"><table class="kt"><tr><th>'+T('Year','సంవత్సరం')+'</th><th>'+T('Type','రకం')+'</th><th>'+T('What','వివరాలు')+'</th></tr>'+rows.map(r => '<tr class="chrr" data-t="'+r[1]+'"><td><b>'+esc(r[0])+'</b></td><td>'+esc(T(TY[r[1]][0],TY[r[1]][1]))+'</td><td>'+esc(r[2])+'</td></tr>').join('')+'</table></div>';
  h += sec('chron','🧾','Master chronology: events, persons, laws, books','ప్రధాన కాలక్రమం: సంఘటనలు, వ్యక్తులు, చట్టాలు, గ్రంథాలు', b);
 }
 if(typeof ORDD !== 'undefined' && ORDD[id]){
  let b = (ORDT[id] ? '<h3>'+T('Remember the order','క్రమం గుర్తుంచుకోండి')+'</h3><ul>'+ORDT[id].map(t => '<li>'+esc(t)+'</li>').join('')+'</ul>' : '');
  b += ORDD[id].map(tb => '<h3>'+esc(tb[0])+'</h3><div style="overflow-x:auto"><table class="kt"><tr>'+tb[1].map(c => '<th>'+esc(c)+'</th>').join('')+'</tr>'+tb[2].map(r => '<tr>'+r.map((v,i) => '<td>'+(i?esc(v):'<b>'+esc(v)+'</b>')+'</td>').join('')+'</tr>').join('')+'</table></div>').join('');
  h += sec('ordall','🧭','Complete subject in order (from the 2024 Paper I check)','పూర్తి అంశం, క్రమంలో (2024 ప్రశ్నపత్రం పరిశీలన)', b);
 }
 { const cn = cnFor(id); if(cn.length) h += sec('cnotes','📖','Class notes for this chapter','ఈ అధ్యాయానికి క్లాస్ నోట్స్','<div class="list">'+cn.map(n => '<button data-go="cnote:'+esc(n.k)+'"><b>'+esc(T(n.t[0],n.t[1]))+'</b></button>').join('')+'</div>'); }
 if(x.brief) h += sec('brief','📘','From the NIOS book','NIOS పుస్తకం నుండి','<span class="tag">'+esc(x.lesson)+'</span><p>'+esc(x.brief)+'</p>');
 if(x.revise) h += sec('revise','🔗','Quick revision: how the ideas connect','త్వరిత పునశ్చరణ: అంశాల అనుసంధానం','<ol class="rev">'+x.revise.map(r => '<li>'+arrows(r)+'</li>').join('')+'</ol>');
 if(x.places) h += sec('map','🗺️','Map: places in this chapter','పటం: ఈ అధ్యాయంలోని ప్రదేశాలు', mapSVG(x.places));
 if(x.figs && x.figs.length) h += sec('figs','🖼️','Pictures and maps from the NIOS book','NIOS పుస్తకంలోని చిత్రాలు, పటాలు','<div class="gal">'+x.figs.map(f => '<figure data-zoom="img/'+f+'.jpg" data-cap="'+esc(FIG_CAP[f]||f)+'"><img loading="lazy" src="img/'+f+'.jpg" alt="'+esc(FIG_CAP[f]||f)+'"><figcaption>'+esc(FIG_CAP[f]||f)+'</figcaption></figure>').join('')+'</div><p class="muted small">'+T('Source: NIOS Senior Secondary History (311). Tap a picture to enlarge.','మూలం: NIOS సీనియర్ సెకండరీ చరిత్ర (311). పెద్దదిగా చూడటానికి నొక్కండి.')+'</p>');
 if(x.mind) h += sec('mind','🧩','Mind map','మైండ్ మ్యాప్', mindHTML(x.mind));
 if(x.table) h += sec('table','📊',x.table[0],x.table[0], '<table class="kt"><tr>'+x.table[1].map(t => '<th>'+esc(t)+'</th>').join('')+'</tr>'+x.table[2].map(r => '<tr>'+r.map((v,i) => '<td>'+(i?esc(v):'<b>'+esc(v)+'</b>')+'</td>').join('')+'</tr>').join('')+'</table>');
 const ar = ARTD[id];
 if(ar){
  let b = '<p><b>'+T('Style','శైలి')+':</b> '+esc(ar.style)+'</p><h3>'+T('Main features','ముఖ్య లక్షణాలు')+'</h3><ul>'+ar.features.map(f => '<li>'+esc(f)+'</li>').join('')+'</ul>';
  if(ar.monuments.length && ar.monuments[0][0] !== '—') b += '<h3>'+T('Key monuments','ముఖ్య కట్టడాలు')+'</h3><table class="kt"><tr><th>'+T('Monument','కట్టడం')+'</th><th>'+T('Place','ప్రదేశం')+'</th><th>'+T('Patron / date','పోషకుడు / కాలం')+'</th><th>'+T('Why it matters','ప్రాముఖ్యత')+'</th></tr>'+ar.monuments.map(m => '<tr><td><b>'+esc(m[0])+'</b></td><td>'+esc(m[1])+'</td><td>'+esc(m[2])+'</td><td>'+esc(m[3])+'</td></tr>').join('')+'</table>';
  if(ar.sculpture.length && ar.sculpture[0] !== '—') b += '<h3>'+T('Sculpture and painting','శిల్పం, చిత్రకళ')+'</h3><ul>'+ar.sculpture.map(f => '<li>'+esc(f)+'</li>').join('')+'</ul>';
  b += '<h3>'+T('Analysis','విశ్లేషణ')+'</h3><ul class="anl">'+ar.analysis.map(f => '<li>'+esc(f)+'</li>').join('')+'</ul>';
  h += sec('art','🏛️','Art and architecture: analysis','కళ, వాస్తుశిల్పం: విశ్లేషణ', b);
 }
 const ins = INSD[id];
 if(ins && !(ins.length === 1 && ins[0][0] === '—')) h += sec('ins','📜','Inscriptions','శాసనాలు','<table class="kt"><tr><th>'+T('Inscription','శాసనం')+'</th><th>'+T('Place','ప్రదేశం')+'</th><th>'+T('Issued by / date','వేయించినవారు / కాలం')+'</th><th>'+T('What it tells us','ఏమి తెలియజేస్తుంది')+'</th></tr>'+ins.map(r => '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td>'+esc(r[3])+'</td></tr>').join('')+'</table>');
 const tl = TLD[id];
 if(tl){
  let b = '<h3>'+T('Rulers in order','పాలకుల క్రమం')+'</h3><div class="tline">'+tl.rulers.map(r => '<div><span class="ty">'+esc(r[0])+'</span><b>'+esc(r[1])+'</b>'+(r[2]?'<span class="muted"> — '+esc(r[2])+'</span>':'')+'</div>').join('')+'</div>';
  b += '<h3>'+T('Rulers around them (contemporaries)','సమకాలీన పాలకులు')+'</h3><table class="kt"><tr><th>'+T('Ruler / dynasty','పాలకుడు / వంశం')+'</th><th>'+T('Region','ప్రాంతం')+'</th><th>'+T('When','ఎప్పుడు')+'</th></tr>'+tl.around.map(r => '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>').join('')+'</table>';
  b += '<div class="ff"><div class="fr"><h3>🤝 '+T('Friends and allies','మిత్రులు')+'</h3><ul>'+tl.friends.map(r => '<li><b>'+esc(r[0])+'</b> — '+esc(r[1])+'</li>').join('')+'</ul></div><div class="fo"><h3>⚔️ '+T('Opponents','శత్రువులు')+'</h3><ul>'+tl.foes.map(r => '<li><b>'+esc(r[0])+'</b> — '+esc(r[1])+'</li>').join('')+'</ul></div></div>';
  b += '<h3>'+T('Events in order','సంఘటనల క్రమం')+'</h3><div class="tl">'+tl.events.map(e => '<div><b>'+esc(e[0])+'</b> '+esc(e[1])+'</div>').join('')+'</div>';
  b += '<h3>'+T('Writings of the period','ఆ కాలపు రచనలు')+'</h3><table class="kt"><tr><th>'+T('Work','రచన')+'</th><th>'+T('Author','రచయిత')+'</th><th>'+T('About','విషయం')+'</th></tr>'+tl.writings.map(r => '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>').join('')+'</table>';
  h += sec('tl','🕰️','Timeline and connections','కాలక్రమం, సంబంధాలు', b);
 }
 const lf = LIFE[id];
 if(lf){
  const lab = [['👥','Social','సామాజిక'],['💰','Economic','ఆర్థిక'],['👑','Political','రాజకీయ'],['🌾','Agriculture','వ్యవసాయం'],['🚢','Trade','వ్యాపారం'],['🪙','Income (revenue and taxes)','ఆదాయం (పన్నులు)']];
  h += sec('life','🏛️','Life of the period','ఆ కాలపు జీవనం', '<div class="life">'+lab.map((l,i) => '<div class="lf"><b>'+l[0]+' '+T(l[1],l[2])+'</b><p>'+esc(lf[i])+'</p></div>').join('')+'</div>');
 }
 if(tl && tl.extra) h += sec('extra','➕','Also important (often asked)','ఇంకా ముఖ్యమైనవి (తరచుగా అడిగేవి)','<ul>'+tl.extra.map(e => '<li>'+esc(e)+'</li>').join('')+'</ul>');
 h += '<div class="card"><h2>'+T('Cause → Effect','కారణం → ఫలితం')+'</h2><p class="chain">'+esc(d.chain)+'</p></div>';
 h += '<div class="card"><h2>'+T('Memory hook','జ్ఞాపక సూత్రం')+'</h2><p class="hook">'+esc(d.hook)+'</p></div>';
 h += '<div class="card"><h2>'+T('Persons and places','వ్యక్తులు, ప్రదేశాలు')+'</h2><p><b>'+T('Persons','వ్యక్తులు')+':</b> '+esc(d.persons)+'</p><p><b>'+T('Places','ప్రదేశాలు')+':</b> '+esc(d.places)+'</p></div>';
 if(x.analysis) h += sec('analysis','🧠','Critical analysis for Mains','మెయిన్స్ కోసం విమర్శనాత్మక విశ్లేషణ','<ul>'+x.analysis.map(a => '<li>'+esc(a)+'</li>').join('')+'</ul>');
 let qa = '<p><b>'+esc(d.mq)+'</b></p><p class="muted">'+T('Answer outline','జవాబు రూపురేఖ')+':</p><ol>'+d.ma.map(p => '<li>'+esc(p)+'</li>').join('')+'</ol>';
 (x.qa||[]).forEach((q,i) => { qa += '<div class="qa"><p class="qa-q"><span class="badge">'+q[1]+' '+T('words','పదాలు')+'</span> '+esc(q[0])+'</p><details><summary>'+T('Show model answer','నమూనా జవాబు చూపించు')+'</summary>'+q[2].split('\n\n').map(p => '<p>'+esc(p)+'</p>').join('')+'<p class="muted small">'+wc(q[2])+' '+T('words','పదాలు')+'</p></details><button class="btn alt sm" data-mainsq="'+id+':'+i+'">✍️ '+T('Practise writing this','ఇది రాయండి')+'</button></div>'; });
 h += sec('qa','✍️','Mains questions with model answers','మెయిన్స్ ప్రశ్నలు, నమూనా జవాబులు', qa);
 if(nq) h += '<div class="card"><button class="btn wide" data-cquiz="'+id+'">📝 '+T('Practise this chapter','ఈ అధ్యాయం సాధన')+' ('+nq+' '+T('questions','ప్రశ్నలు')+')</button></div>';
 const prev = CHAPTERS[idx-1], next = CHAPTERS[idx+1];
 h += '<div class="btns"><button class="btn alt" '+(prev?'data-go="ch:'+prev.id+'"':'disabled')+'>← '+T('Back','వెనుకకు')+'</button>';
 h += '<button class="btn" '+(next?'data-go="ch:'+next.id+'"':'disabled')+'>'+T('Next','తదుపరి')+' →</button></div>';
 view(h); cardTables();
 document.querySelectorAll('#view [data-jump]').forEach(b => { if(!document.getElementById(b.getAttribute('data-jump'))) b.remove(); });
}


function cardTables(){
 if(!document.querySelectorAll) return;
 document.querySelectorAll('#view table.kt').forEach(t => {
  const heads = Array.from(t.querySelectorAll('th')).map(th => th.textContent);
  if(heads.length < 3) return;
  t.classList.add('cards');
  t.querySelectorAll('tr').forEach(tr => Array.from(tr.children).forEach((td,i) => { if(td.tagName === 'TD') td.setAttribute('data-l', heads[i] || ''); }));
 });
}
/* ============ CHAPTER HELPERS: revision arrows, map, mind map ============ */
const wc = t => (String(t).trim().match(/\S+/g) || []).length;
function arrows(t){ return esc(t).split('→').map(s => s.trim()).join(' <span class="arr">→</span> '); }
function proj(lon, lat){ return [MAP_CX[0]*lon + MAP_CX[1]*lat + MAP_CX[2], MAP_CY[0]*lon + MAP_CY[1]*lat + MAP_CY[2]]; }
function mapSVG(places){
 const pts = places.map(p => proj(p[1], p[2]));
 let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
 const pad = 26, minW = 175;
 let w = Math.max(x1 - x0 + 2*pad, minW), hgt = Math.max(y1 - y0 + 2*pad, minW*1.0);
 const cx = (x0 + x1)/2, cy = (y0 + y1)/2;
 w = Math.max(w, hgt*0.9); hgt = Math.max(hgt, w*0.8);
 const vb = [cx - w/2, cy - hgt/2, w, hgt].map(v => v.toFixed(1)).join(' ');
 const k = w/240, r = (3.6*k).toFixed(2), fs = (9*k).toFixed(2), sw = (0.7*k).toFixed(2);
 let svg = '<svg class="map" viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="map"><rect x="-500" y="-500" width="2000" height="2000" fill="#eef4f7"/><path d="'+MAP_D+'" fill="none" stroke="#7d8f96" stroke-width="'+sw+'" stroke-linejoin="round"/>';
 pts.forEach((p,i) => { svg += '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+r+'" fill="#c0392b" stroke="#fff" stroke-width="'+(0.8*k).toFixed(2)+'"/><text x="'+(p[0]+3.5*k).toFixed(1)+'" y="'+(p[1]+2.6*k).toFixed(1)+'" font-size="'+fs+'" font-weight="700" fill="#1d2b2f" paint-order="stroke" stroke="#fff" stroke-width="'+(1.6*k).toFixed(2)+'">'+(i+1)+'</text>'; });
 svg += '</svg>';
 const legend = '<ol class="legend">'+places.map(p => '<li>'+esc(p[0])+'</li>').join('')+'</ol>';
 return svg + legend + '<p class="muted small">'+T('Map base traced from the NIOS book’s physical map of India; positions are approximate. Zoomed to the chapter’s places.','NIOS పుస్తకంలోని భారత పటం ఆధారంగా; స్థానాలు సుమారుగా.')+'</p>';
}
function mindHTML(m){
 return '<div class="mind"><div class="mind-c">'+esc(m[0])+'</div><div class="mind-b">'+m[1].map((b,i) => '<div class="mb c'+(i%6)+'"><b>'+esc(b[0])+'</b><div>'+b[1].map(l => '<span>'+esc(l)+'</span>').join('')+'</div></div>').join('')+'</div></div>';
}

/* ============ QUIZ ENGINE ============ */
function makeQuiz(ids, orders){ return {ids:ids, i:0, score:0, answered:null, order:orders || ids.map(i => fixedOrder(i) || shuffle([0,1,2,3])), wrongIds:[]}; }
function quizHTML(z, title){
 const n = z.ids.length, qi = z.ids[z.i], q = BANK[qi];
 let h = '<div class="card"><div class="qhead"><span>'+esc(title)+'</span><span>'+T('Q','ప్ర')+' '+(z.i+1)+' / '+n+' · ✅ '+z.score+'</span></div>';
 if(z.end) h += '<div class="muted" id="clock"></div>';
 h += '<div class="bar"><span style="width:'+(z.i/n*100)+'%"></span></div>';
 h += '<span class="tag">'+esc(chName(q[0]))+'</span>'+(q[4] ? ' <span class="tag asp">'+esc(q[4])+'</span>' : '')+qBody(q);
 z.order[z.i].forEach((oi, k) => {
  let cls = 'opt';
  if(z.answered !== null){ if(oi === 0) cls += ' right'; else if(oi === z.answered) cls += ' wrong'; }
  h += '<button class="'+cls+'" data-ans="'+oi+'"><b>('+(k+1)+')</b> '+esc(q[2][oi])+'</button>';
 });
 if(z.paper && z.answered === null) h += '<div class="btns"><span></span><button class="btn alt" data-next="1">'+T('Skip','వదిలేయి')+' →</button></div>';
 if(z.answered !== null){
  h += '<p class="hook">'+(z.answered === 0 ? '✅ ' : '❌ ')+esc(q[3])+'</p>';
  h += '<div class="btns"><button class="btn alt" data-go="ch:'+q[0]+'">'+T('Read chapter','అధ్యాయం చదవండి')+'</button><button class="btn" data-next="1">'+T('Next','తదుపరి')+' →</button></div>';
 }
 return h + '</div>';
}
function resultHTML(z, title, note){
 const n = z.ids.length;
 let h = '<div class="card center"><h1>'+esc(title)+'</h1><div class="big">'+z.score+' / '+n+'</div><p class="muted">'+Math.round(z.score/n*100)+'%</p><p>'+esc(note)+'</p></div>';
 if(z.wrongIds.length){
  h += '<div class="card"><h2>'+T('Review your mistakes','మీ తప్పులు చూడండి')+'</h2><ul>'+z.wrongIds.map(i => '<li><b>'+esc(BANK[i][1])+'</b><br>✅ '+esc(BANK[i][2][0])+' — <span class="muted">'+esc(BANK[i][3])+'</span></li>').join('')+'</ul></div>';
 }
 return h;
}
function answerZ(z, oi){
 if(z.answered !== null) return;
 const qi = z.ids[z.i];
 z.answered = oi;
 if(oi === 0){ z.score++; delete S.wrong[qi]; S.right = S.right || {}; S.right[qi] = 1; } else { S.wrong[qi] = (S.wrong[qi]||0)+1; z.wrongIds.push(qi); }
 if(!S.seen.includes(qi)) S.seen.push(qi);
 if(z.paper){ S.pans = S.pans || {}; const p = S.pans[z.date] = S.pans[z.date] || {picks:{}, done:0}; p.picks[z.i] = oi; }
 save();
}
function currentQuiz(){ return R === 'daily' ? S.today : Z; }
function answer(oi){ const z = currentQuiz(); if(!z) return; answerZ(z, oi); render(); }
function nextQ(){ const z = currentQuiz(); if(!z) return; z.i++; z.answered = null; save(); render(); window.scrollTo(0,0); }

/* Daily: one chapter at a time, in book order. Up to 30 questions a day from the current chapter:
   past mistakes first, then questions not yet answered correctly, then revision.
   A chapter is complete when every one of its questions has been answered correctly. Then the next chapter starts. */
function dailyCh(){ if(!CHAPTERS.some(c => c.id === S.dch)) S.dch = CHAPTERS[0].id; return S.dch; }
function nextChId(id){ const i = CHAPTERS.findIndex(c => c.id === id); return CHAPTERS[(i+1) % CHAPTERS.length].id; }
function todaySession(){
 const d = todayStr();
 if(S.today && S.today.complete && S.today.date !== d){ S.dch = nextChId(S.today.ch); S.today = null; }
 const ch = dailyCh();
 if(S.today && S.today.date === d && S.today.ch === ch && S.today.ids.length) return S.today;
 const pool = chPool(ch), right = S.right || {};
 const wrong = shuffle(pool.filter(i => S.wrong[i]));
 const fresh = shuffle(pool.filter(i => !S.wrong[i] && !right[i]));
 const rev = shuffle(pool.filter(i => !S.wrong[i] && right[i]));
 S.today = Object.assign(makeQuiz(mixAspects(wrong.concat(fresh.filter(i => BANK[i][5] && BANK[i][5].hand), mixAspects(fresh.filter(i => !(BANK[i][5] && BANK[i][5].hand))), rev).slice(0, DAILY))), {date:d, ch});
 save(); return S.today;
}
/* Spread aspects through the test so each day covers administration, society, art, culture, rulers and events */
function mixAspects(ids){ const g = {}; ids.forEach(i => { const k = BANK[i][4] || 'General'; (g[k] = g[k] || []).push(i); }); const ks = shuffle(Object.keys(g)), out = []; while(out.length < ids.length) ks.forEach(k => { if(g[k].length) out.push(g[k].shift()); }); return out; }
function dailyHead(ch){
 const n = chPool(ch).length, m = chMastered(ch), pos = CHAPTERS.findIndex(c => c.id === ch)+1;
 const done = CHAPTERS.filter(c => (S.chdone||{})[c.id]).length;
 return '<div class="card"><span class="tag">'+T('Chapter','అధ్యాయం')+' '+pos+' / '+CHAPTERS.length+'</span><h2>'+esc(chName(ch))+'</h2>'+
  '<div class="bar"><span style="width:'+(n ? m/n*100 : 0)+'%"></span></div><p class="muted">'+m+' / '+n+' '+T('questions answered correctly','ప్రశ్నలు సరిగ్గా జవాబిచ్చారు')+' · '+done+' '+T('chapters complete','అధ్యాయాలు పూర్తి')+'</p>'+
  '<div class="btns" style="justify-content:flex-start"><button class="btn alt" data-go="ch:'+ch+'">📖 '+T('Read summary first','ముందు సారాంశం చదవండి')+'</button></div>'+
  '<select id="dpick" class="pick"><option value="">'+T('Change chapter…','అధ్యాయం మార్చండి…')+'</option>'+CHAPTERS.map((c,i) => '<option value="'+c.id+'">'+(i+1)+'. '+esc(T(c.en,c.te))+((S.chdone||{})[c.id] ? ' ✓' : '')+'</option>').join('')+'</select></div>';
}
function renderDaily(){
 crumb(T('Daily chapter test','రోజువారీ అధ్యాయ పరీక్ష'));
 const t = todaySession(), ch = t.ch;
 if(t.i >= t.ids.length){
  if(!t.saved){
   const p = S.days[t.date] || {score:0, total:0};
   S.days[t.date] = {score:p.score + t.score, total:p.total + t.ids.length, ch:chName(ch)};
   t.saved = 1;
   if(chDone(ch)){ t.complete = 1; S.chdone = S.chdone || {}; S.chdone[ch] = t.date; }
   save();
  }
  const nx = nextChId(ch);
  let h = resultHTML(t, t.complete ? '🎉 '+T('Chapter complete','అధ్యాయం పూర్తయింది') : T("Today's test is done",'నేటి పరీక్ష పూర్తయింది'),
   t.complete ? T('You have answered every question of this chapter correctly. Tomorrow\'s test is the next chapter: ','ఈ అధ్యాయంలోని అన్ని ప్రశ్నలకు సరైన జవాబులు ఇచ్చారు. రేపటి పరీక్ష తదుపరి అధ్యాయం: ')+chName(nx)
              : T('Tomorrow you stay on this chapter. Your mistakes and the remaining questions come first.','రేపు కూడా ఇదే అధ్యాయం. మీ తప్పులు, మిగిలిన ప్రశ్నలు ముందు వస్తాయి.'));
  h += '<div class="btns">'+(t.complete
   ? '<button class="btn alt" data-go="ch:'+nx+'">📖 '+T('Read next chapter','తదుపరి అధ్యాయం చదవండి')+'</button><button class="btn" data-dailynext="1">'+T('Start next chapter now','తదుపరి అధ్యాయం ఇప్పుడే')+' →</button>'
   : '<button class="btn alt" data-go="ch:'+ch+'">📖 '+T('Revise chapter','అధ్యాయం పునశ్చరణ')+'</button><button class="btn" data-dailymore="1">'+T('Practise more now','ఇప్పుడే మరింత సాధన')+'</button>')+'</div>';
  return view(dailyHead(ch)+h);
 }
 view((t.i === 0 && t.answered === null ? dailyHead(ch) : '')+quizHTML(t, T('Daily test','రోజువారీ పరీక్ష')+' · '+t.date));
}
function startChapterQuiz(id){ Z = Object.assign(makeQuiz(shuffle(BANK.map((q,i) => q[0] === id ? i : -1).filter(i => i >= 0))), {title:chName(id), ch:id}); go('cquiz'); }
function renderCQuiz(){
 if(!Z || Z.mock) return go('home');
 crumb(T('Chapter practice','అధ్యాయ సాధన')+' › '+Z.title);
 if(Z.i >= Z.ids.length) return view(resultHTML(Z, Z.title, T('Read the chapter again for any mistakes.','తప్పుల కోసం అధ్యాయం మళ్లీ చదవండి.'))+'<div class="btns"><button class="btn alt" data-go="ch:'+Z.ch+'">'+T('Back to chapter','అధ్యాయానికి')+'</button><button class="btn" data-cquiz="'+Z.ch+'">'+T('Try again','మళ్లీ ప్రయత్నించండి')+'</button></div>');
 view(quizHTML(Z, Z.title));
}
/* Mock: 50 random questions, 50 minutes */
function renderMock(){
 crumb(T('Mock Test','మాక్ టెస్ట్'));
 if(!Z || !Z.mock){
  return view('<div class="card"><h1>'+T('Mock Test','మాక్ టెస్ట్')+'</h1><p>'+T('50 questions from all chapters, with a 50-minute timer, like a real exam section. Do one every week.','అన్ని అధ్యాయాల నుండి 50 ప్రశ్నలు, 50 నిమిషాల సమయం. వారానికి ఒకసారి రాయండి.')+'</p><button class="btn wide" data-startmock="1">'+T('Start mock test','మాక్ టెస్ట్ ప్రారంభించండి')+'</button></div>'+mockHistory());
 }
 if(Z.i >= Z.ids.length || Date.now() > Z.end){
  if(!Z.saved){ S.mocks = S.mocks || []; S.mocks.unshift({date:todayStr(), score:Z.score, total:Z.ids.length}); S.mocks = S.mocks.slice(0,20); Z.saved = 1; save(); }
  const z = Z;
  return view(resultHTML(z, T('Mock test finished','మాక్ టెస్ట్ పూర్తయింది'), Date.now() > z.end && z.i < z.ids.length ? T('Time is up. Unanswered questions count as wrong.','సమయం ముగిసింది.') : '')+'<div class="btns"><span></span><button class="btn" data-startmock="1">'+T('New mock test','కొత్త మాక్ టెస్ట్')+'</button></div>');
 }
 view(quizHTML(Z, T('Mock Test','మాక్ టెస్ట్')));
 tick();
 if(!TIMER) TIMER = setInterval(() => { if(R !== 'mock'){ clearInterval(TIMER); TIMER = null; return; } if(Date.now() > Z.end){ clearInterval(TIMER); TIMER = null; render(); } else tick(); }, 1000);
}
function tick(){ const el = $('#clock'); if(!el || !Z) return; const s = Math.max(0, Math.round((Z.end - Date.now())/1000)); el.textContent = '⏱️ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' '+T('left','మిగిలింది'); }
function startMock(){ Z = Object.assign(makeQuiz(shuffle(BANK.map((_,i) => i)).slice(0, MOCK)), {mock:1, end:Date.now()+MOCK*60000}); go('mock'); }
function mockHistory(){ const m = S.mocks || []; return m.length ? '<div class="card"><h2>'+T('Past mock tests','గత మాక్ టెస్టులు')+'</h2><ul>'+m.map(x => '<li>'+x.date+': '+x.score+' / '+x.total+'</li>').join('')+'</ul></div>' : ''; }

/* ============ MAINS ============ */
const MAINS_Q = []; CHAPTERS.forEach(c => ((EXTRA[c.id]||{}).qa||[]).forEach((q,i) => MAINS_Q.push({key:c.id+':'+i, id:c.id, q:q[0], w:q[1], a:q[2]})));
const MAINS_IDS = CHAPTERS.map(c => c.id);
function currentMQ(){ return MAINS_Q.find(m => m.key === S.mainsQ) || MAINS_Q[dayNum() % MAINS_Q.length]; }
function renderMains(){
 crumb(T('Mains answer practice','మెయిన్స్ జవాబు సాధన'));
 const m = currentMQ(), target = m.w;
 let h = '<div class="card"><h1>'+T('Mains answer writing','మెయిన్స్ జవాబు రాత')+'</h1><p class="muted">'+(S.mainsQ ? T('Chosen question','ఎంచుకున్న ప్రశ్న') : T("Today's question — it changes every day",'నేటి ప్రశ్న — రోజూ మారుతుంది'))+' · '+MAINS_Q.length+' '+T('questions with model answers','నమూనా జవాబులతో ప్రశ్నలు')+'</p>';
 h += '<span class="tag">'+esc(chName(m.id))+'</span> <span class="badge">'+target+' '+T('words','పదాలు')+'</span><h2 class="q">'+esc(m.q)+'</h2>';
 h += '<select id="mpick" class="pick"><option value="">'+T('Pick another question…','మరో ప్రశ్న ఎంచుకోండి…')+'</option>'+MAINS_Q.map(x => '<option value="'+x.key+'"'+(x.key===S.mainsQ?' selected':'')+'>'+esc(chName(x.id)+' — '+x.q.slice(0,70))+' ('+x.w+')</option>').join('')+'</select></div>';
 const split = target === 150 ? ['Introduction: 20–25','Point 1: 30–35','Point 2: 30–35','Point 3: 30–35','Conclusion: 20'] : ['Introduction: 30–40','Point 1: 45–50','Point 2: 45–50','Point 3: 45–50','Point 4 or example: 35–40','Conclusion: 25–30'];
 h += '<div class="card"><h2>'+T('Answer shape','జవాబు నిర్మాణం')+' ('+target+' '+T('words','పదాలు')+')</h2><ul>'+split.map(p => '<li>'+p+' '+T('words','పదాలు')+'</li>').join('')+'</ul><p class="muted">'+T('Tip: give one date, name or example in every point, and end with a balanced conclusion.','చిట్కా: ప్రతి అంశంలో ఒక తేదీ, పేరు లేదా ఉదాహరణ ఇవ్వండి.')+'</p></div>';
 h += '<div class="card"><h2>'+T('Write here','ఇక్కడ రాయండి')+'</h2><textarea id="ans" placeholder="'+T('Write your answer first, then compare with the model answer…','ముందు మీ జవాబు రాయండి, తర్వాత నమూనా జవాబుతో పోల్చండి…')+'">'+esc((S.drafts||{})[m.key] || '')+'</textarea><p id="wc" class="muted"></p>';
 h += '<details class="model"><summary>'+T('Show model answer','నమూనా జవాబు చూపించు')+' ('+wc(m.a)+' '+T('words','పదాలు')+')</summary>'+m.a.split('\n\n').map(p => '<p>'+esc(p)+'</p>').join('')+'</details>';
 h += '<div class="btns"><button class="btn alt" data-go="ch:'+m.id+'">'+T('Read the chapter','అధ్యాయం చదవండి')+'</button>'+(S.mainsQ?'<button class="btn alt" data-mainsreset="1">'+T("Today's question",'నేటి ప్రశ్న')+'</button>':'')+'<button class="btn" data-mainsrand="1">'+T('Random question','యాదృచ్ఛిక ప్రశ్న')+'</button></div></div>';
 view(h); countWords();
}
function countWords(){
 const ta = $('#ans'); if(!ta) return;
 const n = wc(ta.value), target = currentMQ().w;
 $('#wc').textContent = n+' / '+target+' '+T('words','పదాలు')+(n > target+20 ? ' — '+T('too long','ఎక్కువైంది') : n >= target-20 ? ' ✓' : '');
}

/* ============ KINGS & KINGDOMS ============ */
function renderKings(){
 crumb(T('Kings & Kingdoms','రాజులు, రాజ్యాలు'));
 const tab = S.ktab || 'ap';
 let h = '<div class="card"><h1>'+T('Kings &amp; Kingdoms in order','రాజులు, రాజ్యాల క్రమం')+'</h1><p class="muted">'+T('Learn the order with the chart, then play the order game until you make no mistakes.','పట్టికతో క్రమం నేర్చుకోండి, తర్వాత తప్పులు లేకుండా క్రమ ఆట ఆడండి.')+'</p>';
 h += '<div class="btns" style="justify-content:flex-start"><button class="btn'+(tab==='ap'?'':' alt')+'" data-ktab="ap">'+T('Andhra Pradesh','ఆంధ్రప్రదేశ్')+'</button><button class="btn'+(tab==='in'?'':' alt')+'" data-ktab="in">'+T('India','భారతదేశం')+'</button></div></div>';
 if(tab === 'ap'){
  h += '<div class="card"><h2>'+T('Order of AP kingdoms','ఆంధ్ర రాజ్యాల క్రమం')+'</h2><p class="hook">'+esc(AP_ORDER_HOOK)+'</p>';
  h += '<div class="flow">'+AP_SIDE.map((x,i) => '<div class="fl"><span class="n">'+(i+1)+'</span><div><b>'+esc(x[1])+'</b><div class="muted">'+esc(x[0])+' · '+esc(x[2])+'</div></div></div>').join('')+'</div>';
  h += '<button class="btn wide" data-go="order:ap-main">🎯 '+T('Play: put AP kingdoms in order','ఆట: ఆంధ్ర రాజ్యాలను క్రమంలో పెట్టండి')+'</button>'+orderBadge('ap-main')+'</div>';
 }
 (tab === 'ap' ? DYN_AP : DYN_IN).forEach(d => {
  h += '<details class="card dyn"><summary><b>'+esc(T(d.name,d.te))+'</b> <span class="muted">· '+esc(d.years)+'</span>'+orderBadge(d.id)+'</summary>';
  h += '<p><b>'+T('Capital','రాజధాని')+':</b> '+esc(d.capital)+'</p><p class="hook">'+esc(d.hook)+'</p>';
  h += '<table class="kt"><tr><th>#</th><th>'+T('Ruler / stage','పాలకుడు')+'</th><th>'+T('Years','సంవత్సరాలు')+'</th><th>'+T('Remember','గుర్తుంచుకోండి')+'</th></tr>';
  d.kings.forEach((k,i) => { h += '<tr><td>'+(i+1)+'</td><td><b>'+esc(k[0])+'</b></td><td>'+esc(k[1])+'</td><td>'+esc(k[2])+'</td></tr>'; });
  h += '</table>';
  if(d.kings.length > 2) h += '<button class="btn alt wide" data-go="order:'+d.id+'">🎯 '+T('Play: kings in order','ఆట: రాజులను క్రమంలో పెట్టండి')+'</button>';
  h += '</details>';
 });
 view(h);
}
function orderBadge(k){ const o = S.orders[k]; return o ? ' <span class="badge'+(o.best===0?' ok':'')+'">'+(o.best===0?'✓ ':'')+T('best','ఉత్తమ')+': '+o.best+' '+T('mistakes','తప్పులు')+'</span>' : ''; }
function orderItems(key){
 if(key === 'ap-main') return {title:T('AP kingdoms in order','ఆంధ్ర రాజ్యాల క్రమం'), items:['Satavahanas','Ikshvakus','Salankayanas','Vishnukundins','Eastern Chalukyas','Kakatiyas','Musunuri Nayakas','Reddis','Vijayanagara','Qutb Shahis','Mughals','Asaf Jahis']};
 const d = DYN_AP.concat(DYN_IN).find(x => x.id === key);
 return d ? {title:T(d.name,d.te), items:d.kings.map(k => k[0])} : null;
}

let OMTAB = 'gov';
function omTab(t){ OMTAB = t; render(); window.scrollTo(0,0); }
function renderOrderMaster(){
 crumb(T('Order Master','క్రమం'));
 const tabs = [['gov','🏛️','Governors-General and Viceroys','గవర్నర్ జనరల్స్, వైస్రాయ్లు'],['wars','⚔️','Wars and impact','యుద్ధాలు, ప్రభావం'],['comm','📋','Committees and Commissions','కమిటీలు, కమిషన్లు'],['books','📚','Books and writers','గ్రంథాలు, రచయితలు'],['kings','👑','Kings and dynasties','రాజులు, రాజవంశాలు'],['events','🧾','Events by year','సంఘటనలు సంవత్సరాల వారీగా']];
 let h = '<div class="card"><h1>'+T('Order Master','క్రమం – మాస్టర్')+'</h1><p class="muted">'+T('Everything in order: Ancient to 1950.','అన్నీ క్రమంలో: ప్రాచీనం నుండి 1950 వరకు.')+'</p><div class="jumps">'+tabs.map(t => '<button class="chip sm'+(OMTAB===t[0]?' on':'')+'" onclick="omTab(\''+t[0]+'\')">'+t[1]+' '+T(t[2],t[3])+'</button>').join('')+'</div></div>';
 if(OMTAB === 'events'){
  const yr = (s, prev) => { s = String(s).replace(/,/g,''); const bce = /BCE|BC\b/.test(s); if(/mya/.test(s)) return -2000000; let m = s.match(/(\d+)\s*(st|nd|rd|th)\b/); if(m){ const v = (+m[1]-1)*100+50; return bce ? -v : v; } m = s.match(/(\d+)\s*lakh/); if(m) return bce ? -m[1]*100000 : m[1]*100000; m = s.match(/\d+/); if(!m) return prev; const v = +m[0]; return bce ? -v : v; };
  const chName = {}; GROUPS.forEach(g => g.ch.forEach(c => chName[c[0]] = c[1]));
  let all = [], seen = {}; Object.keys(CHR).forEach(id => { let prev = -3000000; CHR[id].forEach((r,i) => { const y = yr(r[0], prev); prev = y; const k = r[2].slice(0,40); if(r[1]==='E' && !seen[k]){ seen[k]=1; all.push([y, all.length, r, id]); } }); });
  all.sort((a,b) => a[0]-b[0] || a[1]-b[1]);
  h += '<div class="card"><h2>'+T('Events by year','సంఘటనలు సంవత్సరాల వారీగా')+' ('+all.length+')</h2><div style="overflow-x:auto"><table class="kt"><tr><th>'+T('Year','సంవత్సరం')+'</th><th>'+T('Event','సంఘటన')+'</th><th>'+T('Chapter','అధ్యాయం')+'</th></tr>'+all.map(x => '<tr><td><b>'+esc(x[2][0])+'</b></td><td>'+esc(x[2][2])+'</td><td><a href="#" onclick="go(\'ch:'+x[3]+'\');return false">'+esc(chName[x[3]]||x[3])+'</a></td></tr>').join('')+'</table></div></div>';
 } else {
  (OM[OMTAB]||[]).forEach(tb => { h += '<div class="card"><h2>'+esc(tb[0])+'</h2><div style="overflow-x:auto"><table class="kt"><tr>'+tb[1].map(c => '<th>'+esc(c)+'</th>').join('')+'</tr>'+tb[2].map(r => '<tr>'+r.map((v,i) => '<td>'+(i?esc(v):'<b>'+esc(v)+'</b>')+'</td>').join('')+'</tr>').join('')+'</table></div></div>'; });
 }
 view(h);
}
function renderOrder(){
 const key = R.slice(6), def = orderItems(key);
 if(!def) return go('kings');
 crumb(T('Order game','క్రమ ఆట')+' › '+def.title);
 if(!G || G.key !== key) G = {key, items:def.items, pool:shuffle(def.items.map((_,i) => i)), done:[], miss:0, flash:null};
 let h = '<div class="card"><h1>'+esc(def.title)+'</h1><p class="muted">'+T('Tap them from first to last.','మొదటి నుండి చివరి వరకు నొక్కండి.')+' ❌ '+G.miss+'</p>';
 h += '<div class="flow">'+G.done.map((i,n) => '<div class="fl"><span class="n">'+(n+1)+'</span><b>'+esc(G.items[i])+'</b></div>').join('')+'</div>';
 if(G.done.length < G.items.length){
  h += '<div class="chips">'+G.pool.filter(i => !G.done.includes(i)).map(i => '<button class="chip'+(G.flash===i?' bad':'')+'" data-pick="'+i+'">'+esc(G.items[i])+'</button>').join('')+'</div>';
 } else {
  h += '<p class="hook">'+(G.miss === 0 ? '🎉 '+T('Perfect order!','సరైన క్రమం!') : T('Done with','పూర్తయింది')+' '+G.miss+' '+T('mistakes. Play again until you get zero.','తప్పులతో. సున్నా వచ్చే వరకు మళ్లీ ఆడండి.'))+'</p>';
  h += '<div class="btns"><button class="btn alt" data-go="kings">← '+T('Kings & Kingdoms','రాజులు, రాజ్యాలు')+'</button><button class="btn" data-replay="1">'+T('Play again','మళ్లీ ఆడండి')+'</button></div>';
 }
 view(h + '</div>');
}
function pick(i){
 if(!G) return;
 if(i === G.done.length){ G.done.push(i); G.flash = null;
  if(G.done.length === G.items.length){ const o = S.orders[G.key]; if(!o || G.miss < o.best) S.orders[G.key] = {best:G.miss}; save(); }
 } else { G.miss++; G.flash = i; }
 renderOrder();
}

/* ============ TIMELINE, MEMORY, BOOKS, PROGRESS, SEARCH ============ */
function renderTimeline(){
 crumb(T('Timeline','కాలక్రమం'));
 let h = '<div class="card"><h1>'+T('Anchor dates','ముఖ్య తేదీలు')+'</h1><p class="muted">'+T('India and Andhra together, in one line. Learn these first; every other event hangs on them.','భారత, ఆంధ్ర చరిత్ర ఒకే వరుసలో. ముందు ఇవి నేర్చుకోండి.')+'</p><div class="tl">';
 TIMELINE.forEach(x => { const ap = /Andhra|Chalukya|Kakatiya|Vijayanagara|Talikota|Qutb|Hyderabad|Golconda|Masulipatnam|Asaf|Ceded|Bobbili|Bapatla|Rampa|Sri Bagh|Sriramulu|Polo|371D|Telangana|Thousand|Krishnadevaraya|Satavahana/.test(x[1]); h += '<div'+(ap?' class="ap"':'')+'><b>'+esc(x[0])+'</b> '+esc(x[1])+'</div>'; });
 h += '</div><p class="muted">'+T('Green = Andhra events.','ఆకుపచ్చ = ఆంధ్ర సంఘటనలు.')+'</p></div>';
 view(h);
}
function renderMemory(){
 crumb(T('Memory Tricks','జ్ఞాపక చిట్కాలు'));
 let h = '<div class="card"><h1>'+T('Ways to remember fast','వేగంగా గుర్తుంచుకునే మార్గాలు')+'</h1></div>';
 TECHNIQUES.forEach(x => { h += '<div class="card"><h2>'+esc(x[0])+'</h2><p>'+esc(x[1])+'</p></div>'; });
 h += '<div class="card"><h2>'+T('Dynasty order codes','రాజవంశ క్రమ సూత్రాలు')+'</h2><div class="list">';
 DYN_AP.concat(DYN_IN).forEach(d => { h += '<button data-go="kings"><b>'+esc(T(d.name,d.te))+'</b><br><span class="muted">'+esc(d.hook)+'</span></button>'; });
 h += '</div></div><div class="card"><h2>'+T('Chapter hooks','అధ్యాయ సూత్రాలు')+'</h2><div class="list">';
 CHAPTERS.forEach(c => { h += '<button data-go="ch:'+c.id+'"><b>'+esc(T(c.en,c.te))+'</b><br><span class="muted">'+esc(CONTENT[c.id].hook)+'</span></button>'; });
 view(h + '</div></div>');
}
function renderBooks(){
 crumb(T('Best Books','ఉత్తమ పుస్తకాలు'));
 const list = rows => '<table class="kt"><tr><th>'+T('Book','పుస్తకం')+'</th><th>'+T('Author','రచయిత')+'</th><th>'+T('Use it for','దేనికి')+'</th></tr>'+rows.map(b => '<tr><td><b>'+esc(b[0])+'</b></td><td>'+esc(b[1])+'</td><td>'+esc(b[2])+'</td></tr>').join('')+'</table>';
 let h = '<div class="card"><h1>'+T('Best books','ఉత్తమ పుస్తకాలు')+'</h1><p class="muted">'+T('This app is a summary. For depth, read these. Start with P. Raghunatha Rao for AP and NCERT plus one McGraw Hill book for India.','ఈ యాప్ సారాంశం మాత్రమే. లోతుగా చదవడానికి ఈ పుస్తకాలు చూడండి.')+'</p></div>';
 h += '<div class="card"><h2>'+T('Andhra Pradesh history','ఆంధ్రప్రదేశ్ చరిత్ర')+'</h2>'+list(BOOKS.ap)+'</div>';
 h += '<div class="card"><h2>'+T('Indian history and culture','భారత చరిత్ర, సంస్కృతి')+'</h2>'+list(BOOKS.india)+'</div>';
 h += '<div class="card"><h2>'+T('Before the exam','పరీక్షకు ముందు')+'</h2><ul><li>'+T('Check the latest APPSC syllabus notification.','తాజా ఏపీపీఎస్సీ సిలబస్ చూడండి.')+'</li><li>'+T('Solve previous APPSC Group 1 and Group 2 papers.','గత ప్రశ్నపత్రాలు సాధన చేయండి.')+'</li><li>'+T('When two books disagree on a date, follow the standard book (P. Raghunatha Rao, NCERT).','తేదీలు వేరైతే ప్రామాణిక పుస్తకం అనుసరించండి.')+'</li></ul></div>';
 view(h);
}
function renderProgress(){
 crumb(T('Progress','ప్రగతి'));
 const days = Object.keys(S.days).sort().reverse();
 let correct = 0, total = 0; days.forEach(d => { correct += S.days[d].score; total += S.days[d].total; });
 let h = '<div class="grid">'+stat(Object.keys(S.read).length+' / '+CHAPTERS.length, T('Chapters read','చదివిన అధ్యాయాలు'))+stat(days.length, T('Daily tests done','పూర్తయిన పరీక్షలు'))+stat((total ? Math.round(correct/total*100) : 0)+'%', T('Accuracy','ఖచ్చితత్వం'))+stat(S.seen.length+' / '+BANK.length, T('Questions seen','చూసిన ప్రశ్నలు'))+'</div>';
 const weak = {}; Object.keys(S.wrong).forEach(i => { const q = BANK[i]; if(q) weak[q[0]] = (weak[q[0]]||0) + 1; });
 const wl = Object.keys(weak).sort((a,b) => weak[b]-weak[a]).slice(0,8);
 h += '<div class="card"><h2>'+T('Weak chapters','బలహీన అధ్యాయాలు')+'</h2>'+(wl.length ? '<div class="list">'+wl.map(id => '<button data-go="ch:'+id+'"><b>'+esc(chName(id))+'</b> <span class="muted">· '+weak[id]+' '+T('to revise','పునశ్చరణ')+'</span></button>').join('')+'</div>' : '<p class="muted">'+T('No mistakes yet.','ఇంకా తప్పులు లేవు.')+'</p>')+'</div>';
 const rev = CHAPTERS.filter(c => { const r = S.read[c.id]; if(!r) return false; const age = Math.round((new Date(todayStr()) - new Date(r))/86400000); return [1,3,7,21].includes(age); });
 h += '<div class="card"><h2>'+T('Revise today (spaced revision)','నేడు పునశ్చరణ')+'</h2>'+(rev.length ? '<div class="list">'+rev.map(c => '<button data-go="ch:'+c.id+'">'+esc(T(c.en,c.te))+'</button>').join('')+'</div>' : '<p class="muted">'+T('Nothing due today.','నేడు ఏమీ లేదు.')+'</p>')+'</div>';
 h += '<div class="card"><h2>'+T('Recent daily tests','ఇటీవలి పరీక్షలు')+'</h2>'+(days.length ? '<ul>'+days.slice(0,14).map(d => '<li>'+d+': '+S.days[d].score+' / '+S.days[d].total+(S.days[d].ch ? ' · '+esc(S.days[d].ch) : '')+'</li>').join('')+'</ul>' : '<p class="muted">'+T('No tests yet.','ఇంకా పరీక్షలు లేవు.')+'</p>')+'</div>';
 h += '<div class="card"><button class="btn alt" data-reset="1">'+T('Reset all progress','మొత్తం ప్రగతి తొలగించు')+'</button></div>';
 view(h);
}
function renderSearch(){
 const q = (S.q || '').trim().toLowerCase();
 crumb(T('Search','వెతుకు')+': '+q);
 if(q.length < 2) return view('<div class="card"><p class="muted">'+T('Type at least 2 letters.','కనీసం 2 అక్షరాలు టైప్ చేయండి.')+'</p></div>');
 const hits = [];
 CHAPTERS.forEach(c => { const d = CONTENT[c.id]; const x = EXTRA[c.id] || {}; const txt = [c.en, c.te, d.intro, d.points.join(' '), d.persons, d.places, d.hook, x.brief||'', (x.revise||[]).join(' '), (x.analysis||[]).join(' '), (x.places||[]).map(p => p[0]).join(' '), JSON.stringify(SUMD[c.id]||''), JSON.stringify(NOTED[c.id]||''), JSON.stringify((typeof PFD !== 'undefined' && PFD[c.id])||''), JSON.stringify((typeof ORDD !== 'undefined' && ORDD[c.id])||''), JSON.stringify((typeof CHR !== 'undefined' && CHR[c.id])||''), JSON.stringify(TLD[c.id]||''), JSON.stringify(ARTD[c.id]||''), JSON.stringify(INSD[c.id]||''), (LIFE[c.id]||[]).join(' ')].join(' ').toLowerCase(); if(txt.includes(q)) hits.push('<button data-go="ch:'+c.id+'"><b>'+esc(T(c.en,c.te))+'</b><br><span class="muted">'+esc(snippet(d, q))+'</span></button>'); });
 DYN_AP.concat(DYN_IN).forEach(d => { const k = d.kings.find(k => k.join(' ').toLowerCase().includes(q)); if(k || d.name.toLowerCase().includes(q)) hits.push('<button data-go="kings"><b>👑 '+esc(T(d.name,d.te))+'</b><br><span class="muted">'+esc(k ? k[0]+' — '+k[1]+' '+k[2] : d.years)+'</span></button>'); });
 view('<div class="card"><h1>'+hits.length+' '+T('results','ఫలితాలు')+'</h1><div class="list">'+hits.join('')+'</div></div>');
}
function snippet(d, q){ const p = d.points.find(x => x.toLowerCase().includes(q)); return p || d.intro.slice(0,110)+'…'; }

/* ============ INSTALL & OFFLINE ============ */
let installEvt = null;
const standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
function installCardHTML(){
 if(standalone) return '';
 const iphone = /iPhone|iPad/.test(navigator.userAgent);
 return '<div class="card" id="installCard"><h2>📲 '+T('Install app','యాప్ ఇన్‌స్టాల్ చేయండి')+'</h2><p class="muted">'+T('Put Itihasam on your home screen. After the first visit it works without internet.','హోమ్ స్క్రీన్‌పై పెట్టండి. మొదటిసారి తెరిచిన తర్వాత ఇంటర్నెట్ లేకుండా పనిచేస్తుంది.')+'</p>'+
  (installEvt ? '<button class="btn" data-install="1">'+T('Install','ఇన్‌స్టాల్')+'</button>' :
   '<p>'+(iphone ? T('iPhone: tap Share, then “Add to Home Screen”.','ఐఫోన్: Share నొక్కి “Add to Home Screen” ఎంచుకోండి.') : T('Chrome: tap the ⋮ menu, then “Add to Home screen” or “Install app”.','క్రోమ్: ⋮ మెనూ నొక్కి “Add to Home screen” ఎంచుకోండి.'))+'</p>')+'</div>';
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if(R === 'home') renderHome(); });
window.addEventListener('appinstalled', () => { const c = document.getElementById('installCard'); if(c) c.remove(); });
if('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
document.addEventListener('click', e => { if(e.target.closest('[data-install]') && installEvt){ installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; renderHome(); }); } });

/* ============ EVENTS ============ */
document.addEventListener('click', e => {
 const t = e.target;
 const g = t.closest('[data-go]'); if(g && !g.disabled){ if(g.dataset.go.startsWith('order:')) G = null; go(g.dataset.go); return; }
 const a = t.closest('[data-ans]'); if(a){ answer(Number(a.dataset.ans)); return; }
 if(t.closest('[data-next]')){ nextQ(); return; }
 if(t.closest('[data-dailynext]')){ S.dch = nextChId(S.today.ch); S.today = null; save(); renderDaily(); window.scrollTo(0,0); return; }
 if(t.closest('[data-dailymore]')){ S.today = null; save(); renderDaily(); window.scrollTo(0,0); return; }
 const cq = t.closest('[data-cquiz]'); if(cq){ startChapterQuiz(cq.dataset.cquiz); return; }
 if(t.closest('[data-startmock]')){ startMock(); return; }
 const pp = t.closest('[data-pprint]'); if(pp){ printPaper(pp.dataset.pprint === 'blank'); return; }
 if(t.closest('[data-pfile]')){ savePaperFile(); return; }
 if(t.closest('[data-ptake]')){ startPaper(); return; }
 const tg = t.closest('[data-target]'); if(tg){ S.target = Number(tg.dataset.target); save(); renderMains(); return; }
 const mq = t.closest('[data-mainsq]'); if(mq){ S.mainsQ = mq.dataset.mainsq; go('mains'); return; }
 if(t.closest('[data-mainsreset]')){ S.mainsQ = null; save(); renderMains(); return; }
 if(t.closest('[data-mainsrand]')){ S.mainsQ = MAINS_Q[Math.floor(Math.random()*MAINS_Q.length)].key; save(); renderMains(); window.scrollTo(0,0); return; }
 const jp = t.closest('[data-jump]'); if(jp){ const el = document.getElementById(jp.dataset.jump); if(el) el.scrollIntoView({behavior:'smooth', block:'start'}); return; }
 const zm = t.closest('[data-zoom]'); if(zm){ openZoom(zm.dataset.zoom, zm.dataset.cap); return; }
 if(t.closest('#zoom')){ $('#zoom').remove(); return; }
 const kt = t.closest('[data-ktab]'); if(kt){ S.ktab = kt.dataset.ktab; save(); renderKings(); return; }
 const pk = t.closest('[data-pick]'); if(pk){ pick(Number(pk.dataset.pick)); return; }
 if(t.closest('[data-replay]')){ G = null; renderOrder(); return; }
 if(t.closest('[data-reset]')){ if(confirm(T('Delete all progress on this phone?','ఈ ఫోన్‌లో మొత్తం ప్రగతి తొలగించాలా?'))){ S = {seen:[],wrong:{},days:{},read:{},orders:{},lang:LANG}; save(); go('home'); } return; }
});
document.addEventListener('input', e => {
 if(e.target.id === 'ans'){ S.drafts = S.drafts || {}; S.drafts[currentMQ().key] = e.target.value; save(); countWords(); }
 if(e.target.id === 'q'){ S.q = e.target.value; save(); if(S.q.trim().length >= 2){ R = 'search'; S.route = R; renderSearch(); } }
});
document.addEventListener('change', e => {
 if(e.target.id === 'mpick' && e.target.value){ S.mainsQ = e.target.value; save(); renderMains(); }
 if(e.target.id === 'pdate' && e.target.value){ S.pdate = e.target.value; save(); renderPaper(); }
 if(e.target.id === 'dpick' && e.target.value){ S.dch = e.target.value; S.today = null; save(); renderDaily(); }
});
function openZoom(src, cap){ const d = document.createElement('div'); d.id = 'zoom'; d.innerHTML = '<img src="'+src+'" alt=""><p>'+cap+'</p><span>✕</span>'; document.body.appendChild(d); }
document.addEventListener('keydown', e => { if(e.target.id === 'q' && e.key === 'Enter'){ e.target.blur(); go('search'); } });
$('#burger').onclick = () => document.body.classList.toggle('menu-open');
$('#scrim').onclick = () => document.body.classList.remove('menu-open');
$('#langBtn').onclick = () => { LANG = LANG === 'en' ? 'te' : 'en'; S.lang = LANG; save(); render(); };
if(R === 'cquiz' || R.startsWith('order:')) R = 'home';
if(R === 'mock') Z = null;
if(R === 'ptest') R = 'paper';
render();
if(cnGet('ith_cn_sess') && navigator.onLine && Date.now() - new Date(cnGet('ith_cn_at') || 0).getTime() > 6*3600e3) cnSync();

function chrF(btn,t){ const box = btn.closest('.card'); box.querySelectorAll('.chrr').forEach(r => { r.style.display = (t==='*' || r.dataset.t===t) ? '' : 'none'; }); box.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c===btn)); }
