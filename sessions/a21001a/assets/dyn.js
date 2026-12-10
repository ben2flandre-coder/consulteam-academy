
(function(){
var d=document,q=function(s,r){return (r||d).querySelector(s)},qa=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* menu mobile */
var hdr=q('header.top');if(hdr&&q('nav',hdr)){var mb=d.createElement('button');mb.type='button';mb.className='dx-menu';mb.setAttribute('aria-expanded','false');mb.innerHTML='☰ Menu';q('.brand',hdr).after(mb);mb.onclick=function(){var o=hdr.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.innerHTML=o?'✕ Fermer':'☰ Menu'}}
/* barre de progression de lecture */
var pb=d.createElement('div');pb.id='dx-prog';d.body.appendChild(pb);
function prog(){var h=d.documentElement,m=h.scrollHeight-h.clientHeight;pb.style.width=(m>0?(h.scrollTop/m*100):0)+'%'}
addEventListener('scroll',prog,{passive:true});prog();
/* apparition au défilement */
var sel='main>h2,main>.grid>*,main>section,.dx-stat,.dx-seq>a,.dx-flips>*,.dx-tl .it,main figure,main table,.card';
var els=qa(sel).filter(function(e){return !e.closest('.dx-hero')&&!e.closest('.dx-pane')});
if('IntersectionObserver' in window&&!reduce&&!matchMedia('print').matches){
 els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top>innerHeight)e.classList.add('rv')});
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
 els.forEach(function(e){if(e.classList.contains('rv'))io.observe(e)});
 addEventListener('beforeprint',function(){els.forEach(function(e){e.classList.add('in')})});
}
/* compteurs */
qa('[data-count]').forEach(function(e){var to=parseFloat(e.getAttribute('data-count')),dec=(e.getAttribute('data-count').split(/[.,]/)[1]||'').length,suf=e.getAttribute('data-suf')||'';
 function show(v){e.textContent=(dec?v.toFixed(dec).replace('.',','):Math.round(v))+suf}
 if(reduce||!('IntersectionObserver' in window)){show(to);return}
 show(0);var o=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;o.disconnect();var t0=performance.now();
  (function f(t){var k=Math.min(1,(t-t0)/1200);k=1-Math.pow(1-k,3);show(to*k);if(k<1)requestAnimationFrame(f)})(t0)});o.observe(e)});
/* onglets */
qa('[data-tabs]').forEach(function(w){var tabs=qa('.dx-tab',w),panes=qa('.dx-pane',w);
 tabs.forEach(function(t,i){t.onclick=function(){tabs.forEach(function(x,j){x.setAttribute('aria-selected',i==j)});panes.forEach(function(p,j){p.classList.toggle('on',i==j)});try{localStorage.setItem('a21001a-role',i)}catch(e){}}});
 var s=0;try{s=+localStorage.getItem('a21001a-role')||0}catch(e){} if(tabs[s])tabs[s].click()});
