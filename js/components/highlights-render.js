/* ==========================================================================
   Highlights Render -- Renders highlight cards from data array into the DOM.
   Depends on: js/data/highlights.js (must be loaded first).
   No ES modules. File:// compatible.
   ========================================================================== */

/**
 * Render highlight cards into the .highlights__grid container.
 * Creates card elements from the data array using template literals and BEM naming.
 * Each card is an <a> tag linking to the relevant page.
 * @param {Array} data - Array of highlight objects from highlights.js
 */
function renderHighlights(data) {
  var grid = document.querySelector('.highlights__grid');
  if (!grid || !data || !data.length) return;

  var html = data.map(function (card) {
    return '<a href="' + card.link + '" class="highlight-card" aria-label="' + card.title + '">' +
      '<span class="highlight-card__icon"><i class="' + card.icon + '" aria-hidden="true"></i></span>' +
      '<h3 class="highlight-card__title">' + card.title + '</h3>' +
      '<p class="highlight-card__description">' + card.description + '</p>' +
      '<span class="highlight-card__cta">' +
        'En savoir plus ' +
        '<i class="fa-solid fa-arrow-right highlight-card__cta-arrow" aria-hidden="true"></i>' +
      '</span>' +
    '</a>';
  }).join('');

  grid.innerHTML = html;
}
