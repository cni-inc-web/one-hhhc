document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.fs_selectcustom-1_dropdown').forEach(function (dropdown) {
    const select = dropdown.querySelector('.fs_selectcustom-1_field');
    const list = dropdown.querySelector('.fs_selectcustom-1_list');

    if (!select || !list) return;

    function normalizeText(text) {
      return text.trim().replace(/\s+/g, ' ');
    }

    function syncOptions() {
      const options = Array.from(select.options);

      list.querySelectorAll('.fs_selectcustom-1_link').forEach(function (link) {
        const text = normalizeText(link.textContent);

        const option = options.find(function (option) {
          return normalizeText(option.textContent) === text;
        });

        if (!option) return;

        const isHidden = getComputedStyle(option).display === 'none';

        link.classList.toggle('is-unavailable', isHidden);
      });
    }

    const observer = new MutationObserver(syncOptions);

    observer.observe(select, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['style', 'hidden']
    });

    syncOptions();
  });
});