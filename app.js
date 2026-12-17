/* Samvid app layer: bottom tabs, in-app sheets, undo, error safety net, install timing, offline. */
(function(){
var SRC=(document.currentScript&&document.currentScript.src)||'';var BASE=SRC?SRC.replace(/app\.js(\?.*)?$/,''):'/';
var IDX=/index\.html$/.test(location.pathname)?'index.html':'';var L=function(p){return p.charAt(0)==='#'?BASE+IDX+p:BASE+p+((p===''||/\/$/.test(p))?IDX:'');};
var css='html{-webkit-text-size-adjust:100%}*{touch-action:manipulation}'+
'.svtabs{position:fixed;left:0;right:0;bottom:0;z-index:20;background:rgba(17,19,17,.97);border-top:1px solid rgba(255,255,255,.1);padding-bottom:env(safe-area-inset-bottom);backdrop-filter:blur(10px)}'+
'.svtabs .in{max-width:560px;margin:0 auto;display:grid;grid-template-columns:repeat(5,1fr)}.svtabs button{all:unset;cursor:pointer}'+
'.svtabs a,.svtabs button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px 9px;color:#A9ADA6;text-decoration:none;font:600 11.5px Inter,system-ui,sans-serif}'+
'.svtabs a svg,.svtabs button svg{width:23px;height:23px}.svtabs .on{color:#A3E635}.svmore{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:4px 0 14px}.svmore a{display:flex;flex-direction:column;gap:2px;padding:14px;border-radius:14px;background:#111311;border:1px solid rgba(255,255,255,.12);color:#F4F4F0;text-decoration:none;font:700 15px Inter,sans-serif}.svmore a span{font:500 12.5px Inter,sans-serif;color:#A9ADA6}.svmore a.wa{grid-column:1/-1;background:#A3E635;color:#111311;border-color:#A3E635;align-items:center}.svmore a.wa span{color:#1B1E1B}'+
'@media(max-width:899px){body.svapp{padding-bottom:calc(64px + env(safe-area-inset-bottom))}body.svapp .bar{bottom:calc(58px + env(safe-area-inset-bottom))!important}body.svapp .wrap{padding-bottom:190px!important}body.svapp .toast{bottom:170px!important}}@media(min-width:900px){.svtabs{display:none}}'+
'.svsheet{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .18s}'+
'.svsheet.on{opacity:1}.svsheet .pn{width:100%;max-width:560px;background:#1B1E1B;border-top-left-radius:22px;border-top-right-radius:22px;padding:22px 18px calc(18px + env(safe-area-inset-bottom));transform:translateY(30px);transition:transform .2s;border:1px solid rgba(255,255,255,.1)}'+
'.svsheet.on .pn{transform:none}.svsheet h3{margin:0 0 6px;font:800 19px "Plus Jakarta Sans",Inter,sans-serif;color:#F4F4F0}.svsheet p{margin:0 0 16px;color:#A9ADA6;font:15px/1.5 Inter,sans-serif}'+
'.svsheet .bt{display:flex;gap:10px}.svsheet button,.svsheet a.b{flex:1;min-height:50px;border-radius:14px;border:1px solid rgba(255,255,255,.22);background:transparent;color:#F4F4F0;font:700 16px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none}'+
'.svsheet .ok{background:#A3E635;border-color:#A3E635;color:#111311}.svsheet .dg{background:#F87171;border-color:#F87171;color:#111311}'+
'.svundo{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(130px + env(safe-area-inset-bottom));z-index:40;background:#F4F4F0;color:#111311;border-radius:14px;padding:10px 10px 10px 16px;display:flex;gap:14px;align-items:center;font:600 14px Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4);max-width:92vw}'+
'.svundo button{border:0;background:#111311;color:#A3E635;font:800 14px Inter,sans-serif;border-radius:10px;padding:9px 14px;cursor:pointer}';
css+='.svtop{display:none!important}@media(min-width:900px){.svtop{display:flex!important;gap:4px;margin-left:auto;flex-wrap:wrap;justify-content:flex-end}.svtop a{color:#A9ADA6!important;text-decoration:none;font:600 14px Inter,system-ui,sans-serif!important;letter-spacing:0!important;padding:8px 12px;border-radius:10px;white-space:nowrap}.svtop a:hover{color:#F4F4F0;background:rgba(255,255,255,.06)}.svtop a.on{color:#111311!important;background:#A3E635}body.svhastop header .hd>.t{display:none}body.svhastop header .hd{max-width:1180px!important}}.svmore+h3,.svmore~h3{margin-top:6px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var I={today:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',check:'<path d="M9 6h11M9 12h11M9 18h11M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5"/>',fix:'<path d="M4 5h5v4H4zM4 15h5v4H4zM9 7h3v10H9M12 12h3M15 10h5v4h-5z"/>',cv:'<path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/>',more:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'};
function tabs(){var cur=document.body.getAttribute('data-tab');if(!cur)return;document.body.classList.add('svapp');
 var T=[['today','today/','Today'],['check','checklist/','Checklist'],['cash','cash/','Cash'],['cv','cv/','CV'],['more','#more','All tools']];
 var n=document.createElement('nav');n.className='svtabs';n.setAttribute('aria-label','Samvid tools');
 var ic=function(k){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>';};
 n.innerHTML='<div class="in">'+T.map(function(t){if(t[0]==='more')return'<button type="button" id="svMoreBtn"'+(cur==='more'?' class="on"':'')+'>'+ic('more')+t[2]+'</button>';return'<a href="'+L(t[1])+'"'+(t[0]===cur?' class="on" aria-current="page"':'')+'>'+ic(t[0])+t[2]+'</a>';}).join('')+'</div>';
 document.body.appendChild(n);document.getElementById('svMoreBtn').onclick=more;}
var TOOLS=[['today/','My Day','Everything on one screen'],['dashboard/','Dashboard Maker','Charts from any data'],['cash/','Cash Book','Money in and out'],['bill/','Bill Maker','Memo, voucher, quote'],['checklist/','Checklist','Daily checks, score'],['cv/','Smart CV maker','Free, ATS friendly'],['planner/','Fixture Maker','Tournaments in minutes']];
function more(){var M=[['','Samvid website','Home page'],['designs/','Website designs','Live samples to try'],['pricing/','Prices','Fixed, one-time'],['#story','About Samvid','Our story']];
 var a=function(m){return'<a href="'+L(m[0])+'">'+m[1]+'<span>'+m[2]+'</span></a>';};
 var s=sheet('<h3>All free tools</h3><div class="svmore">'+TOOLS.map(a).join('')+'</div><h3>Samvid</h3><div class="svmore">'+M.map(a).join('')+'<a href="https://www.youtube.com/@SamvidStudio" target="_blank" rel="noopener">Samvid on YouTube<span>Short how-to videos</span></a>'+'<a href="https://www.instagram.com/samvidstudio" target="_blank" rel="noopener">Samvid on Instagram<span>Tips and new tools</span></a>'+'<a class="wa" href="https://wa.me/918193968270?text='+encodeURIComponent('Namaste Amit ji, I would like to know more about Samvid.')+'" target="_blank" rel="noopener">Chat on WhatsApp<span>Free sample design, any question</span></a></div><div class="bt"><button data-x>Close</button></div>');
 s.el.querySelector('[data-x]').onclick=s.close;s.el.querySelectorAll('.svmore a').forEach(function(x){x.addEventListener('click',function(){setTimeout(s.close,50);});});}
function topbar(){if(!document.body.getAttribute('data-tab'))return;var hd=document.querySelector('header .hd')||document.querySelector('header.top');if(!hd)return;var here=location.pathname.replace(/index\.html$/,'');
 var n=document.createElement('nav');n.className='svtop';n.setAttribute('aria-label','Free tools');
 n.innerHTML=TOOLS.map(function(t){var on=here.slice(-t[0].length)===t[0];return'<a href="'+L(t[0])+'"'+(on?' class="on" aria-current="page"':'')+'>'+t[1].replace('Smart CV maker','CV maker')+'</a>';}).join('');
 hd.appendChild(n);document.body.classList.add('svhastop');}
function sheet(html){var w=document.createElement('div');w.className='svsheet';w.innerHTML='<div class="pn" role="dialog" aria-modal="true">'+html+'</div>';document.body.appendChild(w);requestAnimationFrame(function(){w.classList.add('on');});
 function close(){w.classList.remove('on');setTimeout(function(){w.remove();},200);}
 w.addEventListener('click',function(e){if(e.target===w)close();});return{el:w,close:close};}
window.svConfirm=function(title,msg,okText,danger){return new Promise(function(res){
 var s=sheet('<h3>'+title+'</h3>'+(msg?'<p>'+msg+'</p>':'')+'<div class="bt"><button data-a="0">Cancel</button><button data-a="1" class="'+(danger?'dg':'ok')+'">'+(okText||'Yes')+'</button></div>');
 s.el.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){s.close();res(b.getAttribute('data-a')==='1');};});
 s.el.addEventListener('click',function(e){if(e.target===s.el)res(false);});});};
