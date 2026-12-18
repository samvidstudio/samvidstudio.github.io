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
  + '.sv3how{position:relative}.sv3how .stk{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:center;overflow:hidden}'
  + '.sv3how .stage{position:relative;height:340px;perspective:1100px;perspective-origin:50% 30%}'
  + '.sv3how .step{position:absolute;left:50%;top:0;width:min(560px,86vw);margin-left:calc(min(560px,86vw)/-2);background:linear-gradient(160deg,#20241F,#161916);border:1px solid rgba(255,255,255,.12);border-radius:26px;padding:30px 30px 28px;box-shadow:0 40px 80px rgba(0,0,0,.5);will-change:transform,opacity;border-top:1px solid rgba(255,255,255,.12)!important}'
  + '.sv3how .step.on{border-color:rgba(163,230,53,.5)!important;box-shadow:0 40px 90px rgba(0,0,0,.55),0 0 60px rgba(163,230,53,.12)}'
  + '.sv3how .step>div:first-child{color:#A3E635!important;font-size:56px!important;line-height:1}'
  + '.sv3how .step h3{font-size:26px!important}.sv3how .step p{font-size:17px}'
  + '.sv3how .rail{display:flex;gap:10px;justify-content:center;margin-top:26px}.sv3how .rail i{width:44px;height:4px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden;position:relative}.sv3how .rail i b{position:absolute;inset:0;background:#A3E635;transform-origin:0 50%;transform:scaleX(0)}'
  + '@media(max-width:699px){.sv3how .stage{height:300px}.sv3how .step{padding:24px}.sv3how .step>div:first-child{font-size:44px!important}.sv3how .step h3{font-size:22px!important}}'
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

  /* A. "How it works" becomes a 3D scroll scene */
  var how = document.getElementById('how');
  if (how) {
    var grid = [].slice.call(how.children).find(function(c){ return c.children.length === 4 && getComputedStyle(c).display === 'grid'; });
    if (grid) {
      var steps = [].slice.call(grid.children);
      var head = [].slice.call(how.children).filter(function(c){ return c !== grid; });
      how.classList.add('sv3how');
      var stk = document.createElement('div'); stk.className = 'stk';
      head.forEach(function(h){ stk.appendChild(h); });
      var stage = document.createElement('div'); stage.className = 'stage'; stk.appendChild(stage);
      steps.forEach(function(s){ s.classList.add('step'); s.classList.remove('svr', 'in'); s.style.removeProperty('--sd'); stage.appendChild(s); });
      var rail = document.createElement('div'); rail.className = 'rail'; rail.innerHTML = steps.map(function(){ return '<i><b></b></i>'; }).join(''); stk.appendChild(rail);
      grid.remove(); how.appendChild(stk);
      how.style.paddingTop = '0'; how.style.paddingBottom = '0';
      function size(){ how.style.height = (phone() ? 280 : 320) + 'vh'; }
      size(); addEventListener('resize', size);
      jobs.push(function(){
        var r = how.getBoundingClientRect(), tot = r.height - innerHeight; var p = clamp(-r.top / (tot || 1), 0, 1);
        var raw = p * (steps.length - 1) * 1.08, seg = Math.min(Math.floor(raw), steps.length - 1), fr = raw - seg;
        var e = clamp((fr - .3) / .4, 0, 1); e = e * e * (3 - 2 * e); var a = Math.min(seg + e, steps.length - 1);
        steps.forEach(function(s, i){
          var d = i - a, z, y, rx, o;
          if (d >= 0) { z = -d * 260; y = -d * 34; rx = 0; o = clamp(1 - d * .38, 0, 1); }
          else { var k = -d; z = k * (phone() ? 160 : 420); y = k * (phone() ? 130 : 170); rx = -k * 22; o = clamp(1 - k * 1.5, 0, 1); }
          s.style.transform = 'translate3d(0,' + y + 'px,' + z + 'px) rotateX(' + rx + 'deg)';
          s.style.opacity = o; s.style.zIndex = d < -0.5 ? 1 : 100 - Math.round(Math.abs(d) * 10);
          s.style.pointerEvents = Math.abs(d) < .5 ? 'auto' : 'none';
          s.classList.toggle('on', Math.abs(d) < .5);
          var fill = clamp(a - i + .5, 0, 1); rail.children[i].firstChild.style.transform = 'scaleX(' + fill + ')';
        });
      });
    }
  }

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
