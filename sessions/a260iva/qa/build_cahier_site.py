"""Génère cahier-chantier.html à partir des pages « Cahier chantier nautique » du livret (même source)."""
from pathlib import Path
from html import escape
import re,sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from livret_content import PAGES
ROOT=Path(__file__).resolve().parents[1]
K='Cahier chantier nautique'
cah=[p for p in PAGES if p['kicker']==K]
assert len(cah)==19
def cell(s):
    s=str(s)
    if s.strip()=='' or set(s.strip())=={'_'}:return '<td><input class="fill-in" type="text" aria-label="À compléter"></td>'
    if s.strip()=='[   ]':return '<td><input type="checkbox" aria-label="Case à cocher"></td>'
    return '<td>'+escape(s)+'</td>'
def block(b):
    t=b['type']
    if t=='p':return '<p>'+b['text']+'</p>'
    if t=='h':return '<h3>'+b['text']+'</h3>'
    if t=='list':return '<ul>'+''.join('<li>'+escape(i)+'</li>' for i in b['items'])+'</ul>'
    if t=='alert':return '<div class="decision-intro"><p>'+escape(b['text'])+'</p></div>'
    if t=='table':return '<div class="tw"><table><thead><tr>'+''.join('<th>'+escape(h)+'</th>' for h in b['headers'])+'</tr></thead><tbody>'+''.join('<tr>'+''.join(cell(c) for c in r)+'</tr>' for r in b['rows'])+'</tbody></table></div>'
    if t=='notes':return '<label class="note-l"><strong>'+escape(b['label'])+'</strong><textarea rows="'+str(min(max(b['lines']//3,2),6))+'" placeholder="Mes notes (non enregistrées)"></textarea></label>'
    if t=='image':return '<figure><img src="'+b['file']+'" alt="'+escape(b['caption'],quote=True)+'" loading="lazy" style="max-width:100%;height:auto"><figcaption>'+escape(b['caption'])+'</figcaption></figure>'
    if t=='link':return '<p><a href="'+escape(b['url'],quote=True)+'" target="_blank" rel="noopener">'+escape(b['text'])+'</a></p>'
    raise ValueError(t)
src=(ROOT/'nautique.html').read_text(encoding='utf-8')
i=src.index('<main id="contenu">');j=src.index('</main>')+len('</main>')
head=src[:i].replace('<title>Chantier nautique · Consulteam Security</title>','<title>Cahier chantier nautique · Consulteam Security</title>').replace('content="Travail en hauteur sur un chantier nautique : accès, pont, mât, coque, quai"','content="Cahier chantier nautique : postes, accès, protections, secours"')
head=head.replace('<a href="nautique.html" aria-current="page">Chantier nautique</a><a href="cahier-chantier.html">Cahier chantier</a>','<a href="nautique.html">Chantier nautique</a><a href="cahier-chantier.html" aria-current="page">Cahier chantier</a>')
tail=src[j:]
tail=re.sub(r'<script src="js/nautique-data\.js[^>]*></script><script>window\.DecisionFile="[^"]*";</script><script src="js/decisions\.js[^>]*></script>','',tail)
assert 'decisions.js' not in tail
nav='<nav class="case-nav" aria-label="Pages du cahier">'+''.join('<a href="#c%d">%d · %s</a>'%(n,n,escape(p['title'].replace('Mon chantier nautique : le cahier','Présentation'))) for n,p in enumerate(cah,1))+'</nav>'
secs=''.join('<section class="panel" id="c%d"><h2>%d · %s</h2><p class="muted">%s</p>%s</section>'%(n,n,escape(p['title']),escape(p['lead']),''.join(block(b) for b in p['blocks'])) for n,p in enumerate(cah,1))
css='<style>.fill-in{width:100%;min-width:5em;border:0;border-bottom:1px solid #9aa9bb;background:transparent;font:inherit;padding:.2em}.note-l{display:block;margin:.8em 0}.note-l textarea{display:block;width:100%;margin-top:.3em;box-sizing:border-box}@media print{.case-nav{display:none}}</style>'
main='<main id="contenu"><span class="eyebrow">Module nautique · chantier naval</span><h1>Cahier : mon chantier nautique</h1><p class="lead">Quinze pages à remplir avec le responsable et mon binôme. Le contenu est le même que dans le livret apprenant ; les notes saisies ici ne sont pas enregistrées.</p>'+nav+secs+'<p class="muted">Énoncés et exemples fictifs ; hauteurs, équipements et procédures du chantier à recueillir auprès du responsable. Articles du Code du travail relus sur code.travail.gouv.fr le 04/12/2026.</p>'+css+'</main>'
(ROOT/'cahier-chantier.html').write_text(head+main+tail,encoding='utf-8')
print('cahier-chantier.html',len(head+main+tail))
