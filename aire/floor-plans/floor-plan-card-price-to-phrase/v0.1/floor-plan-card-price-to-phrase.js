document.addEventListener('DOMContentLoaded', function () {
  var dollars = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0});
  document.querySelectorAll('.aire-floor-plan-card_price').forEach(function (node) {
    var raw = node.textContent.trim().replace(/[$,]/g, '');
    node.textContent = /^\d+(\.\d+)?$/.test(raw) ? 'Starting at ' + dollars.format(Number(raw)) : 'Contact builder for pricing';
  });
});