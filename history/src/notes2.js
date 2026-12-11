/* Notes added from the user's handwritten history notes, pages 123–172 (only points the app did not already have).
   NT(chapter, [[heading, [points]]]) shows a "From your notes" card on the chapter page.
   Questions use the same helpers as the rest of the app: Q (simple MCQ) and MS / MT / CH / TW / INC / WR / MC (APPSC pattern). */
const NOTED = {};
function NT(id, blocks){ (NOTED[id] = NOTED[id] || []).push(...blocks); }

/* ================= ANDHRA PRADESH ================= */
NT('ap-ikshvaku', [
 ['Religion in this age', [
  'Jainism declined in Andhra; Hinduism revived as Vedic rites, Shaiva and Bhagavata worship joined together, later splitting into Shaiva and Vaishnava branches',
  'Languages of the faiths: Hinayana texts in Pali, Mahayana texts in Sanskrit, Jaina texts in Prakrit']],
 ['Buddhist scholars linked with Andhra', [
  'Buddhaghosha: born near Guntur (Kotanemalipuri, as per notes); famous for Vinaya; lived at the Simhala vihara on Sriparvata (Nagarjunakonda)',
  'Buddhaghosha’s Pali works: Visuddhimagga (commentary on the Tripitakas), Dhatukatha-prakarana commentary, Kathavatthu-prakarana commentary, Sammohavinodini',
  'Mahayana had two schools: Madhyamika (Shunyavada) of Acharya Nagarjuna and Vijnanavada, also called Yogachara',
  'Madhyamika texts noted: Prajnaparamita, Prajnalankara-shastra, Ratnavali',
  'Yogachara teachers: Maitreyanatha of Ayodhya (Lankavatara Sutra tradition) and Dignaga',
  'Dignaga: born at Kanchi; lived in a vihara at Vengi (recorded by Hiuen Tsang); called the father of Indian Buddhist logic (Tarka-shastra)',
  'Vajrayana: Siddha Nagarjuna lived on Sriparvata around 600 AD']],
 ['Art and buildings', [
  'Ikshvaku Hindu temples at Nagarjunakonda: Pushpabhadraswami, Sarvadeva and Nodagishvara temples, and a Kartikeya (Kumaraswami) temple',
  'Many stupas and viharas were built; Ikshvaku queens built about 30 viharas',
  'Queen Chamtisiri (Shantisri) rebuilt the Mahachaitya at Nagarjunakonda',
  'The Amaravati school of sculpture developed fully in this period']]
]);

NT('ap-postik', [
 ['Vishnukundins: kings in order', [
  'Indravarma: founder of the dynasty',
  'Madhavavarma I: remembered for justice through fair trials',
  'Govindavarma: Tummalagudem (Nalgonda) copper plates record two villages given to the Govindaraja vihara; his queen Mahadevi built a vihara at Indrapalanagara',
  'Madhavavarma II (most important): moved the capital from Amarapura to Denduluru',
  'Madhavavarma II performed 11 Ashvamedhas, 1 Hiranyagarbha and 1,000 Agnishtomas — the king who performed the most yagas in Andhra',
  'Pulakesin II of Badami defeated the last Vishnukundin king around 616 AD; his Maruturu inscription (Guntur district) records it',
  'Administration: the kingdom was divided into rashtras; village elders were called mahattaras']],
 ['Ranadurjaya kingdom (Pishtapuram)', [
  'Capital: Pishtapuram (Pithapuram, East Godavari)',
  'Most famous king: Prithvi Maharaja; his copper-plate grants include the Tandivada plates']],
 ['Kalinga (north coastal Andhra)', [
  'Grants of early Kalinga kings come from Simhapuram, Tekkali and Bobbili',
  'Madhya Kalinga was ruled by the Vasishtha family from Devarashtra (Tungavarapukota–Vizianagaram area)',
  'Vasishtha grants: Tungavarapukota (S. Kota) and Sripuram plates',
  'Kalinganagara: J.F. Fleet identified it with Kalingapatnam; Rallabandi Subbarao identified it with Mukhalingam (both in Srikakulam)',
  'Temples at Mukhalingam: Madhukeshvara, Bhimeshvara and Someshvara; Gokarneshvara on Mahendragiri']],
 ['Renati Cholas (Rayalaseema)', [
  'Ruled Rayalaseema from the 6th to the 9th century and claimed descent from Karikala Chola',
  'Their land was called Renadu-7000 (7,000 villages); capital Chippili (Peddachippili, Kadapa)',
  'Dhananjaya’s Kalamalla inscription (Kadapa, c. 575 AD) is the first Telugu inscription; the Erragudipadu inscription (Kadapa) is the second']],
 ['Taxes and officials in early Andhra inscriptions', [
  'Ardhika: land tax (half share, as noted)',
  'Professional taxes on lohakara (smiths), charmakara (leather workers), napita (barbers), pravaranakara (blanket makers), rajju-pratihara (rope makers) and tantuvaya (weavers)',
  'Salankayana officials: bhojaka (tax officer in villages), mulakara-bhojaka (head of the tax system), vallabha (officer over lands), mutuda (village officer)']]
]);

