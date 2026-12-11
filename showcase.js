/* Samvid hero showcase: every feature plays like an ad, in a 3D carousel. Swipe on phones, tilt with the mouse on laptops. */
(function(){
  var host = document.querySelector('.hmock'); if (!host) return;
  var heroText = host.previousElementSibling; // left column
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = ''
  + '.svshow{position:relative;width:100%;user-select:none;-webkit-user-select:none}'
  + '.svshow .stage{position:relative;height:470px;perspective:1400px;perspective-origin:50% 40%}'
  + '.svshow .rig{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.2,.7,.2,1)}'
  + '.svshow .cd{position:absolute;left:50%;top:10px;width:330px;height:430px;margin-left:-165px;border-radius:26px;background:#1B1E1B;border:1px solid rgba(255,255,255,.12);box-shadow:0 40px 80px rgba(0,0,0,.55);overflow:hidden;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.75,.15,1),opacity .6s,filter .6s;cursor:pointer;display:flex;flex-direction:column;backface-visibility:hidden}'
  + '.svshow .cd.on{border-color:rgba(163,230,53,.45);box-shadow:0 50px 100px rgba(0,0,0,.6),0 0 0 1px rgba(163,230,53,.15),0 0 60px rgba(163,230,53,.12)}'
  + '.svshow .cd.on .mk{animation:svfloat 5s ease-in-out infinite}'
  + '@keyframes svfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}'
  + '.svshow .tag{position:absolute;top:14px;left:14px;z-index:2;font:700 11px Inter,sans-serif;letter-spacing:.3px;background:rgba(17,19,17,.85);color:#A3E635;border:1px solid rgba(163,230,53,.4);padding:5px 10px;border-radius:99px}'
  + '.svshow .mk{flex:1;padding:48px 18px 10px;display:flex;flex-direction:column;gap:10px;font:13px/1.4 Inter,sans-serif;color:#F4F4F0;min-height:0;overflow:hidden}'
  + '.svshow .cfoot{padding:14px 18px 18px;border-top:1px solid rgba(255,255,255,.08);background:#161916}'
  + '.svshow .cfoot b{display:block;font:800 19px/1.2 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.3px}.svshow .cfoot span{display:block;color:#A9ADA6;font-size:13px;margin-top:2px}'
  + '.svshow .cfoot a{display:inline-flex;margin-top:10px;background:#A3E635;color:#111311;text-decoration:none;font:700 13.5px Inter,sans-serif;padding:9px 14px;border-radius:10px}'
  + '.svshow .bars{display:flex;gap:6px;justify-content:center;margin-top:16px}'
  + '.svshow .bars button{all:unset;cursor:pointer;width:34px;height:4px;border-radius:9px;background:rgba(255,255,255,.15);overflow:hidden;position:relative}'
  + '.svshow .bars button i{position:absolute;inset:0;width:0;background:#A3E635;border-radius:9px}'
  + '.svshow .bars button.done i{width:100%}.svshow .bars button.on i{animation:svprog var(--d) linear forwards}.svshow.paused .bars button.on i{animation-play-state:paused}'
  + '@keyframes svprog{to{width:100%}}'
  + '.svshow .glow{position:absolute;left:50%;top:50%;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;background:radial-gradient(circle,rgba(163,230,53,.18),transparent 65%);filter:blur(10px);pointer-events:none;animation:svglow 6s ease-in-out infinite}'
  + '@keyframes svglow{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(1.12);opacity:1}}'
  /* mini UI pieces */
  + '.svshow .row{display:flex;justify-content:space-between;align-items:center;background:#111311;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:9px 11px}'
  + '.svshow .big{background:linear-gradient(160deg,rgba(163,230,53,.22),rgba(163,230,53,.04));border:1px solid rgba(163,230,53,.4);border-radius:14px;padding:12px;text-align:center}'
  + '.svshow .big small{color:#A9ADA6;font-size:11px}.svshow .big b{display:block;font:800 30px/1.1 "Plus Jakarta Sans",Inter,sans-serif}'
  + '.svshow .g{color:#A3E635}.svshow .r{color:#F87171}.svshow .m{color:#A9ADA6;font-size:11.5px}'
  + '.svshow .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.svshow .btn2{border-radius:10px;padding:9px;text-align:center;font-weight:800;color:#111311}'
  + '.svshow .hb{display:grid;grid-template-columns:70px 1fr 54px;gap:7px;align-items:center;font-size:12px}.svshow .hb i{display:block;height:9px;border-radius:9px;background:#A3E635}.svshow .hb em{font-style:normal;text-align:right;font-weight:700}'
  + '.svshow .paper{background:#fff;color:#1a1a1a;border-radius:10px;padding:14px;font-size:9.5px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.4)}'
  + '.svshow .paper h5{margin:0;font:800 15px "Plus Jakarta Sans",Inter,sans-serif;color:#111}.svshow .paper .ln{height:5px;border-radius:3px;background:#e5e7eb;margin:4px 0}.svshow .paper .hd2{font-weight:800;font-size:9px;letter-spacing:.6px;color:#4d7c0f;margin-top:8px}'
  + '.svshow .ck{display:flex;gap:9px;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06)}.svshow .ck i{flex:none;width:18px;height:18px;border-radius:6px;background:#A3E635;display:grid;place-items:center}.svshow .ck i.x{background:transparent;border:1.5px solid rgba(255,255,255,.3)}'
  + '.svshow .site{border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.1)}.svshow .site .top{display:flex;gap:5px;align-items:center;padding:7px 9px;background:#0d0f0d;font-size:10px;color:#8a8e87}.svshow .site .top i{width:7px;height:7px;border-radius:50%;background:#3a3d3a}'
  + '.svshow .site .body{padding:14px;background:#141414}.svshow .site h6{margin:0;font:800 22px/1.05 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.5px}'
  + '.svshow .br{display:grid;grid-template-columns:1fr 18px 1fr;gap:4px;align-items:center;font-size:11px}.svshow .br span{background:#111311;border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:6px 8px}.svshow .br span.w{border-color:#A3E635;color:#A3E635;font-weight:700}'
  + '@media(max-width:699px){.svshow{margin-top:22px}.svshow .stage{height:450px;perspective:1000px}.svshow .cd{width:270px;height:430px;margin-left:-135px}.svshow .mk{padding:44px 14px 8px;gap:7px;font-size:12px}.svshow .paper{padding:11px;font-size:8.5px}.svshow .paper .ln{margin:3px 0}.svshow .row{padding:7px 10px}.svshow .hb{font-size:11px}.svshow .big b{font-size:24px}.svshow .cfoot{padding:12px 14px 14px}.svshow .cfoot b{font-size:17px}.svshow .glow{width:300px;height:300px;margin:-150px 0 0 -150px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var tick = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#111311" stroke-width="4"><path d="M5 12l5 5L20 7"/></svg>';
  var S = {
    'designs/': ['Websites', 'Your business, ready online', 'Mobile-first sites that bring enquiries. Free sample first.', 'See live designs',
      '<div class="site"><div class="top"><i></i><i></i><i></i>&nbsp;yourbusiness.in</div><div class="body"><div style="font:800 11px Inter;letter-spacing:2px;margin-bottom:8px">BREW<span style="color:#FB923C">&amp;</span>BLOOM</div><h6>Slow coffee.<br><span style="color:#FB923C">Warm corners.</span></h6><div class="m" style="margin:8px 0 10px">Fresh brews and bakes, all day.</div><span style="display:inline-block;background:#FB923C;color:#111;font-weight:800;font-size:11px;padding:7px 11px;border-radius:8px">Order on WhatsApp</span></div></div><div class="row"><span>New enquiry</span><b class="g">+3 today</b></div>'],
    'cash/': ['Free tool', 'Cash Book', 'Money in and out in seconds. Daily balance on your phone.', 'Open Cash Book',
      '<div class="big"><small>Today\'s balance</small><b>₹12,450</b><small>Cash in hand ₹8,200</small></div><div class="row"><span>Sales <span class="m">UPI</span></span><b class="g">+₹4,500</b></div><div class="row"><span>Stock <span class="m">Cash</span></span><b class="r">−₹1,800</b></div><div class="two"><div class="btn2" style="background:#A3E635">+ Money in</div><div class="btn2" style="background:#F87171">− Money out</div></div>'],
    'dashboard/': ['New, free tool', 'Dashboard Maker', 'Any Excel or list becomes charts and insights in one tap.', 'Make a dashboard',
      '<div class="two"><div class="big" style="text-align:left"><small>Total sales</small><b style="font-size:22px">₹1.72 L</b></div><div class="row" style="flex-direction:column;align-items:flex-start;justify-content:center"><span class="m">Top item</span><b>Sandwich</b></div></div><div class="hb"><span>Sandwich</span><i style="width:100%"></i><em>53,640</em><span>Juice</span><i style="width:81%"></i><em>43,550</em><span>Coffee</span><i style="width:69%"></i><em>37,040</em><span>Snacks</span><i style="width:45%"></i><em>24,330</em></div><svg viewBox="0 0 300 60" width="100%" height="56"><defs><linearGradient id="svg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A3E635" stop-opacity=".35"/><stop offset="1" stop-color="#A3E635" stop-opacity="0"/></linearGradient></defs><path d="M0 48 L30 40 L60 44 L90 30 L120 34 L150 22 L180 28 L210 16 L240 20 L270 8 L300 12 L300 60 L0 60Z" fill="url(#svg1)"/><polyline points="0,48 30,40 60,44 90,30 120,34 150,22 180,28 210,16 240,20 270,8 300,12" fill="none" stroke="#A3E635" stroke-width="2.5" stroke-linejoin="round"/></svg>'],
    'cv/': ['Free tool', 'Smart CV maker', 'A job-ready, ATS friendly CV in 10 minutes.', 'Make my CV',
      '<div class="paper"><h5>Priya Sharma</h5><div style="color:#555">Front Office Executive · Dehradun</div><div class="hd2">SUMMARY</div><div class="ln" style="width:95%"></div><div class="ln" style="width:80%"></div><div class="hd2">EXPERIENCE</div><b>Guest Relations, The Grand</b><div class="ln" style="width:90%"></div><div class="ln" style="width:70%"></div><div class="hd2">SKILLS</div><div class="ln" style="width:60%"></div></div><div class="row"><span>CV strength</span><span style="flex:1;height:7px;margin:0 10px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden"><i style="display:block;height:100%;width:92%;background:#A3E635"></i></span><b class="g">92%</b></div>'],
    'checklist/': ['Free tool', 'Checklist', 'A daily check for anything, with a score and streak.', 'Start a checklist',
      '<div class="row"><span><b>Store opening</b><br><span class="m">Today, 9:00 AM</span></span><b class="g" style="font-size:20px">92%</b></div><div><div class="ck"><i>' + tick + '</i>Shutter and locks checked</div><div class="ck"><i>' + tick + '</i>Lights and fans on</div><div class="ck"><i>' + tick + '</i>Billing machine working</div><div class="ck"><i class="x"></i><span class="m">Fire extinguisher reachable</span></div></div><div class="row"><span>Streak</span><b class="g">12 days</b></div>'],
    'planner/': ['Free tool', 'Fixture Maker', 'Fair fixtures and a live points table in 2 minutes.', 'Make fixtures',
      '<div class="row"><b>Office Cricket Cup</b><span class="m">8 teams</span></div><div class="br"><span class="w">Tigers</span><span class="m" style="text-align:center;border:0;background:none;padding:0">vs</span><span>Eagles</span></div><div class="br"><span>Lions</span><span class="m" style="text-align:center;border:0;background:none;padding:0">vs</span><span class="w">Sharks</span></div><div class="br"><span class="w">Kings</span><span class="m" style="text-align:center;border:0;background:none;padding:0">vs</span><span>Royals</span></div><div class="row" style="background:linear-gradient(160deg,rgba(163,230,53,.2),rgba(163,230,53,.04));border-color:rgba(163,230,53,.4)"><span>Final</span><b class="g">Tigers vs Sharks</b></div>']
  };
  var DEF = ['designs/', 'dashboard/', 'cash/', 'cv/', 'checklist/', 'planner/'];
  var FOR = { biz: ['designs/', 'cash/', 'dashboard/', 'checklist/', 'cv/', 'planner/'], creator: ['designs/', 'dashboard/', 'cash/', 'cv/', 'checklist/', 'planner/'],
    job: ['cv/', 'checklist/', 'dashboard/', 'planner/', 'cash/', 'designs/'], work: ['dashboard/', 'checklist/', 'cash/', 'designs/', 'cv/', 'planner/'],
    edu: ['dashboard/', 'planner/', 'cv/', 'checklist/', 'cash/', 'designs/'], sports: ['planner/', 'dashboard/', 'checklist/', 'cash/', 'cv/', 'designs/'] };
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/showcase\.js.*$/, '');
  var IDX = /index\.html$/.test(location.pathname) ? 'index.html' : '';

  var root = document.createElement('div'); root.className = 'svshow'; root.setAttribute('aria-label', 'Samvid features');
  root.innerHTML = '<div class="stage"><div class="glow"></div><div class="rig"></div></div><div class="bars" role="tablist"></div>';
  var rig = root.querySelector('.rig'), bars = root.querySelector('.bars'), stage = root.querySelector('.stage');
  var order = DEF, cards = [], cur = 0, timer = null, DUR = 3800, paused = false;
  root.style.setProperty('--d', DUR + 'ms');

  function build(){
    rig.innerHTML = ''; bars.innerHTML = ''; cards = [];
    order.forEach(function(k, i){
      var s = S[k], c = document.createElement('div'); c.className = 'cd';
      c.innerHTML = '<span class="tag">' + s[0] + '</span><div class="mk">' + s[4] + '</div><div class="cfoot"><b>' + s[1] + '</b><span>' + s[2] + '</span><a href="' + BASE + k + IDX + '">' + s[3] + ' &rarr;</a></div>';
      c.addEventListener('click', function(e){ if (i !== cur) { e.preventDefault(); go(i, true); } });
      rig.appendChild(c); cards.push(c);
      var b = document.createElement('button'); b.setAttribute('aria-label', s[1]); b.innerHTML = '<i></i>'; b.onclick = function(){ go(i, true); }; bars.appendChild(b);
    });
    cur = 0; layout(); restart();
  }
  function layout(){
    var n = cards.length, phone = innerWidth < 700;
    cards.forEach(function(c, i){
      var d = i - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      var a = Math.abs(d);
      var x = d * (phone ? 62 : 46), z = -a * (phone ? 150 : 200), r = -d * (phone ? 32 : 30);
      c.style.transform = 'translateX(' + x + '%) translateZ(' + z + 'px) rotateY(' + r + 'deg)';
      c.style.opacity = a > 2 ? 0 : a === 2 ? (phone ? .35 : 0) : 1;
      c.style.filter = a ? 'brightness(.55) saturate(.8)' : 'none';
      c.style.zIndex = 10 - a; c.style.pointerEvents = a > 1 ? 'none' : 'auto';
      c.classList.toggle('on', d === 0);
      c.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
    [].forEach.call(bars.children, function(b, i){ b.className = i === cur ? 'on' : i < cur ? 'done' : ''; if (i === cur) { var t = b.firstChild; t.style.animation = 'none'; t.offsetWidth; t.style.animation = ''; } });
  }
  function go(i, user){ cur = (i + cards.length) % cards.length; layout(); if (user) restart(); }
  function restart(){ clearInterval(timer); if (reduce) return; timer = setInterval(function(){ if (!paused) go(cur + 1); }, DUR); }
  function pause(v){ paused = v; root.classList.toggle('paused', v); }

  /* tilt with the mouse on laptops */
  stage.addEventListener('mousemove', function(e){ if (reduce) return; var r = stage.getBoundingClientRect(); var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; rig.style.transform = 'rotateY(' + (px * 10) + 'deg) rotateX(' + (-py * 8) + 'deg)'; });
  stage.addEventListener('mouseenter', function(){ pause(true); });
  stage.addEventListener('mouseleave', function(){ pause(false); rig.style.transform = ''; });
  /* swipe on phones */
  var sx = null, sy = null;
  stage.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; sy = e.touches[0].clientY; pause(true); }, { passive: true });
  stage.addEventListener('touchend', function(e){ if (sx == null) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1), true); sx = null; pause(false); }, { passive: true });
  document.addEventListener('visibilitychange', function(){ pause(document.hidden); });

  /* place it: right column on laptops, under the headline on phones */
  function place(){
    if (innerWidth < 700) { var anchor = document.querySelector('.qt'); if (anchor && root.nextElementSibling !== anchor) anchor.parentNode.insertBefore(root, anchor); }
    else if (root.parentNode !== host) { host.innerHTML = ''; host.style.height = 'auto'; host.appendChild(root); }
    layout();
  }
  [].slice.call(host.children).forEach(function(c){ c.remove(); }); host.style.height = 'auto';
  place(); var rt; addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(place, 150); });

  function persona(k){ order = FOR[k] || DEF; build(); }
  persona(window.svPersona && window.svPersona.current);
  document.addEventListener('svpersona', function(e){ persona(e.detail); });
})();
