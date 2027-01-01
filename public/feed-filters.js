/**
 * Client-side search and filtering for currently rendered LocalEvents feed cards.
 * Uses proposed future query parameter names (search, location, availability)
 * without calling any backend API endpoints.
 */
(() => {
  const form = document.querySelector('[data-feed-filter-form]');
  if (!form) return;

  const searchInput = form.querySelector('#event-search');
  const clearSearchBtn = form.querySelector('[data-clear-search]');
  const locationSelect = form.querySelector('#event-location');
  const availabilitySelect = form.querySelector('#event-availability');
  const clearAllBtn = form.querySelector('[data-clear-filters]');
  const resetEmptyBtn = document.querySelector('[data-reset-empty-filters]');
  const countOutput = document.querySelector('[data-event-count]');
  const emptyFilteredState = document.querySelector('[data-empty-filtered]');
  const eventGrid = document.querySelector('[data-event-grid]');
  const cards = eventGrid ? Array.from(eventGrid.querySelectorAll('[data-event-card]')) : [];

  const totalCount = cards.length;

  const formatCountLabel = (visible, total, isFiltered) => {
    if (total === 0) return '';
    if (!isFiltered) {
      return `${total} event${total === 1 ? '' : 's'} available`;
    }
    return `Showing ${visible} of ${total} event${total === 1 ? '' : 's'}`;
  };

  const applyFilters = () => {
    const rawQuery = searchInput ? searchInput.value.trim() : '';
    const query = rawQuery.toLowerCase();
    const selectedLocation = locationSelect ? locationSelect.value : '';
    const selectedAvailability = availabilitySelect ? availabilitySelect.value : '';

    const hasSearch = rawQuery.length > 0;
    const isFiltered = hasSearch || selectedLocation !== '' || selectedAvailability !== '';

    if (clearSearchBtn) {
      clearSearchBtn.hidden = !hasSearch;
    }

    if (clearAllBtn) {
      clearAllBtn.disabled = !isFiltered;
    }

    let visibleCount = 0;

    cards.forEach((card) => {
      const title = (card.dataset.title || '').toLowerCase();
      const locationRaw = card.dataset.location || '';
      const locationLower = locationRaw.toLowerCase();
      const availability = card.dataset.availability || '';

      const matchesSearch = !query || title.includes(query) || locationLower.includes(query);
      const matchesLocation = !selectedLocation || locationRaw === selectedLocation;
      const matchesAvailability = !selectedAvailability || availability === selectedAvailability;

      const isVisible = matchesSearch && matchesLocation && matchesAvailability;
      card.hidden = !isVisible;

      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (countOutput) {
      countOutput.textContent = formatCountLabel(visibleCount, totalCount, isFiltered);
    }

    if (emptyFilteredState) {
      emptyFilteredState.hidden = !(totalCount > 0 && visibleCount === 0);
    }
  };

  const resetAllFilters = () => {
    if (searchInput) searchInput.value = '';
    if (locationSelect) locationSelect.value = '';
    if (availabilitySelect) availabilitySelect.value = '';
    applyFilters();
    if (searchInput) searchInput.focus();
  };

  // Prevent form submission from triggering an unsupported server request
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    applyFilters();
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      applyFilters();
    });
  }

  if (locationSelect) {
    locationSelect.addEventListener('change', applyFilters);
  }

  if (availabilitySelect) {
    availabilitySelect.addEventListener('change', applyFilters);
  }

  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', resetAllFilters);
  }

  if (resetEmptyBtn) {
    resetEmptyBtn.addEventListener('click', resetAllFilters);
  }

  applyFilters();
})();