/* ================= EARLY MEDIEVAL INDIA ================= */
NT('earlymed', [
 ['Who ruled where (c. 750–1200)', [
  'North India: about 36 Rajput clans; some historians thought they came from foreign groups such as the Hunas',
  'East (Bihar and Bengal): Palas (about 300 years) and Senas (about 100 years)',
  'Deccan: Rashtrakutas (who overthrew the Badami Chalukyas) and the Chalukyas of Kalyani',
  'South: Cholas, who rose by defeating the Pallavas']],
 ['Chandelas (Bundelkhand)', [
  'Capitals: Mahoba (Uttar Pradesh) and Khajuraho (Madhya Pradesh)',
  'Built the Khajuraho temples in the 11th century — a UNESCO World Heritage Site',
  'Vidyadhara, son of Ganda, fought Mahmud of Ghazni',
  'The Pratihara king Rajyapala’s capital Kanauj was attacked by Mahmud in 1018']],
 ['Paramaras (Malwa)', [
  'Capital: Dhar',
  'Bhoja: title Kaviraja; said to have written many books',
  'Bhoja’s works: Ayurveda-sarvasva (medicine), Tattva-prakasha (Shaivism), Yuktikalpataru (administration), Rajamartanda (yoga), Samarangana-sutradhara (architecture), Saraswati-kanthabharana (poetics)']],
 ['Solankis (Chalukyas of Gujarat)', [
  'Bhima I was ruling when Mahmud of Ghazni attacked Somnath',
  'Jayasimha Siddharaja and Kumarapala patronised the Jain scholar Hemachandra, who was called Kalikala-sarvajna',
  'Hemachandra’s works: Parishishtaparvan, Kumarapalacharita, Abhidhanachintamani, Trishashti-shalaka-purusha-charita']],
 ['Chauhans (Ajmer–Delhi)', [
  'Prithviraj III (1179–92): court poet Chand Bardai wrote Prithviraj Raso, an early Hindi work (late 12th century)',
  'First Battle of Tarain (1191): Ghori defeated; Second Battle of Tarain (1192): Prithviraj defeated',
  'After 1192 Ghori made Qutbuddin Aibak governor — the start of Muslim rule in India; the Chauhan dynasty ended']],
 ['Palas (Bengal and Bihar, 750–1095)', [
  'The last major dynasty to support Buddhism (Vajrayana)',
  'Dharmapala built Buddhist universities: Vikramashila, Somapura and Odantapuri — Vajrayana centres',
  'Valabhi (Gujarat) was a Hinayana university',
  'Devapala: the Nalanda copper-plate inscription records five villages given to a Buddhist vihara at Nalanda',
  'Ancient universities in order: Taxila, Nagarjuna (Nagarjunakonda), Nalanda, Vikramashila']],
 ['Senas (Bengal)', [
  'Lakshmanasena: court had the “Pancharatnas” (five gems), including Jayadeva, author of the Vaishnava poem Gita Govinda',
  'Ghori’s general Bakhtiyar Khalji took Lakshmanasena’s capital without a real fight (notes give 1194; most books give c. 1204)',
  'Bakhtiyar Khalji destroyed the Buddhist universities of Bihar; Buddhism almost disappeared',
  'Lakshmanasena was the last Hindu king of Bengal']],
 ['Rashtrakutas', [
  'Krishna I built the Kailasa temple at Ellora (UNESCO), modelled on the Kailasanatha temple of Kanchi built by the Pallava Narasimhavarman II — a structural temple copied in rock',
  'Amoghavarsha (814–878): built Manyakheta as his new capital',
  'The Arab merchant Sulaiman counted him among the four great kings of the world',
  'Amoghavarsha was a poet and patron; title Kaviraja',
  'Kavirajamarga: the first Kannada book (on poetics and grammar)',
  'Prashnottara-ratnamalika (Sanskrit): on Jainism',
  'Krishna III set up a victory pillar at Rameshwaram',
  'Karka II was the last king; his feudatory Tailapa (II) overthrew him']],
 ['Chalukyas of Kalyani', [
  'Vikramaditya VI’s court poets: Bilhana (Kashmiri), author of Vikramankadevacharita, and Vijnaneshvara',
  'Vijnaneshvara wrote the Mitakshara, a commentary on the Yajnavalkya Smriti',
  'Hindu inheritance law follows the Mitakshara everywhere except Bengal and Assam (Dayabhaga)',
  'The last king was overthrown by his Yadava feudatory Bhillama, who set up an independent kingdom at Devagiri',
  'Using this chance, the Kakatiyas became independent in Andhra']],
 ['Cholas', [
  'Ruled c. 850–1175 (notes); capital Thanjavur',
  'Vijayalaya founded the dynasty; he was a feudatory of the Pallavas',
  'Aditya I defeated the Pallavas and made the kingdom independent',
  'Rajaraja I named conquered Sri Lanka “Mummudi-chola-mandalam”',
  'Rajendra I (1014–44): titles Pandita-chola, Mudikonda-chola, Uttama-chola, Gangaikonda-chola',
  'Rajendra I conquered Kadaram (Srivijaya, Indonesia) and took the title Kadaramkonda',
  'Rajendra I defeated the Sri Lankan king Mahinda V and took him prisoner',
  'Kulottunga III was the last strong Chola; after him the Pandyas (capital Madurai) and Hoysalas (capital Dwarasamudra, today Halebidu) rose',
  'Hoysala temples: Hoysaleshvara (Halebidu) and Chennakeshava (Belur)']],
 ['Chola temples', [
  'Brihadeeshvara (Rajarajeshvara) temple, Thanjavur: built by Rajaraja I in 1010; UNESCO; 13-tier vimana, among the tallest temples in India',
  'Brihadeeshvara temple at Gangaikonda-cholapuram: built by Rajendra I',
  'Airavateshvara temple at Darasuram: built by Rajaraja II',
  'Main parts of a Chola temple: a tall vimana over the shrine, tall gopurams (gateways) and mandapas']],
 ['Chola village self-government', [
  'Ur: ordinary farming villages; members were landowners',
  'Sabha: brahmadeya villages given to Brahmins; members were only Brahmins',
  'Nagaram: towns of trade and commerce; members were merchants',
  'Village assemblies worked through committees called variyams',
  'Members were chosen by kudavolai — names written on palm leaves, put in a pot and drawn by lot']],
 ['Merchant guilds (shrenis)', [
  'Nanadesi: a Bapatla inscription records that the guild built the Nanadesa Vinnagar (Vishnu) temple at Bapatla',
  'Manigramam: mentioned in an inscription found in Siam (Thailand)',
  'Other guilds: Ayyavole (Ainnurruvar) and Valanjiyar']]
]);

