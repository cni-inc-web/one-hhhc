<script>
  window.FinsweetAttributes ||= [];

  window.FinsweetAttributes.push([
    'list',
    (listInstances) => {
      const list = listInstances.find((instance) => instance.listElement?.matches('.aire-floor-plan-cards_grid'));

      if (!list) {
        console.error('[Price Filter] List not found.');
        return;
      }

      const minInput = document.querySelector('input.rangeslider_input[fs-list-field="price"][fs-list-operator="greater-equal"]');

      if (!minInput) {
        console.error('[Price Filter] Minimum input not found.');
        return;
      }

      // Identify cards that originally have no price.
      const missingPriceItems = list.items.value.filter((item) => {
        const price = item.fields?.price;

        return !price || price.value === undefined || price.value === null || price.value === '';
      });

      // Give unpriced cards a temporary value equal
      // to the selected minimum price.
      function updateMissingPrices() {
        const minValue = minInput.value;

        if (minValue === '') return;

        missingPriceItems.forEach((item) => {
          if (!item.fields.price) {
            item.fields.price = {
              fieldKey: 'price',
              type: 'text',
              rawValue: minValue,
              value: minValue,
            };
          } else {
            item.fields.price.rawValue = minValue;
            item.fields.price.value = minValue;
          }
        });
      }

      // Update before Finsweet processes slider changes.
      function handlePriceChange(event) {
        if (event.target.matches('input.rangeslider_input[fs-list-field="price"]')) {
          updateMissingPrices();
        }
      }

      document.addEventListener('input', handlePriceChange, true);

      document.addEventListener('change', handlePriceChange, true);

      // Initialize and re-run filtering.
      updateMissingPrices();
      list.triggerHook('filter');

      console.log(`[Price Filter] Initialized. ${missingPriceItems.length} unpriced cards will be exempt from price filtering.`);
    },
  ]);