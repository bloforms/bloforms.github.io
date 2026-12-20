/* Prelims Facts + Self Check for a chapter, taken from the Magbook "Indus Valley Civilisation" pages (page 35).
   PFD[chapter] = {facts:[[question, answer, exam]], tips:[...], check:[[question, [options], correctIndex, explanation, exam]]}
   The same questions are also added to the practice bank (Q / MT / WR / MC), so they appear in chapter practice and the daily test. */
const PFD = {};

PFD.indus = {
 facts: [
  ['Which date was assigned to the Indus Valley Civilisation by Sir John Marshall?','3250–2750 BCE','Tripura PSC (Pre) 2011'],
  ['The city of Harappa was discovered by whom?','Daya Ram Sahni (1921)','WBCS (Pre) 2022'],
  ['The city of Mohenjodaro was explored by whom?','Rakhal Das Banerji (Bandyopadhyay), 1922','WBCS (Pre) 2021'],
  ['Two Indians associated with the discovery of the civilisation','Rakhal Das Banerji and Daya Ram Sahni','CGPSC (Pre) 2003'],
  ['The first archaeologist who excavated Harappa but could not recognise its significance','Alexander Cunningham','UPPSC (Mains) 2006'],
  ['Who discovered the Indus valley site of Kot Diji?','F.A. Khan (the book’s key also names G.S. Ghurye)','WBCS (Pre) 2022'],
  ['Who explored the city of Kalibangan?','Luigi Pio Tessitori','WBCS (Pre) 2022'],
  ['Geographic space covered extensively by the civilisation','Punjab, Sindh, North-West Frontier and Kashmir (and more: Kathiawar, Ganga–Yamuna doab)','BPSC (Pre) 2011'],
  ['Harappan people carried on trade with','Sumer (Mesopotamia)','WBCS (Pre) 2010'],
  ['Animal NOT represented on the seals and terracotta art','Cow','IAS (Pre) 2001; UPPSC (Pre) 2007'],
  ['Soft stone used to make the seals','Steatite','MPSC (Pre) 2017'],
  ['Tree shown on the seals','Peepal','MPPSC (Pre) 2022'],
  ['Largest building at Harappa','Granary','Nagaland PSC (Pre) 2016'],
  ['Meaning of “Mohenjodaro”','Mound of the dead','Nagaland PSC (Pre) 2012'],
  ['Site of the Great Bath','Mohenjodaro','WBCS (Pre) 2013'],
  ['Site where the “Dancing Girl” statue was found','Mohenjodaro','UPPSC (Mains) 2017'],
  ['Town famous for water harvesting: a series of dams and channels into connected reservoirs','Dholavira','UPPSC (Pre) 2014; IAS (Pre) 2021'],
  ['Only Harappan city divided into three parts','Dholavira','CGPSC (Pre) 2015'],
  ['Site that gave evidence of double burial','Lothal','UPPSC (Mains) 2016'],
  ['Sites where figures or models of boats are found','Mohenjodaro and Lothal','UPPSC (Pre) 2022'],
  ['Harappan site “Mandi” is in which state','Uttar Pradesh','UPPSC (Pre) 2021'],
  ['What was found at the Harappan site of Sonauli','Human burials','UPPSC (Pre) 2004'],
  ['IIT Kharagpur study group: civilisation declined after a continuous dry spell lasting','About 900 years (the book words it as “rainfall”; the study found weak monsoon and drought)','BPSC (Pre) 2018']
 ],
 tips: [
  'Harappa: river Ravi, D.R. Sahni 1921 (Cunningham saw it first but missed its meaning). Mohenjodaro: river Indus, R.D. Banerji 1922.',
  'Dholavira (Gujarat): three parts, water harvesting, rock-cut architecture, UNESCO site 2021.',
  'Lothal (Gujarat): dockyard, double burial, boat models. Kalibangan (Rajasthan): ploughed field, fire altars.',
  'Four corners of the civilisation: Manda (north, Chenab, J&K), Daimabad (south, Maharashtra), Sutkagendor (west, Baluchistan), Alamgirpur (east, Hindon, UP).',
  'Banawali (Haryana): terracotta plough. Surkotada (Gujarat): horse-like bones. Sohgaura (UP) is NOT Harappan: it has a Mauryan copper-plate record.',
  'Cow is missing on the seals; the humped bull, unicorn and elephant are there. Steatite seals, peepal tree: “Seal, Steatite, Sumer.”'
 ],
 check: [
  ['The Harappan Civilisation covered an extensive area of the present South Asia. The geographic space covered by this civilisation included',
   ['Punjab, Sindh and a part of North-Western Frontier, Kathiawar and a part of Ganga–Yamuna Doab','Kashmir, Punjab, Sindh and North-Eastern Frontier','Punjab, Sindh, North-Western Frontier and Kashmir','Punjab, Sindh and a part of North-Western Frontier'],0,
   'Option (d) in the book is the most complete: sites reach Kathiawar (Lothal, Surkotada) and the Ganga–Yamuna doab (Alamgirpur). The book’s answer key prints (a), which names a “North-Eastern Frontier” and looks like a misprint.','BPSC (Pre) 2011'],
  ['Match List I with List II (Harappa, Hastinapur, Nagarjunakonda, Paithan with Godavari, Ravi, Ganga, Krishna)',
   ['A–2, B–3, C–4, D–1','A–1, B–2, C–3, D–4','A–4, B–3, C–2, D–1','A–3, B–4, C–1, D–2'],0,
   'Harappa – Ravi; Hastinapur – Ganga; Nagarjunakonda – Krishna; Paithan – Godavari.','UPPSC (Mains) 2006'],
  ['Eastern boundary of the Harappa culture is indicated by which of the following?',['Alamgirpur','Manda','Rakhigarhi','Harappa'],0,
   'Alamgirpur (Meerut, UP, on the Hindon) is the easternmost site; Manda is the northernmost.','UPPSC (Pre) 2023'],
  ['Which pair is NOT correct with regard to the origin of the Harappan Civilisation?',
   ['M. Rafique Mughal – Harappan Civilisation was inspired by Mesopotamian Civilisation','E.J.H. Mackay – Migration of people from Sumer','Mortimer Wheeler – Migration of the idea of civilisation from West Asia','Amalananda Ghosh – Pre-Harappan culture matured into the Harappan Civilisation'],0,
   'Mughal argued for an indigenous origin, from the Pre-Harappan (Early Harappan) cultures, not from Mesopotamia.','RAS/RTS (Pre) 2015'],
  ['Match the explorers with the cities discovered by them: Harappa, Mohenjodaro, Chanhudaro, Lothal',
   ['A–3, B–1, C–4, D–2','A–2, B–3, C–1, D–4','A–4, B–2, C–3, D–1','A–1, B–4, C–2, D–3'],0,
   'Harappa – Daya Ram Sahni; Mohenjodaro – Rakhal Das Banerji; Chanhudaro – Gopal Majumdar; Lothal – Ranganath Rao (S.R. Rao).','MPPSC (Pre) 2017'],
  ['The two major cities of the Indus Valley Civilisation revealing uniform urban planning were',
   ['Mohenjodaro and Harappa','Mohenjodaro and Chanhudaro','Mohenjodaro and Lothal','Mohenjodaro and Dholavira'],0,
   'Harappa and Mohenjodaro: citadel on the west, lower town on the east, grid streets and drains.','Tripura PSC (Pre) 2011'],
  ['From where was the evidence of rock-cut architecture found with reference to the Harappan Civilisation?',['Dholavira','Kalibangan','Kot Diji','Amri'],0,
   'Dholavira has rock-cut features such as stepwells and tombs.','UPPSC (Pre) 2006'],
  ['Which ancient town is well known for its elaborate system of water harvesting, with a series of dams and channels into connected reservoirs?',['Dholavira','Kalibangan','Rakhigarhi','Ropar'],0,
   'Dholavira (Kutch, Gujarat) stored seasonal stream water in large reservoirs.','UPPSC (Pre) 2014; IAS (Pre) 2021'],
  ['At which Harappan site was a terracotta model of a plough found?',['Banawali','Dholavira','Kalibangan','Lothal'],0,
   'Banawali (Haryana) gave the terracotta plough; Kalibangan gave a ploughed field.','BPSC (Pre) 2018'],
  ['Which of the following Harappan sites is NOT located in Gujarat?',['Banawali','Surkotada','Lothal','Dholavira'],0,
   'Banawali is in Haryana (Fatehabad).','WBCS (Pre) 2018'],
  ['Which of the following is NOT a Harappan site?',['Sohgaura','Chanhudaro','Kot Diji','Desalpur'],0,
   'Sohgaura (Gorakhpur, UP) is known for a Mauryan copper-plate inscription.','IAS (Pre) 2019'],
  ['Which of the following is NOT related to the Indus Valley Civilisation?',['Construction of pillars','Construction of streets','Construction of wells','Construction of bows'],0,
   'Harappans built streets, wells and drains; no pillared halls or pillars are known.','MPPSC (Pre) 2019'],
  ['From which sites of the Indus Valley Civilisation are figures or models of boats found?',['Mohenjodaro and Lothal','Harappa and Kot Diji','Kalibangan and Ropar','Dholavira and Bhagatrav'],0,
   'Boat figures come from Mohenjodaro (seal) and Lothal (terracotta model, dockyard).','UPPSC (Pre) 2022'],
  ['The shape of which tree is found on the seals of the Indus Valley Civilisation?',['Peepal','Mango','Parijat','Sal'],0,
   'A peepal tree appears on seals, sometimes with a deity.','MPPSC (Pre) 2022'],
  ['Which pair is NOT correctly matched?',['Dholavira – B.K. Thapar','Harappa – Daya Ram Sahni','Lothal – S.R. Rao','Surkotada – J.P. Joshi'],0,
   'Dholavira was discovered by J.P. Joshi (1967–68) and excavated by R.S. Bisht; B.K. Thapar worked at Kalibangan.','IAS (Mains) 2006']
 ]
};

