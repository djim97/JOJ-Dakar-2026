/* ==========================================================================
   Countdown Component -- Displays time remaining until JOJ Dakar 2026.
   Global function: initCountdown()
   Target date: October 31, 2026 09:00 (UTC+0, Dakar time)
   No ES modules. File:// compatible.
   ========================================================================== */

function initCountdown() {
  var container = document.querySelector('.countdown__grid');
  if (!container) return;

  var targetDate = new Date('2026-10-31T09:00:00+00:00').getTime();

  function pad(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  function update() {
    var now = new Date().getTime();
    var diff = targetDate - now;

    if (diff <= 0) {
      container.innerHTML =
        '<div class="countdown__live">' +
          '<i class="fa-solid fa-circle-play" aria-hidden="true"></i>' +
          '<span>Les Jeux ont commence !</span>' +
        '</div>';
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((diff % (1000 * 60)) / 1000);

    container.innerHTML =
      '<div class="countdown__unit">' +
        '<span class="countdown__number">' + pad(days) + '</span>' +
        '<span class="countdown__label">Jours</span>' +
      '</div>' +
      '<div class="countdown__separator" aria-hidden="true">:</div>' +
      '<div class="countdown__unit">' +
        '<span class="countdown__number">' + pad(hours) + '</span>' +
        '<span class="countdown__label">Heures</span>' +
      '</div>' +
      '<div class="countdown__separator" aria-hidden="true">:</div>' +
      '<div class="countdown__unit">' +
        '<span class="countdown__number">' + pad(minutes) + '</span>' +
        '<span class="countdown__label">Minutes</span>' +
      '</div>' +
      '<div class="countdown__separator" aria-hidden="true">:</div>' +
      '<div class="countdown__unit">' +
        '<span class="countdown__number">' + pad(seconds) + '</span>' +
        '<span class="countdown__label">Secondes</span>' +
      '</div>';

    requestAnimationFrame(function () {
      setTimeout(update, 1000);
    });
  }

  update();
}
