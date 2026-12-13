(function () {
  'use strict';

  var C = window.SITE_CONFIG || {};
  var M = C.mensagens || {};
  var works = C.portfolio || [];
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function restartClass(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  /* ---------- Links de contato ---------- */
  var wa = String(C.whatsapp || '').replace(/\D/g, '');
  var ig = String(C.instagram || '').replace(/^@/, '').trim();
  function waLink(msg) { return 'https://wa.me/' + wa + '?text=' + encodeURIComponent(msg || ''); }

  $$('[data-wa]').forEach(function (a) {
    a.href = waLink(a.getAttribute('data-wa') === 'orcamento' ? M.orcamento : M.horarios);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('[data-ig]').forEach(function (a) {
    a.href = a.getAttribute('data-ig') === 'direct'
      ? 'https://ig.me/m/' + ig
      : 'https://www.instagram.com/' + ig + '/';
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('[data-text="instagram"]').forEach(function (el) { el.textContent = '@' + ig; });
  if (C.rua) $$('[data-text="rua"]').forEach(function (el) { el.textContent = C.rua; });
  if (C.bairroCidade) $$('[data-text="bairro"]').forEach(function (el) { el.textContent = C.bairroCidade; });

  var mapsQuery = [C.rua && C.rua.indexOf('[') === -1 ? C.rua : '', C.bairroCidade || ''].filter(Boolean).join(', ');
  $$('[data-maps]').forEach(function (a) {
    a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapsQuery);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Instagram não aceita mensagem pronta: copiamos o texto para a pessoa colar no Direct
  $$('[data-copy-ig]').forEach(function (a) {
    var label = $('.label', a);
    var original = label ? label.textContent : '';
    a.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(M.orcamento || '').catch(function () {});
      }
      if (label) {
        label.textContent = 'Mensagem copiada, é só colar';
        clearTimeout(a._t);
        a._t = setTimeout(function () { label.textContent = original; }, 4000);
      }
    });
  });

  /* ---------- Animação ao rolar ---------- */
  var io = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;
  function reveal(el) { if (io) io.observe(el); else el.classList.add('is-in'); }
  $$('.rv').forEach(reveal);

  /* ---------- Arte de cada trabalho ---------- */
  var ZOOM_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>';

  function artHTML(w) {
    if (w.imagem) {
      return '<img class="art-img" src="' + esc(w.imagem) + '" alt="' + esc(w.titulo + ' — ' + w.detalhe) + '" loading="lazy">';
    }
    return '<svg class="art-svg" viewBox="0 0 300 360" role="img" aria-label="' + esc(w.titulo) + '"><use href="#' + esc(w.desenho) + '"/></svg>';
  }

  /* ---------- Carrossel ---------- */
  var track = $('[data-track]');
  var carousel = $('[data-carousel]');
  var dotsBox = $('[data-dots]');
  var counter = $('[data-counter]');
  var bar = $('[data-bar]');
  var barFill = bar ? $('span', bar) : null;
  var DELAY = Number(C.autoplay) || 4200;
  var idx = 0, per = 1, elapsed = 0, hovering = false;

  $$('[data-total]').forEach(function (el) { el.textContent = works.length; });

  if (track) {
    track.innerHTML = works.map(function (w, i) {
      return '<figure class="slide rv" style="--d:' + (i % 3) * 0.09 + 's">' +
        '<button class="art-btn' + (w.imagem ? ' is-photo' : '') + '" type="button" data-open="' + i + '" aria-label="Ampliar ' + esc(w.titulo) + '">' +
          '<span class="slide-art" style="--fd:' + (-i * 1.3) + 's">' + artHTML(w) + '</span>' +
          '<span class="zoom"><span>' + ZOOM_ICON + 'Ampliar</span></span>' +
        '</button>' +
        '<figcaption class="cap"><span class="cap-t">' + esc(w.titulo) + '</span><span class="cap-m">' + esc(w.detalhe) + '</span></figcaption>' +
      '</figure>';
    }).join('');
    $$('.slide', track).forEach(reveal);
  }

  function readPer() {
    var v = parseInt(getComputedStyle(track).getPropertyValue('--per'), 10);
    return v > 0 ? v : 1;
  }

  function maxIdx() { return Math.max(0, works.length - per); }

  function renderDots() {
    var total = maxIdx() + 1;
    if (dotsBox.children.length !== total) {
      dotsBox.innerHTML = '';
      for (var i = 0; i < total; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'dot';
        b.setAttribute('aria-label', 'Ir para o trabalho ' + (i + 1));
        b.innerHTML = '<span></span>';
        (function (n) { b.addEventListener('click', function () { goTo(n); }); })(i);
        dotsBox.appendChild(b);
      }
    }
    Array.prototype.forEach.call(dotsBox.children, function (b, i) {
      b.setAttribute('aria-current', i === idx ? 'true' : 'false');
    });
  }

  function update() {
    if (!track) return;
    per = readPer();
    idx = Math.min(idx, maxIdx());
    track.style.transform = 'translateX(calc(' + (-idx) + ' * (100% + var(--gap)) / ' + per + '))';
    if (counter) counter.textContent = pad(idx + 1) + ' / ' + pad(maxIdx() + 1);
    renderDots();
  }

  function restartBar() {
    elapsed = 0;
    if (!barFill || reduceMotion) return;
    bar.style.setProperty('--dur', DELAY + 'ms');
    restartClass(barFill, 'run');
  }

  function goTo(i) {
    var max = maxIdx();
    idx = i > max ? 0 : i < 0 ? max : i;
    update();
    restartBar();
  }

  function isStopped() { return hovering || document.hidden || modalOpen(); }
  function syncBar() { if (bar) bar.classList.toggle('paused', isStopped()); }

  if (track && works.length) {
    update();
    restartBar();

    var prev = $('[data-prev]'), next = $('[data-next]');
    if (prev) prev.addEventListener('click', function () { goTo(idx - 1); });
    if (next) next.addEventListener('click', function () { goTo(idx + 1); });

    carousel.addEventListener('mouseenter', function () { hovering = true; syncBar(); });
    carousel.addEventListener('mouseleave', function () { hovering = false; syncBar(); });
    carousel.addEventListener('focusin', function () { hovering = true; syncBar(); });
    carousel.addEventListener('focusout', function () { hovering = false; syncBar(); });

    var tx = 0;
    carousel.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; hovering = true; syncBar(); }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 40) goTo(idx + (dx < 0 ? 1 : -1));
      hovering = false; syncBar();
    });

    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(update, 120); });
    document.addEventListener('visibilitychange', syncBar);

    if (!reduceMotion) {
      setInterval(function () {
        if (isStopped()) return;
        elapsed += 100;
        if (elapsed >= DELAY) goTo(idx + 1);
      }, 100);
    }
  }

  /* ---------- Janelas (galeria e ampliada) ---------- */
  var gallery = $('[data-gallery]');
  var lightbox = $('[data-lightbox]');
  var lastFocus = null;

  function modalOpen() {
    return (gallery && !gallery.hidden) || (lightbox && !lightbox.hidden);
  }
  function openModal(el, focusSel) {
    if (!modalOpen()) lastFocus = document.activeElement;
    el.hidden = false;
    requestAnimationFrame(function () { el.classList.add('open'); });
    document.body.classList.add('no-scroll');
    var f = $(focusSel, el);
    if (f) f.focus({ preventScroll: true });
    syncBar();
  }
  function closeModal(el) {
    el.classList.remove('open');
    setTimeout(function () {
      el.hidden = true;
      if (!modalOpen()) {
        document.body.classList.remove('no-scroll');
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
      }
      syncBar();
    }, 250);
  }

  /* Galeria completa */
  var chipsBox = $('[data-chips]');
  var grid = $('[data-grid]');
  var countEl = $('[data-gallery-count]');
  var filter = 'Todos';
  var styles = ['Todos'];
  works.forEach(function (w) { if (w.estilo && styles.indexOf(w.estilo) === -1) styles.push(w.estilo); });

  function renderChips() {
    chipsBox.innerHTML = styles.map(function (s) {
      return '<button class="chip" type="button" data-filter="' + esc(s) + '" aria-pressed="' + (s === filter) + '">' + esc(s) + '</button>';
    }).join('');
  }
  function renderGrid() {
    var items = [];
    works.forEach(function (w, i) { if (filter === 'Todos' || w.estilo === filter) items.push({ w: w, i: i }); });
    grid.innerHTML = items.map(function (it, k) {
      var w = it.w;
      return '<button class="g-item" type="button" data-open="' + it.i + '" style="--d:' + (k * 70) + 'ms" aria-label="Ampliar ' + esc(w.titulo) + '">' +
        '<span class="art-btn' + (w.imagem ? ' is-photo' : '') + '"><span class="slide-art" style="animation:none">' + artHTML(w) + '</span></span>' +
        '<span class="cap"><span class="cap-t">' + esc(w.titulo) + '</span><span class="cap-m">' + esc(w.detalhe) + '</span></span>' +
      '</button>';
    }).join('');
    if (countEl) countEl.textContent = items.length === 1 ? '1 trabalho' : items.length + ' trabalhos';
  }

  if (gallery) {
    $$('[data-open-gallery]').forEach(function (b) {
      b.addEventListener('click', function () {
        filter = 'Todos';
        renderChips();
        renderGrid();
        gallery.scrollTop = 0;
        openModal(gallery, '[data-close-gallery]');
      });
    });
    $('[data-close-gallery]', gallery).addEventListener('click', function () { closeModal(gallery); });
    chipsBox.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      filter = b.getAttribute('data-filter');
      renderChips();
      renderGrid();
    });
  }

  /* Visualização ampliada */
  var lbIdx = 0;
  var lbArt = $('[data-lb-art]');

  function renderLb() {
    var w = works[lbIdx];
    if (!w) return;
    lbArt.innerHTML = artHTML(w);
    $('[data-lb-title]').textContent = w.titulo;
    $('[data-lb-meta]').textContent = w.detalhe;
    $('[data-lb-counter]').textContent = pad(lbIdx + 1) + ' / ' + pad(works.length);
    $('[data-lb-wa]').href = waLink(String(M.trabalho || M.orcamento || '').replace('{titulo}', w.titulo));
    restartClass(lbArt, 'swap');
  }
  function openLb(i) {
    lbIdx = i;
    renderLb();
    openModal(lightbox, '[data-close-lb]');
  }
  function stepLb(d) {
    lbIdx = (lbIdx + d + works.length) % works.length;
    renderLb();
  }

  if (lightbox) {
    document.addEventListener('click', function (e) {
      var o = e.target.closest('[data-open]');
      if (o) openLb(parseInt(o.getAttribute('data-open'), 10));
    });
    $('[data-close-lb]', lightbox).addEventListener('click', function () { closeModal(lightbox); });
    $('[data-lb-prev]', lightbox).addEventListener('click', function () { stepLb(-1); });
    $('[data-lb-next]', lightbox).addEventListener('click', function () { stepLb(1); });

    var lx = 0;
    lightbox.addEventListener('touchstart', function (e) { lx = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - lx;
      if (Math.abs(dx) > 40) stepLb(dx < 0 ? 1 : -1);
    });
  }

  // Teclado: Esc fecha, setas navegam na visualização ampliada
  document.addEventListener('keydown', function (e) {
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') closeModal(lightbox);
      else if (e.key === 'ArrowLeft') stepLb(-1);
      else if (e.key === 'ArrowRight') stepLb(1);
    } else if (gallery && !gallery.hidden && e.key === 'Escape') {
      closeModal(gallery);
    }
  });

  /* ---------- Perguntas frequentes: uma aberta por vez (navegadores sem suporte a <details name>) ---------- */
  var faqs = $$('details[name="faq"]');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
