/* ==========================================================================
   Sponsors Render Component
   Renders sponsor logos organized by tier (gold, silver, bronze)
   Depends on: sponsorsData array from sponsors.js
   ========================================================================== */

/**
 * Renders sponsor logos organized by tier
 * @param {Array} data - Sponsor data array
 */
function renderPartners(data) {
  if (!data || !data.length) return;

  var prefix = window.location.pathname.includes('/pages/') ? '../' : '';

  var tiers = ['gold', 'silver', 'bronze'];

  for (var t = 0; t < tiers.length; t++) {
    var tier = tiers[t];
    var container = document.querySelector('.partners__grid-' + tier);
    if (!container) continue;

    var tierSponsors = [];
    for (var i = 0; i < data.length; i++) {
      if (data[i].tier === tier) {
        tierSponsors.push(data[i]);
      }
    }

    var html = '';
    for (var j = 0; j < tierSponsors.length; j++) {
      var sponsor = tierSponsors[j];
      var tagName = sponsor.url ? 'a' : 'div';
      var attrs = sponsor.url ? ' href="' + sponsor.url + '" target="_blank" rel="noopener" ' : '';

      html += '<' + tagName + attrs + ' class="sponsor-card" data-scroll-animation="fade">' +
        '<img src="' + prefix + 'assets/images/' + sponsor.logo + '" alt="' + sponsor.name + '" class="sponsor-card__logo" loading="lazy">' +
        '<div class="sponsor-card__name">' + sponsor.name + '</div>' +
        '</' + tagName + '>';
    }

    container.innerHTML = html;
  }
}
