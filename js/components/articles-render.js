/* ==========================================================================
   Articles Render Component
   Renders article card grid and single article detail page
   Depends on: articlesData array from articles.js
   ========================================================================== */

/**
 * Renders article cards grid on actualites.html
 * @param {Array} data - Article data array
 */
function renderArticles(data) {
  var grid = document.querySelector('.actualites__grid');
  if (!grid || !data || !data.length) return;

  var prefix = window.location.pathname.includes('/pages/') ? '../' : '';

  var html = '';
  for (var i = 0; i < data.length; i++) {
    var article = data[i];
    html += '<a href="article.html?slug=' + article.slug + '" class="article-card" aria-label="Lire l\'article : ' + article.title + '">' +
      '<div class="article-card__image-wrapper">' +
        '<img src="' + prefix + 'assets/images/' + article.thumbnail + '" ' +
          'alt="' + article.title + '" class="article-card__img" loading="lazy">' +
      '</div>' +
      '<div class="article-card__body">' +
        '<div class="article-card__meta">' +
          '<span class="article-card__date">' +
            '<i class="fa-regular fa-calendar" aria-hidden="true"></i> ' + article.date +
          '</span>' +
          '<span class="badge badge--green">' + article.category + '</span>' +
        '</div>' +
        '<h3 class="article-card__title">' + article.title + '</h3>' +
        '<p class="article-card__excerpt">' + article.excerpt + '</p>' +
        '<span class="article-card__cta">Lire la suite <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>' +
      '</div>' +
    '</a>';
  }

  grid.innerHTML = html;
}

/**
 * Extracts slug from query string
 * @returns {string|null} The slug parameter value or null if not found
 */
function getArticleSlug() {
  var search = window.location.search.substring(1);
  var params = search.split('&');
  for (var i = 0; i < params.length; i++) {
    var pair = params[i].split('=');
    if (decodeURIComponent(pair[0]) === 'slug') {
      return decodeURIComponent(pair[1] || '');
    }
  }
  return null;
}

/**
 * Displays article not found error state
 */
function showArticleNotFound() {
  var container = document.querySelector('.article-detail');
  if (!container) return;
  container.innerHTML =
    '<div class="article-not-found">' +
      '<div class="article-not-found__icon"><i class="fa-solid fa-newspaper" aria-hidden="true"></i></div>' +
      '<h2 class="article-not-found__title">Article non trouve</h2>' +
      '<p class="article-not-found__text">L\'article que vous recherchez n\'existe pas ou a ete supprime.</p>' +
      '<a href="actualites.html" class="btn btn--primary">Retour aux actualites</a>' +
    '</div>';
}

/**
 * Renders single article detail on article.html
 * @param {Array} data - Article data array
 */
function renderArticleDetail(data) {
  var slug = getArticleSlug();
  if (!slug) { showArticleNotFound(); return; }

  var article = null;
  for (var i = 0; i < data.length; i++) {
    if (data[i].slug === slug) { article = data[i]; break; }
  }
  if (!article) { showArticleNotFound(); return; }

  // Update page hero title
  var heroTitle = document.querySelector('.page-hero__title');
  if (heroTitle) heroTitle.textContent = article.title;
  var heroSubtitle = document.querySelector('.page-hero__subtitle');
  if (heroSubtitle) heroSubtitle.textContent = article.date + ' — ' + article.category;

  // Update page <title>
  document.title = article.title + ' | JOJ Dakar 2026';

  var prefix = window.location.pathname.includes('/pages/') ? '../' : '';

  var container = document.querySelector('.article-detail');
  if (!container) return;
  container.innerHTML =
    '<div class="article-detail__meta">' +
      '<span class="article-detail__date"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ' + article.date + '</span>' +
      '<span class="badge badge--green">' + article.category + '</span>' +
    '</div>' +
    '<div class="article-detail__body">' + article.body + '</div>' +
    '<a href="actualites.html" class="article-detail__back"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Retour aux actualites</a>';
}
