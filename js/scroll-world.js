/* ==========================================================================
   Scroll-World Full-Screen Bus Tour Viewer — Shree Om Sai Tours & Travels
   Triggered ONLY by clicking the floating "View Travel Partner / Bus" button.
   Scrubs assets/bus_tour.mp4 via scroll position using seek-coalescing,
   Blob preloading (with direct-src fallback for file://), and iOS priming.
   ========================================================================== */

(function () {
  'use strict';

  var CHAPTERS = [
    {
      at: 0.00,
      eyebrow: '01 / 04 · Exterior Livery',
      title: 'Signature Shree Om Sai Coach',
      desc: 'Aerodynamic front fascia, panoramic windshield, and bold fleet livery built for highway comfort.',
      tags: ['AC Luxury Coach', 'Panoramic Glass']
    },
    {
      at: 0.28,
      eyebrow: '02 / 04 · Storage & Safety',
      title: 'Spacious Luggage Bays & CCTV',
      desc: 'Full-length luggage compartments, rear access, and 24/7 onboard CCTV security monitoring.',
      tags: ['Luggage Racks', 'CCTV Security', 'Curtained Windows']
    },
    {
      at: 0.55,
      eyebrow: '03 / 04 · Cabin Interior',
      title: 'Push-Back Captain Seats',
      desc: 'Ergonomic reclining captain seats with generous legroom and ambient LED cabin lighting.',
      tags: ['Push-Back Captain Seats', 'Ambient LED', 'Reading Lights']
    },
    {
      at: 0.80,
      eyebrow: '04 / 04 · Onboard Amenities',
      title: 'Connected & Entertained',
      desc: 'Overhead & seat-back TVs, onboard Wi-Fi, and per-seat USB charging ports for every passenger.',
      tags: ['Overhead TVs', 'Onboard Wi-Fi', 'Per-Seat USB Charging']
    }
  ];

  var triggerBtn = document.getElementById('bus-tour-fab');
  var modal = document.getElementById('sw-modal');
  var closeBtn = document.getElementById('sw-modal-close');
  var scroller = document.getElementById('sw-modal-scroller');
  var video = document.getElementById('sw-modal-video');
  var progressBar = document.getElementById('sw-modal-progress');
  var eyebrowEl = document.getElementById('sw-modal-eyebrow');
  var titleEl = document.getElementById('sw-modal-title');
  var descEl = document.getElementById('sw-modal-desc');
  var tagsEl = document.getElementById('sw-modal-tags');
  var hintEl = document.getElementById('sw-modal-hint');
  var loadingEl = document.getElementById('sw-modal-loading');
  var waBtn = document.getElementById('sw-modal-wa');

  if (!triggerBtn || !modal || !scroller || !video) return;

  var VIDEO_URL = 'assets/bus_tour.mp4';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var videoLoaded = false;
  var videoLoading = false;
  var videoReady = false;
  var targetTime = 0;
  var activeChapterIdx = -1;

  // Wire WhatsApp CTA inside the modal
  if (waBtn && window.SITE_CONFIG && typeof window.SITE_CONFIG.buildWhatsAppUrl === 'function') {
    waBtn.href = window.SITE_CONFIG.buildWhatsAppUrl('Luxury Bus Booking');
  }

  function primeVideo(v) {
    try {
      v.muted = true;
      var p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(function () { v.pause(); }).catch(function () {});
      }
    } catch (e) {}
  }

  function loadVideo() {
    if (videoLoaded || videoLoading) return;
    videoLoading = true;
    if (loadingEl) loadingEl.hidden = false;

    var onReady = function () {
      videoReady = true;
      videoLoaded = true;
      videoLoading = false;
      if (loadingEl) loadingEl.hidden = true;
      if (reduceMotion) {
        video.controls = true;
      } else {
        primeVideo(video);
        syncScrollToVideo();
      }
    };

    video.addEventListener('loadedmetadata', onReady, { once: true });

    // Try Blob fetch first (per scroll-world engine for instant seekability),
    // and fall back to direct src if opened via file:// or fetch fails.
    fetch(VIDEO_URL)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      })
      .then(function (blob) {
        video.src = URL.createObjectURL(blob);
      })
      .catch(function () {
        video.src = VIDEO_URL;
      });
  }

  function updateChapter(progress) {
    var idx = 0;
    for (var i = 0; i < CHAPTERS.length; i++) {
      if (progress >= CHAPTERS[i].at) idx = i;
    }
    if (idx === activeChapterIdx) return;
    activeChapterIdx = idx;

    var ch = CHAPTERS[idx];
    if (eyebrowEl) eyebrowEl.textContent = ch.eyebrow;
    if (titleEl) titleEl.textContent = ch.title;
    if (descEl) descEl.textContent = ch.desc;

    if (tagsEl) {
      while (tagsEl.firstChild) tagsEl.removeChild(tagsEl.firstChild);
      ch.tags.forEach(function (t) {
        var li = document.createElement('li');
        li.textContent = t;
        tagsEl.appendChild(li);
      });
    }
  }

  // Seek-coalescing: never issue a new currentTime while decoder is seeking
  video.addEventListener('seeked', function () {
    if (Math.abs(video.currentTime - targetTime) > 0.04) {
      video.currentTime = targetTime;
    }
  });

  function syncScrollToVideo() {
    var maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 0) return;

    var progress = Math.max(0, Math.min(1, scroller.scrollTop / maxScroll));
    if (progressBar) {
      progressBar.style.width = (progress * 100).toFixed(1) + '%';
    }
    if (hintEl) {
      hintEl.style.opacity = progress > 0.06 ? '0' : '1';
    }

    updateChapter(progress);

    if (!reduceMotion && videoReady && video.duration && !isNaN(video.duration)) {
      targetTime = progress * video.duration;
      if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.03) {
        try {
          video.currentTime = targetTime;
        } catch (e) {}
      }
    }
  }

  var rafPending = false;
  scroller.addEventListener('scroll', function () {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(function () {
      syncScrollToVideo();
      rafPending = false;
    });
  }, { passive: true });

  function openModal() {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    scroller.scrollTop = 0;
    updateChapter(0);
    loadVideo();
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    try { video.pause(); } catch (e) {}
    triggerBtn.focus();
  }

  triggerBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
})();
