/* Spec mode: measurement overlay. Original implementation.
   Toggle: link to #spec, key "s", or the floating switch. */
(function () {
  if (window.__specMode) return;
  window.__specMode = true;
  var ACCENT = '#F2482A', on = false, layer = null, raf = 0;

  var css = document.createElement('style');
  css.textContent =
    '.spx-switch{position:fixed;right:1.25rem;bottom:1.25rem;z-index:99999;font:500 12px/1 Roboto,sans-serif;' +
    'color:#181715;background:#F0F0EF;border:0;border-radius:100px;padding:10px 16px;cursor:pointer}' +
    '.spx-switch[aria-pressed=true]{background:#181715;color:#F8F8F7}' +
    '.spx-layer{position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:99998}' +
    '.spx-box{position:absolute;outline:1px solid ' + ACCENT + ';outline-offset:0;background:rgba(242,72,42,.06)}' +
    '.spx-chip{position:absolute;transform:translateY(-100%);white-space:nowrap;font:500 10px/1 "Roboto Mono",ui-monospace,monospace;' +
    'color:#fff;background:' + ACCENT + ';padding:3px 5px;border-radius:2px}' +
    '.spx-guide{position:absolute;top:0;bottom:0;width:0;border-left:1px dashed ' + ACCENT + '}' +
    '.spx-gap{position:absolute;background:repeating-linear-gradient(45deg,rgba(242,72,42,.25) 0 2px,transparent 2px 5px)}' +
    '.spx-gap b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:500 10px/1 monospace;color:' + ACCENT + ';background:#F8F8F7;padding:1px 3px}';
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.className = 'spx-switch';
  btn.setAttribute('aria-pressed', 'false');
  btn.textContent = 'spec';
  btn.onclick = toggle;
  document.body.appendChild(btn);

  function hex(c) {
    var m = c.match(/\d+(\.\d+)?/g);
    if (!m) return c;
    return '#' + m.slice(0, 3).map(function (n) { return ('0' + Math.round(+n).toString(16)).slice(-2); }).join('').toUpperCase();
  }
  function px(n) { return (Math.round(n * 100) / 100) + ''; }

  function draw() {
    if (!layer) return;
    layer.innerHTML = '';
    var H = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    layer.style.height = H + 'px';
    var sx = window.scrollX, sy = window.scrollY;
    function add(cls, x, y, w, h, html) {
      var d = document.createElement('div');
      d.className = cls;
      d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;' + (w != null ? 'width:' + w + 'px;' : '') + (h != null ? 'height:' + h + 'px;' : '');
      if (html) d.innerHTML = html;
      layer.appendChild(d);
      return d;
    }
    var vw = document.documentElement.clientWidth, pad = vw * 0.03333;
    add('spx-guide', pad, 0, null, null);
    add('spx-guide', vw - pad, 0, null, null);
    var chip = add('spx-chip', pad + 4, sy + 24, null, null, px(pad) + 'px margin');
    chip.style.transform = 'none';

    var els = document.querySelectorAll('main p, main h1, main h2, main h3, main a, main img, .semplice-content p, .semplice-content img, nav a');
    var prev = null;
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || r.bottom < -2000 || r.top > H) return;
      var x = r.left + sx, y = r.top + sy;
      add('spx-box', x, y, r.width, r.height);
      var cs = getComputedStyle(el), t = '';
      if (el.tagName === 'IMG') {
        t = Math.round(r.width) + ' x ' + Math.round(r.height);
      } else {
        var fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight);
        t = cs.fontFamily.split(',')[0].replace(/["']/g, '') + ' ' + cs.fontWeight + ' · ' + px(fs) + '/' + (isNaN(lh) ? 'auto' : px(lh)) + ' · ' + hex(cs.color);
      }
      add('spx-chip', x, y, null, null, t);
      if (prev && x < prev.x + prev.w && x + r.width > prev.x) {
        var gap = y - (prev.y + prev.h);
        if (gap > 3 && gap < 400) add('spx-gap', x, prev.y + prev.h, Math.min(r.width, prev.w), gap, '<b>' + Math.round(gap) + '</b>');
      }
      prev = { x: x, y: y, w: r.width, h: r.height };
    });
  }
  function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }

  function toggle() {
    on = !on;
    btn.setAttribute('aria-pressed', on);
    if (on) {
      layer = document.createElement('div');
      layer.className = 'spx-layer';
      document.body.appendChild(layer);
      draw();
      window.addEventListener('resize', schedule);
      window.addEventListener('scroll', schedule, { passive: true });
    } else if (layer) {
      layer.remove(); layer = null;
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule);
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (a && /#spec$/.test(a.getAttribute('href') || '')) { e.preventDefault(); toggle(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 's' && !/input|textarea/i.test(e.target.tagName) && !e.metaKey && !e.ctrlKey) toggle();
  });
})();
