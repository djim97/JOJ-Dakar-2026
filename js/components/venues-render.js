/* ==========================================================================
   Venues Render -- Renders venue cards from data array into the DOM.
   Depends on: js/data/venues.js (must be loaded first).
   No ES modules. File:// compatible.
   ========================================================================== */

/**
 * Render venue cards into the .venues__grid container.
 * Creates card elements from the data array using string concatenation and BEM naming.
 * @param {Array} data - Array of venue objects from venues.js
 */
function renderVenues(data) {
  var grid = document.querySelector('.venues__grid');
  if (!grid || !data || !data.length) return;

  var prefix = window.location.pathname.includes('/pages/') ? '../' : '';

  var html = data.map(function (venue) {
    var sportsList = venue.sports.join(', ');
    return '<div class="venue-card">' +
      '<div class="venue-card__image-wrapper">' +
        '<img src="' + prefix + 'assets/images/' + venue.image + '" alt="' + venue.name + '" class="venue-card__img" loading="lazy">' +
      '</div>' +
      '<div class="venue-card__body">' +
        '<h3 class="venue-card__name">' + venue.name + '</h3>' +
        '<p class="venue-card__location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ' + venue.location + '</p>' +
        '<p class="venue-card__sports"><i class="fa-solid fa-medal" aria-hidden="true"></i> ' + sportsList + '</p>' +
        '<div class="venue-card__capacity">' +
          '<span class="venue-card__capacity-number">' + venue.capacity.toLocaleString() + '</span>' +
          '<span class="venue-card__capacity-label">places</span>' +
        '</div>' +
        '<p class="venue-card__description">' + venue.description + '</p>' +
      '</div>' +
    '</div>';
  }).join('');

  grid.innerHTML = html;
}
