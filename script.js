(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('main-nav');
  var typingPrefix = document.getElementById('typing-prefix');
  var typingAccent = document.getElementById('typing-accent');
  var savedTheme = null;

  try { savedTheme = localStorage.getItem('ky-theme-fresh'); } catch (error) {}
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else {
    root.setAttribute('data-theme', 'light');
  }

  function updateThemeLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  updateThemeLabel();

  themeToggle.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('ky-theme-fresh', next); } catch (error) {}
    updateThemeLabel();
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var prefixText = 'Building reliable digital ';
    var accentText = 'solutions.';
    var typedLength = prefixText.length + accentText.length;
    var deleting = true;

    function renderTyping() {
      typingPrefix.textContent = prefixText.slice(0, typedLength);
      typingAccent.textContent = accentText.slice(0, Math.max(0, typedLength - prefixText.length));
    }

    function typeLoop() {
      if (deleting) {
        typedLength -= 1;
        if (typedLength <= 0) {
          typedLength = 0;
          deleting = false;
          renderTyping();
          window.setTimeout(typeLoop, 450);
          return;
        }
        renderTyping();
        window.setTimeout(typeLoop, 42);
        return;
      }

      typedLength += 1;
      renderTyping();
      if (typedLength >= prefixText.length + accentText.length) {
        deleting = true;
        window.setTimeout(typeLoop, 1500);
      } else {
        window.setTimeout(typeLoop, 76);
      }
    }

    window.setTimeout(typeLoop, 1800);
  }

  menuToggle.addEventListener('click', function () {
    var open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    nav.classList.toggle('open', !open);
    document.body.classList.toggle('menu-open', !open);
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      nav.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });

  document.querySelectorAll([
    '.skill-card',
    '.project-card',
    '.activity-card',
    '.roadmap-copy',
    '.education-card',
    '.school-marker',
    '.year-step',
    '.contact-photo',
    '.contact-link',
    '.footer-main',
    '.footer-bottom',
    '.hero-details > div',
    '.portrait-frame'
  ].join(',')).forEach(function (item) {
    item.classList.add('reveal');
  });

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  document.querySelectorAll('.copy-contact').forEach(function (button) {
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var label = button.querySelector('b');
      function finish(success) {
        label.textContent = success ? 'Copied' : 'Copy';
        if (success) setTimeout(function () { label.textContent = 'Copy'; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { finish(true); }, function () { finish(false); });
      } else {
        finish(false);
      }
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
