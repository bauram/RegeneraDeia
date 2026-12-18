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
  shareUrl: 'https://regeneradeia.com/guerrilla-grazing',        // URL curta per compartir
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
  if (EN) C.shareUrl = 'https://regeneradeia.com/amics-del-ramat?lang=en';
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
