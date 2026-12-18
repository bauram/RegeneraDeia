/* Piezas interactivas que dependían del runtime de Framer y el clon estático había perdido. */

/* Barra de progreso de la captación (Fundraising): el relleno se quedaba a 0 px. */
(function () {
  document.querySelectorAll('span').forEach(function (s) {
    var m = /^(\d{1,3})\s*%$/.exec(s.textContent.trim());
    if (!m) return;
    var box = s.parentElement && s.parentElement.parentElement;
    var track = box && box.lastElementChild;
    var fill = track && track.firstElementChild;
    if (!fill || track === s.parentElement || track.children.length !== 1) return;
    fill.style.setProperty('width', Math.min(100, +m[1]) + '%', 'important');
  });
})();

/* Boletín: el formulario de Framer ya no envía a ningún sitio (recargaba la página con el email
   en la URL). Ahora da de alta en el grupo «Regenera Deià · Newsletter» de MailerLite (formulario incrustado, sin servidor).
   Si la conexión falla (p. ej. un bloqueador), abre un correo a info@ con el alta. */
(function () {
  var ML = 'https://assets.mailerlite.com/jsonp/2774299/forms/204380393238955899/subscribe';
  var ca = document.documentElement.lang === 'ca';
  var T = ca ? {
    invalid: 'Escriu una adreça electrònica vàlida.',
    sending: 'Enviant…',
    confirm: 'Gràcies! Revisa el correu per confirmar l\'alta.',
    done: 'Gràcies! Ja reps el butlletí.',
    already: 'Aquest correu ja està subscrit al butlletí.',
    error: 'No s\'ha pogut fer l\'alta. Torna-ho a provar o escriu a info@regeneradeia.com.',
    mailSubject: 'Alta al butlletí de Regenera Deià',
    mailBody: 'Vull rebre el butlletí de Regenera Deià a: '
  } : {
    invalid: 'Please enter a valid email address.',
    sending: 'Sending…',
    confirm: 'Thank you! Check your inbox to confirm your subscription.',
    done: 'Thank you! You are now subscribed.',
    already: 'This email is already subscribed to the newsletter.',
    error: 'We could not subscribe you. Please try again or write to info@regeneradeia.com.',
    mailSubject: 'Newsletter sign-up — Regenera Deià',
    mailBody: 'Please add me to the Regenera Deià newsletter: '
  };
  document.querySelectorAll('form').forEach(function (form) {
    var email = form.querySelector('input[name="Email"],input[type="email"]');
    if (!email) return;
    // el texto de debajo del campo («Your information is never disclosed…») hace de mensaje de estado
    var wrap = form.closest('[data-framer-name="Form Container"]') || form.parentElement;
    var note = [].slice.call(wrap.querySelectorAll('p')).filter(function (p) { return !form.contains(p) && /third parties|tercers/i.test(p.textContent); })[0];
    var noteText = note && note.textContent;
    function say(msg) { if (note) note.textContent = msg || noteText; }
    var busy = false;
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var v = email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        email.focus();
        email.setCustomValidity(T.invalid);
        email.reportValidity();
        return;
      }
      email.setCustomValidity('');
      busy = true;
      say(T.sending);
      var fd = new FormData();
      fd.append('fields[email]', v);
      fd.append('ml-submit', '1');
      fd.append('anticsrf', 'true');
      var t = setTimeout(function () { ctl.abort(); }, 12000), ctl = new AbortController();
      fetch(ML, { method: 'POST', body: fd, signal: ctl.signal })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          clearTimeout(t); busy = false;
          if (r && r.success) { email.value = ''; say(T.confirm); }
          else { say(T.error); }
        })
        .catch(function () {
          clearTimeout(t); busy = false; say(noteText);
          location.href = 'mailto:info@regeneradeia.com?subject=' + encodeURIComponent(T.mailSubject) + '&body=' + encodeURIComponent(T.mailBody + v);
        });
    });
    email.addEventListener('input', function () { email.setCustomValidity(''); });
  });
})();

/* Indicador "cargando más" del blog: era la paginación de Framer y se quedaba girando para siempre. */
(function () {
  document.querySelectorAll('[data-framer-name="Loading"]').forEach(function (l) {
    (l.parentElement || l).style.setProperty('display', 'none', 'important');
  });
})();

/* Selector Mensual / Anual de las cuotas: solo existe la versión mensual, así que se oculta
   en lugar de dejar un botón que no hace nada. */
(function () {
  document.querySelectorAll('[data-framer-name="Pricing Switch"]').forEach(function (sw) {
    sw.style.setProperty('display', 'none', 'important');
  });
})();

/* Acordeón de preguntas frecuentes (FAQ y Donate): sin el runtime de Framer las preguntas
   no se abrían. Cada pregunta es una variante "Closed" u "Open" con su respuesta dentro. */
