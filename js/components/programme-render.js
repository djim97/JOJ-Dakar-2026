/* ==========================================================================
   Programme Render -- Renders schedule table and date navigation from data.
   Depends on: js/data/programme.js (must be loaded first).
   No ES modules. File:// compatible.
   ========================================================================== */

/**
 * Render schedule table with date navigation into the .programme-schedule container.
 * Creates semantic table with thead/tbody/caption and date filter buttons.
 * @param {Array} data - Array of day objects from programme.js
 */
function renderProgramme(data) {
  var container = document.querySelector('.programme-schedule');
  if (!container || !data || !data.length) return;

  // Build date navigation
  var navHtml = '<nav class="programme__dates" aria-label="Selectionner une date">';
  data.forEach(function (day, index) {
    var activeClass = index === 0 ? ' programme__date-btn--active' : '';
    navHtml += '<button class="programme__date-btn' + activeClass + '" ' +
      'data-date="' + day.date + '" type="button">' +
      day.dateLabel +
    '</button>';
  });
  navHtml += '</nav>';

  // Build table with all days (only first visible initially)
  var tableHtml = '<div class="schedule-table-wrapper">' +
    '<table class="schedule-table">' +
    '<caption class="sr-only">Programme des competitions JOJ Dakar 2026</caption>' +
    '<thead>' +
      '<tr>' +
        '<th scope="col">Heure</th>' +
        '<th scope="col">Sport</th>' +
        '<th scope="col">Epreuve</th>' +
        '<th scope="col">Lieu</th>' +
      '</tr>' +
    '</thead>';

  data.forEach(function (day, index) {
    var hiddenAttr = index === 0 ? '' : ' hidden';
    tableHtml += '<tbody data-schedule-date="' + day.date + '"' + hiddenAttr + '>';
    day.events.forEach(function (evt) {
      tableHtml += '<tr>' +
        '<td class="schedule-table__time">' + evt.time + '</td>' +
        '<td class="schedule-table__sport">' +
          '<i class="fa-solid ' + evt.icon + '" aria-hidden="true"></i> ' +
          evt.sport +
        '</td>' +
        '<td class="schedule-table__event">' + evt.event + '</td>' +
        '<td class="schedule-table__venue">' + evt.venue + '</td>' +
      '</tr>';
    });
    tableHtml += '</tbody>';
  });

  tableHtml += '</table></div>';

  container.innerHTML = navHtml + tableHtml;

  // Attach date filter event listeners
  var buttons = container.querySelectorAll('.programme__date-btn');
  var tbodies = container.querySelectorAll('tbody[data-schedule-date]');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var selectedDate = btn.getAttribute('data-date');

      // Update active button
      buttons.forEach(function (b) {
        b.classList.remove('programme__date-btn--active');
      });
      btn.classList.add('programme__date-btn--active');

      // Show/hide table bodies
      tbodies.forEach(function (tbody) {
        if (tbody.getAttribute('data-schedule-date') === selectedDate) {
          tbody.removeAttribute('hidden');
        } else {
          tbody.setAttribute('hidden', '');
        }
      });
    });
  });
}
