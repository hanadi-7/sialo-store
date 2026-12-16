(function(){if(document.getElementById('sxcss'))return;var l=document.createElement('link');l.id='sxcss';l.rel='stylesheet';l.href='https://hanadi-7.github.io/sialo-store/salla.css?t='+Math.floor(Date.now()/60000);document.head.appendChild(l)})();
/* ===== SIALO | ربط تصميم سيالو بمتجر سلة =====
   يُلصق في: تصميم المتجر ← تخصيص النسخة ← </> (تخصيص متقدم) ← JavaScript
   يعرض واجهة سيالو كاملة (بكل التحريكات) في الصفحة الرئيسية، وصفحات المنتجات والسلة والدفع تبقى من سلة. */
(function(){
var SITE='https://hanadi-7.github.io/sialo-store/';
function base(){var p=location.pathname.split('/').filter(Boolean);return (location.hostname==='salla.sa'&&p[0])?'/'+p[0]:''}
function isHome(){var p=location.pathname.replace(/\/+$/,'');return p===base()||p===''}
function run(){
 if(!isHome()||document.getElementById('sialoFrame'))return;
 var st=document.createElement('style');st.textContent='#sialoWrap{width:100%;background:#FFCED1;line-height:0}#sialoFrame{width:100%;border:0;display:block;height:1400px;transition:height .25s}';document.head.appendChild(st);
 var w=document.createElement('div');w.id='sialoWrap';
 var f=document.createElement('iframe');f.id='sialoFrame';f.title='SIALO';f.loading='eager';f.setAttribute('allow','autoplay; fullscreen');
 f.src=SITE+'?embed=1&st='+encodeURIComponent(location.origin+base());w.appendChild(f);
 var h=document.querySelector('header,.store-header');
 var main=document.querySelector('main')||document.querySelector('.app-inner')||document.body;
 if(h&&h.parentNode&&!main.contains(h))h.parentNode.insertBefore(w,h.nextSibling);else main.insertBefore(w,main.firstChild);
 [].forEach.call(main.querySelectorAll('section.s-block, .s-block, salla-slider.home-slider'),function(x){if(!w.contains(x))x.style.display='none'});
 var fs=document.createElement('style');fs.textContent='footer.store-footer,.store-footer,body>footer{display:none!important}';document.head.appendChild(fs);
 addEventListener('message',function(e){if(e.source===f.contentWindow&&e.data&&e.data.sialoH){f.style.height=Math.ceil(e.data.sialoH)+'px'}});
}
function sxReady(){document.documentElement.classList.add('sx-ready')}
function run2(){try{run()}catch(e){}setTimeout(sxReady,120)}
setTimeout(sxReady,3500);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run2);else run2();
})();

/* SIALO — افتتاحية الشعار لمتجر سلة
   الصقي هذا الكود في: تخصيص المتجر ← إعدادات متقدمة ← JS مخصص (باقة برو أو سبيشل)
   يظهر مرة واحدة في كل زيارة، مدته أقل من 3 ثوانٍ، ويقدر الزائر يتخطاه. */
