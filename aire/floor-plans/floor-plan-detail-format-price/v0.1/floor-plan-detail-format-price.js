  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.aire-floor-plan-detail_price').forEach(function (el) {
      const price = el.textContent.trim().replace(/[^0-9.-]/g, '');

      if (price && !isNaN(price)) {
        el.textContent = '$' + Number(price).toLocaleString('en-US');
      }
    });
  });