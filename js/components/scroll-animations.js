/* ==========================================================================
   Scroll Animations Component
   Intersection Observer for scroll-triggered fade/slide animations
   ========================================================================== */

/**
 * Initializes scroll animations on all [data-scroll-animation] elements
 */
function initScrollAnimations() {
  // Check if prefers-reduced-motion is set
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Get all elements with scroll animation data attribute
  var elements = document.querySelectorAll('[data-scroll-animation]');
  if (!elements.length) return;

  // Create Intersection Observer
  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (entry.isIntersecting) {
        // Add visible class to trigger animation
        entry.target.classList.add('is-visible');

        // Stop observing this element (animation fires once)
        observer.unobserve(entry.target);
      }
    }
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // If reduced motion preference, add visible class immediately
  if (prefersReducedMotion) {
    for (var j = 0; j < elements.length; j++) {
      elements[j].classList.add('is-visible');
    }
    return;
  }

  // Observe all elements
  for (var k = 0; k < elements.length; k++) {
    observer.observe(elements[k]);
  }
}

/**
 * Initializes parallax effects on all [data-parallax] elements
 * Supports desktop parallax only (disabled on mobile for performance)
 */
function initParallax() {
  var isMobile = window.matchMedia('(max-width: 47.999rem)').matches;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Disable parallax on mobile and reduced motion
  if (isMobile || prefersReducedMotion) return;

  var parallaxElements = document.querySelectorAll('[data-parallax]');
  if (!parallaxElements.length) return;

  var ticking = false;
  var lastScrollY = 0;

  function updateParallax() {
    for (var i = 0; i < parallaxElements.length; i++) {
      var element = parallaxElements[i];
      var speed = parseFloat(element.dataset.parallax) || 0.5;
      var offset = lastScrollY * speed;
      element.style.transform = 'translateY(' + offset + 'px)';
    }
    ticking = false;
  }

  function onScroll() {
    lastScrollY = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}
