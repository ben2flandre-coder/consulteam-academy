"""Livret du site : version imprimable des pages du site apprenant (A4), charte du livret apprenant."""
import asyncio,io,os,sys,re
from pathlib import Path
from playwright.async_api import async_playwright
from pypdf import PdfReader,PdfWriter
import pymupdf
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderPDF
LOW=sys.argv[1];CODE=LOW.upper();DAY=sys.argv[2];ROOT=Path(sys.argv[3])
URL=f'https://ben2flandre-coder.github.io/consulteam-academy/sessions/{LOW}/'
FONT=Path(os.environ.get('LIVRET_FONT_DIR','C:/Windows/Fonts'))
for n,f in [('Sans','segoeui.ttf'),('SansB','segoeuib.ttf'),('Serif','georgia.ttf'),('SerifI','georgiai.ttf')]:pdfmetrics.registerFont(TTFont(n,str(FONT/f)))
NAVY=colors.HexColor('#102c53');AMBER=colors.HexColor('#f6b63d');MUTED=colors.HexColor('#5a6b7e');BLUE=colors.HexColor('#0b68ae');INK=colors.HexColor('#1b2a3c')
W,H=A4
PAGES=[('apprenants.html','Travail en hauteur Port du harnais'),('apprenant.html','Travailler en hauteur avec méthode'),('programme.html','Travail en hauteur – port du harnais'),('nautique.html','Travailler en hauteur sur un chantier nautique'),('cahier-chantier.html','Cahier : mon chantier nautique'),('noeuds.html','Nœuds : réaliser, contrôler, tracer'),('observations.html','Contrôler, décider, tracer'),('cordes.html','Cordes : types, contrôle et entretien'),('approfondissement.html','Nœuds : approfondissement'),('complements.html','Compléments : normes, ancrages, chute et secours'),('videos.html','Ressources liées au programme')]
CSS='''@page{size:A4 portrait;margin:19mm 14mm 17mm}
.top,.fab,.menu-btn,#nav,.noprint,footer.site,.case-actions,.skip,.skiplink,[data-noprint]{display:none!important}
html,body{background:#fff!important}main,#contenu{max-width:none!important;padding:0!important;margin:0!important}
details>*{display:block!important}img,svg,figure,table,.panel,.card,.decision-case,tr{break-inside:avoid}
h1,h2,h3{break-after:avoid}*{animation:none!important;transition:none!important}video,iframe{display:none!important}'''
async def render():
    out=[]
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1000,'height':900})
        for f,t in PAGES:
            await pg.goto(f'file://{ROOT}/{f}?e=p',wait_until='load');await pg.wait_for_timeout(600)
            await pg.add_style_tag(content=CSS);await pg.emulate_media(media='print')
            await pg.evaluate("document.querySelectorAll('figure.photo').forEach(f=>f.remove());document.querySelectorAll('details').forEach(d=>d.open=true);document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
            await pg.wait_for_timeout(500)
            d=await pg.pdf(format='A4',print_background=True,prefer_css_page_size=True,scale=0.82)
            out.append((t,PdfReader(io.BytesIO(d))))
        await br.close()
    return out
def qr(c,x,y,s):
    q=QrCodeWidget(URL+'apprenants.html?e=p');a,b,d,e=q.getBounds();dr=Drawing(s,s,transform=[s/(d-a),0,0,s/(e-b),0,0]);dr.add(q);renderPDF.draw(dr,c,x,y)
def cover(c,N,back=False):
    c.setFillColor(NAVY);c.rect(0,0,W,H,fill=1,stroke=0);c.setFillColor(AMBER);c.rect(0,0,19,H,fill=1,stroke=0)
    c.drawImage(str(ROOT/'assets/img/logo-consulteam-blanc.png'),62,748,width=177,height=38,preserveAspectRatio=True,mask='auto')
    if not back:
        c.setStrokeColor(colors.HexColor('#4a5350'));c.setLineWidth(8);c.circle(512,285,166,stroke=1,fill=0);c.setStrokeColor(colors.HexColor('#2e486b'));c.setLineWidth(5);c.circle(512,285,110,stroke=1,fill=0)
        c.setFillColor(AMBER);c.setFont('SansB',9);c.drawString(62,568,f'LIVRET DU SITE · {CODE}')
        q=Paragraph('Travail en hauteur<br/>· port du harnais',ParagraphStyle('c',fontName='SansB',fontSize=32,leading=35,textColor=colors.white));q.wrap(470,160);q.drawOn(c,62,480)
        c.setFillColor(colors.HexColor('#cfe0f4'));c.setFont('Serif',13);c.drawString(62,448,'Prévenir · contrôler · pratiquer · préparer le secours')
        c.setFillColor(colors.white);c.setFont('SansB',11)
        for i,t in enumerate(['Version imprimable des pages du site apprenant',DAY,'Grand Large Yachting Méditerranée Outremer · La Grande Motte']):c.drawString(62,180-i*17,t)
        q=Paragraph('Conception et ingénierie pédagogique : Benoît Deflandre · Contact : formation@consul-team.fr<br/>Édition du 04/12/2026 · version 2.2 · validation Consulteam en attente',ParagraphStyle('f',fontName='Sans',fontSize=7,leading=10,textColor=colors.HexColor('#a9c4e4')));q.wrap(470,60);q.drawOn(c,62,59)
    else:
        c.setFillColor(colors.white);c.roundRect(62,519,136,136,8,fill=1,stroke=0);qr(c,65,522,130)
        c.setFont('SansB',19);c.drawString(62,480,'Pour aller plus loin')
        q=Paragraph('Le site complet de la formation, avec ses pages à lire en ligne, ses schémas à agrandir et ses évaluations.<br/>Scanner le QR code ou ouvrir le lien ci-dessous.',ParagraphStyle('b',fontName='Sans',fontSize=11,leading=16,textColor=colors.HexColor('#cfe0f4')));q.wrap(460,70);q.drawOn(c,62,423)
        c.setFillColor(AMBER);c.setFont('SansB',10);c.drawString(62,398,'Accéder à mon espace apprenant');c.linkURL(URL+'apprenants.html?e=p',(62,391,440,413),relative=0)
        c.setFillColor(colors.HexColor('#cfe0f4'));c.setFont('Sans',8);c.drawString(62,377,URL.replace('https://',''))
        q=Paragraph(f'Support pédagogique : les textes en vigueur, les notices et les consignes du site prévalent.<br/>Consulteam Groupe · SECU37 · {CODE} · Benoît Deflandre · formation@consul-team.fr',ParagraphStyle('bf',fontName='Sans',fontSize=7.2,leading=11,textColor=colors.HexColor('#a9c4e4')));q.wrap(470,60);q.drawOn(c,62,59)
    c.setFont('Sans',7);c.setFillColor(colors.HexColor('#a9c4e4'));c.drawRightString(W-28,19,f'{N if back else 1} / {N}')
def mk(fn):
    b=io.BytesIO();c=canvas.Canvas(b,pagesize=A4);fn(c);c.save();b.seek(0);return PdfReader(b).pages[0]
def main():
    parts=asyncio.run(render());start=3;toc=[]
    for t,r in parts:toc.append((t,start));start+=len(r.pages)
    N=start  # dernière page = 4e de couverture
    def tocpage(c):
        c.setFillColor(NAVY);c.setFont('SansB',9);c.setFillColor(BLUE);c.drawString(62,780,'DANS CE LIVRET')
        c.setFillColor(NAVY);c.setFont('SansB',25);c.drawString(62,745,'Sommaire')
        y=700
        for i,(t,p) in enumerate(toc,1):
            c.setFillColor(INK);c.setFont('Sans',11);c.drawString(62,y,str(i));c.drawString(92,y,t);c.drawRightString(W-62,y,str(p))
            c.setStrokeColor(colors.HexColor('#d3dbe5'));c.setLineWidth(.5);c.line(62,y-8,W-62,y-8);y-=28
        q=Paragraph(f'Document de la formation. Liens, quiz et visuels interactifs : consulter le site en ligne : {URL.replace("https://","")}',ParagraphStyle('n',fontName='Sans',fontSize=8.5,leading=12,textColor=MUTED));q.wrap(W-124,40);q.drawOn(c,62,y-30)
    out=PdfWriter();out.add_page(mk(lambda c:cover(c,N)));p2=mk(tocpage);out.add_page(p2)
    n=3
    for t,r in parts:
        for pg in r.pages:
            def ov(c,n=n):
                w=float(pg.mediabox.width);h=float(pg.mediabox.height)
                c.setFont('SansB',7);c.setFillColor(MUTED);c.drawString(40,h-30,'LIVRET DU SITE · TRAVAIL EN HAUTEUR PORT DU HARNAIS');c.setFillColor(BLUE);c.drawRightString(w-40,h-30,CODE)
                c.setStrokeColor(colors.HexColor('#d3dbe5'));c.setLineWidth(.5);c.line(40,h-36,w-40,h-36)
                c.setFont('Sans',7);c.setFillColor(MUTED);c.drawString(40,22,f'Livret du site · {CODE} · Consulteam · support pédagogique');c.drawRightString(w-40,22,f'{n} / {N}')
            b=io.BytesIO();c=canvas.Canvas(b,pagesize=(float(pg.mediabox.width),float(pg.mediabox.height)));ov(c);c.save();b.seek(0)
            pg.merge_page(PdfReader(b).pages[0]);out.add_page(pg);n+=1
    out.add_page(mk(lambda c:cover(c,N,True)))
    out.add_metadata({'/Title':f'Livret du site · {CODE} · Travail en hauteur · port du harnais','/Author':'Benoît Deflandre · Consulteam Groupe'})
    tmp=io.BytesIO();out.write(tmp);tmp.seek(0)
    doc=pymupdf.open(stream=tmp.read(),filetype='pdf')
    doc.rewrite_images(dpi_threshold=130,dpi_target=110,quality=72)
    dst=ROOT/'pdf'/f'livret-site-{LOW}.pdf';dst.parent.mkdir(exist_ok=True)
    doc.save(str(dst),garbage=4,deflate=True,clean=True)
    print(LOW,len(doc),'pages',round(dst.stat().st_size/1e6,1),'Mo');print(toc)
main()
