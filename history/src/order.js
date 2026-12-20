/* "Complete order" section: every power, settlement, governor and war of a subject in sequence, so a question on one part
   (for example French settlements) is covered together with all the others.
   ORDD[chapter] = [[title, [column heads], [rows]], ...]  and  ORDT[chapter] = [remember-lines] */
const ORDD = {};
const ORDT = {};

ORDD.europeans = [
 ['1. Order of arrival of the European powers',
  ['Order','Power','First contact / company','First Indian base','Remember'],
  [['1','Portuguese','Vasco da Gama at Calicut, 1498; Estado da India','Cochin (fort 1503), Goa (1510)','First to come, last to leave (Goa freed 1961)'],
   ['2','English','East India Company chartered 31 Dec 1600 (Elizabeth I); Hawkins at Jahangir’s court 1608','Surat factory 1613 (east coast: Masulipatnam 1611)','Won the contest'],
   ['3','Dutch','United East India Company (VOC) 1602','Masulipatnam 1605, Pulicat 1609','Spice-island trade; lost India to the English'],
   ['4','Danes','Danish East India Company 1616','Tranquebar 1620','Smallest; sold out 1845'],
   ['5','French','Compagnie des Indes Orientales 1664 (Colbert, Louis XIV)','Surat 1668 (François Caron)','Last to come; Pondicherry 1674'],
   ['Minor','Ostend Company (Austrian Netherlands)','1722–1731','Bankibazar in Bengal','Closed under European pressure']]],

 ['2. Order of company formation (by year)',
  ['Year','Event'],
  [['1498','Vasco da Gama reaches Calicut'],['1600','English East India Company'],['1602','Dutch VOC'],['1616','Danish East India Company'],['1664','French East India Company'],['1722','Ostend Company (minor)']]],

 ['3. Portuguese in order',
  ['Year','Event / place','Person'],
  [['1487','Cape of Good Hope rounded','Bartolomeu Dias'],
   ['1498','Reaches Calicut (Kappad); Zamorin receives him','Vasco da Gama'],
   ['1500','Second voyage; Cochin trade begins','Pedro Álvares Cabral'],
   ['1503','Fort at Cochin (first Portuguese fort in India)','Albuquerque / Cochin raja'],
   ['1505–1509','First Viceroy; “Blue Water” (sea power) policy; Cannanore fort 1505','Francisco de Almeida'],
   ['1509','Battle of Diu (1509): Portuguese defeat the Egyptian–Gujarat fleet','Almeida'],
   ['1510','Goa captured from Bijapur','Afonso de Albuquerque (Governor 1509–15)'],
   ['1511 / 1515','Malacca / Hormuz taken','Albuquerque'],
   ['1530','Capital moved from Cochin to Goa','Nuno da Cunha (Governor 1529–38)'],
   ['1531–1535','Daman 1531; Bassein and Salsette 1534 (Treaty of Bassein with Bahadur Shah of Gujarat); Diu 1535','Nuno da Cunha'],
   ['1556','First printing press in India at Goa (Jesuits)','—'],
   ['1560','Inquisition at Goa','—'],
   ['1579–80','Hooghly settlement in Bengal (Akbar’s permission); expelled by Shah Jahan, 1632','—'],
   ['1661–1668','Bombay passes as the dowry of Catherine of Braganza to Charles II, then to the Company','—'],
   ['1739','Marathas (Chimaji Appa) take Bassein and Salsette','—'],
   ['1961','Goa, Daman and Diu liberated (Operation Vijay)','India']]],

 ['4. Portuguese settlements: remember by coast',
  ['Region','Settlements'],
  [['Malabar','Cochin, Cannanore, Calicut (briefly), Quilon'],['Konkan / west','Goa, Daman, Diu, Bassein, Salsette, Bombay (till 1661), Chaul'],['Coromandel','San Thome (Mylapore), Nagapattinam (till 1658)'],['Bengal','Hooghly, Chittagong']]],

 ['5. Dutch in order',
  ['Year','Event / place'],
  [['1602','VOC formed (Dutch Cornelis de Houtman had reached Indonesia in 1595)'],
   ['1605','First Dutch factory in India: Masulipatnam (Andhra)'],
   ['1609','Pulicat (Fort Geldria, 1613): Dutch headquarters on the Coromandel coast'],
   ['1616','Surat factory'],
   ['1641','Bimlipatam (Andhra) factory'],
   ['1653','Chinsura (Fort Gustavus), Bengal; also Cossimbazar, Patna, Balasore'],
   ['1658','Nagapattinam taken from the Portuguese'],
   ['1663','Cochin taken from the Portuguese'],
   ['1741','Battle of Colachel: Marthanda Varma of Travancore defeats the Dutch (De Lannoy)'],
   ['1759','Battle of Bedara: English (Col. Forde) defeat the Dutch in Bengal'],
   ['1824–1825','Anglo-Dutch Treaty; Dutch leave India (Chinsura transferred)']]],

 ['6. English in order (factories and forts)',
  ['Year','Event / place','Person / grant'],
  [['1600','Company chartered','Elizabeth I'],
   ['1608','Captain Hawkins at Jahangir’s court; no success','William Hawkins'],
   ['1611','Masulipatnam: first English factory on the east coast','Captain Hippon'],
   ['1612','Battle of Swally: English defeat the Portuguese; Jahangir allows a factory','Captain Best'],
   ['1613','Factory at Surat (first on the west coast)','—'],
   ['1615–1618','Embassy to Jahangir; trading rights','Sir Thomas Roe'],
   ['1626','Armagon (Durgarazapatnam): first English fort on the Coromandel coast','—'],
   ['1632','Golden Farman of Golconda','Abdullah Qutb Shah'],
   ['1639','Madras: Fort St George','Francis Day (grant from the Vijayanagara chief at Chandragiri)'],
   ['1651','Hooghly factory in Bengal; farman','Gabriel Boughton; Shah Shuja'],
   ['1661–1668','Bombay (Charles II’s dowry 1661; handed to the Company 1668)','—'],
   ['1690','Calcutta founded (Sutanuti, Kalikata, Govindpur bought 1698)','Job Charnock'],
   ['1700','Fort William; Calcutta becomes a presidency','—'],
   ['1717','Farrukhsiyar’s farman: duty-free trade in Bengal for Rs 3,000 a year','William Hamilton (surgeon)'],
   ['1757–1764','Plassey (1757), Buxar (1764); Diwani 1765','Robert Clive']]],

 ['7. Danes in order',
  ['Year','Event / place'],
  [['1616','Danish East India Company formed'],['1620','Tranquebar (Tamil Nadu) from the Nayak of Thanjavur; Fort Dansborg (1621)'],['1755','Serampore (Fredericksnagore) in Bengal'],['1800','Baptist Mission at Serampore (William Carey)'],['1845','Danes sell Tranquebar and Serampore to the English']]],

 ['8. French settlements in order',
  ['Year','Settlement','Founder / grant','Region'],
  [['1664','Company formed (Colbert)','Louis XIV','—'],
   ['1668','Surat: first French factory','François Caron','Gujarat'],
   ['1669','Masulipatnam factory','Golconda permission','Andhra'],
   ['1674','Pondicherry','François Martin (from the Bijapur governor Sher Khan Lodi)','Tamil Nadu (capital of French India)'],
   ['1690','Chandernagore','Mughal permission (Shaista Khan) earlier, 1673','Bengal'],
   ['1723','Yanam','French factory','Andhra (Godavari delta)'],
   ['1725','Mahe (Malabar)','Captured by La Bourdonnais, named after him','Kerala'],
   ['1739','Karaikal','Dumas','Tamil Nadu'],
   ['1954','Pondicherry, Karaikal, Mahe, Yanam transferred to India (de jure 1962)','Treaty of Cession','Chandernagore merged 1950–54']]],

 ['9. French governors and commanders in order',
  ['Years','Person','Remember'],
  [['1674–1693','François Martin','Founder of Pondicherry'],['1735–1741','Joseph Dumas','Gained honours from the Mughal emperor; Karaikal and Mahe'],['1742–1754','Joseph François Dupleix','Governor-General; used sepoys and Indian politics'],['1746','La Bourdonnais','Captured Madras'],['1749–1754','Charles de Bussy','Commander at Hyderabad; Northern Circars 1753'],['1754–1755','Godeheu','Signed Treaty of Pondicherry (1755)'],['1758–1761','Count de Lally','Defeated at Wandiwash; executed 1766']]],

 ['10. Carnatic Wars in order',
  ['War','Years','Cause','Main events','Result / treaty'],
  [['First','1746–1748','War of Austrian Succession in Europe','French take Madras (1746, La Bourdonnais); Battle of Adyar/St Thome 1746','Treaty of Aix-la-Chapelle 1748: Madras returned to the English'],
   ['Second','1749–1754','Succession in Hyderabad (Nasir Jung vs Muzaffar Jung) and the Carnatic (Anwaruddin/Muhammad Ali vs Chanda Sahib)','Ambur 1749; siege of Arcot 1751 (Clive); Dupleix recalled 1754','Treaty of Pondicherry 1755: both sides leave the Indian courts; Muhammad Ali recognised'],
   ['Third','1756–1763','Seven Years’ War in Europe','Lally takes Fort St David 1758; siege of Madras fails 1758–59; Condore (Chandurthi) 1758 and Masulipatnam 1759 (Forde); Wandiwash 22 Jan 1760 (Eyre Coote); Pondicherry falls 1761','Treaty of Paris 1763: factories returned to the French but not to be fortified']]],

 ['11. Andhra coast: who was where',
  ['Place','Powers and years'],
  [['Masulipatnam','Dutch 1605, English 1611, French 1669; English capture from the French 1759'],['Pulicat','Dutch (Fort Geldria): headquarters on the Coromandel coast'],['Armagon (Durgarazapatnam)','English fort, 1626'],['Bimlipatam','Dutch, 1641'],['Yanam','French, 1723'],['Northern Circars','Bussy (French) 1753; Clive’s farman from Shah Alam II 1765; Treaty with the Nizam 1766'],['Bobbili','War of 1757 (Bussy and Vizianagaram against Bobbili)']]],

 ['12. Trade grants to the English in order',
  ['Year','Grant','Granted by'],
  [['1612','Permission to trade and settle at Surat','Jahangir'],['1632','Golden Farman: free trade at the ports of Golconda for 500 pagodas a year','Abdullah Qutb Shah'],['1651','Duty-free trade in Bengal','Shah Shuja'],['1717','Farman: duty-free trade in Bengal (Rs 3,000 a year); Bombay mint rights','Farrukhsiyar'],['1765','Diwani of Bengal, Bihar, Orissa (Treaty of Allahabad)','Shah Alam II']]],

 ['13. Firsts and ends (frequently asked)',
  ['Item','Answer'],
  [['First European power to arrive','Portuguese (1498)'],['Last European power to leave','Portuguese (1961); French left Pondicherry in 1954'],['First Dutch factory in India','Masulipatnam (1605)'],['First English factory in India','Surat (1613); on the east coast, Masulipatnam (1611)'],['First English fort in the south','Armagon (1626); then Fort St George (1639)'],['First French factory','Surat (1668)'],['First French settlement of importance','Pondicherry (1674)'],['First printing press in India','Goa, Portuguese (1556)'],['First defeat of a European power by an Indian state','Colachel 1741 (Travancore over the Dutch)'],['Crops brought by the Portuguese','Tobacco, potato, maize, chilli, pineapple, papaya, cashew']]]
];

