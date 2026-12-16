# Contrôles A260H4A — 19 octobre 2026
| Contrôle | Résultat |
|---|---|
| 5 pages rendues (Chromium, 1280 px et 390 px) | Aucune erreur JavaScript propre au support |
| Débordement horizontal mobile | Aucun après correction (tableaux défilables) |
| Évaluation : 37 questions | Jeu de réponses attendues : 37/37 ; question d'ordre testée |
| Galerie | 17 images déposées avec bandeau « non validée »  ; 0 image cassée (contrôle Chromium, serveur local) |
| Données nominatives | Aucune |
Limite : le chargement du manifeste de la galerie échoue en ouverture directe de fichier ; servir par HTTP (GitHub Pages ou serveur local).

## Passe du 19/10/2026 (cours de base + compléments)
- Cours chargé par HTTP (Chromium) : 14 vues parcourues sans erreur JavaScript ni ressource en erreur ; aucune mention « DGA/Toulon » dans les pages de session.
- Carte « session » sur l'accueil du cours, cas H0V B2V BR BC ajoutés à la page des cas, médiathèque dans la galerie du cours (26 visuels, 0 cassé).
- Ordre des réponses mélangé : le questionnaire de base avait 26 réponses justes sur 32 en position B ; après mélange, répartition variable à chaque chargement (contrôlé).
- Espace formateur du cours verrouillé par code.
- Médiathèque : 3 planches d'ensemble, 15 extraits, 8 illustrations HD schématiques, toutes avec avertissement de non-validation ; la planche des zones reste à refaire.

## Médiathèque intégrée (19/10/2026)
- `mediatheque/` : 26 médias, 26 fiches, 12 scénarios, projection, cahier apprenant : toutes les pages s'ouvrent sans erreur ni ressource manquante (Chromium, HTTP).
- Galerie du site et galerie du cours : 26 visuels chargés, aucun cassé, pas de débordement mobile.
- Anciennes maquettes retirées de la galerie (voir `REGISTRE-SOURCES.md`).
- Relecture indépendante des SVG et des corrigés : non réalisée.

## Lot panneaux/images et tri des scénarios (19/10/2026)
- Galerie du site et du cours : 40 visuels (24 schémas, 2 + 6 images, 8 panneaux), aucun cassé, aucune erreur JavaScript, pas de débordement mobile.
- Scénarios : 11 conservés (C12 supprimé, C04 reformulé) ; liens internes de la médiathèque revérifiés.

## Confirmations (19/10/2026, suite)
- Parcours et évaluation recalés sur l'arrêté du 9 juillet 2013 (zone jusqu'à 3 m ; BT : voisinage renforcé 0,30 m) et sur la page INRS « Opérations sur les installations électriques » (BR consigne pour son compte). Évaluation : jeu de réponses attendues 37/37 avec ordre mélangé.

## Contrôles du 19 octobre (accès, agrandissement, évaluation)
- Espace formateur : 34 pages chiffrées (AES-GCM, clé dérivée de l’e-mail et du code par PBKDF2). Mauvais code refusé ; bon code accepté ; navigation entre pages formateur sans ressaisie dans la session. Protection côté navigateur : elle écarte les lecteurs occasionnels, elle ne remplace pas un serveur authentifié.
- Agrandissement : galerie, médiathèque et cours (clic, flèches, Échap) testés.
- Mentions « non validé » : retirées des pages apprenants (galerie, cours, SVG, médiathèque) ; le registre des statuts est dans l’espace formateur.
- Évaluation : inscription obligatoire ; correction contrôlée (37/37 si tout juste, 36/37 avec une erreur, 0/37 sans réponse) ; position de la bonne réponse répartie (15/12/9/4 sur les rangs 1 à 4) ; résultat envoyé par e-mail prérempli ou téléchargé, point de collecte automatique possible (`assets/config.json`).

## 19 octobre, lots GPT « affiche corrigée » et « 14 parties »
- Archives lues en entier ; empreintes SHA-256 des 14 PNG vérifiées avant conversion en WebP ; planches 03, 06, 13 relues en plein format.
- Contrôle de fond : consignation dans l’ordre ED 6109 (séparer, condamner, identifier, vérifier l’absence de tension, MALT/CC), rôles B2V/BR/BC conformes à l’ED 6127, aucune cote ni classe inventée. Aucune correction nécessaire.
- Intégration : 15 visuels dans la galerie (55 au total), section « L’affiche en 14 parties » dans la médiathèque, page de corrigés réservée au formateur.
- Logos Consulteam Groupe et Groupe Valto en en-tête, pied de page, médiathèque et écran d’accès formateur.

## Contrôles du 19/10/2026 — red team, animation, consolidation
- Évaluation : 42 questions, correction vérifiée (42/42 sur réponses exactes, 0 sur vide), mailto prérempli, ordre des réponses mélangé.
- Mode animation : 62 diapositives (version de travail 17 remplacée), 0 image cassée, aucune erreur JS, accès par e-mail et code (Chromium headless).
- Pages publiques : aucune mention « non validé », aucun débordement horizontal (bureau et mobile), galerie 55 images, lightbox active.
- Limites : texte de la NF C 18-510 non consulté ; validation du contenu par Anaïs Iversi en attente ; test sur appareil réel et sur le site en ligne à refaire après publication.
- Mode animation : accès par l'accueil, la navigation et la page formateur ; boutons ‹ ›, sommaire déroulant, clavier, balayage tactile ; défilement vertical contrôlé à 1366 et 390 px, sans débordement horizontal ; 45 questions à l'évaluation.

