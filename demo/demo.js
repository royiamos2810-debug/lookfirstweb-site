(function(){
var d=document,app=d.getElementById('app');
function E(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function A(c,x,h,n){var a=E('a',c,x);a.href=h;if(n){a.target='_blank';a.rel='noopener'}return a}
function dec(h){try{h=h.replace(/-/g,'+').replace(/_/g,'/');var b=atob(h),a=new Uint8Array(b.length),i;for(i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return JSON.parse(new TextDecoder().decode(a))||{}}catch(e){return {}}}
function enc(o){var a=new TextEncoder().encode(JSON.stringify(o)),s='',i;for(i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function cut(v,n){return String(v==null?'':v).replace(/\s+/g,' ').trim().slice(0,n)}
var L={he:{pv:'דוגמה שהכנו עבור {n}. זה עדיין לא האתר הרשמי של העסק.',pl:'הודעה',by:'Look First Web',call:'התקשרו עכשיו',wa:'וואטסאפ',nav:'ניווט',sv:'השירותים שלנו',how:'איך זה עובד',st:[['מתקשרים או שולחים הודעה','בלחיצה אחת מהדף הזה.'],['מתאמים','מועד שנוח לכם.'],['נפגשים','הכתובת והניווט נמצאים כאן למטה.']],hrs:'שעות פעילות',where:'איפה אנחנו',map:'פתחו במפות',rv:'ביקורות',rvp:'הביקורות האמיתיות של העסק מופיעות בגוגל.',rvl:'לביקורות בגוגל',talk:'מדברים?',ft:'דף לדוגמה מאת Look First Web',inn:' ב',dk:'יצירת קשר'},
en:{pv:'A sample page we made for {n}. It is not the official website of the business yet.',pl:'Notice',by:'Look First Web',call:'Call now',wa:'WhatsApp',nav:'Get directions',sv:'Our services',how:'How it works',st:[['Call or send a message','One tap from this page.'],['Pick a time','Whenever suits you.'],['Meet us','The address and directions are below.']],hrs:'Opening hours',where:'Where we are',map:'Open in Maps',rv:'Reviews',rvp:'The real reviews of this business are on Google.',rvl:'Read the reviews on Google',talk:'Let\'s talk',ft:'Sample page by Look First Web',inn:' in ',dk:'Contact'}};
var D={he:{auto:{k:'מוסך',n:'המוסך שלך',h:'מוסך אמין. מתקנים נכון בפעם הראשונה.',s:'כל השירותים לרכב במקום אחד.',v:['בלמים','טיפול שנתי','מיזוג','הכנה לטסט','דיאגנוסטיקה','חשמל רכב']},
barber:{k:'מספרה',n:'המספרה שלך',h:'תספורת חדה. בלי לחכות בתור.',s:'קובעים תור בלחיצה אחת.',v:['תספורת','פייד','זקן','ילדים','צבע','החלקה']},
cafe:{k:'בית קפה',n:'הקפה שלך',h:'קפה טרי ומאפה חם, כל בוקר',s:'התפריט והדרך אלינו, בשתי לחיצות.',v:['אספרסו','מאפים','ארוחת בוקר','סלטים','כריכים','טייק אוויי']},
trade:{k:'שירות עד הבית',n:'העסק שלך',h:'מתקנים מהר, ועושים את זה נכון',s:'מתקשרים, מתאמים ומגיעים אליכם.',v:['התקנות','תיקונים','תחזוקה','מיזוג','חשמל','אינסטלציה']}},
en:{auto:{k:'Auto repair',n:'Your Auto Shop',h:'Honest repairs, done right the first time',s:'Everything your car needs, in one place.',v:['Brakes','Oil change','A/C','Inspection','Diagnostics','Electrical']},
barber:{k:'Barbershop',n:'Your Barbershop',h:'Sharp cuts. No waiting around.',s:'Book in one tap.',v:['Haircut','Fade','Beard','Kids','Color','Styling']},
cafe:{k:'Café',n:'Your Café',h:'Fresh coffee and warm pastry, every morning',s:'Our menu and the way to us, in two taps.',v:['Espresso','Pastry','Breakfast','Salads','Sandwiches','Takeaway']},
trade:{k:'Home services',n:'Your Company',h:'Fixed fast, and done right',s:'Call, pick a time, and we come to you.',v:['Installations','Repairs','Maintenance','A/C','Electrical','Plumbing']}}};
var o=dec(location.hash.slice(1));
if(o.t==='barber'){location.replace('/demo/barber/'+location.search+location.hash);return}
function draw(){
var l=o.l==='en'?'en':'he',T=L[l],t=D[l][o.t]?o.t:'trade',P=D[l][t],n=cut(o.n,60)||P.n,ph=cut(o.p,24),tel=ph.replace(/[^+\d]/g,''),
w=cut(o.w,16).replace(/\D/g,'')||(/^05\d{8}$/.test(tel)?'972'+tel.slice(1):''),city=cut(o.c,40),addr=cut(o.a,90),hours=String(o.h||'').trim().slice(0,200),
sv=(Array.isArray(o.s)&&o.s.length?o.s:P.v).slice(0,8).map(function(x){return cut(x,34)}).filter(Boolean),
map=/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|www\.google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|g\.page|share\.google)\//.test(o.m||'')?o.m:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([n,addr,city].filter(Boolean).join(' '));
d.documentElement.lang=l;d.documentElement.dir=l==='he'?'rtl':'ltr';d.body.className='t-'+t;d.title=n;
var f=d.createDocumentFragment(),m=E('main'),x,y,z;
var acts=function(){var a=E('div','ac');if(tel)a.appendChild(A('bt',T.call,'tel:'+tel));if(w)a.appendChild(A('bt o',T.wa,'https://wa.me/'+w,1));a.appendChild(A('bt o',T.nav,map,1));return a};
var sec=function(c,i){var s=E('section',c),b=E('div','in'+(i?' '+i:''));s.appendChild(b);m.appendChild(s);return b};
x=E('aside','pv',T.pv.replace('{n}',n)+' ');x.setAttribute('aria-label',T.pl);x.appendChild(A('',T.by,'https://lookfirstweb.com'+(l==='he'?'/il/':'/'),1));f.appendChild(x);
x=E('header','hd');x.appendChild(E('div','lg',n));if(tel)x.appendChild(A('bt',T.call,'tel:'+tel));f.appendChild(x);
y=sec('hr');z=E('div');z.appendChild(E('p','kc',P.k+(city?T.inn+city:'')));z.appendChild(E('h1','',cut(o.hl,90)||P.h));z.appendChild(E('p','sb',cut(o.sb,160)||P.s));z.appendChild(acts());y.appendChild(z);z=E('div','art');z.setAttribute('aria-hidden','true');y.appendChild(z);
y=sec('alt');y.appendChild(E('h2','',T.sv));z=E('ul','cards');sv.forEach(function(s){z.appendChild(E('li','',s))});y.appendChild(z);
y=sec('');y.appendChild(E('h2','',T.how));z=E('ol','steps');T.st.forEach(function(s){var li=E('li');li.appendChild(E('h3','',s[0]));li.appendChild(E('p','',s[1]));z.appendChild(li)});y.appendChild(z);
y=sec('alt','info');
var box=function(h,p,a){var b=E('div');b.appendChild(E('h2','',h));if(p)b.appendChild(E('p','',p));if(a)b.appendChild(a);y.appendChild(b)};
if(hours)box(T.hrs,hours);
box(T.where,[addr,city].filter(Boolean).join(', '),A('',T.map,map,1));
box(T.rv,T.rvp,A('',T.rvl,map,1));
y=sec('cta');y.appendChild(E('h2','',T.talk));if(ph){z=E('p','sb',ph);z.dir='ltr';y.appendChild(z)}y.appendChild(acts());
f.appendChild(m);
x=E('footer','','© '+n+'. ');x.appendChild(A('',T.ft,'https://lookfirstweb.com'+(l==='he'?'/il/':'/'),1));f.appendChild(x);
if(tel||w){x=E('nav','dock');x.setAttribute('aria-label',T.dk);if(tel)x.appendChild(A('bt',T.call,'tel:'+tel));if(w)x.appendChild(A('bt o',T.wa,'https://wa.me/'+w,1));f.appendChild(x)}
app.textContent='';app.appendChild(f);
}
draw();
addEventListener('hashchange',function(){o=dec(location.hash.slice(1));draw()});
if(/[?&]edit=1/.test(location.search)){
var ed=E('aside','ed'),F=[['t','תבנית',['auto','barber','cafe','trade']],['l','שפה',['he','en']],['n','שם העסק'],['hl','כותרת ראשית'],['sb','שורת הסבר'],['p','טלפון'],['c','עיר'],['a','כתובת'],['h','שעות פעילות',1],['s','שירותים, מופרדים בפסיקים',1],['m','קישור לעסק בגוגל מפות']];
ed.dir='rtl';ed.lang='he';ed.setAttribute('aria-label','עריכת הדוגמה');ed.appendChild(E('b','','עריכת הדוגמה'));
F.forEach(function(q){var lb=E('label','',q[1]),i;if(Array.isArray(q[2])){i=E('select');q[2].forEach(function(v){var op=E('option','',v);op.value=v;i.appendChild(op)});i.value=o[q[0]]||q[2][q[0]==='t'?3:0]}else{i=E(q[2]?'textarea':'input');i.value=q[0]==='s'?(o.s||[]).join(', '):o[q[0]]||''}
i.addEventListener('input',function(){var v=i.value;if(q[0]==='s')o.s=v.split(',').map(function(s){return s.trim()}).filter(Boolean);else o[q[0]]=v;if(!v||(q[0]==='s'&&!o.s.length))delete o[q[0]];history.replaceState(null,'','?edit=1#'+enc(o));draw()});
lb.appendChild(i);ed.appendChild(lb)});
var cp=E('button','','העתקת קישור ללקוח');cp.type='button';cp.addEventListener('click',function(){var u=location.origin+'/demo/#'+enc(o);if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){cp.textContent='הקישור הועתק'})});ed.appendChild(cp);
d.body.appendChild(ed);
}
})();
