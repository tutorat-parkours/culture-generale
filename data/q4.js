/* Manche 4 : estimation façon entretien. 40 questions retenues au tri (22 et 26 décembre 2026). e = démarche possible, c = raisonnement expliqué, k = à savoir, h = indice payant (−10 pts), src = sources. Valeur de référence a ; kind=year pour l'échelle d'années ; tight=true pour une réponse exacte (curseur en nombres entiers). */
window.Q4 = [
 {
  "id": "h01",
  "t": "population",
  "q": "Combien de lycéens y a-t-il en France, en comptant les lycées généraux, technologiques et professionnels ?",
  "a": 2250000,
  "u": "lycéens",
  "min": 500000,
  "max": 500000000,
  "e": [
   "Partir du nombre d'habitants de la France (environ 69 millions)",
   "Estimer combien de personnes ont chaque âge (population ÷ espérance de vie ≈ 80 ans), en sachant qu'il naît moins d'enfants qu'avant",
   "Trouver les âges du lycée (15 à 17 ans), donc le nombre d'années à compter : 3",
   "Multiplier, puis corriger : tous les jeunes de cet âge ne sont pas au lycée (apprentissage, par exemple)",
   "Faire le calcul de tête en arrondissant"
  ],
  "c": "69 millions ÷ 80 ans ≈ 0,86 million de personnes par âge. Mais les jeunes de 15 à 17 ans sont nés vers 2007-2009, quand il naissait environ 800 000 enfants par an : 0,8 million × 3 années ≈ 2,4 millions. On retire ceux qui ne sont pas au lycée (apprentissage, par exemple) : on arrive à environ 2,25 millions.",
  "k": [
   "Sur ces 2,25 millions, 1,6 million sont en voie générale et technologique et 650 000 en voie professionnelle."
  ],
  "src": "Ministère de l'Éducation nationale (DEPP), Repères et références statistiques 2025 : 2 248 900 lycéens à la rentrée 2024 (1 598 800 en voie générale et technologique, 650 100 en voie professionnelle). Population : Insee, 69,1 millions au 1er janvier 2026 (provisoire).",
  "h": "La France compte environ 70 millions d'habitants, et on y vit en moyenne environ 80 ans."
 },
 {
  "id": "h02",
  "t": "histoire",
  "q": "En quelle année la population mondiale a-t-elle atteint 1 milliard d'habitants ?",
  "a": 1804,
  "u": "",
  "min": 1000,
  "max": 2025,
  "e": [
   "Partir d'aujourd'hui : environ 8 milliards d'humains",
   "Trouver le rythme récent : environ 12 ans pour gagner 1 milliard (7 milliards en 2011, 8 milliards en 2022)",
   "Comprendre qu'on ne peut pas remonter à ce rythme : avant, la population augmentait beaucoup plus lentement",
   "Remonter le temps par étapes, en soustrayant des années de tête, puis conclure : début du XIXe siècle"
  ],
  "c": "Pendant des siècles, la population a presque stagné : environ 300 millions d'humains en l'an 1, 450 millions vers 1200, 500 millions vers 1650 (estimations très approximatives) : la vie était courte, les famines et les épidémies (la peste) freinaient la croissance. Puis tout s'accélère grâce aux progrès de l'hygiène, de la médecine et de l'alimentation : le premier milliard est atteint vers 1804, le deuxième 123 ans plus tard (1927), puis les suivants de plus en plus vite : 1960, 1974, 1987, 1999, 2011, 2022.",
  "k": [
   "Il a fallu près de 200 000 ans pour atteindre le premier milliard, et seulement 123 ans pour le deuxième.",
   "Les dates exactes sont des estimations, révisées par l'ONU à chaque nouvelle édition."
  ],
  "src": "ONU (jalons de la population mondiale : 1 milliard ≈ 1804, 2 milliards 1927, 3 milliards 1960, 4 milliards 1974, 5 milliards 1987, 6 milliards 1999, 7 milliards 2011, 8 milliards 15 novembre 2022). Population Reference Bureau (2022) pour les estimations anciennes : 300 millions en l'an 1, 450 millions en 1200, 500 millions en 1650, 795 millions en 1750.",
  "kind": "year",
  "h": "Il y avait environ 300 millions d'humains au début de notre ère, et plus de 8 milliards aujourd'hui."
 },
 {
  "id": "h03",
  "t": "surface",
  "q": "Combien de personnes peuvent se tenir debout sur un terrain de football, serrées mais sans que personne ne se touche ?",
  "a": 20000,
  "u": "personnes",
  "min": 5,
  "max": 500000,
  "e": [
   "Estimer les dimensions du terrain (environ 100 m × 70 m) et en déduire sa surface (≈ 7 000 m²)",
   "Estimer la place d'une personne debout qui ne touche personne (moins d'un demi-mètre carré, soit au plus 3 personnes par m²)",
   "Diviser la surface par la place d'une personne, ou la multiplier par la densité",
   "Faire le calcul de tête avec des nombres ronds (7 000 × 3)"
  ],
  "c": "Un terrain de football mesure environ 105 m × 68 m ≈ 7 140 m². D'après le physicien Mehdi Moussaïd, tant qu'on est en dessous de 3 personnes par m², on ne touche pas ses voisins : 7 140 × 3 ≈ 21 000, soit environ 20 000 personnes.",
  "k": [
   "À partir de 4 à 5 personnes par m², on subit des contacts involontaires ; vers 6 personnes par m², la situation devient dangereuse (mouvement de foule)."
  ],
  "src": "Mehdi Moussaïd, Fouloscopie : seuils de densité repris par police.be (« Dix conseils pour survivre dans un mouvement de foule »). Dimensions du terrain : 105 m × 68 m (dimensions recommandées).",
  "h": "Un terrain de football mesure environ 100 m sur 70 m."
 },
 {
  "id": "h04",
  "t": "distance",
  "q": "Combien de jours faut-il pour aller de Lille à Marseille à pied, en suivant les routes, en marchant 8 heures par jour et en dormant la nuit ?",
  "a": 28,
  "u": "jours",
  "min": 5,
  "max": 5000,
  "e": [
   "Estimer la distance par la route (environ 1 000 km : plus long qu'en ligne droite)",
   "Estimer la vitesse de marche (4 à 5 km/h)",
   "En déduire la distance parcourue en 8 heures de marche (32 à 40 km)",
   "Diviser la distance totale par la distance d'une journée, de tête avec des nombres ronds"
  ],
  "c": "Lille–Marseille par la route ≈ 1 000 km (en ligne droite : environ 830 km, mais on ne peut pas marcher droit). 8 h × 4,5 km/h ≈ 36 km par jour : 1 000 ÷ 36 ≈ 28 jours. Selon la vitesse de marche, de 25 à 31 jours.",
  "k": [
   "Le trajet par la route fait environ 20 % de plus que la ligne droite."
  ],
  "src": "Distance routière Lille–Marseille : environ 970 à 1 000 km selon l'itinéraire (calculateurs d'itinéraires) ; ≈ 830 km à vol d'oiseau.",
  "h": "Il y a environ 1 000 km par la route entre Lille et Marseille, et on marche à environ 5 km/h."
 },
 {
  "id": "h05",
  "t": "histoire",
  "q": "Combien de blocs de pierre ont été nécessaires pour construire la Grande Pyramide de Gizeh ?",
  "a": 2300000,
  "u": "blocs",
  "min": 1000,
  "max": 1000000000,
  "e": [
   "Estimer la hauteur et la largeur de la base de la pyramide",
   "Estimer son volume (une pyramide occupe le tiers du cube qui l'entoure)",
   "Estimer la taille d'un bloc, en m³",
   "Diviser le volume de la pyramide par celui d'un bloc"
  ],
  "c": "Base ≈ 230 m de côté, hauteur d'origine ≈ 147 m : volume ≈ (230 × 230 × 147) ÷ 3 ≈ 2,6 millions de m³. Un bloc pèse en moyenne environ 2,5 tonnes, soit à peu près 1 m³ de calcaire : on trouve de l'ordre de 2,3 à 2,6 millions de blocs.",
  "k": [
   "Une partie de la pyramide est faite de rocher naturel, qui n'a pas été empilé : le nombre de blocs est donc un peu plus faible que le volume ne le laisse penser.",
   "La masse totale est d'environ 6 millions de tonnes."
  ],
  "src": "Wikipédia (Grande Pyramide de Gizeh) : environ 2,3 millions de blocs, 6 millions de tonnes ; base de 230,33 m ; hauteur d'origine 146,6 m ; volume ≈ 2,6 millions de m³. Les estimations varient de 2 à 2,8 millions de blocs.",
  "h": "La pyramide mesure environ 230 m de côté et 150 m de haut ; un bloc de pierre fait environ 1 m de côté."
 },
 {
  "id": "h06",
  "t": "culture",
  "q": "Combien d'heures faut-il pour lire à voix haute « Les Misérables » de Victor Hugo en entier, sans coupure, à un rythme normal ?",
  "a": 57,
  "u": "heures",
  "min": 10,
  "max": 20000,
  "e": [
   "Estimer la taille du livre : nombre de pages et de mots par page",
   "Estimer la vitesse de lecture à voix haute (environ 150 mots par minute)",
   "Calculer le nombre total de mots, puis de minutes, puis convertir en heures",
   "Remarquer qu'on lit sans s'arrêter : pas de pause à compter"
  ],
  "c": "Par exemple : environ 2 000 pages × 300 mots ≈ 600 000 mots ; à 150 mots par minute, cela fait 4 000 minutes, soit environ 67 heures. La réalité est un peu plus courte (le livre audio intégral dure 56 h 52 min) : l'écart vient surtout du nombre de mots par page et du débit de la lecture.",
  "k": [],
  "src": "Livre audio intégral en français : 56 h 52 min (Audible.fr). Nombre de mots non vérifié : la valeur de référence est la durée de la version audio intégrale.",
  "h": "Le roman fait plus de 1 000 pages ; on lit à voix haute environ 150 mots par minute."
 },
 {
  "id": "h07",
  "t": "volume",
  "q": "Combien de grains de riz y a-t-il dans un paquet d'1 kg de riz basmati ?",
  "a": 45000,
  "u": "grains",
  "min": 50,
  "max": 500000,
  "e": [
   "Estimer le poids d'un grain de riz (de l'ordre de 20 à 25 milligrammes)",
   "Convertir le kilo dans la même unité (1 kg = 1 000 g = 1 000 000 mg)",
   "Diviser le poids du paquet par celui d'un grain",
   "Faire la division de tête avec des nombres ronds"
  ],
  "c": "Un grain de basmati pèse environ 21 à 25 mg : 1 000 000 mg ÷ 22 mg ≈ 45 000 grains. Avec 20 mg on obtient 50 000 grains, avec 25 mg, 40 000 : l'ordre de grandeur est solide, le chiffre exact dépend de la variété.",
  "k": [],
  "src": "Poids d'un grain : environ 21 mg pour le basmati, 25 mg pour un riz long blanc (source de vulgarisation, valeurs variables selon la variété) : à confirmer en pesant 100 grains avec une balance de précision.",
  "h": "Un grain de riz pèse de l'ordre de 20 milligrammes (1 g = 1 000 mg)."
 },
 {
  "id": "h08",
  "t": "volume",
  "q": "Un bassin olympique mesure 50 m de long, 25 m de large et 2 m de profondeur. Combien de bouteilles d'eau de 1,5 litre faut-il pour le remplir ?",
  "a": 1670000,
  "u": "bouteilles",
  "min": 50000,
  "max": 50000000000,
  "e": [
   "Calculer le volume du bassin : longueur × largeur × profondeur (50 × 25 × 2)",
   "Convertir en litres (1 m³ = 1 000 litres)",
   "Diviser par la contenance d'une bouteille (1,5 litre)",
   "Faire les calculs de tête avec des nombres ronds"
  ],
  "c": "50 × 25 × 2 = 2 500 m³ = 2 500 000 litres ; ÷ 1,5 ≈ 1,67 million de bouteilles.",
  "k": [],
  "src": "Un bassin olympique mesure 50 m sur 25 m ; sa profondeur varie selon les piscines (2 m dans l'énoncé).",
  "h": "1 m³ = 1 000 litres."
 },
 {
  "id": "n01",
  "t": "volume",
  "q": "Combien de balles de ping-pong peut-on faire entrer dans une salle de classe vide de 8 m × 7 m × 3 m ?",
  "a": 3200000,
  "u": "balles",
  "min": 1000,
  "max": 1000000000,
  "e": [
   "Calculer le volume de la salle (8 × 7 × 3)",
   "Estimer le volume d'une balle (≈ 4 cm de diamètre)",
   "Penser aux vides entre les balles : elles ne remplissent qu'environ les deux tiers du volume",
   "Diviser, avec des nombres ronds, en faisant attention aux unités (cm³ et m³)"
  ],
  "c": "Volume de la salle : 8 × 7 × 3 = 168 m³. Des balles en vrac ne remplissent qu'environ 64 % de l'espace : 168 × 0,64 ≈ 107 m³ de balles. Une balle de 4 cm de diamètre occupe environ 33,5 cm³, soit 0,0000335 m³ : 107 ÷ 0,0000335 ≈ 3,2 millions de balles.",
  "k": [
   "Les 36 % restants sont du vide entre les balles : c'est pour cela qu'il ne faut pas diviser directement le volume de la salle par celui d'une balle."
  ],
  "src": "Balle de tennis de table : 40 mm de diamètre (norme ITTF). Empilement désordonné de sphères identiques : environ 64 % du volume. Adapté de la question d'entretien « combien de balles de golf dans un bus scolaire ».",
  "h": "Une balle de ping-pong mesure 4 cm de diamètre. Entre les balles, il reste du vide."
 },
 {
  "id": "n04",
  "t": "ordre de grandeur",
  "q": "Avec un salaire de 2 000 € par mois, combien d'années faudrait-il travailler pour gagner 1 milliard d'euros ?",
  "a": 41700,
  "u": "ans",
  "min": 10,
  "max": 10000000,
  "e": [
   "Passer du salaire mensuel au salaire annuel (2 000 × 12 = 24 000 €)",
   "Écrire un milliard en chiffres : 1 000 000 000 €",
   "Diviser : 1 000 000 000 ÷ 24 000, de tête (1 000 000 ÷ 24 ≈ 41 700)",
   "Comparer avec 1 million d'euros (≈ 42 ans, une vie de travail) : un milliard, c'est 1 000 fois plus"
  ],
  "c": "2 000 € × 12 = 24 000 € par an. Un million d'euros représente 1 000 000 ÷ 24 000 ≈ 42 ans de salaire, c'est-à-dire une carrière entière. Un milliard étant 1 000 fois plus qu'un million, il faudrait environ 41 700 ans, soit plus de huit fois toute l'histoire écrite (environ 5 000 ans).",
  "k": [
   "On confond souvent million et milliard : un milliard, c'est mille millions.",
   "Selon le classement Forbes 2026, le monde compte 3 428 milliardaires (en dollars), pour une fortune cumulée de 20 100 milliards de dollars. La plus grande fortune est estimée à 839 milliards de dollars (au 1er mars 2026)."
  ],
  "src": "Calcul direct. Forbes, liste mondiale des milliardaires 2026 (cours de bourse au 1er mars 2026), reprise par Statista et DH.be ; les fortunes évoluent chaque jour.",
  "h": "Un milliard, c'est mille millions. Une année compte 12 mois."
 },
 {
  "id": "n05",
  "t": "corps",
  "q": "Combien de fois le cœur d'un humain bat-il au cours d'une vie de 80 ans ?",
  "a": 2900000000,
  "u": "battements",
  "min": 1000000,
  "max": 1000000000000,
  "e": [
   "Estimer le rythme cardiaque au repos (≈ 70 battements par minute)",
   "Convertir 80 ans en minutes (≈ 525 600 minutes par an)",
   "Multiplier, en arrondissant (70 × 500 000 × 80)",
   "Remarquer que le rythme change (effort, âge) sans que cela change l'ordre de grandeur"
  ],
  "c": "Une année compte 365 × 24 × 60 = 525 600 minutes. 70 battements par minute × 525 600 × 80 ≈ 2,9 milliards de battements. Selon le rythme moyen, on trouve entre 2,5 et 3,5 milliards.",
  "k": [
   "Au repos, le rythme normal d'un adulte est de 60 à 100 battements par minute."
  ],
  "src": "Rythme cardiaque au repos de l'adulte : 60 à 100 battements par minute (valeur usuelle en médecine). Ordre de grandeur souvent cité : environ 3 milliards de battements dans une vie.",
  "h": "Au repos, le cœur d'un adulte bat environ 70 fois par minute."
 },
 {
  "id": "n08",
  "t": "espace",
  "q": "Combien de minutes met la lumière du Soleil pour arriver jusqu'à la Terre ?",
  "a": 8.3,
  "u": "minutes",
  "min": 0.5,
  "max": 5000,
  "e": [
   "Connaître la vitesse de la lumière (≈ 300 000 km/s)",
   "Connaître ou estimer la distance Terre–Soleil (≈ 150 millions de km)",
   "Diviser la distance par la vitesse pour obtenir des secondes",
   "Convertir en minutes (÷ 60)"
  ],
  "c": "150 000 000 km ÷ 300 000 km/s = 500 secondes, soit 8 minutes et 20 secondes. Avec les valeurs précises (149,6 millions de km et 299 792 km/s), on trouve 499 secondes, soit 8 min 19 s.",
  "k": [
   "Le Soleil que tu vois dans le ciel est celui d'il y a plus de 8 minutes.",
   "Rien ne va plus vite que la lumière : si le Soleil disparaissait, on ne le saurait que 8 minutes plus tard."
  ],
  "src": "Union astronomique internationale : 1 unité astronomique = 149 597 870,7 km (valeur exacte depuis 2012) ; vitesse de la lumière : 299 792,458 km/s.",
  "h": "La lumière va à 300 000 km/s ; le Soleil est à environ 150 millions de km."
 },
 {
  "id": "n14",
  "t": "économie",
  "q": "Combien de smartphones sont vendus dans le monde en une année ?",
  "a": 1250000000,
  "u": "smartphones",
  "min": 1000000,
  "max": 100000000000,
  "e": [
   "Partir de la population mondiale (8 milliards) et estimer la part qui possède un smartphone",
   "Estimer au bout de combien d'années on en change (≈ 3 à 5 ans)",
   "Diviser le nombre d'utilisateurs par la durée de vie d'un téléphone",
   "Penser aux premiers achats et aux personnes qui en ont plusieurs"
  ],
  "c": "Par exemple : si les trois quarts des 8 milliards d'humains ont un smartphone (≈ 6 milliards) et le changent tous les 5 ans, cela fait 6 ÷ 5 = 1,2 milliard de téléphones par an. Avec d'autres hypothèses raisonnables, on reste entre 1 et 1,5 milliard.",
  "k": [
   "En 2025, Apple a expédié environ 248 millions de téléphones, soit près de 20 % du marché."
  ],
  "src": "IDC : environ 1,25 milliard de smartphones expédiés dans le monde en 2025 (1,26 milliard d'après les chiffres préliminaires) ; 247,8 millions pour Apple. Les chiffres d'IDC comptent les livraisons aux revendeurs.",
  "h": "La population mondiale est d'environ 8 milliards d'habitants ; on garde en moyenne un téléphone 3 ans."
 },
 {
  "id": "n25",
  "t": "foule",
  "q": "Un stade de 80 000 spectateurs est vidé par 20 sorties larges de 3 mètres chacune. En supposant que la foule s'écoule sans bousculade, au bout de combien de minutes le stade est-il vide ?",
  "a": 15,
  "u": "minutes",
  "min": 0.5,
  "max": 500,
  "e": [
   "Comprendre que ce qui compte, c'est la largeur totale des sorties : 20 × 3 m = 60 m",
   "Estimer combien de personnes passent par seconde et par mètre de largeur : densité (≈ 2 personnes/m²) × vitesse dans la foule (≈ 0,7 m/s) ≈ 1,4",
   "Calculer le débit total : 60 m × 1,4 ≈ 85 personnes par seconde",
   "Diviser 80 000 par 85, de tête (80 000 ÷ 80 = 1 000 s), puis convertir en minutes"
  ],
  "c": "Le débit d'une porte dépend de sa largeur : il passe environ 1,5 personne par seconde et par mètre. Pour 60 m de sorties, cela fait environ 90 personnes par seconde. 80 000 ÷ 90 ≈ 890 secondes, soit environ 15 minutes.",
  "k": [
   "Selon les études, le débit va de 0,9 à 1,9 personne par seconde et par mètre : le stade se vide alors en 12 à 25 minutes.",
   "En réalité, c'est plus long : il faut aussi descendre les escaliers et traverser les couloirs. Ce calcul ne concerne que le passage des sorties."
  ],
  "src": "Débit par mètre de largeur : environ 1,5 personne/s (norme japonaise de construction), 0,92 (Fruin, enceintes sportives), jusqu'à 1,9 (expériences de Seyfried et al.), valeurs rapportées dans des études publiées sur arXiv. Résultat : à vérifier avec un spécialiste de l'évacuation si on veut une valeur officielle.",
  "h": "Dans une sortie, il passe environ 1 personne par seconde et par mètre de largeur."
 },
 {
  "id": "n27",
  "t": "histoire",
  "q": "Combien d'êtres humains ont vécu sur Terre depuis l'apparition de notre espèce ?",
  "a": 117000000000,
  "u": "humains",
  "min": 10000000000,
  "max": 100000000000000,
  "e": [
   "Fixer un point de départ (≈ 190 000 ans) et remarquer qu'au début, ils étaient très peu nombreux",
   "Utiliser la population actuelle (8 milliards) et son histoire récente (1 milliard en 1804)",
   "Estimer le nombre de naissances par période : population moyenne × durée ÷ espérance de vie",
   "Additionner les périodes et vérifier que le résultat est cohérent avec les 8 milliards d'aujourd'hui"
  ],
  "c": "On compte les naissances période par période : population moyenne × durée × taux de natalité. L'espérance de vie était très courte (≈ 10 ans pendant l'essentiel de l'histoire), donc il y a eu beaucoup de naissances même avec peu d'habitants : environ 55 milliards d'humains sont nés avant l'an 1, puis environ 40 milliards entre l'an 1 et 1650, et le reste depuis. Au total, environ 117 milliards : les 8 milliards d'aujourd'hui en représentent moins de 7 %.",
  "k": [
   "Environ la moitié de tous les humains sont nés avant l'an 1.",
   "Cette estimation est très incertaine : aucune donnée n'existe pour plus de 99 % de l'histoire de l'humanité. D'autres versions donnent 100 à 110 milliards."
  ],
  "src": "Population Reference Bureau (T. Kaneda et C. Haub, novembre 2022) : environ 117 milliards d'humains nés, dont 6,8 % vivants en 2022 ; versions précédentes : 108 milliards (2011), 105 milliards (1995).",
  "h": "L'humanité a environ 300 000 ans. Il y avait environ 300 millions d'humains au début de notre ère et il y en a plus de 8 milliards aujourd'hui."
 },
 {
  "id": "i01",
  "t": "logique",
  "q": "On plie une feuille de papier de 0,1 mm d'épaisseur en deux, puis encore en deux, et ainsi de suite (la feuille est assez grande pour qu'on puisse la plier autant de fois qu'on veut). Au bout de combien de pliages son épaisseur dépasserait-elle la distance de la Terre à la Lune ?",
  "a": 42,
  "u": "pliages",
  "min": 1,
  "max": 200,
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
  "min": 2,
  "max": 2000000,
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
  "min": 0.1,
  "max": 30,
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
  "min": 5,
  "max": 50000,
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
  "max": 500,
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
  "id": "i39",
  "t": "masse",
  "q": "Un nuage de type cumulus mesure environ 1 km de large, 1 km de long et 1 km de haut. Quelle est la masse de l'eau liquide qu'il contient, en kilogrammes ?",
  "a": 500000,
  "u": "kg",
  "min": 20,
  "max": 20000000000,
  "e": [
   "Calculer le volume : 1 km³ = 1 000 m × 1 000 m × 1 000 m = 1 milliard de m³",
   "Multiplier par la quantité d'eau par m³ : 1 milliard × 0,5 g = 500 millions de g",
   "Exprimer le résultat en kilogrammes : 500 millions de g ÷ 1 000 = 500 000 kg"
  ],
  "c": "1 km³ = 10⁹ m³. À 0,5 g d'eau liquide par m³, cela fait 5 × 10⁸ g = 500 000 kg (soit 500 tonnes).",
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
  "min": 1,
  "max": 200,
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
  "min": 20,
  "max": 200000,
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
  "id": "j13",
  "t": "corps humain",
  "q": "Combien de globules rouges y a-t-il dans une goutte de sang de 0,05 mL (50 microlitres) ?",
  "a": 250000000,
  "u": "globules rouges",
  "min": 10000,
  "max": 10000000000,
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
  "max": 500,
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
  "id": "i25",
  "t": "histoire",
  "q": "Combien d'années séparent la construction de la Grande Pyramide de Gizeh de la naissance de Cléopâtre ?",
  "a": 2490,
  "u": "ans",
  "min": 500,
  "max": 200000,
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
  "id": "k05",
  "t": "logique",
  "q": "Un dictionnaire compte 2 112 pages, numérotées de 1 à 2 112. Combien de chiffres faut-il écrire pour numéroter toutes ses pages ?",
  "a": 7341,
  "u": "chiffres",
  "min": 50,
  "max": 50000,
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
  "min": 0.1,
  "max": 50,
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
  "id": "c10",
  "t": "informatique",
  "q": "Sur un écran, chaque couleur est obtenue en mélangeant du rouge, du vert et du bleu, chacun avec 256 niveaux d'intensité (de 0 à 255). Combien de couleurs différentes l'écran peut-il afficher ?",
  "a": 16800000,
  "u": "couleurs",
  "min": 20000,
  "max": 200000000000000,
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
 }
];
