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
   "Condamner l’ouverture : protection rigide ou garde-corps autour, cheminement dégagé, signalisation en complément.",
   "Laisser la trappe ouverte et demander à chacun de surveiller où il met les pieds."
  ],
  "answer": 1,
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
   "Accepter : la drisse est solide, un collègue tient l’autre extrémité.",
   "Différer : intervention au mât avec dispositif et mode opératoire dédiés, deux liaisons indépendantes, personnel formé et plan de secours.",
   "Faire hisser, puis ajouter une longe sur le mât une fois en haut."
  ],
  "answer": 1,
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
   "Empêcher d’atteindre le bord (garde-corps, retenue sur ancrage validé), ne pas travailler seul, prévoir un moyen de récupération.",
   "Se clipser au premier taquet : cela suffit à arrêter la chute."
  ],
  "answer": 1,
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
   "Monter avec le harnais raccordé à la structure de l’échafaudage.",
   "Ne pas utiliser : exiger garde-corps complets, trappes, vérification affichée, puis utiliser selon la consigne.",
   "Monter et travailler sur la partie complète, sans signaler la zone incomplète."
  ],
  "answer": 1,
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
 }
];
