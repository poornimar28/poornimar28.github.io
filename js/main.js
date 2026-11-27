(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* -------------------------------------------------------------------
     Project data: edit here to add or update a project.
     ------------------------------------------------------------------- */
  var PROJECTS = [
    {
      id: 'e-panchayat',
      name: 'E-Panchayat',
      badge: 'Featured',
      accent: true,
      kicker: 'LLM + RAG · Full-stack',
      summary: 'A bilingual (English/Marathi) decision-support portal for Gram Panchayat administration across 23 villages, with a Gemini-powered RAG assistant scoped by role and village.',
      flow: [
        ['users', 'Officials'],
        ['layout-dashboard', 'React + TS'],
        ['server', 'FastAPI'],
        ['database', 'PostgreSQL'],
        ['sparkles', 'Gemini RAG', true]
      ],
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM APIs (Gemini)', 'RAG', 'React', 'TypeScript', 'REST APIs', 'pytest'],
      github: 'https://github.com/poornimar28/E-Panchayat',
      meta: { Timeline: 'Aug – Nov 2026', Team: '3 members', Mentor: 'Prof. Jyoti Gavhane' },
      overview: 'A decision-support platform for 23 villages of Haveli Block, Pune. It uses synthetic data for resident records, scheme eligibility and grievances, with an AI assistant on top so officials can query that data in English or Marathi.',
      highlights: [
        'Built a Gemini-based RAG assistant with embedding- and graph-based retrieval, scoped by user role and village.',
        'Implemented privacy-aware LLM integration so sensitive resident data is handled carefully.',
        'Implemented deterministic eligibility logic across 29 government schemes, keeping decisions consistent and explainable.',
        'Built an incremental embedding pipeline so new data is indexed without re-processing everything.',
        'Secured the system with JWT authentication, role-based access control and audit logging, backed by automated backend tests.'
      ]
    },
    {
      id: 'fasalastra',
      name: 'FasalAstra',
      badge: 'Winner',
      accent: true,
      kicker: 'Computer vision · Edge AI',
      summary: 'Real-time weed detection on a Raspberry Pi that sprays only where weeds are found. Winner of the MIT-ADT AI Grand Challenge 2026.',
      flow: [
        ['camera', 'Camera'],
        ['scan-eye', 'YOLOv26n', true],
        ['cpu', 'Raspberry Pi'],
        ['spray-can', 'Targeted spray']
      ],
      stack: ['Python', 'Computer Vision', 'YOLOv26n', 'OpenCV', 'Raspberry Pi', 'Deep Learning', 'Image Processing'],
      github: 'https://github.com/poornimar28/FasalAstra',
      meta: { Timeline: 'Mar – Apr 2026', Team: '5 members', Mentor: 'Dr. Rashmi S Nair' },
      overview: 'A precision agriculture system: instead of spraying a whole field, it detects weeds in real time and targets only those spots, cutting chemical wastage and making better use of resources.',
      highlights: [
        'Custom-trained a YOLOv26n model to detect weeds among crops.',
        'Ran real-time detection with OpenCV on a Raspberry Pi.',
        'Triggered spraying only on detections to reduce chemical use.',
        'Won the MIT-ADT AI Grand Challenge 2026.'
      ]
    },
    {
      id: 'dhwani',
      name: 'Dhwani-Sanjeevani',
      badge: 'Deep learning',
      kicker: 'Healthcare AI · Audio',
      summary: 'An AI heart-sound analysis system that uses a CNN on Mel-spectrograms to flag cardiovascular abnormalities, with hardware for real-time capture.',
      flow: [
        ['stethoscope', 'Heart sound'],
        ['audio-waveform', 'Mel-spectrogram'],
        ['brain', 'CNN', true],
        ['heart-pulse', 'Prediction']
      ],
      stack: ['Python', 'Deep Learning', 'CNN', 'Signal Processing', 'Audio Processing', 'ATmega2560'],
      github: 'https://github.com/poornimar28/DhwaniSanjeevani',
      meta: { Timeline: 'Feb – Apr 2026', Team: '4 members', Mentor: 'Prof. Dr. Anant Kaulage' },
      overview: 'Early detection of cardiovascular abnormalities from heart sounds. Recordings are converted to Mel-spectrograms and classified by a convolutional neural network.',
      highlights: [
        'Processed heart-sound audio into Mel-spectrograms for analysis.',
        'Trained a CNN to detect cardiovascular abnormalities.',
        'Integrated ATmega2560-based hardware for real-time heart sound acquisition and prediction.'
      ]
    },
    {
      id: 'medivault',
      name: 'MediVault',
      badge: 'Web app',
      kicker: 'Health records platform · Full-stack',
      summary: 'A secure web application for managing digital medical records, with role-based access and secure sessions.',
      flow: [
        ['user-round', 'Patient / Doctor'],
        ['shield-check', 'Auth & roles', true],
        ['file-text', 'Records CRUD'],
        ['database', 'MySQL']
      ],
      stack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Python', 'Authentication', 'Data Security'],
      github: 'https://github.com/poornimar28/MediVault',
      meta: { Timeline: 'Aug – Nov 2025', Team: '4 members', Mentor: 'Prof. Dr. Anant Kaulage' },
      overview: 'Medical records are often scattered and hard to access securely. MediVault keeps them in one place, with data security and privacy at the centre of the design.',
      highlights: [
        'Built the web application with PHP and MySQL for digital medical record management.',
        'Implemented role-based authentication so each user only reaches what they are allowed to.',
        'Built create, read, update and delete flows for records.',
        'Added secure session handling to protect logged-in users.'
      ]
    },
    {
      id: 'cardio',
      name: 'CardioRisk',
      badge: 'Research',
      kicker: 'Machine learning · Healthcare',
      summary: 'Machine learning models that predict cardiovascular disease and heart attack risk from healthcare data, reaching 98% accuracy.',
      flow: [
        ['table-2', 'Health data'],
        ['filter', 'Preprocessing'],
        ['trees', 'Random Forest', true],
        ['activity', 'Risk']
      ],
      stack: ['Python', 'Machine Learning', 'Random Forest', 'Data Processing', 'Analytics'],
      meta: { Timeline: 'Apr – Sep 2025', Org: 'IEEE CS Bangalore', Result: '98% accuracy' },
      overview: 'Research internship work on early risk assessment for heart disease using healthcare datasets.',
      highlights: [
        'Built data preprocessing pipelines for healthcare datasets.',
        'Trained prediction models, with Random Forest reaching 98% accuracy.',
        'Collaborated in an agile research team.'
      ]
    },
    {
      id: 'cognitive',
      name: 'Cognitive Wellness App',
      badge: 'Internship',
      kicker: 'Mobile app · React Native',
      summary: 'A mobile app with gamified exercises that train memory, attention and focus, with scores and levels to keep users coming back.',
      flow: [
        ['gamepad-2', 'Exercises'],
        ['gauge', 'Scoring', true],
        ['trending-up', 'Level progress']
      ],
      stack: ['React Native', 'JavaScript', 'Mobile Development', 'UI/UX Design'],
      meta: { Timeline: 'Jun – Jul 2025', Org: 'IEEE EMBS Pune', Role: 'Student intern' },
      overview: 'Built during an internship with IEEE EMBS Pune. The app turns cognitive exercises into short games so users stay engaged with their practice.',
      highlights: [
        'Developed gamified exercises for memory, attention and focus in React Native.',
        'Designed a responsive UI/UX for mobile.',
        'Added score tracking, level progression and performance monitoring.'
      ]
    }
  ];

  /* -------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name) { return '<i data-lucide="' + name + '"></i>'; }
  function renderIcons() { if (window.lucide) window.lucide.createIcons(); }

  function flowHTML(flow) {
    return flow.map(function (step, i) {
      var node = '<div class="flow__node' + (step[2] ? ' is-key' : '') + '">' +
        '<div class="flow__icon">' + icon(step[0]) + '</div><span>' + esc(step[1]) + '</span></div>';
      return (i ? '<div class="flow__arrow">' + icon('arrow-right') + '</div>' : '') + node;
    }).join('');
  }

  /* -------------------------------------------------------------------
     Project cards
     ------------------------------------------------------------------- */
  var grid = document.getElementById('projects');
  grid.innerHTML = PROJECTS.map(function (p, i) {
    var shown = p.stack.slice(0, 3);
    var extra = p.stack.length - shown.length;
    return '' +
      '<article class="card reveal" data-id="' + p.id + '" tabindex="0" aria-label="' + esc(p.name) + ', open details">' +
        '<div class="card__head">' +
          '<h3 class="card__title"><small>' + String(i + 1).padStart(2, '0') + '</small>' + esc(p.name) + '</h3>' +
          '<span class="badge' + (p.accent ? ' badge--accent' : '') + '">' + esc(p.badge) + '</span>' +
        '</div>' +
        '<div class="flow" aria-hidden="true">' + flowHTML(p.flow) + '</div>' +
        '<div class="card__body">' +
          '<span class="card__kicker">' + esc(p.kicker) + '</span>' +
          '<p>' + esc(p.summary) + '</p>' +
        '</div>' +
        '<div class="card__foot">' +
          '<div class="tags">' + shown.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') +
            (extra > 0 ? '<span class="tag">+' + extra + '</span>' : '') + '</div>' +
          '<div class="card__links">' +
            (p.github ? '<a href="' + p.github + '" target="_blank" rel="noopener" data-stop>GitHub' + icon('arrow-up-right') + '</a>' : '') +
            '<button type="button">Details' + icon('arrow-up-right') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }).join('');

  /* -------------------------------------------------------------------
     Details dialog
     ------------------------------------------------------------------- */
  var modal = document.getElementById('modal');
  var modalBody = document.getElementById('modalBody');

  function openProject(id) {
    var p = PROJECTS.find(function (x) { return x.id === id; });
    if (!p) return;
    var meta = Object.keys(p.meta).map(function (k) {
      return '<div><dt>' + esc(k) + '</dt><dd>' + esc(p.meta[k]) + '</dd></div>';
    }).join('');

    modalBody.innerHTML =
      '<div class="modal__top">' +
        '<span class="badge' + (p.accent ? ' badge--accent' : '') + '">' + esc(p.badge) + '</span>' +
        '<button class="icon-btn" type="button" data-close aria-label="Close">' + icon('x') + '</button>' +
      '</div>' +
      '<h3 id="modalTitle">' + esc(p.name) + '</h3>' +
      '<p class="modal__sub">' + esc(p.kicker) + (p.mentor ? ' · Mentor: ' + esc(p.mentor) : '') + '</p>' +
      '<div class="flow" style="margin:24px 0 0" aria-hidden="true">' + flowHTML(p.flow) + '</div>' +
      '<dl class="modal__meta">' + meta + '</dl>' +
      '<h4>Overview</h4><p>' + esc(p.overview) + '</p>' +
      '<h4>What I did</h4><ul>' + p.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' +
      '<h4>Tech stack</h4><div class="tags">' + p.stack.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="modal__actions">' +
        (p.github ? '<a class="btn btn--primary" href="' + p.github + '" target="_blank" rel="noopener">' + icon('github') + 'View source</a>' : '') +
        '<button class="btn" type="button" data-close>Close</button>' +
      '</div>';

    renderIcons();
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (modal.open) modal.close();
  }

  modal.addEventListener('close', function () { document.body.style.overflow = ''; });
  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.closest('[data-close]')) closeModal();
  });

  grid.addEventListener('click', function (e) {
    if (e.target.closest('[data-stop]')) return;
    var card = e.target.closest('.card');
    if (card) openProject(card.dataset.id);
  });
  grid.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('card')) {
      e.preventDefault();
      openProject(e.target.dataset.id);
    }
  });

  /* -------------------------------------------------------------------
     Theme toggle
     ------------------------------------------------------------------- */
  var root = document.documentElement;
  document.getElementById('themeToggle').addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
  });

  /* -------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------- */
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  /* -------------------------------------------------------------------
     Active nav link + reveal on scroll
     ------------------------------------------------------------------- */
  var links = nav.querySelectorAll('a');
  var reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.hash === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* -------------------------------------------------------------------
     Copy email + toast
     ------------------------------------------------------------------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
  }

  document.getElementById('copyEmail').addEventListener('click', function () {
    var email = 'rayavarapupoornima4@gmail.com';
    var done = function () { showToast('Email copied to clipboard'); };
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, function () { showToast(email); });
    else showToast(email);
  });

  /* -------------------------------------------------------------------
     Polish: cursor spotlight, reading progress, stat count-up
     ------------------------------------------------------------------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest('.card, .stat, .edu__card');
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  var bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty('--progress', max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  updateProgress();

  // Count numeric stats up from zero the first time they scroll into view.
  var statNums = document.querySelectorAll('.stat b');
  function countUp(el) {
    var text = el.textContent.trim();
    var m = text.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!m || reduceMotion) return;
    var target = parseFloat(m[1]);
    var decimals = (m[1].split('.')[1] || '').length;
    var suffix = m[2];
    var start = null;
    var duration = 1100;
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame); else el.textContent = text;
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window) {
    var statIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); statIO.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    statNums.forEach(function (n) { statIO.observe(n); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  renderIcons();
})();