/* listes à cocher */
qa('.dx-check').forEach(function(ul,k){var key='a21001a-chk-'+(ul.getAttribute('data-key')||k),st={};try{st=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
 var lis=qa('li',ul),m=ul.parentNode.querySelector('.dx-meter i'),c=ul.parentNode.querySelector('.dx-cnt');
 function up(){var n=lis.filter(function(l){return l.classList.contains('ok')}).length;if(m)m.style.width=(n/lis.length*100)+'%';if(c)c.textContent=n+' / '+lis.length;try{localStorage.setItem(key,JSON.stringify(st))}catch(e){}}
 lis.forEach(function(l,i){l.tabIndex=0;l.setAttribute('role','checkbox');if(st[i])l.classList.add('ok');l.setAttribute('aria-checked',!!st[i]);
  l.onclick=l.onkeydown=function(ev){if(ev.type=='keydown'&&ev.key!=' '&&ev.key!='Enter')return;ev.preventDefault();l.classList.toggle('ok');st[i]=l.classList.contains('ok');l.setAttribute('aria-checked',st[i]);up()}});up()});
/* étapes cliquables */
qa('.dx-step').forEach(function(w){var data=JSON.parse(q('script[type="application/json"]',w).textContent),i=0,img=w.getAttribute('data-img'),n=data.steps.length;
 var svg=q('.vis svg',w),im=q('image',svg),h3=q('h3',w),ul=q('ul',w),num=q('.num',w),pg=q('.pg',w),dots=q('.dx-dots',w),prev=q('.prev',w),next=q('.next',w);
 data.steps.forEach(function(s,k){var b=d.createElement('button');b.type='button';b.setAttribute('aria-label','Étape '+(k+1));if(s.warn)b.className='warn';b.onclick=function(){go(k)};dots.appendChild(b)});
 function go(k){i=(k+n)%n;var s=data.steps[i],c=i%3,r=Math.floor(i/3);svg.setAttribute('viewBox',(36+c*390)+' '+(104+r*320)+' 360 300');
  num.textContent='Étape '+(i+1)+' sur '+n;h3.textContent=s.t;h3.className=s.warn?'warn':'';pg.style.display=s.warn?'inline-block':'none';
  ul.innerHTML='';s.l.forEach(function(x){var li=d.createElement('li');li.textContent=x;ul.appendChild(li)});
  qa('button',dots).forEach(function(b,j){b.classList.toggle('on',j==i)});prev.disabled=i==0;next.textContent=i==n-1?'Recommencer ↺':'Étape suivante →';
  if(!reduce){svg.animate&&svg.animate([{opacity:.2,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})}}
 prev.onclick=function(){go(i-1)};next.onclick=function(){go(i==n-1?0:i+1)};
 w.tabIndex=0;w.onkeydown=function(e){if(e.key=='ArrowRight')go(i+1);if(e.key=='ArrowLeft')go(i-1)};go(0)});
/* cartes retournables */
qa('.dx-flip').forEach(function(b){b.onclick=function(){b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'))};b.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();b.onclick()}}});
/* frise : séquence en cours le jour J */
var tl=q('.dx-tl');if(tl){var now=new Date(),day=tl.getAttribute('data-day');
 var p=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(now),o={};p.forEach(function(x){o[x.type]=x.value});
 if(o.year+'-'+o.month+'-'+o.day==day){var hm=o.hour+':'+o.minute;qa('.it',tl).forEach(function(it){var a=it.getAttribute('data-a'),b=it.getAttribute('data-b');if(b&&hm>=a&&hm<b){it.classList.add('now');var s=d.createElement('span');s.className='live';s.textContent='En ce moment';it.appendChild(s);tl.scrollLeft=it.offsetLeft-20}})}}
/* compte à rebours */
qa('[data-start]').forEach(function(e){var t=new Date(e.getAttribute('data-start')).getTime(),n=Date.now(),dd=Math.ceil((t-n)/864e5);
 e.innerHTML=t-n>864e5?'Séance dans <b>'+dd+' jours</b>':(t>n?'Séance <b>demain, 8 h 30</b>':(n-t<36e6?'<b>Séance en cours</b>':'Séance du <b>11 décembre 2026</b>'));});
/* parcours : repérage de la séquence */
var spy=q('.sommaire.dx-spy');if(spy){var hd=q('header.top');if(hd)spy.style.setProperty('--dx-top',hd.offsetHeight+'px');var links=qa('a',spy),tg=links.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))});
 var ring=q('.dx-pbanner .dx-ring'),seen={};
 function sp(){var y=(hd?hd.offsetHeight:0)+spy.offsetHeight+30,cur=-1;tg.forEach(function(t,i){if(t&&t.getBoundingClientRect().top<=y)cur=i});links.forEach(function(a,i){a.classList.toggle('on',i==cur)});
  if(cur>=0){seen[cur]=1;var a=links[cur];if(a.scrollIntoView&&spy.scrollWidth>spy.clientWidth){spy.scrollLeft=a.offsetLeft-spy.clientWidth/2+a.offsetWidth/2}}
  if(ring){var k=Object.keys(seen).length,p=Math.round(k/links.length*100);ring.style.setProperty('--p',p);q('span',ring).textContent=p+'%'}}
 addEventListener('scroll',sp,{passive:true});sp()}
/* confettis */
window.dxConfetti=function(){if(reduce)return;var c=d.createElement('canvas');c.id='dx-confetti';d.body.appendChild(c);var x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 var cols=['#f6b63d','#0b68ae','#1f9d63','#d6402f','#ffffff'],P=[];for(var i=0;i<160;i++)P.push({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,v:2+Math.random()*4,a:Math.random()*6,s:6+Math.random()*8,c:cols[i%5],w:Math.random()*2-1});
 var t0=performance.now();(function f(t){x.clearRect(0,0,c.width,c.height);P.forEach(function(p){p.y+=p.v;p.x+=p.w;p.a+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
 if(t-t0<3200)requestAnimationFrame(f);else c.remove()})(t0)};
/* quiz : défi (1 question) et quiz flash (10 questions chronométrées) */
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var QB=window.DX_Q||[];
function render(box,item,cb){var opts=shuf(item[2].map(function(t,k){return{t:t,ok:k==item[3]}}));
 q('.dx-q',box).textContent=item[1];var o=q('.dx-opts',box);o.innerHTML='';var fb=q('.dx-fb',box);fb.className='dx-fb';fb.innerHTML='';
 opts.forEach(function(op){var b=d.createElement('button');b.type='button';b.className='dx-opt';b.textContent=op.t;b.onclick=function(){
  qa('.dx-opt',o).forEach(function(x,k){x.disabled=true;if(opts[k].ok)x.classList.add('good')});if(!op.ok)b.classList.add('bad');
  fb.className='dx-fb on '+(op.ok?'good':'bad');fb.innerHTML='<b>'+(op.ok?'Exact ! ':'Pas tout à fait. ')+'</b>'+esc(item[4])+'<br><small class="dx-small">Source : '+esc(item[5])+'</small>';cb&&cb(op.ok)};o.appendChild(b)})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var df=q('.dx-defi');if(df&&QB.length){var st=0;try{st=+localStorage.getItem('a21001a-streak')||0}catch(e){}var se=q('.streak',df);se.textContent=st;
 function one(){render(df,QB[Math.floor(Math.random()*QB.length)],function(ok){st=ok?st+1:0;se.textContent=st;try{localStorage.setItem('a21001a-streak',st)}catch(e){}if(ok&&st&&st%5==0)dxConfetti()})}
 q('.again',df).onclick=one;one()}
var qz=q('.dx-quiz');if(qz&&QB.length){var N=10,T=30,list,k,sc,errs,tm,left;var body=q('.qbody',qz),end=q('.dx-end',qz),start=q('.dx-startq',qz);
 var ring=q('.dx-ring',qz),cnt=q('.dx-cnt',qz),bar=q('.dx-meter i',qz),scE=q('.dx-score',qz),nx=q('.nextq',qz);
 function tick(){left--;ring.style.setProperty('--p',left/T*100);q('span',ring).textContent=left;ring.classList.toggle('low',left<=10);if(left<=0){clearInterval(tm);timeout()}}
 function timeout(){var it=list[k];qa('.dx-opt',body).forEach(function(x){x.disabled=true;if(x.textContent==it[2][it[3]])x.classList.add('good')});var fb=q('.dx-fb',body);fb.className='dx-fb on bad';fb.innerHTML='<b>Temps écoulé. </b>'+esc(it[4]);errs.push(it);nx.style.display='inline-flex'}
 function show(){var it=list[k];cnt.textContent='Question '+(k+1)+' / '+N;bar.style.width=(k/N*100)+'%';left=T;ring.style.setProperty('--p',100);q('span',ring).textContent=T;ring.classList.remove('low');nx.style.display='none';
  render(body,it,function(ok){clearInterval(tm);if(ok){sc++;scE.textContent=sc+' pt'+(sc>1?'s':'')}else errs.push(it);nx.style.display='inline-flex';nx.textContent=k==N-1?'Voir mon score':'Question suivante →'});
  clearInterval(tm);tm=setInterval(tick,1000)}
 function begin(){list=shuf(QB).slice(0,N);k=0;sc=0;errs=[];scE.textContent='0 pt';start.style.display='none';end.style.display='none';q('.run',qz).style.display='block';show()}
 nx.onclick=function(){if(k<N-1){k++;show()}else{clearInterval(tm);q('.run',qz).style.display='none';end.style.display='block';bar.style.width='100%';var p=Math.round(sc/N*100);
  q('.big',end).textContent=sc+' / '+N;q('.msg',end).textContent=p>=70?'Bravo ! Seuil de 70 % atteint.':'À retravailler : relisez les explications ci-dessous.';
  q('ul',end).innerHTML=errs.map(function(e){return '<li><b>'+esc(e[1])+'</b><br>'+esc(e[2][e[3]])+' : '+esc(e[4])+'</li>'}).join('')||'<li>Aucune erreur.</li>';if(p>=70)dxConfetti()}};
 qa('.go',qz).forEach(function(b){b.onclick=begin})}
})();

(function(){var d=document,KW=[["tension|courant|électri|arc", "⚡"], ["employeur|titre|sign", "✍️"], ["formation|théorique", "🎓"], ["avis", "📋"], ["médical|aptitude", "🩺"], ["grillage", "🟥"], ["fourreau", "🔴"], ["plan|récépissé|dt|dict", "🗺"], ["marquage|piquetage", "📍"], ["coffret|poste|affleurant", "🗄"], ["baliser|balisage|balise", "🚧"], ["instruction|consigne", "📣"], ["surveill", "👀"], ["arrêt|arrête|stop", "✋"], ["rend compte|compte", "📞"], ["seul", "👥"], ["prépare|documents", "📂"], ["risque|danger", "⚠️"], ["dégager", "🖐"], ["nettoy", "🧽"], ["riper|ripage", "↔️"], ["soutenir|soutien", "🪢"], ["ouvrir", "🔓"], ["protéger|protection", "🛡"], ["couper|raccorder|réparer", "✂️"], ["déplacer", "🚫"], ["isolant", "🧯"], ["outillage|outil", "🧰"], ["eau|éboulement|circulation", "🌧"], ["qui fait|qui arrête", "🧑‍🤝‍🧑"], ["où passe", "📌"], ["domaine", "🔌"], ["opération", "🛠"], ["matin", "🌅"], ["après-midi", "☀️"], ["fin|évaluation|bilan", "🏁"], ["recyclage", "🔁"], ["identifier", "🔍"], ["réagir|endommagement|accident", "🚨"], ["bt", "🔌"], ["ht", "🗼"], ["intensité|durée|trajet", "⏱"]];
function ic(t){t=t.toLowerCase();for(var i=0;i<KW.length;i++){if(new RegExp(KW[i][0]).test(t))return KW[i][1]}return '▸'}
var main=d.querySelector('main');if(!main||d.querySelector('.dx-hero'))return;
/* en-tête de page */
var h1=main.querySelector(':scope>h1');if(h1&&!d.querySelector('.dx-pbanner')){var map={'secours':'🚑','glossaire':'🔤','ressources':'🔗','livret':'📖','rex':'🚨','evaluation':'✅'};var k=(location.pathname.split('/').pop()||'').replace('.html','');
 var w=d.createElement('div');w.className='dx-pagehead';var lead=h1.previousElementSibling&&h1.previousElementSibling.classList.contains('lead')?h1.previousElementSibling:null;
 w.innerHTML='<span class="ic">'+(map[k]||'📘')+'</span><div></div>';h1.parentNode.insertBefore(w,h1);w.lastChild.appendChild(h1);if(lead){lead.style.margin='0';lead.style.color='#ffd27a';w.lastChild.insertBefore(lead,h1)}}
/* titres h3 à icône */
[].slice.call(main.querySelectorAll('h3')).forEach(function(h){if(h.querySelector('.dx-h3i')||h.closest('.dx-step,.dx-flip,.dx-pane'))return;var s=d.createElement('span');s.className='dx-h3i';s.textContent=ic(h.textContent);h.insertBefore(s,h.firstChild)});
/* listes en cartes */
[].slice.call(main.querySelectorAll('ul')).forEach(function(u){if(u.closest('nav,.dx-step,.dx-pane,.dx-end,.dx-flip,.gal,footer')||u.className)return;var li=[].slice.call(u.children);if(!li.length)return;
 u.classList.add('dx-li');var avg=li.reduce(function(a,x){return a+x.textContent.length},0)/li.length;if(li.length>=4&&avg<140)u.classList.add('g2');
 li.forEach(function(x){x.setAttribute('data-i',ic(x.textContent))})});
/* tableaux défilants */
[].slice.call(main.querySelectorAll('table')).forEach(function(t){if(t.parentNode.classList.contains('dx-tw'))return;var w=d.createElement('div');w.className='dx-tw';t.parentNode.insertBefore(w,t);w.appendChild(t)});
/* paragraphes longs */
[].slice.call(main.querySelectorAll('section p,.dx-sbody p')).forEach(function(p){if(!p.className&&p.textContent.length>380)p.classList.add('dx-long')});
/* glossaire en cartes */
[].slice.call(main.querySelectorAll('dl')).forEach(function(dl){var dts=[].slice.call(dl.querySelectorAll('dt'));if(dts.length<4)return;dl.classList.add('dx-gl');
 dts.forEach(function(dt){var dd=dt.nextElementSibling,w=d.createElement('div');w.className='dx-term rv';dl.insertBefore(w,dt);w.appendChild(dt);if(dd&&dd.tagName==='DD')w.appendChild(dd);dt.setAttribute('data-l',dt.textContent.trim().charAt(0).toUpperCase())});
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})});dl.querySelectorAll('.rv').forEach(function(e){io.observe(e)})}else dl.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})});
})();
