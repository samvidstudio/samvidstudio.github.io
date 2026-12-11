/* Samvid welcome offer: shown only to new visitors, hidden once claimed on this device. */
(function(){
  var PCT = 15, DAYS = 30, KEY = 'sv_offer_v1', WA = '918193968270';
  var LEAD_URL = 'https://script.google.com/macros/s/AKfycbzSTzR7RTGyysEIwKk8yU7v_uU9w2SzHhciU7qWqc1YM4zF9H4ohEzhv3pgn3Sb8gQ/exec'; /* Google Apps Script web app URL, added when Amit deploys it */
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/offer\.js.*$/, '');
  function get(){ try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){ return null; } }
  function set(v){ try { localStorage.setItem(KEY, JSON.stringify(v)); } catch(e){} }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function fmt(t){ return new Date(t).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'}); }
  function code(){ var a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = ''; for (var i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)]; return 'SAMVID-' + s; }

  var css = '.svo{background:linear-gradient(135deg,rgba(163,230,53,.16),rgba(163,230,53,.05));border:1px solid rgba(163,230,53,.4);border-radius:18px;padding:18px 18px 16px;color:#F4F4F0;font-family:Inter,system-ui,sans-serif;display:flex;gap:14px;align-items:center;flex-wrap:wrap;text-align:left}'
  + '.svo .t{flex:1 1 220px;min-width:0}.svo .k{font-size:12px;font-weight:700;color:#C8F27A;letter-spacing:.4px;text-transform:uppercase}'
  + '.svo h4{margin:4px 0 2px;font:800 20px "Plus Jakarta Sans",Inter,system-ui,sans-serif;letter-spacing:-.3px}.svo p{margin:0;color:#A9ADA6;font-size:14px;line-height:1.45}'
  + '.svo button{flex:0 0 auto;min-height:46px;padding:0 20px;border:0;border-radius:12px;background:#A3E635;color:#111311;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}'
  + '.svo.got{background:#1B1E1B;border-color:rgba(255,255,255,.14)}.svo .cd{font:800 18px "Plus Jakarta Sans",Inter,system-ui,sans-serif;color:#A3E635;letter-spacing:.5px}'
  + '.svm{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;font-family:Inter,system-ui,sans-serif}'
  + '@media(min-width:700px){.svm{align-items:center}}'
  + '.svm .bx{background:#161916;color:#F4F4F0;width:100%;max-width:460px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.5)}'
  + '@media(min-width:700px){.svm .bx{border-radius:22px}}'
  + '.svm h3{margin:0 0 4px;font:800 22px "Plus Jakarta Sans",Inter,system-ui,sans-serif}.svm .s{margin:0 0 16px;color:#A9ADA6;font-size:14px;line-height:1.5}'
  + '.svm label.f{display:block;font-size:13px;font-weight:600;color:#C9CCC5;margin:12px 0 6px}'
  + '.svm input[type=text],.svm input[type=tel],.svm select{width:100%;box-sizing:border-box;min-height:48px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:#0F110F;color:#F4F4F0;font:16px Inter,system-ui,sans-serif}'
  + '.svm input:focus,.svm select:focus{outline:2px solid #A3E635;border-color:transparent}'
  + '.svm .ck{display:flex;gap:10px;align-items:flex-start;margin-top:14px;font-size:13.5px;line-height:1.45;color:#C9CCC5}.svm .ck input{width:20px;height:20px;flex:0 0 20px;margin:1px 0 0;accent-color:#A3E635}'
  + '.svm .nt{font-size:12px;color:#8A8E87;margin:12px 0 0;line-height:1.5}.svm .nt a{color:#A3E635}'
  + '.svm .er{color:#FCA5A5;font-size:13px;margin-top:10px;min-height:18px}'
  + '.svm .ac{display:flex;gap:10px;margin-top:14px}.svm .ac button{flex:1;min-height:50px;border-radius:12px;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}'
  + '.svm .go{background:#A3E635;color:#111311;border:0}.svm .no{background:transparent;color:#F4F4F0;border:1px solid rgba(255,255,255,.22)}'
  + '.svm .big{font:800 30px "Plus Jakarta Sans",Inter,system-ui,sans-serif;color:#A3E635;letter-spacing:1px;text-align:center;padding:16px;border:1px dashed rgba(163,230,53,.5);border-radius:14px;margin:6px 0 10px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function render(){
    var o = get();
    document.querySelectorAll('[data-offer]').forEach(function(el){
      var mode = el.getAttribute('data-offer');
      if (!o) {
        el.innerHTML = '<div class="svo"><div class="t"><div class="k">New to Samvid</div><h4>' + PCT + '% off your first project</h4><p>Website, smart tool or custom app. Claim your personal code in 30 seconds.</p></div><button type="button">Claim my ' + PCT + '% off</button></div>';
        el.querySelector('button').onclick = open;
        el.hidden = false;
      } else if (mode === 'code' && o.exp > Date.now()) {
        el.innerHTML = '<div class="svo got"><div class="t"><div class="k">Your welcome code</div><div class="cd">' + esc(o.code) + '</div><p>' + PCT + '% off your first project. Valid till ' + fmt(o.exp) + '.</p></div></div>';
        el.hidden = false;
      } else { el.innerHTML = ''; el.hidden = true; }
    });
    document.querySelectorAll('[data-offer-price]').forEach(function(el){
      var full = +el.getAttribute('data-offer-price');
      el.textContent = (!o || o.exp > Date.now()) ? 'New here? ₹' + Math.round(full * (100 - PCT) / 100).toLocaleString('en-IN') + ' with your welcome code' : '';
    });
  }

  function open(){
    var m = document.createElement('div'); m.className = 'svm';
    m.innerHTML = '<div class="bx" role="dialog" aria-modal="true" aria-labelledby="svoh"><h3 id="svoh">Claim ' + PCT + '% off</h3><p class="s">For your first project with Samvid. Your code stays valid for ' + DAYS + ' days.</p>'
      + '<label class="f" for="svn">Your name</label><input id="svn" type="text" autocomplete="name">'
      + '<label class="f" for="svp">WhatsApp number</label><input id="svp" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10 digit number">'
      + '<label class="f" for="svw">What do you need?</label><select id="svw"><option value="">Choose one</option><option>Website</option><option>Smart tool</option><option>Custom app</option><option>Pro version of a free tool</option><option>Not sure yet</option></select>'
      + '<label class="f" for="svc">City (optional)</label><input id="svc" type="text" autocomplete="address-level2">'
      + '<label class="ck"><input id="sva" type="checkbox"><span>Samvid may contact me on WhatsApp about this offer. (Required)</span></label>'
      + '<label class="ck"><input id="svb" type="checkbox"><span>Also send me new free tools and offers. (Optional)</span></label>'
      + '<p class="nt">We never share your details. Reply STOP any time. <a href="' + BASE + 'privacy.html">Privacy</a></p>'
      + '<div class="er" id="sve"></div><div class="ac"><button class="no" type="button">Not now</button><button class="go" type="button">Get my code</button></div></div>';
    document.body.appendChild(m);
    var $ = function(id){ return m.querySelector('#' + id); };
    function close(){ m.remove(); }
    m.addEventListener('click', function(e){ if (e.target === m) close(); });
    m.querySelector('.no').onclick = close;
    setTimeout(function(){ $('svn').focus(); }, 50);
    m.querySelector('.go').onclick = function(){
      var n = $('svn').value.trim(), p = $('svp').value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''), w = $('svw').value, c = $('svc').value.trim();
      var er = !n ? 'Please type your name.' : !/^[6-9]\d{9}$/.test(p) ? 'Please type a valid 10 digit WhatsApp number.' : !w ? 'Please choose what you need.' : !$('sva').checked ? 'Please tick the first box so we can contact you about the offer.' : '';
      $('sve').textContent = er; if (er) return;
      var o = { code: code(), t: Date.now(), exp: Date.now() + DAYS * 864e5 };
      var lead = { code: o.code, name: n, phone: p, need: w, city: c, offerConsent: true, marketing: $('svb').checked, page: location.pathname, at: new Date().toISOString() };
      if (LEAD_URL) { try { fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(lead) }); } catch(e){} }
      set(o);
      var msg = 'Namaste Amit ji, I claimed the welcome offer.\nCode: ' + o.code + '\nName: ' + n + '\nNeed: ' + w + (c ? '\nCity: ' + c : '');
      m.querySelector('.bx').innerHTML = '<h3>Your code is ready</h3><p class="s">Valid till ' + fmt(o.exp) + '. Send it to us on WhatsApp so we can save it for you.</p><div class="big">' + o.code + '</div>'
        + '<div class="ac"><button class="no" type="button">Done</button><button class="go" type="button">Send on WhatsApp</button></div>';
      m.querySelector('.no').onclick = close;
      m.querySelector('.go').onclick = function(){ window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank'); close(); };
      render();
    };
  }
  window.svOffer = { open: open, get: get };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
