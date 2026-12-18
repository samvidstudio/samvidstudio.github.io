/* Samvid scroll 3D: scenes that move with your scroll, and a 3D tools cube you can spin. */
(function(){
  if (window.__sv3d) return; window.__sv3d = 1;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (/\/(today|checklist|cash|dashboard|cv|planner)\/(index\.html)?$/.test(location.pathname)) return;
  var phone = function(){ return innerWidth < 700; };
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/scroll3d\.js.*$/, '');
  var IDX = /index\.html$/.test(location.pathname) ? 'index.html' : '';
  var css = ''
  /* A. sticky 3D steps scene */
  /* C. tools cube */
  + ''
  + ''
  + ''
  + ''
  + ''
  + ''
  + ''
  + '@media(max-width:699px){}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var clamp = function(v, a, b){ return Math.max(a, Math.min(b, v)); };
  var jobs = [];
  function tick(){ jobs.forEach(function(f){ f(); }); }
  var raf = 0; function onScroll(){ if (raf) return; raf = requestAnimationFrame(function(){ raf = 0; tick(); }); }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

  /* B. big blocks flatten from a 3D angle as they scroll into view */
  var flats = [];
  ['.ftg', '#pricing > div[style*="grid"]', '#tools > div[style*="grid"]', '#showcase > div[style*="grid"]', '.pros', '.web', '.grid'].forEach(function(q){ document.querySelectorAll(q).forEach(function(e){ if (flats.indexOf(e) < 0) flats.push(e); }); });
  flats.forEach(function(e){ e.style.transformOrigin = '50% 100%'; e.style.willChange = 'transform'; });
  jobs.push(function(){
    flats.forEach(function(e){ var r = e.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; if (e.offsetHeight > innerHeight * .9) { e.style.transform = ''; return; }
      var t = clamp((innerHeight - r.top) / (innerHeight * .55), 0, 1), k = 1 - t;
      e.style.transform = k > .001 ? 'perspective(1300px) translateY(' + (k * 50) + 'px) rotateX(' + (k * 24) + 'deg) scale(' + (.93 + .07 * t) + ')' : ''; });
  });

  tick();
})();