window.svUndo=function(msg,onUndo){var o=document.querySelector('.svundo');if(o)o.remove();var d=document.createElement('div');d.className='svundo';d.innerHTML='<span>'+msg+'</span><button>Undo</button>';document.body.appendChild(d);
 var t=setTimeout(function(){d.remove();},6000);d.querySelector('button').onclick=function(){clearTimeout(t);d.remove();onUndo();};};
window.svTap=function(){try{if(navigator.vibrate)navigator.vibrate(12);}catch(e){}};

/* Error safety net */
var shown=false;function oops(msg){if(shown)return;shown=true;
 var txt='Namaste, the Samvid page '+location.pathname+' showed an error: '+String(msg).slice(0,140);
 sheet('<h3>Something went wrong</h3><p>Your data is safe on this phone. Please reload. If it happens again, tell us and we will fix it.</p><div class="bt"><a class="b" href="https://wa.me/918193968270?text='+encodeURIComponent(txt)+'" target="_blank" rel="noopener">Tell Samvid</a><button class="ok" onclick="location.reload()">Reload</button></div>');}
window.addEventListener('error',function(e){if(e&&e.filename&&e.filename.indexOf(location.origin)!==0&&e.filename!=='')return;if(e&&e.message&&/ResizeObserver|Script error/i.test(e.message))return;oops(e.message||'error');});
window.addEventListener('unhandledrejection',function(e){var m=e&&e.reason&&(e.reason.message||e.reason);if(/abort|share|NotAllowed/i.test(String(m)))return;oops(m);});