/* ---- the same material as practice questions ---- */
Q('indus','Sir John Marshall assigned which date to the Indus Valley Civilisation?',['3250–2750 BCE','2000–1500 BCE','1500–1000 BCE','2600–1900 BCE'],'Marshall dated it to 3250–2750 BCE; modern dating of the mature phase is 2600–1900 BCE.');
Q('indus','Who discovered the Indus Valley site of Kot Diji?',['F.A. Khan','Daya Ram Sahni','Gopal Majumdar','S.R. Rao'],'F.A. Khan excavated Kot Diji (Sindh) in the 1950s.');
Q('indus','Which soft stone was used to make Harappan seals?',['Steatite','Marble','Sandstone','Limestone'],'Most seals were made of steatite.');
Q('indus','Which animal is NOT shown on Harappan seals and terracotta art?',['Cow','Humped bull','Elephant','Rhinoceros'],'The cow is absent; the humped bull, elephant and rhinoceros appear.');
Q('indus','Who first visited Harappa but could not recognise its significance?',['Alexander Cunningham','Mortimer Wheeler','John Marshall','R.D. Banerji'],'Cunningham saw a Harappan seal in the 1850s but did not know its age.');
Q('indus','What does “Mohenjodaro” mean?',['Mound of the dead','City of bricks','Land of the river','Great bath'],'Mohenjodaro means the mound of the dead.');
Q('indus','Which is the only Harappan city divided into three parts?',['Dholavira','Mohenjodaro','Harappa','Kalibangan'],'Dholavira had a citadel, a middle town and a lower town.');
Q('indus','Evidence of double burial was found at?',['Lothal','Harappa','Dholavira','Banawali'],'Lothal.');
Q('indus','Who explored the city of Kalibangan?',['Luigi Pio Tessitori','R.D. Banerji','Daya Ram Sahni','F.A. Khan'],'Tessitori first noticed Kalibangan in 1917; B.B. Lal and B.K. Thapar excavated it later.');
Q('indus','The Harappan site Mandi is in which state?',['Uttar Pradesh','Haryana','Punjab','Gujarat'],'Mandi is in Uttar Pradesh.');
Q('indus','Sonauli, a Harappan site, is known for?',['Human burials','Dockyard','Ploughed field','Fire altars'],'Human burials were found at Sonauli (Uttar Pradesh).');
Q('indus','Figures or models of boats are found at?',['Mohenjodaro and Lothal','Harappa and Kot Diji','Kalibangan and Ropar','Dholavira and Bhagatrav'],'Mohenjodaro and Lothal.');
Q('indus','The shape of which tree is found on Harappan seals?',['Peepal','Mango','Parijat','Sal'],'The peepal.');
Q('indus','Which is the largest building at Harappa?',['Granary','Great Bath','Dockyard','Citadel palace'],'The granary was the largest building at Harappa.');
Q('indus','According to the IIT Kharagpur study group, the civilisation declined after a dry spell of about how many years?',['900 years','200 years','90 years','2,000 years'],'The study found a drought-like phase of about 900 years, with a weak monsoon in the north-west Himalaya, from around 4,350 years ago.');
Q('indus','The eastern boundary of the Harappan culture is marked by?',['Alamgirpur','Manda','Rakhigarhi','Harappa'],'Alamgirpur, on the Hindon in Uttar Pradesh.');
Q('indus','Which Harappan site gave evidence of rock-cut architecture?',['Dholavira','Kalibangan','Kot Diji','Amri'],'Dholavira.');
Q('indus','At which Harappan site was a terracotta plough found?',['Banawali','Dholavira','Kalibangan','Lothal'],'Banawali in Haryana.');
Q('indus','Which Harappan site is NOT in Gujarat?',['Banawali','Surkotada','Lothal','Dholavira'],'Banawali is in Haryana.');
Q('indus','Which of these is NOT a Harappan site?',['Sohgaura','Chanhudaro','Kot Diji','Desalpur'],'Sohgaura is known for a Mauryan copper-plate record.');
Q('indus','Which of these is NOT related to the Indus Valley Civilisation?',['Construction of pillars','Construction of streets','Construction of wells','Construction of bows'],'Pillars are not a Harappan feature.');
Q('indus','Which two cities show the clearest uniform urban planning in the civilisation?',['Mohenjodaro and Harappa','Mohenjodaro and Chanhudaro','Mohenjodaro and Lothal','Mohenjodaro and Dholavira'],'Harappa and Mohenjodaro share the citadel and lower town plan with grid streets.');
Q('indus','The geographic space covered by the Harappan Civilisation included?',['Punjab, Sindh, part of the North-West Frontier, Kathiawar and part of the Ganga–Yamuna doab','Kashmir, Punjab, Sindh and the North-Eastern Frontier','Punjab and Sindh only','Only the Ganga–Yamuna doab'],'Sites reach from Baluchistan to Alamgirpur (UP) and from Manda (Jammu) to Daimabad (Maharashtra).');

