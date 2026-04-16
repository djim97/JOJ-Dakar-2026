/* ==========================================================================
   Tourism Render -- Renders tourism attraction cards from data array into DOM.
   Depends on: js/data/tourisme.js (must be loaded first).
   No ES modules. File:// compatible.
   ========================================================================== */

/**
 * Render tourism attraction cards into the .tourisme__grid container.
 * Creates card elements from the data array using string concatenation and BEM naming.
 * @param {Array} data - Array of tourism objects from tourisme.js
 */
function renderTourisme(data) {
  var grid = document.querySelector('.tourisme__grid');
  if (!grid || !data || !data.length) return;

  var prefix = window.location.pathname.includes('/pages/') ? '../' : '';

  var html = data.map(function (item) {
    return '<div class="card">' +
      '<img src="' + prefix + 'assets/images/' + item.image + '" ' +
        'alt="' + item.name + '" class="card__image" loading="lazy">' +
      '<div class="card__body">' +
        '<span class="badge badge--green">' + item.highlight + '</span>' +
        '<h3 class="card__title">' + item.name + '</h3>' +
        '<p class="card__text">' + item.description + '</p>' +
      '</div>' +
    '</div>';
  }).join('');

  grid.innerHTML = html;
}
