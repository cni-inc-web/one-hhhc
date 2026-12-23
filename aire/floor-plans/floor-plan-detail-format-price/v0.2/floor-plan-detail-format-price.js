  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('#floor-plan-detail-price').forEach(function (el) {
      const price = el.textContent.trim().replace(/[^0-9.-]/g, '');

      if (price && !isNaN(price)) {
        el.textContent = '$' + Number(price).toLocaleString('en-US');
      }
    });
  });