ORDT.europeans = [
 'Arrival: Portuguese, English (company 1600), Dutch (1602), Danes (1616), French (1664). In common books: “P-D-E-D-F”, but by company date the English come before the Dutch.',
 'Portuguese ladder: Cochin 1503 → Goa 1510 → Daman 1531 → Bassein 1534 → Diu 1535.',
 'English ladder: Masulipatnam 1611 → Surat 1613 → Armagon 1626 → Madras 1639 → Hooghly 1651 → Bombay 1668 → Calcutta 1690.',
 'French ladder: Surat 1668 → Masulipatnam 1669 → Pondicherry 1674 → Chandernagore 1690 → Yanam 1723 → Mahe 1725 → Karaikal 1739.',
 'Dutch ladder: Masulipatnam 1605 → Pulicat → Surat 1616 → Chinsura 1653 → Nagapattinam 1658 → Cochin 1663.',
 'Danish ladder: Tranquebar 1620 → Serampore 1755 → sold 1845.',
 'Governors: Albuquerque (Portuguese), Dupleix (French), Clive (English); Carnatic wars end with Wandiwash 1760 and the Treaty of Paris 1763.'
];

/* Practice questions for the complete order, also in the daily test bank */
CH('europeans','Arrange the French settlements in the order they were founded:',['Surat','Pondicherry','Chandernagore','Yanam','Mahe','Karaikal'],'Surat 1668, Pondicherry 1674, Chandernagore 1690, Yanam 1723, Mahe 1725, Karaikal 1739.');
CH('europeans','Arrange the English settlements in order of founding:',['Masulipatnam','Madras','Bombay','Calcutta'],'Masulipatnam 1611, Madras 1639, Bombay 1668, Calcutta 1690.');
CH('europeans','Arrange the Portuguese acquisitions in order:',['Cochin fort','Goa','Daman','Diu'],'Cochin 1503, Goa 1510, Daman 1531, Diu 1535.');
CH('europeans','Arrange in order:',['Battle of Swally','Battle of Colachel','Battle of Bedara','Battle of Wandiwash'],'Swally 1612, Colachel 1741, Bedara 1759, Wandiwash 1760.');
CH('europeans','Arrange the Carnatic war events in order:',['Madras taken by La Bourdonnais','Siege of Arcot','Fall of Fort St David','Battle of Wandiwash'],'1746, 1751, 1758, 1760.');
MT('europeans','Power','Settlement or first base',[['Portuguese','Cochin and Goa'],['Dutch','Masulipatnam, Pulicat, Chinsura'],['Danes','Tranquebar and Serampore'],['French','Surat, Pondicherry, Chandernagore'],['English','Surat, Madras, Calcutta']],'Each power has a headquarters and a Bengal base.');
MT('europeans','Settlement','Power',[['Tranquebar','Danes'],['Chinsura','Dutch'],['Chandernagore','French'],['Hooghly','Portuguese (later English)'],['Serampore','Danes']],'The Bengal river settlements were Portuguese, Dutch, French, Danish and English.');
MT('europeans','Person','Power',[['Albuquerque','Portuguese'],['François Martin','French'],['Job Charnock','English'],['Ove Gjedde','Danes'],['Cornelis de Houtman','Dutch']],'Houtman reached Indonesia in 1595; Gjedde founded Tranquebar.');
MT('europeans','Treaty','Ended or changed',[['Aix-la-Chapelle 1748','First Carnatic War'],['Pondicherry 1755','Second Carnatic War'],['Paris 1763','Third Carnatic War'],['Allahabad 1765','Diwani to the Company']],'Each treaty followed a war in Europe or in Bengal.');
MS('europeans','Danes and Dutch in India',[['The Danes founded Tranquebar in 1620.',1],['The Danes sold Serampore to the English in 1845.',1],['The Dutch headquarters on the Coromandel coast was Pulicat.',1],['The Dutch were defeated at Colachel by the Marathas.',0]],'Colachel (1741) was won by Marthanda Varma of Travancore.');
MS('europeans','Portuguese in India',[['Albuquerque took Goa from Bijapur in 1510.',1],['The first printing press in India was at Goa.',1],['Almeida followed the “Blue Water” policy.',1],['The Portuguese capital moved to Goa under Nuno da Cunha.',1],['Bombay was given to the English as the dowry of Mumtaz.',0]],'Bombay came from Catherine of Braganza’s dowry (1661).');
MS('europeans','French in India',[['Pondicherry was founded in 1674 by François Martin.',1],['Mahe is on the Malabar coast.',1],['Yanam is in the Godavari delta, Andhra.',1],['Dupleix signed the Treaty of Pondicherry in 1755.',0]],'Godeheu signed it; Dupleix had been recalled in 1754.');
Q('europeans','Who founded Pondicherry (1674)?',['François Martin','Dupleix','Caron','Bussy'],'François Martin, with the grant from Sher Khan Lodi.');
Q('europeans','The first Dutch factory in India was at?',['Masulipatnam','Pulicat','Surat','Chinsura'],'Masulipatnam, 1605.');
Q('europeans','Armagon (Durgarazapatnam) was the first fort of which power on the Coromandel coast?',['English','French','Dutch','Danes'],'The English built it in 1626, before Fort St George (1639).');
Q('europeans','The Treaty of Pondicherry (1755) ended which war?',['Second Carnatic War','First Carnatic War','Third Carnatic War','Battle of Plassey'],'It ended the Second Carnatic War; Godeheu replaced Dupleix.');
Q('europeans','The Danes sold their Indian settlements to the English in?',['1845','1755','1800','1757'],'1845.');
Q('europeans','Which Danish base in Bengal was a centre of the Baptist Mission?',['Serampore','Tranquebar','Chinsura','Hooghly'],'Serampore (William Carey, 1800).');
Q('europeans','Which Portuguese governor moved the capital from Cochin to Goa?',['Nuno da Cunha','Almeida','Albuquerque','Vasco da Gama'],'Nuno da Cunha, 1530.');
Q('europeans','The Treaty of Paris (1763) ended which war and returned French factories?',['Third Carnatic War','First Carnatic War','Second Carnatic War','Anglo-Mysore War'],'Third Carnatic War (Seven Years’ War); the French factories came back without fortifications.');
Q('europeans','Chandernagore, a French settlement, is in?',['Bengal','Kerala','Andhra','Gujarat'],'Chandernagore, near Calcutta (1690).');
Q('europeans','Which Indian ruler defeated the Dutch at Colachel (1741)?',['Marthanda Varma','Haider Ali','Tipu Sultan','Chimaji Appa'],'Marthanda Varma of Travancore.');
