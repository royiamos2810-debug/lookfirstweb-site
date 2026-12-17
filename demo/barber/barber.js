(function(){
var d=document,app=d.getElementById('app');
function E(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function A(c,x,h,n){var a=E('a',c,x);a.href=h;if(n){a.target='_blank';a.rel='noopener'}return a}
function dec(h){try{h=h.replace(/-/g,'+').replace(/_/g,'/');var b=atob(h),a=new Uint8Array(b.length),i;for(i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return JSON.parse(new TextDecoder().decode(a))||{}}catch(e){return {}}}
function enc(o){var a=new TextEncoder().encode(JSON.stringify(o)),s='',i;for(i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function cut(v,n){return String(v==null?'':v).replace(/\s+/g,' ').trim().slice(0,n)}
function go(id){var s=d.getElementById(id),h;if(!s)return;s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});h=s.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
function J(c,x,id){var b=E('button',c,x);b.type='button';b.addEventListener('click',function(){go(id)});return b}
function S(t,a,x){var e=d.createElementNS('http://www.w3.org/2000/svg',t),k;for(k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e}
function sci(s,x,y,k,G){[1,-1].forEach(function(m){var g=S('g',{transform:'translate('+x+' '+y+') scale('+m*k+' '+k+') translate(-60 0)',fill:'none',stroke:G,'stroke-width':5,'stroke-linecap':'round'});g.appendChild(S('path',{d:'M90 6L65 58 55 50Z',fill:G,stroke:'none'}));g.appendChild(S('path',{d:'M60 54L43 80'}));g.appendChild(S('circle',{cx:36,cy:92,r:12}));s.appendChild(g)});s.appendChild(S('circle',{cx:x,cy:y+54*k,r:4.5*k,fill:'#000',stroke:G,'stroke-width':2.5*k}))}
function seal(lg,rg){var G='#C9A46A',F="Rye,'Suez One',serif",mono=lg.split(/\s+/).map(function(q){return q.charAt(0)}).join('').slice(0,2),tx=rg||lg+' \u2605 BARBER SHOP \u2605 ',s=S('svg',{viewBox:'0 0 400 400','class':'seal'}),g,t,k,r,sg;
while(tx.length<40)tx+=tx;
t=S('defs');g=S('linearGradient',{id:'gs',x1:0,y1:0,x2:1,y2:1});g.appendChild(S('stop',{offset:0,'stop-color':'#fff','stop-opacity':.42}));g.appendChild(S('stop',{offset:.45,'stop-color':'#fff','stop-opacity':0}));g.appendChild(S('stop',{offset:1,'stop-color':'#000','stop-opacity':.5}));t.appendChild(g);s.appendChild(t);
s.appendChild(S('circle',{cx:200,cy:200,r:196,fill:'#000',stroke:G,'stroke-width':3}));
g=S('g',{'class':'rt'});g.appendChild(S('path',{id:'rp',d:'M200 31a169 169 0 1 1-.01 0',fill:'none'}));t=S('text',{direction:'ltr','font-family':'Assistant,sans-serif','font-weight':700,'font-size':22,fill:G});t.appendChild(S('textPath',{href:'#rp',textLength:1052,lengthAdjust:'spacing'},tx));g.appendChild(t);s.appendChild(g);
g=S('g',{'class':'rs'});for(k=0;k<12;k++){r=146.5-3*k;sg=Math.PI*r/12;g.appendChild(S('circle',{cx:200,cy:200,r:r,fill:'none',stroke:'#F6EFE2','stroke-width':3.4}));g.appendChild(S('circle',{cx:200,cy:200,r:r,fill:'none',stroke:'#B8322C','stroke-width':3.4,'stroke-dasharray':sg+' '+3*sg,'stroke-dashoffset':-k*sg/8}));g.appendChild(S('circle',{cx:200,cy:200,r:r,fill:'none',stroke:'#27457A','stroke-width':3.4,'stroke-dasharray':sg+' '+3*sg,'stroke-dashoffset':-k*sg/8-2*sg}))}s.appendChild(g);
s.appendChild(S('circle',{cx:200,cy:200,r:130,fill:'none',stroke:'url(#gs)','stroke-width':36}));
s.appendChild(S('circle',{cx:200,cy:200,r:150,fill:'none',stroke:G,'stroke-width':3.5}));
s.appendChild(S('circle',{cx:200,cy:200,r:110,fill:'#070605',stroke:G,'stroke-width':3.5}));
s.appendChild(S('circle',{cx:200,cy:200,r:99,fill:'none',stroke:G,'stroke-width':1.5,'stroke-dasharray':'2 7'}));
sci(s,200,122,.44,G);
s.appendChild(S('text',{x:203,y:255,'font-family':F,'font-size':92,'text-anchor':'middle',fill:'#5A4624'},mono));
s.appendChild(S('text',{x:200,y:252,'font-family':F,'font-size':92,'text-anchor':'middle',fill:G},mono));
s.appendChild(S('path',{d:'M172 276l5 5-5 5-5-5zM200 276l5 5-5 5-5-5zM228 276l5 5-5 5-5-5z',fill:G}));
return s}
function logo(nm,tg,lb){var G='#C9A46A',C='#F1E7D3',F="Rye,'Suez One',serif",fs=Math.min(100,Math.round(1000/nm.length)),tl=Math.min(596,Math.round(nm.length*fs*.6)),s=S('svg',{viewBox:'0 0 640 '+(tg?376:300),role:'img','aria-label':lb,'class':'lgo'}),g;
sci(s,320,6,.78,G);
s.appendChild(S('path',{d:'M56 52H232M408 52H584M56 258H150M490 258H584',stroke:G,'stroke-width':2}));
s.appendChild(S('path',{d:'M244 46l6 6-6 6-6-6zM396 46l6 6-6 6-6-6zM166 252l6 6-6 6-6-6zM474 252l6 6-6 6-6-6z',fill:G}));
s.appendChild(S('text',{x:324,y:205,'font-family':F,'font-size':fs,'text-anchor':'middle',textLength:tl,lengthAdjust:'spacingAndGlyphs',fill:'#5A4624'},nm));
s.appendChild(S('text',{x:320,y:200,'font-family':F,'font-size':fs,'text-anchor':'middle',textLength:tl,lengthAdjust:'spacingAndGlyphs',fill:G},nm));
s.appendChild(S('rect',{x:150,y:232,width:340,height:52,fill:'none',stroke:G,'stroke-width':2}));
s.appendChild(S('text',{x:320,y:268,'font-family':'Assistant,sans-serif','font-weight':700,'font-size':26,'letter-spacing':9,'text-anchor':'middle',fill:C},'BARBER SHOP'));
if(tg)s.appendChild(S('text',{x:320,y:346,'font-family':"'Suez One',serif",'font-size':42,'text-anchor':'middle',fill:C},tg));
return s}
function clock(il){var r={},t;try{new Intl.DateTimeFormat('en-GB',il?{timeZone:'Asia/Jerusalem',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}:{weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).forEach(function(x){r[x.type]=x.value});t=new Date();try{t=new Date(new Intl.DateTimeFormat('en-CA',il?{timeZone:'Asia/Jerusalem'}:{}).format(t)+'T00:00:00Z')}catch(e){t=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))}return {d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(r.weekday),m:(+r.hour%24)*60+ +r.minute,t:t}}catch(e){t=new Date();return {d:t.getDay(),m:t.getHours()*60+t.getMinutes(),t:new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))}}}
var L={he:{pv:'דוגמה שהכנו עבור {n}. זה עדיין לא האתר הרשמי של העסק.',pl:'הודעה',by:'Look First Web',dn:'המספרה שלך',dt:'מספרה לגברים ולילדים',book:'קבעו תור',wa:'קבעו תור בוואטסאפ',was:'וואטסאפ',wat:'היי, אשמח לקבוע תור',call:'חייגו',nav:'ניווט',mnl:'בדף הזה',mn:[['sv','שירותים'],['gl','עבודות'],['hw','שעות וכתובת']],sv:'מה עושים אצלנו',svd:['תספורת גברים','תספורת ילדים','פייד ודירוג','עיצוב זקן'],gl:'עבודות אחרונות',glp:'התמונות מגיעות ישר מעמוד האינסטגרם של המספרה, ומתעדכנות לבד עם כל פוסט חדש.',igb:'לעמוד האינסטגרם',igt:'עמוד האינסטגרם של {n}',glf:'התמונה שלכם',gle:'בדוגמה עדיין אין תמונות. התמונות של המספרה נכנסות לכאן.',hrs:'שעות פעילות',closed:'סגור',today:'היום',days:['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],open:'פתוח עכשיו',till:'עד {t}',shut:'סגור כרגע',opT:'נפתח היום ב-{t}',opM:'נפתח מחר ב-{t}',opD:'נפתח ביום {d} ב-{t}',where:'איפה אנחנו',waze:'ניווט ב-Waze',gm:'גוגל מפות',mapt:'מפה של {a}',rv:'ביקורות',rvo:'מתוך 5 בגוגל',rvc:'{c} ביקורות',rvh:'{r} מתוך 5 בגוגל, {c} ביקורות',rvp:'הביקורות האמיתיות של העסק מופיעות בגוגל.',rvl:'לקריאת הביקורות',rvw:'כתבו ביקורת',cta:'קובעים תור?',ctp:'שולחים הודעה או מתקשרים, וסוגרים שעה.',dm:'הודעה באינסטגרם',ig:'אינסטגרם',bkh:'קובעים תור',bks:'מה עושים?',bkd:'באיזה יום?',bkt:'באיזו שעה?',bkn:'השם שלכם',bkb:'שליחת הבקשה בוואטסאפ',bkp:'בוחרים שירות, יום ושעה, והבקשה נשלחת בוואטסאפ. התור סגור אחרי אישור בהודעה חוזרת.',bkm:'היי, אשמח לקבוע תור: {s}, {d} בשעה {t}. שמי {n}.',bke:'חסר: {x}.',bkx:'אין שעות פנויות ביום הזה.',bkl:'תור של {m} דקות',bko:'או ישירות:',tdy:'היום',tmr:'מחר',dyp:'יום ',ft:'דף לדוגמה מאת Look First Web',ftk:'האתר נבנה על ידי Look First Web',dk:'יצירת קשר'},
en:{pv:'A sample page we made for {n}. It is not the official website of the business yet.',pl:'Notice',by:'Look First Web',dn:'Your Barbershop',dt:'Cuts for men and kids',book:'Book a cut',wa:'Book on WhatsApp',was:'WhatsApp',wat:'Hi, I would like to book a haircut',call:'Call',nav:'Directions',mnl:'On this page',mn:[['sv','Services'],['gl','Work'],['hw','Hours and address']],sv:'What we do',svd:['Men\'s haircut','Kids\' haircut','Fades','Beard trim'],gl:'Recent work',glp:'These photos come straight from the shop\'s Instagram page and update on their own with every new post.',igb:'Open Instagram',igt:'Instagram page of {n}',glf:'Your photo',gle:'This sample has no photos yet. The shop\'s own photos go here.',hrs:'Opening hours',closed:'Closed',today:'today',days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],open:'Open now',till:'until {t}',shut:'Closed now',opT:'opens today at {t}',opM:'opens tomorrow at {t}',opD:'opens {d} at {t}',where:'Where we are',waze:'Navigate with Waze',gm:'Google Maps',mapt:'Map of {a}',rv:'Reviews',rvo:'out of 5 on Google',rvc:'{c} reviews',rvh:'{r} out of 5 on Google, {c} reviews',rvp:'The real reviews of this business are on Google.',rvl:'Read the reviews',rvw:'Write a review',cta:'Ready for a cut?',ctp:'Send a message or call, and pick a time.',dm:'Message on Instagram',ig:'Instagram',bkh:'Book a cut',bks:'What do you need?',bkd:'Which day?',bkt:'What time?',bkn:'Your name',bkb:'Send the request on WhatsApp',bkp:'Pick a service, a day and a time, and the request goes out on WhatsApp. The slot is yours once the shop replies.',bkm:'Hi, I would like to book: {s}, {d} at {t}. My name is {n}.',bke:'Missing: {x}.',bkx:'No open times on this day.',bkl:'{m} minute appointments',bko:'Or directly:',tdy:'Today',tmr:'Tomorrow',dyp:'',ft:'Sample page by Look First Web',ftk:'Website by Look First Web',dk:'Contact'}};
var fx=window.SITE,o=fx||dec(location.hash.slice(1));
function draw(){
var l=o.l==='en'?'en':'he',T=L[l],n=cut(o.n,60)||T.dn,tg=cut(o.tg,70)||T.dt,ph=cut(o.p,24),tel=ph.replace(/[^+\d]/g,''),
w=cut(o.w,16).replace(/\D/g,'')||(/^05\d{8}$/.test(tel)?'972'+tel.slice(1):''),wau=w?'https://wa.me/'+w+'?text='+encodeURIComponent(T.wat):'',
city=cut(o.c,40),addr=cut(o.a,90),loc=[addr,city].filter(Boolean).join(', '),
ig=/^[A-Za-z0-9._]{1,30}$/.test(o.ig||'')?o.ig:'',lg=/^[A-Za-z0-9 &'.-]{2,24}$/.test(o.lg||'')?o.lg.toUpperCase():'',rg=/^[A-Za-z0-9 &'.\u2605-]{4,64}$/.test(o.rg||'')?o.rg.toUpperCase():'',ll=/^-?\d{1,2}(\.\d+)?,-?\d{1,3}(\.\d+)?$/.test(o.ll||'')?o.ll:'',pid=/^[A-Za-z0-9_-]{10,200}$/.test(o.pid||'')?o.pid:'',
q=encodeURIComponent([n,addr,city].filter(Boolean).join(' ')),
map=/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|www\.google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|g\.page|share\.google)\//.test(o.m||'')?o.m:'https://www.google.com/maps/search/?api=1&query='+q+(pid?'&query_place_id='+pid:''),
waze='https://waze.com/ul?'+(ll?'ll='+ll.replace(',','%2C')+'&navigate=yes':'q='+q),
rt=+o.rt>=1&&+o.rt<=5?(+o.rt).toFixed(1):'',rc=rt&&+o.rc>0?String(Math.floor(+o.rc)):'',
sv=(Array.isArray(o.s)&&o.s.length?o.s:T.svd).slice(0,10).map(function(x){var a=String(x).split('|');return [cut(a[0],40),cut(a[1],12)]}).filter(function(x){return x[0]}),
htx=String(o.h||'').trim().slice(0,200),
hr=Array.isArray(o.hr)&&o.hr.length===7?o.hr.map(function(x){var m=/^(\d{1,2}):(\d{2})\s*[-\u2013]\s*(\d{1,2}):(\d{2})$/.exec(String(x||'').trim());return m&&+m[1]<24&&+m[3]<=24&&+m[2]<60&&+m[4]<60?[+m[1]*60+ +m[2],+m[3]*60+ +m[4],('0'+m[1]).slice(-2)+':'+m[2],('0'+m[3]).slice(-2)+':'+m[4]]:null}):null,
home='https://lookfirstweb.com'+(l==='he'?'/il/':'/'),c=clock(l==='he'),st=null,bk=0,i,k,x,y,z,b;
if(hr&&!hr.some(Boolean))hr=null;
if(hr&&w&&+o.bk>=10&&+o.bk<=180)bk=Math.round(+o.bk);
if(hr){k=hr[c.d];if(k&&c.m>=k[0]&&c.m<k[1])st=[1,T.open,T.till.replace('{t}',k[3])];else if(k&&c.m<k[0])st=[0,T.shut,T.opT.replace('{t}',k[2])];else for(i=1;i<=7;i++){k=hr[(c.d+i)%7];if(k){st=[0,T.shut,(i===1?T.opM:T.opD.replace('{d}',T.days[(c.d+i)%7])).replace('{t}',k[2])];break}}}
d.documentElement.lang=l;d.documentElement.dir=l==='he'?'rtl':'ltr';d.title=n+(city?' | '+city:'');
var f=d.createDocumentFragment(),m=E('main');
function callBt(c){var a=A(c,T.call+' ','tel:'+tel),s=E('span','',ph);s.dir='ltr';a.appendChild(s);return a}
function acts(dm){var a=E('div','ac');if(bk&&!dm)a.appendChild(J('bt',T.book,'bk'));else if(wau)a.appendChild(A(bk?'bt o':'bt',bk?T.was:T.wa,wau,1));if(tel)a.appendChild(callBt('bt o'));if(dm&&ig)a.appendChild(A('bt o',T.dm,'https://ig.me/m/'+ig,1));if(!wau&&!tel)a.appendChild(A('bt',T.gm,map,1));return a}
function sec(id,c,h){var s=E('section',c),b=E('div','in');s.id=id;if(h)b.appendChild(E('h2','',h));s.appendChild(b);m.appendChild(s);return b}
if(!(fx&&fx.ok)){x=E('aside','pv',T.pv.replace('{n}',n)+' ');x.setAttribute('aria-label',T.pl);x.appendChild(A('',T.by,home,1));f.appendChild(x)}
x=E('header','hd');x.appendChild(E('div','lg'+(lg?' r':''),lg||n));y=E('nav','mn');y.setAttribute('aria-label',T.mnl);T.mn.forEach(function(q){y.appendChild(J('lk',q[1],q[0]))});x.appendChild(y);
x.appendChild(wau&&!bk?A('bt sm',T.book,wau,1):tel&&!bk?A('bt sm',T.book,'tel:'+tel):J('bt sm',T.book,'bk'));f.appendChild(x);
y=E('section','hr'+(lg?' hs':''));z=E('div','in');y.appendChild(z);m.appendChild(y);
b=E('div','tx');if(lg){x=E('h1','nm logo');x.appendChild(logo(lg,tg,n+', '+tg));b.appendChild(x)}else{b.appendChild(E('h1','nm'+(n.length>18?' xl':n.length>11?' md':''),n));b.appendChild(E('p','tg',tg))}
x=E('ul','mt');
if(st){y=E('li','st'+(st[0]?' on':''));y.appendChild(E('b','',st[1]));y.appendChild(d.createTextNode(' '+st[2]));x.appendChild(y)}
if(loc)x.appendChild(E('li','',loc));
if(rt){y=E('li');y.appendChild(A('',rc?T.rvh.replace('{r}',rt).replace('{c}',rc):rt+' '+T.rvo,map,1));x.appendChild(y)}
if(x.firstChild)b.appendChild(x);
b.appendChild(acts());z.appendChild(b);
x=E('div',lg?'sw':'pw');x.setAttribute('aria-hidden','true');x.appendChild(lg?seal(lg,rg):E('div','pole'));z.appendChild(x);
y=sec('sv','',T.sv);z=E('ul','menu');sv.forEach(function(s){var li=E('li');li.appendChild(E('span','',s[0]));if(s[1]){li.appendChild(E('i'));x=E('b','',s[1]);x.dir='ltr';li.appendChild(x)}z.appendChild(li)});y.appendChild(z);
y=sec('gl','alt',T.gl);
if(ig){z=E('div','igw');x=E('div','igt');x.appendChild(E('p','',T.glp));x.appendChild(A('bt o',T.igb,'https://www.instagram.com/'+ig+'/',1));z.appendChild(x);b=E('div','igf');x=E('iframe');x.src='https://www.instagram.com/'+ig+'/embed/';x.title=T.igt.replace('{n}',n);x.loading='lazy';b.appendChild(x);z.appendChild(b);y.appendChild(z)}
else{z=E('ul','frames');for(i=0;i<4;i++)z.appendChild(E('li','',T.glf));y.appendChild(z);y.appendChild(E('p','note',T.gle))}
y=sec('hw','',null);z=E('div','cols');y.appendChild(z);
if(hr||htx){b=E('div');b.appendChild(E('h2','',T.hrs));
if(hr){x=E('table','hours');k=E('tbody');hr.forEach(function(h,j){var tr=E('tr',j===c.d?'now':''),th=E('th','',T.days[j]+(j===c.d?' ('+T.today+')':'')),td=E('td'),s;th.scope='row';if(h){s=E('span','',h[2]+'\u2013'+h[3]);s.dir='ltr';td.appendChild(s)}else td.textContent=T.closed;tr.appendChild(th);tr.appendChild(td);k.appendChild(tr)});x.appendChild(k);b.appendChild(x)}
else b.appendChild(E('p','htx',htx));z.appendChild(b)}
b=E('div');b.appendChild(E('h2','',T.where));if(loc)b.appendChild(E('p','adr',loc));x=E('div','ac');x.appendChild(A('bt o',T.waze,waze,1));x.appendChild(A('bt o',T.gm,map,1));b.appendChild(x);z.appendChild(b);
b=E('div');b.appendChild(E('h2','',T.rv));
if(rt){x=E('p','big');x.appendChild(E('b','',rt));x.appendChild(d.createTextNode(' '+T.rvo));b.appendChild(x);if(rc)b.appendChild(E('p','sub',T.rvc.replace('{c}',rc)))}else b.appendChild(E('p','sub',T.rvp));
x=E('div','ac');x.appendChild(A('bt o',T.rvl,map,1));if(pid)x.appendChild(A('bt o',T.rvw,'https://search.google.com/local/writereview?placeid='+pid,1));b.appendChild(x);z.appendChild(b);
if(ll||loc){b=E('div','map');x=E('iframe');x.src='https://www.google.com/maps?q='+(ll||q)+'&z=16&hl='+l+'&output=embed';x.title=T.mapt.replace('{a}',loc||n);x.loading='lazy';b.appendChild(x);y.appendChild(b)}
y=sec('bk','cta',bk?T.bkh:T.cta);y.appendChild(E('p','',bk?T.bkp:T.ctp));
if(bk)(function(){var fm=E('form','bkf'),days=[],dt,dw,sl,j,g,sum=E('p','sum'),nm=E('input'),tm,pick={s:sv[0][0]};
function set(n,lg,items,cls){var fs=E('fieldset'),bx=E('div','ch'+(cls||''));fs.appendChild(E('legend','',lg));items.forEach(function(it,q){var lb=E('label'),ip=E('input');ip.type='radio';ip.name=n;ip.value=it[0];if(it[2])ip.checked=true;ip.addEventListener('change',function(){it[3]()});lb.appendChild(ip);lb.appendChild(E('span','',it[1]));bx.appendChild(lb)});if(!items.length)bx.appendChild(E('p','nx',T.bkx));fs.appendChild(bx);return fs}
for(j=0;j<21&&days.length<10;j++){dt=new Date(c.t.getTime()+j*864e5);dw=dt.getUTCDay();g=hr[dw];if(!g)continue;sl=[];for(i=g[0];i+bk<=g[1];i+=bk)if(j||i>c.m+15)sl.push(('0'+Math.floor(i/60)).slice(-2)+':'+('0'+i%60).slice(-2));if(sl.length)days.push({k:dt.toISOString().slice(0,10),n:(j===0?T.tdy:j===1?T.tmr:T.dyp+T.days[dw])+' '+dt.getUTCDate()+'.'+(dt.getUTCMonth()+1),f:T.dyp+T.days[dw]+' '+dt.getUTCDate()+'.'+(dt.getUTCMonth()+1),sl:sl})}
function show(){sum.textContent=pick.d&&pick.t?pick.s+', '+pick.d.f+', '+pick.t:''}
function times(){var old=tm;tm=set('tm',T.bkt,(pick.d?pick.d.sl:[]).map(function(t){return [t,t,0,function(){pick.t=t;show()}]}),' sl');tm.querySelectorAll('span').forEach(function(e){e.dir='ltr'});if(old)fm.replaceChild(tm,old);pick.t='';show()}
fm.noValidate=true;
fm.appendChild(set('sv',T.bks,sv.map(function(q,n){return [q[0],q[0],!n,function(){pick.s=q[0];show()}]})));
fm.appendChild(set('dy',T.bkd,days.map(function(q){return [q.k,q.n,0,function(){pick.d=q;times()}]})));
times();fm.appendChild(tm);
x=E('label','fld',T.bkn);nm.type='text';nm.name='nm';nm.autocomplete='name';nm.maxLength=40;x.appendChild(nm);fm.appendChild(x);
sum.setAttribute('aria-live','polite');fm.appendChild(sum);
x=E('button','bt',T.bkb);x.type='submit';fm.appendChild(x);fm.appendChild(E('p','note',T.bkl.replace('{m}',bk)));
fm.addEventListener('submit',function(e){e.preventDefault();var v=cut(nm.value,40),miss=[];if(!pick.d)miss.push(T.bkd.replace('?',''));else if(!pick.t)miss.push(T.bkt.replace('?',''));if(!v)miss.push(T.bkn);if(miss.length){sum.textContent=T.bke.replace('{x}',miss.join(', '));(pick.d&&pick.t?nm:fm.querySelector(pick.d?'[name=tm]':'[name=dy]')||nm).focus();return}
var u='https://wa.me/'+w+'?text='+encodeURIComponent(T.bkm.replace('{s}',pick.s).replace('{d}',pick.d.f).replace('{t}',pick.t).replace('{n}',v));if(!window.open(u,'_blank','noopener'))location.href=u});
y.appendChild(fm);y.appendChild(E('p','alt2',T.bko))})();
y.appendChild(acts(1));
f.appendChild(m);
x=E('footer','','\u00a9 '+n+' ');if(ig){x.appendChild(A('',T.ig,'https://www.instagram.com/'+ig+'/',1));x.appendChild(d.createTextNode(' '))}x.appendChild(A('',fx&&fx.ok?T.ftk:T.ft,home,1));f.appendChild(x);
if(tel||wau){x=E('nav','dock');x.setAttribute('aria-label',T.dk);if(bk)x.appendChild(J('bt',T.book,'bk'));else if(wau)x.appendChild(A('bt',T.was,wau,1));if(tel)x.appendChild(A('bt o',T.call,'tel:'+tel));x.appendChild(A('bt o',T.nav,waze,1));f.appendChild(x)}
app.textContent='';app.appendChild(f);
}
draw();
addEventListener('hashchange',function(){if(!fx){o=dec(location.hash.slice(1));draw()}});
if(!fx&&/[?&]edit=1/.test(location.search)){
var ed=E('aside','ed'),F=[['l','שפה',['he','en']],['n','שם העסק'],['lg','לוגו: שם העסק באותיות באנגלית'],['rg','כיתוב מסתובב בחותם, באנגלית'],['tg','שורה מתחת לשם'],['p','טלפון'],['c','עיר'],['a','כתובת'],['hr','שעות: שבע שורות מראשון עד שבת, למשל 10:00-19:00. שורה ריקה היא יום סגור',1],['s','שירותים, מופרדים בפסיקים. מחיר מוסיפים כך: תספורת|60 ₪',1],['bk','קביעת תורים: אורך תור בדקות (ריק = בלי)'],['ig','שם המשתמש באינסטגרם'],['rt','דירוג בגוגל'],['rc','מספר ביקורות בגוגל'],['ll','מיקום: קו רוחב,קו אורך'],['pid','מזהה המקום בגוגל'],['m','קישור לעסק בגוגל מפות']];
ed.dir='rtl';ed.lang='he';ed.setAttribute('aria-label','עריכת הדוגמה');ed.appendChild(E('b','','עריכת הדוגמה'));
F.forEach(function(q){var lb=E('label','',q[1]),i,k=q[0];if(Array.isArray(q[2])){i=E('select');q[2].forEach(function(v){var op=E('option','',v);op.value=v;i.appendChild(op)});i.value=o[k]||q[2][0]}else{i=E(q[2]?'textarea':'input');i.value=k==='s'?(o.s||[]).join(', '):k==='hr'?(Array.isArray(o.hr)?o.hr:[]).join('\n'):o[k]||''}
i.addEventListener('input',function(){var v=i.value,a;if(k==='s'){o.s=v.split(',').map(function(s){return s.trim()}).filter(Boolean);if(!o.s.length)delete o.s}else if(k==='hr'){a=v.split('\n').map(function(s){return s.trim()}).slice(0,7);while(a.length<7)a.push('');if(a.some(Boolean))o.hr=a;else delete o.hr}else if(v)o[k]=v;else delete o[k];history.replaceState(null,'','?edit=1#'+enc(o));draw()});
lb.appendChild(i);ed.appendChild(lb)});
var cp=E('button','','העתקת קישור ללקוח');cp.type='button';cp.addEventListener('click',function(){var u=location.origin+'/demo/barber/#'+enc(o);if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){cp.textContent='הקישור הועתק'})});ed.appendChild(cp);
d.body.appendChild(ed);
}
})();
