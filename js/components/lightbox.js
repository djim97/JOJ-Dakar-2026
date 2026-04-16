/* ==========================================================================
   Lightbox Component
   Fullscreen image viewer with keyboard navigation, focus trap, and ARIA
   ========================================================================== */

var lightboxState = {
  isOpen: false,
  currentItems: [],
  currentIndex: 0,
  triggerElement: null
};

/**
 * Initializes lightbox component (creates HTML template on first use)
 */
function initLightbox() {
  // Lightbox is created on-demand on first open
  // Check if it already exists
  if (document.querySelector('.lightbox')) return;

  // Create lightbox HTML
  var lightboxHTML = '' +
    '<div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Visionneuse d\'images">' +
      '<div class="lightbox__content">' +
        '<button class="lightbox__close" aria-label="Fermer" title="Fermer (Echap)">' +
          '<i class="fa-solid fa-times" aria-hidden="true"></i>' +
        '</button>' +
        '<button class="lightbox__nav lightbox__nav--prev" aria-label="Image precedente" title="Image precedente (Fleche gauche)">' +
          '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>' +
        '</button>' +
        '<div class="lightbox__caption">' +
          '<h2 class="lightbox__title"></h2>' +
          '<p class="lightbox__text"></p>' +
          '<div class="lightbox__counter"></div>' +
        '</div>' +
        '<img class="lightbox__img" src="" alt="">' +
        '<button class="lightbox__nav lightbox__nav--next" aria-label="Image suivante" title="Image suivante (Fleche droite)">' +
          '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>' +
        '</button>' +
      '</div>' +
    '</div>';

  document.body.insertAdjacentHTML('beforeend', lightboxHTML);
}

/**
 * Opens lightbox with an image and filtered item list
 * @param {Object} item - Gallery item object
 * @param {Array} filteredItems - Filtered items for prev/next navigation
 */
function openLightbox(item, filteredItems) {
  // Initialize if needed
  if (!document.querySelector('.lightbox')) {
    initLightbox();
  }

  var lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;

  // Find index of current item in filtered list
  var currentIndex = 0;
  for (var i = 0; i < filteredItems.length; i++) {
    if (filteredItems[i].id === item.id) {
      currentIndex = i;
      break;
    }
  }

  // Store state
  lightboxState.currentItems = filteredItems;
  lightboxState.currentIndex = currentIndex;
  lightboxState.triggerElement = document.activeElement;
  lightboxState.isOpen = true;

  // Update lightbox content
  updateLightboxContent();

  // Show lightbox
  lightbox.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  // Wire up event listeners
  attachLightboxListeners();

  // Focus first focusable element
  var closeBtn = lightbox.querySelector('.lightbox__close');
  if (closeBtn) closeBtn.focus();
}

/**
 * Closes the lightbox
 */
function closeLightbox() {
  var lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;

  lightboxState.isOpen = false;
  lightbox.setAttribute('hidden', '');
  document.body.style.overflow = '';

  // Restore focus to trigger element
  if (lightboxState.triggerElement && typeof lightboxState.triggerElement.focus === 'function') {
    lightboxState.triggerElement.focus();
  }

  // Remove event listeners
  detachLightboxListeners();
}

/**
 * Updates lightbox content with current image
 */
function updateLightboxContent() {
  if (!lightboxState.currentItems.length) return;

  var currentItem = lightboxState.currentItems[lightboxState.currentIndex];
  if (!currentItem) return;

  var prefix = window.location.pathname.includes('/pages/') ? '../' : '';

  var lightbox = document.querySelector('.lightbox');
  var img = lightbox.querySelector('.lightbox__img');
  var title = lightbox.querySelector('.lightbox__title');
  var text = lightbox.querySelector('.lightbox__text');
  var counter = lightbox.querySelector('.lightbox__counter');

  img.src = prefix + 'assets/images/' + currentItem.src;
  img.alt = currentItem.title;
  title.textContent = currentItem.title;
  text.textContent = currentItem.caption;
  counter.textContent = (lightboxState.currentIndex + 1) + ' / ' + lightboxState.currentItems.length;
}

/**
 * Navigation: show previous image
 */
function lightboxPrev() {
  lightboxState.currentIndex = (lightboxState.currentIndex - 1 + lightboxState.currentItems.length) % lightboxState.currentItems.length;
  updateLightboxContent();
}

/**
 * Navigation: show next image
 */
function lightboxNext() {
  lightboxState.currentIndex = (lightboxState.currentIndex + 1) % lightboxState.currentItems.length;
  updateLightboxContent();
}

var lightboxListenersAttached = false;

/**
 * Attaches event listeners to lightbox controls
 */
function attachLightboxListeners() {
  if (lightboxListenersAttached) return;
  lightboxListenersAttached = true;

  var lightbox = document.querySelector('.lightbox');
  var closeBtn = lightbox.querySelector('.lightbox__close');
  var prevBtn = lightbox.querySelector('.lightbox__nav--prev');
  var nextBtn = lightbox.querySelector('.lightbox__nav--next');

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', lightboxPrev);
  nextBtn.addEventListener('click', lightboxNext);

  // Keyboard support
  document.addEventListener('keydown', lightboxKeydown);

  // Click backdrop to close
  lightbox.addEventListener('click', function (e) {
    if (e.target === this) closeLightbox();
  });
}

/**
 * Removes event listeners from lightbox controls
 */
function detachLightboxListeners() {
  lightboxListenersAttached = false;
  document.removeEventListener('keydown', lightboxKeydown);
}

/**
 * Keyboard event handler for lightbox
 */
function lightboxKeydown(e) {
  if (!lightboxState.isOpen) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closeLightbox();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    lightboxPrev();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    lightboxNext();
  } else if (e.key === 'Tab') {
    // Focus trap: keep focus within lightbox buttons only
    var lightbox = document.querySelector('.lightbox');
    var focusableElements = lightbox.querySelectorAll('button');
    var focusedElement = document.activeElement;
    var currentFocusIndex = -1;

    for (var i = 0; i < focusableElements.length; i++) {
      if (focusableElements[i] === focusedElement) {
        currentFocusIndex = i;
        break;
      }
    }

    if (e.shiftKey) {
      // Shift+Tab: move to previous button
      currentFocusIndex = (currentFocusIndex - 1 + focusableElements.length) % focusableElements.length;
    } else {
      // Tab: move to next button
      currentFocusIndex = (currentFocusIndex + 1) % focusableElements.length;
    }

    e.preventDefault();
    focusableElements[currentFocusIndex].focus();
  }
}
