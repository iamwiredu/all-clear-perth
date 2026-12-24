// General Rubbish Removal Services: sample site scripts
document.documentElement.classList.add('js');

// Review only: mark which colour version is showing in the draft banner switcher
(function () {
  var current = document.documentElement.classList.contains('theme-orange') ? 'orange' : 'green';
  document.querySelectorAll('.theme-switch a').forEach(function (a) {
    if (a.getAttribute('data-theme') === current) a.setAttribute('aria-current', 'true');
  });
})();

// Header shadow once the page scrolls
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Mobile menu: toggle, close on Escape or when a link is chosen
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  var setOpen = function (open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); }
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
})();

// Scroll reveals. Children of [data-stagger] get a small delay each, so groups arrive in turn.
// Text is never hidden without JS, and nothing waits on motion for visitors who reduce it.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    var step = parseInt(group.getAttribute('data-stagger'), 10) || 90;
    group.querySelectorAll('[data-reveal]').forEach(function (el, i) {
      el.style.setProperty('--d', (i * step) + 'ms');
    });
  });
  var items = document.querySelectorAll('[data-reveal], .lift');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();

// Count up numbers such as "200" (km) when they scroll into view
(function () {
  var nums = document.querySelectorAll('[data-count]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!nums.length || reduce || !('IntersectionObserver' in window)) return;
  var run = function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var start = null, dur = 1200;
    var tick = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  nums.forEach(function (el) { io.observe(el); });
})();

// Footer year
(function () {
  var el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

// Pre-select job type when arriving from a service link, e.g. quote.html?job=greenwaste
(function () {
  var select = document.getElementById('job-type');
  if (!select) return;
  var job = new URLSearchParams(window.location.search).get('job');
  if (!job) return;
  for (var i = 0; i < select.options.length; i++) {
    if (select.options[i].value === job) { select.selectedIndex = i; break; }
  }
})();

// Photo preview on the quote form
(function () {
  var input = document.getElementById('photos');
  var preview = document.getElementById('photo-preview');
  if (!input || !preview) return;
  input.addEventListener('change', function () {
    preview.innerHTML = '';
    Array.prototype.slice.call(input.files, 0, 6).forEach(function (file, i) {
      if (!file.type.match(/^image\//)) return;
      var img = document.createElement('img');
      img.alt = 'Selected photo: ' + file.name;
      img.src = URL.createObjectURL(file);
      img.style.animationDelay = (i * 60) + 'ms';
      preview.appendChild(img);
    });
  });
})();

// Quote form: PLACEHOLDER. Not connected to email or any service yet.
// Nothing is sent. When a form service or email is chosen, replace this handler.
(function () {
  var form = document.getElementById('quote-form');
  var msg = document.getElementById('form-message');
  if (!form || !msg) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    msg.classList.add('show');
    msg.focus();
  });
})();
