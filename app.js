(function(){
var d=document,he=d.documentElement.lang==='he',rm=matchMedia('(prefers-reduced-motion:reduce)').matches,MAIL='hello@lookfirstweb.com',NL=String.fromCharCode(10);
function $(s,r){return (r||d).querySelector(s)}
function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var T=he?{
nav:['שירותים','ביקורות','צור קשר'],rev:'הביקורות שלכם מגוגל',play:'נגן',pause:'השהה',open:'לצפייה',sample:'עיצוב לדוגמה',close:'סגירה',phone:'תצוגת נייד',desk:'תצוגת מחשב',pick:'אני רוצה דוגמה כזאת',live:'אתר פעיל',visit:'לאתר עצמו',
s:[{k:'auto',l:'מוסך',n:'המוסך שלך',h:'מוסך אמין. מתקנים נכון בפעם הראשונה.',p:'בלמים, טיפולים, מיזוג וטסט. פתוח היום עד 18:00.',a:'התקשרו עכשיו',b:'ניווט',c:['בלמים','טיפול שנתי','מיזוג','טסט']},
{k:'barber',l:'מספרה',n:'המספרה שלך',h:'תספורת חדה. בלי לחכות בתור.',p:'קובעים תור בלחיצה אחת בוואטסאפ.',a:'לקביעת תור',b:'מחירון',c:['תספורת','פייד','זקן','ילדים']},
{k:'cafe',l:'בית קפה',n:'הקפה שלך',h:'קפה טרי ומאפה חם, כל בוקר',p:'התפריט של היום והדרך אלינו, בשתי לחיצות.',a:'לתפריט',b:'איך מגיעים',c:['אספרסו','מאפים','ארוחת בוקר','טייק אוויי']},
{k:'trade',l:'בעל מקצוע',n:'העסק שלך',h:'אינסטלציה וחשמל, מתקנים באותו יום',p:'הצעת מחיר בחינם תוך דקות.',a:'הצעת מחיר',b:'התקשרו',c:['אינסטלציה','חשמל','מיזוג','תיקונים']}],
step:'שלב {i} מתוך 4',back:'חזרה',next:'המשך',send:'שליחת הבקשה',
q:['איזה עסק יש לכם?','ספרו לנו על העסק','איזו חבילה מעניינת אתכם?','לאן לשלוח את הדוגמה?'],
types:['מוסך','מספרה או קוסמטיקה','מסעדה או בית קפה','בעל מקצוע','אחר'],
f:['שם העסק','עיר','קישור לעמוד העסק בגוגל או בפייסבוק (לא חובה)','אימייל','טלפון (לא חובה)','משהו שחשוב שנדע (לא חובה)'],
third:['דף נחיתה בסיסי, 399 ₪','דף נחיתה מקצועי, 990 ₪','אתר עסקי, 2,990 ₪','עוד לא החלטתי'],
k:['סוג העסק','שם העסק','עיר','קישור','חבילה','אימייל','טלפון','הערות'],
note:'הפרטים משמשים רק להכנת הדוגמה ולמענה אליכם. <a href="/privacy.html" hreflang="en">מדיניות הפרטיות</a> (באנגלית).',
subj:'בקשה לדוגמה בחינם: ',ask:'אשמח לקבל דוגמה בחינם של האתר שלי.',
done:'<strong>אפליקציית המייל שלכם אמורה להיפתח עם הבקשה מוכנה.</strong> לחצו שליחה, ונחזור אליכם תוך שני ימי עסקים.',alt:'לא נפתח? כתבו לנו אל ',copy:'העתקת הבקשה',copied:'הועתק'
}:{
nav:['Services','Reviews','Contact'],rev:'Your Google reviews',play:'Play',pause:'Pause',open:'View',sample:'Sample design',close:'Close',phone:'Phone view',desk:'Desktop view',pick:'I want one like this',live:'Live site',visit:'Visit the live site',
s:[{k:'auto',l:'Auto repair',n:'Your Auto Shop',h:'Honest repairs, done right the first time',p:'Brakes, oil, A/C and inspections. Open today until 6 PM.',a:'Call now',b:'Get directions',c:['Brakes','Oil change','A/C','Inspection']},
{k:'barber',l:'Barbershop',n:'Your Barbershop',h:'Sharp cuts. No waiting around.',p:'Book in one tap. Walk-ins welcome until 7 PM.',a:'Book a cut',b:'See prices',c:['Haircut','Fade','Beard','Kids']},
{k:'cafe',l:'Café',n:'Your Café',h:'Fresh coffee and warm pastry, every morning',p:'See today\'s menu and find us in two taps.',a:'View menu',b:'Find us',c:['Espresso','Pastry','Breakfast','Takeaway']},
{k:'trade',l:'Contractor',n:'Your Company',h:'Plumbing and electrical, fixed the same day',p:'Free quote in minutes.',a:'Get a free quote',b:'Call now',c:['Plumbing','Electrical','A/C','Repairs']}],
step:'Step {i} of 4',back:'Back',next:'Next',send:'Send my request',
q:['What kind of business is it?','Tell us about the business','What should your site do first?','Where should we send your preview?'],
types:['Auto repair','Barber or beauty','Restaurant or café','Contractor or trade','Other'],
f:['Business name','City and state','Link to your Google or Facebook page (optional)','Your email','Phone (optional)','Anything we should know (optional)'],
third:['Get more phone calls','Show services and prices','Help people find us','Take quote requests'],
k:['Type of business','Business name','City and state','Link','Main goal','My email','Phone','Notes'],
note:'We use these details only to prepare your preview and to reply to you. See our <a href="/privacy.html">privacy policy</a>.',
subj:'Free preview request: ',ask:'Please send me a free preview of my website.',
done:'<strong>Your email app should now be open with your request.</strong> Press send and we will reply within 2 business days.',alt:'It did not open? Write to ',copy:'Copy my request',copied:'Copied'
};
var S=T.s,name='',EW={k:'ew',l:'East & West Travel',n:'East & West',h:'חופשה בתאילנד, מתוכננת עד הפרט האחרון',p:'מתכננים איתכם כל פרט, ואיש קשר אחד מלווה אתכם עד שחוזרים הביתה.',a:'לתכנון החופשה',b:'לכל היעדים',c:['פוקט','קו סמוי','בנגקוק','קרבי'],v:['יעדים','מדריכים','צור קשר'],e:'מענה עד 24 שעות',url:'https://www.eastandwestltd2021.top/'},A=[EW].concat(S);
function ms(s,m){var i=S.indexOf(s);return '<div class="ms t-'+s.k+(m?' m':'')+'"'+(s.url?' dir="rtl" lang="he"':'')+'><div><div class="n"><b'+(i<0?'':' data-n="'+i+'"')+'>'+esc(i<0?s.n:name||s.n)+'</b><i><s>'+(s.v||T.nav).join('</s><s>')+'</s></i><u>'+s.a+'</u></div><div class="h"><div><strong>'+s.h+'</strong><p>'+s.p+'</p><div class="bt"><u>'+s.a+'</u><u>'+s.b+'</u></div></div><div class="ph"></div></div><div class="f"><span>'+s.c.join('</span><span>')+'</span><em>'+(s.e||'★★★★★ '+T.rev)+'</em></div></div></div>'}

var hero=$('.hero'),rig=$('.rig'),scr=$('#scr'),fon=$('#fon'),ctl=$('#ctl');
if(scr&&ctl){
var cur=0,play=!rm,t0=performance.now(),prog=0,DUR=5200,tabs=[],seen=true;
A.forEach(function(s){scr.appendChild(el('div','scene',ms(s)));if(fon)fon.appendChild(el('div','scene',ms(s,1)))});
scr.setAttribute('aria-hidden','true');
var pp=el('button','pp');pp.type='button';ctl.appendChild(pp);
A.forEach(function(s,i){var b=el('button','tab',esc(s.l));b.type='button';b.addEventListener('click',function(){go(i)});ctl.appendChild(b);tabs.push(b)});
function setPP(){pp.textContent=play?T.pause:T.play}
function go(i){cur=i;prog=0;t0=performance.now();if(fon)fon.classList.toggle('r',!(he||A[i].url));[scr,fon].forEach(function(c){if(c)[].forEach.call(c.children,function(n,j){n.classList.toggle('on',j===i)})});tabs.forEach(function(b,j){b.setAttribute('aria-pressed',j===i);b.style.setProperty('--p',0)})}
pp.addEventListener('click',function(){play=!play;t0=performance.now()-prog*DUR;setPP()});
function tick(n){if(play&&seen){prog=(n-t0)/DUR;if(prog>=1)go((cur+1)%A.length);else tabs[cur].style.setProperty('--p',prog.toFixed(3))}requestAnimationFrame(tick)}
setPP();go(0);requestAnimationFrame(tick);
d.addEventListener('visibilitychange',function(){t0=performance.now()-prog*DUR});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;t0=performance.now()-prog*DUR}).observe(scr);
}
if(hero&&rig&&!rm){
var sc=function(){var r=hero.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height*.42)));rig.style.setProperty('--tilt',(17*(1-p)).toFixed(2));rig.style.setProperty('--sc',(.9+.1*p).toFixed(3))};
addEventListener('scroll',sc,{passive:true});sc();
hero.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;rig.style.setProperty('--ry',((e.clientX/innerWidth-.5)*8).toFixed(2));rig.style.setProperty('--rx',((.5-e.clientY/innerHeight)*4).toFixed(2))});
}
var cv=$('.dust');
if(cv&&cv.getContext&&hero){
var cx=cv.getContext('2d'),P=[],W=0,Hh=0,on=false,vis=true,i;
var rs=function(){var q=Math.min(2,devicePixelRatio||1);W=cv.width=Math.round(cv.clientWidth*q);Hh=cv.height=Math.round(cv.clientHeight*q)};
var seed=function(p,z){p.x=(Math.random()-.5)*2;p.y=(Math.random()-.5)*2;p.z=z;return p};
for(i=0;i<90;i++)P.push(seed({},Math.random()*.95+.05));
var draw=function(){on=false;cx.clearRect(0,0,W,Hh);cx.fillStyle='#fff';for(var j=0;j<P.length;j++){var p=P[j];if(!rm)p.z-=.0011;if(p.z<=.03)seed(p,1);var k=.55/p.z,x=W/2+p.x*k*W*.5,y=Hh*.4+p.y*k*Hh*.5;if(x<0||x>W||y<0||y>Hh){seed(p,1);continue}cx.globalAlpha=Math.min(.85,(1-p.z)*.9);cx.beginPath();cx.arc(x,y,(1-p.z)*1.7*(W/1400)+.4,0,6.3);cx.fill()}if(vis&&!rm&&!on){on=true;requestAnimationFrame(draw)}};
rs();addEventListener('resize',rs);
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!rm&&!on){on=true;requestAnimationFrame(draw)}}).observe(hero);
draw();
}
var wk=$('#works'),dlg=$('#dlg'),di=0,dm=false;
function rd(){var s=A[di];dlg.innerHTML='<div class="dl-h"><h3>'+esc(s.l)+'<small>'+(s.url?T.live:T.sample)+'</small></h3><button class="x" type="button" aria-label="'+T.close+'">×</button></div><div class="dl-v'+(dm?' m':'')+'" aria-hidden="true">'+ms(s,dm)+'</div><div class="dl-f"><button type="button" class="btn ghost tg">'+(dm?T.desk:T.phone)+'</button>'+(s.url?'<a class="btn" href="'+s.url+'" target="_blank" rel="noopener">'+T.visit+'</a>':'<a class="btn" href="#start" data-pick="1">'+T.pick+'</a>')+'</div>'}
if(wk){
A.forEach(function(s,i){var c=el('div','wk','<span class="fr" aria-hidden="true">'+ms(s)+'</span><button class="wl" type="button">'+esc(s.l)+'<small>'+(s.url?T.live:T.open)+'</small></button>');
$('.wl',c).addEventListener('click',function(){if(!dlg||!dlg.showModal)return;di=i;dm=false;rd();dlg.showModal()});
if(!rm){c.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=c.getBoundingClientRect();c.style.setProperty('--y',((e.clientX-r.left)/r.width-.5)*7+'deg');c.style.setProperty('--x',(.5-(e.clientY-r.top)/r.height)*6+'deg')});c.addEventListener('pointerleave',function(){c.style.setProperty('--x','0deg');c.style.setProperty('--y','0deg')})}
wk.appendChild(c)});
if(dlg)dlg.addEventListener('click',function(e){var t=e.target;if(t===dlg||t.closest('.x'))dlg.close();else if(t.closest('.tg')){dm=!dm;rd();$('.tg',dlg).focus()}else if(t.closest('[data-pick]')){var r=d.querySelectorAll('#wf [name=type]')[S.indexOf(A[di])];if(r)r.checked=true;dlg.close()}});
}
var bn=$('#bn');
if(bn)bn.addEventListener('input',function(){name=bn.value.trim();[].forEach.call(d.querySelectorAll('[data-n]'),function(e){e.textContent=name||S[e.getAttribute('data-n')].n});var w=$('#wf [name=business]');if(w)w.value=name});
var wz=$('#wiz');
if(wz){
var ops=function(n,a){return '<div class="ops">'+a.map(function(o,i){return '<label class="op"><input type="radio" name="'+n+'" value="'+esc(o)+'"'+(i?'':' required')+'><span>'+o+'</span></label>'}).join('')+'</div>'},
inp=function(n,i,x){return '<label>'+T.f[i]+(n==='notes'?'<textarea name="notes"></textarea>':'<input name="'+n+'" '+x+'>')+'</label>'};
wz.innerHTML='<form id="wf" novalidate><p class="pg" aria-live="polite"></p><div class="bar"><i></i></div>'+
'<fieldset class="st"><legend>'+T.q[0]+'</legend>'+ops('type',T.types)+'</fieldset>'+
'<fieldset class="st" hidden><legend>'+T.q[1]+'</legend>'+inp('business',0,'required autocomplete="organization"')+inp('city',1,'autocomplete="address-level2"')+inp('link',2,'inputmode="url" dir="ltr"')+'</fieldset>'+
'<fieldset class="st" hidden><legend>'+T.q[2]+'</legend>'+ops('third',T.third)+'</fieldset>'+
'<fieldset class="st" hidden><legend>'+T.q[3]+'</legend>'+inp('email',3,'type="email" required autocomplete="email" dir="ltr"')+inp('phone',4,'type="tel" autocomplete="tel" dir="ltr"')+inp('notes',5)+'<p class="note">'+T.note+'</p></fieldset>'+
'<div class="wn"><button type="button" class="btn ghost bk">'+T.back+'</button><button type="submit" class="btn nx"></button></div></form><div class="done" hidden tabindex="-1" role="status"></div>';
var f=$('#wf'),sts=f.querySelectorAll('.st'),st=0,bk=$('.bk',f),nx=$('.nx',f),dn=$('.done',wz);
var show=function(foc){[].forEach.call(sts,function(x,i){x.hidden=i!==st});$('.pg',f).textContent=T.step.replace('{i}',st+1);$('.bar i',f).style.width=(st+1)*25+'%';bk.hidden=!st;nx.textContent=st===3?T.send:T.next;if(foc){var a=$('input,textarea',sts[st]);if(a)a.focus()}};
var v=function(k){var e=f.elements[k];return e?String(e.value||'').trim():''};
if(name)f.elements.business.value=name;
bk.addEventListener('click',function(){if(st){st--;show(1)}});
f.addEventListener('submit',function(e){e.preventDefault();var bad=[].filter.call(sts[st].querySelectorAll('input,textarea'),function(x){return !x.checkValidity()})[0];if(bad){bad.reportValidity();return}
if(st<3){st++;show(1);return}
var vals=[v('type'),v('business'),v('city'),v('link'),v('third'),v('email'),v('phone'),v('notes')],b=vals.map(function(x,i){return x?T.k[i]+': '+x:''}).filter(Boolean).join(NL)+NL+NL+T.ask;
location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(T.subj+v('business'))+'&body='+encodeURIComponent(b);
f.hidden=true;dn.hidden=false;dn.innerHTML='<p>'+T.done+'</p><p>'+T.alt+'<a href="mailto:'+MAIL+'">'+MAIL+'</a></p><button type="button" class="btn ghost cp">'+T.copy+'</button>';
$('.cp',dn).addEventListener('click',function(){var c=this;if(navigator.clipboard)navigator.clipboard.writeText(b).then(function(){c.textContent=T.copied})});dn.focus()});
show();
}
})();
