/* ==========================================================================
   Header Component -- Injects sticky header with navigation and dropdowns.
   Global function: initHeader()
   No ES modules. No fetch(). File:// compatible.
   ========================================================================== */

/**
 * Inject the full header markup into #header-placeholder.
 * Handles path detection for root vs /pages/ subdirectory.
 */
function initHeader() {
  var placeholder = document.getElementById('header-placeholder');
  if (!placeholder) return;

  // Path prefix: root pages use '', subpages in /pages/ use '../'
  var isRoot = !window.location.pathname.includes('/pages/');
  var prefix = isRoot ? '' : '../';

  placeholder.innerHTML =
    '<header class="header header--sticky" id="site-header">' +
      '<div class="header__container container">' +

        // Logo
        '<a href="' + prefix + 'index.html" class="header__logo">' +
          '<img src="' + prefix + 'assets/images/logo.svg" alt="JOJ Dakar 2026" class="header__logo-img">' +
        '</a>' +

        // Navigation
        '<nav class="nav" id="main-nav" aria-label="Navigation principale">' +
          '<ul class="nav__list">' +

            // Accueil
            '<li class="nav__item">' +
              '<a href="' + prefix + 'index.html" class="nav__link">Accueil</a>' +
            '</li>' +

            // JOJ 2026 dropdown
            '<li class="nav__item nav__item--has-dropdown">' +
              '<button class="nav__link nav__link--dropdown" aria-expanded="false" aria-controls="dropdown-joj">' +
                'JOJ 2026 <i class="fa-solid fa-chevron-down nav__dropdown-icon"></i>' +
              '</button>' +
              '<ul class="nav__dropdown" id="dropdown-joj">' +
                '<li><a href="' + prefix + 'pages/presentation.html" class="nav__dropdown-link">Pr\u00e9sentation</a></li>' +
                '<li><a href="' + prefix + 'pages/historique.html" class="nav__dropdown-link">Historique</a></li>' +
                '<li><a href="' + prefix + 'pages/valeurs.html" class="nav__dropdown-link">Valeurs olympiques</a></li>' +
              '</ul>' +
            '</li>' +

            // Senegal dropdown
            '<li class="nav__item nav__item--has-dropdown">' +
              '<button class="nav__link nav__link--dropdown" aria-expanded="false" aria-controls="dropdown-senegal">' +
                'S\u00e9n\u00e9gal <i class="fa-solid fa-chevron-down nav__dropdown-icon"></i>' +
              '</button>' +
              '<ul class="nav__dropdown" id="dropdown-senegal">' +
                '<li><a href="' + prefix + 'pages/culture.html" class="nav__dropdown-link">Culture</a></li>' +
                '<li><a href="' + prefix + 'pages/tourisme.html" class="nav__dropdown-link">Tourisme</a></li>' +
                '<li><a href="' + prefix + 'pages/infrastructures.html" class="nav__dropdown-link">Infrastructures</a></li>' +
              '</ul>' +
            '</li>' +

            // Single nav items
            '<li class="nav__item">' +
              '<a href="' + prefix + 'pages/sites-competition.html" class="nav__link">Comp\u00e9tition</a>' +
            '</li>' +
            '<li class="nav__item">' +
              '<a href="' + prefix + 'pages/programme.html" class="nav__link">Programme</a>' +
            '</li>' +
            '<li class="nav__item">' +
              '<a href="' + prefix + 'pages/actualites.html" class="nav__link">Actualit\u00e9s</a>' +
            '</li>' +
            '<li class="nav__item">' +
              '<a href="' + prefix + 'pages/galerie.html" class="nav__link">Galerie</a>' +
            '</li>' +
            '<li class="nav__item">' +
              '<a href="' + prefix + 'pages/partenaires.html" class="nav__link">Partenaires</a>' +
            '</li>' +
            '<li class="nav__item">' +
              '<a href="' + prefix + 'pages/contact.html" class="nav__link">Contact</a>' +
            '</li>' +

          '</ul>' +
        '</nav>' +

        // Hamburger toggle button
        '<button class="header__toggle" id="nav-toggle" aria-label="Ouvrir le menu" aria-expanded="false">' +
          '<span class="header__hamburger"></span>' +
        '</button>' +

      '</div>' +
    '</header>';

  // Highlight the active page link
  highlightActivePage(prefix);
}

/**
 * Add nav__link--active class to the nav link matching the current page.
 * Reads data-page from <body> element.
 */
function highlightActivePage(prefix) {
  var currentPage = document.body.dataset.page;
  if (!currentPage) return;

  var links = document.querySelectorAll('.nav__link, .nav__dropdown-link');
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href');
    if (!href) continue;

    // Match index page or subpage name
    if (currentPage === 'index' && href.indexOf('index.html') !== -1 && href.indexOf('pages/') === -1) {
      links[i].classList.add('nav__link--active');
    } else if (currentPage !== 'index' && href.indexOf(currentPage + '.html') !== -1) {
      links[i].classList.add('nav__link--active');
    }
  }
}
