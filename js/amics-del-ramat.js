/* Amics del Ramat — campanya de Nadal (ESBORRANY). Sense dependències. */

/* ============================================================
   CONFIGURACIÓ DE LA CAMPANYA — canviar només aquí.
   Nom alternatiu: ['Friends', 'of the Flock'] / ['Friends', 'of the Herd']…
   Nota: <title> i les etiquetes Open Graph / Twitter de l'HTML són estàtiques
   (WhatsApp i les xarxes no executen JS): si canvia el nom, actualitzar-les també.
   ============================================================ */
var CAMPAIGN = {
  name: ['Guerrilla', 'Grazing'],          // títol: primera part + part en cursiva
  stripeUrl: 'https://buy.stripe.com/9B69ATeqe6zWfuK2wscZa07', // enllaç de donació puntual (el mateix que /donate)
  shareUrl: 'https://regeneradeia.com/ca/amics-del-ramat',        // URL curta per compartir
  goal: {
    enabled: false,                      // TODO: activar quan l'equip fixi l'objectiu
    goalEur: null,                       // TODO: objectiu de recaptació en € (pendent de l'equip)
    raisedEur: 0                         // TODO: actualitzar a mà amb el total recaptat
  },
  adopt: false,                          // apadrinament: es llança després de Reis; true = es mostra (prova: ?adopta=si)
  stickyHideOnHero: true                 // la barra fixa no apareix mentre el botó del hero és visible
};

(function (C) {
  var fullName = C.name.join(' ');
  var EN = document.documentElement.lang === 'en';
  if (EN) C.shareUrl = 'https://regeneradeia.com/guerrilla-grazing';
  var shareText = EN
    ? 'This festive season, give Deià living firebreaks. We’re raising €100,000 so a flock can help protect Deià from fire. Make a one-off donation or become a founding partner:'
    : 'Aquestes festes, regala tallafocs vius a Deià. Volem recaptar 100.000 € perquè un ramat ajudi a protegir Deià del foc. Fes una donació puntual o fes-te soci fundador:';
  var $ = function (sel) { return document.querySelectorAll(sel); };
  var each = function (sel, fn) { Array.prototype.forEach.call($(sel), fn); };

  /* ---------- Nom de la campanya i enllaços ---------- */
  each('[data-adr-name-a]', function (el) { el.textContent = C.name[0]; });
  each('[data-adr-name-b]', function (el) { el.textContent = C.name[1] || ''; });
  each('[data-adr-name]', function (el) { el.textContent = fullName; });
  each('[data-adr-url]', function (el) { el.textContent = C.shareUrl; });
  each('[data-adr-donate]', function (el) { el.href = C.stripeUrl; }); // mateixa pestanya
  document.title = fullName + ' · Regenera Deià';

  /* ---------- Adopció: es pot amagar sencera ---------- */
  var showAdopt = C.adopt || /[?&]adopta=si\b/.test(location.search);
  each('[data-adr-adopt]', function (el) { el.hidden = !showAdopt; });

  /* ---------- Objectiu de recaptació (amagat per defecte) ---------- */
  var g = C.goal;
  var demo = /[?&]objectiu=demo\b/.test(location.search);
  if (demo) g = { enabled: true, goalEur: 5000, raisedEur: 1850, demo: true };
  var goalBox = document.getElementById('adr-goal');
  if (goalBox && g.enabled && g.goalEur > 0) {
    var eur = function (n) { return EN ? '€' + Math.round(n).toLocaleString('en-GB') : Math.round(n).toLocaleString('ca-ES') + ' €'; };
    var pct = Math.max(0, Math.min(100, Math.round((g.raisedEur / g.goalEur) * 100)));
    document.getElementById('adr-goal-raised').textContent = eur(g.raisedEur);
    document.getElementById('adr-goal-of').textContent = (EN ? 'of ' : 'de ') + eur(g.goalEur) + ' · ' + pct + '%' + (g.demo ? ' (demo)' : '');
    document.getElementById('adr-goal-track').setAttribute('aria-valuenow', pct);
    goalBox.hidden = false;
    requestAnimationFrame(function () { document.getElementById('adr-goal-fill').style.width = pct + '%'; });
  }

  /* ---------- Barra fixa de donació (mòbil) ---------- */
  var sticky = document.getElementById('adr-sticky');
  if (sticky && 'IntersectionObserver' in window) {
    var watched = [document.getElementById('adr-donate-btn')];
    if (C.stickyHideOnHero) watched.push(document.getElementById('adr-hero-cta'));
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
      var show = visible.size === 0;
      sticky.classList.toggle('is-on', show);
      sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
      sticky.querySelector('a').tabIndex = show ? 0 : -1;
    });
    watched.forEach(function (el) { if (el) io.observe(el); });
  } else if (sticky) {
    sticky.classList.add('is-on');
    sticky.setAttribute('aria-hidden', 'false');
    sticky.querySelector('a').tabIndex = 0;
  }

  /* ---------- Compartir ---------- */
  var wa = document.getElementById('adr-wa');
  if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + C.shareUrl);

  function copyText(text, labelEl, done) {
    var orig = labelEl.textContent;
    var ok = function () { labelEl.textContent = done; setTimeout(function () { labelEl.textContent = orig; }, 2200); };
    var fallback = function () {
      var t = document.createElement('textarea');
      t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { window.prompt(EN ? 'Copy:' : 'Copia:', text); }
      document.body.removeChild(t);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  }
  each('[data-adr-copy]', function (btn) {
    var label = btn.querySelector('[data-adr-copy-label]');
    btn.addEventListener('click', function () {
      if (btn.getAttribute('data-adr-copy') === 'kit') {
        copyText(document.getElementById('adr-kit-msg').innerText.trim(), label, EN ? 'Message copied!' : 'Missatge copiat!');
      } else {
        copyText(C.shareUrl, label, EN ? 'Link copied!' : 'Enllaç copiat!');
      }
    });
  });

  // Web Share API: acció principal on n'hi ha suport. Sense suport, el botó del hero baixa a #comparteix.
  var canShare = typeof navigator.share === 'function';
  each('[data-adr-share]', function (el) {
    if (el.hasAttribute('data-adr-native-only')) { el.hidden = !canShare; if (!canShare) return; }
    el.addEventListener('click', function (e) {
      if (!canShare) return;
      e.preventDefault();
      navigator.share({ title: fullName + ' · Regenera Deià', text: shareText, url: C.shareUrl }).catch(function () {});
    });
  });
})(CAMPAIGN);