/* ================= DELHI SULTANATE (13th century) ================= */
NT('c13', [
 ['Islam and Indian calendars', [
  'In 622 AD Prophet Muhammad migrated from Mecca to Medina (Hijra); the Muslim calendar (AH, Anno Hijrae) starts from it',
  'The Prophet died in 632 AD, in the 10th year of the Hijra',
  'Kali era 3102 BC; Vikrama era 57 BC; Saka era 78 AD (the official national calendar of India); Gupta era 319–320 AD (accession of Chandragupta I); Harsha era 606 AD',
  'Ulema: the class of Muslim religious scholars who interpret Islamic law',
  'Indian Sultans who received a manshur (letter of recognition) from the Caliph: Iltutmish, Muhammad bin Tughlaq and Firoz Shah Tughlaq (twice)']],
 ['Arabs and Turks', [
  'Lane-Poole called the Arab conquest of Sind “a triumph without results”',
  'The Chachnama gives the story of Muhammad bin Qasim’s conquest of Sind',
  'Mahmud of Ghazni (1000–1027) raided India 17 times for wealth and religion',
  'First raid (1000): against Jayapala of the Hindu Shahi dynasty in the north-west',
  '1008: Battle of Waihind (Peshawar) against Anandapala, who led a Rajput confederacy',
  'Alberuni translated the Brihat Samhita into Arabic and wrote Tahqiq-i-Hind (Kitab-ul-Hind), the mirror of 11th-century India',
  'E.C. Sachau translated it into English as “Alberuni’s India”']],
 ['Muhammad Ghori', [
  'Ruled 1175–1206; real name Muizzuddin Muhammad',
  '1178: defeated near Mount Abu by the Solanki (Chalukya) forces of Gujarat',
  '1191 First Tarain: defeated; 1192 Second Tarain: won and made Qutbuddin Aibak governor',
  '1194 Battle of Chandawar: defeated Jaichand of the Gahadavala kingdom (Kanauj)']],
 ['History of Delhi', [
  'Delhi was Indraprastha in the Mahabharata',
  'In the 8th century the Tomara Rajput Anangapala built a city called Dhillikapuram (Dhillika)',
  'The seven cities of Delhi: Mehrauli (Qutbuddin Aibak), Siri (Alauddin Khalji), Tughlaqabad (Ghiyasuddin Tughlaq), Jahanpanah (Muhammad bin Tughlaq), Firozabad (Firoz Shah Tughlaq), Dinpanah (Humayun), Shahjahanabad (Shah Jahan)',
  'Delhi Sultanate dynasties ended with the Lodis (1451–1526, 75 years)']],
 ['Iltutmish (1211–36)', [
  'A slave of Qutbuddin Aibak, made governor of Badaun; Aibak’s son-in-law',
  'Gave more importance to Turks; the ulema supported him',
  'Made Delhi the capital',
  'Issued the silver tanka and copper jital: 1 tanka = 48 jitals',
  'Started the iqta system: land revenue assigned to officers in place of salary; cities and land were divided into iqtas',
  'Formed the Turkan-i-Chahalgani (Chalisa) — a group of 40 Turkish nobles']],
 ['Razia (1236–40)', [
  'The only Muslim woman to rule India (Delhi)',
  'Appointed the Abyssinian Jamaluddin Yaqut as master of the royal stables; this angered the Turkish nobles']],
 ['Balban (1266–86)', [
  'The greatest ruler of the Slave dynasty; belonged to the Ilbari tribe',
  'Raised the prestige of the Sultan; title Zil-i-Ilahi (Shadow of God)',
  'Introduced three Persian court customs: sijda (prostration), paibos (kissing the Sultan’s feet) and Nauroz (the Persian New Year festival)']],
 ['Khaljis', [
  'Founder: Jalaluddin Khalji (1290–96)',
  'Alauddin Khalji was governor of Kara; he killed his uncle Jalaluddin and took the throne (1296–1316) — called the “Khalji revolution”',
  'North India campaigns: Gujarat (Raja Karnadeva; Alauddin married his queen Kamala Devi), Ranthambhor (Hammir Deva), Mewar/Chittor (Ratan Singh)',
  'South India campaigns (led by Malik Kafur): Yadavas of Devagiri (Ramachandra), Kakatiyas of Warangal 1309 (Prataparudra II), Hoysalas of Dwarasamudra 1310 (Vira Ballala III), Pandyas of Madurai 1311 (Vira Pandya)',
  'The Yadava kingdom was annexed to Delhi in 1315',
  'Alauddin took the title Sikandar-i-Sani (the Second Alexander)',
  'Kept religion out of administration, appointed officials by merit, and took half the produce as land tax',
  'Market reforms: prices fixed by the state; a separate cloth market Sarai Adl (adl = justice); market officer Shahna-i-Mandi; aim — to keep a large army cheaply',
  'Mubarak Khalji (1316–20): made the convert Khusrau Khan his chief minister; called himself Khalifa (the only Sultan to do so); was killed by Khusrau Khan',
  'Ghiyasuddin Tughlaq killed Khusrau Khan and founded the Tughlaq dynasty']]
]);

