(function () {
  var burger = document.getElementById('navBurger');
  var navLinks = document.querySelector('.nav-links');

  burger.addEventListener('click', function () {
    var isOpen = navLinks.classList.contains('open');
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(!isOpen));
  });

  // Mobile: tap to expand/collapse dropdowns with chevron feedback
  document.querySelectorAll('.nav-item > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var item = this.parentElement;
      var dropdown = item.querySelector('.nav-dropdown');
      if (!dropdown) return;
      if (window.innerWidth <= 960) {
        e.preventDefault();
        var isOpen = item.classList.contains('open');
        // Close all other open dropdowns
        document.querySelectorAll('.nav-item.open').forEach(function (i) {
          i.classList.remove('open');
          i.querySelector('.nav-dropdown').classList.remove('open');
        });
        if (!isOpen) {
          item.classList.add('open');
          dropdown.classList.add('open');
        }
      }
    });
  });

  // Close mobile menu when any link is tapped
  document.querySelectorAll('.nav-dropdown a, .nav-item:not([data-nav="foundation"]):not([data-nav="programme"]) > a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.innerWidth <= 960) {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.querySelectorAll('.nav-item.open').forEach(function (i) {
          i.classList.remove('open');
          i.querySelector('.nav-dropdown') && i.querySelector('.nav-dropdown').classList.remove('open');
        });
      }
    });
  });

  // Keyboard: Escape closes mobile menu
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    }
  });

  // Active nav item based on body data-page
  var page = document.body.getAttribute('data-page');
  if (page) {
    var item = document.querySelector('.nav-item[data-nav="' + page + '"]');
    if (item) item.classList.add('active');
  }
})();
