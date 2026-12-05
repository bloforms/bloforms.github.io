/* Hand-written APPSC Group 1 pattern questions, written after studying each chapter.
   MS: statements with codes · TW: Statement I / II · MT: match the following · CH: chronology (items in correct order)
   INC: incorrect statement (index of wrong one) · WR: wrongly matched pair · BL: which of the above · MC: direct question (correct first) */
const PY = [];
function MS(ch, about, s, e){ PY.push({ch, t:'ms', about, s, e}); }
function TW(ch, a, ta, b, tb, e){ PY.push({ch, t:'two', s:[[a,ta],[b,tb]], e}); }
function MT(ch, h1, h2, rows, e){ PY.push({ch, t:'mt', h1, h2, rows, e}); }
function CH(ch, lead, items, e){ PY.push({ch, t:'ch', lead, items, e}); }
function INC(ch, about, s, w, e){ PY.push({ch, t:'inc', about, s, w, e}); }
function WR(ch, p, w, e){ PY.push({ch, t:'wr', p, w, e}); }
function BL(ch, lead, items, ask, e){ PY.push({ch, t:'bl', lead, items, ask, e}); }
function MC(ch, q, o, e){ PY.push({ch, t:'mc', q, o, e}); }

/* ---------- Ancient Prehistory ---------- */
MS('prehistory','the Palaeolithic age in India',[['Hand axes and cleavers of the Acheulian tradition are typical of the Lower Palaeolithic.',1],['Attirampakkam near Chennai has yielded some of the oldest Acheulian tools in India.',1],['People of this age grew wheat and barley.',0]],'Farming began only in the Neolithic; Palaeolithic people were hunter-gatherers.');
MS('prehistory','the Mesolithic age',[['Microliths were often fixed on wooden or bone handles to make arrows and sickles.',1],['Bagor in Rajasthan and Adamgarh in Madhya Pradesh give early evidence of animal domestication.',1],['The Mesolithic people lived in large planned cities.',0],['Bhimbetka rock paintings depict hunting and dancing scenes.',1]],'Cities came only with the Harappans.');
TW('prehistory','Mehrgarh in Baluchistan gives some of the earliest evidence of farming in the subcontinent.',1,'Burzahom is known for pit dwellings and burial of dogs with their masters.',1,'Both are Neolithic sites.');
MT('prehistory','Site','Feature',[['Burzahom','Pit dwellings'],['Chirand','Neolithic bone tools in Bihar'],['Utnur','Ash mounds'],['Mehrgarh','Early wheat and barley']],'Utnur (Telangana) ash mounds come from burnt cattle pens.');
CH('prehistory','Arrange the following stages in chronological order:',['Use of hand axes and cleavers','Use of microliths','Polished stone tools and farming','Use of copper along with stone'],'Palaeolithic → Mesolithic → Neolithic → Chalcolithic.');
MC('prehistory','The “Neolithic Revolution” refers mainly to',['The shift from food gathering to food production','The use of iron for weapons','The rise of cities','The invention of writing'],'Farming and domestication produced surplus and settled life.');

/* ---------- Chalcolithic and Megalithic ---------- */
MS('chalco','Chalcolithic cultures of India',[['The Ahar culture of Rajasthan smelted copper locally.',1],['Jorwe culture settlements include Inamgaon and Daimabad.',1],['Chalcolithic people used Northern Black Polished Ware.',0]],'NBPW belongs to the age of the Mahajanapadas.');
TW('chalco','Inamgaon shows children buried in urns beneath house floors.',1,'Chalcolithic cultures were mainly urban like the Harappans.',0,'They were rural village cultures.');
MT('chalco','Culture','Region',[['Ahar–Banas','Rajasthan'],['Kayatha','Madhya Pradesh'],['Jorwe','Maharashtra'],['Copper Hoard','Ganga–Yamuna doab']],'Copper Hoard tools are found in the doab with Ochre Coloured Pottery.');
MS('chalco','Megalithic burials of south India',[['They are associated with the use of iron.',1],['Grave goods such as pots, tools and ornaments were placed with the dead.',1],['Megaliths have been found in Andhra Pradesh at sites like Yeleswaram.',1],['They show that the people cremated all their dead without graves.',0]],'Megaliths are burial monuments; grave goods suggest belief in an afterlife.');
INC('chalco','Chalcolithic India',['Black-and-red painted pottery is common in Chalcolithic sites.','Daimabad has yielded bronze figures of a chariot, elephant and rhinoceros.','The Chalcolithic people used iron ploughs widely.','Many Chalcolithic settlements declined because of drier climate around 1200 BC.'],2,'Iron came later; Chalcolithic means copper with stone.');
MC('chalco','The term “Chalcolithic” means',['The copper–stone age','The new stone age','The iron age','The bronze-only age'],'Chalcos (copper) + lithos (stone).');