/* ================= DELHI SULTANATE (14th–15th century) ================= */
NT('c14', [
 ['Muhammad bin Tughlaq', [
  'Made Ibn Battuta a qazi and sent him to China as his envoy; Ibn Battuta’s book Kitab-ul-Rehla (Arabic)',
  'Ziauddin Barani wrote Tarikh-i-Firozshahi',
  '1327: shifted the capital from Delhi to Devagiri, renamed Daulatabad; moved back after about two years',
  'Introduced token currency (copper/brass coins given the value of silver); people forged them',
  'Models he followed: Kublai Khan’s paper money in China (1260s) and Gaikhatu’s in Iran (1290s)']],
 ['Firoz Shah Tughlaq', [
  'Court historian Shams-i-Siraj Afif also wrote a Tarikh-i-Firozshahi',
  'Taxes as per the Sharia: kharaj (land tax), sharb (water tax), zakat (2.5%, from Muslims only, for the poor) and jizya',
  'First Muslim ruler to levy jizya on Brahmins',
  'War booty (khams): 1/5 to the state, 4/5 to the soldiers',
  'Founded the cities Firozabad, Jaunpur (Uttar Pradesh) and Hisar (Haryana)',
  'Weaknesses: destroyed the Jagannath temple at Puri; had a Brahmin burnt alive; weak rule; made iqtas hereditary — after him the empire broke into many independent kingdoms']],
 ['End of the Sultanate', [
  'Nasiruddin Mahmud Tughlaq was the last Tughlaq; Timur, the Mongol leader, invaded in 1398 for plunder',
  'Ibrahim Lodi was the last Sultan; Babur, a descendant of Timur, defeated him at the First Battle of Panipat (Haryana) in 1526',
  'Ibrahim Lodi was the only Delhi Sultan to die on the battlefield']]
]);

