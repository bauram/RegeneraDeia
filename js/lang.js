/* Selector de idioma EN / CA: la versión catalana vive en /ca/ con las mismas rutas.
   Catalán por defecto: quien entra en una página EN sin haber elegido inglés pasa a /ca/.
   La elección (EN o CA) se recuerda en localStorage. En móvil se añade un botón CA|EN
   siempre visible junto a la hamburguesa. */
(function () {
  var CA = 'eG4_o7Dbq';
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
  if (!isCa && get() !== 'en') { location.replace(target(true) + location.search.replace(/[?&]lang=ca\b/, '') + location.hash); return; }
  if (isCa && /[?&]lang=ca\b/.test(location.search)) set('ca');

  document.querySelectorAll('.framer-locale-picker select').forEach(function (sel) {
    sel.value = isCa ? CA : 'default';
    var title = sel.parentNode.querySelector('.title');
    if (title) title.textContent = isCa ? 'Català' : 'English';
    sel.addEventListener('change', function () { go(sel.value === CA); });
  });

  // Botón CA | EN visible en la barra superior en móvil
  var nav = document.querySelector('nav[data-framer-name^="Desktop"]');
  var box = nav && nav.querySelector('[data-framer-name="Container"]');
  if (!box) return;
  var st = document.createElement('style');
  st.textContent =
    '.rd-lang{display:none}' +
    'html.rd-compact .rd-lang{display:flex;order:2;align-items:center;gap:2px;font:600 14px/1 Inter,system-ui,sans-serif;margin-right:4px}' +
    '.rd-lang button{all:unset;cursor:pointer;padding:10px 8px;border-radius:6px;opacity:.6;color:rgb(249,245,235);-webkit-tap-highlight-color:transparent}' +
    '.rd-lang button[aria-current="true"]{opacity:1;text-decoration:underline;text-underline-offset:4px}' +
    'html.rd-compact nav.rd-light .rd-lang button{color:rgb(24,24,24)}' +
    'html.rd-compact nav.rd-nav>[data-framer-name="Container"]{column-gap:4px!important;padding:0 10px!important}' +
    'html.rd-compact .rd-lang button{padding:10px 6px}';
  document.head.appendChild(st);
  var w = document.createElement('div');
  w.className = 'rd-lang';
  w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Idioma / Language');
  [['CA', true], ['EN', false]].forEach(function (l) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = l[0];
    b.lang = l[1] ? 'ca' : 'en';
    b.setAttribute('aria-label', l[1] ? 'Català' : 'English');
    if (l[1] === isCa) b.setAttribute('aria-current', 'true');
    b.addEventListener('click', function () { go(l[1]); });
    w.appendChild(b);
  });
  box.appendChild(w);
})();