(function(){
try{if(sessionStorage.getItem('sialoIntro'))return;sessionStorage.setItem('sialoIntro','1');}catch(e){}
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var P={"top": "https://hanadi-7.github.io/sialo-store/img/splash/top.webp", "bottom": "https://hanadi-7.github.io/sialo-store/img/splash/bottom.webp", "left": "https://hanadi-7.github.io/sialo-store/img/splash/left.webp", "right": "https://hanadi-7.github.io/sialo-store/img/splash/right.webp"},W='https://hanadi-7.github.io/sialo-store/img/splash/word.webp';
var css='#sl-in{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center}'+
'#sl-in .h{position:absolute;left:0;right:0;height:50.5%;transition:transform .9s cubic-bezier(.7,0,.2,1)}'+
'#sl-in .t{top:0;background:linear-gradient(#FFCED1,#FFE6E7)}#sl-in .b{bottom:0;background:linear-gradient(#FFE6E7,#FFCED1)}'+
'#sl-in.o .t{transform:translateY(-105%)}#sl-in.o .b{transform:translateY(105%)}'+
'#sl-in .m{position:relative;z-index:2;display:grid;justify-items:center;gap:20px;transition:opacity .4s,transform .9s}'+
'#sl-in.o .m{opacity:0;transform:scale(.6) translateY(-30vh)}'+
'#sl-in .f{position:relative;width:140px;height:143px}#sl-in .f img{position:absolute;inset:0;width:100%;height:100%;opacity:0}'+
'#sl-in .p0{animation:slT .8s .1s cubic-bezier(.2,.9,.3,1.2) forwards}#sl-in .p1{animation:slB .8s .25s cubic-bezier(.2,.9,.3,1.2) forwards}'+
'#sl-in .p2{animation:slL .8s .4s cubic-bezier(.2,.9,.3,1.2) forwards}#sl-in .p3{animation:slR .8s .6s cubic-bezier(.2,.9,.3,1.2) forwards,slH .5s 1.4s 2 ease-in-out}'+
'@keyframes slT{from{opacity:0;transform:translateY(-55vh) rotate(-120deg)}to{opacity:1;transform:none}}'+
'@keyframes slB{from{opacity:0;transform:translateY(55vh) rotate(120deg)}to{opacity:1;transform:none}}'+
'@keyframes slL{from{opacity:0;transform:translateX(-55vw) rotate(90deg)}to{opacity:1;transform:none}}'+
'@keyframes slR{from{opacity:0;transform:translateX(55vw) rotate(-90deg)}to{opacity:1;transform:none}}'+
'@keyframes slH{50%{transform:scale(1.12)}}'+
'#sl-in .w{width:210px;clip-path:inset(0 0 0 100%);animation:slW .9s 1.1s cubic-bezier(.6,0,.2,1) forwards}@keyframes slW{to{clip-path:inset(0 0 0 0)}}'+
'#sl-in .g{font-size:15px;color:#521E26;opacity:0;animation:slF .6s 1.8s forwards}@keyframes slF{to{opacity:1}}'+
'#sl-in button{position:absolute;z-index:3;bottom:28px;left:50%;transform:translateX(-50%);background:none;border:1px solid #521E26;color:#521E26;border-radius:30px;padding:8px 20px;font-size:14px;font-family:inherit;cursor:pointer}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var d=document.createElement('div');d.id='sl-in';
d.innerHTML='<div class="h t"></div><div class="h b"></div><div class="m"><div class="f">'+
['top','bottom','left','right'].map(function(k,i){return '<img class="p'+i+'" alt="" src="'+P[k]+'">'}).join('')+
'</div><img class="w" alt="SIALO \u0633\u064a\u0627\u0644\u0648" src="'+W+'"><div class="g">\u0623\u0646\u0627\u0642\u0629 \u0628\u0631\u0648\u062d \u0631\u064a\u0627\u0636\u064a\u0629</div></div><button type="button">\u062a\u062e\u0637\u0651\u064a</button>';
(document.body||document.documentElement).appendChild(d);
var done=false;function open(){if(done)return;done=true;d.classList.add('o');setTimeout(function(){d.remove()},1000)}
var t=setTimeout(open,3900);d.querySelector('button').onclick=function(){clearTimeout(t);open()};
})();
/* ===== قائمة سيالو (بدل قائمة سلة الجانبية) ===== */
(function(){
var G='https://hanadi-7.github.io/sialo-store/',IMG=G+'img/';
function base(){var p=location.pathname.split('/').filter(Boolean);return (location.hostname==='salla.sa'&&p[0])?'/'+p[0]:''}
var M=[['الأقسام'],
 ['i_home','الرئيسية','الصفحة الأولى للمتجر',null,'@home'],
 ['c_lace','تيشيرتات وبلوزات','بأرقام 23 · 90 · 74 · 98',['23','90','98','74','بولو','أوفر سايز'],'#c-lace'],
 ['c_leg','بناطيل رياضية','سيملس، شبك متقاطع، والمزيد',['سيملس','شبك متقاطع','قصّات انسيابية'],'#c-leggings'],
 ['c_hood','هوديات وجاكيتات','خفيفة وشفافة',['هوديات','جاكيتات'],'#c-hoodies'],
 ['c_sets','أطقم جاهزة','قطعتين مع بعض',null,'#c-sets'],
 ['c_new','وصل حديثاً','آخر ما نزل',null,'#c-new',1],
 ['i_med','الملابس الطبية','🔒 مغلق · قيد التجهيز',null,'#c-medical'],
 ['i_shoe','الأحذية','🔒 مغلق · قيد التجهيز',null,'#c-shoes'],
 ['فِرق الأرقام'],
 ['n23','فريق 23','STAY STRONG · 6 ألوان',null,'#t-23','#AE4252'],
 ['n90','فريق 90','ELEGANCE · 4 ألوان',null,'#t-90','#C6B292'],
 ['n74','فريق 74','SIALO · لونين',null,'#t-74','#5fb3ad'],
 ['n98','فريق 98','JERSEY · لونين',null,'#t-98','#2f7a52'],
 ['تجربتك'],
 ['i_size','دليل المقاسات','اعرفي مقاسك بدقيقة',null,'@size'],
 ['i_acc','حسابي','طلباتك وتتبّع الشحن',null,'@acc'],
 ['تواصلي معنا'],
 ['i_wa','واتساب 0558007522','نرد عليك بسرعة',null,'https://wa.me/966558007522'],
 ['i_wa','واتساب 0563854969','نرد عليك بسرعة',null,'https://wa.me/966563854969']];
var css='#sxd,#sxo{font-family:Tajawal,sans-serif;direction:rtl}'+
'#sxo{position:fixed;inset:0;z-index:2147482000;background:rgba(31,29,32,.55);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .4s}#sxo.on{opacity:1;pointer-events:auto}'+
'#sxd{position:fixed;top:0;bottom:0;right:0;z-index:2147482001;width:min(88vw,400px);background:#FFCED1;display:flex;flex-direction:column;transform:translateX(105%);transition:transform .55s cubic-bezier(.2,.8,.2,1);box-shadow:0 0 40px rgba(0,0,0,.25)}#sxd.on{transform:none}'+
'#sxd .hd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid rgba(82,30,38,.12);background:#FFE6E7}#sxd .hd img{height:40px}'+
'#sxd .x{width:44px;height:44px;border-radius:50%;border:0;background:#FFCED1;color:#521E26;font-size:22px;cursor:pointer}'+
'#sxd .srch{margin:14px 16px 6px;display:flex;align-items:center;gap:8px;background:#fff;border-radius:30px;padding:0 14px;border:1.5px solid rgba(82,30,38,.15)}'+
'#sxd .srch input{flex:1;border:0;outline:0;height:46px;font:16px Tajawal,sans-serif;background:none;color:#1F1D20}#sxd .srch svg{width:20px;fill:none;stroke:#521E26;stroke-width:1.8}'+
'#sxd nav{flex:1;overflow-y:auto;padding:6px 10px 20px}#sxd .grp{font-family:Alexandria,sans-serif;font-size:12.5px;color:#AE4252;margin:16px 8px 6px}'+
'#sxd .mi{box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:6px 8px;border:0;background:none;border-radius:16px;color:#521E26;font-family:Alexandria,sans-serif;font-weight:600;font-size:15.5px;text-align:start;text-decoration:none;opacity:0;transform:translateX(20px);cursor:pointer}'+
'#sxd.on .mi{animation:sxIn .5s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--d)*45ms + .15s)}@keyframes sxIn{to{opacity:1;transform:none}}'+
'#sxd .mi:hover{background:#FFE6E7}#sxd .mi .l{flex:1}#sxd .mi .l small{display:block;font-family:Tajawal,sans-serif;font-weight:400;font-size:12.5px;color:#8a5a62}'+
'#sxd .mi .th{width:46px;height:46px;border-radius:14px;background:#FFE6E7;display:grid;place-items:center;overflow:hidden;flex:none;border:1px dashed rgba(198,178,146,.9)}#sxd .mi .th img{height:44px;width:auto}'+
'#sxd .mi .th.n{font-family:Oswald,sans-serif;font-size:18px;color:#fff;border:0}#sxd .mi .bd2{font-family:Tajawal,sans-serif;font-size:11px;background:#AE4252;color:#fff;border-radius:10px;padding:2px 8px;margin-inline-start:8px}'+
'#sxd .mi .ch{width:22px;height:22px;transition:transform .3s;fill:none;stroke:#8a5a62;stroke-width:2}#sxd .mi.op .ch{transform:rotate(-90deg)}'+
'#sxd .sub{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s}#sxd .sub.op{grid-template-rows:1fr}#sxd .sub>div{overflow:hidden;display:flex;flex-wrap:wrap;gap:8px;padding:0 66px 0 8px}#sxd .sub.op>div{padding-bottom:10px}'+
'#sxd .sub a{background:#fff;border:1px solid rgba(82,30,38,.15);border-radius:20px;padding:7px 14px;font-size:13.5px;color:#521E26;text-decoration:none}'+
'#sxd .ft2{padding:14px 18px;background:#521E26;color:#f1d9dc;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px}#sxd .ft2 a{color:inherit;text-decoration:none}#sxd .ft2 b{color:#C6B292;font-family:Alexandria,sans-serif;font-weight:600}';
var Q={'#c-lace':'تيشيرت','#c-leggings':'بنطلون','#c-hoodies':'هودي','#c-sets':'طقم','#t-23':'23','#t-90':'90','#t-74':'74','#t-98':'98'};
function url(h){var b=location.origin+base();if(h==='@home')return b+'/';if(h==='@acc')return b+'/account/orders';if(h==='@size')return 'https://wa.me/966563854969?text='+encodeURIComponent('أبي أعرف مقاسي');if(/^https?:/.test(h))return h;if(h.charAt(0)==='#')return b+'/'+h;return b+'/'}
function build(){
 if(document.getElementById('sxd'))return;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var chev='<svg class="ch" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',d=0;
 var nav=M.map(function(m){if(m.length===1)return '<div class="grp">'+m[0]+'</div>';d++;
  var k=m[0],n=m[1],sub=m[2],subs=m[3],href=m[4],ex=m[5],num=k[0]==='n',ic=k[0]==='i';
  var th=num?'<span class="th n" style="background:'+ex+'">'+k.slice(1)+'</span>':ic?'<span class="th"><img src="'+IMG+'icon.png" alt="" style="height:24px"></span>':'<span class="th"><img src="'+IMG+k+'.webp" alt=""></span>';
  var u=url(href),ext=/^https?:\/\/wa\.me/.test(u);
  var inner=th+'<span class="l">'+n+(ex===1?'<span class="bd2">جديد</span>':'')+(sub?'<small>'+sub+'</small>':'')+'</span>'+chev;
  if(subs)return '<button class="mi" style="--d:'+d+'">'+inner+'</button><div class="sub"><div><a href="'+u+'"><b>عرض الكل</b></a>'+subs.map(function(x){return '<a href="'+u+'">'+x+'</a>'}).join('')+'</div></div>';
  return '<a class="mi" style="--d:'+d+'" href="'+u+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+inner+'</a>'}).join('');
 var o=document.createElement('div');o.id='sxo';
 var w=document.createElement('aside');w.id='sxd';w.setAttribute('aria-label','القائمة');
 w.innerHTML='<div class="hd"><img src="'+IMG+'sialo_logo.png" alt="SIALO سيالو"><button class="x" aria-label="إغلاق">✕</button></div>'+
 '<form class="srch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg><input name="q" placeholder="دوري على قطعة، رقم، أو لون"></form>'+
 '<nav>'+nav+'</nav><div class="ft2"><a href="https://wa.me/966563854969" target="_blank" rel="noopener">تحتاجين مساعدة؟ <b>واتساب 0563854969</b></a><span>SiaLo.ksa@</span></div>';
 document.body.appendChild(o);document.body.appendChild(w);
 var close=function(){w.classList.remove('on');o.classList.remove('on');document.documentElement.style.overflow=''};
 o.onclick=close;w.querySelector('.x').onclick=close;
 w.querySelector('form').onsubmit=function(e){e.preventDefault();var q=this.q.value.trim();if(q)location.href=base()+'/search?q='+encodeURIComponent(q)};
 [].forEach.call(w.querySelectorAll('button.mi'),function(b){b.onclick=function(){b.classList.toggle('op');b.nextElementSibling.classList.toggle('op')}});
 window.sialoOpenMenu=function(){w.classList.remove('on');void w.offsetWidth;w.classList.add('on');o.classList.add('on');document.documentElement.style.overflow='hidden'};
}
function isBurger(t){return t.closest('.mburger,[href="#mobile-menu"],[data-target="#mobile-menu"],button[aria-label*="القائمة"],button[aria-label*="menu" i],.sicon-menu,.header-btn .sicon-menu')}

/* شريط أقسام سيالو + زر القائمة (للكمبيوتر والجوال) */
function navBar(){
 if(document.getElementById('sxnav'))return;var hd=document.querySelector('header');if(!hd)return;
 var st=document.createElement('style');st.textContent='#sxnav{direction:rtl;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;padding:8px 14px;background:#FFE6E7;border-top:1px solid rgba(82,30,38,.12);border-bottom:1px solid rgba(82,30,38,.12);font-family:Alexandria,Tajawal,sans-serif}#sxnav a,#sxnav button{color:#521E26;text-decoration:none;font-size:14px;font-weight:600;padding:8px 14px;border-radius:30px;border:0;background:none;cursor:pointer;white-space:nowrap}#sxnav a:hover,#sxnav button:hover{background:#FFCED1}#sxnav .mb{display:flex;align-items:center;gap:6px;background:#521E26;color:#FFE6E7}#sxnav .mb:hover{background:#AE4252}#sxnav .lk{opacity:.55}#sxnav .nw{color:#AE4252}@media(max-width:1023px){#sxnav{justify-content:flex-start;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}#sxnav::-webkit-scrollbar{display:none}}';
 document.head.appendChild(st);
 var n=document.createElement('nav');n.id='sxnav';n.setAttribute('aria-label','أقسام سيالو');
 var items=[['☰ القائمة','@menu'],['الرئيسية','@home'],['تيشيرتات وبلوزات','#c-lace'],['بناطيل رياضية','#c-leggings'],['هوديات وجاكيتات','#c-hoodies'],['أطقم جاهزة','#c-sets'],['وصل حديثاً','#c-new','nw'],['الملابس الطبية 🔒','#c-medical','lk']];
 n.innerHTML=items.map(function(i){return i[1]==='@menu'?'<button class="mb" type="button">'+i[0]+'</button>':'<a class="'+(i[2]||'')+'" href="'+(i[1]==='@home'?location.origin+base()+'/':url(i[1]))+'">'+i[0]+'</a>'}).join('');
 hd.appendChild(n);
 n.querySelector('.mb').onclick=function(e){e.preventDefault();build();window.sialoOpenMenu()};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',navBar);else navBar();
setTimeout(navBar,1500);
document.addEventListener('click',function(e){var b=isBurger(e.target);if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();build();window.sialoOpenMenu()},true);
})();

/* ===== صفحات أقسام سيالو داخل سلة (منتجات المتجر نفسه) ===== */
(function(){
var NM={377633662:'تيشيرت دانتيل ابيض أوفر سايز',773559444:'بلوزة كاجوال بيضاء 74',1439552150:'بلوزة دانتيل سوداء 90 ELEGANCE',1303161550:'بلوزة دانتيل كحلي 90 ELEGANCE',1767303368:'بلوزة دانتيل بيج كريمي 90 ELEGANCE',353900234:'هودي خفيف باللون الوردي',291561265:'هودي خفيف باللون الأخضر الفاتح',251083836:'هودي خفيف باللون الاصفر',1490836285:'هودي خفيف باللون الكحلي',1556922129:'بلوزة دانتيل سوداء بياقة بولو 23',2021063955:'بلوزة نسائية رقم 23',1138915615:'تيشيرت دانتيل بنفسجية بياقة بولو 23',720471929:'جاكيت سماوي بكابيشون سحاب',81700474:'جاكيت بكابيشون أبيض شفاف سحاب',545317956:'جاكيت بكابيشون أسود شفاف سحاب',19230369:'تيشيرت دانتيل كحلي أوفر سايز',1392741794:'تيشيرت جيرسي وردي بدانتيل على الصدر',2125843372:'تيشيرت دانتيل أحمر بنجوم على الأكمام',1600796297:'بنطلون رياضي نسائي أخضر زيتي سيملس بخطوط بارزة',691492234:'بنطلون رياضي نسائي وردي سيملس بخطوط بارزة',2065462411:'بنطلون رياضي نسائي سماوي بقصّات انسيابية',1646498549:'بنطلون رياضي نسائي رمادي فاتح بجيوب جانبية',1007202806:'بنطلون رياضي نسائي أسود بشبك متقاطع',1538457584:'تيشيرت كروب دانتيل فيروزية 74',171809246:'تيشيرت جيرسي خضراء 98 بدانتيل',63760089:'تيشيرت دانتيل بيضاء 23 STAY STRONG',1571358170:'تيشيرت دانتيل وردية 90 ELEGANCE',202682112:'تيشيرت رياضي نسائي من سيالو',1509019137:'تيشيرت رياضي نسائي أبيض من سيالو',96144387:'بنطلون رياضي نسائي رمادي',1050036590:'بنطلون رياضي نسائي بنفسجي',1515747176:'بنطلون رياضي نسائي عنابي',100906346:'بنطلون رياضي نسائي بيج',1407767659:'بنطلون رياضي نسائي أبيض بشبك متقاطع'};
var TEES=[1138915615,1556922129,2125843372,63760089,2021063955,1571358170,1439552150,1303161550,1767303368,773559444,1538457584,1392741794,171809246,377633662,19230369,202682112,1509019137];
var LEG=[1007202806,1407767659,1600796297,691492234,2065462411,1646498549,96144387,1050036590,1515747176,100906346];
var HOOD=[353900234,291561265,251083836,1490836285,720471929,81700474,545317956];
var S={
 'c-lace':['تيشيرتات وبلوزات','دانتيل بأرقام الفِرق 23 · 90 · 74 · 98',TEES,'#AE4252'],
 'c-leggings':['بناطيل رياضية','سيملس، شبك متقاطع، وقصّات انسيابية',LEG,'#3b1820'],
 'c-hoodies':['هوديات وجاكيتات','خفيفة وشفافة لكل طلعة',HOOD,'#521E26'],
 'c-sets':['أطقم جاهزة','نسّقي قطعة فوق وقطعة تحت',TEES.slice(0,6).concat(LEG.slice(0,6)),'#6b2a35'],
 'c-new':['وصل حديثاً','آخر ما نزل في سيالو',[63760089,1571358170,171809246,1538457584,1007202806,1407767659,720471929,353900234],'#AE4252'],
 't-23':['فريق 23','STAY STRONG',[1138915615,1556922129,2125843372,63760089,2021063955],'#AE4252'],
 't-90':['فريق 90','ELEGANCE',[1571358170,1439552150,1303161550,1767303368],'#a08a62'],
 't-74':['فريق 74','SIALO',[773559444,1538457584],'#3f8f8a'],
 't-98':['فريق 98','JERSEY',[1392741794,171809246],'#2f7a52'],
 'c-medical':['الملابس الطبية','',null,'#521E26'],'c-shoes':['الأحذية','',null,'#521E26']};
var css='#sxsec{direction:rtl;font-family:Tajawal,sans-serif;background:#FFCED1;min-height:70vh;padding-bottom:40px}'+
'#sxsec .hero{position:relative;color:#fff;padding:46px 20px 40px;text-align:center;overflow:hidden}#sxsec .hero:before{content:"";position:absolute;inset:0;background:radial-gradient(60% 90% at 50% 0%,rgba(255,255,255,.18),transparent)}'+
'#sxsec .hero small{display:block;font-family:Marcellus,serif;letter-spacing:.3em;color:#C6B292;font-size:13px;margin-bottom:8px}#sxsec h1{color:#fff!important;font-family:Alexandria,sans-serif;font-size:clamp(28px,5vw,46px);margin:0;font-weight:800}#sxsec .hero p{margin:10px 0 0;color:#FFE6E7!important}'+
'#sxsec .crumb{max-width:1200px;margin:16px auto 0;padding:0 16px;color:#8a5a62;font-size:13px}#sxsec .crumb a{color:#521E26;text-decoration:none}'+
'#sxsec .grid{max-width:1200px;margin:18px auto 0;padding:0 14px;display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px}@media(min-width:900px){#sxsec .grid{grid-template-columns:repeat(4,1fr);gap:20px}}'+
'#sxsec .pc{background:#FFE6E7;border-radius:22px;overflow:hidden;text-decoration:none;color:#521E26;display:flex;flex-direction:column;box-shadow:0 6px 20px rgba(82,30,38,.08);transition:transform .3s;opacity:0;animation:sxUp .6s forwards}#sxsec .pc:hover{transform:translateY(-4px)}@keyframes sxUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}'+
'#sxsec .pc .im{aspect-ratio:3/4;background:#fff;display:grid;place-items:center;overflow:hidden}#sxsec .pc .im img{width:100%;height:100%;object-fit:cover}'+
'#sxsec .pc .tx{padding:12px 14px 14px}#sxsec .pc h3{font-family:Alexandria,sans-serif;font-size:14.5px;margin:0 0 6px;line-height:1.5;min-height:43px}#sxsec .pc .pr{font-family:Oswald,sans-serif;font-size:18px;color:#AE4252}#sxsec .pc .pr small{font-family:Tajawal;font-size:12px;color:#8a5a62}'+
'#sxsec .pc .bt{margin-top:10px;display:block;text-align:center;background:#521E26;color:#FFE6E7;border-radius:30px;padding:9px;font-weight:700;font-size:13.5px}#sxsec .pc.out .bt{background:#c9b3b6}'+
'#sxsec .lock{max-width:520px;margin:40px auto;text-align:center;background:#FFE6E7;border-radius:28px;padding:40px 24px;color:#521E26}#sxsec .lock .ic{width:84px;height:84px;margin:0 auto 14px;border-radius:50%;border:2px solid #C6B292;display:grid;place-items:center;font-size:34px}#sxsec .lock a{display:inline-block;margin-top:16px;background:#521E26;color:#fff;border-radius:30px;padding:10px 22px;text-decoration:none}'+
'#sxsec .ld{grid-column:1/-1;text-align:center;color:#8a5a62;padding:40px}';
function base(){var p=location.pathname.split('/').filter(Boolean);return (location.hostname==='salla.sa'&&p[0])?'/'+p[0]:''}
function hide(on){var m=document.querySelector('main')||document.querySelector('.store-content')||document.querySelector('#app');var kids=document.body.children;for(var i=0;i<kids.length;i++){var k=kids[i];if(k.tagName==='HEADER'||k.id==='sxsec'||k.id==='sxd'||k.id==='sxo'||k.tagName==='SCRIPT'||k.tagName==='STYLE'||k.tagName==='FOOTER')continue;if(k.querySelector&&k.querySelector('header'))continue;k.style.display=on?'none':''}}
function card(p,i){var id=p.id,img=(p.image&&p.image.url)||((p.images||[])[0]||{}).url||'',out=p.is_out_of_stock||p.is_available===false;
 return '<a class="pc'+(out?' out':'')+'" style="animation-delay:'+(i*60)+'ms" href="'+(p.url||(base()+'/x/p'+id))+'"><div class="im">'+(img?'<img loading="lazy" src="'+img+'" alt="">':'')+'</div><div class="tx"><h3>'+(NM[id]||p.name)+'</h3><div class="pr">'+(p.price||p.regular_price)+' <small>ر.س</small></div><span class="bt">'+(out?'نفدت الكمية':'اختاري مقاسك')+'</span></div></a>'}
function show(key){var s=S[key]||(/^s-\d+$/.test(key)?['طقم جاهز']:null);if(!s)return;var w=document.getElementById('sxsec');
 if(!w){var st=document.createElement('style');st.textContent='#sxsec{position:fixed;inset:0;z-index:2147481000;background:#FFCED1;transform:translateY(100%);transition:transform .6s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;direction:rtl}#sxsec.on{transform:none}#sxsec .sb{flex:none;display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 12px;background:rgba(255,206,209,.95);border-bottom:1px solid rgba(82,30,38,.12)}#sxsec .sb button{border:0;background:none;color:#521E26;font:600 15px Alexandria,Tajawal,sans-serif;display:flex;align-items:center;gap:4px;min-height:44px;cursor:pointer}#sxsec .sb img{height:36px}#sxsec .sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}#sxsec iframe{display:block;width:100%;border:0;min-height:100%}';document.head.appendChild(st);
  w=document.createElement('section');w.id='sxsec';w.innerHTML='<div class="sb"><button type="button" class="bk">‹ رجوع</button><img src="https://hanadi-7.github.io/sialo-store/img/sialo_logo.png" alt="SIALO"><button type="button" class="mn">☰</button></div><div class="sc"></div>';document.body.appendChild(w);
  w.querySelector('.bk').onclick=function(){if(history.length>1&&window.__sxPushed){history.back()}else{location.hash=''}};
  w.querySelector('.mn').onclick=function(){var b=document.querySelector('#sxnav .mb');if(b)b.click()};
  window.addEventListener('message',function(e){var f=w.querySelector('iframe');if(f&&e.source===f.contentWindow&&e.data&&e.data.sialoH){f.style.height=e.data.sialoH+'px'}});}
 var sc=w.querySelector('.sc');sc.innerHTML='<iframe title="'+s[0]+'" src="https://hanadi-7.github.io/sialo-store/?embed=1&view=1&st='+encodeURIComponent(location.origin+base())+'&t='+Math.floor(Date.now()/60000)+'#'+key+'" scrolling="no"></iframe>';sc.scrollTop=0;
 window.__sxPushed=true;w.classList.remove('on');void w.offsetWidth;w.classList.add('on');document.documentElement.style.overflow='hidden';
}
function route(){var d=document.getElementById('sxd'),o=document.getElementById('sxo');if(d){d.classList.remove('on');o&&o.classList.remove('on');document.documentElement.style.overflow=''}var h=(location.hash||'').slice(1);if(S[h]||/^s-\d+$/.test(h)){show(h);return true}var w=document.getElementById('sxsec');if(w&&w.classList.contains('on')){w.classList.remove('on');document.documentElement.style.overflow='';setTimeout(function(){if(!w.classList.contains('on'))w.querySelector('.sc').innerHTML=''},650)}return false}
window.addEventListener('hashchange',route);
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;try{var u=new URL(a.href);if(u.origin===location.origin&&u.pathname===location.pathname&&!u.hash&&location.hash){e.preventDefault();history.pushState('',document.title,u.pathname+u.search);route();window.scrollTo({top:0,behavior:'smooth'})}}catch(_){}},true);
var tries=0;(function wait(){if(document.querySelector('header')&&(window.salla&&salla.api)||tries++>40){route()}else setTimeout(wait,150)})();
})();
