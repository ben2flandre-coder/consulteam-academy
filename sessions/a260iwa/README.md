# Version 2.1 — consolidation du 28/11/2026

Pleine largeur à l’écran, menu Pilotage avec reprise de la dernière vue, 15 variantes de schémas pour projection et comparaison géométrique animée. Quinze points du benchmark traités dans les contenus et outils ; six cas avec justification, dossiers d’observation, grille observable, 15 schémas originaux et diaporama de 70 vues statiques + 10 questions. Livret commun HTML/PDF : 57 pages A4 portrait. Cahier « Mon chantier nautique » : 19 pages du livret (pages 26 à 44), reprises à l’identique sur `cahier-chantier.html` (généré par `qa/build_cahier_site.py`). Voir [matrice](qa/PLAN-2.0.md) et [recette finale](qa/RECETTE-2.1.md). Correctifs de clôture : édition du livret harmonisée, prérequis SECU37 complets, grille sans restauration à la visite suivante et valeurs complètes préparées pour l’impression. Les validations matérielles et les visas humains restent distincts de la recette numérique.

# Session a260iwa — Travail en hauteur / port du harnais (SECU37)

Session **A260IWA** · mardi 8 décembre 2026 · 8 h 30–12 h / 13 h–16 h 30 (7 h) · Grand Large Yachting Méditerranée Outremer, 726 avenue Robert Fages, 34280 La Grande Motte.

| Page | Usage | Diffusion |
|---|---|---|
| `index.html` | Hub | formateur |
| `animation.html` | Diaporama plein écran (notes, chrono, QCM, calculateurs) | formateur / projection |
| `apprenant.html` | Support participant | apprenants |
| `programme.html` | Programme SECU37 (texte + PDF) | tous |
| `noeuds.html` | Fiches nœuds et grille d'observation | apprenants |
| `formulaires.html` | Émargement, ouverture de zone, grille, bilan, évaluation, attestation | formateur (imprimable) |
| `formateur.html` | Déroulé, corrigés, vigilance | **formateur uniquement** |

Diffuser uniquement les liens des pages concernées, jamais celui du dépôt.
Les visuels d’équipements sont générés (non contractuels) : à remplacer par des photos réelles. Les nœuds sont dessinés d’après un trajet de corde calculé et contrôlé (test automatique) ; cabestan, demi-cabestan et mule : démonstration sur corde réelle.


## Historique et traçabilité
Version **1.9 du 27/11/2026** : photos et planche libres créditées, séquence photographique cabestan, commandes de lecture et pause immédiate, livret apprenant A4 portrait standardisé de 28 pages. Sources communes HTML/PDF : `qa/livret_content.py` et `qa/build_livret.py` ; dépendances ReportLab, Pillow, pypdf et pypdfium2.

Version **1.8 du 27/11/2026** : correction des résumés R.4323-61 et R.4224-15, du délai des vérifications de l’arrêté du 19 mars 1993, des repères du tirant d’air et des consignes après suspension. Comparateur de distances selon la notice, saisies contrôlées, parcours participant conservé, stockage séparé par session, onglets accessibles au clavier, impression individuelle des formulaires, QR codes dimensionnés avec un viewBox. Livret révisé dans `pdf/` (ancienne génération depuis les HTML, remplacée en 1.9 par le contenu éditorial commun).

Recette et limites : [qa/RECETTE-1.8.md](qa/RECETTE-1.8.md). Cette reprise concerne **A260IWA** ; les autres sessions ne sont pas modifiées.

Version 1.7 du 27/11/2026 (revue critique : nœuds redessinés sous la forme des manuels, images générées de nœuds retirées, fiches, vidéos et références corrigées). Version 1.6 du 23/11/2026 (planches pas à pas dessinées, étapes alignées sur les fiches). Version 1.5 du 21/11/2026 (animations de nœuds, retrait de la photo du huit sur anneau). Version 1.4 du 21/11/2026 (page Nœuds : choix par usage, recherche, mode étape par étape). Version 1.3 du 20/11/2026 (reprise pour A260IWA : 9 participants, Grand Large Yachting Méditerranée Outremer, commande A260IWA-21760). Voir `tracabilite.html` (historique, sources, rapprochement des illustrations, validation Consulteam en attente). Horaires : 8 h 30–12 h / 13 h–16 h 30 (convocation Consulteam) ; déroulé formateur et mode animation recalés.


## Livret et médias 1.9

- `livret.html` : lecture mobile et version imprimable ; `pdf/livret-formation-a260iwa.pdf` : fichier de diffusion de référence.
- Présentation alignée sur `consulteam-supports/pdf/261537b/livret-formation-261537b.pdf` et la trame éditoriale de `sessions/a260h4a/livret.html`. Couverture bleu nuit/ambre, quatrième de couverture et QR participant, pagination n / N.
- `assets/img/noeuds-libres/credits.json` et `credits-noeuds.html` : origine, auteur et licence des 13 médias intégrés. Les six vues du cabestan sont une préparation à plat ; elles ne simulent pas le nouage sur une barre.
- Les tracés géométriques montrent un parcours ouvert ; les photos de référence ne valident aucun système antichute.

Recette de la version 1.9 : [qa/RECETTE-1.9.md](qa/RECETTE-1.9.md).


Répertoire des dispositifs d’arrêt des chutes et de sécurisation : `complements.html#repertoire` (tableau, fiches EN 353, 354, 355, 358, 360, 361, 362, 363, 795, schémas originaux `assets/svg/antichute-mobile-vertical.svg`, `enrouleur-cone.svg`, `ligne-de-vie-fleche.svg`, `ancrages-en795.svg`) et pages « Répertoire des dispositifs · 1/2 et 2/2 » du livret (57 pages), puis page « Répertoire · retenue, maintien et corde » (longe de retenue, GRILLON, stop-chute, accès sur cordes). Source unique : tableaux repris de `complements.html` dans `qa/livret_content.py`.
