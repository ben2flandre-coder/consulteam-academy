"""Contrôle des éditions, liens et questions communes. Ne certifie aucun geste."""
from pathlib import Path
import json,re,subprocess,unicodedata
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
def norm(s):return ''.join(c for c in unicodedata.normalize('NFKD',s).lower() if c.isalnum())
def read(p):return (ROOT/p).read_text(encoding='utf-8')
pdf=PdfReader(str(ROOT/'pdf/livret-formation-a260iva.pdf'))
pdftext=' '.join(p.extract_text() for p in pdf.pages)
book=read('livret.html')
questions=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./js/qcm-data.js');process.stdout.write(JSON.stringify(window.QCM));"],cwd=ROOT,text=True,encoding='utf-8'))
results=[]
def check(label,ok):results.append({'controle':label,'conforme':bool(ok)})
check('Livret PDF : 54 pages',len(pdf.pages)==54)
check('Livret HTML : 54 sections paginées',len(re.findall(r'<section[^>]*class="[^"]*page',book))==54)
check('Couverture PDF et HTML : édition 2.2', 'version 2.2' in pdf.pages[0].extract_text().lower() and 'version 2.2' in book.split('</section>',1)[0].lower())
check('Colophon PDF et HTML : édition 2.2', any(norm('version 2.2 du 4 décembre 2026') in norm(pg.extract_text()) for pg in pdf.pages[-4:]) and 'version 2.2 du 4 décembre 2026' in book.lower())
check('Aucune ancienne édition 2.0 dans le livret courant', not re.search(r'version\s+2\.0',pdftext+' '+book,re.I))
check('Grille individuelle sans mémorisation inter-participants', 'data-save=' not in read('formulaires.html'))
check('Programme : restriction des exercices pour les mineurs conservée', 'exercices pratiques non accessibles aux mineurs' in read('programme.html').lower())
check('Pagination PDF n / 54',all(f'{n} / 54' in pdf.pages[n-1].extract_text() for n in range(2,54)))
check('Dix questions communes',len(questions)==10)
for i,q in enumerate(questions):
 check('QCM '+str(i+1)+' : énoncé présent dans le PDF',norm(q['q']) in norm(pdftext))
 check('QCM '+str(i+1)+' : réponse juste présente dans le PDF',norm(q['o'][q['a']]) in norm(pdftext))
for p in ['index.html','apprenants.html','apprenant.html']:
 check(p+' : libellé courant 54 pages', '54 pages' in read(p) and '28 pages' not in read(p))
check('Cahier chantier : 19 pages dans le livret PDF et 19 sections sur le site',sum('CAHIER CHANTIER NAUTIQUE' in pg.extract_text() for pg in pdf.pages)==19 and len(re.findall(r'<section class="panel" id="c\d+"',read('cahier-chantier.html')))==19)
check('Cahier chantier : lien de menu sur toutes les pages à menu',all('href="cahier-chantier.html"' in read(p) for p in ['index.html','apprenant.html','apprenants.html','nautique.html','fiches.html','decisions.html','programme.html']))
check('80 vues de projection : 70 statiques + 10 QCM',len(re.findall(r'<section[^>]*class="slide\b',read('animation.html')))==70)
check('Source du QCM partagée par cours et projection',all('js/qcm-data.js' in read(p) for p in ['animation.html','apprenant.html']))
check('Périmètre de session inchangé',all('A260IVA' in read(p) for p in ['index.html','programme.html','livret.html']))
report={'date':'2026-11-28','edition':'2.1','resultats':results,'limite':'Contrôle éditorial automatisé ciblé ; la concordance technique complète fait aussi l’objet d’une revue documentaire et la pratique reste soumise au contrôle humain.'}
(ROOT/'qa/coherence-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'controles':len(results),'echecs':[x['controle'] for x in results if not x['conforme']]},ensure_ascii=True))
assert all(x['conforme'] for x in results)

