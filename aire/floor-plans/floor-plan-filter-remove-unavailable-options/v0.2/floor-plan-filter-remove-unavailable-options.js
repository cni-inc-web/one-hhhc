document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.fs_selectcustom-1_dropdown').forEach(function (dropdown) {
    const select = dropdown.querySelector('.fs_selectcustom-1_field');
    const list = dropdown.querySelector('.fs_selectcustom-1_list');

    if (!select || !list) return;

    const originalTabIndexes = new WeakMap();

    function normalizeText(text) {
      return text.trim().replace(/\s+/g, ' ');
    }

    function preventUnavailableSelection(event) {
      const link = event.target.closest('.fs_selectcustom-1_link.is-unavailable');

      if (!link) return;

      event.preventDefault();
      event.stopImmediatePropagation();
    }

    list.addEventListener('click', preventUnavailableSelection, true);

    list.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        preventUnavailableSelection(event);
      }
    }, true);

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

        if (isHidden) {
          if (!originalTabIndexes.has(link)) {
            originalTabIndexes.set(link, link.getAttribute('tabindex'));
          }

          link.setAttribute('aria-disabled', 'true');
          link.setAttribute('tabindex', '-1');
        } else {
          link.removeAttribute('aria-disabled');

          if (originalTabIndexes.has(link)) {
            const original = originalTabIndexes.get(link);

            if (original === null) {
              link.removeAttribute('tabindex');
            } else {
              link.setAttribute('tabindex', original);
            }

            originalTabIndexes.delete(link);
          }
        }
      });
    }

    const observer = new MutationObserver(syncOptions);

    observer.observe(select, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['style', 'hidden']
    });

    observer.observe(list, {
      subtree: true,
      childList: true
    });

    syncOptions();
  });
});