(function () {
  var items = document.querySelectorAll('[data-framer-name="Closed"],[data-framer-name="Open"]');
  if (!items.length) return;

  function imp(el, prop, val) { if (el) el.style.setProperty(prop, val, 'important'); }

  items.forEach(function (item) {
    var top = item.querySelector('[data-framer-name="Top"]');
    var ans = item.querySelector('[data-framer-name="Answer"]');
    if (!top || !ans) return;
    var inner = ans.firstElementChild;
    // icono +/−: dos barras; la vertical es la más alta
    var bars = top.lastElementChild ? [].slice.call(top.lastElementChild.children) : [];
    var vbar = bars.filter(function (b) { return b.offsetHeight > b.offsetWidth; })[0];
    if (!vbar && bars[0]) {                       // la variante "Open" solo dibuja la barra horizontal
      vbar = bars[0].cloneNode(true);
      vbar.style.transform = 'rotate(90deg)';
      bars[0].parentNode.appendChild(vbar);
    }

    function set(open) {
      item.classList.toggle('rd-faq-open', open);
      imp(item, 'height', 'auto');
      imp(ans, 'opacity', open ? '1' : '0');
      imp(ans, 'height', open ? 'auto' : '0px');
      imp(ans, 'overflow', 'hidden');
      if (inner) imp(inner, 'height', open ? 'auto' : '0px');
      imp(ans, 'padding-top', '0px');
      imp(ans, 'padding-bottom', open ? '24px' : '0px');
      if (vbar) { imp(vbar, 'opacity', open ? '0' : '1'); imp(vbar, 'transition', 'opacity .2s'); }
      top.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    top.setAttribute('role', 'button');
    top.setAttribute('tabindex', '0');
    top.style.cursor = 'pointer';
    var open = item.getAttribute('data-framer-name') === 'Open';
    set(open);
    // la transición solo tras la carga, para no animar el estado inicial
    setTimeout(function () { imp(ans, 'transition', 'opacity .25s'); }, 0);
    function toggle() { open = !open; set(open); }
    top.addEventListener('click', toggle);
    top.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
})();


/* Campanya Guerrilla Grazing: finestra emergent a la portada (18/12/2026). Una vegada per sessió. */
(function () {
  if (!/^\/(ca\/?)?(index(\.html)?)?$/.test(location.pathname)) return;
  try { if (sessionStorage.getItem('rd-gg-pop')) return; } catch (e) {}
  var ca = document.documentElement.lang === 'ca';
  var T = ca
    ? { eb: 'Campanya de Nadal', t: 'Aquestes festes, regala <em>tallafocs vius</em> a Deià', p: 'Volem recaptar 100.000 € perquè un ramat ajudi a protegir Deià del foc.', b: 'Fes un regal al ramat', x: 'Tanca', alt: 'Ovelles del ramat entre oliveres, a Deià', href: '/ca/guerrilla-grazing', img: '/images/amics-del-ramat/ovelles-800.jpg' }
    : { eb: 'Christmas campaign', t: 'This festive season, give Deià <em>living firebreaks</em>', p: 'We’re raising €100,000 so a flock can help protect Deià from fire.', b: 'Give a gift to the flock', x: 'Close', alt: 'Sheep from the flock among olive trees in Deià', href: '/guerrilla-grazing', img: '/images/amics-del-ramat/ovelles-800.jpg' };
  var css = document.createElement('style');
  css.textContent =
    '.rd-pop{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:16px;background:rgba(10,20,14,.6);opacity:0;transition:opacity .25s}' +
    '.rd-pop.is-on{opacity:1}' +
    '.rd-pop-box{position:relative;width:min(440px,100%);max-height:calc(100vh - 32px);overflow:auto;background:rgb(249,245,235);color:rgb(22,35,27);border-radius:12px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5);font-family:Inter,system-ui,sans-serif}' +
    '.rd-pop-box img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px 12px 0 0}' +
    '.rd-pop-txt{padding:22px 24px 26px;text-align:center}' +
    '.rd-pop-eb{font:600 12px/1.2 Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgb(21,122,61);margin:0 0 10px}' +
    '.rd-pop-t{font:400 34px/1.02 "Instrument Serif",Georgia,serif;margin:0 0 12px}.rd-pop-t em{font-style:italic;color:rgb(62,138,68)}' +
    '.rd-pop-p{font-size:16px;line-height:1.45;margin:0 0 20px;color:rgba(22,35,27,.78)}' +
    '.rd-pop-b{display:block;background:rgb(246,196,69);color:rgb(22,35,27);font:600 17px/1.2 Inter,system-ui,sans-serif;padding:15px 20px;border-radius:8px;text-decoration:none}' +
    '.rd-pop-x{position:absolute;top:10px;right:10px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(22,35,27,.72);color:#fff;font-size:22px;line-height:1;cursor:pointer}';
  var pop = document.createElement('div');
  pop.className = 'rd-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-label', 'Guerrilla Grazing');
  pop.innerHTML = '<div class="rd-pop-box"><button type="button" class="rd-pop-x" aria-label="' + T.x + '">&times;</button><img src="' + T.img + '" alt="' + T.alt + '">' +
    '<div class="rd-pop-txt"><p class="rd-pop-eb">' + T.eb + '</p><p class="rd-pop-t">' + T.t + '</p><p class="rd-pop-p">' + T.p + '</p><a class="rd-pop-b" href="' + T.href + '">' + T.b + '</a></div></div>';
  function close() { try { sessionStorage.setItem('rd-gg-pop', '1'); } catch (e) {} pop.classList.remove('is-on'); setTimeout(function () { pop.remove(); }, 250); document.removeEventListener('keydown', esc); }
  function esc(e) { if (e.key === 'Escape') close(); }
  pop.addEventListener('click', function (e) { if (e.target === pop || e.target.closest('.rd-pop-x')) close(); });
  pop.querySelector('.rd-pop-b').addEventListener('click', function () { try { sessionStorage.setItem('rd-gg-pop', '1'); } catch (e) {} });
  setTimeout(function () {
    document.head.appendChild(css); document.body.appendChild(pop); document.addEventListener('keydown', esc);
    requestAnimationFrame(function () { pop.classList.add('is-on'); });
  }, 1500);
})();
