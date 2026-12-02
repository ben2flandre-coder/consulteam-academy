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

## Livrets
Livret de formation apprenant : 36 pages, sommaire vérifié, pagination « n / N », annexes « Accident : que faire ? » et « Mon parcours ». Livret du site : 60 pages, sommaire vérifié, pagination « n / N ». Rendu contrôlé page à page (planches).
