/* ==========================================================================
   Footer Component -- Injects site footer with quick links and social icons.
   Global function: initFooter()
   No ES modules. No fetch(). File:// compatible.
   ========================================================================== */

/**
 * Inject the full footer markup into #footer-placeholder.
 * Handles path detection for root vs /pages/ subdirectory.
 */
function initFooter() {
  var placeholder = document.getElementById('footer-placeholder');
  if (!placeholder) return;

  // Path prefix: root pages use '', subpages in /pages/ use '../'
  var isRoot = !window.location.pathname.includes('/pages/');
  var prefix = isRoot ? '' : '../';

  var year = new Date().getFullYear();

  placeholder.innerHTML =
    '<footer class="footer">' +
      '<div class="footer__container container">' +
        '<div class="footer__grid">' +

          // Column 1: About
          '<div class="footer__section">' +
            '<h3 class="footer__title">JOJ Dakar 2026</h3>' +
            '<p class="footer__text">' +
              'Les Jeux Olympiques de la Jeunesse de Dakar 2026 r\u00e9unissent ' +
              'les meilleurs jeunes athl\u00e8tes du monde entier dans la capitale ' +
              's\u00e9n\u00e9galaise pour c\u00e9l\u00e9brer le sport, la culture et l\'excellence.' +
            '</p>' +
          '</div>' +

          // Column 2: Quick links
          '<div class="footer__section">' +
            '<h3 class="footer__title">Liens rapides</h3>' +
            '<ul class="footer__links">' +
              '<li><a href="' + prefix + 'pages/presentation.html" class="footer__link">Pr\u00e9sentation</a></li>' +
              '<li><a href="' + prefix + 'pages/programme.html" class="footer__link">Programme</a></li>' +
              '<li><a href="' + prefix + 'pages/galerie.html" class="footer__link">Galerie</a></li>' +
              '<li><a href="' + prefix + 'pages/contact.html" class="footer__link">Contact</a></li>' +
            '</ul>' +
          '</div>' +

          // Column 3: Social
          '<div class="footer__section">' +
            '<h3 class="footer__title">Suivez-nous</h3>' +
            '<div class="footer__social">' +
              '<a href="https://www.facebook.com/p/JOJ-Dakar-2026-61552330492384/" class="footer__social-link" aria-label="Facebook JOJ Dakar 2026" target="_blank" rel="noopener noreferrer">' +
                '<i class="fa-brands fa-facebook-f"></i>' +
              '</a>' +
              '<a href="https://x.com/jojdakar2026" class="footer__social-link" aria-label="X (Twitter) JOJ Dakar 2026" target="_blank" rel="noopener noreferrer">' +
                '<i class="fa-brands fa-x-twitter"></i>' +
              '</a>' +
              '<a href="https://www.instagram.com/jojdakar2026/" class="footer__social-link" aria-label="Instagram JOJ Dakar 2026" target="_blank" rel="noopener noreferrer">' +
                '<i class="fa-brands fa-instagram"></i>' +
              '</a>' +
              '<a href="https://youtube.com/@jojdakar2026?si=P4pm75p9mhFLELfS" class="footer__social-link" aria-label="YouTube JOJ Dakar 2026" target="_blank" rel="noopener noreferrer">' +
                '<i class="fa-brands fa-youtube"></i>' +
              '</a>' +
            '</div>' +
          '</div>' +

        '</div>' +

        // Copyright bar
        '<div class="footer__bottom">' +
          '<p class="footer__copyright">&copy; ' + year + ' JOJ Dakar 2026. Tous droits r\u00e9serv\u00e9s.</p>' +
        '</div>' +

      '</div>' +
    '</footer>';
}
