/* Samvid motion: 3D reveals, tilt and glare, press feedback, count-ups, scroll progress and a living hero.
   Full motion on brand pages, light motion inside the tools so daily work stays fast. */
(function(){
  if (window.__svMotion) return; window.__svMotion = 1;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var path = location.pathname.replace(/index\.html$/, '');
  var TOOL = /\/(today|checklist|cash|dashboard)\/$|\/cv\/$|\/planner\/$/.test(path);
  var FULL = !TOOL;

  var css = ''
  /* press feedback everywhere: feels like an app */
  + '.svp{transition:transform .14s cubic-bezier(.2,.8,.2,1),box-shadow .2s}.svp:active{transform:scale(.97)!important}'
  /* reveal */
  + '.svr{opacity:0;filter:blur(12px);transform:perspective(1000px) translateY(40px) rotateX(10deg) scale(.97);transform-origin:50% 100%;transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .95s cubic-bezier(.16,1,.3,1),filter .8s cubic-bezier(.16,1,.3,1);transition-delay:var(--sd,0ms);will-change:opacity,transform,filter}'
  + '.svr.in{opacity:1;transform:none;filter:none}'
  + '.svh{display:inline-block;background:linear-gradient(90deg,#111827 0%,#111827 40%,#1E3A8A 50%,#111827 60%,#111827 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:svsheen 1.6s cubic-bezier(.4,0,.2,1) .2s 1 both}'
  + '@keyframes svsheen{from{background-position:100% 0}to{background-position:0 0}}'
  /* tilt and glare */
  + '.svt{transform-style:preserve-3d;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .5s,border-color .3s}'
  + '.svt.hv{transition:transform .08s linear,box-shadow .3s,border-color .3s;box-shadow:0 26px 50px -18px rgba(12,26,58,.30),0 0 0 1px rgba(30,58,138,.22)!important}'
  + '.svg{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(30,58,138,.16),rgba(12,26,58,.04) 40%,transparent 65%);z-index:1}'
  + '.svt.hv>.svg{opacity:1}'
  /* scroll progress */
  + '.svprog{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#1E3A8A,#FBBF24);z-index:60;pointer-events:none}'
  /* living hero */
  + '.svaur{position:absolute;inset:-10% -5% auto;height:120%;pointer-events:none;z-index:0;overflow:hidden;-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)}'
  + '.svaur i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.5;animation:svdrift 18s ease-in-out infinite alternate}'
  + '.svaur i:nth-child(1){width:520px;height:520px;left:-6%;top:-10%;background:radial-gradient(circle,rgba(30,58,138,.35),transparent 70%)}'
  + '.svaur i:nth-child(2){width:460px;height:460px;right:-4%;top:10%;background:radial-gradient(circle,rgba(251,191,36,.20),transparent 70%);animation-duration:22s;animation-delay:-6s}'
  + '.svaur i:nth-child(3){width:380px;height:380px;left:35%;top:45%;background:radial-gradient(circle,rgba(30,58,138,.18),transparent 70%);animation-duration:26s;animation-delay:-12s}'
  + '.svgrid{position:absolute;inset:0;background-image:linear-gradient(rgba(12,26,58,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(12,26,58,.035) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse 70% 60% at 50% 30%,#000,transparent);mask-image:radial-gradient(ellipse 70% 60% at 50% 30%,#000,transparent);transform:perspective(800px) rotateX(55deg) translateY(-18%) scale(1.6);transform-origin:50% 0;animation:svgridmove 14s linear infinite}'
  + '@keyframes svgridmove{to{background-position:0 56px,0 0}}'
  + '@keyframes svdrift{0%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,40px) scale(1.15)}100%{transform:translate(-40px,20px) scale(.95)}}'
  + '@media(max-width:699px){.svaur i{filter:blur(50px)}.svaur i:nth-child(3){display:none}}'

  /* hero entrance with motion blur */
  + '.svin{animation:svin 1.1s cubic-bezier(.16,1,.3,1) both;animation-delay:var(--sd,0ms)}'
  + '@keyframes svin{from{opacity:0;filter:blur(16px);transform:translateY(28px) scale(.98)}to{opacity:1;filter:none;transform:none}}'
  /* 3D objects in the hero */
  + '.sv3o{position:absolute;inset:0;pointer-events:none;z-index:0;perspective:1100px;overflow:hidden}'
  + '.sv3o .p{position:absolute;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.16,1,.3,1);will-change:transform}'
  + '.sv3o .o{transform-style:preserve-3d;animation:svfloat 9s ease-in-out infinite alternate}'
  + '.sv3o .sph{width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#6D8BF0 0%,#2F52C7 28%,#1E3A8A 55%,#0C1A3A 88%);box-shadow:inset -22px -26px 44px rgba(5,10,30,.45),0 36px 70px -20px rgba(12,26,58,.45)}'
  + '.sv3o .sph::after{content:"";position:absolute;left:24%;top:16%;width:30%;height:22%;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.75),transparent 70%);filter:blur(2px)}'
  + '.sv3o .sun{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FDE68A,#FBBF24 45%,#D97706 95%);box-shadow:0 0 34px rgba(251,191,36,.55),inset -6px -8px 14px rgba(146,64,14,.35)}'
  + '.sv3o .ring{width:190px;height:190px;border-radius:50%;border:13px solid #FBBF24;box-shadow:0 0 30px rgba(251,191,36,.35),inset 0 0 18px rgba(146,64,14,.25);animation:svspin 14s linear infinite}'
  + '.sv3o .cube{width:74px;height:74px;position:relative;transform-style:preserve-3d;animation:svcube 16s linear infinite}'
  + '.sv3o .cube i{position:absolute;inset:0;border:1.5px solid rgba(30,58,138,.45);background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(30,58,138,.14));backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);border-radius:10px}'
  + '.sv3o .cube i:nth-child(1){transform:translateZ(37px)}.sv3o .cube i:nth-child(2){transform:rotateY(180deg) translateZ(37px)}.sv3o .cube i:nth-child(3){transform:rotateY(90deg) translateZ(37px)}.sv3o .cube i:nth-child(4){transform:rotateY(-90deg) translateZ(37px)}.sv3o .cube i:nth-child(5){transform:rotateX(90deg) translateZ(37px)}.sv3o .cube i:nth-child(6){transform:rotateX(-90deg) translateZ(37px)}'
  + '.sv3o .far{filter:blur(7px);opacity:.55}'
  + '@keyframes svfloat{0%{transform:translate3d(0,0,0) rotate(0)}100%{transform:translate3d(0,-26px,0) rotate(8deg)}}'
  + '@keyframes svspin{from{transform:rotateX(68deg) rotateZ(0)}to{transform:rotateX(68deg) rotateZ(360deg)}}'
  + '@keyframes svcube{from{transform:rotateX(-24deg) rotateY(0)}to{transform:rotateX(-24deg) rotateY(360deg)}}'
  + '@media(max-width:699px){.sv3o .sph{width:96px;height:96px}.sv3o .ring{width:120px;height:120px;border-width:9px}.sv3o .cube,.sv3o .k4{display:none}}'
  + '@media (prefers-reduced-motion: reduce){.svin{animation:none!important}.sv3o .o,.sv3o .ring,.sv3o .cube{animation:none!important}}'
  + '@media (prefers-reduced-motion: reduce){.svr{opacity:1!important;transform:none!important}.svaur i,.svgrid,.svh{animation:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* 1. press feedback on buttons and tappable cards */
  function press(root){
    (root || document).querySelectorAll('button,a.btn,.btn,a[style*="border-radius"],.qt a,.li,.ft,.pick,.st button,.chips button,.svtabs a,.svtabs button').forEach(function(e){
      if (e.closest('.svshow') || e.classList.contains('svp')) return; e.classList.add('svp'); });
  }
  press();
  new MutationObserver(function(){ clearTimeout(window.__svpt); window.__svpt = setTimeout(press, 80); }).observe(document.body, { childList: true, subtree: true });

  if (reduce) return;

  /* 2. scroll progress (brand pages) */
  if (FULL) {
    var pg = document.createElement('div'); pg.className = 'svprog'; document.body.appendChild(pg);
    var raf = 0;
    addEventListener('scroll', function(){ if (raf) return; raf = requestAnimationFrame(function(){ raf = 0; var h = document.documentElement.scrollHeight - innerHeight; pg.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')'; }); }, { passive: true });
  }

  /* 3. living hero on the homepage */
  if (/\/$/.test(path) && document.body.getAttribute('data-tab') === 'home') {
    var h1 = document.querySelector('section h1'), hs = h1 && h1.closest('section');
    if (hs) { hs.style.position = 'relative'; hs.style.isolation = 'isolate';
      var a = document.createElement('div'); a.className = 'svaur'; a.setAttribute('aria-hidden', 'true'); a.innerHTML = '<div class="svgrid"></div><i></i><i></i><i></i>';
      hs.insertBefore(a, hs.firstChild); [].forEach.call(hs.children, function(c){ if (c !== a && getComputedStyle(c).position === 'static') { c.style.position = 'relative'; c.style.zIndex = 1; } });
      /* gentle parallax as you scroll away */
      var sc = document.querySelector('.svshow');
      addEventListener('scroll', function(){ var y = Math.min(scrollY, 700); a.style.transform = 'translateY(' + (y * .25) + 'px)'; if (sc && innerWidth >= 700) sc.style.transform = 'translateY(' + (y * -.06) + 'px)'; }, { passive: true });
    }
  }


  /* 3b. 3D objects and blur entrance in the hero (home and Samvidya) */
  if (FULL && (/\/$/.test(path) && (document.body.getAttribute('data-tab') === 'home' || /\/samvidya\/$/.test(path)))) {
    var h1b = document.querySelector('h1'), hb = h1b && h1b.closest('section');
    if (hb) { hb.style.position = 'relative'; hb.style.isolation = 'isolate';
      var o = document.createElement('div'); o.className = 'sv3o'; o.setAttribute('aria-hidden', 'true');
      var home = document.body.getAttribute('data-tab') === 'home';
      var items = home
        ? [['sph', 'right:3%;top:2%', .5, ''], ['ring', 'left:44%;top:58%', .9, ''], ['cube', 'right:42%;top:6%', .7, ''], ['sun', 'right:6%;bottom:16%', 1.2, ''], ['sph', 'left:-40px;bottom:-30px', .25, 'far k4']]
        : [['sph', 'right:6%;top:24px', .5, ''], ['ring', 'right:24%;top:14px', .9, ''], ['cube', 'right:42%;top:40px', .7, 'k4'], ['sun', 'right:3%;top:150px', 1.2, '']];
      o.innerHTML = items.map(function(it, i){ var inner = it[0] === 'cube' ? '<div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>' : '<div class="' + it[0] + '"></div>';
        return '<div class="p ' + it[3] + '" data-d="' + it[2] + '" style="' + it[1] + '"><div class="o" style="animation-delay:-' + (i * 2.3) + 's">' + inner + '</div></div>'; }).join('');
      hb.insertBefore(o, hb.firstChild);
      [].forEach.call(hb.children, function(c){ if (c !== o && !c.classList.contains('svaur') && getComputedStyle(c).position === 'static') { c.style.position = 'relative'; c.style.zIndex = 1; } });
      var ps = [].slice.call(o.querySelectorAll('.p'));
      if (hover) addEventListener('pointermove', function(ev){ var x = ev.clientX / innerWidth - .5, y = ev.clientY / innerHeight - .5;
        ps.forEach(function(p){ var d = +p.dataset.d; p.style.transform = 'translate3d(' + (-x * 60 * d) + 'px,' + (-y * 40 * d) + 'px,0)'; }); }, { passive: true });
      addEventListener('scroll', function(){ var y = Math.min(scrollY, 800); ps.forEach(function(p){ var d = +p.dataset.d; p.style.translate = '0 ' + (-y * .18 * d) + 'px'; }); }, { passive: true });
      /* headline, text and buttons arrive with a soft motion blur */
      var seq = [h1b].concat([].slice.call(hb.querySelectorAll('h1 ~ p, h1 ~ div, .lead, .note, .kick')).slice(0, 6));
      seq.forEach(function(e, i){ if (e.closest('.svshow')) return; e.style.setProperty('--sd', (i * 110) + 'ms'); e.classList.add('svin'); });
    }
  }

  /* 4. 3D reveal on scroll (brand pages) */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); count(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
  function reveal(){
    if (!io || !FULL) return;
    var picks = [];
    document.querySelectorAll('section, main > *').forEach(function(sec){
      if (sec.querySelector('h1') && sec.getBoundingClientRect().top < innerHeight) return; // hero stays as is
      [].forEach.call(sec.children, function(ch){
        if (ch.tagName === 'STYLE' || ch.tagName === 'SCRIPT' || ch.classList.contains('svaur')) return;
        var cs = getComputedStyle(ch), kids = ch.children;
        var isGroup = (cs.display === 'grid' || cs.display === 'flex') && kids.length >= 3 && kids.length <= 12 && ch.getBoundingClientRect().height > 120;
        if (isGroup) [].forEach.call(kids, function(k, i){ picks.push([k, i * 80]); });
        else picks.push([ch, 0]);
      });
    });
    picks.forEach(function(p){ var e = p[0]; if (e.classList.contains('svr') || e.closest('.svshow,.svm,.svsheet,.sv3how,.svcube') || e.classList.contains('stk')) return;
      if (e.getBoundingClientRect().top < innerHeight * .92) return; // already on screen: never hide it
      e.style.setProperty('--sd', Math.min(p[1], 480) + 'ms'); e.classList.add('svr'); io.observe(e); });
    /* headline sheen on section titles */
    document.querySelectorAll('section h2').forEach(function(h){ if (h.getBoundingClientRect().top > innerHeight * .9 && !h.querySelector('span,a')) { var c = getComputedStyle(h).color.match(/\d+/g) || [0,0,0]; if ((+c[0] + +c[1] + +c[2]) < 450) h.dataset.svh = 1; } });
  }
  var ioH = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { var h = e.target; if (h.childElementCount === 0 && !h.querySelector('.svh')) h.innerHTML = '<span class="svh">' + h.innerHTML + '</span>'; ioH.unobserve(h); } }); }, { threshold: .6 }) : null;

  /* 5. numbers count up when they appear */
  function count(root){
    var nodes = [];
    (root.matches && root.matches('b,strong,span,div') ? [root] : []).concat([].slice.call(root.querySelectorAll('b,strong,span,div'))).forEach(function(n){
      if (n.childElementCount) return; var t = (n.textContent || '').trim(); var m = t.match(/^(₹|Rs\.? ?)?([\d,]{3,})(\+)?$/); if (!m) return; nodes.push([n, m]); });
    nodes.slice(0, 12).forEach(function(x){ var n = x[0], m = x[1], end = parseInt(m[2].replace(/,/g, ''), 10); if (!end || end > 1e8) return;
      var t0 = performance.now(), D = 1100; function f(now){ var p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3); n.textContent = (m[1] || '') + Math.round(end * e).toLocaleString('en-IN') + (m[3] || ''); if (p < 1) requestAnimationFrame(f); } requestAnimationFrame(f); });
  }

  /* 6. 3D tilt with glare (laptops) */
  function tilt(){
    if (!hover) return;
    var sel = '.ft,.pick,.pro,.card,.kp,.cd,.li,.st button,.web .l,.web .r,.qt a,.row';
    var list = [].slice.call(document.querySelectorAll(sel));
    if (FULL) document.querySelectorAll('section a, section div').forEach(function(e){
      if (list.indexOf(e) > -1) return; var r = e.getBoundingClientRect(); if (r.width < 180 || r.width > 640 || r.height < 110 || r.height > 640) return;
      var cs = getComputedStyle(e); if (parseFloat(cs.borderTopLeftRadius) < 14) return; if (cs.backgroundColor === 'rgba(0, 0, 0, 0)' && cs.backgroundImage === 'none') return;
      if (e.parentElement && list.indexOf(e.parentElement) > -1) return; list.push(e); });
    list.forEach(function(e){
      if (e.dataset.svt || e.closest('.svshow,.svm,.svsheet,header,nav,.tb,.paper,.sv3how,.svcube') || e.querySelector('iframe,input,textarea,select,.svshow')) return;
      if (TOOL && !e.matches('.ft,.pick,.pro,.kp,.cd,.st button')) return; // inside tools keep it calm
      e.dataset.svt = 1; e.classList.add('svt'); var ot = e.style.transform || '';
      if (getComputedStyle(e).position === 'static') e.style.position = 'relative';
      var g = document.createElement('span'); g.className = 'svg'; e.appendChild(g);
      var max = e.getBoundingClientRect().width > 420 ? 4 : 7;
      e.addEventListener('pointermove', function(ev){ var r = e.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        e.classList.add('hv'); e.style.transform = ot + ' perspective(900px) rotateX(' + ((.5 - y) * max) + 'deg) rotateY(' + ((x - .5) * max) + 'deg) translateZ(6px)';
        e.style.setProperty('--mx', (x * 100) + '%'); e.style.setProperty('--my', (y * 100) + '%'); });
      e.addEventListener('pointerleave', function(){ e.classList.remove('hv'); e.style.transform = ot; });
    });
  }

  function run(){ reveal(); if (ioH) document.querySelectorAll('h2[data-svh]').forEach(function(h){ ioH.observe(h); }); tilt(); }
  if (document.readyState === 'complete') setTimeout(run, 50); else addEventListener('load', function(){ setTimeout(run, 50); });
  /* tools re-render their screens: keep tilt on new cards */
  if (TOOL && hover) new MutationObserver(function(){ clearTimeout(window.__svmt); window.__svmt = setTimeout(tilt, 120); }).observe(document.body, { childList: true, subtree: true });
})();
