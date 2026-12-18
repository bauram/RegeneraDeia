/* Selector de idioma EN / CA: la versión catalana vive en /ca/ con las mismas rutas.
   Catalán por defecto: quien entra en una página EN sin haber elegido inglés pasa a /ca/.
   La elección (EN o CA) se recuerda en localStorage. Selector desplegable con
   bandera + idioma + flecha, también en la barra móvil. */
(function () {
  var path = location.pathname;
  var isCa = /\/ca(\/|$)/.test(path);
  function target(toCa) {
    if (toCa === isCa) return null;
    if (isCa) return path.replace(/\/ca(\/|$)/, '/');
    var i = path.lastIndexOf('/blog/');
    var base = i >= 0 ? path.slice(0, i + 1) : path.slice(0, path.lastIndexOf('/') + 1);
    return base + 'ca/' + path.slice(base.length);
  }
  function get() { try { return localStorage.getItem('rd-lang'); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem('rd-lang', v); } catch (e) {} }
  function go(toCa) {
    set(toCa ? 'ca' : 'en');
    var t = target(toCa);
    if (t) location.href = t + location.hash;
  }
  // Catalán por defecto (?lang=en fuerza el inglés)
  if (/[?&]lang=en\b/.test(location.search)) set('en');
  // Excepció: l'enllaç directe de la campanya en anglès es respecta (18/12/2026)
  var direct = /^\/guerrilla-grazing(\.html)?\/?$/.test(path);
  if (!isCa && !direct && get() !== 'en') { location.replace(target(true) + location.search.replace(/[?&]lang=ca\b/, '') + location.hash); return; }
  if (isCa && /[?&]lang=ca\b/.test(location.search)) set('ca');

  // Desplegable: bandera + idioma + flecha. Uno en la barra de escritorio (sustituye al
  // select de Framer) y otro en la barra compacta, junto a la hamburguesa.
  var FLAG = {
    ca: '<svg viewBox="0 0 27 18" aria-hidden="true"><path fill="#FCDD09" d="M0 0h27v18H0z"/><path stroke="#DA121A" stroke-width="2" d="M0 3h27M0 7h27M0 11h27M0 15h27"/></svg>',
    en: '<svg viewBox="0 0 27 18" aria-hidden="true"><path fill="#012169" d="M0 0h27v18H0z"/><path stroke="#fff" stroke-width="3.6" d="M0 0l27 18M27 0L0 18"/><path stroke="#C8102E" stroke-width="1.4" d="M0 0l27 18M27 0L0 18"/><path stroke="#fff" stroke-width="6" d="M13.5 0v18M0 9h27"/><path stroke="#C8102E" stroke-width="3.6" d="M13.5 0v18M0 9h27"/></svg>'
  };
  var NAME = { ca: 'Català', en: 'English' };
  var cur = isCa ? 'ca' : 'en';

  var st = document.createElement('style');
  st.textContent =
    '.rd-dd{position:relative;font:500 14px/1 Inter,system-ui,sans-serif;color:rgb(249,245,235)}' +
    '.rd-light .rd-dd{color:rgb(24,24,24)}' +
    '.rd-dd button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;white-space:nowrap;-webkit-tap-highlight-color:transparent}' +
    '.rd-dd button:focus-visible{outline:2px solid rgb(249,196,70);outline-offset:1px}' +
    '.rd-dd svg{display:block;flex:none}' +
    '.rd-dd-flag{flex:none;width:21px;height:14px;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.15)}' +
    '.rd-dd-flag svg{width:100%;height:100%}' +
    '.rd-dd .rd-dd-btn{padding:10px 8px;border-radius:8px}' +
    '.rd-dd-btn>svg{transition:transform .2s}' +
    '.rd-dd-btn[aria-expanded="true"]>svg{transform:rotate(180deg)}' +
    '.rd-dd-list{position:absolute;top:calc(100% + 6px);right:0;z-index:20;min-width:150px;margin:0;padding:6px;list-style:none;' +
      'background:rgb(249,245,235);color:rgb(24,24,24);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.22)}' +
    '.rd-dd-list[hidden]{display:none}' +
    '.rd-dd-list li{margin:0;padding:0}' +
    '.rd-dd .rd-dd-list button{width:100%;padding:12px 10px;border-radius:6px}' +
    '.rd-dd .rd-dd-list button:hover,.rd-dd .rd-dd-list button[aria-current]{background:rgba(31,43,34,.09)}' +
    'nav.rd-nav{overflow:visible!important}' +
    '.rd-lang{display:none}' +
    'html.rd-compact .rd-lang{display:block;order:2}' +
    'html.rd-compact .framer-locale-picker,html.rd-compact nav.rd-nav [data-framer-name="Links"]>.rd-dd-slot{display:none!important}' +
    'html.rd-compact nav.rd-nav>[data-framer-name="Container"]{column-gap:4px!important;padding:0 10px!important}';
  document.head.appendChild(st);

  function dropdown() {
    var w = document.createElement('div');
    w.className = 'rd-dd';
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'rd-dd-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', (isCa ? 'Idioma: ' : 'Language: ') + NAME[cur]);
    btn.innerHTML = '<span class="rd-dd-flag">' + FLAG[cur] + '</span><span>' + NAME[cur] + '</span>' +
      '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5l4 4 4-4"/></svg>';
    var list = document.createElement('ul');
    list.className = 'rd-dd-list'; list.hidden = true;
    ['ca', 'en'].forEach(function (l) {
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.lang = l;
      b.innerHTML = '<span class="rd-dd-flag">' + FLAG[l] + '</span><span>' + NAME[l] + '</span>';
      if (l === cur) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () { open(false); go(l === 'ca'); });
      li.appendChild(b); list.appendChild(li);
    });
    function open(v) { list.hidden = !v; btn.setAttribute('aria-expanded', v ? 'true' : 'false'); }
    btn.addEventListener('click', function () { open(list.hidden); });
    document.addEventListener('click', function (e) { if (!w.contains(e.target)) open(false); });
    w.addEventListener('focusout', function (e) { if (e.relatedTarget && !w.contains(e.relatedTarget)) open(false); });
    w.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !list.hidden) { open(false); btn.focus(); } });
    w.appendChild(btn); w.appendChild(list);
    return w;
  }

  document.querySelectorAll('.framer-locale-picker').forEach(function (p) {
    p.innerHTML = '';
    p.appendChild(dropdown());
    if (p.parentNode) p.parentNode.classList.add('rd-dd-slot');
  });

  var nav = document.querySelector('nav[data-framer-name^="Desktop"]');
  var box = nav && nav.querySelector('[data-framer-name="Container"]');
  if (!box) return;
  var m = dropdown();
  m.classList.add('rd-lang');
  box.appendChild(m);
})();
