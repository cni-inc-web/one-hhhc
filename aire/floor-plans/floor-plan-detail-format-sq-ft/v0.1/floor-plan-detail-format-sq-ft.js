  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.aire-floor-plan-detail_stats-number.is-sq-ft, .aire-floor-plan-card_stat.is-sq-ft').forEach(function (el) {
      const value = el.textContent.trim().replace(/,/g, '');

      if (!isNaN(value) && value !== '') {
        el.textContent = Number(value).toLocaleString('en-US');
      }
    });
  });