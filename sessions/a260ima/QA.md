# A260IMA — contrôles du 2 décembre 2026

## Technique (Chromium 158, Playwright)
- 18 pages (accueil, parcours, évaluation, flash, galerie, glossaire, ressources, REX, secours, suivre, crédits, livret, cours, médiathèque, cahier, projection, formateur, animation) ouvertes à 1366 px et 375 px : 0 erreur console, 0 ressource en erreur, 0 débordement horizontal (après correctifs du cahier apprenant, de la projection et du formulaire d’accès).
- 1 033 liens et images internes vérifiés (pages publiques et pages chiffrées après déchiffrement) : 0 lien cassé.
- Évaluation : 45 questions (41 à choix unique, 3 à choix multiple, 1 d’ordre) ; ordre des réponses mélangé à chaque chargement ; sur 30 chargements, position de la bonne réponse : 431 / 388 / 361 / 50 (1re / 2e / 3e / 4e).
- Pages chiffrées (34) : ouverture vérifiée avec chacune des deux adresses autorisées et le bon code ; refus avec un mauvais code et avec une autre adresse ; les autres pages formateur s’ouvrent ensuite sans ressaisie.
- QR codes (22 cibles distinctes, 62 occurrences dans le mode animation, 1 au dos du livret) : décodés et régénérés vers les pages de cette session.
- `mediatheque/manifest_sha256.json` recalculé.

## Fuites
Recherche des noms d’autres sessions et clients, des dates d’autres sessions et de la mention de l’ancien nom de la plateforme : 0 occurrence dans les pages publiques, les pages chiffrées après déchiffrement, la médiathèque et les deux livrets PDF. Seul reste le nom technique du dépôt dans les adresses web.

## Contenu
Distances cohérentes (0,30 m en BT ; 3 m jusqu’à 50 kV) dans le parcours, l’évaluation, le glossaire, le livret et le mode animation. Points réglementaires et limites : voir `REGISTRE-SOURCES.md`.

## Adaptation BEEPOZ (2 décembre 2026, 19h30)
Site beepoz.fr lu le 02/12/2026 : électricité générale (neuf, rénovation, mise en service, mise en conformité, dépannage), domotique, bornes de recharge, photovoltaïque (RGE QualiPV36 et QualiPV500), négociation de contrats d’énergie. Ajouts : séquence 7 « Sur vos chantiers BEEPOZ » (parcours et livret, chapitre 7), 8 cas du cours réécrits sur ces chantiers, 5 questions d’évaluation remplacées (rappels H0V, B0, B1, BE Manœuvre, H0V HT) par des cas BEEPOZ : composition inchangée (41 / 3 / 1). Visuels : 6 schémas vectoriels BZ01 à BZ06 dessinés (pas d’images générées), intégrés au parcours, à la galerie et au livret. Contrôles : 45 questions affichées, séquence 7 présente, cas visibles, 0 erreur console, 0 débordement à 1366 et 375 px, 0 fuite ; sommaires des deux livrets recalculés et vérifiés.


## Illustrations dessinées BEEPOZ (2 décembre 2026, 21h, retirées à 21h20)
Six scènes dessinées IL01 à IL06 essayées puis retirées à la demande de Benoît : on garde les schémas BZ01 à BZ06. Les fichiers restent dans `mediatheque/svg` (non utilisés). Essai d’images réalistes générées : style jugé bon, trop d’erreurs de gestes, abandonné. Conservé : textes alternatifs des schémas BZ du parcours corrigés (titre et légende séparés). Livrets revenus à 38 et 65 pages.

## Livrets
Livret de formation apprenant : 38 pages, sommaire vérifié, pagination « n / N », annexes « Accident : que faire ? » et « Mon parcours ». Livret du site : 65 pages, sommaire vérifié, pagination « n / N ». Rendu contrôlé page à page (planches).

## Contrôle red team (2 décembre 2026, 21h30)
Exploration de toutes les pages et fichiers liés depuis l’accueil (173) : 0 lien cassé, 0 image cassée, 0 erreur JavaScript, 0 nom d’une autre session ou d’un autre client, aucune mention « Consulteam Academy » visible (seule l’adresse du site dans le lien du QR code). Pages à 1366 et 375 px : 0 débordement. Galerie 61 visuels, accueil « 61 visuels » et « 7 séquences » cohérents. Livrets PDF (38 et 65 pages) relus : aucun nom interdit. Manifeste `mediatheque/manifest_sha256.json` complété : il couvre désormais les 152 fichiers de la médiathèque (38 manquaient) ; toutes les empreintes vérifiées. Pages chiffrées inchangées depuis leur dernier contrôle (commit 025986b).

## Mise à jour du 16 décembre 2026 (Chromium headless, Playwright)
- Évaluation : banque de 120 questions (45 d’origine + 75 reprises d’une banque Consulteam sourcée, relues : références internes retirées, questions d’autres métiers écartées). Chaque passage tire 75 questions au prorata des thèmes (BR et appareillage 18, consignation et VAT 17, danger 13, titre et rôles 11, secours 7, zones 5, équilibrage 4), dans un ordre aléatoire ; ordre des réponses mélangé. Sur 5 tirages : 75 questions distinctes à chaque fois ; deux tirages ont 49 questions en commun. Réponses toutes justes : 75 / 75. Inscription : un champ rempli d’espaces est refusé, l’évaluation reste masquée.
- Légendes et textes alternatifs du parcours, du livret HTML, de l’accueil et de la galerie : codes internes (PN07, V22, BZ01, « Partie 03 ») retirés de l’affichage ; données de la galerie inchangées.
- Nouvelle page `equilibrage.html` : simulateur (8 circuits, choix L1/L2/L3), barres et diagramme des courants animés, méthode pas à pas animée, calcul, gestes terrain, limites, 4 questions. Valeurs vérifiées : départ 42/18/16 A → moyenne 25,33 A, écart 16,67 A, 65,8 %, neutre 25,1 A ; après la méthode 24/26/26 A → 5,3 %, neutre 2,0 A. 1366 et 375 px, thème clair et sombre : 0 erreur JavaScript, 0 débordement. Lien depuis l’accueil et la séquence 7 du parcours.
- Non fait : livrets PDF non régénérés ; pages chiffrées (formateur, animation) non modifiées.

## Visuels sans codes internes (16 décembre 2026, 8h30)
- 30 schémas vectoriels (V01 à V24, BZ01 à BZ06) : code retiré du titre dessiné dans l’image ; mention « Références S01, S04. » retirée du pied de schéma (24 fichiers). Les sources restent dans `REGISTRE-SOURCES.md` et la médiathèque formateur.
- 8 panneaux PN01 à PN08 : pied de page « PN07 · S01, S09 · date » masqué (zone blanche), reste du panneau inchangé.
- `mediatheque/manifest_sha256.json` recalculé (38 empreintes mises à jour, 152 fichiers).
- Contrôle : accueil, parcours, galerie, livret, évaluation, équilibrage, suivre, cours ouverts sans erreur ni ressource manquante.