/* ================= BHAKTI AND SUFI ================= */
NT('bhakti', [
 ['Spread and features of Bhakti', [
  'Began in the south in the 11th century → Maharashtra in the 13th century → North India in the 15th century',
  'Rejected yajnas and rituals; devotion (bhakti) as the way to God',
  'Strongly opposed caste differences — all are equal before God',
  'Two streams: saguna bhakti (God with form) and nirguna bhakti (God without form)']],
 ['Adi Shankaracharya', [
  'Born at Kaladi in Kerala; died at Kedarnath (Uttarakhand) at 32',
  'Not a Bhakti saint; founded the Smarta tradition (followers: Smartas) and worshipped Harihara (Vishnu + Shiva)',
  'Set up four mathas: Jyotirmath, Badrinath (north); Govardhan, Puri (east); Sharada, Sringeri, Karnataka (south); Kalika/Sharada, Dwarka (west)',
  'His Vedanta is Advaita; he taught the theory of Maya',
  'Called “Prachhanna Buddha” (crypto-Buddhist) because Maya resembles Nagarjuna’s Shunyavada',
  'Moksha through jnana marga (the path of knowledge)']],
 ['Ramanujacharya', [
  '11th century; head of the Vishnu temple at Srirangam (Tamil Nadu)',
  'Started the Sri Vaishnava tradition and taught Vishishtadvaita']],
 ['Maharashtra (13th–17th century)', [
  'Jnaneshvar (13th century): first Bhakti saint of Maharashtra; wrote Jnaneshvari (Bhavartha-dipika), a Marathi commentary on the Gita',
  'Namdev (14th century): nirguna Bhakti saint',
  'Eknath (16th century): wrote abhangas (devotional songs) in Marathi and the Bhavartha Ramayana']],
 ['North India', [
  'Ramananda (15th century, Prayag): 12 disciples from all castes — Pipa (a prince), Kabir (a Muslim weaver), Raidas/Ravidas (a cobbler)',
  'Kabir (15th–16th century): nirguna saint, called the “Karl Marx of India”; criticised idol worship, pilgrimages, fasts and social evils such as sati and purdah; taught that Ram and Rahim are one',
  'Surdas (15th–16th century): Sursagar and Sursaravali in Hindi on Krishna’s life']],
 ['Sikh Gurus', [
  'The word Sikh comes from shishya (disciple)',
  'Guru Ram Das: Akbar gave him land for the Golden Temple',
  'Guru Arjan Dev: the Golden Temple (Harmandir Sahib) was built; the Adi Granth (Guru Granth Sahib, in Gurmukhi script, Punjabi) was compiled; he wrote Sukhmani',
  'Jahangir had Guru Arjan Dev executed for blessing the rebel prince Khusrau',
  'Every Khalsa Sikh keeps the five Ks: kesh (hair), kangha (comb), kara (bangle), kirpan (sword), kachha (undergarment)',
  'Guru Gobind Singh died at Nanded in 1708; his samadhi there is a Sikh holy place']],
 ['East and west India', [
  'Sankaradeva (15th–16th century, Assam): spread Vaishnava bhakti; wrote the Ramayana and Bhagavata in Assamese',
  'Assam was then ruled by the Ahoms (12th–19th century); Ahom king Suhungmung took up Vaishnavism and the name Swarganarayan',
  'Narsinh Mehta (15th century): spread Vaishnava bhakti in Gujarat']],
 ['Terms to remember', [
  'Inam lands: given to mathas; agraharam / brahmadeya: given to Brahmins; iqta / jagir: given to officers; khalisa: land directly under the king',
  'Fana: the devotee merging spiritually with God',
  'Sama: the spiritual music gatherings of the Sufis',
  'Dargah: the tomb (samadhi) of a Sufi saint',
  'Urs: the festival held on a Sufi saint’s death anniversary']]
]);

