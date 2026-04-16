/* ==========================================================================
   Main Orchestrator -- Initializes all shared components on DOMContentLoaded.
   Must be loaded LAST via <script defer> after all component scripts.
   No ES modules. No fetch(). File:// compatible.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  // Initialize shared components (typeof checks for safety)
  if (typeof initHeader === 'function') initHeader();
  if (typeof initFooter === 'function') initFooter();
  if (typeof initMobileNav === 'function') initMobileNav();

  var page = document.body.dataset.page;

  // Initialize countdown on pages that have it (homepage)
  if (typeof initCountdown === 'function') initCountdown();

  // Initialize counter animations on pages that have data-counter elements
  if (typeof initCounters === 'function') initCounters();

  // Initialize homepage components (only on index page)
  if (page === 'index') {
    if (typeof renderHighlights === 'function' && typeof highlightsData !== 'undefined') {
      renderHighlights(highlightsData);
    }
  }

  // Tourism page (SEN-02)
  if (page === 'tourisme') {
    if (typeof renderTourisme === 'function' && typeof tourismeData !== 'undefined') {
      renderTourisme(tourismeData);
    }
  }

  // Venues page (COMP-01)
  if (page === 'sites-competition') {
    if (typeof renderVenues === 'function' && typeof venuesData !== 'undefined') {
      renderVenues(venuesData);
    }
  }

  // Programme page (COMP-02)
  if (page === 'programme') {
    if (typeof renderProgramme === 'function' && typeof programmeData !== 'undefined') {
      renderProgramme(programmeData);
    }
  }

  // News list page (NEWS-01) and article detail page (NEWS-02)
  if (page === 'actualites') {
    if (typeof renderArticles === 'function' && typeof articlesData !== 'undefined') {
      renderArticles(articlesData);
    }
    if (typeof renderArticleDetail === 'function' && typeof articlesData !== 'undefined') {
      renderArticleDetail(articlesData);
    }
  }

  // Gallery page (MEDIA-01, MEDIA-02)
  if (page === 'galerie') {
    if (typeof initLightbox === 'function') initLightbox();
    if (typeof renderGallery === 'function' && typeof galleryData !== 'undefined') {
      renderGallery(galleryData);
    }
  }

  // Contact page (CONT-01, CONT-02)
  if (page === 'contact') {
    if (typeof initContactForm === 'function') {
      initContactForm();
    }
  }

  // Partners page (PART-01)
  if (page === 'partenaires') {
    if (typeof renderPartners === 'function' && typeof sponsorsData !== 'undefined') {
      renderPartners(sponsorsData);
    }
  }

  // Initialize scroll animations on all pages
  if (typeof initScrollAnimations === 'function') {
    initScrollAnimations();
  }

  // Initialize parallax effects on all pages
  if (typeof initParallax === 'function') {
    initParallax();
  }
});
