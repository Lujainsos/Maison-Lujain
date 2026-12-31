(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      links.classList.toggle('is-open', open);
    });
    links.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement && window.matchMedia('(max-width: 820px)').matches) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }

  const filters = [...document.querySelectorAll('[data-filter]')];
  const products = [...document.querySelectorAll('[data-category]')];
  const filterStatus = document.querySelector('.filter-status');
  if (filters.length && products.length) {
    filters.forEach((filter) => {
      filter.addEventListener('click', () => {
        const category = filter.getAttribute('data-filter');
        if (!category) return;
        filters.forEach((button) => {
          const active = button === filter;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        });
        let count = 0;
        products.forEach((product) => {
          const visible = category === 'All' || product.getAttribute('data-category') === category;
          product.hidden = !visible;
          if (visible) count += 1;
        });
        if (filterStatus) filterStatus.textContent = `Showing ${count} ${count === 1 ? 'item' : 'items'}`;
      });
    });
    if (filterStatus) filterStatus.textContent = `Showing ${products.length} items`;
  }

  const form = document.querySelector('[data-contact-form]');
  if (form instanceof HTMLFormElement) {
    const fields = [
      { input: form.elements.namedItem('name'), error: document.querySelector('#name-error'), message: 'Please enter your name (at least 2 characters).' },
      { input: form.elements.namedItem('email'), error: document.querySelector('#email-error'), message: 'Please enter a valid email address.' },
      { input: form.elements.namedItem('message'), error: document.querySelector('#message-error'), message: 'Please write a message (at least 10 characters).' },
    ];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      fields.forEach(({ input, error, message }) => {
        if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return;
        if (!(error instanceof HTMLElement)) return;
        const fieldValid = input.validity.valid && input.value.trim().length >= (input.name === 'name' ? 2 : input.name === 'message' ? 10 : 1);
        input.setAttribute('aria-invalid', String(!fieldValid));
        error.textContent = fieldValid ? '' : message;
        if (!fieldValid) valid = false;
      });
      const success = document.querySelector('[data-form-success]');
      if (success instanceof HTMLElement && valid) {
        success.textContent = `Thanks, ${form.elements.namedItem('name') instanceof HTMLInputElement ? form.elements.namedItem('name').value.trim() : 'friend'} — your form is complete. This local demo does not send email.`;
        success.hidden = false;
      } else if (success instanceof HTMLElement) {
        success.hidden = true;
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      }
    });
  }
})();