MT('indus','City','Explorer / excavator',[['Harappa','Daya Ram Sahni'],['Mohenjodaro','Rakhal Das Banerji'],['Chanhudaro','Gopal Majumdar'],['Lothal','S.R. Rao (Ranganath Rao)']],'Harappa 1921, Mohenjodaro 1922, Chanhudaro 1930s, Lothal 1950s.');
MT('indus','City','River',[['Harappa','Ravi'],['Mohenjodaro','Indus'],['Lothal','Bhogava (near the Gulf of Khambhat)'],['Kalibangan','Ghaggar–Hakra']],'Harappa (Ravi), Mohenjodaro (Indus), Lothal (Bhogava), Kalibangan (Ghaggar).');
MT('indus','Place','River',[['Harappa','Ravi'],['Hastinapur','Ganga'],['Nagarjunakonda','Krishna'],['Paithan','Godavari']],'From the UPPSC Mains 2006 question: Harappa – Ravi, Hastinapur – Ganga, Nagarjunakonda – Krishna, Paithan – Godavari.');
WR('indus',['E.J.H. Mackay – Migration of people from Sumer','Mortimer Wheeler – Migration of the idea of civilisation from West Asia','Amalananda Ghosh – Pre-Harappan culture matured into the Harappan Civilisation','M. Rafique Mughal – Harappan Civilisation inspired by Mesopotamia'],3,'Mughal argued for an indigenous origin from Early Harappan cultures.');
WR('indus',['Harappa – Daya Ram Sahni','Lothal – S.R. Rao','Surkotada – J.P. Joshi','Dholavira – B.K. Thapar'],3,'Dholavira was found by J.P. Joshi and excavated by R.S. Bisht; Thapar worked at Kalibangan.');
MC('indus','Which site marks the eastern boundary and which the northern boundary of the Harappan culture?',['Alamgirpur and Manda','Manda and Alamgirpur','Daimabad and Sutkagendor','Sutkagendor and Daimabad'],'Alamgirpur (UP) is the east; Manda (Jammu) is the north; Sutkagendor is the west; Daimabad is the south.');