/* ================= SIMPLE QUESTIONS ================= */
Q('ap-ikshvaku','Dignaga, the father of Buddhist logic, lived in a vihara at?',['Vengi','Kanchi','Nalanda','Taxila'],'Born at Kanchi, he lived at Vengi, as Hiuen Tsang records.');
Q('ap-ikshvaku','Visuddhimagga was written by?',['Buddhaghosha','Dignaga','Acharya Nagarjuna','Maitreyanatha'],'Buddhaghosha wrote this Pali commentary.');
Q('ap-ikshvaku','Who rebuilt the Mahachaitya at Nagarjunakonda?',['Queen Chamtisiri','Gautami Balasri','Queen Mahadevi','Rudramadevi'],'Chamtisiri, an Ikshvaku princess, rebuilt it.');
Q('ap-ikshvaku','Siddha Nagarjuna, who lived on Sriparvata around 600 AD, belonged to which school?',['Vajrayana','Hinayana','Yogachara','Theravada'],'He was a Vajrayana (tantric) teacher.');
Q('ap-ikshvaku','In which language were Hinayana texts mostly written?',['Pali','Sanskrit','Prakrit','Telugu'],'Hinayana – Pali; Mahayana – Sanskrit; Jaina – Prakrit.');
Q('ap-postik','Which Vishnukundin king performed 11 Ashvamedhas and 1,000 Agnishtomas?',['Madhavavarma II','Indravarma','Govindavarma','Madhavavarma I'],'Madhavavarma II performed the most yagas.');
Q('ap-postik','The Tummalagudem copper plates belong to?',['Govindavarma','Madhavavarma II','Prithvi Maharaja','Dhananjaya'],'They record his gift of two villages to the Govindaraja vihara.');
Q('ap-postik','Madhavavarma II moved the Vishnukundin capital to?',['Denduluru','Vengi','Pishtapuram','Simhapuram'],'From Amarapura to Denduluru.');
Q('ap-postik','The capital of the Ranadurjaya kingdom was?',['Pishtapuram','Devarashtra','Chippili','Kalinganagara'],'Pishtapuram (Pithapuram, East Godavari).');
Q('ap-postik','The Renati Cholas ruled from?',['Chippili','Vengi','Pishtapuram','Denduluru'],'Chippili (Peddachippili, Kadapa).');
Q('ap-postik','Which is called the second Telugu inscription?',['Erragudipadu','Kalamalla','Bhattiprolu','Tummalagudem'],'Kalamalla is first, Erragudipadu second; both in Kadapa.');
Q('ap-postik','Rallabandi Subbarao identified Kalinganagara with?',['Mukhalingam','Kalingapatnam','Simhachalam','Srikakulam town'],'Fleet had suggested Kalingapatnam.');
Q('ap-postik','The Madhukeshvara temple is at?',['Mukhalingam','Pithapuram','Nagarjunakonda','Draksharamam'],'Mukhalingam, Srikakulam district.');
Q('earlymed','Samarangana-sutradhara, a work on architecture, was written by?',['Bhoja','Hemachandra','Amoghavarsha','Bilhana'],'The Paramara king Bhoja.');
Q('earlymed','The Jain scholar Hemachandra was patronised by?',['Kumarapala','Bhoja','Dharmapala','Lakshmanasena'],'Jayasimha Siddharaja and Kumarapala of Gujarat.');
Q('earlymed','Mitakshara was written by?',['Vijnaneshvara','Bilhana','Jimutavahana','Jayadeva'],'A commentary on the Yajnavalkya Smriti, in the court of Vikramaditya VI.');
Q('earlymed','Prithviraj Raso was written by?',['Chand Bardai','Jayadeva','Bilhana','Kalhana'],'Court poet of Prithviraj III.');
Q('earlymed','Who destroyed the Buddhist universities of Bihar?',['Bakhtiyar Khalji','Mahmud of Ghazni','Muhammad Ghori','Alauddin Khalji'],'Ghori’s general Bakhtiyar Khalji.');
Q('earlymed','The capital of the Paramaras was?',['Dhar','Mahoba','Manyakheta','Kanauj'],'Dhar in Malwa.');
Q('earlymed','The Airavateshvara temple at Darasuram was built by?',['Rajaraja II','Rajaraja I','Rajendra I','Kulottunga III'],'Rajaraja II.');
Q('earlymed','Members of the Chola village committees were chosen by?',['Kudavolai (lots)','Hereditary right','Royal order','Open voting by hand'],'Names on palm leaves drawn from a pot.');
Q('earlymed','The Kalyani Chalukyas were overthrown by their feudatory?',['Bhillama (Yadava)','Tailapa','Bijjala','Dantidurga'],'Bhillama set up the Yadava kingdom at Devagiri.');
Q('earlymed','Rajendra I took the title Kadaramkonda after conquering?',['Srivijaya (Kadaram)','Sri Lanka','Bengal','Maldives'],'Kadaram is in the Malay–Indonesia region.');
Q('c13','The Muslim (Hijri) calendar begins in?',['622 AD','632 AD','606 AD','712 AD'],'The Hijra from Mecca to Medina.');
Q('c13','The Saka era begins in?',['78 AD','57 BC','319 AD','606 AD'],'It is India’s official national calendar.');
Q('c13','The Battle of Waihind (1008) was fought between Mahmud and?',['Anandapala','Jayapala','Prithviraj','Jaichand'],'Anandapala of the Hindu Shahis.');
Q('c13','Alberuni’s India was translated into English by?',['E.C. Sachau','Lane-Poole','V.A. Smith','Elliot'],'E.C. Sachau.');
Q('c13','Jaichand of Kanauj was defeated at?',['Chandawar (1194)','Tarain (1192)','Waihind (1008)','Panipat (1526)'],'By Muhammad Ghori.');
Q('c13','Dhillikapuram (Delhi) was founded by?',['Anangapala','Qutbuddin Aibak','Prithviraj III','Iltutmish'],'The Tomara Rajput king, 8th century.');
Q('c13','Siri, one of the seven cities of Delhi, was built by?',['Alauddin Khalji','Iltutmish','Firoz Tughlaq','Balban'],'Alauddin Khalji.');
Q('c13','Balban’s title meaning “Shadow of God” was?',['Zil-i-Ilahi','Sikandar-i-Sani','Lakh Baksh','Khalifa'],'He believed in divine kingship.');
Q('c13','Which Sultan took the title Sikandar-i-Sani?',['Alauddin Khalji','Balban','Muhammad bin Tughlaq','Iltutmish'],'The Second Alexander.');
Q('c13','The only Delhi Sultan to call himself Khalifa was?',['Mubarak Khalji','Alauddin Khalji','Balban','Firoz Tughlaq'],'Mubarak Khalji (1316–20).');
Q('c13','Who led Alauddin’s south Indian campaigns?',['Malik Kafur','Khusrau Khan','Ulugh Khan','Zafar Khan'],'Malik Kafur.');
Q('c14','The cities Jaunpur and Hisar were founded by?',['Firoz Shah Tughlaq','Muhammad bin Tughlaq','Sikandar Lodi','Alauddin Khalji'],'Firoz also built Firozabad.');
Q('c14','Zakat was a tax collected from?',['Muslims only','Brahmins only','Non-Muslims only','Merchants only'],'2.5% for the poor.');
Q('c14','Ibn Battuta’s travel book is?',['Kitab-ul-Rehla','Tahqiq-i-Hind','Tarikh-i-Firozshahi','Chachnama'],'Written in Arabic.');
Q('c14','Which Delhi Sultan died on the battlefield?',['Ibrahim Lodi','Bahlol Lodi','Firoz Tughlaq','Nasiruddin Mahmud'],'At Panipat, 1526.');
Q('bhakti','Shankaracharya’s matha in the east is at?',['Puri','Dwarka','Sringeri','Badrinath'],'Govardhan matha, Puri.');
Q('bhakti','Why was Shankaracharya called “Prachhanna Buddha”?',['His Maya theory resembled Nagarjuna’s Shunyavada','He became a Buddhist monk','He built stupas','He was born in a Buddhist family'],'Crypto-Buddhist.');
Q('bhakti','Jnaneshvari is a commentary on?',['The Bhagavad Gita','The Ramayana','The Upanishads','The Bhagavata'],'In Marathi, by Jnaneshvar.');
Q('bhakti','Bhavartha Ramayana was written by?',['Eknath','Namdev','Tukaram','Ramdas'],'Marathi, 16th century.');
Q('bhakti','Sukhmani was composed by?',['Guru Arjan Dev','Guru Nanak','Guru Ram Das','Guru Gobind Singh'],'Guru Arjan Dev.');
Q('bhakti','Guru Gobind Singh died in 1708 at?',['Nanded','Amritsar','Anandpur','Patna'],'His samadhi is at Nanded.');
Q('bhakti','Which Ahom king took the name Swarganarayan?',['Suhungmung','Sukapha','Rudra Singha','Chakradhwaj'],'He adopted Vaishnavism.');
Q('bhakti','“Urs” refers to?',['A Sufi saint’s death anniversary festival','Sufi music','A Sufi tomb','Union with God'],'Sama – music; dargah – tomb; fana – union.');

