/* ==========================================================================
   Scroll-World Bus Viewer Sub-Node — Shree Om Sai Tours & Travels
   Pinned-scroll slideshow with crossfade + Ken-Burns across 10 bus frames,
   interior feature callouts, and reduced-motion / touch / keyboard fallback.
   ========================================================================== */

(function () {
  'use strict';

  var FRAMES = [
    {
      label: '01 · Front-3/4 Hero',
      title: 'Signature Fleet Exterior',
      desc: 'Bold Shree Om Sai livery with aerodynamic front fascia and panoramic windshield.',
      pos: '15% 20%',
      features: []
    },
    {
      label: '02 · Front Straight',
      title: 'Commanding Road Presence',
      desc: 'High-visibility LED headlamps and wide-angle mirrors for safe highway cruising.',
      pos: '50% 20%',
      features: []
    },
    {
      label: '03 · Side-3/4 (1)',
      title: 'Long-Wheelbase Comfort',
      desc: 'Built for smooth Maharashtra & Pan-India highway journeys.',
      pos: '85% 20%',
      features: []
    },
    {
      label: '04 · Side-3/4 (2)',
      title: 'Tinted Panoramic Windows',
      desc: 'Heat-reflective glass with full privacy curtains for day & night travel.',
      pos: '15% 50%',
      features: ['Curtained Windows', 'Premium Livery']
    },
    {
      label: '05 · Side Profile',
      title: 'Full-Length Luggage Bays',
      desc: 'Spacious under-floor and overhead storage for group tours and weddings.',
      pos: '50% 50%',
      features: ['Luggage Racks', 'Ladder / Roof Access']
    },
    {
      label: '06 · Rear-3/4 Day',
      title: 'Reinforced Rear Styling',
      desc: 'Clean rear profile with high-mount brake lights and easy-access rear ladder.',
      pos: '85% 50%',
      features: ['Ladder / Roof Access']
    },
    {
      label: '07 · Rear Night',
      title: 'Night-Ready Illumination',
      desc: 'Bright LED tail-lamp cluster for safe overnight intercity travel.',
      pos: '20% 80%',
      features: ['CCTV Security Cameras']
    },
    {
      label: '08 · Interior Aisle (1)',
      title: 'Push-Back Captain Seats',
      desc: 'Ergonomic reclining seats with generous legroom and ambient LED cabin lighting.',
      pos: '50% 80%',
      features: ['Push-Back Captain Seats', 'Ambient LED Lighting', 'Individual Reading Lights', 'Curtained Windows']
    },
    {
      label: '09 · Interior Aisle (2)',
      title: 'Connected & Entertained',
      desc: 'Overhead & seat-back TVs, onboard Wi-Fi, and per-seat USB charging ports.',
      pos: '80% 80%',
      features: ['Seat-Back / Overhead TVs', 'Onboard Wi-Fi', 'Per-Seat USB Charging', 'CCTV Security Cameras']
    },
    {
      label: '10 · Full Fleet View',
      title: 'Ready for Your Next Journey',
      desc: 'Weddings, school/college picnics, corporate outings, and Pan-India yatras.',
      pos: '50% 50%',
      features: ['25+ Years Experience', 'Pan-India Coverage']
    }
  ];

  var stageOuter = document.getElementById('sw-stage-outer');
  var viewport = document.getElementById('sw-viewport');
  var captionTitle = document.getElementById('sw-caption-title');
  var captionText = document.getElementById('sw-caption-text');
  var featuresWrap = document.getElementById('sw-features');
  var progressBar = document.getElementById('sw-progress-bar');
  var thumbsWrap = document.getElementById('sw-thumbs');
  var prevBtn = document.getElementById('sw-prev');
  var nextBtn = document.getElementById('sw-next');

  if (!stageOuter || !viewport) return;

  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var currentIndex = 0;

  // Build frames & thumbnails safely without innerHTML
  var frameEls = [];
  var thumbEls = [];

  FRAMES.forEach(function (frame, idx) {
    var div = document.createElement('div');
    div.className = 'sw-frame' + (idx === 0 ? ' is-active' : '');
    div.setAttribute('role', 'tabpanel');
    div.setAttribute('aria-label', frame.label);

    var img = document.createElement('img');
    img.src = 'shree-om-sai-bus-collage.jpg';
    img.alt = 'Shree Om Sai Bus — ' + frame.title;
    img.width = 1280;
    img.height = 720;
    img.style.objectPosition = frame.pos;
    div.appendChild(img);
    viewport.appendChild(div);
    frameEls.push(div);

    if (thumbsWrap) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sw-thumb' + (idx === 0 ? ' is-active' : '');
      btn.textContent = frame.label;
      btn.addEventListener('click', function () {
        setActiveFrame(idx);
      });
      thumbsWrap.appendChild(btn);
      thumbEls.push(btn);
    }
  });

  function setActiveFrame(index) {
    var clamped = Math.max(0, Math.min(FRAMES.length - 1, index));
    if (clamped === currentIndex && frameEls[clamped].classList.contains('is-active')) {
      return;
    }
    currentIndex = clamped;

    frameEls.forEach(function (el, i) {
      el.classList.toggle('is-active', i === currentIndex);
    });
    thumbEls.forEach(function (el, i) {
      el.classList.toggle('is-active', i === currentIndex);
    });

    var data = FRAMES[currentIndex];
    if (captionTitle) captionTitle.textContent = data.title;
    if (captionText) captionText.textContent = data.desc;
    if (progressBar) {
      progressBar.style.width = ((currentIndex + 1) / FRAMES.length) * 100 + '%';
    }

    if (featuresWrap) {
      while (featuresWrap.firstChild) {
        featuresWrap.removeChild(featuresWrap.firstChild);
      }
      data.features.forEach(function (feat) {
        var chip = document.createElement('span');
        chip.className = 'sw-chip';
        chip.textContent = feat;
        featuresWrap.appendChild(chip);
      });
    }
  }

  // Enable pinned scroll on desktop when reduced motion is off
  if (!prefersReducedMotion && window.innerWidth >= 900) {
    stageOuter.classList.add('is-pinned');

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var rect = stageOuter.getBoundingClientRect();
        var scrollable = stageOuter.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          var progress = Math.max(0, Math.min(1, -rect.top / scrollable));
          var targetIdx = Math.min(FRAMES.length - 1, Math.floor(progress * FRAMES.length));
          setActiveFrame(targetIdx);
        }
        ticking = false;
      });
    }, { passive: true });
  }

  // Button & Keyboard navigation
  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      setActiveFrame(currentIndex > 0 ? currentIndex - 1 : FRAMES.length - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      setActiveFrame(currentIndex < FRAMES.length - 1 ? currentIndex + 1 : 0);
    });
  }

  // Touch swipe support on viewport
  var touchStartX = 0;
  viewport.addEventListener('touchstart', function (e) {
    if (e.changedTouches && e.changedTouches[0]) {
      touchStartX = e.changedTouches[0].clientX;
    }
  }, { passive: true });

  viewport.addEventListener('touchend', function (e) {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    var diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        setActiveFrame(currentIndex < FRAMES.length - 1 ? currentIndex + 1 : 0);
      } else {
        setActiveFrame(currentIndex > 0 ? currentIndex - 1 : FRAMES.length - 1);
      }
    }
  }, { passive: true });

  // Initialize first frame
  setActiveFrame(0);
})();
