/* ============================================================
   4youdev — js/main.js
   ============================================================ */
(function () {
  'use strict';

  // Nomor WhatsApp tujuan (format internasional tanpa tanda +)
  var WA_NUMBER = '6285729784304';

  /* Tahun otomatis di footer */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Menu aktif sesuai halaman */
  var page = document.body.getAttribute('data-page');
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.getAttribute('data-page') === page) a.classList.add('active');
  });

  /* Menu mobile */
  var burger = document.getElementById('navBurger');
  var links = document.getElementById('navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.classList.toggle('active', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Bayangan navbar saat digulir */
  var nav = document.querySelector('.nav');
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Semua tautan [data-wa] otomatis diarahkan ke WhatsApp dengan pesan */
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    var text = el.getAttribute('data-wa');
    el.href = text
      ? 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text)
      : 'https://wa.me/' + WA_NUMBER;
    el.target = '_blank';
    el.rel = 'noopener';
  });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Animasi muncul saat digulir */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Angka statistik berjalan */
  var counters = document.querySelectorAll('[data-count]');
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animateCount(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* Filter portofolio di halaman aplikasi */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      projectCards.forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('hide', !show);
      });
    });
  });

  /* Formulir kontak -> kirim via WhatsApp */
  var form = document.getElementById('waForm');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nama = document.getElementById('fNama');
      var jenis = document.getElementById('fJenis');
      var pesan = document.getElementById('fPesan');
      var text =
        'Halo 4youdev! Saya ' + (nama && nama.value ? nama.value.trim() : '-') + '.\n' +
        'Kebutuhan: ' + (jenis && jenis.value ? jenis.value : 'Lainnya') + '\n' +
        (pesan && pesan.value.trim() ? 'Pesan: ' + pesan.value.trim() : '');
      window.open(
        'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text),
        '_blank',
        'noopener'
      );
    });
  }
})();