/* ================= APPSC-PATTERN QUESTIONS ================= */
MS('ap-postik','the Vishnukundins',[['Indravarma founded the dynasty.',1],['Madhavavarma II moved the capital from Amarapura to Denduluru.',1],['The Tummalagudem plates belong to Govindavarma.',1],['Rajaraja Narendra ended their rule.',0]],'Pulakesin II ended Vishnukundin rule around 616 AD.');
MT('ap-postik','Dynasty','Capital',[['Vishnukundins (later)','Denduluru'],['Ranadurjayas','Pishtapuram'],['Vasishthas (Madhya Kalinga)','Devarashtra'],['Renati Cholas','Chippili']],'From the notes on post-Ikshvaku Andhra.');
TW('ap-postik','The Kalamalla inscription of Dhananjaya is the first Telugu inscription.',1,'The Erragudipadu inscription is in Srikakulam district.',0,'Both Kalamalla and Erragudipadu are in Kadapa district.');
WR('ap-postik',['Mukhalingam – Madhukeshvara temple','Tandivada plates – Prithvi Maharaja','Maruturu inscription – Pulakesin II','Tummalagudem plates – Dhananjaya'],3,'Tummalagudem plates belong to the Vishnukundin Govindavarma.');
MS('ap-ikshvaku','Buddhism in early Andhra',[['Dignaga lived in a vihara at Vengi.',1],['Buddhaghosha wrote the Visuddhimagga in Pali.',1],['Mahayana texts were mainly written in Prakrit.',0]],'Mahayana used Sanskrit; Jaina texts used Prakrit.');
MT('ap-ikshvaku','Scholar','Linked with',[['Acharya Nagarjuna','Madhyamika'],['Dignaga','Buddhist logic'],['Siddha Nagarjuna','Vajrayana'],['Buddhaghosha','Visuddhimagga']],'Notes on Buddhist scholars of Andhra.');
MT('earlymed','Work','Author',[['Samarangana-sutradhara','Bhoja'],['Kumarapalacharita','Hemachandra'],['Vikramankadevacharita','Bilhana'],['Mitakshara','Vijnaneshvara']],'Bhoja (Paramara), Hemachandra (Gujarat), Bilhana and Vijnaneshvara (Kalyani Chalukya court).');
MS('earlymed','Chola village administration',[['Ur was the assembly of ordinary farming villages.',1],['Only Brahmins were members of the Sabha.',1],['Nagaram was the assembly of trading towns.',1],['Members were appointed by the king.',0]],'Members were chosen by kudavolai (lots).');
MT('earlymed','Temple','Builder',[['Brihadeeshvara, Thanjavur','Rajaraja I'],['Gangaikonda-cholapuram','Rajendra I'],['Airavateshvara, Darasuram','Rajaraja II'],['Kailasa, Ellora','Krishna I']],'Three Chola temples (UNESCO group) and the Rashtrakuta Kailasa.');
MS('earlymed','the Palas',[['Dharmapala founded Vikramashila university.',1],['The Nalanda copper plate of Devapala records villages given to Nalanda.',1],['Valabhi was a Vajrayana centre.',0]],'Valabhi in Gujarat was a Hinayana centre.');
INC('earlymed','the Rashtrakutas',['Amoghavarsha built Manyakheta as his capital.','Kavirajamarga is the first known Kannada work.','Krishna III set up a victory pillar at Rameshwaram.','Karka II was overthrown by the Pallavas.'],3,'Karka II was overthrown by his feudatory Tailapa II.');
CH('c13','Arrange the following battles in chronological order:',['Waihind','First Tarain','Second Tarain','Chandawar'],'1008 → 1191 → 1192 → 1194.');
MT('c13','City of Delhi','Builder',[['Siri','Alauddin Khalji'],['Tughlaqabad','Ghiyasuddin Tughlaq'],['Jahanpanah','Muhammad bin Tughlaq'],['Dinpanah','Humayun']],'Notes: the seven cities of Delhi.');
MS('c13','Balban',[['He took the title Zil-i-Ilahi.',1],['He introduced sijda, paibos and Nauroz at court.',1],['He formed the Chahalgani of 40 nobles.',0]],'Iltutmish formed the Chahalgani; Balban broke its power.');
CH('c13','Arrange the following campaigns of Alauddin Khalji’s army in the south in chronological order:',['Warangal (Kakatiyas)','Dwarasamudra (Hoysalas)','Madurai (Pandyas)','Annexation of the Yadava kingdom'],'1309 → 1310 → 1311 → 1315.');
TW('c13','Alauddin Khalji’s market officer was called Shahna-i-Mandi.',1,'Iltutmish fixed 1 tanka = 64 jitals.',0,'1 tanka = 48 jitals.');
MS('c14','Firoz Shah Tughlaq',[['He levied jizya on Brahmins.',1],['He founded Jaunpur and Hisar.',1],['He took 4/5 of war booty for the state.',0]],'The state took 1/5 (khams); soldiers got 4/5.');
CH('c14','Arrange in chronological order:',['Shift of capital to Daulatabad','Timur’s invasion','Rise of the Lodi dynasty','First Battle of Panipat'],'1327 → 1398 → 1451 → 1526.');
MT('bhakti','Matha of Shankaracharya','Direction',[['Jyotirmath, Badrinath','North'],['Govardhan, Puri','East'],['Sringeri','South'],['Dwarka','West']],'Four mathas in four corners of India.');
MT('bhakti','Saint','Region',[['Sankaradeva','Assam'],['Narsinh Mehta','Gujarat'],['Eknath','Maharashtra'],['Ramanuja','Tamil Nadu']],'Notes on the spread of Bhakti.');
CH('bhakti','Arrange the following saints in chronological order:',['Ramanuja','Jnaneshvar','Namdev','Eknath'],'11th → 13th → 14th → 16th century.');
WR('bhakti',['Sama – Sufi music','Dargah – Sufi tomb','Urs – death anniversary of a Sufi saint','Fana – land given to mathas'],3,'Fana means merging with God; inam lands went to mathas.');
MS('bhakti','Shankaracharya',[['He was born at Kaladi in Kerala.',1],['He taught Vishishtadvaita.',0],['He founded the Smarta tradition.',1]],'He taught Advaita; Ramanuja taught Vishishtadvaita.');
