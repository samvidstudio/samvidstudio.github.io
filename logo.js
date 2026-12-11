/* Samvid live logo: the S draws itself, the dot drops in, संविद writes itself and turns into SAMVID.
   Hover (or tap) the logo to see संविद again. */
(function(){
  if (window.__svLogo) return; window.__svLogo = 1;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var home = document.body.getAttribute('data-tab') === 'home';
  var first = true; try { first = !sessionStorage.getItem('sv_logo'); sessionStorage.setItem('sv_logo', '1'); } catch(e){}
  var FULL = !reduce && (home || first);
  var QUICK = !reduce && !FULL;

  var hdr = document.querySelector('header'); if (!hdr) return;
  var img = hdr.querySelector('img[src*="logo.png"]'); if (!img) return;
  var box = img.parentElement, word = null;
  [].forEach.call(box.childNodes, function(n){ if (!word && (n.nodeType === 3 || n.nodeType === 1) && n !== img && /SAMVID/.test(n.textContent)) word = n; });

  var css = ''
  + '.svlm{display:block;flex:none;overflow:visible}'
  + '.svlm .bg{transform-origin:50% 50%;transform-box:fill-box}'
  + '.svlm .s{fill:#F4F4F0;stroke:#F4F4F0;stroke-width:6;stroke-linejoin:round}'
  + '.svlm .dot{fill:#A3E635;transform-origin:403px 374px}'
  + '.svlm.idle .dot{animation:svdotglow 4.5s ease-in-out 1s infinite}'
  + '@keyframes svdotglow{0%,100%{filter:none;transform:scale(1)}50%{filter:drop-shadow(0 0 22px rgba(163,230,53,.9));transform:scale(1.12)}}'
  + '.svlm.full .bg{animation:svbg .7s cubic-bezier(.2,.9,.3,1.2) both}'
  + '@keyframes svbg{from{transform:perspective(600px) rotateY(-90deg) scale(.6);opacity:0}to{transform:none;opacity:1}}'
  + '.svlm.full .s{stroke-dasharray:1500;animation:svdraw 1.1s cubic-bezier(.6,0,.2,1) .25s both,svfill .5s ease 1.05s both}'
  + '@keyframes svdraw{from{stroke-dashoffset:1500}to{stroke-dashoffset:0}}'
  + '@keyframes svfill{from{fill-opacity:0}to{fill-opacity:1}}'
  + '.svlm.full .dot{animation:svdrop .7s cubic-bezier(.3,1.6,.5,1) 1.15s both}'
  + '@keyframes svdrop{from{transform:translateY(-260px) scale(.2);opacity:0}60%{opacity:1}to{transform:none;opacity:1}}'
  + '.svlm.quick .bg{animation:svpop .45s cubic-bezier(.2,.9,.3,1.3) both}.svlm.quick .dot{animation:svpop .5s cubic-bezier(.2,.9,.3,1.6) .15s both}'
  + '@keyframes svpop{from{transform:scale(.5);opacity:0}to{transform:none;opacity:1}}'
  /* wordmark */
  + '.svwm{display:inline-grid;align-items:center;justify-items:start;vertical-align:middle;line-height:1}'
  + '.svwm>*{grid-area:1/1}'
  + '.svwm .en{display:inline-flex;white-space:nowrap}.svwm .en i{font-style:normal;display:inline-block;transform-origin:50% 100%;transition:transform .45s cubic-bezier(.2,.9,.3,1.2),opacity .3s;transition-delay:var(--i)}'
  + '.svwm .hi{height:1.45em;width:auto;overflow:visible;margin-top:-.12em;transition:opacity .35s,transform .45s cubic-bezier(.2,.9,.3,1.2);transform-origin:0 50%}'
  + '.svwm .hi text{letter-spacing:0;font-family:"Mukta Samvid",Mukta,"Noto Sans Devanagari","Nirmala UI",sans-serif;font-weight:800;fill:currentColor;stroke:currentColor;stroke-width:2.5;stroke-linejoin:round}'
  /* states */
  + '.svwm.en-on .hi{opacity:0;transform:translateY(-6px) scale(.92);pointer-events:none}'
  + '.svwm.hi-on .en i{transform:perspective(300px) rotateX(-90deg) translateY(4px);opacity:0}'
  + '.svwm.full .hi text{stroke-dasharray:900;animation:svdraw2 1.2s cubic-bezier(.6,0,.2,1) .35s both,svfill .5s ease 1.2s both}'
  + '@keyframes svdraw2{from{stroke-dashoffset:900}to{stroke-dashoffset:0}}'
  + '.svwm.quick .en i{animation:svflip .5s cubic-bezier(.2,.9,.3,1.2) var(--i) both}'
  + '@keyframes svflip{from{transform:perspective(300px) rotateX(-90deg);opacity:0}to{transform:none;opacity:1}}'
  + '.svbrand{cursor:pointer}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* the mark */
  var cs = getComputedStyle(img), w = img.getBoundingClientRect().width || parseFloat(cs.width) || 32, h = img.getBoundingClientRect().height || parseFloat(cs.height) || 32;
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 512 512'); svg.setAttribute('width', w); svg.setAttribute('height', h); svg.setAttribute('class', 'svlm ' + (FULL ? 'full' : QUICK ? 'quick' : '')); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', img.alt || 'Samvid');
  svg.style.borderRadius = cs.borderRadius; if (cs.borderTopWidth !== '0px') svg.style.border = cs.border; svg.style.margin = cs.margin;
  svg.innerHTML = '<rect class="bg" x="0" y="0" width="512" height="512" rx="104" fill="#111311"/><text class="s" x="244" y="384" text-anchor="middle" font-family="\'Plus Jakarta Sans\',Inter,system-ui,sans-serif" font-weight="800" font-size="370">S</text><circle class="dot" cx="403" cy="374" r="38"/>';
  img.replaceWith(svg);
  setTimeout(function(){ svg.classList.add('idle'); }, FULL ? 2200 : 700);

  /* the wordmark */
  if (word) {
    var wm = document.createElement('span'); wm.className = 'svwm ' + (FULL ? 'full hi-on' : QUICK ? 'quick en-on' : 'en-on'); wm.setAttribute('aria-label', 'SAMVID');
    wm.innerHTML = '<span class="en" aria-hidden="true">' + 'SAMVID'.split('').map(function(c, i){ return '<i style="--i:' + (i * 55) + 'ms">' + c + '</i>'; }).join('') + '</span>'
      + '<svg class="hi" aria-hidden="true" viewBox="0 0 300 120"><text x="2" y="96" font-size="104">संविद</text></svg>';
    if (word.nodeType === 3) word.replaceWith(wm); else { word.textContent = ''; word.appendChild(wm); }
    var hi = wm.querySelector('.hi'), tx = hi.querySelector('text');
    function fit(){ try { var b = tx.getBBox(); if (b.width) { hi.setAttribute('viewBox', '0 0 ' + Math.ceil(b.x + b.width + 6) + ' 120'); } } catch(e){} }
    (document.fonts && document.fonts.load ? document.fonts.load('800 40px "Mukta Samvid"') : Promise.resolve()).then(fit, fit);
    function showEn(){ wm.classList.remove('hi-on'); wm.classList.add('en-on'); }
    function showHi(){ wm.classList.remove('en-on'); wm.classList.add('hi-on'); }
    if (FULL) setTimeout(function(){ wm.classList.remove('full'); showEn(); }, 2300);
    if (QUICK) setTimeout(function(){ wm.classList.remove('quick'); }, 900);
    var brand = svg.closest('a') || box; brand.classList.add('svbrand');
    if (!reduce) {
      brand.addEventListener('mouseenter', showHi); brand.addEventListener('mouseleave', showEn);
      brand.addEventListener('focus', showHi); brand.addEventListener('blur', showEn);
    }
  }
})();