/* ---------- Indus Valley ---------- */
MS('indus','the Harappan civilisation',[['Bricks were made in a standard ratio of 1:2:4.',1],['Lothal had a dockyard.',1],['The Harappan script has been fully deciphered.',0],['Kalibangan has evidence of a ploughed field.',1]],'The script is still undeciphered.');
MT('indus','Site','Find',[['Mohenjo-daro','Great Bath'],['Lothal','Dockyard'],['Kalibangan','Fire altars'],['Dholavira','Water reservoirs']],'Dholavira (Gujarat) is famous for water management and a signboard.');
TW('indus','The Harappans traded with Mesopotamia, which called the region Meluhha.',1,'Harappans used iron tools for farming.',0,'They used copper and bronze; iron was unknown.');
MS('indus','Harappan religion and society',[['The “Pashupati” seal shows a figure surrounded by animals.',1],['Many terracotta female figurines suggest worship of a mother goddess.',1],['Large temples have been found in Harappan cities.',0]],'No clear temple has been found.');
CH('indus','Arrange the excavations in the order they began:',['Harappa (Dayaram Sahni)','Mohenjo-daro (R. D. Banerji)','Lothal (S. R. Rao)','Dholavira (R. S. Bisht)'],'1921, 1922, 1955, 1990.');
INC('indus','the decline of the Harappan civilisation',['Shifting of rivers and drying of the Ghaggar–Hakra is one explanation.','Decline of trade with Mesopotamia weakened the cities.','Mortimer Wheeler suggested an Aryan invasion as a cause.','All Harappan cities were destroyed in a single year by an earthquake.'],3,'Decline was gradual (de-urbanisation), not a single event.');

/* ---------- Vedic Age ---------- */
MS('vedic','the early Vedic (Rig Vedic) period',[['The Sabha and Samiti were popular assemblies.',1],['Cattle were the main measure of wealth.',1],['The varna system was rigid and hereditary.',0],['Women such as Apala and Ghosha composed hymns.',1]],'Varna became rigid only in the later Vedic age.');
TW('vedic','The Battle of Ten Kings was fought on the banks of the Parushni (Ravi).',1,'Sudas of the Bharata tribe lost that battle.',0,'Sudas won the battle.');
MT('vedic','Term','Meaning',[['Gavishti','Search for cows (war)'],['Bali','Voluntary offering to the chief'],['Vidatha','Tribal assembly'],['Purohita','Priest who advised the king']],'Bali later became a regular tax.');
MS('vedic','the later Vedic period',[['People moved into the Ganga–Yamuna doab and began using iron.',1],['Painted Grey Ware is associated with this period.',1],['The Samiti and Sabha grew stronger than the king.',0]],'Royal power grew; the assemblies declined.');
INC('vedic','Vedic literature',['The Rig Veda is the oldest Veda.','The Sama Veda is a collection of chants for singing.','The Atharva Veda contains charms and spells.','The Upanishads mainly describe rules for sacrifices.'],3,'Upanishads are philosophical; Brahmanas explain sacrifices.');
MC('vedic','The words “Satyameva Jayate” in the national emblem are taken from the',['Mundaka Upanishad','Rig Veda','Katha Upanishad','Bhagavad Gita'],'From the Mundaka Upanishad.');

/* ---------- Sixth century BC ---------- */
MT('sixth','Mahajanapada','Capital',[['Avanti','Ujjain'],['Kosala','Shravasti'],['Vatsa','Kaushambi'],['Anga','Champa']],'Asked in APPSC 2024 in this form.');
MS('sixth','the rise of Magadha',[['Its first capital was Rajagriha (Girivraja), surrounded by hills.',1],['Rich iron deposits nearby helped it make weapons.',1],['Bimbisara strengthened it through marriage alliances.',1],['The Nandas were the first rulers of Magadha.',0]],'Haryankas (Bimbisara) came before the Nandas.');
MS('sixth','Jainism',[['Mahavira was the 24th tirthankara.',1],['The early Jainas used Prakrit to preach.',1],['Their sacred literature was written in Ardhamagadhi.',1],['Jainism was divided into Shvetambaras and Digambaras after the first council at Rajagriha.',0]],'The split is linked with the Pataliputra council and Bhadrabahu’s migration.');
CH('sixth','Arrange the Buddhist councils in chronological order:',['Rajagriha (Ajatashatru)','Vaishali (Kalashoka)','Pataliputra (Ashoka)','Kashmir (Kanishka)'],'First to fourth council.');
TW('sixth','The Buddha gave his first sermon at Sarnath, called “Dharmachakra Pravartana”.',1,'The Buddha accepted the authority of the Vedas.',0,'He rejected Vedic authority and rituals.');
WR('sixth',['Buddha’s birth : Lumbini','Enlightenment : Bodh Gaya','First sermon : Sarnath','Death (Mahaparinirvana) : Vaishali'],3,'He died at Kushinagar.');