/* v30: after a PDF, offer home screen once, then ask for an honest review once. Weekly backup reminder in Cash Book. */
window.svAfterPdf=function(){try{var n=(+localStorage.getItem('sv_pdf_n')||0)+1;localStorage.setItem('sv_pdf_n',n);
 if(n===1){window.svOfferInstall&&window.svOfferInstall();return;}
 if(n<3||localStorage.getItem('sv_rev_asked'))return;localStorage.setItem('sv_rev_asked','1');}catch(e){return;}
 setTimeout(function(){var s=sheet('<h3>Did Samvid help you today?</h3><p>If yes, a short Google review helps other people find these free tools. Say what you honestly feel, good or bad.</p><div class="bt"><button data-a="0">Not now</button><button data-a="1" class="ok">Write a review</button></div>');
  s.el.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){s.close();if(b.getAttribute('data-a')==='1')window.open('https://g.page/r/CcfqE5w_V2EOEBM/review','_blank','noopener');};});},1500);};
window.svBackupNudge=function(count,run){try{if(!count)return;var last=+localStorage.getItem('sv_bk_cash')||0,asked=+localStorage.getItem('sv_bk_ask')||0,now=Date.now(),wk=7*864e5;
 if(now-last<wk||now-asked<wk)return;localStorage.setItem('sv_bk_ask',now);}catch(e){return;}
 setTimeout(function(){var s=sheet('<h3>Keep a backup of your entries</h3><p>Your '+count+' entries live only on this phone. Save a small backup file once a week, so a new phone or a cleared browser never loses them.</p><div class="bt"><button data-a="0">Later</button><button data-a="1" class="ok">Back up now</button></div>');
  s.el.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){s.close();if(b.getAttribute('data-a')==='1'&&run)run();};});},1200);};
/* Install at the right moment */
var deferred=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;});
var standalone=function(){return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;};
window.svCanInstall=function(){return !!deferred;};
window.svInstall=function(){if(!deferred)return Promise.resolve(false);deferred.prompt();return deferred.userChoice.then(function(c){deferred=null;return c&&c.outcome==='accepted';});};
window.svOfferInstall=function(){try{if(standalone()||localStorage.getItem('sv_inst_asked'))return;localStorage.setItem('sv_inst_asked','1');}catch(e){return;}
 var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(!deferred&&!ios)return;
 setTimeout(function(){var s=sheet('<h3>Add Samvid to your home screen?</h3><p>'+(deferred?'Open your checks in one tap, like an app. Works without internet too.':'Tap the Share button at the bottom of Safari, then "Add to Home Screen".')+'</p><div class="bt"><button data-a="0">Not now</button>'+(deferred?'<button data-a="1" class="ok">Add</button>':'<button data-a="0" class="ok">Got it</button>')+'</div>');
  s.el.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){s.close();if(b.getAttribute('data-a')==='1')window.svInstall();};});},900);};

if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register(BASE+'sw.js').catch(function(){});});
function boot(){tabs();topbar();['pro.js','motion.js','logo.js','scroll3d.js'].forEach(function(f){var m=document.createElement('script');m.src=BASE+f;document.head.appendChild(m);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