## Dernière analyse red team constructive — 19/10/2026
Améliorations : exercices optionnels signalés en séquence 5 (75 min), préchargement de tous les médias du mode animation, préférence d'affichage des notes mémorisée, bouton d'impression (PDF avec notes), question H0V alignée sur la zone 2.
Points de vigilance, non modifiés : (1) accès formateur : le contenu est chiffré dans le navigateur ; un code court de 6 chiffres, associé à une adresse e-mail connue, résiste mal à une attaque par force brute hors ligne : rallonger le code si la confidentialité des corrigés compte ; (2) le support suppose une connexion Internet en salle : ouvrir le mode animation la veille et prévoir l'impression PDF comme secours ; (3) réception des résultats dépendante de l'envoi par l'apprenant : vérifier la réception avant de partir ; (4) H0V et attestation médicale, titre et date d'attestation du participant : à contrôler sur site ; (5) NF C 18-510 non lue.

## Contrôles du 19/11/2026 — mise au niveau des autres plateformes
- Ajouts : page Secours avec recommandation forte SST ou MAC SST, défi du jour et progression, parcours lisible (objectifs, renvois), bouton secours sur toutes les pages, mode animation et espace formateur re-chiffrés pour A260H4A (accès testé : mauvais code refusé, bon code accepté).
- Mode animation : 66 diapositives, planning aligné sur le livret (17/12 08:30–12:00 et 13:00–16:30, 18/12 08:30–12:00), diapositives propres au site d’une session antérieure retirées, QR codes régénérés vers A260H4A, jalons de fin de jour 1 et de reprise.
- Livret de formation : annexes « Accident : que faire ? » et « Mon parcours : repères et suivi » (35 pages).
- Limites : le moteur de diaporama issu d'une session antérieure n'a pas la barre de renvois (deck-plus) des diaporamas plus récents ; les renvois passent par les QR codes. Symboles de chaque participant à relever sur leur titre en séance.

## 16/12/2026 : alignement sur A260IMA et A260E2A
- Évaluation : inscription obligatoire (prénom, nom, e-mail, service ; espaces seuls refusés) avant l’affichage des questions ; 75 questions tirées au hasard par thème dans une banque de 125 (120 de la banque A260IMA + 5 questions H0V, B0, B1, BE Manœuvre propres à cette session). Contrôlé en navigateur : 75 questions distinctes, deux tirages différents, score sur 75.
- Questions flash et défi du jour : banque portée à 114 questions à réponse unique.
- Codes internes retirés de l’affichage (légendes, textes alternatifs, titres de schémas, pieds de schémas « sources : S.. », panneaux, scénarios, médiathèque, pages formateur chiffrées, notes de l’animateur). Contrôle automatique du texte rendu sur les 64 pages, ordinateur et mobile : aucun code restant hors références normatives (NF C 18-510 A1, A2).
- Outil `equilibrage.html` porté depuis A260IMA ; liens depuis l’accueil, le parcours (séquence 4), le cours, le livret ; diapositive ajoutée au mode animation (séquence 4, avec QR code).
- Pages chiffrées : déchiffrées, nettoyées, rechiffrées avec la même clé (sel de la session) ; aller-retour vérifié sur les 34 pages ; `mediatheque/manifest_sha256.json` recalculé.

## 16/12/2026 · Chantiers CIRCET
- Ajouts : séquence 7 du parcours, carte d’accueil, section 6 du livret (3 pages), 5 diapositives d’animation (72 au total), 6 questions (banque de 131, thème « circet »), 5 schémas vectoriels `mediatheque/svg/circet-*.svg`, galerie (60 visuels).
- Sources : Enedis, annexe 5 « Modalités techniques d’utilisation des supports communs » (23/03/2015) ; arrêté du 9 juillet 2013 ; CSPS télécommunications (juin 2024) ; INRS ED 6127.
- Affiche partie 01 et affiche de synthèse : mention « Exemple agroalimentaire fictif » remplacée par « Exemple fictif » ; en-têtes de la médiathèque publique recalés sur A260H4A · CIRCET.
- Contrôles : 64 pages bureau et mobile (aucun code, débordement, 404 ni erreur JS), 39 routes du cours, évaluation 75 tirées (thème circet présent), pages chiffrées aller-retour OK.

## 16/12/2026 (soir) · Audit CIRCET et intitulés d’évaluation
- Hors-sujet retiré : 11 cas pratiques réécrits en situations télécoms (nœud de raccordement optique, shelter, armoire de rue, groupe électrogène, onduleur et batteries) dans le livret, le cahier, les scénarios, l’animation et les corrigés formateur.
- Visuels : affiches, panneaux et photos d’usine (IA) retirés du parcours, du livret, de l’animation, de l’accueil, de la galerie et de la médiathèque ; remplacés par des schémas vectoriels. Nouveaux : `circet-sources`, `circet-onduleur`, `circet-pluie`, `circet-symboles`, `circet-synthese`. Galerie : 27 schémas.
- Évaluation : 130 intitulés reformulés (phrases courtes, vocabulaire simple, sigles expliqués) ; 5 questions hors sujet (photovoltaïque, logement, domotique, borne de recharge) remplacées par des cas CIRCET. Banque de 131, 75 tirées.
- Tableau « Quel symbole pour quel geste » (H0V, B0, B2V, BR, BC) ajouté au parcours et au livret.
- Contrôles : 64 pages bureau et mobile, 39 routes du cours, évaluation (inscription, 75 tirées), chiffrement aller-retour 34 pages, recherche des termes industriels dans le site et les PDF.
- 16/12/2026 (contrôle QR) : tous les QR codes décodés. Corrigé : QR du dos du livret (pointait vers la session A260BNA) ; ajouté un QR « Séquence 7 · Chantiers CIRCET » sur les 5 diapositives CIRCET. 68 QR de l’animation pointent vers A260H4A.
