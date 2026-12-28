/* Manche 4 : 50 problèmes d'estimation (vague i), à trier. */
window.Q4I = [
 {
  "id": "i01",
  "t": "logique",
  "q": "On plie une feuille de papier de 0,1 mm d'épaisseur en deux, puis encore en deux, et ainsi de suite (la feuille est assez grande pour qu'on puisse la plier autant de fois qu'on veut). Au bout de combien de pliages son épaisseur dépasserait-elle la distance de la Terre à la Lune ?",
  "a": 42,
  "u": "pliages",
  "min": 3,
  "max": 3000,
  "e": [
   "Chaque pliage double l'épaisseur : après n pliages, elle vaut 0,1 mm × 2ⁿ",
   "Convertir la distance en millimètres : 384 000 km, c'est environ 4 × 10¹¹ mm",
   "Diviser par 0,1 mm : il faut multiplier l'épaisseur par environ 4 × 10¹²",
   "Utiliser 2¹⁰ ≈ 1 000 : 2³⁰ ≈ 10⁹, 2⁴⁰ ≈ 10¹², et il faut encore un facteur 4, donc 2 pliages de plus"
  ],
  "c": "0,1 mm × 2⁴¹ ≈ 220 000 km : ce n'est pas encore assez. 0,1 mm × 2⁴² ≈ 440 000 km, plus que les 384 400 km qui séparent la Terre de la Lune. Il faut donc 42 pliages.",
  "k": [
   "Dans la réalité, on croyait qu'une feuille ne pouvait pas être pliée plus de 8 fois. En 2002, une lycéenne américaine, Britney Gallivan, a réussi 12 pliages avec un rouleau de papier toilette de 1 200 mètres de long."
  ],
  "src": "Distance moyenne Terre–Lune : 384 400 km (Wikipédia, « Distance Terre-Lune »). Pliages de Britney Gallivan (Wikipédia, anglais, « Britney Gallivan »). Calcul : 0,1 mm × 2ⁿ.",
  "h": "La Lune est à environ 384 000 km de la Terre. Astuce de calcul : 2 multiplié 10 fois par lui-même fait environ 1 000."
 },
 {
  "id": "i03",
  "t": "durée",
  "q": "Un robinet fuit : une goutte d'eau tombe chaque seconde. Combien d'années faudrait-il pour remplir une piscine olympique profonde de 2 m ?",
  "a": 1580,
  "u": "ans",
  "min": 5,
  "max": 5000000,
  "e": [
   "Trouver le volume du bassin : 50 m × 25 m × 2 m = 2 500 m³, soit 2,5 millions de litres",
   "Convertir en gouttes : 1 litre = 1 000 mL = environ 20 000 gouttes ; 2,5 millions × 20 000 = 50 milliards de gouttes",
   "À une goutte par seconde, il faut 50 milliards de secondes",
   "Convertir en années : une année compte environ 31,6 millions de secondes ; 50 milliards ÷ 31,6 millions ≈ 1 600"
  ],
  "c": "Bassin olympique : 50 × 25 × 2 = 2 500 m³ = 2,5 millions de litres. À 20 gouttes par mL, cela fait 5 × 10¹⁰ gouttes, donc 5 × 10¹⁰ secondes. Une année compte 3,16 × 10⁷ s : 5 × 10¹⁰ ÷ 3,16 × 10⁷ ≈ 1 580 ans.",
  "k": [
   "Un robinet qui goutte à ce rythme laisse quand même s'échapper environ 1 600 litres par an (31,6 millions de gouttes de 0,05 mL)."
  ],
  "src": "Bassin olympique : volume minimal de 2 500 m³ (Wikipédia, « Bassin olympique »). Goutte d'eau : 0,05 mL, soit 20 gouttes par millilitre, valeur conventionnelle pour l'eau (Pharmacie des HUG, Genève).",
  "h": "Une goutte d'eau fait environ 0,05 mL (20 gouttes font 1 mL). Un bassin olympique mesure 50 m de long et 25 m de large. 1 m³ = 1 000 litres."
 },
 {
  "id": "i10",
  "t": "masse",
  "q": "Combien pèseraient, en tonnes, un milliard d'euros en pièces de 1 € ?",
  "a": 7500,
  "u": "tonnes",
  "min": 1,
  "max": 10000000,
  "e": [
   "Compter les pièces : un milliard de pièces de 1 €",
   "Multiplier par la masse d'une pièce : 10⁹ × 7,5 g = 7,5 × 10⁹ g",
   "Convertir : 1 tonne = 1 million de grammes, donc 7 500 tonnes"
  ],
  "c": "10⁹ pièces × 7,5 g = 7,5 × 10⁹ g = 7 500 t.",
  "k": [],
  "src": "Pièce de 1 € : 7,50 g, 23,25 mm de diamètre, 2,33 mm d'épaisseur (Banque centrale européenne / Commission européenne).",
  "h": "Une pièce de 1 € pèse 7,5 grammes."
 },
 {
  "id": "i14",
  "t": "informatique",
  "q": "Combien de minutes faut-il pour télécharger un film de 4 Go avec une connexion à 100 Mb/s (mégabits par seconde) ?",
  "a": 5.3,
  "u": "minutes",
  "min": 0.05,
  "max": 5000,
  "e": [
   "Passer le film en bits : 1 octet = 8 bits, donc 4 Go = 32 Gb, soit 32 000 Mb",
   "Diviser par le débit : 32 000 ÷ 100 = 320 secondes",
   "Convertir : 320 s ≈ 5,3 minutes"
  ],
  "c": "4 Go = 4 000 Mo = 32 000 Mb (mégabits). À 100 Mb/s : 32 000 ÷ 100 = 320 s, soit environ 5 minutes 20 secondes.",
  "k": [
   "Les opérateurs annoncent les débits en bits par seconde alors que les fichiers se mesurent en octets : il faut diviser par 8 pour savoir combien de Mo arrivent chaque seconde (ici 12,5 Mo/s)."
  ],
  "src": "1 octet = 8 bits ; 1 Go = 1 000 Mo (préfixes du Système international).",
  "h": "Un octet (Go, Mo) contient 8 bits (Gb, Mb). 1 Go = 1 000 Mo."
 },
 {
  "id": "i16",
  "t": "logique",
  "q": "30 personnes se retrouvent dans une pièce et chacune serre la main de chacune des autres, une seule fois. Combien y a-t-il de poignées de main en tout ?",
  "a": 435,
  "u": "poignées de main",
  "min": 10,
  "max": 100000,
  "e": [
   "Chaque personne serre la main de 29 autres : 30 × 29 = 870",
   "Mais chaque poignée de main est comptée deux fois (une fois pour chacune des deux personnes)",
   "Diviser par 2 : 870 ÷ 2 = 435"
  ],
  "c": "30 × 29 ÷ 2 = 435 poignées de main.",
  "k": [
   "Relier 30 ordinateurs deux à deux demande donc 435 câbles : le nombre de liens grandit beaucoup plus vite que le nombre d'ordinateurs."
  ],
  "src": "Calcul : nombre de paires parmi n personnes = n × (n − 1) ÷ 2.",
  "h": "Chaque poignée de main concerne 2 personnes : attention à ne pas la compter deux fois.",
  "tight": true
 },
 {
  "id": "i18",
  "t": "logique",
  "q": "En 24 heures, combien de fois l'aiguille des heures et celle des minutes d'une horloge se superposent-elles exactement ?",
  "a": 22,
  "u": "fois",
  "min": 1,
  "max": 1000,
  "e": [
   "Pendant que l'aiguille des heures fait un tour, celle des minutes en fait 12",
   "Sur 12 heures, la grande aiguille rattrape donc la petite 12 − 1 = 11 fois (elle prend un tour d'avance)",
   "Sur 24 heures : 2 × 11 = 22"
  ],
  "c": "Sur 12 heures, l'aiguille des minutes fait 12 tours et celle des heures 1 tour : l'écart est de 11 tours, donc 11 superpositions. Sur 24 heures, 22.",
  "k": [
   "Les superpositions se produisent toutes les 12/11 d'heure, c'est-à-dire toutes les 1 h 05 min 27 s : à 12 h 00, 1 h 05 min 27 s, 2 h 10 min 54 s, etc."
  ],
  "src": "Calcul : période de rencontre = 12 h ÷ 11.",
  "h": "Pendant que l'aiguille des heures fait 1 tour de cadran, celle des minutes en fait 12.",
  "tight": true
 },
 {
  "id": "i19",
  "t": "logique",
  "q": "Combien de personnes faut-il réunir, au minimum, pour qu'il y ait plus d'une chance sur deux que deux d'entre elles aient leur anniversaire le même jour de l'année ?",
  "a": 23,
  "u": "personnes",
  "min": 2,
  "max": 400,
  "e": [
   "Ne pas compter les personnes, mais les paires de personnes possibles",
   "Avec 23 personnes, il y a 23 × 22 ÷ 2 = 253 paires, chacune ayant 1 chance sur 365 d'être identique",
   "Calculer la probabilité qu'aucune paire ne partage le même anniversaire : elle passe sous 50 % à 23 personnes"
  ],
  "c": "Avec n personnes, la probabilité que tous les anniversaires soient différents est (365/365) × (364/365) × … × ((365 − n + 1)/365). Elle passe sous 50 % pour n = 23 (49,3 %).",
  "k": [
   "Dans une classe de 30 élèves, la probabilité qu'au moins deux aient leur anniversaire le même jour est d'environ 70 %."
  ],
  "src": "Calcul : paradoxe des anniversaires (probabilité de 50,7 % avec 23 personnes, 99,92 % avec 70).",
  "h": "Ne comptez pas les personnes, comptez les paires de personnes qui peuvent avoir le même anniversaire.",
  "tight": true
 },
 {
  "id": "i21",
  "t": "masse",
  "q": "Quelle est la masse, en kilogrammes, de l'air contenu dans une chambre de 4 m × 5 m × 2,5 m ?",
  "a": 60,
  "u": "kg",
  "min": 0.5,
  "max": 100000,
  "e": [
   "Calculer le volume de la pièce : 4 × 5 × 2,5 = 50 m³",
   "Multiplier par la masse d'un m³ d'air : 50 × 1,2 = 60 kg"
  ],
  "c": "Volume : 50 m³. Masse volumique de l'air : 1,2 kg/m³ à 20 °C. 50 × 1,2 = 60 kg.",
  "k": [
   "À 100 °C, un m³ d'air ne pèse plus que 0,95 kg environ : cette différence de masse avec l'air froid fait monter une montgolfière."
  ],
  "src": "Masse volumique de l'air sec : 1,204 kg/m³ à 20 °C (Wikipédia, « Air »).",
  "h": "1 m³ d'air pèse environ 1,2 kg."
 },
 {
  "id": "i23",
  "t": "surface",
  "q": "Combien de terrains de football (105 m × 68 m) faudrait-il pour couvrir toute la France métropolitaine ?",
  "a": 76000000,
  "u": "terrains",
  "min": 10000,
  "max": 10000000000,
  "e": [
   "Calculer la surface d'un terrain : 105 × 68 ≈ 7 000 m²",
   "Trouver la surface de la France : environ 550 000 km², soit 550 000 millions de m²",
   "Diviser : 550 000 000 000 ÷ 7 000 ≈ 79 millions"
  ],
  "c": "Un terrain fait 105 × 68 = 7 140 m². La France métropolitaine couvre environ 543 000 km² = 543 × 10⁹ m². 543 × 10⁹ ÷ 7 140 ≈ 76 millions de terrains.",
  "k": [],
  "src": "Terrain de football de 105 m sur 68 m (Wikipédia, « Terrain de football »). France métropolitaine : environ 543 000 km² (Wikipédia, « France »).",
  "h": "Une France métropolitaine en forme d'hexagone mesure environ 1 000 km de large sur 1 000 km de haut, à peu près."
 },
 {
  "id": "i25",
  "t": "histoire",
  "q": "Combien d'années séparent la construction de la Grande Pyramide de Gizeh de la naissance de Cléopâtre ?",
  "a": 2490,
  "u": "ans",
  "min": 100,
  "max": 20000,
  "e": [
   "Situer la pyramide : environ 4 500 ans avant aujourd'hui",
   "Situer Cléopâtre : environ 2 000 ans avant aujourd'hui (l'époque de César et d'Antoine)",
   "Soustraire : 4 500 − 2 000 ≈ 2 500 ans"
  ],
  "c": "La Grande Pyramide a été bâtie vers 2560 av. J.-C. et Cléopâtre est née vers 69 av. J.-C. : 2 560 − 69 = 2 491 ans.",
  "k": [
   "Cléopâtre est née environ 2 100 ans avant nous : elle est plus proche de nous que des bâtisseurs de la pyramide."
  ],
  "src": "Construction de la Grande Pyramide : vers 2 560 av. J.-C. (World History Encyclopedia ; entre -2600 et -2550 selon les sources, Wikipédia, « Pyramide de Khéops »). Naissance de Cléopâtre : vers 69 av. J.-C. (Wikipédia, « Cléopâtre VII »).",
  "h": "La Grande Pyramide a environ 4 500 ans. Cléopâtre vivait à l'époque de Jules César."
 },
 {
  "id": "i39",
  "t": "masse",
  "q": "Un nuage de type cumulus mesure environ 1 km de large, 1 km de long et 1 km de haut. Quelle est la masse de l'eau liquide qu'il contient, en tonnes ?",
  "a": 500,
  "u": "tonnes",
  "min": 0.1,
  "max": 100000000,
  "e": [
   "Calculer le volume : 1 km³ = 1 000 m × 1 000 m × 1 000 m = 1 milliard de m³",
   "Multiplier par la quantité d'eau par m³ : 1 milliard × 0,5 g = 500 millions de g",
   "Convertir : 500 millions de g = 500 000 kg = 500 t"
  ],
  "c": "1 km³ = 10⁹ m³. À 0,5 g d'eau liquide par m³, cela fait 5 × 10⁸ g = 500 000 kg = 500 tonnes.",
  "k": [
   "Les gouttelettes d'un nuage mesurent environ 0,02 mm : si petites que les courants d'air ascendants les empêchent de tomber."
  ],
  "src": "USGS, « How much does a cloud weigh? » : environ 0,5 g d'eau liquide par m³ dans un cumulus ; 1 km³ pèse donc 500 millions de grammes. Library of Congress, « How much does a cloud weigh? ». Taille des gouttelettes : environ 20 µm (manuel de météorologie de l'université d'Hawaï) ; USGS : la vitesse de chute des gouttelettes ne suffit pas à vaincre les courants ascendants qui soutiennent les nuages.",
  "h": "Dans un cumulus, chaque m³ contient environ 0,5 gramme d'eau liquide, sous forme de minuscules gouttelettes."
 },
 {
  "id": "j01",
  "t": "culture",
  "q": "La série Friends a été diffusée de 1994 à 2004. Combien de minutes faut-il pour la regarder en intégralité ?",
  "a": 5190,
  "u": "minutes",
  "min": 500,
  "max": 500000,
  "e": [
   "Compter les saisons : 1994 à 2004, soit 10 saisons",
   "Estimer le nombre d'épisodes par saison : environ 24",
   "Multiplier : 10 × 24 = 240 épisodes",
   "Multiplier par la durée d'un épisode (22 minutes) : 240 × 22 ≈ 5 300 minutes"
  ],
  "c": "Friends compte 10 saisons, 236 épisodes de 22 minutes : 236 × 22 = 5 192 minutes, soit environ 86 heures et demie.",
  "k": [],
  "src": "Wikipédia (Friends) : 10 saisons, 236 épisodes de 22 minutes, diffusés du 22 septembre 1994 au 6 mai 2004. Calcul : 236 × 22 = 5 192 min.",
  "h": "Un épisode de sitcom américaine dure environ 22 minutes (publicité exclue)."
 },
 {
  "id": "j05",
  "t": "histoire",
  "q": "Combien de générations (on compte 25 ans par génération) séparent Charlemagne des lycéens d'aujourd'hui ?",
  "a": 49,
  "u": "générations",
  "min": 3,
  "max": 500,
  "e": [
   "Situer Charlemagne : il est couronné empereur en l'an 800",
   "Calculer l'écart avec aujourd'hui : environ 2 026 − 800 = 1 226 ans",
   "Diviser par 25 : 1 226 ÷ 25 ≈ 49"
  ],
  "c": "Charlemagne est couronné empereur le 24 ou 25 décembre 800. De 800 à 2026, il s'écoule 1 226 ans, soit 1 226 ÷ 25 ≈ 49 générations.",
  "k": [
   "Chacun a 2 parents, 4 grands-parents, 8 arrière-grands-parents… En remontant 49 générations, on compterait en théorie 2⁴⁹, soit plus de 500 000 milliards d'ancêtres, bien plus que les quelque 117 milliards d'humains nés depuis toujours : les lignées se recoupent sans cesse."
  ],
  "src": "Wikipédia (Charlemagne) : couronné empereur à Rome le 24 ou 25 décembre 800. Population Reference Bureau (2022) : environ 117 milliards d'humains nés. Calcul : 2⁴⁹ = 5,6 × 10¹⁴.",
  "h": "Charlemagne est couronné empereur en l'an 800."
 },
 {
  "id": "j06",
  "t": "logique",
  "q": "Une information n'est connue que d'une seule personne. Chaque heure, chaque personne qui la connaît la raconte à une personne qui l'ignore encore. En combien d'heures les 8 milliards d'humains la connaissent-ils (en théorie) ?",
  "a": 33,
  "u": "heures",
  "min": 2,
  "max": 5000,
  "e": [
   "Au bout d'une heure : 2 personnes savent. Après 2 heures : 4. Après 3 heures : 8. Le nombre double chaque heure",
   "Il faut donc trouver n tel que 2ⁿ atteigne environ 8 milliards",
   "Avec 2¹⁰ ≈ 1 000 : 2³⁰ ≈ 1 milliard, et 8 milliards = 8 × 2³⁰ = 2³ × 2³⁰ = 2³³"
  ],
  "c": "Le nombre de personnes informées double chaque heure : 2ⁿ. 2³² ≈ 4,3 milliards (pas assez), 2³³ ≈ 8,6 milliards (assez) : il faut 33 heures.",
  "k": [
   "Dans la dernière heure, environ 4 milliards de personnes apprennent la nouvelle : en croissance exponentielle, la moitié du chemin est parcourue à la toute fin."
  ],
  "src": "Calcul : 2³² = 4 294 967 296 ; 2³³ = 8 589 934 592. Population mondiale : environ 8,2 milliards (ONU, World Population Prospects 2024).",
  "h": "2 multiplié 10 fois par lui-même fait environ 1 000.",
  "tight": true
 },
 {
  "id": "j09",
  "t": "culture",
  "q": "Combien d'heures faudrait-il pour regarder, pendant 30 secondes chacune, toutes les œuvres exposées au musée du Louvre ?",
  "a": 290,
  "u": "heures",
  "min": 5,
  "max": 50000,
  "e": [
   "Estimer le nombre d'œuvres exposées : plusieurs dizaines de milliers",
   "Multiplier par 30 secondes : 35 000 × 30 s ≈ 1 million de secondes",
   "Convertir en heures : 1 050 000 ÷ 3 600 ≈ 290"
  ],
  "c": "Le Louvre expose environ 35 000 œuvres. 35 000 × 30 s = 1 050 000 s, soit 292 heures, c'est-à-dire plus de 12 jours sans s'arrêter.",
  "k": [
   "Le Louvre expose environ 7 % de ses collections seulement : il conserve plus de 500 000 œuvres."
  ],
  "src": "Ministère de la Culture et rapport d'activité 2019 du Louvre : environ 35 000 œuvres exposées sur plus de 600 000 conservées ; le bilan 2023 du musée cite environ 30 000 œuvres exposées sur près de 500 000 conservées. Calcul : 35 000 × 30 s ÷ 3 600.",
  "h": "Le Louvre expose environ 35 000 œuvres."
 },
 {
  "id": "j12",
  "t": "échelle",
  "q": "Imaginons que toute l'histoire de la Terre tienne dans une seule journée de 24 heures, de minuit à minuit. À quelle heure l'écriture apparaît-elle ? (à la seconde près)",
  "a": 1,
  "u": "",
  "min": 0.5,
  "max": 86400,
  "e": [
   "Passer à l'échelle : 24 h = 86 400 secondes représentent 4,5 milliards d'années",
   "Une seconde de la journée correspond donc à 4,5 milliards ÷ 86 400 ≈ 52 000 ans",
   "L'écriture a environ 5 200 ans : 5 200 ÷ 52 000 ≈ 0,1 seconde avant minuit",
   "L'heure est donc 23 h 59 min 59 s (et 9 dixièmes)"
  ],
  "c": "5 226 ans ÷ 4,54 milliards d'années × 86 400 s ≈ 0,1 s avant minuit : l'écriture apparaît à 23 h 59 min 59 s.",
  "k": [
   "Homo sapiens apparaît environ 6 secondes plus tôt, à 23 h 59 min 54 s, et la disparition des dinosaures non aviens, il y a environ 66 millions d'années, à 23 h 39 min environ."
  ],
  "src": "Wikipédia : la Terre s'est formée il y a 4,54 milliards d'années ; les plus anciens Homo sapiens connus (Djebel Irhoud, Maroc) ont environ 300 000 ans ; extinction Crétacé-Paléogène il y a 66 millions d'années ; premières écritures (proto-cunéiforme d'Uruk) vers 3350 à 3200 av. J.-C. (Metropolitan Museum of Art). Calcul : 5 226 ÷ 4,54 × 10⁹ × 86 400 = 0,1 s. La valeur de référence (1 s avant minuit) est l'arrondi supérieur de 0,1 s.",
  "h": "La Terre a environ 4,5 milliards d'années ; l'écriture a été inventée il y a environ 5 000 ans.",
  "clock": true,
  "tight": true
 },
 {
  "id": "j13",
  "t": "corps humain",
  "q": "Combien de globules rouges y a-t-il dans une goutte de sang de 0,05 mL (50 microlitres) ?",
  "a": 250000000,
  "u": "globules rouges",
  "min": 1000000,
  "max": 1000000000000,
  "e": [
   "Un microlitre (µL) est un millième de millilitre ; un mm³ vaut exactement 1 µL",
   "Compter par mm³ : environ 5 millions de globules rouges",
   "Multiplier par 50 µL : 5 millions × 50 = 250 millions"
  ],
  "c": "Un adulte a entre 4,5 et 6 millions de globules rouges par mm³ de sang. 5 × 10⁶ × 50 = 2,5 × 10⁸.",
  "k": [
   "Un adulte a environ 5 litres de sang : cela fait de l'ordre de 25 000 milliards de globules rouges dans le corps."
  ],
  "src": "Hémogramme normal : 4,5 à 6 millions de globules rouges par mm³ chez l'homme, 3,8 à 5,5 chez la femme (Universalis, Futura-Sciences, Allodocteurs). Calcul : 5 × 10⁶ × 50 = 2,5 × 10⁸.",
  "h": "Il y a environ 5 millions de globules rouges dans un millimètre cube (mm³) de sang. Un millimètre cube est un millième de millilitre."
 },
 {
  "id": "j18",
  "t": "vie",
  "q": "On se brosse les dents deux fois par jour, pendant deux minutes à chaque fois. Combien de jours entiers de 24 heures passe-t-on à se brosser les dents en 80 ans de vie ?",
  "a": 81,
  "u": "jours",
  "min": 1,
  "max": 5000,
  "e": [
   "Temps par jour : 2 × 2 = 4 minutes",
   "Nombre de jours en 80 ans : 80 × 365 ≈ 29 200",
   "Temps total : 29 200 × 4 minutes ≈ 117 000 minutes",
   "Convertir en jours : 117 000 ÷ 1 440 minutes par jour ≈ 81"
  ],
  "c": "80 × 365,25 × 4 min = 116 880 min ; 116 880 ÷ 1 440 ≈ 81 jours.",
  "k": [
   "Dormir 8 heures par nuit représente un tiers de la vie : près de 27 ans sur 80."
  ],
  "src": "Calcul : 4 min × 29 220 jours ÷ 1 440 ; 80 ÷ 3 = 26,7 ans."
 },
 {
  "id": "j21",
  "t": "logique",
  "q": "Un escargot veut monter en haut d'un mur de 10 mètres. Chaque jour il monte de 3 mètres, et chaque nuit il glisse de 2 mètres. Combien de jours lui faut-il pour atteindre le sommet ?",
  "a": 8,
  "u": "jours",
  "min": 1,
  "max": 100,
  "e": [
   "Chaque journée complète (jour + nuit) le fait monter de 3 − 2 = 1 mètre",
   "Mais le dernier jour, il atteint le sommet avant de glisser : il faut regarder à partir de quand il peut finir en une journée",
   "Après 7 jours et 7 nuits, il est à 7 m ; le 8e jour il monte de 3 m et arrive à 10 m : il est en haut"
  ],
  "c": "À la fin de chaque nuit, il gagne 1 m : après 7 nuits, il est à 7 m. Le 8e jour, il monte de 3 m et atteint 10 m avant la nuit : 8 jours (et non 10, comme le suggère le calcul 10 ÷ 1).",
  "k": [],
  "src": "Calcul : 10 − 3 = 7 m à gagner au rythme de 1 m par jour complet, plus le dernier jour.",
  "h": "Le dernier jour, l'escargot arrive en haut avant que la nuit tombe.",
  "tight": true
 },
 {
  "id": "k05",
  "t": "logique",
  "q": "Un dictionnaire compte 2 112 pages, numérotées de 1 à 2 112. Combien de chiffres faut-il écrire pour numéroter toutes ses pages ?",
  "a": 7341,
  "u": "chiffres",
  "min": 500,
  "max": 500000,
  "e": [
   "Pages 1 à 9 : 9 pages d'un chiffre = 9 chiffres",
   "Pages 10 à 99 : 90 pages de deux chiffres = 180 chiffres",
   "Pages 100 à 999 : 900 pages de trois chiffres = 2 700 chiffres",
   "Pages 1 000 à 2 112 : 1 113 pages de quatre chiffres = 4 452 chiffres. Total : 9 + 180 + 2 700 + 4 452 = 7 341"
  ],
  "c": "9 × 1 + 90 × 2 + 900 × 3 + 1 113 × 4 = 9 + 180 + 2 700 + 4 452 = 7 341 chiffres.",
  "k": [],
  "src": "Calcul : décompte par nombre de chiffres, vérifié par programme (somme de la longueur de chaque numéro de 1 à 2 112).",
  "h": "Comptez séparément les pages à 1 chiffre, à 2 chiffres, à 3 chiffres, puis à 4 chiffres.",
  "tight": true
 },
 {
  "id": "m04",
  "t": "probabilités",
  "q": "Une maladie touche 1 personne sur 1 000. Un test la détecte chez 99 % des malades, et se trompe aussi chez 1 % des personnes non malades (il annonce « positif » à tort). Une personne est testée positive : quelle est la probabilité, en %, qu'elle soit réellement malade ?",
  "a": 9,
  "u": "%",
  "min": 0.5,
  "max": 100,
  "e": [
   "Imaginer 100 000 personnes testées : 100 sont malades, 99 900 ne le sont pas",
   "Parmi les 100 malades, 99 sont positifs. Parmi les 99 900 non malades, 1 % sont positifs par erreur : 999",
   "Au total, 99 + 999 = 1 098 personnes sont positives, dont seulement 99 sont malades : 99 ÷ 1 098 ≈ 9 %"
  ],
  "c": "Sur 100 000 personnes : 99 vrais positifs et 999 faux positifs. La probabilité d'être malade quand on est positif est 99 ÷ (99 + 999) = 9,0 %.",
  "k": [
   "Quand une maladie est rare, la plupart des tests positifs sont de faux positifs, même avec un test très fiable : c'est pourquoi un second test de confirmation est souvent demandé."
  ],
  "src": "Calcul : théorème de Bayes, P(malade | positif) = 0,001 × 0,99 ÷ (0,001 × 0,99 + 0,999 × 0,01) = 0,0902.",
  "h": "Imaginez 100 000 personnes testées : combien sont malades, combien sont des faux positifs ?"
 },
 {
  "id": "b03",
  "t": "biologie",
  "q": "L'ADN d'une cellule humaine compte environ 6 milliards de paires de bases (les « barreaux » de l'échelle), espacées de 0,34 nanomètre, c'est-à-dire 0,34 milliardième de mètre. Quelle longueur ferait l'ADN d'une seule cellule si on le déroulait, en mètres ?",
  "a": 2,
  "u": "mètres",
  "min": 0.1,
  "max": 1000,
  "e": [
   "Un nanomètre vaut un milliardième de mètre : 0,34 nm = 0,34 × 10⁻⁹ m",
   "Multiplier : 6 × 10⁹ paires de bases × 0,34 × 10⁻⁹ m",
   "Les puissances de 10 s'annulent : 6 × 0,34 ≈ 2 mètres"
  ],
  "c": "6 × 10⁹ × 0,34 × 10⁻⁹ m ≈ 2,0 m (2,2 m avec 6,4 milliards de paires de bases).",
  "k": [
   "Ces 2 mètres d'ADN tiennent dans un noyau de quelques micromètres de diamètre : l'ADN y est enroulé et replié très serré."
  ],
  "src": "Institut Pasteur et Planet-Vie (ENS) : environ 2 m d'ADN par cellule humaine ; 0,34 nm entre deux paires de bases ; génome diploïde d'environ 6,4 milliards de paires de bases (3,2 milliards par copie).",
  "h": "Un nanomètre vaut un milliardième de mètre."
 },
 {
  "id": "c05",
  "t": "logique",
  "q": "Un grand cube de 10 × 10 × 10 petits cubes (soit 1 000 petits cubes) est peint en rouge sur toutes ses faces extérieures, puis démonté en petits cubes. Combien de petits cubes n'ont aucune face peinte ?",
  "a": 512,
  "u": "petits cubes",
  "min": 10,
  "max": 5000,
  "e": [
   "Les petits cubes sans peinture sont tous à l'intérieur du grand cube",
   "Retirer la couche extérieure sur chacune des 6 faces : il reste un cube de 8 × 8 × 8 petits cubes (10 − 2 = 8 dans chaque direction)",
   "8 × 8 × 8 = 512"
  ],
  "c": "(10 − 2)³ = 8³ = 512 petits cubes sans peinture ; 1 000 − 512 = 488 ont au moins une face peinte.",
  "k": [
   "Presque la moitié des petits cubes (488 sur 1 000) a au moins une face peinte, alors que le cube n'a que 6 faces."
  ],
  "src": "Calcul : (10 − 2)³ = 512.",
  "h": "Enlevez la couche extérieure sur chaque face : quelle est la taille du cube qui reste ?",
  "tight": true
 },
 {
  "id": "c07",
  "t": "informatique",
  "q": "Un pirate teste 2 milliards de mots de passe par minute avec son ordinateur. Un mot de passe est formé de 8 caractères, chacun pouvant être une lettre minuscule, une lettre majuscule ou un chiffre. Combien de jours lui faut-il, au maximum, pour tous les essayer ?",
  "a": 76,
  "u": "jours",
  "min": 0.1,
  "max": 10000000,
  "e": [
   "Compter les possibilités par caractère : 26 minuscules + 26 majuscules + 10 chiffres = 62",
   "Avec 8 caractères : 62 × 62 × … (8 fois) = 62⁸. Comme 62² = 3 844 et 62⁴ ≈ 14,8 millions, 62⁸ ≈ 2,2 × 10¹⁴, soit 220 000 milliards",
   "220 000 milliards ÷ 2 milliards par minute ≈ 109 000 minutes ; ÷ 1 440 minutes par jour ≈ 76 jours"
  ],
  "c": "62⁸ = 218 340 105 584 896 ; ÷ 2 × 10⁹ par minute = 109 170 minutes, soit 75,8 jours.",
  "k": [
   "Chaque caractère ajouté multiplie le temps par 62 : avec 12 caractères, il faudrait environ 3 millions d'années à ce rythme. Mais la vitesse d'un pirate dépend surtout de la façon dont le site protège les mots de passe : une carte graphique de joueur teste environ 150 milliards de mots de passe par seconde si le site utilise l'ancien système MD5 (8 caractères cassés en une vingtaine de minutes), contre seulement environ 200 000 par seconde avec le système bcrypt (plus de 30 ans)."
  ],
  "src": "Calcul : 62⁸ = 2,18 × 10¹⁴ ; ÷ (2 × 10⁹ × 1 440) = 75,8 jours ; 62¹² ÷ 2 × 10⁹ ÷ 525 960 = 3,1 millions d'années. Vitesses de calcul des cartes graphiques (RTX 4090) : environ 150 GH/s en MD5 et 200 kH/s en bcrypt (forum hashcat, OpenBenchmarking, Tom's Hardware). Le débit de 2 milliards par minute est une hypothèse du problème.",
  "h": "Chaque caractère se choisit parmi 26 + 26 + 10 = 62 possibilités. Il y a 1 440 minutes dans une journée."
 },
 {
  "id": "c10",
  "t": "informatique",
  "q": "Sur un écran, chaque couleur est obtenue en mélangeant du rouge, du vert et du bleu, chacun avec 256 niveaux d'intensité (de 0 à 255). Combien de couleurs différentes l'écran peut-il afficher ?",
  "a": 16800000,
  "u": "couleurs",
  "min": 100,
  "max": 1000000000000,
  "e": [
   "Pour chaque niveau de rouge (256 choix), on peut choisir n'importe quel niveau de vert (256 choix), puis de bleu (256 choix)",
   "Multiplier les choix : 256 × 256 × 256",
   "256 × 256 = 65 536, puis × 256 ≈ 16,8 millions"
  ],
  "c": "256³ = 16 777 216 couleurs.",
  "k": [
   "Les 256 niveaux correspondent à 8 bits (2⁸) pour chaque couleur de base, soit 24 bits au total : c'est l'origine de l'expression « 16 millions de couleurs »."
  ],
  "src": "Calcul : 256³ = 2²⁴ = 16 777 216.",
  "h": "Chacune des trois couleurs de base se règle indépendamment des deux autres."
 }
];
