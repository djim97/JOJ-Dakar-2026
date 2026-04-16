/* ==========================================================================
   Counters -- Intersection Observer + requestAnimationFrame counter animation.
   Animates data-counter elements from 0 to data-target value when visible.
   No ES modules. File:// compatible.
   ========================================================================== */

/**
 * Animate a single counter element from 0 to its data-target value.
 * Uses requestAnimationFrame for smooth 60fps animation over 2.5 seconds.
 * @param {HTMLElement} el - Element with data-target attribute
 */
function animateCounter(el) {
  var target = parseInt(el.getAttribute('data-target'), 10);
  if (isNaN(target)) return;

  var duration = 2500; // 2.5 seconds
  var startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var elapsed = timestamp - startTime;
    var progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic for natural deceleration feel
    var easedProgress = 1 - Math.pow(1 - progress, 3);
    var currentValue = Math.floor(easedProgress * target);

    el.textContent = currentValue;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      // Ensure exact final value (no rounding errors)
      el.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

/**
 * Initialize counter animations using IntersectionObserver.
 * Finds all [data-counter] elements and animates their text content
 * from 0 to their data-target value when they scroll into view.
 * Each counter animates only once (guarded by data-animated flag).
 */
function initCounters() {
  var counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  // Check for IntersectionObserver support (fallback for older browsers)
  if (typeof IntersectionObserver === 'undefined') {
    counters.forEach(function (el) {
      el.textContent = el.getAttribute('data-target') || '0';
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !entry.target.getAttribute('data-animated')) {
        entry.target.setAttribute('data-animated', 'true');
        observer.unobserve(entry.target);
        animateCounter(entry.target);
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '0px'
  });

  counters.forEach(function (el) {
    observer.observe(el);
  });
}
