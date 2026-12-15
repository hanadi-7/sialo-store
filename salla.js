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
 f.src=SITE+'?embed=1';w.appendChild(f);
 var h=document.querySelector('header,.store-header');
 var main=document.querySelector('main')||document.querySelector('.app-inner')||document.body;
 if(h&&h.parentNode&&!main.contains(h))h.parentNode.insertBefore(w,h.nextSibling);else main.insertBefore(w,main.firstChild);
 [].forEach.call(main.querySelectorAll('section.s-block, .s-block, salla-slider.home-slider'),function(x){if(!w.contains(x))x.style.display='none'});
 var fs=document.createElement('style');fs.textContent='footer.store-footer,.store-footer,body>footer{display:none!important}';document.head.appendChild(fs);
 addEventListener('message',function(e){if(e.data&&e.data.sialoH&&String(e.origin).indexOf('github.io')>-1){f.style.height=Math.ceil(e.data.sialoH)+'px'}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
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