/* ---------- Mauryan Age ---------- */
BL('maurya','Consider the following art and architectural forms:',[['Rock-cut elephant at Dhauli in Odisha',1],['Yakshi figure from Didarganj near Patna',1],['Great Stupa at Sanchi (first built in brick)',1],['80-pillared hall at Kumrahar near Patna',1]],'Which of the above belong to the Mauryan period?','All four are usually dated to the Mauryan period; the Sanchi stupa was first built in brick under Ashoka (asked in APPSC 2024).');
MS('maurya','Mauryan administration',[['The Arthashastra describes a large network of spies.',1],['Megasthenes describes six committees running Pataliputra.',1],['Ashoka appointed Dhamma Mahamattas.',1],['Provinces were ruled by satraps of Persian origin.',0]],'Princes (kumaras) ruled provinces; satraps belong to the Shakas.');
TW('maurya','Ashoka’s Rock Edict XIII describes the Kalinga war.',1,'Ashoka’s name “Ashoka” first appears in the Maski edict; elsewhere he is called Devanampiya Piyadasi.',1,'Maski (Karnataka) and Gujarra edicts name him.');
MT('maurya','Edict site','State',[['Erragudi','Andhra Pradesh'],['Dhauli','Odisha'],['Girnar','Gujarat'],['Kalsi','Uttarakhand']],'Erragudi is in Kurnool district.');
INC('maurya','Ashoka’s edicts',['Most are in Prakrit in the Brahmi script.','North-western edicts use the Kharosthi script.','Kandahar edicts are in Greek and Aramaic.','James Prinsep failed to read Brahmi.'],3,'Prinsep deciphered Brahmi in 1837.');
MC('maurya','Who killed the last Mauryan king Brihadratha?',['Pushyamitra Shunga','Vasudeva Kanva','Kharavela','Demetrius'],'c. 185 BC.');

/* ---------- Post-Mauryan ---------- */
BL('postmaurya','Consider the following items:',[['Turban',1],['Trousers',1],['Heavy long coat',1],['Helmet',1],['Boots',1]],'Which of the above were introduced by the Shakas and Kushanas from Central Asia?','R. S. Sharma: they brought the turban, tunic, trousers and heavy long coat, and also the cap, helmet and boots used by warriors. Asked in APPSC 2024.');
MS('postmaurya','the Kushanas',[['Kanishka started an era in AD 78, later called the Shaka era.',1],['The fourth Buddhist council was held during his reign.',1],['Kushanas issued gold coins in large numbers.',1],['Kanishka’s capital was Pataliputra.',0]],'Capital was Purushapura (Peshawar); Mathura was a second centre.');
MT('postmaurya','Ruler','Source',[['Kharavela','Hathigumpha inscription'],['Rudradaman I','Junagadh inscription'],['Menander','Milindapanho'],['Gautamiputra Satakarni','Nasik inscription']],'The Nasik inscription was issued by his mother Gautami Balashri.');
TW('postmaurya','The Gandhara school used grey schist and shows Greek influence.',1,'The Mathura school used white marble.',0,'Mathura used spotted red sandstone.');
MS('postmaurya','Sangam society',[['Vellalars were rich peasants who formed the fourth caste.',1],['The Tolkappiyam is a work on Tamil grammar.',1],['Arikamedu was a port trading with Rome.',1]],'APPSC 2024 asked about the Vellalars.');
CH('postmaurya','Arrange the following in chronological order:',['Pushyamitra founds the Shunga dynasty','Menander rules in the north-west','Kanishka starts his era','Rudradaman’s Junagadh inscription'],'c. 185 BC, c. 150 BC, AD 78, AD 150.');

/* ---------- Gupta Age ---------- */
TW('gupta','During the reign of Chandragupta I, the Shakas were defeated.',0,'Samudragupta’s south Indian conquest did not lead to permanent annexation.',1,'The Shakas were defeated by Chandragupta II (APPSC 2024).');
MS('gupta','the Gupta administration',[['Kings took titles like Maharajadhiraja.',1],['Land grants to Brahmins (agraharas) increased.',1],['Kumaramatyas were high officers.',1],['The Guptas had no feudatories.',0]],'Samantas (feudatories) became common.');
MT('gupta','Scholar','Work',[['Kalidasa','Abhijnana Shakuntalam'],['Aryabhata','Aryabhatiya'],['Varahamihira','Brihat Samhita'],['Vishakhadatta','Mudrarakshasa']],'Mudrarakshasa is about Chandragupta Maurya.');
INC('gupta','the Gupta period',['Fa-Hien visited India during Chandragupta II’s reign.','The Dashavatara temple at Deogarh has an early shikhara.','Kumaragupta I is linked with the founding of Nalanda.','The Guptas issued only copper coins.'],3,'They issued the finest gold coins (dinaras).');
MS('gupta','the Vakatakas',[['Prabhavatigupta, daughter of Chandragupta II, married Rudrasena II.',1],['Some Ajanta caves were made under Vakataka patronage.',1],['The Vakatakas ruled from Pataliputra.',0]],'They ruled in the Deccan (Nandivardhana, Vatsagulma).');
CH('gupta','Arrange the Gupta rulers in order:',['Chandragupta I','Samudragupta','Chandragupta II','Skandagupta'],'Kumaragupta I came between Chandragupta II and Skandagupta.');
