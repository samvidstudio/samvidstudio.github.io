/* Samvid: show each visitor what they came for. The choice stays on this device only. */
(function(){
  var KEY = 'sv_for';
  var WA = 'https://wa.me/918193968270?text=';
  var P = {
    biz: { label: 'I run a business',
      h1: 'Grow your <span>business</span>. Look ready online.',
      sub: 'A website customers can find, a free Cash Book for daily money, and dashboards that show what sells.',
      a1: ['Get a free sample design', WA + encodeURIComponent('Namaste Amit ji, I would like a free sample design for my business. Business name: ')],
      a2: ['Open free Cash Book', 'cash/'],
      tools: ['cash/', 'dashboard/', 'checklist/', 'today/', 'cv/', 'planner/'],
      tiles: ['designs/', 'cash/', 'dashboard/', 'pricing/', 'checklist/', '#tools'], offer: true },
    creator: { label: 'I create or freelance',
      h1: 'Look <span>professional</span> online.',
      sub: 'A portfolio site that wins clients, plus free tools to track your money and results.',
      a1: ['Get a free sample design', WA + encodeURIComponent('Namaste Amit ji, I would like a free sample design for my portfolio. I do: ')],
      a2: ['See live designs', 'designs/'],
      tools: ['dashboard/', 'cash/', 'cv/', 'checklist/', 'today/', 'planner/'],
      tiles: ['designs/', 'pricing/', 'dashboard/', 'cash/', 'cv/', '#tools'], offer: true },
    job: { label: 'I am looking for a job',
      h1: 'Get <span>noticed</span>. Get hired.',
      sub: 'Make a job-ready, ATS friendly CV in 10 minutes. Upload your old CV to improve it. Free, no sign up.',
      a1: ['Make my CV, free', 'cv/'],
      a2: ['ATS friendly CV tips', 'cv/ats-friendly-cv/'],
      tools: ['cv/', 'today/', 'checklist/', 'dashboard/', 'cash/', 'planner/'],
      tiles: ['cv/', 'cv/ats-friendly-cv/', 'today/', 'checklist/'], offer: false, up: true },
    work: { label: 'I want to save time at work',
      h1: 'Less busywork. <span>Better</span> reports.',
      sub: 'Daily checklists with scores, dashboards from any Excel, and smart tools that send reminders for you.',
      a1: ['Make a dashboard, free', 'dashboard/'],
      a2: ['See smart tools', '#tools'],
      tools: ['dashboard/', 'checklist/', 'today/', 'cash/', 'planner/', 'cv/'],
      tiles: ['dashboard/', 'checklist/', '#tools', 'pricing/', 'today/', 'planner/'], offer: true },
    edu: { label: 'I teach or study',
      h1: 'Marks, events and CVs, <span>made simple</span>.',
      sub: 'Turn marks into a clear dashboard, plan school tournaments in minutes, and make a first CV.',
      a1: ['Make a marks dashboard', 'dashboard/'],
      a2: ['Plan a tournament', 'planner/'],
      tools: ['dashboard/', 'planner/', 'cv/', 'checklist/', 'today/', 'cash/'],
      tiles: ['dashboard/', 'planner/', 'cv/', 'checklist/'], offer: false, up: true },
    sports: { label: 'I am organising a tournament',
      h1: 'Fixtures in <span>2 minutes</span>. Live points table.',
      sub: 'Knockout or league for cricket, football, badminton or any sport. Share fixtures and results on WhatsApp.',
      a1: ['Make fixtures, free', 'planner/'],
      a2: ['Odd number of teams?', 'planner/odd-number-of-teams/'],
      tools: ['planner/', 'dashboard/', 'checklist/', 'today/', 'cash/', 'cv/'],
      tiles: ['planner/', 'planner/odd-number-of-teams/', 'dashboard/', 'checklist/'], offer: false, up: true }
  };
  var ORDER = ['biz', 'creator', 'job', 'work', 'edu', 'sports'];

  function get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function set(v){ try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch(e){} }
  function used(k){ try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v; } catch(e){ return null; } }

  function detect(){
    var q = new URLSearchParams(location.search).get('for');
    if (q && P[q]) { set(q); return q; }
    var s = get(KEY); if (s && P[s]) return s;
    var cv = used('samvid_cv_v3'), ca = used('samvid_cash_v1'), fx = used('samvid_fixtures_v1');
    if (ca && ca.e && ca.e.length) return 'biz';
    if (fx && fx.teams && fx.teams.length) return 'sports';
    if (cv && cv.name) return 'job';
    return null;
  }

  var hero = document.querySelector('section h1');
  if (!hero) return;
  var orig = { h1: hero.innerHTML, sub: hero.nextElementSibling ? hero.nextElementSibling.innerHTML : '' };
  var btns = document.querySelector('a.hfit') && document.querySelector('a.hfit').parentElement;
  var origBtns = btns ? btns.innerHTML : '';
  var free = document.getElementById('free'), heroSec = hero.closest('section'), freeNext = free ? free.nextElementSibling : null;

  var st = document.createElement('style');
  st.textContent = '.svfor{margin-top:24px;background:#1B1E1B;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:18px;max-width:620px}'
   + '.svfor b{display:block;font:800 18px "Plus Jakarta Sans",Inter,system-ui,sans-serif;margin-bottom:12px}'
   + '.svfor .ch{display:flex;flex-wrap:wrap;gap:8px}.svfor button{min-height:44px;padding:0 16px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:transparent;color:#F4F4F0;font:600 14.5px Inter,system-ui,sans-serif;cursor:pointer}'
   + '@media(max-width:699px){.svfor .ch{display:grid;grid-template-columns:1fr 1fr}.svfor button{border-radius:14px;padding:8px 12px;text-align:left;font-size:14px;line-height:1.3}}.svfor button:hover{border-color:#A3E635}.svfor-on{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:18px;font-size:14px;color:#A9ADA6}'
   + '.svfor-on b{color:#C8F27A}.svfor-on button{background:none;border:0;color:#A3E635;font:700 14px Inter,system-ui,sans-serif;cursor:pointer;padding:6px 0;text-decoration:underline;text-underline-offset:3px}'
   + '.ft.best{border-color:rgba(163,230,53,.55);background:linear-gradient(160deg,rgba(163,230,53,.12),#1B1E1B 60%)}.ft .bf{align-self:flex-start;font:700 11px Inter,sans-serif;background:#111311;color:#A3E635;border:1px solid rgba(163,230,53,.5);padding:3px 9px;border-radius:99px}';
  document.head.appendChild(st);

  var bar = document.createElement('div');
  var anchor = hero.nextElementSibling;
  anchor.parentNode.insertBefore(bar, anchor.nextSibling);

  function apply(k){
    var p = P[k];
    bar.className = p ? 'svfor-on' : 'svfor';
    if (!p) {
      hero.innerHTML = orig.h1; anchor.innerHTML = orig.sub; if (btns) btns.innerHTML = origBtns;
      bar.innerHTML = '<b>What brings you here?</b><div class="ch">' + ORDER.map(function(x){ return '<button type="button" data-for="' + x + '">' + P[x].label + '</button>'; }).join('') + '</div>';
      bar.querySelectorAll('[data-for]').forEach(function(b){ b.onclick = function(){ choose(b.getAttribute('data-for')); }; });
    } else {
      hero.innerHTML = p.h1.replace('<span>', '<span style="color:#A3E635">');
      anchor.innerHTML = p.sub;
      if (btns) btns.innerHTML = '<a href="' + p.a1[1] + '"' + (/^https/.test(p.a1[1]) ? ' target="_blank" rel="noopener"' : '') + ' style="background:#A3E635;color:#111311;text-decoration:none;font-weight:700;font-size:16px;padding:16px 26px;border-radius:12px">' + p.a1[0] + '</a>'
        + '<a href="' + p.a2[1] + '" style="border:1px solid rgba(255,255,255,0.22);color:#F4F4F0;text-decoration:none;font-weight:600;font-size:16px;padding:16px 26px;border-radius:12px">' + p.a2[0] + '</a>';
      bar.innerHTML = '<span>Showing what fits: <b>' + p.label.replace(/^I (am |want to )?/, function(m){ return m === 'I ' ? '' : ''; }) + '</b></span><button type="button">Change</button>';
      bar.querySelector('b').textContent = p.label;
      bar.querySelector('button').onclick = function(){ set(null); apply(null); window.svPersona.current = null; document.dispatchEvent(new CustomEvent('svpersona', { detail: null })); };
    }
    var sec = document.getElementById('start'); if (sec) sec.style.display = p ? 'none' : '';
    // quick tiles (phones)
    var qt = document.querySelector('.qt');
    if (qt) { var items = [].slice.call(qt.children); var ord = p ? p.tiles : [];
      items.forEach(function(a){ var i = ord.indexOf(a.getAttribute('href')); a.style.order = i < 0 ? 50 : i; }); }
    // free tools grid
    var g = document.querySelector('.ftg');
    if (g) [].slice.call(g.children).forEach(function(a){ var i = p ? p.tools.indexOf(a.getAttribute('href')) : -1; a.style.order = i < 0 ? 50 : i;
      a.classList.toggle('best', !!p && i === 0); var bf = a.querySelector('.bf'); if (bf) bf.remove();
      if (p && i === 0) { var t = document.createElement('span'); t.className = 'bf'; t.textContent = 'Best for you'; a.insertBefore(t, a.firstChild); } });
    if (g) g.style.display = 'grid';
    // welcome offer only where a paid project fits
    document.querySelectorAll('[data-offer]').forEach(function(el){ if (p && !p.offer) el.style.display = 'none'; else el.style.display = ''; });
    // bring free tools up for people who came for a tool
    if (free && heroSec) {
      if (p && p.up) heroSec.parentNode.insertBefore(free, heroSec.nextSibling);
      else if (freeNext) freeNext.parentNode.insertBefore(free, freeNext);
    }
  }
  function choose(k){ set(k); apply(k); window.svPersona.current = k; document.dispatchEvent(new CustomEvent('svpersona', { detail: k })); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch(e){ scrollTo(0, 0); } }

  // the "Start here" cards on desktop choose instead of leaving the page
  var map = { 'designs/#business': 'biz', 'designs/#creator': 'creator', 'cv/': 'job', '#tools': 'work' };
  document.querySelectorAll('#start a.pick').forEach(function(a){ var k = map[a.getAttribute('href')]; if (k) a.addEventListener('click', function(e){ e.preventDefault(); choose(k); }); });

  var first = detect();
  window.svPersona = { set: choose, list: P, current: first };
  apply(first);
})();
