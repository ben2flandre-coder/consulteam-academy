/* Situations fictives adaptées au chantier naval ; aucune donnée fabricant ni consigne du site inventée. */
window.DecisionCases=[
 {
  "id": "n-echelle",
  "tag": "Accéder",
  "title": "L’échelle contre la coque suffit-elle ?",
  "scene": "Dans cet énoncé fictif, un bateau est posé sur son berceau. Pour monter sur le pont, une échelle est appuyée contre la coque. Elle atteint juste le livet, rien ne la retient en haut et la dernière étape consiste à enjamber le bord à la main.",
  "image": "nautique/n-echelle",
  "options": [
   "Monter : l’échelle atteint le pont, le passage ne dure que quelques secondes.",
   "Différer : échelle immobilisée, dépassant le point d’arrivée, accès au pont sans enjamber le vide, ou accès équipé prévu par le chantier.",
   "Monter en gardant le harnais clipsé sur le premier élément du pont rencontré."
  ],
  "answer": 1,
  "reason": "Le passage échelle-pont est une zone de chute à part entière. L’échelle doit être stable, retenue et dépasser le point d’arrivée pour offrir une prise sûre. Un harnais raccordé à un élément non validé ne remplace pas un accès sûr. Repères : R. 4323-63 (l’échelle n’est pas un poste de travail) et R. 4323-84 (échelle fixée ou stabilisée).",
  "checks": [
   "Nommer le dénivelé et la zone de réception sous l’échelle.",
   "Vérifier immobilisation, pied d’appui et dépassement de l’échelle.",
   "Chercher un accès plus sûr (plateforme, passerelle, escalier de chantier).",
   "Décider qui contrôle l’accès avant la prise de poste."
  ],
  "variant": "Le chantier dispose d’une passerelle avec garde-corps jusqu’au pont : l’échelle n’a plus lieu d’être utilisée pour cet accès. Valeurs et situation d’exercice, sans lien avec un poste réel.",
  "source": "nautique"
 },
 {
  "id": "n-trappe",
  "tag": "Protéger",
  "title": "Une trappe ouverte, un ruban autour",
  "scene": "Une écoutille de pont reste ouverte pour une intervention à l’intérieur de la coque. Un ruban de balisage est tendu autour, mais le cheminement du personnel passe à côté et la zone est encombrée de câbles.",
  "image": "nautique/n-trappe",
  "options": [
   "Conserver le ruban : tout le monde sait que la trappe est ouverte.",
   "Laisser la trappe ouverte et demander à chacun de surveiller où il met les pieds.",
   "Condamner l’ouverture : protection rigide ou garde-corps autour, cheminement dégagé, signalisation en complément."
  ],
  "answer": 2,
  "reason": "Un balisage informe mais n’empêche pas de tomber. Pour une ouverture dans un plancher ou un pont, la protection doit être matérielle (protection collective) ; la signalisation vient en complément. Repères : R. 4323-59 et R. 4323-62 (garde-corps ou équivalent ; priorité à la protection collective).",
  "checks": [
   "Estimer la hauteur de chute à l’intérieur de la coque.",
   "Repérer qui passe et dans quelles conditions de visibilité.",
   "Prévoir une protection rigide ou un garde-corps temporaire.",
   "Vérifier qui peut retirer la protection, et quand."
  ],
  "variant": "L’intervention est terminée et la trappe est refermée et verrouillée : le risque disparaît et la protection temporaire peut être retirée, sur décision du responsable.",
  "source": "nautique"
 },
 {
  "id": "n-mat",
  "tag": "Arbitrer",
  "title": "Monter au mât avec la drisse",
  "scene": "Une vérification est demandée en tête de mât. Un collègue propose de se faire hisser par une drisse, avec un harnais raccordé à cette seule drisse. Aucun dispositif dédié, aucun mode opératoire, personne de formé au secours en hauteur n’est présent.",
  "image": "nautique/n-mat",
  "options": [
   "Différer : intervention au mât avec dispositif et mode opératoire dédiés, deux liaisons indépendantes, personnel formé et plan de secours.",
   "Accepter : la drisse est solide, un collègue tient l’autre extrémité.",
   "Faire hisser, puis ajouter une longe sur le mât une fois en haut."
  ],
  "answer": 0,
  "reason": "Une drisse isolée n’est ni un équipement dimensionné pour supporter une personne ni un second système indépendant. Le travail au mât exige un dispositif conçu pour cet usage, un mode opératoire et un secours organisé avant de monter. Repères : R. 4323-61 (arrêt de chute, jamais seul, notice des ancrages) et R. 4323-104 (formation aux EPI antichute).",
  "checks": [
   "Identifier le dispositif prévu pour l’accès au mât par le chantier.",
   "Vérifier l’indépendance des liaisons et le point d’ancrage utilisé.",
   "Désigner l’équipe de secours et le moyen de descente.",
   "Refuser l’improvisation : un doute impose d’arrêter."
  ],
  "variant": "Le chantier dispose d’un moyen d’accès au mât validé et d’une personne formée au sauvetage : l’intervention peut être préparée, sous consigne écrite et selon la notice du matériel. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-quai",
  "tag": "Choisir",
  "title": "Au bord du quai, l’eau en dessous",
  "scene": "Un travail est prévu sur un ponton de manutention, bord libre, sans garde-corps. Le technicien est seul. Un gilet de sauvetage est disponible, ainsi qu’un harnais antichute, mais aucun point d’ancrage n’est identifié et aucun moyen de récupération n’est prévu.",
  "image": "nautique/n-quai",
  "options": [
   "Porter le gilet et travailler : en cas de chute, il flotte.",
   "Se clipser au premier taquet : cela suffit à arrêter la chute.",
   "Empêcher d’atteindre le bord (garde-corps, retenue sur ancrage validé), ne pas travailler seul, prévoir un moyen de récupération."
  ],
  "answer": 2,
  "reason": "Le premier objectif est d’empêcher la chute, puis d’organiser la récupération. Un gilet ne remplace pas la protection de bord. Un taquet n’est pas un ancrage tant qu’il n’est pas validé pour cet usage, et un technicien seul n’a personne pour alerter ou secourir. Repères : R. 4323-61 (jamais seul, notice) et R. 4323-68 (météo et environnement du poste).",
  "checks": [
   "Définir la zone de bord interdite sans protection.",
   "Vérifier la compatibilité entre gilet et harnais selon les notices.",
   "Identifier un ancrage validé et ses limites.",
   "Prévoir présence d’un tiers, alerte, bouée ou échelle de quai."
  ],
  "variant": "Un garde-corps provisoire est posé sur le ponton et un second salarié reste en vigilance : le travail peut être préparé sans arrêt de chute individuel. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-echafaudage",
  "tag": "Contrôler",
  "title": "Un échafaudage autour de la coque",
  "scene": "Un échafaudage entoure une coque pour travailler sur la ligne de flottaison. Un garde-corps est absent sur un niveau, une trappe est manquante et aucune trace de vérification n’est affichée. Le chef d’équipe dit que les harnais suffiront.",
  "image": "nautique/n-echafaudage",
  "options": [
   "Ne pas utiliser : exiger garde-corps complets, trappes, vérification affichée, puis utiliser selon la consigne.",
   "Monter avec le harnais raccordé à la structure de l’échafaudage.",
   "Monter et travailler sur la partie complète, sans signaler la zone incomplète."
  ],
  "answer": 0,
  "reason": "Un échafaudage incomplet n’est pas un poste de travail sûr et le harnais ne compense pas une protection collective manquante. Le raccordement à la structure n’est possible que si la notice du montage l’autorise. Repères : R. 4323-77 (protections collectives des côtés extérieurs) et R. 4323-69 (montage par du personnel formé).",
  "checks": [
   "Repérer ce qui manque : garde-corps, plinthes, trappes, accès.",
   "Chercher la trace de la dernière vérification.",
   "Signaler et condamner la zone incomplète.",
   "Faire corriger avant toute utilisation, puis reprendre la décision."
  ],
  "variant": "La vérification est affichée, le montage est complet et la notice permet l’ancrage : le harnais peut devenir un complément selon la consigne. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-ancrage",
  "tag": "Identifier",
  "title": "Quel point sur le bateau pour s’ancrer ?",
  "scene": "Un technicien doit travailler à l’avant d’un pont incliné. Il propose de raccorder sa longe à un chandelier, puis à un taquet. Aucun point d’ancrage n’est repéré, aucune notice, aucune donnée de résistance n’est disponible.",
  "image": "nautique/n-ancrage",
  "options": [
   "Utiliser le taquet : il est vissé au pont.",
   "Ne pas ancrer sur ces éléments : repérer un point validé ou un dispositif dédié avec sa notice, sinon différer.",
   "Utiliser le chandelier, plus haut, donc plus sûr."
  ],
  "answer": 1,
  "reason": "Un équipement de bord n’est pas un ancrage tant que sa résistance et son usage ne sont pas établis. Chandeliers et taquets ne sont pas conçus par défaut pour retenir une chute. L’ancrage se choisit avec la notice et une personne compétente. Repères : R. 4323-61 (notice des points d’ancrage) et R. 4323-99 à 103 (vérification des EPI).",
  "checks": [
   "Demander la notice ou la consigne du chantier sur les ancrages.",
   "Évaluer la direction d’effort et le tirant d’air.",
   "Lister les éléments exclus par défaut.",
   "Décider qui valide le point avant utilisation."
  ],
  "variant": "Un point d’ancrage dédié, marqué et accompagné de sa notice existe sur le pont : l’ancrage peut être préparé avec le tirant d’air et le secours. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-moule",
  "tag": "Accéder",
  "title": "Au bord du moule, sur un escabeau",
  "scene": "Dans cet énoncé fictif, un opérateur doit poser le film plastique et les tuyaux d’infusion au centre d’un grand moule de coque. Il monte sur un escabeau posé sur un sol irrégulier, où la résine durcie a formé des bosses, et se penche au-dessus du moule. Aucune plate-forme n’est en place le long du bord.",
  "image": "nautique/n-moule",
  "options": [
   "Continuer : un escabeau suffit pour quelques minutes de travail.",
   "Caler l’escabeau avec un panneau de contreplaqué et continuer.",
   "Différer : poste de travail stable le long du moule (plate-forme ou passerelle avec protections de bord), sol d’appui vérifié ; l’escabeau ne sert qu’à accéder."
  ],
  "answer": 2,
  "reason": "L’escabeau n’est pas un poste de travail : l’exception demande une protection collective impossible, ou un risque faible, un travail bref et non répétitif. Le sol irrégulier compromet la stabilité et un calage de fortune ne la démontre pas. Le poste doit être stable et protégé côté vide. Repères : R. 4323-63, R. 4323-84 et R. 4323-58.",
  "checks": [
   "Nommer la hauteur du bord et le vide à l’intérieur du moule.",
   "Vérifier l’état et l’horizontalité du sol d’appui.",
   "Chercher un poste stable le long du moule : plate-forme, passerelle, garde-corps.",
   "Décider qui valide le poste avant la prise de poste."
  ],
  "variant": "Une plate-forme avec garde-corps et plinthe longe le moule, sur un sol vérifié : le travail peut être préparé et l’escabeau n’est plus qu’un moyen d’accès. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-pontage",
  "tag": "Protéger",
  "title": "Entre deux coques, avant la pose du pont",
  "scene": "Avant la pose du pont, deux coques sont reliées par une structure et une passerelle. Un opérateur doit stratifier un joint depuis le dessus de cette structure. Les coques sont ouvertes vers l’intérieur, aucun garde-corps ni filet n’est installé et personne ne l’accompagne.",
  "image": "nautique/n-pontage",
  "options": [
   "Différer : protection collective avant de passer (garde-corps, plate-forme équipée ou dispositif de recueil souple), accès balisé, travail à deux.",
   "Passer avec précaution : la structure est large et le trajet est court.",
   "Se raccorder avec un harnais à la structure en cours d’assemblage."
  ],
  "answer": 0,
  "reason": "Une ouverture vers l’intérieur d’une coque est une zone de chute à part entière : la priorité va à la protection collective, installée avant l’intervention. Un harnais raccordé à une structure encore en assemblage suppose un ancrage dont ni la résistance ni la notice ne sont établies, et le travailleur ne doit pas rester seul. Repères : R. 4323-59, R. 4323-60, R. 4323-62 et R. 4323-61.",
  "checks": [
   "Estimer la hauteur de chute et la nature du sol en dessous.",
   "Repérer les ouvertures et les bords libres sur le trajet.",
   "Prévoir garde-corps, plate-forme équipée ou filet avant le passage.",
   "Organiser la présence d’un second opérateur et du secours."
  ],
  "variant": "Un garde-corps provisoire est posé sur la passerelle et les ouvertures sont condamnées : le travail peut être préparé, sous consigne écrite. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-toit",
  "tag": "Arbitrer",
  "title": "Sur le toit du bateau",
  "scene": "Un opérateur doit intervenir sur le toit d’un catamaran, dans un atelier, pour poser un équipement. La surface est lisse, les bords sont libres et l’on ne voit aucun point d’ancrage dédié. Un collègue propose de raccorder le harnais à un rail de la cabine, sans notice.",
  "image": "nautique/n-toit",
  "options": [
   "Monter : la surface est plate et un harnais est porté.",
   "Différer : plate-forme ou échafaudage avec garde-corps jusqu’au toit, ou nacelle conduite par une personne autorisée ; ancrage dédié avec notice seulement si aucune protection collective n’est possible.",
   "Travailler à genoux, loin du bord, sans autre équipement."
  ],
  "answer": 1,
  "reason": "Le toit d’un bateau est un plan de travail en hauteur : la protection collective passe avant l’EPI. Un rail ou une pièce de cabine n’est pas un ancrage sans donnée de résistance ni notice, et l’arrêt de chute n’est admis que lorsque la protection collective est impossible. Rester loin du bord n’assure rien en cas de glissade. Repères : R. 4323-62, R. 4323-61 et R. 4323-68.",
  "checks": [
   "Nommer la hauteur depuis le sol de l’atelier et la surface en dessous.",
   "Comparer plate-forme, échafaudage et nacelle.",
   "Chercher un point dédié avec notice, sinon renoncer à l’ancrage.",
   "Vérifier la glissance de la surface et la météo si l’intervention est en extérieur."
  ],
  "variant": "Pour un refit chez un client (par exemple la pose de panneaux solaires), le bateau est celui d’un tiers : relever l’accès, la hauteur et les points dédiés avant d’intervenir. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-grue",
  "tag": "Choisir",
  "title": "Un bateau grué au bord du quai",
  "scene": "Un bateau est mis à l’eau : suspendu à une grue, il passe par-dessus le bord du quai. Un opérateur tient à la main un bout fixé à un angle de la coque pour le stabiliser. Le quai n’a pas de garde-corps, la brise se lève et il se tient au bord.",
  "image": "nautique/n-grue",
  "options": [
   "Continuer en enroulant le bout autour de la main pour mieux le retenir.",
   "Continuer : un seul opérateur suffit tant que la charge est stable.",
   "Suspendre l’opération si le vent dépasse la limite de la notice ; consigne écrite : bouts tenus à distance du bord, personne sous la charge, communication avec le grutier, gilet selon la notice."
  ],
  "answer": 2,
  "reason": "Une charge suspendue stabilisée à la main place l’opérateur au bord libre d’un quai, exposé à la chute à l’eau et à l’entraînement par le bout. Le vent est une condition à surveiller et peut imposer l’arrêt ; la manœuvre se règle par une consigne écrite, la notice de l’appareil de levage et sa vérification périodique. Un bout ne s’enroule jamais autour de la main. Repères : R. 4323-68 (conditions météorologiques) et arrêté du 1er mars 2004 (vérification des appareils de levage).",
  "checks": [
   "Relever la vitesse de vent admise par la notice de l’appareil.",
   "Définir la zone interdite sous la charge et le long du bord libre.",
   "Prévoir un moyen d’alerte et un moyen de sortir de l’eau.",
   "Décider qui dirige la manœuvre et comment elle s’arrête."
  ],
  "variant": "Des bouts de manœuvre longs permettent de rester à distance du bord, la zone est balisée et la consigne écrite fixe le vent limite : la manœuvre peut être préparée. Hypothèse d’exercice.",
  "source": "nautique"
 },
 {
  "id": "n-visite",
  "tag": "Contrôler",
  "title": "Une visite guidée sous un échafaudage",
  "scene": "Pendant une visite de groupe, le parcours passe sous un échafaudage où deux opérateurs travaillent au deuxième niveau. Un outil est posé au bord du plancher, sans plinthe, et la zone n’est pas balisée. Le guide propose de passer vite.",
  "image": "nautique/n-visite",
  "options": [
   "Modifier le parcours ou neutraliser la zone sous le poste ; plinthes, filets ou bâches contre les chutes d’objets ; visite et activité coordonnées à l’avance.",
   "Passer vite : un casque suffit pour traverser la zone.",
   "Demander aux opérateurs de ranger leurs outils pendant le passage et laisser le parcours inchangé."
  ],
  "answer": 0,
  "reason": "Les visiteurs ne connaissent pas les risques du poste et la chute d’un objet reste possible tant que le plancher n’a ni plinthe ni protection. La protection est matérielle (plinthe, filet, zone neutralisée) et la coactivité se prévoit avant la visite, pas pendant. Repères : R. 4323-59 (plinthe de butée) et INRS ED 6195, fiche échafaudage de pied (point de contrôle sur la chute d’objets).",
  "checks": [
   "Repérer la zone sous le poste et le parcours des visiteurs.",
   "Vérifier plinthes, filets et rangement des outils.",
   "Décider qui peut modifier le parcours, et qui l’annonce.",
   "Prévoir la coordination entre la production et le guide avant la visite."
  ],
  "variant": "Le parcours contourne l’échafaudage et la zone sous le poste est balisée et neutralisée : la visite peut être préparée. Hypothèse d’exercice.",
  "source": "nautique"
 }
];
