/* Samvid Pro: signed Pro codes (only Samvid can create them), a shared brand kit, and branded PDFs in every tool. */
(function(){
  if (window.svPro) return;
  var PUB = {"kty":"EC","crv":"P-256","x":"4ZOwhuWuZ4CvE7XgNUJVInBIccQE8ZFSOEYG7YNVmCw","y":"cCzr1BtpppIe8S8yo7CNv7wl_qQKh-HRcOjpFY9Q8Vk"};
  var KP = 'sv_pro', KB = 'sv_brand';
  var NAMES = { cv: 'Smart CV maker', cash: 'Cash Book', dash: 'Dashboard Maker', check: 'Checklist', fix: 'Fixture Maker', all: 'All Pro tools' };
  var PATH = { cv: /\/cv\/(index\.html)?$/, cash: /\/(cash|bill)\//, dash: /\/dashboard\//, check: /\/checklist\//, fix: /\/planner\/(index\.html)?$/ };
  function get(k, d){ try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch(e){ return d; } }
  function put(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function b64u(s){ s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function addMonths(iso, m){ var d = new Date(iso + 'T00:00:00'); d.setMonth(d.getMonth() + m); d.setHours(23, 59, 59); return d.getTime(); }
  function plans(){ return get(KP, []).filter(function(p){ return p.exp > Date.now(); }); }
  function has(tool){ return plans().some(function(p){ return p.t === tool || p.t === 'all'; }); }
  function current(){ for (var k in PATH) if (PATH[k].test(location.pathname)) return k; return null; }
  function brand(){ return get(KB, {}); }

  function activate(code){
    code = String(code || '').trim().replace(/^.*[?&]k=/, '').replace(/[^A-Za-z0-9_.\-]/g, '');
    var parts = code.split('.'); if (parts.length !== 2) return Promise.reject(new Error('This code is not complete. Please copy the full link.'));
    if (!window.crypto || !crypto.subtle) return Promise.reject(new Error('Please open this link in Chrome or Safari.'));
    return crypto.subtle.importKey('jwk', PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']).then(function(key){
      return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64u(parts[1]), new TextEncoder().encode(parts[0]));
    }).then(function(ok){
      if (!ok) throw new Error('This code is not valid. Please ask Samvid for a new one.');
      var p = JSON.parse(new TextDecoder().decode(b64u(parts[0])));
      if (!NAMES[p.t] || !p.m || !p.s) throw new Error('This code is not valid.');
      p.exp = addMonths(p.s, p.m); if (p.exp < Date.now()) throw new Error('This Pro code has ended. Renew to continue.');
      var all = get(KP, []).filter(function(x){ return x.i !== p.i; }); all.push(p); put(KP, all);
      if (p.n && !brand().name) put(KB, Object.assign(brand(), { name: p.n }));
      return p;
    });
  }

  /* branded PDFs: every tool's PDF passes through here */
  function decorate(d){
    var t = current(); if (!t || !has(t) || !d || d.svRaw) return d;
    var b = brand();
    if (t === 'cv') { d.footer = undefined; return d; } // a CV carries no maker line at all
    var foot = b.name ? 'Prepared by ' + b.name : '';
    d.footer = function(cur, total){ return { columns: [{ text: foot, fontSize: 8, color: '#888' }, { text: total > 1 ? cur + ' / ' + total : '', alignment: 'right', fontSize: 8, color: '#888' }], margin: [40, 18, 40, 0] }; };
    if ((b.name || b.logo) && Array.isArray(d.content)) {
      var cols = []; if (b.logo) cols.push({ image: b.logo, fit: [44, 44], width: 48 });
      cols.push({ stack: [{ text: b.name || '', fontSize: 15, bold: true }, b.line ? { text: b.line, fontSize: 9, color: '#666' } : { text: '' }], margin: [b.logo ? 6 : 0, b.logo ? 6 : 0, 0, 0] });
      d.content.unshift({ columns: cols, columnGap: 6, margin: [0, 0, 0, 14] });
    }
    if (d.info) d.info.creator = b.name || d.info.creator;
    return d;
  }
  var _pm = window.pdfMake;
  function wrap(v){ if (v && v.createPdf && !v.__svpro) { var o = v.createPdf; v.createPdf = function(d){ var a = [].slice.call(arguments); a[0] = decorate(d); var r = o.apply(v, a); try { ['download','open','print'].forEach(function(m){ if (r && typeof r[m] === 'function') { var f = r[m]; r[m] = function(){ try { if (window.svAfterPdf) setTimeout(window.svAfterPdf, 600); } catch(e){} return f.apply(r, arguments); }; } }); } catch(e){} return r; }; v.__svpro = 1; } return v; }
  try { Object.defineProperty(window, 'pdfMake', { configurable: true, get: function(){ return _pm; }, set: function(v){ _pm = wrap(v); } }); if (_pm) wrap(_pm); } catch(e){}

  /* small Pro chip in the tool header, and no watermark on the CV preview */
  function chip(){
    var t = current(); if (!t || !has(t)) return;
    document.body.classList.add('svpro-on');
    var st = document.createElement('style'); st.textContent = '.svpro-chip{display:inline-flex;align-items:center;gap:6px;margin-left:10px;font:800 11px Inter,sans-serif;letter-spacing:.6px;background:#A3E635;color:#111311;padding:4px 9px;border-radius:99px;text-decoration:none}body.svpro-on .wm{display:none!important}';
    document.head.appendChild(st);
    var hd = document.querySelector('header .hd a, header.top a, header a'); if (!hd) return;
    var c = document.createElement('a'); c.className = 'svpro-chip'; c.href = '../pro/' + (/index\.html$/.test(location.pathname) ? 'index.html' : ''); c.textContent = 'PRO';
    hd.parentNode.insertBefore(c, hd.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chip); else chip();

  window.svPro = { has: has, plans: plans, brand: brand, setBrand: function(b){ put(KB, b); }, activate: activate, names: NAMES, decorate: decorate };
})();
