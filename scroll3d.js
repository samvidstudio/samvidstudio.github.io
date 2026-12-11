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
  + '.sv3row{display:flex;align-items:center;justify-content:space-between;gap:30px;flex-wrap:wrap}'
  + '.svcube{--s:170px;position:relative;width:calc(var(--s) + 60px);height:calc(var(--s) + 80px);perspective:900px;touch-action:pan-y;cursor:grab;flex:none;margin:10px 0 0 auto}'
  + '.svcube.drag{cursor:grabbing}.svcube .cb{position:absolute;left:30px;top:20px;width:var(--s);height:var(--s);transform-style:preserve-3d}'
  + '.svcube .fc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:22px;background:linear-gradient(150deg,rgba(32,36,31,.96),rgba(17,19,17,.96));border:1px solid rgba(163,230,53,.45);box-shadow:inset 0 0 40px rgba(163,230,53,.08);color:#F4F4F0;text-decoration:none;font:800 16px "Plus Jakarta Sans",Inter,sans-serif;text-align:center;backface-visibility:hidden;-webkit-user-drag:none}'
  + '.svcube .fc svg{width:40px;height:40px}.svcube .fc small{font:600 12px Inter,sans-serif;color:#A9ADA6}'
  + '.svcube .sh{position:absolute;left:50%;bottom:0;width:150px;height:22px;margin-left:-75px;border-radius:50%;background:radial-gradient(rgba(163,230,53,.35),transparent 70%);filter:blur(6px)}'
  + '.svcube .hint{position:absolute;left:0;right:0;bottom:-24px;text-align:center;font:600 12px Inter,sans-serif;color:#8A8E87}'
  + '@media(max-width:699px){.svcube{--s:140px;margin:16px auto 0}}';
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

  /* C. interactive 3D tools cube next to "All free tools" */
  var at = document.getElementById('alltools');
  if (at) {
    var T = [['dashboard/', 'Dashboard', 'Charts from any data', '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
      ['cash/', 'Cash Book', 'Money in and out', '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'],
      ['checklist/', 'Checklist', 'Daily score', '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'],
      ['cv/', 'CV maker', 'ATS friendly', '<path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/>'],
      ['planner/', 'Fixtures', 'In 2 minutes', '<path d="M3 5h5v4H3zM3 15h5v4H3zM8 7h4v10H8M12 12h4M16 10h5v4h-5z"/>'],
      ['today/', 'My Day', 'One screen', '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>']];
    var R = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'];
    var cube = document.createElement('div'); cube.className = 'svcube'; cube.setAttribute('aria-label', 'Spin to see all free tools');
    cube.innerHTML = '<div class="sh"></div><div class="cb">' + T.map(function(t, i){ return '<a class="fc" draggable="false" href="' + BASE + t[0] + IDX + '" data-r="' + R[i] + '"><svg viewBox="0 0 24 24" fill="none" stroke="#A3E635" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + t[3] + '</svg>' + t[1] + '<small>' + t[2] + '</small></a>'; }).join('') + '</div><div class="hint">Drag to spin. Tap a side to open.</div>';
    var row = document.createElement('div'); row.className = 'sv3row'; var left = document.createElement('div');
    at.parentNode.insertBefore(row, at); left.appendChild(at); var nx = row.nextElementSibling; if (nx && nx.tagName === 'P') left.appendChild(nx); row.appendChild(left); row.appendChild(cube);
    var cb = cube.querySelector('.cb'), faces = cube.querySelectorAll('.fc');
    function place(){ var s = cb.offsetWidth / 2; faces.forEach(function(f){ f.style.transform = f.getAttribute('data-r') + ' translateZ(' + s + 'px)'; }); }
    place(); addEventListener('resize', place);
    var rx = -18, ry = 30, vx = 0, vy = .25, drag = false, moved = 0, lx = 0, ly = 0, gx = 0, gy = 0, vis = true;
    function loop(){ if (vis && !drag) { ry += vy; rx += vx; vy += (.25 - vy) * .02; vx *= .95; rx += (-18 - rx) * .01; }
      cb.style.transform = 'rotateX(' + (rx + gy) + 'deg) rotateY(' + (ry + gx) + 'deg)'; requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
    if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ vis = es[0].isIntersecting; }).observe(cube);
    cube.addEventListener('pointerdown', function(e){ drag = true; moved = 0; lx = e.clientX; ly = e.clientY; cube.classList.add('drag'); try { cube.setPointerCapture(e.pointerId); } catch(x){} });
    cube.addEventListener('pointermove', function(e){ if (!drag) return; var dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy); ry += dx * .5; rx -= dy * .5; vy = dx * .5; vx = -dy * .5; });
    function up(e){ if (!drag) return; drag = false; cube.classList.remove('drag');
      if (moved < 6) { var el = document.elementsFromPoint(e.clientX, e.clientY).find(function(x){ return x.classList && x.classList.contains('fc'); }); if (el) location.href = el.href; } }
    cube.addEventListener('pointerup', up); cube.addEventListener('pointercancel', function(){ drag = false; cube.classList.remove('drag'); });
    faces.forEach(function(f){ f.addEventListener('click', function(e){ e.preventDefault(); }); });
    /* phones: tilt the phone to turn the cube (where the phone allows it without asking) */
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function')
      addEventListener('deviceorientation', function(e){ if (e.gamma == null) return; gx = clamp(e.gamma, -30, 30) * .8; gy = clamp((e.beta || 0) - 45, -30, 30) * -.5; });
  }
  tick();
})();
