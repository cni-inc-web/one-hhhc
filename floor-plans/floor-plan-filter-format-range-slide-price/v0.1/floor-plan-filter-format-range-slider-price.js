  document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.price-range-value');

    function formatPriceValues() {
      elements.forEach((el) => {
        const raw = el.textContent.trim();

        // Only format unformatted numeric values
        if (!/^[\d,.]+$/.test(raw)) return;

        const value = Number(raw.replace(/,/g, ''));

        if (!Number.isFinite(value)) return;

        el.textContent = `$${Math.round(value / 1000)}k`;
      });
    }

    // Watch for Finsweet updating the displayed values
    const observer = new MutationObserver(formatPriceValues);

    elements.forEach((el) => {
      observer.observe(el, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    });

    // Format initial values
    formatPriceValues();
  });