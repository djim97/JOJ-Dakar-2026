/* ==========================================================================
   Gallery Render Component
   Renders gallery grid with category filtering
   Depends on: galleryData array from gallery.js
   ========================================================================== */

/**
 * Renders gallery thumbnail grid and wires up filter buttons
 * @param {Array} data - Gallery data array
 */
function renderGallery(data) {
  var grid = document.querySelector('.gallery__grid');
  if (!grid || !data || !data.length) return;

  var prefix = window.location.pathname.includes('/pages/') ? '../' : '';

  // Render all gallery items
  var html = '';
  for (var i = 0; i < data.length; i++) {
    var item = data[i];
    html += '<div class="gallery__item" data-id="' + item.id + '" data-category="' + item.category + '" role="button" tabindex="0" aria-label="' + item.title + '">' +
      '<img src="' + prefix + 'assets/images/' + item.thumbnail + '" alt="' + item.title + '" class="gallery__item-img" loading="lazy">' +
      '<div class="gallery__item-overlay" aria-hidden="true">' +
        '<h3 class="gallery__item-title">' + item.title + '</h3>' +
      '</div>' +
    '</div>';
  }
  grid.innerHTML = html;

  // Wire up filter buttons
  var filterBtns = document.querySelectorAll('.gallery__filter-btn');
  var galleryItems = document.querySelectorAll('.gallery__item');

  for (var j = 0; j < filterBtns.length; j++) {
    filterBtns[j].addEventListener('click', function (e) {
      var activeFilter = this.dataset.filter;

      // Update button states
      for (var k = 0; k < filterBtns.length; k++) {
        var isActive = filterBtns[k].dataset.filter === activeFilter;
        filterBtns[k].classList.toggle('gallery__filter-btn--active', isActive);
        filterBtns[k].setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }

      // Filter gallery items
      for (var m = 0; m < galleryItems.length; m++) {
        var itemCategory = galleryItems[m].dataset.category;
        var shouldShow = activeFilter === 'tous' || itemCategory === activeFilter;
        galleryItems[m].classList.toggle('gallery__item--hidden', !shouldShow);
      }
    });
  }

  // Wire up lightbox on gallery items
  for (var n = 0; n < galleryItems.length; n++) {
    galleryItems[n].addEventListener('click', function () {
      var itemId = parseInt(this.dataset.id);
      var selectedItem = null;
      for (var p = 0; p < data.length; p++) {
        if (data[p].id === itemId) {
          selectedItem = data[p];
          break;
        }
      }
      if (selectedItem && typeof openLightbox === 'function') {
        // Get filtered items (visible items based on current filter state)
        var activeBtn = document.querySelector('.gallery__filter-btn--active');
        var activeFilter = activeBtn ? activeBtn.dataset.filter : 'tous';
        var filteredItems = [];
        for (var q = 0; q < data.length; q++) {
          if (activeFilter === 'tous' || data[q].category === activeFilter) {
            filteredItems.push(data[q]);
          }
        }
        openLightbox(selectedItem, filteredItems);
      }
    });

    // Keyboard support for gallery items (Enter or Space to open)
    galleryItems[n].addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  }
}
