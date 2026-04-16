/* ==========================================================================
   Mobile Navigation -- Hamburger toggle, aria states, Escape key, dropdowns.
   Global function: initMobileNav()
   No ES modules. No fetch(). File:// compatible.
   ========================================================================== */

/**
 * Initialize mobile navigation behavior:
 * - Hamburger button toggles nav visibility and aria states
 * - Escape key dismisses open nav
 * - Dropdown buttons toggle on touch/click for mobile
 */
function initMobileNav() {
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  // Toggle hamburger menu open/closed
  toggle.addEventListener('click', function () {
    var isOpen = toggle.classList.toggle('header__toggle--active');
    nav.classList.toggle('nav--open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  // Close mobile nav on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
      nav.classList.remove('nav--open');
      toggle.classList.remove('header__toggle--active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
    }
  });

  // Dropdown toggle for mobile (tap to expand/collapse)
  var dropdownButtons = document.querySelectorAll('.nav__link--dropdown');
  for (var i = 0; i < dropdownButtons.length; i++) {
    dropdownButtons[i].addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', expanded ? 'false' : 'true');

      // Toggle the sibling dropdown list
      var dropdown = this.nextElementSibling;
      if (dropdown && dropdown.classList.contains('nav__dropdown')) {
        dropdown.classList.toggle('nav__dropdown--open');
      }
    });
  }
}
