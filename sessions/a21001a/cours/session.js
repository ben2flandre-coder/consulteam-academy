'use strict';
// Adaptation de la base pour la session A21001A (habilitation BF-HF) : aucune modification du support de base.
document.head.insertAdjacentHTML('beforeend','<style>@media(max-width:720px){header button{position:static;margin-left:auto}header div{order:2}header button{order:3}aside nav{max-height:210px;overflow:auto}}</style>');
(function(){const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
D.questions.forEach(q=>{const good=q.options[q.correct];const fixed=q.options.findIndex(o=>/toutes les|aucune des|ci-dessus/i.test(o));if(fixed>=0)return;q.options=sh(q.options.slice());q.correct=q.options.indexOf(good)})})();
const pzHome=home,pzCasesPage=cases;
D.sources.push(['INRS · Opérations sur les installations électriques (mise à jour du 20/05/2022)','https://www.inrs.fr/risques/electriques/operations-installations.html','Symbole F : travaux en fouilles dans l’environnement de canalisations isolées ; BF-HF ne dispense pas de l’AIPR.']);
D.sources.push(['INRS · Travail & Sécurité n° 871 (juin 2025)','https://web4d.proto.inrs.fr/dam/inrs/CataloguePapier/TS/TI-TS871page12.pdf','Zone d’approche prudente de 0,50 m autour des canalisations isolées enterrées.']);
const pzCases=[
 ['Câble dans la fouille','En terrassant à la main, un exécutant découvre un câble rouge à 40 cm sous le niveau prévu.','Arrêter, ne pas toucher, prévenir le chargé de chantier. Le câble est présumé sous tension ; l’opération suivante (dégagement, identification) n’est faite que par une personne habilitée BF ou HF selon le domaine, sur instructions.',3],
 ['Isolant arraché','Un godet a raclé un câble : la gaine est ouverte, l’âme est visible.','Arrêter les engins, écarter tout le monde, alerter l’exploitant avec le numéro du récépissé, baliser. La canalisation est traitée comme un conducteur nu.',8],
 ['Fourreau à ouvrir','Le chargé de chantier doit savoir si un fourreau contient un câble électrique.','Ouverture du fourreau à la seule fin d’identifier son contenu, par une personne habilitée, avec un outillage adapté et sans endommager le câble.',3],
 ['Câble qui gêne','Un câble passe au milieu de la tranchée prévue.','Ripage provisoire et limité possible dans le cadre BF-HF, sans déplacement définitif ; tout déplacement définitif relève de l’exploitant.',3]
];
cases=function(){pzCasesPage();main.insertAdjacentHTML('beforeend',`<section class="card"><p class="eyebrow">COMPLÉMENTS DE SESSION</p><h2>Cas travaux en fouilles (BF-HF)</h2><div class="grid">${pzCases.map(([t,s,a,m])=>`<article class="card"><b>${E(t)}</b><p>${E(s)}</p><details><summary>Décision et justification</summary><p>${E(a)}</p></details></article>`).join('')}</div></section>`)};
const pzLinks=()=>`<div class="row"><a class="button primary" href="../parcours.html">Parcours BF-HF</a><a class="button" href="../evaluation.html">Évaluation BF-HF</a><a class="button" href="../secours.html">Secours</a><a class="button" href="../">Accueil de session</a></div>`;
home=function(){pzHome();main.insertAdjacentHTML('afterbegin',`<section class="card"><p class="eyebrow">SOCLE COMMUN ET AUTRES NIVEAUX</p><h2>Le socle de l’habilitation électrique</h2><p>Ce cours rassemble le socle commun (danger électrique, rôles, zones, conduite à tenir) et les autres niveaux d’habilitation (B0, H0, H0V, BS, BE Manœuvre). Il complète la journée BF-HF : il ne la remplace pas, et les symboles qui vous concernent sont ceux de votre titre.</p>${pzLinks()}</section>`)};
['gate','lightbox'].forEach(n=>{const sc=document.createElement('script');sc.src='../assets/'+n+'.js';document.head.appendChild(sc)});
trainer=function(){main.innerHTML=heading('ACCÈS RÉSERVÉ','Espace formateur','L’espace formateur de la session est sur le site BF-HF.')+'<section class="card"><p>Déroulé, mises en situation, grilles et corrigés : <a class="button primary" href="../formateur.html">Ouvrir l’espace formateur</a></p></section>'};
render();