/* Vídeo: reproductor dins la pàgina, amb play al centre */
(function () {
  var box = document.querySelector('.adr-player');
  if (!box) return;
  var btn = box.querySelector('.adr-vthumb'), v = box.querySelector('video');
  btn.addEventListener('click', function () { btn.hidden = true; v.play().catch(function () {}); v.focus(); });
})();

/* Vídeo en lightbox: s'obre sol si s'arriba amb #video (enllaç del correu, /video) */
(function () {
  var src = document.querySelector('.adr-player video');
  if (!src) return;
  var en = document.documentElement.lang === 'en', lb = null;
  function close() {
    if (!lb) return;
    lb.querySelector('video').pause(); lb.remove(); lb = null;
    document.documentElement.style.overflow = '';
    if (location.hash === '#video') history.replaceState(null, '', location.pathname + location.search);
  }
  function open() {
    if (lb) return;
    lb = document.createElement('div');
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Guerrilla Grazing');
    lb.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(11,18,32,.94);display:flex;align-items:center;justify-content:center;padding:56px 16px 24px';
    lb.innerHTML = '<button type="button" data-x style="position:fixed;top:12px;right:14px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:26px;line-height:44px;cursor:pointer" aria-label="' + (en ? 'Close' : 'Tanca') + '">×</button>' +
      '<div style="position:relative;width:100%;max-width:min(1100px,calc((100vh - 100px)*16/9));border-radius:12px;overflow:hidden;background:#000;box-shadow:0 20px 60px rgba(0,0,0,.5)">' +
      '<video controls playsinline autoplay preload="auto" style="display:block;width:100%;height:auto;aspect-ratio:16/9;background:#000"></video>' +
      '<button type="button" data-s hidden style="position:absolute;left:50%;top:16px;transform:translateX(-50%);border:0;border-radius:999px;background:#1D9E75;color:#fff;font:700 15px/1 Inter,Arial,sans-serif;padding:12px 20px;cursor:pointer">🔊 ' + (en ? 'Turn sound on' : 'Activa el so') + '</button></div>';
    document.body.appendChild(lb);
    document.documentElement.style.overflow = 'hidden';
    var v = lb.querySelector('video'), s = lb.querySelector('[data-s]');
    v.poster = src.poster; v.src = src.currentSrc || src.src; src.pause();
    v.muted = false; v.volume = 1;
    var p = v.play();
    if (p && p.catch) p.catch(function () { v.muted = true; s.hidden = false; v.play().catch(function () { s.hidden = true; }); });
    /* Si el navegador bloqueja el so, el primer clic damunt el vídeo l'activa i torna a començar */
    v.parentNode.addEventListener('click', function (e) {
      if (s.hidden || !v.muted) return;
      e.preventDefault(); e.stopPropagation();
      v.muted = false; v.volume = 1; v.currentTime = 0; v.play(); s.hidden = true;
    }, true);
    v.addEventListener('volumechange', function () { if (!v.muted) s.hidden = true; });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.hasAttribute('data-x')) close(); });
    lb.querySelector('[data-x]').focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('hashchange', function () { if (location.hash === '#video') open(); });
  if (location.hash === '#video') open();
})();

/* A les vistes d'esborrany (no a regeneradeia.com) no es cobra res */
(function () {
  if (!/--regenerde\.netlify\.app$/.test(location.hostname)) return;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="buy.stripe.com"]');
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    alert(document.documentElement.lang === 'en' ? 'Draft: donations are disabled.' : 'Esborrany: les donacions estan desactivades.');
  }, true);
})();
